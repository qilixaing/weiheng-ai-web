// Billing integration with an explicitly simulated local upstream. No real model
// request, actual email, or real user data is used by this test.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {GUEST_PHOTO_TRIALS,CREDIT_COSTS,GUEST_DAILY_CREDITS} from '../src/lib/membershipRules.js';
import {missingPhotoNutrition,photoNutritionEntries} from '../src/lib/photoEstimation.js';

test('real HTTP photo pipeline includes nutrition, uses two free trials, charges once, caches retries and refunds failures',async t=>{
 const directory=await mkdtemp(join(tmpdir(),'weiheng-photo-billing-'));
 let calls=0,failing=false;
 const upstream=createServer(async(req,res)=>{
  let raw='';for await(const chunk of req)raw+=chunk;const body=JSON.parse(raw);calls++;
  const vision=Array.isArray(body.messages[1].content);
  const report=!vision&&!!JSON.parse(body.messages[1].content).calculation;
  if(failing===true||(failing==='nutrition'&&!vision)||(failing==='report'&&report)){res.writeHead(500);res.end('{}');return;}
  const result=vision?{items:[{name:'合成测试餐食',foodId:null,grams:100,uncertainty:'自动化模拟，非真实识别'}]}:report?{summary:'模拟保存后报告，仅验证计费',overview:[],targetComparison:[],foodMix:[],attention:[],suggestions:[],scope:'模拟上游，非真实模型'}:{estimates:JSON.parse(body.messages[1].content).items.map(item=>({entryId:item.entryId,values:{energy:120,protein:4,carbs:18,fat:3},assumption:'自动化模拟数值'}))};
  await new Promise(r=>setTimeout(r,30));res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({model:'SIMULATED-LOCAL-UPSTREAM',choices:[{message:{content:JSON.stringify(result)}}]}));
 });upstream.listen(0,'127.0.0.1');await once(upstream,'listening');
 const probe=createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');const port=probe.address().port;await new Promise(r=>probe.close(r));
 const child=spawn(process.execPath,['server.mjs'],{cwd:fileURLToPath(new URL('../',import.meta.url)),windowsHide:true,stdio:'ignore',env:{...process.env,PORT:String(port),HOST:'127.0.0.1',VITABALANCE_DATA_DIR:directory,NODE_ENV:'test',PAYMENT_MODE:'production',WECHAT_PAY_ENABLED:'0',WEIHENG_ENABLE_LOCAL_TEST_ACCOUNT:'0',WEIHENG_ENABLE_JUDGE_ACCOUNT:'0',JUDGE_ACCOUNTS:'',DEEPSEEK_API_KEY:'synthetic-local-test-token',DEEPSEEK_BASE_URL:'http://127.0.0.1:'+upstream.address().port,HTTP_PROXY:'',HTTPS_PROXY:'',ALL_PROXY:''}});
 t.after(async()=>{child.kill();if(child.exitCode===null)await once(child,'exit');await new Promise(r=>upstream.close(r));await rm(directory,{recursive:true,force:true});});
 const base='http://127.0.0.1:'+port;let ready=false;for(let n=0;n<80;n++){try{if((await fetch(base+'/api/app/version')).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,100));}assert.ok(ready);
 const initial=await fetch(base+'/api/membership'),cookie=initial.headers.get('set-cookie').split(';')[0];assert.equal((await initial.json()).guestPhotos.remaining,GUEST_PHOTO_TRIALS);
 const snapshot=async()=>await(await fetch(base+'/api/membership',{headers:{cookie}})).json();
 const image='data:image/jpeg;base64,'+Buffer.from([255,216,255,217]).toString('base64');
 const post=async id=>{const response=await fetch(base+'/api/ai/recognize',{method:'POST',headers:{cookie,'Content-Type':'application/json'},body:JSON.stringify({image,requestId:id,includeNutrition:true})});return {status:response.status,body:await response.json()};};
 const copies=await Promise.all([post('first'),post('first')]);for(const result of copies){assert.equal(result.status,200);assert.equal(result.body.nutritionIncluded,true);assert.equal(missingPhotoNutrition(result.body.items).length,0);}assert.equal(calls,2);assert.equal((await snapshot()).guestPhotos.remaining,GUEST_PHOTO_TRIALS-1);
 const reportBody=result=>({date:'2026-12-05',profile:null,entries:photoNutritionEntries(result.items).map((e,i)=>({...e,id:'photo-'+i,source:'photo',meal:'lunch'})),photoReportIds:[result.photoReportId]});
 const report=async(result,id,as=cookie)=>{const response=await fetch(base+'/api/ai/analyze-day',{method:'POST',headers:{cookie:as,'Content-Type':'application/json'},body:JSON.stringify({...reportBody(result),requestId:id})});return {status:response.status,body:await response.json()};};
 assert.match(copies[0].body.photoReportId,/^[a-f0-9-]{36}$/);
 assert.equal((await report(copies[0].body,'saved-report')).status,200);assert.equal((await snapshot()).balance,0);
 const beforeRepeat=calls;assert.equal((await report(copies[0].body,'retry-report-new-request')).status,200);assert.equal(calls,beforeRepeat,'completed included report reuses its persistent result');
 let second;for(let n=1;n<GUEST_PHOTO_TRIALS;n++){second=await post('trial-'+n);assert.equal(second.status,200);}
 failing='report';assert.equal((await report(second.body,'report-fails')).status,502);assert.equal((await snapshot()).balance,0);
 failing=false;assert.equal((await report(second.body,'retry-failed-report')).status,200);assert.equal((await snapshot()).balance,0);
 const refused=await post('paid-without-credits');assert.equal(refused.status,429);assert.equal(refused.body.cost,CREDIT_COSTS.photo);
 await fetch(base+'/api/membership/claim',{method:'POST',headers:{cookie}});
 const paid=await post('paid');assert.equal(paid.status,200);let state=await snapshot();assert.equal(state.balance,GUEST_DAILY_CREDITS-CREDIT_COSTS.photo);assert.equal(state.ledger.filter(l=>l.reason==='photo').length,1);
 assert.equal((await report(paid.body,'paid-included-report')).status,200);assert.equal((await snapshot()).ledger.filter(l=>l.reason==='chat').length,0,'report must not charge another chat fee');
 assert.equal((await post('paid')).status,200);state=await snapshot();assert.equal(state.ledger.filter(l=>l.reason==='photo').length,1);
 // A fresh guest's failed complete operation restores the free allowance.
 const fresh=await fetch(base+'/api/membership');const other=fresh.headers.get('set-cookie').split(';')[0];failing=true;
 assert.equal((await report(paid.body,'cross-identity',other)).status,403);
 const failure=await fetch(base+'/api/ai/recognize',{method:'POST',headers:{cookie:other,'Content-Type':'application/json'},body:JSON.stringify({image,requestId:'fail',includeNutrition:true})});assert.equal(failure.status,502);
 assert.equal((await(await fetch(base+'/api/membership',{headers:{cookie:other}})).json()).guestPhotos.remaining,GUEST_PHOTO_TRIALS);
 failing=false;
 for(let n=0;n<GUEST_PHOTO_TRIALS;n++){
  const response=await fetch(base+'/api/ai/recognize',{method:'POST',headers:{cookie:other,'Content-Type':'application/json'},body:JSON.stringify({image,requestId:'other-trial-'+n,includeNutrition:true})});assert.equal(response.status,200);await response.json();
 }
 await fetch(base+'/api/membership/claim',{method:'POST',headers:{cookie:other}});failing='nutrition';
 const failedNutrition=await fetch(base+'/api/ai/recognize',{method:'POST',headers:{cookie:other,'Content-Type':'application/json'},body:JSON.stringify({image,requestId:'paid-nutrition-failure',includeNutrition:true})});assert.equal(failedNutrition.status,502);await failedNutrition.json();
 const refunded=await(await fetch(base+'/api/membership',{headers:{cookie:other}})).json();assert.equal(refunded.balance,GUEST_DAILY_CREDITS);assert.equal(refunded.ledger.filter(l=>l.reason==='refund').length,1);
});

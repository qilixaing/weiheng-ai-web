import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import { AuthStore } from '../auth-store.mjs';
import { DatabaseSync } from 'node:sqlite';
import { PRIVACY_POLICY_VERSION } from '../src/lib/privacyPolicy.js';
import { unzipSync } from 'fflate';
import { CREDIT_COSTS, DAILY_CREDITS, JUDGE_DEMO_CREDITS, MEMBER_TIERS } from '../src/lib/membershipRules.js';

async function freePort(){const listener=createServer();listener.listen(0,'127.0.0.1');await once(listener,'listening');const port=listener.address().port;listener.close();await once(listener,'close');return port;}
async function ready(base,process){for(let i=0;i<80;i++){if(process.exitCode!==null)throw Error('测试服务提前退出');try{const response=await fetch(base+'/api/app/version');if(response.ok)return;}catch{}await new Promise(resolve=>setTimeout(resolve,100));}throw Error('测试服务未启动');}
async function login(base,email,password){const response=await fetch(base+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password,acceptTerms:true,privacyPolicyVersion:PRIVACY_POLICY_VERSION})});assert.equal(response.status,200);return{cookie:response.headers.get('set-cookie').split(';')[0],user:(await response.json()).user};}

test('management access, real data, audit, account state, telemetry and credential-free export',async t=>{
 const root=mkdtempSync(join(tmpdir(),'weiheng-backend-')),port=await freePort(),base=`http://127.0.0.1:${port}`;
 const store=new AuthStore(root,join(root,'data'));
 store.ensureLocalTestAccount('ordinary@example.test','ordinary-password-123');store.db.close();
 const child=spawn(process.execPath,['server.mjs'],{cwd:fileURLToPath(new URL('..',import.meta.url)),env:{...process.env,PORT:String(port),HOST:'127.0.0.1',WEIHENG_EVAL_REPORT_DIR:root,DEEPSEEK_API_KEY:'',VITABALANCE_DATA_DIR:join(root,'data'),WEIHENG_ENABLE_LOCAL_TEST_ACCOUNT:'0',WEIHENG_ENABLE_JUDGE_ACCOUNT:'1',WEIHENG_JUDGE_LOGIN_ALIAS:'fixture-judge',WEIHENG_JUDGE_LOCAL_ONLY:'1',WEIHENG_JUDGE_EMAIL:'judge@example.test',WEIHENG_JUDGE_PASSWORD:'judge-password-123',JUDGE_ACCOUNTS:'judge@example.test'},stdio:'ignore'});
 t.after(async()=>{child.kill();if(child.exitCode===null)await Promise.race([once(child,'exit'),new Promise(resolve=>setTimeout(resolve,2000))]);rmSync(root,{recursive:true,force:true});});
 await ready(base,child);
 assert.equal((await fetch(base+'/backend')).status,404);
 assert.equal((await fetch(base+'/api/admin/overview')).status,401);
 const ordinary=await login(base,'ordinary@example.test','ordinary-password-123');
 assert.equal(ordinary.user.role,'user');
 assert.equal((await fetch(base+'/backend',{headers:{Cookie:ordinary.cookie}})).status,404);
 assert.equal((await fetch(base+'/api/admin/overview',{headers:{Cookie:ordinary.cookie}})).status,403);
 assert.equal((await fetch(base+'/api/admin/selfcheck',{headers:{Cookie:ordinary.cookie}})).status,403);
 assert.equal((await fetch(base+'/api/membership/demo-tier',{method:'POST',headers:{Cookie:ordinary.cookie,'Content-Type':'application/json'},body:'{"tier":"premium"}'})).status,403);
 const db=new DatabaseSync(join(root,'data','vitabalance.sqlite'));
 const beijingDay=new Date(Date.now()+8*3600000).toISOString().slice(0,10);
 db.prepare('INSERT INTO member_usage(actor,day,kind,used) VALUES(?,?,?,?)').run(ordinary.user.id,beijingDay,'chat',10);db.close();
 const overQuota=await fetch(base+'/api/ai/chat',{method:'POST',headers:{Cookie:ordinary.cookie,'Content-Type':'application/json'},body:'{}'});
 assert.equal(overQuota.status,429);
 const exceeded=await overQuota.json();assert.equal(exceeded.code,'CREDITS_EXHAUSTED');assert.equal(exceeded.balance,0);assert.equal(exceeded.cost,CREDIT_COSTS.chat);
 const judge=await login(base,'fixture-judge','judge-password-123');
 assert.equal(judge.user.role,'judge');
 assert.equal((await fetch(base+'/backend',{headers:{Cookie:judge.cookie}})).status,200);
 assert.equal((await fetch(base+'/backend',{headers:{Cookie:judge.cookie,'X-Forwarded-For':'203.0.113.4'}})).status,404);
 const overview=await fetch(base+'/api/admin/overview',{headers:{Cookie:judge.cookie}});
 assert.equal(overview.status,200);
 const counts=await overview.json();assert.equal(counts.users,2);assert.equal(counts.trend.length,14);
 assert.equal(counts.quality.agent.total,0);
 assert.deepEqual(counts.photoEvidence,{attempted:0,recognized:0});
 assert.ok(counts.aiToday>=1);
 const api=(cookie,path,{method='GET',data,headers={}}={})=>fetch(base+path,{method,headers:{Cookie:cookie,...(data?{'Content-Type':'application/json'}:{}),...headers},...(data?{body:JSON.stringify(data)}:{})});
 const admin=(path,options)=>api(judge.cookie,'/api/admin/'+path,options);
 const demoPath='/api/membership/judge-demo',demoClaim={method:'POST',data:{}};
 assert.equal((await api(ordinary.cookie,demoPath,demoClaim)).status,403);
 assert.equal((await api(judge.cookie,demoPath,{...demoClaim,headers:{'X-Forwarded-For':'203.0.113.4'}})).status,403);
 assert.equal((await api(judge.cookie,demoPath,{...demoClaim,headers:{Origin:'https://other.test'}})).status,403);
 assert.equal((await api(judge.cookie,demoPath,{method:'POST',data:{credits:9999}})).status,400);
 const beforeDemo=await (await api(judge.cookie,'/api/membership')).json();
 assert.equal(beforeDemo.balance,0);
 assert.deepEqual(beforeDemo.judgeDemo,{amount:JUDGE_DEMO_CREDITS,claimable:true});
 assert.equal((await (await api(ordinary.cookie,'/api/membership')).json()).judgeDemo,null);
 const demo=await (await api(judge.cookie,demoPath,demoClaim)).json();
 assert.equal(demo.balance,JUDGE_DEMO_CREDITS);
 assert.equal(demo.ledger[0].reason,'judge_demo');
 assert.equal(demo.judgeDemo.claimable,false);
 assert.equal((await (await api(judge.cookie,demoPath,demoClaim)).json()).reason,'already');
 assert.equal((await (await admin('audit?action=judge-demo-credit')).json()).items.length,1);
 const selfcheck=await (await admin('selfcheck')).json();
 assert.equal(selfcheck.checks.length,8);
 const health=Object.fromEntries(selfcheck.checks.map(row=>[row.id,row.status]));
 assert.equal(health.backup,'通过');
 assert.equal(health.judge,'通过');
 assert.equal(health.photo,'未通过');
 const loginAudit=await (await admin('audit?action=judge-login')).json();
 assert.ok(loginAudit.items.some(row=>row.action==='judge-login'&&row.actorId===judge.user.id));
 const current=`users/${ordinary.user.id}`, personal='/api/admin/'+current;
 const invalidClaim=await api(ordinary.cookie,'/api/membership/claim',{method:'POST',data:{credits:9000000}});
 assert.equal(invalidClaim.status,400);
 const claim=await api(ordinary.cookie,'/api/membership/claim',{method:'POST'});
 assert.equal((await claim.json()).balance,DAILY_CREDITS);
 const duplicate=await api(ordinary.cookie,'/api/membership/claim',{method:'POST'});
 assert.equal((await duplicate.json()).reason,'already');
 assert.equal((await fetch(base+'/backend/'+current,{headers:{Cookie:ordinary.cookie}})).status,404);
 assert.equal((await fetch(base+'/backend/'+current,{headers:{Cookie:judge.cookie}})).status,200);
 const found=await (await admin('users?q=ordinary&pageSize=1&tier=basic&role=user')).json();
 assert.deepEqual(found.items.map(row=>row.email),['ordinary@example.test']);
 assert.equal(found.total,1);
 assert.equal((await api(ordinary.cookie,personal+'/profile')).status,403);
 assert.equal((await api(ordinary.cookie,'/api/data',{method:'PUT',data:{localState:JSON.stringify({
  profile:{height:171,weight:64,password_hash:'fixture-forbidden',nested:{apiKey:'fixture-secret'}},
  records:[{date:'2026-11-01',entries:[{id:'a',name:'米饭',grams:100,meal:'lunch',source:'photo'}]}],
  drafts:{'2026-11-01':{photoId:'fixture-photo',recognition:{items:[{name:'米饭',grams:100}]}}}
 })}})).status,200);
 assert.equal((await api(ordinary.cookie,'/api/chat',{method:'PUT',data:{threads:[{date:'2026-11-01',id:'thread-1',createdAt:'2026-11-01T00:00:00Z',messages:[{id:'message-1',content:'合成对话',role:'user',createdAt:'2026-11-01T00:00:00Z',sessionToken:'fixture-forbidden'}]}]}})).status,200);
 const photo={id:'fixture-photo',name:'fixture.jpg',date:'2026-11-01',dataUrl:'data:image/jpeg;base64,/9j/2Q=='};
 assert.equal((await api(ordinary.cookie,'/api/media',{method:'PUT',data:{id:photo.id,kind:'photo',value:photo,expectedUserId:ordinary.user.id}})).status,200);
 for(const [tab,check] of [
  ['',value=>assert.equal(value.user.records,1)],
  ['/profile',value=>assert.equal(value.profile.height,171)],
  ['/records?month=2026-11',value=>assert.equal(value.items[0].entries[0].grams,100)],
  ['/chats',value=>assert.equal(value.items[0].messages[0].content,'合成对话')],
  ['/photos',value=>assert.equal(value.items[0].id,photo.id)],
  ['/photos/'+photo.id,value=>assert.equal(value.recognition.items[0].name,'米饭')],
  ['/usage',value=>assert.equal(value.credits.balance,DAILY_CREDITS)],
 ]) {
  const response=await admin(current+tab);
  assert.equal(response.status,200);
  const raw=await response.text();
  assert.doesNotMatch(raw,/password|salt|token|apiKey|fixture-forbidden|fixture-secret/i);
  check(JSON.parse(raw));
 }
 const audit=await (await admin('audit?action=user-view')).json();
 assert.ok(audit.items.some(row=>row.targetEmail===ordinary.user.email&&row.actorEmail===judge.user.email&&row.action==='user-view-photos'));
 assert.equal((await admin(current+'/tier',{method:'POST',data:{tier:'premium'},headers:{Origin:'https://other.test'}})).status,403);
 assert.equal((await admin(current+'/tier',{method:'POST',data:{tier:'premium'}})).status,200);
 assert.equal((await (await admin('membership?tier=premium')).json()).items[0].balance,DAILY_CREDITS+MEMBER_TIERS.premium.monthlyGrant);
 assert.ok((await (await admin('membership/ledger?direction=grants&q=ordinary')).json()).items.some(row=>row.reason==='monthly_grant'));
 assert.ok((await (await admin('audit?action=user-view-credits')).json()).items.some(row=>row.targetId===ordinary.user.id));
 assert.equal((await admin(current+'/disabled',{method:'POST',data:{disabled:true}})).status,200);
 assert.equal((await api(ordinary.cookie,'/api/data')).status,403);
 assert.equal((await fetch(base+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:ordinary.user.email,password:'ordinary-password-123',acceptTerms:true,privacyPolicyVersion:PRIVACY_POLICY_VERSION})})).status,403);
 assert.equal((await admin(current+'/disabled',{method:'POST',data:{disabled:false}})).status,200);
 assert.equal((await api(ordinary.cookie,'/api/data')).status,401);
 assert.ok((await (await admin('audit?action=user-disable')).json()).items.some(event=>event.targetId===ordinary.user.id));
 assert.equal((await admin(current+'/records',{method:'DELETE'})).status,405);
 assert.equal((await admin('evaluate/ab',{method:'POST',headers:{Origin:'https://other.test'}})).status,403);
 assert.equal((await api(judge.cookie,'/api/membership/demo-tier',{method:'POST',data:{tier:'standard'}})).status,200);
 const agent=await api(judge.cookie,'/api/ai/meal-plan',{method:'POST',data:{goal:'',stream:true}});await agent.text();
 const recorded=await (await admin('agent?status=failure')).json();
 assert.equal(recorded.items[0].failureCode,'EMPTY_GOAL');
 assert.equal((await (await admin('ai-usage')).json()).items[0].success,0);
 const afterFailure=await (await api(judge.cookie,'/api/membership')).json();
 assert.equal(afterFailure.balance,MEMBER_TIERS.standard.monthlyGrant+JUDGE_DEMO_CREDITS);
 assert.equal(afterFailure.ledger[0].reason,'refund');
 const backup=await admin('system/backup');assert.equal(backup.status,200);
 const files=unzipSync(new Uint8Array(await backup.arrayBuffer()));
 assert.ok(Object.keys(files).some(name=>name.endsWith('/fixture-photo.jpg')));
 const exported=join(root,'exported.sqlite');writeFileSync(exported,files['vitabalance-data.sqlite']);
 const snapshot=new DatabaseSync(exported,{readOnly:true});
 assert.deepEqual(snapshot.prepare('PRAGMA table_info(users)').all().map(row=>row.name),['id','email','role','member_tier','disabled','created_at','last_active_at']);
 assert.equal(snapshot.prepare("SELECT name FROM sqlite_master WHERE name IN ('sessions','email_verification_codes')").all().length,0);
 assert.doesNotMatch(snapshot.prepare('SELECT payload FROM app_data WHERE user_id=?').get(ordinary.user.id).payload,/fixture-secret|fixture-forbidden/);
 snapshot.close();
 const mcp=await fetch(base+'/api/admin/mcp',{headers:{Cookie:judge.cookie}});
 assert.equal(mcp.status,200);assert.equal((await mcp.json()).listed.length,4);
 const call=await admin('mcp/call?'+new URLSearchParams({name:'get_food_detail',args:JSON.stringify({foodId:'cabbage'})}));
 assert.equal(call.status,200);assert.equal((await call.json()).isError,false);
 assert.equal((await (await admin('ab')).json()).available,false);
 assert.equal((await admin('evaluate/ab',{method:'POST'})).status,202);
 let evaluation;
 for(let i=0;i<50;i++){
  evaluation=await (await admin('ab?pageSize=5')).json();
  if(evaluation.state?.status!=='running')break;
  await new Promise(resolve=>setTimeout(resolve,50));
 }
 assert.equal(evaluation.state?.status,'complete');
 assert.equal(evaluation.available,true);
 assert.equal(evaluation.items.length,5);
 assert.ok(evaluation.total>5);
 assert.ok((await (await admin('audit?action=evaluation')).json()).items.some(row=>row.action==='evaluation-complete'&&row.detail==='ab'));
 const switched=await fetch(base+'/api/membership/demo-tier',{method:'POST',headers:{Cookie:judge.cookie,'Content-Type':'application/json'},body:'{"tier":"standard"}'});
 assert.equal(switched.status,200);assert.equal((await switched.json()).tier,'standard');
 assert.equal((await fetch(base+'/api/admin/overview',{method:'POST',headers:{Cookie:judge.cookie}})).status,405);
});

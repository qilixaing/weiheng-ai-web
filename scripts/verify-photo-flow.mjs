// Isolated browser integration test. All AI responses are MOCK; no real model calls or user data.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,writeFile,mkdir,rm,access} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {once} from 'node:events';
import {setTimeout as pause} from 'node:timers/promises';
const root=process.cwd(),temporary=await mkdtemp(join(tmpdir(),'weiheng-payment-evidence-'));
const children=[],pending=new Map();
let ws,id=0;
async function until(check,label,timeout=12000){
 const end=Date.now()+timeout;
 while(Date.now()<end){try{const value=await check();if(value)return value;}catch{}await pause(100);}
 throw Error('Timeout: '+label);
}
function cdp(method,params={}){
 return new Promise((resolve,reject)=>{
  const current=++id,timer=setTimeout(()=>{pending.delete(current);reject(Error('CDP '+method));},30000);
  pending.set(current,{resolve:value=>{clearTimeout(timer);resolve(value);},reject:error=>{clearTimeout(timer);reject(error);}});
  ws.send(JSON.stringify({id:current,method,params}));
 });
}
async function evaluate(expression){
 const result=await cdp('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
 if(result.exceptionDetails)throw Error(result.exceptionDetails.text);
 return result.result.value;
}
async function capture(name){
 const result=await cdp('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
 await writeFile('docs/evidence/'+name,Buffer.from(result.data,'base64'));
}
try{
 const fixture=spawn(process.execPath,['tests/ui-fixture-server.mjs'],{cwd:root,windowsHide:true,stdio:'ignore'});children.push(fixture);const demo={base:'http://127.0.0.1:4181'};await until(async()=>(await fetch(demo.base+'/fixture-status')).ok,'fixture');
 let executable;
 for(const path of ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe']){try{await access(path);executable=path;break;}catch{}}
 assert.ok(executable);
 const profile=join(temporary,'browser');
 const browser=spawn(executable,['--headless','--disable-gpu','--disable-software-rasterizer','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});children.push(browser);
 const port=await until(async()=>(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split(/\r?\n/)[0],'browser');
 const pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(pages.find(page=>page.type==='page').webSocketDebuggerUrl);
 await new Promise((yes,no)=>{ws.addEventListener('open',yes,{once:true});ws.addEventListener('error',()=>no(Error('Debug connection')),{once:true});});
 let officialRequests=0;
 ws.addEventListener('message',({data})=>{
  const message=JSON.parse(data);
  if(message.method==='Network.requestWillBeSent'&&new URL(message.params.request.url).hostname.endsWith('weixin.qq.com'))officialRequests++;
  const item=pending.get(message.id);if(!item)return;pending.delete(message.id);
  message.error?item.reject(Error(message.error.message)):item.resolve(message.result);
 });
 await cdp('Page.enable');await cdp('Network.enable');
 await cdp('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:2,mobile:true});
 await mkdir('docs/evidence',{recursive:true});


 await cdp('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:true});
 await cdp('Page.navigate',{url:demo.base+'/'});
 await until(()=>evaluate("!!document.querySelector('.vb-topbar')"),'ready');
 await evaluate("localStorage.setItem('weiheng.automatic-behavior.paid.v1',JSON.stringify({analysis:false,recognition:false}))");
 await cdp('Page.reload');
 await until(()=>evaluate("!!document.querySelector('.vb-nav-button')"),'navigation');
 await evaluate("Array.from(document.querySelectorAll('.vb-nav-button')).find(el=>el.textContent.includes('饮食记录')).click()");
 await until(()=>evaluate("!!document.querySelector('.vb-photo-picker')"),'diary');
 const {root:documentRoot}=await cdp('DOM.getDocument');
 const {nodeId}=await cdp('DOM.querySelector',{nodeId:documentRoot.nodeId,selector:'.vb-photo-picker input[type=file]:not([capture])'});
 await cdp('DOM.setFileInputFiles',{nodeId,files:[resolve(root,'assets/food-photos/008dea055e7061f22bac.jpg')]});
 await until(()=>evaluate("!!document.querySelector('.vb-ai-progress')"),'auto start');
 await until(()=>evaluate("document.querySelectorAll('.vb-recognized-item').length===2"),'result');
 assert.equal(await evaluate("document.querySelector('.vb-recognition-results').textContent.includes('置信度')"),false);
 assert.equal(await evaluate("document.querySelector('[aria-label=识别食物1克数]').value"),'120');
 assert.equal(await evaluate("document.querySelector('[aria-label=识别食物2克数]').value"),'50');
 assert.equal(await evaluate("JSON.parse(localStorage.getItem('weiheng.local.v2')).records.length"),0);
 assert.equal(await evaluate("Object.values(JSON.parse(localStorage.getItem('weiheng.local.v2')).drafts).flatMap(d=>d.entries||[]).length"),0);
 await until(()=>evaluate("Object.values(JSON.parse(localStorage.getItem('weiheng.local.v2')).drafts).some(d=>d.recognition?.estimationStatus==='complete')"),'automatic supplement');
 const beforeConfirm=await(await fetch(demo.base+'/fixture-status')).json();
 assert.equal(beforeConfirm.upstreamCalls,2);
 await evaluate("(()=>{const field=document.querySelector('[aria-label=识别食物1克数]');field.value=135;field.dispatchEvent(new Event('input',{bubbles:true}));})()");
 await evaluate("Array.from(document.querySelectorAll('.vb-recognition-actions button')).find(button=>button.textContent.includes('确认并加入记录')).click()");
 await until(()=>evaluate("document.querySelector('.vb-recognition-actions').textContent.includes('已加入本次选择')"),'confirm');
 const snapshot=await evaluate("JSON.parse(localStorage.getItem('weiheng.local.v2'))");
 assert.equal(snapshot.records.length,0);
 const saved=Object.values(snapshot.drafts).flatMap(d=>d.entries||[]);
 assert.equal(saved.length,2);assert.equal(saved[0].grams,135);assert.equal(saved[1].foodId,null);
 assert.equal(saved[1].nutritionSnapshot.dataType,'ai-estimate');
 assert.equal((await(await fetch(demo.base+'/fixture-status')).json()).upstreamCalls,2);
 await capture('photo-auto-supplement-mock.png');
 assert.equal(await evaluate("!!Array.from(document.querySelectorAll('.vb-intake-grid>div>small')).find(e=>e.textContent.includes('数据不完整'))"),false);

 await evaluate("window.__photoSaveSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='weiheng.local.v2')throw new DOMException('simulated quota','QuotaExceededError');return window.__photoSaveSetItem.call(this,key,value);}");
 await evaluate("document.querySelector('.vb-save-record').click()");
 await until(()=>evaluate("document.querySelector('.vb-toast')?.textContent.includes('保存未完成')"),'failed save keeps photo');
 assert.equal(await evaluate("!!document.querySelector('.vb-photo-preview')"),true);
 assert.equal(await evaluate("document.querySelectorAll('.vb-recognized-item').length"),2);
 assert.equal(await evaluate("JSON.parse(localStorage.getItem('weiheng.local.v2')).records.length"),0);
 assert.equal((await(await fetch(demo.base+'/fixture-status')).json()).upstreamCalls,2);
 await evaluate("Storage.prototype.setItem=window.__photoSaveSetItem;delete window.__photoSaveSetItem");
 await evaluate("document.querySelector('.vb-save-record').click()");
 await until(()=>evaluate("document.querySelector('.vb-modal-title')?.textContent?.includes('AI 营养分析')||document.querySelector('.vb-report-heading')?.textContent?.includes('分析')"),'automatic report modal');
 await until(()=>evaluate("document.querySelector('.vb-report-heading')?.textContent.includes('分析完成')"),'report complete');
 assert.equal(await evaluate("JSON.parse(localStorage.getItem('weiheng.local.v2')).records.length"),1);
 await capture('save-auto-analysis-mock.png');
 const afterSaveState=await evaluate("JSON.parse(localStorage.getItem('weiheng.local.v2'))");
 assert.equal(afterSaveState.records[0].entries.length,2);assert.equal(afterSaveState.records[0].entries[0].grams,135);
 const clearedDraft=Object.values(afterSaveState.drafts).find(d=>d.date===afterSaveState.records[0].date);
 assert.equal(clearedDraft.photoId,null);assert.equal(clearedDraft.recognition,null);assert.equal(clearedDraft.entries.length,0);
 const afterSaveCalls=(await(await fetch(demo.base+'/fixture-status')).json()).upstreamCalls;
 await evaluate("document.querySelector('.vb-feature-dialog[aria-label=\"AI 营养分析\"]>header button').click()");
 await until(()=>evaluate("!document.querySelector('[role=dialog]')"),'report closed');
 assert.equal(await evaluate("!!document.querySelector('.vb-photo-preview')"),false);
 assert.equal(await evaluate("document.querySelectorAll('.vb-recognized-item').length"),0);
 await capture('photo-after-save-cleared-mock.png');

 await evaluate("Array.from(document.querySelectorAll('button')).find(b=>b.getAttribute('aria-label')==='关闭弹窗'||b.getAttribute('aria-label')==='关闭')?.click()");
 await cdp('Page.reload');
 await cdp('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
 await until(()=>evaluate("!!document.querySelector('.vb-nav-button')"),'navigation after save');
 await until(()=>evaluate("!!document.querySelector('.vb-photo-card')&&!document.getElementById('boot-screen')"),'cleared panel after reload');
 await pause(1000);
 assert.equal(await evaluate("!!document.querySelector('.vb-photo-preview')"),false);
 assert.equal(await evaluate("document.querySelectorAll('.vb-recognized-item').length"),0);
 assert.equal((await(await fetch(demo.base+'/fixture-status')).json()).upstreamCalls,afterSaveCalls);

 await evaluate("Array.from(document.querySelectorAll('.vb-nav-button')).find(el=>el.textContent.includes('膳食方案')).click()");
 await until(()=>evaluate("!!document.querySelector('.vb-agent-submit-row')"),'agent submit row');
 const spacing=await evaluate("(()=>{const row=document.querySelector('.vb-agent-submit-row'),button=row.querySelector('button'),hint=row.firstElementChild;return {gap:button.getBoundingClientRect().left-hint.getBoundingClientRect().right,overflow:document.documentElement.scrollWidth>innerWidth}})()");
 assert.ok(spacing.gap>=16,JSON.stringify(spacing));assert.equal(spacing.overflow,false);
 await until(()=>evaluate("!document.getElementById('boot-screen')"),'boot screen completed');
 await evaluate("document.querySelector('.vb-agent-submit-row').scrollIntoView({block:'center'})");
 await capture('agent-submit-spacing-mock.png');
 await cdp('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:true});
 assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);

 console.log(JSON.stringify({photoDraftCleared:true,failedSavePreservesPhoto:true,reloadDoesNotRecognizeAgain:true,recordedFoodsPreserved:true,automaticSupplement:true,supplementReused:true,saveAutomaticallyAnalyzes:true,mobileWidth:375,simulatedUpstream:true,photoAutoStarts:true,noConfidence:true,aiWeightsShown:true,editable:true,oneConfirmation:true,noAutoSave:true}));

}finally{
 ws?.close();
 await Promise.all(children.map(async child=>{if(child.exitCode===null){const done=once(child,'exit');child.kill();await Promise.race([done,pause(3000)]);}}));
 const target=resolve(temporary);
 assert.ok(target.startsWith(resolve(tmpdir())+'\\weiheng-payment-evidence-'));
 await rm(temporary,{recursive:true,force:true,maxRetries:4,retryDelay:200}).catch(()=>{});
}

// Isolated real HTTP server and temporary browser. No real user data or model calls.
// Isolated browser integration test. All AI responses are MOCK; no real model calls or user data.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,writeFile,mkdir,rm,access} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {once} from 'node:events';
import {createServer} from 'node:net';
import {setTimeout as pause} from 'node:timers/promises';
const root=process.cwd(),temporary=await mkdtemp(join(tmpdir(),'weiheng-web-evidence-'));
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
 const probe=createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');const portNumber=probe.address().port;await new Promise(resolve=>probe.close(resolve));
 const fixture=spawn(process.execPath,['server.mjs'],{cwd:root,windowsHide:true,stdio:'ignore',env:{...process.env,PORT:String(portNumber),HOST:'127.0.0.1',VITABALANCE_DATA_DIR:join(temporary,'server'),NODE_ENV:'production',PAYMENT_MODE:'production',WECHAT_PAY_ENABLED:'0',WEIHENG_ENABLE_LOCAL_TEST_ACCOUNT:'0',WEIHENG_ENABLE_JUDGE_ACCOUNT:'0',JUDGE_ACCOUNTS:'',DEEPSEEK_API_KEY:''}});
 children.push(fixture);const base='http://127.0.0.1:'+portNumber;await until(async()=>(await fetch(base+'/api/app/version')).ok,'isolated real server');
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
 await cdp('Page.addScriptToEvaluateOnNewDocument',{source:"window.__cspViolations=[];document.addEventListener('securitypolicyviolation',e=>window.__cspViolations.push({directive:e.violatedDirective,blocked:e.blockedURI}));"});
 const routes=[['/chat','维衡 AI 助手'],['/diary','饮食记录'],['/plan','膳食方案'],['/analysis','营养分析'],['/foods','食物浏览'],['/profile','个人档案'],['/about','关于']];
 const results=[];
 async function waitPage(path,label){
  await until(()=>evaluate("location.pathname==="+JSON.stringify(path)+"&&document.querySelector('.vb-breadcrumb')?.textContent.includes("+JSON.stringify(label)+")&&!document.getElementById('boot-screen')"),'render '+path);
  assert.deepEqual(await evaluate('window.__cspViolations'),[],path+' CSP');
 }
 for(const [path,label]of routes){
  assert.equal((await fetch(base+path)).status,200);
  await cdp('Page.navigate',{url:base+path});await waitPage(path,label);
  await cdp('Page.reload');await waitPage(path,label);
  results.push({path,refresh:'passed'});
 }
 await cdp('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
 await cdp('Page.navigate',{url:base+'/'});await waitPage('/','概览');
 await until(()=>evaluate("!!document.querySelector('.vb-first-steps')"),'new user empty state');
 assert.equal(await evaluate('document.querySelectorAll(".vb-first-steps button").length'),3);
 assert.equal(await evaluate("!!document.querySelector('.vb-overview-profile-strip,.vb-body-energy-table,.vb-macro-section')"),false);
 assert.equal(await evaluate("!!document.querySelector('[role=dialog]')"),false);
 await capture('overview-first-steps-desktop.png');
 await cdp('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:true});
 assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);
 await capture('overview-first-steps-mobile.png');
 for(const [text,path,label]of [['补充档案','/profile','个人档案'],['记录饮食','/diary','饮食记录'],['查看分析','/analysis','营养分析']]){
  await cdp('Page.navigate',{url:base+'/'});await waitPage('/','概览');
  await evaluate("Array.from(document.querySelectorAll('.vb-first-steps button')).find(b=>b.textContent.includes("+JSON.stringify(text)+")).click()");
  await waitPage(path,label);
 }
 await cdp('Page.navigate',{url:base+'/'});await waitPage('/','概览');
 await evaluate("Array.from(document.querySelectorAll('.vb-nav-button')).find(b=>b.textContent.includes('饮食记录')).click()");await waitPage('/diary','饮食记录');
 await evaluate("Array.from(document.querySelectorAll('.vb-nav-button')).find(b=>b.textContent.includes('食物浏览')).click()");await waitPage('/foods','食物浏览');
 await evaluate('history.back()');await waitPage('/diary','饮食记录');
 await evaluate('history.back()');await waitPage('/','概览');
 await evaluate('history.forward()');await waitPage('/diary','饮食记录');
 for(const anchor of ['reference-title','about-project-heading','about-safety-heading']){
  await cdp('Page.navigate',{url:base+'/'});await waitPage('/','概览');
  await evaluate("document.querySelector('.vb-overview-highlights a[href=\"/about#"+anchor+"\"]').click()");
  await waitPage('/about','关于');
  assert.equal(await evaluate('location.hash'),'#'+anchor);assert.equal(await evaluate("!!document.getElementById("+JSON.stringify(anchor)+")"),true);
 }
 const profileValue={sex:'male',age:21,height:172,weight:63,activity:'light'};
 const record={date:new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Shanghai'}),entries:[{id:'isolated-fixture',foodId:'banana',name:'香蕉',grams:100,meal:'lunch',source:'catalogue',referenceConfirmed:true}]};
 const states=[];
 for(const [profilePresent,recordsPresent]of [[false,false],[true,false],[false,true],[true,true]]){
  await evaluate("(()=>{const state=JSON.parse(localStorage.getItem('weiheng.local.v2')||'{}');state.profile="+JSON.stringify(profilePresent?profileValue:{})+";state.records="+JSON.stringify(recordsPresent?[record]:[])+";localStorage.setItem('weiheng.local.v2',JSON.stringify(state));})()");
  await cdp('Page.navigate',{url:base+'/'});await waitPage('/','概览');
  const empty=await evaluate("!!document.querySelector('.vb-first-steps')");
  assert.equal(empty,!profilePresent||!recordsPresent,JSON.stringify({profilePresent,recordsPresent}));
  states.push({profilePresent,recordsPresent,empty});
 }
 assert.equal(await evaluate("!!document.querySelector('.vb-body-energy-table')"),true);
 await cdp('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
 await capture('overview-with-records-isolated-fixture.png');
 const result={routes:results,history:'passed',anchors:'passed',emptyStates:states,csp:'no violations',data:'isolated synthetic state only; no real user data or model calls'};
 await writeFile('docs/web-finish-verification.json',JSON.stringify(result,null,2));
 console.log(JSON.stringify(result));

}finally{
 ws?.close();
 await Promise.all(children.map(async child=>{if(child.exitCode===null){const done=once(child,'exit');child.kill();await Promise.race([done,pause(3000)]);}}));
 const target=resolve(temporary);
 assert.ok(target.startsWith(resolve(tmpdir())+'\\weiheng-web-evidence-'));
 await rm(temporary,{recursive:true,force:true,maxRetries:4,retryDelay:200}).catch(()=>{});
}

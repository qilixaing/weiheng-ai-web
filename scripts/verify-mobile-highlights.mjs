// Isolated real HTTP server and temporary browser. No real user data or model calls.
// Isolated browser integration test. All AI responses are MOCK; no real model calls or user data.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,writeFile,mkdir,rm,access,readdir} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {once} from 'node:events';
import {createHash,randomBytes} from 'node:crypto';
import {createServer} from 'node:net';
import {setTimeout as pause} from 'node:timers/promises';
const judgePassword=randomBytes(16).toString('hex');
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
 const fixture=spawn(process.execPath,['server.mjs'],{cwd:root,windowsHide:true,stdio:'ignore',env:{...process.env,PORT:String(portNumber),HOST:'127.0.0.1',VITABALANCE_DATA_DIR:join(temporary,'server'),NODE_ENV:'test',PAYMENT_MODE:'production',WECHAT_PAY_ENABLED:'0',WEIHENG_ENABLE_LOCAL_TEST_ACCOUNT:'0',WEIHENG_ENABLE_JUDGE_ACCOUNT:'1',WEIHENG_JUDGE_EMAIL:'navigation-judge@example.test',WEIHENG_JUDGE_PASSWORD:judgePassword,WEIHENG_JUDGE_LOCAL_ONLY:'1',JUDGE_ACCOUNTS:'navigation-judge@example.test',DEEPSEEK_API_KEY:''}});
 children.push(fixture);const base='http://127.0.0.1:'+portNumber;await until(async()=>(await fetch(base+'/api/app/version')).ok,'isolated real server');
 let executable;
 for(const path of ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe']){try{await access(path);executable=path;break;}catch{}}
 assert.ok(executable);
 const profile=join(temporary,'browser');
 const browser=spawn(executable,['--headless','--disable-gpu','--disable-software-rasterizer','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});children.push(browser);
 const port=await until(async()=>(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split(/\r?\n/)[0],'browser',30000);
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



 const results=[];
 for(const width of [320,375,390,430]){
  await cdp('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:true});
  await cdp('Page.navigate',{url:base+'/'});
  await until(()=>evaluate("!!document.querySelector('.vb-overview-highlights')&&!document.getElementById('boot-screen')"),'home '+width);
  const result=await evaluate("(()=>{const group=document.querySelector('.vb-overview-highlights'),links=[...group.querySelectorAll('a')];return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,groupWidth:group.clientWidth,groupScrollWidth:group.scrollWidth,links:links.map(a=>{const r=a.getBoundingClientRect();return {text:a.textContent,top:r.top,right:r.right,font:getComputedStyle(a).fontSize,href:a.getAttribute('href'),clipped:a.scrollWidth>a.clientWidth};})};})()");
  assert.equal(result.overflow,false);assert.equal(result.links.length,3);assert.ok(result.groupScrollWidth<=result.groupWidth+1,JSON.stringify(result));assert.ok(result.links.every(a=>a.top===result.links[0].top&&!a.clipped&&a.right<=width),JSON.stringify(result));
  assert.deepEqual(result.links.map(a=>a.href),['/about#reference-title','/about#about-project-heading','/about#about-safety-heading']);
  if(width>=375)await capture('mobile-highlights-'+width+'.png');
  if(width===390){const image=await cdp('Page.captureScreenshot',{format:'png',clip:{x:0,y:64,width:390,height:285,scale:1}});await writeFile('docs/evidence/mobile-highlights-row.png',Buffer.from(image.data,'base64'));}
  results.push(result);
 }
 await cdp('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});await cdp('Page.navigate',{url:base+'/'});
 await until(()=>evaluate("!!document.querySelector('.vb-overview-highlights')&&!document.getElementById('boot-screen')"),'desktop');
 const actual=await evaluate("Array.from(document.querySelectorAll('.vb-sidebar,.vb-sidebar .vb-nav-button,.vb-topbar,.vb-topbar-actions>*,.vb-main,.vb-content,.vb-page-title')).filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,text:e.matches('button')?e.textContent.trim():'',rect:[r.x,r.y,r.width,r.height].map(v=>Math.round(v*100)/100),font:s.fontSize,color:s.color,background:s.backgroundColor,padding:s.padding,margin:s.margin,display:s.display};})");
 const baseline=JSON.parse(await readFile('docs/mobile-navigation-baseline.json','utf8'));
 assert.deepEqual(actual,baseline.desktop['1280']);
 await evaluate("document.querySelector('.vb-overview-highlights a').click()");
 await until(()=>evaluate("location.pathname==='/about'&&location.hash==='#reference-title'"),'source link');
 await writeFile('docs/mobile-highlights-verification.json',JSON.stringify({results,desktopUnchanged:true,linksWork:true,data:'isolated browser; no model calls'},null,2));
 console.log(JSON.stringify({widths:results.map(r=>r.width),singleRow:true,noOverflow:true,fullText:true,desktopUnchanged:true,linksWork:true}));

}finally{
 ws?.close();
 await Promise.all(children.map(async child=>{if(child.exitCode===null){const done=once(child,'exit');child.kill();await Promise.race([done,pause(3000)]);}}));
 const target=resolve(temporary);
 assert.ok(target.startsWith(resolve(tmpdir())+'\\weiheng-web-evidence-'));
 await rm(temporary,{recursive:true,force:true,maxRetries:4,retryDelay:200}).catch(()=>{});
}

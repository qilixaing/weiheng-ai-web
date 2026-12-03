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


 async function readyPage(path='/'){await cdp('Page.navigate',{url:base+path});await until(()=>evaluate("!!document.querySelector('.vb-topbar-actions')&&!document.getElementById('boot-screen')"),'ready '+path);await evaluate('document.fonts.ready');if(process.argv.includes('--capture-baseline')){const deleted=await evaluate("(()=>{let removed=0;function visit(sheet){for(let i=sheet.cssRules.length-1;i>=0;i--){const rule=sheet.cssRules[i];if(rule.conditionText?.includes('min-width: 761px')&&rule.cssText.includes('.vb-topbar-actions > .vb-local-chip')){sheet.deleteRule(i);removed++;}else if(rule.cssRules)visit(rule);}}for(const sheet of document.styleSheets)visit(sheet);return removed;})()");assert.equal(deleted,1,'disable only the new bounded topbar rule for comparison');}}
 async function snapshot(){
  return evaluate("(()=>{const header=document.querySelector('.vb-topbar'),crumb=header.querySelector('.vb-breadcrumb'),rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(n=>Math.round(n*100)/100)},visible=e=>e.getClientRects().length&&getComputedStyle(e).display!=='none';const rows=[...crumb.childNodes].flatMap(n=>{if(n.nodeType===3&&!n.textContent.trim())return [];const range=document.createRange();range.selectNodeContents(n);return [...range.getClientRects()].filter(r=>r.width&&r.height).map(r=>({top:Math.round(r.top),height:Math.round(r.height)}));});return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,crumb:rect(crumb),rows,header:rect(header),elements:[...header.children,...header.querySelectorAll('.vb-topbar-actions>*')].filter(visible).map(e=>{const s=getComputedStyle(e);return {rect:rect(e),font:s.fontSize,display:s.display,padding:s.padding,color:s.color,background:s.backgroundColor}})};})()");
 }
 const baseline={},protectedWidths=[375,430,760,951,1180,1280],results=[];
 async function checkRole(role){
  baseline[role]={};
  for(const width of protectedWidths){await cdp('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<=760});await readyPage();baseline[role][width]=await snapshot();}
  if(!process.argv.includes('--capture-baseline')){
   for(const width of [761,800,900,950]){
    await cdp('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
    for(const path of ['/','/diary','/plan','/analysis','/foods','/profile','/about']){
     await readyPage(path);const value=await snapshot();
     assert.equal(value.overflow,false,role+' '+width+' '+path);
     const currentVisible=await evaluate("(()=>{const crumb=document.querySelector('.vb-breadcrumb'),range=document.createRange();range.selectNodeContents(crumb.lastChild);return range.getBoundingClientRect().right<=crumb.getBoundingClientRect().right+1;})()");assert.equal(currentVisible,true,'current page remains visible');
     assert.ok(value.crumb[3]<=22,JSON.stringify(value));
     if(value.rows.length)assert.ok(Math.max(...value.rows.map(r=>r.top))-Math.min(...value.rows.map(r=>r.top))<=4,JSON.stringify(value));
     const controls=value.elements.slice(2),centers=controls.map(e=>e.rect[1]+e.rect[3]/2);
     assert.ok(Math.max(...centers)-Math.min(...centers)<=2,JSON.stringify(value));
     assert.ok(controls.every(e=>e.rect[0]+e.rect[2]<=width+.5),JSON.stringify(value));
     if(path==='/profile'&&role==='judge')await capture('narrow-topbar-'+width+'.png');
     results.push({role,width,path,singleLine:true,noHorizontalScroll:true});
    }
   }
  }
 }
 await checkRole('guest');
 await cdp('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});await readyPage();
 const {PRIVACY_POLICY_VERSION}=await import('../src/lib/privacyPolicy.js');
 const login={email:'navigation-judge@example.test',password:judgePassword,acceptTerms:true,privacyPolicyVersion:PRIVACY_POLICY_VERSION};
 assert.equal(await evaluate("fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:"+JSON.stringify(JSON.stringify(login))+"}).then(r=>r.status)"),200);
 await checkRole('judge');
 if(process.argv.includes('--capture-baseline')){await writeFile('docs/narrow-topbar-baseline.json',JSON.stringify(baseline,null,2));console.log('Captured protected viewport baseline.');}
 else{
  const expected=JSON.parse(await readFile('docs/narrow-topbar-baseline.json','utf8'));
  assert.deepEqual(baseline,expected,'protected mobile and desktop layouts unchanged');
  await writeFile('docs/narrow-topbar-verification.json',JSON.stringify({results,protectedWidths,unchanged:true,data:'isolated test accounts; no real user data or model calls'},null,2));
  console.log(JSON.stringify({cases:results.length,widths:[761,800,900,950],protectedWidths,passed:true}));
 }


}finally{
 ws?.close();
 await Promise.all(children.map(async child=>{if(child.exitCode===null){const done=once(child,'exit');child.kill();await Promise.race([done,pause(3000)]);}}));
 const target=resolve(temporary);
 assert.ok(target.startsWith(resolve(tmpdir())+'\\weiheng-web-evidence-'));
 await rm(temporary,{recursive:true,force:true,maxRetries:4,retryDelay:200}).catch(()=>{});
}

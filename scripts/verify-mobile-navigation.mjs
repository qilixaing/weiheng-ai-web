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

 await cdp('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
 await cdp('Page.navigate',{url:base+'/'});
 await until(()=>evaluate("!!document.querySelector('.vb-topbar-actions')&&!document.getElementById('boot-screen')"),'ready');
 await evaluate('document.fonts.ready');
 const desktop={};
 for(const width of [1280]){
  await cdp('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await pause(250);
  desktop[width]=await evaluate("Array.from(document.querySelectorAll('.vb-sidebar,.vb-sidebar .vb-nav-button,.vb-topbar,.vb-topbar-actions>*,.vb-main,.vb-content,.vb-page-title')).filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,text:e.matches('button')?e.textContent.trim():'',rect:[r.x,r.y,r.width,r.height].map(v=>Math.round(v*100)/100),font:s.fontSize,color:s.color,background:s.backgroundColor,padding:s.padding,margin:s.margin,display:s.display};})");
 }
 const files=[...(await readdir('src/pages')).filter(f=>f.endsWith('.vue')).map(f=>'src/pages/'+f),'src/styles/content.css','src/styles/campus.css','index.html'];
 const hashes={};for(const file of files){const raw=await readFile(file);const original=file==='src/styles/content.css'?Buffer.from(raw.toString().replace(/\/\* narrow-topbar-761-950:start \*\/[\s\S]*?\/\* narrow-topbar-761-950:end \*\//g,'')):raw;hashes[file]=createHash('sha256').update(original).digest('hex');}
 if(process.argv.includes('--capture-baseline')){
  await writeFile('docs/mobile-navigation-baseline.json',JSON.stringify({desktop,hashes},null,2));console.log('Captured unmodified desktop geometry and page/style hashes.');
 }else{
  const baseline=JSON.parse(await readFile('docs/mobile-navigation-baseline.json','utf8'));
  assert.deepEqual(desktop,{'1280':baseline.desktop['1280']},'desktop geometry, typography and colors; 761–950px is verified separately');
  assert.deepEqual(hashes,baseline.hashes,'all page components, old styles and loading HTML unchanged');
  console.log('Desktop and page baseline unchanged.');
 }

 const widths=[];
 for(const width of [375,390,430]){
  await cdp('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:true});
  await cdp('Page.navigate',{url:base+'/'});
  await until(()=>evaluate("!!document.querySelector('.vb-mobile-tabs')&&!document.getElementById('boot-screen')"),'mobile '+width);
  const metrics=await evaluate("(()=>{const nav=document.querySelector('.vb-mobile-tabs'),bar=nav.getBoundingClientRect(),main=document.querySelector('.vb-main').getBoundingClientRect(),title=document.querySelector('.vb-content>.vb-page-title h1').getBoundingClientRect(),buttons=[...nav.querySelectorAll('button')],visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,barHeight:bar.height,radius:parseFloat(getComputedStyle(nav).borderTopLeftRadius),glass:getComputedStyle(nav).backdropFilter,barTop:bar.top,mainBottom:main.bottom,titleBottom:title.bottom,tabs:buttons.map(b=>({label:b.textContent.trim(),width:b.getBoundingClientRect().width,height:b.getBoundingClientRect().height,font:parseFloat(getComputedStyle(b.querySelector('span')).fontSize)})),topButtons:[...document.querySelectorAll('.vb-topbar-actions>button')].filter(visible).map(b=>({label:b.textContent.trim()||b.getAttribute('aria-label'),width:b.getBoundingClientRect().width,height:b.getBoundingClientRect().height}))};})()");
  assert.equal(metrics.overflow,false);assert.ok(metrics.barHeight<=72);assert.ok(metrics.radius>=24);assert.match(metrics.glass,/blur\(24px\)/);assert.ok(metrics.mainBottom<=metrics.barTop+1);assert.ok(metrics.titleBottom>0&&metrics.titleBottom<metrics.barTop);
  assert.deepEqual(metrics.tabs.map(b=>b.label),['概览','维衡 AI 助手','饮食记录','营养分析','更多']);
  for(const target of [...metrics.tabs,...metrics.topButtons])assert.ok(target.width>=44&&target.height>=44,JSON.stringify(target));
  for(const tab of metrics.tabs)assert.ok(tab.font>=11);
  assert.equal(metrics.topButtons.length,2);assert.equal(metrics.topButtons[0].label,'登录');assert.match(metrics.topButtons[1].label,/切换至/);
  await capture('mobile-navigation-'+width+'.png');
  if(width===390){const shot=await cdp('Page.captureScreenshot',{format:'png',clip:{x:0,y:760,width:390,height:140,scale:1}});await writeFile('docs/evidence/mobile-navigation-glass-390.png',Buffer.from(shot.data,'base64'));}
  await evaluate("(()=>{const b=document.querySelector('[aria-controls=vb-mobile-more]');b.focus();b.click();})()");
  await until(()=>evaluate("!!document.querySelector('.vb-mobile-more-links')"),'more drawer '+width);
  const labels=await evaluate("[...document.querySelectorAll('.vb-mobile-more-links button')].map(b=>b.textContent.trim())");
  assert.deepEqual(labels,['膳食方案','食物浏览','个人档案','关于','会员','帮助']);
  const areas=await evaluate("[...document.querySelectorAll('.vb-mobile-more-links button,.vb-mobile-more-overlay button[aria-label=关闭更多]')].map(b=>{const r=b.getBoundingClientRect();return [r.width,r.height];})");
  for(const [w,h]of areas)assert.ok(w>=44&&h>=44);
  assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);
  await capture('mobile-more-'+width+'.png');
  await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});
  await until(()=>evaluate("!document.querySelector('.vb-mobile-more-overlay')"),'escape close');
  assert.equal(await evaluate("document.activeElement.getAttribute('aria-controls')"),'vb-mobile-more');
  widths.push(metrics);
 }
 const primary=[['概览','/'],['维衡 AI 助手','/chat'],['饮食记录','/diary'],['营养分析','/analysis']];
 for(const [label,path]of primary){
  await evaluate("[...document.querySelectorAll('.vb-mobile-tabs button')].find(b=>b.textContent.trim()==="+JSON.stringify(label)+").click()");
  await until(()=>evaluate('location.pathname==='+JSON.stringify(path)),'primary '+path);
 }
 const more=[['膳食方案','/plan'],['食物浏览','/foods'],['个人档案','/profile'],['关于','/about'],['会员','/membership']];
 for(const [label,path]of more){
  await evaluate("document.querySelector('[aria-controls=vb-mobile-more]').click()");
  await until(()=>evaluate("!!document.querySelector('.vb-mobile-more-links')"),'drawer open');
  await evaluate("[...document.querySelectorAll('.vb-mobile-more-links button')].find(b=>b.textContent.trim()==="+JSON.stringify(label)+").click()");
  await until(()=>evaluate('location.pathname==='+JSON.stringify(path)+"&&!document.querySelector('.vb-mobile-more-overlay')"),'more '+path);
 }
 await evaluate("document.querySelector('[aria-controls=vb-mobile-more]').click()");
 await until(()=>evaluate("!!document.querySelector('.vb-mobile-more-links')"),'help open');
 await evaluate("[...document.querySelectorAll('.vb-mobile-more-links button')].find(b=>b.textContent.trim()==='帮助').click()");
 await until(()=>evaluate("!!document.querySelector('[role=dialog][aria-label=使用帮助]')"),'existing help dialog');
 await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});
 await until(()=>evaluate("!document.querySelector('[role=dialog]')"),'help close');
 await evaluate("document.querySelector('[aria-controls=vb-mobile-more]').click()");
 await until(()=>evaluate("!!document.querySelector('.vb-mobile-more-links')"),'resize drawer open');
 await cdp('Emulation.setDeviceMetricsOverride',{width:761,height:900,deviceScaleFactor:1,mobile:false});
 await until(()=>evaluate("!document.querySelector('.vb-mobile-navigation')&&!document.querySelector('[role=dialog]')"),'desktop resize closes drawer');
 assert.equal(await evaluate('document.body.style.overflow'),'');
 assert.equal(await evaluate("document.querySelector('.vb-main').style.overflowY"),'');
 await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:true});
 await cdp('Page.navigate',{url:base+'/'});await until(()=>evaluate("!!document.querySelector('.vb-mobile-tabs')&&!document.getElementById('boot-screen')"),'judge ready');
 const {PRIVACY_POLICY_VERSION}=await import('../src/lib/privacyPolicy.js');
 const loginBody={email:'navigation-judge@example.test',password:judgePassword,acceptTerms:true,privacyPolicyVersion:PRIVACY_POLICY_VERSION};
 const loginStatus=await evaluate("fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:"+JSON.stringify(JSON.stringify(loginBody))+"}).then(r=>r.status)");
 assert.equal(loginStatus,200);
 await cdp('Page.reload');await until(()=>evaluate("document.querySelector('.vb-topbar-account')?.textContent==='已登录'&&!document.getElementById('boot-screen')"),'judge authenticated');
 await evaluate("document.querySelector('[aria-controls=vb-mobile-more]').click()");
 await until(()=>evaluate("[...document.querySelectorAll('.vb-mobile-more-links button')].some(b=>b.textContent.includes('后端管理'))"),'judge backend entry');
 assert.equal(await evaluate("[...document.querySelectorAll('.vb-topbar-actions button')].filter(b=>b.getClientRects().length).length"),2);
 await capture('mobile-more-judge-390.png');
 await evaluate("document.querySelector('[aria-label=关闭更多]').click()");
 await until(()=>evaluate("!document.querySelector('.vb-mobile-more-overlay')"),'close button');
 const result={widths,desktop:'1280px layout, typography and colors identical; 761–950px has a subsequent authorized topbar fix',pageContents:'all old page/style/index hashes unchanged',drawer:'Escape, close button, navigation, help and breakpoint resize passed',roles:'guest excludes backend, authenticated judge includes backend',data:'temporary isolated server and browser; no real user data or model calls'};
 await writeFile('docs/mobile-navigation-verification.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));

}finally{
 ws?.close();
 await Promise.all(children.map(async child=>{if(child.exitCode===null){const done=once(child,'exit');child.kill();await Promise.race([done,pause(3000)]);}}));
 const target=resolve(temporary);
 assert.ok(target.startsWith(resolve(tmpdir())+'\\weiheng-web-evidence-'));
 await rm(temporary,{recursive:true,force:true,maxRetries:4,retryDelay:200}).catch(()=>{});
}

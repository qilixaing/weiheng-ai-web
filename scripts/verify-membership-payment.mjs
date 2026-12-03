import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,writeFile,mkdir,rm,access} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {randomBytes} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {createServer} from 'node:net';
import {once} from 'node:events';
import {setTimeout as pause} from 'node:timers/promises';
import {AuthStore} from '../auth-store.mjs';
import {PRIVACY_POLICY_VERSION} from '../src/lib/privacyPolicy.js';
const root=process.cwd(),temporary=await mkdtemp(join(tmpdir(),'weiheng-payment-evidence-'));
const children=[],pending=new Map();
let ws,id=0;
async function until(check,label,timeout=12000){
 const end=Date.now()+timeout;
 while(Date.now()<end){try{const value=await check();if(value)return value;}catch{}await pause(100);}
 throw Error('Timeout: '+label);
}
const password=randomBytes(16).toString('hex'),email='payment-fixture@example.test';
async function start(mode){
 const probe=createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');const port=probe.address().port;await new Promise(resolve=>probe.close(resolve));
 const directory=join(temporary,mode);await mkdir(directory);
 const store=new AuthStore(root,directory);store.ensureLocalTestAccount(email,password);store.db.close();
 const guard=join(temporary,'guard.mjs');
 await writeFile(guard,`import {appendFileSync} from 'node:fs';const original=globalThis.fetch;globalThis.fetch=(url,...args)=>{if(new URL(String(url)).hostname.endsWith('weixin.qq.com')){appendFileSync(process.env.DEMO_NETWORK_AUDIT,'blocked\\n');throw Error('Official payment network blocked');}return original(url,...args);};`);
 const child=spawn(process.execPath,['--import',pathToFileURL(guard).href,'server.mjs'],{cwd:root,windowsHide:true,stdio:['ignore','ignore','inherit'],env:{...process.env,PORT:String(port),HOST:'127.0.0.1',VITABALANCE_DATA_DIR:directory,PAYMENT_MODE:mode,WECHAT_PAY_ENABLED:'0',DEEPSEEK_API_KEY:'',WEIHENG_ENABLE_LOCAL_TEST_ACCOUNT:'0',WEIHENG_ENABLE_JUDGE_ACCOUNT:'0',JUDGE_ACCOUNTS:'',DEMO_NETWORK_AUDIT:join(directory,'network.txt')}});
 children.push(child);
 const base='http://127.0.0.1:'+port;
 await until(async()=>{if(child.exitCode!==null)throw Error('Server exited');return(await fetch(base+'/api/app/version')).ok;},'server '+mode);
 return {base,directory};
}
function cdp(method,params={}){
 return new Promise((resolve,reject)=>{
  const current=++id,timer=setTimeout(()=>{pending.delete(current);reject(Error('CDP '+method));},10000);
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
 const demo=await start('demo'),production=await start('production');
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
 await cdp('Page.navigate',{url:demo.base+'/membership'});
 await until(()=>evaluate("!!document.querySelector('.vb-credit-balance')"),'guest membership');
 assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
 await evaluate(`fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:${JSON.stringify(email)},password:${JSON.stringify(password)},acceptTerms:true,privacyPolicyVersion:${JSON.stringify(PRIVACY_POLICY_VERSION)}})}).then(response=>{if(!response.ok)throw Error('Fixture login');return true;})`);
 await cdp('Page.reload');
 await until(()=>evaluate("document.querySelector('.vb-wechat-recharge')?.textContent.includes('演示支付·本地模拟·不真实扣款')"),'demo banner');
 const before=await evaluate("fetch('/api/membership').then(r=>r.json())");
 assert.equal(before.balance,0);
 await evaluate("(()=>{const select=document.querySelector('.vb-wechat-recharge select');select.value='standard-month';select.dispatchEvent(new Event('change',{bubbles:true}));})()");
 await evaluate("document.querySelector('.vb-wechat-recharge form').requestSubmit()");
 await until(()=>evaluate("Array.from(document.querySelectorAll('.vb-wechat-recharge button')).some(button=>button.textContent.includes('本地模拟确认'))"),'created order');
 await evaluate("document.querySelector('.vb-wechat-recharge').scrollIntoView({block:'start'})");
 await capture('membership-demo-order-375.png');
 await evaluate("Array.from(document.querySelectorAll('.vb-wechat-recharge button')).find(button=>button.textContent.includes('本地模拟确认')).click()");
 await until(()=>evaluate("document.querySelector('.vb-wechat-recharge')?.textContent.includes('演示回调已验证')"),'demo settled');
 const after=await evaluate("fetch('/api/membership?history=1').then(r=>r.json())");
 assert.equal(after.tier,'standard');assert.equal(after.balance,3000);assert.equal(after.ledger[0].reason,'demo_topup');
 assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
 assert.equal(await evaluate("Array.from(document.querySelectorAll('.vb-membership-page>.vb-glass')).every(node=>node.getBoundingClientRect().right<=innerWidth+1)"),true,'Membership cards must fit viewport');
 await capture('membership-demo-success-375.png');
 assert.equal(officialRequests,0);
 const serverAttempts=await readFile(join(demo.directory,'network.txt'),'utf8').catch(()=> '');
 assert.equal(serverAttempts,'');
 await cdp('Network.clearBrowserCookies');
 await cdp('Page.navigate',{url:production.base+'/membership'});
 await until(()=>evaluate("!!document.querySelector('.vb-credit-balance')"),'production membership');
 assert.equal(await evaluate("document.querySelector('.vb-membership-page')?.textContent.includes('微信支付暂未开放')"),true);
 assert.equal(await evaluate("!!document.querySelector('.vb-wechat-recharge')"),false);
 assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
 await until(()=>evaluate("!document.querySelector('#boot-screen')"),'boot ready');
 await capture('membership-production-closed-375.png');
 const status=await evaluate("fetch('/api/membership/recharge').then(r=>r.json())");
 assert.equal(status.mode,'production');assert.equal(status.available,false);
 await writeFile('docs/payment-demo-evidence.json',JSON.stringify({kind:'演示支付·本地模拟·不真实扣款',at:new Date().toISOString(),database:'独立临时数据库、临时账号',before:{tier:before.tier,balance:before.balance},after:{tier:after.tier,balance:after.balance,ledger:after.ledger},network:{browserOfficialRequests:officialRequests,serverOfficialAttempts:0},production:status,viewport:375},null,2)+'\n');
 console.log(JSON.stringify({demo:'下单→本地签名回调→3000积分到账→标准版生效',officialRequests:0,productionClosed:true,viewport375:true,evidence:'docs/payment-demo-evidence.json'},null,2));
}finally{
 ws?.close();
 await Promise.all(children.map(async child=>{if(child.exitCode===null){const done=once(child,'exit');child.kill();await Promise.race([done,pause(3000)]);}}));
 const target=resolve(temporary);
 assert.ok(target.startsWith(resolve(tmpdir())+'\\weiheng-payment-evidence-'));
 await rm(temporary,{recursive:true,force:true,maxRetries:4,retryDelay:200}).catch(()=>{});
}

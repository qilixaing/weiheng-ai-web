import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:net';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {createSecurityHeaders} from '../server/security-headers.mjs';

test('security policy hashes the current boot scripts and only enables HSTS in production',async()=>{
 const original=await readFile(new URL('../index.html',import.meta.url),'utf8'),html=original.replace(/\r\n?/g,'\n');
 const dev=createSecurityHeaders(html),prod=createSecurityHeaders(html,{production:true});
 assert.deepEqual(createSecurityHeaders(original),dev);
 assert.equal(dev['Strict-Transport-Security'],undefined);
 assert.match(prod['Strict-Transport-Security'],/max-age=31536000/);
 const csp=dev['Content-Security-Policy'];
 for(const rule of ["default-src 'self'","img-src 'self' data:","connect-src 'self'","style-src 'self' 'unsafe-inline'","frame-ancestors 'none'"])assert.ok(csp.includes(rule));
 assert.ok(!csp.includes("'unsafe-eval'"));
 for(const match of html.matchAll(/<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi))assert.ok(csp.includes(createHash('sha256').update(match[1]).digest('base64')));
 assert.ok(!csp.includes(createHash('sha256').update('location.reload()').digest('base64')));
 for(const tag of ['og:title','og:description','og:image','twitter:card'])assert.ok(html.includes(tag));
});

test('all seven workspace routes refresh through the real HTTP server with security headers, including errors and assets',async t=>{
 const temporary=await mkdtemp(join(tmpdir(),'weiheng-web-finish-'));
 const probe=createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');const port=probe.address().port;await new Promise(resolve=>probe.close(resolve));
 const child=spawn(process.execPath,['server.mjs'],{cwd:fileURLToPath(new URL('../',import.meta.url)),windowsHide:true,stdio:'ignore',env:{...process.env,PORT:String(port),HOST:'127.0.0.1',VITABALANCE_DATA_DIR:temporary,NODE_ENV:'production',PAYMENT_MODE:'production',WECHAT_PAY_ENABLED:'0',WEIHENG_ENABLE_LOCAL_TEST_ACCOUNT:'0',WEIHENG_ENABLE_JUDGE_ACCOUNT:'0',JUDGE_ACCOUNTS:'',DEEPSEEK_API_KEY:''}});
 t.after(async()=>{child.kill();if(child.exitCode===null)await Promise.race([once(child,'exit'),new Promise(resolve=>setTimeout(resolve,2000))]);await rm(temporary,{recursive:true,force:true,maxRetries:3,retryDelay:100});});
 const base='http://127.0.0.1:'+port;
 let ready=false;for(let attempt=0;attempt<80;attempt++){if(child.exitCode!==null)throw Error('test server exited');try{ready=(await fetch(base+'/api/app/version')).ok;if(ready)break;}catch{}await new Promise(resolve=>setTimeout(resolve,100));}assert.equal(ready,true);
 for(const path of ['/','/chat','/diary','/plan','/analysis','/foods','/profile','/about','/about/','/styles.css','/api/app/version','/does-not-exist']){
  const response=await fetch(base+path);
  assert.equal(response.status,path==='/does-not-exist'?404:200,path);
  assert.ok(response.headers.get('content-security-policy'),path);
  assert.equal(response.headers.get('x-content-type-options'),'nosniff',path);
  assert.equal(response.headers.get('referrer-policy'),'strict-origin-when-cross-origin',path);
  assert.equal(response.headers.get('x-frame-options'),'DENY',path);
  assert.ok(response.headers.get('strict-transport-security'),path);
  if(/^\/(chat|diary|plan|analysis|foods|profile|about)\/?$/.test(path)){
   assert.match(response.headers.get('content-type'),/text\/html/);
   assert.match(await response.text(),/id="boot-screen"/);
   const head=await fetch(base+path,{method:'HEAD'});assert.equal(head.status,200);assert.equal(await head.text(),'');
  }
 }
 assert.equal((await fetch(base+'/backend')).status,404);
 // Recognition model/runtime are server-only; there is no client model download.
 assert.equal((await fetch(base+'/assets/speech/vosk-cn-0.22.tar.gz',{method:'HEAD'})).status,404);
 assert.equal((await fetch(base+'/server/models/vosk-cn-0.22.tar.gz',{method:'HEAD'})).status,404);
 assert.ok(!(await fetch(base+'/chat')).headers.get('content-security-policy').includes("'unsafe-eval'"));
 assert.equal((await fetch(base+'/api/speech/transcribe',{method:'GET'})).status,405);
 const invalidAudio=await fetch(base+'/api/speech/transcribe',{method:'POST',headers:{'Content-Type':'audio/wav'},body:'bad wav'});
 assert.equal(invalidAudio.status,400);
 const foreignAudio=await fetch(base+'/api/speech/transcribe',{method:'POST',headers:{'Content-Type':'audio/wav',Origin:'https://different-site.test'},body:'bad wav'});
 assert.equal(foreignAudio.status,403);
 assert.equal((await fetch(base+'/api/admin/overview')).status,401);
 for(const path of ['/data/vitabalance.sqlite','/data%5cvitabalance.sqlite','/node_modules/vue/package.json','/scripts/evidence-session.mjs','/docs/trial-record-submitted-original.csv','/docs/trial-submission-review.json','/.env','/server%5cmembership.mjs'])assert.equal((await fetch(base+path)).status,404,path);
});

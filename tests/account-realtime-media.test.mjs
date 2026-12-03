import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import { AuthStore } from '../auth-store.mjs';
import { PRIVACY_POLICY_VERSION } from '../src/lib/privacyPolicy.js';

async function freePort(){const listener=createServer();listener.listen(0,'127.0.0.1');await once(listener,'listening');const port=listener.address().port;listener.close();await once(listener,'close');return port;}
async function ready(base,child){for(let i=0;i<80;i++){if(child.exitCode!==null)throw Error('测试服务提前退出');try{if((await fetch(base+'/api/app/version')).ok)return;}catch{}await new Promise(resolve=>setTimeout(resolve,100));}throw Error('测试服务未启动');}
async function login(base,email,password){const response=await fetch(base+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password,acceptTerms:true,privacyPolicyVersion:PRIVACY_POLICY_VERSION})});assert.equal(response.status,200);return{cookie:response.headers.get('set-cookie').split(';')[0],user:(await response.json()).user};}
async function nextEvent(reader){const decoder=new TextDecoder();let buffer='';for(;;){const {value,done}=await reader.read();if(done)throw Error('事件流提前结束');buffer+=decoder.decode(value,{stream:true});const line=buffer.split('\n').find(text=>text.startsWith('data: '));if(line)return JSON.parse(line.slice(6));}}

test('local judge role, per-account photos, chat, and live change notifications',async t=>{
 const root=mkdtempSync(join(tmpdir(),'weiheng-sync-')),port=await freePort(),base=`http://127.0.0.1:${port}`;
 const store=new AuthStore(root,join(root,'data'));
 store.ensureLocalTestAccount('ordinary@example.test','ordinary-password-123');store.db.close();
 const child=spawn(process.execPath,['server.mjs'],{cwd:fileURLToPath(new URL('..',import.meta.url)),env:{...process.env,PORT:String(port),HOST:'127.0.0.1',VITABALANCE_DATA_DIR:join(root,'data'),WEIHENG_ENABLE_LOCAL_TEST_ACCOUNT:'1',WEIHENG_LOCAL_TEST_EMAIL:'judge@example.test',WEIHENG_LOCAL_TEST_PASSWORD:'judge-password-123',WEIHENG_ENABLE_JUDGE_ACCOUNT:'0',JUDGE_ACCOUNTS:''},stdio:'ignore'});
 t.after(async()=>{child.kill();if(child.exitCode===null)await Promise.race([once(child,'exit'),new Promise(resolve=>setTimeout(resolve,2000))]);rmSync(root,{recursive:true,force:true});});
 await ready(base,child);
 const judge=await login(base,'12345678w','judge-password-123');assert.equal(judge.user.role,'judge');
 const secondDevice=await login(base,'12345678w','judge-password-123');assert.notEqual(secondDevice.cookie,judge.cookie);
 const other=await login(base,'ordinary@example.test','ordinary-password-123');assert.equal(other.user.role,'user');
 const stream=await fetch(base+'/api/sync/events',{headers:{Cookie:secondDevice.cookie},signal:AbortSignal.timeout(5000)});assert.equal(stream.status,200);
 const reader=stream.body.getReader();t.after(()=>reader.cancel().catch(()=>{}));
 const photo={id:'photo-test-1',date:'2026-11-27',name:'sample.jpg',source:'本地图片',dataUrl:'data:image/jpeg;base64,/9j/2Q=='};
 const saved=await fetch(base+'/api/media',{method:'PUT',headers:{Cookie:judge.cookie,'Content-Type':'application/json','X-Sync-Client':'test-device-b'},body:JSON.stringify({kind:'photo',id:photo.id,value:photo,expectedUserId:judge.user.id})});assert.equal(saved.status,200);
 assert.deepEqual(await nextEvent(reader),{type:'media',origin:'test-device-b'});
 const read=await fetch(base+'/api/media?kind=photo&id=photo-test-1',{headers:{Cookie:secondDevice.cookie}});assert.equal(read.status,200);assert.deepEqual((await read.json()).value,photo);
 assert.equal((await fetch(base+'/api/media?kind=photo&id=photo-test-1',{headers:{Cookie:other.cookie}})).status,404);
 const invalid=await fetch(base+'/api/media',{method:'PUT',headers:{Cookie:judge.cookie,'Content-Type':'application/json'},body:JSON.stringify({kind:'photo',id:'bad-photo',value:{...photo,id:'bad-photo',dataUrl:'data:text/html;base64,PHNjcmlwdD4='},expectedUserId:judge.user.id})});assert.equal(invalid.status,400);
 const workspace={drafts:{'2026-11-27':{date:'2026-11-27',photoId:photo.id,recognition:{status:'complete',items:[{name:'合成测试食物',grams:120}]}}},records:[]};
 const data=await fetch(base+'/api/data',{method:'PUT',headers:{Cookie:judge.cookie,'Content-Type':'application/json','X-Sync-Client':'test-device-b'},body:JSON.stringify({localState:JSON.stringify(workspace),expectedUserId:judge.user.id})});assert.equal(data.status,200);
 assert.deepEqual(await nextEvent(reader),{type:'data',origin:'test-device-b'});
 const restored=JSON.parse((await (await fetch(base+'/api/data',{headers:{Cookie:secondDevice.cookie}})).json()).data.localState);
 assert.equal(restored.drafts['2026-11-27'].recognition.items[0].grams,120);
 assert.equal((await (await fetch(base+'/api/data',{headers:{Cookie:other.cookie}})).json()).data.localState,null);
 const message={id:'m1',role:'user',content:'合成测试消息',createdAt:'2026-11-27T00:00:00.000Z'};
 const chat=await fetch(base+'/api/chat',{method:'PUT',headers:{Cookie:judge.cookie,'Content-Type':'application/json','X-Sync-Client':'test-device-b'},body:JSON.stringify({threads:[{id:'t1',date:'2026-11-27',createdAt:'2026-11-27T00:00:00.000Z',messages:[message]}],expectedUserId:judge.user.id})});assert.equal(chat.status,200);
 assert.deepEqual(await nextEvent(reader),{type:'chat',origin:'test-device-b'});
 assert.equal((await (await fetch(base+'/api/chat',{headers:{Cookie:secondDevice.cookie}})).json()).state.threads[0].messages[0].content,'合成测试消息');
 assert.equal((await (await fetch(base+'/api/chat',{headers:{Cookie:other.cookie}})).json()).state.threads.length,0);
 await reader.cancel();
 const newer={...photo,id:'photo-test-2',createdAt:'2026-11-27T12:00:00.000Z'};
 const chatImage={id:'chat-image-test-1',kind:'image',name:'chat.jpg',dataUrl:photo.dataUrl};
 const writeMedia=(kind,value)=>fetch(base+'/api/media',{method:'PUT',headers:{Cookie:judge.cookie,'Content-Type':'application/json'},body:JSON.stringify({kind,id:value.id,value,expectedUserId:judge.user.id})});
 const readMedia=(kind,id)=>fetch(`${base}/api/media?kind=${kind}&id=${id}`,{headers:{Cookie:secondDevice.cookie}});
 assert.equal((await writeMedia('photo',newer)).status,200);
 assert.equal((await writeMedia('photo',photo)).status,200);
 assert.equal((await readMedia('photo',photo.id)).status,404);
 assert.deepEqual((await (await readMedia('photo',newer.id)).json()).value,newer);
 assert.equal((await writeMedia('chat-image',chatImage)).status,200);
 assert.deepEqual((await (await readMedia('chat-image',chatImage.id)).json()).value,chatImage);
 assert.equal((await fetch(base+'/api/data',{method:'DELETE',headers:{Cookie:judge.cookie}})).status,200);
 assert.equal((await readMedia('photo',newer.id)).status,404);
 assert.equal((await (await fetch(base+'/api/chat',{headers:{Cookie:judge.cookie}})).json()).state.threads.length,0);
});

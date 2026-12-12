import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {parse,compileScript} from '@vue/compiler-sfc';
import {createRenderer,nextTick} from 'vue';

test('registration hides only a server-accepted captcha; failures, resends, changed email and stale replies cannot reuse it',async()=>{
 const directory=await mkdtemp(join(tmpdir(),'weiheng-captcha-ui-'));
 const original={window:globalThis.window,document:globalThis.document,Document:globalThis.Document,ShadowRoot:globalThis.ShadowRoot,fetch:globalThis.fetch,setInterval:globalThis.setInterval,clearInterval:globalThis.clearInterval};
 const vueUrl=pathToFileURL(createRequire(import.meta.url).resolve('vue')).href;
 let app,captchaCalls=0,sendCalls=0,rejectSend=true,deferred;
 const timers=new Map();let timerId=0;
 try{
  globalThis.Document=class {};globalThis.ShadowRoot=class {};globalThis.window={location:{hostname:'localhost'}};globalThis.document={activeElement:null};
  globalThis.setInterval=callback=>{timers.set(++timerId,callback);return timerId;};globalThis.clearInterval=id=>timers.delete(id);
  globalThis.fetch=async path=>{
   if(path==='/api/auth/captcha'){captchaCalls++;return new Response(JSON.stringify({image:'data:image/png;base64,synthetic-ui-test',captchaId:'mock-challenge-'+captchaCalls}));}
   assert.equal(path,'/api/auth/request-code');sendCalls++;
   if(deferred)return deferred;
   return new Response(JSON.stringify(rejectSend?{error:'图形验证码错误'}:{ok:true,resendAfterSeconds:60}),{status:rejectSend?400:200});
  };
  await writeFile(join(directory,'stub.mjs'),`import {ref} from ${JSON.stringify(vueUrl)}; export const accountUser=ref(null),accountSyncStatus=ref('guest'),lastAccountSync=ref(null),lastChatSync=ref(null),chatSyncStatus=ref('guest'),accountConflict=ref([]),mediaSyncStatus=ref('synced'); export const signInOrRegister=async()=>{},signOut=async()=>{},retryAccountSync=()=>{},exportSyncBackup=()=>'';`);
  const {descriptor}=parse(await readFile(new URL('../src/components/AccountDialog.vue',import.meta.url),'utf8'));
  let code=compileScript(descriptor,{id:'captcha-ui',inlineTemplate:true}).content;
  code=code.replace("import AppIcon from './AppIcon.vue';","const AppIcon=()=>null;");
  code=code.replace(/from (["'])vue\1/g,'from '+JSON.stringify(vueUrl)).replace("'../lib/storageScope.js'",JSON.stringify(pathToFileURL(join(directory,'stub.mjs')).href)).replace("'../lib/accountMedia.js'",JSON.stringify(pathToFileURL(join(directory,'stub.mjs')).href)).replace("'../lib/privacyPolicy.js'",JSON.stringify(new URL('../src/lib/privacyPolicy.js',import.meta.url).href));
  await writeFile(join(directory,'component.mjs'),code);const {default:Dialog}=await import(pathToFileURL(join(directory,'component.mjs')).href);
  const node=(tag,text='')=>({tag,tagName:tag.toUpperCase(),text,props:{},children:[],parent:null,getRootNode(){return globalThis.document;},addEventListener(){},removeEventListener(){},getAttribute(key){return this.props[key];},setAttribute(key,value){this.props[key]=value;}});
  const renderer=createRenderer({createElement:tag=>node(tag),createText:text=>node('#text',text),createComment:text=>node('#comment',text),setText:(el,text)=>el.text=text,setElementText:(el,text)=>{el.text=text;el.children=[];},parentNode:el=>el.parent,nextSibling:el=>el.parent?.children[el.parent.children.indexOf(el)+1]||null,patchProp:(el,key,_old,value)=>el.props[key]=value,insert(el,parent,anchor){if(el.parent){const old=el.parent.children.indexOf(el);if(old>=0)el.parent.children.splice(old,1);}el.parent=parent;const index=parent.children.indexOf(anchor);if(index<0)parent.children.push(el);else parent.children.splice(index,0,el);},remove(el){if(el.parent){const i=el.parent.children.indexOf(el);if(i>=0)el.parent.children.splice(i,1);}}});
  const root=node('root');app=renderer.createApp(Dialog);app.mount(root);
  const all=el=>[el,...el.children.flatMap(all)],text=el=>el.text+el.children.map(text).join('');
  const button=label=>all(root).find(el=>el.tag==='button'&&text(el)===label);
  const input=placeholder=>all(root).find(el=>el.tag==='input'&&el.props.placeholder===placeholder);
  const settle=async()=>{for(let n=0;n<8;n++)await Promise.resolve();await nextTick();};
  const fill=async(placeholder,value)=>{input(placeholder).props['onUpdate:modelValue'](value);await settle();};
  const send=async()=>{const control=all(root).find(el=>el.tag==='button'&&text(el)==='获取验证码');assert.ok(control);await control.props.onClick();await settle();};
  await button('注册').props.onClick();await settle();await fill('name@example.com','student@example.test');await fill('4位图形验证码','ABCD');
  await send();assert.ok(input('4位图形验证码'));assert.ok(text(root).includes('图形验证码错误'));
  rejectSend=false;await fill('4位图形验证码','ABCD');const before=captchaCalls;await send();assert.equal(input('4位图形验证码'),undefined);assert.equal(captchaCalls,before,'success must not silently load another captcha');assert.ok(input('6 位验证码'),'email code is still required to finish registration');
  for(let i=0;i<60;i++)for(const tick of [...timers.values()])tick();await settle();const sentBefore=sendCalls;await send();assert.ok(input('4位图形验证码'));assert.equal(sendCalls,sentBefore,'resend must show a new challenge before another email request');
  await fill('4位图形验证码','ABCD');await send();assert.equal(input('4位图形验证码'),undefined);await fill('6 位验证码','123456');await fill('name@example.com','other@example.test');assert.ok(input('4位图形验证码'));assert.equal(input('6 位验证码').value,'');
  for(let i=0;i<60;i++)for(const tick of [...timers.values()])tick();await settle();
  let release;deferred=new Promise(resolve=>{release=resolve;});await fill('4位图形验证码','ABCD');const pending=send();await settle();await fill('name@example.com','changed@example.test');release(new Response(JSON.stringify({ok:true})));await pending;assert.ok(input('4位图形验证码'),'a reply for the previous email must not hide verification');
  await button('登录').props.onClick();await settle();await button('注册').props.onClick();await settle();assert.ok(input('4位图形验证码'));
 }finally{app?.unmount();Object.assign(globalThis,original);await rm(directory,{recursive:true,force:true});}
});

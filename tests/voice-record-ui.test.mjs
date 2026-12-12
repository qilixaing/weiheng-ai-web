import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {parse,compileScript} from '@vue/compiler-sfc';
import {createRenderer,nextTick,h,ref} from 'vue';
import {transpileModule,ModuleKind,ScriptTarget} from 'typescript';
import {voiceFoodOptions} from '../src/lib/voiceFoodMatch.js';

test('food matching rejects prototype names and keeps plain foods separate from composite dishes',()=>{
 for(const name of ['constructor','toString','__proto__'])assert.deepEqual(voiceFoodOptions(name),[]);
 const legs=voiceFoodOptions('鸡腿');assert.ok(legs.some(x=>x.name.includes('生')));assert.ok(legs.some(x=>x.name.includes('烤熟')));
 assert.ok(legs.every(x=>!x.name.includes('堡')));
 assert.deepEqual(voiceFoodOptions('rice'),voiceFoodOptions('米饭'));
});

test('confirmation UI preserves alternatives, blocks stale transcripts, rejects failed saves and ignores cancelled detail loads',async()=>{
 const directory=await mkdtemp(join(tmpdir(),'weiheng-voice-ui-'));
 const vueUrl=pathToFileURL(createRequire(import.meta.url).resolve('vue')).href;
 const original={Document:globalThis.Document,ShadowRoot:globalThis.ShadowRoot,document:globalThis.document};
 let app;
 try{
  globalThis.Document=class {};globalThis.ShadowRoot=class {};globalThis.document={activeElement:null};
  await writeFile(join(directory,'stub.mjs'),`import {h} from ${JSON.stringify(vueUrl)};
export default {setup(_, {slots,emit}){return()=>h('section',{},[h('button',{onClick:()=>emit('close')},'关闭测试卡'),slots.default?.()]);}};
export const currentActor=()=> 'isolated-test';
let pending=null;export function deferDetails(){let release;pending=new Promise(resolve=>release=resolve);return()=>{release();pending=null;};}
export async function ensureFoodDetails(){if(pending)await pending;}`);
  const stubUrl=pathToFileURL(join(directory,'stub.mjs')).href;
  const {descriptor}=parse(await readFile(new URL('../src/components/VoiceRecordCard.vue',import.meta.url),'utf8'));
  let code=compileScript(descriptor,{id:'voice-record-ui',inlineTemplate:true}).content;
  code=code.replace(/from (["'])vue\1/g,'from '+JSON.stringify(vueUrl));
  code=code.replace(/from (['"])([^'"]+)\1/g,(whole,quote,path)=>{
   if(!path.startsWith('.'))return whole;
   if(path.endsWith('.vue')||path.endsWith('/storageScope.js')||path.endsWith('/catalogue.js'))return 'from '+JSON.stringify(stubUrl);
   return 'from '+JSON.stringify(new URL('../src/components/'+path,import.meta.url).href);
  });
  await writeFile(join(directory,'component.mjs'),code);
  const {default:Card}=await import(pathToFileURL(join(directory,'component.mjs')).href),stub=await import(stubUrl);
  const node=(tag,text='')=>({tag,tagName:tag.toUpperCase(),text,props:{},children:[],parent:null,multiple:false,selectedIndex:-1,getRootNode(){return globalThis.document;},get options(){return this.children.filter(x=>x.tag==='option');},addEventListener(){},removeEventListener(){},getAttribute(key){return this.props[key];},setAttribute(key,value){this.props[key]=value;}});
  const renderer=createRenderer({createElement:tag=>node(tag),createText:text=>node('#text',text),createComment:text=>node('#comment',text),setText:(el,text)=>el.text=text,setElementText:(el,text)=>{el.text=text;el.children=[];},parentNode:el=>el.parent,nextSibling:el=>el.parent?.children[el.parent.children.indexOf(el)+1]||null,patchProp:(el,key,_old,value)=>{el.props[key]=value;if(key==='value'){el.value=value;el._value=value;}},insert(el,parent,anchor){if(el.parent){const i=el.parent.children.indexOf(el);if(i>=0)el.parent.children.splice(i,1);}el.parent=parent;const i=parent.children.indexOf(anchor);if(i<0)parent.children.push(el);else parent.children.splice(i,0,el);},remove(el){if(el.parent){const i=el.parent.children.indexOf(el);if(i>=0)el.parent.children.splice(i,1);}}});
  const root=node('root'),confirmed=[];let saved=0,closed=0;
  const mount=transcript=>{app=renderer.createApp(Card,{transcript,date:'2026-12-01',onConfirm:value=>confirmed.push(value),onSaved:()=>saved++,onClose:()=>closed++});app.mount(root);};
  const all=el=>[el,...el.children.flatMap(all)],text=el=>el.text+el.children.map(text).join('');
  const button=label=>all(root).find(el=>el.tag==='button'&&text(el)===label);
  const field=label=>all(root).find(el=>el.props['aria-label']===label);
  const settle=async()=>{for(let i=0;i<8;i++)await Promise.resolve();await nextTick();};
  const fill=async(label,value)=>{field(label).props['onUpdate:modelValue'](value);await settle();};
  mount('二两米饭一个鸡腿');await settle();
  assert.equal(field('食物克数 1').value,100);assert.equal(field('食物克数 2').value,100);
  const options=field('匹配食物 2').options.map(x=>x.props.value).filter(Boolean);assert.ok(options.length>=2);
  await fill('匹配食物 2',options[0]);assert.equal(field('食物名称 2').value,'鸡腿');
  assert.deepEqual(field('匹配食物 2').options.map(x=>x.props.value).filter(Boolean),options);
  await fill('匹配食物 2',options[1]);await fill('匹配食物 2','');assert.equal(field('食物名称 2').value,'鸡腿');
  await fill('修正语音识别原文','一碗米饭');assert.equal(button('确认写入日记').props.disabled,true);assert.match(text(root),/原文已修改/);
  await button('确认写入日记').props.onClick();assert.equal(confirmed.length,0);
  await button('按修正文字重新解析').props.onClick();await settle();assert.equal(field('食物克数 1').value,150);assert.equal(field('食物名称 2'),undefined);
  await fill('食物克数 1',0);assert.equal(button('确认写入日记').props.disabled,true);
  await fill('食物克数 1',150);await button('确认写入日记').props.onClick();await settle();assert.equal(confirmed.length,1);
  await button('正在保存…').props.onClick();assert.equal(confirmed.length,1,'repeated click must not emit a second write');
  confirmed[0].onResult({ok:false,error:'隔离存储写入失败'});await settle();assert.equal(saved,0);assert.match(text(root),/隔离存储写入失败/);
  await button('确认写入日记').props.onClick();await settle();assert.equal(confirmed[0].confirmationId,confirmed[1].confirmationId);
  confirmed[1].onResult({ok:true});await settle();assert.equal(saved,1);app.unmount();
  mount('一个鸡蛋灌饼');await settle();assert.equal(button('确认写入日记').props.disabled,true);await button('仅保留文字').props.onClick();assert.equal(closed,1);assert.equal(confirmed.length,2);app.unmount();
  mount('hello hello,我吃了红烧牛肉面，没有吃鸡蛋。');await settle();
  assert.equal(field('食物名称 1').value,'红烧牛肉面');assert.equal(field('食物名称 2'),undefined);
  assert.equal(button('确认写入日记').props.disabled,true,'an unweighed dish still needs its grams confirmed');
  assert.match(text(root),/未加入否定/);assert.equal(confirmed.length,2);app.unmount();
  mount('一个鸡腿');await settle();await fill('匹配食物 1',options[0]);const release=stub.deferDetails();
  const pending=button('确认写入日记').props.onClick();await settle();app.unmount();app=null;release();await pending;assert.equal(confirmed.length,2,'a cancelled pending lookup must not save');
 }finally{app?.unmount();Object.assign(globalThis,original);assert.ok(resolve(directory).startsWith(resolve(tmpdir())+'\\'));await rm(directory,{recursive:true,force:true});}
});

test('assistant fills speech without opening a card; explicit recognition uses current text and ignores empty or inactive requests',async()=>{
 const directory=await mkdtemp(join(tmpdir(),'weiheng-voice-auto-'));
 const vueUrl=pathToFileURL(createRequire(import.meta.url).resolve('vue')).href;
 const original={window:globalThis.window,document:globalThis.document,fetch:globalThis.fetch};let app;
 try{
  globalThis.window=new EventTarget();globalThis.document=new EventTarget();
  globalThis.fetch=async()=>new Response('{}');
  const stubUrl=pathToFileURL(join(directory,'stub.mjs')).href;
  await writeFile(join(directory,'stub.mjs'),`import {ref} from ${JSON.stringify(vueUrl)};
export {appendSpeechDraft} from ${JSON.stringify(new URL('../src/lib/speechInput.js',import.meta.url).href)};
export default {render:()=>null};
export const writes=new Map(),actor=ref('isolated-test'),accountUser=ref(null),chatSyncStatus=ref('guest');
export const appStorage={getItem:key=>writes.get(key)||null,setItem:(key,value)=>writes.set(key,value)};
export const currentActor=()=>actor.value,clearSyncedChat=()=>{},syncChat=()=>{},stopSpeechOutput=()=>{},insufficientCredits=()=>false,currentCreditCost=()=>10;
let options;export const counters={cancel:0};export function createSpeechInput(value){options=value;return {start(){},stop(){},cancel(){counters.cancel++;},dispose(){}};}export const deliver=text=>options.onTranscript(text),setPhase=phase=>options.onState({phase,interim:'',message:'',error:false});
export const useChatScroll=()=>({showJump:ref(false),onScroll(){},onContentLoad(){},jumpToLatest(){}}),useChatGlassLayout=()=>{};
export const selectChatThreads=(_stored,active)=>({...active}),isAppResetting=()=>false;
export const aiStream=()=>{throw Error('must not send chat');},aiDisplayName=()=>'',appendPendingAssistantMessage=()=>{},requestedDocumentFormat=()=>'',buildConversationMemory=()=>'',snapshotChatProfile=()=>null;
export const prepareChatAttachment=()=>{},saveChatAttachment=()=>{},loadChatAttachment=()=>{},deleteChatAttachment=()=>{},uploadAccountImage=()=>{},chatFileKind=()=>'';
export const CHAT_ATTACHMENT_ACCEPT='',MAX_CHAT_ATTACHMENTS=3,MAX_HISTORY_ATTACHMENT_TEXT=1000,MAX_HISTORY_IMAGES=3;`);
  const {descriptor}=parse(await readFile(new URL('../src/pages/AiDietAssistantPage.vue',import.meta.url),'utf8'));
  let code=transpileModule(compileScript(descriptor,{id:'voice-auto'}).content,{compilerOptions:{module:ModuleKind.ESNext,target:ScriptTarget.ES2022}}).outputText;
  code=code.replace(/from (['"])([^'"]+)\1/g,(whole,quote,path)=>{
   if(path==='vue')return 'from '+JSON.stringify(vueUrl);
   if(!path.startsWith('.'))return whole;
   if(path.endsWith('/voiceMeal.js')||path.endsWith('/foodNutrition.js')||path.endsWith('/recentConversations.js')||path.endsWith('/chatThreadMetadata.js'))return 'from '+JSON.stringify(new URL('../src/pages/'+path,import.meta.url).href);
   return 'from '+JSON.stringify(stubUrl);
  });
  await writeFile(join(directory,'assistant.mjs'),code);
  const {default:Assistant}=await import(pathToFileURL(join(directory,'assistant.mjs')).href),stub=await import(stubUrl);
  Assistant.render=()=>null;
  const renderer=createRenderer({createComment:()=>({}),insert(){},remove(){},parentNode:()=>null,nextSibling:()=>null});
  const active=ref(true),date=ref(''),proposals=[],cancellations=[];
  app=renderer.createApp({render:()=>h(Assistant,{active:active.value,initialDate:date.value,records:[],targets:null,profile:null,'onPropose-voice-record':x=>proposals.push(x),'onCancel-voice-record':()=>cancellations.push(1)})});app.mount({});
  const setup=app._instance.subTree.component.setupState;
  const settle=async()=>{for(let i=0;i<8;i++)await Promise.resolve();await nextTick();};
  setup.recordVoiceDraft();setup.draft='   ';setup.recordVoiceDraft();assert.equal(proposals.length,0,'empty and whitespace drafts cannot open a card');
  setup.draft='原有未发送的问题';stub.deliver('二两米饭一个鸡腿');await settle();assert.equal(proposals.length,0,'completed speech must only fill the editor');
  const currentText=setup.draft;setup.recordVoiceDraft();await settle();
  assert.equal(proposals.length,1);assert.equal(proposals[0].transcript,currentText);assert.equal(proposals[0].actor,'isolated-test');assert.match(currentText,/原有未发送的问题/);
  proposals[0].onClose();assert.match(setup.draft,/二两米饭一个鸡腿/,'cancel keeps the recognized text');
  stub.deliver('今天吃了100克米饭');await settle();assert.equal(proposals.length,1);setup.draft='修正后吃了120克米饭';setup.recordVoiceDraft();assert.equal(proposals[1].transcript,'修正后吃了120克米饭');setup.draft+=' 用户补充';proposals[1].onSaved();assert.match(setup.draft,/用户补充/,'saving must not discard text edited after opening the card');
  setup.draft='一个鸡腿';stub.setPhase('listening');setup.recordVoiceDraft();assert.equal(proposals.length,2,'recording must finish before parsing');stub.setPhase('idle');setup.recordVoiceDraft();await settle();proposals[2].onSaved();assert.equal(setup.draft,'','saving clears only the unchanged text explicitly submitted for recognition');
  stub.deliver('我今天蛋白质够不够？');stub.deliver('明天计划吃两个鸡蛋');await settle();assert.equal(proposals.length,3,'questions and future plans do not open consumed-food cards');
  date.value='2026-12-01';await settle();assert.ok(cancellations.length);const cancellationsBefore=cancellations.length;stub.actor.value='other-isolated-test';await settle();assert.ok(cancellations.length>cancellationsBefore,'account change closes a pending proposal');
  const history={id:'sidebar-fixture',date:'2026-12-02',createdAt:'2026-12-02T08:00:00Z',messages:[{id:'sidebar-q',role:'user',content:'我的午餐记录',createdAt:'2026-12-02T08:00:00Z'}]};
  assert.equal(setup.historyOpen,false,'history starts collapsed');setup.toggleHistory();await settle();assert.equal(setup.historyOpen,true);setup.toggleHistory();await settle();assert.equal(setup.historyOpen,false,'the same icon toggles history closed');
  setup.threads.push(history);setup.historyOpen=true;setup.chooseHistory(history.id);await settle();assert.equal(setup.historyOpen,false,'selecting history closes the overlay');setup.draft='尚未发送的草稿';setup.openRecentThread(history.id);await settle();assert.equal(setup.currentThread.id,history.id);assert.equal(setup.date,history.date);assert.equal(setup.draft,'尚未发送的草稿','switching recent conversations preserves the unsent draft');
  await setup.manageRecentThread({id:history.id,action:'rename',title:'改过的标题'});await setup.manageRecentThread({id:history.id,action:'pin'});await settle();
  const persisted=JSON.parse(stub.writes.get('weiheng.ai-diet-chat.v1')).threads.find(t=>t.id===history.id);assert.equal(persisted.title,'改过的标题');assert.equal(persisted.pinned,true);assert.equal(persisted.messages[0].content,'我的午餐记录');
  setup.currentThread.messages.push({id:'pending-sidebar',role:'assistant',content:'',status:'sending'});await setup.manageRecentThread({id:history.id,action:'delete'});assert.ok(setup.threads.some(t=>t.id===history.id),'context actions are blocked while a response is streaming');setup.currentThread.messages.pop();
  await setup.manageRecentThread({id:history.id,action:'delete'});await settle();assert.ok(!setup.threads.some(t=>t.id===history.id));assert.ok(JSON.parse(stub.writes.get('weiheng.ai-diet-chat.v1')).deleted[history.id]>0,'deleting a recent conversation persists its sync tombstone');assert.notEqual(setup.currentThread.id,history.id,'deleting the active conversation selects a valid replacement');
  active.value=false;await settle();const lastDraft=setup.draft;stub.deliver('100克米饭');setup.recordVoiceDraft();await settle();assert.equal(proposals.length,3);assert.equal(setup.draft,lastDraft,'late speech after navigation must be ignored');
  assert.ok(stub.counters.cancel>0);assert.ok([...stub.writes.keys()].every(key=>key==='weiheng.ai-diet-chat.v1'),'no nutrition record writes before confirmation');
 }finally{app?.unmount();Object.assign(globalThis,original);assert.ok(resolve(directory).startsWith(resolve(tmpdir())+'\\'));await rm(directory,{recursive:true,force:true});}
});

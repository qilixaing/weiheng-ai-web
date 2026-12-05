import test from 'node:test';
import assert from 'node:assert/strict';
import {ref,createRenderer,nextTick} from 'vue';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
test('chat glass reserves measured toolbar clearance, follows resize, preserves hidden sizes and cleans up',async()=>{
 const saved=Object.fromEntries(['window','requestAnimationFrame','cancelAnimationFrame','ResizeObserver'].map(k=>[k,globalThis[k]]));
 const dir=await mkdtemp(join(tmpdir(),'weiheng-glass-layout-')),frames=new Map(),observers=[];let app,id=0,updates=0;
 try{
  globalThis.window=new EventTarget();globalThis.requestAnimationFrame=f=>{frames.set(++id,f);return id;};globalThis.cancelAnimationFrame=id=>frames.delete(id);
  globalThis.ResizeObserver=class{constructor(cb){this.callback=cb;this.elements=[];observers.push(this);}observe(e){this.elements.push(e);}disconnect(){this.elements=[];this.disconnected=true;}};
  const source=(await readFile(new URL('../src/composables/useChatGlassLayout.js',import.meta.url),'utf8')).replace("from 'vue'",'from '+JSON.stringify(import.meta.resolve('vue')));
  await writeFile(join(dir,'layout.mjs'),source);const {useChatGlassLayout}=await import(pathToFileURL(join(dir,'layout.mjs')).href);
  const values={},root=ref({style:{setProperty(k,v){values[k]=v;}}});let top=100,bottom=180;
  const header=ref({getBoundingClientRect:()=>({height:top})}),composer=ref({getBoundingClientRect:()=>({height:bottom})});
  const renderer=createRenderer({createComment:()=>({}),createText:()=>({}),createElement:()=>({}),insert(){},remove(){},setText(){},setElementText(){},parentNode(){return null;},nextSibling(){return null;},patchProp(){}});
  app=renderer.createApp({setup(){useChatGlassLayout({root,header,composer,onResize:()=>updates++});return()=>null;}});app.mount({});
  const flush=async()=>{await nextTick();for(const [id,f]of [...frames]){frames.delete(id);f();}};
  await flush();assert.deepEqual(values,{'--vb-chat-header-height':'100px','--vb-chat-composer-height':'180px'});assert.equal(updates,1);
  top=123.2;bottom=248.1;observers[0].callback();observers[0].callback();assert.equal(frames.size,1);await flush();assert.equal(values['--vb-chat-header-height'],'124px');assert.equal(values['--vb-chat-composer-height'],'249px');assert.equal(updates,2);
  top=bottom=0;observers[0].callback();await flush();assert.equal(values['--vb-chat-composer-height'],'249px');assert.equal(updates,2);
  top=100;bottom=180;window.dispatchEvent(new Event('resize'));await flush();assert.equal(values['--vb-chat-composer-height'],'180px');assert.equal(updates,3);
  observers[0].callback();app.unmount();app=null;assert.equal(frames.size,0);assert.equal(observers[0].disconnected,true);
 }finally{app?.unmount();Object.assign(globalThis,saved);await rm(dir,{recursive:true,force:true});}
});

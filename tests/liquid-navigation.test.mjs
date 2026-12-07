import test from 'node:test';
import assert from 'node:assert/strict';
import {createRenderer,h,ref,nextTick} from 'vue';
import {useLiquidNavigation} from '../src/composables/useLiquidNavigation.js';

// Exercise real Vue lifecycle with measured rectangles and an interruptible animation.
test('navigation lens tracks both axes, rapid changes, reduced motion and breakpoint remounts',async()=>{
 const names=['matchMedia','getComputedStyle','requestAnimationFrame','cancelAnimationFrame','ResizeObserver','window','document'];
 const saved=Object.fromEntries(names.map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
 const queries=new Map(),frames=new Map(),animations=[],listeners=new Map();let sequence=0,cancels=0,disconnects=0,app;
 const rect=(left,top,width,height)=>({left,top,width,height});
 const layer={style:{},inFlight:null,getBoundingClientRect(){if(this.inFlight)return this.inFlight;const values=(this.style.transform||'translate3d(0px,0px,0)').match(/-?[\d.]+(?=px)/g)?.map(Number)||[0,0];return rect(11+values[0],21+values[1],parseFloat(this.style.width)||80,parseFloat(this.style.height)||44);},animate(keyframes,options){animations.push({keyframes,options});return{finished:Promise.resolve(),cancel(){cancels++;}};}};
 let target=rect(17,25,80,44);
 const button={getBoundingClientRect:()=>target};
 const nav={offsetWidth:400,offsetHeight:70,clientLeft:1,clientTop:1,scrollLeft:0,scrollTop:0,getBoundingClientRect:()=>rect(10,20,400,70),querySelector:()=>button,querySelectorAll:()=>[button]};
 const renderer=createRenderer({createElement:()=>({}),createText:()=>({}),createComment:()=>({}),setText(){},setElementText(){},parentNode(){},nextSibling(){},patchProp(){},insert(){},remove(){}});
 try{
  globalThis.matchMedia=q=>{if(!queries.has(q))queries.set(q,{matches:!q.includes('reduced'),addEventListener(_k,f){this.listener=f;},removeEventListener(){this.listener=null;}});return queries.get(q);};
  globalThis.getComputedStyle=()=>({borderRadius:'21px'});
  globalThis.requestAnimationFrame=f=>{frames.set(++sequence,f);return sequence;};globalThis.cancelAnimationFrame=id=>frames.delete(id);
  globalThis.ResizeObserver=class{observe(){}disconnect(){disconnects++;}};
  globalThis.window={addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)};globalThis.document={};
  const flush=()=>{const pending=[...frames.values()];frames.clear();for(const fn of pending)fn();};
  for(const axis of ['y','x']){
   const active=ref('overview');let controls;
   app=renderer.createApp({setup(){controls=useLiquidNavigation(active,{media:'test-'+axis,selector:'button.is-active',axis});controls.navRoot.value=nav;controls.highlight.value=layer;return()=>h('nav');}});app.mount({});flush();await nextTick();
   assert.equal(controls.liquidReady.value,true);
   const count=animations.length;
   target=axis==='x'?rect(257,25,80,44):rect(17,250,80,44);
   // A second click halfway through a previous movement must start at its current position.
   layer.inFlight=rect(77,85,82,46);active.value='diary';await nextTick();await nextTick();
   assert.equal(animations.length,count+1);const last=animations.at(-1);
   assert.match(last.keyframes[0].transform,/translate3d\(66px,64px,0\)/);
   assert.equal(last.options.duration,360);
   assert.equal(layer.style.transform,axis==='x'?'translate3d(246px,4px,0)':'translate3d(6px,229px,0)');
   assert.ok(last.keyframes[1].transform.includes('scale('));
   layer.inFlight=null;
   queries.get('(prefers-reduced-motion: reduce)').matches=true;
   target=rect(97,25,80,44);active.value='assessment';await nextTick();await nextTick();
   assert.equal(animations.length,count+1,'reduced motion moves directly without animation');
   const media=queries.get('test-'+axis);media.matches=false;media.listener();flush();assert.equal(controls.liquidReady.value,false);
   controls.navRoot.value=null;await nextTick();media.matches=true;controls.navRoot.value=nav;await nextTick();flush();assert.equal(controls.liquidReady.value,true,'lens returns after phone navigation remount');
   app.unmount();app=null;queries.get('(prefers-reduced-motion: reduce)').matches=false;
  }
  assert.ok(cancels>=2);assert.ok(disconnects>=2);assert.equal(listeners.size,0);assert.equal(frames.size,0);
 }finally{app?.unmount();for(const key of names){if(saved[key])Object.defineProperty(globalThis,key,saved[key]);else delete globalThis[key];}}
});

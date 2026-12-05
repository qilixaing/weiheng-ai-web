import test from 'node:test';
import assert from 'node:assert/strict';
import {createRenderer,h,ref,nextTick} from 'vue';
import {useStickyTopbar} from '../src/composables/useStickyTopbar.js';

test('sticky header follows document and phone scrolling, measures anchor clearance and cleans up listeners',async()=>{
 const names=['window','document','ResizeObserver','requestAnimationFrame','cancelAnimationFrame'],saved=Object.fromEntries(names.map(n=>[n,globalThis[n]]));
 const frames=new Map(),styles=new Map(),windowEvents=new Map(),hostEvents=new Map(),classes=new Set();let height=80,sequence=0,resize,app,disconnected=false;
 const add=(events,name,callback)=>{if(!events.has(name))events.set(name,new Set());events.get(name).add(callback);};
 const fire=(events,name)=>{for(const callback of events.get(name)||[])callback();};
 const style={getPropertyValue:name=>styles.get(name)||'',getPropertyPriority:()=>'',setProperty:(name,value)=>styles.set(name,value),removeProperty:name=>styles.delete(name)};
 try{
  globalThis.document={documentElement:{style}};
  globalThis.window={scrollY:0,addEventListener(name,callback,options){add(windowEvents,name,callback);assert.equal(options.passive,true);},removeEventListener(name,callback){windowEvents.get(name)?.delete(callback);}};
  globalThis.ResizeObserver=class{constructor(callback){resize=callback;}observe(){}unobserve(){}disconnect(){disconnected=true;}};
  globalThis.requestAnimationFrame=callback=>{const id=++sequence;frames.set(id,callback);return id;};globalThis.cancelAnimationFrame=id=>frames.delete(id);
  const header=ref({getBoundingClientRect:()=>({height}),classList:{toggle(name,on){on?classes.add(name):classes.delete(name);},remove:name=>classes.delete(name)}});
  const host=ref({scrollTop:0,addEventListener:(name,callback)=>add(hostEvents,name,callback),removeEventListener:(name,callback)=>hostEvents.get(name)?.delete(callback)}),route=ref('overview');
  const renderer=createRenderer({createElement:()=>({}),createText:()=>({}),createComment:()=>({}),setText(){},setElementText(){},parentNode(){},nextSibling(){},patchProp(){},insert(){},remove(){}});
  app=renderer.createApp({setup(){useStickyTopbar(header,host,route);return()=>h('div');}});app.mount({});
  const flush=()=>{const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn());};
  assert.equal(styles.get('--vb-sticky-topbar-height'),'80px');assert.equal(classes.has('is-scrolled'),false);
  window.scrollY=300;for(let i=0;i<300;i++)fire(windowEvents,'scroll');assert.equal(frames.size,1);flush();assert.equal(classes.has('is-scrolled'),true);
  window.scrollY=0;host.value.scrollTop=250;height=64;resize();fire(hostEvents,'scroll');flush();assert.equal(styles.get('--vb-sticky-topbar-height'),'64px');assert.equal(classes.has('is-scrolled'),true);
  host.value.scrollTop=0;fire(hostEvents,'scroll');flush();assert.equal(classes.has('is-scrolled'),false);
  height=0;route.value='dietAssistant';await nextTick();assert.equal(styles.get('--vb-sticky-topbar-height'),'0px','chat keeps its existing independent header');
  header.value=null;route.value='backend';await nextTick();assert.equal(styles.get('--vb-sticky-topbar-height'),'0px','no workspace header added to backend');
  app.unmount();app=null;assert.equal(disconnected,true);assert.equal(styles.has('--vb-sticky-topbar-height'),false);assert.equal(windowEvents.get('scroll').size,0);assert.equal(hostEvents.get('scroll').size,0);assert.equal(frames.size,0);
 }finally{app?.unmount();Object.assign(globalThis,saved);}
});

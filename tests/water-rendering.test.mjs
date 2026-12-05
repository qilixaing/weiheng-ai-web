import test from 'node:test';
import assert from 'node:assert/strict';
import {createWaterFrameClock,initAmbientBackground} from '../ambient-background.js';

test('water presents at 60fps on 60/120/144Hz callbacks while retaining 60Hz simulation',()=>{
 for(const refresh of [60,120,144]){
  const clock=createWaterFrameClock();let frames=0,steps=0;
  for(let i=0;i<=refresh*2;i++){const tick=clock.tick(i*1000/refresh);if(tick){frames++;steps+=tick.steps;}}
  assert.ok(frames>=120&&frames<=121,`${refresh}Hz: ${frames} frames in 2 seconds`);
  assert.ok(steps>=120&&steps<=121,`${refresh}Hz: ${steps} simulation steps`);
 }
});
test('water clock caps catch-up and preserves input energy instead of doubling the ripple force',()=>{
 const clock=createWaterFrameClock();assert.equal(clock.tick(0).inputScale,.5);assert.equal(clock.tick(8),null);
 assert.equal(clock.tick(1000/60).inputScale,.5);assert.equal(clock.tick(2000).steps,4);assert.ok(clock.tick(2000+1000/60).steps<=1);
 clock.reset();assert.equal(clock.tick(9000).steps,1);assert.equal(clock.tick(NaN),null);
});

test('coalesced near-60Hz callbacks are presented instead of being reduced to 40fps by a rigid gate',()=>{
 const clock=createWaterFrameClock();let now=0,frames=0,steps=0;
 for(let i=0;i<=120;i++){const tick=clock.tick(now);if(tick){frames++;steps+=tick.steps;}now+=i%2?25:1000/120;}
 assert.ok(frames>=118&&frames<=121,`${frames} usable presentations`);assert.ok(steps>=118&&steps<=121);
});

test('water renderer merges high-rate input into one rAF, reports 60fps, and stops for hidden/reduced-motion pages',()=>{
 const keys=['window','document','performance','requestAnimationFrame','cancelAnimationFrame'],saved=Object.fromEntries(keys.map(k=>[k,globalThis[k]]));
 const handlers=new Map(),documentHandlers=new Map(),motionHandlers=new Map(),frames=new Map(),canvasHandlers=new Map();let id=0,now=0,draws=0,allocations=0;
 const paintEvents=[];
 const strengths=[],motion={matches:false,addEventListener(k,fn){motionHandlers.set(k,fn);}};
 const gl=new Proxy({getShaderPrecisionFormat:()=>({precision:23}),getShaderParameter:()=>true,getProgramParameter:()=>true,getUniformLocation:(_p,name)=>({name}),getAttribLocation:()=>0,checkFramebufferStatus:()=>'FRAMEBUFFER_COMPLETE',isContextLost:()=>false,texImage2D(){allocations++;},drawArrays(){draws++;paintEvents.push('draw');},uniform1f(location,value){if(location?.name==='u_strength')strengths.push(value);}},{get(target,key){if(key in target)return target[key];if(/^[A-Z0-9_]+$/.test(key))return key;if(String(key).startsWith('create'))return ()=>({});return ()=>{};}});
 let canvasWidth=0,canvasHeight=0;
 const canvas={get width(){return canvasWidth;},set width(value){canvasWidth=value;paintEvents.push('resize');},get height(){return canvasHeight;},set height(value){canvasHeight=value;paintEvents.push('resize');},getContext(_kind,options){assert.equal(options.alpha,true,'empty/discarded frames reveal the gradient, never opaque black');return gl;},addEventListener(k,fn){canvasHandlers.set(k,fn);}};
 const background={dataset:{},querySelector:()=>canvas};
 try{
  globalThis.performance={now:()=>now};globalThis.requestAnimationFrame=fn=>{const key=++id;frames.set(key,fn);return key;};globalThis.cancelAnimationFrame=key=>frames.delete(key);
  globalThis.window={innerWidth:1280,innerHeight:900,devicePixelRatio:2,PointerEvent:class{},matchMedia:()=>motion,addEventListener(k,fn,options){handlers.set(k,fn);if(k==='pointermove')assert.equal(options.passive,true);}};
  globalThis.document={hidden:false,querySelector:()=>background,documentElement:{addEventListener(){}},addEventListener(k,fn){documentHandlers.set(k,fn);}};
  initAmbientBackground();assert.equal(background.dataset.renderer,'webgl');assert.equal(background.dataset.targetFps,'60');assert.ok(canvas.width<=1440);
  for(let i=0;i<500;i++)handlers.get('pointermove')({type:'pointermove',clientX:100+i,clientY:200,movementX:1,movementY:0,isPrimary:true});assert.equal(frames.size,1,'no input-event animation queue');
  for(let i=0;i<=240;i++){now=i*1000/120;const pending=[...frames.values()];frames.clear();for(const callback of pending)callback(now);assert.ok(frames.size<=1);}
  assert.ok(draws>=238&&draws<=246,`${draws} GPU passes include 60Hz simulation + 60fps display`);assert.ok(Number(background.dataset.fps)>=59&&Number(background.dataset.fps)<=61);assert.ok(Number(background.dataset.frameP95Ms)<=17);assert.ok(strengths.some(n=>n>0));
  const originalWidth=canvas.width;for(let i=1;i<=70;i++){now=2000+i*1000/30;const pending=[...frames.values()];frames.clear();for(const callback of pending)callback(now);assert.equal(paintEvents.at(-1),'draw','every resize is repainted before its animation callback returns');}assert.ok(canvas.width<originalWidth,'slow GPU lowers only shading resolution');assert.equal(allocations,2,'adaptive shading never reallocates or clears the existing wave state');
  document.hidden=true;documentHandlers.get('visibilitychange')();assert.equal(frames.size,0);assert.equal(background.dataset.active,'false');
  document.hidden=false;documentHandlers.get('visibilitychange')();motion.matches=true;motionHandlers.get('change')();assert.equal(background.dataset.renderer,'static');handlers.get('pointermove')({type:'pointermove',clientX:200,clientY:200});assert.equal(frames.size,0);
  canvasHandlers.get('webglcontextlost')({preventDefault(){}});assert.equal(background.dataset.renderer,'fallback');assert.equal(frames.size,0);
 }finally{Object.assign(globalThis,saved);}
});

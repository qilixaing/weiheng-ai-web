import test from 'node:test';
import assert from 'node:assert/strict';
import {createRenderer,h,ref,nextTick} from 'vue';
import {useThemeTransition} from '../src/composables/useThemeTransition.js';
test('live water background bypasses fullscreen GPU snapshots, including rapid theme toggles',async()=>{
 const previous={document:globalThis.document,matchMedia:globalThis.matchMedia};let captures=0,toggle,app;
 try{
  globalThis.matchMedia=()=>({matches:false});globalThis.document={querySelector:()=>({}),documentElement:{classList:{remove(){},add(){}}},startViewTransition(){captures++;throw Error('snapshot should not run');}};
  const theme=ref('light'),node=()=>({children:[]});const renderer=createRenderer({createElement:node,createText:node,createComment:node,setText(){},setElementText(){},parentNode(){},nextSibling(){},patchProp(){},insert(){},remove(){}});
  app=renderer.createApp({setup(){toggle=useThemeTransition(theme).toggleTheme;return ()=>h('div');}});app.mount(node());toggle();await nextTick();assert.equal(theme.value,'dark');toggle();toggle();await nextTick();assert.equal(theme.value,'dark');assert.equal(captures,0);
 }finally{app?.unmount();Object.assign(globalThis,previous);}
});

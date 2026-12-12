<script setup>
import {ref,watch,onBeforeUnmount} from 'vue';
import {formatNutrient} from '../lib/foodNutrition.js';
const props=defineProps({value:Number});
const shown=ref(props.value);
const reduced=typeof requestAnimationFrame==='function' && typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)');
let frame;
function finish(){
 if(frame)cancelAnimationFrame(frame);
 shown.value=props.value;
}
watch(()=>props.value,(value,old)=>{
 if(frame)cancelAnimationFrame(frame);
 if(!Number.isFinite(value)||!reduced||reduced.matches||document.hidden){finish();return;}
 const from=Number.isFinite(old)?shown.value:0;
 const start=performance.now();
 function tick(now){
  const t=Math.min(1,Math.max(0,(now-start)/420));
  shown.value=from+(value-from)*(1-(1-t)**3);
  if(t<1)frame=requestAnimationFrame(tick);
  else finish();
 }
 frame=requestAnimationFrame(tick);
},{immediate:true});
if(reduced)reduced.addEventListener('change',finish);
onBeforeUnmount(()=>{if(frame)cancelAnimationFrame(frame);if(reduced)reduced.removeEventListener('change',finish);});
</script>
<template>{{ shown==null?'待匹配':formatNutrient(shown) }}</template>

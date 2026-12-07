<script>
import {shallowRef} from 'vue';
const activeHint=shallowRef(null);
</script>
<script setup>
import {computed,onBeforeUnmount,onMounted,ref,useId} from 'vue';
import '../styles/data-hint.css';
defineProps({as:{type:String,default:'div'},text:{type:String,required:true},align:{type:String,default:'start'},tooltipLabel:{type:String,default:'身体档案参数'}});
const root=ref(null),uid=useId();
const open=computed({get:()=>activeHint.value===uid,set:value=>{if(value)activeHint.value=uid;else if(activeHint.value===uid)activeHint.value=null;}});
let pressedOpen=null;
function outside(event){if(!root.value?.contains(event.target))open.value=false;}
function pointerEnter(event){if(event.pointerType!=='touch')open.value=true;}
function toggle(event){if(event.detail===0||event.pointerType==='touch'||!window.matchMedia('(hover:hover)').matches)open.value=!(pressedOpen??open.value);pressedOpen=null;}
onMounted(()=>document.addEventListener('pointerdown',outside));
onBeforeUnmount(()=>{open.value=false;document.removeEventListener('pointerdown',outside);});
</script>
<template>
 <component :is="as" ref="root" class="vb-data-hint" :class="{'is-hint-open':open,'is-hint-end':align==='end'}" tabindex="0" :aria-describedby="open?uid:undefined" @pointerenter="pointerEnter" @pointerleave="$event.pointerType!=='touch'&&(open=false)" @pointerdown="pressedOpen=open" @pointercancel="pressedOpen=null" @focus="open=true" @blur="open=false" @click="toggle" @keydown.esc.stop="open=false" @keydown.enter.prevent="open=!open" @keydown.space.prevent="open=!open">
  <slot />
  <div v-if="open&&as==='dl'" :id="uid" class="vb-data-hint__bubble" role="tooltip"><dt class="vb-sr-only">{{ tooltipLabel }}</dt><dd class="vb-data-hint__lines">{{ text }}</dd></div>
  <span v-else-if="open" :id="uid" class="vb-data-hint__bubble" role="tooltip">{{ text }}</span>
 </component>
</template>

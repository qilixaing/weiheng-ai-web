<script setup>
import {ref,watch,onMounted,onBeforeUnmount} from 'vue';
import {createSpeechOutput} from '../lib/speechOutput.js';
import AppIcon from './AppIcon.vue';
const props=defineProps({text:String,active:{type:Boolean,default:true},label:{type:String,default:'播报摘要'}});
const state=ref({speaking:false,error:''});
const output=createSpeechOutput({host:window,onState:value=>{state.value=value;}});
function toggle(){if(state.value.speaking)output.stop();else output.speak(props.text);}
function hidden(){if(document.hidden)output.stop();}
watch([()=>props.text,()=>props.active],()=>output.stop());
onMounted(()=>document.addEventListener('visibilitychange',hidden));
onBeforeUnmount(()=>{output.dispose();document.removeEventListener('visibilitychange',hidden);});
</script>
<template><div class="vb-speech-playback"><button type="button" class="vb-text-button" :aria-pressed="state.speaking" :disabled="!active||!text?.trim()" title="由浏览器语音服务播报摘要，可随时停止" @click="toggle"><AppIcon :name="state.speaking?'stop':'speaker'" :size="16" />{{ state.speaking?'停止播报':label }}</button><small v-if="state.error" role="status">{{ state.error }}</small></div></template>
<style scoped>.vb-speech-playback{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:9px}.vb-speech-playback button{display:inline-flex;align-items:center;gap:6px;min-height:36px}.vb-speech-playback small{color:var(--vb-muted);font-size:11px}</style>

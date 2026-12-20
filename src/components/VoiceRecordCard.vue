<script setup>
import {ref,computed,onBeforeUnmount} from 'vue';
import ModalShell from './ModalShell.vue';
import AppIcon from './AppIcon.vue';
import {parseVoiceMeal} from '../lib/voiceMeal.js';
import {MEALS,mealForCurrentTime,todayDate,validDate} from '../lib/foodNutrition.js';
import {ensureFoodDetails} from '../data/catalogue.js';
import {voiceFoodOptions} from '../lib/voiceFoodMatch.js';
import {currentActor} from '../lib/storageScope.js';
const props=defineProps({transcript:String,date:String});
const emit=defineEmits(['close','confirm','saved']);
const text=ref(props.transcript||''),parsedText=ref(''),day=ref(props.date||todayDate()),meal=ref('unspecified'),items=ref([]),warning=ref(''),error=ref(''),busy=ref(false);
const actor=currentActor(),confirmationId=crypto.randomUUID();
let disposed=false;onBeforeUnmount(()=>{disposed=true;});
function parse(){const result=parseVoiceMeal(text.value);items.value=result.items;meal.value=result.meal==='unspecified'?mealForCurrentTime():result.meal;warning.value=result.warning;parsedText.value=text.value;error.value='';}
parse();
const transcriptChanged=computed(()=>text.value!==parsedText.value);
const ready=computed(()=>!transcriptChanged.value&&validDate(day.value)&&day.value<=todayDate()&&items.value.length>0&&items.value.every(item=>item.name.trim()&&Number(item.grams)>=0.1&&Number(item.grams)<=5000));
function renamed(item){item.foodId='';item.estimated=true;item.basis='名称已修改，请重新核对可食部克数。';}
async function confirm(){
 if(busy.value||!ready.value)return;busy.value=true;error.value='';
 try{
  const selected=items.value.map(item=>({...item,grams:Number(item.grams)})),ids=selected.map(x=>x.foodId).filter(Boolean);
  if(ids.length)await ensureFoodDetails(ids);
  if(disposed)return;
  if(currentActor()!==actor)throw Error('账号已切换，请重新确认语音记录。');
  emit('confirm',{confirmationId,actor,date:day.value,meal:meal.value,items:selected,onResult:result=>{
   busy.value=false;if(result.ok)emit('saved');else error.value=result.error||'添加未完成，请保留此卡后重试。';
  }});
 }catch(e){busy.value=false;error.value=e.message||'未能读取食物详情，请重试。';}
}
</script>
<template>
 <ModalShell title="识别食物" wide @close="$emit('close')">
  <p class="vb-voice-card-intro">加入已选食物后，可在饮食记录中调整并保存。</p>
  <label class="vb-voice-transcript">识别原文<textarea v-model="text" maxlength="1200" rows="2" :disabled="busy" aria-label="修正语音识别原文" /></label>
  <button type="button" class="vb-text-button" :disabled="busy" @click="parse">按修正文字重新解析</button>
  <p v-if="transcriptChanged" role="status">识别原文已修改，请先重新解析后确认，避免写入旧候选。</p>
  <div class="vb-voice-card-meta"><label>日期<input v-model="day" type="date" :max="todayDate()" :disabled="busy" aria-label="语音记录日期" /></label><label>餐次<select v-model="meal" :disabled="busy" aria-label="语音记录餐次"><option v-for="[id,label] in MEALS" :key="id" :value="id">{{label}}</option></select></label></div>
  <p v-if="warning" role="status">{{warning}}</p>
  <p v-if="!items.length" class="vb-muted-empty">还未提取到食物，可修正原文后重新解析，或手动补充一项。</p>
  <div class="vb-voice-candidates">
   <article v-for="(item,index) in items" :key="index" class="vb-voice-candidate">
    <div class="vb-voice-candidate-fields"><label>食物 {{index+1}}<input v-model="item.name" :disabled="busy" maxlength="100" :aria-label="'食物名称 '+(index+1)" @input="renamed(item)" /></label><label>可食部（克）<input v-model="item.grams" :disabled="busy" type="number" min="0.1" max="5000" step="0.1" placeholder="待确认" :aria-label="'食物克数 '+(index+1)" /></label><button type="button" class="vb-icon-button" :disabled="busy" :aria-label="'移除语音食物 '+(index+1)" @click="items.splice(index,1)"><AppIcon name="close" :size="16" /></button></div>
    <label>匹配目录样本<select v-model="item.foodId" :disabled="busy" :aria-label="'匹配食物 '+(index+1)"><option value="">仅记名称（营养成分未知）</option><option v-for="food in voiceFoodOptions(item.name)" :key="food.key" :value="food.key">{{food.name}} · {{food.state||'请核对品种与做法'}}</option></select></label>
    <small>{{item.basis}}</small><label class="vb-voice-estimated"><input v-model="item.estimated" type="checkbox" :disabled="busy" />重量为估算</label>
   </article>
  </div>
  <button type="button" class="vb-text-button" :disabled="busy||items.length>=12" @click="items.push({name:'',foodId:'',grams:null,estimated:true,basis:'手动补充，请核对可食部克数。'})">＋ 补充食物</button>
  <p v-if="error" class="vb-feature-error" role="alert">{{error}}</p>
  <div class="vb-voice-card-actions"><button type="button" class="vb-button vb-button-quiet" :disabled="busy" @click="$emit('close')">仅保留文字</button><button type="button" class="vb-button vb-button-primary" :disabled="busy||!ready" @click="confirm">{{busy?'正在添加…':'加入已选食物'}}</button></div>
 </ModalShell>
</template>
<style scoped>
.vb-voice-card-intro{color:var(--vb-muted);line-height:1.7}.vb-voice-transcript,.vb-voice-candidate label,.vb-voice-card-meta label{display:grid;gap:6px;font-size:12px}.vb-voice-transcript textarea{width:100%;resize:vertical}.vb-voice-card-meta{display:flex;flex-wrap:wrap;gap:16px;margin:16px 0}.vb-voice-candidates{display:grid;gap:12px}.vb-voice-candidate{padding:15px;border:1px solid var(--vb-line);border-radius:17px;background:var(--vb-accent-soft);display:grid;gap:10px;min-width:0}.vb-voice-candidate-fields{display:grid;grid-template-columns:minmax(0,1fr) minmax(95px,.45fr) 34px;gap:10px;align-items:end}.vb-voice-candidate input,.vb-voice-candidate select{min-width:0;width:100%}.vb-voice-candidate small{color:var(--vb-muted);line-height:1.6}.vb-voice-candidate .vb-voice-estimated{display:flex;align-items:center;gap:6px}.vb-voice-estimated input{width:auto}.vb-voice-card-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px;margin-top:18px}@media(max-width:440px){.vb-voice-candidate{padding:12px}.vb-voice-candidate-fields{grid-template-columns:minmax(0,1fr) 95px 28px;gap:6px}.vb-voice-card-actions button{flex:1}}
.vb-voice-transcript textarea,.vb-voice-candidate input:not([type="checkbox"]),.vb-voice-candidate select,.vb-voice-card-meta input,.vb-voice-card-meta select{padding:9px 10px;border:1px solid var(--vb-line);border-radius:11px;background:var(--vb-input);color:var(--vb-ink);font:inherit;line-height:1.5}.vb-voice-transcript textarea:focus-visible,.vb-voice-candidate input:focus-visible,.vb-voice-candidate select:focus-visible{outline:2px solid var(--vb-sage);outline-offset:2px}
</style>

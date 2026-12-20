<script setup>
import DecisionTrace from './DecisionTrace.vue';
import {replan} from "../lib/replan.js";
import { onBeforeUnmount, computed, ref, reactive, watch } from 'vue';
import { FOOD_BY_ID } from '../data/catalogue.js';
import { mealHistory, searchMeals } from '../lib/mealSearch.js';
import { appStorage, currentActor } from '../lib/storageScope.js';
const props=defineProps({conditions:Object,date:String,meal:String,records:Array,busy:Boolean,plan:Array});
const emit=defineEmits(['confirm','memory','choose']);
const key='weiheng.meal-feedback.v1', actor=currentActor();
const error=ref(''), enabled=ref(false), feedback=ref({}), saving=ref(false), saved=ref(false);
const targets=reactive({minEnergy:'',maxEnergy:'',protein:''});
try {
  const stored=JSON.parse(appStorage.getItem(key)||'{}');
  enabled.value=stored.enabled===true;
  feedback.value=Object.fromEntries(Object.entries(stored.votes||{}).filter(([id,n])=>FOOD_BY_ID[id]?.name && [1,-1].includes(n)));
} catch { error.value='无法读取本机偏好。'; }
const history=computed(()=>enabled.value?mealHistory(props.records,props.date):[]);
const memory=computed(()=>{
  if(!enabled.value)return '';
  const names=n=>Object.keys(feedback.value).filter(id=>feedback.value[id]===n).map(id=>FOOD_BY_ID[id].name).slice(-3).join('、');
  const frequent=history.value.filter(x=>x.days>=2&&!feedback.value[x.id]).slice(0,3).map(x=>FOOD_BY_ID[x.id].name).join('、');
  return [names(1)&&'偏好'+names(1),names(-1)&&'少推荐'+names(-1),frequent&&'近期常吃，尽量轮换'+frequent].filter(Boolean).join('。');
});
watch(memory,value=>emit('memory',value),{immediate:true});
function store(votes,on){
  if(actor!==currentActor())return;
  try {
    if(on||Object.keys(votes).length)appStorage.setItem(key,JSON.stringify({enabled:on,votes}));
    else appStorage.removeItem(key);
    feedback.value=votes;
    enabled.value=on;
    error.value='';
  }catch{error.value='偏好保存失败，请检查浏览器存储。';}
}
function vote(id,n){
  const next={...feedback.value};
  if(next[id]===n)delete next[id];else next[id]=n;
  store(next,true);
}
const options=computed(()=>{
  try{return searchMeals(props.conditions,targets,enabled.value?feedback.value:{},history.value);}
  catch(e){return {error:e.message};}
});
const foodIds=computed(()=>[...new Set([...(props.plan||[]),...props.conditions.availableFoods].map(x=>x.foodId).concat(Object.keys(feedback.value)))].filter(id=>FOOD_BY_ID[id]));
const missing=ref([]),verified=ref(null),trace=ref([]),checking=ref(false);
let controller;
function invalidate(){
 controller?.abort();controller=null;checking.value=false;verified.value=null;trace.value=[];
}
watch([options,missing,()=>props.date,()=>props.meal],invalidate,{deep:true,flush:'sync'});
onBeforeUnmount(invalidate);
async function verify(){
 invalidate();
 const job=new AbortController();
 controller=job;
 checking.value=true;
 try{
  const choice=await replan({raw:props.conditions,targets,votes:enabled.value?feedback.value:{},history:history.value,
   missing:missing.value,signal:job.signal,log:(resultSummary,detail)=>{if(controller===job)trace.value.push({...detail,resultSummary});}});
  if(controller===job)verified.value=choice;
 }catch(e){if(controller===job)trace.value.push({label:'规划中止',resultSummary:e.message,failed:true});}
 finally{if(controller===job)checking.value=false;}
}
let batch;
watch([options,()=>props.date,()=>props.meal],()=>{batch=crypto.randomUUID();saved.value=false;},{immediate:true});
function confirm(choice){
  if(props.busy||saving.value||saved.value||currentActor()!==actor||(choice!==verified.value&&!options.value.best?.includes(choice)))return;
  saving.value=true;
  const id=batch;
  emit('confirm',{confirmationId:id,items:choice.items,date:props.date,meal:props.meal,onResult:result=>{
    saving.value=false;
    if(batch!==id)return;
    saved.value=result.ok;
    error.value=result.ok?'':result.error||'未加入草稿，请重试。';
  }});
}
</script>
<template>
<section class="meal-search">
 <details class="vb-campus-candidates" :open="conditions.availableFoods.length>0">
  <summary>本地组合比选 · 不消耗积分</summary>
  <p>每组最多 8 项，按预算、忌口和营养条件筛选。</p>
  <button type="button" class="vb-text-button" :disabled="busy" @click="emit('choose')">＋ 添加食物与价格</button>
  <div class="limits" @keydown.enter.prevent>
   <label v-for="[field,label] in [['minEnergy','最低能量 kcal'],['maxEnergy','最高能量 kcal'],['protein','最低蛋白质 g']]" :key="field">{{label}}
    <input v-model="targets[field]" type="number" step="any" min="0" placeholder="不限" :disabled="busy||saving" />
   </label>
  </div>
  <p v-if="options.error" role="alert">{{options.error}}</p>
  <template v-else-if="conditions.availableFoods.length">
   <p v-if="!missing.length" role="status">排除 {{options.stats.excluded}} 项回避或不适用食物 · 检查 {{options.stats.checked}} 组 · 符合 {{options.stats.feasible}} 组</p>
   <p v-if="!missing.length&&options.stats.unknown">{{options.stats.unknown}} 组缺少必要价格或营养值，未参与排名。</p>
   <p v-if="!missing.length&&!trace.length&&!options.best.length">{{options.stats.over?'符合营养条件的已标价组合最低 '+options.lowest.toFixed(2)+' 元，超过预算。请补充更便宜的备选。':'没有可核实的组合，请补充备选食物或核对目标。'}}</p>
   <details>
    <summary>自动调量、售罄替换与 MCP 复核</summary>
    <p>勾选售罄项，必要时调整单项份量，仍按整份计价。</p>
    <label v-for="food in conditions.availableFoods" :key="food.foodId" class="row"><input type="checkbox" v-model="missing" :value="food.foodId" />{{food.name}} 已售罄</label>
    <button type="button" class="vb-button vb-button-quiet" :disabled="checking||busy||saving" @click="verify">{{checking?'正在复核…':'重新规划并复核'}}</button>
   </details>
   <p v-if="trace.length && !checking && !verified" role="alert">{{trace[trace.length-1].resultSummary}}</p>
   <DecisionTrace v-if="checking || trace.length" title="规划与复核过程" :steps="trace" :busy="checking" :blocked="!checking && !verified" />
   <article v-for="(choice,i) in verified?[verified]:missing.length||trace.length?[]:options.best" :key="i">
    <strong>{{verified?'MCP 已复核':i?'备选 '+i:'首选'}} · {{choice.price===null?'价格待核对':choice.price.toFixed(2)+' 元'}}</strong>
    <p>{{choice.items.map(x=>x.name+' '+x.grams+' g').join('、')}}</p>
    <div class="row"><span>{{choice.energy.toFixed(1)}} kcal · 蛋白质 {{choice.protein.toFixed(1)}} g</span>
    <button type="button" class="vb-text-button" :disabled="busy||saving||saved" @click="confirm(choice)">确认加入饮食草稿</button></div>
   </article>
   <p v-if="saved" role="status">已加入本餐草稿，请到饮食记录核对。</p>
  </template>
 </details>
 <details class="vb-campus-candidates">
  <summary>饮食偏好记忆 · {{enabled?'已开启':'未开启'}}</summary>
  <label><input type="checkbox" :checked="enabled" :disabled="busy" @change="store(feedback,$event.target.checked)" /> 使用所选日期前 28 天的记录与反馈</label>
  <p>反馈按账号保存在本机。开启后影响本地排序，点击生成时只附加以下偏好摘要。关闭后暂停使用。</p>
  <p v-if="enabled">{{memory||'还没有重复记录或偏好反馈。可给备选食物和 AI 方案中的食物打标。'}}</p>
  <template v-if="enabled">
   <div v-for="id in foodIds" :key="id" class="row"><span>{{FOOD_BY_ID[id].name}}</span>
    <button v-for="[n,label] in [[1,'喜欢'],[-1,'少推荐']]" :key="n" type="button" :aria-pressed="feedback[id]===n" class="vb-text-button" :disabled="busy" @click="vote(id,n)">{{label}}</button>
   </div>
  </template>
  <button v-if="Object.keys(feedback).length" type="button" class="vb-text-button" :disabled="busy" @click="store({},false)">清除反馈并关闭</button>
 </details>
 <p v-if="error" role="alert">{{error}}</p>
</section>
</template>
<style scoped>
.meal-search{display:grid;gap:10px;min-width:0;grid-column:1/-1}
.limits{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
.limits input{width:100%;min-width:0}
article,.row{border-top:1px solid #528e802e;padding-block:10px}
.row{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
.row span{flex:1;min-width:100px;overflow-wrap:anywhere}
article .row{border:0;padding:0}
button[aria-pressed=true]{background:#43af8733;border-radius:20px;padding-inline:12px;font-weight:700}
</style>

<script setup>
import DecisionTrace from './DecisionTrace.vue';
import MealAlternatives from './MealAlternatives.vue';
import {computed,ref,reactive,watch,inject,onBeforeUnmount} from 'vue';
import MealSwap from './MealSwap.vue';
import AppIcon from './AppIcon.vue';
import SpeechPlayback from './SpeechPlayback.vue';
import CreditCostHint from './CreditCostHint.vue';
import {insufficientCredits} from '../lib/creditClient';
import NutrientSummary from './NutrientSummary.vue';

import {foodTitle,foodState} from '../lib/foodPresentation.js';
import SourcesNote from './SourcesNote.vue';
import {useMealAgent} from '../composables/useMealAgent';
import {recordEntries,todayDate} from '../lib/foodNutrition.js';
import {FOOD_BY_ID,searchFoods,ensureFoodDetails} from '../data/catalogue.js';
import {normalizeMealConditions,foodConflicts,allowedMealFood} from '../lib/mealConditions.js';
import {aiRequest} from '../lib/aiClient.js';
import { aiDisplayName } from '../lib/aiBranding.js';
import {currentActor} from '../lib/storageScope.js';
import {captureTrialEvent} from '../lib/trialParticipation.js';
const props=defineProps({profile:Object,nutrition:Object,preferences:String,flags:Array,records:Array});
const emit=defineEmits(['confirm']);
const pushUndo=inject('pushUndo',()=>{});
const {goal,date,meal,response,error,busy,progress,run,clear}=useMealAgent();
goal.value='结合我的就餐条件，安排一份食物多样、方便选择的下一餐';
const conditions=reactive({budget:'',avoids:'',preferences:props.preferences||'',exercise:'',availableFoods:[],onlyAvailable:true});
const memory=ref('');
const moreFields=ref(null),foodFields=ref(null);
function openFoodFields(){
 moreFields.value.open=true;
 foodFields.value.open=true;
 foodFields.value.querySelector('input')?.focus();
}
const replacing=ref(-1),previewOpen=ref(false);
const confirmed=ref(false),edited=ref(false),shareHistory=ref(true),shareSafety=ref(false),inputError=ref(''),relaxationNote=ref(''),candidateQuery=ref(''),candidateId=ref('');
const mealOptions=[['breakfast','早餐'],['lunch','午餐'],['dinner','晚餐'],['snack','加餐']];
const candidates=computed(()=>candidateQuery.value.trim()?searchFoods(candidateQuery.value,8):[]);
const history=computed(()=>recordEntries((props.records||[]).find(x=>x.date===date.value)));
const ready=computed(()=>response.value?.status==='ready'?response.value:null);
const entries=computed(()=>(ready.value?.plan.items||[]).map((item,index)=>({id:'agent-'+index,foodId:item.foodId,name:item.name,grams:item.grams,meal:item.meal,group:FOOD_BY_ID[item.foodId]?.group||'snacks',source:'catalogue',estimated:true,referenceConfirmed:true})));
const cost=computed(()=>ready.value?.cost||null);
const recalculating=ref(false);
let recalcTimer=null,recalcRevision=0;
onBeforeUnmount(()=>{clearTimeout(recalcTimer);recalcRevision++;});
const invalidPlan=computed(()=>!ready.value||recalculating.value||ready.value.validation?.valid===false||!ready.value.confirmationId||!ready.value.plan.items.length||cost.value?.status==='over_budget');
watch([goal,date,meal,conditions,shareHistory,shareSafety,()=>props.profile,()=>props.records],()=>{if(!busy.value&&response.value)clear();confirmed.value=false;},{deep:true});
watch(()=>props.preferences,value=>conditions.preferences=value||'');
function addCandidate(id=candidateId.value,grams=100){const food=FOOD_BY_ID[id];inputError.value='';if(!food)return;if(conditions.availableFoods.some(x=>x.foodId===food.key)){inputError.value='该食物已在备选中，请直接修改份量。';return;}if(conditions.availableFoods.length>=12){inputError.value='最多加入12项备选食物。';return;}conditions.availableFoods.push({foodId:food.key,name:food.name,grams,price:''});candidateId.value='';candidateQuery.value='';}
function addSample({foodId,grams}){
 if(busy.value||ready.value)return;
 const count=conditions.availableFoods.length;
 addCandidate(foodId,grams);
 if(conditions.availableFoods.length>count){
   if(!count)conditions.onlyAvailable=false;
 }
}
watch(response,()=>{replacing.value=-1;});
const failedPhotos=reactive(new Set());
watch(()=>ready.value?.plan.items.map(item=>item.foodId),ids=>{
 if(ids?.length)void ensureFoodDetails(ids).catch(()=>{});
});
const photoFor=id=>failedPhotos.has(id)?null:FOOD_BY_ID[id]?.image;
const creditFor=id=>FOOD_BY_ID[id]?.imageCredit;
const hasPrices=computed(()=>cost.value?.breakdown?.some(row=>row.cost!=null));
async function generate(relaxation=null){if(insufficientCredits('plan'))return;replacing.value=-1;inputError.value='';confirmed.value=false;edited.value=false;let normalized;
 try{await ensureFoodDetails(conditions.availableFoods.map(x=>x.foodId));const changed={...conditions,availableFoods:conditions.availableFoods.map(item=>({...item}))};if(relaxation?.id==='expand_foods')changed.onlyAvailable=false;if(relaxation?.id==='review_avoids')changed.avoids='';if(relaxation?.id==='review_budget')changed.budget='';relaxationNote.value=relaxation?.id?`本次仅按“${relaxation.label}”重解；原条件未改动。`:'';normalized=normalizeMealConditions(changed);
 if(memory.value)normalized.preferences=[normalized.preferences,memory.value].filter(Boolean).join('。').slice(0,200);
 const conflict=normalized.availableFoods.find(x=>foodConflicts(FOOD_BY_ID[x.foodId],normalized.avoids).length);if(conflict&&normalized.onlyAvailable)throw Error('备选食物“'+conflict.name+'”命中回避项，请先移除或修改条件。');}
 catch(e){inputError.value=e.message;return;}
 const actor=currentActor();
 await run(props.profile,shareSafety.value?{safetyFlags:(props.flags||[]).filter(x=>['正在使用药物','孕期或哺乳期','有需要管理的健康状况','正在使用营养补充剂'].includes(x))}:undefined,{conditions:normalized,...(shareHistory.value?{recordContext:{date:date.value,entries:history.value.map(x=>({foodId:x.foodId,name:x.name,grams:x.grams,meal:x.meal,referenceConfirmed:x.referenceConfirmed}))}}:{})});
 if(actor===currentActor()&&response.value?.status==='ready')captureTrialEvent(actor,'plan');
}
function confirmPlan(){if(invalidPlan.value||confirmed.value)return;confirmed.value=true;emit('confirm',{confirmationId:ready.value.confirmationId,date:ready.value.date,meal:ready.value.meal,items:ready.value.plan.items,onResult:result=>{confirmed.value=result.ok;if(!result.ok)inputError.value=result.error||'加入草稿失败，请重试。';}});}
function scheduleRecalculation(){const plan=ready.value;if(!plan)return;edited.value=true;recalculating.value=true;plan.confirmationId=null;plan.validation={...plan.validation,valid:false};plan.cost=null;plan.intake=null;plan.comparison=[];for(const item of plan.plan.items)item.portion={energy:null,protein:null,carbs:null,fat:null};const revision=++recalcRevision;clearTimeout(recalcTimer);recalcTimer=setTimeout(async()=>{if(!plan.plan.items.length){recalculating.value=false;inputError.value='方案至少需要一项食物。';return;}try{const result=await aiRequest('meal-recalculate',{items:plan.plan.items.map(item=>({foodId:item.foodId,grams:item.grams})),conditions:plan.conditions,profile:props.profile});if(revision!==recalcRevision||ready.value!==plan)return;plan.validation=result.validation;plan.cost=result.cost;plan.intake=result.intake||null;plan.comparison=result.comparison||[];plan.confirmationId=result.confirmationId;for(const item of plan.plan.items){const updated=result.items?.find(value=>value.foodId===item.foodId);if(updated)Object.assign(item,updated);}inputError.value=result.status==='invalid'?result.validation.errors.join('；'):'';}catch(error){if(revision===recalcRevision)inputError.value=error.message||'方案重新计算失败，请重试。';}finally{if(revision===recalcRevision)recalculating.value=false;}},350);}
function updateGrams(index,value){if(!ready.value||confirmed.value)return;ready.value.plan.items[index].grams=Number(value);scheduleRecalculation();}
function removeFood(index){replacing.value=-1;const plan=ready.value;if(!plan||confirmed.value)return;const [item]=plan.plan.items.splice(index,1);if(!item)return;scheduleRecalculation();pushUndo({label:'移除方案食物',restore:()=>{if(ready.value!==plan)return;plan.plan.items.splice(index,0,item);scheduleRecalculation();}});}
function replaceFood(index,{foodId,grams}){
 const plan=ready.value,food=FOOD_BY_ID[foodId];
 if(!plan||confirmed.value||busy.value||recalculating.value||replacing.value!==index||!food?.source?.id)return;
 const items=plan.plan.items,old=items[index];
 if(!old||items.some(i=>i.foodId===foodId)||!allowedMealFood(food,normalizeMealConditions(plan.conditions)))return;
 items[index]={...old,foodId,name:food.name,grams,portion:{energy:null,protein:null,carbs:null,fat:null},reason:'按试算结果替换，请核对份量与生熟状态。',sourceName:food.source.name,source:food.source.id,missing:['energy','protein','carbs','fat'].filter(id=>typeof food.nutrients?.[id]!=='number')};
 const applied=items[index];
 replacing.value=-1;
 scheduleRecalculation();
 pushUndo({label:'替换方案食物',restore:()=>{
   if(ready.value!==plan||confirmed.value||items[index]!==applied||items.some(i=>i.foodId===old.foodId))return;
   items[index]=old;
   replacing.value=-1;
   scheduleRecalculation();
 }});
}
const display=value=>typeof value==='number'&&Number.isFinite(value)?value.toLocaleString('zh-CN',{maximumFractionDigits:1}):'暂无数据';
const spokenPlan=computed(()=>{const value=ready.value;if(!value)return '';return [value.plan.title,edited.value?'当前调整后的食物与份量':value.plan.summary,...(value.plan.cautions||[]).slice(0,2).map(text=>'需要核对：'+text),...(value.plan.items||[]).map(item=>item.name+' '+item.grams+'克')].join('。');});
</script>
<template>
 <section class="vb-glass vb-agent-card" aria-labelledby="meal-agent-title">
  <header class="vb-agent-heading"><span class="vb-icon-badge"><AppIcon name="sparkles" :size="21" /></span><div><h2 id="meal-agent-title">安排我的下一餐</h2></div></header>
  <form class="vb-agent-form" @submit.prevent="generate">   <div class="vb-campus-fields"><label>日期<input v-model="date" type="date" :max="todayDate()" :disabled="busy" /></label><label>餐次<select v-model="meal" :disabled="busy"><option v-for="[id,label] in mealOptions" :key="id" :value="id">{{ label }}</option></select></label><label>预算（元，可选）<input v-model="conditions.budget" type="number" min="0.01" max="1000" step="0.01" placeholder="例如20" :disabled="busy" /></label><label>不吃的食物<input v-model="conditions.avoids" maxlength="300" placeholder="例如花生、香菜，用逗号分开" :disabled="busy" /></label></div><div class="vb-analysis-tabs"><button type="button" class="vb-button vb-button-quiet" :disabled="busy" @click="conditions.budget='15'">预算15元</button><button v-for="p in ['清淡','素食偏好']" :key="p" type="button" class="vb-button vb-button-quiet" :disabled="busy" @click="conditions.preferences=p">{{ p }}</button><span>已选偏好：{{ conditions.preferences||'未设置' }}</span></div>
   <details v-if="!ready" class="vb-more-conditions" @toggle="previewOpen=$event.target.open">
    <summary>换菜试算 · 比较相同重量或相近能量</summary>
    <MealSwap v-if="previewOpen" :conditions="conditions" :disabled="busy" @apply="addSample" />
   </details>
   <details ref="moreFields" class="vb-more-conditions"><summary>更多条件 · 目标、口味、运动与备选食物</summary>
   <label class="vb-agent-goal"><span>这餐想怎么安排？</span><textarea v-model="goal" rows="2" maxlength="500" :disabled="busy" placeholder="例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐" /></label>
<div class="vb-campus-fields"><label>口味与饮食偏好<input v-model="conditions.preferences" maxlength="200" placeholder="例如清淡、喜欢家常菜" :disabled="busy" /></label><label>运动情况（可选）<input v-model="conditions.exercise" maxlength="200" placeholder="例如今天散步；仅作背景，不自动开运动营养处方" :disabled="busy" /></label></div>
   <details ref="foodFields" class="vb-campus-candidates"><summary>我能买到的食物与价格（可选）</summary><p>从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。</p><div class="vb-candidate-search"><input v-model="candidateQuery" aria-label="搜索备选食物" placeholder="搜索米饭、鸡肉、豆腐…" :disabled="busy" @input="candidateId=''" /><select v-model="candidateId" aria-label="选择具体食物" :disabled="busy||!candidates.length"><option value="" disabled>选择具体品种与状态</option><option v-for="food in candidates" :key="food.key" :value="food.key">{{ food.name }}</option></select><button type="button" class="vb-button vb-button-soft" :disabled="busy||!candidateId" @click="addCandidate()">加入备选</button></div><div class="vb-candidate-list"><article v-for="(item,index) in conditions.availableFoods" :key="item.foodId"><strong>{{ item.name }}</strong><label>这份可食部（克）<input v-model.number="item.grams" type="number" min="0.1" max="5000" step="0.1" :disabled="busy" /></label><label>这份已知价格（元）<input v-model="item.price" type="number" min="0" max="1000" step="0.01" placeholder="未知则留空" :disabled="busy" /></label><button type="button" class="vb-text-button" :disabled="busy" @click="conditions.availableFoods.splice(index,1)">移除</button></article></div><label v-if="conditions.availableFoods.length" class="vb-agent-context-optin"><input v-model="conditions.onlyAvailable" type="checkbox" :disabled="busy" /><span>仅从这些备选食物中规划</span></label></details>
   </details>
   <MealAlternatives @choose="openFoodFields" :conditions="conditions" :date="date" :meal="meal" :records="records" :busy="busy" :plan="ready?.plan.items" @confirm="emit('confirm',$event)" @memory="memory=$event" />
   <label class="vb-agent-context-optin"><input v-model="shareHistory" type="checkbox" :disabled="busy" /><span>使用所选日期的 {{ history.length }} 项已记录食物</span></label>
   <label class="vb-agent-context-optin"><input v-model="shareSafety" type="checkbox" :disabled="busy" /><span>本次附带我已选择的安全提醒<small>用于提示核对，不生成疾病或特殊生理人群的营养处方。</small></span></label>
   <p class="vb-data-note">点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。</p>
   <p v-if="inputError" class="vb-field-error" role="alert">{{ inputError }}</p>
   <div class="vb-agent-submit-row"><CreditCostHint kind="plan" /><button class="vb-button vb-button-primary" :disabled="busy||!goal.trim()||insufficientCredits('plan')"><span v-if="busy" class="vb-loading-ring" /><AppIcon v-else name="sparkles" :size="16" />{{ busy?'正在等待真实检索与计算…':ready?'按当前条件重新规划':'生成待确认方案' }}</button></div>
  </form>
  <DecisionTrace hide-status v-if="busy || progress.length || response?.trace?.length"
    :steps="response?.trace?.length ? response.trace : progress" :busy="busy"
    :blocked="!busy && !ready" :edited="edited"
    :warning="ready?.validation?.checks?.some(check=>check.status!=='pass')"
    :version="ready ? [aiDisplayName(ready.model),ready.dataVersion,new Date(ready.generatedAt).toLocaleString('zh-CN')].join(' · ') : ''">
   <section v-if="!edited&&ready?.validation" class="vb-agent-decision" aria-label="Agent 决策依据"><h3>营养目标与校验</h3><p>{{ ready.nutritionGap?.basis||'本次未提供可用的成人目标' }}</p><div class="vb-agent-decision-grid"><div><strong>全天剩余</strong><ul v-if="ready.nutritionGap?.gapAvailable"><li v-for="metric in ready.nutritionGap.metrics" :key="metric.id">{{ metric.name }}：{{ metric.remaining===null?'未知':display(metric.remaining)+' '+metric.unit }}</li></ul><p v-else>{{ ready.nutritionGap?.reason }}</p></div><div><strong>工具与校验</strong><p>已完成 {{ ready.trace.filter(step=>step.tool!=='read_context').length }} 步工具与校验 · 修复 {{ ready.validation.repairCount }} 轮</p><ul><li v-for="item in ready.validation.checks" :key="item.id">{{ item.label }}：{{ item.status==='pass'?'通过':item.status==='warn'?'需核对':'未通过' }} · {{ item.detail }}</li></ul></div></div></section>
  </DecisionTrace>
  <div v-if="error" class="vb-agent-error" role="alert"><strong>没有生成可确认方案</strong><p>{{ error }}</p><button class="vb-button vb-button-quiet" :disabled="busy||insufficientCredits('plan')" @click="generate">保留条件并重试</button></div>
  <div v-if="response?.status==='needs_evidence'" class="vb-agent-error" role="status"><p>{{ response.message }} 可展开“我能买到的食物”换一种具体食材。</p><p v-if="response.diagnostic?.conflicts?.length">当前约束：{{ response.diagnostic.conflicts.join('；') }}</p><div v-for="suggestion in response.diagnostic?.suggestions||[]" :key="suggestion.id"><button type="button" class="vb-text-button" :disabled="busy||!suggestion.canFindCandidate" @click="generate(suggestion)">{{ suggestion.label }}后重解</button><small> {{ suggestion.canFindCandidate?'有目录候选，完整方案仍需重新校验':'仍无目录候选' }}</small></div></div>
  <section v-if="ready" class="vb-agent-plan">
   <p v-if="relaxationNote" class="vb-data-note">{{ relaxationNote }}</p>
   <p v-if="edited" class="vb-data-note" role="status">{{ recalculating?'服务端正在按当前份量重新计算；确认暂不可用。':'修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。' }}{{ confirmed?'这批方案已加入草稿，请在饮食记录中继续修改。':'' }}</p>
   <div class="vb-agent-plan-heading"><div><p class="vb-eyebrow">待确认 · {{ ready.date }} · {{ mealOptions.find(x=>x[0]===ready.meal)?.[1] }}</p><h3>{{ ready.plan.title }}</h3></div></div><p v-if="!edited">{{ ready.plan.summary }}</p><SpeechPlayback :text="spokenPlan" label="播报方案摘要" />

   <div v-if="cost && (cost.budget!=null || hasPrices)" class="vb-campus-cost plan-cost" :class="{'is-caution':cost.status==='over_budget'}">
    <strong v-if="cost.complete">预计 ¥{{ display(cost.total) }}</strong>
    <strong v-else-if="hasPrices">已标价小计 ¥{{ display(cost.knownSubtotal) }}</strong>
    <span v-if="cost.budget!=null">预算 ¥{{ display(cost.budget) }}</span>
    <strong v-if="cost.status==='over_budget'">超出预算</strong>
    <span v-else-if="!cost.complete">{{ hasPrices?'部分价格待补充':'价格待补充' }}</span>
   </div>
   <div class="vb-agent-items">
    <article v-for="(item,index) in ready.plan.items" :key="item.foodId" class="vb-agent-item meal-tile">
     <div class="vb-agent-item-title meal-top">
      <img v-if="photoFor(item.foodId)" class="meal-thumb" :src="photoFor(item.foodId)" :alt="FOOD_BY_ID[item.foodId].name" loading="lazy" decoding="async" @error="failedPhotos.add(item.foodId)" />
      <div class="meal-name">
       <h4>{{ foodTitle(FOOD_BY_ID[item.foodId]) }}</h4>
       <span>{{ foodState(FOOD_BY_ID[item.foodId]) }}</span>
       <strong v-if="cost?.breakdown?.[index]?.cost!=null">约 ¥{{ display(cost.breakdown[index].cost) }}</strong>
      </div>
      <button type="button" class="vb-icon-button meal-remove" :aria-label="'移除'+item.name" title="移除" :disabled="confirmed" @click="removeFood(index)"><AppIcon name="close" :size="17" /></button>
     </div>
     <div class="meal-actions">
      <label class="vb-agent-grams">份量<input :value="item.grams" :aria-label="item.name+'份量（克）'" type="number" min="0.1" max="5000" step="0.1" :disabled="confirmed" @input="updateGrams(index,$event.target.value)" />克</label>
      <button type="button" class="vb-button vb-button-quiet" :disabled="busy||confirmed||recalculating" @click="replacing=index">换一道</button>
     </div>
   <MealSwap v-if="replacing===index" :items="ready.plan.items" :index="index" :conditions="ready.conditions" :disabled="busy||confirmed||recalculating" @close="replacing=-1" @apply="replaceFood(index,$event)" />
     <div class="vb-agent-evidence"><small v-for="metric in [{id:'energy',name:'热量',unit:'kcal'},{id:'protein',name:'蛋白质',unit:'g'},{id:'carbs',name:'碳水',unit:'g'},{id:'fat',name:'脂肪',unit:'g'}]" :key="metric.id">{{ metric.name }} {{ display(item.portion[metric.id]) }}{{ item.portion[metric.id]!==null?' '+metric.unit:'' }}</small></div>
     <details class="vb-agent-source">
      <summary>食物详情</summary>
      <p v-if="item.reason && !edited">{{ item.reason }}</p>
      <p v-if="FOOD_BY_ID[item.foodId]?.source"><a :href="FOOD_BY_ID[item.foodId].source.url" target="_blank" rel="noopener">{{ item.sourceName }} · {{ item.source }}</a></p>
      <p>{{ FOOD_BY_ID[item.foodId]?.source?.description }}</p>
      <p>每 100 克可食部 × 份量 ÷ 100</p>
      <p v-if="item.missing.length">缺失指标：{{ item.missing.join('、') }}</p>
      <p v-if="photoFor(item.foodId) && creditFor(item.foodId)">
       <a :href="creditFor(item.foodId).sourceUrl" target="_blank" rel="noopener">{{ creditFor(item.foodId).title }}</a>
       · {{ creditFor(item.foodId).author }} · <a :href="creditFor(item.foodId).licenseUrl" target="_blank" rel="noopener">{{ creditFor(item.foodId).license }}</a>
      </p>
      <a v-else-if="!photoFor(item.foodId)" :href="'https://image.baidu.com/search/index?tn=baiduimage&word='+encodeURIComponent(FOOD_BY_ID[item.foodId]?.name||item.name)" target="_blank" rel="noreferrer">百度图片</a>
     </details>
    </article>
   </div>
   <NutrientSummary v-if="!edited" :entries="entries" :targets="nutrition||{}" compact details />
   <div v-else-if="ready.intake&&!recalculating" class="vb-agent-decision"><strong>服务端重算小计</strong><p v-for="metric in [{id:'energy',name:'热量',unit:'kcal'},{id:'protein',name:'蛋白质',unit:'g'},{id:'carbs',name:'碳水化合物',unit:'g'},{id:'fat',name:'脂肪',unit:'g'}]" :key="metric.id">{{ metric.name }}：{{ display(ready.intake.totals[metric.id]?.value) }} {{ metric.unit }}{{ ready.intake.totals[metric.id]?.complete?'':' · 数据不完整' }}</p></div>

   <div class="vb-agent-notes" v-if="!edited&&ready.plan.suggestions.length"><h4>执行建议</h4><ul><li v-for="item in ready.plan.suggestions" :key="item">{{ item }}</li></ul></div><div class="vb-agent-notes is-caution" v-if="!edited&&ready.plan.cautions.length"><h4>需要核对</h4><ul><li v-for="item in ready.plan.cautions" :key="item">{{ item }}</li></ul></div>
   <SourcesNote /><div class="vb-agent-confirm"><button class="vb-button vb-button-primary" :disabled="confirmed||invalidPlan" @click="confirmPlan">{{ confirmed?'已加入草稿':'确认并加入饮食草稿' }}</button></div>
  </section>
 </section>
</template>
<style scoped>
.vb-agent-submit-row{
 display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;
 gap:12px 20px;margin-top:16px;
}
.vb-agent-submit-row>.vb-credit-hint{flex:1 1 190px;min-width:0}
.vb-agent-submit-row>.vb-button-primary{
 flex:none;min-height:44px;padding:10px 20px;gap:8px;
 border-radius:999px;font-size:14px;line-height:1.4;
}
.decision-flow{margin-top:18px}
@media(max-width:540px){
 .vb-agent-submit-row{justify-content:center}
 .vb-agent-submit-row>.vb-credit-hint{justify-content:center;text-align:center}
 .vb-agent-submit-row>.vb-button-primary{width:100%;justify-content:center}
 .decision-flow{margin-top:14px}
}

.plan-cost,.meal-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.plan-cost{padding:10px 14px;font-size:14px}
.vb-agent-items{margin-top:16px;gap:14px}
.meal-tile{padding:16px;container-type:inline-size}
.meal-top{align-items:center;gap:14px}
.meal-thumb{width:92px;height:84px;object-fit:cover;border-radius:15px;flex:none}
.meal-name{flex:1;min-width:0;display:grid;gap:5px;overflow-wrap:anywhere}
.meal-name h4{font-size:17px;line-height:1.4;margin:0}
.meal-name span,.meal-name strong,.meal-tile .vb-agent-source{font-size:13px;color:var(--vb-muted)}
.meal-tile .meal-top .meal-remove{align-self:flex-start;display:grid;place-items:center;flex:0 0 36px;width:36px;height:36px;padding:0;border-radius:50%}
.meal-remove:hover{color:var(--vb-danger)}
.meal-actions{margin:14px 0;justify-content:space-between}
.meal-actions .vb-agent-grams{margin:0;font-size:14px}
.meal-actions input{width:80px;font-size:14px}
.meal-actions .vb-button{min-height:38px;padding:6px 14px}
.meal-tile .vb-agent-evidence{border-top:1px solid var(--vb-line);padding-top:12px;gap:8px}
.meal-tile .vb-agent-evidence small{font-size:13px;font-variant-numeric:tabular-nums}
.meal-tile .vb-agent-source summary{cursor:pointer;padding:5px 0;color:var(--vb-accent)}
@container(max-width:330px){
 .meal-thumb{width:66px;height:66px}
 .meal-top{gap:9px}
 .meal-actions{gap:7px}
 .meal-actions input{width:68px}
 .meal-actions .vb-button{padding-inline:10px}
}
@media(pointer:coarse){.meal-tile .meal-top .meal-remove{width:44px;height:44px;flex-basis:44px}}
</style>

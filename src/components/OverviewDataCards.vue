<script setup>
import {computed,ref,useId,watch} from 'vue';
import MotionNumber from './MotionNumber.vue';
import DataHint from './DataHint.vue';
import MacroCarousel from './MacroCarousel.vue';
import AppIcon from './AppIcon.vue';
import {overviewDashboard} from '../lib/overviewDashboard.js';
import {todayDate,validDate,formatNutrient} from '../lib/foodNutrition.js';
const props=defineProps({profile:Object,records:{type:Array,default:()=>[]},reports:{type:Array,default:()=>[]}});
defineEmits(['navigate']);
const date=defineModel('date',{type:String,default:todayDate});
const model=computed(()=>overviewDashboard(props.profile,props.records,props.reports,date.value));
const leftSlides=computed(()=>[{id:'energy',name:model.value.preview?'每日能量参考':'已记录能量',icon:'flame',badge:model.value.preview?'参考预览':'真实记录'},{id:'macros',name:model.value.preview?'每日搭配参考':'营养摄入对照',icon:'bowl',badge:model.value.preview?'参考预览':'真实记录'}]);
const rightSlides=computed(()=>[{id:'body',name:'基础代谢与每日需求',icon:'activity',badge:'档案估算'},{id:'mix',name:'能量如何分配',icon:'leaf',badge:'配比参考'},{id:'trend',name:'近 7 日摄入变化',icon:'chart',badge:trendDemo.value?'模拟数据':'真实记录'}]);
const number=n=>n==null?'待匹配':typeof n==='number'?formatNutrient(n):n;
const fraction=(n,total)=>typeof n==='number'&&Number.isFinite(n)&&typeof total==='number'&&total>0?Math.max(0,Math.min(100,n/total*100)):0;
const colors=['var(--vb-chart-protein,#478c71)','var(--vb-chart-fat,#aaa17d)','var(--vb-chart-carbs,#859eae)'];
const energyHint=computed(()=>`${model.value.preview?'每日参考':'已记录摄入'}：${number(model.value.energy)} kcal\n${model.value.macros.map(m=>m.name+'：'+number(m.value)+' g').join('\n')}\n${model.value.status}`);
const macroHint=(m,reference=false)=>`${m.name}：${number(reference?m.target:m.value)} g\n每日参考：${number(m.target)} g${m.percent==null?'':' · 供能占比 '+m.percent+'%'}\n${reference||model.value.preview?'来源：中国 DRIs / 档案计算':'来源：已保存饮食记录（包含已有 AI 估算）'}`;
const activePoint=ref(null),trendTipId=useId();let pointPressed=null;
watch(()=>[date.value,props.records,props.reports],()=>activePoint.value=null);
const pointHint=p=>`${p.date}\n${p.kind==='demo'?'模拟摄入':'已记录'}：${number(p.value)} kcal\n${p.kind==='demo'?'仅供演示，不代表真实摄入':p.status}`;
function pointEnter(point,event){if(event.pointerType!=='touch')activePoint.value=point;}
function pointClick(point,event){if(event.pointerType==='mouse'&&window.matchMedia('(hover:hover)').matches)activePoint.value=point;else activePoint.value=(pointPressed??(activePoint.value?.date===point.date))?null:point;pointPressed=null;}
const ring=computed(()=>{
 if(!model.value.preview)return `conic-gradient(#478c71 ${fraction(model.value.energy,model.value.nutrition?.tdee)}%,rgba(75,117,95,.12) 0)`;
 let at=0;return `conic-gradient(${model.value.macros.map((m,i)=>{const end=at+(Number(m.percent)||0);const stop=`${colors[i]} ${at}% ${end}%`;at=end;return stop;}).join(',')||'rgba(75,117,95,.12) 0% 100%'})`;
});
const bodyRows=computed(()=>[{name:'基础代谢 BMR',value:model.value.nutrition?.bmr,kind:'身体静息消耗',color:colors[2]},{name:'每日需求 TDEE',value:model.value.nutrition?.tdee,kind:'包含日常活动',color:colors[0]}]);
const trendDemo=computed(()=>model.value.trend.every(row=>row.status==='未记录'));
const trendRows=computed(()=>{
 if(!trendDemo.value)return model.value.trend;
 const energyRange=model.value.nutrition?.energyRange;
 const baseline=model.value.nutrition?.tdee??(energyRange?.length===2?(energyRange[0]+energyRange[1])/2:2232.66);
 const weekdayRatios=[1.12,0.88,0.92,0.95,0.90,0.93,1.15];
 return model.value.trend.map(row=>({...row,value:baseline*weekdayRatios[new Date(row.date+'T12:00:00').getDay()],status:'模拟数据',kind:'demo'}));
});
const trendMax=computed(()=>Math.max(1,model.value.nutrition?.tdee||0,...trendRows.value.map(r=>r.value||0)));
const trendPoints=computed(()=>trendRows.value.map((r,i)=>({...r,x:24+i*42,y:r.value===null?null:116-r.value/trendMax.value*94})));
const trendPath=computed(()=>trendPoints.value.filter(r=>r.y!==null).map((r,i)=>`${i?'L':'M'}${r.x},${r.y}`).join(' '));
function changeDate(event){if(validDate(event.target.value)&&event.target.value<=todayDate())date.value=event.target.value;else event.target.value=date.value;}
</script>
<template>
 <section class="vb-overview-data-pair" aria-label="营养摄入与能量参考动态图表">
  <div class="od-panel"><div class="od-panel-heading"><div><p>从一餐，看见营养</p><h2>营养摄入</h2></div><label class="od-date">日期<input type="date" :value="date" :max="todayDate()" aria-label="轮换图表日期" @change="changeDate" /></label></div>
   <MacroCarousel :items="leftSlides" label="营养摄入动态图表"><template #default="{item}">
    <p class="od-status">{{ model.status }}</p>
    <template v-if="item.id==='energy'"><DataHint class="od-ring-layout" :text="energyHint" aria-label="能量与三大营养素数值"><div class="od-ring" :style="{'--od-ring':ring}" role="img" :aria-label="`${item.name} ${number(model.energy)} 千卡，${model.status}`"><div><strong class="lc-breathe"><MotionNumber :value="model.energy" /></strong><span>kcal / {{ model.preview?'每日参考':'已记录' }}</span></div></div><dl class="od-ring-legend"><div v-for="(m,i) in model.macros" :key="m.id"><dt><i :style="{background:colors[i]}" />{{ m.name }}</dt><dd>{{ number(m.value) }} <small>g</small></dd></div></dl></DataHint><p class="od-caption">{{ model.preview?'按档案计算的能量与供能配比，不是已吃下的食物。':'仅统计所选日期已保存食物，不保证覆盖全天。' }}</p></template>
    <template v-else><div class="od-horizontal-chart" role="img" :aria-label="model.preview?'三大营养素每日参考配比':'三大营养素已记录摄入与参考对照'"><DataHint v-for="(m,i) in model.macros" :key="m.id" class="od-bar-row" :text="macroHint(m)"><div><span>{{ m.name }}</span><strong>{{ number(m.value) }} g</strong></div><span class="od-track"><i :style="{background:colors[i],width:(model.preview?Number(m.percent)||0:fraction(m.value,Math.max(m.target||0,typeof m.value==='number'?m.value:0)))+'%'}" /><b v-if="!model.preview&&m.target" :style="{left:fraction(m.target,Math.max(m.target,typeof m.value==='number'?m.value:0))+'%'}" /></span><small>{{ model.preview?(m.percent==null?'年龄段膳食参考':`供能占比 ${m.percent}%`):`每日参考 ${number(m.target)} g · 虚线为参考位置` }}</small></DataHint></div><p class="od-caption">{{ model.preview?'来源：中国 DRIs / 适用年龄段参考，按同一档案计算。':'已知小计与已存 AI 估算合并；缺失数据保持未知。' }}</p></template>
   </template></MacroCarousel>
   <button type="button" class="od-link" @click="$emit('navigate','diary')">{{ model.preview?'记下第一餐，切换真实摄入':'继续记录这一餐' }}<AppIcon name="arrow" :size="16" /></button>
  </div>
  <div class="od-panel"><div class="od-panel-heading"><div><p>认识身体的每日需要</p><h2>能量参考</h2></div><span class="od-context">{{ model.displayProfile.height }} cm · {{ model.displayProfile.weight }} kg</span></div>
   <MacroCarousel :items="rightSlides" label="能量参考动态图表"><template #default="{item}">
    <template v-if="item.id==='body'"><p class="od-status">{{ model.nutrition?.activity?.label||'待匹配活动水平' }} · {{ model.nutrition?.bmrLabel||'适用档案参考' }}</p><div class="od-body-chart" role="img" :aria-label="bodyRows.map(row=>`${row.name} ${number(row.value)} 千卡`).join('；')"><DataHint v-for="(row,index) in bodyRows" :key="row.name" class="od-column" :align="index?'end':'start'" :text="`${row.name}：${number(row.value)} kcal / 天\n${row.kind}\n来源：${model.nutrition?.bmrLabel||'适用档案参考'} · ${model.nutrition?.activity?.label||'待匹配'}`"><strong class="lc-breathe"><MotionNumber :value="row.value" /> <small>kcal</small></strong><span class="od-column-track"><i :style="{height:fraction(row.value,model.nutrition?.tdee)+'%',background:row.color}" /></span><b>{{ row.name }}</b><small>{{ row.kind }}</small></DataHint></div><p class="od-caption">由身高、体重、年龄、性别和活动系数计算，不是身体检测结果。</p></template>
    <template v-else-if="item.id==='mix'"><p class="od-status">{{ number(model.nutrition?.tdee) }} kcal / 天 · 同一档案的供能参考</p><div class="od-horizontal-chart" role="img" aria-label="每日参考能量的三大营养素分配"><DataHint v-for="(m,i) in model.macros" :key="m.id" class="od-bar-row" :text="macroHint(m,true)"><div><span>{{ m.name }}</span><strong>{{ m.percent==null?'—':m.percent+'%' }}</strong></div><span class="od-track"><i :style="{background:colors[i],width:(Number(m.percent)||0)+'%'}" /></span><small>{{ number(m.target) }} g / 天 · 供能搭配参考</small></DataHint></div><p class="od-caption">来源与首页营养素卡一致；参考配比不代表唯一适合你的吃法。</p></template>
    <template v-else><p class="od-status">{{ trendDemo?'登录后即可同步使用你的饮食记录与营养数据。':`${model.trend.filter(r=>r.value!==null).length} / 7 天有已记录摄入数据` }}</p><div class="od-trend-wrap" @pointerleave="activePoint=null" @focusout="activePoint=null" @keydown.esc="activePoint=null" @click="!$event.target.closest('.od-trend-point')&&(activePoint=null)"><svg class="od-trend-chart" viewBox="0 0 300 145" role="group" :aria-label="trendDemo?'近七日模拟摄入趋势，仅供演示':'近七日已记录摄入，连线仅连接已有数据'"><path class="od-trend-axis" d="M24 16V116H280" /><path v-if="model.nutrition?.tdee" class="od-reference-line" :d="`M24 ${116-model.nutrition.tdee/trendMax*94}H280`" /><path v-if="trendPoints.filter(r=>r.value!==null).length>1" class="od-trend-line" pathLength="1" :d="trendPath" /><template v-for="point in trendPoints" :key="point.date"><g v-if="point.y!==null" class="od-trend-point" :class="{'is-active':activePoint?.date===point.date}" tabindex="0" role="button" :aria-label="pointHint(point)" :aria-describedby="activePoint?.date===point.date?trendTipId:undefined" @pointerenter="pointEnter(point,$event)" @pointerleave="$event.pointerType!=='touch'&&(activePoint=null)" @pointerdown="pointPressed=activePoint?.date===point.date" @pointercancel="pointPressed=null" @focus="activePoint=point" @blur="activePoint=null" @click.stop="pointClick(point,$event)" @keydown.enter.prevent="pointClick(point,$event)" @keydown.space.prevent="pointClick(point,$event)"><circle class="od-trend-hit" :cx="point.x" :cy="point.y" r="20" aria-hidden="true" /><circle class="od-trend-dot" :cx="point.x" :cy="point.y" r="4" aria-hidden="true" /></g><text :x="point.x" y="137" text-anchor="middle">{{ point.date.slice(5).replace('-','/') }}</text></template></svg><span v-if="activePoint" :id="trendTipId" class="vb-data-hint__bubble od-trend-tooltip" role="tooltip">{{ pointHint(activePoint) }}</span></div><p class="od-caption">{{ trendRows.filter(r=>r.value!==null).map(r=>`${r.date.slice(5)} ${number(r.value)} kcal${trendDemo?'':'（'+r.status+'）'}`).join('；') }}</p></template>
   </template></MacroCarousel>
   <button type="button" class="od-link" @click="$emit('navigate','profile')">填写或调整我的身体档案<AppIcon name="arrow" :size="16" /></button>
  </div>
 </section>
</template>

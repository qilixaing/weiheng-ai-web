<script setup>
import {computed} from 'vue';
import AppIcon from './AppIcon.vue';
import {nutrientChartRows,nutrientChartGroups} from '../lib/nutrientCharts.js';
import {formatNutrient} from '../lib/foodNutrition.js';
import {interpretation} from '../lib/intakeAnalysis.js';
import '../styles/nutrient-charts.css';
const props=defineProps({rows:{type:Array,default:()=>[]},entries:{type:Array,default:()=>[]},section:{type:String,default:'主要营养'}});
const charts=computed(()=>nutrientChartRows(props.rows,props.entries));
const groups=computed(()=>nutrientChartGroups(charts.value,props.section));
const icon=row=>row.id==='energy'?'flame':row.section==='矿物质'?'drop':row.section==='维生素'?'leaf':row.section==='其他'?'chart':'bowl';
</script>
<template>
 <section class="vb-nutrient-charts" :aria-label="section+'指标图表'">
  <div class="vb-nutrient-charts__legend"><span><i class="is-intake" />已记录摄入</span><span><i class="is-reference" />每日参考</span><span><i class="is-estimate" />含 AI 估算</span></div>
  <p class="vb-nutrient-charts__hint">每项指标单独缩放；无可比参考量时展示餐次分布。未知值不当作 0。</p>
  <p v-if="groups.some(g=>g.collapsible)" class="vb-nutrient-charts__hint">每项用双条图对照摄入与参考；展开可查看餐次、完整数值与依据。</p>
  <div class="vb-nutrient-groups">
   <component :is="group.collapsible?'details':'div'" v-for="group in groups" :key="section+'-'+group.id" :class="{'vb-glass vb-nutrient-group':group.collapsible}" :data-nutrient-group="group.id">
    <summary v-if="group.collapsible" class="vb-nutrient-group__summary">
     <span class="vb-nutrient-group__heading"><strong>{{ group.name }}</strong><span>{{ group.items.length }} 项 · 已有数值 {{ group.items.filter(c=>c.value!==null).length }} 项</span><span class="vb-nutrient-group__action">展开详情 <AppIcon name="chevron" :size="16" /></span></span>
     <span class="vb-nutrient-group__preview">
      <span v-for="chart in group.items" :key="chart.id" class="vb-nutrient-comparison" :data-comparison="chart.id">
       <span class="vb-nutrient-comparison__heading"><strong>{{ chart.name }}</strong><small>{{ chart.status }}</small></span>
       <span v-for="(bar,index) in chart.comparisonBars" :key="index" class="vb-nutrient-comparison__bar" :class="'is-'+bar.kind" :title="chart.name+' · '+bar.label+'：'+bar.text">
        <span class="vb-nutrient-comparison__label">{{ index?'参考':'摄入' }}</span>
        <span class="vb-nutrient-comparison__track" :class="{'is-unavailable':bar.width===null}" aria-hidden="true"><i v-if="bar.width!==null" :style="{width:bar.width+'%'}" /><span v-else>{{ bar.value===null?(index?'无参考':'未记录'):'不作比较' }}</span></span>
        <span class="vb-nutrient-comparison__value">{{ bar.text }}</span>
       </span>
       <small v-if="chart.comparisonNote" class="vb-nutrient-comparison__note">{{ chart.comparisonNote }}</small>
      </span>
     </span>
    </summary>
   <div class="vb-nutrient-charts__grid">
   <article v-for="chart in group.items" :key="chart.id" class="vb-glass vb-nutrient-chart-card" :data-nutrient="chart.id">
    <header class="vb-nutrient-chart-card__heading"><span class="vb-icon-badge"><AppIcon :name="icon(chart)" :size="19" /></span><h3>{{ chart.name }}</h3><span class="vb-nutrient-chart-card__status">{{ chart.status }}</span></header>
    <div class="vb-nutrient-chart-card__totals"><div><span>已记录摄入</span><strong :class="{'is-unknown':chart.value===null}">{{ chart.valueText }}<small v-if="chart.value!==null">{{ chart.unit }}</small></strong></div><div><span>每日参考</span><strong v-if="chart.reference" class="is-reference">{{ formatNutrient(chart.reference.value) }}<small>{{ chart.reference.unit }}</small></strong><strong v-else class="is-unavailable">暂无适用参考</strong><small v-if="chart.reference" class="vb-nutrient-chart-card__kind">{{ chart.reference.kind }}</small></div></div>
    <figure class="vb-nutrient-chart-card__plot" role="img" :aria-label="chart.accessible">
     <div v-for="(bar,index) in chart.bars" :key="index" class="vb-nutrient-chart-card__bar" :class="'is-'+bar.kind"><div><span>{{ bar.label }}</span><b>{{ bar.text }}</b></div><div class="vb-nutrient-chart-card__track" :class="{'is-empty':bar.value===null}"><i v-if="bar.value!==null" :style="{width:bar.width+'%'}" /><span v-else>尚无摄入数值</span></div></div>
     <div v-if="!chart.bars.length" class="vb-nutrient-chart-card__empty"><AppIcon name="chart" :size="24" /><span>添加饮食记录后显示餐次图表</span></div>
     <figcaption>{{ chart.note }}</figcaption>
    </figure>
    <details class="vb-nutrient-chart-card__sources"><summary>查看数值与依据</summary><p>{{ chart.known }} 项数据库值，{{ chart.estimatedCount||0 }} 项 AI 估算。</p><p>{{ interpretation(chart) }}</p><p v-if="chart.missing?.length">未提供该指标的食物：{{ chart.missing.join('、') }}</p><p v-if="chart.reference">{{ chart.reference.source||chart.reference.note||chart.reference.kind }}；{{ chart.reference.kind }} · {{ formatNutrient(chart.reference.value) }} {{ chart.reference.unit }}</p></details>
   </article>
  </div>
   </component>
  </div>
 </section>
</template>

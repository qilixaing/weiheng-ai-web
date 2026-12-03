<script setup>
import { computed } from 'vue';
import ModalShell from './ModalShell.vue';
import NutrientSummary from './NutrientSummary.vue';
import { calculateNutrition } from '../lib/nutrition.js';
import { calculateIntake, formatNutrient, MACROS } from '../lib/foodNutrition.js';
import { applyAiEstimatesToEntries } from '../lib/nutritionSnapshot.js';
import { FOOD_BY_ID } from '../data/catalogue.js';
import {entryNutrient} from '../lib/nutritionSnapshot.js';
import {estimateMidpoint,estimatePoint} from '../lib/nutritionEstimate.js';
import { aiDisplayName } from '../lib/aiBranding.js';
import { LOCAL_REPORT_NOTE } from '../lib/privacyPolicy.js';

const props = defineProps({ report: Object, record: Object, stale: Boolean, error: String, date: String });
defineEmits(['close', 'retry', 'record']);

const targets = computed(() => props.report?.calculation?.targets || calculateNutrition(props.report?.snapshot?.profile));
const reportIntake = computed(() => {
  const snapshot=props.report?.snapshot;
  const estimates=props.report?.calculation?.estimation?.foods||[];
  if(!snapshot||!estimates.length)return snapshot?.intake;
  const entries=applyAiEstimatesToEntries(snapshot.entries||[],estimates,{model:props.report?.model,generatedAt:props.report?.generatedAt});
  return calculateIntake(entries);
});
const sections = [
  ['overview', '摄入概况'],
  ['targetComparison', '与目标的关系'],
  ['foodMix', '食物搭配'],
  ['attention', '值得关注'],
  ['suggestions', '下一餐可以这样调整'],
];
const time = (value) => value ? new Date(value).toLocaleString('zh-CN', { hour12: false }) : '';
const missingFoodItems = computed(() => (props.report?.snapshot?.entries || []).flatMap((entry) => {
  const food = entry.referenceConfirmed === false ? null : FOOD_BY_ID[entry.foodId];
  const missing = MACROS.filter((metric) => {const n=entryNutrient(entry,food,metric.id);return typeof n.value!=='number'&&!n.range;}).map((metric) => metric.id);
  return missing.length ? [{ name: entry.name, grams: entry.grams, missing }] : [];
}));
const missingFoodCount = computed(() => props.report?.calculation?.estimation?.missingFoodCount ?? missingFoodItems.value.length);
const estimates = computed(() => props.report?.calculation?.estimation?.foods || []);
const signed = (value) => (value > 0 ? '+' : value < 0 ? '−' : '') + formatNutrient(Math.abs(value));
const signedEstimate = (value) => signed(estimateMidpoint(value));
const estimateAssumption = (food) => {
  const legacy = Object.values(food?.values || {}).some((value) => value && typeof value.value !== 'number'
    && typeof value.low === 'number' && typeof value.high === 'number');
  return `${legacy ? '旧估算范围按上下限中点换为单值参考；' : ''}${food?.assumption || ''}`;
};
</script>

<template>
  <ModalShell title="AI 营养分析" wide @close="$emit('close')">
    <div class="vb-report-heading">
      <div><span class="vb-small-label">{{ report?.date || record?.date || date }}</span><h3>读懂这一天的饮食</h3></div>
      <span class="vb-pill">{{ report?.status === 'complete' ? '分析完成' : report?.status === 'pending' ? '分析中' : ['failed','interrupted'].includes(report?.status) || error ? '未完成' : record ? '尚未生成' : '无饮食记录' }}</span>
    </div>
    <p v-if="record" class="vb-data-note">饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。</p>
    <section v-if="record && !report && !error"><p>分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。</p><button type="button" class="vb-button vb-button-primary" :disabled="!record" @click="$emit('retry')">开始AI分析</button></section>
    <p v-if="stale && record && report?.status==='complete'" class="vb-inline-warning">记录已更新，当前结果对应旧记录。<button v-if="report?.status!=='pending'" class="vb-text-button" @click="$emit('retry')">重新分析</button></p>
    <p v-if="!record && report" class="vb-inline-warning">当前没有对应的饮食记录，仍可查看已保存的报告快照。</p>
    <section v-else-if="!record"><h3>所选日期还没有饮食记录</h3><p>先保存一餐，再生成这一天的报告。</p><button type="button" class="vb-button vb-button-primary" @click="$emit('record')">去记录饮食</button></section>

    <div v-if="report?.status === 'pending'" class="vb-ai-progress vb-report-progress" role="status">
      <span class="vb-loading-ring" />
      <div>
        <strong>正在分析饮食搭配与营养目标…</strong>
        <small>{{ missingFoodCount ? '同时自动估算 ' + missingFoodCount + ' 项食物的缺失指标。' : '程序已计算营养汇总，维衡 AI 正在生成解释与建议。' }}</small>
      </div>
    </div>
    <div v-if="error || ['failed', 'interrupted'].includes(report?.status)" class="vb-report-error" role="alert">
      <h3>{{ report?.status === 'interrupted' ? 'AI 分析已中断' : 'AI 分析生成失败' }}</h3>
      <p>{{ error || report.error }}</p>
      <button type="button" class="vb-button vb-button-primary" :disabled="!record" @click="$emit('retry')">重新分析</button>
    </div>
    <p v-if="report?.persistenceFailed" class="vb-feature-error">报告暂时未写入浏览器数据库，请保留此页并检查存储权限。</p>

    <template v-if="report?.snapshot">
      <h3 class="vb-report-section-title">今日摄入汇总</h3>
      <NutrientSummary :summary="reportIntake || report.snapshot.intake" :targets="targets" :estimating="report.status==='pending'" details />

      <section v-if="missingFoodCount" class="vb-report-estimation" aria-live="polite">
        <div class="vb-report-estimation-heading">
          <div>
            <h3>{{ missingFoodCount === 1 ? '有 1 项食物缺少部分营养数据' : `有多项食物缺少部分营养数据（${missingFoodCount} 项）` }}</h3>
            <p>缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。</p>
          </div>
          <span class="vb-pill">{{ report?.status === 'pending' ? '正在估算' : 'AI 参考估算' }}</span>
        </div>
        <p class="vb-data-note">缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。</p>
        <ul v-if="estimates.length" class="vb-report-estimation-list">
          <li v-for="food in estimates" :key="food.entryId">
            <div><strong>{{ food.name }} · {{ formatNutrient(food.grams) }} 克</strong><small>{{ estimateAssumption(food) }}</small></div>
            <div class="vb-report-estimation-values">
              <span v-for="metric in MACROS.filter((item) => estimatePoint(food.values[item.id],item.unit)!==null)" :key="metric.id">
                {{ metric.id === 'carbs' ? '碳水' : metric.name }} {{ formatNutrient(estimatePoint(food.values[metric.id],metric.unit)) }} {{ metric.unit }}
              </span>
            </div>
          </li>
        </ul>
      </section>

      <details v-if="report.calculation?.comparison" class="vb-intake-more"><summary>查看与需求参考的比较</summary><div class="vb-report-comparison">
        <div v-for="metric in report.calculation.comparison" :key="metric.id">
          <span>{{ metric.id === 'carbs' ? '碳水' : metric.name }}</span>
          <strong v-if="metric.estimatedRange?.delta">
            AI 估算参考差值：{{ signedEstimate(metric.estimatedRange.delta) }} {{ metric.unit }}
          </strong>
          <strong v-else-if="metric.delta !== null">
            {{ metric.delta > 0 ? '+' : '' }}{{ formatNutrient(metric.delta) }} {{ metric.unit }}
          </strong>
          <strong v-else>{{ metric.estimatedRange || metric.complete && metric.target === null ? '缺少个人目标，无法计算差值' : 'AI 估算尚未完成' }}</strong>
          <small v-if="metric.estimatedRange?.delta">按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。</small>
          <small v-else-if="metric.estimatedRange && !metric.estimatedRange.delta">含AI单值估算，暂无适用个人目标。</small>
          <small v-else-if="metric.delta !== null">记录合计减去全天目标，记录未必覆盖全天。</small>
          <small v-else-if="metric.complete && metric.target === null">请完善个人营养档案后再查看与目标的差值。</small>
          <small v-else>数据不完整，暂不比较。</small>
        </div>
      </div></details>
    </template>

    <div v-if="report?.result" class="vb-report-content">
      <span class="vb-small-label">AI 解释与建议</span>
      <p class="vb-report-summary">{{ report.result.summary }}</p>
      <section v-for="[key, title] in sections" :key="key">
        <template v-if="report.result[key]?.length">
          <h3>{{ title }}</h3>
          <ul><li v-for="(line, index) in report.result[key]" :key="index">{{ line }}</li></ul>
        </template>
      </section>
      <p class="vb-inline-warning">分析范围：{{ report.result.scope || '仅针对已记录的食物，不能代替身体检测或专业诊疗。' }}</p>
    </div>
    <details v-if="report" class="vb-intake-more"><summary>查看分析信息</summary><div class="vb-report-meta">
      <span>生成时间：{{ time(report.generatedAt) || '尚未生成' }}</span>
      <span v-if="report.model">由 {{ aiDisplayName(report.model) }} 生成</span>
      <span>数据版本：{{ report.dataVersion }}</span>
      <span>食物库：{{ report.snapshot?.intake?.dataVersion }}</span>
      <small>{{ LOCAL_REPORT_NOTE }}</small>
    </div></details>
    <button v-if="report?.status === 'complete' && record" type="button" class="vb-button vb-button-quiet" @click="$emit('retry')">
      {{ stale ? '用最新记录重新分析' : '重新分析这一天' }}
    </button>
  </ModalShell>
</template>

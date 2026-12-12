<script setup>
import {computed} from 'vue';
import {useLocalNutrition} from '../composables/useLocalNutrition.js';
import {weeklyForecast} from '../lib/weeklyForecast.js';
const {state}=useLocalNutrition();
const metrics=computed(()=>weeklyForecast(state.records));
const labels={energy:'能量 kcal',protein:'蛋白质 g',carbs:'碳水 g',fat:'脂肪 g'};
</script>
<template>
<section class="vb-glass weekly">
 <h2>我的饮食趋势 · 近 8 周</h2>
 <p>截至昨天，按连续 7 天分组，从左到右显示记录日均值。每周至少 4 天有完整数值才绘制，空缺不补零。</p>
 <div class="metrics">
  <article v-for="m in metrics" :key="m.key">
   <strong>{{labels[m.key]}}</strong>
   <div class="columns">
    <span v-for="(w,i) in m.weeks" :key="i" :title="'前 '+(8-i)+' 周 · '+w.n+' 天'" :style="{'--h':(w.mean||0)*100/Math.max(1,...m.weeks.map(v=>v.mean||0))+'%'}">{{w.mean===null?'—':Math.round(w.mean)}}</span>
   </div>
   <b>{{m.next===null?'近 3 周记录不足，暂不预测':'未来 7 天记录日均预测 '+m.next.toFixed(1)}}</b>
   <p v-if="m.samples">历史回测 {{m.samples}} 周 · 平均绝对误差 {{m.mae.toFixed(1)}}</p>
  </article>
 </div>
 <small>近三周均值按 1∶2∶3 加权，近期权重更高。仅反映已记录食物，排除营养值缺失或含估算区间的日期。预测不代表营养目标或健康结论。</small>
</section>
</template>
<style scoped>
.weekly{padding:clamp(14px,2vw,28px);margin-block:18px}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px;margin:16px 0}
.columns{display:flex;gap:3px;margin:10px 0}
.columns span{flex:1;text-align:center;font-size:12px;height:74px;border-radius:7px;background:linear-gradient(to top,#47ac903e var(--h),#64958d0d var(--h));padding-top:5px}
</style>
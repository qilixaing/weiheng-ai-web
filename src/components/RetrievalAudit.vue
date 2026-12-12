<script setup>
import {ref,computed} from 'vue';
import report from '../../docs/ab-evaluation.json';
const experiment=report.live;
const misses=ref(false);
const examples=computed(()=>(experiment?.results||[]).filter(x=>!misses.value||!x.with.keywordMatch||!x.without.keywordMatch));
</script>
<template>
<section v-if="experiment?.completePairs" class="vb-glass audit">
 <h2>检索证据对回答有什么帮助？</h2>
 <p>{{experiment.model}} · {{experiment.generatedAt.slice(0,10)}} · {{experiment.completePairs}} 组同题对照</p>
 <div class="scores">
  <div>无检索 · 关键词命中<strong>{{experiment.without.keywordMatches}} / {{experiment.completePairs}}</strong></div>
  <div>有检索 · 关键词命中<strong>{{experiment.with.keywordMatches}} / {{experiment.completePairs}}</strong></div>
  <div>有检索 · 引用预期来源<strong>{{experiment.with.expectedCitationCount}} / {{experiment.positivePairs}}</strong></div>
 </div>
 <p>固定题集，交替请求顺序。引用可追溯不代表结论正确，关键词也会漏掉同义表达。本轮未证明检索提高回答质量。</p>
 <details>
  <summary>逐题核对原始回答</summary>
  <label><input type="checkbox" v-model="misses" /> 只看至少一组未命中的题目</label>
  <details v-for="x in examples" :key="x.id">
   <summary>{{x.question}}</summary>
   <p v-for="group in ['without','with']" :key="group"><b>{{group==='with'?'有检索':'无检索'}} · {{x[group].error?'请求失败':x[group].keywordMatch?'命中':'未命中'}}</b><br>{{x[group].answer||x[group].error}}</p>
   <small>提供的证据 ID · {{x.evidenceIds.join('、')||'无'}}<br>实际引用 ID · {{x.with.citations?.join('、')||'无'}}</small>
  </details>
 </details>
</section>
</template>
<style scoped>
.audit{padding:clamp(16px,3vw,32px);overflow-wrap:anywhere}
.scores{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:12px}
.scores div{background:#48998716;padding:16px;border-radius:18px}
strong{display:block;font-size:1.5rem;margin-top:6px}
summary{cursor:pointer;padding:12px 0}
details details{border-top:1px solid #488a7a40}
</style>

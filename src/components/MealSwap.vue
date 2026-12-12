<script setup>
import { computed, ref, watch } from 'vue';
import { FOOD_BY_ID, ensureFoodDetails } from '../data/catalogue.js';
import { normalizeMealConditions, allowedMealFood } from '../lib/mealConditions.js';
import { swapOptions, compareSwap } from '../lib/mealSwap.js';
import { foodState } from '../lib/foodPresentation.js';

const props = defineProps({ items:Array, index:{type:Number,default:0}, conditions:Object, disabled:Boolean });
const emit = defineEmits(['apply','close']);
const sample = !props.items;
const amount = ref(150);
const items = computed(() => props.items || [{foodId:'rice',grams:amount.value}]);
const original = computed(() => FOOD_BY_ID[items.value[props.index].foodId]);
const rules = computed(() => {
  try { return normalizeMealConditions(sample ? {...props.conditions,onlyAvailable:false} : props.conditions); } catch { return null; }
});
const query = ref('');
const equal = ref(false);
const selected = ref(sample?'brown-rice':'');
const loading = ref(false);
const error = ref('');
const options = computed(() => rules.value ? swapOptions(items.value,props.index,rules.value,query.value) : []);
const choice = computed(() => options.value.find(f => f.key === selected.value));
const added = computed(() => sample && rules.value?.availableFoods.find(i=>i.foodId===choice.value?.key));
const preview = computed(() => choice.value && compareSwap(items.value,props.index,choice.value.key,rules.value,equal.value));
const fmt = value => value == null ? '未知' : Number(value.toFixed(2)).toString();
const price = cost => cost.complete ? '¥'+cost.total.toFixed(2) : '待核价';
watch(query, () => { selected.value = ''; });
watch([selected,equal,amount], () => { error.value = ''; });

async function apply() {
  const result = preview.value;
  if (!result || loading.value || props.disabled) return;
  loading.value = true;
  try {
    const [food] = await ensureFoodDetails([result.foodId]);
    if (!rules.value || !food.source?.id || !allowedMealFood(food,rules.value)) {
      error.value = '完整目录核验未通过，请换一种食物。';
    } else if (!props.disabled && preview.value?.foodId === result.foodId && preview.value.grams === result.grams) {
      emit('apply',result);
    }
  } catch { error.value = '无法读取食物详情，请重试。'; }
  finally { loading.value = false; }
}
</script>

<template>
 <section class="swap" aria-label="换菜试算">
  <div class="line">
   <strong>{{ sample ? '示例 · 白米饭换成什么？' : '替换 '+original.name }}</strong>
   <button v-if="!sample" type="button" class="vb-text-button" @click="emit('close')">取消</button>
  </div>
  <p v-if="sample">以白米饭为对照，试算单份差异。仅在本机计算，不消耗积分。</p>
  <label v-if="sample">白米饭可食部（克）<input v-model.number="amount" @keydown.enter.prevent type="number" min="0.1" max="5000" step="0.1"></label>
  <p v-else>原份量 {{ items[index].grams }} 克 · 其余菜品保持不变</p>
  <input v-model.trim="query" type="search" aria-label="筛选替换食物" placeholder="按食物名筛选，如糙米饭" @keydown.enter.prevent>
  <select v-model="selected" aria-label="替换食物">
   <option value="">选择替换食物（{{ options.length }} 项）</option>
   <option v-if="choice && !options.slice(0,40).includes(choice)" :value="choice.key">{{ choice.name }}</option>
   <option v-for="f in options.slice(0,40)" :key="f.key" :value="f.key">{{ f.name }}</option>
  </select>
  <small v-if="!rules">请先检查预算、回避项和备选份量。</small>
  <small v-else-if="!options.length">没有匹配项，请检查关键词、回避项和备选范围。</small>
  <small v-else>优先同类、每百克能量接近的食物{{ options.length>40?'，展示前 40 项，可输入名称缩小范围':'' }}。请核对生熟状态和配料。</small>
  <template v-if="choice">
   <div class="modes"><button v-for="mode in [false,true]" :key="String(mode)" type="button" :aria-pressed="equal===mode" @click="equal=mode">{{ mode?'能量相近':'重量相同' }}</button></div>
   <div aria-live="polite">
    <template v-if="preview">
     <strong>{{ choice.name }} · {{ preview.grams }} 克</strong>
     <p>{{ foodState(choice) }} · {{ equal?'按两种食物的能量比例换算，取到 0.1 克':'沿用原份量' }}</p>
     <table>
      <thead><tr><th>每份</th><th>原食物</th><th>替换后</th><th>变化</th></tr></thead>
      <tbody><tr v-for="r in preview.rows" :key="r.key">
       <th>{{ r.label }} <small>{{ r.unit }}</small></th><td>{{ fmt(r.before) }}</td><td>{{ fmt(r.after) }}</td>
       <td>{{ r.delta>0 && fmt(r.delta)!=='0'?'+':'' }}{{ fmt(r.delta) }}</td>
      </tr></tbody>
     </table>
     <p v-if="!preview.before.complete && !preview.after.complete">价格未录全，无法比较费用。</p>
     <p v-else>{{ sample?'单份':'整餐' }}估价 {{ price(preview.before) }} → {{ price(preview.after) }}
      <strong v-if="preview.after.status==='over_budget'"> · 超出预算</strong>
      <span v-else-if="!preview.after.complete"> · 价格不全</span>
     </p>
     <small>按每 100 克可食部换算，差值按未舍入值计算。样本编号  {{ original.source?.id }} → {{ choice.source.id }}</small>
     <button v-if="!added" type="button" class="vb-button vb-button-soft" :disabled="loading || disabled || (!sample && preview.after.status==='over_budget')" @click="apply">
      {{ loading?'正在核验…':sample?'加入备选食物':'确认替换' }}
     </button>
     <p v-else role="status">{{ choice.name }} 已在备选中（{{ added.grams }} 克），可在「更多条件」调整。</p>
    </template>
    <p v-else>请检查份量（0.1–5000 克）。能量未知、为零或换算超出范围时，请改用相同重量。</p>
   </div>
  </template>
  <p v-if="error" role="alert">{{ error }}</p>
 </section>
</template>

<style scoped>
.swap{display:grid;gap:10px;min-width:0;grid-template-columns:minmax(0,1fr);padding:clamp(10px,2vw,20px);border:1px solid var(--vb-accent-soft);border-radius:18px;background:linear-gradient(125deg,var(--vb-accent-soft),transparent);overflow-wrap:anywhere;color:var(--vb-ink)}
.line,.modes{display:flex;align-items:center;justify-content:space-between;gap:6px}
.swap p,.swap small{font-size:13px;line-height:1.6;color:var(--vb-muted);margin:3px 0}
.swap input,.swap select{width:100%;min-width:0;font-size:14px}
.modes{background:var(--vb-accent-soft);padding:4px;border-radius:15px}
.modes button{flex:1;min-height:40px;border:none;border-radius:12px;color:inherit;background:transparent;cursor:pointer}
.modes button[aria-pressed=true]{background:#22634f;color:white;font-weight:600}
.swap table{width:100%;font-variant-numeric:tabular-nums;border-collapse:collapse;font-size:13px;margin:8px 0}
.swap th,.swap td{text-align:right;padding:7px 1px;border-bottom:1px solid var(--vb-accent-soft)}
.swap th:first-child{text-align:left}
.swap td:last-child{color:var(--vb-accent);font-weight:600}
.swap .vb-button{margin-top:10px;width:100%}
@media(max-width:520px){.swap table{font-size:12px}.swap th small{display:block;font-size:11px}}

</style>

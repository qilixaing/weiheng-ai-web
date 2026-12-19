<script setup lang="ts">
import MealPlanningAgent from '../components/MealPlanningAgent.vue';
import type { MealAgentConfirmation } from '../types/agent';
import type { NutritionProfile, DailyRecord } from '../types/nutrition';
defineProps<{nutrition:{tdee:number}|null;preferences:string;flags:string[];profile:NutritionProfile|null;records:DailyRecord[]}>();
defineEmits<{navigate:[page:'profile'|'diary'|'about'];'add-plan':[payload:MealAgentConfirmation]}>();
</script>
<template>
 <div class="vb-page-title"><div><h1>膳食方案</h1><p>根据身体档案、饮食记录和就餐条件，搭配下一餐。</p></div><button class="vb-button vb-button-soft" @click="$emit('navigate','profile')">调整档案与饮食偏好</button></div>
 <section v-if="!nutrition" class="vb-glass vb-plan-context"><div><h2>可以先选餐，稍后补充档案</h2><p>身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。</p></div></section>
 <MealPlanningAgent :profile="profile||undefined" :nutrition="nutrition||undefined" :preferences="preferences" :flags="flags" :records="records" @confirm="$emit('add-plan',$event)" />
 <section class="vb-glass vb-record-prompt"><div><h3>用餐后记录</h3><p>用餐前核对食材、配料和价格，吃完后按实际份量记录。</p></div><button class="vb-text-button" @click="$emit('navigate','diary')">去记录实际饮食 →</button><button class="vb-text-button" @click="$emit('navigate','about')">查看参考资料 →</button></section>
</template>

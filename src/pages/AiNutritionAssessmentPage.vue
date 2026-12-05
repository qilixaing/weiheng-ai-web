<script setup lang="ts">
import { ref } from 'vue';
import { todayDate } from '../lib/foodNutrition.js';
import IntakeAnalysis from '../components/IntakeAnalysis.vue';
import AssessmentPage from './AssessmentPage.vue';
import ReportsPage from './ReportsPage.vue';
import AppIcon from '../components/AppIcon.vue';
import type { AiNutritionReport, DailyRecord, NutritionProfile } from '../types/nutrition';

type WorkspacePage = 'diary' | 'food' | 'mealplan' | 'overview' | 'assessment' | 'profile' | 'about';

defineProps<{
  records: DailyRecord[];
  habits: Record<string, string[]>;
  flags: string[];
  reports: AiNutritionReport[];
  profile: NutritionProfile | null;
}>();

const emit = defineEmits<{
  navigate: [page: WorkspacePage];
  toggleHabit: [date: string, key: string];
  openReport: [date: string, id: string];
  retryReport: [date: string];
  recordDate: [date: string];
}>();

const selectedDate = ref(todayDate());

function openReport(date: string, id: string): void {
  emit('openReport', date, id);
}
</script>

<template>
  <div class="vb-page-title">
    <div>

      <h1>营养摄入分析</h1>
      <p>摄入汇总、饮食结构和 AI 报告使用下方所选的同一饮食日期。未记录不计为 0。</p>
    </div>
    <button class="vb-button vb-button-primary" @click="emit('recordDate', selectedDate)">
      <AppIcon name="plus" :size="17" />添加饮食记录
    </button>
  </div>

  <IntakeAnalysis v-model:date="selectedDate" :records="records" :reports="reports" :profile="profile||undefined" @navigate="emit('navigate', $event)" />
  <section class="vb-assessment-block" aria-labelledby="diet-assessment-heading">
    <div class="vb-section-heading vb-integrated-heading">
      <div><p class="vb-eyebrow">饮食结构回顾</p><h2 id="diet-assessment-heading">食物类别评估</h2></div>
      <span class="vb-subtle-label">{{ selectedDate }} · 按已保存记录统计</span>
    </div>
    <AssessmentPage
      :records="records"
      :habits="habits"
      :flags="flags"
      v-model:date="selectedDate"
      embedded
      @navigate="(page: WorkspacePage) => page === 'diary' ? emit('recordDate', selectedDate) : emit('navigate', page)"
      @toggle-habit="(date: string, key: string) => emit('toggleHabit', date, key)"
    />
  </section>

  <section class="vb-assessment-block vb-assessment-reports" aria-labelledby="ai-report-heading">
    <div class="vb-section-heading vb-integrated-heading">
      <div><p class="vb-eyebrow">每日 AI 分析</p><h2 id="ai-report-heading">AI 营养报告</h2></div>
      <span class="vb-subtle-label">饮食日期 {{ selectedDate }}</span>
    </div>
    <ReportsPage
      :reports="reports"
      :records="records"
      :profile="profile"
      :selected-date="selectedDate"
      embedded
      @open="openReport"
      @retry="emit('retryReport', $event)"
      @record="emit('recordDate', $event)"
      @navigate="emit('navigate', $event)"
    />
  </section>
</template>

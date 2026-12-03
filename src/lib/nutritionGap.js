import { calculateNutrition } from './nutrition.js';

const targets = [
  ['energy', '热量', 'kcal'], ['protein', '蛋白质', 'g'],
  ['carbs', '碳水化合物', 'g'], ['fat', '脂肪', 'g'],
];

/** Remaining daily allowance based only on the selected date's recorded items. */
export function calculateNutritionGap(profile, intake) {
  const nutrition = calculateNutrition(profile);
  if (!nutrition) return { gapAvailable: false, reason: '档案缺失、处于特殊生理阶段或年龄不适用当前成人目标公式。', basis: '不套用成人目标', metrics: [] };
  return {
    gapAvailable: true,
    reason: '',
    basis: '全天剩余可安排量；已记录摄入可能未覆盖全天，不是本餐配额',
    metrics: targets.map(([id, name, unit]) => {
      const target = id === 'energy' ? nutrition.tdee : nutrition.macros.find(item => item.id === id)?.grams;
      const total = intake?.totals?.[id];
      const known = total?.complete && typeof total.value === 'number' && !total.range;
      return {
        id, name, unit, target: typeof target === 'number' ? target : null,
        recorded: known ? total.value : null,
        remaining: known && typeof target === 'number' ? Math.max(0, target - total.value) : null,
        complete: !!known,
        note: known ? '按当前已记录摄入计算' : '当天记录或营养数值不完整，剩余量未知',
      };
    }),
  };
}

import { ALL_FOODS, FOOD_BY_ID, normalizeSearch } from '../data/catalogue.js';
import { allowedMealFood, calculateMealCost } from './mealConditions.js';

const metrics = [
  ['energy','能量','kcal'], ['protein','蛋白质','g'],
  ['carbs','碳水','g'], ['fat','脂肪','g'], ['fiber','膳食纤维','g']
];

export function swapOptions(items, index, conditions, query = '') {
  const base = FOOD_BY_ID[items[index]?.foodId];
  const used = new Set(items.map(item => item.foodId));
  const term = normalizeSearch(query);
  const pool = conditions.onlyAvailable
    ? conditions.availableFoods.map(item => FOOD_BY_ID[item.foodId]) : ALL_FOODS;
  const energy = food => food.nutrients?.energy;
  const distance = food => Math.abs(energy(food) - energy(base));
  return pool.filter(food => food?.source?.id && !used.has(food.key) &&
    (!term || [food.name, ...(food.aliases || [])].some(name => normalizeSearch(name).includes(term))) &&
    allowedMealFood(food, conditions))
    .sort((a,b) => Number(b.category === base.category) - Number(a.category === base.category)
      || Number(b.group === base.group) - Number(a.group === base.group)
      || (Number.isFinite(distance(a)) ? distance(a) : Infinity) - (Number.isFinite(distance(b)) ? distance(b) : Infinity));
}

export function compareSwap(items, index, foodId, conditions, equalEnergy = false) {
  const item = items[index];
  const from = FOOD_BY_ID[item?.foodId], to = FOOD_BY_ID[foodId];
  const valid = n => Number.isFinite(n) && n >= 0.1 && n <= 5000;
  if (!from || !to?.source?.id || items.some(i => i.foodId === foodId || !valid(i.grams))
    || !allowedMealFood(to, conditions)) return null;
  let grams = item.grams;
  if (equalEnergy) {
    if (!(from.nutrients.energy > 0 && to.nutrients.energy > 0)) return null;
    grams = Math.round(grams * from.nutrients.energy / to.nutrients.energy * 10) / 10;
    if (!valid(grams)) return null;
  }
  const rows = metrics.map(([key,label,unit]) => {
    const portion = (food,g) => Number.isFinite(food.nutrients[key]) ? food.nutrients[key]*g/100 : null;
    const before = portion(from,item.grams), after = portion(to,grams);
    return {key,label,unit,before,after,delta:before === null || after === null ? null : after-before};
  });
  const next = items.map((i,k) => k === index ? {foodId,grams} : i);
  return {foodId,grams,rows,before:calculateMealCost(items,conditions),after:calculateMealCost(next,conditions)};
}

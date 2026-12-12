import { FOOD_BY_ID } from '../data/catalogue.js';
import { normalizeMealConditions, allowedMealFood } from './mealConditions.js';
import { recordEntries } from './foodNutrition.js';

export function mealHistory(records, date) {
  const counts = new Map();
  const end = Date.parse(date);
  for (const record of records || []) {
    const days = (end - Date.parse(record.date)) / 86400000;
    if (!(days >= 1 && days <= 28)) continue;
    for (const item of recordEntries(record)) {
      if (!FOOD_BY_ID[item.foodId] || !item.referenceConfirmed) continue;
      const dates = counts.get(item.foodId) || new Set();
      dates.add(record.date);
      counts.set(item.foodId, dates);
    }
  }
  return [...counts].map(([id, dates]) => ({id, days:dates.size}))
    .sort((a,b) => b.days-a.days);
}

export function searchMeals(raw, targets={}, feedback={}, history=[]) {
  const conditions = normalizeMealConditions(raw);
  const {budget,availableFoods} = conditions;
  const limits = ['minEnergy','maxEnergy','protein'].map(key => Number(targets[key] || 0));
  const [min,max,protein] = limits;
  if (limits.some(v=>!Number.isFinite(v)||v<0) || (max && min>max))
    throw Error('请核对能量范围和蛋白质下限。');
  const frequency = new Map(history.map(x=>[x.id,x.days]));
  const pool = availableFoods.filter(x=>allowedMealFood(FOOD_BY_ID[x.foodId],conditions));
  const stats = {excluded:availableFoods.length-pool.length, checked:0, unknown:0, over:0, outside:0, feasible:0};
  const best = [];
  let lowest = Infinity;
  // At most 12 entries. Evaluate whole portions only, using cents for the budget.
  for(let mask=1; mask<(1<<pool.length); mask++){
    const items=pool.filter((_,i)=>mask & (1<<i));
    if(items.length>8)continue;
    stats.checked++;
    const sum = key => items.reduce((total,item)=>{
      const n=FOOD_BY_ID[item.foodId].nutrients?.[key];
      return total===null || !Number.isFinite(n) ? null : total+n*item.grams/100;
    },0);
    const energy=sum('energy'), p=sum('protein');
    const price=items.some(x=>x.price===null)?null:items.reduce((c,x)=>c+Math.round(x.price*100),0)/100;
    if((budget!==null && price===null)||energy===null||p===null){stats.unknown++;continue;}
    if(energy<min || (max && energy>max) || p<protein){stats.outside++;continue;}
    if(price!==null)lowest=Math.min(lowest,price);
    if(budget!==null && price>budget){stats.over++;continue;}
    const groups=new Set(items.map(x=>FOOD_BY_ID[x.foodId].group)).size;
    const preference=items.reduce((n,x)=>n+(feedback[x.foodId]===1?2:feedback[x.foodId]===-1?-4:0)
      -Math.min(1,(frequency.get(x.foodId)||0)/7),0);
    const score=groups*2-items.length*.8+preference-(max&&min?Math.abs(energy-(min+max)/2)/max:0);
    stats.feasible++;
    best.push({items,price,energy,protein:p,score});
    best.sort((a,b)=>b.score-a.score||(a.price??Infinity)-(b.price??Infinity));
    if(best.length>3)best.pop();
  }
  return {stats,best,lowest:Number.isFinite(lowest)?lowest:null};
}

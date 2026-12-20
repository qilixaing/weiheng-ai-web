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

// Try common portions first, then solve the feasible weight interval in tenths
// of a gram. Only one portion changes; the other items and purchase price stay fixed.
function fitPortion(items, energy, protein, limits) {
  const [min, max, floor] = limits;
  let best;
  for (const item of items) {
    const { energy: e, protein: p } = FOOD_BY_ID[item.foodId].nutrients;
    if (!(e > 0) || p < 0) continue;
    const base = energy - e * item.grams / 100;
    const otherProtein = protein - p * item.grams / 100;
    const low = Math.max(1, Math.ceil(Math.max((min-base)*1000/e, p ? (floor-otherProtein)*1000/p : 0)-1e-8));
    const high = Math.min(Math.floor((max-base)*1000/e+1e-8), Math.floor(item.grams*10));
    if (low > high) continue;
    const center = min ? Math.round(((min+max)/2-base)*1000/e) : high;
    const weights = [Math.round(item.grams*7.5), Math.round(item.grams*5), Math.min(high,Math.max(low,center))];
    for (const [priority, weight] of weights.entries()) {
      if (weight < low || weight > high || weight >= item.grams*10) continue;
      const kcal = base + e*weight/1000, gramsProtein = otherProtein + p*weight/1000;
      if (kcal < min-1e-9 || kcal > max+1e-9 || gramsProtein < floor-1e-9) continue;
      const fraction = weight / (10*item.grams);
      if (!best || priority < best.priority || (priority === best.priority && fraction > best.fraction)) {
        best = {priority, fraction, item, grams:weight/10, energy:kcal, protein:gramsProtein};
      }
      break;
    }
  }
  return best;
}

export function searchMeals(raw, targets={}, feedback={}, history=[], {adjust=false}={}) {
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
  // At most 12 entries. Evaluate each subset once, using cents for the budget.
  for(let mask=1; mask<(1<<pool.length); mask++){
    let items=pool.filter((_,i)=>mask & (1<<i));
    if(items.length>8)continue;
    stats.checked++;
    const sum = key => items.reduce((total,item)=>{
      const n=FOOD_BY_ID[item.foodId].nutrients?.[key];
      return total===null || !Number.isFinite(n) ? null : total+n*item.grams/100;
    },0);
    let energy=sum('energy'), p=sum('protein');
    const price=items.some(x=>x.price===null)?null:items.reduce((c,x)=>c+Math.round(x.price*100),0)/100;
    if((budget!==null && price===null)||energy===null||p===null){stats.unknown++;continue;}
    if(adjust && max && energy>max && p>=protein){
      const fit=fitPortion(items,energy,p,limits);
      if(fit){
        items=items.map(x=>x===fit.item?{...x,grams:fit.grams}:x);
        energy=fit.energy;
        p=fit.protein;
      }
    }
    if(energy<min-1e-9 || (max && energy>max+1e-9) || p<protein-1e-9){stats.outside++;continue;}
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

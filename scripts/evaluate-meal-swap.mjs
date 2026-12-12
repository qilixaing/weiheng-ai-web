import { ALL_FOODS } from '../src/data/catalogue.js';
import { swapOptions, compareSwap } from '../src/lib/mealSwap.js';
import { normalizeMealConditions } from '../src/lib/mealConditions.js';
import { validateMealPlan } from '../src/lib/planValidation.js';
const conditions = normalizeMealConditions();
const original = [{foodId:'rice',grams:150}];
const eligible = swapOptions(original,0,conditions);
let checked=0, unavailable=0, invalid=0, maxError=0;
for(const food of eligible) {
 const swap=compareSwap(original,0,food.key,conditions,true);
 if (!swap) { unavailable++; continue; }
 checked++;
 const error=Math.abs(swap.rows[0].delta);
 maxError=Math.max(error,maxError);
 const validation=validateMealPlan([{foodId:food.key,grams:swap.grams}],conditions);
 if (!validation.valid || error>food.nutrients.energy*0.0005+1e-8) invalid++;
}
console.log({catalogue:ALL_FOODS.length,eligible:eligible.length,checked,unavailable,invalid,maxError});
if(invalid||!checked) process.exitCode=1;

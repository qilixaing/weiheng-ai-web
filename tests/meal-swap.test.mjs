import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_FOODS, FOOD_BY_ID } from '../src/data/catalogue.js';
import { normalizeMealConditions } from '../src/lib/mealConditions.js';
import { swapOptions, compareSwap } from '../src/lib/mealSwap.js';
import { validateMealPlan } from '../src/lib/planValidation.js';

const rice = {foodId:'rice',grams:150};
const egg = {foodId:'usda-01129',grams:50};
const rules = normalizeMealConditions();
const brown = 'brown-rice';

test('equal weight preserves source and compares the actual catalogue records',()=>{
 const draft = [Object.freeze({...rice})];
 const result = compareSwap(draft,0,brown,rules);
 assert.equal(result.grams,150);
 assert.equal(result.rows[0].before,195);
 assert.equal(result.rows[0].after,184.5);
 assert.equal(result.rows[0].delta,-10.5);
 assert.equal(result.after.total,null);
 assert.deepEqual(draft,[rice]);
});
test('energy match rounds to 0.1g and stays valid under plan checks',()=>{
 const result=compareSwap([rice],0,brown,rules,true);
 assert.equal(result.grams,158.5);
 assert.ok(Math.abs(result.rows[0].delta)<0.1);
 assert.equal(validateMealPlan([{foodId:brown,grams:result.grams}],rules).valid,true);
});
test('cost covers unchanged dishes, budget and missing prices',()=>{
 const menu = [{...rice,price:2},{foodId:brown,grams:100,price:4},{...egg,price:2}];
 const c=normalizeMealConditions({budget:7,availableFoods:menu});
 const result=compareSwap([rice,egg],0,brown,c);
 assert.equal(result.before.total,4);
 assert.equal(result.after.total,8);
 assert.equal(result.after.status,'over_budget');
 c.availableFoods[2].price=null;
 assert.equal(compareSwap([rice,egg],0,brown,c).after.status,'unknown');
});
test('search covers late catalogue entries and excludes duplicates, avoided and unavailable foods',()=>{
 const list=swapOptions([rice],0,rules);
 assert.ok(list.length>60);
 const late=list.at(-1);
 assert.ok(swapOptions([rice],0,rules,late.name).some(f=>f.key===late.key));
 const c=normalizeMealConditions({availableFoods:[rice,egg,{foodId:brown,grams:100}],avoids:'鸡蛋'});
 assert.deepEqual(swapOptions([rice],0,c).map(f=>f.key),[brown]);
 assert.equal(compareSwap([rice],0,egg.foodId,c),null);
 assert.equal(compareSwap([rice],0,late.key,c),null);
 assert.equal(compareSwap([rice,egg],0,egg.foodId,rules),null);
});
test('unknown fiber is not zero and invalid portions never produce a preview',()=>{
 const food=swapOptions([rice],0,rules).find(f=>!Number.isFinite(f.nutrients.fiber));
 assert.equal(compareSwap([rice],0,food.key,rules).rows[4].delta,null);
 for (const grams of [0,NaN,Infinity,5001]) assert.equal(compareSwap([{...rice,grams}],0,brown,rules),null);
 const zero=ALL_FOODS.find(f=>f.source?.id && f.nutrients.energy===0);
 assert.ok(zero);
 assert.equal(compareSwap([rice],0,zero.key,rules,true),null);
});

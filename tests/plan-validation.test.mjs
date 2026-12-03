import test from 'node:test';
import assert from 'node:assert/strict';
import { searchFoods } from '../src/data/catalogue.js';
import { normalizeMealConditions } from '../src/lib/mealConditions.js';
import { validateMealPlan, diagnoseMealConstraints } from '../src/lib/planValidation.js';
import { calculateNutritionGap } from '../src/lib/nutritionGap.js';
import { calculateIntake } from '../src/lib/foodNutrition.js';

const food = searchFoods('香蕉', 1)[0];
const item = grams => [{ foodId: food.key, grams }];

test('plan validation rejects duplicate, avoided and out-of-range items', () => {
  const base = normalizeMealConditions({});
  assert.equal(validateMealPlan([...item(100), ...item(50)], base).valid, false);
  assert.equal(validateMealPlan(item(5001), base).checks.find(x => x.id === 'grams').status, 'fail');
  const avoided = normalizeMealConditions({ avoids: food.name });
  assert.equal(validateMealPlan(item(100), avoided).checks.find(x => x.id === 'avoids').status, 'fail');
});

test('unknown price remains unknown; known over-budget price rejects the plan', () => {
  const unknown = normalizeMealConditions({ budget: 5, availableFoods: [{ foodId: food.key, grams: 100, price: null }] });
  const result = validateMealPlan(item(100), unknown, { detailedIds: new Set([food.key]) });
  assert.equal(result.valid, true);
  assert.equal(result.cost.status, 'unknown');
  assert.equal(result.checks.find(x => x.id === 'budget').status, 'warn');
  const known = normalizeMealConditions({ budget: 5, availableFoods: [{ foodId: food.key, grams: 100, price: 8 }] });
  assert.equal(validateMealPlan(item(100), known).checks.find(x => x.id === 'budget').status, 'fail');
});

test('daily gap is unavailable for missing or underage profile and never fills unknown values with zero', () => {
  const empty = calculateIntake([]);
  const profile = { sex: 'male', age: 30, height: 175, weight: 70, activity: 'light' };
  assert.equal(calculateNutritionGap(null, empty).gapAvailable, false);
  assert.equal(calculateNutritionGap({ ...profile, age: 14 }, empty).gapAvailable, false);
  const gap = calculateNutritionGap(profile, empty);
  assert.equal(gap.gapAvailable, true);
  assert.equal(gap.metrics[0].remaining, null);
  assert.match(gap.basis, /全天剩余/);
  const recorded = calculateNutritionGap(profile, calculateIntake([{ foodId: food.key, grams: 100 }]));
  assert.ok(recorded.metrics[0].remaining < recorded.metrics[0].target);
});

test('no-solution diagnosis keeps original conditions and labels candidate existence separately from a complete solution',()=>{
 const conditions=normalizeMealConditions({avoids:food.name,availableFoods:[{foodId:food.key,grams:100,price:null}],budget:5});
 const before=JSON.stringify(conditions),result=diagnoseMealConstraints(conditions);
 assert.equal(JSON.stringify(conditions),before);
 assert.ok(result.conflicts.some(item=>item.includes('回避项')));
 assert.ok(result.suggestions.length>=2&&result.suggestions.length<=3);
 assert.ok(result.suggestions.every(item=>item.solvability.includes('重解')));
});

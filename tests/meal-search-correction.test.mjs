import test from 'node:test';
import assert from 'node:assert/strict';
import {mealHistory,searchMeals} from '../src/lib/mealSearch.js';
import {photoCorrections,correctPhotoItem} from '../src/lib/photoCorrection.js';
const foods=['rice','apple','spinach'].map((foodId,i)=>({foodId,price:[3,5,2][i],grams:100}));
const input={availableFoods:foods,budget:5};
test('local alternatives enforce entered quantities, exclusions, limits and price',()=>{
 const report=searchMeals({...input,avoids:'苹果'},{minEnergy:140,maxEnergy:160,protein:5});
 assert.equal(report.stats.excluded,1);
 assert.equal(report.best.length,1);
 assert.equal(report.best[0].price,5);
 assert.deepEqual(report.best[0].items.map(x=>x.foodId),['rice','spinach']);
 assert.equal(searchMeals({...input,budget:4},{minEnergy:140}).lowest,5);
 assert.equal(searchMeals({...input,budget:4},{minEnergy:140}).best.length,0);
 assert.throws(()=>searchMeals(input,{minEnergy:40,maxEnergy:20}));
});
test('unknown prices and missing nutrients never pass a budget check',()=>{
 const report=searchMeals({budget:10,availableFoods:[{foodId:'rice',grams:100},{foodId:'egg',grams:50,price:2}]});
 assert.equal(report.stats.unknown,3);
 assert.deepEqual(report.best,[]);
});
test('feedback changes ranking but never bypasses constraints',()=>{
 assert.equal(searchMeals(input,{}, {apple:1}).best[0].items[0].foodId,'apple');
 assert.ok(searchMeals({...input,avoids:'苹果'}, {},{apple:1}).best.every(x=>x.items.every(y=>y.foodId!=='apple')));
 assert.equal(searchMeals({...input,budget:3},{}, {},[{id:'rice',days:7}]).best[0].items[0].foodId,'spinach');
});
test('history excludes unconfirmed, future, same-day and old meals and counts distinct days',()=>{
 const records=['2026-11-13','2026-11-14','2026-12-11','2026-12-11','2026-12-12','2026-12-13'].map(date=>({date,entries:[...foods.slice(0,1),{...foods[1],referenceConfirmed:false}]}));
 assert.deepEqual(mealHistory(records,'2026-12-12'),[{id:'rice',days:2}]);
});
test('photo comparison requires choice on duplicate names and ignores negated clauses',()=>{
 const rows=photoCorrections('米饭 100 克，鸡蛋 1 个，没有吃面条',[{id:'a',name:'米饭'},{id:'b',name:'米饭'},{id:'c',name:'鸡蛋'}]).rows;
 assert.equal(rows.length,2);
 assert.equal(rows[0].target,'');
 assert.equal(rows[1].target,'c');
});
test('replacing food clears its sample and estimate, adjusting grams preserves identity',()=>{
 const old={id:'1',foodId:'rice',name:'米饭',aiEstimate:{energy:100},grams:200};
 const changed=correctPhotoItem(old,{name:'鸡蛋',grams:50});
 assert.equal(changed.foodId,null);
 assert.equal(changed.aiEstimate,null);
 assert.equal(correctPhotoItem(old,{name:'米饭',grams:100}).foodId,'rice');
 assert.throws(()=>correctPhotoItem(old,{name:'鸡蛋',grams:0}));
 assert.equal(old.grams,200);
});

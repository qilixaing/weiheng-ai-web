import test from 'node:test';
import assert from 'node:assert/strict';
import {retrieveNutritionKnowledge as retrieve} from '../src/lib/nutritionKnowledge.js';
import {searchMeals} from '../src/lib/mealSearch.js';
import {replan} from '../src/lib/replan.js';

const examples = [
 ['食堂午餐怎么搭配','diet-rule-1'],
 ['如何安排下一餐，做到均衡饮食？','diet-principles'],
 ['晚自习回来饿了吃啥','diet-rule-6'],
 ['我乳糖不耐受，怎么补钙','calcium-foods'],
 ['不爱喝牛奶怎么补钙','calcium-foods'],
 ['一天吃几个鸡蛋合适','diet-rule-4'],
 ['食堂太咸怎么办','diet-rule-5'],
 ['如何减少食盐摄入','diet-rule-5'],
 ['我想减脂，主食还要吃吗','diet-rule-2'],
 ['米饭卖完了，换什么主食好','diet-rule-3'],
 ['维生素C可以多吃吗','dri-ul-limit'],
];
test('校园口语问题返回对应主题和来源',()=>{
 for(const [question,id] of examples){
  const [top]=retrieve(question);
  assert.equal(top?.id,id,question);
  assert.match(top.url,/^https:/);
  assert.ok(top.matchedTerms.length && top.scope && top.version);
 }
});
test('无关问题和样本数值查询不套用通用准则',()=>{
 for(const q of ['今天的天气如何','怎么去盐城','食堂几点开门','鸡蛋多少钱几个','晚自习几点结束','怎么写加盐哈希','鸡蛋每100克多少热量','米饭一碗多少钱'])
  assert.deepEqual(retrieve(q),[],q);
});

const raw={budget:4,availableFoods:[{foodId:'rice',grams:100,price:3},{foodId:'apple',grams:100,price:1}]};
const targets={minEnergy:89,maxEnergy:91};
const single={...raw,availableFoods:raw.availableFoods.slice(0,1)};
const adjust=(menu,limits)=>searchMeals(menu,limits,{},[],{adjust:true}).best;
test('整份和固定比例都无解时，计算可行克数并保留价格',()=>{
 assert.equal(searchMeals(single,targets).best.length,0);
 const [result]=adjust(single,targets);
 assert.equal(result.items[0].grams,69.2);
 assert.equal(result.price,3);
 assert.equal(single.availableFoods[0].grams,100);
 const [tight]=adjust(single,{...targets,protein:1.88});
 assert.ok(tight.energy<=91 && tight.protein>=1.88);
 assert.deepEqual(adjust(single,{...targets,protein:2}),[]);
 assert.deepEqual(adjust({...single,avoids:['米饭']},targets),[]);
 assert.deepEqual(adjust({...single,availableFoods:[{foodId:'rice',grams:100}]},targets),[]);
});
test('调量仍超预算时报告差额，不调用工具',async()=>{
 await assert.rejects(replan({raw:{...raw,budget:2},targets,missing:['apple'],signal:new AbortController().signal,
  log:()=>{},request:()=>assert.fail()}),/超出预算 1.00 元/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {replan} from '../src/lib/replan.js';
import {weeklyForecast} from '../src/lib/weeklyForecast.js';
const raw={availableFoods:[{foodId:'rice',grams:100,price:3},{foodId:'apple',grams:100,price:1}],budget:4};
const opts={raw,targets:{maxEnergy:80},missing:['apple'],signal:new AbortController().signal,log:()=>{}};
test('adjust portion, retain full price and exclude sold out',async()=>{
 const choice=await replan({...opts,request:async(method,params)=>{
  if(method==='initialize')return {serverInfo:{name:'fixture'}};
  if(method==='tools/list')return {tools:[{name:'calculate_nutrition'}]};
  const items=params.arguments.items;
  assert.deepEqual(items,[{foodId:'rice',grams:50}]);
  return {content:[{text:JSON.stringify({items,totals:{energy:{complete:true,value:65},protein:{complete:true,value:1.345}}})}]};
 }});
 assert.equal(choice.price,3);
});
test('no affordable candidate cannot trigger tool or drop restrictions',async()=>{
 await assert.rejects(replan({...opts,raw:{...raw,budget:2},request:()=>assert.fail()}),/原有约束/);
});
test('malformed calculations cannot count as validation',async()=>{
 let calls=0;
 await assert.rejects(replan({...opts,missing:[],targets:{},request:async method=>{
 if(method==='initialize')return {serverInfo:{name:'fixture'}};
 if(method==='tools/list')return {tools:[{name:'calculate_nutrition'}]};
 calls++;return {content:[{text:'{}'}]};
 }}),/未通过/);
 assert.equal(calls,3);
});
test('weekly forecast only uses prior days, no zero fill, backtests before prediction',()=>{
 const records=Array.from({length:56},(_,i)=>({date:new Date(Date.UTC(2026,11,11-i)).toISOString().slice(0,10),entries:[{foodId:'rice',grams:100}]}));
 const first=weeklyForecast(records,'2026-12-12')[0];
 assert.equal(first.next,130);assert.equal(first.samples,5);assert.equal(first.mae,0);
 assert.equal(weeklyForecast(records.slice(4),'2026-12-12')[0].next,null);
});
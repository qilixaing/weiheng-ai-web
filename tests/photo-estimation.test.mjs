import test from 'node:test';
import assert from 'node:assert/strict';
import {photoNutritionEntries,missingPhotoNutrition,attachPhotoEstimates} from '../src/lib/photoEstimation.js';
import {confirmPhotoReview} from '../src/lib/photoRecognition.js';

const photo=()=>[{name:'模拟未知食物',foodId:null,grams:50}];
const result=()=>({model:'MOCK-NOT-REAL-AI',generatedAt:'2026-12-02T00:00:00Z',estimates:[{entryId:'0',values:{energy:{value:60,unit:'kcal'},protein:{value:2,unit:'g'},carbs:{value:9,unit:'g'},fat:{value:1.5,unit:'g'}},assumption:'自动化测试固定值，非真实识别。'}]});
test('photo supplements persist by exact basis and are reused on confirmation without another missing estimate',()=>{
 const items=photo(),updated=attachPhotoEstimates(items,missingPhotoNutrition(items),result());
 assert.equal(items[0].aiEstimate,undefined);
 assert.equal(missingPhotoNutrition(updated).length,0);
 const confirmed=confirmPhotoReview(updated);
 assert.equal(confirmed[0].identityDecision,'manual');
 const entry=photoNutritionEntries(confirmed)[0];
 assert.equal(entry.foodId,null);
 assert.equal(entry.nutritionSnapshot.dataType,'ai-estimate');
 assert.equal(entry.nutritionSnapshot.ranges.energy.low,120);
 assert.equal(missingPhotoNutrition(confirmed).length,0);
});
test('editing names or portions invalidates cached supplements',()=>{
 const items=photo(),updated=attachPhotoEstimates(items,missingPhotoNutrition(items),result());
 for(const changes of [{grams:60},{name:'另一种食物'}])assert.equal(missingPhotoNutrition([{...updated[0],...changes}]).length,1);
});
test('state mismatches never borrow raw directory nutrients and use AI estimate labels',()=>{
 const items=[{name:'香蕉熟制点心',foodId:'banana',reviewReason:'state_mismatch',grams:50}];
 const updated=attachPhotoEstimates(items,missingPhotoNutrition(items),result());
 const entry=photoNutritionEntries(updated)[0];
 assert.equal(entry.foodId,null);
 assert.equal(entry.nutritionSnapshot.source,null);
 assert.equal(entry.nutritionSnapshot.dataType,'ai-estimate');
});
test('incomplete, duplicate and invalid photo estimate mappings are rejected',()=>{
 const items=photo(),missing=missingPhotoNutrition(items);
 for(const output of [{estimates:[]},{estimates:[{...result().estimates[0],entryId:'99'}]},{estimates:[{entryId:'0',values:{}}]}])assert.throws(()=>attachPhotoEstimates(items,missing,output),/补估/);
 const pair=[...items,{...items[0],name:'第二道模拟菜'}],duplicate=result().estimates[0];
 assert.throws(()=>attachPhotoEstimates(pair,missingPhotoNutrition(pair),{estimates:[duplicate,duplicate]}),/补估/);
});

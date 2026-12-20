import test from 'node:test';
import assert from 'node:assert/strict';
import {overviewDashboard} from '../src/lib/overviewDashboard.js';
import {OVERVIEW_EXAMPLE_PROFILE} from '../src/lib/overviewPreview.js';
import {calculateNutrition} from '../src/lib/nutrition.js';
import {calculateIntake,recordEntriesWithAiEstimates} from '../src/lib/foodNutrition.js';

test('empty overview data cards use render-only light-activity references, never invent intake or a history trend',()=>{
 const profile={},records=[],before=JSON.stringify({profile,records}),view=overviewDashboard(profile,records,[],'2026-12-05');
 const expected=calculateNutrition({sex:'male',age:25,height:175,weight:65,activity:'light'});
 assert.equal(view.preview,true);assert.equal(view.displayProfile,OVERVIEW_EXAMPLE_PROFILE);assert.equal(view.nutrition.bmr,expected.bmr);assert.equal(view.energy,expected.tdee);assert.equal(view.nutrition.activity.factor,1.375);
 assert.match(view.status,/示例档案 · 每日参考/);assert.equal(view.entryCount,0);assert.ok(view.trend.every(row=>row.value===null));assert.deepEqual(view.macros.map(m=>m.value),expected.macros.map(m=>m.grams));assert.equal(JSON.stringify({profile,records}),before);
 const repeated=overviewDashboard(profile,records,[],'2026-12-05');assert.equal(repeated.energy,view.energy);
});

test('saved foods replace the reference preview without altering history; changing the date or profile recalculates only the view',()=>{
 const profile={sex:'female',age:35,height:160,weight:55,activity:'light'};
 const records=[{date:'2026-12-05',entries:[{id:'recorded',foodId:'banana',name:'香蕉',grams:100,source:'catalogue',meal:'lunch',referenceConfirmed:true}]}],before=JSON.stringify(records);
 const view=overviewDashboard(profile,records,[],'2026-12-05'),intake=calculateIntake(recordEntriesWithAiEstimates(records[0],[]));
 assert.equal(view.preview,false);assert.equal(view.energy,intake.totals.energy.value);assert.equal(view.displayProfile,profile);assert.equal(view.entryCount,1);assert.equal(view.status,'当日摄入合计');assert.equal(view.trend.filter(r=>r.value!==null).length,1);
 const other=overviewDashboard(profile,records,[],'2026-12-04');assert.equal(other.preview,true);assert.equal(other.energy,calculateNutrition(profile).tdee);assert.match(other.status,/个人档案 · 每日参考/);
 const changed=overviewDashboard({...profile,weight:60},[],[],'2026-12-05');assert.notEqual(changed.energy,other.energy);assert.equal(JSON.stringify(records),before);
});

test('name-only foods show daily references without adding them to the intake or trend',()=>{
 const profile={sex:'male',age:21,height:173,weight:62,activity:'heavy'};
 const date='2026-12-05';
 const meal={id:'unknown',name:'红烧牛肉面',grams:300,foodId:null,source:'voice'};
 const records=[{date,entries:[meal]}],before=JSON.stringify(records);
 const view=overviewDashboard(profile,records,[],date);
 assert.equal(view.preview,true);
 assert.equal(view.entryCount,1);
 assert.equal(view.energy,calculateNutrition(profile).tdee);
 assert.ok(view.macros.every(m=>m.value===m.target && m.target>0));
 assert.equal(view.trend.at(-1).value,null);
 assert.equal(JSON.stringify(records),before);
 const mixed=overviewDashboard(profile,[{date,entries:[meal,{id:'rice',foodId:'rice',grams:100,referenceConfirmed:true}]}],[],date);
 assert.equal(mixed.preview,false);
 assert.equal(mixed.energy,130);
 assert.match(mixed.status,/已知小计/);
 const chicken=overviewDashboard(profile,[{date,entries:[{id:'c',foodId:'usda-05064',grams:100,referenceConfirmed:true}]}],[],date);
 assert.equal(chicken.macros.find(m=>m.id==='carbs').value,0);
});

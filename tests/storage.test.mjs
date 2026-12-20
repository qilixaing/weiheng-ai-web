import test from 'node:test';
import assert from 'node:assert/strict';
const memory=new Map();let failWrite=false;
globalThis.localStorage={getItem:key=>memory.get(key)||null,setItem:(key,value)=>{if(failWrite)throw new Error('test quota');memory.set(key,value);}};
const {useLocalNutrition}=await import('../src/composables/useLocalNutrition.js');
test('record is committed before exposing success; failed writes preserve prior records and identical saves are no-ops',()=>{
 const store=useLocalNutrition();store.updateProfile({sex:'male',age:30,height:175,weight:65,activity:'light'});
 const draft={date:'2026-10-30',entries:[{foodId:'banana',grams:150,meal:'breakfast'}]};
 const first=store.saveRecord(draft);assert.equal(first.ok,true);assert.equal(JSON.parse(memory.get('weiheng.local.v2')).records.length,1);
 const repeated=store.saveRecord(draft);assert.equal(repeated.unchanged,true);assert.equal(repeated.record.updatedAt,first.record.updatedAt);
 failWrite=true;const failure=store.saveRecord({...draft,entries:[{foodId:'banana',grams:200}]});assert.equal(failure.ok,false);assert.equal(store.state.records[0].entries[0].grams,150);assert.equal(JSON.parse(memory.get('weiheng.local.v2')).records[0].entries[0].grams,150);failWrite=false;
});
test('older generic 白菜 entries need confirmation; new explicit Napa selections retain their name',async()=>{
 memory.set('weiheng.local.v2',JSON.stringify({records:[{date:'2026-10-29',entries:[{foodId:'cabbage',name:'白菜',grams:100,referenceConfirmed:true}]}],drafts:{'2026-10-29':{date:'2026-10-29',entries:[{foodId:'cabbage',name:'白菜',grams:100,referenceConfirmed:true}]}}}));
 const fresh=await import('../src/composables/useLocalNutrition.js?cabbage-sample-v2');const store=fresh.useLocalNutrition();
 assert.equal(store.state.records[0].entries[0].referenceConfirmed,false);assert.equal(store.state.drafts['2026-10-29'].entries[0].referenceConfirmed,false);
 store.addToDraft({date:'2026-10-30',foodId:'cabbage',grams:200});assert.equal(store.state.drafts['2026-10-30'].entries[0].name,'大白菜（生）');assert.equal(store.state.drafts['2026-10-30'].entries[0].referenceConfirmed,true);
});


test('successful save clears photo draft and recognition while preserving recorded nutrition',()=>{
 const store=useLocalNutrition(),draft=store.ensureDraft('2026-12-01');
 draft.entries=[{foodId:'banana',name:'香蕉',grams:135,meal:'lunch'}];
 draft.photoId='isolated-photo';draft.recognition={status:'complete',confirmed:true,items:[{name:'香蕉',grams:135}]};draft.appliedBatches=['photo-batch'];
 const result=store.saveRecord(draft);assert.equal(result.ok,true);
 const stored=JSON.parse(JSON.stringify(result.record));
 store.clearDraftAfterSave(draft.date,result.record);
 assert.equal(draft.photoId,null);assert.equal(draft.recognition,null);assert.deepEqual(draft.appliedBatches,[]);assert.deepEqual(draft.entries,[]);
 assert.deepEqual(draft.savedEntries,stored.entries);
 assert.deepEqual(JSON.parse(JSON.stringify(store.state.records.find(r=>r.date===draft.date))),stored);
 assert.equal(result.record.photoId,'isolated-photo');
 assert.equal(store.ensureDraft(draft.date).photoId,null);
 const persisted=JSON.parse(memory.get('weiheng.local.v2'));
 assert.equal(persisted.drafts[draft.date].photoId,null);assert.equal(persisted.drafts[draft.date].recognition,null);
});

test('failed save retains current photo and confirmed recognition',()=>{
 const store=useLocalNutrition(),draft=store.ensureDraft('2026-12-02');
 draft.entries=[{foodId:'banana',name:'香蕉',grams:100,meal:'lunch'}];
 draft.photoId='unsaved-photo';draft.recognition={status:'complete',confirmed:true,items:[{name:'香蕉',grams:100}]};draft.appliedBatches=['unsaved-batch'];
 failWrite=true;
 try{const result=store.saveRecord(draft);assert.equal(result.ok,false);assert.equal(draft.photoId,'unsaved-photo');assert.equal(draft.recognition.confirmed,true);assert.equal(draft.entries.length,1);assert.ok(!store.state.records.some(r=>r.date===draft.date));}
 finally{failWrite=false;}
});

test('voice selection only changes the draft and is idempotent across retries',()=>{
 const store=useLocalNutrition(),date='2026-11-29',confirmationId='22222222-2222-4222-8222-222222222222';
 store.saveRecord({date,entries:[{id:'base',foodId:'banana',grams:100}]});const draft=store.ensureDraft(date);draft.entries.push({id:'pending',name:'未保存',grams:20});
 const input={confirmationId,date,meal:'lunch',items:[{name:'鸡腿',grams:100,estimated:true}]};
 assert.equal(store.state.records.find(x=>x.date===date).entries.length,1);
 failWrite=true;assert.equal(store.addVoiceToDraft(input).ok,false);failWrite=false;
 assert.equal(store.state.records.find(x=>x.date===date).entries.length,1);assert.equal(draft.entries.length,2);
 assert.equal(store.addVoiceToDraft(input).ok,true);
 assert.equal(store.addVoiceToDraft(input).duplicate,true);
 assert.deepEqual(store.state.drafts[date].entries.slice(1).map(x=>x.name),['未保存','鸡腿']);
 assert.equal(store.state.records.find(x=>x.date===date).entries.length,1);
});

test('meal defaults follow the diary clock and spoken meals take precedence',async()=>{
 const {mealForCurrentTime}=await import('../src/lib/foodNutrition.js');
 const {parseVoiceMeal}=await import('../src/lib/voiceMeal.js');
 for(const [minute,expected] of [[299,'snack'],[300,'breakfast'],[599,'breakfast'],[600,'lunch'],[840,'lunch'],[841,'snack'],[960,'dinner'],[1260,'dinner'],[1261,'snack']])
  assert.equal(mealForCurrentTime(new Date(2026,0,1,0,minute)),expected);
 assert.equal(parseVoiceMeal('晚上加餐吃了一个鸡蛋').meal,'snack');
 assert.equal(parseVoiceMeal('早餐吃了一个鸡蛋').meal,'breakfast');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {parseVoiceMeal} from '../src/lib/voiceMeal.js';
import {appendConfirmedVoiceRecord,mergeConfirmedVoiceIntoDraft} from '../src/lib/voiceRecord.js';
import {makeRecord,calculateIntake,normalizeEntries} from '../src/lib/foodNutrition.js';

const confirmationId='11111111-1111-4111-8111-111111111111';
const payload=()=>({confirmationId,date:'2026-12-01',meal:'lunch',items:parseVoiceMeal('二两米饭一个鸡腿').items});
test('speech proposes exact weights and explicitly estimated portions without writing records',()=>{
 const parsed=parseVoiceMeal('二两米饭一个鸡腿');assert.equal(parsed.items[0].grams,100);assert.equal(parsed.items[0].estimated,false);assert.equal(parsed.items[1].grams,100);assert.equal(parsed.items[1].estimated,true);assert.ok(parsed.items.every(item=>!item.foodId));
 assert.deepEqual(parseVoiceMeal('米饭120克').items.map(x=>[x.name,x.grams]),[['米饭',120]]);
 const english=parseVoiceMeal('I ate two eggs and 120 grams of rice');assert.equal(english.items.length,2);assert.equal(english.items[0].grams,100);assert.equal(english.items[1].grams,120);
});
test('evaluation phrases retain unweighed foods and do not turn questions or plans into consumed food',()=>{
 const s2=parseVoiceMeal('中午吃了两个鸡蛋一杯牛奶');assert.equal(s2.meal,'lunch');assert.deepEqual(s2.items.map(x=>x.grams),[100,200]);
 const s3=parseVoiceMeal('今天晚饭是半碗米饭清炒西兰花和一块红烧排骨');assert.equal(s3.meal,'dinner');assert.deepEqual(s3.items.map(x=>x.name),['米饭','清炒西兰花','红烧排骨']);assert.deepEqual(s3.items.map(x=>x.grams),[75,null,null]);
 assert.equal(parseVoiceMeal('喝了250毫升牛奶').items[0].grams,null);
 for(const text of ['100克米饭有多少热量？','明天计划吃两个鸡蛋','不要记录一碗米饭','把米饭改成100克'])assert.equal(parseVoiceMeal(text).items.length,0);
});
test('explicit confirmation appends once, preserves prior entries, and retains unknown nutrition and voice provenance',()=>{
 const previous=makeRecord({date:'2026-12-01',entries:[{id:'previous',foodId:'banana',grams:80}],notes:'保留这条笔记'});
 const result=appendConfirmedVoiceRecord(previous,payload());assert.equal(previous.entries.length,1);assert.equal(result.record.entries.length,3);assert.equal(result.record.notes,previous.notes);
 assert.equal(result.record.entries[0].id,'previous');assert.equal(result.record.entries[2].foodId,null);assert.equal(result.record.entries[2].source,'voice');assert.equal(normalizeEntries(result.entries)[0].source,'voice');
 assert.equal(calculateIntake(result.entries).totals.energy.value,null);
 const again=appendConfirmedVoiceRecord(result.record,payload());assert.equal(again.duplicate,true);assert.equal(again.record.entries.length,3);
});
test('confirmation rejects invalid weights, mismatched dates and unresolved sample IDs',()=>{
 for(const grams of [null,'',0,5001,NaN]){const p=payload();p.items[0].grams=grams;assert.throws(()=>appendConfirmedVoiceRecord(null,p));}
 const p=payload();p.items[0].foodId='not-a-real-food';assert.throws(()=>appendConfirmedVoiceRecord(null,p));
 assert.throws(()=>appendConfirmedVoiceRecord({date:'2026-11-30'},payload()));
});
test('voice confirmation updates saved bases while preserving unrelated unsaved drafts',()=>{
 const result=appendConfirmedVoiceRecord(null,payload()),pending={id:'unsaved',name:'待保存的苹果',grams:50};
 const hidden={entries:[pending],savedEntries:[]};mergeConfirmedVoiceIntoDraft(hidden,result.record,result.entries);assert.equal(hidden.entries[0],pending);assert.equal(hidden.savedEntries.length,2);
 const flat={entries:[pending]};mergeConfirmedVoiceIntoDraft(flat,result.record,result.entries);mergeConfirmedVoiceIntoDraft(flat,result.record,result.entries);assert.equal(flat.entries.length,3);
});

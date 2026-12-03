// Synthetic browser-storage fixtures used only by the automated test.
import test from 'node:test';
import assert from 'node:assert/strict';
import {aggregateTrial} from '../scripts/summarize-trial.mjs';
import {enrollTrial,readTrial,saveTrialEvent,trialCsv,trialProgress,withdrawTrial} from '../src/lib/trialParticipation.js';

test('trial export needs consent, three distinct days after enrollment and all remaining activities',()=>{
  const data=new Map(),storage={getItem:key=>data.get(key),setItem:(key,value)=>data.set(key,value),removeItem:key=>data.delete(key)};
  const now='2026-11-28T06:00:00Z',actor='guest';
  assert.equal(saveTrialEvent(storage,actor,'photo',{now}),null);
  assert.throws(()=>enrollTrial(storage,actor,{consented:false,independent:true},now),/勾选/);
  const start=enrollTrial(storage,actor,{consented:true,independent:false},now);
  assert.match(start.id,/^T-[0-9a-f-]+$/);
  assert.throws(()=>trialCsv(start),/任务清单/);
  assert.equal(readTrial(storage,'another-account'),null);
  const record=(day,at)=>saveTrialEvent(storage,actor,'record',{recordDate:'2026-11-'+day,now:at});
  record(27,now);record(28,now);record(28,now);
  assert.equal(trialProgress(readTrial(storage,actor))[0].done,1);
  record(29,'2026-11-29T06:00:00Z');record(30,'2026-11-30T06:00:00Z');
  saveTrialEvent(storage,actor,'photo',{now});
  saveTrialEvent(storage,actor,'plan',{now});
  assert.throws(()=>saveTrialEvent(storage,actor,'feedback',{feedback:' ',now}),/填写/);
  saveTrialEvent(storage,actor,'feedback',{feedback:'按钮清楚，"导出"好找。',now});
  const csv=trialCsv(readTrial(storage,actor));
  const stats=aggregateTrial(csv);
  assert.deepEqual([stats.people,stats.days,stats.records,stats.success,stats.independent],[1,3,6,6,0]);
  assert.equal(stats.feedback,1);
  withdrawTrial(storage,actor);
  assert.equal(readTrial(storage,actor),null);
});

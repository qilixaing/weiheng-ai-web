import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {aggregateTrial,parseTrialCsv} from '../scripts/summarize-trial.mjs';

const header=readFileSync(new URL('../docs/trial-record-template.csv',import.meta.url),'utf8').trim();
test('trial summary respects consent and separates people, dates and outcomes',()=>{
  const rows=[
    'P1,T1,查找,2026-11-28 12:00,手机,是,成功,40,,,,"按钮，清楚",是,真实',
    'P1,T1,查找,2026-11-28 13:00,手机,是,成功,60,,,,"照片\n背光",是,真实',
    'P1,T2,生成,2026-11-29,手机,否,中断,,,,,操作失败,是,真实',
    'P2,T3,记录,2026-11-28,手机,是,成功,10,,,,,否,真实',
    'P3,T4,记录,2026-11-28,手机,是,成功,10,,,,,同意,mock',
  ];
  const input=header+',数据类型\n'+rows.join('\n');
  const result=aggregateTrial(input);
  assert.deepEqual([result.people,result.days,result.records,result.success,result.independent,result.excluded,result.replaced],[1,2,2,1,1,2,1]);
  assert.equal(result.averageSeconds,60);
  assert.equal(result.feedback,2);
});
test('a header-only or missing trial file never invents participants',()=>{
  assert.equal(aggregateTrial(header).records,0);
  assert.equal(aggregateTrial('').people,0);
  assert.throws(()=>parseTrialCsv('"unfinished'));
});

test('demo batches remain excluded without an external CSV fixture',()=>{
  const titles=header.replace('是否同意用于脱敏汇总','同意用于脱敏汇总');
  const rows=Array.from({length:20},(_,i)=>['DEMO-'+String(Math.floor(i/4)+1).padStart(2,'0'),['record-2026-12-01','photo','plan','feedback'][i%4],'模拟测试任务','2026-12-01 12:00','测试环境','是','成功','','','3','3','','是'].join(','));
  const stats=aggregateTrial(titles+'\n'+rows.join('\n'));assert.equal(stats.records,0);assert.equal(stats.people,0);assert.equal(stats.excluded,20);
});

test('consent header alias is supported and ambiguous duplicate consent columns are rejected',()=>{
  const titles=header.replace('是否同意用于脱敏汇总','同意用于脱敏汇总');
  const row='P-FORMAT,photo,识别一餐,2026-12-03 12:00,手机,是,成功,,,,,字段解析测试,是';
  assert.equal(aggregateTrial(titles+'\n'+row).records,1);
  assert.throws(()=>aggregateTrial(titles+',是否同意用于脱敏汇总\n'+row+',是'),/模板列|列名重复/);
});

test('demo IDs and explicit simulation task labels are excluded even with affirmative consent',()=>{
  const row='DEMO-99,photo,识别一餐,2026-12-03 12:00,手机,是,成功,,,,,字段解析测试,是';
  assert.equal(aggregateTrial(header+'\n'+row).records,0);
  assert.equal(aggregateTrial(header+'\n'+row.replace('DEMO-99','P-FORMAT').replace('识别一餐','【模拟演示】识别一餐')).records,0);
});

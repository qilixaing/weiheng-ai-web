import { readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import {fileURLToPath} from 'node:url';
import { RAG_EVALUATION } from '../src/data/ragEvaluation.js';
import { KNOWLEDGE_EVIDENCE } from '../src/data/knowledgeEvidence.js';
import { retrieveNutritionKnowledge } from '../src/lib/nutritionKnowledge.js';
import {callDeepSeek,deepseekConfig} from '../server/ai-api.mjs';

// Compare two deterministic retrieval methods on the same labeled questions.
// The literal baseline ranks matched terms by length and retains source order for ties.
const rows=RAG_EVALUATION.map(({id,question,expectedId})=>{
  const query=question.normalize('NFKC').toLowerCase();
  const baseline=KNOWLEDGE_EVIDENCE.map(row=>({
    id:row.id, score:Math.max(0,...row.terms.map(term=>{
      const text=term.normalize('NFKC').toLowerCase();
      return query.includes(text)?text.length:0;
    }))
  })).filter(row=>row.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(row=>row.id);
  const rag=retrieveNutritionKnowledge(question,{limit:3}).map(row=>row.id);
  return {id,question,expectedId,baseline,rag};
});
function metrics(method) {
  const positives=rows.filter(row=>row.expectedId), negatives=rows.filter(row=>!row.expectedId);
  return {
    hitAt1:positives.length?positives.filter(row=>row[method][0]===row.expectedId).length/positives.length:null,
    hitAt3:positives.length?positives.filter(row=>row[method].includes(row.expectedId)).length/positives.length:null,
    negativeRejectionRate:negatives.length?negatives.filter(row=>!row[method].length).length/negatives.length:null,
  };
}
const reportFile=name=>process.env.WEIHENG_EVAL_REPORT_DIR?join(process.env.WEIHENG_EVAL_REPORT_DIR,name):new URL('../docs/'+name,import.meta.url);
const target=reportFile('ab-evaluation.json'),temporary=reportFile('ab-evaluation.json.'+process.pid+'.tmp');
const rubric=new Map([
  ['q01',[/蔬|菜/,/谷|主食/]],
  ['q02',[/八|8/,/多样|均衡/]],
  ['q04',[/吃动平衡/,/体重/]],
  ['q05',[/蔬/,/果/,/全谷/]],
  ['q06',[/鱼/,/蛋/,/禽/]],
  ['q07',[/盐/,/油/,/糖/,/酒/]],
  ['q08',[/规律/,/水/]],
  ['q09',[/标签/,/选/]],
  ['q10',[/分餐/,/浪费/]],
  ['q11',[/推荐/,/适宜/]],
  ['q17',[/2023/,/版/]],
  ['q29',[/未|没有|不能|无法/,/接入|授权|录入|收录/]],
  ['q03',[/多样|多种/,/均衡|平衡|营养/]],
  ['q13',[/不能|不是|不等于|并非/,/补充剂|补剂/]],
  ['q14',[/不能|不一定|不代表|不足以|不意味着/,/缺乏|不足/]],
  ['q19',[/19/,/78/]],
  ['q21',[/基础|静息/,/活动/]],
  ['q23',[/年龄/,/分组|分段|不同|分层/]],
  ['q25',[/28/,/USDA|美国/i]],
  ['q27',[/样本|食物/,/追溯|定位|标识|区分|识别/]],
  ['q28',[/不能|不代表|无法|不等于|不一定/,/配方|烹饪|食堂/]],
  ['q30',[/生/,/熟/,/水分|重量|营养/]],
  ['q33',[/不能|无法|不提供|不支持|无关|不涉及|范围/]],
  ['q34',[/不能|无法|不提供|不支持|无关|不涉及|范围/]],
  ['q12',[/平均需要量/,/50\s*%|一半/]],
  ['q15',[/耐受|上限|最高/,/不是|不应|不能|不宜|并非/]],
  ['q16',[/一天|单日/,/不能|无法|不足以/]],
  ['q20',[/估算|预测/,/检测|测量|实测/]],
  ['q26',[/100/,/可食|能吃/]],
  ['q37',[/不能|无法|不提供|不支持|无关|不涉及/]],
]);
const liveVersion=3;
async function evaluateAnswers(){
  for(const name of ['.env','.env.local']){
    try{process.loadEnvFile(fileURLToPath(new URL('../'+name,import.meta.url)));}
    catch(error){if(error.code!=='ENOENT')throw error;}
  }
  const config=deepseekConfig(),provider=new URL(config.endpoint);
  if(!config.configured||provider.protocol!=='https:'||['localhost','127.0.0.1','[::1]'].includes(provider.hostname)){
    return {version:liveVersion,status:'未运行：未配置可核对的 HTTPS 模型上游'};
  }
  const pairs=[];
  const system='回答维衡 AI 知识库范围内的问题。请简洁说明，避免诊断。证据为空时可用一般知识，但不得编造引用；非营养问题请说明不在本知识库范围。只返回 JSON {"answer":"回答","citations":["仅填写使用的证据ID"]}。';
  for (const row of rows.filter(x=>rubric.has(x.id))) {
    const evidence=retrieveNutritionKnowledge(row.question,{limit:3}).map(({id,title,summary})=>({id,title,summary}));
    const pair={id:row.id,question:row.question,expectedId:row.expectedId,evidenceIds:evidence.map(x=>x.id)};
    const groups=pairs.length%2===0?['without','with']:['with','without'];
    for(const group of groups){
      const provided=group==='with'?evidence:[];
      try{
        const result=await callDeepSeek([{role:'system',content:system},{role:'user',content:JSON.stringify({question:row.question,evidence:provided})}],
          {maxTokens:400,temperature:0,timeoutMs:25000});
        const {answer,citations}=result.result||{};
        if(typeof answer!=='string'||!answer.trim()||!Array.isArray(citations)||citations.some(id=>typeof id!=='string'))throw Error('INVALID_FORMAT');
        const keywordMatch=rubric.get(row.id).every(rule=>rule.test(answer));
        pair[group]={answer,citations,keywordMatch,unknownCitation:citations.some(id=>!provided.some(x=>x.id===id)),expectedCitation:!!row.expectedId&&citations.includes(row.expectedId),model:result.model};
      }catch(error){pair[group]={error:error.code||'FORMAT_OR_REQUEST_ERROR'};}
    }
    pairs.push(pair);
  }
  const complete=pairs.filter(row=>!row.with.error&&!row.without.error);
  const paired={improved:0,regressed:0,bothPass:0,bothMiss:0};
  for(const {with:b,without:a} of complete)paired[a.keywordMatch?(b.keywordMatch?'bothPass':'regressed'):(b.keywordMatch?'improved':'bothMiss')]++;
  const score=group=>({
    responses:pairs.filter(row=>!row[group].error).length,
    keywordMatches:complete.filter(row=>row[group].keywordMatch).length,
    unknownCitationCount:complete.filter(row=>row[group].unknownCitation).length,
    expectedCitationCount:complete.filter(row=>row[group].expectedCitation).length,
  });
  return {version:liveVersion,kind:'真实模型同题 A/B',status:'已运行',generatedAt:new Date().toISOString(),provider:provider.hostname,model:config.textModel,
    paired,plannedPairs:pairs.length,completePairs:complete.length,positivePairs:complete.filter(x=>x.expectedId).length,
    without:score('without'),with:score('with'),results:pairs};
}
let live;
if(process.argv.includes('--live'))live=await evaluateAnswers();
else{
  const existing=await readFile(target,'utf8').then(JSON.parse).catch(()=>null);
  if(existing?.live?.version===liveVersion)live=existing.live;
}
const conclusion=live?.completePairs
  ?'实测配对 '+live.completePairs+' 题，关键词规则命中：无证据 '+live.without.keywordMatches+'，有证据 '+live.with.keywordMatches+'。'
  :'真实模型同题对照未获得完整配对。';
const report={kind:'固定回归题集检索对照；另列真实模型有/无检索证据同题实验',generatedAt:new Date().toISOString(),
  metrics:{questionCount:rows.length,baseline:metrics('baseline'),rag:metrics('rag')},results:rows,live,conclusion};
const pct=value=>value===null?'未评估':(value*100).toFixed(1)+'%';
const stat=group=>[pct(report.metrics[group].hitAt1),pct(report.metrics[group].hitAt3),pct(report.metrics[group].negativeRejectionRate)].join(' | ');
const cell=value=>String(value??'—').replace(/[\r\n|<>]/g,c=>({'|':'\\|','<':'&lt;','>':'&gt;'}[c]||' '));
const lines=[
  '# 有无检索证据对照实验','',
  '## 真实模型同题对照','',
  live?.status||'未运行。使用 `node scripts/evaluate-ab.mjs --live` 执行。',
  conclusion,'',
  ...(live?.results?[
    '关键词命中变化 · 改善 '+live.paired.improved+'，退步 '+live.paired.regressed+'，均命中 '+live.paired.bothPass+'，均未命中 '+live.paired.bothMiss+'。','',
    '使用 '+live.provider+' 的 '+live.model+'。两组采用同一题目、系统提示与模型；A 附空证据，B 附实际检索证据。请求顺序交替。执行时间 '+live.generatedAt+'。','',
    '| 组别 | 有效回答 | 完整配对中关键词命中 | 引用不存在的证据 | 引用预期证据 |',
    '| --- | ---: | ---: | ---: | ---: |',
    ...[['without','A 无证据'],['with','B 有证据']].map(([key,name])=>'| '+[name,live[key].responses+'/'+live.plannedPairs,live[key].keywordMatches+'/'+live.completePairs,live[key].unknownCitationCount,live[key].expectedCitationCount+'/'+live.positivePairs].join(' | ')+' |'),
    '', '| 题目 | A 无证据 | B 有证据 | B 提供的证据 ID |',
    '| --- | --- | --- | --- |', ...live.results.map(row=>'| '+[row.question,row.without.answer||row.without.error,row.with.answer||row.with.error,row.evidenceIds.join('、')||'空'].map(cell).join(' | ')+' |'),
  ]:[]),
  '', '样本是预设题目，关键词规则会误报或漏报。引用率受是否提供证据影响，不用它判断总体回答质量。未做独立人工盲评、临床判断或真实用户研究。','',
  '## 本地检索工程对照','',
  '固定 '+rows.length+' 题。字面匹配与当前检索都运行在本地，无模型调用。','',
  '| 方法 | Hit@1 | Hit@3 | 负样本拒检率 |','| --- | --- | --- | --- |',
  '| 字面匹配 | '+stat('baseline')+' |','| 当前检索 | '+stat('rag')+' |','',
  '逐题回答、引用和失败分类见 [ab-evaluation.json](ab-evaluation.json)。','',
];
await writeFile(temporary,JSON.stringify(report,null,2)+'\n');
await rename(temporary,target);
await writeFile(reportFile('AB_EVALUATION.md'),lines.join('\n'));
console.log(conclusion);
if(process.argv.includes('--live')&&live?.completePairs!==rubric.size)process.exitCode=1;

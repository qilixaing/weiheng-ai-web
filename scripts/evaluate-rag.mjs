import { rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { RAG_EVALUATION } from '../src/data/ragEvaluation.js';
import { KNOWLEDGE_EVIDENCE } from '../src/data/knowledgeEvidence.js';
import { retrieveNutritionKnowledge } from '../src/lib/nutritionKnowledge.js';

const results=RAG_EVALUATION.map(({id,question,expectedId})=>{
 const found=retrieveNutritionKnowledge(question,{limit:3});
 return{id,question,expectedId,returned:found.map(item=>item.id),rank:expectedId?found.findIndex(item=>item.id===expectedId)+1:0,negativeRejected:expectedId===null?found.length===0:null,citationsComplete:found.every(item=>item.id&&item.title&&item.version&&item.url?.startsWith('https://')&&item.summary&&item.rank>0)};
});
const positives=results.filter(item=>item.expectedId),negatives=results.filter(item=>item.expectedId===null);
const ratio=(count,total)=>total?Number((count/total).toFixed(4)):null;
const metrics={evidenceCount:KNOWLEDGE_EVIDENCE.length,questionCount:results.length,positiveCount:positives.length,negativeCount:negatives.length,hitAt1:ratio(positives.filter(item=>item.rank===1).length,positives.length),hitAt3:ratio(positives.filter(item=>item.rank>0&&item.rank<=3).length,positives.length),mrr:ratio(positives.reduce((sum,item)=>sum+(item.rank?1/item.rank:0),0),positives.length),citationCompleteness:ratio(results.filter(item=>item.citationsComplete).length,results.length),negativeRejectionRate:ratio(negatives.filter(item=>item.negativeRejected).length,negatives.length)};
const report={kind:'固定回归集工程评估，非临床验证',generatedAt:new Date().toISOString(),metrics,results};
const reportFile=name=>process.env.WEIHENG_EVAL_REPORT_DIR?join(process.env.WEIHENG_EVAL_REPORT_DIR,name):new URL('../docs/'+name,import.meta.url);
await writeFile(reportFile('RAG_EVALUATION.md'),`# RAG 固定回归集工程评估\n\n本报告由 \`npm run rag:eval\` 从自建问题集重新生成。问题和预期答案均为开发者编写，不代表真实用户、真实模型回答质量或临床验证。\n\n- 证据条数：${metrics.evidenceCount}\n- 正例/负例：${metrics.positiveCount}/${metrics.negativeCount}\n- Hit@1：${metrics.hitAt1}\n- Hit@3：${metrics.hitAt3}\n- MRR：${metrics.mrr}\n- 引用字段完整率：${metrics.citationCompleteness}\n- 负样本拒检率：${metrics.negativeRejectionRate}\n\n逐题结果见 [rag-evaluation.json](rag-evaluation.json)。统计仅测本地检索，不测大模型生成是否正确引用。\n`);
await writeFile(reportFile('rag-evaluation.json.tmp'),JSON.stringify(report,null,2)+'\n');
await rename(reportFile('rag-evaluation.json.tmp'),reportFile('rag-evaluation.json'));
console.log(JSON.stringify(metrics,null,2));

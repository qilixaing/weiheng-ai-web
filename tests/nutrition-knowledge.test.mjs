import test from 'node:test';
import assert from 'node:assert/strict';
import {retrieveNutritionKnowledge} from '../src/lib/nutritionKnowledge.js';
import {KNOWLEDGE_EVIDENCE} from '../src/data/knowledgeEvidence.js';
import {RAG_EVALUATION} from '../src/data/ragEvaluation.js';
import {REFERENCES} from '../src/data/referenceRegistry.js';

test('local guidance retrieval returns relevant, versioned public sources',()=>{
 const guidelines=retrieveNutritionKnowledge('如何搭配下一餐，让饮食均衡？');
 assert.equal(guidelines[0].id,'diet-principles');
 assert.match(guidelines[0].summary,/食物多样/);
 assert.match(guidelines[0].version,/2022/);
 assert.match(guidelines[0].url,/^https:\/\//);
 const reference=retrieveNutritionKnowledge('RNI 和 AI 参考摄入量是什么意思？');
 assert.equal(reference[0].id,'reference-terms');
 assert.match(reference[0].summary,/不能凭单日记录判断个体缺乏/);
 assert.deepEqual(retrieveNutritionKnowledge('帮我写一个 JavaScript 排序函数'),[]);
});

test('local summaries cannot replace exact food sample measurements',()=>{
 const sources=retrieveNutritionKnowledge('大白菜每100克热量是多少？');
 assert.deepEqual(sources,[]);
 assert.ok(retrieveNutritionKnowledge('基础代谢怎么估算？').some(source=>source.id==='resting-energy'));
});

test('evidence registry is traceable and retrieval limits duplicate sources',()=>{
 assert.ok(KNOWLEDGE_EVIDENCE.length>=60);
 assert.equal(new Set(KNOWLEDGE_EVIDENCE.map(item=>item.id)).size,KNOWLEDGE_EVIDENCE.length);
 const sources=new Set(REFERENCES.map(item=>item.id));
 for(const item of KNOWLEDGE_EVIDENCE){assert.ok(sources.has(item.referenceId));assert.ok(item.title&&item.summary&&item.scope&&item.terms.length);}
 const found=retrieveNutritionKnowledge('膳食指南 食物多样 吃动平衡 蔬果 规律进餐 分餐 减少浪费',{limit:5});
 assert.ok(found.length<=2);
 assert.ok(found.every((item,index)=>item.rank===index+1&&item.matchedTerms.length&&item.url?.startsWith('https://')));
});

test('fixed retrieval set includes positive and negative questions without unsupported food values',()=>{
 assert.ok(RAG_EVALUATION.length>=40);
 assert.ok(RAG_EVALUATION.filter(item=>item.expectedId===null).length>=8);
 for(const item of RAG_EVALUATION){
  const found=retrieveNutritionKnowledge(item.question);
  if(item.expectedId===null)assert.deepEqual(found,[],item.id);
  else assert.ok(found.some(result=>result.id===item.expectedId),item.id);
 }
});

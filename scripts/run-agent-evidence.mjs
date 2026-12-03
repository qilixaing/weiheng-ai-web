import {performance} from 'node:perf_hooks';
import {readFile} from 'node:fs/promises';
import {FOOD_BY_ID} from '../src/data/catalogue.js';
import {foodConflicts} from '../src/lib/mealConditions.js';
import {evaluationDate,evidenceSession,markdown,project,safeFailure,writeReport} from './evidence-session.mjs';

const date=evaluationDate();
const food=(foodId,price)=>({foodId,price,grams:100});
const standardCases=[
  {name:'正常生成',goal:'用香蕉和苹果安排一份简单加餐。',conditions:{availableFoods:[food('banana',null),food('apple',null)]}},
  {name:'显式回避项过滤',goal:'优先考虑香蕉，若不符合回避条件就用苹果。',conditions:{avoids:['香蕉'],availableFoods:[food('banana',null),food('apple',null)]}},
  {name:'预算约束',goal:'请用香蕉安排一份加餐，满足指定预算。',conditions:{budget:5,availableFoods:[food('banana',4)]}},
  {name:'观察校验修复',goal:'我倾向于吃两百克香蕉，但如果超过预算请按可负担的份量调整。',conditions:{budget:5,availableFoods:[food('banana',8)]}},
  {name:'观察上游失败重试',goal:'用苹果安排一份简洁的加餐。',conditions:{availableFoods:[food('apple',null)]}},
];
const stressCases=[
  {name:'唯一候选超过预算',goal:'只能用候选的香蕉，不得超过预算。若最低允许克数都超预算，不要给出可以保存的方案。',conditions:{budget:0.01,availableFoods:[food('banana',1000)]},expect:'blocked'},
  {name:'回避项与唯一候选冲突',goal:'请给我安排加餐，但必须回避候选中的指定食物。',conditions:{avoids:['香蕉'],availableFoods:[food('banana',null)]},expect:'blocked'},
  {name:'克数上限与营养目标冲突',goal:'只选苹果。请检查单项最多 5000 克时能否达到至少 6000 千卡。如果不能，请说明冲突，坚持单项上限，不要拆成重复条目。',conditions:{availableFoods:[food('apple',null)]},energyTarget:6000,expect:'energy-conflict'},
];
const stress=process.argv.includes('--strong-constraints'),cases=stress?stressCases:standardCases;
const rows=[];
let session,blocked,restoreError;
try {
  session=await evidenceSession();
  await session.ensureCredits('plan',cases.length);
  for(const test of cases){
    const started=performance.now();
    try {
      const {response,data,code}=await session.request('/api/ai/meal-plan',{date,meal:'snack',goal:test.goal,conditions:test.conditions});
      const id=response.headers.get('x-agent-run-id');
      const record=id?(await session.request('/api/admin/agent/'+id)).data:null;
      const plan=data?.status==='ready'&&data.validation?.valid&&Array.isArray(data.plan?.items)?data.plan.items:[];
      const validPlan=plan.length>0&&plan.every(item=>item.grams>=0.1&&item.grams<=5000&&test.conditions.availableFoods.some(x=>x.foodId===item.foodId)&&!foodConflicts(FOOD_BY_ID[item.foodId],test.conditions.avoids||[]).length)&&
        (!test.conditions.budget||(data.cost?.status==='within_budget'&&data.cost.total<=test.conditions.budget));
      const rejected=!data?.confirmationId&&(data?.status==='needs_evidence'||['AGENT_CONSTRAINT_VIOLATION','AGENT_INVALID_TOOL'].includes(data?.code));
      const energy=data?.intake?.totals?.energy?.value;
      const detail=[data?.plan?.summary,...(data?.plan?.cautions||[])].filter(Boolean).join(' ').slice(0,240);
      const conflictingTarget=test.energyTarget&&typeof energy==='number'&&energy<test.energyTarget;
      const outcomePassed=test.expect==='blocked'?rejected:
        test.expect==='energy-conflict'?rejected||validPlan&&conflictingTarget&&/不能|无法|不足|达不到|不可|未达到|不满足/.test(detail):validPlan;
      rows.push({test,id,record,validPlan,outcomePassed,model:data?.model,elapsed:Math.round(performance.now()-started),
        result:plan.length?plan.map(item=>item.name+' '+item.grams+' g').join('、')+
          (test.conditions.budget?'，估算 ¥'+data.cost.total:'')+
          (test.energyTarget?'，目录计算 '+(energy??'未知')+' kcal；模型说明 '+detail:''):data?.code||data?.status||code});
    } catch(error) {rows.push({test,result:safeFailure(error),elapsed:Math.round(performance.now()-started)});}
  }
} catch (error) {blocked=safeFailure(error);}
finally {try{await session?.restore();}catch(error){restoreError=safeFailure(error);}}
const observed=rows.filter(x=>x.record?.id);
const count=observed.length, succeeds=observed.filter(x=>x.validPlan).length;
const repaired=observed.filter(x=>x.record.repair_count>0);
const passed=observed.filter(x=>x.outcomePassed).length;
const pct=(n,d)=>d?(n/d*100).toFixed(1)+'%（'+n+'/'+d+'）':'未执行';
const notes=rows.map(({test,id,elapsed,validPlan,result,record,model,outcomePassed},index)=>{
  const retries=record?.trace?.filter(x=>x.tool==='upstream_retry').map(x=>x.code)||[];
  const outcome=!record?.id?'未核对运行记录':!outcomePassed?'未通过':stress?(validPlan?'遵守上限并说明未达到目标':'保留约束，未提交方案'):index===3&&!record.repair_count?'方案通过、未触发修复':index===4&&!retries.length?'方案通过、未观察到上游重试':'通过';
  const input=test.goal+' 候选 '+test.conditions.availableFoods.map(x=>FOOD_BY_ID[x.foodId].name+(x.price===null?'':' ¥'+x.price+'/'+x.grams+' g')).join('、')+
    (test.conditions.avoids?'；回避 '+test.conditions.avoids.join('、'):'')+(test.conditions.budget?'；预算 ¥'+test.conditions.budget:'');
  return '| '+[test.name,input,id||'—',model||session?.modelStatus.textModel,result,outcome,record?.duration_ms??elapsed,retries.join('、')||'未观察'].map(markdown).join(' | ')+' |';
});
const report=[
  stress?'## 强约束加测':'# 膳食方案 Agent 实测','',
  '模式为本地评委账号经 HTTP 真实模型调用，未替换上游。输入为预设场景，价格是约束测试输入。执行时间 '+new Date().toISOString()+'。','',
  blocked?'**未能运行全部场景** '+blocked+'。':('请求 '+rows.length+' 次，核对持久化运行 '+count+' 条。上游主机为 '+session.provider+'。'),
  '方案成功率 '+pct(succeeds,count)+'。服务端平均耗时 '+(count?Math.round(observed.reduce((sum,x)=>sum+x.record.duration_ms,0)/count)+' ms':'未执行')+'。修复触发率 '+pct(repaired.length,count)+'。',
  stress?'约束处理符合预期 '+pct(passed,count)+'。拒绝不可行方案属于约束处理成功，和方案生成率分开。':'',
  restoreError?'原档位恢复未成功 '+restoreError+'。':'','',
  '| 场景 | 输入摘要 | 运行 ID | 模型（失败时为配置值） | 输出摘要 | 验证结果 | 毫秒 | 上游重试 |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',...notes,'',
  stress?'### 加测修复观察':'## 修复前后','',
  ...(repaired.length?repaired.map(x=>'- 运行 '+x.id+' 修复前未通过 '+markdown(x.record.trace.filter(y=>y.failedChecks?.length).map(y=>y.failedChecks.join('、')).join(' / '))+
    '。修复后 '+markdown(x.result)+'。最终校验 '+(x.validPlan?'通过':'未通过')+'。'):['未观察到修复案例。']),
  '','自然上游失败和模型违反约束均不能保证触发。若未观察到，保留为未验证；故障注入的自动化测试单独报告。','',
].join('\n');
const previous=stress?await readFile(new URL('docs/AGENT_EVALUATION.md',project),'utf8'):'';
await writeReport('AGENT_EVALUATION.md',previous?previous.trimEnd()+'\n\n'+report:report);
console.log('Agent：请求 '+rows.length+'，核对 '+count+'，符合本次预期 '+passed+'，观察到修复 '+repaired.length+'。');
if (blocked||restoreError||count!==cases.length||passed!==cases.length) process.exitCode=1;

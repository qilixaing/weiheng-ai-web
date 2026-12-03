import {readFile} from 'node:fs/promises';
import {evidenceSession,markdown,project,safeFailure,writeReport} from './evidence-session.mjs';

const checks=[];
const add=(name,status,detail)=>checks.push([name,status,detail]);
const file=name=>readFile(new URL('docs/'+name,project),'utf8').catch(()=>null);
const version=await Promise.all(['AGENT_EVALUATION.md','PHOTO_EVALUATION.md','ab-evaluation.json','TRIAL_REPORT.md'].map(file));
const [agent,photo,abText,trial]=version;
const ab=abText?JSON.parse(abText):null;
const observed=text=>text?.match(/请求 (\d+) 次，核对持久化运行 (\d+) 条/);
const plans=observed(agent);
add('Agent 真实请求与运行 ID',plans?.[1]==='5'&&plans[2]==='5'?'通过':'未通过',plans?.[0]||'缺少运行报告或记录不足。');
const stress=agent?.split('## 强约束加测').at(-1);
const repair=stress?.match(/修复触发率 [\d.]+%（(\d+)\/(\d+)）/);
if(stress!==agent)add('Agent 真实强约束加测',stress.includes('约束处理符合预期 100.0%（3/3）')?'通过':'待核对','详见报告中的加测输入、运行 ID 与返回结果。');
add('Agent 真实校验修复',Number(repair?.[1]||0)>0?'已观察到':'未观察到',repair?.[0]||'详情见真实运行报告。');
add('Agent 真实上游重试',/\|\s*(?:HTTP_\d+|UPSTREAM_NETWORK|TIMEOUT|INVALID_JSON)\s*\|/.test(agent||'')?'待复核轨迹':'未观察到','模拟故障测试独立于真实调用。');
const photos=photo?.match(/候选返回率 \*\*[\d.]+%（(\d+)\/(\d+)）\*\*/);
add('五张来源明确的真图识别',photos?.[1]==='5'&&photos[2]==='5'?'通过':'未通过',photos?.[0]||'缺少照片报告或有效结果。');
add('照片名称与份量核对','待人工核对','尚无独立人工准确率评分或称重真值。新版仅在模型实际提供区间时展示。');
add('有无证据真实 A/B',ab?.live?.completePairs>0?'通过':'未通过',ab?.conclusion||'无真实模型配对。');
add('真实试用',trial&&!trial.includes('试用未开展')?'有原始表汇总，待人工核对':'未开展',trial?.includes('试用未开展')?'没有有效且同意汇总的真实记录。':'见试用报告。');
try{
  const {request}=await evidenceSession({inspectOnly:true});
  const [overview,agentRows,report,system]=await Promise.all(['/api/admin/overview','/api/admin/agent','/api/admin/ab','/api/admin/selfcheck'].map(path=>request(path)));
  add('仪表盘质量卡',overview.ok&&overview.data?.quality?'通过':'未通过',overview.ok?'接口有质量摘要；实测照片 '+(overview.data?.photoEvidence?.recognized??'缺失')+' 张。':overview.code);
  const count=agentRows.data?.stats?.total;
  add('后台 AI 运行监控',agentRows.ok&&count>0?'通过':'未通过',count==null?agentRows.code:count+' 条 Agent 运行。');
  add('评估中心 A/B 数据',report.ok&&report.data?.available?'通过':'未通过',report.data?.conclusion||report.code);
  if(system.ok&&Array.isArray(system.data?.checks)){
    for(const row of system.data.checks)add('系统自检 · '+row.label,row.status,[row.detail,row.advice].filter(Boolean).join(' '));
  }else add('系统自检','未通过',system.code);
}catch(error){add('本地后台接口','未通过',safeFailure(error));}
add('线上评委演示账号、部署、自检','未验证','本轮只核验本地。');
const lines=['# 维衡 AI 提交验收清单','','生成于 '+new Date().toISOString()+'。只核对报告和本地后台；未改动业务记录、未切换档位，也未再发模型推理请求。','',
  '| 检查项 | 状态 | 核对结果 |','| --- | --- | --- |', ...checks.map(row=>'| '+row.map(markdown).join(' | ')+' |'),'',
  '真实模型证据与 `npm test` 工程测试分开。自动化测试包括模拟上游、固定样本及独立临时数据库。','',
  '[Agent 实测](AGENT_EVALUATION.md) · [照片实测](PHOTO_EVALUATION.md) · [同题对照](AB_EVALUATION.md) · [试用汇总](TRIAL_REPORT.md) · [评分索引](SCORING_EVIDENCE.md)',''];
await writeReport('ACCEPTANCE_REPORT.md',lines.join('\n'));
for(const [label,status,detail] of checks)console.log(label+' · '+status+' · '+detail);

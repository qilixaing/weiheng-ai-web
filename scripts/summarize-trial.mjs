import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {project,writeReport} from './evidence-session.mjs';

export function parseTrialCsv(source) {
  const rows=[];
  let row=[],field='',quoted=false,afterQuote=false;
  const text=source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  for(let i=0;i<=text.length;i++){
    const c=text[i]??'\n';
    if(quoted){
      if(c==='"'&&text[i+1]==='"'){field+='"';i++;}
      else if(c==='"'){quoted=false;afterQuote=true;}
      else field+=c;
      continue;
    }
    if(c===','||c==='\n'){
      row.push(field.trim());field='';afterQuote=false;
      if(c==='\n'){if(row.some(Boolean))rows.push(row);row=[];}
      continue;
    }
    if(afterQuote)throw Error('CSV 引号后的内容无效');
    if(c==='"'){
      if(field)throw Error('CSV 未转义的引号');
      quoted=true;
    }else field+=c;
  }
  if(quoted)throw Error('CSV 存在未闭合的引号');
  return rows;
}

const columns=['匿名参与者编号','任务编号','实际参与时间','是否独立完成','结果成功失败中断','实际用时秒未测留空','问题与建议','是否同意用于脱敏汇总'];
const agreed=value=>['是','同意','yes','true','1'].includes(value?.toLowerCase());
function trialDay(value) {
  const parts=value?.match(/^(\d{4})[-/年](\d{1,2})[-/月](\d{1,2})(?:[日 T]|$)/);
  if(!parts)return null;
  const day=parts[1]+'-'+parts[2].padStart(2,'0')+'-'+parts[3].padStart(2,'0');
  const parsed=new Date(day+'T00:00:00Z');
  return Number.isFinite(+parsed)&&parsed.toISOString().startsWith(day)?day:null;
}
const feedbackTopics=[
  ['搜索与食物数据',/搜索|检索|食物库|来源|缺失/],
  ['页面操作与导航',/按钮|页面|布局|步骤|找不到|导航/],
  ['方案、预算与解释',/预算|价格|解释|方案|忌口/],
  ['速度与稳定性',/卡顿|延迟|慢|快速|报错|失败|崩溃/],
  ['份量、图片与识别',/图片|照片|识别|克数|份量/],
];
export function aggregateTrial(source) {
  const [header,...lines]=parseTrialCsv(source);
  const unique=new Map();
  let excluded=0,replaced=0;
  const consentColumns=['是否同意用于脱敏汇总','同意用于脱敏汇总'];
  if(header&&(columns.slice(0,-1).some(title=>header.filter(field=>field===title).length!==1)||header.filter(field=>consentColumns.includes(field)).length!==1))throw Error('试用 CSV 缺少模板列或列名重复');
  for(const row of lines){
    const get=key=>row[header.indexOf(key==='是否同意用于脱敏汇总'?consentColumns.find(title=>header.includes(title)):key)];
    const [person,task,at,independent,outcome,seconds,feedback,consent]=columns.map(get);
    const origin=get('数据类型')||get('数据来源')||'';
    const simulated=/^(?:DEMO|MOCK|SYNTHETIC)(?:[-_\s]|$)/i.test(person||'')||/模拟|虚构|演示|mock|synthetic/i.test(origin)||/^\s*(?:【|\[)?(?:模拟|演示|mock|synthetic)/i.test(get('任务说明')||'');
    const day=trialDay(at);
    if(row.length!==header.length||!agreed(consent)||!person||!task||!day||!/^(成功|失败|中断)$/.test(outcome)||simulated){
      excluded++;continue;
    }
    const key=JSON.stringify([person,task,day]);
    if(unique.has(key))replaced++;
    unique.set(key,{person,day,independent:agreed(independent),outcome,seconds:seconds?Number(seconds):null,feedback});
  }
  const valid=[...unique.values()],success=valid.filter(row=>row.outcome==='成功');
  const timed=valid.filter(row=>Number.isFinite(row.seconds)&&row.seconds>0);
  const feedback=valid.filter(row=>row.feedback);
  return {people:new Set(valid.map(row=>row.person)).size,days:new Set(valid.map(row=>row.day)).size,records:valid.length,excluded,replaced,
    success:success.length,independent:success.filter(row=>row.independent).length,interrupted:valid.filter(row=>row.outcome==='中断').length,
    averageSeconds:timed.length?timed.reduce((sum,row)=>sum+row.seconds,0)/timed.length:null,timed:timed.length,
    feedback:feedback.length,topics:feedbackTopics.map(([label,pattern])=>[label,feedback.filter(row=>pattern.test(row.feedback)).length]).filter(([,count])=>count),
  };
}
async function main() {
  const input=process.argv[2]||new URL('data/trial-record.csv',project);
  let source='';
  try{source=await readFile(input,'utf8');}
  catch(error){if(process.argv[2]||error.code!=='ENOENT')throw error;}
  const result=aggregateTrial(source);
  const ratio=count=>(count/result.records*100).toFixed(1)+'%（'+count+'/'+result.records+'）';
  const lines=['# 真实试用汇总','','聚合生成时间 '+new Date().toISOString()+'。',''];
  if(!result.records)lines.push('**试用未开展**（尚无有效且同意用于汇总的真实记录）。');
  else lines.push(
    '- 匿名参与者 '+result.people+' 人，跨 '+result.days+' 个有记录的自然日，共 '+result.records+' 条任务记录。',
    '- 任务完成率 '+ratio(result.success)+'。独立完成率 '+ratio(result.independent)+'。中断 '+result.interrupted+' 条。',
    '- 用时样本 '+result.timed+' 条。平均 '+(result.averageSeconds===null?'未测量':result.averageSeconds.toFixed(1)+' 秒')+'。',
    '- '+result.feedback+' 条记录填写反馈。'+(result.topics.length?'关键词主题（每条可计入多类）为 '+result.topics.map(([label,count])=>label+' '+count+' 条').join('、')+'。':'未能归入预设主题。'),
  );
  lines.push('','排除 '+result.excluded+' 条无效、未同意或明确标为模拟的记录。同一匿名编号、任务及日期重复的 '+result.replaced+' 条以最后一行为准。',
    '仅汇总参与者自报记录，不核验其真实身份。报告不公开匿名编号、原文反馈或身体数据。真实试用以外的记录请勿录入数据文件。','');
  await writeReport('TRIAL_REPORT.md',lines.join('\n'));
  console.log('可统计记录：'+result.records+'；排除记录：'+result.excluded+'。');
  console.log(result.records?'汇总 '+result.records+' 条真实试用表记录。':'试用未开展。');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await main();

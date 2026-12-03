import {evidenceSession,markdown,safeFailure,writeReport} from './evidence-session.mjs';

const rows=[];
const pass=(name,ok,detail)=>rows.push([name,ok?'通过':'未通过',detail]);
const started=Date.now();
try{
  const {request,userId}=await evidenceSession({inspectOnly:true,requireJudge:true});
  pass('本地评委登录',true,'服务端识别为评委角色。');
  const backend=await request('/backend');
  const html=await backend.response.text();
  pass('后台页面',backend.ok&&/id=["']app["']/.test(html),'HTTP '+backend.response.status+'，检查站点应用根节点。');
  const overview=await request('/api/admin/overview');
  pass('仪表盘',overview.ok&&!!overview.data?.quality,overview.ok?'可读取质量卡与统计。':'HTTP '+overview.response.status);
  const health=await request('/api/admin/selfcheck');
  const checks=health.data?.checks||[];
  pass('一键自检',health.ok&&checks.length===8,health.ok?'读取 '+checks.length+' 项，自检结果见下方。':'HTTP '+health.response.status);
  pass('演示账号开关',checks.find(x=>x.id==='judge')?.status==='通过','核对当前服务端配置。');
  const audit=await request('/api/admin/audit?action=judge-login&pageSize=20');
  const hit=audit.data?.items?.find(row=>row.actorId===userId&&row.action==='judge-login'&&Date.parse(row.at)>=started);
  pass('审计留痕',audit.ok&&!!hit,hit?'找到本次登录审计，记录编号 '+hit.id+'。':'未找到本次登录审计。');
  for(const row of checks.filter(x=>x.id!=='judge'))pass('自检 · '+row.label,row.status==='通过',row.detail);
}catch(error){pass('本地评委登录与复核',false,safeFailure(error));}
const output=['# 评委账号本地验收','','执行时间 '+new Date().toISOString()+'。本次使用实际本地账号、HTTP 服务与数据库，不调用模型推理。线上环境待验证。','',
  '| 核对项 | 结果 | 详情 |','| --- | --- | --- |',...rows.map(row=>'| '+row.map(markdown).join(' | ')+' |'),''].join('\n');
await writeReport('JUDGE_VERIFY.md',output);
console.log('评委自测：'+rows.filter(([,state])=>state==='通过').length+'/'+rows.length+' 项通过。');
if(rows.some(([,state])=>state!=='通过'))process.exitCode=1;

import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { deepseekConfig } from './ai-api.mjs';
import { inspectMcpTools, callMcpTool } from './mcp-server.mjs';
import { dayInBeijing, MEMBER_TIERS } from './membership.mjs';
import { ALL_FOODS, FOOD_BY_ID, FOOD_DATA_VERSION, rankFoods } from '../src/data/catalogue.js';
import { KNOWLEDGE_EVIDENCE } from '../src/data/knowledgeEvidence.js';
import { REFERENCES } from '../src/data/referenceRegistry.js';
import { checkpointAdminBackup, cleanAdminData, dataFileSizes, exportAdminBackup } from './admin-backup.mjs';

const evalScripts = {rag:'evaluate-rag.mjs',ab:'evaluate-ab.mjs'};
const dataTabs = ['profile','records','chats','photos','usage'];
const parse = (value, fallback = null) => {
  try { return JSON.parse(value) ?? fallback; } catch { return fallback; }
};
const list = value => Array.isArray(value) ? value : [];
const safePart = value => /^[a-z0-9-]{1,120}$/i.test(value);
function pagination(url) {
  const num = (name, fallback, max) => Math.max(1, Math.min(max, Number.parseInt(url.searchParams.get(name),10) || fallback));
  const page=num('page',1,1_000_000), size=num('pageSize',20,100);
  return {page,size,offset:(page-1)*size};
}
function pageOf(items, {page,size,offset}) {
  return {items:items.slice(offset,offset+size),total:items.length,page};
}

const workspaceSql = "COALESCE(json_extract(w.payload,'$.localState'),w.payload)";
const summarySql = `SELECT u.id,u.email,u.role,m.tier,u.created_at AS createdAt,
  u.last_active_at AS lastActiveAt,u.disabled,
  COALESCE(json_array_length(${workspaceSql},'$.records'),0) AS records,
  COALESCE(json_array_length(c.payload,'$.threads'),0) AS chats
  FROM users u JOIN membership_user_tiers m ON m.id=u.id LEFT JOIN app_data w ON w.user_id=u.id LEFT JOIN chat_data c ON c.user_id=u.id`;

export function createAdminApi({auth,membership,root,dataDirectory,json,readJson,originAllowed,resolveUser,judgeAccountEnabled,smtpIsConfigured}) {
  const db=auth.db;
  db.exec('CREATE TABLE IF NOT EXISTS admin_audit (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL, action TEXT NOT NULL, at TEXT NOT NULL)');
  const columns=new Set(db.prepare('PRAGMA table_info(admin_audit)').all().map(row=>row.name));
  if (!columns.has('target_id')) db.exec('ALTER TABLE admin_audit ADD COLUMN target_id TEXT');
  if (!columns.has('detail')) db.exec('ALTER TABLE admin_audit ADD COLUMN detail TEXT');
  const writeAudit=db.prepare('INSERT INTO admin_audit(user_id,action,at,target_id,detail) VALUES(?,?,?,?,?)');
  const audit=(actor,action,target=null,detail=null)=>writeAudit.run(actor,action,new Date().toISOString(),target,detail);
  const userById=db.prepare(summarySql+' WHERE u.id=?');
  const reportDirectory=process.env.WEIHENG_EVAL_REPORT_DIR||join(root,'docs');
  const reports=new Map();
  let activeEvaluation=null, exporting=false;
  const references=new Map(REFERENCES.map(reference=>[reference.id,reference]));

  function workspace(id) {
    const data=auth.dataFor(id);
    return parse(data.localState,data);
  }
  function creditLedger(url,page,operator,target=null) {
    const conditions=['u.id IS NOT NULL'],params=[];
    const direction=url.searchParams.get('direction'),q=(url.searchParams.get('q')||'').trim().toLowerCase().slice(0,254),tier=url.searchParams.get('tier');
    if(target){conditions.push('l.actor=?');params.push(target);}
    if(q){conditions.push('instr(lower(u.email),?)>0');params.push(q);}
    if(Object.hasOwn(MEMBER_TIERS,tier)){conditions.push('m.tier=?');params.push(tier);}
    if(direction==='grants')conditions.push("l.reason IN ('daily_claim','monthly_grant')");
    if(direction==='spend')conditions.push('l.delta<0');
    if(direction==='refund')conditions.push("l.reason='refund'");
    if(direction==='topup')conditions.push("l.reason='wechat_topup'");
    const from=`FROM credit_ledger l JOIN users u ON u.id=l.actor JOIN membership_user_tiers m ON m.id=u.id WHERE ${conditions.join(' AND ')}`;
    const total=db.prepare('SELECT COUNT(*) AS n '+from).get(...params).n;
    const items=db.prepare(`SELECT l.id,l.actor AS userId,u.email,l.delta,l.reason,l.balance_after AS balanceAfter,l.at ${from}
      ORDER BY l.id DESC LIMIT ? OFFSET ?`).all(...params,page.size,page.offset);
    for(const id of new Set(target?[target]:items.map(item=>item.userId)))audit(operator,'user-view-credits',id,direction||'all');
    return {items,total,page:page.page};
  }
  function auditRows(url, page, target = null) {
    const action=url.searchParams.get('action'), filters=[], params=[];
    if (target) { filters.push('(a.target_id=? OR a.user_id=?)');params.push(target,target); }
    if (action) { filters.push('instr(a.action,?)=1');params.push(action.slice(0,80)); }
    const where=filters.length?' WHERE '+filters.join(' AND '):'';
    const total=db.prepare('SELECT COUNT(*) AS n FROM admin_audit a'+where).get(...params).n;
    const items=db.prepare(`SELECT a.id,a.at,a.action,a.user_id AS actorId,a.target_id AS targetId,a.detail,
      u.email AS actorEmail,t.email AS targetEmail FROM admin_audit a
      LEFT JOIN users u ON u.id=a.user_id LEFT JOIN users t ON t.id=a.target_id ${where}
      ORDER BY a.id DESC LIMIT ? OFFSET ?`).all(...params,page.size,page.offset);
    return {items,total,page:page.page};
  }
  function userRows(url, page) {
    const q=(url.searchParams.get('q')||'').slice(0,254).trim().toLowerCase();
    const tier=url.searchParams.get('tier'), role=url.searchParams.get('role');
    const filters=[], params=[];
    if (q) { filters.push('instr(lower(u.email),?)>0');params.push(q); }
    if (tier && Object.hasOwn(MEMBER_TIERS,tier)) { filters.push('m.tier=?');params.push(tier); }
    if (role==='judge'||role==='user') { filters.push('u.role=?');params.push(role); }
    const where=filters.length?' WHERE '+filters.join(' AND '):'';
    const total=db.prepare('SELECT COUNT(*) AS n FROM users u JOIN membership_user_tiers m ON m.id=u.id'+where).get(...params).n;
    const items=db.prepare(summarySql+where+' ORDER BY u.created_at DESC,u.id LIMIT ? OFFSET ?').all(...params,page.size,page.offset);
    return {items,total,page:page.page};
  }
  function tiers() {
    const counts=new Map(db.prepare('SELECT tier,COUNT(*) AS total FROM membership_user_tiers GROUP BY tier').all().map(x=>[x.tier,x.total]));
    return Object.fromEntries(Object.keys(MEMBER_TIERS).map(tier=>[tier,counts.get(tier)||0]));
  }
  function aiStatus() {
    const config=deepseekConfig(process.env);
    return {configured:config.configured,textModel:config.textModel,visionModel:config.visionModel,dataVersion:FOOD_DATA_VERSION,evidenceCount:KNOWLEDGE_EVIDENCE.length,mcp:inspectMcpTools().listed.length>0};
  }
  const agentStats=db.prepare('SELECT COUNT(*) AS total,SUM(success) AS successes,AVG(duration_ms) AS averageMs,SUM(repair_count>0) AS repaired FROM agent_runs');
  const photoStats=db.prepare('SELECT COUNT(*) AS attempted,COUNT(CASE WHEN item_count>0 THEN 1 END) AS recognized FROM photo_evidence');
  const firstPage={page:1,size:0,offset:0};
  async function quality() {
    const [rag,ab]=await Promise.all([evaluation('rag',firstPage),evaluation('ab',firstPage)]);
    return {rag:rag.available?{hitAt1:rag.metrics?.hitAt1??null,negativeRejectionRate:rag.metrics?.negativeRejectionRate??null}:null,
      ab:ab.available?ab.conclusion||null:null,agent:agentStats.get(),evidenceCount:KNOWLEDGE_EVIDENCE.length};
  }
  async function selfcheck() {
    const [rag,ab]=await Promise.all([evaluation('rag',firstPage),evaluation('ab',firstPage)]);
    const systems=aiStatus(),agent=agentStats.get(),photos=photoStats.get();
    let backup=false,backupAdvice='检查数据文件读取权限、空间、ZIP 体积上限或是否正在生成。';
    if(!exporting){
      exporting=true;
      try{
        const archive=await exportAdminBackup(db);
        backup=archive[0]===0x50&&archive[1]===0x4b;
      }catch(error){
        if(error.message==='EXPORT_TOO_LARGE')backupAdvice='当前数据超过网页备份上限，请通过服务端运维流程备份。';
      }finally{exporting=false;}
    }
    const check=(id,label,pass,detail,advice)=>({id,label,status:pass?'通过':'未通过',detail,advice:pass?null:advice});
    return {checkedAt:new Date().toISOString(),checks:[
      check('model','模型配置',systems.configured,systems.configured?'模型参数已配置，未发起付费请求。':'上游未配置。','核对服务端模型环境变量。'),
      check('mcp','MCP 可用',systems.mcp,systems.mcp?'可列出本地 MCP 工具。':'没有可用工具。','检查 MCP 工具注册与运行日志。'),
      check('rag','RAG 报告',rag.available,'检查本机评估目录。','进入评估中心生成 RAG 报告。'),
      check('ab','A/B 报告',ab.available,'检查本机评估目录。','进入对照实验生成报告。'),
      check('agent','Agent 运行记录',agent.total>0,agent.total+' 条。','进入膳食方案完成一次 Agent 请求。'),
      check('photo','照片识别证据',photos.recognized>0,photos.recognized+' 张有候选，已试跑 '+photos.attempted+' 张。','运行照片证据脚本，检查真实视觉接口。'),
      check('judge','评委演示账号',judgeAccountEnabled,judgeAccountEnabled?'正式演示账号配置已启用。':'本实例未启用正式演示账号。','在部署环境配置评委账号并实际验证登入。'),
      check('backup','备份可下载',backup,backup?'已成功生成 ZIP，未传输文件。':'未能生成备份 ZIP。',backupAdvice),
    ]};
  }
  async function overview() {
    const now=Date.now(), today=dayInBeijing(now), start=dayInBeijing(now-13*86400000);
    const offset="date(at,'+8 hours')", signup="date(created_at,'+8 hours')";
    const registrations=db.prepare(`SELECT ${signup} AS day,COUNT(*) AS n FROM users WHERE ${signup}>=? GROUP BY day`).all(start);
    const calls=db.prepare(`SELECT ${offset} AS day,COUNT(*) AS n FROM ai_usage WHERE ${offset}>=? GROUP BY day`).all(start);
    const trend=Array.from({length:14},(_,i)=>{
      const date=dayInBeijing(now-(13-i)*86400000);
      return {date, registrations:registrations.find(r=>r.day===date)?.n||0, aiCalls:calls.find(r=>r.day===date)?.n||0};
    });
    return {
      users:db.prepare('SELECT COUNT(*) AS n FROM users').get().n,
      newToday:registrations.find(r=>r.day===today)?.n||0,
      workspaces:db.prepare('SELECT COUNT(*) AS n FROM app_data').get().n,
      chats:db.prepare("SELECT COALESCE(SUM(json_array_length(payload,'$.threads')),0) AS n FROM chat_data").get().n,
      photos:db.prepare(`SELECT COUNT(*) AS n FROM (
        SELECT user_id,CASE WHEN kind='latest-photo' THEN 'photo' ELSE kind END,
          CASE WHEN kind='latest-photo' THEN json_extract(payload,'$.photo.id') ELSE id END AS photo_id
          FROM account_media GROUP BY 1,2,3 HAVING photo_id IS NOT NULL)`).get().n,
      aiToday:calls.find(r=>r.day===today)?.n||0, tiers:tiers(), trend,
      photoEvidence:photoStats.get(),quality:await quality(),
      status:aiStatus(), files:await dataFileSizes(dataDirectory),
    };
  }
  function photoRows(id) {
    const results=new Map();
    for(const row of db.prepare("SELECT kind,id,payload FROM account_media WHERE user_id=? ORDER BY CASE WHEN kind='latest-photo' THEN 1 ELSE 0 END").iterate(id)){
      const stored=parse(row.payload);
      const photo=row.kind==='latest-photo'?stored?.photo:stored;
      if(!photo || !safePart(photo.id))continue;
      const kind=row.kind==='latest-photo'?'photo':row.kind;
      if(kind!=='photo'&&kind!=='chat-image')continue;
      results.set(kind+':'+photo.id,{kind,photo});
    }
    // Older records may embed the original photo instead of storing a photo ID.
    const records=list(workspace(id)?.records);
    for (const record of records) {
      if (!record?.photo?.dataUrl || !/^\d{4}-\d\d-\d\d$/.test(record.date)) continue;
      const id='legacy-'+record.date;
      results.set('photo:'+id,{kind:'photo',photo:{...record.photo,id,date:record.date}});
    }
    return [...results.values()].sort((a,b)=>String(b.photo.createdAt||b.photo.date||'').localeCompare(String(a.photo.createdAt||a.photo.date||'')));
  }
  function photoSummary({kind,photo}) {
    return {id:photo.id,kind,name:photo.name,date:photo.date??null,createdAt:photo.createdAt??null,source:photo.source??null};
  }
  function recognitionFor(state, photo) {
    const match=Object.values(state.drafts||{}).find(draft=>draft?.photoId===photo.id);
    const record=list(state.records).find(record=>record?.photoId===photo.id || 'legacy-'+record?.date===photo.id);
    const entries=list(record?.entries).filter(entry=>entry.source==='photo');
    return {recognition:match?.recognition??null,recordedEntries:entries};
  }
  function agentRuns(url,page) {
    const filter=url.searchParams.get('status');
    const where=filter==='success'?' WHERE success=1':filter==='failure'?' WHERE success=0':filter==='repaired'?' WHERE repair_count>0':'';
    const total=db.prepare('SELECT COUNT(*) AS n FROM agent_runs'+where).get().n;
    const stats=agentStats.get();
    const items=db.prepare(`SELECT id,user_id AS userId,at,step_count AS steps,repair_count AS repairs,
      duration_ms AS durationMs,success,failure_code AS failureCode FROM agent_runs${where} ORDER BY id DESC LIMIT ? OFFSET ?`).all(page.size,page.offset);
    return {items,total,page:page.page,stats};
  }
  async function evaluation(kind, page) {
    const state=reports.get(kind)||null;
    try {
      const report=parse(await readFile(join(reportDirectory,kind+'-evaluation.json'),'utf8'));
      if (report) return {available:true,state,kind:report.kind,generatedAt:report.generatedAt,metrics:report.metrics,conclusion:report.conclusion,
        live:report.live?{...report.live,results:undefined}:undefined,...pageOf(list(report.results),page)};
    } catch (error) { if (error.code!=='ENOENT') throw error; }
    return {available:false,state,items:[],total:0,page:page.page};
  }
  function startEvaluation(actor,kind) {
    if (activeEvaluation) return false;
    const startedAt=new Date().toISOString();
    audit(actor,'evaluation-run',null,kind);
    const processHandle=spawn(process.execPath,[join(root,'scripts',evalScripts[kind])],{cwd:root,windowsHide:true,stdio:'ignore',timeout:120000});
    activeEvaluation=kind;
    reports.set(kind,{status:'running',startedAt});
    const finish=success=>{
      activeEvaluation=null;
      reports.set(kind,{status:success?'complete':'failed',startedAt,finishedAt:new Date().toISOString()});
      audit(actor,success?'evaluation-complete':'evaluation-failed',null,kind);
    };
    processHandle.once('error',()=>finish(false));
    processHandle.once('exit',code=>finish(code===0));
    return true;
  }

  async function handle(req,res,url) {
    const path=decodeURIComponent(url.pathname);
    if (path!=='/api/admin'&&!path.startsWith('/api/admin/')) return false;
    const user=resolveUser(req);
    const send=(status,value)=>{json(res,status,cleanAdminData(value));return true;};
    if (!user) return send(401,{error:'请先登录。'});
    if (user.role!=='judge'||user.disabled) return send(403,{error:'没有后台管理权限。'});
    const route=path.slice('/api/admin/'.length), page=pagination(url);
    if (req.method==='POST') {
      if (!originAllowed(req)) return send(403,{error:'请求来源校验失败。'});
      const run=route.match(/^evaluate\/(rag|ab)$/);
      if (run) return startEvaluation(user.id,run[1]) ? send(202,{status:'running'}) : send(409,{error:'已有评估在运行。'});
      const write=route.match(/^users\/([a-z0-9-]+)\/(tier|disabled)$/i);
      if (!write) return send(405,{error:'此接口不支持写操作。'});
      const [,id,action]=write, target=userById.get(id);
      if (!target) return send(404,{error:'用户不存在。'});
      const input=await readJson(req,1024).catch(()=>null);
      if (action==='tier'&&(!input||Object.keys(input).length!==1||!Object.hasOwn(MEMBER_TIERS,input.tier))) return send(400,{error:'会员档位无效。'});
      if (action==='disabled'&&(typeof input?.disabled!=='boolean'||id===user.id)) return send(400,{error:'状态无效，或试图禁用当前管理账号。'});
      if (action==='tier'){
        membership.setTier(id,input.tier,{operator:user.id});
        return send(200,{user:userById.get(id)});
      }
      db.exec('BEGIN IMMEDIATE');
      try {
        if(Boolean(target.disabled)!==input.disabled)auth.setDisabled(id,input.disabled);
        audit(user.id,input.disabled?'user-disable':'user-enable',id);
        db.exec('COMMIT');
      } catch (error) { db.exec('ROLLBACK');throw error; }
      return send(200,{user:userById.get(id)});
    }
    if (req.method!=='GET') return send(405,{error:'方法不受支持。'});
    if (route==='overview') return send(200,await overview());
    if (route==='selfcheck') return send(200,await selfcheck());
    if (route==='ai-status') return send(200,aiStatus());
    if (route==='users') return send(200,userRows(url,page));
    if (route==='audit') {
      const result=auditRows(url,page);
      return send(200,{...result,events:result.items});
    }
    if (route==='agent') return send(200,agentRuns(url,page));
    if (route==='ai-usage') {
      const total=db.prepare('SELECT COUNT(*) AS n FROM ai_usage').get().n;
      const items=db.prepare('SELECT id,user_id AS userId,at,kind,model,duration_ms AS durationMs,success FROM ai_usage ORDER BY id DESC LIMIT ? OFFSET ?').all(page.size,page.offset);
      return send(200,{items,total,page:page.page});
    }
    if (/^agent\/\d+$/.test(route)) {
      const row=db.prepare('SELECT * FROM agent_runs WHERE id=?').get(Number(route.split('/')[1]));
      return row?send(200,{...row,checks:parse(row.checks,[]),trace:parse(row.trace,[])}):send(404,{error:'运行记录不存在。'});
    }
    if (route==='membership') {
      const rows=userRows(url,page);
      const day=dayInBeijing(),month=day.slice(0,7);
      const claimedToday=db.prepare("SELECT COUNT(DISTINCT actor) AS n FROM credit_grants WHERE kind='daily' AND period=?").get(day).n;
      const monthlyIssued=db.prepare(`SELECT COALESCE(SUM(delta),0) AS n FROM credit_ledger
        WHERE reason IN ('daily_claim','monthly_grant') AND strftime('%Y-%m',at,'+8 hours')=?`).get(month).n;
      return send(200,{...rows,items:rows.items.map(row=>({...row,balance:membership.balanceFor(row.id)})),tiers:MEMBER_TIERS,distribution:tiers(),claimedToday,monthlyIssued});
    }
    if (route==='membership/ledger') return send(200,creditLedger(url,page,user.id));
    if (route==='rag'||route==='ab') return send(200,await evaluation(route,page));
    if (route==='mcp') {
      audit(user.id,'mcp-readonly-check',null,'tools/list');
      return send(200,inspectMcpTools());
    }
    if (route==='mcp/call') {
      if (!originAllowed(req)||req.headers['sec-fetch-site']==='cross-site') return send(403,{error:'请求来源校验失败。'});
      const name=url.searchParams.get('name'), raw=url.searchParams.get('args')||'{}';
      if (!inspectMcpTools().listed.some(tool=>tool.name===name)||raw.length>8000) return send(400,{error:'工具或参数不符。'});
      const args=parse(raw);
      if(!args||typeof args!=='object'||Array.isArray(args)) return send(400,{error:'参数须为 JSON 对象。'});
      audit(user.id,'mcp-call',null,name);
      return send(200,callMcpTool(name,args));
    }
    if (route==='foods') {
      const q=(url.searchParams.get('q')||'').slice(0,80).trim(), group=url.searchParams.get('group');
      const foods=(q?rankFoods(q,ALL_FOODS.length).map(row=>row.food):ALL_FOODS).filter(food=>!group||food.group===group);
      const groups=Object.values(ALL_FOODS.reduce((out,food)=>{(out[food.group]??={id:food.group,label:food.groupName,total:0}).total++;return out;},{}));
      return send(200,{...pageOf(foods.map(({key,name,groupName,source})=>({id:key,name,groupName,source})),page),version:FOOD_DATA_VERSION,groups});
    }
    if (route.startsWith('foods/')) {
      const key=route.slice(6);
      return Object.hasOwn(FOOD_BY_ID,key)?send(200,FOOD_BY_ID[key]):send(404,{error:'食物不存在。'});
    }
    if (route==='evidence') {
      const q=(url.searchParams.get('q')||'').slice(0,80).trim().toLowerCase();
      const rows=KNOWLEDGE_EVIDENCE.filter(record=>[record.title,record.summary,...record.terms].some(text=>text.toLowerCase().includes(q)));
      return send(200,pageOf(rows.map(row=>({...row,reference:references.get(row.referenceId)})),page));
    }
    if (route==='system') {
      return send(200,{files:await dataFileSizes(dataDirectory),checks:{modelConfigured:aiStatus().configured,smtpConfigured:smtpIsConfigured(),judgeAccountEnabled}});
    }
    if (route==='system/backup') {
      if (!originAllowed(req)||req.headers['sec-fetch-site']==='cross-site') return send(403,{error:'请求来源校验失败。'});
      if (exporting) return send(409,{error:'已有备份在生成。'});
      audit(user.id,'backup-export');
      exporting=true;
      try {
        checkpointAdminBackup(db);
        const archive=await exportAdminBackup(db);
        res.writeHead(200,{'Content-Type':'application/zip','Content-Disposition':'attachment; filename="weiheng-data.zip"','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
        res.end(archive);return true;
      } catch(error) {
        if(error.message==='EXPORT_TOO_LARGE')return send(413,{error:'数据量超过网页备份上限。'});
        if(error.message==='CHECKPOINT_BUSY'||error.code==='SQLITE_BUSY')return send(503,{error:'数据库正忙，未完成 WAL 检查点，请稍后重试。'});
        throw error;
      } finally { exporting=false; }
    }
    const userRoute=route.match(/^users\/([a-z0-9-]+)(?:\/([a-z]+)(?:\/([a-z0-9-]+))?)?$/i);
    if (!userRoute) return send(404,{error:'后台接口不存在。'});
    const [,id,tab,photoId]=userRoute, target=userById.get(id);
    if (!target) return send(404,{error:'用户不存在。'});
    if (!tab) { audit(user.id,'user-view-detail',id);return send(200,{user:target}); }
    if (!dataTabs.includes(tab)||photoId&&tab!=='photos') return send(404,{error:'后台接口不存在。'});
    audit(user.id,'user-view-'+tab,id,photoId||null);
    if (tab==='usage') {
      const credits=membership.snapshot({id:target.id},null,Date.now(),{grant:false});
      audit(user.id,'user-view-credits',id);
      return send(200,{...auditRows(url,page,id),credits});
    }
    if (tab==='chats') {
      const chat=parse(db.prepare('SELECT payload FROM chat_data WHERE user_id=?').get(id)?.payload,{});
      const rows=[...list(chat.threads)].sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
      return send(200,pageOf(rows,page));
    }
    const state=workspace(id);
    if (tab==='profile') return send(200,{profile:state.profile??null,flags:list(state.flags),preferences:state.preferences??null});
    if (tab==='records') {
      const month=url.searchParams.get('month');
      const records=list(state.records).filter(row=>!month||String(row.date).startsWith(month)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
      return send(200,pageOf(records,page));
    }
    const photos=photoRows(id);
    if (!photoId) return send(200,pageOf(photos.map(photoSummary),page));
    const photo=photos.find(item=>item.photo.id===photoId&&item.kind===(url.searchParams.get('kind')||'photo'));
    if (!photo||!/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(photo.photo.dataUrl||'')) return send(404,{error:'照片不存在。'});
    if(url.searchParams.get('image')==='1'){
      res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin'});
      res.end(Buffer.from(photo.photo.dataUrl.split(',')[1],'base64'));return true;
    }
    return send(200,{...photoSummary(photo),dataUrl:photo.photo.dataUrl,...recognitionFor(state,photo.photo)});
  }
  return {audit,handle:async(req,res,url)=>{
    try {return await handle(req,res,url);}
    catch {if(!res.headersSent)json(res,500,{error:'后台操作失败。'});else res.end();return true;}
  }};
}

<script setup>
import {computed,onBeforeUnmount,onMounted,provide,ref,watch} from 'vue';
import AdminTable from '../components/AdminTable.vue';
import {adminRequest} from '../lib/adminClient.js';
import {CREDIT_REASONS,MEMBER_TIERS} from '../lib/membershipRules.js';

defineEmits(['exit','navigate']);
const sections={overview:'仪表盘',users:'用户管理',agent:'AI 运行监控',rag:'评估中心',membership:'会员与积分',foods:'内容数据',audit:'审计日志',system:'系统'};
const userTabs={profile:'档案',records:'饮食记录',chats:'对话',photos:'照片',usage:'积分与审计'};
const rawSection=()=>new URLSearchParams(location.search).get('section');
const userIdFromPath=()=>/^\/backend\/users\/([a-z0-9-]+)\/?$/i.exec(location.pathname)?.[1]||'';
const active=ref('overview'),userId=ref(''),userTab=ref('profile'),subTab=ref('');
const page=ref(1),q=ref(''),tier=ref(''),role=ref(''),status=ref(''),action=ref(''),month=ref(''),group=ref('');
const direction=ref('');
const data=ref(null),user=ref(null),error=ref(''),busy=ref(false),mutation=ref(false);
const opened=ref(null),detailError=ref(''),detailsBusy=ref(false);
const tools=ref([]),toolValues=ref({}),toolOutput=ref(null);
const checkResult=ref(null);
const pageSize=20;
const tableRows=computed(()=>data.value?.items||[]);
const lastPage=computed(()=>Math.max(1,Math.ceil((data.value?.total||0)/pageSize)));
const path=computed(()=>userId.value?`users/${userId.value}/${userTab.value}`:subTab.value||active.value);
const showingUsers=computed(()=>active.value==='users'&&!userId.value);
const formatTime=value=>value?new Date(value).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'}):'—';
const formatSize=bytes=>bytes>=1048576?`${(bytes/1048576).toFixed(2)} MB`:`${(bytes/1024).toFixed(1)} KB`;
const percent=(n,d)=>d?`${(n/d*100).toFixed(1)}%`:'—';
const score=value=>value==null?'未生成':percent(value,1);
const json=value=>JSON.stringify(value,null,2);
const jsonParts=computed(()=>json(toolOutput.value).split(/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|[-]?\b\d+(?:\.\d+)?\b)/g).map((part,index)=>{
  const kind=index%2===0?'plain':part.startsWith('"')?'string':'scalar';
  return {part,kind};
}));
const cols=(...items)=>items.map(([key,label])=>({key,label}));
const userCols=cols(['email','邮箱'],['role','角色'],['tier','档位'],['createdAt','注册时间'],['lastActiveAt','最近活跃'],['records','记录'],['chats','对话'],['controls','操作']);
const auditCols=cols(['at','时间'],['actorEmail','操作者'],['action','动作'],['targetEmail','对象'],['detail','明细']);
const agentCols=cols(['at','时间'],['userId','账号 ID'],['steps','步骤'],['repairs','修复'],['durationMs','耗时'],['success','结果'],['failureCode','失败码'],['controls','明细']);
const callCols=cols(['at','时间'],['userId','账号 ID'],['kind','请求'],['model','模型'],['durationMs','耗时（毫秒）'],['success','结果']);
const recordCols=cols(['date','日期'],['entries','食物及克数'],['updatedAt','记录时间'],['notes','备注']);
const foodCols=cols(['id','食物 ID'],['name','名称'],['groupName','分类'],['source','来源'],['controls','明细']);
const fileCols=cols(['name','数据文件'],['bytes','大小']);
const evaluationCols=cols(['id','编号'],['question','问题'],['expectedId','预期证据'],['returned','检索结果'],['rank','命中位次'],['negativeRejected','拒检']);
const abCols=cols(['id','编号'],['question','问题'],['expectedId','预期证据'],['baseline','字面检索'],['rag','RAG']);
const useCols=cols(['email','账号'],['tier','档位'],['balance','积分余额'],['controls','操作']);
const ledgerCols=cols(['at','时间'],['email','账号'],['reason','事由'],['delta','积分变动'],['balanceAfter','变动后余额']);
const metricLabels={evidenceCount:'证据条数',questionCount:'题目数',positiveCount:'正样本',negativeCount:'负样本',hitAt1:'Hit@1',hitAt3:'Hit@3',mrr:'MRR',citationCompleteness:'引用完整率',negativeRejectionRate:'负样本拒检率',baseline:'字面检索',rag:'RAG'};
const roleLabel={judge:'评委',user:'用户'};
const mealLabels={breakfast:'早餐',lunch:'午餐',dinner:'晚餐',snack:'加餐',unspecified:'未分类'};
const sourceLabels={photo:'照片识别',catalogue:'目录',manual:'手动录入',ai:'AI 估算',agent:'膳食助手'};
const profileLabels={sex:'性别',age:'年龄',ageMonths:'月龄',height:'身高（厘米）',weight:'体重（千克）',activity:'活动水平',physiologicalStage:'生理阶段',updatedAt:'更新时间'};
const actionLabels={'user-view-detail':'打开用户详情','user-view-profile':'查看档案','user-view-records':'查看饮食记录','user-view-chats':'查看对话','user-view-photos':'查看照片','user-view-usage':'查看额度与审计','user-tier':'调整档位','user-tier-demo':'演示切档','user-disable':'禁用账号','user-enable':'启用账号','evaluation-run':'开始评估','evaluation-complete':'评估完成','evaluation-failed':'评估失败','mcp-call':'调用 MCP','mcp-readonly-check':'查看 MCP','backup-export':'导出备份'};
actionLabels['user-view-usage']='查看积分与审计';
actionLabels['user-view-credits']='查看积分流水';
actionLabels['credit-monthly-grant']='自动发放月度积分';
const tierOptions=computed(()=>data.value?.tiers&&data.value?.distribution?data.value.tiers:MEMBER_TIERS);
const tierName=value=>tierOptions.value[value]?.label||value;
let request, detailsRequest, reportTimer, debounce;

function resetFilters() { q.value='';tier.value='';role.value='';status.value='';action.value='';month.value='';group.value='';direction.value='';page.value=1; }
function clearFilters(){resetFilters();load();}
provide('adminClearFilters',clearFilters);
function restoreRoute() {
  const requested=rawSection();
  userId.value=userIdFromPath();
  active.value=userId.value?'users':Object.hasOwn(sections,requested)?requested:'overview';
  userTab.value='profile';subTab.value='';user.value=null;opened.value=null;resetFilters();
}
function go(section,id='') {
  const destination=id?`/backend/users/${encodeURIComponent(id)}`:section==='overview'?'/backend':`/backend?section=${section}`;
  if (location.pathname+location.search!==destination)history.pushState(null,'',destination);
  restoreRoute();
}
function setTab(tab) { page.value=1;opened.value=null;userTab.value=tab; }
function setSub(tab) { resetFilters();opened.value=null;subTab.value=tab; }
function openSection(section,tab=''){go(section);if(tab)setSub(tab);}

async function load() {
  request?.abort();
  const controller=new AbortController();
  request=controller;
  const id=userId.value;
  busy.value=true;error.value='';data.value=null;
  try {
    const result=await adminRequest(path.value,{page:page.value,pageSize,q:q.value,tier:tier.value,role:role.value,status:status.value,action:action.value,month:month.value,group:group.value,direction:direction.value},{signal:controller.signal});
    if(controller.signal.aborted)return;
    data.value=result;
    if(id&&!user.value){
      const result=await adminRequest('users/'+id,{}, {signal:controller.signal});
      if(!controller.signal.aborted)user.value=result.user;
    }
    if(path.value==='mcp')tools.value=result.listed||[];
    if(result.state?.status==='running')scheduleRefresh();
  } catch(cause) {
    if(!controller.signal.aborted)error.value=cause.message;
  } finally {
    if(!controller.signal.aborted)busy.value=false;
  }
}
function scheduleRefresh() { clearTimeout(reportTimer);reportTimer=setTimeout(load,1200); }
watch([path,page,tier,role,status,action,month,group,direction],()=>{clearTimeout(reportTimer);load();});
watch(q,()=>{page.value=1;clearTimeout(debounce);debounce=setTimeout(load,220);});
onMounted(()=>{restoreRoute();if(path.value==='overview')load();window.addEventListener('popstate',restoreRoute);});
onBeforeUnmount(()=>{window.removeEventListener('popstate',restoreRoute);request?.abort();detailsRequest?.abort();clearTimeout(reportTimer);clearTimeout(debounce);});
async function showDetail(endpoint,title,params={}) {
  detailsRequest?.abort();
  const controller=new AbortController();detailsRequest=controller;
  opened.value={title,value:null};detailError.value='';detailsBusy.value=true;
  try {
    const value=await adminRequest(endpoint,params,{signal:controller.signal});
    if(!controller.signal.aborted)opened.value={title,value};
  } catch(cause) { if(!controller.signal.aborted)detailError.value=cause.message; }
  finally { if(!controller.signal.aborted)detailsBusy.value=false; }
}
function closeDetail() { detailsRequest?.abort();opened.value=null;detailError.value=''; }
function photoPath(row) { return `users/${userId.value}/photos/${encodeURIComponent(row.id)}`; }
function photoThumbnail(row) { return '/api/admin/'+photoPath(row)+'?kind='+row.kind+'&image=1'; }
async function updateUser(row,field,value) {
  if(mutation.value)return;
  if(field==='disabled'&&!window.confirm(value?'禁用这个账号？账号会失去登录与同步权限。':'重新启用这个账号？'))return;
  mutation.value=true;error.value='';
  try {
    const result=await adminRequest(`users/${row.id}/${field}`,{}, {method:'POST',body:{[field]:value}});
    if(user.value?.id===row.id)user.value=result.user;
    await load();
  } catch(cause) { error.value=cause.message; }
  finally { mutation.value=false; }
}
async function run(kind) {
  if(mutation.value)return;
  mutation.value=true;error.value='';
  try { await adminRequest('evaluate/'+kind,{}, {method:'POST'});await load(); }
  catch(cause) { error.value=cause.message; }
  finally { mutation.value=false; }
}
async function invoke(tool) {
  if(mutation.value)return;
  mutation.value=true;error.value='';toolOutput.value=null;
  try {
    const params={};
    for(const [field,schema] of Object.entries(tool.inputSchema.properties)){
      const input=(toolValues.value[tool.name]?.[field]||'').trim();
      if(input)params[field]=schema.type==='string'?input:JSON.parse(input);
    }
    toolOutput.value=await adminRequest('mcp/call',{name:tool.name,args:JSON.stringify(params)});
    const raw=toolOutput.value?.content?.[0]?.text;
    if(!toolOutput.value.isError&&raw)toolOutput.value=JSON.parse(raw);
  } catch(cause) { error.value=cause.message; }
  finally { mutation.value=false; }
}
function setToolField(tool,field,value) { (toolValues.value[tool]??={})[field]=value; }
async function downloadBackup() {
  if(mutation.value||!window.confirm('下载包含账号和业务数据的备份？请妥善保管。'))return;
  mutation.value=true;error.value='';
  try {
    const blob=await adminRequest('system/backup');
    const url=URL.createObjectURL(blob), link=document.createElement('a');
    link.href=url;link.download='weiheng-data.zip';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  } catch(cause) { error.value=cause.message; }
  finally { mutation.value=false; }
}
async function runSelfcheck(){
  if(mutation.value)return;
  mutation.value=true;error.value='';checkResult.value=null;
  try{checkResult.value=await adminRequest('selfcheck');}
  catch(cause){error.value=cause.message;}
  finally{mutation.value=false;}
}
const dashboardCounts=cols(['users','总用户'],['newToday','今日新增'],['workspaces','工作区'],['chats','对话线程'],['photos','账号照片'],['aiToday','今日 AI 请求']);
const maxTrend=computed(()=>Math.max(1,...(data.value?.trend||[]).flatMap(x=>[x.registrations,x.aiCalls])));
const tierRows=computed(()=>Object.entries(data.value?.tiers||{}).map(([id,value])=>({id,...value,total:data.value?.distribution?.[id]??0})));
</script>

<template>
  <section class="admin-shell">
    <aside class="admin-nav" aria-label="后台导航">
      <strong>维衡 AI · 后端管理</strong>
      <nav><button v-for="(label,key) in sections" :key="key" type="button" :aria-current="active===key?'page':undefined" @click="go(key)">{{label}}</button></nav>
      <button type="button" @click="$emit('exit')">返回营养工作台</button>
    </aside>
    <div class="admin-content">
      <div class="admin-crumb">后端管理 / {{sections[active]}}<template v-if="userId"> / 用户详情</template></div>
      <header class="admin-heading"><h1>{{userId?(user?.email||'用户详情'):sections[active]}}</h1><button type="button" :disabled="busy" @click="load">刷新</button></header>
      <p v-if="error" role="alert" class="admin-error">{{error}}</p>
      <p v-if="busy" role="status">正在读取…</p>

      <template v-if="showingUsers||active==='membership'">
        <div class="admin-filters">
          <input v-model="q" placeholder="按邮箱搜索" aria-label="按邮箱搜索" />
          <select v-model="tier" aria-label="会员档位" @change="page=1"><option value="">所有档位</option><option v-for="(item,key) in tierOptions" :key="key" :value="key">{{item.label}}</option></select>
          <select v-if="showingUsers" v-model="role" aria-label="账号角色" @change="page=1"><option value="">所有角色</option><option value="user">用户</option><option value="judge">评委</option></select>
        </div>
      </template>

      <template v-if="active==='overview'&&data">
        <section v-if="data.quality" class="admin-panel" aria-label="质量卡">
          <h2>质量卡</h2>
          <div class="admin-metrics">
            <div><small>RAG Hit@1 / 负样本拒检率</small><strong>{{data.quality.rag?score(data.quality.rag.hitAt1)+' / '+score(data.quality.rag.negativeRejectionRate):'未生成'}}</strong><button @click="openSection('rag')">查看 RAG 报告</button></div>
            <div><small>Agent 成功率 / 修复率</small><strong>{{data.quality.agent.total?percent(data.quality.agent.successes,data.quality.agent.total)+' / '+percent(data.quality.agent.repaired,data.quality.agent.total):'未生成'}}</strong><button @click="openSection('agent')">查看运行监控</button></div>
            <div><small>同题 A/B 对照</small><p>{{data.quality.ab||'未生成'}}</p><button @click="openSection('rag','ab')">查看对照实验</button></div>
            <div><small>知识库证据条数</small><strong>{{data.quality.evidenceCount}}</strong><button @click="openSection('foods','evidence')">查看证据库</button></div>
          </div>
        </section>
        <div class="admin-metrics"><div v-for="metric in dashboardCounts" :key="metric.key"><small>{{metric.label}}</small><strong>{{data[metric.key]}}</strong></div><div v-if="data.photoEvidence"><small>实测证据照片（有候选 / 已试跑）</small><strong>{{data.photoEvidence.recognized}} / {{data.photoEvidence.attempted}}</strong><a href="/docs/PHOTO_EVALUATION.md">查看照片实测</a></div></div>
        <section class="admin-panel">
          <h2>近 14 日趋势 · 北京时间</h2>
          <div class="admin-trend-scroll">
            <div class="admin-trend">
              <div v-for="day in data.trend" :key="day.date" :aria-label="`${day.date} 注册 ${day.registrations}，AI 请求 ${day.aiCalls}`" :title="`注册 ${day.registrations} · AI 请求 ${day.aiCalls}`">
                <div class="admin-bars"><i :style="{height:(day.registrations/maxTrend*100)+'%'}"></i><i :style="{height:(day.aiCalls/maxTrend*100)+'%'}"></i></div><small>{{day.date.slice(5)}}</small>
              </div>
            </div>
          </div>
          <p class="admin-legend"><span>注册数</span><span>AI 请求数</span></p>
        </section>
        <section class="admin-panel"><h2>系统状态</h2><dl class="admin-kv">
          <dt>模型配置</dt><dd>{{data.status.configured?'已配置':'未配置'}}</dd><dt>文字 / 视觉模型</dt><dd>{{data.status.textModel}} / {{data.status.visionModel}}</dd>
          <dt>目录版本</dt><dd>{{data.status.dataVersion}}</dd><dt>本地证据</dt><dd>{{data.status.evidenceCount}} 条</dd>
          <dt>MCP</dt><dd>{{data.status.mcp?'可用':'不可用'}}</dd><dt>数据文件总大小</dt><dd>{{formatSize(data.files.reduce((sum,file)=>sum+file.bytes,0))}}</dd>
          <dt>会员分布</dt><dd>{{Object.entries(data.tiers).map(([id,count])=>tierName(id)+' '+count+' 人').join(' · ')}}</dd>
        </dl></section>
      </template>

      <AdminTable v-if="showingUsers&&data" :columns="userCols" :rows="tableRows">
        <template #role="{row}">{{roleLabel[row.role]||row.role}}</template>
        <template #tier="{row}"><select :aria-label="'调整 '+row.email+' 的档位'" :value="row.tier" :disabled="mutation" @change="updateUser(row,'tier',$event.target.value)"><option v-for="(item,key) in tierOptions" :key="key" :value="key">{{item.label}}</option></select></template>
        <template #createdAt="{row}">{{formatTime(row.createdAt)}}</template><template #lastActiveAt="{row}">{{formatTime(row.lastActiveAt)}}</template>
        <template #controls="{row}"><div class="admin-filters"><button type="button" @click="go('users',row.id)">查看详情</button><button type="button" :disabled="mutation" @click="updateUser(row,'disabled',!row.disabled)">{{row.disabled?'启用':'禁用'}}</button></div></template>
      </AdminTable>

      <template v-if="userId">
        <div class="admin-filters"><button type="button" @click="go('users')">返回用户列表</button><span v-if="user">{{roleLabel[user.role]}} · {{tierName(user.tier)}} · {{user.disabled?'已禁用':'已启用'}}</span></div>
        <nav class="admin-tabs" aria-label="用户详情"><button v-for="(label,key) in userTabs" :key="key" :aria-pressed="userTab===key" @click="setTab(key)">{{label}}</button></nav>
        <template v-if="userTab==='profile'&&data">
          <dl v-if="data.profile" class="admin-kv"><template v-for="(value,key) in data.profile" :key="key"><dt>{{profileLabels[key]||key}}</dt><dd>{{value??'—'}}</dd></template></dl>
          <div v-else class="admin-filters"><p>该用户尚未同步档案。可选择账号核对。</p><button @click="go('users')">返回用户列表</button></div><p v-if="data.preferences">偏好：{{data.preferences}}</p><p v-if="data.flags.length">备注标记：{{data.flags.join('、')}}</p>
        </template>
        <template v-if="userTab==='records'">
          <label>按月筛选 <input v-model="month" type="month" @change="page=1" /></label>
          <AdminTable v-if="data" :columns="recordCols" :rows="tableRows">
            <template #entries="{row}"><ul v-if="row.entries?.length"><li v-for="(item,index) in row.entries" :key="item.id||index">{{item.name||item.foodId}} · {{item.grams}} 克 · {{mealLabels[item.meal]||item.meal||'未分类'}} · {{sourceLabels[item.source]||item.source||'未标明来源'}} <small v-if="item.updatedAt||item.createdAt"> · {{formatTime(item.updatedAt||item.createdAt)}}</small></li></ul><dl v-else-if="row.foods" class="admin-kv"><template v-for="(amount,food) in row.foods" :key="food"><dt>{{food}}</dt><dd>{{amount}} 克</dd></template></dl><span v-else>—</span></template>
            <template #updatedAt="{row}">{{formatTime(row.updatedAt||row.savedAt||row.createdAt)}}</template>
          </AdminTable>
        </template>
        <template v-if="userTab==='chats'&&data">
          <div v-if="!tableRows.length" class="admin-filters"><p>该用户尚未同步对话。可查看其他账号。</p><button @click="go('users')">返回用户列表</button></div>
          <details v-for="thread in tableRows" :key="thread.id" class="admin-panel"><summary>{{formatTime(thread.createdAt)}} · {{thread.messages?.length||0}} 条消息</summary><div v-for="message in thread.messages" :key="message.id" class="admin-message"><small>{{message.role==='user'?'用户':'维衡 AI'}} · {{formatTime(message.createdAt)}}</small><p>{{message.content}}</p></div></details>
        </template>
        <template v-if="userTab==='photos'&&data">
          <div v-if="!tableRows.length" class="admin-filters"><p>该用户尚未同步照片。可查看项目实测样本。</p><a href="/docs/PHOTO_EVALUATION.md">查看照片实测</a></div>
          <div class="admin-photos"><button v-for="row in tableRows" :key="row.kind+row.id" @click="showDetail(photoPath(row),row.name||'照片',{kind:row.kind})"><img :src="photoThumbnail(row)" alt="" loading="lazy" /><span>{{row.name||'照片'}}</span><small>{{row.date||formatTime(row.createdAt)}}</small></button></div>
        </template>
        <template v-if="userTab==='usage'&&data">
          <p>当前余额 <strong>{{data.credits.balance}} 分</strong></p>
          <h2>最近积分流水</h2>
          <AdminTable :columns="ledgerCols.filter(column=>column.key!=='email')" :rows="data.credits.ledger"><template #at="{row}">{{formatTime(row.at)}}</template><template #reason="{row}">{{CREDIT_REASONS[row.reason]||row.reason}}</template><template #delta="{row}">{{row.delta>0?'+':''}}{{row.delta}}</template></AdminTable>
          <h2>账号审计</h2>
          <AdminTable :columns="auditCols" :rows="tableRows"><template #at="{row}">{{formatTime(row.at)}}</template><template #action="{row}">{{actionLabels[row.action]||row.action}}</template><template #actorEmail="{row}">{{row.actorEmail||row.actorId}}</template></AdminTable>
        </template>
      </template>

      <template v-if="active==='agent'">
        <nav class="admin-tabs" aria-label="运行记录"><button :aria-pressed="!subTab" @click="setSub('')">Agent 运行</button><button :aria-pressed="subTab==='ai-usage'" @click="setSub('ai-usage')">AI 请求</button></nav>
        <template v-if="!subTab">
          <div v-if="data?.stats" class="admin-metrics"><div><small>总运行</small><strong>{{data.stats.total}}</strong></div><div><small>成功率</small><strong>{{percent(data.stats.successes,data.stats.total)}}</strong></div><div><small>平均耗时</small><strong>{{data.stats.averageMs==null?'—':Math.round(data.stats.averageMs)+' ms'}}</strong></div><div><small>修复触发率</small><strong>{{percent(data.stats.repaired,data.stats.total)}}</strong></div></div>
          <select v-model="status" aria-label="运行结果筛选" @change="page=1"><option value="">全部结果</option><option value="success">成功</option><option value="failure">失败</option><option value="repaired">有修复</option></select>
          <AdminTable v-if="data" :columns="agentCols" :rows="tableRows">
            <template #empty><span>{{data.stats?.total?'当前筛选没有匹配的 Agent 运行。':'还没有 Agent 运行。'}}</span><button v-if="data.stats?.total" @click="clearFilters">清除筛选并刷新</button><button v-else @click="$emit('navigate','mealplan')">去膳食方案生成</button></template>
            <template #at="{row}">{{formatTime(row.at)}}</template><template #durationMs="{row}">{{row.durationMs}} ms</template><template #success="{row}">{{row.success?'成功':'失败'}}</template>
            <template #controls="{row}"><button @click="showDetail('agent/'+row.id,'Agent 运行明细')">查看</button></template>
          </AdminTable>
        </template>
        <AdminTable v-else-if="data" :columns="callCols" :rows="tableRows"><template #at="{row}">{{formatTime(row.at)}}</template><template #success="{row}">{{row.success?'成功':'失败'}}</template></AdminTable>
      </template>

      <template v-if="active==='rag'">
        <nav class="admin-tabs" aria-label="评估中心"><button :aria-pressed="!subTab" @click="setSub('')">RAG 报告</button><button :aria-pressed="subTab==='ab'" @click="setSub('ab')">对照实验</button><button :aria-pressed="subTab==='mcp'" @click="setSub('mcp')">MCP 实测</button></nav>
        <template v-if="data&&subTab!=='mcp'">
          <div class="admin-filters"><button :disabled="mutation||data.state?.status==='running'" @click="run(path)">立即运行</button><span>{{data.state?.status==='running'?'正在生成…':data.state?.status==='failed'?'上次运行失败':data.available?formatTime(data.generatedAt):'未生成'}}</span></div>
          <p v-if="data.kind">{{data.kind}}</p>
          <section v-if="subTab==='ab'&&data.available" class="admin-panel">
            <h2>有无检索证据 · 同题实测</h2>
            <p>{{data.conclusion||'未生成真实模型对照'}}</p>
            <p v-if="data.live?.completePairs">模型 {{data.live.model}} · 完整配对 {{data.live.completePairs}} / {{data.live.plannedPairs}} · {{formatTime(data.live.generatedAt)}}</p>
            <a href="/docs/AB_EVALUATION.md">查看完整对照报告</a>
          </section>
          <div v-if="data.metrics" class="admin-metrics"><div v-for="(value,key) in data.metrics" :key="key"><small>{{metricLabels[key]||key}}</small><strong v-if="typeof value!=='object'">{{value??'—'}}</strong><dl v-else class="admin-kv"><template v-for="(score,metric) in value" :key="metric"><dt>{{metricLabels[metric]||metric}}</dt><dd>{{score==null?'—':(score*100).toFixed(1)+'%'}}</dd></template></dl></div></div>
          <AdminTable v-if="data.available" :columns="subTab==='ab'?abCols:evaluationCols" :rows="tableRows" />
        </template>
        <template v-if="data&&subTab==='mcp'">
          <div v-if="!tools.length" class="admin-filters"><p>当前没有可调用的 MCP 工具。</p><button @click="go('system')">去系统页自检</button></div>
          <form v-for="tool in tools" :key="tool.name" class="admin-panel" @submit.prevent="invoke(tool)">
            <h2>{{tool.name}}</h2><p>{{tool.description}}</p>
            <div class="admin-filters"><label v-for="(schema,field) in tool.inputSchema.properties" :key="field">{{field}}<textarea v-if="schema.type==='array'||schema.type==='object'" :required="tool.inputSchema.required.includes(field)" :placeholder="schema.type==='array'?'JSON 数组':'JSON 对象'" :value="toolValues[tool.name]?.[field]||''" @input="setToolField(tool.name,field,$event.target.value)" /><input v-else :type="schema.type==='integer'?'number':'text'" :required="tool.inputSchema.required.includes(field)" :value="toolValues[tool.name]?.[field]||''" @input="setToolField(tool.name,field,$event.target.value)" /></label><button :disabled="mutation">调用</button></div>
          </form>
          <pre v-if="toolOutput" class="admin-json"><span v-for="({part,kind},index) in jsonParts" :key="index" :class="'json-'+kind">{{part}}</span></pre>
        </template>
      </template>

      <template v-if="active==='membership'">
        <nav class="admin-tabs" aria-label="会员积分管理"><button :aria-pressed="!subTab" @click="setSub('')">会员积分余额</button><button :aria-pressed="!!subTab" @click="setSub('membership/ledger')">积分流水查询</button></nav>
        <template v-if="data&&!subTab">
          <div class="admin-metrics"><div><small>今日领取账号与游客 · 北京时间</small><strong>{{data.claimedToday}}</strong></div><div><small>本月发放积分</small><strong>{{data.monthlyIssued}}</strong></div></div>
          <h2>档位权益与人数</h2><AdminTable :columns="cols(['label','档位'],['dailyClaim','每日领取'],['monthlyGrant','每月发放'],['total','账号数'])" :rows="tierRows" />
          <h2>账号积分余额</h2>
          <AdminTable :columns="useCols" :rows="tableRows"><template #tier="{row}">{{tierName(row.tier)}}</template><template #controls="{row}"><button @click="go('users',row.id);setTab('usage')">查看积分与审计</button></template></AdminTable>
          <button @click="go('audit');action='user-tier'">查看档位变更记录</button>
        </template>
        <template v-if="subTab">
          <select v-model="direction" aria-label="流水类型" @change="page=1"><option value="">全部流水</option><option value="grants">积分发放</option><option value="spend">积分消耗</option><option value="refund">失败退回</option><option value="topup">微信充值</option></select>
          <AdminTable v-if="data" :columns="ledgerCols" :rows="tableRows"><template #at="{row}">{{formatTime(row.at)}}</template><template #reason="{row}">{{CREDIT_REASONS[row.reason]||row.reason}}</template><template #delta="{row}">{{row.delta>0?'+':''}}{{row.delta}}</template></AdminTable>
        </template>
      </template>

      <template v-if="active==='foods'">
        <nav class="admin-tabs" aria-label="内容数据"><button :aria-pressed="!subTab" @click="setSub('')">食物目录</button><button :aria-pressed="subTab==='evidence'" @click="setSub('evidence')">证据库</button></nav>
        <div class="admin-filters"><input v-model="q" placeholder="搜索" aria-label="搜索内容" /><select v-if="!subTab&&data" v-model="group" aria-label="食物分类" @change="page=1"><option value="">全部分类</option><option v-for="item in data.groups" :key="item.id" :value="item.id">{{item.label}}（{{item.total}}）</option></select></div>
        <template v-if="data&&!subTab"><p>目录版本 {{data.version}} · 匹配 {{data.total}} 条</p><AdminTable :columns="foodCols" :rows="tableRows"><template #source="{row}">{{row.source?.name||'未标注'}}</template><template #controls="{row}"><button @click="showDetail('foods/'+encodeURIComponent(row.id),row.name)">查看完整数据</button></template></AdminTable></template>
        <template v-if="data&&subTab==='evidence'"><div v-if="!tableRows.length" class="admin-filters"><p>未找到匹配证据，可清除关键词后重试。</p><button @click="clearFilters">查看全部证据</button></div><details v-for="item in tableRows" :key="item.id" class="admin-panel"><summary>{{item.title}}</summary><p>{{item.summary}}</p><p>适用范围：{{item.scope}}</p><a v-if="item.reference?.url" :href="item.reference.url" target="_blank" rel="noopener noreferrer">{{item.reference.title}} · {{item.reference.version}}</a></details></template>
      </template>

      <template v-if="active==='audit'">
        <select v-model="action" aria-label="审计动作筛选" @change="page=1"><option value="">所有动作</option><option value="user-view">查看个人数据</option><option value="user-tier">切换档位</option><option value="user-disable">禁用账号</option><option value="user-enable">启用账号</option><option value="evaluation">运行评估</option><option value="mcp-">MCP 操作</option><option value="backup-">备份</option></select>
        <AdminTable v-if="data" :columns="auditCols" :rows="tableRows"><template #at="{row}">{{formatTime(row.at)}}</template><template #action="{row}">{{actionLabels[row.action]||row.action}}</template><template #actorEmail="{row}">{{row.actorEmail||row.actorId}}</template><template #targetEmail="{row}">{{row.targetEmail||row.targetId||'—'}}</template></AdminTable>
      </template>

      <template v-if="active==='system'&&data">
        <section class="admin-panel"><h2>环境状态</h2><dl class="admin-kv"><dt>模型密钥</dt><dd>{{data.checks.modelConfigured?'已配置':'未配置'}}</dd><dt>SMTP</dt><dd>{{data.checks.smtpConfigured?'已配置':'未配置'}}</dd><dt>评委演示账号</dt><dd>{{data.checks.judgeAccountEnabled?'已启用':'未启用'}}</dd></dl></section>
        <section class="admin-panel"><div class="admin-heading"><h2>一键自检</h2><button :disabled="mutation" @click="runSelfcheck">运行自检</button></div>
          <p v-if="!checkResult">检查报告、模型配置、证据记录和备份能力。</p>
          <template v-else><p role="status">检查时间 {{formatTime(checkResult.checkedAt)}}</p>
            <AdminTable :columns="cols(['label','检查项'],['status','状态'],['detail','结果'],['advice','建议'])" :rows="checkResult.checks" />
          </template>
        </section>
        <h2>数据文件</h2><AdminTable :columns="fileCols" :rows="data.files"><template #bytes="{row}">{{formatSize(row.bytes)}}</template></AdminTable>
        <p>备份包含业务数据的 SQLite 快照和服务端存储的照片，可用于核查。不含登录凭据。</p><button :disabled="mutation" @click="downloadBackup">下载数据备份 ZIP</button>
      </template>

      <div v-if="data?.total>0&&!(active==='overview')" class="admin-pagination"><button :disabled="page<=1||busy" @click="page--">上一页</button><span>第 {{page}} / {{lastPage}} 页 · {{data.total}} 条</span><button :disabled="page>=lastPage||busy" @click="page++">下一页</button></div>
      <section v-if="opened" class="admin-panel" aria-label="详细内容"><div class="admin-heading"><h2>{{opened.title}}</h2><button @click="closeDetail">关闭明细</button></div><p v-if="detailsBusy">正在加载…</p><p v-if="detailError" role="alert" class="admin-error">{{detailError}}</p>
        <template v-if="opened.value?.dataUrl"><img class="admin-photo-large" :alt="opened.title" :src="opened.value.dataUrl" /><h3>识别与录入</h3><pre v-if="opened.value.recognition||opened.value.recordedEntries?.length" class="admin-json">{{json({识别结果:opened.value.recognition,已记录食物:opened.value.recordedEntries})}}</pre><div v-else class="admin-filters"><p>没有匹配的已保存识别结果。</p><button @click="closeDetail">返回照片列表</button></div></template>
        <pre v-else-if="opened.value" class="admin-json">{{json(opened.value)}}</pre>
      </section>
    </div>
  </section>
</template>

<style scoped>
.admin-shell{display:grid;grid-template-columns:208px minmax(0,1fr);min-height:100dvh;color:var(--vb-ink);background:var(--vb-surface)}
.admin-nav{display:flex;flex-direction:column;gap:18px;padding:22px 14px;border-right:1px solid var(--vb-line);background:var(--vb-accent-soft)}
.admin-nav nav{display:grid;gap:4px}
.admin-nav button,.admin-tabs button{justify-content:flex-start;text-align:left}
button,select,input,textarea{border:1px solid var(--vb-line);border-radius:6px;padding:7px 10px;color:var(--vb-ink);background:var(--vb-surface);font:inherit}
button{cursor:pointer;width:fit-content;max-width:100%}
button:disabled{cursor:default;opacity:.55}
button[aria-current],button[aria-pressed="true"]{color:var(--vb-accent);font-weight:700;outline:1px solid var(--vb-accent)}
.admin-content{display:grid;min-width:0;align-content:start;gap:14px;padding:22px 24px 32px}
.admin-crumb,.admin-legend,small{color:var(--vb-muted);font-size:12px}
.admin-heading,.admin-filters,.admin-tabs,.admin-pagination{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.admin-heading{justify-content:space-between}
h1,h2,h3,p,dl{margin:0}
h1{font-size:clamp(21px,3vw,32px);overflow-wrap:anywhere}
h2{font-size:17px} h3{font-size:15px}
.admin-panel{border:1px solid var(--vb-line);border-radius:8px;padding:14px;min-width:0;display:grid;gap:10px}
details.admin-panel:not([open]) > :not(summary){display:none}
summary{cursor:pointer}
.admin-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:8px}
.admin-metrics>div{padding:12px;border:1px solid var(--vb-line);border-radius:8px}
.admin-metrics strong{display:block;font-size:24px;margin-top:4px}
.admin-kv{display:grid;grid-template-columns:minmax(72px,auto) minmax(0,1fr);gap:5px 12px;width:fit-content;max-width:100%;font-size:13px;overflow-wrap:anywhere}
dt{color:var(--vb-muted)} dd{margin:0}
.admin-trend-scroll{overflow:auto}.admin-trend{display:grid;grid-template-columns:repeat(14,1fr);min-width:530px;gap:5px;text-align:center}
.admin-bars{height:88px;display:flex;align-items:end;justify-content:center;gap:3px;border-bottom:1px solid var(--vb-line)}
.admin-bars i{display:block;width:9px;background:var(--vb-accent);border-radius:3px 3px 0 0}
.admin-bars i+i{background:#87b8a4}.admin-legend{display:flex;gap:16px}.admin-legend span::before{content:'';display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--vb-accent);margin-right:5px}.admin-legend span+span::before{background:#87b8a4}
.admin-error{color:var(--vb-danger)}.admin-message{padding:8px 0;border-top:1px solid var(--vb-line)}.admin-message p{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:2px}
.admin-photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(134px,1fr));gap:8px}
.admin-photos button{display:grid;width:100%;gap:5px;overflow-wrap:anywhere;text-align:left}
.admin-photos img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:4px}.admin-photo-large{width:auto;max-width:100%;max-height:75vh}
.admin-json{white-space:pre-wrap;overflow-wrap:anywhere;max-height:450px;overflow:auto;padding:10px;background:var(--vb-accent-soft);color:var(--vb-accent);border-radius:6px;font-size:12px}
.json-plain{color:var(--vb-muted)} .json-string{color:var(--vb-ink)} .json-scalar{color:var(--vb-accent);font-weight:700}
.admin-filters label{display:grid;gap:4px;font-size:13px}
ul{margin:0;padding-inline-start:17px}
@media(max-width:760px){.admin-shell{grid-template-columns:minmax(0,1fr)}.admin-nav{border-right:0;border-bottom:1px solid var(--vb-line);padding:12px;gap:9px}.admin-nav nav{display:flex;flex-wrap:wrap}.admin-content{padding:14px}.admin-trend{min-width:500px}}
</style>

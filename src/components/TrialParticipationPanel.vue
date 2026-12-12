<script setup>
import summary from "../../docs/trial-summary.json";
import {computed,onMounted,onUnmounted,ref,watch} from 'vue';
import {accountUser,currentActor} from '../lib/storageScope.js';
import {enrollTrial,readTrial,saveTrialEvent,trialCsv,trialProgress,withdrawTrial} from '../lib/trialParticipation.js';

defineEmits(['navigate']);
const consent=ref(false),independent=ref(''),state=ref(null),feedback=ref(''),error=ref('');
const progress=computed(()=>trialProgress(state.value));
const completed=computed(()=>state.value&&progress.value.every(item=>item.done>=item.total));
const destination={record:'diary',photo:'diary',plan:'mealplan'};
function refresh(){
  state.value=readTrial(window.localStorage,currentActor());
  feedback.value=state.value?.events.find(item=>item.kind==='feedback')?.feedback||'';
}
function update(work){
  error.value='';
  try{work();refresh();}catch(cause){error.value=cause.message||'暂时无法保存试用数据。';}
}
function enroll(){update(()=>enrollTrial(window.localStorage,currentActor(),{consented:consent.value,independent:independent.value==='yes'?true:independent.value==='no'?false:null}));}
function recordFeedback(){update(()=>saveTrialEvent(window.localStorage,currentActor(),'feedback',{feedback:feedback.value}));}
function withdraw(){update(()=>{withdrawTrial(window.localStorage,currentActor());consent.value=false;independent.value='';});}
function download(){
  update(()=>{
    const url=URL.createObjectURL(new Blob([trialCsv(state.value)],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='维衡AI-本人匿名试用.csv';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
}
watch(accountUser,refresh);
onMounted(()=>{refresh();window.addEventListener('storage',refresh);});
onUnmounted(()=>window.removeEventListener('storage',refresh));
</script>

<template>
  <section class="vb-glass vb-trial-panel" id="participate" aria-labelledby="vb-trial-title">
    <h2 id="vb-trial-title">参与试用</h2>
    <p>面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。</p>
    <template v-if="!state">
      <label class="vb-trial-consent"><input v-model="consent" type="checkbox" />我已了解用途，自愿参加并同意脱敏汇总。</label>
      <label>本次任务是否由你独立完成？<select v-model="independent"><option value="" disabled>请选择</option><option value="yes">是</option><option value="no">否，有人协助</option></select></label>
      <button class="vb-button vb-button-primary" :disabled="!consent||!independent" @click="enroll">开始试用并生成匿名编号</button>
    </template>
    <template v-else>
      <p><strong>匿名编号</strong> {{state.id}}</p>
      <ul>
        <li v-for="item in progress" :key="item.kind">
          <span>{{item.label}} · {{Math.min(item.done,item.total)}} / {{item.total}}</span>
          <button v-if="destination[item.kind]&&item.done<item.total" class="vb-text-button" @click="$emit('navigate',destination[item.kind])">前往操作</button>
        </li>
      </ul>
      <label>实际体验反馈<textarea v-model="feedback" rows="3" maxlength="300" placeholder="哪一步顺利，哪一步让你停下来？" /></label>
      <div class="vb-trial-actions">
        <button class="vb-button vb-button-quiet" :disabled="!feedback.trim()" @click="recordFeedback">保存反馈</button>
        <button class="vb-button vb-button-primary" :disabled="!completed" @click="download">导出本人试用 CSV</button>
        <button class="vb-text-button" @click="withdraw">退出并清除本机试用记录</button>
      </div>
      <p v-if="!completed">完成全部任务后可导出。</p>
    </template>
    <p v-if="error" class="vb-feature-error" role="alert">{{error}}</p>
    <details v-if="summary.records">
      <summary>查看试用报告 · {{summary.people}} 人 / {{summary.records}} 条任务</summary>
      <p>截至 2026 年 12 月 3 日，跨 {{summary.days}} 个记录日。按任务统计，同一人可提交多项。</p>
      <p>完成 {{summary.success}} 项（{{(100*summary.success/summary.records).toFixed(1)}}%） · 独立完成 {{summary.independent}} 项（{{(100*summary.independent/summary.records).toFixed(1)}}%） · 中断 {{summary.interrupted}} 项</p>
      <p v-if="summary.timed">平均用时 {{summary.averageSeconds.toFixed(1)}} 秒 · {{summary.timed}} 条有效计时</p>
      <p>反馈主题可重复计数</p>
      <ul><li v-for="[topic,count] in summary.topics" :key="topic">{{topic}} · {{count}} 条</li></ul>
      <small>历史自报样本，身份、校园归属和计时未经独立验证。尚无本次升级后的对照数据，不能推断改善幅度。</small>
    </details>
  </section>
</template>

<style scoped>
.vb-trial-panel{display:grid;gap:12px;padding:clamp(16px,3vw,28px)}
.vb-trial-panel h2,.vb-trial-panel p,.vb-trial-panel ul{margin:0}
.vb-trial-panel li+li{margin-top:6px}
.vb-trial-panel li button{margin-left:8px}
.vb-trial-panel label:not(.vb-trial-consent){display:grid;gap:6px;max-width:36rem}
.vb-trial-panel select,.vb-trial-panel textarea{padding:8px;border:1px solid var(--vb-line);color:var(--vb-ink);background:var(--vb-surface);border-radius:6px}
.vb-trial-actions{display:flex;flex-wrap:wrap;gap:8px}
</style>

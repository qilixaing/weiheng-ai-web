<script setup>
import {computed,ref,watch} from 'vue';
import AppIcon from './AppIcon.vue';
const props=defineProps({
 title:{type:String,default:'AI 决策过程'},steps:{type:Array,required:true},
 hideStatus:Boolean,busy:Boolean,blocked:Boolean,edited:Boolean,warning:Boolean,version:String
});
const open=ref(false);
watch(()=>props.busy,running=>{if(running)open.value=false;});
const status=computed(()=>props.busy?'进行中':props.blocked?'未完成':props.edited?'原方案':props.warning?'需核对':'已完成');
const failed=step=>step.failed || step.resultSummary?.startsWith('未通过');
</script>
<template>
 <section class="decision-flow" :class="{'needs-attention':blocked||warning}">
  <button type="button" class="flow-toggle" :aria-expanded="open" @click="open=!open">
   <AppIcon name="list" :size="17" /><strong>{{ title }}</strong>
   <span v-if="!hideStatus" class="flow-state" role="status"><span v-if="busy" class="vb-loading-ring" />{{ status }}<template v-if="steps.length"> · {{ steps.length }} 步</template></span>
   <AppIcon name="chevron" :size="15" />
  </button>
  <div v-if="open" class="flow-body">
   <ol>
    <li v-for="(step,index) in steps" :key="index" :class="{'is-failed':failed(step)}">
     <span class="flow-mark" aria-hidden="true">{{ index+1 }}</span>
     <div><strong>{{ step.label }}</strong>
      <p v-if="step.resultSummary">{{ step.resultSummary }}</p>
      <code v-if="step.tool">{{ step.tool }}<template v-if="step.inputSummary"> · {{ step.inputSummary }}</template></code>
     </div>
    </li>
   </ol>
   <p v-if="busy">等待下一步结果…</p>
   <slot />
   <p v-if="version" class="flow-version">{{ version }}</p>
  </div>
 </section>
</template>
<style scoped>
.decision-flow{color:var(--vb-ink);border:1px solid var(--vb-line);background:var(--vb-accent-soft);border-radius:17px;min-width:0;overflow-wrap:anywhere}
.vb-app .decision-flow button.flow-toggle{display:flex;align-items:center;gap:9px;min-height:48px;width:100%;padding:10px 15px;background:none;border:0;box-shadow:none;cursor:pointer;color:var(--vb-accent);font:inherit;font-size:14px;text-align:left;border-radius:16px}
.flow-toggle>strong{margin-right:auto}
.flow-toggle:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
.flow-toggle:hover strong{text-decoration:underline;text-underline-offset:4px}
.flow-toggle :last-child:is(svg){transition:transform .18s}
.flow-toggle[aria-expanded=true]>svg:last-child{transform:rotate(90deg)}
.flow-state{margin-left:auto;display:flex;align-items:center;gap:6px;color:var(--vb-muted);font-size:13px;white-space:nowrap}
.needs-attention .flow-state,.is-failed p{color:var(--vb-danger)}
.flow-body{border-top:1px solid var(--vb-line);padding:14px 16px;font-size:14px;line-height:1.6}
ol{margin:0;padding:0;list-style:none}
li{display:flex;gap:12px;position:relative}
li+li{margin-top:15px}
li:not(:last-child)::before{content:'';position:absolute;left:11px;top:27px;bottom:-12px;width:1px;background:var(--vb-line)}
li>div{min-width:0}
.flow-mark{flex:0 0 23px;height:23px;border-radius:50%;background:var(--vb-accent-soft);text-align:center;font-size:13px;line-height:23px;color:var(--vb-accent);font-weight:600}
p,code{margin:2px 0 0;color:var(--vb-muted);font-size:13px}
code{display:block;font-family:ui-monospace,monospace}
.flow-version{margin-top:14px}
@media(max-width:480px){.vb-app .decision-flow button.flow-toggle{gap:6px;padding-inline:10px}.flow-body{padding:12px}.flow-state{font-size:12px}}
@media(prefers-reduced-motion:reduce){.flow-toggle>svg{transition:none}}
</style>

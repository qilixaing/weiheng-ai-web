<script setup>
import {onBeforeUnmount,onMounted,ref} from 'vue';
import {formatMembershipPrice as currency} from '../lib/membershipRules.js';
defineProps({guest:Boolean});
const emit=defineEmits(['credited','availability','mode']);
const demo=ref(false);
const demoLabel='演示支付·本地模拟·不真实扣款';
const options=ref([]),selected=ref(''),order=ref(null),busy=ref(false),checking=ref(false),error=ref('');
let poll=0,alive=true;
async function read(path='',body){
  const response=await fetch('/api/membership/recharge'+path,{cache:'no-store',...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  const value=await response.json();
  if(!response.ok)throw Error(value.error||'微信扫码服务暂不可用。');
  return value;
}
const dateTime=at=>new Date(at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'});
const waiting=()=>['creating','pending'].includes(order.value?.status);
function schedule(){
  clearTimeout(poll);
  if(!demo.value&&alive&&waiting())poll=setTimeout(check,2500);
}
async function check(){
  if(!order.value?.id||checking.value||busy.value)return;
  const id=order.value.id;
  checking.value=true;
  try{
    const result=await read('/'+id);
    if(!alive||order.value?.id!==id)return;
    error.value='';
    order.value={...order.value,...result};
    if(result.status==='paid')emit('credited');
  }catch{if(alive&&order.value?.id===id)error.value='暂时无法确认到账状态，请重试查询。';}
  finally{checking.value=false;schedule();}
}
async function create(){
  if(busy.value||!selected.value)return;
  busy.value=true;error.value='';clearTimeout(poll);
  try{
    order.value=await read('',{packageId:selected.value});
    if(order.value.status==='paid')emit('credited');
    schedule();
  }
  catch(cause){error.value=cause.message;}
  finally{busy.value=false;}
}
async function simulate(){
  if(busy.value||!order.value?.id)return;
  busy.value=true;error.value='';
  try{order.value={...order.value,...await read('/'+order.value.id+'/simulate',{})};emit('credited');}
  catch(cause){error.value=cause.message;}
  finally{busy.value=false;}
}
onMounted(async()=>{
  try{
    const info=await read();
    if(!alive)return;
    options.value=info.packages;
    demo.value=info.demo===true;
    emit('mode',demo.value?'demo':'production');
    emit('availability',!!info.available);
  }catch{/* Keep recharge hidden when configuration cannot be confirmed. */}
});
onBeforeUnmount(()=>{alive=false;clearTimeout(poll);});
</script>

<template>
  <section v-if="!guest&&options.length" class="vb-glass vb-wechat-recharge" aria-labelledby="wechat-recharge-title">
    <p v-if="demo" class="vb-demo-banner" role="status">{{demoLabel}}</p>
    <h2 id="wechat-recharge-title">{{demo?'演示开通会员':'微信扫码开通会员'}}</h2>
    <p v-if="demo">{{demoLabel}}。下单后可点击本地模拟确认，验证回调、到账和升档。</p>
    <p v-else>微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。</p>
    <form @submit.prevent="create">
      <label>选择会员档位
        <select v-model="selected" required :disabled="busy"><option value="" disabled>请选择</option><option v-for="item in options" :key="item.id" :value="item.id">{{item.label}} · {{currency(item.fen)}}</option></select>
      </label>
      <button class="vb-button vb-button-primary" :disabled="busy||!selected">{{demo?'创建演示订单':'生成微信付款码'}}</button>
    </form>
    <p v-if="error" class="vb-feature-error" role="alert">{{error}}</p>
    <div v-if="order" aria-live="polite">
      <p v-if="demo" class="vb-demo-banner">{{demoLabel}} · {{order.status==='paid'?'演示已完成':'演示订单'}}</p>
      <p v-if="order.status==='paid'&&order.startsAt">{{demo?'演示回调已验证，会员时段为':'已支付，会员时段为'}} {{dateTime(order.startsAt)}} 至 {{dateTime(order.endsAt)}}（北京时间）。</p>
      <p v-else-if="order.status==='closed'">该付款单已关闭，可以重新生成。</p>
      <template v-else-if="order.status==='expired'"><p>付款码已过期。如果刚付过款，请先查询支付状态。</p><button type="button" class="vb-text-button" :disabled="busy||checking" @click="check">查询支付状态</button></template>
      <template v-else-if="waiting()&&demo"><p>{{demoLabel}} · 展示金额 {{currency(order.fen)}}。</p><button type="button" class="vb-button vb-button-primary" :disabled="busy" @click="simulate">本地模拟确认 · 不真实扣款</button></template>
      <template v-else-if="waiting()"><p>请用微信扫一扫，确认金额 {{currency(order.fen)}}。支付确认后会显示会员有效期。</p><img v-if="order.qr" :src="order.qr" width="240" height="240" alt="微信官方扫码付款码" /><button type="button" class="vb-text-button" :disabled="busy||checking" @click="check">刷新支付状态</button></template>
    </div>
  </section>
</template>

<style scoped>
.vb-wechat-recharge{min-width:0;overflow-wrap:anywhere;padding:20px 24px;display:grid;gap:12px}.vb-wechat-recharge h2,.vb-wechat-recharge p{margin:0}
.vb-demo-banner{position:sticky;top:0;z-index:2;padding:12px;border:1px solid var(--vb-accent);background:var(--vb-accent-soft);color:var(--vb-ink);font-weight:650}
.vb-wechat-recharge form{display:flex;flex-wrap:wrap;gap:10px;align-items:end}.vb-wechat-recharge label{display:grid;gap:6px;min-width:0;max-width:100%}
.vb-wechat-recharge select{max-width:100%;min-width:0;background:var(--vb-surface);color:var(--vb-ink);border:1px solid var(--vb-line);border-radius:6px;padding:8px}
.vb-wechat-recharge img{display:block;max-width:100%;height:auto;margin:8px 0}
</style>

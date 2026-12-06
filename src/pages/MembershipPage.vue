<script setup>
import {computed,onMounted,ref} from 'vue';
import {changeCredits,creditState,refreshCredits} from '../lib/creditClient';
import {ANNUAL_PRICE_PERCENT,GUEST_DAILY_CREDITS,CREDIT_COSTS,CREDIT_FEATURES,CREDIT_REASONS,MEMBERSHIP_PRODUCTS,MEMBER_TIERS,formatMembershipPrice} from '../lib/membershipRules.js';
import WechatCreditRecharge from '../components/WechatCreditRecharge.vue';

const state=ref(null),busy=ref(false),error=ref(''),message=ref('');
const rechargeAvailable=ref(false),paymentMode=ref('production');
const selectedTier=ref('');
const highlightedTier=computed(()=>selectedTier.value||state.value?.tier||'basic');
const balance=computed(()=>creditState.value?.balance);
const time=value=>new Date(value).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'});
const points=value=>Number(value).toLocaleString('zh-CN');
async function update(task) {
  busy.value=true;error.value='';message.value='';
  try {state.value=await task();}
  catch(cause){error.value=cause.message||'积分信息暂不可用。';}
  finally{busy.value=false;}
}
const refresh=()=>update(()=>refreshCredits(true));
function claim(){
  return update(async()=>{
    const result=await changeCredits('/claim');
    message.value=result.ok?'今日积分已到账。':result.reason==='already'?'今日积分已领取。':'当前档位按月发放积分。';
    return result;
  });
}
function claimJudgeDemo(){
  return update(async()=>{
    const result=await changeCredits('/judge-demo');
    message.value=result.ok?'评委演示积分已到账。':'本月评委演示积分已领取。';
    return result;
  });
}
const switchTier=tier=>update(()=>changeCredits('/demo-tier',{tier}));
onMounted(refresh);
</script>

<template>
  <section class="vb-membership-page">
    <header class="vb-section-heading"><div><p v-if="!rechargeAvailable" class="vb-eyebrow">微信支付暂未开放</p><h1>会员与积分</h1><p>记录、查看、编辑和食物浏览永久免费。已到账积分可累计。</p></div><button class="vb-button vb-button-soft" :disabled="busy" @click="refresh">刷新积分</button></header>
    <p v-if="error" class="vb-feature-error" role="alert">{{error}}</p>
    <p v-if="message" role="status">{{message}}</p>
    <section v-if="state" class="vb-glass vb-membership-current" aria-label="当前积分">
      <div><p>{{state.label}} · 当前积分</p><strong class="vb-credit-balance">{{points(balance??state.balance)}}</strong><span> 分</span>
      <p v-if="state.guest">游客积分绑定当前浏览器，登录账号可以长期保留账号积分。</p></div>
      <div v-if="state.dailyClaim"><button class="vb-button vb-button-primary" :disabled="busy||!state.todayClaimable" @click="claim">{{state.todayClaimable?'领取今日积分':'明日可领'}}</button><p>每天可领 {{state.dailyClaim}} 分，按北京时间计算。当天未领不补发。</p></div>
      <div v-else><p>每月自动发放 {{points(state.monthlyGrant)}} 分</p><small v-if="!state.membershipEndsAt||state.nextGrantAt<state.membershipEndsAt">下次发放 {{time(state.nextGrantAt)}}（北京时间）</small><p v-if="state.membershipEndsAt">当前会员有效至 {{time(state.membershipEndsAt)}}（北京时间）</p></div>
    </section>
    <p v-if="state" class="vb-data-note">调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。</p>
    <div v-if="state?.tier==='basic'" class="vb-data-note"><p>每日可领 {{state.dailyClaim}} 分，可用于 {{Math.floor(state.dailyClaim/CREDIT_COSTS.chat)}} 次文字问答 或 {{Math.floor(state.dailyClaim/CREDIT_COSTS.photo)}} 次照片识别<template v-if="state.dailyClaim>=CREDIT_COSTS.plan"> 或 {{Math.floor(state.dailyClaim/CREDIT_COSTS.plan)}} 次膳食方案</template><template v-else>；膳食方案需累计积分或升级</template>。{{state.todayClaimable?'今日可领取。':'今日已领取。'}}</p><p>当前余额可负担 <span v-for="(cost,kind) in CREDIT_COSTS" :key="kind" class="vb-credit-price">{{Math.floor((balance??state.balance)/cost)}} 次{{CREDIT_FEATURES[kind]}}</span>，以上次数共享同一余额。</p></div>
    <p v-if="state?.judgeDemo" class="vb-data-note"><span>评委演示积分 · 每月可领 {{points(state.judgeDemo.amount)}} 分，按北京时间计算，免费领取。</span> <button type="button" class="vb-button vb-button-soft" :disabled="busy||!state.judgeDemo.claimable" @click="claimJudgeDemo">{{state.judgeDemo.claimable?'领取评委演示积分':'本月已领'}}</button></p>
    <p class="vb-data-note"><span v-for="(cost,kind) in CREDIT_COSTS" :key="kind" class="vb-credit-price">{{CREDIT_FEATURES[kind]}} {{cost}} 分/次</span></p>
    <div class="vb-membership-grid" role="radiogroup" aria-label="选择会员档位">
      <article v-for="(tier,id) in MEMBER_TIERS" :key="id" class="vb-glass vb-tier-card" :class="{'is-selected':highlightedTier===id}">
        <input :id="'membership-tier-'+id" class="vb-tier-radio" type="radio" name="membership-tier" :value="id" :checked="highlightedTier===id" @change="selectedTier=id" />
        <h2><label :for="'membership-tier-'+id">{{tier.label}}</label></h2>
        <p v-if="tier.dailyClaim"><strong>免费</strong> · 普通用户每日领取 {{tier.dailyClaim}} 分</p>
        <p v-if="tier.dailyClaim">游客每日可免费领取 {{GUEST_DAILY_CREDITS}} 分。</p>
        <template v-else>
          <p v-for="product in MEMBERSHIP_PRODUCTS.filter(product=>product.tier===id)" :key="product.id">
            <strong>{{formatMembershipPrice(product.fen)}}</strong> / {{product.period==='year'?'年':'月'}}
            <span v-if="product.period==='year'"> · 年付 {{ANNUAL_PRICE_PERCENT/10}} 折</span>
          </p>
          <p>每月 {{points(tier.monthlyGrant)}} 积分</p><ul><li v-for="(cost,kind) in CREDIT_COSTS" :key="kind">约 {{points(Math.floor(tier.monthlyGrant/cost))}} 次{{CREDIT_FEATURES[kind]}}</li></ul>
        </template>
        <span v-if="state?.tier===id" class="vb-pill">当前档位</span>
        <button v-else-if="state?.role==='judge'" class="vb-button vb-button-soft" :disabled="busy" @click="selectedTier=id;switchTier(id)">切换演示档位</button>
      </article>
    </div>
    <p class="vb-data-note">约当次数按单价换算，实际以消耗为准。</p>
    <p v-if="state?.guestPhotos" class="vb-data-note">游客累计可免费识别 {{state.guestPhotos.limit}} 次照片，当前剩余 {{state.guestPhotos.remaining}} 次。每次包含食物、重量与缺失营养补估，不重复扣费；失败不占次数。免费次数绑定当前浏览器的游客身份，不按天重置。</p>
    <p v-if="rechargeAvailable&&state?.guest" class="vb-data-note">{{paymentMode==='demo'?'演示支付·本地模拟·不真实扣款。登录后可体验。':'登录后可扫码开通会员。'}}</p>
    <WechatCreditRecharge v-if="state" :guest="state.guest" @availability="rechargeAvailable=$event" @mode="paymentMode=$event" @credited="refresh" />
    <section v-if="state" class="vb-glass vb-credit-spending" aria-label="累计积分消耗"><h2>累计已消耗积分</h2><p class="vb-data-note">按全部流水汇总，扣除调用失败退回。</p><div><p v-for="kind in ['chat','photo','plan']" :key="kind">{{CREDIT_FEATURES[kind]}}<strong>{{points(state.spending?.[kind]??0)}} 分</strong></p></div></section>
    <section v-if="state" class="vb-glass vb-credit-history" aria-labelledby="credit-history-title">
      <h2 id="credit-history-title">积分流水</h2><p class="vb-data-note">最近 {{state.ledger.length}} 条 · 北京时间</p>
      <div v-if="state.ledger.length" class="vb-credit-table"><table><thead><tr><th>时间</th><th>事由</th><th>变动</th><th>余额</th></tr></thead><tbody><tr v-for="row in state.ledger" :key="row.id"><td>{{time(row.at)}}</td><td>{{CREDIT_REASONS[row.reason]||row.reason}}</td><td :class="{'vb-credit-plus':row.delta>0}">{{row.delta>0?'+':''}}{{points(row.delta)}}</td><td>{{points(row.balanceAfter)}}</td></tr></tbody></table></div>
      <p v-else>暂无积分流水。</p>
    </section>
  </section>
</template>
<style scoped>
.vb-membership-page{display:grid;gap:20px;min-width:0}.vb-membership-page>*{min-width:0}.vb-membership-current{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding:20px 24px;line-height:1.7}.vb-membership-current p,.vb-membership-current small{color:var(--vb-muted)}.vb-credit-balance{font-size:40px;color:var(--vb-ink);line-height:1.2}.vb-credit-price{margin-right:15px}.vb-membership-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:18px}.vb-membership-grid article,.vb-credit-history{padding:24px}.vb-membership-grid h2,.vb-credit-history h2{font-size:20px;margin:0 0 12px}.vb-membership-grid button{margin-top:12px}.vb-membership-grid ul{padding-left:18px}.vb-credit-table{overflow:auto;width:100%;max-width:100%;min-width:0}.vb-credit-table table{border-collapse:collapse;width:100%;text-align:left;min-width:360px}.vb-credit-table th,.vb-credit-table td{padding:10px;border-bottom:1px solid var(--vb-line)}.vb-credit-spending{padding:24px}.vb-credit-spending>div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}.vb-credit-spending strong{display:block;font-size:21px}.vb-credit-spending p{overflow-wrap:anywhere}
.vb-credit-plus{color:var(--vb-accent);font-weight:700}
.vb-tier-card{position:relative;border:1px solid transparent;transition:transform 200ms ease,box-shadow 200ms ease,border-color 200ms ease,background-color 200ms ease}
.vb-tier-card h2 label{cursor:pointer}
.vb-tier-card h2 label::after{content:'';position:absolute;inset:0;border-radius:inherit;z-index:1;cursor:pointer}
.vb-tier-radio{position:absolute;width:1px;height:1px;opacity:0}
.vb-tier-card button{position:relative;z-index:2}
.vb-tier-card.is-selected{border-color:#73a888;box-shadow:0 0 0 2px rgba(115,168,136,.12),0 12px 30px rgba(52,122,93,.07)}
.vb-tier-card:has(.vb-tier-radio:focus-visible){outline:3px solid var(--vb-sage);outline-offset:4px}
@media(hover:hover) and (pointer:fine){
 .vb-tier-card:hover{transform:translateY(-4px);border-color:rgba(115,168,136,.65);box-shadow:0 14px 32px rgba(52,122,93,.12);background-color:var(--vb-surface-strong)}
 .vb-tier-card.is-selected:hover{border-color:#73a888}
}
.vb-tier-card:active{transform:translateY(-1px)}
@media(prefers-reduced-motion:reduce){.vb-tier-card{transition:none}.vb-tier-card:hover,.vb-tier-card:active{transform:none}}
</style>

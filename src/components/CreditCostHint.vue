<script setup lang="ts">
import {computed,inject} from 'vue';
import {creditState,insufficientCredits,currentCreditCost,type CreditKind} from '../lib/creditClient';
const props=defineProps<{kind:CreditKind}>();
const go=inject<()=>void>('openMembership');
const short=computed(()=>insufficientCredits(props.kind));
const empty=computed(()=>creditState.value?.balance===0);
</script>
<template>
  <span class="vb-credit-hint" :class="{'is-credit-short':short||empty}">
    <span v-if="kind==='photo'&&creditState?.guest&&creditState.guestPhotos">游客免费识别剩余 {{creditState.guestPhotos.remaining}} / {{creditState.guestPhotos.limit}} 次 · 本次消耗 {{currentCreditCost(kind)}} 分</span>
    <span v-else>当前积分 {{creditState?.balance??'—'}} · 本次消耗 {{currentCreditCost(kind)}}</span>
    <span v-if="short||empty" role="status">{{empty?'当前暂无积分。':'当前积分不足以完成本次操作。'}}{{creditState?.todayClaimable?'可领取今日免费积分。':'可查看会员方案。'}}</span>
    <button v-if="(short||empty)&&go" class="vb-text-button" type="button" @click="go">前往会员中心</button>
  </span>
</template>
<style scoped>
.vb-credit-hint{display:inline-flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:12px;color:var(--vb-muted)}
.vb-credit-hint button{font-size:inherit}
</style>

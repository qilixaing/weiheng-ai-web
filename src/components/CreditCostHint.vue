<script setup lang="ts">
import {computed,inject} from 'vue';
import {creditState,insufficientCredits,currentCreditCost,type CreditKind} from '../lib/creditClient';
const props=defineProps<{kind:CreditKind}>();
const go=inject<()=>void>('openMembership');
const short=computed(()=>insufficientCredits(props.kind));
</script>
<template>
  <span class="vb-credit-hint">
    <span v-if="kind==='photo'&&creditState?.guest&&creditState.guestPhotos">游客免费识别剩余 {{creditState.guestPhotos.remaining}} / {{creditState.guestPhotos.limit}} 次 · 本次消耗 {{currentCreditCost(kind)}} 分</span>
    <span v-else>当前积分 {{creditState?.balance??'—'}} · 本次消耗 {{currentCreditCost(kind)}}</span>
    <button v-if="short&&go" class="vb-text-button" type="button" @click="go">积分不足，{{creditState?.todayClaimable?'去领取':'查看会员'}}</button>
  </span>
</template>
<style scoped>
.vb-credit-hint{display:inline-flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:12px;color:var(--vb-muted)}
.vb-credit-hint button{font-size:inherit}
</style>

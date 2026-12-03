<script setup lang="ts">
import {computed,inject} from 'vue';
import {creditState,insufficientCredits,type CreditKind} from '../lib/creditClient';
import {CREDIT_COSTS} from '../lib/membershipRules.js';
const props=defineProps<{kind:CreditKind}>();
const go=inject<()=>void>('openMembership');
const short=computed(()=>insufficientCredits(props.kind));
</script>
<template>
  <span class="vb-credit-hint">
    <span>当前积分 {{creditState?.balance??'—'}} · 本次消耗 {{CREDIT_COSTS[kind]}}</span>
    <button v-if="short&&go" class="vb-text-button" type="button" @click="go">积分不足，{{creditState?.todayClaimable?'去领取':'查看会员'}}</button>
  </span>
</template>
<style scoped>
.vb-credit-hint{display:inline-flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:12px;color:var(--vb-muted)}
.vb-credit-hint button{font-size:inherit}
</style>

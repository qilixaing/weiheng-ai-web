<script setup>
import AppIcon from '../components/AppIcon.vue';
import SourcesNote from '../components/SourcesNote.vue';
import { ACCOUNT_STORAGE_NOTE, GUEST_STORAGE_NOTE } from '../lib/privacyPolicy.js';
defineProps({ flags:Array, embedded:Boolean });
const notes=[['leaf','先从食物搭配开始','营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。'],['shield','补充剂需单独核对','膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。'],['activity','估算不是身体检测','BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。'],['lock','账号保存与隐私',GUEST_STORAGE_NOTE+ACCOUNT_STORAGE_NOTE+' 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。']];
</script>
<template><div v-if="!embedded" class="vb-page-title"><div><p class="vb-eyebrow">了解边界，安心使用</p><h1>安全中心</h1><p>把营养信息作为参考，把自己的实际情况放在前面。</p></div><span class="vb-local-chip"><AppIcon name="lock" :size="15" />本地隐私模式</span></div><section v-if="flags.length" class="vb-glass vb-safety-highlight"><AppIcon name="shield" :size="25" /><div><h2>请让专业人员核对个体需求</h2><p>你已标记：{{ flags.join('、') }}。当前通用目标不覆盖这些特殊情况。</p></div></section><div class="vb-safety-grid"><article v-for="[icon,title,detail] in notes" :key="title" class="vb-glass"><span class="vb-icon-badge"><AppIcon :name="icon" :size="23" /></span><h2>{{ title }}</h2><p>{{ detail }}</p></article></div><SourcesNote /></template>

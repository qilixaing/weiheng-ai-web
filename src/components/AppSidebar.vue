<script setup>
import { accountUser } from '../lib/storageScope.js';
import AppIcon from './AppIcon.vue';
import {toRef,ref,computed,watch,onMounted,onBeforeUnmount} from 'vue';
import MobileMoreDrawer from './MobileMoreDrawer.vue';
import {MOBILE_TABS} from '../lib/mobileNavigation.js';
import '../styles/mobile-navigation.css';
import '../styles/navigation-glass.css';
import {useLiquidNavigation} from '../composables/useLiquidNavigation.js';
const props=defineProps({ active: String });
const {navRoot,highlight,liquidReady}=useLiquidNavigation(toRef(props,'active'));
const emit=defineEmits(['navigate','help']);
const mobileQuery=matchMedia('(max-width:760px)'),isMobile=ref(mobileQuery.matches),moreOpen=ref(false);
const primaryPage=()=>MOBILE_TABS.some(([key])=>key===props.active);
const mobileSelection=computed(()=>moreOpen.value||!primaryPage()?'more':props.active);
const {navRoot:mobileNavRoot,highlight:mobileHighlight,liquidReady:mobileLiquidReady,dragEvents}=useLiquidNavigation(mobileSelection,{media:'(max-width:760px)',selector:'button.is-active',axis:'x'});
function resizeNavigation(){isMobile.value=mobileQuery.matches;if(!isMobile.value)moreOpen.value=false;}
function chooseMore(key){moreOpen.value=false;if(key==='help')emit('help');else emit('navigate',key);}
watch(()=>props.active,()=>{moreOpen.value=false;});
onMounted(()=>mobileQuery.addEventListener('change',resizeNavigation));
onBeforeUnmount(()=>mobileQuery.removeEventListener('change',resizeNavigation));
const menu = [
  ['overview', '概览', 'grid'], ['dietAssistant', '维衡 AI 助手', 'sparkles'], ['diary', '饮食记录', 'list'],
  ['mealplan', '膳食方案', 'bowl'], ['assessment', '营养分析', 'chart'],
  ['food', '食物浏览', 'apple'],
  ['profile', '个人档案', 'person'], ['about', '关于', 'info']
];
</script>
<template>
  <aside class="vb-sidebar">
    <button class="vb-brand" aria-label="维衡 AI 概览" @click="$emit('navigate','overview')">
      <span class="vb-brand-logo"><img src="/assets/brand-icon-64.png?v=2" alt="" /></span>
      <span><strong>维衡 AI</strong><small>让每一餐，更有把握</small></span>
    </button>
    <p class="vb-nav-caption">我的营养工作台</p>
    <nav ref="navRoot" :class="{'has-liquid-highlight':liquidReady}" aria-label="主导航">
      <span ref="highlight" class="vb-nav-liquid" aria-hidden="true" />
      <button v-for="[key,label,icon] in menu" :key="key" :class="['vb-nav-button',{ 'is-active': active === key }]" :aria-current="active === key ? 'page' : undefined" @click="$emit('navigate',key)"><AppIcon :name="icon" /><span>{{ label }}</span><span v-if="active === key" class="vb-nav-marker" /></button>
    </nav>
    <div class="vb-sidebar-bottom"><AppIcon name="lock" :size="17" /><span>{{ accountUser ? '账号数据同步' : '游客本地保存' }}<small>{{ accountUser ? '文字聊天、档案与记录按账号保存' : '登录可同步文字聊天、档案与记录' }}</small></span><i /></div>
  </aside>
  <div v-if="isMobile" class="vb-mobile-navigation" :class="{'is-more-open':moreOpen}">
    <nav v-on="dragEvents" ref="mobileNavRoot" class="vb-mobile-tabs" :class="{'has-liquid-highlight':mobileLiquidReady}" aria-label="手机主导航">
      <span ref="mobileHighlight" class="vb-mobile-liquid" aria-hidden="true" />
      <button v-for="[key,label,icon] in MOBILE_TABS" :key="key" type="button" :class="{'is-active':active===key}" :aria-current="active===key?'page':undefined" @click="$emit('navigate',key)"><AppIcon :name="icon" :size="20" /><span>{{ label }}</span></button>
      <button type="button" :class="{'is-active':moreOpen||!primaryPage()}" aria-haspopup="dialog" :aria-expanded="moreOpen" aria-controls="vb-mobile-more" @click="moreOpen=true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg><span>更多</span></button>
    </nav>
    <MobileMoreDrawer v-if="moreOpen" :active="active" @close="moreOpen=false" @select="chooseMore" />
  </div>
</template>

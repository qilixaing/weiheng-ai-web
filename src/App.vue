<script setup>
import {ref,computed,nextTick,onMounted,onBeforeUnmount,provide,defineAsyncComponent} from 'vue';
import {useLocalNutrition} from './composables/useLocalNutrition.js';
import {useAiReports} from './composables/useAiReports';
import {FOOD_BY_ID,ensureFoodDetails} from './data/catalogue.js';
import {todayDate,validDate,MACROS} from './lib/foodNutrition.js';
import AppIcon from './components/AppIcon.vue';
import AppSidebar from './components/AppSidebar.vue';
import ProfileWizard from './components/ProfileWizard.vue';
import FoodDetailModal from './components/FoodDetailModal.vue';
import AiReportModal from './components/AiReportModal.vue';
import OverviewPage from './pages/OverviewPage.vue';
import AiDietAssistantPage from './pages/AiDietAssistantPage.vue';
import AiNutritionAssessmentPage from './pages/AiNutritionAssessmentPage.vue';
import DiaryPage from './pages/DiaryPage.vue';
import FoodBrowserPage from './pages/FoodBrowserPage.vue';
import MealplanPage from './pages/MealplanPage.vue';
import ProfilePage from './pages/ProfilePage.vue';
import AboutPage from './pages/AboutPage.vue';
import {captureTrialEvent} from './lib/trialParticipation.js';
import MembershipPage from './pages/MembershipPage.vue';
import AccountDialog from './components/AccountDialog.vue';
import ModalShell from './components/ModalShell.vue';
import VoiceRecordCard from './components/VoiceRecordCard.vue';
import { accountUser, accountSyncStatus, currentActor, appStorage } from './lib/storageScope.js';
import {useThemeTransition} from './composables/useThemeTransition.js';
import {useStickyTopbar} from './composables/useStickyTopbar.js';
import {refreshCredits} from './lib/creditClient';

const BackendPage=defineAsyncComponent(()=>import('./pages/BackendPage.vue'));
const {state,theme,nutrition,records,storageError,updateProfile,saveRecord,saveVoiceRecord,clearDraftAfterSave,addToDraft,addPlanToDraft,toggleHabit}=useLocalNutrition();
const {toggleTheme}=useThemeTransition(theme);
const {reports,reportStorageError,loadReports,latestReport,isStale,generateReport}=useAiReports();loadReports();
const launch=defineProps({
 initialPage:String,
 initialEditor:Boolean,
});
const effectiveProfile=computed(()=>state.flags.includes('孕期或哺乳期')?{...state.profile,physiologicalStage:'special'}:(state.profile||{}));
const routePaths={overview:'/',dietAssistant:'/chat',diary:'/diary',mealplan:'/plan',assessment:'/analysis',food:'/foods',profile:'/profile',about:'/about',membership:'/membership',backend:'/backend'};
import {useWorkspaceMotion} from './composables/useWorkspaceMotion.js';
const active=ref(location.pathname==='/'?(launch.initialPage??pageFromLocation()):pageFromLocation()),wizardOpen=ref(launch.initialEditor),accountOpen=ref(false),helpOpen=ref(false),toast=ref(null),content=ref(null),detailFood=ref(null),diaryDate=ref(todayDate()),saving=ref(false);
const topbar=ref(null),mainShell=ref(null);
useStickyTopbar(topbar,mainShell,active);
const undoStack=ref([]),hasUndo=computed(()=>undoStack.value.length>0);
const helpTips=computed(()=>({overview:['查看已记录摄入与能量需求。','未记录日期不会按零摄入计算。'],diary:['选择照片后核对食物与克数。','保存记录后才会计入当天汇总。'],food:['搜索具体品种并核对生熟状态。','营养数据按每100克可食部展示。'],mealplan:['方案只是待确认建议。','核对份量与价格后再加入草稿。'],dietAssistant:['提问前可选择是否联网。','照片识别与 AI 估算都需要核对。'],assessment:['比较前先确认记录覆盖范围。'],profile:['在这里调整自动分析和照片识别。'],about:['查看数据依据、安全与隐私说明。']})[active.value]||[]);
function pushUndo({label,restore}){undoStack.value=[...undoStack.value.slice(-9),{label,restore}];clearTimeout(toastTimer);toast.value={message:label+'，可撤销',undo:undoLast};toastTimer=setTimeout(()=>toast.value=null,7000);}
function undoLast(){const item=undoStack.value.at(-1);if(!item)return;undoStack.value=undoStack.value.slice(0,-1);item.restore();toast.value=null;}
provide('pushUndo',pushUndo);
const reportDate=ref(''),reportId=ref(''),analysisError=ref('');
const report=computed(()=>reports.value.find(item=>item.id===reportId.value)||latestReport(reportDate.value));
const reportRecord=computed(()=>state.records.find(item=>item.date===reportDate.value));
const titles={overview:'概览',dietAssistant:'维衡 AI 助手',assessment:'营养分析',mealplan:'膳食方案',diary:'饮食记录',food:'食物浏览',profile:'个人档案',about:'关于',backend:'后端管理',membership:'会员'};
const storageLabel=computed(()=>!accountUser.value?'游客本地保存 · AI 按需联网':accountSyncStatus.value==='error'?'账号同步暂不可用 · 本机副本保留':accountSyncStatus.value==='syncing'||accountSyncStatus.value==='pending'?'账号数据同步中…':'邮箱账号 · 服务器保存');
let toastTimer;let analysisSequence=0;
function notify(message,undo=null){if(undo)pushUndo({label:message,restore:undo});clearTimeout(toastTimer);toast.value={message,undo:undo?undoLast:null};toastTimer=setTimeout(()=>toast.value=null,7000);}
function pageFromLocation(){
 if(/^\/backend(?:\/|$)/.test(location.pathname))return 'backend';
 return Object.entries(routePaths).find(([,path])=>path===location.pathname.replace(/\/$/,'')||path===location.pathname)?.[0]||'overview';
}
useWorkspaceMotion(active,content);
function focusRoute(){
 nextTick(()=>{content.value?.focus({preventScroll:true});let anchor='';try{anchor=decodeURIComponent(location.hash.slice(1));}catch{}if(anchor)document.getElementById(anchor)?.scrollIntoView({block:'start'});else{content.value?.closest?.('.vb-main')?.scrollTo?.({top:0,behavior:'auto'});window.scrollTo({top:0,behavior:'auto'});}});
}
function navigate(page,anchor=''){
 if(!Object.hasOwn(routePaths,page)||page==='backend'&&accountUser.value?.role!=='judge')return;
 active.value=page;
 const path=routePaths[page]+(typeof anchor==='string'&&/^[a-z0-9-]+$/i.test(anchor)?'#'+anchor:'');
 if(location.pathname+location.search+location.hash!==path)history.pushState(null,'',path);
 focusRoute();
}
function openAccount(){wizardOpen.value=false;accountOpen.value=true;}
function closeAccount(){accountOpen.value=false;}
function openHelpSection(id){helpOpen.value=false;navigate('about');nextTick(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));}
function finishProfile(profile){const error=updateProfile(profile);if(error){notify(error);return;}wizardOpen.value=false;navigate('overview');notify(accountUser.value?'身体档案已保存，账号同步状态可在账号面板查看':'身体档案已保存到当前浏览器');}
async function analyze(record,force=false){const request=++analysisSequence;analysisError.value='';reportDate.value=record.date;reportId.value='';try{const task=generateReport(record,effectiveProfile.value,{force});await nextTick();const result=await task;if(request===analysisSequence&&reportDate.value===record.date)reportId.value=result?.id||'';}catch(error){if(request===analysisSequence)analysisError.value=error.message||'分析暂时不可用，请重试。';}}
const voiceRecordCard=ref(null);
function proposeVoiceRecord(payload){if(payload.actor===currentActor())voiceRecordCard.value=payload;}
function closeVoiceRecord(){voiceRecordCard.value?.onClose?.();voiceRecordCard.value=null;}
function savedVoiceRecord(){const pending=voiceRecordCard.value;voiceRecordCard.value=null;pending?.onSaved?.();}
function confirmVoiceRecord(payload){
 if(payload.actor!==currentActor()){payload.onResult?.({ok:false,error:'账号已切换，请重新确认记录。'});return;}
 const result=saveVoiceRecord(payload);
 if(result.ok){diaryDate.value=payload.date;if(!result.duplicate)captureTrialEvent(currentActor(),'record',{recordDate:payload.date});notify(result.duplicate?'这次语音已经记录，无需重复保存。':'语音记录已写入日记。');}
 payload.onResult?.(result);
}
function saved(draft){if(saving.value)return;saving.value=true;try{const result=saveRecord(draft);if(!result.ok){notify(result.error);return;}captureTrialEvent(currentActor(),'record',{recordDate:result.record.date});diaryDate.value=result.record.date;clearDraftAfterSave(result.record.date,result.record);notify('饮食记录已保存，正在生成 AI 分析');void analyze(result.record);}finally{saving.value=false;}}
function openAnalysis(date,id){reportDate.value=date;reportId.value=id||'';analysisError.value='';}
function recordForDate(date){if(validDate(date)&&date<=todayDate())diaryDate.value=date;reportDate.value='';navigate('diary');}
function retryAnalysis(date=reportDate.value){const record=state.records.find(item=>item.date===date);if(record)analyze(record,true);}
function addFood(input){if(!validDate(input.date)||input.date>todayDate()||Number(input.grams)<0.1||Number(input.grams)>5000){notify('请核对日期与食用克数。');return;}const ok=addToDraft(input);diaryDate.value=input.date;detailFood.value=null;navigate('diary');notify(ok?'已加入“本次选择”，核对后保存这一天。':'已加入当前页面，但本地存储失败，请保留此页。');}
async function addAgentPlan(payload){const actor=currentActor();try{await ensureFoodDetails(payload.items.map(item=>item.foodId));if(actor!==currentActor())return;}catch(e){payload.onResult?.({ok:false,error:e.message});notify(e.message);return;}const result=addPlanToDraft(payload);payload.onResult?.(result);if(!result.ok){notify(result.error);return;}diaryDate.value=payload.date;navigate('diary');notify(result.duplicate?'该方案已加入草稿，不会重复添加。':'已加入本次选择；实际吃过后核对份量并保存当天记录。');}
function removeRecord(date){const record=state.records.find(item=>item.date===date);if(!record)return;state.records=state.records.filter(item=>item.date!==date);notify('这条饮食记录已删除，报告快照仍保留。',()=>{saveRecord(record);toast.value=null;});}
function shortcuts(event){const editable=event.target?.closest?.('input,textarea,[contenteditable]');const mod=event.ctrlKey||event.metaKey;
 if(mod&&event.key.toLowerCase()==='k'){event.preventDefault();navigate('food');nextTick(()=>document.querySelector('[aria-label="食物查询关键词"]')?.focus());}
 else if(mod&&event.key.toLowerCase()==='s'&&active.value==='diary'){event.preventDefault();document.querySelector('.vb-save-record:not(:disabled)')?.click();}
 else if(mod&&event.key.toLowerCase()==='z'&&!editable&&hasUndo.value){event.preventDefault();undoLast();}
 else if(event.key==='?'&&!mod&&!editable){event.preventDefault();helpOpen.value=true;}
}
function restoreAdminRoute(){active.value=pageFromLocation();focusRoute();}
function openMembership(){reportDate.value='';detailFood.value=null;toast.value=null;navigate('membership');}
provide('openMembership',openMembership);
function onInsufficientCredits(){notify('当前积分不足，可前往会员中心领取积分或查看会员方案。');toast.value.credits=true;}
const syncCredits=()=>{void refreshCredits().catch(()=>{});};
onMounted(()=>{if(pageFromLocation()!==active.value)history.replaceState(null,'',routePaths[active.value]||'/');focusRoute();syncCredits();window.addEventListener('focus',syncCredits);window.addEventListener('weiheng-credits-exhausted',onInsufficientCredits);window.addEventListener('keydown',shortcuts);window.addEventListener('popstate',restoreAdminRoute);});
onBeforeUnmount(()=>{clearTimeout(toastTimer);window.removeEventListener('focus',syncCredits);window.removeEventListener('weiheng-credits-exhausted',onInsufficientCredits);window.removeEventListener('keydown',shortcuts);window.removeEventListener('popstate',restoreAdminRoute);});
</script>
<template>
 <!-- Content-only application; the existing background canvas is outside this root. -->
 <div class="vb-app" :class="{'is-diary':active==='diary','is-chat':active==='dietAssistant','is-admin':active==='backend'}" :data-theme="theme">
  <div :inert="accountOpen||wizardOpen||detailFood||reportDate||helpOpen||undefined">
   <AppSidebar v-if="active!=='backend'" :active="active" @navigate="navigate" @help="helpOpen=true" />
   <div ref="mainShell" class="vb-main"><header v-if="active!=='backend'" ref="topbar" class="vb-topbar"><span class="vb-breadcrumb"><span>营养工作台</span><i>/</i>{{ titles[active] }}</span><div class="vb-topbar-actions"><span class="vb-local-chip"><i class="vb-status-dot" />{{ storageLabel }}</span><button class="vb-account-trigger vb-topbar-help" aria-label="使用帮助" @click="helpOpen=true">帮助</button><button class="vb-account-trigger vb-topbar-membership" @click="navigate('membership')">会员</button><button v-if="accountUser?.role==='judge'" class="vb-account-trigger" @click="navigate('backend')">后端管理</button><button class="vb-account-trigger vb-topbar-account" @click="openAccount">{{ accountUser ? '已登录' : '登录' }}</button><button class="vb-theme-button" :aria-label="theme==='light'?'切换至深色模式':'切换至浅色模式'" @click="toggleTheme"><AppIcon :name="theme==='light'?'moon':'sun'" :size="19" /></button><button class="vb-avatar" aria-label="查看个人档案" @click="navigate('profile')"><AppIcon name="person" :size="18" /></button></div></header>
    <main ref="content" class="vb-content" tabindex="-1"><p v-if="storageError||reportStorageError" class="vb-storage-error" role="alert">{{ storageError||reportStorageError }}</p><template v-if="true">
     <!-- Keep the chat page mounted while navigating so an in-flight SSE request survives route changes. -->
     <AiDietAssistantPage v-show="active==='dietAssistant'" :active="active==='dietAssistant'" :records="state.records" :targets="nutrition" :profile="effectiveProfile" :initial-date="diaryDate" @propose-voice-record="proposeVoiceRecord" @cancel-voice-record="closeVoiceRecord" />
     <OverviewPage v-if="active==='overview'" :guest="!accountUser" :profile="effectiveProfile" :nutrition="nutrition" :record-count="records.length" :records="records" :reports="reports" @edit="wizardOpen=true" @navigate="navigate" />
     <AiNutritionAssessmentPage v-if="active==='assessment'" :records="records" :habits="state.habits" :flags="state.flags" :reports="reports" :profile="effectiveProfile" @navigate="navigate" @toggle-habit="toggleHabit" @open-report="openAnalysis" @retry-report="retryAnalysis" @record-date="recordForDate" />
     <DiaryPage v-else-if="active==='diary'" :records="records" :reports="reports" :profile="effectiveProfile" :nutrition="nutrition" :initial-date="diaryDate" :saving="saving" @save="saved" @remove="removeRecord" @analysis="openAnalysis" @browse="navigate('food')" @detail="detailFood=FOOD_BY_ID[$event]" />
     <FoodBrowserPage v-else-if="active==='food'" @detail="detailFood=FOOD_BY_ID[$event]" />
     <MealplanPage v-else-if="active==='mealplan'" :nutrition="nutrition" :preferences="state.preferences" :flags="state.flags" :profile="effectiveProfile" :records="state.records" @navigate="navigate" @add-plan="addAgentPlan" />
     <ProfilePage v-else-if="active==='profile'" :profile="effectiveProfile" :nutrition="nutrition" v-model:flags="state.flags" v-model:preferences="state.preferences" @edit="wizardOpen=true" />
     <AboutPage v-else-if="active==='about'" :flags="state.flags" @navigate="navigate" />
     <BackendPage v-else-if="active==='backend'&&accountUser?.role==='judge'" @exit="navigate('overview')" @navigate="navigate" />
     <MembershipPage v-else-if="active==='membership'" />
     <section v-else-if="active==='backend'" role="alert"><h1>404</h1><p>页面不存在。</p></section>
    </template><footer v-if="active!=='backend'" class="vb-footer"><AppIcon name="leaf" :size="14" />维衡 AI · 把健康，放进每一餐<span>营养信息仅供一般参考 · © 2026 维衡 AI 版权所有</span></footer></main>
   </div>
  </div>
  <VoiceRecordCard v-if="voiceRecordCard" :transcript="voiceRecordCard.transcript" :date="voiceRecordCard.date" @close="closeVoiceRecord" @confirm="confirmVoiceRecord" @saved="savedVoiceRecord" />
  <ProfileWizard v-if="wizardOpen" :profile="state.profile" @complete="finishProfile" @close="wizardOpen=false" @login="openAccount" />
  <AccountDialog v-if="accountOpen" @close="closeAccount" />
  <FoodDetailModal v-if="detailFood" :food-id="detailFood.key" @close="detailFood=null" @add="addFood" />
  <AiReportModal v-if="reportDate" :report="report" :record="reportRecord" :stale="report?isStale(report,reportRecord,effectiveProfile):false" :error="analysisError" :date="reportDate" @record="recordForDate(reportDate)" @close="reportDate='';reportId=''" @retry="retryAnalysis()" />
  <ModalShell v-if="helpOpen" title="使用帮助" @close="helpOpen=false"><p>当前页面：{{ titles[active] }}</p><ul><li v-for="tip in helpTips" :key="tip">{{ tip }}</li></ul><h3>快捷键</h3><ul><li>Ctrl/Cmd+K：搜索食物</li><li>Ctrl/Cmd+S：保存饮食记录</li><li>Ctrl/Cmd+Z：撤销最近一次移除或删除</li><li>?：打开帮助；Esc：关闭弹窗</li></ul><h3>常见问题</h3><ul><li>未知值不会按零计算。</li><li>AI 估算与数据库值分开标记。</li><li>照片识别结果请核对食物与克数。</li><li>导出前确认记录和日期。</li></ul><div class="vb-reset-actions"><button class="vb-button vb-button-soft" @click="openHelpSection('reference-title')">数据依据</button><button class="vb-button vb-button-soft" @click="openHelpSection('about-safety-heading')">安全中心</button><button class="vb-button vb-button-soft" @click="openHelpSection('about-reset-heading')">隐私与使用说明</button></div></ModalShell>
  <div v-if="toast" :key="toast.message" class="vb-toast" role="status"><AppIcon name="check" :size="17" /><span>{{ toast.message }}</span><button v-if="toast.credits" @click="openMembership">前往会员中心</button><button v-if="toast.undo" @click="toast.undo">撤销</button><button class="vb-toast-close" aria-label="关闭通知" @click="toast=null"><AppIcon name="close" :size="15" /></button></div>
 </div>
</template>
<style scoped>
.is-admin .vb-main{margin:0;padding:0}
.is-admin .vb-content{max-width:none;margin:0;padding:0}
</style>

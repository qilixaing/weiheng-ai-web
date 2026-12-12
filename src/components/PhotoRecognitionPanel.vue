<script setup>
import PhotoCorrection from './PhotoCorrection.vue';
function applyCorrection(index,item){
 const review=recognition.value;
 if(!review||review.confirmed||props.confirming||review.estimationStatus==='pending')return;
 if(index<0)review.items.push(item);
 else review.items.splice(index,1,item);
 if(!item.foodId)openSelection(item);
}
import {ref,computed,watch,onMounted,onUnmounted} from 'vue';
import {FOOD_BY_ID,searchFoods,ensureFoodDetails} from '../data/catalogue.js';
import {portion} from '../lib/foodNutrition.js';
import {localGet,localPut,localDelete} from '../lib/localDatabase.js';
import {aiRequest} from '../lib/aiClient.js';
import {useLocalNutrition} from '../composables/useLocalNutrition.js';
import DiaryPhotoPicker from './DiaryPhotoPicker.vue';
import AppIcon from './AppIcon.vue';
import CreditCostHint from './CreditCostHint.vue';
import {insufficientCredits} from '../lib/creditClient';
import { aiDisplayName } from '../lib/aiBranding.js';
import { accountUser,currentActor } from '../lib/storageScope.js';
import {captureTrialEvent} from '../lib/trialParticipation.js';
import {photoReviewReady,confirmPhotoReview} from '../lib/photoRecognition.js';
import {missingPhotoNutrition,attachPhotoEstimates,photoEstimateBasis,photoEstimationJobs} from '../lib/photoEstimation.js';
const props=defineProps({draft:Object,legacyPhoto:Object,confirming:Boolean});const emit=defineEmits(['confirm']);
const {state}=useLocalNutrition();const photo=ref(null),localError=ref('');
// Keep an in-flight request alive across Vue workbench switches. The component
// is recreated when the user returns to the diary, but this module remains.
const recognitionJobs=new Map();
const mediaRevision=ref(0);
const mediaChanged=()=>{if(!photo.value)mediaRevision.value++;};
const now=ref(Date.now());
let progressTimer;
onMounted(()=>{window.addEventListener('weiheng-media-synced',mediaChanged);progressTimer=setInterval(()=>{now.value=Date.now();},10000);});
onUnmounted(()=>{window.removeEventListener('weiheng-media-synced',mediaChanged);clearInterval(progressTimer);});
const recognition=computed(()=>props.draft.recognition);
const canRetryPending=computed(()=>accountUser.value&&photo.value&&now.value-Date.parse(recognition.value?.startedAt||'')>=120000);
const recognitionTime=computed(()=>{const value=recognition.value?.generatedAt;if(!value)return'';const date=new Date(value);return Number.isNaN(date.getTime())?'':new Intl.DateTimeFormat('zh-CN',{dateStyle:'short',timeStyle:'short'}).format(date);});
const canConfirm=computed(()=>!props.confirming&&recognition.value?.estimationStatus!=='pending'&&!recognition.value?.confirmed&&photoReviewReady(recognition.value?.items));
const searches=ref({}),reselect=ref({});
const selecting=item=>!!reselect.value[item.id];
const searchValue=item=>searches.value[item.id]??item.name??'';
function updateSearch(item,value){searches.value[item.id]=value;}
function choices(item){
 const suggested=(item.candidates||[]).map(candidate=>FOOD_BY_ID[candidate.foodId]).filter(Boolean);
 return searches.value[item.id]===undefined&&suggested.length?suggested:searchFoods(searchValue(item),5);
}
watch(()=>[props.draft.date,props.draft.photoId,mediaRevision.value],async([date,id],previous,onCleanup)=>{
 let stale=false;onCleanup(()=>{stale=true;});
 localError.value='';
 if(id!==previous?.[1]){photo.value=null;searches.value={};reselect.value={};}
 try{
  if(id){
   const stored=await localGet('photos',id);
   if(stale||props.draft.date!==date||props.draft.photoId!==id)return;
   photo.value=stored||null;
   if(stored?.dataUrl&&!props.draft.recognition)void recognize(stored);
   else if(stored?.dataUrl&&props.draft.recognition?.status==='complete'&&!props.draft.recognition.confirmed&&!['complete','failed'].includes(props.draft.recognition.estimationStatus))void supplement();
   // A remote tab receives the original job's outcome through workspace sync.
   if(!accountUser.value&&props.draft.recognition?.status==='pending'&&props.draft.recognition.photoId===id){
    if(stored?.dataUrl)void recognize(stored,{resume:true});
    else props.draft.recognition={...props.draft.recognition,status:'failed',error:'照片文件已不可用，请重新选择照片。'};
   }
  }else if(props.legacyPhoto?.dataUrl&&!Array.isArray(props.draft.savedEntries)){
   const value={...props.legacyPhoto,id:crypto.randomUUID(),date};await localPut('photos',value);
   if(!stale&&props.draft.date===date){props.draft.photoId=value.id;photo.value=value;}
  }
 }catch(error){if(!stale){localError.value=error.message;photo.value=props.legacyPhoto||null;}}
},{immediate:true});
function updatePhoto(value){photo.value=value;if(!value)clearPhoto();}
async function clearPhoto(){const old=props.draft.photoId;props.draft.photoId=null;props.draft.recognition=null;if(old&&!state.records.some(record=>record.photoId===old)&&!Object.values(state.drafts).some(draft=>draft.photoId===old))try{await localDelete('photos',old);}catch(error){localError.value=error.message;}}
async function selected(value){const date=props.draft.date,id=crypto.randomUUID();localError.value='';try{const saved={...value,id,date,createdAt:new Date().toISOString()};await localPut('photos',saved);if(props.draft.date!==date)return;photo.value=saved;props.draft.photoId=id;props.draft.recognition=null;await recognize(saved);}catch(error){localError.value=error.message;}}
async function runRecognitionJob(image,key){
 try{return await aiRequest('recognize',{image,requestId:key,includeNutrition:true});}
 catch(error){
  if(['CREDITS_EXHAUSTED','NOT_CONFIGURED','INVALID_CONFIG','INVALID_IMAGE','AUTH_FAILED','INSUFFICIENT_BALANCE','RATE_LIMITED','MODEL_REQUEST'].includes(error?.code)||error?.message?.includes('超时'))throw error;
  await new Promise(resolve=>setTimeout(resolve,700));
  return aiRequest('recognize',{image,requestId:key,includeNutrition:true});
 }
}
async function recognize(value=photo.value,{resume=false}={}){
 if(insufficientCredits('photo'))return;
 if(!value?.dataUrl)return;
 const actor=currentActor(),draft=props.draft,photoId=draft.photoId,pending=draft.recognition?.status==='pending'&&draft.recognition.photoId===photoId?draft.recognition:null;
 if(pending&&!resume)return;
 const requestId=resume&&pending?.requestId?pending.requestId:crypto.randomUUID();
 if(!resume||!pending)draft.recognition={requestId,photoId,status:'pending',startedAt:new Date().toISOString(),items:[],error:'',confirmed:false};
 else if(accountUser.value)draft.recognition={...pending,startedAt:new Date().toISOString()};
 try{
  const key=photoId||requestId;let job=recognitionJobs.get(key);
  if(!job){job=runRecognitionJob(value.dataUrl,key);recognitionJobs.set(key,job);job.finally(()=>{if(recognitionJobs.get(key)===job)recognitionJobs.delete(key);}).catch(()=>{});}
  const result=await job;
  const current=state.drafts[draft.date];
  if(!current||current.photoId!==photoId||current.recognition?.requestId!==requestId||current.recognition.status!=='pending')return;
  current.recognition={...result,requestId,photoId,status:'complete',error:'',confirmed:false};
  if(actor===currentActor()&&result.items?.length){captureTrialEvent(actor,'photo');await supplement();}
 }catch(error){
  const current=state.drafts[draft.date];
  if(current&&current.photoId===photoId&&current.recognition?.requestId===requestId&&current.recognition.status==='pending')current.recognition={...current.recognition,status:'failed',error:error.message};
 }
}
async function supplement(){
 const actor=currentActor(),draft=props.draft,target=draft.recognition;
 if(!target||target.status!=='complete'||target.confirmed||!photoReviewReady(target.items))return;
 const basis=JSON.stringify(target.items.map(photoEstimateBasis)),key=JSON.stringify([actor,draft.photoId,target.requestId,basis]);
 const active=()=>actor===currentActor()&&draft===state.drafts[draft.date]&&draft.recognition===target&&JSON.stringify(target.items.map(photoEstimateBasis))===basis;
 target.estimationStatus='pending';target.estimationError='';
 try{
  await ensureFoodDetails(target.items.map(item=>item.reviewReason==='state_mismatch'?null:item.foodId));
  if(!active())return;
  const missing=missingPhotoNutrition(target.items);
  if(!missing.length){target.estimationStatus='complete';return;}
  let job=photoEstimationJobs.get(key);
  if(!job){job=aiRequest('photo-food-estimate',{items:missing.map(({entry})=>({name:entry.name,grams:Number(entry.grams)}))});photoEstimationJobs.set(key,job);job.finally(()=>{if(photoEstimationJobs.get(key)===job)photoEstimationJobs.delete(key);}).catch(()=>{});}
  const result=await job;
  if(active()){target.items=attachPhotoEstimates(target.items,missing,result);target.estimationStatus='complete';}
 }catch(error){if(active()){target.estimationStatus='failed';target.estimationError=error.message;}}
 finally{if(target.estimationStatus==='pending')target.estimationStatus='idle';}
}
function openSelection(item){reselect.value[item.id]=true;item.identityDecision=null;item.aiEstimate=null;}
function renameItem(item){item.foodId=null;item.aiEstimate=null;item.identityDecision=null;item.userCorrected=true;}
function match(item,food){item.foodId=food.key;item.name=food.name;item.aiEstimate=null;item.userCorrected=true;item.identityDecision='selected';delete reselect.value[item.id];}
function useManual(item){
 const name=searchValue(item).trim();if(!name)return;
 item.name=name;item.foodId=null;item.aiEstimate=null;item.userCorrected=true;item.identityDecision='manual';delete reselect.value[item.id];
}
function changeWeight(item){item.weightCorrected=true;item.aiEstimate=null;}
function preview(item){const food=FOOD_BY_ID[item.foodId],grams=Number(item.grams);if(!food||!Number.isFinite(grams)||grams<=0)return'';const values=portion(food,grams),energy=values.energy;return typeof energy==='number'?`目录实测样本换算：${energy.toLocaleString('zh-CN',{maximumFractionDigits:2})} kcal`:'目录热量未知';}
function addOmitted(){props.draft.recognition={...props.draft.recognition,status:'complete',recognitionId:props.draft.recognition?.recognitionId||crypto.randomUUID(),items:props.draft.recognition?.items||[],confirmed:false,error:'',note:props.draft.recognition?.note||'手动补充，请核对名称与份量。'};props.draft.recognition.items.push({id:crypto.randomUUID(),name:'',foodId:null,grams:null,uncertainty:'手动补充，请填写实际可食部重量。'});}
function confirm(estimateMissing=true){if(!canConfirm.value)return;const items=confirmPhotoReview(recognition.value.items);if(!items)return;recognition.value.items=items;emit('confirm',{estimateMissing,batchId:recognition.value.recognitionId,items:items.map(item=>({...item,estimated:true,source:'photo'}))});}
function estimateText(item){const values=item.aiEstimate?.values;if(!values)return'';const number=id=>Number(values[id]?.value).toLocaleString('zh-CN',{maximumFractionDigits:2});return`AI 估算本份：${number('energy')} kcal · 蛋白质 ${number('protein')} g · 碳水 ${number('carbs')} g · 脂肪 ${number('fat')} g`;}
</script>
<template>
  <section class="vb-glass vb-photo-card">
    <div class="vb-aside-heading"><div><h2>这一餐的照片</h2><p>拍一餐，核对后再记入。</p></div><span class="vb-photo-badge"><AppIcon name="camera" :size="16" /></span></div>
    <p class="vb-photo-disclosure">选择照片后自动识别食物、估算重量，并补估缺失营养。压缩照片会经后端发送给维衡 AI。{{ accountUser ? '最新一张饮食照片与草稿识别结果按账号同步。' : '照片与识别结果保存在当前浏览器。' }}</p>
    <CreditCostHint kind="photo" /><small class="vb-data-note">一次识别包含食物、重量、营养补估及保存后的首次 AI 营养报告，只计费一次；报告失败可重试，不重复扣分。游客免费次数按当前浏览器累计。</small>
    <DiaryPhotoPicker :model-value="photo" @update:model-value="updatePhoto" @selected="selected" />
    <p v-if="localError" class="vb-feature-error" role="alert">{{ localError }}</p>
    <div v-if="recognition?.status==='pending'" class="vb-ai-progress" role="status">
      <span class="vb-loading-ring" /><div><strong>正在识别这一餐…</strong><small>识别食物与份量，结果需要你核对。</small>
      <button v-if="canRetryPending" type="button" class="vb-text-button" @click="recognize(photo,{resume:true})">等待过久，重新识别</button></div>
    </div>
    <div v-if="recognition?.status==='failed'" class="vb-recognition-failed">
      <p class="vb-feature-error" role="alert">{{ recognition.error }}</p><div>
      <button type="button" class="vb-text-button" @click="recognize()" :disabled="insufficientCredits('photo')">重新识别</button>
      <button type="button" class="vb-text-button" @click="addOmitted">手动录入</button></div>
    </div>
    <button v-if="photo&&!recognition" type="button" class="vb-button vb-button-quiet" @click="recognize()" :disabled="insufficientCredits('photo')">开始 AI 识别</button>
    <div v-if="recognition?.status==='complete'" class="vb-recognition-results">
      <p class="vb-data-note">食物与重量由 AI 估算，可直接修改，核对后确认加入。照片估重仅供参考。</p>
      <small v-if="recognition.model" class="vb-recognition-meta">由 {{ aiDisplayName(recognition.model) }} 识别<span v-if="recognitionTime"> · {{ recognitionTime }}</span></small>
      <p v-if="recognition.estimationStatus==='pending'" class="vb-data-note" role="status">正在自动补估缺失营养…</p>
      <p v-if="recognition.estimationStatus==='failed'" class="vb-feature-error" role="alert">补估未完成：{{ recognition.estimationError }}<button type="button" class="vb-text-button" @click="supplement">重试补估</button></p>
      <PhotoCorrection v-if="!recognition.confirmed&&!confirming&&recognition.estimationStatus!=='pending'" :key="recognition.requestId||draft.photoId" :items="recognition.items" @apply="applyCorrection" />
      <div class="vb-recognized-list">
        <div v-for="(item,index) in recognition.items" :key="item.id" class="vb-recognized-item">
          <div>
            <strong>{{item.name||'待填写食物'}}</strong>
            <button v-if="!recognition.confirmed&&!confirming" type="button" class="vb-icon-button" :aria-label="'删除识别项'+(index+1)" @click="recognition.items.splice(index,1)"><AppIcon name="close" :size="14" /></button>
          </div>
          <div v-if="!recognition.confirmed&&!confirming" class="vb-recognition-matches">
            <button v-if="!selecting(item)" type="button" @click="openSelection(item)">不对？改选食物</button>
          </div>
          <div v-if="!recognition.confirmed&&!confirming&&selecting(item)" class="vb-photo-choose">
            <label>搜索实际食物<input :value="searchValue(item)" maxlength="100" placeholder="搜索食物名称" @input="updateSearch(item,$event.target.value)" /></label>
            <div class="vb-recognition-matches">
              <button v-for="food in choices(item)" :key="food.key" type="button" @click="match(item,food)">{{ food.name }}</button>
              <button v-if="searchValue(item).trim()" type="button" @click="useManual(item)">使用此名称，不绑定目录</button>
            </div>
          </div>
            <label class="vb-recognition-name">食物名称<input v-model="item.name" maxlength="100" :disabled="recognition.confirmed||confirming" :aria-label="'识别食物'+(index+1)+'名称'" @input="renameItem(item)" /></label>
            <label class="vb-recognition-weight">可食部<input v-model="item.grams" type="number" min="0.1" max="5000" step="0.1" :disabled="recognition.confirmed||confirming" :aria-label="'识别食物'+(index+1)+'克数'" placeholder="核对克数" @input="changeWeight(item)" />克</label>
            <small v-if="recognition.confirmed&&item.foodId">{{FOOD_BY_ID[item.foodId]?.source?'目录实测 · '+preview(item):'目录缺失营养值'}}</small>
            <small v-else-if="recognition.confirmed">{{item.aiEstimate?'AI 估算补缺 · '+estimateText(item):'未匹配目录；可保留未知或使用 AI 补估'}}</small>
          <small v-if="!recognition.confirmed" class="vb-data-note">{{item.uncertainty||'AI 估重，请按实际份量核对。'}}</small>
        </div>
      </div>
      <p v-if="!recognition.items.length" class="vb-data-note">没有识别到可靠的食物项目。可更换照片、重试或手动添加。</p>
      <div class="vb-recognition-actions">
        <button v-if="!recognition.confirmed&&!confirming" type="button" class="vb-text-button" :disabled="insufficientCredits('photo')" @click="recognize()">重新识别食物与重量</button>
        <button v-if="!recognition.confirmed&&!confirming" type="button" class="vb-text-button" @click="addOmitted">＋补充遗漏食物</button>
        <button type="button" class="vb-button vb-button-primary" :disabled="!canConfirm" @click="confirm()">{{ recognition.confirmed?'已加入本次选择':recognition.estimationStatus==='pending'?'正在补估…':confirming?'正在加入…':'确认并加入记录' }}</button>
      </div>
    </div>
  </section>
</template>


<style scoped>
.vb-recognition-name{display:grid;gap:6px;margin:8px 0;font-size:12px;color:var(--vb-muted)}
</style>

<script setup>
import WeeklyForecast from "../components/WeeklyForecast.vue";
import { computed } from 'vue';
import {accountUser,accountSyncStatus} from '../lib/storageScope.js';
import { ACTIVITIES } from '../lib/nutrition.js';
import AppIcon from '../components/AppIcon.vue';
const props=defineProps({ profile:Object,nutrition:Object,flags:Array,preferences:String });
const activity=computed(()=>ACTIVITIES.find(item=>item.key===props.profile.activity));
const emit=defineEmits(['edit','update:flags','update:preferences']);
const choices=['正在使用药物','孕期或哺乳期','有需要管理的健康状况','正在使用营养补充剂'];
function toggle(value,checked,flags){emit('update:flags',checked ? [...flags,value] : flags.filter(item=>item!==value));}
</script>
<template><div class="vb-page-title"><div><h1>个人档案</h1><p>可先跳过，稍后补充身体档案。</p></div><button class="vb-button vb-button-primary" @click="$emit('edit')"><AppIcon name="edit" :size="17" />修改基础档案</button></div><section class="vb-glass vb-profile-details"><div class="vb-section-heading"><h2>基础信息</h2><span class="vb-pill">{{ accountUser?(accountSyncStatus==='synced'?'账号已同步':'本机保存 · 账号同步状态见账号面板'):'游客本地保存' }}</span></div><dl><div><dt>生理性别</dt><dd>{{ profile.sex==='male'?'男性':profile.sex==='female'?'女性':'未填写' }}</dd></div><div><dt>年龄</dt><dd>{{ profile.age == null || profile.age === '' ? '未填写' : `${profile.age} 岁` }}</dd></div><div v-if="profile.age===0"><dt>月龄</dt><dd>{{ profile.ageMonths==null||profile.ageMonths===''?'未填写':profile.ageMonths+' 个月' }}</dd></div><div v-if="profile.physiologicalStage&&profile.physiologicalStage!=='general'"><dt>生理阶段</dt><dd>{{ ({pregnant:'孕期',lactating:'哺乳期',special:'需专业评估'})[profile.physiologicalStage] }}</dd></div><div><dt>身高</dt><dd>{{ profile.height == null || profile.height === '' ? '未填写' : `${profile.height} cm` }}</dd></div><div><dt>体重</dt><dd>{{ profile.weight == null || profile.weight === '' ? '未填写' : `${profile.weight} kg` }}</dd></div><div><dt>每日活动</dt><dd>{{ activity?.label || '未填写' }}</dd></div><div><dt>活动系数</dt><dd>{{ activity ? '× ' + activity.factor : '未填写' }}</dd></div></dl></section><div class="vb-profile-settings"><section class="vb-glass"><div class="vb-section-heading"><div><h2>饮食偏好</h2></div><AppIcon name="bowl" /></div><label class="vb-field"><span class="vb-sr-only">饮食偏好备注</span><textarea :value="preferences" rows="4" maxlength="200" placeholder="如：偏爱家常菜，不喜欢香菜…" @input="$emit('update:preferences',$event.target.value)" /></label></section><section class="vb-glass"><div class="vb-section-heading"><div><h2>需要谨慎核对的情况</h2></div><AppIcon name="shield" /></div><label v-for="choice in choices" :key="choice" class="vb-check-row"><input type="checkbox" :checked="flags.includes(choice)" @change="toggle(choice,$event.target.checked,flags)" /><span>{{ choice }}</span></label></section></div><WeeklyForecast /></template>

<style scoped>
.vb-profile-settings{gap:16px;margin-top:16px}
.vb-profile-settings>section{padding:18px 22px}
.vb-profile-settings .vb-section-heading{margin-bottom:12px}
.vb-profile-settings .vb-check-row{min-height:36px;padding:6px 0;font-size:13px}
.vb-profile-settings textarea{min-height:144px;resize:vertical}
@media(max-width:760px){
 .vb-profile-settings>section{padding:16px}
 .vb-profile-settings .vb-check-row{min-height:44px}
 .vb-profile-settings textarea{min-height:96px}
}
</style>

<script setup>
import {ref,onBeforeUnmount,onMounted,computed} from 'vue';
import {createSpeechInput,appendSpeechDraft} from '../lib/speechInput.js';
import {photoCorrections,correctPhotoItem} from '../lib/photoCorrection.js';
import {currentActor} from '../lib/storageScope.js';
const props=defineProps({items:Array});
const emit=defineEmits(['apply']);
const text=ref(''),voice=ref({phase:'idle'}),review=ref(null),note=ref('');
const actor=currentActor();
const idle=computed(()=>voice.value.phase==='idle');
const speech=createSpeechInput({host:window,onState:s=>voice.value=s,onTranscript:value=>{
  if(actor!==currentActor())return;
  text.value=appendSpeechDraft(text.value,value).text;
  compare();
}});
function compare(){
  review.value=photoCorrections(text.value,props.items);
  note.value='';
}
function apply(row){
  if(actor!==currentActor()||!idle.value||row.applied||!row.target)return;
  const index=props.items.findIndex(x=>x.id===row.target);
  if(index<0&&row.target!=='new'){note.value='照片项目已更改，请重新比对。';return;}
  if(index>=0&&review.value.rows.some(x=>x.applied&&x.target===row.target)){
    note.value='这项已经修改过，请换一个对应项或重新比对。';
    return;
  }
  if(index<0&&props.items.length>=12){note.value='最多核对 12 项食物。';return;}
  try{
    const next=correctPhotoItem(props.items[index],row);
    emit('apply',index,next);
    row.applied=true;
    note.value='已更新照片草稿，请在下方核对目录、重量和重复项。';
  }catch(e){note.value=e.message;}
}
function pause(){if(document.hidden)speech.cancel();}
onMounted(()=>document.addEventListener('visibilitychange',pause));
onBeforeUnmount(()=>{speech.dispose();document.removeEventListener('visibilitychange',pause);});
</script>
<template>
<details class="photo-check" @toggle="!$event.target.open&&speech.cancel()">
 <summary>语音或文字纠正照片</summary>
 <p>说出实际食物和份量，例如“米饭 100 克，鸡蛋 1 个”。停止后录音上传本站识别，未吃的食物请在下方手动删除。</p>
 <textarea v-model="text" aria-label="照片补充说明" :disabled="!idle" maxlength="1200" rows="2" placeholder="米饭 100 克，鸡蛋 1 个" @input="review=null;note=''" />
 <div class="actions">
  <button type="button" class="vb-button vb-button-quiet" :disabled="voice.phase==='stopping'" @click="idle?speech.start():speech.stop()">{{idle?'语音补充':'停止录音'}}</button>
  <button type="button" class="vb-button vb-button-primary" :disabled="!idle||!text.trim()" @click="compare">与照片比对</button>
 </div>
 <p role="status">{{voice.message}} {{note}}</p>
 <template v-if="review">
  <p v-if="review.warning">{{review.warning}}</p>
  <p v-if="!review.rows.length">未提取出食物，请补充名称和克数。</p>
  <div v-for="(row,i) in review.rows" :key="i" class="check-row">
   <strong>{{row.name}} · {{row.estimated?'估算':'说明中的重量'}}</strong>
   <div class="actions">
    <select v-model="row.target" :aria-label="row.name+'对应照片项'" :disabled="row.applied">
     <option disabled value="">{{row.ambiguous?'有多个同名项':'请选择对应项'}}</option>
     <option v-for="(x,j) in items" :key="x.id" :value="x.id">第 {{j+1}} 项 · {{x.name}} {{x.grams||'待核对'}} g</option>
     <option value="new">补充为新食物</option>
    </select>
    <label><input v-model="row.grams" type="number" min="0.1" max="5000" step="0.1" :aria-label="row.name+'修正克数'" :disabled="row.applied" /> 克</label>
    <button type="button" class="vb-text-button" :disabled="row.applied||!idle||!row.target" @click="apply(row)">{{row.applied?'已应用':row.target==='new'?'补录':'应用修改'}}</button>
   </div>
  </div>
 </template>
</details>
</template>
<style scoped>
.photo-check{padding:14px;border-radius:20px;background:#4ca38d12;min-width:0}
summary{cursor:pointer;font-weight:600}
textarea{width:100%;resize:vertical}
.actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:8px}
select{max-width:100%;min-width:0}
input{width:90px}
.check-row{border-top:1px solid #528e8044;padding-block:10px}
</style>

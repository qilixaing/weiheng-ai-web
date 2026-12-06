import {FOOD_BY_ID} from '../data/catalogue.js';
import {validDate,todayDate,recordEntries,makeRecord} from './foodNutrition.js';
import {createNutritionSnapshot} from './nutritionSnapshot.js';

// Called only after the card's explicit confirmation. Never treats a catalogue
// search hit as proof of food identity; unselected items retain unknown nutrients.
export function appendConfirmedVoiceRecord(previous,payload){
 if(!payload||!validDate(payload.date)||payload.date>todayDate()||!['breakfast','lunch','dinner','snack','unspecified'].includes(payload.meal)||!Array.isArray(payload.items)||!payload.items.length||payload.items.length>12||!/^[a-f0-9-]{36}$/i.test(payload.confirmationId||''))throw Error('请核对语音记录的日期、餐次和食物。');
 if(previous&&previous.date!==payload.date)throw Error('记录日期已变化，请重新确认。');
 const entries=payload.items.map((item,index)=>{
  const food=item.foodId&&Object.hasOwn(FOOD_BY_ID,item.foodId)?FOOD_BY_ID[item.foodId]:null,grams=Number(item.grams),name=String(food?.name||item.name||'').trim();
  if(item.foodId&&!food||!name||name.length>100||!Number.isFinite(grams)||grams<0.1||grams>5000)throw Error('请为每项食物填写 0.1～5000 克，并确认具体食物。');
  return{id:'voice-'+payload.confirmationId+'-'+index,foodId:food?.key||null,name,grams,meal:payload.meal,source:'voice',estimated:!!item.estimated,referenceConfirmed:true,...(food?{nutritionSnapshot:createNutritionSnapshot(food)}:{})};
 });
 const saved=recordEntries(previous),existing=entries.filter(item=>saved.some(x=>x.id===item.id));
 if(existing.length===entries.length)return{record:previous,entries:[],duplicate:true};
 if(existing.length)throw Error('这次语音已有部分记录，请打开日记核对，避免重复添加。');
 if(saved.length+entries.length>300)throw Error('当天食物已达到 300 项，请核对后再添加。');
 return{record:makeRecord({...previous,date:payload.date,entries:[...saved,...entries]},previous),entries,duplicate:false};
}

export function mergeConfirmedVoiceIntoDraft(draft,record,entries){
 if(!draft)return;
 if(Array.isArray(draft.savedEntries))draft.savedEntries=recordEntries(record);
 else for(const entry of entries)if(!draft.entries.some(item=>item.id===entry.id))draft.entries.push(entry);
}

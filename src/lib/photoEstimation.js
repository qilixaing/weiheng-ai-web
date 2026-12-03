import {createNutritionSnapshot,applyAiEstimatesToEntries} from './nutritionSnapshot.js';
import {FOOD_BY_ID} from '../data/catalogue.js';

const macros=['energy','protein','carbs','fat'];
export const photoEstimateBasis=item=>JSON.stringify([item.name?.trim(),Number(item.grams),item.reviewReason==='state_mismatch'?null:item.foodId||null]);
export function photoNutritionEntries(items){
 const entries=items.map(item=>{const foodId=item.reviewReason==='state_mismatch'?null:item.foodId||null;return {...item,foodId,referenceConfirmed:true,nutritionSnapshot:createNutritionSnapshot(FOOD_BY_ID[foodId])};});
 return applyAiEstimatesToEntries(entries,items.flatMap((item,index)=>item.aiEstimate?.basis===photoEstimateBasis(item)?[{...item.aiEstimate,entryId:String(index)}]:[]));
}
export function missingPhotoNutrition(items){
 return photoNutritionEntries(items).map((entry,index)=>({entry,index})).filter(({entry})=>macros.some(id=>entry.nutritionSnapshot?.values?.[id]==null&&!entry.nutritionSnapshot?.ranges?.[id]));
}
export function attachPhotoEstimates(items,missing,result){
 if(!Array.isArray(result.estimates)||result.estimates.length!==missing.length)throw Error('AI 补估结果不完整，请重试。');
 const seen=new Set(),updated=items.map(item=>({...item}));
 for(const estimate of result.estimates){
  const position=Number(estimate.entryId),target=missing[position];
  if(!Number.isInteger(position)||!target||seen.has(position))throw Error('AI 补估条目不匹配，请重试。');
  seen.add(position);
  updated[target.index].aiEstimate={...estimate,model:result.model,generatedAt:result.generatedAt,entryId:String(target.index),basis:photoEstimateBasis(items[target.index])};
 }
 if(missingPhotoNutrition(updated).length)throw Error('AI 补估结果不完整，请重试。');
 return updated;
}
// Share only in-flight requests across remounts; estimates persist with their exact name/portion basis.
export const photoEstimationJobs=new Map();

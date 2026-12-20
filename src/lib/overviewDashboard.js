import {overviewDisplayProfile,OVERVIEW_EXAMPLE_PROFILE} from './overviewPreview.js';
import {overviewNutrition} from './lifeStageNutrition.js';
import {calculateIntake,recordEntriesWithAiEstimates} from './foodNutrition.js';
import {energyTrendRows} from './intakeAnalysis.js';
import {estimateMidpoint} from './nutritionEstimate.js';
const value=total=>total?.range?estimateMidpoint(total.range):typeof total?.value==='number'?total.value:null;
// Pure presentation model. No storage, synthetic food records, or AI requests.
export function overviewDashboard(profile,records=[],reports=[],date){
 const displayProfile=overviewDisplayProfile(profile),nutrition=overviewNutrition(displayProfile);
 const record=records.find(r=>r.date===date),entries=recordEntriesWithAiEstimates(record,reports),intake=calculateIntake(entries);
 // A saved name and weight alone do not supply nutrient data. Zero is a valid intake.
 const preview=!['energy','protein','fat','carbs'].some(id=>Number.isFinite(value(intake.totals[id])));
 const macros=(nutrition?.macros||[]).map(m=>({...m,id:m.id==='carbohydrate'?'carbs':m.id,value:preview?m.grams:value(intake.totals[m.id]),target:typeof m.grams==='number'?m.grams:null}));
 const energy=preview?nutrition?.tdee??null:value(intake.totals.energy);
 const status=preview?(displayProfile===OVERVIEW_EXAMPLE_PROFILE?'示例档案 · 每日参考':'个人档案 · 每日参考'):intake.totals.energy.range?'已记录摄入 · 含 AI 估算':intake.totals.energy.complete?'当日摄入合计':'已记录摄入 · 已知小计';
 return {displayProfile,nutrition,macros,preview,energy,status,entryCount:entries.length,trend:energyTrendRows(records,date,7,reports)};
}

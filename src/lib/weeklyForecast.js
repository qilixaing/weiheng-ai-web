import {recordEntries,calculateIntake,todayDate} from './foodNutrition.js';
export function weeklyForecast(records,today=todayDate()){
 const days=new Map();
 for(const record of records||[]){
  const offset=(Date.parse(today)-Date.parse(record.date))/86400000;
  if(!Number.isInteger(offset)||offset<1||offset>56)continue;
  days.set(offset,calculateIntake(recordEntries(record)).totals);
 }
 return ['energy','protein','carbs','fat'].map(key=>{
  const weeks=Array.from({length:8},(_,i)=>{
   const values=[];
   for(let j=1;j<=7;j++){
    const total=days.get((7-i)*7+j)?.[key];
    if(total?.complete&&!total.range&&Number.isFinite(total.value))values.push(total.value);
   }
   return {n:values.length,mean:values.length>=4?values.reduce((s,x)=>s+x,0)/values.length:null};
  });
  function predict(end){
   const w=weeks.slice(end-3,end);
   return w.some(x=>x.mean===null)?null:w.reduce((s,x,i)=>s+x.mean*(i+1),0)/6;
  }
  const errors=[];
  for(let end=3;end<8;end++){
   const guess=predict(end);
   if(guess!==null&&weeks[end].mean!==null)errors.push(Math.abs(weeks[end].mean-guess));
  }
  return {key,weeks,next:predict(8),samples:errors.length,mae:errors.length?errors.reduce((s,x)=>s+x,0)/errors.length:null};
 });
}

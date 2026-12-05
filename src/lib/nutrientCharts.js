import {MEALS,calculateIntake,formatNutrient,formatTotal} from './foodNutrition.js';
import {estimateMidpoint} from './nutritionEstimate.js';
const finite=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0;
const point=total=>total?.range?estimateMidpoint(total.range):finite(total?.value)?total.value:null;
const number=(n,unit)=>n===null?'暂无数据':`${formatNutrient(n)} ${unit}`;
/** Classification only: every metric is retained once; intake stays unknown when missing. */
export function nutrientChartGroups(charts,section){
 const definitions=section==='维生素'?[
  {id:'b-vitamins',name:'B 族维生素',ids:['b1','b2','b6','b12','folate']},
  {id:'fat-soluble',name:'脂溶性维生素',ids:['vitaminA','vitaminD','vitaminE','vitaminK']},
  {id:'vitamin-c',name:'维生素 C',ids:['vitaminC']}
 ]:section==='矿物质'?[
  {id:'major-minerals',name:'常量矿物质',ids:['calcium','magnesium','phosphorus','potassium','sodium']},
  {id:'trace-minerals',name:'微量矿物质',ids:['iron','zinc','copper','manganese','selenium','iodine']}
 ]:null;
 if(!definitions)return [{id:'all',name:section,items:charts,collapsible:false}];
 const assigned=new Set(definitions.flatMap(d=>d.ids));
 const groups=definitions.map(d=>({id:d.id,name:d.name,items:charts.filter(c=>d.ids.includes(c.id)),collapsible:true})).filter(g=>g.items.length);
 const remaining=charts.filter(c=>!assigned.has(c.id));
 if(remaining.length)groups.push({id:'remaining',name:'其他'+section,items:remaining,collapsible:true});
 return groups;
}
/** Each metric keeps its own unit/scale. Unknown values never become zero bars. */
export function nutrientChartRows(rows,entries=[]){
 const meals=MEALS.flatMap(([id,name])=>{const selected=entries.filter(e=>(e.meal||'unspecified')===id);return selected.length?[{name,totals:calculateIntake(selected).totals}]:[];});
 return rows.map(row=>{
  const value=point(row),reference=row.reference;
  const compatible=finite(reference?.value)&&reference.value>0&&reference.unit===row.unit&&row.id!=='vitaminE'&&!reference.kind?.startsWith('年龄组');
  const compare=value!==null&&compatible&&typeof row.ratio==='number'&&Number.isFinite(row.ratio);
  const mode=compare?'compare':value===null&&compatible?'reference':'meals';
  const bars=mode==='meals'?meals.map(meal=>({label:meal.name,value:point(meal.totals[row.id]),unit:row.unit,kind:meal.totals[row.id]?.range?'estimate':'intake'})):[{label:row.range?'已记录（含 AI 估算）':'已记录摄入',value,unit:row.unit,kind:row.range?'estimate':'intake'},{label:`每日参考 · ${reference.kind}`,value:reference.value,unit:reference.unit,kind:'reference'}];
  const maximum=Math.max(0,...bars.filter(bar=>bar.value!==null).map(bar=>bar.value));
  const chartBars=bars.map(bar=>({...bar,text:number(bar.value,bar.unit),width:bar.value===null?null:maximum>0?bar.value/maximum*100:0}));
  const note=mode==='compare'?'同一指标、同一单位对照；参考量不代表达标线或健康评分。':mode==='reference'?'当前仅有每日参考量；尚无摄入数值，不按 0 计算。':reference&&!compatible?'单位或参考口径不同，按餐次展示已记录摄入，不计算参考占比。':'按餐次展示已有数值；不据此判断全天是否充足。';
  const status=value===null?'暂无数据':row.range?'含 AI 估算':row.complete?'已记录合计':'已知小计';
  // Compact grouped view uses the same scale as the detailed plot. Never compare incompatible or incomplete totals.
  const comparisonBars=mode==='meals'?[
   {label:row.range?'摄入（含 AI 估算）':'已记录摄入',value,text:formatTotal(row)+(value===null?'':' '+row.unit),width:null,kind:row.range?'estimate':'intake'},
   {label:'每日参考',value:reference?.value??null,text:reference?number(reference.value,reference.unit):'暂无适用参考',width:null,kind:'reference'}
  ]:chartBars;
  const comparisonNote=mode==='meals'?(reference&&!compatible?'口径不同，不作长度对比。':reference?'数据不完整，不计算参考占比。':'暂无可比参考，仅展示已记录数值。'):'';
  return {...row,value,mode,status,note,comparisonBars,comparisonNote,bars:chartBars,maximum,valueText:formatTotal(row),accessible:[`${row.name}：${number(value,row.unit)}${value===null?'':'，'+status}`,chartBars.length?chartBars.map(bar=>`${bar.label} ${bar.text}`).join('；'):null,note].filter(Boolean).join('。')};
 });
}

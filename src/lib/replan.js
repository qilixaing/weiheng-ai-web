import {searchMeals} from './mealSearch.js';
export async function rpc(method,params,signal){
 const id=crypto.randomUUID();
 const response=await fetch('/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id,method,params}),signal:AbortSignal.any([signal,AbortSignal.timeout(8000)])});
 if(!response.ok)throw Error('服务不可用');
 const data=await response.json();
 if(data.id!==id||data.error||!data.result)throw Error('工具响应异常');
 if(data.result.isError)throw Error(data.result.content?.[0]?.text||'计算失败');
 return data.result;
}
export async function replan({raw,targets,votes,history,missing,signal,log,request=rpc}){
 const menu=raw.availableFoods.filter(x=>!missing.includes(x.foodId));
 const next={...raw,availableFoods:menu};
 let report=searchMeals(next,targets,votes,history);
 log('重新筛选 · 去掉 '+(raw.availableFoods.length-menu.length)+' 项售罄食物，排除 '+report.stats.excluded+' 项限制食物，找到 '+report.stats.feasible+' 组', {label:'筛选可用食物'});
 if(!report.best.length && Number(targets.maxEnergy)>0 && report.stats.outside){
  report=searchMeals(next,targets,votes,history,{adjust:true});
  log('按能量和蛋白质调整单项份量，整份计价 · 找到 '+report.stats.feasible+' 组', {label:'调整份量'});
 }
 const choices=report.best;
 if(!choices.length){
  if(report.stats.unknown)log('部分组合缺少价格或营养资料，未纳入。', {label:'核对数据'});
  if(report.stats.over)throw Error('最低需 '+report.lowest.toFixed(2)+' 元，超出预算 '+(report.lowest-Number(raw.budget)).toFixed(2)+' 元。原有约束已保留。');
  if(!menu.length)throw Error('备选已售罄，请添加其他食物。原有约束已保留。');
  throw Error('请补充可购买的备选食物，原有约束已保留。');
 }
 const init=await request('initialize',{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'weiheng-plan',version:'1'}},signal);
 log('连接 '+init.serverInfo.name+' · '+init.protocolVersion, {label:'连接 MCP 服务',tool:'initialize'});
 const tools=await request('tools/list',{},signal);
 if(!tools.tools.some(x=>x.name==='calculate_nutrition'))throw Error('营养计算工具不可用');
 log('发现 '+tools.tools.length+' 个只读工具，选用 calculate_nutrition', {label:'查找营养工具',tool:'tools/list'});
 for(const [i,choice] of choices.entries()){
  signal.throwIfAborted();
  const items=choice.items.map(({foodId,grams})=>({foodId,grams}));
  log('第 '+(i+1)+' 轮 · '+choice.items.map(x=>x.name+' '+x.grams+'g').join('、'), {label:'准备候选方案'});
  const start=Date.now();
  try{
   const response=await request('tools/call',{name:'calculate_nutrition',arguments:{items}},signal);
   const {items:facts,totals,dataVersion}=JSON.parse(response.content[0].text);
   if(!Array.isArray(facts)||facts.length!==items.length||!items.every(x=>facts.some(y=>x.foodId===y.foodId&&x.grams===y.grams)))throw Error('样本或重量不一致');
   for(const key of ['energy','protein']){
    const t=totals[key];
    if(t.complete!==true||!Number.isFinite(t.value)||Math.abs(t.value-choice[key])>0.00001)throw Error('营养数据不一致或不完整');
   }
   log(totals.energy.value.toFixed(2)+' kcal · 蛋白质 '+totals.protein.value.toFixed(2)+' g · '+dataVersion+' · '+(Date.now()-start)+' ms', {label:'核对营养结果',tool:'tools/call',inputSummary:'calculate_nutrition · '+items.map(x=>x.foodId+' '+x.grams+' g').join('、')});
   return choice;
  }catch(e){signal.throwIfAborted();log('未通过 · '+e.message+' · '+(Date.now()-start)+' ms', {label:'复核未通过',tool:'tools/call',inputSummary:'calculate_nutrition · '+items.map(x=>x.foodId+' '+x.grams+' g').join('、'),failed:true});}
 }
 throw Error('候选均未通过工具校验，请检查服务或更换备选。');
}

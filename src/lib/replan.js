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
 const report=searchMeals(next,targets,votes,history);
 log('重新筛选 · 去掉 '+(raw.availableFoods.length-menu.length)+' 项售罄食物，排除 '+report.stats.excluded+' 项限制食物，找到 '+report.stats.feasible+' 组');
 const choices=report.best;
 // Re-solve a failed upper bound with one smaller portion. Keep full purchase cost.
 if(!choices.length&&Number(targets.maxEnergy)>0&&report.stats.outside){
  const seen=new Set();
  for(const ratio of [.75,.5]){
   for(const entry of menu){
    if(entry.grams*ratio<.1)continue;
    const reduced=menu.map(x=>x===entry?{...x,grams:Math.round(x.grams*ratio*10)/10}:x);
    const retry=searchMeals({...next,availableFoods:reduced},targets,votes,history);
    for(const candidate of retry.best){
     const key=JSON.stringify(candidate.items);
     if(!seen.has(key)){choices.push(candidate);seen.add(key);}
    }
   }
   log('调整单项至 '+ratio*100+'% 份量，仍按整份计价 · 找到 '+choices.length+' 组');
   if(choices.length)break;
  }
  choices.sort((a,b)=>b.score-a.score).splice(3);
 }
 if(!choices.length){
  if(report.stats.unknown)log('部分组合缺少价格或营养资料，未纳入。');
  if(report.stats.over)log('满足营养要求最低需 '+report.lowest.toFixed(2)+' 元，未放宽预算。');
  throw Error('请补充可购买的备选食物，原有约束已保留。');
 }
 const init=await request('initialize',{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'weiheng-plan',version:'1'}},signal);
 log('连接 '+init.serverInfo.name+' · '+init.protocolVersion);
 const tools=await request('tools/list',{},signal);
 if(!tools.tools.some(x=>x.name==='calculate_nutrition'))throw Error('营养计算工具不可用');
 log('发现 '+tools.tools.length+' 个只读工具，选用 calculate_nutrition');
 for(const [i,choice] of choices.entries()){
  signal.throwIfAborted();
  const items=choice.items.map(({foodId,grams})=>({foodId,grams}));
  log('第 '+(i+1)+' 轮 · '+choice.items.map(x=>x.name+' '+x.grams+'g').join('、'));
  const start=Date.now();
  try{
   const response=await request('tools/call',{name:'calculate_nutrition',arguments:{items}},signal);
   const {items:facts,totals,dataVersion}=JSON.parse(response.content[0].text);
   if(facts.length!==items.length||!items.every(x=>facts.some(y=>x.foodId===y.foodId&&x.grams===y.grams)))throw Error('样本或重量不一致');
   for(const key of ['energy','protein']){
    const t=totals[key];
    if(!t.complete||!Number.isFinite(t.value)||Math.abs(t.value-choice[key])>0.00001)throw Error('营养数据不一致或不完整');
   }
   log('通过 · '+dataVersion+' · '+(Date.now()-start)+' ms');
   return choice;
  }catch(e){signal.throwIfAborted();log('未通过 · '+e.message+' · '+(Date.now()-start)+' ms');}
 }
 throw Error('候选均未通过工具校验，请检查服务或更换备选。');
}

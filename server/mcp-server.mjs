import { ALL_FOODS, FOOD_BY_ID, FOOD_DATA_VERSION, rankFoods } from '../src/data/catalogue.js';
import { calculateIntake, portion } from '../src/lib/foodNutrition.js';
import { calculateNutrition } from '../src/lib/nutrition.js';

const schemas = [
 {name:'search_foods',description:'只读检索本地食物目录；返回实际目录 ID。不能证明食堂有售或替代具体样本详情。',inputSchema:{type:'object',properties:{query:{type:'string',maxLength:80},limit:{type:'integer',minimum:1,maximum:10}},required:['query'],additionalProperties:false}},
 {name:'get_food_detail',description:'只读读取具体目录 ID 的加工状态、来源和每 100 克可食部数据；缺失值保持未知。',inputSchema:{type:'object',properties:{foodId:{type:'string'}},required:['foodId'],additionalProperties:false}},
 {name:'calculate_nutrition',description:'按已核对的目录 ID 和可食部克数作确定性计算；不补造缺失营养值。',inputSchema:{type:'object',properties:{items:{type:'array',minItems:1,maxItems:8,items:{type:'object',properties:{foodId:{type:'string'},grams:{type:'number',minimum:0.1,maximum:5000}},required:['foodId','grams'],additionalProperties:false}}},required:['items'],additionalProperties:false}},
 {name:'compare_with_targets',description:'只读比较本餐小计与请求中提供的适用成人档案目标；不是全天达标或医疗结论。',inputSchema:{type:'object',properties:{items:{type:'array',minItems:1,maxItems:8,items:{type:'object',properties:{foodId:{type:'string'},grams:{type:'number',minimum:0.1,maximum:5000}},required:['foodId','grams'],additionalProperties:false}},profile:{type:'object'}},required:['items','profile'],additionalProperties:false}},
];
const output = value => ({content:[{type:'text',text:JSON.stringify(value)}],isError:false});
const errorResult = message => ({content:[{type:'text',text:message}],isError:true});
const rpcError = (id,code,message) => ({jsonrpc:'2.0',id,error:{code,message}});
function checkedItems(args){
 if(!Array.isArray(args?.items)||args.items.length<1||args.items.length>8)throw Error('食物条目须为 1–8 项。');
 const items=args.items.map(item=>{
  if(!item||Object.keys(item).some(key=>!['foodId','grams'].includes(key))||typeof item.foodId!=='string'||!Object.hasOwn(FOOD_BY_ID,item.foodId)||typeof item.grams!=='number'||!Number.isFinite(item.grams)||item.grams<0.1||item.grams>5000)throw Error('请核对目录食物 ID 和 0.1–5000 克可食部份量。');
  return{foodId:item.foodId,grams:item.grams};
 });
 if(new Set(items.map(item=>item.foodId)).size!==items.length)throw Error('同一食物不能重复，请合并份量。');
 return items;
}
function execute(name,args){
 if(!args||typeof args!=='object'||Array.isArray(args))throw Error('工具参数必须是对象。');
 if(name==='search_foods'){
  if(typeof args.query!=='string'||!args.query.trim()||args.query.length>80||args.limit!==undefined&&(!Number.isInteger(args.limit)||args.limit<1||args.limit>10)||Object.keys(args).some(key=>!['query','limit'].includes(key)))throw Error('检索词或条数不符合要求。');
  const rows=rankFoods(args.query,ALL_FOODS.length).slice(0,args.limit||5);
  return{query:args.query,foods:rows.map(({food})=>({foodId:food.key,name:food.name,state:food.state,source:food.source?.id||null})),dataVersion:FOOD_DATA_VERSION};
 }
 if(name==='get_food_detail'){
  if(typeof args.foodId!=='string'||Object.keys(args).some(key=>key!=='foodId'))throw Error('请提供一个目录食物 ID。');
  if(!Object.hasOwn(FOOD_BY_ID,args.foodId))throw Error('本地目录没有该食物 ID。');
  const food=FOOD_BY_ID[args.foodId];
  return{foodId:food.key,name:food.name,state:food.state,basis:'每 100 克可食部',per100:food.nutrients,source:food.source||null,dataVersion:FOOD_DATA_VERSION};
 }
 if(name==='calculate_nutrition'||name==='compare_with_targets'){
  if(Object.keys(args).some(key=>!['items',...(name==='compare_with_targets'?['profile']:[])].includes(key)))throw Error('存在未授权的工具参数。');
  const items=checkedItems(args);
  const entries=items.map((item,index)=>({id:`mcp-${index}`,foodId:item.foodId,grams:item.grams,meal:'unspecified',source:'catalogue',referenceConfirmed:true}));
  const intake=calculateIntake(entries);
  const facts=items.map(item=>{const food=FOOD_BY_ID[item.foodId];return{foodId:food.key,name:food.name,grams:item.grams,source:food.source?.id||null,portion:portion(food,item.grams)};});
  if(name==='calculate_nutrition')return{basis:intake.basis,items:facts,totals:intake.totals,dataVersion:FOOD_DATA_VERSION};
  const targets=calculateNutrition(args.profile);
  if(!targets)return{targetsAvailable:false,reason:'档案缺失或不适用当前成人目标公式。',comparison:[],dataVersion:FOOD_DATA_VERSION};
  return{targetsAvailable:true,basis:'本餐占每日参考的比例；记录不保证覆盖全天',comparison:['energy','protein','carbs','fat'].map(id=>{const amount=intake.totals[id],target=id==='energy'?targets.tdee:targets.macros.find(item=>item.id===id)?.grams;return{id,mealValue:amount.complete?amount.value:null,dailyTarget:target,share:amount.complete&&typeof amount.value==='number'?amount.value/target:null,missing:amount.missing};}),dataVersion:FOOD_DATA_VERSION};
 }
 throw Error('工具不在只读白名单中。');
}
export function inspectMcpTools(){
 return {listed:schemas,sample:execute('search_foods',{query:'大白菜',limit:2})};
}
export function callMcpTool(name, args) {
 if (!schemas.some(tool=>tool.name===name)) return errorResult('工具不在只读白名单中。');
 try { return output(execute(name,args)); }
 catch (error) { return errorResult(error.message); }
}
export function createMcpHandler(){
 return async(req,res,url)=>{
  if(url.pathname!=='/mcp')return false;
  const send=value=>{res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
  if(req.method!=='POST'){res.writeHead(405,{'Allow':'POST'});res.end();return true;}
  let body='',size=0;
  try{for await(const chunk of req){size+=chunk.length;if(size>16000)throw Error('请求过大');body+=chunk;} }
  catch{send(rpcError(null,-32600,'请求过大或无法读取。'));return true;}
  let request;try{request=JSON.parse(body);}catch{send(rpcError(null,-32700,'JSON 解析失败。'));return true;}
  const id=request?.id??null;
  if(request?.jsonrpc!=='2.0'||typeof request.method!=='string'||!['string','number'].includes(typeof id)){send(rpcError(id,-32600,'JSON-RPC 请求格式无效。'));return true;}
  if(request.method==='initialize'){send({jsonrpc:'2.0',id,result:{protocolVersion:'2025-03-26',capabilities:{tools:{}},serverInfo:{name:'weiheng-readonly-foods',version:'1.0.0'}}});return true;}
  if(request.method==='tools/list'){send({jsonrpc:'2.0',id,result:{tools:schemas}});return true;}
  if(request.method==='tools/call'){
   const name=request.params?.name,args=request.params?.arguments||{};
   send({jsonrpc:'2.0',id,result:callMcpTool(name,args)});return true;
  }
  send(rpcError(id,-32601,'未知方法。'));return true;
 };
}
export const handleMcp=createMcpHandler();

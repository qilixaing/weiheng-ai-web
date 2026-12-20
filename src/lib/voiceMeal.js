// Parsing proposes editable portions only. It never saves or assigns nutrition samples.
const numberPattern='(?:\\d+(?:\\.\\d+)?|[零〇一二两三四五六七八九十百千点半]+|one|two|three|four|five|six|seven|eight|nine|ten|half)';
const unitPattern='(?:公斤|千克|kg\\b|grams?\\b|克|g\\b|斤|两|毫升|ml\\b|碗|杯|个|只|根|片|份|块)';
const englishNumbers={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,half:0.5};
const weights={克:1,g:1,gram:1,grams:1,公斤:1000,千克:1000,kg:1000,斤:500,两:50};
export function spokenNumber(text){
 if(/^[\d.]+$/.test(text))return Number(text);if(englishNumbers[text.toLowerCase()])return englishNumbers[text.toLowerCase()];
 if(text==='半')return 0.5;
 const digits={零:0,〇:0,一:1,二:2,两:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9};
 if(/^[零〇一二两三四五六七八九]+$/.test(text))return Number([...text].map(x=>digits[x]).join(''));
 // Colloquial 一百二 can mean 120; do not silently turn it into 102 grams.
 if(/[百千][一二两三四五六七八九]$/.test(text))return NaN;
 if(text.includes('点')){const[a,b]=text.split('点');return spokenNumber(a)+Number('0.'+[...b].map(x=>digits[x]).join(''));}
 let total=0,current=0;
 for(const char of text){if(char in digits)current=digits[char];else if({十:10,百:100,千:1000}[char]){total+=(current||1)*{十:10,百:100,千:1000}[char];current=0;}else return NaN;}
 return total+current;
}
function foodText(value){return value.replace(/^(?:帮我记录|记录一下|记录|我|今天|昨天|早上|中午|晚上|早餐|早饭|午餐|午饭|晚餐|晚饭|加餐|夜宵|宵夜|吃了|吃过|吃|喝了|喝|还有|再加|加了|了|和|的|是|I\s+ate|I\s+had|of)\s*/gi,'').trim().replace(/[。.!！?？]+$/,'').trim();}
const greetingWords='hello|hi|hey|你好|您好|哈喽|哈啰|哈罗|嗨|嘿|大家好|早上好|晚上好|谢谢|thank\\s+you|thanks';
const greetingPrefix=new RegExp('^(?:(?:'+greetingWords+')(?=$|[\\s,，、。.!！:：;；]|'+greetingWords+'|我|今天|记录|帮我|吃|喝)[\\s,，、。.!！:：;；]*)+','i');
function stripGreeting(value){
 const rest=value.replace(greetingPrefix,'');
 // Preserve product names such as Hello Kitty蛋糕 / Hi-C饮料. A greeting
 // may be removed only on its own or immediately before an intake cue.
 return rest!==value&&(!rest||/^(?:我|今天|昨天|早上|中午|晚上|早餐|午餐|晚餐|记录|帮我|吃|喝|I\s+(?:ate|had|drank)\b)/i.test(rest))?rest:value;
}
const cleanFood=value=>{let before;value=value.trim();do{before=value;value=foodText(stripGreeting(value));}while(before!==value);return value.replace(/(?:吃了|吃过|喝了|喝过)$/,'').replace(/\s*(?:谢谢|麻烦了|就这些|就是这些|thanks|thank you)[。.!！]*$/i,'').trim();};
function portion(name,number,unit){
 if(unit in weights)return{grams:number*weights[unit],estimated:false,basis:`录音重量：${number}${unit}`} ;
 if(/毫升|ml/.test(unit))return{grams:null,estimated:true,basis:`录音为 ${number}${unit}，请核对并填写重量；不把体积直接当作克数。`};
 let each=null;
 if(/^(?:(?:白|熟|蒸|煮熟的?)?米饭|(?:cooked )?rice)$/i.test(name)&&unit==='碗')each=150;
 else if(/^(?:(?:烤|卤|炸|煮)?鸡(?:大|小)?腿|chicken\s+(?:legs?|drumsticks?)|drumsticks?)$/i.test(name)&&/个|只/.test(unit))each=100;
 else if(/^(?:鸡蛋|水煮蛋|水煮鸡蛋|煮鸡蛋|煎鸡蛋|eggs?)$/i.test(name)&&/个|只/.test(unit))each=50;
 else if(/^(?:香蕉|bananas?)$/i.test(name)&&/根|个/.test(unit))each=100;
 else if(/^(?:牛奶|milk)$/i.test(name)&&unit==='杯')each=200;
 return{grams:each===null?null:Math.round(number*each*10)/10,estimated:true,basis:each===null?`录音份量：${number}${unit}，请补充可食部克数。`:`份量估算：${number}${unit} × ${each} 克可食部；大小、生熟和骨皮需核对。`};
}
export function parseVoiceMeal(value){
 const text=String(value||'').trim().slice(0,1200),items=[],warnings=[];
 const meal=/加餐|夜宵|宵夜/.test(text)?'snack':/早餐|早饭|早上/.test(text)?'breakfast':/午饭|午餐|中午/.test(text)?'lunch':/晚饭|晚餐|晚上/.test(text)?'dinner':'unspecified';
 if(/[?？]|多少|怎么|如何|够不够|(?:不要|别|不)记录|删除|修改|改成|明天|计划|安排|准备|\b(?:what|how|tomorrow)\b/i.test(text))return{items:[],meal,warning:''};
 if(/昨天|前天/.test(text))warnings.push('原文提到过去日期，请核对卡片日期。');
 // English count expressions are made explicit without changing the named food.
 const expanded=text.replace(new RegExp('('+numberPattern+')\\s+(?=(?:eggs?|bananas?|chicken\\s+(?:legs?|drumsticks?))\\b)','gi'),'$1个');
 let foodContext=false;
 for(let clause of expanded.split(/[,，、;；\n]|还有|以及|和|然后|\s+and\s+/i)){
  const hasFoodIntent=/记录|吃|喝|\bI\s+(?:ate|had|drank)\b/i.test(clause);
  if(/(?:没|没有|未|还没|不)(?:吃|喝)|不要|别吃|别喝/i.test(clause)){warnings.push('未加入否定或未食用的描述。');continue;}
  if(new RegExp('(?:[-−]\\s*\\d+(?:\\.\\d+)?|负[零一二两三四五六七八九十百千点\\d]+)\\s*'+unitPattern,'i').test(clause)){warnings.push('未采用负数份量，请核对原文。');continue;}
  const verb=clause.match(/吃了|吃过|喝了|喝过|I\s+ate|I\s+had|I\s+drank/i);
  if(verb){const before=cleanFood(clause.slice(0,verb.index));clause=(before&&!/跑|步|运动|训练|饭后|之后|以后|刚才|刚刚/.test(before)?before:'')+clause.slice(verb.index+verb[0].length);}
  if(/跑|步行|走路|训练|运动/.test(clause)&&/公里|千米|分钟|小时/.test(clause))continue;
  const matches=[...clause.matchAll(new RegExp('('+numberPattern+')\\s*('+unitPattern+')(半)?','gi'))].filter(match=>!match.index||!/[a-z0-9]/i.test(clause[match.index-1]));
  if(!matches.length){const name=cleanFood(clause);if(name&&(hasFoodIntent||foodContext)&&name.length<60){items.push({name,foodId:'',grams:null,estimated:true,basis:'录音没有明确重量，请补充可食部克数。'});foodContext=true;}continue;}
  const previousCount=items.length;
  let previousSuffix=false,lastItem=null,lastWasCount=false;
  matches.forEach((match,index)=>{
   const before=cleanFood(clause.slice(index?matches[index-1].index+matches[index-1][0].length:0,match.index));
   const after=cleanFood(clause.slice(match.index+match[0].length,matches[index+1]?.index??clause.length));
   const suffix=index===0?!!before:previousSuffix&&!!before;
   const name=suffix?before:after,unit=match[2].toLowerCase();
   const count=spokenNumber(match[1].toLowerCase())+(match[3]?0.5:0);
   // 一个鸡腿120克 / 米饭一碗150克: prefer the stated mass, not a second guessed item.
   if(lastItem&&!after&&Number.isFinite(count)&&((lastWasCount&&unit in weights&&(!before||before===lastItem.name))||(lastItem.grams===null&&before.endsWith(lastItem.name)))){
    Object.assign(lastItem,portion(lastItem.name,count,unit));lastWasCount=!(unit in weights);return;
   }
   previousSuffix=suffix;
   if(!name||name.length>80||/[?？]/.test(name)||Number.isFinite(count)&&count<=0)return;
   const adjacent=name.match(/^(米饭|白米饭)(清炒西兰花|西兰花|红烧排骨|鸡腿|鸡蛋)$/);
   items.push({name:adjacent?adjacent[1]:name,foodId:'',...(Number.isFinite(count)?portion(adjacent?adjacent[1]:name,count,unit):{grams:null,estimated:true,basis:`数量“${match[1]}”含义不明确，请核对克数。`})});
   if(adjacent)items.push({name:adjacent[2],foodId:'',grams:null,estimated:true,basis:'录音没有明确重量，请补充可食部克数。'});
   lastItem=items.at(-1);lastWasCount=!(unit in weights);
  });
  if(items.length>previousCount)foodContext=true;
 }
 if(items.length>12)warnings.push('最多展示 12 项，请分次确认剩余食物。');
 return{items:items.slice(0,12),meal,warning:[...new Set(warnings)].join(' ')};
}

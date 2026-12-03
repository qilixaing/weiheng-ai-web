const states=new Set(['raw','cooked','sauced','cut','whole','uncertain']);
const statePattern={raw:/生鲜|生肉|生鸡|生排骨|未烹|未煮|未加热|(?:^|[（(，、/\s])生(?:[）)，、/\s]|$)|\b(?:raw|uncooked)\b/i,
  cooked:/熟制|煮熟|炖|蒸|油炸|烤|炒|红烧|卤|熟食|\b(?:cooked|roasted|fried|boiled)\b/i,
  sauced:/酱色|酱汁|酱褐|挂汁|上色|\bsauced\b/i,
  cut:/切块|切片|切段|肉块|已分割|\b(?:diced|chopped|sliced)\b/i,
  whole:/整只|全鸡|整条|整体未切|\bwhole\b/i};

export function photoStateConflict(observation,food){
  if(!food)return false;
  const clues=Object.keys(statePattern).filter(state=>statePattern[state].test(observation.stateReasoning||''));
  const observed=new Set([observation.state,...clues]);
  const catalogue=[food.name,food.state,food.source?.description].filter(Boolean).join(' ');
  return (['cooked','sauced','cut'].some(state=>observed.has(state))&&statePattern.raw.test(catalogue))||
    (['cooked','sauced','cut'].some(state=>observed.has(state))&&statePattern.whole.test(catalogue));
}

export function normalizePhotoIdentity(item,matched,lookup){
  const state=states.has(item.state)?item.state:'uncertain';
  const stateReasoning=typeof item.stateReasoning==='string'?item.stateReasoning.trim().slice(0,300):'';
  const observation={state,stateReasoning};
  const supplied=Array.isArray(item.candidates)?item.candidates.slice(0,3):[];
  const candidates=[];
  for(const value of [matched?.key,...supplied.map(candidate=>candidate?.foodId??candidate?.key)]){
    if(typeof value!=='string'||candidates.some(candidate=>candidate.foodId===value))continue;
    const candidate=lookup(value);
    if(candidate&&!photoStateConflict(observation,candidate))candidates.push({foodId:candidate.key,name:candidate.name});
    if(candidates.length===3)break;
  }
  const primary=matched||lookup(item.foodId);
  const mismatch=photoStateConflict(observation,primary)||
    (supplied.length>0&&!matched&&photoStateConflict(observation,lookup(supplied[0]?.foodId??supplied[0]?.key)));
  const reviewReason=mismatch?'state_mismatch':!matched?'unmatched':null;
  const {low,high}=item.gramsRange||{};
  const gramsRange=typeof low==='number'&&typeof high==='number'&&Number.isFinite(low)&&Number.isFinite(high)&&low>=0.1&&high<=5000&&low<high?{low,high,unit:'g'}:null;
  return {...observation,candidates,reviewReason,gramsRange,foodId:reviewReason?null:matched.key,valueType:'ai-estimate'};
}

export function photoItemNeedsSelection(item){
  return item.reviewReason==='state_mismatch'||!item.foodId;
}
export function photoIdentityConfirmed(item){
  return !!item.name?.trim()&&(
    item.identityDecision==='selected'&&!!item.foodId||
    item.identityDecision==='manual'&&!item.foodId||
    item.identityDecision==='accepted'&&!photoItemNeedsSelection(item)
  );
}
export function photoReviewReady(items){
  return Array.isArray(items)&&items.length>0&&items.every(item=>typeof item.name==='string'&&item.name.trim().length>0&&item.name.length<=100&&
    item.grams!==null&&item.grams!==''&&Number.isFinite(Number(item.grams))&&Number(item.grams)>=0.1&&Number(item.grams)<=5000);
}
export function confirmPhotoReview(items){
  if(!photoReviewReady(items))return null;
  return items.map(item=>{
    const foodId=item.reviewReason==='state_mismatch'?null:item.foodId||null;
    return {...item,foodId,name:item.name.trim(),grams:Number(item.grams),identityDecision:foodId?'selected':'manual'};
  });
}
export function photoItemsReady(items) {
  return Array.isArray(items)&&items.length>0&&items.every(item=>photoIdentityConfirmed(item)&&
    item.grams!==null&&item.grams!==''&&Number.isFinite(Number(item.grams))&&Number(item.grams)>=0.1&&Number(item.grams)<=5000);
}

import {parseVoiceMeal} from './voiceMeal.js';
import {normalizeSearch} from '../data/catalogue.js';

export function photoCorrections(text, items){
  const parsed=parseVoiceMeal(text);
  const rows=parsed.items.map(candidate=>{
    const matches=items.filter(x=>normalizeSearch(x.name)===normalizeSearch(candidate.name));
    return {...candidate,target:matches.length===1?matches[0].id:'',ambiguous:matches.length>1};
  });
  return {rows,warning:parsed.warning};
}

export function correctPhotoItem(original, candidate){
  const grams=Number(candidate.grams);
  if(!candidate.name?.trim()||!Number.isFinite(grams)||grams<0.1||grams>5000)
    throw Error('请先核对食物名称和克数。');
  const same=original&&normalizeSearch(original.name)===normalizeSearch(candidate.name);
  const prior=same?original:{id:original?.id||crypto.randomUUID(),name:candidate.name.trim(),foodId:null,identityDecision:null};
  return {...prior,grams,userCorrected:true,weightCorrected:true,aiEstimate:null,
    uncertainty:candidate.estimated?'按描述换算，请核对可食部重量。':'按补充说明修改，请核对。'};
}

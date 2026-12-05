import {ref} from 'vue';
import {CREDIT_COSTS, MEMBER_TIERS} from './membershipRules.js';

/** @typedef {keyof typeof CREDIT_COSTS} CreditKind */
/** @typedef {{
 * tier:keyof typeof MEMBER_TIERS,label:string,role:string,balance:number,guest:boolean,
 * judgeDemo?:{amount:number,claimable:boolean}|null,
 * guestPhotos?:{limit:number,used:number,remaining:number}|null,
 * todayClaimable:boolean,dailyClaim:number,monthlyGrant:number,nextGrantAt:string,membershipEndsAt:string|null,
 * ledger:{id:number,at:string,delta:number,reason:string,balanceAfter:number}[],ok?:boolean,reason?:string
 * }} CreditSnapshot */
export const creditState=ref(/** @type {CreditSnapshot|null} */ (null));
/** @type {Promise<CreditSnapshot>|undefined} */
let pending;
let revision=0;
/** @param {string} path @param {object} [body] @returns {Promise<CreditSnapshot>} */
async function request(path='',body) {
  const response=await fetch('/api/membership'+path,{cache:'no-store',...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  const data=await response.json();
  if(!response.ok)throw Error(data.error||'积分信息暂不可用。');
  return data;
}
export async function refreshCredits(history=false) {
  if(!history&&pending)return pending;
  const started=revision;
  const task=request(history?'?history=1':'').then(value=>{
    if(started===revision)creditState.value=value;
    return started===revision?value:creditState.value||value;
  });
  if(!history)pending=task;
  try{return await task;}
  finally{if(pending===task)pending=undefined;}
}
/** @param {'/claim'|'/demo-tier'|'/judge-demo'} path @param {object} body */
export async function changeCredits(path,body={}) {
  const value=await request(path,body);
  revision++;
  creditState.value=value;
  return value;
}
/** @param {CreditKind} kind */
export function insufficientCredits(kind){
  return creditState.value!==null&&creditState.value.balance<currentCreditCost(kind);
}
/** @param {CreditKind} kind */
export function currentCreditCost(kind){return kind==='photo'&&creditState.value?.guest&&Number(creditState.value.guestPhotos?.remaining)>0?0:CREDIT_COSTS[kind];}
/** @param {{code?:string,balance?:number,claimable?:boolean}} payload */
export function handleCreditFailure(payload) {
  if(payload.code!=='CREDITS_EXHAUSTED')return;
  if(creditState.value&&typeof payload.balance==='number'){
    revision++;
    creditState.value={...creditState.value,balance:payload.balance,todayClaimable:payload.claimable??creditState.value.todayClaimable};
  }
  if(typeof window!=='undefined')window.dispatchEvent(new Event('weiheng-credits-exhausted'));
}

import {spokenNumber} from '../../src/lib/voiceMeal.js';

export function normalizeEvaluationText(value,{numbers=false}={}){
 let text=String(value||'').normalize('NFKC').toLowerCase();
 if(numbers){
  text=text.replace(/[零〇一二三四五六七八九十百千点]+/g,part=>{const n=spokenNumber(part);return Number.isFinite(n)?String(n):part;});
  text=text.replace(/两(?=个|只|杯|碗|根|片|份|块|天|公里|千克|公斤)/g,'2');
 }
 // A decimal point between digits changes quantity and must not be ignored.
 return text.replace(/(\d)\.(?=\d)/g,'$1\uE000').replace(/[\p{P}\p{Z}\s]/gu,'').replace(/\uE000/g,'.');
}
export function characterErrors(reference,hypothesis,{numbers=false}={}){
 const a=[...normalizeEvaluationText(reference,{numbers})],b=[...normalizeEvaluationText(hypothesis,{numbers})];
 const table=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
 for(let i=0;i<=a.length;i++)table[i][0]=i;for(let j=0;j<=b.length;j++)table[0][j]=j;
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)table[i][j]=Math.min(table[i-1][j]+1,table[i][j-1]+1,table[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 const edits=[];let i=a.length,j=b.length;
 while(i||j){
  if(i&&j&&a[i-1]===b[j-1]){i--;j--;continue;}
  if(i&&j&&table[i][j]===table[i-1][j-1]+1){edits.push({type:'substitution',reference:a[i-1],hypothesis:b[j-1],at:i});i--;j--;}
  else if(i&&table[i][j]===table[i-1][j]+1){edits.push({type:'deletion',reference:a[i-1],hypothesis:'',at:i});i--;}
  else{edits.push({type:'insertion',reference:'',hypothesis:b[j-1],at:i+1});j--;}
 }
 return{referenceCharacters:a.length,errors:table[a.length][b.length],cer:a.length?table[a.length][b.length]/a.length:null,edits:edits.reverse()};
}
export function evaluateSpeechText(sample){
 return{...sample,raw:characterErrors(sample.reference,sample.hypothesis),normalized:characterErrors(sample.reference,sample.hypothesis,{numbers:true})};
}

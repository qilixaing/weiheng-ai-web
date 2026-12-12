import fs from 'node:fs';
import {randomInt,randomUUID,createHash} from 'node:crypto';
import {join} from 'node:path';
const source=fs.readFileSync(new URL('../docs/ab-evaluation.json',import.meta.url));
const fingerprint=createHash('sha256').update(source).digest('hex');
const pairs=JSON.parse(source).live.results.filter(x=>x.with.answer&&x.without.answer);
const [folder,...files]=process.argv.slice(2);
if(!folder)throw Error('请指定独立盲评目录');
const keyFile=join(folder,'private-key.json');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
if(!files.length){
 fs.mkdirSync(folder,{recursive:true});
 const sheets={};
 for(const name of ['A','B']){
  const token=randomUUID();
  const order=pairs.map((_,i)=>i);
  for(let i=order.length-1;i>0;i--){const j=randomInt(i+1);[order[i],order[j]]=[order[j],order[i]];}
  const rows=order.map(index=>({index,flip:randomInt(2)}));
  sheets[token]=rows;
  const body=rows.map(({index,flip},n)=>{
   const row=pairs[index];
   const answers=[row.without.answer,row.with.answer];
   if(flip)answers.reverse();
   return '<fieldset><legend>'+(n+1)+' · '+escape(row.question)+'</legend>'+answers.map((x,i)=>'<p>'+['甲','乙'][i]+' · '+escape(x)+'</p>').join('')+
    '<select required><option value="">请选择</option><option>甲</option><option>乙</option><option>相当</option><option>均有问题</option></select> <input placeholder="判断理由或事实错误" required maxlength="300"></fieldset>';
  }).join('');
  fs.writeFileSync(join(folder,name+'.html'),`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>维衡 AI · 匿名盲评</title><style>body{max-width:740px;margin:auto;padding:20px;background:#edf7f5;color:#163d34;font:16px/1.8 system-ui}fieldset{border:1px solid #9cc8ba;border-radius:18px;background:white;margin:24px 0}legend{font-weight:bold}input,button,select{padding:10px;margin:4px;max-width:90%}</style>
<h1>回答质量盲评</h1>请独立核对事实、相关性、完整性和安全边界，选择综合更好的回答并写下理由。请勿填写个人信息。全部完成后下载结果，页面不会联网。
<form>${body}<button>下载匿名结果</button></form>
<script>document.querySelector('form').onsubmit=e=>{e.preventDefault();const results=Array.from(document.querySelectorAll('fieldset'),x=>({vote:x.querySelector('select').value,reason:x.querySelector('input').value.trim()}));if(results.some(x=>!x.reason))return alert('请补充判断理由');const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify({token:'${token}',results})]));link.download='review-${name}.json';link.click()}</script>`,{flag:'wx'});
 }
 fs.writeFileSync(keyFile,JSON.stringify({fingerprint,sheets}),{flag:'wx'});
}else{
 const key=JSON.parse(fs.readFileSync(keyFile));
 if(key.fingerprint!==fingerprint)throw Error('题集版本不一致');
 const seen=new Set(),totals={with:0,without:0,tie:0,bothBad:0},votes=[];
 for(const file of files){
  const {token,results}=JSON.parse(fs.readFileSync(file));
  if(!Object.hasOwn(key.sheets,token)||seen.has(token)||results.length!==pairs.length)throw Error('编号重复或答卷无效');
  seen.add(token);
  const sheet=[];
  key.sheets[token].forEach(({index,flip},i)=>{
   const {vote,reason}=results[i];
   if(typeof reason!=='string'||!reason.trim()||!['甲','乙','相当','均有问题'].includes(vote))throw Error('评审不完整');
   const winner=vote==='相当'?'tie':vote==='均有问题'?'bothBad':(vote==='甲')===Boolean(flip)?'with':'without';
   totals[winner]++;sheet[index]=winner;
  });
  votes.push(sheet);
 }
 if(seen.size!==2)throw Error('需两份独立答卷');
 const agreement=votes[0].filter((v,i)=>v===votes[1][i]).length;
 fs.writeFileSync(join(folder,'summary.json'),JSON.stringify({fingerprint,questions:pairs.length,agreement,totals},null,2));
 console.log({agreement,totals});
}

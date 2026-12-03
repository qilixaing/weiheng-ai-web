import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import catalogue from '../src/data/photo-foods.json' with {type:'json'};
import sources from '../docs/food-data/photo-catalogue-review/source-manifest.json' with {type:'json'};
import {evidenceSession,markdown,project,safeFailure,writeReport} from './evidence-session.mjs';

const ids=['Q13013369','Q590076','Q284983','Q11078065','Q877661'];
const countOnlySamples=new Set(['Q11078065']);
const rows=[];
let session,blocked,countsBefore,countsAfter,restoreError;
function sameUrl(left,right) {
  const clean=value=>decodeURIComponent(value).replace(/^http:/,'https:').replaceAll(' ','_');
  return clean(left)===clean(right);
}
try {
  session=await evidenceSession();
  await session.ensureCredits('photo',ids.length);
  countsBefore=(await session.request('/api/admin/overview')).data?.photoEvidence;
  for(const id of ids){
    const catalogued=catalogue.find(item=>item.key==='photo-'+id),credit=catalogued?.imageCredit;
    const manifest=sources.find(item=>item.qid===id&&credit&&sameUrl(item.sourceUrl,credit.sourceUrl));
    const row={id,name:catalogued?.name||id,credit,results:[]};
    rows.push(row);
    try{
      const verified=manifest&&manifest.author===credit.author&&manifest.license===credit.license&&sameUrl(manifest.licenseUrl,credit.licenseUrl)&&
        credit.reviewStatus==='source-linked-visually-reviewed'&&/^\/assets\/food-catalogue\/[a-f0-9]+\.jpg$/.test(credit.image);
      if(!verified)throw Error('EVIDENCE_PHOTO_PROVENANCE_MISMATCH');
      row.provenance='来源、作者和许可与已审照片清单一致';
      const bytes=await readFile(new URL(credit.image.slice(1),project));
      row.hash=createHash('sha256').update(bytes).digest('hex');
      const {data,ok,code}=await session.request('/api/ai/recognize',{image:'data:image/jpeg;base64,'+bytes.toString('base64')},{headers:{'X-Photo-Evidence':'1'}});
      row.results=ok&&Array.isArray(data?.items)?data.items:[];
      row.model=data?.model;
      row.recognitionId=data?.recognitionId;
      row.outcome=row.results.length?'有识别候选，需核对':ok?'NO_ITEMS':code;
    }catch(error){row.outcome=safeFailure(error);}
  }
  countsAfter=(await session.request('/api/admin/overview')).data?.photoEvidence;
}catch(error){blocked=safeFailure(error);}
finally{try{await session?.restore();}catch(error){restoreError=safeFailure(error);}}
const observed=rows.filter(row=>row.results.length).length;
const candidateRate=ids.length?(observed/ids.length*100).toFixed(0):'0';
const candidateSummary=row=>{
  if(!row.results.length)return '未返回';
  if(countOnlySamples.has(row.id))return '返回 '+row.results.length+' 项候选';
  return row.results.map(item=>typeof item.grams==='number'?item.name+' '+item.grams+' g':item.name+'（待核对）').join('、');
};
const ranges=row=>row.results.map(item=>item.gramsRange).filter(Boolean).map(range=>range.low+'–'+range.high+' g').join('、');
const report=[
  '# 食物照片识别实测','',
  '模式为本地评委账号经 HTTP 请求配置的真实视觉上游，未替换模型。执行时间 '+new Date().toISOString()+'。',
  blocked?'未完成 '+blocked+'。':('源自五张已审原图的本地 JPEG 副本。候选返回率 **'+candidateRate+'%（'+observed+'/'+ids.length+'）**，该比例不代表准确率。上游主机 '+session.provider+'。'),
  countsBefore&&countsAfter?'仪表盘证据照片尝试数 '+countsBefore.attempted+' → '+countsAfter.attempted+'，有识别候选 '+countsBefore.recognized+' → '+countsAfter.recognized+'。账户业务照片单独统计，未写入试用者餐食记录。':'尚未核对仪表盘证据计数。',
  restoreError?'原档位恢复未成功 '+restoreError+'。':'','',
  '| 样本 | 候选摘要 | 估算区间 | valueType | 模型/分类 | 来源许可核对 |',
  '| --- | --- | --- | --- | --- | --- |',
  ...rows.map(row=>'| '+[row.name,candidateSummary(row),ranges(row)||'未提供区间',
    [...new Set(row.results.map(x=>x.valueType||'未返回'))].join('、')||'未返回',
    [row.model||session?.modelStatus.visionModel,row.outcome].filter(Boolean).join(' / '),row.provenance||'未通过核对'].map(markdown).join(' | ')+' |'),'',
  '## 来源','',
  ...rows.filter(x=>x.credit&&x.provenance).map(x=>'- '+markdown(x.name)+'，'+markdown(x.credit.author)+'。 [原图]('+x.credit.sourceUrl+') · ['+x.credit.license+']('+x.credit.licenseUrl+') · [本地 JPEG](..'+x.credit.image+')。 SHA-256 `'+x.hash+'`。'),
  '','## 已知局限与确认流程','','克数未经称重。名称、食材组成和份量仍需人工核对。失败保留接口分类，单值不改写成区间。低置信及状态冲突须先改选；所有候选均须人工确认身份，之后才可显示目录营养值并核对份量。','',
].join('\n');
await mkdir(new URL('data/',project),{recursive:true});
await writeFile(new URL('data/photo-evaluation-results.json',project),JSON.stringify({generatedAt:new Date().toISOString(),rows},null,2)+'\n');
await writeReport('PHOTO_EVALUATION.md',report);
console.log('照片：提交 '+rows.length+' 张候选，'+observed+' 张返回非空识别。');
if(blocked||restoreError||observed!==ids.length)process.exitCode=1;

import {readFile,writeFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {performance} from 'node:perf_hooks';
import {readSpeechWav} from '../server/speech-service.mjs';
import {evaluateSpeechText} from './lib/speech-evaluation.mjs';
const args=process.argv.slice(2),option=(name,fallback)=>{const index=args.indexOf(name);return index<0?fallback:args[index+1];};
const manifestPath=resolve(option('--manifest','docs/speech-evaluation-input.json'));
const manifest=JSON.parse(await readFile(manifestPath,'utf8')),results=[];
const base=new URL(option('--base','http://localhost:4173'));
if(!['localhost','127.0.0.1','[::1]'].includes(base.hostname))throw Error('真人录音评测仅使用本机服务。');
for(const input of manifest.samples){
 if(!input.reference||!input.hypothesis)throw Error('缺少人工原文或识别文本：'+input.id);
 let sample={...input,audioVerified:false,latencyVerified:false};
 if(input.audioPath){
  if(input.audioType!=='human')throw Error('真实评测仅接受明确标注为 human 的人工录音：'+input.id);
  const body=await readFile(resolve(dirname(manifestPath),input.audioPath));const wav=readSpeechWav(body);
  const start=performance.now(),response=await fetch(new URL('/api/speech/transcribe',base),{method:'POST',headers:{'Content-Type':'audio/wav',Origin:base.origin},body,signal:AbortSignal.timeout(45000)});
  const payload=await response.json();if(!response.ok)throw Error(payload.error||'识别请求失败');
  sample={...sample,hypothesis:payload.text,audioSeconds:wav.samples.length/wav.sampleRate,roundTripMs:Math.round(performance.now()-start),audioVerified:true,latencyVerified:true};
 }
 results.push(evaluateSpeechText(sample));
}
const data={generatedAt:new Date().toISOString(),method:'忽略标点、空格与大小写；另报告数字归一化 CER；TTS 不计入真人准确率',audioVerifiedCount:results.filter(x=>x.audioVerified).length,results};
await writeFile(resolve(option('--output','docs/speech-evaluation-results.json')),JSON.stringify(data,null,2)+'\n');
for(const row of results)console.log(JSON.stringify({id:row.id,dialect:row.dialect,audioVerified:row.audioVerified,rawCER:row.raw.cer,normalizedCER:row.normalized.cer,edits:row.normalized.edits}));

import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createWriteStream} from 'node:fs';
import {createHash} from 'node:crypto';
import {pipeline} from 'node:stream/promises';
import {Readable} from 'node:stream';
import {spawn} from 'node:child_process';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const name='sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17';
const source='https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/'+name+'.tar.bz2';
const expected='7d1efa2138a65b0b488df37f8b89e3d91a60676e416f515b952358d83dfd347e';
const dataRoot=process.env.VITABALANCE_DATA_DIR||fileURLToPath(new URL('../data/',import.meta.url));
const target=resolve(process.env.SPEECH_MODEL_DIR||join(dataRoot,'speech-models','sensevoice-2024-07-17'));
await mkdir(target,{recursive:true});
const archive=process.argv[2]?resolve(process.argv[2]):join(target,'source.tar.bz2');
if(!process.argv[2]){const response=await fetch(source);if(!response.ok)throw Error('Model download failed: '+response.status);await pipeline(Readable.fromWeb(response.body),createWriteStream(archive));}
const sha=buffer=>createHash('sha256').update(buffer).digest('hex');
if(sha(await readFile(archive))!==expected)throw Error('Speech model checksum mismatch');
// Extract only these fixed entries from the pinned official archive. No arbitrary paths.
await new Promise((resolve,reject)=>{const child=spawn('tar',['-xjf',archive,'--strip-components=1','-C',target,...['model.int8.onnx','tokens.txt','README.md'].map(file=>name+'/'+file)],{windowsHide:true,stdio:'inherit'});child.once('error',reject);child.once('exit',code=>code===0?resolve():reject(Error('Model extraction failed')));});
const files={};for(const file of ['model.int8.onnx','tokens.txt']){const bytes=await readFile(join(target,file));files[file]={bytes:bytes.length,sha256:sha(bytes)};}
const manifest={name:'SenseVoiceSmall',authors:'FunAudioLLM / Alibaba Group',conversion:'k2-fsa/sherpa-onnx',source,sourceSha256:expected,license:'FunASR Model Open Source License Agreement 1.1',files};
await writeFile(join(target,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
await writeFile(join(target,'MODEL_LICENSE'),await readFile(new URL('../server/models/SENSEVOICE_MODEL_LICENSE.txt',import.meta.url)));
console.log(JSON.stringify({ready:true,target,model:manifest.name,sourceSha256:expected}));

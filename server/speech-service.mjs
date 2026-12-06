import {Worker} from 'node:worker_threads';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';

export class SpeechError extends Error{constructor(status,message){super(message);this.status=status;}}
export function readSpeechWav(buffer){
 if(buffer.length<44||buffer.toString('ascii',0,4)!=='RIFF'||buffer.toString('ascii',8,12)!=='WAVE')throw new SpeechError(400,'录音格式不正确，请重新录音。');
 let format,data;
 for(let offset=12;offset+8<=buffer.length;){
  const size=buffer.readUInt32LE(offset+4),end=offset+8+size;
  if(end>buffer.length)throw new SpeechError(400,'录音不完整，请重新录音。');
  const type=buffer.toString('ascii',offset,offset+4);
  if(type==='fmt '&&size>=16)format={type:buffer.readUInt16LE(offset+8),channels:buffer.readUInt16LE(offset+10),rate:buffer.readUInt32LE(offset+12),bits:buffer.readUInt16LE(offset+22)};
  if(type==='data')data=buffer.subarray(offset+8,end);
  offset=end+(size%2);
 }
 if(!format||!data||format.type!==1||format.channels!==1||format.bits!==16||format.rate<8000||format.rate>48000||data.length%2)throw new SpeechError(400,'请使用单声道语音录音后重试。');
 const duration=data.length/(format.rate*2);
 if(duration<0.2)throw new SpeechError(400,'录音太短，请说完后再停止。');
 if(duration>60.25)throw new SpeechError(413,'单次语音最长 60 秒，请分段输入。');
 const samples=new Float32Array(data.length/2);
 for(let i=0;i<samples.length;i++)samples[i]=data.readInt16LE(i*2)/32768;
 return{samples,sampleRate:format.rate};
}

export function createSpeechService({modelPath=process.env.SPEECH_MODEL_DIR||fileURLToPath(new URL('../data/speech-models/sensevoice-2024-07-17/',import.meta.url)),workerFactory=options=>new Worker(new URL('./speech-worker.mjs',import.meta.url),options)}={}){
 let worker,ready=false,loading,job;
 function reset(error){
  const current=worker;ready=false;loading=null;
  job?.reject?.(error);job=null;worker=null;current?.terminate();
 }
 function warm(){
  if(ready)return Promise.resolve();if(loading)return loading;
  loading=new Promise((resolve,reject)=>{
   const current=workerFactory({workerData:{modelPath},execArgv:[],stdout:true,stderr:true});worker=current;
   current.stdout?.resume();current.stderr?.resume(); // Runtime diagnostics never include user recordings in logs.
   const timer=setTimeout(()=>fail(),30000);timer.unref?.();
   function fail(){if(worker!==current)return;clearTimeout(timer);const error=new SpeechError(503,'语音服务暂时不可用，请稍后重试。');reject(error);reset(error);}
   current.on('error',fail);current.on('exit',()=>{if(worker===current)fail();});
   current.on('message',message=>{
    if(worker!==current||!message)return;
    if(message.event==='runtime-ready'){
     current.postMessage({action:'load'});
    }else if(message.event==='load'){
     if(!message.result)return fail();clearTimeout(timer);ready=true;resolve();
    }else if(message.event==='error'){
     if(!ready||!message.recognizerId)return fail();if(job?.id&&message.recognizerId===job.id)job.reject(new SpeechError(502,'语音没有识别成功，请重试。'));
    }else if(job?.id&&message.recognizerId===job.id&&message.event==='result'){
     job.resolve(String(message.result?.text||'').trim());
    }
   });
  });
  return loading;
 }
 async function transcribe(buffer,{signal}={}){
  if(job)throw new SpeechError(429,'语音服务正在处理另一段录音，请稍后重试。');
  const audio=readSpeechWav(buffer);
  // Reserve the single CPU worker before awaiting model readiness.
  const reservation={};job=reservation;
  try{
   await warm();if(signal?.aborted)throw new SpeechError(499,'语音输入已取消。');
   return await new Promise((resolve,reject)=>{
    const id=randomUUID(),current=worker;
    const finish=(error,text)=>{
     if(job?.id!==id)return;
     clearTimeout(timer);signal?.removeEventListener('abort',abort);job=null;
     error?reject(error):resolve(text);
    };
    const abort=()=>{const error=new SpeechError(499,'语音输入已取消。');finish(error);reset(error);};
    const timer=setTimeout(()=>{finish(new SpeechError(504,'语音识别超时，请缩短录音后重试。'));reset(new SpeechError(504,'语音识别超时。'));},30000);
    job={id,resolve:text=>finish(null,text),reject:error=>finish(error)};
    signal?.addEventListener('abort',abort,{once:true});
    current.postMessage({action:'transcribe',recognizerId:id,sampleRate:audio.sampleRate,data:audio.samples},[audio.samples.buffer]);
   });
  }finally{if(job===reservation)job=null;}
 }
 return{warm,transcribe,status:()=>({ready,busy:!!job}),close(){reset(new SpeechError(503,'语音服务已关闭。'));}};
}

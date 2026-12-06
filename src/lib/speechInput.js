import {CloudSpeechEngine} from './cloudSpeechEngine.js';
/** Same-origin server recognition. Text remains editable and is never sent automatically. */
/** @param {{host?:any,engineFactory?:()=>any,onState?:(state:{phase:string,interim:string,message:string,error:boolean})=>void,onTranscript?:(text:string)=>void}} options */
export function createSpeechInput({host=globalThis,engineFactory=()=>new CloudSpeechEngine(host),onState=()=>{},onTranscript=()=>{}}={}){
 let recognition=null,timer,disposed=false,hasText=false;
 let state={phase:'idle',interim:'',message:'',error:false};
 const schedule=host.setTimeout?.bind(host)||setTimeout,unschedule=host.clearTimeout?.bind(host)||clearTimeout;
 const publish=patch=>{state={...state,...patch};onState({...state});};
 function detach(){
  if(timer!==undefined)unschedule(timer);timer=undefined;
  const current=recognition;recognition=null;
  if(current)current.onstart=current.onresult=current.onerror=current.onend=current.ontranscribing=current.onpermission=current.onlimit=null;
  return current;
 }
 function finish(message,error=false,abort=false){
  const current=detach();if(abort)try{current?.abort();}catch{}
  publish({phase:'idle',interim:'',message,error});
 }
 function cancel(){finish('',false,true);}
 function start(){
  if(disposed||recognition)return false;
  if(host.isSecureContext===false){publish({message:'请通过 HTTPS 网站或本机 localhost 使用语音输入。',error:true});return false;}
  let current;
  try{current=engineFactory();}catch{publish({message:'语音识别暂时不可用，请使用文字输入。',error:true});return false;}
  recognition=current;hasText=false;const committed=new Set();
  const live=()=>!disposed&&recognition===current;
  current.onpermission=()=>{if(live())publish({message:'请允许浏览器使用麦克风，说完后点击停止。'});};
  current.ontranscribing=()=>{if(live())publish({phase:'stopping',message:'正在上传录音并识别…'});};
  current.onlimit=()=>{if(live())stop();};
  current.onstart=()=>{if(live()){
   if(timer!==undefined)unschedule(timer);
   publish({phase:'listening',message:'正在聆听，再次点击可停止。',error:false});
   timer=schedule(()=>{if(live())stop();},60000);
  }};
  current.onresult=event=>{
   if(!live())return;
   const final=[],interim=[];
   for(let i=0;i<event.results.length;i++){
    const result=event.results[i],text=String(result?.[0]?.transcript||'');
    if(result?.isFinal){if(!committed.has(i)){committed.add(i);if(text.trim())final.push(text);}}
    else interim.push(text);
   }
   if(final.length){hasText=true;onTranscript(final.join('').trim());}
   if(live())publish({interim:interim.join('').slice(0,240)});
  };
  current.onerror=event=>{
   if(!live())return;
   const messages={
    'unsupported':'当前浏览器不支持录音，请升级浏览器，或使用输入法的语音功能。',
    'network':'录音上传或识别连接失败，请检查网络后重试。已输入的文字会保留。',
    'recognition-failed':'本次语音识别中断，请重试。已识别的文字会保留。',
    'not-allowed':'未获得麦克风权限，请在浏览器的网站设置中允许麦克风后重试。',
    'audio-capture':'未检测到可用麦克风，请检查设备连接与权限。',
    'aborted':'语音输入已停止。',
   };
   finish(messages[event.error]||(event.error==='service-error'?String(event.message||'语音服务暂时不可用。').slice(0,100):'语音识别失败，请重试或使用文字输入。'),event.error!=='aborted',true);
  };
  current.onend=()=>{if(live())finish(hasText?'语音已转成文字，请核对后发送。':'没有识别到文字，可以再次点击语音输入。');};
  publish({phase:'starting',interim:'',message:'正在准备中文语音识别，请稍候…',error:false});
  try{
   current.start();
   if(live()&&state.phase==='starting')timer=schedule(()=>{if(live())finish('麦克风准备超时，请检查权限后重试。',true,true);},30000);
   return true;
  }catch{if(live())finish('无法开启麦克风，请检查浏览器权限后重试。',true,true);return false;}
 }
 function stop(){
  if(!recognition||state.phase==='stopping')return;
  const current=recognition;
  if(timer!==undefined)unschedule(timer);
  publish({phase:'stopping',message:'正在完成识别…'});
  try{current.stop();if(recognition===current)timer=schedule(()=>{if(recognition===current)finish('语音识别等待超时，请重试。已输入的文字会保留。',true,true);},45000);}
  catch{finish('语音输入已停止。',false,true);}
 }
 return {start,stop,cancel,dispose(){cancel();disposed=true;}};
}

export function appendSpeechDraft(draft,transcript,limit=1200){
 const addition=String(transcript||'').trim(),before=String(draft||'');
 const joined=before+(before&&addition&&!/\s$/.test(before)?' ':'')+addition;
 return {text:joined.slice(0,limit),truncated:joined.length>limit};
}

import {encodeSpeechWav} from './speechWav.js';

// Audio is uploaded only when the user stops. Abort/navigation discards capture.
export class CloudSpeechEngine{
 constructor(host=globalThis){this.host=host;this.closed=false;this.ending=false;this.chunks=[];this.samples=0;}
 async start(){
  const h=this.host,Context=h.AudioContext||h.webkitAudioContext;
  if(!Context||!h.AudioWorkletNode||!h.navigator?.mediaDevices?.getUserMedia){this.onerror?.({error:'unsupported'});return;}
  try{
   try{this.context=new Context({sampleRate:16000});}catch{this.context=new Context();}
   await this.context.resume();if(this.closed)return;this.onpermission?.();
   const stream=await h.navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true},video:false});
   if(this.closed){stream.getTracks().forEach(t=>t.stop());return;}
   this.stream=stream;await this.context.audioWorklet.addModule('/assets/speech/capture-worklet.js');if(this.closed)return;
   this.source=this.context.createMediaStreamSource(stream);this.node=new h.AudioWorkletNode(this.context,'vb-speech-capture');
   this.node.port.onmessage=({data})=>{
    if(this.closed)return;
    if(data.flushed){if(this.ending)void this.transcribe();return;}
    const capacity=Math.floor(this.context.sampleRate*60.1)-this.samples;
    if(capacity>0){const chunk=data.length>capacity?data.slice(0,capacity):data;this.chunks.push(chunk);this.samples+=chunk.length;}
    if(this.samples>=this.context.sampleRate*60&&!this.ending)this.onlimit?.();
   };
   this.source.connect(this.node);this.node.connect(this.context.destination);this.onstart?.();
  }catch(error){if(!this.closed)this.onerror?.({error:error?.name==='NotAllowedError'?'not-allowed':error?.name==='NotFoundError'?'audio-capture':'recognition-failed'});}
 }
 stop(){
  if(this.closed||this.ending)return;this.ending=true;this.releaseMicrophone();
  if(this.node)this.node.port.postMessage('flush');else this.end();
 }
 releaseMicrophone(){this.stream?.getTracks().forEach(t=>t.stop());this.source?.disconnect();this.node?.disconnect();}
 async transcribe(){
  if(this.uploading||this.closed)return;this.uploading=true;this.ontranscribing?.();
  try{
   const body=encodeSpeechWav(this.chunks,this.context.sampleRate);this.chunks=[];
   this.request=new this.host.AbortController();
   const response=await this.host.fetch('/api/speech/transcribe',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'audio/wav'},body,signal:this.request.signal});
   if(this.closed)return;
   const payload=await response.json().catch(()=>({}));
   if(!response.ok){this.onerror?.({error:'service-error',message:payload.error||'语音服务暂时不可用，请稍后重试。'});return;}
   const text=String(payload.text||'').trim();
   if(text)this.onresult?.({results:[Object.assign([{transcript:text}],{isFinal:true})]});
   this.end();
  }catch{if(!this.closed)this.onerror?.({error:'network'});}
 }
 end(){if(this.closed)return;const callback=this.onend;this.abort();callback?.();}
 abort(){
  if(this.closed)return;this.closed=true;this.chunks=[];this.releaseMicrophone();
  if(this.node)this.node.port.onmessage=null;this.request?.abort();void this.context?.close().catch(()=>{});
 }
}

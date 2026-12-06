import {parentPort,workerData} from 'node:worker_threads';
import {access} from 'node:fs/promises';
import {join} from 'node:path';
import sherpa from 'sherpa-onnx-node';

// SenseVoiceSmall by FunAudioLLM / Alibaba Group, converted by k2-fsa.
// Model and native runtime stay on the server; inference performs no network requests.
let recognizer;
parentPort.on('message',async message=>{
 try{
  if(message.action==='load'){
   const model=join(workerData.modelPath,'model.int8.onnx'),tokens=join(workerData.modelPath,'tokens.txt');
   await Promise.all([access(model),access(tokens)]);
   recognizer=new sherpa.OfflineRecognizer({
    featConfig:{sampleRate:16000,featureDim:80},
    modelConfig:{senseVoice:{model,language:'auto',useInverseTextNormalization:1},tokens,numThreads:2,provider:'cpu',debug:0},
   });
   parentPort.postMessage({event:'load',result:true});
  }else if(message.action==='transcribe'){
   if(!recognizer)throw Error('Model is not loaded');
   const stream=recognizer.createStream();
   stream.acceptWaveform({samples:message.data,sampleRate:message.sampleRate});
   recognizer.decode(stream);
   const text=String(recognizer.getResult(stream).text||'').replace(/<\|[^<>]+\|>/g,'').trim();
   parentPort.postMessage({event:'result',recognizerId:message.recognizerId,result:{text}});
  }
 }catch{
  parentPort.postMessage({event:'error',recognizerId:message.recognizerId,error:'Recognition unavailable'});
 }
});
parentPort.postMessage({event:'runtime-ready'});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {EventEmitter} from 'node:events';
import {CloudSpeechEngine} from '../src/lib/cloudSpeechEngine.js';
import {encodeSpeechWav} from '../src/lib/speechWav.js';
import {createSpeechService,readSpeechWav} from '../server/speech-service.mjs';

const wav=()=>Buffer.from(encodeSpeechWav([new Float32Array(8000)],16000));
function capture({response,mediaWait,fetchWait}={}){
 const tracks=[{stops:0,stop(){this.stops++;}}],contexts=[],nodes=[],requests=[];
 class Context{constructor(){contexts.push(this);this.sampleRate=16000;this.destination={};this.audioWorklet={addModule:async()=>{}};}async resume(){}async close(){this.closed=true;}createMediaStreamSource(){return{connect(){},disconnect(){}};}}
 class Node{constructor(){nodes.push(this);this.port={postMessage:value=>{this.flushed=value==='flush';}};}connect(){}disconnect(){}}
 const host={AudioContext:Context,AudioWorkletNode:Node,AbortController,navigator:{mediaDevices:{async getUserMedia(){if(mediaWait)await mediaWait;return{getTracks:()=>tracks};}}},async fetch(path,options){requests.push({path,options});if(fetchWait)await fetchWait;return response||{ok:true,json:async()=>({text:'二两米饭一个鸡腿'})};}};
 return{engine:new CloudSpeechEngine(host),tracks,contexts,nodes,requests};
}

test('PCM encoder and server validator preserve sample rate, clamp samples and reject malformed/long audio',()=>{
 const samples=new Float32Array(8000);samples.set([-2,1,0.5]);const parsed=readSpeechWav(Buffer.from(encodeSpeechWav([samples],16000)));
 assert.equal(parsed.sampleRate,16000);assert.deepEqual([...parsed.samples.slice(0,3)],[-1,32767/32768,0.5]);
 for(const bad of [Buffer.alloc(50),Buffer.from(encodeSpeechWav([new Float32Array(500)],16000)),Buffer.from(encodeSpeechWav([new Float32Array(16000*61)],16000))])assert.throws(()=>readSpeechWav(bad));
 const stereo=wav();stereo.writeUInt16LE(2,22);assert.throws(()=>readSpeechWav(stereo));
 const truncated=wav().subarray(0,50);assert.throws(()=>readSpeechWav(truncated));
});

test('recording starts on click, uploads only after stop and flush, and returns editable text',async()=>{
 const f=capture(),texts=[];f.engine.onresult=e=>texts.push(e.results[0][0].transcript);assert.equal(f.requests.length,0);
 await f.engine.start();f.nodes[0].port.onmessage({data:new Float32Array(8000)});assert.equal(f.requests.length,0);
 f.engine.stop();assert.ok(f.tracks[0].stops);assert.equal(f.requests.length,0);assert.equal(f.nodes[0].flushed,true);
 f.nodes[0].port.onmessage({data:{flushed:true}});await new Promise(resolve=>setImmediate(resolve));
 assert.equal(f.requests[0].path,'/api/speech/transcribe');assert.equal(f.requests[0].options.credentials,'same-origin');
 assert.equal(readSpeechWav(Buffer.from(f.requests[0].options.body)).sampleRate,16000);assert.deepEqual(texts,['二两米饭一个鸡腿']);assert.equal(f.contexts[0].closed,true);
});

test('cancel discards unsubmitted recording; cancellation during upload aborts and ignores late text',async()=>{
 const f=capture();await f.engine.start();f.nodes[0].port.onmessage({data:new Float32Array(8000)});f.engine.abort();assert.equal(f.requests.length,0);assert.equal(f.engine.chunks.length,0);
 let finish;const waiting=new Promise(resolve=>{finish=resolve;});const g=capture({fetchWait:waiting});let texts=0;g.engine.onresult=()=>texts++;
 await g.engine.start();g.nodes[0].port.onmessage({data:new Float32Array(8000)});g.engine.stop();g.nodes[0].port.onmessage({data:{flushed:true}});g.engine.abort();finish();await new Promise(resolve=>setImmediate(resolve));
 assert.equal(g.requests[0].options.signal.aborted,true);assert.equal(texts,0);
});

test('late microphone authorization after navigation releases every track and does not upload',async()=>{
 let grant;const wait=new Promise(resolve=>{grant=resolve;});const f=capture({mediaWait:wait});const pending=f.engine.start();await Promise.resolve();f.engine.abort();grant();await pending;
 assert.equal(f.tracks[0].stops,1);assert.equal(f.requests.length,0);assert.equal(f.nodes.length,0);
});

test('server rejects concurrent recognition and cancellation releases its worker',async()=>{
 let worker;class FakeWorker extends EventEmitter{constructor(){super();worker=this;queueMicrotask(()=>this.emit('message',{event:'runtime-ready'}));}postMessage(m){if(m.action==='load')queueMicrotask(()=>this.emit('message',{event:'load',result:true}));}terminate(){this.killed=true;}}
 const service=createSpeechService({workerFactory:()=>new FakeWorker()}),controller=new AbortController();
 const pending=service.transcribe(wav(),{signal:controller.signal});await new Promise(resolve=>setImmediate(resolve));
 await assert.rejects(service.transcribe(wav()),e=>e.status===429);controller.abort();await assert.rejects(pending,e=>e.status===499);assert.equal(worker.killed,true);assert.equal(service.status().busy,false);service.close();
});

test('real server worker handles Chinese, English, numbers, mixed speech and vitamin names with a reused model',async t=>{
 const service=createSpeechService();t.after(()=>service.close());
 const sample=await readFile(new URL('./fixtures/speech-zh.wav',import.meta.url));await service.warm();assert.equal(service.status().ready,true);
 const first=await service.transcribe(sample);assert.match(first,/米饭/);assert.match(first,/鸡腿/);
 const second=await service.transcribe(sample);assert.equal(second,first);assert.equal(service.status().ready,true);assert.equal(service.status().busy,false);
 const english=await service.transcribe(await readFile(new URL('./fixtures/speech-en-numbers.wav',import.meta.url)));
 assert.match(english,/hello/i);assert.match(english,/12345/);assert.match(english,/120/);assert.match(english,/rice/i);
 const quantities=await service.transcribe(await readFile(new URL('./fixtures/speech-zh-numbers.wav',import.meta.url)));
 assert.match(quantities,/120克米饭/);assert.match(quantities,/250毫升牛奶/);
 const mixed=await service.transcribe(await readFile(new URL('./fixtures/speech-mixed.wav',import.meta.url)));
 for(const term of [/hello/i,/你好/,/120/,/rice/i,/eggs/i,/250/,/milk/i])assert.match(mixed,term);
 const vitamins=await service.transcribe(await readFile(new URL('./fixtures/speech-vitamins.wav',import.meta.url)));
 for(const term of [/B12/i,/D3/i,/250/])assert.match(vitamins,term);
});

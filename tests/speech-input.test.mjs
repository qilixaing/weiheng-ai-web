import test from 'node:test';
import assert from 'node:assert/strict';
import {createSpeechInput,appendSpeechDraft} from '../src/lib/speechInput.js';

function fixture(prefixed=false){
 const engines=[],timers=new Map(),states=[],texts=[];let id=0;
 class Recognition{
  constructor(){engines.push(this);this.starts=0;this.stops=0;this.aborts=0;}
  start(){this.starts++;}
  stop(){this.stops++;}
  abort(){this.aborts++;}
 }
 const host={isSecureContext:true,[prefixed?'webkitSpeechRecognition':'SpeechRecognition']:Recognition,setTimeout(fn,ms){timers.set(++id,{fn,ms});return id;},clearTimeout(key){timers.delete(key);}};
 const input=createSpeechInput({host,engineFactory:()=>new Recognition(),onState:s=>states.push(s),onTranscript:s=>texts.push(s)});
 const result=(text,isFinal)=>({0:{transcript:text},isFinal});
 return {input,host,engines,timers,states,texts,result};
}

test('speech input starts only on request, transcribes Chinese once and preserves editable text for manual sending',()=>{
 const f=fixture();assert.equal(f.engines.length,0);assert.equal(f.input.start(),true);
 const engine=f.engines[0];assert.equal(engine.starts,1);
 assert.equal(f.input.start(),false);assert.equal(engine.starts,1);engine.onstart();
 engine.onresult({results:[f.result('今天中午吃了',false)]});assert.deepEqual(f.texts,[]);assert.equal(f.states.at(-1).interim,'今天中午吃了');
 const sentence='今天中午吃了二两米饭一个鸡腿';engine.onresult({results:[f.result(sentence,true)]});engine.onresult({results:[f.result(sentence,true)]});
 assert.deepEqual(f.texts,[sentence]);assert.equal(appendSpeechDraft('帮我记录',f.texts[0]).text,'帮我记录 '+sentence);
 engine.onend();assert.equal(f.states.at(-1).phase,'idle');assert.match(f.states.at(-1).message,/核对后发送/);assert.equal(f.timers.size,0);
});

test('recognition supports stop, accepts its final result, and can start another independent recording',()=>{
 const f=fixture(true);f.input.start();const engine=f.engines[0];engine.onstart();
 f.input.stop();assert.equal(engine.stops,1);assert.equal(f.states.at(-1).phase,'stopping');
 engine.onresult({results:[f.result('半碗米饭',true)]});assert.deepEqual(f.texts,['半碗米饭']);engine.onend();
 assert.equal(f.input.start(),true);f.engines[1].onresult({results:[f.result('一个鸡腿',true)]});assert.deepEqual(f.texts,['半碗米饭','一个鸡腿']);f.input.dispose();
});

test('permission, device and model errors end recording and retain previous text',()=>{
 for(const error of ['not-allowed','audio-capture','unsupported','model-unavailable','recognition-failed']){
  const f=fixture();f.input.start();const engine=f.engines[0];engine.onresult({results:[f.result('已识别的文字',true)]});
  engine.onerror({error});assert.equal(f.states.at(-1).phase,'idle');assert.equal(f.states.at(-1).error,true);assert.ok(f.states.at(-1).message.length>8);
  assert.deepEqual(f.texts,['已识别的文字']);assert.equal(engine.aborts,1);assert.equal(f.timers.size,0);
 }
});

test('navigation cancellation and disposal abort capture and ignore late callbacks',()=>{
 const f=fixture();f.input.start();const engine=f.engines[0],late=engine.onresult;
 f.input.cancel();late({results:[f.result('不应写入另一个对话',true)]});assert.deepEqual(f.texts,[]);assert.equal(engine.aborts,1);assert.equal(f.states.at(-1).phase,'idle');
 f.input.start();const next=f.engines[1],lateNext=next.onresult;f.input.dispose();lateNext({results:[f.result('已销毁',true)]});assert.deepEqual(f.texts,[]);assert.equal(next.aborts,1);assert.equal(f.input.start(),false);assert.equal(f.timers.size,0);
});

test('insecure context shows actionable error without recording',()=>{
 for(const host of [{isSecureContext:false}]){
  const states=[],input=createSpeechInput({host,onState:s=>states.push(s)});assert.equal(input.start(),false);assert.equal(states.at(-1).error,true);assert.equal(states.at(-1).phase,'idle');input.dispose();
 }
});

test('recognition timeouts and stop watchdog release microphone and input state',()=>{
 for(const stopping of [false,true]){
  const f=fixture();f.input.start();if(stopping)f.input.stop();const timer=[...f.timers.values()].at(-1);assert.equal(timer.ms,stopping?45000:30000);timer.fn();assert.equal(f.engines[0].aborts,1);assert.equal(f.states.at(-1).phase,'idle');assert.equal(f.timers.size,0);
 }
});

test('voice text keeps existing draft edits and respects the existing 1200-character limit',()=>{
 assert.deepEqual(appendSpeechDraft('原来的文字',' 新的语音 '),{text:'原来的文字 新的语音',truncated:false});
 assert.deepEqual(appendSpeechDraft('原文\n','补充'),{text:'原文\n补充',truncated:false});
 const limited=appendSpeechDraft('字'.repeat(1198),'二两米饭');assert.equal(limited.text.length,1200);assert.equal(limited.truncated,true);
});

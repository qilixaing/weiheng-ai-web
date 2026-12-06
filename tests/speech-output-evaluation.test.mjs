import test from 'node:test';
import assert from 'node:assert/strict';
import {createSpeechOutput,speechSummary} from '../src/lib/speechOutput.js';
import {characterErrors} from '../scripts/lib/speech-evaluation.mjs';

function fixture(){const spoken=[],states=[];let cancelled=0;const host={SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},speechSynthesis:{getVoices:()=>[{lang:'zh-CN',localService:true,name:'local'}],speak:value=>spoken.push(value),cancel(){cancelled++;}}};return{spoken,states,host,output:createSpeechOutput({host,onState:s=>states.push(s)}),cancelled:()=>cancelled};}
test('browser output starts only on demand, uses local Chinese voice, and stops without queued or stale output',()=>{
 const f=fixture();assert.equal(f.spoken.length,0);f.output.speak('方案摘要：米饭100克。');assert.equal(f.spoken[0].voice.name,'local');assert.equal(f.states.at(-1).speaking,true);
 const stale=f.spoken[0].onend;f.output.stop();assert.equal(f.cancelled(),1);assert.equal(f.states.at(-1).speaking,false);stale();assert.equal(f.states.at(-1).speaking,false);
 const other=fixture();f.output.speak('第一段');other.output.speak('第二段');assert.equal(f.states.at(-1).speaking,false);other.output.dispose();f.output.dispose();assert.equal(f.output.speak('不能继续'),false);
});
test('browser output reports unsupported and failed playback; summary preserves quantities without reading formatting',()=>{
 const states=[],unsupported=createSpeechOutput({host:{},onState:s=>states.push(s)});assert.equal(unsupported.speak('摘要'),false);assert.ok(states.at(-1).error);
 const f=fixture();f.output.speak('摘要');f.spoken[0].onerror();assert.equal(f.states.at(-1).speaking,false);assert.ok(f.states.at(-1).error);f.output.dispose();
 assert.equal(speechSummary('## 方案\n**米饭100克**，牛奶250毫升。[来源](https://example.com)[1]'),'方案 米饭100克，牛奶250毫升。来源');assert.ok(speechSummary('很长的摘要。'.repeat(200)).length<650);
});
test('CER distinguishes real substitutions from punctuation and number normalization, retaining decimal differences',()=>{
 assert.equal(characterErrors('记录一碗米饭','记录一碗米饭。').cer,0);
 assert.equal(characterErrors('八公里','8 公里').errors,1);assert.equal(characterErrors('八公里','8 公里',{numbers:true}).cer,0);
 const typo=characterErrors('赛前三天','在前三天',{numbers:true});assert.equal(typo.errors,1);assert.deepEqual(typo.edits[0],{type:'substitution',reference:'赛',hypothesis:'在',at:1});
 assert.ok(characterErrors('1.2克','12克',{numbers:true}).cer>0);
});

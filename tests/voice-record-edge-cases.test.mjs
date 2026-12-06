import test from 'node:test';
import assert from 'node:assert/strict';
import {parseVoiceMeal,spokenNumber} from '../src/lib/voiceMeal.js';
import {appendConfirmedVoiceRecord} from '../src/lib/voiceRecord.js';

test('mixed quantity order and explicit weight after a count retain every item and the stated weight',()=>{
 assert.deepEqual(parseVoiceMeal('米饭100克两个鸡蛋').items.map(x=>[x.name,x.grams]),[['米饭',100],['鸡蛋',100]]);
 assert.deepEqual(parseVoiceMeal('一个鸡腿120克').items.map(x=>[x.name,x.grams,x.estimated]),[['鸡腿',120,false]]);
 assert.deepEqual(parseVoiceMeal('米饭一碗150克').items.map(x=>[x.name,x.grams,x.estimated]),[['米饭',150,false]]);
});
test('count estimates apply to the named food, never to composite dishes containing its name',()=>{
 for(const name of ['鸡腿堡','鸡蛋灌饼','香蕉派'])assert.equal(parseVoiceMeal('一个'+name).items[0].grams,null,name);
 assert.equal(parseVoiceMeal('一碗牛肉米饭').items[0].grams,null);
});
test('politeness, negation and activity context are not saved as foods',()=>{
 assert.deepEqual(parseVoiceMeal('记录一碗米饭，谢谢').items.map(x=>x.name),['米饭']);
 assert.deepEqual(parseVoiceMeal('中午吃了两个鸡蛋，没喝牛奶').items.map(x=>x.name),['鸡蛋']);
 assert.deepEqual(parseVoiceMeal('吃了100克米饭，没吃鸡腿').items.map(x=>x.name),['米饭']);
 assert.deepEqual(parseVoiceMeal('今天跑完步吃了一碗米饭').items.map(x=>x.name),['米饭']);
 assert.deepEqual(parseVoiceMeal('吃了100克米饭，跑了八公里').items.map(x=>x.name),['米饭']);
});
test('half after a measure and spoken digit strings are parsed without silently changing quantities',()=>{
 assert.equal(parseVoiceMeal('一两半米饭').items[0].grams,75);
 assert.equal(parseVoiceMeal('一碗半米饭').items[0].grams,225);
 assert.equal(parseVoiceMeal('一二零克米饭').items[0].grams,120);
 assert.equal(spokenNumber('一百零二'),102);assert.equal(spokenNumber('二百三十五'),235);
 const ambiguous=parseVoiceMeal('一百二克米饭');assert.equal(ambiguous.items[0].grams,null);assert.match(ambiguous.items[0].basis,/核对/);
 assert.equal(parseVoiceMeal('记录-100克米饭').items.length,0);
});
test('prototype properties cannot masquerade as selected catalogue IDs',()=>{
 for(const foodId of ['constructor','__proto__','toString'])assert.throws(()=>appendConfirmedVoiceRecord(null,{confirmationId:'11111111-1111-4111-8111-111111111111',date:'2026-12-01',meal:'lunch',items:[{name:'米饭',grams:100,foodId}]}));
});

test('the reported greeting, consumed noodle dish and negated eggs produce only the noodle candidate',()=>{
 const result=parseVoiceMeal('hello hello,我吃了红烧牛肉面，没有吃鸡蛋。');
 assert.deepEqual(result.items.map(x=>[x.name,x.grams]),[['红烧牛肉面',null]]);
 assert.match(result.warning,/否定/);
});

test('greetings do not become foods with or without punctuation around the intake phrase',()=>{
 for(const text of ['你好，今天吃了两个鸡蛋','你好你好，我吃了两个鸡蛋','hello hello我吃了两个鸡蛋','HELLO HELLO，我吃了两个鸡蛋','嗨，我吃了两个鸡蛋','我吃了两个鸡蛋，hello hello','我吃了两个鸡蛋，你好']){
  assert.deepEqual(parseVoiceMeal(text).items.map(x=>[x.name,x.grams]),[['鸡蛋',100]],text);
 }
 assert.deepEqual(parseVoiceMeal('hello hello我吃了一碗米饭').items.map(x=>[x.name,x.grams]),[['米饭',150]]);
 for(const text of ['hello hello','你好你好','嗨'])assert.deepEqual(parseVoiceMeal(text).items,[],text);
});

test('unrelated opening clauses are excluded while unweighed food continuations and English food names remain',()=>{
 assert.deepEqual(parseVoiceMeal('这是语音测试，我吃了红烧牛肉面，西兰花').items.map(x=>x.name),['红烧牛肉面','西兰花']);
 assert.deepEqual(parseVoiceMeal('I ate rice, eggs').items.map(x=>x.name),['rice','eggs']);
 for(const name of ['Hi-C饮料','Hello Kitty蛋糕','你好牌饼干'])assert.equal(parseVoiceMeal('我吃了'+name).items[0].name,name);
});

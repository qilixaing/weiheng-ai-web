import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {mergeNutritionStates} from './merge-account-databases.mjs';
import {mergeChat} from '../src/lib/chatSyncMerge.js';

const quote=s=>'"'+s.replaceAll('"','""')+'"';
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const allowed=new Set(['app_data','chat_data','account_media']);
export function protectedAccountState(db,userId){
 const result={};
 for(const {name} of db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all()){
  const rows=db.prepare('SELECT * FROM '+quote(name)).all().filter(row=>!allowed.has(name)||row.user_id!==userId).map(row=>JSON.stringify(row)).sort();
  result[name]={count:rows.length,sha256:digest(rows)};
 }
 return result;
}
export function exportTestAccount(db,userId){
 const user=db.prepare('SELECT id,email FROM users WHERE id=?').get(userId);assert.ok(user,'TEST_ACCOUNT_NOT_FOUND');
 const app=db.prepare('SELECT payload FROM app_data WHERE user_id=?').get(userId);assert.ok(app,'TEST_ACCOUNT_HAS_NO_LOCAL_DATA');
 const chat=db.prepare('SELECT payload FROM chat_data WHERE user_id=?').get(userId);
 const media=db.prepare('SELECT kind,id,payload FROM account_media WHERE user_id=?').all();
 return {kind:'weiheng-single-account-v1',exportedAt:new Date().toISOString(),userId:user.id,email:user.email,appData:JSON.parse(app.payload),chatData:chat?JSON.parse(chat.payload):null,media};
}
export function applyTestAccountSnapshot(db,snapshot){
 assert.equal(snapshot.kind,'weiheng-single-account-v1');
 const user=db.prepare('SELECT id,email FROM users WHERE id=?').get(snapshot.userId);
 assert.ok(user&&user.email.toLowerCase()===snapshot.email.toLowerCase(),'TEST_ACCOUNT_IDENTITY_MISMATCH');
 const local=JSON.parse(snapshot.appData?.localState||'null');
 assert.ok(local&&Array.isArray(local.records),'INVALID_LOCAL_NUTRITION_STATE');
 assert.ok(Array.isArray(snapshot.media),'INVALID_MEDIA');
 const before=protectedAccountState(db,user.id);
 db.exec('BEGIN IMMEDIATE');
 try{
  const cloudRow=db.prepare('SELECT payload FROM app_data WHERE user_id=?').get(user.id);
  const cloud=JSON.parse(cloudRow?.payload||'{}');
  const state=mergeNutritionStates(local,JSON.parse(cloud.localState||'{}'));
  // The requested local test profile takes precedence; cloud-only records remain.
  if(local.profile)state.profile={...state.profile,...local.profile};
  const payload=JSON.stringify({...cloud,...snapshot.appData,localState:JSON.stringify(state)});
  db.prepare('INSERT INTO app_data(user_id,payload,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET payload=excluded.payload,updated_at=excluded.updated_at').run(user.id,payload,new Date().toISOString());
  let threads;
  if(snapshot.chatData){
   const row=db.prepare('SELECT payload FROM chat_data WHERE user_id=?').get(user.id);
   const chat=mergeChat(JSON.parse(row?.payload||'{}'),snapshot.chatData);threads=chat.threads.length;
   db.prepare('INSERT INTO chat_data(user_id,payload) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET payload=excluded.payload').run(user.id,JSON.stringify(chat));
  }
  const put=db.prepare('INSERT INTO account_media(user_id,kind,id,payload) VALUES(?,?,?,?) ON CONFLICT(user_id,kind,id) DO UPDATE SET payload=excluded.payload');
  for(const item of snapshot.media){assert.ok(typeof item.kind==='string'&&typeof item.id==='string'&&typeof item.payload==='string','INVALID_MEDIA_ROW');JSON.parse(item.payload);put.run(user.id,item.kind,item.id,item.payload);}
  assert.deepEqual(protectedAccountState(db,user.id),before,'UNRELATED_ACCOUNT_OR_FINANCIAL_DATA_CHANGED');
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check,'ok');
  assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);
  db.exec('COMMIT');
  return {userId:user.id,records:state.records.length,threads,uploadedMedia:snapshot.media.length,otherAccountsUnchanged:true,credentialsSessionsAndCreditsUnchanged:true,protectedTables:before};
 }catch(error){db.exec('ROLLBACK');throw error;}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [action,dbPath,arg,out]=process.argv.slice(2);const db=new DatabaseSync(dbPath,{readOnly:action==='--export'});
 try{
  if(action==='--export'){const snapshot=exportTestAccount(db,arg);writeFileSync(out,JSON.stringify(snapshot),{mode:0o600,flag:'wx'});console.log(JSON.stringify({userId:snapshot.userId,bytes:readFileSync(out).length,media:snapshot.media.length}));}
  else if(action==='--apply')console.log(JSON.stringify(applyTestAccountSnapshot(db,JSON.parse(readFileSync(arg,'utf8'))),null,2));
  else throw Error('Usage: --export db userId private-output.json | --apply db private-input.json');
 }finally{db.close();}
}

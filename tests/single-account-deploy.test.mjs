import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {applyTestAccountSnapshot,exportTestAccount,protectedAccountState} from '../scripts/update-test-account.mjs';
function fixture(){
 const db=new DatabaseSync(':memory:');
 db.exec('PRAGMA foreign_keys=ON;CREATE TABLE users(id TEXT PRIMARY KEY,email TEXT,password_hash TEXT);CREATE TABLE app_data(user_id TEXT PRIMARY KEY REFERENCES users(id),payload TEXT,updated_at TEXT);CREATE TABLE chat_data(user_id TEXT PRIMARY KEY REFERENCES users(id),payload TEXT);CREATE TABLE account_media(user_id TEXT REFERENCES users(id),kind TEXT,id TEXT,payload TEXT,PRIMARY KEY(user_id,kind,id));CREATE TABLE sessions(token_hash TEXT,user_id TEXT REFERENCES users(id));CREATE TABLE credit_ledger(id TEXT,user_id TEXT REFERENCES users(id),amount INTEGER);');
 for(let n=0;n<5;n++){
  const id='user-'+n;db.prepare('INSERT INTO users VALUES(?,?,?)').run(id,id+'@example.invalid','password-'+n);
  db.prepare('INSERT INTO app_data VALUES(?,?,?)').run(id,JSON.stringify({localState:JSON.stringify({profile:{height:160},records:[{date:'2026-11-01',entries:[]}]})}),'old');
  db.prepare('INSERT INTO chat_data VALUES(?,?)').run(id,JSON.stringify({threads:[],deleted:{}}));
  db.prepare('INSERT INTO account_media VALUES(?,?,?,?)').run(id,'photo','cloud-photo','{}');
  db.prepare('INSERT INTO sessions VALUES(?,?)').run('token-'+n,id);
  db.prepare('INSERT INTO credit_ledger VALUES(?,?,?)').run('credit-'+n,id,100);
 }
 return db;
}
test('deploy updates only the selected account content while preserving other accounts and all credentials, sessions and credits',()=>{
 const db=fixture();try{
  const before=protectedAccountState(db,'user-0'),snapshot=exportTestAccount(db,'user-0');
  assert.equal(snapshot.password_hash,undefined);assert.ok(!JSON.stringify(snapshot).includes('password-'));
  snapshot.appData={localState:JSON.stringify({profile:{height:175,weight:65},records:[{date:'2026-12-06',entries:[]}]})};
  snapshot.media=[{kind:'photo',id:'local-photo',payload:'{"name":"test-only"}'}];
  const report=applyTestAccountSnapshot(db,snapshot);
  assert.deepEqual(protectedAccountState(db,'user-0'),before);assert.equal(report.otherAccountsUnchanged,true);
  const state=JSON.parse(JSON.parse(db.prepare('SELECT payload FROM app_data WHERE user_id=?').get('user-0').payload).localState);
  assert.equal(state.profile.height,175);assert.equal(state.records.length,2);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM users').get().n,5);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM account_media WHERE user_id=?').get('user-0').n,2);
 }finally{db.close();}
});
test('a wrong account identity or invalid media aborts without changing any saved account data',()=>{
 const db=fixture();try{
  const before=protectedAccountState(db,'none'),snapshot=exportTestAccount(db,'user-0');
  assert.throws(()=>applyTestAccountSnapshot(db,{...snapshot,userId:'user-1'}),/IDENTITY_MISMATCH/);
  assert.throws(()=>applyTestAccountSnapshot(db,{...snapshot,media:[{kind:'photo',id:'bad',payload:'invalid json'}]}));
  assert.deepEqual(protectedAccountState(db,'none'),before);
 }finally{db.close();}
});

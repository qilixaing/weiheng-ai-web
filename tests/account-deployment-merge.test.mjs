import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {mergeDatabases,mergeNutritionStates} from '../scripts/merge-account-databases.mjs';

test('offline account merge preserves both records, cloud credentials, sessions and exact local credit ledger',t=>{
 const dir=mkdtempSync(join(tmpdir(),'weiheng-merge-'));t.after(()=>rmSync(dir,{recursive:true,force:true}));
 const lp=join(dir,'local.sqlite'),cp=join(dir,'cloud.sqlite'),op=join(dir,'merged.sqlite');
 const schema=`CREATE TABLE users(id TEXT PRIMARY KEY,email TEXT UNIQUE,password_salt TEXT,password_hash TEXT);
 CREATE TABLE sessions(token_hash TEXT PRIMARY KEY,user_id TEXT REFERENCES users(id),expires_at INTEGER);
 CREATE TABLE email_verification_codes(email TEXT PRIMARY KEY);
 CREATE TABLE app_data(user_id TEXT PRIMARY KEY REFERENCES users(id),payload TEXT,updated_at TEXT);
 CREATE TABLE chat_data(user_id TEXT PRIMARY KEY REFERENCES users(id),payload TEXT);`;
 for(const [path,id]of[[lp,'local'],[cp,'cloud']]){const db=new DatabaseSync(path);db.exec(schema);db.prepare('INSERT INTO users VALUES(?,?,?,?)').run(id,'same@example.test',id+'-salt',id+'-hash');db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(id+'-session',id,12345);db.prepare('INSERT INTO app_data VALUES(?,?,?)').run(id,JSON.stringify({localState:JSON.stringify({records:[{date:'2026-12-01',entries:[{id,grams:10,group:'grain',name:id}]}]})}),'2026-12-01');db.prepare('INSERT INTO chat_data VALUES(?,?)').run(id,JSON.stringify({threads:[]}));if(id==='local'){db.exec('CREATE TABLE credit_accounts(actor TEXT PRIMARY KEY,balance INTEGER); CREATE TABLE credit_ledger(id INTEGER PRIMARY KEY,actor TEXT,delta INTEGER);');db.prepare('INSERT INTO credit_accounts VALUES(?,?)').run(id,17);db.prepare('INSERT INTO credit_ledger VALUES(?,?,?)').run(1,id,17);}db.close();}
 const report=mergeDatabases(lp,cp,op);assert.equal(report.mergedUsers,1);assert.equal(report.sharedUsers,1);
 const db=new DatabaseSync(op);assert.equal(db.prepare('SELECT password_hash FROM users').get().password_hash,'cloud-hash');assert.equal(db.prepare('SELECT COUNT(*) n FROM sessions WHERE user_id=?').get('cloud').n,2);assert.deepEqual({...db.prepare('SELECT * FROM credit_accounts').get()},{actor:'cloud',balance:17});assert.deepEqual({...db.prepare('SELECT * FROM credit_ledger').get()},{id:1,actor:'cloud',delta:17});assert.equal(JSON.parse(JSON.parse(db.prepare('SELECT payload FROM app_data').get().payload).localState).records[0].entries.length,2);assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);db.close();assert.throws(()=>mergeDatabases(lp,cp,op),/OUTPUT_ALREADY_EXISTS/);
});
test('state merge is idempotent and retains newer entry changes without duplicating shared IDs',()=>{
 const a={records:[{date:'2026-12-01',updatedAt:'2026-12-01',entries:[{id:'same',grams:10,name:'rice',foodId:'rice',group:'grain'}]}],flags:['read']};
 const b={records:[{date:'2026-12-01',updatedAt:'2026-12-02',entries:[{id:'same',grams:20,name:'rice',foodId:'rice',group:'grain'}]}],flags:['read']};
 const merged=mergeNutritionStates(a,b);assert.equal(merged.records[0].grams.rice,20);assert.equal(merged.records[0].entries.length,1);assert.deepEqual(mergeNutritionStates(merged,merged),merged);
});

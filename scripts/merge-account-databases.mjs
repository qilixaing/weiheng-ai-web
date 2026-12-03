import {DatabaseSync} from 'node:sqlite';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {mergeChat} from '../src/lib/chatSyncMerge.js';
import {recordVersion} from '../src/lib/foodNutrition.js';

const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const hash=value=>createHash('sha256').update(value).digest('hex');
const quote=name=>'"'+name.replaceAll('"','""')+'"';
const latest=(a,b)=>String(a?.updatedAt||'')>String(b?.updatedAt||'')?[b,a]:[a,b];
function union(a=[],b=[],key=x=>x.id||JSON.stringify(x)) {
  const values=new Map(a.map(x=>[key(x),x]));
  for(const item of b)values.set(key(item),item);
  return [...values.values()];
}
export function mergeNutritionStates(local={},cloud={}) {
  const [older,newer]=latest(local,cloud),result={...older,...newer};
  const mergeRecord=(a,b)=>{
    if(!a)return b;if(!b)return a;if(same(a,b))return a;
    const [old,recent]=latest(a,b);
    const entries=union(old.entries||[],recent.entries||[]);
    const grams={},foods={...old.foods,...recent.foods};
    for(const key of Object.keys(foods))foods[key]=0;
    for(const entry of entries){if(entry.foodId)grams[entry.foodId]=(grams[entry.foodId]||0)+entry.grams;if(entry.group)foods[entry.group]=(foods[entry.group]||0)+entry.grams;}
    const record={...old,...recent,entries,grams,foods,customFoods:entries.filter(x=>!x.foodId)};
    record.version=recordVersion(record);return record;
  };
  const records=new Map((local.records||[]).map(r=>[r.date,r]));
  for(const r of cloud.records||[])records.set(r.date,mergeRecord(records.get(r.date),r));
  result.records=[...records.values()].sort((a,b)=>b.date.localeCompare(a.date));
  result.profile={...latest(local.profile,cloud.profile)[0],...latest(local.profile,cloud.profile)[1]};
  if(!local.profile&&!cloud.profile)result.profile=null;
  result.drafts={...local.drafts};
  for(const [date,draft]of Object.entries(cloud.drafts||{})){
    const prior=result.drafts[date];
    result.drafts[date]=prior?{...latest(prior,draft)[0],...latest(prior,draft)[1],entries:union(prior.entries||[],draft.entries||[]),savedEntries:union(prior.savedEntries||[],draft.savedEntries||[]),appliedBatches:union(prior.appliedBatches||[],draft.appliedBatches||[],x=>x)}:draft;
  }
  result.plans=union(local.plans,cloud.plans);
  result.flags=union(local.flags,cloud.flags,x=>x);
  result.habits={...local.habits};for(const [date,items]of Object.entries(cloud.habits||{}))result.habits[date]=union(result.habits[date],items,x=>x);
  delete result.calculated;
  return result;
}

// Offline migration only. Never point output at either live database. Both inputs
// remain untouched; conflicting original payloads stay in a private SQLite table.
// This version deliberately rejects a cloud database with an existing credit
// ledger: two financial histories require a separate reconciliation, never sums.
export function mergeDatabases(localPath,cloudPath,outputPath) {
  if(existsSync(outputPath))throw Error('OUTPUT_ALREADY_EXISTS');
  const local=new DatabaseSync(localPath,{readOnly:true}),cloud=new DatabaseSync(cloudPath,{readOnly:true});
  const names=db=>db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all().map(x=>x.name);
  const cloudNames=names(cloud);
  if(cloudNames.some(n=>!['users','sessions','app_data','chat_data','email_verification_codes'].includes(n)))throw Error('CLOUD_SCHEMA_REQUIRES_RECONCILIATION');
  const output=new DatabaseSync(outputPath),schema=local.prepare("SELECT type,name,sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%'").all();
  const report={localUsers:0,cloudUsers:0,mergedUsers:0,sharedUsers:0,payloadConflicts:0,cloudCredentialsRetained:0};
  try {
    output.exec('PRAGMA foreign_keys=OFF; BEGIN IMMEDIATE');
    for(const row of schema.filter(r=>r.type==='table'))output.exec(row.sql);
    output.exec('CREATE TABLE deployment_merge_conflicts(id INTEGER PRIMARY KEY, user_id TEXT, kind TEXT NOT NULL, local_payload TEXT, cloud_payload TEXT); CREATE TABLE deployment_merge_sources(local_hash TEXT,cloud_hash TEXT,at TEXT)');
    const users=local.prepare('SELECT * FROM users').all(),remoteUsers=cloud.prepare('SELECT * FROM users').all(),map=new Map(),merged=new Map();
    report.localUsers=users.length;report.cloudUsers=remoteUsers.length;
    for(const user of users)merged.set(user.email.toLowerCase(),user);
    for(const user of remoteUsers){const prior=merged.get(user.email.toLowerCase());if(prior){map.set(prior.id,user.id);report.sharedUsers++;report.cloudCredentialsRetained++;}merged.set(user.email.toLowerCase(),{...prior,...user});}
    const remap=id=>map.get(id)||id;
    function insert(table,row,ignore=false){const columns=Object.keys(row);output.prepare(`INSERT ${ignore?'OR IGNORE ':''}INTO ${quote(table)}(${columns.map(quote).join(',')}) VALUES(${columns.map(()=>'?').join(',')})`).run(...columns.map(k=>row[k]??null));}
    for(const user of merged.values())insert('users',user);
    report.mergedUsers=merged.size;
    const special=new Set(['users','sessions','app_data','chat_data','email_verification_codes']);
    for(const table of names(local).filter(n=>!special.has(n))){
      for(const original of local.prepare('SELECT * FROM '+quote(table)).all()){
        const row={...original};for(const key of ['user_id','actor','target_id'])if(row[key])row[key]=remap(row[key]);insert(table,row);
      }
    }
    for(const db of [local,cloud])for(const table of ['sessions','email_verification_codes'])if(names(db).includes(table))for(const original of db.prepare('SELECT * FROM '+quote(table)).all()){
      const row={...original};if(row.user_id)row.user_id=remap(row.user_id);insert(table,row,true);
    }
    for(const table of ['app_data','chat_data']){
      const rows=new Map();for(const row of local.prepare('SELECT * FROM '+quote(table)).all())rows.set(remap(row.user_id),{...row,user_id:remap(row.user_id)});
      for(const remote of cloud.prepare('SELECT * FROM '+quote(table)).all()){
        const prior=rows.get(remote.user_id);if(!prior){rows.set(remote.user_id,remote);continue;}
        if(same(JSON.parse(prior.payload),JSON.parse(remote.payload)))continue;
        insert('deployment_merge_conflicts',{user_id:remote.user_id,kind:table,local_payload:prior.payload,cloud_payload:remote.payload});report.payloadConflicts++;
        let payload;
        if(table==='chat_data')payload=JSON.stringify(mergeChat(JSON.parse(prior.payload),JSON.parse(remote.payload)));
        else {const a=JSON.parse(prior.payload),b=JSON.parse(remote.payload);payload=JSON.stringify({...a,...b,localState:JSON.stringify(mergeNutritionStates(JSON.parse(a.localState||'{}'),JSON.parse(b.localState||'{}')))});}
        rows.set(remote.user_id,{...prior,...remote,payload,...(table==='app_data'?{updated_at:new Date().toISOString()}:{})});
      }
      for(const row of rows.values())insert(table,row);
    }
    for(const row of schema.filter(r=>r.type!=='table'))output.exec(row.sql);
    insert('deployment_merge_sources',{local_hash:hash(readFileSync(localPath)),cloud_hash:hash(readFileSync(cloudPath)),at:new Date().toISOString()});
    const violations=output.prepare('PRAGMA foreign_key_check').all();if(violations.length)throw Error('FOREIGN_KEY_CHECK_FAILED');
    if(output.prepare('PRAGMA integrity_check').get().integrity_check!=='ok')throw Error('INTEGRITY_CHECK_FAILED');
    output.exec('COMMIT');
    report.tables=Object.fromEntries(names(output).map(n=>[n,output.prepare('SELECT COUNT(*) n FROM '+quote(n)).get().n]));
    return report;
  }catch(error){try{output.exec('ROLLBACK');}catch{}throw error;}finally{output.close();local.close();cloud.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [local,cloud,output]=process.argv.slice(2);if(!local||!cloud||!output)throw Error('Usage: node scripts/merge-account-databases.mjs local.sqlite cloud.sqlite new-output.sqlite');
  console.log(JSON.stringify(mergeDatabases(local,cloud,output),null,2));
}

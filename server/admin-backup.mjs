import { DatabaseSync } from 'node:sqlite';
import { mkdtemp, readFile, rm, rmdir, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { zipSync } from 'fflate';

// User-provided JSON is parsed before exposure. Database credentials are also
// excluded by explicit column and table selection.
const credentialField = /password|salt|token|apikey|secret|verificationcode|authorization|cookie/i;
export function cleanAdminData(value) {
  if (Array.isArray(value)) return value.map(cleanAdminData);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) =>
    !credentialField.test(key.replace(/[^a-z]/gi,''))).map(([key, item]) => [key, cleanAdminData(item)]));
}

export async function dataFileSizes(directory) {
  const names = ['vitabalance.sqlite','vitabalance.sqlite-wal','vitabalance.sqlite-shm'];
  return (await Promise.all(names.map(async name => {
    try { return {name, bytes:(await stat(join(directory,name))).size}; }
    catch (error) { if (error.code !== 'ENOENT') throw error; return null; }
  }))).filter(Boolean);
}

const exportTables = {
  users: 'id,email,role,member_tier,disabled,created_at,last_active_at',
  app_data: 'user_id,payload,updated_at',
  chat_data: 'user_id,payload',
  member_usage: 'actor,day,kind,used',
  credit_accounts: 'actor,balance,updated_at',
  credit_ledger: 'id,actor,delta,reason,ref,balance_after,at',
  credit_grants: 'actor,period,tier,kind',
  wechat_credit_orders: 'id,user_id,package_id,fen,credits,status,transaction_id,created_at,expires_at,paid_at,membership_tier,membership_months,payment_mode',
  membership_terms: 'order_id,user_id,tier,starts_at,ends_at,demo',
  ai_usage: 'id,user_id,at,kind,model,duration_ms,success',
  agent_runs: 'id,user_id,at,step_count,checks,trace,repair_count,duration_ms,success,failure_code',
  photo_evidence: 'image_hash,at,recognition_id,item_count,failure_code',
  admin_audit: 'id,user_id,action,at,target_id,detail',
};
const cleanPayload = (payload, local = false) => {
  const value=JSON.parse(payload);
  if(local && typeof value.localState==='string')value.localState=JSON.stringify(cleanAdminData(JSON.parse(value.localState)));
  return JSON.stringify(cleanAdminData(value));
};
const validPart = value => /^[a-z0-9-]{1,120}$/i.test(value);
export function checkpointAdminBackup(db) {
  const outcome=db.prepare('PRAGMA wal_checkpoint(FULL)').get();
  if(outcome.busy)throw Error('CHECKPOINT_BUSY');
}
export async function exportAdminBackup(db) {
  const directory = await mkdtemp(join(tmpdir(),'weiheng-data-export-'));
  const sqlite = join(directory,'vitabalance-data.sqlite');
  const files = Object.create(null);
  let snapshot;
  try {
    const volumes = db.prepare(`SELECT
      COALESCE((SELECT SUM(length(CAST(payload AS BLOB))) FROM account_media),0) +
      COALESCE((SELECT SUM(length(CAST(payload AS BLOB))) FROM app_data),0) +
      COALESCE((SELECT SUM(length(CAST(payload AS BLOB))) FROM chat_data),0) AS total`).get();
    if (volumes.total > 64 * 1024 * 1024) throw new Error('EXPORT_TOO_LARGE');
    snapshot=new DatabaseSync(sqlite);
    snapshot.exec('BEGIN');
    db.exec('BEGIN');
    try {
      for (const [table,columns] of Object.entries(exportTables)) {
        const keys=columns.split(',');
        snapshot.exec(`CREATE TABLE ${table} (${columns})`);
        const insert=snapshot.prepare(`INSERT INTO ${table} VALUES (${keys.map(()=>'?').join(',')})`);
        for (const row of db.prepare(`SELECT ${columns} FROM ${table}`).iterate()) {
          if (table==='app_data' || table==='chat_data') row.payload=cleanPayload(row.payload,table==='app_data');
          if (typeof row.actor==='string'&&row.actor.startsWith('guest:')) continue;
          insert.run(...keys.map(key=>row[key]));
        }
      }
      for (const row of db.prepare('SELECT user_id,kind,payload FROM account_media').iterate()) {
        const stored=JSON.parse(row.payload);
        const photo=row.kind==='latest-photo'?stored.photo:stored;
        if (!photo || !validPart(row.user_id) || !validPart(photo.id) || !/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(photo.dataUrl)) continue;
        const base=`media/${row.user_id}/${row.kind}/${photo.id}`;
        files[base+'.jpg']=Buffer.from(photo.dataUrl.split(',')[1],'base64');
        const {dataUrl,...metadata}=photo;
        files[base+'.json']=Buffer.from(JSON.stringify(cleanAdminData(metadata)));
      }
      db.exec('COMMIT');
      snapshot.exec('COMMIT');
    } catch (error) {
      if(db.isTransaction) db.exec('ROLLBACK');
      throw error;
    }
    snapshot.close();snapshot=null;
    files['vitabalance-data.sqlite']=await readFile(sqlite);
    files['README.txt']=Buffer.from('维衡 AI 数据导出。不含登录凭据或会话。可用于数据核查，不能直接替换运行数据库。','utf8');
    return zipSync(files,{level:1});
  } finally {
    snapshot?.close();
    await rm(sqlite,{force:true});
    await rmdir(directory);
  }
}

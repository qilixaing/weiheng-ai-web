import {createHash,randomUUID} from 'node:crypto';

// A photo charge pays for one saved-record report too. Receipts are actor-bound,
// persisted, and never inferred from client-supplied prices or a source label.
export function createPhotoReportBilling(db){
 db.exec(`CREATE TABLE IF NOT EXISTS photo_report_bundles(
  id TEXT PRIMARY KEY,actor TEXT NOT NULL,charge_ref TEXT NOT NULL,
  recognition_id TEXT,state TEXT NOT NULL,at TEXT NOT NULL,
  fingerprint TEXT,lease_id TEXT,result TEXT,UNIQUE(actor,charge_ref));
  CREATE INDEX IF NOT EXISTS photo_report_bundles_actor ON photo_report_bundles(actor,state);
  UPDATE photo_report_bundles SET state='available',lease_id=NULL WHERE state='pending';`);
 const fail=(status,code,message)=>Object.assign(new Error(message),{status,code});
 const eligible=(actor,ref)=>!!db.prepare(`SELECT 1 FROM guest_photo_uses WHERE actor=? AND ref=? AND refunded=0
 UNION ALL SELECT 1 FROM credit_ledger l WHERE l.actor=? AND l.ref=? AND l.reason='photo' AND l.delta<0
 AND NOT EXISTS(SELECT 1 FROM credit_ledger r WHERE r.actor=l.actor AND r.ref=l.ref AND r.reason='refund') LIMIT 1`).get(actor,ref,actor,ref);
 const transact=work=>{db.exec('BEGIN IMMEDIATE');try{const result=work();db.exec('COMMIT');return result;}catch(error){db.exec('ROLLBACK');throw error;}};
 const stable=value=>Array.isArray(value)?value.map(stable):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).filter(key=>!['capturedAt','generatedAt'].includes(key)).sort().map(key=>[key,stable(value[key])])):value;
 const find=(actor,ref)=>db.prepare('SELECT * FROM photo_report_bundles WHERE actor=? AND charge_ref=?').get(actor,ref);
 function track(actor,ref){
  db.prepare("INSERT OR IGNORE INTO photo_report_bundles(id,actor,charge_ref,state,at) VALUES(?,?,?,'recognizing',?)").run(randomUUID(),actor,ref,new Date().toISOString());
 }
 function issue(actor,ref,recognitionId){
  return transact(()=>{
   if(!eligible(actor,ref))throw fail(409,'PHOTO_CHARGE_UNAVAILABLE','本次照片消费已退回，请重新识别。');
   track(actor,ref);
   db.prepare("UPDATE photo_report_bundles SET state='available',recognition_id=? WHERE actor=? AND charge_ref=? AND state='recognizing'").run(recognitionId,actor,ref);
   return find(actor,ref).id;
  });
 }
 function prepare(actor,input){
  return transact(()=>{
   const raw=input.photoReportIds;
   if(raw!==undefined&&(!Array.isArray(raw)||raw.length>16||raw.some(id=>typeof id!=='string'||!/^[a-f0-9-]{36}$/i.test(id))))throw fail(400,'INVALID_PHOTO_REPORT','照片分析凭证格式不正确，请重新打开记录。');
   const ids=[...new Set(raw||[])];
   const hasPhoto=Array.isArray(input.entries)&&input.entries.some(e=>e?.source==='photo');
   if(!ids.length&&!hasPhoto)return {covered:false};
   const fingerprint=createHash('sha256').update(JSON.stringify(stable({date:input.date,entries:input.entries,profile:input.profile||null}))).digest('hex');
   let rows=ids.length?ids.map(id=>db.prepare('SELECT * FROM photo_report_bundles WHERE id=? AND actor=?').get(id,actor)).filter(Boolean):db.prepare("SELECT * FROM photo_report_bundles WHERE actor=? AND recognition_id='legacy' ORDER BY at DESC").all(actor);
   if(ids.length&&!rows.length)throw fail(403,'INVALID_PHOTO_REPORT','该照片分析凭证不属于当前身份，请切回原账号或浏览器。');
   rows=rows.filter(row=>eligible(actor,row.charge_ref));
   const cached=rows.find(row=>row.state==='complete'&&row.fingerprint===fingerprint);
   if(cached)return {covered:true,cached:JSON.parse(cached.result)};
   if(rows.some(row=>row.state==='pending'))throw fail(409,'PHOTO_REPORT_PENDING','这张照片的报告正在生成，请稍后再试。');
   let row=rows.find(row=>row.state==='available');
   // Compatibility for photos recognized before receipts were introduced: only
   // a real non-refunded photo charge/free-use can supply a missing receipt.
   if(!row&&!ids.length){
    const legacy=db.prepare(`SELECT ref,at FROM guest_photo_uses g WHERE actor=? AND refunded=0
     AND NOT EXISTS(SELECT 1 FROM photo_report_bundles b WHERE b.actor=g.actor AND b.charge_ref=g.ref)
     UNION ALL SELECT ref,at FROM credit_ledger l WHERE actor=? AND reason='photo' AND delta<0
     AND NOT EXISTS(SELECT 1 FROM credit_ledger r WHERE r.actor=l.actor AND r.ref=l.ref AND r.reason='refund')
     AND NOT EXISTS(SELECT 1 FROM photo_report_bundles b WHERE b.actor=l.actor AND b.charge_ref=l.ref)
     ORDER BY at DESC LIMIT 1`).get(actor,actor);
    if(legacy){track(actor,legacy.ref);db.prepare("UPDATE photo_report_bundles SET state='available',recognition_id='legacy' WHERE actor=? AND charge_ref=?").run(actor,legacy.ref);row=find(actor,legacy.ref);}
   }
   if(!row)return {covered:false};
   const lease=randomUUID();
   db.prepare("UPDATE photo_report_bundles SET state='pending',fingerprint=?,lease_id=? WHERE id=? AND actor=? AND state='available'").run(fingerprint,lease,row.id,actor);
   return {covered:true,
    complete(result){return db.prepare("UPDATE photo_report_bundles SET state='complete',result=?,lease_id=NULL WHERE id=? AND actor=? AND state='pending' AND lease_id=?").run(JSON.stringify(result),row.id,actor,lease).changes>0;},
    release(){return db.prepare("UPDATE photo_report_bundles SET state='available',lease_id=NULL WHERE id=? AND actor=? AND state='pending' AND lease_id=?").run(row.id,actor,lease).changes>0;}
   };
  });
 }
 return {track,issue,prepare};
}

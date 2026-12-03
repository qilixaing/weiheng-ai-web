export function createAdminTelemetry(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS ai_usage (
      id INTEGER PRIMARY KEY, user_id TEXT, at TEXT NOT NULL, kind TEXT NOT NULL,
      model TEXT NOT NULL, duration_ms INTEGER NOT NULL, success INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS agent_runs (
      id INTEGER PRIMARY KEY, user_id TEXT, at TEXT NOT NULL, step_count INTEGER NOT NULL,
      checks TEXT NOT NULL, trace TEXT NOT NULL, repair_count INTEGER NOT NULL,
      duration_ms INTEGER NOT NULL, success INTEGER NOT NULL, failure_code TEXT
    );
    CREATE INDEX IF NOT EXISTS ai_usage_at ON ai_usage(at);
    CREATE INDEX IF NOT EXISTS agent_runs_at ON agent_runs(at);
    CREATE TABLE IF NOT EXISTS photo_evidence (
      image_hash TEXT PRIMARY KEY, at TEXT NOT NULL, recognition_id TEXT,
      item_count INTEGER NOT NULL, failure_code TEXT
    );
  `);
  const usage = db.prepare('INSERT INTO ai_usage(user_id,at,kind,model,duration_ms,success) VALUES(?,?,?,?,?,?)');
  const run = db.prepare('INSERT INTO agent_runs(user_id,at,step_count,checks,trace,repair_count,duration_ms,success,failure_code) VALUES(?,?,?,?,?,?,?,?,?)');
  const photo=db.prepare(`INSERT INTO photo_evidence(image_hash,at,recognition_id,item_count,failure_code) VALUES(?,?,?,?,?)
    ON CONFLICT(image_hash) DO UPDATE SET at=excluded.at,recognition_id=excluded.recognition_id,item_count=excluded.item_count,failure_code=excluded.failure_code`);
  function recordSafely(write) {
    try {return write();}
    catch {console.warn('维衡 AI 运行日志写入失败。');}
  }
  return {
    watch(req, res, { userId, kind, model }) {
      const start = Date.now(), at = new Date(start).toISOString();
      let recorded = false;
      const record = success => {
        if (recorded) return;
        recorded = true;
        recordSafely(()=>usage.run(userId ?? null, at, kind, req.aiModel || model, Date.now() - start, Number(success)));
      };
      res.once('finish', () => record(res.statusCode < 400 && !req.aiStreamFailed));
      res.once('close', () => record(false));
    },
    agent(userId, result) {
      return recordSafely(()=>run.run(userId ?? null, result.at, result.trace.length, JSON.stringify(result.checks),
        JSON.stringify(result.trace), result.repairs, result.duration, Number(!result.code), result.code))?.lastInsertRowid;
    },
    photo({hash,result,code}) {
      recordSafely(()=>photo.run(hash,new Date().toISOString(),result?.recognitionId??null,result?.items.length??0,code));
    },
  };
}

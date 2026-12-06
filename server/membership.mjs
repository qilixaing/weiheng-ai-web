import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { CREDIT_COSTS, DAILY_CREDITS, GUEST_DAILY_CREDITS, GUEST_PHOTO_TRIALS, JUDGE_DEMO_CREDITS, MEMBER_TIERS } from '../src/lib/membershipRules.js';
export { MEMBER_TIERS };

export const dayInBeijing = (now = Date.now()) => new Date(now + 8 * 3600000).toISOString().slice(0,10);
const nextBeijingMidnight = now => new Date(`${dayInBeijing(now + 86400000)}T00:00:00+08:00`).toISOString();
function nextBeijingMonth(now) {
  const date = new Date(now + 8 * 3600000);
  return new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,1)-8*3600000).toISOString();
}
function addBeijingMonths(now,months) {
  const offset=8*3600000;
  const date=new Date(now+offset);
  const day=date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth()+months);
  const lastDay=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate();
  date.setUTCDate(Math.min(day,lastDay));
  return new Date(date.getTime()-offset).toISOString();
}
const digest = token => createHash('sha256').update(token).digest('hex');
export function guestIdentity(req,res,env=process.env){
  const raw=String(req.headers.cookie||'').split(';').map(part=>part.trim()).find(part=>part.startsWith('vb_guest='))?.slice(9)||'';
  const token=/^[a-f0-9]{64}$/.test(raw)?raw:randomBytes(32).toString('hex');
  res.setHeader('Set-Cookie',`vb_guest=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000${env.NODE_ENV==='production'?'; Secure':''}`);
  return 'guest:'+digest(token);
}

export class MembershipService {
  constructor(db) {
    this.db=db;
    db.exec(`
      CREATE TABLE IF NOT EXISTS member_usage (actor TEXT NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL, used INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(actor,day,kind));
      CREATE TABLE IF NOT EXISTS guest_photo_uses(ref TEXT PRIMARY KEY,actor TEXT NOT NULL,at TEXT NOT NULL,refunded INTEGER NOT NULL DEFAULT 0);
      CREATE INDEX IF NOT EXISTS guest_photo_uses_actor ON guest_photo_uses(actor,refunded);
      CREATE TABLE IF NOT EXISTS credit_accounts (actor TEXT PRIMARY KEY,balance INTEGER NOT NULL DEFAULT 0 CHECK(balance>=0),updated_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS credit_ledger (id INTEGER PRIMARY KEY AUTOINCREMENT,actor TEXT NOT NULL,delta INTEGER NOT NULL,reason TEXT NOT NULL,ref TEXT,balance_after INTEGER NOT NULL CHECK(balance_after>=0),at TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS credit_ledger_actor_id ON credit_ledger(actor,id DESC);
      CREATE INDEX IF NOT EXISTS credit_ledger_reason_at ON credit_ledger(reason,at);
      CREATE UNIQUE INDEX IF NOT EXISTS credit_refund_once ON credit_ledger(actor,ref) WHERE reason='refund';
      CREATE TRIGGER IF NOT EXISTS credit_ledger_no_update BEFORE UPDATE ON credit_ledger BEGIN SELECT RAISE(ABORT,'credit ledger is append only'); END;
      CREATE TRIGGER IF NOT EXISTS credit_ledger_no_delete BEFORE DELETE ON credit_ledger BEGIN SELECT RAISE(ABORT,'credit ledger is append only'); END;
      CREATE TABLE IF NOT EXISTS credit_grants (actor TEXT NOT NULL,period TEXT NOT NULL,tier TEXT NOT NULL,kind TEXT NOT NULL,PRIMARY KEY(actor,period,kind,tier));
      CREATE INDEX IF NOT EXISTS credit_grants_period ON credit_grants(kind,period);
      CREATE TABLE IF NOT EXISTS membership_terms (order_id TEXT PRIMARY KEY,user_id TEXT NOT NULL,tier TEXT NOT NULL CHECK(tier IN ('standard','premium')),starts_at TEXT NOT NULL,ends_at TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS membership_terms_user_end ON membership_terms(user_id,ends_at DESC);
      CREATE VIEW IF NOT EXISTS membership_user_tiers AS
        SELECT u.id,COALESCE((SELECT t.tier FROM membership_terms t
          WHERE t.user_id=u.id AND t.starts_at<=strftime('%Y-%m-%dT%H:%M:%fZ','now')
          AND t.ends_at>strftime('%Y-%m-%dT%H:%M:%fZ','now') ORDER BY t.ends_at LIMIT 1),u.member_tier) AS tier
        FROM users u;
      CREATE TABLE IF NOT EXISTS admin_audit (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id TEXT NOT NULL,action TEXT NOT NULL,at TEXT NOT NULL,target_id TEXT,detail TEXT);
    `);
    if(!db.prepare('PRAGMA table_info(membership_terms)').all().some(column=>column.name==='demo'))db.exec('ALTER TABLE membership_terms ADD COLUMN demo INTEGER NOT NULL DEFAULT 0');
    const columns=new Set(db.prepare('PRAGMA table_info(admin_audit)').all().map(row=>row.name));
    if(!columns.has('target_id'))db.exec('ALTER TABLE admin_audit ADD COLUMN target_id TEXT');
    if(!columns.has('detail'))db.exec('ALTER TABLE admin_audit ADD COLUMN detail TEXT');
    this.getAccount=db.prepare('SELECT balance FROM credit_accounts WHERE actor=?');
    this.writeAccount=db.prepare('INSERT INTO credit_accounts(actor,balance,updated_at) VALUES(?,?,?) ON CONFLICT(actor) DO UPDATE SET balance=excluded.balance,updated_at=excluded.updated_at');
    this.insertLine=db.prepare('INSERT INTO credit_ledger(actor,delta,reason,ref,balance_after,at) VALUES(?,?,?,?,?,?)');
    this.getRefund=db.prepare("SELECT id FROM credit_ledger WHERE actor=? AND ref=? AND reason='refund'");
    this.readSpending=db.prepare("SELECT l.reason,SUM(-l.delta-COALESCE(r.delta,0)) AS total FROM credit_ledger l LEFT JOIN credit_ledger r ON r.actor=l.actor AND r.ref=l.ref AND r.reason='refund' WHERE l.actor=? AND l.delta<0 AND l.reason IN ('chat','photo','plan') GROUP BY l.reason");
    this.readLedger=db.prepare('SELECT id,delta,reason,balance_after AS balanceAfter,at FROM credit_ledger WHERE actor=? ORDER BY id DESC LIMIT ?');
    this.grant=db.prepare('INSERT OR IGNORE INTO credit_grants(actor,period,tier,kind) VALUES(?,?,?,?)');
    this.readGrant=db.prepare('SELECT 1 FROM credit_grants WHERE actor=? AND period=? AND tier=? AND kind=?');
    this.increment=db.prepare('INSERT INTO member_usage(actor,day,kind,used) VALUES(?,?,?,1) ON CONFLICT(actor,day,kind) DO UPDATE SET used=used+1');
    this.decrement=db.prepare('UPDATE member_usage SET used=MAX(0,used-1) WHERE actor=? AND day=? AND kind=?');
    this.readTier=db.prepare('SELECT member_tier FROM users WHERE id=?');
    this.activeTerm=db.prepare('SELECT tier,ends_at AS endsAt,demo FROM membership_terms WHERE user_id=? AND starts_at<=? AND ends_at>? ORDER BY ends_at LIMIT 1');
    this.lastTerm=db.prepare('SELECT ends_at FROM membership_terms WHERE user_id=? ORDER BY ends_at DESC LIMIT 1');
    this.insertTerm=db.prepare('INSERT INTO membership_terms(order_id,user_id,tier,starts_at,ends_at,demo) VALUES(?,?,?,?,?,?)');
    this.setTierStmt=db.prepare('UPDATE users SET member_tier=? WHERE id=?');
    this.audit=db.prepare('INSERT INTO admin_audit(user_id,action,at,target_id,detail) VALUES(?,?,?,?,?)');
  }
  transact(work) {
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const result=work();
      this.db.exec('COMMIT');
      return result;
    } catch(error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }
  tierFor(actor,now=Date.now()) {
    const at=new Date(now).toISOString();
    const tier=this.activeTerm.get(actor,at,at)?.tier??this.readTier.get(actor)?.member_tier;
    return Object.hasOwn(MEMBER_TIERS,tier)?tier:'basic';
  }
  recordPaidTerm(userId,orderId,tier,months,now,{demo=false}={}) {
    const at=new Date(now).toISOString();
    const lastEnd=this.lastTerm.get(userId)?.ends_at;
    const startsAt=lastEnd>at?lastEnd:at;
    const endsAt=addBeijingMonths(Date.parse(startsAt),months);
    this.insertTerm.run(orderId,userId,tier,startsAt,endsAt,Number(demo));
    this.audit.run(userId,demo?'demo-membership-paid':'wechat-membership-paid',at,userId,`${tier} · ${startsAt} → ${endsAt} · ${orderId}`);
    if(startsAt===at)this.grantMonth(userId,tier,now,userId,demo?'demo_topup':'monthly_grant');
    return {startsAt,endsAt};
  }
  balanceFor(actor) {
    return this.getAccount.get(actor)?.balance??0;
  }
  changeBalance(actor,delta,reason,ref,now) {
    const after=this.balanceFor(actor)+delta,at=new Date(now).toISOString();
    this.writeAccount.run(actor,after,at);
    this.insertLine.run(actor,delta,reason,ref,after,at);
    return after;
  }
  grantMonth(actor,tier,now,operator=actor,reason='monthly_grant') {
    const amount=MEMBER_TIERS[tier].monthlyGrant;
    if(!amount)return false;
    const period=dayInBeijing(now).slice(0,7);
    if(!this.grant.run(actor,period,tier,'monthly').changes)return false;
    if(this.activeTerm.get(actor,new Date(now).toISOString(),new Date(now).toISOString())?.demo)reason='demo_topup';
    this.changeBalance(actor,amount,reason,period+':'+tier,now);
    this.audit.run(operator,'credit-monthly-grant',new Date(now).toISOString(),actor,`${period} · ${tier} · +${amount}`);
    return true;
  }
  ensureMonthlyGrant(user,now=Date.now()) {
    return user?this.transact(()=>this.grantMonth(user.id,this.tierFor(user.id,now),now)):false;
  }
  dailyCreditsFor(actor,tier) {
    return tier==='basic'?(String(actor).startsWith('guest:')?GUEST_DAILY_CREDITS:DAILY_CREDITS):0;
  }
  claimable(actor,tier,now) {
    return tier==='basic'&&!this.readGrant.get(actor,dayInBeijing(now),'basic','daily');
  }
  snapshot(user,guestActor,now=Date.now(),{grant=true,ledgerLimit=10}={}) {
    const actor=user?.id||guestActor;
    const tier=this.tierFor(actor,now),plan=MEMBER_TIERS[tier],at=new Date(now).toISOString();
    if(grant&&user&&tier!=='basic')this.ensureMonthlyGrant(user,now);
    const spendingRows=this.readSpending.all(actor);
    return {
      tier,label:plan.label,balance:this.balanceFor(actor),costs:CREDIT_COSTS,dailyClaim:this.dailyCreditsFor(actor,tier),
      todayClaimable:this.claimable(actor,tier,now),monthlyGrant:plan.monthlyGrant,
      nextGrantAt:plan.monthlyGrant?nextBeijingMonth(now):nextBeijingMidnight(now),
      membershipEndsAt:this.activeTerm.get(actor,at,at)?.endsAt??null,
      spending:Object.fromEntries(['chat','photo','plan'].map(kind=>[kind,spendingRows.find(row=>row.reason===kind)?.total||0])),
      ledger:this.readLedger.all(actor,ledgerLimit),guest:!user,demo:true,
      guestPhotos:user?null:this.guestPhotoStatus(actor),
    };
  }
  judgeDemoStatus(actor,now=Date.now()) {
    const month=dayInBeijing(now).slice(0,7);
    return {amount:JUDGE_DEMO_CREDITS,claimable:!this.readGrant.get(actor,month,'demo','judge-demo')};
  }
  claimJudgeDemo(actor,now=Date.now()) {
    return this.transact(()=>{
      const month=dayInBeijing(now).slice(0,7);
      if(!this.grant.run(actor,month,'demo','judge-demo').changes)return {ok:false,reason:'already'};
      const balance=this.changeBalance(actor,JUDGE_DEMO_CREDITS,'judge_demo',month,now);
      this.audit.run(actor,'judge-demo-credit',new Date(now).toISOString(),actor,month+' · +'+JUDGE_DEMO_CREDITS);
      return {ok:true,balance};
    });
  }
  claimDaily(actor,now=Date.now()) {
    return this.transact(()=>{
      if(this.tierFor(actor,now)!=='basic')return {ok:false,reason:'tier'};
      const day=dayInBeijing(now);
      if(!this.grant.run(actor,day,'basic','daily').changes)return {ok:false,reason:'already'};
      const balance=this.changeBalance(actor,this.dailyCreditsFor(actor,'basic'),'daily_claim',day,now);
      return {ok:true,balance};
    });
  }
  guestPhotoStatus(actor){
    const used=this.db.prepare('SELECT COUNT(*) n FROM guest_photo_uses WHERE actor=? AND refunded=0').get(actor).n;
    return {limit:GUEST_PHOTO_TRIALS,used,remaining:Math.max(0,GUEST_PHOTO_TRIALS-used)};
  }
  reserve(user,guestActor,kind,now=Date.now(),{guestPhotoTrial=false}={}){
    if(!Object.hasOwn(CREDIT_COSTS,kind))throw Error('未知积分消耗项。');
    const actor=user?.id||guestActor,day=dayInBeijing(now),cost=CREDIT_COSTS[kind],ref=randomUUID();
    return this.transact(()=>{
      const tier=this.tierFor(actor,now);
      this.grantMonth(actor,tier,now);
      const balance=this.balanceFor(actor);
      if(guestPhotoTrial&&kind==='photo'&&!user&&String(actor).startsWith('guest:')&&this.guestPhotoStatus(actor).remaining>0){
        this.db.prepare('INSERT INTO guest_photo_uses(ref,actor,at) VALUES(?,?,?)').run(ref,actor,new Date(now).toISOString());
        this.increment.run(actor,day,kind);
        return {ok:true,balance,cost:0,free:true,ref,refund:()=>this.transact(()=>{
          if(!this.db.prepare('UPDATE guest_photo_uses SET refunded=1 WHERE ref=? AND actor=? AND refunded=0').run(ref,actor).changes)return false;
          this.decrement.run(actor,day,kind);return true;
        })};
      }
      if(balance<cost)return {ok:false,balance,cost,code:'CREDITS_EXHAUSTED',claimable:this.claimable(actor,tier,now)};
      const after=this.changeBalance(actor,-cost,kind,ref,now);
      this.increment.run(actor,day,kind);
      return {ok:true,balance:after,cost,ref,refund:(at=Date.now())=>this.transact(()=>{
        if(this.getRefund.get(actor,ref))return false;
        this.changeBalance(actor,cost,'refund',ref,at);
        this.decrement.run(actor,day,kind);
        return true;
      })};
    });
  }
  setTier(userId,tier,{operator=userId,action='user-tier',now=Date.now()}={}) {
    if(!Object.hasOwn(MEMBER_TIERS,tier))return false;
    return this.transact(()=>{
      const previous=this.readTier.get(userId);
      if(!previous)return false;
      this.setTierStmt.run(tier,userId);
      this.audit.run(operator,action,new Date(now).toISOString(),userId,previous.member_tier+' → '+tier);
      this.grantMonth(userId,this.tierFor(userId,now),now,operator);
      return true;
    });
  }
}

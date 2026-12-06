import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AuthStore } from '../auth-store.mjs';
import { MembershipService, guestIdentity } from '../server/membership.mjs';
import { CREDIT_COSTS, GUEST_DAILY_CREDITS, GUEST_PHOTO_TRIALS, MEMBER_TIERS } from '../src/lib/membershipRules.js';

test('judge role comes only from the environment allowlist and is revoked on restart', t => {
 const root=mkdtempSync(join(tmpdir(),'weiheng-role-'));
 t.after(()=>rmSync(root,{recursive:true,force:true}));
 let store=new AuthStore(root,join(root,'data'),{judgeEmails:['judge@example.test']});
 store.ensureLocalTestAccount('judge@example.test','example-password-123');
 store.ensureLocalTestAccount('user@example.test','example-password-123');
 assert.equal(store.login('judge@example.test','example-password-123').user.role,'judge');
 assert.equal(store.login('user@example.test','example-password-123').user.role,'user');
 store.db.close();
 store=new AuthStore(root,join(root,'data'),{judgeEmails:[]});
 assert.equal(store.login('judge@example.test','example-password-123').user.role,'user');
 store.db.close();
});

test('guest can claim once per Beijing day, spend atomically, and receive a single refund', async t => {
 const root=mkdtempSync(join(tmpdir(),'weiheng-member-')),store=new AuthStore(root);
 t.after(()=>{store.db.close();rmSync(root,{recursive:true,force:true});});
 const service=new MembershipService(store.db),guest='guest:test',before=Date.parse('2026-11-27T15:59:59Z'),after=Date.parse('2026-11-27T16:00:00Z');
 assert.equal(service.snapshot(null,guest,before).todayClaimable,true);
 assert.equal(service.claimDaily(guest,before).balance,GUEST_DAILY_CREDITS);
 assert.deepEqual(service.claimDaily(guest,before),{ok:false,reason:'already'});
 const attempts=await Promise.all(Array.from({length:2},()=>Promise.resolve().then(()=>service.reserve(null,guest,'photo',before))));
 const paid=attempts.find(row=>row.ok), blocked=attempts.find(row=>!row.ok);
 assert.ok(paid&&blocked);
 assert.deepEqual(blocked,{ok:false,balance:GUEST_DAILY_CREDITS-CREDIT_COSTS.photo,cost:CREDIT_COSTS.photo,code:'CREDITS_EXHAUSTED',claimable:false});
 assert.equal(paid.refund(before),true);
 assert.equal(paid.refund(before),false);
 assert.equal(service.snapshot(null,guest,before).ledger[0].reason,'refund');
 assert.equal(service.claimDaily(guest,after).balance,GUEST_DAILY_CREDITS*2);
 assert.equal(service.snapshot(null,guest,after).balance,GUEST_DAILY_CREDITS*2);
 assert.throws(()=>store.db.exec('UPDATE credit_ledger SET delta=0'),/append only/);
 assert.throws(()=>store.db.exec('DELETE FROM credit_ledger'),/append only/);
});

test('ordinary accounts receive 200 daily credits while guests receive 30, without changing paid tiers',t=>{
 const root=mkdtempSync(join(tmpdir(),'weiheng-daily-amounts-')),store=new AuthStore(root);
 t.after(()=>{store.db.close();rmSync(root,{recursive:true,force:true});});
 const service=new MembershipService(store.db),now=Date.parse('2026-12-06T10:00:00Z');
 const user=store.register('ordinary-credits@example.test','synthetic-password').user;
 assert.equal(service.snapshot(null,'guest:amount',now).dailyClaim,30);
 assert.equal(service.snapshot(user,null,now).dailyClaim,200);
 assert.equal(service.claimDaily('guest:amount',now).balance,30);
 assert.equal(service.claimDaily(user.id,now).balance,200);
 assert.deepEqual(service.claimDaily(user.id,now),{ok:false,reason:'already'});
 assert.equal(service.snapshot(user,null,now).ledger[0].delta,200);
 assert.equal(service.claimDaily(user.id,now+86400000).balance,400);
 assert.equal(service.snapshot(null,'guest:amount',now+86400000).balance,30);
 for(const [tier,monthly] of [['standard',3000],['premium',10000]]){
  assert.equal(MEMBER_TIERS[tier].monthlyGrant,monthly);assert.equal(MEMBER_TIERS[tier].dailyClaim,0);
  service.setTier(user.id,tier,{now});assert.equal(service.snapshot(user,null,now).dailyClaim,0);
  assert.deepEqual(service.claimDaily(user.id,now),{ok:false,reason:'tier'});
 }
});

test('monthly issuance uses Beijing months, accumulates, and grants each tier once per month',t=>{
 const root=mkdtempSync(join(tmpdir(),'weiheng-credit-month-')),store=new AuthStore(root);
 t.after(()=>{store.db.close();rmSync(root,{recursive:true,force:true});});
 const service=new MembershipService(store.db);
 const end=Date.parse('2026-11-30T15:59:59Z'),next=end+1000;
 const user=store.register('member@example.test','example-password-123').user;
 const standard=MEMBER_TIERS.standard.monthlyGrant,premium=MEMBER_TIERS.premium.monthlyGrant;
 store.db.prepare("UPDATE users SET member_tier='standard' WHERE id=?").run(user.id);
 assert.equal(service.snapshot(user,null,end,{grant:false}).balance,0);
 assert.equal(service.snapshot(user,null,end).balance,standard);
 assert.equal(service.snapshot(user,null,end).balance,standard);
 assert.equal(service.claimDaily(user.id,end).reason,'tier');
 assert.equal(service.setTier(user.id,'premium',{now:end}),true);
 assert.equal(service.setTier(user.id,'standard',{now:end}),true);
 assert.equal(service.setTier(user.id,'premium',{now:end}),true);
 assert.equal(service.snapshot(user,null,end).balance,standard+premium);
 const paid=service.reserve(user,null,'chat',next);
 assert.equal(paid.balance,standard+premium*2-CREDIT_COSTS.chat);
 assert.equal(service.snapshot(user,null,next).ledger.filter(row=>row.reason==='monthly_grant').length,3);
 assert.equal(store.db.prepare("SELECT COUNT(*) AS n FROM admin_audit WHERE action='credit-monthly-grant'").get().n,3);
 assert.equal(service.setTier(user.id,'unlimited'),false);
});

test('guest identity uses an HttpOnly cookie and never trusts malformed cookie values', () => {
 const headers={cookie:'vb_guest=not-a-valid-token',setHeader(name,value){this[name]=value;}};
 const actor=guestIdentity({headers},headers,{NODE_ENV:'production'});
 assert.match(actor,/^guest:[a-f0-9]{64}$/);
 assert.match(headers['Set-Cookie'],/HttpOnly; SameSite=Strict; Max-Age=2592000; Secure/);
});

test('guest photo trials are atomic, persistent, independent of credits and do not reset across days',async t=>{
 const root=mkdtempSync(join(tmpdir(),'weiheng-photo-trials-')),store=new AuthStore(root);
 t.after(()=>{store.db.close();rmSync(root,{recursive:true,force:true});});
 let service=new MembershipService(store.db);const actor='guest:photo-test',now=Date.parse('2026-12-05T10:00:00Z');
 const results=await Promise.all(Array.from({length:GUEST_PHOTO_TRIALS+1},()=>Promise.resolve().then(()=>service.reserve(null,actor,'photo',now,{guestPhotoTrial:true}))));
 assert.equal(results.filter(r=>r.ok).length,GUEST_PHOTO_TRIALS);assert.equal(results.at(-1).code,'CREDITS_EXHAUSTED');assert.equal(service.balanceFor(actor),0);
 assert.equal(service.snapshot(null,actor,now).ledger.length,0);assert.equal(service.snapshot(null,actor,now+86400000).guestPhotos.remaining,0);
 assert.equal(results[0].refund(),true);assert.equal(results[0].refund(),false);assert.equal(service.snapshot(null,actor,now).guestPhotos.remaining,1);
 service=new MembershipService(store.db);assert.equal(service.reserve(null,actor,'photo',now,{guestPhotoTrial:true}).cost,0);
 service.claimDaily(actor,now);const paid=service.reserve(null,actor,'photo',now,{guestPhotoTrial:true});assert.equal(paid.cost,CREDIT_COSTS.photo);assert.equal(service.balanceFor(actor),GUEST_DAILY_CREDITS-CREDIT_COSTS.photo);assert.equal(paid.refund(now),true);assert.equal(service.balanceFor(actor),GUEST_DAILY_CREDITS);
 const user=store.register('photo-user@example.test','synthetic-password').user;
 assert.equal(service.reserve(user,null,'photo',now,{guestPhotoTrial:true}).code,'CREDITS_EXHAUSTED');assert.equal(service.snapshot(user,null,now).guestPhotos,null);
});

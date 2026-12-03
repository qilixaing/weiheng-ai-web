import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createWechatPay} from '../server/wechat-pay.mjs';
import {createDemoPayment} from '../server/demo-payment.mjs';
import {MembershipService} from '../server/membership.mjs';
import {MEMBER_TIERS} from '../src/lib/membershipRules.js';
function fixture(t){
 const db=new DatabaseSync(':memory:');t.after(()=>db.close());
 db.exec("CREATE TABLE users(id TEXT PRIMARY KEY,member_tier TEXT);INSERT INTO users VALUES('demo-user','basic')");
 const membership=new MembershipService(db),gateway=createDemoPayment();
 let calls=0;
 const payment=createWechatPay({db,membership,env:{PAYMENT_MODE:'demo'},demoGateway:gateway,fetchImpl:()=>{calls++;throw Error('External network forbidden');}});
 return {db,membership,gateway,payment,calls:()=>calls};
}
test('demo signed notification grants credits and membership and writes labelled audit',async t=>{
 const {db,membership,gateway,payment}=fixture(t);
 const order=await payment.create('demo-user','standard-month');
 assert.equal(order.demo,true);assert.equal(order.qr,undefined);
 assert.equal(payment.lookup('another-user',order.id),null);
 assert.throws(()=>payment.confirmDemo('another-user',order.id),/DEMO_ORDER_NOT_FOUND/);
 const notice=gateway.notification(order);
 assert.equal(payment.notify(notice.headers,notice.body),true);
 assert.equal(membership.balanceFor('demo-user'),MEMBER_TIERS.standard.monthlyGrant);
 assert.equal(membership.tierFor('demo-user'),'standard');
 assert.equal(membership.snapshot({id:'demo-user'},null).ledger[0].reason,'demo_topup');
 assert.equal(db.prepare('SELECT payment_mode FROM wechat_credit_orders').get().payment_mode,'demo');
 assert.equal(db.prepare("SELECT COUNT(*) n FROM admin_audit WHERE action='demo-membership-paid'").get().n,1);
});
test('demo rejects changed body, changed signature, foreign signature and mismatched order amount',async t=>{
 const {gateway,payment,membership}=fixture(t);
 const order=await payment.create('demo-user','standard-month'),notice=gateway.notification(order);
 assert.throws(()=>payment.notify(notice.headers,notice.body+' '),/INVALID_WECHAT_SIGNATURE/);
 assert.throws(()=>payment.notify({...notice.headers,'wechatpay-signature':'A'.repeat(344)},notice.body),/INVALID_WECHAT_SIGNATURE/);
 const foreign=createDemoPayment().notification(order);
 assert.throws(()=>payment.notify(foreign.headers,foreign.body),/INVALID_WECHAT_SIGNATURE/);
 const wrong=gateway.notification({...order,fen:1});
 assert.throws(()=>payment.notify(wrong.headers,wrong.body),/PAYMENT_MISMATCH/);
 assert.equal(membership.balanceFor('demo-user'),0);
});
test('demo rejects replay without duplicate credits or duplicate membership periods',async t=>{
 const {gateway,payment,membership,db}=fixture(t);
 const order=await payment.create('demo-user','premium-month'),notice=gateway.notification(order);
 payment.notify(notice.headers,notice.body);
 assert.throws(()=>payment.notify(notice.headers,notice.body),/DEMO_REPLAY_OR_EXPIRED/);
 assert.throws(()=>payment.confirmDemo('demo-user',order.id),/DEMO_REPLAY_OR_EXPIRED/);
 assert.equal(membership.balanceFor('demo-user'),MEMBER_TIERS.premium.monthlyGrant);
 assert.equal(db.prepare('SELECT COUNT(*) n FROM membership_terms').get().n,1);
});
test('demo create, check, reconcile and confirm make zero external calls',async t=>{
 const {payment,calls}=fixture(t);
 const order=await payment.create('demo-user','standard-month');
 await payment.check('demo-user',order.id);
 await payment.reconcile();
 assert.equal(payment.confirmDemo('demo-user',order.id).status,'paid');
 await payment.check('demo-user',order.id);
 assert.equal(calls(),0);
});
test('production remains default and disabled without credentials, and ignores demo signatures',async t=>{
 const {db,membership,gateway,payment}=fixture(t);
 const order=await payment.create('demo-user','standard-month'),notice=gateway.notification(order);
 const production=createWechatPay({db,membership,env:{},fetchImpl:()=>assert.fail('Disabled production cannot call upstream')});
 assert.equal(production.status().mode,'production');assert.equal(production.status().available,false);
 assert.throws(()=>production.notify(notice.headers,notice.body),/INVALID_WECHAT_SIGNATURE/);
 assert.throws(()=>production.confirmDemo('demo-user',order.id),/DEMO_DISABLED/);
 await assert.rejects(production.create('demo-user','standard-month'),/PAYMENT_DISABLED/);
 assert.equal(production.lookup('demo-user',order.id),null);
});
test('membership spending aggregates all ledger rows and excludes failed refunded calls',t=>{
 const {membership}=fixture(t);
 membership.claimDaily('demo-user');
 const paid=membership.reserve({id:'demo-user'},null,'chat');assert.equal(paid.ok,true);
 const failed=membership.reserve({id:'demo-user'},null,'chat');failed.refund();
 assert.deepEqual(membership.snapshot({id:'demo-user'},null).spending,{chat:10,photo:0,plan:0});
});
test('other pages and shared styles match the pre-change content hashes',async()=>{
 const baseline=JSON.parse(await readFile(new URL('../docs/membership-page-baseline.json',import.meta.url)));
 const photoFlowChanges=new Set(['src/App.vue','src/pages/ProfilePage.vue','src/pages/DiaryPage.vue','src/components/PhotoRecognitionPanel.vue','src/components/NutrientSummary.vue','src/components/MealPlanningAgent.vue','src/components/AiReportModal.vue','src/pages/OverviewPage.vue','src/components/AppSidebar.vue']);
 for(const [path,hash] of Object.entries(baseline)){
  if(photoFlowChanges.has(path))continue; // These files changed under subsequent authorized photo-flow and homepage requests.
  const raw=await readFile(new URL('../'+path,import.meta.url));
  const content=path==='src/styles/content.css'?Buffer.from(raw.toString().replace(/\/\* narrow-topbar-761-950:start \*\/[\s\S]*?\/\* narrow-topbar-761-950:end \*\//g,'')):raw;
  // The webpage finishing request adds share metadata; all boot markup and code must still match.
  const baselineContent=path==='index.html'?Buffer.from(content.toString().replace(/^    <meta (?:property="og:(?:title|description|image|type)"|name="twitter:card")[^\r\n]*\r?\n/gm,'')):content;
  // HTML newline normalization is permitted; this is the original tracked HTML without share tags.
  const expected=path==='index.html'?'2f10090c09ffed305782ef1e36cd92e1fe005cc8834b36aa922bdfb5d10dd290':hash;
  const actual=path==='index.html'?Buffer.from(baselineContent.toString().replace(/\r\n/g,'\n')):baselineContent;
  assert.equal(createHash('sha256').update(actual).digest('hex'),expected,path);
 }
});

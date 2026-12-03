import test from 'node:test';
import assert from 'node:assert/strict';
import { createCipheriv, generateKeyPairSync, sign, verify } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { MembershipService } from '../server/membership.mjs';
import { createWechatPay } from '../server/wechat-pay.mjs';
import { MEMBER_TIERS, MEMBERSHIP_PRODUCTS } from '../src/lib/membershipRules.js';

test('monthly and annual products use the approved prices and exclude the free tier',()=>{
  assert.equal(MEMBER_TIERS.basic.monthlyFen,0);
  assert.deepEqual(Object.fromEntries(MEMBERSHIP_PRODUCTS.map(item=>[item.id,item.fen])),{
    'standard-month':1500,'standard-year':14400,'premium-month':2000,'premium-year':19200,
  });
});

function fixture(t){
  const db=new DatabaseSync(':memory:');
  t.after(()=>db.close());
  db.exec("CREATE TABLE users(id TEXT PRIMARY KEY,member_tier TEXT);INSERT INTO users VALUES('user-1','basic'),('user-2','basic')");
  const membership=new MembershipService(db);
  const merchant=generateKeyPairSync('rsa',{modulusLength:2048});
  const wechat=generateKeyPairSync('rsa',{modulusLength:2048});
  const config={merchantId:'1234567890',appId:'wxTestExample',serial:'merchantserial',platformSerial:'PUB_KEY_ID_TEST',apiKey:Buffer.alloc(32,1),callback:'https://app.example.test/api/payment/wechat/notify',privateKey:merchant.privateKey,platformKey:wechat.publicKey};
  function signedHeaders(body){
    const timestamp=String(Math.floor(Date.now()/1000)),nonce='test-notification-nonce';
    return {'wechatpay-timestamp':timestamp,'wechatpay-nonce':nonce,'wechatpay-serial':config.platformSerial,
      'wechatpay-signature':sign('RSA-SHA256',Buffer.from(`${timestamp}\n${nonce}\n${body}\n`),wechat.privateKey).toString('base64')};
  }
  return {db,membership,merchant,config,signedHeaders};
}

test('Native uses the approved price, rejects mismatched amount, and activates membership once',async t=>{
  const {db,membership,merchant,config,signedHeaders}=fixture(t);
  let sent,requests=0;
  const payment=createWechatPay({db,membership,config,fetchImpl:async(endpoint,request)=>{
    requests++;
    assert.equal(endpoint,'https://api.mch.weixin.qq.com/v3/pay/transactions/native');
    const fields=Object.fromEntries([...request.headers.Authorization.matchAll(/(\w+)="([^"]+)"/g)].map(match=>match.slice(1)));
    assert.ok(verify('RSA-SHA256',Buffer.from(`POST\n/v3/pay/transactions/native\n${fields.timestamp}\n${fields.nonce_str}\n${request.body}\n`),merchant.publicKey,Buffer.from(fields.signature,'base64')));
    sent=JSON.parse(request.body);
    const body=JSON.stringify({code_url:'weixin://wxpay/bizpayurl?pr=TESTCODE'});
    return new Response(body,{headers:signedHeaders(body)});
  }});
  await assert.rejects(payment.create('user-1','basic'),/INVALID_PACKAGE/);
  const order=await payment.create('user-1','standard-year');
  assert.equal(sent.amount.total,14400);
  assert.ok(sent.description.includes('标准版年会员'));
  assert.match(order.qr,/^data:image\/png;base64,/);
  assert.equal((await payment.create('user-1','standard-year')).id,order.id);
  assert.equal(requests,1);
  assert.equal(payment.lookup('user-2',order.id),null);
  assert.equal(membership.balanceFor('user-1'),0);
  function notification(total,orderId=order.id){
    const transaction={trade_type:'NATIVE',trade_state:'SUCCESS',transaction_id:'test-'+orderId,out_trade_no:orderId,mchid:config.merchantId,appid:config.appId,amount:{currency:'CNY',total}};
    const nonce='123456789012',associated='transaction';
    const cipher=createCipheriv('aes-256-gcm',config.apiKey,Buffer.from(nonce));cipher.setAAD(Buffer.from(associated));
    const ciphertext=Buffer.concat([cipher.update(JSON.stringify(transaction)),cipher.final(),cipher.getAuthTag()]).toString('base64');
    const body=JSON.stringify({event_type:'TRANSACTION.SUCCESS',resource_type:'encrypt-resource',resource:{algorithm:'AEAD_AES_256_GCM',ciphertext,nonce,associated_data:associated}});
    return {body,headers:signedHeaders(body)};
  }
  const bad=notification(14401),good=notification(14400);
  assert.throws(()=>payment.notify(bad.headers,bad.body),/PAYMENT_MISMATCH/);
  assert.throws(()=>payment.notify(good.headers,good.body+' '),/INVALID_WECHAT_SIGNATURE/);
  assert.equal(payment.notify(good.headers,good.body),true);
  assert.equal(payment.notify(good.headers,good.body),false);
  assert.equal(membership.balanceFor('user-1'),MEMBER_TIERS.standard.monthlyGrant);
  assert.equal(membership.snapshot({id:'user-1'},null).ledger[0].reason,'monthly_grant');
  assert.equal(membership.tierFor('user-1'),'standard');
  const paid=payment.lookup('user-1',order.id);
  assert.equal(paid.status,'paid');
  assert.equal(paid.months,12);
  const next=await payment.create('user-1','premium-month');
  assert.equal(sent.amount.total,2000);
  const second=notification(2000,next.id);
  assert.equal(payment.notify(second.headers,second.body),true);
  const renewal=payment.lookup('user-1',next.id);
  assert.equal(renewal.startsAt,paid.endsAt);
  assert.equal(membership.tierFor('user-1',Date.parse(paid.endsAt)),'premium');
  assert.equal(membership.tierFor('user-1',Date.parse(renewal.endsAt)),'basic');
  assert.equal(db.prepare("SELECT tier FROM membership_user_tiers WHERE id='user-1'").get().tier,'standard');
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM admin_audit WHERE action='wechat-membership-paid'").get().n,2);
});

test('a missed notification is recovered by a signed order query in the background',async t=>{
  const {db,membership,merchant,config,signedHeaders}=fixture(t);
  const queryBase='https://api.mch.weixin.qq.com';
  let queryCount=0,notice,total=2000,tradeState='SUCCESS',signed=true;
  const payment=createWechatPay({db,membership,config,fetchImpl:async(endpoint,request)=>{
    if(request.method==='POST'){
      const body=JSON.stringify({code_url:'weixin://wxpay/bizpayurl?pr=TESTCODE'});
      return new Response(body,{headers:signedHeaders(body)});
    }
    queryCount++;
    const path='/v3/pay/transactions/out-trade-no/'+notice.id+'?mchid='+config.merchantId;
    assert.equal(request.method,'GET');
    assert.equal(endpoint,queryBase+path);
    assert.equal(request.body,undefined);
    const fields=Object.fromEntries([...request.headers.Authorization.matchAll(/(\w+)="([^"]+)"/g)].map(match=>match.slice(1)));
    assert.ok(verify('RSA-SHA256',Buffer.from(`GET\n${path}\n${fields.timestamp}\n${fields.nonce_str}\n\n`),merchant.publicKey,Buffer.from(fields.signature,'base64')));
    const body=JSON.stringify({appid:config.appId,mchid:config.merchantId,out_trade_no:notice.id,
      trade_state:tradeState,trade_type:'NATIVE',transaction_id:'query-'+notice.id,amount:{total,currency:'CNY'}});
    return new Response(body,{headers:signed?signedHeaders(body):{}});
  }});
  notice=await payment.create('user-1','premium-month');
  assert.equal(await payment.check('user-2',notice.id),null);
  assert.equal(queryCount,0);
  const now=Date.now();
  tradeState='NOTPAY';
  await Promise.all([payment.reconcile(now),payment.check('user-1',notice.id)]);
  assert.equal(queryCount,1);
  assert.equal(payment.lookup('user-1',notice.id).status,'pending');
  assert.equal(membership.balanceFor('user-1'),0);

  tradeState='SUCCESS';
  signed=false;
  await payment.reconcile(now+16000);
  assert.equal(queryCount,2);
  assert.equal(membership.tierFor('user-1'),'basic');
  signed=true;
  total=1999;
  await payment.reconcile(now+32000);
  assert.equal(queryCount,3);
  assert.equal(membership.tierFor('user-1'),'basic');

  total=2000;
  const shortlyAfterExpiry=Date.parse(notice.expiresAt)+60000;
  await payment.reconcile(shortlyAfterExpiry);
  const paid=payment.lookup('user-1',notice.id);
  assert.equal(paid.status,'paid');
  assert.equal(membership.tierFor('user-1'),'premium');
  assert.equal(membership.balanceFor('user-1'),MEMBER_TIERS.premium.monthlyGrant);
  await payment.reconcile(shortlyAfterExpiry+60000);
  assert.equal(queryCount,4);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM membership_terms').get().count,1);
});

import {createDecipheriv,createPrivateKey,createPublicKey,randomBytes,sign,verify} from 'node:crypto';
import {readFileSync} from 'node:fs';
import QRCode from 'qrcode';
import {createDemoPayment,DEMO_PAYMENT_LABEL} from './demo-payment.mjs';
import { MEMBERSHIP_PRODUCTS } from '../src/lib/membershipRules.js';

const nativePath='/v3/pay/transactions/native';
const origin='https://api.mch.weixin.qq.com';
const idPattern=/^[a-f0-9]{32}$/;
const reconciliationWindow=24*60*60*1000;
export const WECHAT_NOTIFY_PATH='/api/payment/wechat/notify';

function readConfig(env){
  if(env.WECHAT_PAY_ENABLED!=='1')return null;
  const merchantId=env.WECHAT_PAY_MCHID,appId=env.WECHAT_PAY_APPID,serial=env.WECHAT_PAY_MERCHANT_SERIAL,platformSerial=env.WECHAT_PAY_PUBLIC_KEY_ID;
  const apiKey=Buffer.from(env.WECHAT_PAY_API_V3_KEY||'','utf8');
  if(!/^\d{6,32}$/.test(merchantId||'')||!/^wx[a-zA-Z0-9]+$/.test(appId||'')||!/^\w+$/.test(serial||'')||!/^\w+$/.test(platformSerial||'')||apiKey.length!==32)throw Error('INVALID_PAYMENT_CONFIGURATION');
  const callback=new URL(env.WECHAT_PAY_NOTIFY_URL);
  if(callback.protocol!=='https:'||callback.pathname!==WECHAT_NOTIFY_PATH||callback.username||callback.password||callback.search||callback.hash)throw Error('INVALID_PAYMENT_CALLBACK');
  const privateKey=createPrivateKey(readFileSync(env.WECHAT_PAY_MERCHANT_PRIVATE_KEY_FILE));
  const platformKey=createPublicKey(readFileSync(env.WECHAT_PAY_PUBLIC_KEY_FILE));
  if(privateKey.asymmetricKeyType!=='rsa'||platformKey.asymmetricKeyType!=='rsa')throw Error('INVALID_PAYMENT_KEY');
  return {merchantId,appId,serial,platformSerial,apiKey,callback:callback.href,privateKey,platformKey};
}
export function checkWechatSignature(config, getHeader, body, now=Date.now()) {
  const timestamp=getHeader('wechatpay-timestamp'), nonce=getHeader('wechatpay-nonce'), signature=getHeader('wechatpay-signature');
  if(getHeader('wechatpay-serial')!==config.platformSerial||!/^\d{10}$/.test(timestamp||'')||Math.abs(Math.floor(now/1000)-Number(timestamp))>300||typeof nonce!=='string'||nonce.length>128||typeof signature!=='string'||!/^[-+/=A-Za-z0-9]{100,1024}$/.test(signature))return false;
  return verify('RSA-SHA256',Buffer.from(`${timestamp}\n${nonce}\n${body}\n`),config.platformKey,Buffer.from(signature,'base64'));
}
export function decryptWechatResource(resource, key) {
  if(resource?.algorithm!=='AEAD_AES_256_GCM'||typeof resource.ciphertext!=='string'||typeof resource.nonce!=='string'||typeof resource.associated_data!=='string')throw Error('INVALID_RESOURCE');
  const ciphertext=Buffer.from(resource.ciphertext,'base64');
  if(ciphertext.length<=16)throw Error('INVALID_RESOURCE');
  const decipher=createDecipheriv('aes-256-gcm',key,Buffer.from(resource.nonce));
  decipher.setAAD(Buffer.from(resource.associated_data));
  decipher.setAuthTag(ciphertext.subarray(-16));
  return JSON.parse(Buffer.concat([decipher.update(ciphertext.subarray(0,-16)),decipher.final()]).toString('utf8'));
}

async function requestWechat(config,transport,method,path,body){
  const timestamp=Math.floor(Date.now()/1000),nonce=randomBytes(16).toString('hex');
  const signature=sign('RSA-SHA256',Buffer.from(`${method}\n${path}\n${timestamp}\n${nonce}\n${body??''}\n`),config.privateKey).toString('base64');
  const authorization=`WECHATPAY2-SHA256-RSA2048 mchid="${config.merchantId}",nonce_str="${nonce}",timestamp="${timestamp}",serial_no="${config.serial}",signature="${signature}"`;
  const response=await transport((config.demo?'http://local-demo.invalid':origin)+path,{method,headers:{Authorization:authorization,Accept:'application/json','Content-Type':'application/json','User-Agent':'WeihengAI/1.0','Wechatpay-Serial':config.platformSerial},body,signal:AbortSignal.timeout(12000),redirect:'error'});
  const raw=await response.text();
  if(!response.ok||raw.length>16000||!checkWechatSignature(config,name=>response.headers.get(name),raw))throw Error('INVALID_WECHAT_RESPONSE');
  return JSON.parse(raw);
}

export function createWechatPay({db,membership,env=process.env,fetchImpl=fetch,config:injectedConfig,demoGateway}){
  const demo=env.PAYMENT_MODE==='demo'?(demoGateway??createDemoPayment()):null;
  const mode=demo?'demo':'production';
  const transport=demo?demo.request:fetchImpl;
  let config=null;
  try{config=demo?.config??injectedConfig??readConfig(env);}catch{console.warn('微信收款配置不完整，入口保持关闭。');}
  db.exec(`CREATE TABLE IF NOT EXISTS wechat_credit_orders (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, package_id TEXT NOT NULL, fen INTEGER NOT NULL,
    credits INTEGER NOT NULL, merchant_id TEXT NOT NULL, app_id TEXT NOT NULL,
    status TEXT NOT NULL, code_url TEXT, transaction_id TEXT UNIQUE, created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL, paid_at TEXT, membership_tier TEXT, membership_months INTEGER, next_check_at TEXT
  ); CREATE INDEX IF NOT EXISTS wechat_credit_orders_user ON wechat_credit_orders(user_id,created_at DESC);`);
  const columns=new Set(db.prepare('PRAGMA table_info(wechat_credit_orders)').all().map(column=>column.name));
  if(!columns.has('membership_tier'))db.exec('ALTER TABLE wechat_credit_orders ADD COLUMN membership_tier TEXT');
  if(!columns.has('membership_months'))db.exec('ALTER TABLE wechat_credit_orders ADD COLUMN membership_months INTEGER');
  if(!columns.has('next_check_at'))db.exec('ALTER TABLE wechat_credit_orders ADD COLUMN next_check_at TEXT');
  db.exec("CREATE INDEX IF NOT EXISTS wechat_pending_checks ON wechat_credit_orders(next_check_at,expires_at) WHERE status='pending'");
  if(!columns.has('payment_mode'))db.exec("ALTER TABLE wechat_credit_orders ADD COLUMN payment_mode TEXT NOT NULL DEFAULT 'production'");
  const read=db.prepare('SELECT * FROM wechat_credit_orders WHERE id=?');
  const pending=db.prepare("SELECT * FROM wechat_credit_orders WHERE user_id=? AND package_id=? AND payment_mode=? AND status='pending' AND expires_at>? ORDER BY created_at DESC LIMIT 1");
  const insert=db.prepare("INSERT INTO wechat_credit_orders(id,user_id,package_id,fen,credits,merchant_id,app_id,status,created_at,expires_at,membership_tier,membership_months,payment_mode) VALUES(?,?,?,?,0,?,?,'creating',?,?,?,?,?)");
  const readTerm=db.prepare('SELECT starts_at AS startsAt,ends_at AS endsAt FROM membership_terms WHERE order_id=?');
  const markPending=db.prepare("UPDATE wechat_credit_orders SET code_url=?,status='pending' WHERE id=? AND status='creating'");
  const markFailed=db.prepare("UPDATE wechat_credit_orders SET status='failed' WHERE id=? AND status='creating'");
  const markPaid=db.prepare("UPDATE wechat_credit_orders SET status='paid',transaction_id=?,paid_at=? WHERE id=?");
  const recent=db.prepare('SELECT COUNT(*) AS n FROM wechat_credit_orders WHERE user_id=? AND created_at>?');
  const dueChecks=db.prepare("SELECT * FROM wechat_credit_orders WHERE status='pending' AND merchant_id=? AND app_id=? AND expires_at>? AND (next_check_at IS NULL OR next_check_at<=?) ORDER BY next_check_at,expires_at LIMIT 8");
  const scheduleCheck=db.prepare("UPDATE wechat_credit_orders SET next_check_at=? WHERE id=? AND status='pending' AND (next_check_at IS NULL OR next_check_at<=?)");
  const markClosed=db.prepare("UPDATE wechat_credit_orders SET status='closed' WHERE id=? AND status='pending'");
  const inFlight=new Map();
  const queries=new Map();
  let reconciling=false;
  const details=row=>({demo:row.payment_mode==='demo',mode:row.payment_mode,label:row.payment_mode==='demo'?DEMO_PAYMENT_LABEL:undefined,id:row.id,fen:row.fen,credits:row.credits,tier:row.membership_tier,months:row.membership_months,
    status:row.status==='pending'&&row.expires_at<=new Date().toISOString()?'expired':row.status,expiresAt:row.expires_at,paidAt:row.paid_at,
    ...(row.status==='paid'&&row.membership_tier?readTerm.get(row.id):null)});
  async function qrOrder(row) {
    const order=details(row);
    if(order.status==='pending'&&!demo)order.qr=await QRCode.toDataURL(row.code_url,{width:240,margin:2,errorCorrectionLevel:'M'});
    return order;
  }
  async function createNative(userId,pack){
    const now=Date.now(),at=new Date(now).toISOString();
    const existing=pending.get(userId,pack.id,mode,at);
    if(existing)return qrOrder(existing);
    if(recent.get(userId,new Date(now-60000).toISOString()).n>=5)throw Error('RATE_LIMIT');
    const id=randomBytes(16).toString('hex'),expiry=new Date(now+15*60000).toISOString();
    insert.run(id,userId,pack.id,pack.fen,config.merchantId,config.appId,at,expiry,pack.tier,pack.months,mode);
    try {
      const body=JSON.stringify({appid:config.appId,mchid:config.merchantId,description:'维衡 AI '+pack.label,out_trade_no:id,time_expire:expiry.slice(0,19)+'+00:00',notify_url:config.callback,amount:{total:pack.fen,currency:'CNY'}});
      const data=await requestWechat(config,transport,'POST',nativePath,body);
      if(typeof data.code_url!=='string'||!(demo?/^local-demo:\/\/order\/[a-f0-9]{32}$/:/^weixin:\/\/wxpay\/bizpayurl\?[^\s]{1,400}$/).test(data.code_url))throw Error('INVALID_PAYMENT_URL');
      markPending.run(data.code_url,id);
      return qrOrder(read.get(id));
    } catch(error) {markFailed.run(id);throw error;}
  }
  function settle(transaction,now=Date.now()){
    if(!transaction||!idPattern.test(transaction.out_trade_no||'')||!/^[a-z0-9_-]{8,64}$/i.test(transaction.transaction_id||'')||transaction.trade_state!=='SUCCESS'||transaction.trade_type!=='NATIVE')throw Error('INVALID_TRANSACTION');
    return membership.transact(()=>{
      const order=read.get(transaction.out_trade_no);
      if(!order||order.payment_mode!==mode||Boolean(transaction.demo)!==Boolean(demo)||transaction.appid!==order.app_id||transaction.mchid!==order.merchant_id||transaction.amount?.total!==order.fen||transaction.amount.currency!=='CNY')throw Error('PAYMENT_MISMATCH');
      if(demo&&(order.status!=='pending'||order.expires_at<=new Date(now).toISOString()))throw Error('DEMO_REPLAY_OR_EXPIRED');
      if(order.status==='paid'){
        if(order.transaction_id!==transaction.transaction_id)throw Error('PAYMENT_MISMATCH');
        return false;
      }
      markPaid.run(transaction.transaction_id,new Date(now).toISOString(),order.id);
      if(order.membership_tier)membership.recordPaidTerm(order.user_id,order.id,order.membership_tier,order.membership_months,now,{demo:!!demo});
      else membership.changeBalance(order.user_id,order.credits,demo?'demo_topup':'wechat_topup',order.id,now);
      return true;
    });
  }
  async function refreshOrder(order,now=Date.now()){
    if(demo||!config||order.payment_mode!==mode||order.status!=='pending'||order.merchant_id!==config.merchantId||order.app_id!==config.appId)return;
    if(queries.has(order.id))return queries.get(order.id);
    const at=new Date(now).toISOString();
    if(Date.parse(order.expires_at)<=now-reconciliationWindow)return;
    const delay=order.expires_at>at?15000:5*60000;
    if(!scheduleCheck.run(new Date(now+delay).toISOString(),order.id,at).changes)return;
    const task=(async()=>{
      const path='/v3/pay/transactions/out-trade-no/'+order.id+'?mchid='+config.merchantId;
      const result=await requestWechat(config,transport,'GET',path);
      if(result.out_trade_no!==order.id||result.appid!==order.app_id||result.mchid!==order.merchant_id)throw Error('PAYMENT_MISMATCH');
      // Native transactions are in CNY; WeChat documents currency and trade_type as
      // optional in the order-query response. The local order was created as Native/CNY.
      if(result.trade_state==='SUCCESS'){
        settle({...result,trade_type:result.trade_type??'NATIVE',amount:{...result.amount,currency:result.amount?.currency??'CNY'}});
      } else if(['CLOSED','REFUND'].includes(result.trade_state)){
        markClosed.run(order.id);
      }
    })();
    queries.set(order.id,task);
    try{await task;}finally{queries.delete(order.id);}
  }
  return {
    status(){return {available:!!config,mode,demo:!!demo,label:demo?DEMO_PAYMENT_LABEL:undefined,packages:config?MEMBERSHIP_PRODUCTS:[]};},
    async create(userId,packageId){
      if(!config)throw Error('PAYMENT_DISABLED');
      const pack=MEMBERSHIP_PRODUCTS.find(item=>item.id===packageId);
      if(!pack)throw Error('INVALID_PACKAGE');
      const key=userId+':'+pack.id;
      if(inFlight.has(key))return inFlight.get(key);
      const task=createNative(userId,pack);
      inFlight.set(key,task);
      try{return await task;}finally{inFlight.delete(key);}
    },
    lookup(userId,id){
      if(!idPattern.test(id||''))return null;
      const order=read.get(id);
      return order?.user_id===userId&&order.payment_mode===mode?details(order):null;
    },
    async check(userId,id){
      if(!idPattern.test(id||''))return null;
      const order=read.get(id);
      if(order?.user_id!==userId||order.payment_mode!==mode)return null;
      await refreshOrder(order).catch(()=>{ /* Leave the order pending and retry after the cooldown. */ });
      return details(read.get(id));
    },
    async reconcile(now=Date.now()){
      if(demo||!config||reconciling)return;
      reconciling=true;
      try{
        const orders=dueChecks.all(config.merchantId,config.appId,new Date(now-reconciliationWindow).toISOString(),new Date(now).toISOString());
        await Promise.allSettled(orders.map(order=>refreshOrder(order,now)));
      }finally{reconciling=false;}
    },
    confirmDemo(userId,id){
      if(!demo)throw Error('DEMO_DISABLED');
      const order=idPattern.test(id||'')?read.get(id):null;
      if(!order||order.user_id!==userId||order.payment_mode!=='demo')throw Error('DEMO_ORDER_NOT_FOUND');
      const notice=demo.notification(order);
      this.notify(notice.headers,notice.body);
      return details(read.get(id));
    },
    notify(headers,body,now=Date.now()){
      if(!config||!checkWechatSignature(config,name=>headers[name],body,now))throw Error('INVALID_WECHAT_SIGNATURE');
      const notice=JSON.parse(body);
      if(Boolean(notice.demo)!==Boolean(demo)||notice.event_type!=='TRANSACTION.SUCCESS'||notice.resource_type!=='encrypt-resource')throw Error('INVALID_NOTIFICATION');
      return settle(decryptWechatResource(notice.resource,config.apiKey),now);
    },
  };
}

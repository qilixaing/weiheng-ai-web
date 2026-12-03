import {createCipheriv,generateKeyPairSync,randomBytes,sign,verify} from 'node:crypto';
export const DEMO_PAYMENT_LABEL='演示支付·本地模拟·不真实扣款';

export function createDemoPayment(){
  const merchant=generateKeyPairSync('rsa',{modulusLength:2048});
  const platform=generateKeyPairSync('rsa',{modulusLength:2048});
  const config={demo:true,merchantId:'LOCAL_DEMO',appId:'LOCAL_DEMO_APP',serial:'DEMO_MERCHANT',
    platformSerial:'DEMO_LOCAL_PUBLIC_KEY',apiKey:randomBytes(32),callback:'http://local-demo.invalid/notify',
    privateKey:merchant.privateKey,platformKey:platform.publicKey};
  function signed(body){
    const timestamp=String(Math.floor(Date.now()/1000)),nonce=randomBytes(16).toString('hex');
    return {'wechatpay-timestamp':timestamp,'wechatpay-nonce':nonce,'wechatpay-serial':config.platformSerial,
      'wechatpay-signature':sign('RSA-SHA256',Buffer.from(timestamp+'\n'+nonce+'\n'+body+'\n'),platform.privateKey).toString('base64')};
  }
  return {
    config,
    async request(endpoint,request){
      const url=new URL(endpoint);
      if(url.origin!=='http://local-demo.invalid'||request.method!=='POST'||url.pathname!=='/v3/pay/transactions/native')throw Error('INVALID_DEMO_REQUEST');
      const fields=Object.fromEntries([...request.headers.Authorization.matchAll(/(\w+)="([^"]+)"/g)].map(match=>match.slice(1)));
      const payload=request.method+'\n'+url.pathname+'\n'+fields.timestamp+'\n'+fields.nonce_str+'\n'+request.body+'\n';
      if(!verify('RSA-SHA256',Buffer.from(payload),merchant.publicKey,Buffer.from(fields.signature||'','base64')))throw Error('INVALID_DEMO_REQUEST_SIGNATURE');
      const data=JSON.parse(request.body);
      const body=JSON.stringify({code_url:'local-demo://order/'+data.out_trade_no});
      return new Response(body,{headers:signed(body)});
    },
    notification(order){
      const transaction={demo:true,trade_type:'NATIVE',trade_state:'SUCCESS',out_trade_no:order.id,
        transaction_id:'demo-'+order.id,appid:config.appId,mchid:config.merchantId,amount:{total:order.fen,currency:'CNY'}};
      const nonce=randomBytes(6).toString('hex'),associated='local-demo';
      const cipher=createCipheriv('aes-256-gcm',config.apiKey,Buffer.from(nonce));cipher.setAAD(Buffer.from(associated));
      const ciphertext=Buffer.concat([cipher.update(JSON.stringify(transaction)),cipher.final(),cipher.getAuthTag()]).toString('base64');
      const body=JSON.stringify({demo:true,event_type:'TRANSACTION.SUCCESS',resource_type:'encrypt-resource',
        resource:{algorithm:'AEAD_AES_256_GCM',nonce,associated_data:associated,ciphertext}});
      return {body,headers:signed(body)};
    },
  };
}

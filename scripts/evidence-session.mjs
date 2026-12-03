import {writeFile, rename} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {PRIVACY_POLICY_VERSION} from '../src/lib/privacyPolicy.js';
import {dayInBeijing} from '../server/membership.mjs';

export const project = new URL('../', import.meta.url);
export const evaluationDate = () => dayInBeijing();
export const markdown = value => String(value ?? '—').replace(/[\r\n|<>]/g, c=>({'|':'\\|','<':'&lt;','>':'&gt;'}[c]||' '));
export async function writeReport(name, content) {
  const file = new URL('docs/'+name, project);
  const temporary = new URL('docs/.'+name+'.'+process.pid+'.tmp', project);
  await writeFile(temporary, content);
  await rename(temporary, file);
}

export async function evidenceSession({inspectOnly=false,requireJudge=false}={}) {
  for (const name of ['.env','.env.local']) {
    try {process.loadEnvFile(fileURLToPath(new URL(name,project)));}
    catch (error) {if (error.code!=='ENOENT') throw error;}
  }
  const base = new URL(process.env.WEIHENG_EVIDENCE_ORIGIN || 'http://127.0.0.1:4173');
  if (base.protocol!=='http:' || !['localhost','127.0.0.1'].includes(base.hostname) ||
      base.username || base.password || base.pathname!=='/' || base.search || base.hash) throw Error('EVIDENCE_LOCAL_SERVER_REQUIRED');
  const provider = new URL(process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com');
  if (provider.protocol!=='https:' || ['localhost','127.0.0.1','[::1]'].includes(provider.hostname)) throw Error('EVIDENCE_REAL_PROVIDER_REQUIRED');
  let cookie='';
  const request=async(path,body,{headers={}}={})=>{
    const method=body===undefined?'GET':'POST';
    const response=await fetch(base.origin+path,{redirect:'error',method,signal:AbortSignal.timeout(175000),
      headers:{...headers,...(cookie?{Cookie:cookie}:{}),...(body===undefined?{}:{'Content-Type':'application/json',Origin:base.origin})},
      ...(body===undefined?{}:{body:JSON.stringify(body)})});
    const data=response.headers.get('content-type')?.includes('application/json')?await response.json().catch(()=>null):null;
    return {response,data,ok:response.ok,code:data?.code||'HTTP_'+response.status};
  };
  const status=await request('/api/ai/status');
  if (!status.ok || !status.data?.configured) throw Error('EVIDENCE_MODEL_NOT_CONFIGURED');
  const useJudge=process.env.WEIHENG_ENABLE_JUDGE_ACCOUNT==='1';
  if(requireJudge&&!useJudge)throw Error('EVIDENCE_JUDGE_NOT_ENABLED');
  const judgeIdentity=process.env.WEIHENG_JUDGE_LOGIN_ALIAS||process.env.WEIHENG_JUDGE_EMAIL;
  const email=(!requireJudge&&process.env.WEIHENG_EVIDENCE_EMAIL)||(useJudge?judgeIdentity:process.env.WEIHENG_LOCAL_TEST_EMAIL);
  const password=(!requireJudge&&process.env.WEIHENG_EVIDENCE_PASSWORD)||(useJudge?process.env.WEIHENG_JUDGE_PASSWORD:process.env.WEIHENG_LOCAL_TEST_PASSWORD);
  if (!email||!password) throw Error('EVIDENCE_CREDENTIALS_MISSING');
  const login=await request('/api/auth/login',{email,password,acceptTerms:true,privacyPolicyVersion:PRIVACY_POLICY_VERSION});
  if (!login.ok || login.data?.user?.role!=='judge') throw Error('EVIDENCE_JUDGE_LOGIN_FAILED_'+login.response.status);
  cookie=login.response.headers.get('set-cookie')?.split(';',1)[0]||'';
  if (!cookie) throw Error('EVIDENCE_SESSION_MISSING');
  if(inspectOnly)return {request,userId:login.data.user.id,provider:provider.hostname,modelStatus:status.data};
  const initial=await request('/api/membership');
  if (!initial.ok) throw Error('EVIDENCE_BALANCE_UNAVAILABLE');
  const {tier,balance,costs}=initial.data;
  let changed=false;
  return {
    request,userId:login.data.user.id,provider:provider.hostname,modelStatus:status.data,
    async ensureCredits(kind,count){
      if (balance>=costs[kind]*count) return;
      for (const demoTier of ['standard','premium'].filter(value=>value!==tier)) {
        const result=await request('/api/membership/demo-tier',{tier:demoTier});
        if (!result.ok) throw Error('EVIDENCE_AUDITED_DEMO_TIER_FAILED');
        changed=true;
        if (result.data.balance>=costs[kind]*count) return;
      }
      throw Error('EVIDENCE_INSUFFICIENT_CREDITS');
    },
    async restore(){
      if (changed && !(await request('/api/membership/demo-tier',{tier})).ok) throw Error('EVIDENCE_TIER_RESTORE_FAILED');
    },
  };
}

export function safeFailure(error) {
  return /^(?:EVIDENCE_[A-Z0-9_]+)$/.test(error?.message)?error.message:(error?.name==='TimeoutError'?'TIMEOUT':'REQUEST_OR_LOCAL_IO_ERROR');
}

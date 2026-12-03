import {timeoutSignal} from './browserSignals.js';
import {mergeAccountState} from './accountMerge.js';
import { ref } from 'vue';
import { mergeChat, stampChat } from './chatSyncMerge.js';
import { photoSyncOrder } from './photoSyncOrder.js';

// Guest data keeps its historical keys. Signed-in workspaces use their own
// browser namespace and sync only the main profile/food-plan state to /api/data.
let actor = 'guest';
let identityUnknown = false;
let syncTimer = 0;
export const syncClientId = globalThis.crypto?.randomUUID?.() || `client-${Date.now()}-${Math.random()}`;
const syncHeaders = () => ({ 'Content-Type': 'application/json', 'X-Sync-Client': syncClientId });
const CHAT_KEY='weiheng.ai-diet-chat.v1';
let chatBusy=false,chatTimer=0,chatStopped=false,chatRefreshRequested=false,accountRefreshRequested=false;
export const chatSyncStatus=ref('guest');
const parseChat=s=>{try{return JSON.parse(s)||{threads:[]};}catch{return {threads:[]};}};
export async function syncChat(mode='push'){
 if(actor==='guest'||chatStopped)return;
 if(chatBusy){chatRefreshRequested=true;return;}
 const identity=actor,key=scopedKey(CHAT_KEY),before=globalThis.localStorage.getItem(key);
 chatBusy=true;chatSyncStatus.value='syncing';
 try{
  const push=mode!=='pull'&&before;
  const response=await fetch('/api/chat',{method:push?'PUT':'GET',cache:'no-store',signal:timeoutSignal(15000),headers:syncHeaders(),...(push?{body:JSON.stringify({...parseChat(before),expectedUserId:identity})}:{})});
  const result=await response.json();if(!response.ok)throw Error(result.error);
  if(chatStopped||actor!==identity||result.userId!==identity)return;
  const serverPayload=JSON.stringify(result.state);
  const current=globalThis.localStorage.getItem(key),state=push&&current===before?result.state:mergeChat(result.state,parseChat(current)),serialized=JSON.stringify(state);
  const needsPush=current!==before||(!push&&serialized!==serverPayload);
  globalThis.localStorage.setItem(key,serialized);chatSyncStatus.value=needsPush?'pending':'synced';lastChatSync.value=new Date().toISOString();
  if(current!==serialized)window.dispatchEvent(new CustomEvent('weiheng-chat-synced'));
  if(needsPush){clearTimeout(chatTimer);chatTimer=setTimeout(()=>syncChat(),0);}
 }catch{chatSyncStatus.value='error';}finally{chatBusy=false;if(chatRefreshRequested){chatRefreshRequested=false;void syncChat();}}
}
const MAIN_DATA_KEY = 'weiheng.local.v2';
export const accountUser = ref(null);
export const accountSyncStatus = ref('guest');
export const lastAccountSync=ref(''),lastChatSync=ref(''),accountConflict=ref([]);
let accountBusy=false;
const baseKey=()=>scopedKey('__account_sync_base.v1');
const parseState=value=>{try{return JSON.parse(value)||{};}catch{return {};}};
export const currentActor = () => actor;
export function scopedKey(key, identity = actor) {
  return identity === 'guest' ? key : 'weiheng.account.' + encodeURIComponent(identity) + '.' + key;
}
export function ownsStorageKey(key, identity = actor) {
  return identity === 'guest'
    ? /^(weiheng|vitabalance)([.:\-]|$)/.test(key) && !key.startsWith('weiheng.account.')
    : key.startsWith('weiheng.account.' + encodeURIComponent(identity) + '.');
}
const pendingKey = () => scopedKey('__account_sync_pending.v1');

async function requestAccountData(method = 'GET', localState, baseLocalState) {
  const options = { method, cache: 'no-store', signal:timeoutSignal(15000), headers: syncHeaders() };
  if (method === 'PUT') options.body = JSON.stringify({ localState, baseLocalState, expectedUserId:actor==='guest'?undefined:actor });
  const response = await fetch('/api/data', options);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || '账号数据同步失败。');
  return payload;
}

export async function flushAccountData(choice) {
  if(actor==='guest'||chatStopped)return;
  if(accountBusy){accountRefreshRequested=true;return;}
  const identity=actor,key=scopedKey(MAIN_DATA_KEY),local=globalThis.localStorage.getItem(key);
  accountBusy=true;accountSyncStatus.value='syncing';
  try{
    const remote=await requestAccountData('GET'),server=remote.data?.localState||null;
    if(chatStopped||actor!==identity||remote.userId!==identity){accountSyncStatus.value='error';return;}
    const base=globalThis.localStorage.getItem(baseKey());
    if(local===server||local===null||local===base){
      if(globalThis.localStorage.getItem(key)!==local){accountRefreshRequested=true;return;}
      if(local!==server){
        if(server===null)globalThis.localStorage.removeItem(key);
        else globalThis.localStorage.setItem(key,server);
        window.dispatchEvent(new CustomEvent('weiheng-account-synced'));
      }
      globalThis.localStorage.setItem(baseKey(),server||'{}');
      globalThis.localStorage.removeItem(pendingKey());
      accountSyncStatus.value='synced';accountConflict.value=[];
      lastAccountSync.value=new Date().toISOString();
      return;
    }
    const merged=mergeAccountState(parseState(base),parseState(local),parseState(server),choice);
    if(merged.conflicts.length){
      // Preserve both originals before a user chooses how overlapping edits resolve.
      const archiveKey=scopedKey('__sync_conflict_backup.v1');
      const previous=globalThis.localStorage.getItem(archiveKey);
      if(!previous||!accountConflict.value.length)globalThis.localStorage.setItem(archiveKey,JSON.stringify({local,server,at:new Date().toISOString()}));
      if(!choice){accountConflict.value=merged.conflicts;accountSyncStatus.value='error';return;}
    }
    const next=JSON.stringify(merged.state);
    if(next!==server)await requestAccountData('PUT',next,server);
    if(actor!==identity)return;
    globalThis.localStorage.setItem(baseKey(),next);
    if(globalThis.localStorage.getItem(key)===local){
      globalThis.localStorage.setItem(key,next);globalThis.localStorage.removeItem(pendingKey());
      if(next!==local)window.dispatchEvent(new CustomEvent('weiheng-account-synced'));
      accountSyncStatus.value='synced';accountConflict.value=[];
    }else{accountSyncStatus.value='pending';clearTimeout(syncTimer);syncTimer=setTimeout(()=>flushAccountData(),450);}
    lastAccountSync.value=new Date().toISOString();
  }catch{accountSyncStatus.value='error';}
  finally{accountBusy=false;if(accountRefreshRequested){accountRefreshRequested=false;void flushAccountData();}}
}
export async function retryAccountSync(choice){await flushAccountData(choice);await syncChat();}
export function exportSyncBackup(){return globalThis.localStorage.getItem(scopedKey('__sync_conflict_backup.v1'));}

function scheduleAccountSync() {
  if (actor === 'guest') return;
  globalThis.localStorage.setItem(pendingKey(), '1');
  accountSyncStatus.value = 'pending';
  clearTimeout(syncTimer);
  syncTimer = setTimeout(()=>flushAccountData(), 0);
}

export const appStorage = {
  getItem: key => globalThis.localStorage.getItem(scopedKey(key)),
  setItem(key, value) {
    if(identityUnknown&&(key===MAIN_DATA_KEY||key===CHAT_KEY))throw new Error('账号状态暂不可确认；请联网后刷新再保存。');
    if(key===CHAT_KEY){const previous=parseChat(appStorage.getItem(key));value=JSON.stringify(mergeChat(previous,stampChat(previous,parseChat(value))));}
    globalThis.localStorage.setItem(scopedKey(key), value);
    if(key===CHAT_KEY&&actor!=='guest'){chatSyncStatus.value='pending';clearTimeout(chatTimer);chatTimer=setTimeout(()=>syncChat(),0);}
    if (key === MAIN_DATA_KEY) scheduleAccountSync();
  },
  removeItem(key) {
    if(identityUnknown&&(key===MAIN_DATA_KEY||key===CHAT_KEY))throw new Error('账号状态暂不可确认；请联网后刷新再删除。');
    globalThis.localStorage.removeItem(scopedKey(key));
    if (key === MAIN_DATA_KEY && actor !== 'guest') {
      accountSyncStatus.value = 'error';
      globalThis.localStorage.setItem(pendingKey(), 'deleted');
    }
  },
};

async function hydrateSignedInWorkspace(userId) {
  const accountKey = scopedKey(MAIN_DATA_KEY, userId);
  const queued = globalThis.localStorage.getItem(scopedKey('__account_sync_pending.v1', userId));
  const localState = globalThis.localStorage.getItem(accountKey);
  const remote = await requestAccountData('GET');
  if(remote.userId!==userId) throw new Error('登录身份已改变，请刷新后重试。');
  const serverState = typeof remote.data?.localState === 'string' ? remote.data.localState : null;

  if (queued === 'deleted') {
    const response = await fetch('/api/data', { method: 'DELETE', cache: 'no-store' });
    if (!response.ok) throw new Error('账号数据删除状态暂未同步。');
    globalThis.localStorage.removeItem(scopedKey('__account_sync_pending.v1', userId));
  } else if (queued && localState !== null) {
    await flushAccountData();return;
  } else if (serverState !== null && localState!==null && serverState!==localState) {
    await flushAccountData();return;
  } else if (serverState !== null) {
    globalThis.localStorage.setItem(accountKey, serverState);
  } else if (localState !== null) {
    await requestAccountData('PUT', localState, null);
  }
  globalThis.localStorage.setItem(baseKey(),serverState||localState||'{}');
  lastAccountSync.value=new Date().toISOString();accountSyncStatus.value = 'synced';
}

export async function initializeStorageScope() {
  try {
    const response = await fetch('/api/auth/me', { cache: 'no-store', signal: timeoutSignal(4000) });
    if (!response.ok) throw Error('identity');
    const me = await response.json();
    identityUnknown = false;
    accountUser.value = me.authenticated && typeof me.user?.id === 'string' ? me.user : null;
    actor = accountUser.value?.id || 'guest';
    accountSyncStatus.value = actor === 'guest' ? 'guest' : 'syncing';
    if (actor !== 'guest') { try{await hydrateSignedInWorkspace(actor);}catch{accountSyncStatus.value='error';} void syncChat();
      const migrationKey=scopedKey('__account_photos_uploaded.v1');
      if(!globalThis.localStorage.getItem(migrationKey))void import('./localDatabase.js').then(async database=>{
        const photos=await database.localAll('photos');
        const latest=photos.reduce((newest,photo)=>!newest||photoSyncOrder(photo)>photoSyncOrder(newest)?photo:newest,null);
        if(latest){
          const {uploadAccountImage}=await import('./accountMedia.js');
          await uploadAccountImage('photo',latest);
        }
        globalThis.localStorage.setItem(migrationKey,new Date().toISOString());
      }).catch(()=>{});
    }
  } catch {
    // Keep the guest namespace readable while identity is temporarily unavailable.
    accountUser.value = null;
    actor = 'guest';
    identityUnknown = true;
    accountSyncStatus.value = 'guest';
  }

  // A cookie/account change in another tab must not carry the old workspace
  // into a newly authenticated identity. Bound storage stays in its old scope.
  let checking = false;
  const check = async () => {
    if (checking || document.hidden) return;
    checking = true;
    try {
      const response = await fetch('/api/auth/me', { cache: 'no-store', signal: timeoutSignal(4000) });
      if (!response.ok) return;
      const me = await response.json();
      const next = me.authenticated && typeof me.user?.id === 'string' ? me.user.id : 'guest';
      if (next !== actor) window.location.reload();
      else { identityUnknown = false; if (next !== 'guest') await flushAccountData(); }
    } catch { /* Retain local data while the server is briefly unavailable. */ }
    finally { checking = false; }
  };
  window.addEventListener('focus', ()=>{void check();void syncChat('pull');});
  window.addEventListener('online',()=>{void check();void syncChat('pull');});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void syncChat('pull');});
  window.addEventListener('pagehide',()=>{window.dispatchEvent(new CustomEvent('weiheng-chat-flush'));if(actor!=='guest'){const body=appStorage.getItem(CHAT_KEY);if(body)void fetch('/api/chat',{method:'PUT',headers:syncHeaders(),body:JSON.stringify({...parseChat(body),expectedUserId:actor}),keepalive:true}).catch(()=>{});}});
  if(actor!=='guest'&&typeof EventSource!=='undefined'){
    const events=new EventSource('/api/sync/events');
    events.onopen=()=>{void syncChat('pull');void flushAccountData();window.dispatchEvent(new CustomEvent('weiheng-media-synced'));};
    events.onmessage=event=>{try{const change=JSON.parse(event.data);if(change.origin===syncClientId)return;if(change.type==='chat')void syncChat('pull');if(change.type==='data')void flushAccountData();if(change.type==='media')window.dispatchEvent(new CustomEvent('weiheng-media-synced'));}catch{/* Ignore malformed event. */}};
    window.addEventListener('pagehide',()=>events.close(),{once:true});
  }
  const polling=setInterval(()=>{if(!document.hidden){void syncChat('pull');if(accountSyncStatus.value==='error'&&!accountConflict.value.length)void flushAccountData();}},8000);
  polling.unref?.();
  window.addEventListener('weiheng-reset-begin',()=>{chatStopped=true;clearTimeout(chatTimer);clearTimeout(syncTimer);});
  window.addEventListener('weiheng-reset-abort',()=>{chatStopped=false;});
  document.addEventListener('visibilitychange', check);
  window.addEventListener('storage', event => {
    if(event.key===scopedKey(CHAT_KEY))window.dispatchEvent(new CustomEvent('weiheng-chat-synced'));
    if(event.key===scopedKey(MAIN_DATA_KEY)&&actor!=='guest')window.dispatchEvent(new CustomEvent('weiheng-account-synced'));
  });
}

export async function signInOrRegister({ mode, email, password, acceptTerms = false, privacyPolicyVersion = '', verificationCode = '' }) {
  const guestState = globalThis.localStorage.getItem(MAIN_DATA_KEY);
  const response = await fetch(`/api/auth/${mode === 'register' ? 'register' : 'login'}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    body: JSON.stringify({ email, password, acceptTerms, privacyPolicyVersion, verificationCode }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || '登录暂时失败，请重试。');

  const remote = await requestAccountData('GET');
  const serverState = typeof remote.data?.localState === 'string' ? remote.data.localState : null;
  let message = '账号已登录。';
  if (guestState && serverState === null) {
    if (window.confirm('发现本浏览器已有游客档案和饮食记录。是否复制到这个账号？游客原数据会保留，不会删除。')) {
      await requestAccountData('PUT', guestState);
      globalThis.localStorage.setItem(scopedKey(MAIN_DATA_KEY, result.user.id), guestState);
      message += '游客数据已复制到账号。';
    } else {
      message += '游客数据仍留在原浏览器空间。';
    }
  } else if (guestState && serverState !== null) {
    message += '账号已有数据，游客数据仍保留在原浏览器空间，未覆盖账号数据。';
  }
  window.location.reload();
  return { message };
}

export async function signOut() {
  await syncChat();
  const response = await fetch('/api/auth/logout', { method: 'POST', cache: 'no-store' });
  if (!response.ok) throw new Error('退出登录失败，请重试。');
  window.location.reload();
}

export function clearSyncedChat(){const key='weiheng.ai-diet-chat.v1',old=parseChat(appStorage.getItem(key)),deleted={...old.deleted};for(const t of old.threads||[])deleted[t.id]=Date.now();appStorage.setItem(key,JSON.stringify({threads:[],deleted,clearedAt:Date.now(),activeByDate:{},memoryEnabled:old.memoryEnabled}));}

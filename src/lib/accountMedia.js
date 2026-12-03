import { currentActor, syncClientId } from './storageScope.js';
import { timeoutSignal } from './browserSignals.js';
import { ref } from 'vue';

export const mediaSyncStatus = ref('synced');
const pending = new Map();
const uploads = new Map();
let retryTimer = 0;
let resetting = false;
const mediaKey = (identity, kind, id) => `${identity}:${kind}:${id}`;
function retryPending() {
  for (const {identity,kind,value} of pending.values()) {
    if (identity === currentActor()) void uploadAccountImage(kind,value).catch(() => {});
  }
}
function scheduleRetry() {
  clearTimeout(retryTimer);
  if (pending.size) retryTimer = setTimeout(retryPending, 5000);
}
if (typeof window !== 'undefined') {
  window.addEventListener('online', retryPending);
  window.addEventListener('weiheng-reset-begin', () => { resetting = true; clearTimeout(retryTimer); });
  window.addEventListener('weiheng-reset-abort', () => { resetting = false; retryPending(); });
}

export async function uploadAccountImage(kind, value) {
  const identity = currentActor();
  if (identity === 'guest' || resetting) return;
  const key=mediaKey(identity,kind,value.id);
  if(uploads.has(key))return uploads.get(key);
  pending.set(key,{kind,value,identity});
  mediaSyncStatus.value='pending';
  const upload=(async()=>{
    const response = await fetch('/api/media', {
      method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Sync-Client': syncClientId },
      body: JSON.stringify({ kind, id: value.id, value, expectedUserId: identity }),
      signal: timeoutSignal(15000),
    });
    if (!response.ok) throw new Error('照片已保存到本机，但账号照片同步失败。');
    pending.delete(key);
    mediaSyncStatus.value=pending.size?'pending':'synced';
  })().catch(error=>{if(pending.has(key))mediaSyncStatus.value='error';throw error;})
    .finally(()=>{uploads.delete(key);if(!resetting)scheduleRetry();});
  uploads.set(key,upload);
  return upload;
}

export async function fetchAccountImage(kind, id) {
  const identity=currentActor();
  if (identity === 'guest' || resetting) return null;
  const response = await fetch(`/api/media?kind=${encodeURIComponent(kind)}&id=${encodeURIComponent(id)}`, { headers: { 'X-Sync-User': identity }, cache: 'no-store', signal: timeoutSignal(15000) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('账号照片暂时无法读取，请稍后重试。');
  return (await response.json()).value || null;
}

export async function deleteAccountImage(kind, id) {
  const identity=currentActor();
  if (identity === 'guest' || resetting) return;
  const key=mediaKey(identity,kind,id);
  pending.delete(key);
  await uploads.get(key)?.catch(()=>{});
  const response=await fetch(`/api/media?kind=${encodeURIComponent(kind)}&id=${encodeURIComponent(id)}`, { method: 'DELETE', headers: { 'X-Sync-Client': syncClientId, 'X-Sync-User': identity }, signal: timeoutSignal(15000) });
  if(!response.ok)throw new Error('账号照片暂时无法移除。');
  if(!pending.size)mediaSyncStatus.value='synced';
}

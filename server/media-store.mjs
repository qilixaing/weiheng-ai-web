// Account media is separate from the small JSON workspace and is never public.
import { photoSyncOrder } from '../src/lib/photoSyncOrder.js';

const validId = id => typeof id === 'string' && /^[A-Za-z0-9-]{1,120}$/.test(id);
const validKind = kind => kind === 'photo' || kind === 'chat-image';
export function validateMedia(input) {
  if (!input || !validKind(input.kind) || !validId(input.id)) return null;
  const value = input.value;
  if (!value || typeof value !== 'object' || value.id !== input.id || typeof value.dataUrl !== 'string') return null;
  const limit = input.kind === 'photo' ? 900_000 : 800_000;
  if (value.dataUrl.length > limit || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(value.dataUrl)) return null;
  if (typeof value.name !== 'string' || value.name.length > 180 || typeof value.source === 'string' && value.source.length > 40) return null;
  if (input.kind === 'photo' && (typeof value.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value.date))) return null;
  if (input.kind === 'chat-image' && value.kind !== 'image') return null;
  const payload = JSON.stringify(value);
  return Buffer.byteLength(payload) <= limit + 1000 ? payload : null;
}

export function createMediaStore(db) {
  db.exec('CREATE TABLE IF NOT EXISTS account_media (user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, kind TEXT NOT NULL, id TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(user_id,kind,id))');
  const get = db.prepare('SELECT payload FROM account_media WHERE user_id=? AND kind=? AND id=?');
  const put = db.prepare('INSERT INTO account_media(user_id,kind,id,payload) VALUES(?,?,?,?) ON CONFLICT(user_id,kind,id) DO UPDATE SET payload=excluded.payload');
  const remove = db.prepare('DELETE FROM account_media WHERE user_id=? AND kind=? AND id=?');
  const clear = db.prepare('DELETE FROM account_media WHERE user_id=?');
  const previousLatest = db.prepare(`SELECT payload FROM account_media WHERE user_id=? AND kind='photo'
    ORDER BY COALESCE(julianday(json_extract(payload,'$.createdAt')), julianday(json_extract(payload,'$.date')), 0) DESC, id DESC LIMIT 1`);

  // Use one replaceable slot for new recognition photos. Read the latest legacy
  // photo until the first replacement, while preserving historical copies.
  const slotKind = 'latest-photo';
  const slotId = 'current';
  function latestPhoto(userId) {
    const slot = get.get(userId, slotKind, slotId);
    if (slot) return JSON.parse(slot.payload);
    const legacy = previousLatest.get(userId);
    if (!legacy) return null;
    const photo = JSON.parse(legacy.payload);
    return { photo, order: photoSyncOrder(photo) };
  }
  function saveLatest(userId, photo, order) {
    put.run(userId, slotKind, slotId, JSON.stringify({ photo, order }));
  }

  return {
    get(userId, kind, id) {
      if (!validKind(kind) || !validId(id)) return null;
      if (kind === 'photo') {
        const photo = latestPhoto(userId)?.photo;
        return photo?.id === id ? photo : null;
      }
      const row = get.get(userId, kind, id);
      return row ? JSON.parse(row.payload) : null;
    },
    put(userId, input) {
      const payload = validateMedia(input);
      if (!payload) return null;
      if (input.kind === 'photo') {
        const latest = latestPhoto(userId), order = photoSyncOrder(input.value);
        if (latest && order <= latest.order) return { changed: false };
        saveLatest(userId, input.value, order);
        return { changed: true };
      }
      put.run(userId, input.kind, input.id, payload);
      return { changed: true };
    },
    remove(userId, kind, id) {
      if (!validKind(kind) || !validId(id)) return false;
      if (kind === 'photo') {
        const latest = latestPhoto(userId);
        if (latest?.photo?.id === id) saveLatest(userId, null, latest.order);
      }
      remove.run(userId, kind, id);
      return true;
    },
    clear(userId) { clear.run(userId); },
  };
}

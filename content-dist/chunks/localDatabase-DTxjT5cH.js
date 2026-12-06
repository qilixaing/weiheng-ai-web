import { s as u, d as m, p as b } from "./main-CFEmmnag.js";
import { deleteAccountImage as y, fetchAccountImage as E, uploadAccountImage as S } from "./accountMedia-ChNTlCGM.js";
const l = u("weiheng.reset-signal.v1"), p = (e) => b(e);
let c = !1;
const v = () => c;
typeof window < "u" && window.addEventListener("storage", (e) => {
  if (!(e.key !== l || !e.newValue))
    try {
      const { phase: t } = JSON.parse(e.newValue);
      t === "begin" && (c = !0), t === "abort" && (c = !1), t === "done" && (c = !0, window.location.reload());
    } catch {
    }
});
function h(e, t) {
  return new Promise((r, o) => {
    const n = e.open(t);
    n.onerror = n.onblocked = () => o(new Error("本地文件存储暂时无法清理，请关闭其他旧页面后重试。")), n.onsuccess = () => {
      const a = n.result, i = Array.from(a.objectStoreNames);
      if (!i.length) {
        a.close(), r();
        return;
      }
      try {
        const s = a.transaction(i, "readwrite");
        for (const f of i) s.objectStore(f).clear();
        s.oncomplete = () => {
          a.close(), r();
        }, s.onerror = s.onabort = () => {
          a.close(), o(new Error("本地文件清理未完成，请重试。"));
        };
      } catch (s) {
        a.close(), o(s);
      }
    };
  });
}
function g(e, t = !1) {
  const r = Array.from({ length: e.length }, (o, n) => e.key(n));
  for (const o of r) o && p(o) && !(t && o === l) && e.removeItem(o);
}
async function P({
  local: e = globalThis.localStorage,
  session: t = globalThis.sessionStorage,
  databases: r = globalThis.indexedDB,
  caches: o = globalThis.caches
} = {}) {
  if (c) throw new Error("正在清理本地数据，请稍候。");
  c = !0;
  const n = (a) => e.setItem(l, JSON.stringify({ phase: a, time: Date.now() }));
  try {
    if (n("begin"), globalThis.window?.dispatchEvent?.(new Event("weiheng-reset-begin")), m.value && !(await fetch("/api/data", { method: "DELETE", cache: "no-store" })).ok)
      throw new Error("账号数据暂时无法清理，请检查连接后重试。");
    if (!r) throw new Error("浏览器无法访问本地文件存储，暂时不能完成全部重置。");
    if (await Promise.all([
      h(r, u("weiheng.media.v1")),
      h(r, u("weiheng.chat-attachments.v1"))
    ]), o) for (const a of await o.keys()) p(a) && await o.delete(a);
    t && g(t), g(e, !0), n("done"), e.removeItem(l);
  } catch (a) {
    try {
      n("abort"), e.removeItem(l);
    } catch {
    }
    throw c = !1, globalThis.window?.dispatchEvent?.(new Event("weiheng-reset-abort")), a;
  }
}
let d;
function A() {
  return d || (d = new Promise((e, t) => {
    if (!globalThis.indexedDB) {
      t(new Error("此浏览器无法使用本地照片和报告存储。"));
      return;
    }
    const r = indexedDB.open(u("weiheng.media.v1"), 1);
    r.onupgradeneeded = () => {
      const o = r.result;
      for (const n of ["photos", "reports"]) o.objectStoreNames.contains(n) || o.createObjectStore(n, { keyPath: "id" });
    }, r.onsuccess = () => e(r.result), r.onerror = () => t(new Error("无法打开本地存储，请检查浏览器隐私设置。")), r.onblocked = () => t(new Error("本地存储被其他页面占用，请关闭旧页面后重试。"));
  })), d;
}
async function w(e, t, r) {
  const o = await A();
  if (t === "readwrite" && v()) throw new Error("正在重置本地数据，已停止保存。");
  return new Promise((n, a) => {
    const i = o.transaction(e, t);
    let s;
    const f = r(i.objectStore(e));
    f.onsuccess = () => {
      s = f.result;
    }, i.oncomplete = () => n(s), i.onabort = i.onerror = () => a(new Error("本地存储写入失败，可能空间不足；饮食记录与现有报告不会被删除。"));
  });
}
async function k(e, t) {
  const r = await w(e, "readwrite", (o) => o.put(JSON.parse(JSON.stringify(t))));
  return e === "photos" && S("photo", t).catch(() => {
  }), r;
}
async function D(e, t) {
  const r = await w(e, "readonly", (n) => n.get(t));
  if (r || e !== "photos") return r;
  const o = await E("photo", t);
  return o && await w(e, "readwrite", (n) => n.put(o)), o || void 0;
}
const T = (e) => w(e, "readonly", (t) => t.getAll());
async function I(e, t) {
  const r = await w(e, "readwrite", (o) => o.delete(t));
  return e === "photos" && await y("photo", t), r;
}
const x = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  localAll: T,
  localDelete: I,
  localGet: D,
  localPut: k
}, Symbol.toStringTag, { value: "Module" }));
export {
  k as a,
  D as b,
  I as c,
  x as d,
  v as i,
  T as l,
  P as r
};

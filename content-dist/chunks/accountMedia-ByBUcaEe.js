import { q as y, t as f, c } from "./main-CLA5nSjI.js";
import { r as m } from "./vue-runtime-BsJZZWx1.js";
const a = m("synced"), o = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
let u = 0, s = !1;
const w = (i, t, e) => `${i}:${t}:${e}`;
function l() {
  for (const { identity: i, kind: t, value: e } of o.values())
    i === c() && g(t, e).catch(() => {
    });
}
function h() {
  clearTimeout(u), o.size && (u = setTimeout(l, 5e3));
}
typeof window < "u" && (window.addEventListener("online", l), window.addEventListener("weiheng-reset-begin", () => {
  s = !0, clearTimeout(u);
}), window.addEventListener("weiheng-reset-abort", () => {
  s = !1, l();
}));
async function g(i, t) {
  const e = c();
  if (e === "guest" || s) return;
  const n = w(e, i, t.id);
  if (r.has(n)) return r.get(n);
  o.set(n, { kind: i, value: t, identity: e }), a.value = "pending";
  const d = (async () => {
    if (!(await fetch("/api/media", {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Sync-Client": y },
      body: JSON.stringify({ kind: i, id: t.id, value: t, expectedUserId: e }),
      signal: f(15e3)
    })).ok) throw new Error("照片已保存到本机，但账号照片同步失败。");
    o.delete(n), a.value = o.size ? "pending" : "synced";
  })().catch((p) => {
    throw o.has(n) && (a.value = "error"), p;
  }).finally(() => {
    r.delete(n), s || h();
  });
  return r.set(n, d), d;
}
async function v(i, t) {
  const e = c();
  if (e === "guest" || s) return null;
  const n = await fetch(`/api/media?kind=${encodeURIComponent(i)}&id=${encodeURIComponent(t)}`, { headers: { "X-Sync-User": e }, cache: "no-store", signal: f(15e3) });
  if (n.status === 404) return null;
  if (!n.ok) throw new Error("账号照片暂时无法读取，请稍后重试。");
  return (await n.json()).value || null;
}
async function C(i, t) {
  const e = c();
  if (e === "guest" || s) return;
  const n = w(e, i, t);
  if (o.delete(n), await r.get(n)?.catch(() => {
  }), !(await fetch(`/api/media?kind=${encodeURIComponent(i)}&id=${encodeURIComponent(t)}`, { method: "DELETE", headers: { "X-Sync-Client": y, "X-Sync-User": e }, signal: f(15e3) })).ok) throw new Error("账号照片暂时无法移除。");
  o.size || (a.value = "synced");
}
export {
  C as deleteAccountImage,
  v as fetchAccountImage,
  a as mediaSyncStatus,
  g as uploadAccountImage
};

import { r as T, c as z } from "./vue-runtime-DiGiuEPC.js";
function D(e) {
  if (typeof AbortSignal.timeout == "function") return AbortSignal.timeout(e);
  const t = new AbortController();
  return setTimeout(() => {
    const n = new Error("Request timed out");
    n.name = "TimeoutError", t.abort(n);
  }, e).unref?.(), t.signal;
}
function ae(e) {
  if (typeof AbortSignal.any == "function") return AbortSignal.any(e);
  const t = new AbortController(), i = (s) => {
    t.abort(s.target.reason), n();
  }, n = () => e.forEach((s) => s.removeEventListener("abort", i));
  for (const s of e) {
    if (s.aborted) {
      t.abort(s.reason), n();
      break;
    }
    s.addEventListener("abort", i, { once: !0 });
  }
  return t.signal;
}
const j = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function F(e, t, i, n) {
  const s = [];
  function a(c, o, l, d) {
    return j(o, l) ? o : j(o, c) ? l : j(l, c) ? o : (s.push(d), n === "remote" ? l : o);
  }
  const r = {};
  for (const c of /* @__PURE__ */ new Set([...Object.keys(e || {}), ...Object.keys(t || {}), ...Object.keys(i || {})])) {
    if (c === "calculated") continue;
    if (c === "records") {
      const l = [e, t, i].map((d) => Object.fromEntries((d?.records || []).map((g) => [g.date, g])));
      r.records = [...new Set(l.flatMap((d) => Object.keys(d)))].map((d) => a(...l.map((g) => g[d]), "记录 " + d)).filter(Boolean);
      continue;
    }
    if (["drafts", "habits"].includes(c)) {
      const l = [e?.[c] || {}, t?.[c] || {}, i?.[c] || {}];
      r[c] = {};
      for (const d of new Set(l.flatMap((g) => Object.keys(g)))) {
        const g = a(...l.map((W) => W[d]), c + " " + d);
        g !== void 0 && (r[c][d] = g);
      }
      continue;
    }
    const o = a(e?.[c], t?.[c], i?.[c], c);
    o !== void 0 && (r[c] = o);
  }
  return { state: r, conflicts: s };
}
const R = () => ({ threads: [], deleted: {}, activeByDate: {}, memoryEnabled: !0 });
function $(e = R(), t = R()) {
  const i = { ...e.deleted };
  for (const [a, r] of Object.entries(t.deleted || {})) i[a] = Math.max(Number(r) || 0, Number(i[a]) || 0);
  const n = Math.max(Number(e.clearedAt) || 0, Number(t.clearedAt) || 0), s = /* @__PURE__ */ new Map();
  for (const a of [...e.threads || [], ...t.threads || []]) {
    if (!a || typeof a.id != "string" || a.id.length > 120 || i[a.id] || !/^\d{4}-\d{2}-\d{2}$/.test(a.date) || !Array.isArray(a.messages) || n && Date.parse(a.createdAt) < n) continue;
    const r = s.get(a.id), c = new Map((r?.messages || []).map((o) => [o.id, o]));
    for (const o of a.messages) {
      if (!o || typeof o.id != "string" || o.id.length > 120 || !["user", "assistant"].includes(o.role) || typeof o.content != "string" || o.content.length > 1e5) continue;
      const l = c.get(o.id);
      (!l || Number(o.updatedAt || 0) > Number(l.updatedAt || 0) || Number(o.updatedAt || 0) === Number(l.updatedAt || 0) && (Number(o.updatedAt || 0) > 0 || o.content.length >= l.content.length)) && c.set(o.id, { ...o });
    }
    s.set(a.id, { id: a.id, date: a.date, createdAt: a.createdAt, messages: [...c.values()].sort((o, l) => String(o.createdAt || "").localeCompare(String(l.createdAt || ""))).slice(-1e3) });
  }
  return { threads: [...s.values()].sort((a, r) => String(a.createdAt || "").localeCompare(String(r.createdAt || ""))), deleted: i, clearedAt: n, activeByDate: { ...e.activeByDate, ...t.activeByDate }, memoryEnabled: t.memoryEnabled ?? e.memoryEnabled ?? !0 };
}
function Y(e, t, i = Date.now()) {
  const n = new Map((e.threads || []).flatMap((r) => r.messages || []).map((r) => [r.id, r])), s = { ...e.deleted, ...t.deleted };
  new Set((t.threads || []).map((r) => r.id));
  const a = (r) => JSON.stringify({ ...r, updatedAt: void 0 });
  return { ...t, deleted: s, clearedAt: Math.max(Number(e.clearedAt) || 0, Number(t.clearedAt) || 0), threads: (t.threads || []).map((r) => ({ ...r, messages: r.messages.map((c) => ({ ...c, updatedAt: a(c) === a(n.get(c.id) || {}) && n.get(c.id)?.updatedAt || i })) })) };
}
function x(e) {
  const t = Date.parse(e.createdAt || "") || Date.parse(e.date || "") || 0;
  return new Date(t).toISOString() + "/" + e.id;
}
let u = "guest", I = !1, A = 0;
const H = globalThis.crypto?.randomUUID?.() || `client-${Date.now()}-${Math.random()}`, K = () => ({ "Content-Type": "application/json", "X-Sync-Client": H }), y = "weiheng.ai-diet-chat.v1";
let U = !1, O = 0, v = !1, L = !1, _ = !1;
const N = T("guest"), S = (e) => {
  try {
    return JSON.parse(e) || { threads: [] };
  } catch {
    return { threads: [] };
  }
};
async function m(e = "push") {
  if (u === "guest" || v) return;
  if (U) {
    L = !0;
    return;
  }
  const t = u, i = f(y), n = globalThis.localStorage.getItem(i);
  U = !0, N.value = "syncing";
  try {
    const s = e !== "pull" && n, a = await fetch("/api/chat", { method: s ? "PUT" : "GET", cache: "no-store", signal: D(15e3), headers: K(), ...s ? { body: JSON.stringify({ ...S(n), expectedUserId: t }) } : {} }), r = await a.json();
    if (!a.ok) throw Error(r.error);
    if (v || u !== t || r.userId !== t) return;
    const c = JSON.stringify(r.state), o = globalThis.localStorage.getItem(i), l = s && o === n ? r.state : $(r.state, S(o)), d = JSON.stringify(l), g = o !== n || !s && d !== c;
    globalThis.localStorage.setItem(i, d), N.value = g ? "pending" : "synced", X.value = (/* @__PURE__ */ new Date()).toISOString(), o !== d && window.dispatchEvent(new CustomEvent("weiheng-chat-synced")), g && (clearTimeout(O), O = setTimeout(() => m(), 0));
  } catch {
    N.value = "error";
  } finally {
    U = !1, L && (L = !1, m());
  }
}
const w = "weiheng.local.v2", M = T(null), h = T("guest"), B = T(""), X = T(""), E = T([]);
let P = !1;
const C = () => f("__account_sync_base.v1"), q = (e) => {
  try {
    return JSON.parse(e) || {};
  } catch {
    return {};
  }
}, ne = () => u;
function f(e, t = u) {
  return t === "guest" ? e : "weiheng.account." + encodeURIComponent(t) + "." + e;
}
function oe(e, t = u) {
  return t === "guest" ? /^(weiheng|vitabalance)([.:\-]|$)/.test(e) && !e.startsWith("weiheng.account.") : e.startsWith("weiheng.account." + encodeURIComponent(t) + ".");
}
const k = () => f("__account_sync_pending.v1");
async function b(e = "GET", t, i) {
  const n = { method: e, cache: "no-store", signal: D(15e3), headers: K() };
  e === "PUT" && (n.body = JSON.stringify({ localState: t, baseLocalState: i, expectedUserId: u === "guest" ? void 0 : u }));
  const s = await fetch("/api/data", n), a = await s.json().catch(() => ({}));
  if (!s.ok) throw new Error(a.error || "账号数据同步失败。");
  return a;
}
async function p(e) {
  if (u === "guest" || v) return;
  if (P) {
    _ = !0;
    return;
  }
  const t = u, i = f(w), n = globalThis.localStorage.getItem(i);
  P = !0, h.value = "syncing";
  try {
    const s = await b("GET"), a = s.data?.localState || null;
    if (v || u !== t || s.userId !== t) {
      h.value = "error";
      return;
    }
    const r = globalThis.localStorage.getItem(C());
    if (n === a || n === null || n === r) {
      if (globalThis.localStorage.getItem(i) !== n) {
        _ = !0;
        return;
      }
      n !== a && (a === null ? globalThis.localStorage.removeItem(i) : globalThis.localStorage.setItem(i, a), window.dispatchEvent(new CustomEvent("weiheng-account-synced"))), globalThis.localStorage.setItem(C(), a || "{}"), globalThis.localStorage.removeItem(k()), h.value = "synced", E.value = [], B.value = (/* @__PURE__ */ new Date()).toISOString();
      return;
    }
    const c = F(q(r), q(n), q(a), e);
    if (c.conflicts.length) {
      const l = f("__sync_conflict_backup.v1");
      if ((!globalThis.localStorage.getItem(l) || !E.value.length) && globalThis.localStorage.setItem(l, JSON.stringify({ local: n, server: a, at: (/* @__PURE__ */ new Date()).toISOString() })), !e) {
        E.value = c.conflicts, h.value = "error";
        return;
      }
    }
    const o = JSON.stringify(c.state);
    if (o !== a && await b("PUT", o, a), u !== t) return;
    globalThis.localStorage.setItem(C(), o), globalThis.localStorage.getItem(i) === n ? (globalThis.localStorage.setItem(i, o), globalThis.localStorage.removeItem(k()), o !== n && window.dispatchEvent(new CustomEvent("weiheng-account-synced")), h.value = "synced", E.value = []) : (h.value = "pending", clearTimeout(A), A = setTimeout(() => p(), 450)), B.value = (/* @__PURE__ */ new Date()).toISOString();
  } catch {
    h.value = "error";
  } finally {
    P = !1, _ && (_ = !1, p());
  }
}
async function se(e) {
  await p(e), await m();
}
function re() {
  return globalThis.localStorage.getItem(f("__sync_conflict_backup.v1"));
}
function Q() {
  u !== "guest" && (globalThis.localStorage.setItem(k(), "1"), h.value = "pending", clearTimeout(A), A = setTimeout(() => p(), 0));
}
const J = {
  getItem: (e) => globalThis.localStorage.getItem(f(e)),
  setItem(e, t) {
    if (I && (e === w || e === y)) throw new Error("账号状态暂不可确认；请联网后刷新再保存。");
    if (e === y) {
      const i = S(J.getItem(e));
      t = JSON.stringify($(i, Y(i, S(t))));
    }
    globalThis.localStorage.setItem(f(e), t), e === y && u !== "guest" && (N.value = "pending", clearTimeout(O), O = setTimeout(() => m(), 0)), e === w && Q();
  },
  removeItem(e) {
    if (I && (e === w || e === y)) throw new Error("账号状态暂不可确认；请联网后刷新再删除。");
    globalThis.localStorage.removeItem(f(e)), e === w && u !== "guest" && (h.value = "error", globalThis.localStorage.setItem(k(), "deleted"));
  }
};
async function V(e) {
  const t = f(w, e), i = globalThis.localStorage.getItem(f("__account_sync_pending.v1", e)), n = globalThis.localStorage.getItem(t), s = await b("GET");
  if (s.userId !== e) throw new Error("登录身份已改变，请刷新后重试。");
  const a = typeof s.data?.localState == "string" ? s.data.localState : null;
  if (i === "deleted") {
    if (!(await fetch("/api/data", { method: "DELETE", cache: "no-store" })).ok) throw new Error("账号数据删除状态暂未同步。");
    globalThis.localStorage.removeItem(f("__account_sync_pending.v1", e));
  } else if (i && n !== null) {
    await p();
    return;
  } else if (a !== null && n !== null && a !== n) {
    await p();
    return;
  } else a !== null ? globalThis.localStorage.setItem(t, a) : n !== null && await b("PUT", n, null);
  globalThis.localStorage.setItem(C(), a || n || "{}"), B.value = (/* @__PURE__ */ new Date()).toISOString(), h.value = "synced";
}
async function Z() {
  try {
    const n = await fetch("/api/auth/me", { cache: "no-store", signal: D(4e3) });
    if (!n.ok) throw Error("identity");
    const s = await n.json();
    if (I = !1, M.value = s.authenticated && typeof s.user?.id == "string" ? s.user : null, u = M.value?.id || "guest", h.value = u === "guest" ? "guest" : "syncing", u !== "guest") {
      try {
        await V(u);
      } catch {
        h.value = "error";
      }
      m();
      const a = f("__account_photos_uploaded.v1");
      globalThis.localStorage.getItem(a) || import("./localDatabase-CdjqZAo9.js").then((r) => r.d).then(async (r) => {
        const o = (await r.localAll("photos")).reduce((l, d) => !l || x(d) > x(l) ? d : l, null);
        if (o) {
          const { uploadAccountImage: l } = await import("./accountMedia-BjMiUPE_.js");
          await l("photo", o);
        }
        globalThis.localStorage.setItem(a, (/* @__PURE__ */ new Date()).toISOString());
      }).catch(() => {
      });
    }
  } catch {
    M.value = null, u = "guest", I = !0, h.value = "guest";
  }
  let e = !1;
  const t = async () => {
    if (!(e || document.hidden)) {
      e = !0;
      try {
        const n = await fetch("/api/auth/me", { cache: "no-store", signal: D(4e3) });
        if (!n.ok) return;
        const s = await n.json(), a = s.authenticated && typeof s.user?.id == "string" ? s.user.id : "guest";
        a !== u ? window.location.reload() : (I = !1, a !== "guest" && await p());
      } catch {
      } finally {
        e = !1;
      }
    }
  };
  if (window.addEventListener("focus", () => {
    t(), m("pull");
  }), window.addEventListener("online", () => {
    t(), m("pull");
  }), document.addEventListener("visibilitychange", () => {
    document.hidden || m("pull");
  }), window.addEventListener("pagehide", () => {
    if (window.dispatchEvent(new CustomEvent("weiheng-chat-flush")), u !== "guest") {
      const n = J.getItem(y);
      n && fetch("/api/chat", { method: "PUT", headers: K(), body: JSON.stringify({ ...S(n), expectedUserId: u }), keepalive: !0 }).catch(() => {
      });
    }
  }), u !== "guest" && typeof EventSource < "u") {
    const n = new EventSource("/api/sync/events");
    n.onopen = () => {
      m("pull"), p(), window.dispatchEvent(new CustomEvent("weiheng-media-synced"));
    }, n.onmessage = (s) => {
      try {
        const a = JSON.parse(s.data);
        if (a.origin === H) return;
        a.type === "chat" && m("pull"), a.type === "data" && p(), a.type === "media" && window.dispatchEvent(new CustomEvent("weiheng-media-synced"));
      } catch {
      }
    }, window.addEventListener("pagehide", () => n.close(), { once: !0 });
  }
  setInterval(() => {
    document.hidden || (m("pull"), h.value === "error" && !E.value.length && p());
  }, 8e3).unref?.(), window.addEventListener("weiheng-reset-begin", () => {
    v = !0, clearTimeout(O), clearTimeout(A);
  }), window.addEventListener("weiheng-reset-abort", () => {
    v = !1;
  }), document.addEventListener("visibilitychange", t), window.addEventListener("storage", (n) => {
    n.key === f(y) && window.dispatchEvent(new CustomEvent("weiheng-chat-synced")), n.key === f(w) && u !== "guest" && window.dispatchEvent(new CustomEvent("weiheng-account-synced"));
  });
}
async function ie({ mode: e, email: t, password: i, acceptTerms: n = !1, privacyPolicyVersion: s = "", verificationCode: a = "" }) {
  const r = globalThis.localStorage.getItem(w), c = await fetch(`/api/auth/${e === "register" ? "register" : "login"}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify({ email: t, password: i, acceptTerms: n, privacyPolicyVersion: s, verificationCode: a })
  }), o = await c.json().catch(() => ({}));
  if (!c.ok) throw new Error(o.error || "登录暂时失败，请重试。");
  const l = await b("GET"), d = typeof l.data?.localState == "string" ? l.data.localState : null;
  let g = "账号已登录。";
  return r && d === null ? window.confirm("发现本浏览器已有游客档案和饮食记录。是否复制到这个账号？游客原数据会保留，不会删除。") ? (await b("PUT", r), globalThis.localStorage.setItem(f(w, o.user.id), r), g += "游客数据已复制到账号。") : g += "游客数据仍留在原浏览器空间。" : r && d !== null && (g += "账号已有数据，游客数据仍保留在原浏览器空间，未覆盖账号数据。"), window.location.reload(), { message: g };
}
async function ce() {
  if (await m(), !(await fetch("/api/auth/logout", { method: "POST", cache: "no-store" })).ok) throw new Error("退出登录失败，请重试。");
  window.location.reload();
}
function le() {
  const e = "weiheng.ai-diet-chat.v1", t = S(J.getItem(e)), i = { ...t.deleted };
  for (const n of t.threads || []) i[n.id] = Date.now();
  J.setItem(e, JSON.stringify({ threads: [], deleted: i, clearedAt: Date.now(), activeByDate: {}, memoryEnabled: t.memoryEnabled }));
}
function G(e) {
  z(e).mount("#app"), requestAnimationFrame(() => requestAnimationFrame(() => window.dispatchEvent(new Event("app-ready"))));
}
async function ee() {
  try {
    await Z();
    const { default: e } = await import("./App-BSpEYsYJ.js").then((t) => t.A);
    G(e);
  } catch {
    const { default: e } = await import("./HomeEntry-HoO6Lhfw.js");
    G(e);
  }
}
ee();
export {
  J as a,
  ae as b,
  ne as c,
  M as d,
  N as e,
  le as f,
  m as g,
  h,
  Z as i,
  X as j,
  E as k,
  B as l,
  re as m,
  ce as n,
  ie as o,
  oe as p,
  H as q,
  se as r,
  f as s,
  D as t
};

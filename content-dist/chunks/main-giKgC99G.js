import { r as N, c as Ie } from "./vue-runtime-BsJZZWx1.js";
function F(e) {
  if (typeof AbortSignal.timeout == "function") return AbortSignal.timeout(e);
  const t = new AbortController();
  return setTimeout(() => {
    const n = new Error("Request timed out");
    n.name = "TimeoutError", t.abort(n);
  }, e).unref?.(), t.signal;
}
function Be(e) {
  if (typeof AbortSignal.any == "function") return AbortSignal.any(e);
  const t = new AbortController(), r = (l) => {
    t.abort(l.target.reason), n();
  }, n = () => e.forEach((l) => l.removeEventListener("abort", r));
  for (const l of e) {
    if (l.aborted) {
      t.abort(l.reason), n();
      break;
    }
    l.addEventListener("abort", r, { once: !0 });
  }
  return t.signal;
}
const Y = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Oe(e, t, r, n) {
  const l = [];
  function i(o, a, u, d) {
    return Y(a, u) ? a : Y(a, o) ? u : Y(u, o) ? a : (l.push(d), n === "remote" ? u : a);
  }
  const c = {};
  for (const o of /* @__PURE__ */ new Set([...Object.keys(e || {}), ...Object.keys(t || {}), ...Object.keys(r || {})])) {
    if (o === "calculated") continue;
    if (o === "records") {
      const u = [e, t, r].map((d) => Object.fromEntries((d?.records || []).map((g) => [g.date, g])));
      c.records = [...new Set(u.flatMap((d) => Object.keys(d)))].map((d) => i(...u.map((g) => g[d]), "记录 " + d)).filter(Boolean);
      continue;
    }
    if (["drafts", "habits"].includes(o)) {
      const u = [e?.[o] || {}, t?.[o] || {}, r?.[o] || {}];
      c[o] = {};
      for (const d of new Set(u.flatMap((g) => Object.keys(g)))) {
        const g = i(...u.map((I) => I[d]), o + " " + d);
        g !== void 0 && (c[o][d] = g);
      }
      continue;
    }
    const a = i(e?.[o], t?.[o], r?.[o], o);
    a !== void 0 && (c[o] = a);
  }
  return { state: c, conflicts: l };
}
const re = () => ({ threads: [], deleted: {}, activeByDate: {}, memoryEnabled: !0 });
function le(e = re(), t = re()) {
  const r = { ...e.deleted };
  for (const [i, c] of Object.entries(t.deleted || {})) r[i] = Math.max(Number(c) || 0, Number(r[i]) || 0);
  const n = Math.max(Number(e.clearedAt) || 0, Number(t.clearedAt) || 0), l = /* @__PURE__ */ new Map();
  for (const i of [...e.threads || [], ...t.threads || []]) {
    if (!i || typeof i.id != "string" || i.id.length > 120 || r[i.id] || !/^\d{4}-\d{2}-\d{2}$/.test(i.date) || !Array.isArray(i.messages) || n && Date.parse(i.createdAt) < n) continue;
    const c = l.get(i.id), o = new Map((c?.messages || []).map((a) => [a.id, a]));
    for (const a of i.messages) {
      if (!a || typeof a.id != "string" || a.id.length > 120 || !["user", "assistant"].includes(a.role) || typeof a.content != "string" || a.content.length > 1e5) continue;
      const u = o.get(a.id);
      (!u || Number(a.updatedAt || 0) > Number(u.updatedAt || 0) || Number(a.updatedAt || 0) === Number(u.updatedAt || 0) && (Number(a.updatedAt || 0) > 0 || a.content.length >= u.content.length)) && o.set(a.id, { ...a });
    }
    l.set(i.id, { id: i.id, date: i.date, createdAt: i.createdAt, messages: [...o.values()].sort((a, u) => String(a.createdAt || "").localeCompare(String(u.createdAt || ""))).slice(-1e3) });
  }
  return { threads: [...l.values()].sort((i, c) => String(i.createdAt || "").localeCompare(String(c.createdAt || ""))), deleted: r, clearedAt: n, activeByDate: { ...e.activeByDate, ...t.activeByDate }, memoryEnabled: t.memoryEnabled ?? e.memoryEnabled ?? !0 };
}
function Ce(e, t, r = Date.now()) {
  const n = new Map((e.threads || []).flatMap((c) => c.messages || []).map((c) => [c.id, c])), l = { ...e.deleted, ...t.deleted };
  new Set((t.threads || []).map((c) => c.id));
  const i = (c) => JSON.stringify({ ...c, updatedAt: void 0 });
  return { ...t, deleted: l, clearedAt: Math.max(Number(e.clearedAt) || 0, Number(t.clearedAt) || 0), threads: (t.threads || []).map((c) => ({ ...c, messages: c.messages.map((o) => ({ ...o, updatedAt: i(o) === i(n.get(o.id) || {}) && n.get(o.id)?.updatedAt || r })) })) };
}
function se(e) {
  const t = Date.parse(e.createdAt || "") || Date.parse(e.date || "") || 0;
  return new Date(t).toISOString() + "/" + e.id;
}
let m = "guest", k = !1, L = 0;
const ue = globalThis.crypto?.randomUUID?.() || `client-${Date.now()}-${Math.random()}`, ee = () => ({ "Content-Type": "application/json", "X-Sync-Client": ue }), O = "weiheng.ai-diet-chat.v1";
let H = !1, j = 0, C = !1, X = !1, q = !1;
const P = N("guest"), _ = (e) => {
  try {
    return JSON.parse(e) || { threads: [] };
  } catch {
    return { threads: [] };
  }
};
async function b(e = "push") {
  if (m === "guest" || C) return;
  if (H) {
    X = !0;
    return;
  }
  const t = m, r = y(O), n = globalThis.localStorage.getItem(r);
  H = !0, P.value = "syncing";
  try {
    const l = e !== "pull" && n, i = await fetch("/api/chat", { method: l ? "PUT" : "GET", cache: "no-store", signal: F(15e3), headers: ee(), ...l ? { body: JSON.stringify({ ..._(n), expectedUserId: t }) } : {} }), c = await i.json();
    if (!i.ok) throw Error(c.error);
    if (C || m !== t || c.userId !== t) return;
    const o = JSON.stringify(c.state), a = globalThis.localStorage.getItem(r), u = l && a === n ? c.state : le(c.state, _(a)), d = JSON.stringify(u), g = a !== n || !l && d !== o;
    globalThis.localStorage.setItem(r, d), P.value = g ? "pending" : "synced", _e.value = (/* @__PURE__ */ new Date()).toISOString(), a !== d && window.dispatchEvent(new CustomEvent("weiheng-chat-synced")), g && (clearTimeout(j), j = setTimeout(() => b(), 0));
  } catch {
    P.value = "error";
  } finally {
    H = !1, X && (X = !1, b());
  }
}
const A = "weiheng.local.v2", z = N(null), w = N("guest"), Z = N(""), _e = N(""), M = N([]);
let V = !1;
const R = () => y("__account_sync_base.v1"), Q = (e) => {
  try {
    return JSON.parse(e) || {};
  } catch {
    return {};
  }
}, Je = () => m;
function y(e, t = m) {
  return t === "guest" ? e : "weiheng.account." + encodeURIComponent(t) + "." + e;
}
function Ue(e, t = m) {
  return t === "guest" ? /^(weiheng|vitabalance)([.:\-]|$)/.test(e) && !e.startsWith("weiheng.account.") : e.startsWith("weiheng.account." + encodeURIComponent(t) + ".");
}
const K = () => y("__account_sync_pending.v1");
async function x(e = "GET", t, r) {
  const n = { method: e, cache: "no-store", signal: F(15e3), headers: ee() };
  e === "PUT" && (n.body = JSON.stringify({ localState: t, baseLocalState: r, expectedUserId: m === "guest" ? void 0 : m }));
  const l = await fetch("/api/data", n), i = await l.json().catch(() => ({}));
  if (!l.ok) throw new Error(i.error || "账号数据同步失败。");
  return i;
}
async function T(e) {
  if (m === "guest" || C) return;
  if (V) {
    q = !0;
    return;
  }
  const t = m, r = y(A), n = globalThis.localStorage.getItem(r);
  V = !0, w.value = "syncing";
  try {
    const l = await x("GET"), i = l.data?.localState || null;
    if (C || m !== t || l.userId !== t) {
      w.value = "error";
      return;
    }
    const c = globalThis.localStorage.getItem(R());
    if (n === i || n === null || n === c) {
      if (globalThis.localStorage.getItem(r) !== n) {
        q = !0;
        return;
      }
      n !== i && (i === null ? globalThis.localStorage.removeItem(r) : globalThis.localStorage.setItem(r, i), window.dispatchEvent(new CustomEvent("weiheng-account-synced"))), globalThis.localStorage.setItem(R(), i || "{}"), globalThis.localStorage.removeItem(K()), w.value = "synced", M.value = [], Z.value = (/* @__PURE__ */ new Date()).toISOString();
      return;
    }
    const o = Oe(Q(c), Q(n), Q(i), e);
    if (o.conflicts.length) {
      const u = y("__sync_conflict_backup.v1");
      if ((!globalThis.localStorage.getItem(u) || !M.value.length) && globalThis.localStorage.setItem(u, JSON.stringify({ local: n, server: i, at: (/* @__PURE__ */ new Date()).toISOString() })), !e) {
        M.value = o.conflicts, w.value = "error";
        return;
      }
    }
    const a = JSON.stringify(o.state);
    if (a !== i && await x("PUT", a, i), m !== t) return;
    globalThis.localStorage.setItem(R(), a), globalThis.localStorage.getItem(r) === n ? (globalThis.localStorage.setItem(r, a), globalThis.localStorage.removeItem(K()), a !== n && window.dispatchEvent(new CustomEvent("weiheng-account-synced")), w.value = "synced", M.value = []) : (w.value = "pending", clearTimeout(L), L = setTimeout(() => T(), 450)), Z.value = (/* @__PURE__ */ new Date()).toISOString();
  } catch {
    w.value = "error";
  } finally {
    V = !1, q && (q = !1, T());
  }
}
async function qe(e) {
  await T(e), await b();
}
function Pe() {
  return globalThis.localStorage.getItem(y("__sync_conflict_backup.v1"));
}
function xe() {
  m !== "guest" && (globalThis.localStorage.setItem(K(), "1"), w.value = "pending", clearTimeout(L), L = setTimeout(() => T(), 0));
}
const $ = {
  getItem: (e) => globalThis.localStorage.getItem(y(e)),
  setItem(e, t) {
    if (k && (e === A || e === O)) throw new Error("账号状态暂不可确认；请联网后刷新再保存。");
    if (e === O) {
      const r = _($.getItem(e));
      t = JSON.stringify(le(r, Ce(r, _(t))));
    }
    globalThis.localStorage.setItem(y(e), t), e === O && m !== "guest" && (P.value = "pending", clearTimeout(j), j = setTimeout(() => b(), 0)), e === A && xe();
  },
  removeItem(e) {
    if (k && (e === A || e === O)) throw new Error("账号状态暂不可确认；请联网后刷新再删除。");
    globalThis.localStorage.removeItem(y(e)), e === A && m !== "guest" && (w.value = "error", globalThis.localStorage.setItem(K(), "deleted"));
  }
};
async function Ne(e) {
  const t = y(A, e), r = globalThis.localStorage.getItem(y("__account_sync_pending.v1", e)), n = globalThis.localStorage.getItem(t), l = await x("GET");
  if (l.userId !== e) throw new Error("登录身份已改变，请刷新后重试。");
  const i = typeof l.data?.localState == "string" ? l.data.localState : null;
  if (r === "deleted") {
    if (!(await fetch("/api/data", { method: "DELETE", cache: "no-store" })).ok) throw new Error("账号数据删除状态暂未同步。");
    globalThis.localStorage.removeItem(y("__account_sync_pending.v1", e));
  } else if (r && n !== null) {
    await T();
    return;
  } else if (i !== null && n !== null && i !== n) {
    await T();
    return;
  } else i !== null ? globalThis.localStorage.setItem(t, i) : n !== null && await x("PUT", n, null);
  globalThis.localStorage.setItem(R(), i || n || "{}"), Z.value = (/* @__PURE__ */ new Date()).toISOString(), w.value = "synced";
}
async function De() {
  try {
    const n = await fetch("/api/auth/me", { cache: "no-store", signal: F(4e3) });
    if (!n.ok) throw Error("identity");
    const l = await n.json();
    if (k = !1, z.value = l.authenticated && typeof l.user?.id == "string" ? l.user : null, m = z.value?.id || "guest", w.value = m === "guest" ? "guest" : "syncing", m !== "guest") {
      try {
        await Ne(m);
      } catch {
        w.value = "error";
      }
      b();
      const i = y("__account_photos_uploaded.v1");
      globalThis.localStorage.getItem(i) || import("./localDatabase-CB-oWPOY.js").then((c) => c.d).then(async (c) => {
        const a = (await c.localAll("photos")).reduce((u, d) => !u || se(d) > se(u) ? d : u, null);
        if (a) {
          const { uploadAccountImage: u } = await import("./accountMedia-ngIWZwKg.js");
          await u("photo", a);
        }
        globalThis.localStorage.setItem(i, (/* @__PURE__ */ new Date()).toISOString());
      }).catch(() => {
      });
    }
  } catch {
    z.value = null, m = "guest", k = !0, w.value = "guest";
  }
  let e = !1;
  const t = async () => {
    if (!(e || document.hidden)) {
      e = !0;
      try {
        const n = await fetch("/api/auth/me", { cache: "no-store", signal: F(4e3) });
        if (!n.ok) return;
        const l = await n.json(), i = l.authenticated && typeof l.user?.id == "string" ? l.user.id : "guest";
        i !== m ? window.location.reload() : (k = !1, i !== "guest" && await T());
      } catch {
      } finally {
        e = !1;
      }
    }
  };
  if (window.addEventListener("focus", () => {
    t(), b("pull");
  }), window.addEventListener("online", () => {
    t(), b("pull");
  }), document.addEventListener("visibilitychange", () => {
    document.hidden || b("pull");
  }), window.addEventListener("pagehide", () => {
    if (window.dispatchEvent(new CustomEvent("weiheng-chat-flush")), m !== "guest") {
      const n = $.getItem(O);
      n && fetch("/api/chat", { method: "PUT", headers: ee(), body: JSON.stringify({ ..._(n), expectedUserId: m }), keepalive: !0 }).catch(() => {
      });
    }
  }), m !== "guest" && typeof EventSource < "u") {
    const n = new EventSource("/api/sync/events");
    n.onopen = () => {
      b("pull"), T(), window.dispatchEvent(new CustomEvent("weiheng-media-synced"));
    }, n.onmessage = (l) => {
      try {
        const i = JSON.parse(l.data);
        if (i.origin === ue) return;
        i.type === "chat" && b("pull"), i.type === "data" && T(), i.type === "media" && window.dispatchEvent(new CustomEvent("weiheng-media-synced"));
      } catch {
      }
    }, window.addEventListener("pagehide", () => n.close(), { once: !0 });
  }
  setInterval(() => {
    document.hidden || (b("pull"), w.value === "error" && !M.value.length && T());
  }, 8e3).unref?.(), window.addEventListener("weiheng-reset-begin", () => {
    C = !0, clearTimeout(j), clearTimeout(L);
  }), window.addEventListener("weiheng-reset-abort", () => {
    C = !1;
  }), document.addEventListener("visibilitychange", t), window.addEventListener("storage", (n) => {
    n.key === y(O) && window.dispatchEvent(new CustomEvent("weiheng-chat-synced")), n.key === y(A) && m !== "guest" && window.dispatchEvent(new CustomEvent("weiheng-account-synced"));
  });
}
async function Re({ mode: e, email: t, password: r, acceptTerms: n = !1, privacyPolicyVersion: l = "", verificationCode: i = "" }) {
  const c = globalThis.localStorage.getItem(A), o = await fetch(`/api/auth/${e === "register" ? "register" : "login"}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify({ email: t, password: r, acceptTerms: n, privacyPolicyVersion: l, verificationCode: i })
  }), a = await o.json().catch(() => ({}));
  if (!o.ok) throw new Error(a.error || "登录暂时失败，请重试。");
  const u = await x("GET"), d = typeof u.data?.localState == "string" ? u.data.localState : null;
  let g = "账号已登录。";
  return c && d === null ? window.confirm("发现本浏览器已有游客档案和饮食记录。是否复制到这个账号？游客原数据会保留，不会删除。") ? (await x("PUT", c), globalThis.localStorage.setItem(y(A, a.user.id), c), g += "游客数据已复制到账号。") : g += "游客数据仍留在原浏览器空间。" : c && d !== null && (g += "账号已有数据，游客数据仍保留在原浏览器空间，未覆盖账号数据。"), window.location.reload(), { message: g };
}
async function Fe() {
  if (await b(), !(await fetch("/api/auth/logout", { method: "POST", cache: "no-store" })).ok) throw new Error("退出登录失败，请重试。");
  window.location.reload();
}
function Ke() {
  const e = "weiheng.ai-diet-chat.v1", t = _($.getItem(e)), r = { ...t.deleted };
  for (const n of t.threads || []) r[n.id] = Date.now();
  $.setItem(e, JSON.stringify({ threads: [], deleted: r, clearedAt: Date.now(), activeByDate: {}, memoryEnabled: t.memoryEnabled }));
}
function Me(e, t, r) {
  const i = Math.min(t.width, Math.max(0, r.width - 24)), c = Math.min(t.height, Math.max(0, r.height - 24)), o = e.x + 16 + i > r.width - 12 ? e.x - i - 16 : e.x + 16, a = e.y + 16 + c > r.height - 12, u = a ? e.y - c - 16 : e.y + 16;
  return { x: Math.round(Math.max(12, Math.min(o, r.width - i - 12))), y: Math.round(Math.max(12, Math.min(u, r.height - c - 12))), side: a ? "above" : "below" };
}
function ke(e, t = {}) {
  if (!e) return () => {
  };
  const r = t.document || e.ownerDocument, n = t.window || r.defaultView, l = t.requestAnimationFrame || n.requestAnimationFrame.bind(n), i = t.cancelAnimationFrame || n.cancelAnimationFrame.bind(n), c = t.MutationObserver || n.MutationObserver, o = r.createElement("div");
  o.className = "vb-cursor-tooltip", o.id = "vb-cursor-tooltip", o.hidden = !0, o.setAttribute("aria-hidden", "true"), r.body.append(o), e.classList.add("has-cursor-tooltips");
  let a = null, u = null, d = null, g = "pointer", I = 0, B = "", J = null, p = null, te = !1;
  const de = "[aria-describedby],.vb-data-hint,.lc-metric,.od-trend-point,.vb-energy-trend__point,[title]";
  function fe() {
    p && (p.title !== null && p.anchor.setAttribute("title", p.title), p.node && p.anchor.append(p.node), p.described === null ? p.anchor.removeAttribute("aria-describedby") : p.anchor.setAttribute("aria-describedby", p.described), p = null, o.removeAttribute("role"), o.setAttribute("aria-hidden", "true"));
  }
  function v() {
    i(I), I = 0, a = u = d = null, J = null, B = "", o.hidden = !0, fe();
  }
  function ne(s) {
    const f = s.closest?.("[title]");
    if (f && e.contains(f) && f.getAttribute("title")?.trim()) return { anchor: f, title: f.getAttribute("title"), node: null };
    for (let h = s; h && h !== e; h = h.parentElement) {
      const S = [...h.children || []].find((E) => E.tagName?.toLowerCase() === "title");
      if (S?.textContent?.trim()) return { anchor: h, title: null, node: S };
    }
    return null;
  }
  function G(s) {
    if (!s || !e.contains(s)) return null;
    const f = s.closest?.(de);
    return f && e.contains(f) ? f : ne(s)?.anchor || null;
  }
  function D() {
    !I && !te && (I = l(me));
  }
  function U(s, f, h) {
    const S = G(s);
    if (!S) {
      v();
      return;
    }
    a !== S && (v(), a = S), g = h, d = h === "pointer" && Number.isFinite(f.clientX) && Number.isFinite(f.clientY) ? { x: f.clientX, y: f.clientY } : null;
    const E = ne(s);
    !p && E?.anchor === a && (p = { ...E, described: a.getAttribute("aria-describedby") }, E.title !== null && a.removeAttribute("title"), E.node && E.node.remove(), a.setAttribute("aria-describedby", [p.described, o.id].filter(Boolean).join(" ")), o.setAttribute("role", "tooltip"), o.removeAttribute("aria-hidden")), D();
  }
  function he() {
    const s = (a.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    for (const f of s) {
      const h = r.getElementById(f);
      if (h && h !== o && h.getAttribute("role") === "tooltip" && !h.closest('[inert],[aria-hidden="true"],[hidden]')) return h;
    }
    return null;
  }
  function ge(s) {
    const f = s.querySelector(".vb-data-hint__lines");
    return f ? f.textContent : [...s.childNodes].map((h) => h.nodeType === 3 ? h.textContent : h.innerText || h.textContent).filter(Boolean).join(`
`);
  }
  function me() {
    if (I = 0, !a || !e.contains(a) || a.closest('[inert],[aria-hidden="true"],[hidden]')) {
      v();
      return;
    }
    u = p ? null : he();
    const s = p ? p.title ?? p.node.textContent : u ? ge(u) : "";
    if (!s?.trim()) {
      o.hidden = !0;
      return;
    }
    if (s !== B || !J) {
      B = s, o.textContent = B, o.hidden = !1, o.style.visibility = "hidden";
      const oe = o.getBoundingClientRect();
      J = { width: oe.width, height: oe.height };
    }
    const f = r.documentElement, h = { width: f.clientWidth || n.innerWidth, height: n.innerHeight }, S = d ? null : a.getBoundingClientRect(), E = d || { x: S.left + Math.min(S.width / 2, 100), y: S.bottom }, W = Me(E, J, h);
    o.style.transform = `translate3d(${W.x}px,${W.y}px,0)`, o.style.visibility = "visible", o.dataset.side = W.side, o.dataset.mode = g, o.hidden = !1;
  }
  function pe(s) {
    s.pointerType !== "touch" && U(s.target, s, "pointer");
  }
  function ye(s) {
    if (s.pointerType === "touch") return;
    G(s.target) !== a ? U(s.target, s, "pointer") : (g = "pointer", d = { x: s.clientX, y: s.clientY }, D());
  }
  function we(s) {
    g === "pointer" && a && !a.contains(s.relatedTarget) && v();
  }
  function be(s) {
    g === "pointer" && d && a === G(s.target) ? D() : U(s.target, s, "focus");
  }
  function ve(s) {
    a && !a.contains(s.relatedTarget) && v();
  }
  function Se(s) {
    (s.pointerType === "touch" || !n.matchMedia("(hover:hover)").matches) && U(s.target, s, "touch");
  }
  function Te(s) {
    a && !a.contains(s.target) && v();
  }
  function Ee(s) {
    s.key === "Escape" ? v() : s.key === "Tab" && (g = "focus", d = null);
  }
  function Ae() {
    g === "focus" && a?.contains(r.activeElement) ? D() : v();
  }
  const ae = [[e, "pointerover", pe], [e, "pointermove", ye], [e, "pointerout", we], [e, "focusin", be], [e, "focusout", ve], [e, "click", Se], [r, "pointerdown", Te], [r, "keydown", Ee], [r, "scroll", Ae], [n, "resize", v], [n, "blur", v]];
  for (const [s, f, h] of ae) s.addEventListener(f, h, { capture: !0, passive: !0 });
  const ie = new c(() => {
    a && D();
  });
  return ie.observe(e, { subtree: !0, childList: !0, characterData: !0, attributes: !0, attributeFilter: ["aria-describedby", "aria-hidden", "inert", "hidden"] }), () => {
    te = !0, v(), ie.disconnect();
    for (const [s, f, h] of ae) s.removeEventListener(f, h, !0);
    e.classList.remove("has-cursor-tooltips"), o.remove();
  };
}
function ce(e) {
  Ie(e).mount("#app");
  const t = ke(document.getElementById("app"));
  window.addEventListener("pagehide", (r) => {
    r.persisted || t();
  }), requestAnimationFrame(() => requestAnimationFrame(() => window.dispatchEvent(new Event("app-ready"))));
}
async function Le() {
  try {
    await De();
    const { default: e } = await import("./App-DbyYa-V4.js").then((t) => t.A);
    ce(e);
  } catch {
    const { default: e } = await import("./HomeEntry-DZmLLFoR.js");
    ce(e);
  }
}
Le();
export {
  $ as a,
  Be as b,
  Je as c,
  z as d,
  P as e,
  Ke as f,
  b as g,
  w as h,
  De as i,
  _e as j,
  M as k,
  Z as l,
  Pe as m,
  Fe as n,
  Re as o,
  Ue as p,
  ue as q,
  qe as r,
  y as s,
  F as t
};

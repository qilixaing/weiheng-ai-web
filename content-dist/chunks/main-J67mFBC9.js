import { r as _, c as Ne } from "./vue-runtime-DKvuWrwv.js";
function F(e) {
  if (typeof AbortSignal.timeout == "function") return AbortSignal.timeout(e);
  const n = new AbortController();
  return setTimeout(() => {
    const t = new Error("Request timed out");
    t.name = "TimeoutError", n.abort(t);
  }, e).unref?.(), n.signal;
}
function Je(e) {
  if (typeof AbortSignal.any == "function") return AbortSignal.any(e);
  const n = new AbortController(), i = (s) => {
    n.abort(s.target.reason), t();
  }, t = () => e.forEach((s) => s.removeEventListener("abort", i));
  for (const s of e) {
    if (s.aborted) {
      n.abort(s.reason), t();
      break;
    }
    s.addEventListener("abort", i, { once: !0 });
  }
  return n.signal;
}
const Y = (e, n) => JSON.stringify(e) === JSON.stringify(n);
function Oe(e, n, i, t) {
  const s = [];
  function a(r, o, d, u) {
    return Y(o, d) ? o : Y(o, r) ? d : Y(d, r) ? o : (s.push(u), t === "remote" ? d : o);
  }
  const l = {};
  for (const r of /* @__PURE__ */ new Set([...Object.keys(e || {}), ...Object.keys(n || {}), ...Object.keys(i || {})])) {
    if (r === "calculated") continue;
    if (r === "records") {
      const d = [e, n, i].map((u) => Object.fromEntries((u?.records || []).map((h) => [h.date, h])));
      l.records = [...new Set(d.flatMap((u) => Object.keys(u)))].map((u) => a(...d.map((h) => h[u]), "记录 " + u)).filter(Boolean);
      continue;
    }
    if (["drafts", "habits"].includes(r)) {
      const d = [e?.[r] || {}, n?.[r] || {}, i?.[r] || {}];
      l[r] = {};
      for (const u of new Set(d.flatMap((h) => Object.keys(h)))) {
        const h = a(...d.map((I) => I[u]), r + " " + u);
        h !== void 0 && (l[r][u] = h);
      }
      continue;
    }
    const o = a(e?.[r], n?.[r], i?.[r], r);
    o !== void 0 && (l[r] = o);
  }
  return { state: l, conflicts: s };
}
function re(e = {}) {
  const n = (i) => Number.isFinite(Number(i)) && Number(i) > 0 ? Number(i) : 0;
  return { title: typeof e.title == "string" ? e.title.trim().slice(0, 80) : "", pinned: e.pinned === !0, titleUpdatedAt: n(e.titleUpdatedAt), pinUpdatedAt: n(e.pinUpdatedAt) };
}
function Ce(e = {}, n = {}) {
  const i = re(e), t = re(n), s = t.titleUpdatedAt > i.titleUpdatedAt ? t : t.titleUpdatedAt < i.titleUpdatedAt ? i : t.title || t.titleUpdatedAt ? t : i, a = t.pinUpdatedAt >= i.pinUpdatedAt ? t : i;
  return { title: s.title, titleUpdatedAt: s.titleUpdatedAt, pinned: a.pinned, pinUpdatedAt: a.pinUpdatedAt };
}
function qe(e) {
  return (e?.messages || []).map((n) => {
    const i = String(n.content || "").trim(), t = (n.attachments || []).map((s) => "[附件：" + s.name + "]").join(`
`);
    return i || t ? (n.role === "user" ? "我" : "维衡 AI") + `：
` + [i, t].filter(Boolean).join(`
`) : "";
  }).filter(Boolean).join(`

`);
}
const se = () => ({ threads: [], deleted: {}, activeByDate: {}, memoryEnabled: !0 });
function de(e = se(), n = se()) {
  const i = { ...e.deleted };
  for (const [a, l] of Object.entries(n.deleted || {})) i[a] = Math.max(Number(l) || 0, Number(i[a]) || 0);
  const t = Math.max(Number(e.clearedAt) || 0, Number(n.clearedAt) || 0), s = /* @__PURE__ */ new Map();
  for (const a of [...e.threads || [], ...n.threads || []]) {
    if (!a || typeof a.id != "string" || a.id.length > 120 || i[a.id] || !/^\d{4}-\d{2}-\d{2}$/.test(a.date) || !Array.isArray(a.messages) || t && Date.parse(a.createdAt) < t) continue;
    const l = s.get(a.id), r = new Map((l?.messages || []).map((o) => [o.id, o]));
    for (const o of a.messages) {
      if (!o || typeof o.id != "string" || o.id.length > 120 || !["user", "assistant"].includes(o.role) || typeof o.content != "string" || o.content.length > 1e5) continue;
      const d = r.get(o.id);
      (!d || Number(o.updatedAt || 0) > Number(d.updatedAt || 0) || Number(o.updatedAt || 0) === Number(d.updatedAt || 0) && (Number(o.updatedAt || 0) > 0 || o.content.length >= d.content.length)) && r.set(o.id, { ...o });
    }
    s.set(a.id, { ...Ce(l, a), id: a.id, date: a.date, createdAt: a.createdAt, messages: [...r.values()].sort((o, d) => String(o.createdAt || "").localeCompare(String(d.createdAt || ""))).slice(-1e3) });
  }
  return { threads: [...s.values()].sort((a, l) => String(a.createdAt || "").localeCompare(String(l.createdAt || ""))), deleted: i, clearedAt: t, activeByDate: { ...e.activeByDate, ...n.activeByDate }, memoryEnabled: n.memoryEnabled ?? e.memoryEnabled ?? !0 };
}
function xe(e, n, i = Date.now()) {
  const t = new Map((e.threads || []).flatMap((l) => l.messages || []).map((l) => [l.id, l])), s = { ...e.deleted, ...n.deleted };
  new Set((n.threads || []).map((l) => l.id));
  const a = (l) => JSON.stringify({ ...l, updatedAt: void 0 });
  return { ...n, deleted: s, clearedAt: Math.max(Number(e.clearedAt) || 0, Number(n.clearedAt) || 0), threads: (n.threads || []).map((l) => ({ ...l, messages: l.messages.map((r) => ({ ...r, updatedAt: a(r) === a(t.get(r.id) || {}) && t.get(r.id)?.updatedAt || i })) })) };
}
function ce(e) {
  const n = Date.parse(e.createdAt || "") || Date.parse(e.date || "") || 0;
  return new Date(n).toISOString() + "/" + e.id;
}
let p = "guest", D = !1, k = 0;
const ue = globalThis.crypto?.randomUUID?.() || `client-${Date.now()}-${Math.random()}`, ee = () => ({ "Content-Type": "application/json", "X-Sync-Client": ue }), N = "weiheng.ai-diet-chat.v1";
let H = !1, j = 0, O = !1, X = !1, q = !1;
const P = _("guest"), C = (e) => {
  try {
    return JSON.parse(e) || { threads: [] };
  } catch {
    return { threads: [] };
  }
};
async function b(e = "push") {
  if (p === "guest" || O) return;
  if (H) {
    X = !0;
    return;
  }
  const n = p, i = y(N), t = globalThis.localStorage.getItem(i);
  H = !0, P.value = "syncing";
  try {
    const s = e !== "pull" && t, a = await fetch("/api/chat", { method: s ? "PUT" : "GET", cache: "no-store", signal: F(15e3), headers: ee(), ...s ? { body: JSON.stringify({ ...C(t), expectedUserId: n }) } : {} }), l = await a.json();
    if (!a.ok) throw Error(l.error);
    if (O || p !== n || l.userId !== n) return;
    const r = JSON.stringify(l.state), o = globalThis.localStorage.getItem(i), d = s && o === t ? l.state : de(l.state, C(o)), u = JSON.stringify(d), h = o !== t || !s && u !== r;
    globalThis.localStorage.setItem(i, u), P.value = h ? "pending" : "synced", _e.value = (/* @__PURE__ */ new Date()).toISOString(), o !== u && window.dispatchEvent(new CustomEvent("weiheng-chat-synced")), h && (clearTimeout(j), j = setTimeout(() => b(), 0));
  } catch {
    P.value = "error";
  } finally {
    H = !1, X && (X = !1, b());
  }
}
const E = "weiheng.local.v2", z = _(null), w = _("guest"), Z = _(""), _e = _(""), M = _([]);
let V = !1;
const R = () => y("__account_sync_base.v1"), Q = (e) => {
  try {
    return JSON.parse(e) || {};
  } catch {
    return {};
  }
}, Pe = () => p;
function y(e, n = p) {
  return n === "guest" ? e : "weiheng.account." + encodeURIComponent(n) + "." + e;
}
function Re(e, n = p) {
  return n === "guest" ? /^(weiheng|vitabalance)([.:\-]|$)/.test(e) && !e.startsWith("weiheng.account.") : e.startsWith("weiheng.account." + encodeURIComponent(n) + ".");
}
const K = () => y("__account_sync_pending.v1");
async function x(e = "GET", n, i) {
  const t = { method: e, cache: "no-store", signal: F(15e3), headers: ee() };
  e === "PUT" && (t.body = JSON.stringify({ localState: n, baseLocalState: i, expectedUserId: p === "guest" ? void 0 : p }));
  const s = await fetch("/api/data", t), a = await s.json().catch(() => ({}));
  if (!s.ok) throw new Error(a.error || "账号数据同步失败。");
  return a;
}
async function A(e) {
  if (p === "guest" || O) return;
  if (V) {
    q = !0;
    return;
  }
  const n = p, i = y(E), t = globalThis.localStorage.getItem(i);
  V = !0, w.value = "syncing";
  try {
    const s = await x("GET"), a = s.data?.localState || null;
    if (O || p !== n || s.userId !== n) {
      w.value = "error";
      return;
    }
    const l = globalThis.localStorage.getItem(R());
    if (t === a || t === null || t === l) {
      if (globalThis.localStorage.getItem(i) !== t) {
        q = !0;
        return;
      }
      t !== a && (a === null ? globalThis.localStorage.removeItem(i) : globalThis.localStorage.setItem(i, a), window.dispatchEvent(new CustomEvent("weiheng-account-synced"))), globalThis.localStorage.setItem(R(), a || "{}"), globalThis.localStorage.removeItem(K()), w.value = "synced", M.value = [], Z.value = (/* @__PURE__ */ new Date()).toISOString();
      return;
    }
    const r = Oe(Q(l), Q(t), Q(a), e);
    if (r.conflicts.length) {
      const d = y("__sync_conflict_backup.v1");
      if ((!globalThis.localStorage.getItem(d) || !M.value.length) && globalThis.localStorage.setItem(d, JSON.stringify({ local: t, server: a, at: (/* @__PURE__ */ new Date()).toISOString() })), !e) {
        M.value = r.conflicts, w.value = "error";
        return;
      }
    }
    const o = JSON.stringify(r.state);
    if (o !== a && await x("PUT", o, a), p !== n) return;
    globalThis.localStorage.setItem(R(), o), globalThis.localStorage.getItem(i) === t ? (globalThis.localStorage.setItem(i, o), globalThis.localStorage.removeItem(K()), o !== t && window.dispatchEvent(new CustomEvent("weiheng-account-synced")), w.value = "synced", M.value = []) : (w.value = "pending", clearTimeout(k), k = setTimeout(() => A(), 450)), Z.value = (/* @__PURE__ */ new Date()).toISOString();
  } catch {
    w.value = "error";
  } finally {
    V = !1, q && (q = !1, A());
  }
}
async function Fe(e) {
  await A(e), await b();
}
function Ke() {
  return globalThis.localStorage.getItem(y("__sync_conflict_backup.v1"));
}
function Ue() {
  p !== "guest" && (globalThis.localStorage.setItem(K(), "1"), w.value = "pending", clearTimeout(k), k = setTimeout(() => A(), 0));
}
const $ = {
  getItem: (e) => globalThis.localStorage.getItem(y(e)),
  setItem(e, n) {
    if (D && (e === E || e === N)) throw new Error("账号状态暂不可确认；请联网后刷新再保存。");
    if (e === N) {
      const i = C($.getItem(e));
      n = JSON.stringify(de(i, xe(i, C(n))));
    }
    globalThis.localStorage.setItem(y(e), n), e === N && p !== "guest" && (P.value = "pending", clearTimeout(j), j = setTimeout(() => b(), 0)), e === E && Ue();
  },
  removeItem(e) {
    if (D && (e === E || e === N)) throw new Error("账号状态暂不可确认；请联网后刷新再删除。");
    globalThis.localStorage.removeItem(y(e)), e === E && p !== "guest" && (w.value = "error", globalThis.localStorage.setItem(K(), "deleted"));
  }
};
async function Me(e) {
  const n = y(E, e), i = globalThis.localStorage.getItem(y("__account_sync_pending.v1", e)), t = globalThis.localStorage.getItem(n), s = await x("GET");
  if (s.userId !== e) throw new Error("登录身份已改变，请刷新后重试。");
  const a = typeof s.data?.localState == "string" ? s.data.localState : null;
  if (i === "deleted") {
    if (!(await fetch("/api/data", { method: "DELETE", cache: "no-store" })).ok) throw new Error("账号数据删除状态暂未同步。");
    globalThis.localStorage.removeItem(y("__account_sync_pending.v1", e));
  } else if (i && t !== null) {
    await A();
    return;
  } else if (a !== null && t !== null && a !== t) {
    await A();
    return;
  } else a !== null ? globalThis.localStorage.setItem(n, a) : t !== null && await x("PUT", t, null);
  globalThis.localStorage.setItem(R(), a || t || "{}"), Z.value = (/* @__PURE__ */ new Date()).toISOString(), w.value = "synced";
}
async function De() {
  try {
    const t = await fetch("/api/auth/me", { cache: "no-store", signal: F(4e3) });
    if (!t.ok) throw Error("identity");
    const s = await t.json();
    if (D = !1, z.value = s.authenticated && typeof s.user?.id == "string" ? s.user : null, p = z.value?.id || "guest", w.value = p === "guest" ? "guest" : "syncing", p !== "guest") {
      try {
        await Me(p);
      } catch {
        w.value = "error";
      }
      b();
      const a = y("__account_photos_uploaded.v1");
      globalThis.localStorage.getItem(a) || import("./localDatabase-C9XNJjPL.js").then((l) => l.d).then(async (l) => {
        const o = (await l.localAll("photos")).reduce((d, u) => !d || ce(u) > ce(d) ? u : d, null);
        if (o) {
          const { uploadAccountImage: d } = await import("./accountMedia-B3fVKxaE.js");
          await d("photo", o);
        }
        globalThis.localStorage.setItem(a, (/* @__PURE__ */ new Date()).toISOString());
      }).catch(() => {
      });
    }
  } catch {
    z.value = null, p = "guest", D = !0, w.value = "guest";
  }
  let e = !1;
  const n = async () => {
    if (!(e || document.hidden)) {
      e = !0;
      try {
        const t = await fetch("/api/auth/me", { cache: "no-store", signal: F(4e3) });
        if (!t.ok) return;
        const s = await t.json(), a = s.authenticated && typeof s.user?.id == "string" ? s.user.id : "guest";
        a !== p ? window.location.reload() : (D = !1, a !== "guest" && await A());
      } catch {
      } finally {
        e = !1;
      }
    }
  };
  if (window.addEventListener("focus", () => {
    n(), b("pull");
  }), window.addEventListener("online", () => {
    n(), b("pull");
  }), document.addEventListener("visibilitychange", () => {
    document.hidden || b("pull");
  }), window.addEventListener("pagehide", () => {
    if (window.dispatchEvent(new CustomEvent("weiheng-chat-flush")), p !== "guest") {
      const t = $.getItem(N);
      t && fetch("/api/chat", { method: "PUT", headers: ee(), body: JSON.stringify({ ...C(t), expectedUserId: p }), keepalive: !0 }).catch(() => {
      });
    }
  }), p !== "guest" && typeof EventSource < "u") {
    const t = new EventSource("/api/sync/events");
    t.onopen = () => {
      b("pull"), A(), window.dispatchEvent(new CustomEvent("weiheng-media-synced"));
    }, t.onmessage = (s) => {
      try {
        const a = JSON.parse(s.data);
        if (a.origin === ue) return;
        a.type === "chat" && b("pull"), a.type === "data" && A(), a.type === "media" && window.dispatchEvent(new CustomEvent("weiheng-media-synced"));
      } catch {
      }
    }, window.addEventListener("pagehide", () => t.close(), { once: !0 });
  }
  setInterval(() => {
    document.hidden || (b("pull"), w.value === "error" && !M.value.length && A());
  }, 8e3).unref?.(), window.addEventListener("weiheng-reset-begin", () => {
    O = !0, clearTimeout(j), clearTimeout(k);
  }), window.addEventListener("weiheng-reset-abort", () => {
    O = !1;
  }), document.addEventListener("visibilitychange", n), window.addEventListener("storage", (t) => {
    t.key === y(N) && window.dispatchEvent(new CustomEvent("weiheng-chat-synced")), t.key === y(E) && p !== "guest" && window.dispatchEvent(new CustomEvent("weiheng-account-synced"));
  });
}
async function $e({ mode: e, email: n, password: i, acceptTerms: t = !1, privacyPolicyVersion: s = "", verificationCode: a = "" }) {
  const l = globalThis.localStorage.getItem(E), r = await fetch(`/api/auth/${e === "register" ? "register" : "login"}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify({ email: n, password: i, acceptTerms: t, privacyPolicyVersion: s, verificationCode: a })
  }), o = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(o.error || "登录暂时失败，请重试。");
  const d = await x("GET"), u = typeof d.data?.localState == "string" ? d.data.localState : null;
  let h = "账号已登录。";
  return l && u === null ? window.confirm("发现本浏览器已有游客档案和饮食记录。是否复制到这个账号？游客原数据会保留，不会删除。") ? (await x("PUT", l), globalThis.localStorage.setItem(y(E, o.user.id), l), h += "游客数据已复制到账号。") : h += "游客数据仍留在原浏览器空间。" : l && u !== null && (h += "账号已有数据，游客数据仍保留在原浏览器空间，未覆盖账号数据。"), window.location.reload(), { message: h };
}
async function Ge() {
  if (await b(), !(await fetch("/api/auth/logout", { method: "POST", cache: "no-store" })).ok) throw new Error("退出登录失败，请重试。");
  window.location.reload();
}
function We() {
  const e = "weiheng.ai-diet-chat.v1", n = C($.getItem(e)), i = { ...n.deleted };
  for (const t of n.threads || []) i[t.id] = Date.now();
  $.setItem(e, JSON.stringify({ threads: [], deleted: i, clearedAt: Date.now(), activeByDate: {}, memoryEnabled: n.memoryEnabled }));
}
function ke(e, n, i) {
  const a = Math.min(n.width, Math.max(0, i.width - 24)), l = Math.min(n.height, Math.max(0, i.height - 24)), r = e.x + 16 + a > i.width - 12 ? e.x - a - 16 : e.x + 16, o = e.y + 16 + l > i.height - 12, d = o ? e.y - l - 16 : e.y + 16;
  return { x: Math.round(Math.max(12, Math.min(r, i.width - a - 12))), y: Math.round(Math.max(12, Math.min(d, i.height - l - 12))), side: o ? "above" : "below" };
}
function je(e, n = {}) {
  if (!e) return () => {
  };
  const i = n.document || e.ownerDocument, t = n.window || i.defaultView, s = n.requestAnimationFrame || t.requestAnimationFrame.bind(t), a = n.cancelAnimationFrame || t.cancelAnimationFrame.bind(t), l = n.MutationObserver || t.MutationObserver, r = i.createElement("div");
  r.className = "vb-cursor-tooltip", r.id = "vb-cursor-tooltip", r.hidden = !0, r.setAttribute("aria-hidden", "true"), i.body.append(r), e.classList.add("has-cursor-tooltips");
  let o = null, d = null, u = null, h = "pointer", I = 0, L = "", B = null, m = null, te = !1;
  const fe = "[aria-describedby],.vb-data-hint,.lc-metric,.od-trend-point,.vb-energy-trend__point,[title]";
  function ge() {
    m && (m.title !== null && m.anchor.setAttribute("title", m.title), m.node && m.anchor.append(m.node), m.described === null ? m.anchor.removeAttribute("aria-describedby") : m.anchor.setAttribute("aria-describedby", m.described), m = null, r.removeAttribute("role"), r.setAttribute("aria-hidden", "true"));
  }
  function v() {
    a(I), I = 0, o = d = u = null, B = null, L = "", r.hidden = !0, ge();
  }
  function ne(c) {
    const f = c.closest?.("[title]");
    if (f && e.contains(f) && f.getAttribute("title")?.trim()) return { anchor: f, title: f.getAttribute("title"), node: null };
    for (let g = c; g && g !== e; g = g.parentElement) {
      const S = [...g.children || []].find((T) => T.tagName?.toLowerCase() === "title");
      if (S?.textContent?.trim()) return { anchor: g, title: null, node: S };
    }
    return null;
  }
  function G(c) {
    if (!c || !e.contains(c)) return null;
    const f = c.closest?.(fe);
    return f && e.contains(f) ? f : ne(c)?.anchor || null;
  }
  function U() {
    !I && !te && (I = s(me));
  }
  function J(c, f, g) {
    const S = G(c);
    if (!S) {
      v();
      return;
    }
    o !== S && (v(), o = S), h = g, u = g === "pointer" && Number.isFinite(f.clientX) && Number.isFinite(f.clientY) ? { x: f.clientX, y: f.clientY } : null;
    const T = ne(c);
    !m && T?.anchor === o && (m = { ...T, described: o.getAttribute("aria-describedby") }, T.title !== null && o.removeAttribute("title"), T.node && T.node.remove(), o.setAttribute("aria-describedby", [m.described, r.id].filter(Boolean).join(" ")), r.setAttribute("role", "tooltip"), r.removeAttribute("aria-hidden")), U();
  }
  function he() {
    const c = (o.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    for (const f of c) {
      const g = i.getElementById(f);
      if (g && g !== r && g.getAttribute("role") === "tooltip" && !g.closest('[inert],[aria-hidden="true"],[hidden]')) return g;
    }
    return null;
  }
  function pe(c) {
    const f = c.querySelector(".vb-data-hint__lines");
    return f ? f.textContent : [...c.childNodes].map((g) => g.nodeType === 3 ? g.textContent : g.innerText || g.textContent).filter(Boolean).join(`
`);
  }
  function me() {
    if (I = 0, !o || !e.contains(o) || o.closest('[inert],[aria-hidden="true"],[hidden]')) {
      v();
      return;
    }
    d = m ? null : he();
    const c = m ? m.title ?? m.node.textContent : d ? pe(d) : "";
    if (!c?.trim()) {
      r.hidden = !0;
      return;
    }
    if (c !== L || !B) {
      L = c, r.textContent = L, r.hidden = !1, r.style.visibility = "hidden";
      const oe = r.getBoundingClientRect();
      B = { width: oe.width, height: oe.height };
    }
    const f = i.documentElement, g = { width: f.clientWidth || t.innerWidth, height: t.innerHeight }, S = u ? null : o.getBoundingClientRect(), T = u || { x: S.left + Math.min(S.width / 2, 100), y: S.bottom }, W = ke(T, B, g);
    r.style.transform = `translate3d(${W.x}px,${W.y}px,0)`, r.style.visibility = "visible", r.dataset.side = W.side, r.dataset.mode = h, r.hidden = !1;
  }
  function ye(c) {
    c.pointerType !== "touch" && J(c.target, c, "pointer");
  }
  function we(c) {
    if (c.pointerType === "touch") return;
    G(c.target) !== o ? J(c.target, c, "pointer") : (h = "pointer", u = { x: c.clientX, y: c.clientY }, U());
  }
  function be(c) {
    h === "pointer" && o && !o.contains(c.relatedTarget) && v();
  }
  function ve(c) {
    h === "pointer" && u && o === G(c.target) ? U() : J(c.target, c, "focus");
  }
  function Se(c) {
    o && !o.contains(c.relatedTarget) && v();
  }
  function Ae(c) {
    (c.pointerType === "touch" || !t.matchMedia("(hover:hover)").matches) && J(c.target, c, "touch");
  }
  function Te(c) {
    o && !o.contains(c.target) && v();
  }
  function Ee(c) {
    c.key === "Escape" ? v() : c.key === "Tab" && (h = "focus", u = null);
  }
  function Ie() {
    h === "focus" && o?.contains(i.activeElement) ? U() : v();
  }
  const ie = [[e, "pointerover", ye], [e, "pointermove", we], [e, "pointerout", be], [e, "focusin", ve], [e, "focusout", Se], [e, "click", Ae], [i, "pointerdown", Te], [i, "keydown", Ee], [i, "scroll", Ie], [t, "resize", v], [t, "blur", v]];
  for (const [c, f, g] of ie) c.addEventListener(f, g, { capture: !0, passive: !0 });
  const ae = new l(() => {
    o && U();
  });
  return ae.observe(e, { subtree: !0, childList: !0, characterData: !0, attributes: !0, attributeFilter: ["aria-describedby", "aria-hidden", "inert", "hidden"] }), () => {
    te = !0, v(), ae.disconnect();
    for (const [c, f, g] of ie) c.removeEventListener(f, g, !0);
    e.classList.remove("has-cursor-tooltips"), r.remove();
  };
}
function le(e) {
  Ne(e).mount("#app");
  const n = je(document.getElementById("app"));
  window.addEventListener("pagehide", (i) => {
    i.persisted || n();
  }), requestAnimationFrame(() => requestAnimationFrame(() => window.dispatchEvent(new Event("app-ready"))));
}
async function Le() {
  try {
    await De();
    const { default: e } = await import("./App-D2jK_tLY.js").then((n) => n.A);
    le(e);
  } catch {
    const { default: e } = await import("./HomeEntry-CoyVQzk-.js");
    le(e);
  }
}
Le();
export {
  $ as a,
  Je as b,
  Pe as c,
  z as d,
  P as e,
  re as f,
  qe as g,
  We as h,
  b as i,
  w as j,
  De as k,
  Z as l,
  _e as m,
  M as n,
  Ke as o,
  Ge as p,
  $e as q,
  Fe as r,
  y as s,
  F as t,
  Re as u,
  ue as v
};

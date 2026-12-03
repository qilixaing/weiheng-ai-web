import { r as U, a as H, b as St, w as ye, o as l, d as a, e, F, f as q, n as sl, g as _e, h as st, i as M, j as k, k as tt, t as s, l as be, m as oe, v as ke, p as R, u as b, q as Oe, s as Ve, x as He, y as nt, z as ot, A as Cn, B as Ie, C as ft, D as Ol, E as Vn, G as ol, H as Ml, I as zl, J as ln, K as Fl, L as Ll, M as qn } from "./vue-runtime-DiGiuEPC.js";
import { v as Je, t as Ue, F as de, c as Zt, r as It, n as Bl, m as Vl, a as fn, b as Et, A as An, d as il, e as We, f as rl, g as Ht, M as Ke, h as Sn, i as Wt, j as In, _ as V, p as ql, s as ul, k as Ft, l as Gn, N as Gl, o as Ze, q as lt, L as dl, u as Jl, w as Ye, C as an, G as cl, x as gn, y as En, z as Hl, B as sn, P as on, R as Wl, D as rn, E as Kl, H as Jn, I as gt, J as Rt, K as vl, O as xn, Q as jn, S as Yl, T as Xl, U as Ql, V as Zl } from "./useThemeTransition-mayUjcFC.js";
import { a as Te, t as ml, b as ea, c as Ae, s as ta, d as xe, e as na, f as la, g as aa, h as Lt } from "./main-DhH_BW1F.js";
import { i as yt, l as sa, a as yn, b as oa, c as ia, r as ra } from "./localDatabase-CdjqZAo9.js";
import { _ as Un, a as ua } from "./IntakeAnalysis-TDJkZEVR.js";
import { deleteAccountImage as da, fetchAccountImage as ca, uploadAccountImage as va } from "./accountMedia-BjMiUPE_.js";
function ma(t, o) {
  if (!o || !Je(o.date) || o.date > Ue() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(o.meal) || !Array.isArray(o.items) || !o.items.length || o.items.length > 8) throw new Error("请核对方案日期、餐次和食物列表。");
  const n = String(o.confirmationId || "").slice(0, 100);
  if (!n) throw new Error("方案缺少确认编号，请重新生成。");
  if (t.appliedBatches?.includes(n)) return { draft: t, duplicate: !0 };
  const u = o.items.map((d) => {
    const i = de[d.foodId], r = Number(d.grams);
    if (!i || !Number.isFinite(r) || r < 0.1 || r > 5e3) throw new Error("方案含无效食物或克数，未加入记录。");
    return { id: n + ":" + i.key, foodId: i.key, name: i.name, grams: r, meal: o.meal, group: i.group, source: "catalogue", estimated: !0, referenceConfirmed: !0, nutritionSnapshot: Zt(i) };
  });
  if (new Set(u.map((d) => d.foodId)).size !== u.length) throw new Error("方案含重复食物，未加入记录。");
  return { draft: { ...t, entries: [...t.entries || [], ...u], appliedBatches: [...t.appliedBatches || [], n] }, duplicate: !1 };
}
const Kt = "weiheng.local.v2", bl = "weiheng.theme.v1", ut = (t) => t == null || typeof t == "string" && t.trim() === "" ? void 0 : Number.isFinite(Number(t)) ? Number(t) : void 0;
function Hn(t) {
  if (!t) return null;
  const o = ["male", "男", "男性"].includes(t.sex || t.gender) ? "male" : ["female", "女", "女性"].includes(t.sex || t.gender) ? "female" : "", n = (
    /** @type {Record<string,string>} */
    { low: "sedentary", high: "heavy", active: "heavy" }
  ), u = An.some((i) => i.key === t.activity) ? t.activity : n[String(t.activity)] || "";
  if (Et({ ...t, sex: o, activity: u })) return null;
  const d = { ...t, sex: o, age: ut(t.age), height: ut(t.height), weight: ut(t.weight), activity: u };
  return Et(d) ? null : { ...d, sex: (
    /** @type {'male'|'female'} */
    o
  ), activity: String(u) };
}
function pl() {
  const t = { profile: null, records: [], drafts: {}, plans: [], habits: {}, flags: [], preferences: "" };
  try {
    const o = JSON.parse(Te.getItem(Kt) || "null");
    if (o && typeof o == "object") {
      for (const d of [...Array.isArray(o.records) ? o.records : [], ...Object.values(o.drafts || {})]) for (const i of Array.isArray(d?.entries) ? d.entries : []) i.foodId === "cabbage" && i.name === "白菜" && (i.referenceConfirmed = !1);
      return { ...t, ...o, drafts: o.drafts && typeof o.drafts == "object" ? o.drafts : {}, profile: Hn(o.profile), records: Array.isArray(o.records) ? o.records : [] };
    }
    const n = JSON.parse(Te.getItem("vitabalance.v1") || Te.getItem("vitabalance.guest.v1") || "null"), u = [["medication", "正在使用药物"], ["condition", "有需要管理的健康状况"], ["special", "孕期或哺乳期"], ["supplements", "正在使用营养补充剂"]];
    return n ? { ...t, profile: Hn(n.profile), records: Array.isArray(n.records) ? n.records : [], plans: Array.isArray(n.plans) ? n.plans : [], flags: u.filter(([d]) => n.profile?.[d]).map(([, d]) => d), preferences: [n.profile?.avoid, n.profile?.allergies ? "需要核对的过敏或不耐受项：" + n.profile.allergies : ""].filter(Boolean).join("；") } : t;
  } catch {
    return t;
  }
}
const we = St(pl()), dt = U("");
let hn = !1;
typeof window < "u" && window.addEventListener("weiheng-account-synced", () => {
  hn = !0;
  try {
    Object.assign(we, pl());
  } finally {
    hn = !1;
  }
});
const ba = (() => {
  try {
    return Te.getItem(bl);
  } catch {
    return null;
  }
})(), fl = U(ba === "dark" ? "dark" : "light"), Bt = H(() => il(we.flags.includes("孕期或哺乳期") ? null : we.profile));
ye(we, () => {
  if (!(yt() || hn))
    try {
      Te.setItem(Kt, JSON.stringify({ ...we, calculated: Bt.value })), dt.value = "";
    } catch {
      dt.value = "浏览器未能保存，请检查本地存储空间或隐私设置。";
    }
}, { deep: !0, flush: "sync" });
ye(fl, (t) => {
  if (!yt())
    try {
      Te.setItem(bl, t);
    } catch {
      dt.value = "主题偏好暂时无法保存。";
    }
});
function Dn() {
  const t = H(() => [...we.records].sort((c, m) => m.date.localeCompare(c.date)));
  function o(c) {
    const m = Et(c);
    return m || (we.profile = { ...we.profile, sex: c.sex || "", ageMonths: ut(c.ageMonths), physiologicalStage: c.physiologicalStage || "general", age: ut(c.age), height: ut(c.height), weight: ut(c.weight), activity: c.activity, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, "");
  }
  function n(c) {
    if (yt()) return { ok: !1, error: "正在重置本地数据，已停止保存。" };
    if (!Je(c.date)) return { ok: !1, error: "请选择有效日期。" };
    const m = we.records.find((y) => y.date === c.date), $ = Array.isArray(c.entries) ? Vl(c, m) : (
      /** @type {DailyRecord} */
      { ...c, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
    );
    if (m && fn(m) === fn($)) return { ok: !0, record: m, unchanged: !0 };
    const P = [...we.records.filter((y) => y.date !== $.date), $];
    try {
      Te.setItem(Kt, JSON.stringify({ ...we, records: P, calculated: Bt.value }));
    } catch {
      return dt.value = "保存未完成：浏览器本地空间不足或禁止存储。请保留此页，调整后重试。", { ok: !1, error: dt.value };
    }
    return we.records = P, { ok: !0, record: $ };
  }
  function u(c, m) {
    const $ = d(c);
    $ && ($.savedEntries = JSON.parse(JSON.stringify(Array.isArray(m?.entries) ? m.entries : [])), $.entries = [], $.photoId = null, $.recognition = null, $.appliedBatches = []);
  }
  function d(c) {
    if (!Je(c)) return null;
    if (!we.drafts[c]) {
      const m = we.records.find(($) => $.date === c);
      we.drafts[c] = { date: c, entries: It(m), notes: m?.notes || "", photoId: m?.photoId || null, recognition: null, appliedBatches: [] };
    }
    return we.drafts[c];
  }
  function i(c) {
    const m = d(c.date);
    if (!m) return !1;
    const $ = de[c.foodId || ""];
    return m.entries.push({ id: crypto.randomUUID(), foodId: c.foodId || null, name: $?.name || c.name || "", grams: Number(c.grams), meal: c.meal || "unspecified", group: c.group, source: c.source || "catalogue", estimated: !!c.estimated, referenceConfirmed: !0, nutritionSnapshot: Bl(c.nutritionSnapshot, $?.key) || Zt($) }), !dt.value;
  }
  function r(c, m) {
    const $ = new Set(we.habits[c] || []);
    $.has(m) ? $.delete(m) : $.add(m), we.habits[c] = [...$];
  }
  function v(c) {
    if (yt()) return { ok: !1, error: "正在重置数据，暂停添加。" };
    try {
      const m = we.drafts[c.date] || { date: c.date, entries: It(we.records.find((y) => y.date === c.date)), appliedBatches: [] }, $ = ma(m, c);
      if ($.duplicate) return { ok: !0, duplicate: !0 };
      const P = { ...we.drafts, [c.date]: $.draft };
      return Te.setItem(Kt, JSON.stringify({ ...we, drafts: P, calculated: Bt.value })), we.drafts = P, { ok: !0, duplicate: !1 };
    } catch (m) {
      return { ok: !1, error: m.message || "方案保存失败，请保留当前页。" };
    }
  }
  return { state: we, theme: fl, nutrition: Bt, records: t, storageError: dt, updateProfile: o, saveRecord: n, clearDraftAfterSave: u, ensureDraft: d, addToDraft: i, addPlanToDraft: v, toggleHabit: r };
}
const Qe = Object.freeze({ chat: 10, photo: 30, plan: 50 }), Vt = 30, gl = Object.freeze({
  basic: Object.freeze({ label: "基础版", monthlyGrant: 0, dailyClaim: Vt, monthlyFen: 0 }),
  standard: Object.freeze({ label: "标准版", monthlyGrant: 3e3, dailyClaim: 0, monthlyFen: 1500 }),
  premium: Object.freeze({ label: "高级版", monthlyGrant: 1e4, dailyClaim: 0, monthlyFen: 2e3 })
}), Ct = Object.freeze({ chat: "文字问答", photo: "照片识别", plan: "膳食方案" }), yl = 80, pa = [
  { id: "month", label: "月会员", months: 1, pricePercent: 100 },
  { id: "year", label: "年会员", months: 12, pricePercent: yl }
], fa = Object.freeze(Object.entries(gl).flatMap(([t, o]) => o.monthlyFen ? pa.map((n) => Object.freeze({
  id: t + "-" + n.id,
  tier: t,
  period: n.id,
  months: n.months,
  label: o.label + n.label,
  fen: Math.round(o.monthlyFen * n.months * n.pricePercent / 100)
})) : [])), qt = (t) => "¥" + (t / 100).toLocaleString("zh-CN", { maximumFractionDigits: 2 }), ga = Object.freeze({ ...Ct, daily_claim: "每日领取", monthly_grant: "月度发放", refund: "失败退回", judge_demo: "评委演示积分", tier_demo: "演示切档", demo_topup: "演示充值", wechat_topup: "微信充值" }), Pe = U(
  /** @type {CreditSnapshot|null} */
  null
);
let wt, At = 0;
async function hl(t = "", o) {
  const n = await fetch("/api/membership" + t, { cache: "no-store", ...o ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(o) } : {} }), u = await n.json();
  if (!n.ok) throw Error(u.error || "积分信息暂不可用。");
  return u;
}
async function Nn(t = !1) {
  if (!t && wt) return wt;
  const o = At, n = hl(t ? "?history=1" : "").then((u) => (o === At && (Pe.value = u), o === At ? u : Pe.value || u));
  t || (wt = n);
  try {
    return await n;
  } finally {
    wt === n && (wt = void 0);
  }
}
async function un(t, o = {}) {
  const n = await hl(t, o);
  return At++, Pe.value = n, n;
}
function Re(t) {
  return Pe.value !== null && Pe.value.balance < Qe[t];
}
function ya(t) {
  t.code === "CREDITS_EXHAUSTED" && (Pe.value && typeof t.balance == "number" && (At++, Pe.value = { ...Pe.value, balance: t.balance, todayClaimable: t.claimable ?? Pe.value.todayClaimable }), typeof window < "u" && window.dispatchEvent(new Event("weiheng-credits-exhausted")));
}
function kn(t) {
  typeof window > "u" || (t && ya(t), Nn().catch(() => {
  }));
}
async function et(t, o) {
  const n = t === "recognize" ? 15e4 : 9e4;
  let u;
  try {
    u = await fetch("/api/ai/" + t, { method: o === void 0 ? "GET" : "POST", headers: o === void 0 ? {} : { "Content-Type": "application/json" }, body: o === void 0 ? void 0 : JSON.stringify(o), signal: ml(n) });
  } catch (i) {
    throw new Error(i?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  let d;
  try {
    d = await u.json();
  } catch {
    throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
  }
  if (o !== void 0 && t !== "meal-recalculate" && kn(d), !u.ok) {
    const i = new Error(d.error || "AI 服务暂时不可用。");
    throw i.code = d.code, i;
  }
  return d;
}
async function kl(t, o, n, u) {
  const d = ml(t === "chat" ? 4e5 : 9e4), i = u ? ea([u, d]) : d;
  let r;
  try {
    r = await fetch("/api/ai/" + t, { method: "POST", headers: { "Content-Type": "application/json", Accept: "text/event-stream" }, body: JSON.stringify({ .../** @type {Record<string, unknown>} */
    o, stream: !0 }), signal: i });
  } catch (g) {
    throw new Error(g?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  if (!r.ok) {
    let g;
    try {
      g = await r.json();
    } catch {
      throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
    }
    kn(g);
    const p = new Error(g.error || "AI 服务暂时不可用。");
    throw p.code = g.code, p;
  }
  if (!r.body) throw new Error("浏览器没有提供流式读取能力，请更新浏览器后重试。");
  const v = r.body.getReader(), c = new TextDecoder();
  let m = "", $ = !1, P = null;
  const y = (g) => {
    const p = g.split(/\r?\n/).filter((_) => _.startsWith("data:")).map((_) => _.slice(5).trimStart()).join(`
`);
    if (!p) return;
    let w;
    try {
      w = JSON.parse(p);
    } catch {
      throw new Error("AI 流式响应格式异常，请重试。");
    }
    if (w?.type === "error") {
      const _ = new Error(w.message || "AI 暂时无法回复，请重试。");
      throw _.code = w.code, _;
    }
    if (w?.type === "progress" && w.step) {
      n(w);
      return;
    }
    if (w?.type === "status" && typeof w.message == "string") {
      n(w);
      return;
    }
    if (w?.type === "delta" && typeof w.text == "string") {
      n(w);
      return;
    }
    w?.type === "done" && typeof w.model == "string" && (P = w, $ = !0, n(w));
  };
  try {
    for (; !$; ) {
      const { value: g, done: p } = await v.read();
      if (p) break;
      m += c.decode(g, { stream: !0 });
      let w;
      for (; (w = m.search(/\r?\n\r?\n/)) >= 0; ) {
        const _ = m.slice(w).match(/^\r?\n\r?\n/)[0];
        if (y(m.slice(0, w)), m = m.slice(w + _.length), $) break;
      }
    }
    if (m += c.decode(), m.trim() && !$ && y(m), !$ || !P) throw new Error("AI 流式连接提前结束，请重试。");
    return P;
  } finally {
    v.releaseLock(), kn();
  }
}
async function ha(t, o) {
  const n = await kl("meal-plan", t, (u) => {
    u.type === "progress" && o(u.step);
  });
  if (!n.result || !["ready", "needs_evidence"].includes(n.result.status)) throw new Error("方案响应不完整，请保留输入并重试。");
  return n.result;
}
const at = U([]), Yt = U(""), dn = /* @__PURE__ */ new Map();
let cn;
function Tn(t) {
  return t instanceof Error ? t.message : "报告暂时无法保存，请检查浏览器存储权限。";
}
function ka(t) {
  return t.filter((o) => {
    const n = o.referenceConfirmed === !1 ? void 0 : de[o.foodId || ""];
    return Ke.some((u) => {
      const d = Sn(o, n, u.id);
      return typeof d.value != "number" && !d.range;
    });
  });
}
function Wn(t) {
  at.value = [t, ...at.value.filter((o) => o.id !== t.id)].sort((o, n) => n.requestedAt.localeCompare(o.requestedAt));
}
async function Gt(t) {
  try {
    await yn("reports", t), Yt.value = "", Wn(t);
  } catch (o) {
    throw Yt.value = Tn(o), Wn({ ...t, persistenceFailed: !0 }), o;
  }
}
function wl() {
  return cn || (cn = (async () => {
    try {
      at.value = (await sa("reports")).sort((t, o) => o.requestedAt.localeCompare(t.requestedAt));
      for (const t of [...at.value])
        t.status === "pending" && await Gt({
          ...t,
          status: "interrupted",
          error: "上次分析在完成前中断，请重试。"
        });
    } catch (t) {
      Yt.value = Tn(t);
    }
  })()), cn;
}
function wa(t) {
  return at.value.find((o) => o.date === t);
}
function $a(t, o, n) {
  return !o || t.dataVersion !== rl(o, n);
}
async function _a(t, o, { force: n = !1 } = {}) {
  const u = Ae();
  if (await We(It(t).filter((y) => y.foodId && !y.nutritionSnapshot).map((y) => String(y.foodId))), Ae() !== u || (await wl(), Ae() !== u)) return;
  const d = rl(t, o), i = `${u}:${t.date}:${d}`, r = dn.get(i);
  if (r) return r;
  const v = at.value.find(
    (y) => y.date === t.date && y.dataVersion === d && y.status === "complete" && !y.persistenceFailed
  );
  if (v && !n) return v;
  const c = {
    sex: o?.sex,
    age: o?.age,
    height: o?.height,
    weight: o?.weight,
    activity: o?.activity,
    ageMonths: o?.ageMonths,
    physiologicalStage: o?.physiologicalStage
  }, m = It(t), $ = {
    id: crypto.randomUUID(),
    date: t.date,
    recordVersion: fn(t),
    dataVersion: d,
    requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
    generatedAt: null,
    status: "pending",
    snapshot: {
      entries: m,
      intake: Ht(m),
      profile: c
    },
    result: null,
    error: ""
  }, P = (async () => {
    await Gt($);
    try {
      const y = await et("analyze-day", {
        date: t.date,
        entries: m,
        profile: c,
        requestId: $.id
      });
      if (Ae() !== u) return;
      const g = ka(m);
      if (g.length) {
        const _ = y.calculation?.estimation, A = _?.foods || [];
        if (!(_?.status === "complete" && _.missingFoodCount === g.length && A.length === g.length && g.every((L) => {
          const G = A.find((z) => z.entryId === String(m.indexOf(L))), J = L.referenceConfirmed === !1 ? void 0 : de[L.foodId || ""], le = Ke.filter((z) => {
            const K = Sn(L, J, z.id);
            return typeof K.value != "number" && !K.range;
          }).map((z) => z.id);
          return !!(G && le.every((z) => {
            const K = G.values[z], ge = Ke.find((ue) => ue.id === z);
            return K && ge && Wt(K, ge.unit) !== null;
          }));
        })))
          throw new Error("AI 服务端没有返回完整的缺失营养估算。请停止并重新启动当前 Node 服务后重试；当天饮食记录已经保存。");
      }
      const p = In(m, y.calculation?.estimation?.foods || [], { model: y.model, generatedAt: y.generatedAt }), w = Ht(p);
      await Gt({
        ...$,
        snapshot: { ...$.snapshot, entries: p, intake: w },
        status: "complete",
        generatedAt: y.generatedAt,
        model: y.model,
        result: y.analysis,
        calculation: y.calculation ? { ...y.calculation, intake: w } : y.calculation
      });
    } catch (y) {
      if (Ae() !== u) return;
      await Gt({ ...$, status: "failed", error: Tn(y) });
    }
    return at.value.find((y) => y.id === $.id);
  })();
  dn.set(i, P);
  try {
    return await P;
  } finally {
    dn.delete(i);
  }
}
function Pn() {
  return {
    reports: at,
    reportStorageError: Yt,
    loadReports: wl,
    latestReport: wa,
    isStale: $a,
    generateReport: _a
  };
}
const Ca = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"], Aa = {
  __name: "NumberRuler",
  props: {
    modelValue: { type: [Number, String], default: "" },
    min: { type: Number, required: !0 },
    max: { type: Number, required: !0 },
    step: { type: Number, default: 0.1 },
    fallback: { type: Number, required: !0 },
    label: { type: String, required: !0 },
    unit: { type: String, required: !0 }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = U(null), i = U(!1), r = H(() => (n.max - n.min) * 0.16), v = H(() => {
      const _ = Number(n.modelValue);
      return String(n.modelValue).trim() && Number.isFinite(_) ? Math.min(n.max, Math.max(n.min, _)) : n.fallback;
    }), c = H(() => {
      const _ = (v.value - n.min) / r.value, A = _ - Math.round(_);
      return Array.from({ length: 31 }, (j, L) => ({
        key: L,
        major: L % 5 === 0,
        left: `${50 + (L - 15 - A) / 30 * 100}%`
      }));
    });
    let m = null;
    function $(_) {
      const A = Math.round((_ - n.min) / n.step), j = n.step < 1 ? 1 : 0;
      return Number(Math.min(n.max, Math.max(n.min, n.min + A * n.step)).toFixed(j));
    }
    function P(_) {
      u("update:modelValue", $(_));
    }
    function y(_) {
      _.pointerType === "mouse" && _.button !== 0 || (_.preventDefault(), d.value.setPointerCapture(_.pointerId), i.value = !0, m = { x: _.clientX, value: v.value });
    }
    function g(_) {
      if (!m || !i.value) return;
      const A = d.value.getBoundingClientRect().width || 1;
      P(m.value + (_.clientX - m.x) / A * r.value);
    }
    function p() {
      i.value = !1, m = null;
    }
    function w(_) {
      const A = {
        ArrowRight: n.step,
        ArrowUp: n.step,
        ArrowLeft: -n.step,
        ArrowDown: -n.step,
        PageUp: n.step * 10,
        PageDown: -n.step * 10
      };
      _.key === "Home" ? (_.preventDefault(), P(n.min)) : _.key === "End" ? (_.preventDefault(), P(n.max)) : A[_.key] && (_.preventDefault(), P(v.value + A[_.key]));
    }
    return (_, A) => (l(), a("div", {
      ref_key: "ruler",
      ref: d,
      class: _e(["vb-ruler", { "is-dragging": i.value }]),
      role: "slider",
      tabindex: "0",
      "aria-label": `${t.label}刻度`,
      "aria-valuemin": t.min,
      "aria-valuemax": t.max,
      "aria-valuenow": v.value,
      "aria-valuetext": `${v.value} ${t.unit}`,
      "aria-orientation": "horizontal",
      onPointerdown: y,
      onPointermove: g,
      onPointerup: p,
      onPointercancel: p,
      onLostpointercapture: p,
      onKeydown: w
    }, [
      A[0] || (A[0] = e("span", { class: "vb-ruler-line" }, null, -1)),
      (l(!0), a(F, null, q(c.value, (j) => (l(), a("i", {
        key: j.key,
        class: _e({ major: j.major }),
        style: sl({ left: j.left })
      }, null, 6))), 128)),
      A[1] || (A[1] = e("span", { class: "vb-ruler-indicator" }, null, -1))
    ], 42, Ca));
  }
}, Sa = { class: "vb-dialog-overlay" }, Ia = { class: "vb-wizard-top" }, Ea = { class: "vb-icon-badge" }, xa = ["aria-valuenow", "aria-label"], ja = { class: "vb-wizard-copy" }, Ua = { class: "vb-small-label" }, Da = { id: "vb-wizard-title" }, Na = { id: "vb-step-hint" }, Ta = {
  key: 0,
  class: "vb-sex-field"
}, Pa = { class: "vb-sr-only" }, Ra = ["aria-pressed", "onClick"], Oa = { class: "vb-person-symbol" }, Ma = { class: "vb-choice-check" }, za = {
  key: 1,
  class: "vb-number-step"
}, Fa = { for: "vb-step-number" }, La = { class: "vb-number-control" }, Ba = ["inputmode", "min", "max", "step", "placeholder", "aria-invalid", "aria-describedby"], Va = {
  key: 0,
  class: "vb-field"
}, qa = { class: "vb-input-range" }, Ga = {
  key: 2,
  class: "vb-activity-field"
}, Ja = { class: "vb-sr-only" }, Ha = ["aria-pressed", "onClick"], Wa = { class: "vb-activity-icon" }, Ka = { class: "vb-radio-mark" }, Ya = { key: 0 }, Xa = {
  key: 3,
  class: "vb-field"
}, Qa = {
  key: 4,
  class: "vb-skip-row"
}, Za = {
  id: "vb-step-error",
  class: "vb-field-error",
  "aria-live": "polite"
}, es = { class: "vb-wizard-actions" }, ts = ["disabled"], ns = {
  class: "vb-button vb-button-primary",
  type: "submit"
}, ls = { class: "vb-wizard-account-login" }, as = { class: "vb-wizard-privacy" }, ss = {
  __name: "ProfileWizard",
  props: { profile: { type: Object, default: null } },
  emits: ["complete", "close", "login"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = St(n.profile ? { ...n.profile } : { sex: "", age: "", height: "", weight: "", activity: "", physiologicalStage: "general" }), i = U(0), r = U(""), v = U(null), c = [
      { key: "sex", title: "先认识一下你", question: "你的生理性别是？", hint: "用于选择代谢公式与膳食参考值的分组；不方便填写可以跳过。" },
      { key: "age", title: "处于哪个人生阶段？", question: "你的年龄", unit: "岁", placeholder: "26", min: 0, max: 120, hint: "支持 0–120 岁，按年龄阶段展示参考数据。0 岁可补充月龄。" },
      { key: "height", title: "从身体的尺度开始", question: "你的身高", unit: "cm", placeholder: "170", min: 100, max: 250, hint: "脱鞋后的身高，精确到 0.1 cm 即可。" },
      { key: "weight", title: "记录现在的自己", question: "你目前的体重", unit: "kg", placeholder: "65", min: 25, max: 300, hint: "使用近期测量值，不需要填写目标体重。" },
      { key: "activity", title: "最后，看看日常节奏", question: "你的每日活动水平", hint: "综合工作、走动与运动选择最接近的一项。" }
    ], m = H(() => {
      const _ = c[i.value], A = ql(d.age)[_.key];
      return A ? { ..._, min: A[0], max: A[1] } : _;
    });
    function $() {
      if (i.value === 0 || i.value === 4 || !String(d[m.value.key] ?? "").trim()) return "";
      const _ = Number(d[m.value.key]);
      return !Number.isFinite(_) || _ < m.value.min || _ > m.value.max || i.value === 1 && !Number.isInteger(_) ? `请输入 ${m.value.min}–${m.value.max} ${m.value.unit}${i.value === 1 ? "的整数年龄" : "范围内的数值"}` : "";
    }
    function P(_) {
      d.sex = _, r.value = "";
    }
    function y() {
      d[m.value.key] = "", r.value = "", i.value < 4 && i.value++;
    }
    function g() {
      if (r.value = $(), !r.value) {
        if (i.value < 4) {
          i.value++;
          return;
        }
        r.value = Et(d), r.value || u("complete", { ...d });
      }
    }
    function p() {
      Ve(() => v.value?.querySelector(".vb-step-input, .vb-choice-button, .vb-activity-choice")?.focus());
    }
    ye(i, () => {
      r.value = "", p();
    }), st(p);
    function w(_) {
      if (_.key === "Escape" && n.profile) {
        u("close");
        return;
      }
      if (_.key !== "Tab") return;
      const A = [...v.value.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")], j = A[0], L = A.at(-1);
      _.shiftKey && document.activeElement === j ? (_.preventDefault(), L.focus()) : !_.shiftKey && document.activeElement === L && (_.preventDefault(), j.focus());
    }
    return (_, A) => (l(), a("div", Sa, [
      e("section", {
        ref_key: "dialog",
        ref: v,
        class: "vb-wizard",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "vb-wizard-title",
        "aria-describedby": "vb-step-hint",
        onKeydown: w
      }, [
        e("div", Ia, [
          e("span", Ea, [
            M(V, { name: "leaf" })
          ]),
          A[10] || (A[10] = e("span", null, "建立你的营养档案", -1)),
          t.profile ? (l(), a("button", {
            key: 0,
            class: "vb-icon-button",
            "aria-label": "关闭档案编辑",
            onClick: A[0] || (A[0] = (j) => _.$emit("close"))
          }, [
            M(V, { name: "close" })
          ])) : k("", !0)
        ]),
        e("div", {
          class: "vb-wizard-progress",
          role: "progressbar",
          "aria-valuenow": i.value + 1,
          "aria-valuemin": "1",
          "aria-valuemax": "5",
          "aria-label": `档案设置，第 ${i.value + 1} 步，共 5 步`
        }, [
          (l(), a(F, null, q(5, (j) => e("span", {
            key: j,
            class: _e({ filled: j <= i.value + 1 })
          }, null, 2)), 64))
        ], 8, xa),
        e("form", {
          onSubmit: tt(g, ["prevent"])
        }, [
          e("div", ja, [
            e("span", Ua, "第 " + s(i.value + 1) + " 步 / 共 5 步", 1),
            e("h2", Da, s(m.value.title), 1),
            e("p", Na, s(m.value.hint), 1)
          ]),
          i.value === 0 ? (l(), a("fieldset", Ta, [
            e("legend", Pa, s(m.value.question), 1),
            (l(), a(F, null, q([["male", "男性"], ["female", "女性"]], ([j, L]) => e("button", {
              key: j,
              type: "button",
              class: _e(["vb-choice-button", { selected: d.sex === j }]),
              "aria-pressed": d.sex === j,
              onClick: (G) => P(j)
            }, [
              e("span", Oa, s(j === "male" ? "♂" : "♀"), 1),
              e("strong", null, s(L), 1),
              e("span", Ma, [
                d.sex === j ? (l(), be(V, {
                  key: 0,
                  name: "check",
                  size: 14
                })) : k("", !0)
              ])
            ], 10, Ra)), 64))
          ])) : i.value < 4 ? (l(), a("div", za, [
            e("label", Fa, s(m.value.question), 1),
            e("div", La, [
              oe((l(), a("input", {
                id: "vb-step-number",
                key: m.value.key,
                "onUpdate:modelValue": A[1] || (A[1] = (j) => d[m.value.key] = j),
                class: "vb-step-input",
                type: "number",
                inputmode: i.value === 1 ? "numeric" : "decimal",
                min: m.value.min,
                max: m.value.max,
                step: i.value === 1 ? 1 : 0.1,
                placeholder: m.value.placeholder,
                "aria-invalid": !!r.value,
                "aria-describedby": r.value ? "vb-step-error" : "vb-step-hint",
                onInput: A[2] || (A[2] = (j) => r.value = "")
              }, null, 40, Ba)), [
                [ke, d[m.value.key]]
              ]),
              e("span", null, s(m.value.unit), 1)
            ]),
            M(Aa, {
              modelValue: d[m.value.key],
              "onUpdate:modelValue": [
                A[3] || (A[3] = (j) => d[m.value.key] = j),
                A[4] || (A[4] = (j) => r.value = "")
              ],
              min: m.value.min,
              max: m.value.max,
              step: i.value === 1 ? 1 : 0.1,
              fallback: Number(m.value.placeholder),
              label: m.value.question,
              unit: m.value.unit
            }, null, 8, ["modelValue", "min", "max", "step", "fallback", "label", "unit"]),
            i.value === 1 && String(d.age) === "0" ? (l(), a("label", Va, [
              A[11] || (A[11] = R("月龄（可选，0–11个月）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": A[5] || (A[5] = (j) => d.ageMonths = j),
                type: "number",
                min: "0",
                max: "11",
                step: "1",
                placeholder: "未填时暂不匹配婴儿参考值"
              }, null, 512), [
                [ke, d.ageMonths]
              ])
            ])) : k("", !0),
            e("p", qa, s(m.value.min) + "–" + s(m.value.max) + " " + s(m.value.unit) + " · 可拖动刻度调节", 1)
          ])) : (l(), a("fieldset", Ga, [
            e("legend", Ja, s(m.value.question), 1),
            (l(!0), a(F, null, q(b(An), (j) => (l(), a("button", {
              key: j.key,
              type: "button",
              class: _e(["vb-activity-choice", { selected: d.activity === j.key }]),
              "aria-pressed": d.activity === j.key,
              onClick: (L) => d.activity = j.key
            }, [
              e("span", Wa, [
                M(V, {
                  name: j.icon
                }, null, 8, ["name"])
              ]),
              e("span", null, [
                e("strong", null, s(j.label), 1),
                e("small", null, s(j.detail), 1)
              ]),
              e("span", Ka, [
                d.activity === j.key ? (l(), a("i", Ya)) : k("", !0)
              ])
            ], 10, Ha))), 128))
          ])),
          i.value === 4 ? (l(), a("label", Xa, [
            A[13] || (A[13] = R("生理阶段（可选）", -1)),
            oe(e("select", {
              "onUpdate:modelValue": A[6] || (A[6] = (j) => d.physiologicalStage = j)
            }, [...A[12] || (A[12] = [
              e("option", { value: "general" }, "一般情况", -1),
              e("option", { value: "pregnant" }, "孕期", -1),
              e("option", { value: "lactating" }, "哺乳期", -1),
              e("option", { value: "special" }, "其他需专业评估的情况", -1)
            ])], 512), [
              [Oe, d.physiologicalStage]
            ]),
            A[14] || (A[14] = e("small", null, "特殊阶段暂停通用营养目标；记录和查询仍可使用。", -1))
          ])) : k("", !0),
          i.value < 4 ? (l(), a("div", Qa, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: y
            }, "跳过此项")
          ])) : k("", !0),
          e("p", Za, s(r.value), 1),
          e("div", es, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: i.value === 0 && !t.profile,
              onClick: A[7] || (A[7] = (j) => i.value > 0 ? i.value-- : _.$emit("close"))
            }, [
              M(V, {
                name: "back",
                size: 17
              }),
              R(s(i.value === 0 && t.profile ? "取消" : "上一步"), 1)
            ], 8, ts),
            e("button", ns, [
              R(s(i.value === 4 ? "保存我的身体档案" : "下一步"), 1),
              M(V, {
                name: "arrow",
                size: 17
              })
            ])
          ])
        ], 32),
        e("button", {
          type: "button",
          class: "vb-button vb-button-quiet vb-skip-all",
          onClick: A[8] || (A[8] = (j) => u("complete", { sex: "", age: "", height: "", weight: "", activity: "" }))
        }, "跳过整个档案，先体验网站"),
        e("p", ls, [
          A[15] || (A[15] = R("已有邮箱账号？ ", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: A[9] || (A[9] = (j) => u("login"))
          }, "登录")
        ]),
        e("p", as, [
          M(V, {
            name: "lock",
            size: 13
          }),
          A[16] || (A[16] = R("游客档案保存在本机；登录后可同步档案与饮食记录", -1))
        ])
      ], 544)
    ]));
  }
}, en = (t) => String(t?.name || "").split(" · ")[0].replace(/（[^）]*）/g, "").trim();
function Rn(t) {
  if (t?.__summary) return t.state || "";
  if (!t?.expanded) return t?.state || "";
  const o = String(t.source?.description || ""), n = [];
  return /\bRAW\b/.test(o) ? n.push("生") : /\bRSTD\b|ROASTED/.test(o) ? n.push("烤熟") : /\bBKD\b/.test(o) ? n.push("烘焙") : /FRIED/.test(o) ? n.push("煎炸") : /\bCKD\b|COOKED|\bBLD\b/.test(o) && n.push("熟"), /\bDRY MIX\b/.test(o) ? n.push("干混合料") : /\bDRIED\b|\bDRY\b/.test(o) && n.push("干制"), /\bCND\b/.test(o) && n.push("罐装"), /\bFRZ\b|FROZEN/.test(o) && n.push("冷冻"), /WO\/?\s*SALT|WITHOUT SALT/.test(o) ? n.push("无盐") : /\bW\/SALT\b|\bSALTED\b/.test(o) && n.push("加盐"), n.length ? n.join(" · ") : "具体品种与配方见数据来源";
}
const $l = [
  { name: "豆腐", match: /豆腐|tofu/i, items: [["usda-16427", "普通豆腐 · 硫酸钙凝固"], ["sr28-16126", "硬豆腐 · 硫酸钙与卤水凝固"], ["sr28-16127", "嫩豆腐 · 硫酸钙与卤水凝固"], ["sr28-16159", "特硬豆腐 · 卤水凝固"], ["sr28-16129", "油炸豆腐"]] },
  { name: "西兰花", match: /西兰花|broccoli/i, items: [["broccoli", "西兰花 · 生"], ["sr28-11091", "西兰花 · 水煮沥干，无盐"]] },
  { name: "胡萝卜", match: /胡萝卜|carrot/i, items: [["carrot", "胡萝卜 · 生"], ["sr28-11125", "胡萝卜 · 水煮沥干，无盐"]] },
  { name: "菠菜", match: /菠菜|spinach/i, items: [["spinach", "菠菜 · 生"], ["sr28-11458", "菠菜 · 水煮沥干，无盐"]] },
  { name: "番茄", match: /番茄|西红柿|tomato/i, items: [["tomato", "红番茄 · 生"], ["sr28-11530", "红番茄 · 熟"]] }
];
function os(t) {
  return ($l.find((n) => n.items.some(([u]) => u === t?.key) || [n.name, ...n.name === "番茄" ? ["西红柿"] : []].includes(t?.name))?.items || []).filter(([n]) => de[n]?.source).map(([n, u]) => ({ id: n, label: u }));
}
const is = Object.fromEntries($l.flatMap((t) => t.items)), _l = (t) => is[t] || "";
function rs(t) {
  return t?.image ? Promise.resolve({
    ...t.imageCredit,
    image: t.image,
    subject: t.name,
    imageCredit: t.imageCredit,
    imageLabel: "食物照片",
    imageNote: t.imageNote
  }) : Promise.resolve(null);
}
function Cl(t) {
  const o = U(null), n = U(!1), u = U(!1);
  let d = 0;
  async function i(r = !1) {
    const v = b(typeof t == "function" ? t() : t), c = ++d;
    if (o.value = null, u.value = !1, n.value = !!v && !v.image, !v) {
      n.value = !1;
      return;
    }
    try {
      o.value = await rs(v, { force: r }), u.value = !o.value;
    } catch {
      u.value = !0;
    } finally {
      c === d && (n.value = !1);
    }
  }
  return ye(() => {
    const r = b(typeof t == "function" ? t() : t);
    return [r?.key, r?.image];
  }, () => i(), { immediate: !0 }), { photo: o, loading: n, failed: u, retry: () => i(!0) };
}
function ct(t) {
  const o = typeof t == "string" ? t.trim() : "";
  return !o || /deepseek/i.test(o) ? "维衡 AI" : o;
}
const us = {
  class: "vb-food-estimate vb-glass",
  "aria-live": "polite"
}, ds = { key: 0 }, cs = { key: 1 }, vs = {
  key: 2,
  role: "status"
}, ms = { key: 3 }, bs = { class: "vb-portion-macros" }, ps = { key: 0 }, fs = {
  key: 4,
  class: "vb-feature-error",
  role: "alert"
}, gs = { class: "vb-estimate-adjust" }, ys = { class: "vb-field" }, hs = ["disabled"], ks = {
  __name: "FoodNutritionEstimate",
  props: { food: Object },
  emits: ["resolved"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = U(!1), i = U(""), r = U(null), v = U("");
    let c = 0;
    function m(g) {
      try {
        const w = JSON.parse(Te.getItem("weiheng.food-estimate." + g?.key) || "null");
        if (w?.estimate)
          return r.value = { ...w, cached: !0 }, v.value = w.recipe || "", u("resolved", r.value), !0;
      } catch {
      }
      const p = ul.estimates?.[g?.key];
      return p ? (r.value = { foodId: g.key, status: "complete", basisGrams: 100, valueType: "ai-estimate", cached: !0, model: p.model, generatedAt: p.generatedAt, estimate: { entryId: g.key, name: g.name, grams: 100, values: p.values, assumption: p.assumption } }, u("resolved", r.value), !0) : !1;
    }
    async function $() {
      const g = ++c, p = n.food?.key;
      d.value = !0, i.value = "", r.value = null, u("resolved", null);
      try {
        const w = await et("food-estimate", { foodId: p, recipe: v.value.trim() });
        if (g !== c) return;
        r.value = w;
        try {
          Te.setItem("weiheng.food-estimate." + p, JSON.stringify({ ...w, recipe: v.value }));
        } catch {
          i.value = "估算已返回，但本机缓存保存失败。";
        }
        u("resolved", w);
      } catch (w) {
        g === c && (i.value = w.message);
      } finally {
        g === c && (d.value = !1);
      }
    }
    ye(() => n.food?.key, () => {
      c++, v.value = "", i.value = "", d.value = !1, r.value = null, n.food && m(n.food);
    }, { immediate: !0 }), He(() => {
      c++;
    });
    const P = (g, p) => Wt(g, p), y = () => Object.values(r.value?.estimate?.values || {}).some((g) => g && typeof g.value != "number" && typeof g.low == "number" && typeof g.high == "number");
    return (g, p) => (l(), a("section", us, [
      e("h3", null, s(r.value ? "AI 估算参考" : "AI 营养估算"), 1),
      r.value?.estimate ? (l(), a("p", ds, [...p[1] || (p[1] = [
        e("strong", null, "每100克可食部 · AI单值参考，不是数据库值", -1)
      ])])) : (l(), a("p", cs, "只估算缺失的热量、蛋白质、碳水和脂肪；数据库已有的营养数值保持原样。")),
      d.value ? (l(), a("p", vs, "正在估算…")) : k("", !0),
      r.value?.estimate ? (l(), a("div", ms, [
        e("div", bs, [
          (l(!0), a(F, null, q(b(Ke).filter((w) => P(r.value.estimate.values[w.id], w.unit) !== null), (w) => (l(), a("div", {
            key: w.id
          }, [
            e("span", null, s(w.name), 1),
            e("strong", null, [
              R(s(P(r.value.estimate.values[w.id], w.unit)) + " ", 1),
              e("small", null, s(w.unit), 1)
            ])
          ]))), 128))
        ]),
        e("p", null, s(y() ? "旧估算范围按上下限中点换为单值参考；" : "") + s(r.value.estimate.assumption), 1),
        r.value.cached ? (l(), a("small", ps, "已保存的预估 · " + s(b(ct)(r.value.model || r.value.requestedModel)) + " · " + s(r.value.generatedAt) + " · 基准100克；不在查询时重新调用AI。", 1)) : k("", !0),
        p[2] || (p[2] = e("small", null, "按常见品种与做法给出单一参考值。实际配方、用油和份量会造成误差；维生素和矿物质仍显示未知。", -1))
      ])) : k("", !0),
      i.value ? (l(), a("p", fs, s(i.value), 1)) : k("", !0),
      e("details", gs, [
        e("summary", null, s(r.value ? "按实际做法调整估算" : "补充实际做法（可选）"), 1),
        e("label", ys, [
          p[3] || (p[3] = R("原料与做法", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": p[0] || (p[0] = (w) => v.value = w),
            maxlength: "800",
            rows: "2",
            placeholder: "例如：番茄、鸡蛋，用少量油炒；或注明酱料、糖、奶油等"
          }, null, 512), [
            [ke, v.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: d.value,
          onClick: $
        }, s(d.value ? "估算中…" : i.value ? "重试估算" : r.value ? "按补充内容重新估算" : "生成估算"), 9, hs)
      ])
    ]));
  }
};
function ws(t) {
  const o = String(t?.name || ""), n = String(t?.state || ""), u = (d, i) => ({ label: `${d} · 估算${i}克`, grams: i });
  return /米饭/.test(o) && !/生|干/.test(n) ? [u("小碗", 100), u("中碗", 150), u("大碗", 200)] : /鸡蛋/.test(o) && !/粉|液|鸭|鹅/.test(o) ? [u("1个去壳", 50)] : /香蕉/.test(o) ? [u("1根去皮", 100)] : /苹果/.test(o) ? [u("小个去核", 150), u("中个去核", 200)] : /牛奶|酸奶/.test(o) && !/粉|干酪|奶油/.test(o) ? [u("小杯（按重量）", 200), u("一份（按重量）", 250)] : [];
}
const $s = {
  key: 0,
  class: "vb-portion-presets"
}, _s = ["onClick"], Al = {
  __name: "PortionPicker",
  props: { food: Object },
  emits: ["choose"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = H(() => ws(n.food));
    return (i, r) => d.value.length ? (l(), a("div", $s, [
      r[0] || (r[0] = e("span", null, "份量参考", -1)),
      (l(!0), a(F, null, q(d.value, (v) => (l(), a("button", {
        key: v.label,
        class: "vb-button vb-button-quiet",
        type: "button",
        onClick: (c) => u("choose", v.grams)
      }, s(v.label), 9, _s))), 128)),
      r[1] || (r[1] = e("small", null, "界面估重示例，非标准量具；请按实际大小修改克数。杯按重量估计，不将毫升直接换算为克。", -1))
    ])) : k("", !0);
  }
}, Cs = ["src", "alt", "loading"], As = {
  key: 1,
  class: "vb-food-photo-placeholder"
}, On = /* @__PURE__ */ Object.assign({ inheritAttrs: !0 }, {
  __name: "FoodImage",
  props: { food: Object, photo: Object, loading: Boolean, failed: Boolean, label: { type: Boolean, default: !0 }, lazy: { type: Boolean, default: !0 } },
  emits: ["image-error"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = U(!1);
    return ye(() => n.photo?.image, () => d.value = !1), (i, r) => (l(), a("div", {
      class: _e(["vb-food-visual", { "is-unavailable": !t.photo?.image || d.value, "is-loading": t.loading }])
    }, [
      t.photo?.image && !d.value ? (l(), a("img", {
        key: 0,
        src: t.photo.image,
        alt: t.food?.imageAlt || t.food?.name,
        loading: t.lazy ? "lazy" : "eager",
        decoding: "async",
        onError: r[0] || (r[0] = (v) => {
          d.value = !0, u("image-error");
        })
      }, null, 40, Cs)) : (l(), a("div", As, [
        M(V, {
          name: "bowl",
          size: 35
        }),
        e("strong", null, s(b(_l)(t.food?.key) || String(t.food?.name || "").split(" · ")[0]), 1),
        e("small", null, s(t.loading ? "正在加载照片…" : "该营养样本暂无单独照片"), 1)
      ])),
      t.label && t.photo?.image && !d.value ? (l(), a("span", {
        key: 2,
        class: _e({ "is-generated": t.photo.imageCredit?.generated, "is-online": t.photo.onlineCandidate })
      }, s(t.photo.imageLabel || "食物照片"), 3)) : k("", !0)
    ], 2));
  }
}), Ss = { class: "vb-food-detail-top" }, Is = { class: "vb-eyebrow" }, Es = { class: "vb-food-state" }, xs = { class: "vb-pill" }, js = {
  key: 0,
  class: "vb-field"
}, Us = ["value"], Ds = ["value"], Ns = {
  key: 0,
  class: "vb-intake-more"
}, Ts = {
  key: 1,
  class: "vb-feature-error"
}, Ps = { class: "vb-portion-controls" }, Rs = ["max"], Os = ["value"], Ms = { class: "vb-portion-macros" }, zs = { key: 0 }, Fs = { key: 0 }, Ls = ["disabled"], Bs = { class: "vb-food-all-nutrients" }, Vs = { class: "vb-nutrient-table" }, qs = { class: "vb-nutrient-table-head" }, Gs = { key: 0 }, Js = ["href"], Hs = { key: 1 }, Ws = { key: 2 }, Ks = ["href"], Ys = ["href"], Xs = {
  __name: "FoodDetailModal",
  props: { foodId: String },
  emits: ["close", "add"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = U(n.foodId), i = U(100), r = U(Ue()), v = U("unspecified"), c = U(null);
    ye(() => n.foodId, (le) => {
      d.value = le;
    }), ye(d, () => {
      c.value = null;
    });
    const m = H(() => de[d.value]), $ = U("");
    async function P() {
      const le = d.value;
      $.value = "";
      try {
        await We(le);
      } catch (z) {
        d.value === le && ($.value = z.message);
      }
    }
    ye(d, P, { immediate: !0 });
    const y = H(() => os(de[n.foodId])), g = H(() => Ke.some((le) => typeof m.value?.nutrients?.[le.id] != "number")), p = H(() => m.value?.__summary ? null : Zt(m.value, g.value ? c.value : null)), w = H(() => Ht([{ foodId: m.value.key, grams: Number(i.value), nutritionSnapshot: p.value }]).totals), _ = H(() => !m.value?.__summary && Number(i.value) >= 0.1 && Number(i.value) <= 5e3 && r.value && r.value <= Ue()), { photo: A, loading: j, failed: L } = Cl(() => m.value), G = H(() => m.value?.imageCredit || A.value?.imageCredit || A.value);
    function J() {
      _.value && u("add", { foodId: m.value.key, grams: Number(i.value), date: r.value, meal: v.value, nutritionSnapshot: p.value });
    }
    return (le, z) => m.value ? (l(), be(lt, {
      key: 0,
      title: "食物详情",
      wide: "",
      onClose: z[6] || (z[6] = (K) => le.$emit("close"))
    }, {
      default: nt(() => [
        e("div", Ss, [
          e("figure", null, [
            M(On, {
              food: m.value,
              photo: b(A),
              loading: b(j),
              failed: b(L),
              label: !1,
              lazy: !1,
              class: "vb-food-detail-image"
            }, null, 8, ["food", "photo", "loading", "failed"])
          ]),
          e("div", null, [
            e("p", Is, s(m.value.categoryName), 1),
            e("h1", null, s(b(_l)(m.value.key) || b(en)(m.value)), 1),
            e("p", Es, s(b(Rn)(m.value)), 1),
            e("span", xs, s(m.value.source ? "数据库" : c.value ? "AI估算" : "数据不完整"), 1),
            y.value.length ? (l(), a("label", js, [
              z[7] || (z[7] = R("选择营养样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": z[0] || (z[0] = (K) => d.value = K),
                "aria-label": "选择营养样本"
              }, [
                y.value.some((K) => K.id === n.foodId) ? k("", !0) : (l(), a("option", {
                  key: 0,
                  value: n.foodId
                }, "当前食物 · " + s(b(de)[n.foodId]?.source ? "数据库" : "通用估算"), 9, Us)),
                (l(!0), a(F, null, q(y.value, (K) => (l(), a("option", {
                  key: K.id,
                  value: K.id
                }, s(K.label), 9, Ds))), 128))
              ], 512), [
                [Oe, d.value]
              ]),
              z[8] || (z[8] = e("small", null, "按实际品种和做法选择，不同样本分别计算。", -1))
            ])) : k("", !0)
          ])
        ]),
        g.value && !m.value.__summary ? (l(), a("details", Ns, [
          z[9] || (z[9] = e("summary", null, "查看估算依据与调整", -1)),
          M(ks, {
            food: m.value,
            onResolved: z[1] || (z[1] = (K) => c.value = K)
          }, null, 8, ["food"])
        ])) : k("", !0),
        $.value ? (l(), a("p", Ts, [
          R(s($.value) + " ", 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: P
          }, "重试")
        ])) : k("", !0),
        e("form", {
          class: "vb-food-portion-form",
          onSubmit: tt(J, ["prevent"])
        }, [
          M(Al, {
            food: m.value,
            onChoose: z[2] || (z[2] = (K) => i.value = K)
          }, null, 8, ["food"]),
          e("div", Ps, [
            e("label", null, [
              z[10] || (z[10] = R("可食部重量", -1)),
              oe(e("input", {
                "onUpdate:modelValue": z[3] || (z[3] = (K) => i.value = K),
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                "aria-label": "实际食用克数"
              }, null, 512), [
                [ke, i.value]
              ]),
              z[11] || (z[11] = e("small", null, "克", -1))
            ]),
            e("label", null, [
              z[12] || (z[12] = R("记录日期", -1)),
              oe(e("input", {
                "onUpdate:modelValue": z[4] || (z[4] = (K) => r.value = K),
                type: "date",
                max: b(Ue)(),
                required: ""
              }, null, 8, Rs), [
                [ke, r.value]
              ])
            ]),
            e("label", null, [
              z[13] || (z[13] = R("餐次", -1)),
              oe(e("select", {
                "onUpdate:modelValue": z[5] || (z[5] = (K) => v.value = K)
              }, [
                (l(!0), a(F, null, q(b(Ft), ([K, ge]) => (l(), a("option", {
                  key: K,
                  value: K
                }, s(ge), 9, Os))), 128))
              ], 512), [
                [Oe, v.value]
              ])
            ])
          ]),
          e("div", Ms, [
            (l(!0), a(F, null, q(b(Ke), (K) => (l(), a("div", {
              key: K.id
            }, [
              e("span", null, s(K.id === "carbs" ? "碳水" : K.name), 1),
              e("strong", null, [
                R(s(b(Gn)(w.value[K.id])) + " ", 1),
                w.value[K.id].value != null || w.value[K.id].range ? (l(), a("small", zs, s(K.unit), 1)) : k("", !0)
              ]),
              w.value[K.id].range ? (l(), a("small", Fs, "AI估算")) : k("", !0)
            ]))), 128))
          ]),
          e("button", {
            class: "vb-button vb-button-primary",
            type: "submit",
            disabled: !_.value
          }, [
            M(V, {
              name: "plus",
              size: 16
            }),
            z[14] || (z[14] = R("添加记录", -1))
          ], 8, Ls),
          z[15] || (z[15] = e("small", { class: "vb-data-note" }, "加入本次选择，实际吃过后保存当天记录。", -1))
        ], 32),
        e("details", Bs, [
          z[20] || (z[20] = e("summary", null, "查看完整营养与依据", -1)),
          z[21] || (z[21] = e("p", null, "每100克可食部；未知值不按0计算。AI单值为参考估算，不是实测值；旧估算范围按上下限中点换算。", -1)),
          e("div", Vs, [
            e("div", qs, [
              z[16] || (z[16] = e("span", null, "营养指标", -1)),
              z[17] || (z[17] = e("span", null, "每100克数据库值", -1)),
              e("span", null, "本份 " + s(i.value) + " 克", 1)
            ]),
            (l(!0), a(F, null, q(b(Gl), (K) => (l(), a("div", {
              key: K.id
            }, [
              e("span", null, s(K.name), 1),
              e("span", null, s(b(Ze)(m.value.nutrients[K.id])) + " " + s(m.value.nutrients[K.id] != null ? K.unit : ""), 1),
              e("span", null, s(b(Gn)(w.value[K.id])) + " " + s(w.value[K.id].value != null || w.value[K.id].range ? K.unit : "") + s(w.value[K.id].range ? " · AI估算" : ""), 1)
            ]))), 128))
          ]),
          e("p", null, "完整样本：" + s(m.value.name), 1),
          m.value.source ? (l(), a("p", Gs, [
            e("a", {
              href: m.value.source.url,
              target: "_blank",
              rel: "noopener"
            }, s(m.value.source.name), 9, Js),
            R(" · " + s(m.value.source.id) + " · " + s(m.value.source.license), 1),
            z[18] || (z[18] = e("br", null, null, -1)),
            R(s(m.value.source.description), 1)
          ])) : (l(), a("p", Hs, "当前食物无可靠配方成分表；仅显示已保存的AI宏量营养估算，其余未知。")),
          z[22] || (z[22] = e("p", null, "碳水为差减法，维A采用RAE，叶酸采用DFE；不同口径不直接换算。", -1)),
          G.value ? (l(), a("p", Ws, [
            z[19] || (z[19] = R("图片：", -1)),
            e("a", {
              href: G.value.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, s(G.value.title), 9, Ks),
            R(" / " + s(G.value.author) + " · ", 1),
            e("a", {
              href: G.value.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, s(G.value.license), 9, Ys),
            R(" · " + s(G.value.modifications), 1)
          ])) : k("", !0)
        ])
      ]),
      _: 1
    })) : k("", !0);
  }
}, Qs = { class: "vb-report-heading" }, Zs = { class: "vb-small-label" }, eo = { class: "vb-pill" }, to = {
  key: 0,
  class: "vb-data-note"
}, no = { key: 1 }, lo = ["disabled"], ao = {
  key: 2,
  class: "vb-inline-warning"
}, so = {
  key: 3,
  class: "vb-inline-warning"
}, oo = { key: 4 }, io = {
  key: 5,
  class: "vb-ai-progress vb-report-progress",
  role: "status"
}, ro = {
  key: 6,
  class: "vb-report-error",
  role: "alert"
}, uo = ["disabled"], co = {
  key: 7,
  class: "vb-feature-error"
}, vo = {
  key: 0,
  class: "vb-report-estimation",
  "aria-live": "polite"
}, mo = { class: "vb-report-estimation-heading" }, bo = { class: "vb-pill" }, po = {
  key: 0,
  class: "vb-report-estimation-list"
}, fo = { class: "vb-report-estimation-values" }, go = {
  key: 1,
  class: "vb-intake-more"
}, yo = { class: "vb-report-comparison" }, ho = { key: 0 }, ko = { key: 1 }, wo = { key: 2 }, $o = { key: 3 }, _o = { key: 4 }, Co = { key: 5 }, Ao = { key: 6 }, So = { key: 7 }, Io = {
  key: 9,
  class: "vb-report-content"
}, Eo = { class: "vb-report-summary" }, xo = { class: "vb-inline-warning" }, jo = {
  key: 10,
  class: "vb-intake-more"
}, Uo = { class: "vb-report-meta" }, Do = { key: 0 }, No = {
  __name: "AiReportModal",
  props: { report: Object, record: Object, stale: Boolean, error: String, date: String },
  emits: ["close", "retry", "record"],
  setup(t) {
    const o = t, n = H(() => o.report?.calculation?.targets || il(o.report?.snapshot?.profile)), u = H(() => {
      const y = o.report?.snapshot, g = o.report?.calculation?.estimation?.foods || [];
      if (!y || !g.length) return y?.intake;
      const p = In(y.entries || [], g, { model: o.report?.model, generatedAt: o.report?.generatedAt });
      return Ht(p);
    }), d = [
      ["overview", "摄入概况"],
      ["targetComparison", "与目标的关系"],
      ["foodMix", "食物搭配"],
      ["attention", "值得关注"],
      ["suggestions", "下一餐可以这样调整"]
    ], i = (y) => y ? new Date(y).toLocaleString("zh-CN", { hour12: !1 }) : "", r = H(() => (o.report?.snapshot?.entries || []).flatMap((y) => {
      const g = y.referenceConfirmed === !1 ? null : de[y.foodId], p = Ke.filter((w) => {
        const _ = Sn(y, g, w.id);
        return typeof _.value != "number" && !_.range;
      }).map((w) => w.id);
      return p.length ? [{ name: y.name, grams: y.grams, missing: p }] : [];
    })), v = H(() => o.report?.calculation?.estimation?.missingFoodCount ?? r.value.length), c = H(() => o.report?.calculation?.estimation?.foods || []), m = (y) => (y > 0 ? "+" : y < 0 ? "−" : "") + Ze(Math.abs(y)), $ = (y) => m(Jl(y)), P = (y) => `${Object.values(y?.values || {}).some((p) => p && typeof p.value != "number" && typeof p.low == "number" && typeof p.high == "number") ? "旧估算范围按上下限中点换为单值参考；" : ""}${y?.assumption || ""}`;
    return (y, g) => (l(), be(lt, {
      title: "AI 营养分析",
      wide: "",
      onClose: g[5] || (g[5] = (p) => y.$emit("close"))
    }, {
      default: nt(() => [
        e("div", Qs, [
          e("div", null, [
            e("span", Zs, s(t.report?.date || t.record?.date || t.date), 1),
            g[6] || (g[6] = e("h3", null, "读懂这一天的饮食", -1))
          ]),
          e("span", eo, s(t.report?.status === "complete" ? "分析完成" : t.report?.status === "pending" ? "分析中" : ["failed", "interrupted"].includes(t.report?.status) || t.error ? "未完成" : t.record ? "尚未生成" : "无饮食记录"), 1)
        ]),
        t.record ? (l(), a("p", to, "饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。")) : k("", !0),
        t.record && !t.report && !t.error ? (l(), a("section", no, [
          g[7] || (g[7] = e("p", null, "分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: g[0] || (g[0] = (p) => y.$emit("retry"))
          }, "开始AI分析", 8, lo)
        ])) : k("", !0),
        t.stale && t.record && t.report?.status === "complete" ? (l(), a("p", ao, [
          g[8] || (g[8] = R("记录已更新，当前结果对应旧记录。", -1)),
          t.report?.status !== "pending" ? (l(), a("button", {
            key: 0,
            class: "vb-text-button",
            onClick: g[1] || (g[1] = (p) => y.$emit("retry"))
          }, "重新分析")) : k("", !0)
        ])) : k("", !0),
        !t.record && t.report ? (l(), a("p", so, "当前没有对应的饮食记录，仍可查看已保存的报告快照。")) : t.record ? k("", !0) : (l(), a("section", oo, [
          g[9] || (g[9] = e("h3", null, "所选日期还没有饮食记录", -1)),
          g[10] || (g[10] = e("p", null, "先保存一餐，再生成这一天的报告。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: g[2] || (g[2] = (p) => y.$emit("record"))
          }, "去记录饮食")
        ])),
        t.report?.status === "pending" ? (l(), a("div", io, [
          g[12] || (g[12] = e("span", { class: "vb-loading-ring" }, null, -1)),
          e("div", null, [
            g[11] || (g[11] = e("strong", null, "正在分析饮食搭配与营养目标…", -1)),
            e("small", null, s(v.value ? "同时自动估算 " + v.value + " 项食物的缺失指标。" : "程序已计算营养汇总，维衡 AI 正在生成解释与建议。"), 1)
          ])
        ])) : k("", !0),
        t.error || ["failed", "interrupted"].includes(t.report?.status) ? (l(), a("div", ro, [
          e("h3", null, s(t.report?.status === "interrupted" ? "AI 分析已中断" : "AI 分析生成失败"), 1),
          e("p", null, s(t.error || t.report.error), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: g[3] || (g[3] = (p) => y.$emit("retry"))
          }, "重新分析", 8, uo)
        ])) : k("", !0),
        t.report?.persistenceFailed ? (l(), a("p", co, "报告暂时未写入浏览器数据库，请保留此页并检查存储权限。")) : k("", !0),
        t.report?.snapshot ? (l(), a(F, { key: 8 }, [
          g[16] || (g[16] = e("h3", { class: "vb-report-section-title" }, "今日摄入汇总", -1)),
          M(Un, {
            summary: u.value || t.report.snapshot.intake,
            targets: n.value,
            estimating: t.report.status === "pending",
            details: ""
          }, null, 8, ["summary", "targets", "estimating"]),
          v.value ? (l(), a("section", vo, [
            e("div", mo, [
              e("div", null, [
                e("h3", null, s(v.value === 1 ? "有 1 项食物缺少部分营养数据" : `有多项食物缺少部分营养数据（${v.value} 项）`), 1),
                g[13] || (g[13] = e("p", null, "缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。", -1))
              ]),
              e("span", bo, s(t.report?.status === "pending" ? "正在估算" : "AI 参考估算"), 1)
            ]),
            g[14] || (g[14] = e("p", { class: "vb-data-note" }, "缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。", -1)),
            c.value.length ? (l(), a("ul", po, [
              (l(!0), a(F, null, q(c.value, (p) => (l(), a("li", {
                key: p.entryId
              }, [
                e("div", null, [
                  e("strong", null, s(p.name) + " · " + s(b(Ze)(p.grams)) + " 克", 1),
                  e("small", null, s(P(p)), 1)
                ]),
                e("div", fo, [
                  (l(!0), a(F, null, q(b(Ke).filter((w) => b(Wt)(p.values[w.id], w.unit) !== null), (w) => (l(), a("span", {
                    key: w.id
                  }, s(w.id === "carbs" ? "碳水" : w.name) + " " + s(b(Ze)(b(Wt)(p.values[w.id], w.unit))) + " " + s(w.unit), 1))), 128))
                ])
              ]))), 128))
            ])) : k("", !0)
          ])) : k("", !0),
          t.report.calculation?.comparison ? (l(), a("details", go, [
            g[15] || (g[15] = e("summary", null, "查看与需求参考的比较", -1)),
            e("div", yo, [
              (l(!0), a(F, null, q(t.report.calculation.comparison, (p) => (l(), a("div", {
                key: p.id
              }, [
                e("span", null, s(p.id === "carbs" ? "碳水" : p.name), 1),
                p.estimatedRange?.delta ? (l(), a("strong", ho, " AI 估算参考差值：" + s($(p.estimatedRange.delta)) + " " + s(p.unit), 1)) : p.delta !== null ? (l(), a("strong", ko, s(p.delta > 0 ? "+" : "") + s(b(Ze)(p.delta)) + " " + s(p.unit), 1)) : (l(), a("strong", wo, s(p.estimatedRange || p.complete && p.target === null ? "缺少个人目标，无法计算差值" : "AI 估算尚未完成"), 1)),
                p.estimatedRange?.delta ? (l(), a("small", $o, "按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。")) : p.estimatedRange && !p.estimatedRange.delta ? (l(), a("small", _o, "含AI单值估算，暂无适用个人目标。")) : p.delta !== null ? (l(), a("small", Co, "记录合计减去全天目标，记录未必覆盖全天。")) : p.complete && p.target === null ? (l(), a("small", Ao, "请完善个人营养档案后再查看与目标的差值。")) : (l(), a("small", So, "数据不完整，暂不比较。"))
              ]))), 128))
            ])
          ])) : k("", !0)
        ], 64)) : k("", !0),
        t.report?.result ? (l(), a("div", Io, [
          g[17] || (g[17] = e("span", { class: "vb-small-label" }, "AI 解释与建议", -1)),
          e("p", Eo, s(t.report.result.summary), 1),
          (l(), a(F, null, q(d, ([p, w]) => e("section", { key: p }, [
            t.report.result[p]?.length ? (l(), a(F, { key: 0 }, [
              e("h3", null, s(w), 1),
              e("ul", null, [
                (l(!0), a(F, null, q(t.report.result[p], (_, A) => (l(), a("li", { key: A }, s(_), 1))), 128))
              ])
            ], 64)) : k("", !0)
          ])), 64)),
          e("p", xo, "分析范围：" + s(t.report.result.scope || "仅针对已记录的食物，不能代替身体检测或专业诊疗。"), 1)
        ])) : k("", !0),
        t.report ? (l(), a("details", jo, [
          g[18] || (g[18] = e("summary", null, "查看分析信息", -1)),
          e("div", Uo, [
            e("span", null, "生成时间：" + s(i(t.report.generatedAt) || "尚未生成"), 1),
            t.report.model ? (l(), a("span", Do, "由 " + s(b(ct)(t.report.model)) + " 生成", 1)) : k("", !0),
            e("span", null, "数据版本：" + s(t.report.dataVersion), 1),
            e("span", null, "食物库：" + s(t.report.snapshot?.intake?.dataVersion), 1),
            e("small", null, s(b(dl)), 1)
          ])
        ])) : k("", !0),
        t.report?.status === "complete" && t.record ? (l(), a("button", {
          key: 11,
          type: "button",
          class: "vb-button vb-button-quiet",
          onClick: g[4] || (g[4] = (p) => y.$emit("retry"))
        }, s(t.stale ? "用最新记录重新分析" : "重新分析这一天"), 1)) : k("", !0)
      ]),
      _: 1
    }));
  }
}, To = { class: "vb-credit-hint" }, Po = /* @__PURE__ */ ot({
  __name: "CreditCostHint",
  props: {
    kind: {}
  },
  setup(t) {
    const o = t, n = Cn("openMembership"), u = H(() => Re(o.kind));
    return (d, i) => (l(), a("span", To, [
      e("span", null, "当前积分 " + s(b(Pe)?.balance ?? "—") + " · 本次消耗 " + s(b(Qe)[t.kind]), 1),
      u.value && b(n) ? (l(), a("button", {
        key: 0,
        class: "vb-text-button",
        type: "button",
        onClick: i[0] || (i[0] = //@ts-ignore
        (...r) => b(n) && b(n)(...r))
      }, "积分不足，" + s(b(Pe)?.todayClaimable ? "去领取" : "查看会员"), 1)) : k("", !0)
    ]));
  }
}), Mn = /* @__PURE__ */ Ye(Po, [["__scopeId", "data-v-432a48e1"]]);
function wn(t) {
  const o = String(t || "");
  return /^(?:好的[，,\s]*)?pdf(?:格式)?[。.!！]?$/i.test(o.trim()) ? "pdf" : /^(?:好的[，,\s]*)?(?:word|docx)(?:格式)?[。.!！]?$/i.test(o.trim()) ? "docx" : !/(生成|导出|下载|保存|制作|整理|做成|转换|转成|给我|发我|用|格式|create|generate|export|download|save|make|convert)/i.test(o) || /^(什么是|如何|怎么|为什么|what\b|how\b|why\b)/i.test(o.trim()) ? null : [["pdf", /pdf/i], ["docx", /word|docx|\.doc\b/i], ["png", /png|长图|图片文档|图片格式|(?:导出|保存).{0,8}图片/i]].map(([u, d]) => ({ format: u, index: o.search(d) })).filter((u) => u.index >= 0).sort((u, d) => u.index - d.index)[0]?.format || null;
}
function Ro(t) {
  const o = String(t || "").trim(), n = /^\s*#{1,6}\s+\S/m.exec(o);
  if (!n || !n.index) return o;
  const u = o.slice(0, n.index), d = u.split(`
`).map((v) => v.trim()).filter((v) => v && !/^[-*_]{3,}$/.test(v)), i = /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i, r = /(身高|体重|年龄|孕期|哺乳|过敏|疾病|营养|能量|热量|kcal|蛋白|用药)/i;
  return i.test(u) && d.every((v) => /(PDF|Word|文件|附件|导出|下载|复制|格式)/i.test(v) && !r.test(v)) ? o.slice(n.index).trim() : o;
}
function vn(t) {
  const o = String(t || "").trim();
  return o.length < 400 && !/^\s*(?:#{1,6}\s|\|)/m.test(o) && /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i.test(o);
}
function Oo(t) {
  try {
    const o = new URL(t.trim());
    return ["https:", "http:"].includes(o.protocol) ? o.href : null;
  } catch {
    return null;
  }
}
function $t(t) {
  const o = [], n = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let u = 0, d;
  for (; d = n.exec(t); ) {
    if (d.index > u && o.push(t.slice(u, d.index)), d[1] !== void 0) {
      const i = Oo(d[2]);
      o.push(i ? Ie("a", { href: i, target: "_blank", rel: "noopener noreferrer" }, d[1]) : d[0]);
    } else d[3] !== void 0 ? o.push(Ie("strong", null, d[3])) : o.push(Ie("code", null, d[4]));
    u = n.lastIndex;
  }
  return u < t.length && o.push(t.slice(u)), o;
}
function Kn(t) {
  return t.trim().replace(/^\||\|$/g, "").split("|").map((o) => o.trim());
}
function Yn(t) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(t);
}
function Mo(t) {
  const o = String(t || "").replace(/\r\n?/g, `
`).split(`
`), n = [];
  for (let u = 0; u < o.length; ) {
    const d = o[u];
    if (!d.trim()) {
      u++;
      continue;
    }
    const i = d.match(/^\s*(```|~~~)([^`]*)$/);
    if (i) {
      const m = [], $ = i[2].trim().replace(/[^a-z0-9_-]/gi, "").slice(0, 30);
      for (u++; u < o.length && !o[u].trimStart().startsWith(i[1]); ) m.push(o[u++]);
      u < o.length && u++, n.push(Ie("pre", null, Ie("code", { class: $ ? `language-${$}` : void 0 }, m.join(`
`))));
      continue;
    }
    const r = d.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
    if (r) {
      n.push(Ie(`h${r[1].length}`, null, $t(r[2]))), u++;
      continue;
    }
    if (u + 1 < o.length && d.includes("|") && Yn(o[u + 1])) {
      const m = Kn(d), $ = [];
      for (u += 2; u < o.length && o[u].trim() && o[u].includes("|"); ) $.push(Kn(o[u++]));
      n.push(Ie("div", { class: "vb-markdown-table-wrap" }, Ie("table", null, [
        Ie("thead", null, Ie("tr", null, m.map((P) => Ie("th", null, $t(P))))),
        Ie("tbody", null, $.map((P) => Ie("tr", null, m.map((y, g) => Ie("td", null, $t(P[g] || ""))))))
      ])));
      continue;
    }
    const v = d.match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
    if (v) {
      const m = !!v[2], $ = [];
      for (; u < o.length; ) {
        const P = o[u].match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
        if (!P || !!P[2] !== m) break;
        $.push(Ie("li", null, $t(P[3]))), u++;
      }
      n.push(Ie(m ? "ol" : "ul", null, $));
      continue;
    }
    const c = [d];
    for (u++; u < o.length && o[u].trim() && !/^\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|```|~~~)/.test(o[u]) && !(u + 1 < o.length && o[u].includes("|") && Yn(o[u + 1])); ) c.push(o[u++]);
    n.push(Ie("p", null, $t(c.join(`
`))));
  }
  return n;
}
const Jt = ot({
  name: "SafeMarkdown",
  props: { content: { type: String, default: "" } },
  setup(t) {
    return () => Ie("div", { class: "vb-safe-markdown" }, Mo(t.content));
  }
}), zo = ["aria-busy"], Fo = {
  class: "vb-chat-export-options",
  "aria-label": "下载计划"
}, Lo = ["href", "download", "title"], Bo = ["disabled", "onClick"], Vo = {
  key: 0,
  role: "status"
}, qo = {
  key: 1,
  role: "alert"
}, Go = { key: 2 }, Jo = {
  __name: "ChatMessageExport",
  props: { content: { type: String, required: !0 }, question: { type: String, default: "" }, auto: Boolean },
  emits: ["retry"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = U({}), i = U(""), r = U(""), v = U("");
    let c = 0, m = !1, $ = !1;
    const P = H(() => wn(n.question)), y = H(() => i.value || P.value || "pdf"), g = H(() => ({ pdf: "PDF", docx: "Word", png: "图片" })[y.value]), p = H(() => d.value[y.value]), w = H(() => Ro(n.content));
    function _() {
      for (const L of Object.values(d.value)) setTimeout(() => URL.revokeObjectURL(L.url), 3e4);
      d.value = {};
    }
    async function A(L = y.value) {
      if (r.value || d.value[L]) {
        d.value[L] && (i.value = L);
        return;
      }
      const G = c, J = w.value, le = n.question;
      i.value = L, r.value = L, v.value = "";
      try {
        if (P.value && vn(J)) throw new Error("尚未生成文档正文，请重新生成。");
        const { createChatExport: z, preparedChatDownload: K } = await import("./chatExport-BCM5BWUu.js");
        if (G !== c) return;
        const ge = await z(L, J, { question: le });
        if (G !== c) return;
        d.value = { ...d.value, [L]: K(ge) };
      } catch (z) {
        G === c && (v.value = z instanceof Error ? z.message : "文件生成失败，请重试。");
      } finally {
        G === c && (r.value = "");
      }
    }
    function j() {
      !m || !n.auto || !P.value || $ || r.value || d.value[P.value] || v.value || ($ = !0, requestAnimationFrame(() => setTimeout(() => {
        $ = !1, m && n.auto && P.value && A(P.value);
      }, 0)));
    }
    return ye(() => [n.content, n.question], () => {
      c++, _(), i.value = "", r.value = "", v.value = "", j();
    }), ye(() => n.auto, j), st(() => {
      m = !0, j();
    }), He(() => {
      m = !1, c++, _();
    }), (L, G) => P.value ? (l(), a("div", {
      key: 0,
      class: "vb-chat-document",
      "aria-label": "计划正文与下载",
      "aria-busy": !!r.value
    }, [
      M(b(Jt), {
        class: "vb-chat-document-body",
        content: w.value
      }, null, 8, ["content"]),
      e("div", Fo, [
        (l(), a(F, null, q([["pdf", "PDF"], ["docx", "Word"], ["png", "长图"]], ([J, le]) => (l(), a(F, { key: J }, [
          d.value[J] ? (l(), a("a", {
            key: 0,
            href: d.value[J].url,
            download: d.value[J].filename,
            title: d.value[J].filename
          }, s(J === "png" ? "保存长图" : "下载 " + le), 9, Lo)) : (l(), a("button", {
            key: 1,
            type: "button",
            disabled: !!r.value,
            onClick: (z) => A(J)
          }, s(r.value === J ? "正在生成…" : "生成 " + le), 9, Bo))
        ], 64))), 64))
      ]),
      p.value ? (l(), a("small", Vo, s(g.value) + " 文件已生成", 1)) : k("", !0),
      v.value ? (l(), a("div", qo, [
        e("p", null, s(v.value), 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: G[0] || (G[0] = (J) => b(vn)(w.value) ? u("retry") : A())
        }, s(b(vn)(w.value) ? "重新生成正文" : "重试生成文件"), 1)
      ])) : k("", !0),
      p.value?.pageCount ? (l(), a("small", Go, "内容较长，" + s(p.value.pageCount) + " 张图片已打包为 ZIP。", 1)) : k("", !0)
    ], 8, zo)) : k("", !0);
  }
}, Ho = /* @__PURE__ */ Ye(Jo, [["__scopeId", "data-v-3fcab6f8"]]);
function Wo({ viewport: t, isActive: o = () => !0, onChange: n = () => {
}, threshold: u = 64 }) {
  let d = !0;
  const i = () => o() && t() && t().clientHeight > 0, r = ($) => Math.max(0, $.scrollHeight - $.clientHeight - $.scrollTop);
  function v() {
    const $ = t();
    n(!!(i() && r($) > u));
  }
  function c($ = !1) {
    if ($ && (d = !0), !i()) {
      n(!1);
      return;
    }
    const P = t();
    d && (P.scrollTop = Math.max(0, P.scrollHeight - P.clientHeight)), v();
  }
  function m() {
    i() && (d = r(t()) <= u, v());
  }
  return { layout: c, onScroll: m, jump: () => c(!0) };
}
function Ko({ viewport: t, content: o, active: n, thread: u, messages: d }) {
  const i = U(!1), r = Wo({ viewport: () => t.value, isActive: () => n.value, onChange: (w) => i.value = w });
  let v = !1, c = !1, m = !1, $, P;
  function y(w = !1) {
    m = m || w, !(!v || c) && (c = !0, Ve(() => {
      if (!v) {
        c = !1;
        return;
      }
      $ = requestAnimationFrame(() => {
        if ($ = void 0, c = !1, !v) return;
        const _ = m;
        m = !1, r.layout(_);
      });
    }));
  }
  function g() {
    P?.disconnect(), t.value && P?.observe(t.value), o.value && P?.observe(o.value), y();
  }
  const p = () => y();
  return ye(d, () => y(), { deep: !0, flush: "post" }), ye([u, n], () => y(!0), { flush: "post" }), ye([t, o], g, { flush: "post" }), st(() => {
    v = !0, typeof ResizeObserver < "u" && (P = new ResizeObserver(p)), g(), window.addEventListener("resize", p), y(!0);
  }), He(() => {
    v = !1, P?.disconnect(), $ !== void 0 && cancelAnimationFrame($), window.removeEventListener("resize", p);
  }), { showJump: i, onScroll: r.onScroll, onContentLoad: p, jumpToLatest: () => y(!0) };
}
function Yo(t, o, n) {
  return t.push({ id: o, role: "assistant", content: "", status: "sending", createdAt: n }), t[t.length - 1];
}
function Xn(t, o = {}, n = []) {
  const u = new Set(n), d = {};
  for (const i of new Set((t.threads || []).map((r) => r.date))) {
    const r = (t.threads || []).filter(($) => $.date === i).sort(($, P) => String(P.createdAt || "").localeCompare(String($.createdAt || ""))), v = r.find(($) => $.id === o[i]), c = r.find(($) => $.id === t.activeByDate?.[i]), m = v && (v.messages?.length || u.has(v.id)) ? v : c?.messages?.length ? c : r.find(($) => $.messages?.length) || v || c || r[0];
    m && (d[i] = m.id);
  }
  return d;
}
const Xo = 24e3, Qn = 220;
function Qo(t, o) {
  const n = Date.parse(t || o || "");
  return Number.isFinite(n) ? n : 0;
}
function Zn(t) {
  const o = String(t || "").trim();
  return o.length > Qn ? `${o.slice(0, Qn)}…` : o;
}
function Zo(t, o, n = !0) {
  if (!n || !Array.isArray(t)) return "";
  const u = [];
  for (const r of t) {
    if (!r || r.id === o || !Array.isArray(r.messages)) continue;
    const v = r.messages;
    for (let c = 0; c < v.length - 1; c++) {
      const m = v[c], $ = v[c + 1];
      if (m?.role !== "user" || $?.role !== "assistant" || m.status !== "complete" || $.status !== "complete" || m.attachments?.length || $.attachments?.length) continue;
      const P = Zn(m.content), y = Zn($.content);
      !P || !y || (u.push({
        date: typeof r.date == "string" ? r.date : "",
        time: Qo(m.createdAt, r.createdAt),
        user: P,
        assistant: y
      }), c++);
    }
  }
  const d = u.sort((r, v) => r.time - v.time).slice(-50);
  let i = d.map((r) => `${r.date ? `日期 ${r.date}：` : ""}用户：${r.user}
助手：${r.assistant}`).join(`

`);
  for (; i.length > Xo && d.length; )
    d.shift(), i = d.map((r) => `${r.date ? `日期 ${r.date}：` : ""}用户：${r.user}
助手：${r.assistant}`).join(`

`);
  return i;
}
function ei(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || Et(t)) return null;
  const o = (i) => i == null || i === "" ? void 0 : Number(i), n = o(t.age), u = o(t.height), d = o(t.weight);
  return {
    sex: t.sex || "",
    ...n !== void 0 ? { age: n } : {},
    ...u !== void 0 ? { height: u } : {},
    ...d !== void 0 ? { weight: d } : {},
    activity: t.activity,
    ...o(t.ageMonths) !== void 0 ? { ageMonths: o(t.ageMonths) } : {},
    ...t.physiologicalStage ? { physiologicalStage: t.physiologicalStage } : {}
  };
}
const ti = 3, ni = 24e3, el = 6e4, li = 8e5, ai = 6, si = ".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt,.md,.csv,.json,.log";
function Sl(t) {
  const o = String(t.name || "").split(".").pop().toLowerCase(), n = ["jpg", "jpeg", "png", "webp"].includes(o) ? "image" : ["pdf", "docx", "txt", "md", "csv", "json", "log"].includes(o) ? "document" : null;
  if (!n) throw new Error("支持 JPG、PNG、WebP、PDF、DOCX、TXT、MD、CSV 和 JSON 文件。");
  if (!t.size) throw new Error("这个文件是空的，请重新选择。");
  if (t.size > (n === "image" ? 8 : 10) * 1024 * 1024)
    throw new Error(n === "image" ? "单张照片不能超过 8 MB。" : "单个文件不能超过 10 MB。");
  return n;
}
function oi(t) {
  const o = String(t).replace(/\u0000/g, "").trim();
  if (!o) throw new Error("没有读取到文字。扫描版 PDF 请改为上传页面截图。");
  if (o.length > ni) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
  return o;
}
let _t;
function ii() {
  return _t || (_t = new Promise((t, o) => {
    if (!globalThis.indexedDB) {
      o(new Error("浏览器无法保存聊天附件，请检查隐私设置。"));
      return;
    }
    const n = indexedDB.open(ta("weiheng.chat-attachments.v1"), 1);
    n.onupgradeneeded = () => n.result.createObjectStore("attachments", { keyPath: "id" }), n.onsuccess = () => {
      const u = n.result;
      u.onversionchange = () => {
        u.close(), _t = void 0;
      }, t(u);
    }, n.onerror = n.onblocked = () => o(new Error("无法打开聊天附件存储，请检查浏览器隐私设置。"));
  }).catch((t) => {
    throw _t = void 0, t;
  })), _t;
}
async function Xt(t, o) {
  const n = await ii();
  if (t === "readwrite" && yt()) throw new Error("正在重置本地数据，已停止保存附件。");
  return new Promise((u, d) => {
    const i = n.transaction("attachments", t), r = o(i.objectStore("attachments"));
    i.oncomplete = () => u(r.result), i.onerror = i.onabort = () => d(new Error("聊天附件保存失败，可能本地存储空间不足。"));
  });
}
const ri = (t) => Xt("readwrite", (o) => o.put(t));
async function mn(t) {
  const o = await Xt("readonly", (u) => u.get(t));
  if (o) return o;
  const n = await ca("chat-image", t);
  if (n)
    return await Xt("readwrite", (u) => u.put(n)), n;
}
async function Ot(t) {
  const o = await Xt("readwrite", (n) => n.delete(t));
  return await da("chat-image", t), o;
}
function ui(t) {
  return new Promise((o, n) => {
    const u = new FileReader();
    u.onload = () => o(String(u.result)), u.onerror = () => n(new Error("照片读取失败，请重新选择。")), u.readAsDataURL(t);
  });
}
async function di(t) {
  const o = await createImageBitmap(t).catch(() => {
    throw new Error("照片无法读取，请换用 JPG、PNG 或 WebP。");
  });
  try {
    if (o.width * o.height > 4e7) throw new Error("照片分辨率过大，请缩小后上传。");
    const n = document.createElement("canvas"), u = Math.min(1, 1600 / Math.max(o.width, o.height));
    n.width = Math.max(1, Math.round(o.width * u)), n.height = Math.max(1, Math.round(o.height * u));
    const d = n.getContext("2d");
    if (!d) throw new Error("浏览器暂不支持照片处理。");
    d.fillStyle = "#fff", d.fillRect(0, 0, n.width, n.height), d.drawImage(o, 0, 0, n.width, n.height);
    for (const i of [0.85, 0.68, 0.5]) {
      const r = await new Promise((c, m) => n.toBlob(($) => $ ? c($) : m(new Error("照片压缩失败。")), "image/jpeg", i)), v = await ui(r);
      if (v.length <= li) return v;
    }
    throw new Error("照片压缩后仍然过大，请裁剪后重试。");
  } finally {
    o.close();
  }
}
async function ci(t) {
  const o = await import("./pdf-jk_a9_-5.js");
  o.GlobalWorkerOptions.workerSrc = "/content-dist/pdf.worker.min.js";
  const n = o.getDocument({
    data: new Uint8Array(await t.arrayBuffer()),
    useSystemFonts: !0,
    cMapUrl: "/content-dist/pdf-resources/cmaps/",
    cMapPacked: !0,
    standardFontDataUrl: "/content-dist/pdf-resources/standard_fonts/"
  });
  try {
    const u = await n.promise;
    if (u.numPages > 40) throw new Error("PDF 超过 40 页，请截取需要讨论的页面后上传。");
    const d = [];
    for (let i = 1; i <= u.numPages; i++) {
      const r = await u.getPage(i), v = await r.getTextContent();
      if (d.push(v.items.map((c) => "str" in c ? c.str + (c.hasEOL ? `
` : " ") : "").join("")), d.join(`
`).length > 24e3) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
      r.cleanup();
    }
    return d.join(`

`);
  } catch (u) {
    throw u instanceof Error && u.name === "PasswordException" ? new Error("PDF 已加密，请解锁后再上传。") : u;
  } finally {
    await n.destroy();
  }
}
async function vi(t) {
  const { unzipSync: o, strFromU8: n } = await import("./browser-CJhYS1h6.js"), u = o(new Uint8Array(await t.arrayBuffer()), {
    filter: (i) => i.name === "word/document.xml" && i.originalSize <= 4 * 1024 * 1024
  });
  if (!u["word/document.xml"]) throw new Error("Word 文件无效或内容过大，请另存为 DOCX 或 TXT 后重试。");
  const d = new DOMParser().parseFromString(n(u["word/document.xml"]), "application/xml");
  if (d.querySelector("parsererror")) throw new Error("Word 文件内容无法读取。");
  return Array.from(d.getElementsByTagNameNS("*", "p")).map((i) => Array.from(i.getElementsByTagNameNS("*", "*")).map((r) => r.localName === "t" ? r.textContent || "" : r.localName === "tab" ? "	" : r.localName === "br" ? `
` : "").join("")).join(`
`);
}
async function mi(t, o) {
  const n = Sl(t), u = { id: o, kind: n, name: t.name.slice(0, 180), size: t.size, mimeType: t.type };
  if (n === "image") return { ...u, mimeType: "image/jpeg", dataUrl: await di(t) };
  const d = t.name.split(".").pop()?.toLowerCase();
  let i;
  try {
    if (d === "pdf") i = await ci(t);
    else if (d === "docx") i = await vi(t);
    else {
      const r = new Uint8Array(await t.arrayBuffer());
      i = new TextDecoder().decode(r), i.includes("�") && (i = new TextDecoder("gb18030").decode(r));
    }
  } catch (r) {
    throw new Error(r instanceof Error && /[\u4e00-\u9fff]/.test(r.message) ? r.message : "文件无法读取，请确认文件完整，或另存为 TXT 后重试。");
  }
  return { ...u, text: oi(i) };
}
const bi = {
  class: "vb-chat-page vb-simple-chat",
  "aria-label": "维衡 AI 助手对话"
}, pi = { class: "vb-simple-header" }, fi = { class: "vb-simple-actions" }, gi = { class: "vb-simple-date" }, yi = ["max", "disabled"], hi = { class: "vb-simple-options" }, ki = { "aria-label": "对话选项" }, wi = { class: "vb-simple-options-panel" }, $i = {
  key: 0,
  class: "vb-simple-history"
}, _i = ["value", "disabled"], Ci = ["value"], Ai = ["value"], Si = { class: "vb-memory-toggle" }, Ii = ["disabled"], Ei = { class: "vb-simple-starters" }, xi = ["onClick"], ji = { class: "vb-simple-context" }, Ui = {
  key: 0,
  class: "vb-simple-avatar",
  "aria-label": "维衡 AI"
}, Di = { class: "vb-simple-message-body" }, Ni = {
  key: 0,
  class: "vb-chat-sent-attachments"
}, Ti = ["aria-label", "onClick"], Pi = ["src", "alt"], Ri = {
  key: 1,
  class: "vb-simple-loading"
}, Oi = {
  key: 2,
  class: "vb-simple-text"
}, Mi = {
  class: "vb-simple-error",
  role: "alert"
}, zi = ["disabled", "onClick"], Fi = {
  key: 4,
  class: "vb-simple-text"
}, Li = {
  key: 7,
  class: "vb-chat-search-status",
  role: "status"
}, Bi = {
  key: 8,
  class: "vb-chat-search-warning"
}, Vi = {
  key: 9,
  class: "vb-chat-sources"
}, qi = ["href"], Gi = {
  key: 10,
  class: "vb-chat-sources"
}, Ji = ["href"], Hi = { key: 0 }, Wi = {
  key: 11,
  class: "vb-simple-message-meta"
}, Ki = { class: "vb-simple-composer" }, Yi = { class: "vb-simple-composer-inner" }, Xi = {
  key: 0,
  class: "vb-simple-tools"
}, Qi = { class: "vb-simple-quick" }, Zi = { class: "vb-simple-quick-panel" }, er = ["onClick"], tr = {
  key: 0,
  class: "vb-simple-status",
  role: "status"
}, nr = ["accept"], lr = {
  key: 0,
  class: "vb-chat-draft-attachments",
  "aria-label": "待发送附件"
}, ar = ["disabled", "aria-label", "onClick"], sr = ["src", "alt"], or = {
  key: 0,
  role: "status"
}, ir = {
  key: 1,
  role: "alert"
}, rr = { key: 2 }, ur = ["aria-label", "onClick"], dr = { class: "vb-simple-editor-bottom" }, cr = { class: "vb-chat-input-tools" }, vr = {
  class: "vb-chat-search-toggle",
  title: "开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。"
}, mr = ["disabled"], br = {
  key: 1,
  class: "vb-simple-notice",
  role: "alert"
}, pr = ["role"], fr = { class: "vb-simple-footnote" }, gr = { class: "vb-simple-privacy" }, yr = { class: "vb-reset-actions" }, hr = ["src", "alt"], kr = {
  key: 1,
  class: "vb-chat-text-preview"
}, wr = { class: "vb-data-note" }, tl = "weiheng.ai-diet-chat.v1", $r = /* @__PURE__ */ ot({
  __name: "AiDietAssistantPage",
  props: {
    active: { type: Boolean, default: !0 },
    records: { default: () => [] },
    targets: { default: null },
    profile: { default: null },
    initialDate: { default: "" }
  },
  setup(t) {
    const o = t, n = [
      "分析今天已记录的营养摄入，并说明数据完整性。",
      "查看已记录食物的维生素和矿物质摄入情况，缺失数据请说明。",
      "解释我的营养参考值及其适用范围。",
      "根据饮食记录安排下一餐，先询问必要的就餐条件。"
    ];
    function u() {
      return typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    function d(D) {
      return Array.isArray(D) ? D.flatMap((x) => {
        if (!x || typeof x != "object") return [];
        const C = x;
        try {
          const W = new URL(String(C.url || ""));
          return ["https:", "http:"].includes(W.protocol) ? [{
            title: typeof C.title == "string" ? C.title.slice(0, 180) : "网页来源",
            url: W.href,
            siteName: typeof C.siteName == "string" ? C.siteName.slice(0, 100) : void 0,
            date: typeof C.date == "string" ? C.date.slice(0, 40) : void 0
          }] : [];
        } catch {
          return [];
        }
      }).slice(0, 5) : [];
    }
    function i(D) {
      return Array.isArray(D) ? D.flatMap((x) => {
        if (!x || typeof x != "object") return [];
        const C = x;
        try {
          const W = new URL(String(C.url || ""));
          return W.protocol !== "https:" || typeof C.id != "string" || typeof C.title != "string" ? [] : [{
            id: C.id.slice(0, 80),
            title: C.title.slice(0, 180),
            sourceTitle: typeof C.sourceTitle == "string" ? C.sourceTitle.slice(0, 180) : void 0,
            version: typeof C.version == "string" ? C.version.slice(0, 100) : "",
            url: W.href,
            summary: typeof C.summary == "string" ? C.summary.slice(0, 1200) : "",
            kind: typeof C.kind == "string" ? C.kind.slice(0, 40) : "本地整理摘要",
            matchedTerms: Array.isArray(C.matchedTerms) ? C.matchedTerms.filter((ie) => typeof ie == "string").slice(0, 8) : [],
            rank: typeof C.rank == "number" ? C.rank : void 0
          }];
        } catch {
          return [];
        }
      }).slice(0, 3) : [];
    }
    function r() {
      try {
        const D = JSON.parse(Te.getItem(tl) || "null");
        if (!D || typeof D != "object") return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1 };
        const x = D, C = Array.isArray(x.threads) ? x.threads.flatMap((ie) => {
          if (!ie || typeof ie != "object") return [];
          const Q = ie;
          return typeof Q.id != "string" || !Je(Q.date) || !Array.isArray(Q.messages) ? [] : [{
            id: Q.id,
            date: Q.date,
            createdAt: typeof Q.createdAt == "string" ? Q.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
            messages: Q.messages.filter((me) => !!(me && typeof me == "object" && ["user", "assistant"].includes(me.role) && typeof me.content == "string")).map((me) => ({
              ...me,
              status: me.status === "sending" ? "failed" : me.status,
              error: me.status === "sending" ? "页面刷新时请求中断。点击重试可继续这条问题。" : me.error,
              webSearch: typeof me.webSearch == "boolean" ? me.webSearch : void 0,
              webSearchStatus: typeof me.webSearchStatus == "string" ? me.webSearchStatus.slice(0, 80) : void 0,
              webSearchWarning: typeof me.webSearchWarning == "string" ? me.webSearchWarning.slice(0, 160) : void 0,
              webSources: d(me.webSources),
              localSources: i(me.localSources)
            }))
          }];
        }) : [], W = x.activeByDate && typeof x.activeByDate == "object" ? Object.fromEntries(Object.entries(x.activeByDate).filter(([ie, Q]) => Je(ie) && typeof Q == "string")) : {};
        return { threads: C.slice(-60), activeByDate: W, memoryEnabled: x.memoryEnabled !== !1, webSearchEnabled: x.webSearchEnabled === !0 };
      } catch {
        return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1 };
      }
    }
    const v = r(), c = U(v.threads), m = U(Xn(v, v.activeByDate)), $ = /* @__PURE__ */ new Set(), P = U(v.memoryEnabled), y = U(v.webSearchEnabled), g = U(Ue());
    ye(() => o.initialDate, (D) => {
      D && Je(D) && D <= Ue() && (g.value = D);
    });
    const p = U(""), w = U(null), _ = U([]), A = U({}), j = U(null), L = H(() => _.value.some((D) => D.status === "ready"));
    let G = 0;
    const J = U(""), le = U(""), z = U(!1), K = U(null), ge = U(null), ue = H(() => c.value.some((D) => D.messages.some((x) => x.status === "sending"))), fe = H(() => o.records.find((D) => D.date === g.value)), Z = H(() => fe.value?.entries || []), Se = H(() => ({
      energy: typeof o.targets?.tdee == "number" ? o.targets.tdee : null,
      protein: o.targets?.macros?.find((D) => D.id === "protein")?.grams ?? null,
      carbs: o.targets?.macros?.find((D) => D.id === "carbs")?.grams ?? null,
      fat: o.targets?.macros?.find((D) => D.id === "fat")?.grams ?? null
    })), ve = H(() => c.value.find((D) => D.id === m.value[g.value])), pe = H(() => ve.value?.messages || []), { showJump: Ce, onScroll: je, onContentLoad: te, jumpToLatest: S } = Ko({ viewport: K, content: ge, active: H(() => o.active), thread: H(() => ve.value?.id), messages: pe }), h = H(() => c.value.filter((D) => D.messages.length).sort((D, x) => x.createdAt.localeCompare(D.createdAt)));
    function f(D) {
      const x = D.target.value, C = c.value.find((W) => W.id === x);
      C && (g.value = C.date, m.value[C.date] = C.id);
    }
    function N(D) {
      const x = pe.value, C = x.findIndex((W) => W.id === D);
      return x.slice(0, C).reverse().find((W) => W.role === "user")?.content || "";
    }
    function T(D) {
      const { id: x, kind: C, name: W, size: ie, mimeType: Q } = D;
      return { id: x, kind: C, name: W, size: ie, mimeType: Q };
    }
    function ne(D) {
      return D >= 1024 * 1024 ? `${(D / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(D / 1024))} KB`;
    }
    async function se(D) {
      const x = G;
      le.value = "";
      for (const C of D) {
        if (x !== G) break;
        if (_.value.length >= ti) {
          le.value = "每条消息最多添加 3 个附件。";
          break;
        }
        let W;
        try {
          W = Sl(C);
        } catch (Q) {
          le.value = Q instanceof Error ? Q.message : "这个文件暂不支持。";
          continue;
        }
        const ie = u();
        _.value.push({ id: ie, kind: W, name: C.name.slice(0, 180), size: C.size, mimeType: C.type, status: "reading" });
        try {
          const Q = await mi(C, ie);
          if (!_.value.some((Ee) => Ee.id === ie)) continue;
          if (_.value.reduce((Ee, De) => Ee + (De.value?.text?.length || 0), Q.text?.length || 0) > el) throw new Error("本条消息的附件文字总量不能超过 60,000 字。");
          await ri(Q);
          const $e = _.value.find((Ee) => Ee.id === ie);
          if (!$e) {
            await Ot(ie);
            continue;
          }
          A.value[ie] = Q, $e.value = Q, $e.status = "ready";
        } catch (Q) {
          const me = _.value.find(($e) => $e.id === ie);
          me && (me.status = "failed", me.error = Q instanceof Error ? Q.message : "附件读取失败，请重新选择。");
        }
      }
    }
    function ce(D) {
      const x = D.target, C = Array.from(x.files || []);
      x.value = "", se(C);
    }
    function he(D) {
      const x = Array.from(D.clipboardData?.files || []).filter((C) => C.type.startsWith("image/"));
      x.length && (D.preventDefault(), se(x));
    }
    function B(D) {
      D.dataTransfer?.types.includes("Files") && D.preventDefault();
    }
    function E(D) {
      const x = Array.from(D.dataTransfer?.files || []);
      x.length && (D.preventDefault(), se(x));
    }
    function I(D) {
      _.value = _.value.filter((x) => x.id !== D), delete A.value[D], Ot(D).catch(() => {
        le.value = "本地附件未能移除，请检查存储设置。";
      });
    }
    function X() {
      const D = _.value.flatMap((C) => C.status === "ready" && C.value ? [C.value] : []), x = new Set(D.map((C) => C.id));
      return _.value = _.value.filter((C) => !x.has(C.id)), D;
    }
    async function ae(D) {
      try {
        const x = A.value[D.id] || await mn(D.id);
        if (!x) throw new Error("附件已不在本地存储中，请重新添加。");
        j.value = x;
      } catch (x) {
        le.value = x instanceof Error ? x.message : "无法预览附件。";
      }
    }
    const re = U(0), it = () => {
      re.value++;
    };
    window.addEventListener("weiheng-media-synced", it), He(() => window.removeEventListener("weiheng-media-synced", it)), ye(() => [pe.value.flatMap((D) => D.attachments || []).map((D) => D.id).join(","), re.value], async () => {
      for (const D of pe.value.flatMap((x) => x.attachments || []))
        if (!A.value[D.id])
          try {
            const x = await mn(D.id);
            x && (A.value[D.id] = x);
          } catch {
          }
    }, { immediate: !0 });
    function xt(D) {
      const x = { id: u(), date: D, createdAt: (/* @__PURE__ */ new Date()).toISOString(), messages: [] };
      if (c.value.push(x), c.value.length > 60) {
        const C = c.value.splice(0, c.value.length - 60);
        vt(C.flatMap((W) => W.messages));
      }
      return m.value[D] = x.id, x;
    }
    function vt(D) {
      for (const x of D.flatMap((C) => C.attachments || []))
        delete A.value[x.id], Ot(x.id).catch(() => {
          J.value = "部分旧附件未能清理，请检查浏览器存储设置。";
        });
    }
    function rt(D) {
      const x = m.value[D];
      if (x && c.value.some((W) => W.id === x)) return;
      const C = c.value.filter((W) => W.date === D).sort((W, ie) => ie.createdAt.localeCompare(W.createdAt))[0];
      C ? m.value[D] = C.id : xt(D);
    }
    rt(g.value), ye(g, (D) => {
      if (!Je(D) || D > Ue()) {
        g.value = Ue();
        return;
      }
      rt(D), le.value = "";
    });
    let mt = !1, ht = !1;
    function bt() {
      if (ue.value) {
        ht = !0;
        return;
      }
      ht = !1, mt = !0;
      const D = r();
      c.value = D.threads, m.value = Xn(D, m.value, [...$]), P.value = D.memoryEnabled, y.value = D.webSearchEnabled, rt(g.value), Ve(() => {
        mt = !1;
      });
    }
    window.addEventListener("weiheng-chat-synced", bt), He(() => window.removeEventListener("weiheng-chat-synced", bt));
    let qe;
    function Fe() {
      if (qe && clearTimeout(qe), qe = void 0, !yt())
        try {
          Te.setItem(tl, JSON.stringify({ threads: c.value, activeByDate: m.value, memoryEnabled: P.value, webSearchEnabled: y.value })), J.value = "";
        } catch {
          J.value = "浏览器未能保存对话记录；请检查本地存储空间或隐私设置。";
        }
    }
    function nn() {
      mt || (qe && clearTimeout(qe), qe = setTimeout(Fe, 160));
    }
    ye([c, m, P, y], nn, { deep: !0 });
    function pt() {
      Fe();
    }
    typeof window < "u" && (window.addEventListener("pagehide", pt), window.addEventListener("weiheng-chat-flush", pt)), He(() => {
      Fe(), typeof window < "u" && (window.removeEventListener("pagehide", pt), window.removeEventListener("weiheng-chat-flush", pt));
    });
    let Me;
    function jt() {
      const D = Me;
      D && (Me = void 0, D.controller.abort(), D.assistantMessage.status === "sending" && (D.assistantMessage.status = "failed", D.assistantMessage.error = "这条回复已被新消息打断。你可以继续聊天，也可以重试这条问题。"), Fe());
    }
    function Ut(D) {
      const x = new Date(D);
      return Number.isNaN(x.getTime()) ? "新对话" : x.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    }
    function Dt(D) {
      const x = new Date(D);
      return Number.isNaN(x.getTime()) ? "" : x.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    }
    function Nt() {
      return Z.value.map((D) => ({
        foodId: D.foodId,
        name: D.name,
        grams: D.grams,
        meal: D.meal,
        referenceConfirmed: D.referenceConfirmed,
        source: D.source,
        nutritionSnapshot: D.nutritionSnapshot
      }));
    }
    async function kt(D, x) {
      const C = D.slice(0, x).filter(($e) => $e.status === "complete"), W = [];
      for (const { role: $e, content: Ee, attachments: De } of C) {
        const Ge = { role: $e, content: Ee.slice(0, 1200), attachments: De };
        $e === "user" ? W.at(-1)?.role === "user" ? W[W.length - 1] = Ge : W.push(Ge) : W.at(-1)?.role === "user" && W.push(Ge);
      }
      for (; W[0]?.role !== "user"; ) W.shift();
      const ie = W.slice(-11);
      for (; ie.reduce(($e, Ee) => $e + Ee.content.length, 0) > 9e3; ) ie.splice(0, 2);
      let Q = 0, me = 0;
      for (let $e = ie.length - 1; $e >= 0; $e--) {
        const Ee = ie[$e], De = [];
        let Ge = !1;
        for (const Pt of Ee.attachments || []) {
          const Xe = A.value[Pt.id] || await mn(Pt.id);
          if (!Xe) {
            if ($e === ie.length - 1) throw new Error("找不到这条问题的本地附件，请重新添加后发送。");
            Ge = !0;
            continue;
          }
          if (Q + (Xe.text?.length || 0) > el || Xe.kind === "image" && me >= ai) {
            Ge = !0;
            continue;
          }
          Q += Xe.text?.length || 0, Xe.kind === "image" && me++, De.push(Xe);
        }
        Ee.attachments = De.length ? De : void 0, Ge && (Ee.content = Ee.content.slice(0, 1100) + `
（这条较早消息的附件未带入本次请求，请勿推测其内容。）`);
      }
      return ie;
    }
    async function Y(D, x, C = []) {
      if (Re("chat")) return !1;
      const W = D.trim() || (C.length ? "请帮我分析这些附件。" : "");
      if (!W || W.length > 1200) return !1;
      jt(), rt(g.value);
      const ie = ve.value;
      if (!ie) return !1;
      let Q, me, $e = y.value;
      if (x) {
        me = ie.messages.findIndex((Be) => Be.id === x && Be.role === "assistant");
        const ze = ie.messages[me - 1];
        if (me < 1 || ze?.role !== "user")
          return le.value = "找不到这条问题对应的对话，请开始新对话后重试。", !1;
        $e = ze.webSearch !== !1, Q = ie.messages[me], Q.status = "sending", Q.error = void 0, Q.content = "", Q.webSearchWarning = void 0, Q.webSources = void 0, Q.localSources = void 0, Q.webSearchStatus = $e ? "正在联网搜索…" : "正在回复…";
      } else {
        for (const ze of C)
          ze.kind === "image" && va("chat-image", ze).catch(() => {
          });
        ie.messages.push({ id: u(), role: "user", content: W, attachments: C.length ? C.map(T) : void 0, webSearch: $e, status: "complete", createdAt: (/* @__PURE__ */ new Date()).toISOString() }), Q = Yo(ie.messages, u(), (/* @__PURE__ */ new Date()).toISOString()), Q.webSearchStatus = $e ? "正在联网搜索…" : "正在回复…", ie.messages.length > 120 && vt(ie.messages.splice(0, ie.messages.length - 120)), me = ie.messages.length - 1;
      }
      S(), Fe(), le.value = "";
      const Ee = new AbortController(), De = { controller: Ee, assistantMessage: Q };
      Me = De;
      const Ge = g.value, Pt = Nt(), Xe = Se.value, Pl = ei(o.profile), Rl = Zo(c.value, ie.id, P.value);
      try {
        const ze = await kt(ie.messages, me);
        if (Me !== De) return !1;
        if (ze.at(-1)?.role !== "user") throw new Error("对话状态不完整，请点击重试或开始新对话。");
        const Be = await kl("chat", {
          date: Ge,
          messages: ze,
          entries: Pt,
          targets: Xe,
          profile: Pl,
          memory: Rl,
          webSearch: $e
        }, (Ne) => {
          Me === De && (Ne.type === "status" ? Q.webSearchStatus = Ne.message : Ne.type === "delta" ? Q.content += Ne.text : Ne.type === "done" && (typeof Ne.content == "string" && (Q.content = Ne.content), Q.model = Ne.model, Q.context = Ne.contextSummary, Q.createdAt = Ne.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), Q.webSources = d(Ne.webSources), Q.localSources = i(Ne.localSources), Q.webSearchWarning = Ne.webSearchWarning, Q.webSearchStatus = ""));
        }, Ee.signal);
        if (Me !== De) return !1;
        if (!Q.content.trim() || typeof Be.model != "string")
          throw new Error("AI 返回的数据格式不正确，请重试。");
        return Q.model = Be.model, Q.context = Be.contextSummary, Q.createdAt = Be.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), Q.webSources = d(Be.webSources), Q.localSources = i(Be.localSources), Q.webSearchWarning = Be.webSearchWarning, Q.webSearchStatus = "", Q.status = "complete", Fe(), aa(), !0;
      } catch (ze) {
        return Me !== De || (Q.status = "failed", Q.error = ze instanceof Error ? ze.message : "AI 暂时无法回复，请重试。", Q.webSearchStatus = "", Fe()), !1;
      } finally {
        Me === De && (Me = void 0), ht && !ue.value && bt();
      }
    }
    function O() {
      if (Re("chat")) return;
      const D = p.value.trim();
      if (!D && !L.value || D.length > 1200) return;
      const x = X();
      p.value = "", Y(D, void 0, x);
    }
    function ee(D) {
      p.value = D, Ve(() => document.getElementById("vb-diet-chat-input")?.focus());
    }
    function Le(D) {
      D.key === "Enter" && !D.shiftKey && !D.isComposing && (D.preventDefault(), O());
    }
    function Tt(D) {
      const x = pe.value.findIndex((W) => W.id === D), C = pe.value[x - 1];
      x > 0 && C?.role === "user" && Y(C.content, D);
    }
    function Nl() {
      G++, $.add(xt(g.value).id);
      for (const D of _.value) I(D.id);
      le.value = "";
    }
    function Tl() {
      z.value = !1;
      const D = c.value.flatMap((x) => x.messages.flatMap((C) => C.attachments || []));
      for (const x of D)
        delete A.value[x.id], Ot(x.id).catch(() => {
          J.value = "部分本地附件未能清除，请检查浏览器存储设置。";
        });
      la(), c.value = [], m.value = {}, J.value = "", rt(g.value), le.value = "当前空间的聊天记录已清除。";
    }
    return (D, x) => (l(), a("section", bi, [
      e("header", pi, [
        x[19] || (x[19] = e("div", { class: "vb-simple-title" }, [
          e("h1", null, "维衡 AI 助手"),
          e("p", null, "聊聊想法；开启记忆后，也能延续之前的对话。")
        ], -1)),
        e("div", fi, [
          e("label", gi, [
            M(V, {
              name: "calendar",
              size: 16
            }),
            x[13] || (x[13] = e("span", { class: "vb-sr-only" }, "选择饮食日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": x[0] || (x[0] = (C) => g.value = C),
              type: "date",
              max: b(Ue)(),
              disabled: ue.value,
              "aria-label": "选择饮食日期"
            }, null, 8, yi), [
              [ke, g.value]
            ])
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-new",
            onClick: Nl
          }, [
            M(V, {
              name: "plus",
              size: 16
            }),
            x[14] || (x[14] = R("新对话", -1))
          ]),
          e("details", hi, [
            e("summary", ki, [
              x[15] || (x[15] = R("更多", -1)),
              M(V, {
                name: "chevron",
                size: 14
              })
            ]),
            e("div", wi, [
              h.value.length ? (l(), a("label", $i, [
                x[16] || (x[16] = R(" 历史对话 ", -1)),
                e("select", {
                  value: ve.value?.id,
                  disabled: ue.value,
                  "aria-label": "切换历史对话",
                  onChange: f
                }, [
                  pe.value.length ? k("", !0) : (l(), a("option", {
                    key: 0,
                    value: ve.value?.id
                  }, "当前新对话", 8, Ci)),
                  (l(!0), a(F, null, q(h.value, (C) => (l(), a("option", {
                    key: C.id,
                    value: C.id
                  }, s(C.date) + " · " + s(Ut(C.createdAt)) + " · " + s(C.messages.length) + " 条消息", 9, Ai))), 128))
                ], 40, _i)
              ])) : k("", !0),
              e("label", Si, [
                oe(e("input", {
                  "onUpdate:modelValue": x[1] || (x[1] = (C) => P.value = C),
                  type: "checkbox"
                }, null, 512), [
                  [ft, P.value]
                ]),
                x[17] || (x[17] = e("span", null, [
                  e("strong", null, "跨对话记忆"),
                  e("small", null, "开启后，新对话会参考近期完整文字交流（不含附件），并随提问发送给 AI。")
                ], -1))
              ]),
              x[18] || (x[18] = e("p", null, "游客对话保存在当前浏览器，登录后文字对话按账号同步。测试账号为多人共用，其他使用者也能看到该账号的聊天；个人聊天请使用自己的账号。", -1)),
              e("button", {
                type: "button",
                disabled: ue.value,
                onClick: x[2] || (x[2] = (C) => z.value = !0)
              }, "清除本地记录", 8, Ii)
            ])
          ])
        ])
      ]),
      e("div", {
        ref_key: "conversation",
        ref: K,
        class: _e(["vb-simple-scroll", { "is-empty": !pe.value.length }]),
        onScrollPassive: x[3] || (x[3] = //@ts-ignore
        (...C) => b(je) && b(je)(...C)),
        onLoadCapture: x[4] || (x[4] = //@ts-ignore
        (...C) => b(te) && b(te)(...C)),
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text"
      }, [
        pe.value.length ? (l(), a("div", {
          key: 1,
          ref_key: "conversationContent",
          ref: ge,
          class: "vb-simple-thread"
        }, [
          (l(!0), a(F, null, q(pe.value, (C) => (l(), a("article", {
            key: C.id,
            class: _e(["vb-simple-message", [`is-${C.role}`, `is-${C.status}`]])
          }, [
            C.role === "assistant" ? (l(), a("span", Ui, [
              M(V, {
                name: "sparkles",
                size: 18
              })
            ])) : k("", !0),
            e("div", Di, [
              C.attachments?.length ? (l(), a("div", Ni, [
                (l(!0), a(F, null, q(C.attachments, (W) => (l(), a("button", {
                  key: W.id,
                  type: "button",
                  class: "vb-chat-file",
                  "aria-label": "查看附件：" + W.name,
                  onClick: (ie) => ae(W)
                }, [
                  W.kind === "image" && A.value[W.id]?.dataUrl ? (l(), a("img", {
                    key: 0,
                    src: A.value[W.id].dataUrl,
                    alt: W.name
                  }, null, 8, Pi)) : (l(), be(V, {
                    key: 1,
                    name: W.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, s(W.name), 1),
                    e("small", null, s(W.kind === "image" ? "照片" : "文件文字") + " · " + s(ne(W.size)), 1)
                  ])
                ], 8, Ti))), 128))
              ])) : k("", !0),
              C.status === "sending" && !C.content ? (l(), a("div", Ri, [
                x[22] || (x[22] = e("span", { class: "vb-loading-ring" }, null, -1)),
                e("span", null, s(C.webSearchStatus || "正在回复…"), 1)
              ])) : C.status === "sending" ? (l(), a("div", Oi, [
                M(b(Jt), {
                  content: C.content
                }, null, 8, ["content"]),
                x[23] || (x[23] = e("span", {
                  class: "vb-chat-stream-cursor",
                  "aria-label": "正在生成"
                }, "▍", -1))
              ])) : C.status === "failed" ? (l(), a(F, { key: 3 }, [
                C.content ? (l(), be(b(Jt), {
                  key: 0,
                  class: "vb-simple-text",
                  content: C.content
                }, null, 8, ["content"])) : k("", !0),
                e("p", Mi, s(C.error || "AI 回复失败。"), 1),
                e("button", {
                  class: "vb-text-button vb-simple-retry",
                  type: "button",
                  disabled: b(Re)("chat"),
                  onClick: (W) => Tt(C.id)
                }, [
                  M(V, {
                    name: "activity",
                    size: 14
                  }),
                  x[24] || (x[24] = R("重试这条问题", -1))
                ], 8, zi)
              ], 64)) : C.role !== "assistant" ? (l(), a("p", Fi, s(C.content), 1)) : b(wn)(N(C.id)) ? k("", !0) : (l(), be(b(Jt), {
                key: 5,
                class: "vb-simple-text",
                content: C.content
              }, null, 8, ["content"])),
              C.role === "assistant" && C.status === "complete" && C.content.trim() && b(wn)(N(C.id)) ? (l(), be(Ho, {
                key: 6,
                content: C.content,
                question: N(C.id),
                auto: pe.value.at(-1)?.id === C.id,
                onRetry: (W) => Tt(C.id)
              }, null, 8, ["content", "question", "auto", "onRetry"])) : k("", !0),
              C.status === "sending" && C.content && C.webSearchStatus ? (l(), a("small", Li, s(C.webSearchStatus), 1)) : k("", !0),
              C.role === "assistant" && C.status === "complete" && C.webSearchWarning ? (l(), a("p", Bi, s(C.webSearchWarning), 1)) : k("", !0),
              C.role === "assistant" && C.status === "complete" && C.localSources?.length ? (l(), a("details", Vi, [
                e("summary", null, "本地参考依据 · " + s(C.localSources.length), 1),
                e("ol", null, [
                  (l(!0), a(F, null, q(C.localSources, (W, ie) => (l(), a("li", {
                    key: W.id
                  }, [
                    e("a", {
                      href: W.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + s(ie + 1) + "]", 1),
                      R(" " + s(W.sourceTitle || W.title), 1)
                    ], 8, qi),
                    e("small", null, s(W.version) + " · " + s(W.kind) + " · " + s(W.title) + "：" + s(W.summary), 1)
                  ]))), 128))
                ])
              ])) : k("", !0),
              C.role === "assistant" && C.status === "complete" && C.webSources?.length ? (l(), a("details", Gi, [
                e("summary", null, "联网来源 · " + s(C.webSources.length), 1),
                e("ol", null, [
                  (l(!0), a(F, null, q(C.webSources, (W, ie) => (l(), a("li", {
                    key: W.url
                  }, [
                    e("a", {
                      href: W.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + s(ie + 1) + "]", 1),
                      R(" " + s(W.title), 1)
                    ], 8, Ji),
                    W.siteName || W.date ? (l(), a("small", Hi, s([W.siteName, W.date].filter(Boolean).join(" · ")), 1)) : k("", !0)
                  ]))), 128))
                ])
              ])) : k("", !0),
              C.status === "complete" ? (l(), a("small", Wi, [
                R(s(Dt(C.createdAt)), 1),
                C.role === "assistant" ? (l(), a(F, { key: 0 }, [
                  R(" · " + s(b(ct)(C.model)), 1)
                ], 64)) : k("", !0)
              ])) : k("", !0)
            ])
          ], 2))), 128))
        ], 512)) : (l(), a("div", {
          key: 0,
          ref_key: "conversationContent",
          ref: ge,
          class: "vb-simple-welcome"
        }, [
          x[20] || (x[20] = e("h2", null, "今天想聊些什么？", -1)),
          x[21] || (x[21] = e("p", null, "从一个问题开始，或试试下面的提问。", -1)),
          e("div", Ei, [
            (l(), a(F, null, q(n, (C) => e("button", {
              key: C,
              type: "button",
              onClick: (W) => ee(C)
            }, [
              e("span", null, s(C), 1),
              M(V, {
                name: "arrow",
                size: 16
              })
            ], 8, xi)), 64))
          ]),
          e("small", ji, "饮食参考日期：" + s(g.value), 1)
        ], 512))
      ], 34),
      e("footer", Ki, [
        b(Ce) ? (l(), a("button", {
          key: 0,
          type: "button",
          class: "vb-chat-jump-bottom",
          "aria-label": "回到最新消息",
          title: "一键到底",
          onClick: x[5] || (x[5] = //@ts-ignore
          (...C) => b(S) && b(S)(...C))
        }, [
          M(V, {
            name: "arrow",
            size: 20
          })
        ])) : k("", !0),
        e("div", Yi, [
          pe.value.length ? (l(), a("div", Xi, [
            e("details", Qi, [
              e("summary", null, [
                x[25] || (x[25] = R("快捷提问", -1)),
                M(V, {
                  name: "chevron",
                  size: 12
                })
              ]),
              e("div", Zi, [
                (l(), a(F, null, q(n, (C) => e("button", {
                  key: C,
                  type: "button",
                  onClick: (W) => ee(C)
                }, [
                  R(s(C), 1),
                  M(V, {
                    name: "arrow",
                    size: 14
                  })
                ], 8, er)), 64))
              ])
            ]),
            ue.value ? (l(), a("span", tr, "正在回复，发送新消息可打断")) : k("", !0)
          ])) : k("", !0),
          e("div", {
            class: "vb-simple-editor",
            onDragover: B,
            onDrop: E
          }, [
            e("input", {
              ref_key: "fileInput",
              ref: w,
              class: "vb-chat-file-input",
              type: "file",
              multiple: "",
              accept: b(si),
              "aria-label": "选择照片或文件",
              onChange: ce
            }, null, 40, nr),
            _.value.length ? (l(), a("div", lr, [
              (l(!0), a(F, null, q(_.value, (C) => (l(), a("div", {
                key: C.id,
                class: _e(["vb-chat-file", { "is-failed": C.status === "failed" }])
              }, [
                e("button", {
                  type: "button",
                  class: "vb-chat-file-preview",
                  disabled: C.status !== "ready",
                  "aria-label": "预览附件：" + C.name,
                  onClick: (W) => ae(C)
                }, [
                  C.value?.dataUrl ? (l(), a("img", {
                    key: 0,
                    src: C.value.dataUrl,
                    alt: C.name
                  }, null, 8, sr)) : (l(), be(V, {
                    key: 1,
                    name: C.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, s(C.name), 1),
                    C.status === "reading" ? (l(), a("small", or, "正在读取…")) : C.status === "failed" ? (l(), a("small", ir, s(C.error), 1)) : (l(), a("small", rr, s(ne(C.size)) + " · 待发送", 1))
                  ])
                ], 8, ar),
                e("button", {
                  type: "button",
                  class: "vb-chat-file-remove",
                  "aria-label": "移除附件：" + C.name,
                  onClick: (W) => I(C.id)
                }, [
                  M(V, {
                    name: "close",
                    size: 13
                  })
                ], 8, ur)
              ], 2))), 128))
            ])) : k("", !0),
            x[29] || (x[29] = e("label", {
              class: "vb-sr-only",
              for: "vb-diet-chat-input"
            }, "输入你想聊的内容", -1)),
            oe(e("textarea", {
              id: "vb-diet-chat-input",
              "onUpdate:modelValue": x[6] || (x[6] = (C) => p.value = C),
              rows: "2",
              maxlength: "1200",
              placeholder: "问一个问题，或添加照片、文件…",
              onKeydown: Le,
              onPaste: he
            }, null, 544), [
              [ke, p.value]
            ]),
            e("div", dr, [
              e("div", cr, [
                e("button", {
                  type: "button",
                  class: "vb-chat-attach-button",
                  "aria-label": "添加照片或文件",
                  title: "添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB",
                  onClick: x[7] || (x[7] = (C) => w.value?.click())
                }, [
                  M(V, {
                    name: "paperclip",
                    size: 18
                  }),
                  x[26] || (x[26] = e("span", null, "附件", -1))
                ]),
                e("label", vr, [
                  oe(e("input", {
                    "onUpdate:modelValue": x[8] || (x[8] = (C) => y.value = C),
                    type: "checkbox",
                    "aria-label": "联网搜索"
                  }, null, 512), [
                    [ft, y.value]
                  ]),
                  x[27] || (x[27] = e("span", null, "联网搜索", -1))
                ]),
                M(Mn, { kind: "chat" }),
                x[28] || (x[28] = e("span", null, "Enter 发送 · Shift+Enter 换行", -1))
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-primary vb-simple-send",
                disabled: b(Re)("chat") || !p.value.trim() && !L.value,
                onClick: x[9] || (x[9] = (C) => O())
              }, [
                M(V, {
                  name: "arrow",
                  size: 16
                }),
                R(s(ue.value ? "打断并发送" : "发送"), 1)
              ], 8, mr)
            ])
          ], 32),
          b(xe) && b(na) === "error" ? (l(), a("p", br, "聊天同步暂时失败，本机记录已保留，将自动重试。")) : k("", !0),
          J.value || le.value ? (l(), a("p", {
            key: 2,
            class: "vb-simple-notice",
            role: J.value ? "alert" : "status"
          }, s(J.value || le.value), 9, pr)) : k("", !0),
          e("div", fr, [
            e("details", gr, [
              e("summary", null, [
                M(V, {
                  name: "lock",
                  size: 12
                }),
                x[30] || (x[30] = R("隐私与使用说明", -1))
              ]),
              x[31] || (x[31] = e("div", { class: "vb-simple-privacy-panel" }, [
                e("p", null, "附件支持 JPG、PNG、WebP、PDF、DOCX 和常见文本文件，每条消息最多 3 个。照片每张最多 8 MB，文件每个最多 10 MB、24,000 字；PDF 最多 40 页，仅提取可读文字，扫描件请改发截图。"),
                e("p", null, "发送前，附件只在当前浏览器读取。点击发送后，压缩照片、提取的文件文字和问题会发送给维衡 AI。登录后，已发送的聊天照片和文字对话按账号同步，聊天文件文字附件留在原浏览器。"),
                e("p", null, "点击发送时，会携带你当前浏览器中最新保存的身体档案（性别、年龄、身高、体重、活动水平），以及所选日期的食物名称、克数、餐次、程序计算的营养汇总与每日目标，供 维衡 AI 回答相关问题。修改档案后，下次提问会使用新数据；未填写的档案不会被猜测或补全。饮食记录中的照片、备注、健康标记和偏好备注不会自动发送。"),
                e("p", null, "开启“联网搜索”后，仅把本条问题文字（最多 128 字）发送给网页搜索接口；身体档案、饮食记录、附件和跨对话记忆不会发送给搜索接口。联网检索由 DeepSeek Search & Fetch 提供，可能产生搜索 API 费用。"),
                e("p", null, "跨对话记忆开启时，发送新问题会额外携带最多最近 50 轮完整的纯文字对话作为背景（不含附件）。为控制请求长度，每条记忆最多保留 220 字。可在“更多”中关闭；多人共用此浏览器时建议关闭。当前问题和最新身体档案优先于旧对话。"),
                e("p", null, "饮食相关回复仅供一般参考；引用营养数据时会区分程序计算值与未知项，不把缺失数据当作 0。")
              ], -1))
            ]),
            e("span", null, s(p.value.length ? `${p.value.length}/1200` : "AI 内容仅供参考"), 1)
          ])
        ])
      ]),
      z.value ? (l(), be(lt, {
        key: 0,
        title: "确认清空 AI 对话？",
        onClose: x[11] || (x[11] = (C) => z.value = !1)
      }, {
        default: nt(() => [
          x[32] || (x[32] = e("p", null, "将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。", -1)),
          e("div", yr, [
            e("button", {
              class: "vb-button vb-button-quiet",
              onClick: x[10] || (x[10] = (C) => z.value = !1)
            }, "取消"),
            e("button", {
              class: "vb-button vb-button-primary",
              onClick: Tl
            }, "确认清空")
          ])
        ]),
        _: 1
      })) : k("", !0),
      j.value ? (l(), be(lt, {
        key: 1,
        title: j.value.name,
        wide: "",
        onClose: x[12] || (x[12] = (C) => j.value = null)
      }, {
        default: nt(() => [
          j.value.kind === "image" ? (l(), a("img", {
            key: 0,
            class: "vb-chat-image-preview",
            src: j.value.dataUrl,
            alt: j.value.name
          }, null, 8, hr)) : (l(), a("pre", kr, s(j.value.text), 1)),
          e("p", wr, s(j.value.kind === "image" ? "照片将压缩后发送。" : "这里只展示提取的文件文字。"), 1)
        ]),
        _: 1
      }, 8, ["title"])) : k("", !0)
    ]));
  }
}), _r = /* @__PURE__ */ Ye($r, [["__scopeId", "data-v-7891edb1"]]), Cr = {
  key: 0,
  class: "vb-page-title"
}, Ar = {
  key: 1,
  class: "vb-date-tabs",
  "aria-label": "选择评估日期"
}, Sr = ["aria-pressed", "onClick"], Ir = { class: "vb-glass vb-review-hero" }, Er = { class: "vb-icon-badge vb-large-badge" }, xr = { class: "vb-small-label" }, jr = { class: "vb-coverage-score" }, Ur = { class: "vb-assessment-grid" }, Dr = { class: "vb-glass vb-coverage-card" }, Nr = { class: "vb-section-heading" }, Tr = { class: "vb-coverage-list" }, Pr = { class: "vb-food-category-icon" }, Rr = { class: "vb-coverage-name" }, Or = { key: 0 }, Mr = {
  class: "vb-coverage-track",
  "aria-hidden": "true"
}, zr = { class: "vb-inline-note" }, Fr = { class: "vb-glass vb-suggestion-card" }, Lr = ["checked", "onChange"], Br = {
  key: 3,
  class: "vb-glass vb-empty-review"
}, Vr = { class: "vb-empty-icon" }, qr = { class: "vb-glass vb-supplement-card" }, Gr = { class: "vb-icon-badge" }, Jr = {
  __name: "AssessmentPage",
  props: /* @__PURE__ */ Vn({ records: Array, habits: Object, flags: Array, embedded: Boolean }, {
    date: { type: String },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ Vn(["navigate", "toggle-habit"], ["update:date"]),
  setup(t) {
    const o = t, n = Ol(t, "date"), u = U(o.records[0]?.date || ""), d = H({
      get: () => n.value ?? u.value,
      set: (g) => {
        n.value === void 0 ? u.value = g : n.value = g;
      }
    });
    ye(() => o.records, (g) => {
      g.some((p) => p.date === u.value) || (u.value = g[0]?.date || "");
    });
    const i = H(() => o.records.find((g) => g.date === d.value)), r = (g) => Number(i.value?.foods?.[g]) || 0, v = H(() => an.filter((g) => r(g.key) <= 0)), c = H(() => an.length - v.value.length), m = H(() => Math.max(1, ...gn.map((g) => r(g.key)))), $ = {
      vegetables: ["下一餐，多一种蔬菜", "按季节与口味，换一种颜色或种类。"],
      fruit: ["给日常留一份水果", "方便的时候，选择一种完整水果。"],
      staples: ["把主食也记下来", "完整记录，才能更清楚地回顾一天。"],
      wholegrains: ["让主食多一点变化", "试着用全谷物或杂豆替换部分精制主食。"],
      dairy: ["补充适合自己的奶类选择", "可选择奶类，或核对强化配方的替代品。"],
      protein: ["正餐配一种蛋白质食物", "肉、蛋、奶或豆制品可以按偏好轮换。"],
      fish: ["在后续餐次换一种搭配", "条件允许时，将鱼或水产加入食物轮换。"]
    }, P = H(() => (v.value.length ? v.value.slice(0, 3) : [{ key: "variety" }, { key: "record" }]).map((g) => ({ key: g.key, title: $[g.key]?.[0] || (g.key === "variety" ? "继续保持食物多样性" : "记下今天的新搭配"), detail: $[g.key]?.[1] || "按自己的作息与口味，维持可持续的小习惯。" }))), y = (g) => (o.habits[d.value] || []).includes(g);
    return (g, p) => (l(), a(F, null, [
      t.embedded ? k("", !0) : (l(), a("div", Cr, [
        p[4] || (p[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "从记录中，了解自己的日常"),
          e("h1", null, "AI 营养评估"),
          e("p", null, "看见食物搭配，找到下一餐可以尝试的小调整。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: p[0] || (p[0] = (w) => g.$emit("navigate", "diary"))
        }, [
          M(V, {
            name: "plus",
            size: 17
          }),
          p[3] || (p[3] = R("添加饮食记录", -1))
        ])
      ])),
      t.records.length > 1 ? (l(), a("div", Ar, [
        (l(!0), a(F, null, q(t.records.slice(0, 7), (w) => (l(), a("button", {
          key: w.date,
          class: _e({ selected: d.value === w.date }),
          "aria-pressed": d.value === w.date,
          onClick: (_) => d.value = w.date
        }, s(w.date), 11, Sr))), 128))
      ])) : k("", !0),
      i.value ? (l(), a(F, { key: 2 }, [
        e("section", Ir, [
          e("span", Er, [
            M(V, {
              name: "leaf",
              size: 25
            })
          ]),
          e("div", null, [
            e("span", xr, s(i.value.date) + " · 饮食回顾", 1),
            e("h2", null, s(v.value.length ? "这些类别，这次还没有记到" : "这次记录覆盖了多类食物"), 1),
            e("p", null, s(v.value.length ? v.value.map((w) => w.name).join("、") : "保持多样性，也继续留意食物的份量与搭配。"), 1)
          ]),
          e("div", jr, [
            e("strong", null, [
              R(s(c.value), 1),
              e("small", null, " / " + s(b(an).length), 1)
            ]),
            p[5] || (p[5] = e("span", null, "主要类别已记录", -1))
          ])
        ]),
        e("div", Ur, [
          e("section", Dr, [
            e("div", Nr, [
              p[6] || (p[6] = e("div", null, [
                e("h2", null, "食物类别覆盖"),
                e("p", null, "按这一日保存的食用克数汇总")
              ], -1)),
              M(V, { name: "chart" })
            ]),
            e("div", Tr, [
              (l(!0), a(F, null, q(b(gn), (w) => (l(), a("div", {
                key: w.key,
                class: "vb-coverage-row"
              }, [
                e("span", Pr, [
                  M(V, {
                    name: b(cl)[w.key],
                    size: 17
                  }, null, 8, ["name"])
                ]),
                e("span", Rr, [
                  R(s(w.name), 1),
                  w.key === "snacks" ? (l(), a("small", Or, "可选记录")) : k("", !0)
                ]),
                e("span", Mr, [
                  e("i", {
                    style: sl({ width: r(w.key) / m.value * 100 + "%" })
                  }, null, 4)
                ]),
                e("span", {
                  class: _e(["vb-coverage-value", { "is-missing": !r(w.key) }])
                }, s(r(w.key) ? `${Math.round(r(w.key) * 10) / 10} g` : "未记录"), 3)
              ]))), 128))
            ]),
            e("p", zr, [
              M(V, {
                name: "info",
                size: 15
              }),
              p[7] || (p[7] = R("未记录不等于没吃，也不能据此判断营养缺乏。", -1))
            ])
          ]),
          e("section", Fr, [
            p[8] || (p[8] = e("div", { class: "vb-section-heading" }, [
              e("div", null, [
                e("h2", null, "下一餐，做一点小调整"),
                e("p", null, "选一件适合自己的事就好")
              ]),
              e("span", { class: "vb-pill" }, "可选建议")
            ], -1)),
            (l(!0), a(F, null, q(P.value, (w) => (l(), a("label", {
              key: w.key,
              class: _e(["vb-check-row", { done: y(w.key) }])
            }, [
              e("input", {
                type: "checkbox",
                checked: y(w.key),
                onChange: (_) => g.$emit("toggle-habit", d.value, w.key)
              }, null, 40, Lr),
              e("span", null, [
                e("strong", null, s(w.title), 1),
                e("small", null, s(w.detail), 1)
              ])
            ], 2))), 128)),
            p[9] || (p[9] = e("p", { class: "vb-section-note" }, "勾选仅记录行动，不会改变上面的食物统计。", -1))
          ])
        ])
      ], 64)) : (l(), a("section", Br, [
        e("span", Vr, [
          M(V, {
            name: "bowl",
            size: 36
          })
        ]),
        e("h2", null, s(d.value ? "所选日期还没有饮食记录" : "先从记录一天饮食开始"), 1),
        p[11] || (p[11] = e("p", null, "保存这一天的饮食后，可以在这里回顾食物类别和搭配。", -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: p[1] || (p[1] = (w) => g.$emit("navigate", "diary"))
        }, [
          p[10] || (p[10] = R("去记录饮食", -1)),
          M(V, {
            name: "arrow",
            size: 17
          })
        ])
      ])),
      e("section", qr, [
        e("span", Gr, [
          M(V, {
            name: "shield",
            size: 23
          })
        ]),
        e("div", null, [
          p[12] || (p[12] = e("span", { class: "vb-small-label" }, "补充剂安全提示", -1)),
          e("h2", null, s(t.flags.length ? "你标记了需要谨慎核对的情况" : "先看饮食，再考虑补充剂"), 1),
          e("p", null, s(t.flags.length ? "用药、特殊生理阶段或健康状况可能影响适用性，请让医生或药师核对。" : "饮食记录不能判断身体是否缺乏营养素，也不会自动生成补充剂剂量。"), 1)
        ]),
        e("button", {
          class: "vb-text-button",
          onClick: p[2] || (p[2] = (w) => g.$emit("navigate", "about"))
        }, [
          p[13] || (p[13] = R("查看注意事项", -1)),
          M(V, {
            name: "arrow",
            size: 17
          })
        ])
      ])
    ], 64));
  }
}, Hr = {
  key: 0,
  class: "vb-page-title"
}, Wr = { class: "vb-date-input" }, Kr = { class: "vb-data-note vb-report-privacy" }, Yr = {
  key: 1,
  class: "vb-report-filter"
}, Xr = {
  key: 2,
  class: "vb-report-list"
}, Qr = { class: "vb-report-card-top" }, Zr = { class: "vb-icon-badge" }, eu = {
  key: 0,
  class: "vb-feature-error"
}, tu = {
  key: 1,
  class: "vb-inline-warning"
}, nu = { class: "vb-report-card-actions" }, lu = ["onClick"], au = ["disabled", "onClick"], su = {
  key: 3,
  class: "vb-glass vb-report-empty"
}, ou = { class: "vb-icon-badge" }, iu = /* @__PURE__ */ ot({
  __name: "ReportsPage",
  props: {
    reports: {},
    records: {},
    profile: {},
    embedded: { type: Boolean },
    selectedDate: {}
  },
  emits: ["open", "retry", "record", "navigate"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = U(""), i = H(() => n.selectedDate ?? d.value), { isStale: r } = Pn(), v = H(() => n.reports.filter((P) => !i.value || P.date === i.value)), c = H(() => n.records.find((P) => !i.value || P.date === i.value));
    function m(P) {
      return n.records.find((y) => y.date === P.date);
    }
    function $(P) {
      return P.status === "complete" && r(P, m(P), n.profile) ? "需更新" : {
        pending: "正在分析",
        complete: "已完成",
        failed: "分析失败",
        interrupted: "已中断"
      }[P.status];
    }
    return (P, y) => (l(), a(F, null, [
      t.embedded ? k("", !0) : (l(), a("div", Hr, [
        y[4] || (y[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "让每一次记录都有回顾"),
          e("h1", null, "AI 营养报告"),
          e("p", null, "按日期查看饮食分析，记录改变后可随时更新。")
        ], -1)),
        e("label", Wr, [
          M(V, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": y[0] || (y[0] = (g) => d.value = g),
            type: "date",
            "aria-label": "按饮食日期筛选报告"
          }, null, 512), [
            [ke, d.value]
          ])
        ])
      ])),
      e("p", Kr, s(b(dl)) + "生成分析时，已确认的食物、克数与基础营养档案会经网站服务端发送给维衡 AI；照片和备注不随每日分析发送。", 1),
      !t.embedded && i.value ? (l(), a("div", Yr, [
        e("span", null, s(v.value.length) + " 份报告", 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: y[1] || (y[1] = (g) => d.value = "")
        }, "清除日期筛选")
      ])) : k("", !0),
      v.value.length ? (l(), a("div", Xr, [
        (l(!0), a(F, null, q(v.value, (g) => (l(), a("article", {
          key: g.id,
          class: "vb-glass vb-report-card"
        }, [
          e("div", Qr, [
            e("span", Zr, [
              M(V, { name: "report" })
            ]),
            e("div", null, [
              e("h2", null, s(g.date), 1),
              e("small", null, "发起时间 · " + s(new Date(g.requestedAt).toLocaleString("zh-CN", { hour12: !1 })), 1)
            ]),
            e("span", {
              class: _e(["vb-pill", { "needs-update": $(g) === "需更新" }])
            }, s($(g)), 3)
          ]),
          e("p", null, s(g.result?.summary || g.error || "AI 正在根据记录生成分析，可以稍后回来查看。"), 1),
          m(g) ? $(g) === "需更新" ? (l(), a("small", tu, "记录或个人目标已变化，此报告使用的是旧版本。")) : k("", !0) : (l(), a("small", eu, "对应记录已删除，保留报告快照。")),
          e("div", nu, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (p) => u("open", g.date, g.id)
            }, [
              y[5] || (y[5] = R("打开报告", -1)),
              M(V, {
                name: "arrow",
                size: 15
              })
            ], 8, lu),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: g.status === "pending" || !m(g),
              onClick: (p) => u("retry", g.date)
            }, s(["failed", "interrupted"].includes(g.status) ? "重试分析" : "重新分析"), 9, au)
          ])
        ]))), 128))
      ])) : (l(), a("section", su, [
        e("span", ou, [
          M(V, {
            name: "report",
            size: 25
          })
        ]),
        c.value ? (l(), a(F, { key: 0 }, [
          y[7] || (y[7] = e("h2", null, "有饮食记录，尚无 AI 报告", -1)),
          e("p", null, s(c.value.date) + " 的饮食已经保存，可以手动生成分析。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: y[2] || (y[2] = (g) => u("open", c.value.date, ""))
          }, [
            y[6] || (y[6] = R("前往生成报告", -1)),
            M(V, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64)) : (l(), a(F, { key: 1 }, [
          e("h2", null, s(i.value ? "所选日期还没有饮食记录" : "从记录第一餐开始"), 1),
          y[9] || (y[9] = e("p", null, "先保存饮食记录，再按需生成 AI 分析。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: y[3] || (y[3] = (g) => i.value ? u("record", i.value) : u("navigate", "diary"))
          }, [
            y[8] || (y[8] = R("去记录饮食", -1)),
            M(V, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64))
      ]))
    ], 64));
  }
}), ru = { class: "vb-page-title" }, uu = {
  class: "vb-assessment-block",
  "aria-labelledby": "diet-assessment-heading"
}, du = { class: "vb-section-heading vb-integrated-heading" }, cu = { class: "vb-subtle-label" }, vu = {
  class: "vb-assessment-block vb-assessment-reports",
  "aria-labelledby": "ai-report-heading"
}, mu = { class: "vb-section-heading vb-integrated-heading" }, bu = { class: "vb-subtle-label" }, pu = /* @__PURE__ */ ot({
  __name: "AiNutritionAssessmentPage",
  props: {
    records: {},
    habits: {},
    flags: {},
    reports: {},
    profile: {}
  },
  emits: ["navigate", "toggleHabit", "openReport", "retryReport", "recordDate"],
  setup(t, { emit: o }) {
    const n = o, u = U(Ue());
    function d(i, r) {
      n("openReport", i, r);
    }
    return (i, r) => (l(), a(F, null, [
      e("div", ru, [
        r[9] || (r[9] = e("div", null, [
          e("h1", null, "营养摄入分析"),
          e("p", null, "摄入汇总、饮食结构和 AI 报告使用下方所选的同一饮食日期。未记录不计为 0。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: r[0] || (r[0] = (v) => n("recordDate", u.value))
        }, [
          M(V, {
            name: "plus",
            size: 17
          }),
          r[8] || (r[8] = R("添加饮食记录 ", -1))
        ])
      ]),
      M(ua, {
        date: u.value,
        "onUpdate:date": r[1] || (r[1] = (v) => u.value = v),
        records: t.records,
        reports: t.reports,
        profile: t.profile || void 0
      }, null, 8, ["date", "records", "reports", "profile"]),
      e("section", uu, [
        e("div", du, [
          r[10] || (r[10] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "饮食结构回顾"),
            e("h2", { id: "diet-assessment-heading" }, "食物类别评估")
          ], -1)),
          e("span", cu, s(u.value) + " · 按已保存记录统计", 1)
        ]),
        M(Jr, {
          records: t.records,
          habits: t.habits,
          flags: t.flags,
          date: u.value,
          "onUpdate:date": r[2] || (r[2] = (v) => u.value = v),
          embedded: "",
          onNavigate: r[3] || (r[3] = (v) => v === "diary" ? n("recordDate", u.value) : n("navigate", v)),
          onToggleHabit: r[4] || (r[4] = (v, c) => n("toggleHabit", v, c))
        }, null, 8, ["records", "habits", "flags", "date"])
      ]),
      e("section", vu, [
        e("div", mu, [
          r[11] || (r[11] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "每日 AI 分析"),
            e("h2", { id: "ai-report-heading" }, "AI 营养报告")
          ], -1)),
          e("span", bu, "饮食日期 " + s(u.value), 1)
        ]),
        M(iu, {
          reports: t.reports,
          records: t.records,
          profile: t.profile,
          "selected-date": u.value,
          embedded: "",
          onOpen: d,
          onRetry: r[5] || (r[5] = (v) => n("retryReport", v)),
          onRecord: r[6] || (r[6] = (v) => n("recordDate", v)),
          onNavigate: r[7] || (r[7] = (v) => n("navigate", v))
        }, null, 8, ["reports", "records", "profile", "selected-date"])
      ])
    ], 64));
  }
}), fu = ["energy", "protein", "carbs", "fat"], Qt = (t) => JSON.stringify([t.name?.trim(), Number(t.grams), t.reviewReason === "state_mismatch" ? null : t.foodId || null]);
function $n(t) {
  const o = t.map((n) => {
    const u = n.reviewReason === "state_mismatch" ? null : n.foodId || null;
    return { ...n, foodId: u, referenceConfirmed: !0, nutritionSnapshot: Zt(de[u]) };
  });
  return In(o, t.flatMap((n, u) => n.aiEstimate?.basis === Qt(n) ? [{ ...n.aiEstimate, entryId: String(u) }] : []));
}
function zn(t) {
  return $n(t).map((o, n) => ({ entry: o, index: n })).filter(({ entry: o }) => fu.some((n) => o.nutritionSnapshot?.values?.[n] == null && !o.nutritionSnapshot?.ranges?.[n]));
}
function Il(t, o, n) {
  if (!Array.isArray(n.estimates) || n.estimates.length !== o.length) throw Error("AI 补估结果不完整，请重试。");
  const u = /* @__PURE__ */ new Set(), d = t.map((i) => ({ ...i }));
  for (const i of n.estimates) {
    const r = Number(i.entryId), v = o[r];
    if (!Number.isInteger(r) || !v || u.has(r)) throw Error("AI 补估条目不匹配，请重试。");
    u.add(r), d[v.index].aiEstimate = { ...i, model: n.model, generatedAt: n.generatedAt, entryId: String(v.index), basis: Qt(t[v.index]) };
  }
  if (zn(d).length) throw Error("AI 补估结果不完整，请重试。");
  return d;
}
const Mt = /* @__PURE__ */ new Map();
function gu(t) {
  return t.reviewReason === "state_mismatch" || !t.foodId;
}
function yu(t) {
  return !!t.name?.trim() && (t.identityDecision === "selected" && !!t.foodId || t.identityDecision === "manual" && !t.foodId || t.identityDecision === "accepted" && !gu(t));
}
function _n(t) {
  return Array.isArray(t) && t.length > 0 && t.every((o) => typeof o.name == "string" && o.name.trim().length > 0 && o.name.length <= 100 && o.grams !== null && o.grams !== "" && Number.isFinite(Number(o.grams)) && Number(o.grams) >= 0.1 && Number(o.grams) <= 5e3);
}
function hu(t) {
  return _n(t) ? t.map((o) => {
    const n = o.reviewReason === "state_mismatch" ? null : o.foodId || null;
    return { ...o, foodId: n, name: o.name.trim(), grams: Number(o.grams), identityDecision: n ? "selected" : "manual" };
  }) : null;
}
function ku(t) {
  return Array.isArray(t) && t.length > 0 && t.every((o) => yu(o) && o.grams !== null && o.grams !== "" && Number.isFinite(Number(o.grams)) && Number(o.grams) >= 0.1 && Number(o.grams) <= 5e3);
}
const wu = { class: "vb-photo-picker" }, $u = {
  key: 0,
  class: "vb-photo-preview"
}, _u = ["src"], Cu = { class: "vb-photo-actions" }, Au = ["disabled"], Su = ["disabled"], Iu = {
  key: 1,
  class: "vb-photo-hint",
  role: "status"
}, Eu = {
  key: 2,
  class: "vb-photo-error",
  role: "alert"
}, xu = ["src"], ju = {
  __name: "DiaryPhotoPicker",
  props: { modelValue: { type: Object, default: null } },
  emits: ["update:modelValue", "selected"],
  setup(t, { emit: o }) {
    const n = o, u = U(!1), d = U(null), i = U(null), r = U(""), v = U(!1);
    function c(p) {
      return new Promise((w, _) => {
        const A = URL.createObjectURL(p), j = new Image();
        j.onload = () => w({ image: j, url: A }), j.onerror = () => {
          URL.revokeObjectURL(A), _(new Error("这张图片无法预览，请尝试 JPG、PNG 或 WebP 图片。"));
        }, j.src = A;
      });
    }
    function m(p, w) {
      return new Promise((_, A) => p.toBlob((j) => j ? _(j) : A(new Error("图片处理失败，请重新选择。")), "image/jpeg", w));
    }
    function $(p) {
      return new Promise((w, _) => {
        const A = new FileReader();
        A.onload = () => w(A.result), A.onerror = () => _(new Error("图片读取失败，请重新选择。")), A.readAsDataURL(p);
      });
    }
    async function P(p) {
      let w;
      try {
        const _ = await createImageBitmap(p);
        w = { image: _, width: _.width, height: _.height, cleanup: () => _.close() };
      } catch {
        const _ = await c(p);
        w = { image: _.image, width: _.image.naturalWidth, height: _.image.naturalHeight, cleanup: () => URL.revokeObjectURL(_.url) };
      }
      try {
        const _ = Math.min(1, 1200 / Math.max(w.width, w.height)), A = document.createElement("canvas");
        A.width = Math.max(1, Math.round(w.width * _)), A.height = Math.max(1, Math.round(w.height * _));
        const j = A.getContext("2d");
        if (!j) throw new Error("浏览器暂不支持图片预览。");
        j.drawImage(w.image, 0, 0, A.width, A.height);
        let L = await m(A, 0.76);
        if (L.size > 32e4 && (L = await m(A, 0.58)), L.size > 32e4) {
          const G = document.createElement("canvas");
          G.width = Math.round(A.width * 0.75), G.height = Math.round(A.height * 0.75), G.getContext("2d")?.drawImage(A, 0, 0, G.width, G.height), L = await m(G, 0.58);
        }
        return await $(L);
      } finally {
        w.cleanup();
      }
    }
    async function y(p, w) {
      const _ = p.target, A = _.files?.[0];
      if (_.value = "", !!A) {
        if (r.value = "", !A.type.startsWith("image/") || A.type === "image/svg+xml") {
          r.value = "请选择 JPG、PNG 或其他常见照片格式。";
          return;
        }
        if (A.size > 12 * 1024 * 1024) {
          r.value = "图片需小于 12 MB，请先选择较小的图片。";
          return;
        }
        v.value = !0;
        try {
          const j = await P(A), L = { name: A.name.slice(0, 100), dataUrl: j, source: w, mime: "image/jpeg" };
          n("update:modelValue", L), n("selected", L);
        } catch (j) {
          r.value = j instanceof Error ? j.message : "无法处理这张图片，请重新选择。";
        } finally {
          v.value = !1;
        }
      }
    }
    function g() {
      r.value = "", n("update:modelValue", null);
    }
    return (p, w) => (l(), a("div", wu, [
      e("input", {
        ref_key: "cameraInput",
        ref: d,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        capture: "environment",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: w[0] || (w[0] = (_) => y(_, "拍照"))
      }, null, 544),
      e("input", {
        ref_key: "localInput",
        ref: i,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: w[1] || (w[1] = (_) => y(_, "本地图片"))
      }, null, 544),
      t.modelValue ? (l(), a("div", $u, [
        e("button", {
          type: "button",
          class: "vb-photo-zoom",
          "aria-label": "查看照片大图",
          onClick: w[2] || (w[2] = (_) => u.value = !0)
        }, [
          e("img", {
            src: t.modelValue.dataUrl,
            alt: "本次饮食照片预览"
          }, null, 8, _u)
        ]),
        e("span", null, [
          e("strong", null, s(t.modelValue.name), 1),
          e("small", null, s(t.modelValue.source) + " · 点击图片查看大图", 1)
        ]),
        e("button", {
          type: "button",
          class: "vb-icon-button",
          "aria-label": "移除照片",
          onClick: g
        }, [
          M(V, {
            name: "close",
            size: 15
          })
        ])
      ])) : k("", !0),
      e("div", Cu, [
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: v.value,
          onClick: w[3] || (w[3] = (_) => d.value?.click())
        }, [
          M(V, {
            name: "camera",
            size: 17
          }),
          w[6] || (w[6] = R("拍照", -1))
        ], 8, Au),
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: v.value,
          onClick: w[4] || (w[4] = (_) => i.value?.click())
        }, [
          M(V, {
            name: "upload",
            size: 17
          }),
          R(s(t.modelValue ? "更换照片" : "本地选择"), 1)
        ], 8, Su)
      ]),
      v.value ? (l(), a("p", Iu, "正在准备图片…")) : r.value ? (l(), a("p", Eu, s(r.value), 1)) : k("", !0),
      u.value && t.modelValue ? (l(), be(lt, {
        key: 3,
        title: "饮食照片预览",
        wide: "",
        onClose: w[5] || (w[5] = (_) => u.value = !1)
      }, {
        default: nt(() => [
          e("img", {
            class: "vb-photo-large",
            src: t.modelValue.dataUrl,
            alt: "饮食照片大图"
          }, null, 8, xu)
        ]),
        _: 1
      })) : k("", !0)
    ]));
  }
}, tn = "weiheng.trial.local.v1:", El = 1, Fn = { record: "保存一天饮食记录", photo: "使用照片识别", plan: "使用膳食方案", feedback: "提交一条体验反馈" }, xl = { record: 3, photo: 1, plan: 1, feedback: 1 }, Uu = ["匿名参与者编号", "任务编号", "任务说明", "实际参与时间", "设备及网络", "是否独立完成", "结果成功失败中断", "实际用时秒未测留空", "协助情况", "操作体验1至5", "解释清晰度1至5", "问题与建议", "是否同意用于脱敏汇总"], nl = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10), Du = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().replace("Z", "+08:00"), Nu = (t) => '"' + String(t ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replaceAll('"', '""') + '"';
function Ln(t, o) {
  try {
    const n = JSON.parse(t.getItem(tn + o) || "null");
    return n?.version === El && typeof n.id == "string" && Array.isArray(n.events) ? n : null;
  } catch {
    return null;
  }
}
function Tu(t, o, { consented: n, independent: u }, d = (/* @__PURE__ */ new Date()).toISOString()) {
  if (n !== !0) throw Error("请先阅读并勾选自愿参与和同意脱敏汇总。");
  if (typeof u != "boolean") throw Error("请选择是否独立完成任务。");
  const i = Ln(t, o);
  if (i) return i;
  const r = { version: El, id: "T-" + crypto.randomUUID(), startedAt: d, independent: u, events: [] };
  return t.setItem(tn + o, JSON.stringify(r)), r;
}
function Pu(t, o) {
  t.removeItem(tn + o);
}
function jl(t, o, n, { recordDate: u, feedback: d, now: i = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!Object.hasOwn(Fn, n)) return null;
  const r = Ln(t, o);
  if (!r) return null;
  const v = r.events.filter((m) => m.kind === n);
  if (n === "record" && (!/^\d{4}-\d{2}-\d{2}$/.test(u || "") || u < nl(r.startedAt) || u > nl(i) || v.some((m) => m.recordDate === u)) || n !== "feedback" && v.length >= xl[n]) return r;
  const c = n === "feedback" ? String(d ?? "").trim().slice(0, 300) : "";
  if (n === "feedback" && !c) throw Error("请填写实际体验反馈。");
  return n === "feedback" && (r.events = r.events.filter((m) => m.kind !== n)), r.events.push({ kind: n, at: i, ...n === "record" ? { recordDate: u } : {}, ...c ? { feedback: c } : {} }), t.setItem(tn + o, JSON.stringify(r)), r;
}
function Bn(t, o, n) {
  if (!(typeof window > "u"))
    try {
      jl(window.localStorage, t, o, n);
    } catch {
    }
}
function Ul(t) {
  return Object.entries(Fn).map(([o, n]) => ({ kind: o, label: n, total: xl[o], done: t?.events.filter((u) => u.kind === o).length || 0 }));
}
function Ru(t) {
  if (!t || !Ul(t).every((n) => n.done >= n.total)) throw Error("请完成任务清单后再导出。");
  const o = t.events.map((n) => [
    t.id,
    n.kind === "record" ? "record-" + n.recordDate : n.kind,
    Fn[n.kind],
    Du(n.at),
    "",
    t.independent ? "是" : "否",
    "成功",
    "",
    "",
    "",
    "",
    n.feedback || "",
    "同意"
  ]);
  return "\uFEFF" + [Uu, ...o].map((n) => n.map(Nu).join(",")).join(`\r
`) + `\r
`;
}
const Ou = { class: "vb-glass vb-photo-card" }, Mu = { class: "vb-aside-heading" }, zu = { class: "vb-photo-badge" }, Fu = { class: "vb-photo-disclosure" }, Lu = { class: "vb-data-note" }, Bu = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Vu = {
  key: 1,
  class: "vb-ai-progress",
  role: "status"
}, qu = {
  key: 2,
  class: "vb-recognition-failed"
}, Gu = {
  class: "vb-feature-error",
  role: "alert"
}, Ju = ["disabled"], Hu = ["disabled"], Wu = {
  key: 4,
  class: "vb-recognition-results"
}, Ku = {
  key: 0,
  class: "vb-recognition-meta"
}, Yu = { key: 0 }, Xu = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, Qu = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, Zu = { class: "vb-recognized-list" }, ed = ["aria-label", "onClick"], td = {
  key: 0,
  class: "vb-recognition-matches"
}, nd = ["onClick"], ld = {
  key: 1,
  class: "vb-photo-choose"
}, ad = ["value", "onInput"], sd = { class: "vb-recognition-matches" }, od = ["onClick"], id = ["onClick"], rd = { class: "vb-recognition-name" }, ud = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], dd = { class: "vb-recognition-weight" }, cd = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], vd = { key: 2 }, md = { key: 3 }, bd = {
  key: 4,
  class: "vb-data-note"
}, pd = {
  key: 3,
  class: "vb-data-note"
}, fd = { class: "vb-recognition-actions" }, gd = ["disabled"], yd = ["disabled"], hd = {
  __name: "PhotoRecognitionPanel",
  props: { draft: Object, legacyPhoto: Object, confirming: Boolean },
  emits: ["confirm"],
  setup(t, { emit: o }) {
    const n = t, u = o, { state: d } = Dn(), i = U(null), r = U(""), v = /* @__PURE__ */ new Map(), c = U(0), m = () => {
      i.value || c.value++;
    }, $ = U(Date.now());
    let P;
    st(() => {
      window.addEventListener("weiheng-media-synced", m), P = setInterval(() => {
        $.value = Date.now();
      }, 1e4);
    }), ol(() => {
      window.removeEventListener("weiheng-media-synced", m), clearInterval(P);
    });
    const y = H(() => n.draft.recognition), g = H(() => xe.value && i.value && $.value - Date.parse(y.value?.startedAt || "") >= 12e4), p = H(() => {
      const f = y.value?.generatedAt;
      if (!f) return "";
      const N = new Date(f);
      return Number.isNaN(N.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(N);
    }), w = H(() => !n.confirming && y.value?.estimationStatus !== "pending" && !y.value?.confirmed && _n(y.value?.items)), _ = U({}), A = U({}), j = (f) => !!A.value[f.id], L = (f) => _.value[f.id] ?? f.name ?? "";
    function G(f, N) {
      _.value[f.id] = N;
    }
    function J(f) {
      const N = (f.candidates || []).map((T) => de[T.foodId]).filter(Boolean);
      return _.value[f.id] === void 0 && N.length ? N : En(L(f), 5);
    }
    ye(() => [n.draft.date, n.draft.photoId, c.value], async ([f, N], T, ne) => {
      let se = !1;
      ne(() => {
        se = !0;
      }), r.value = "", N !== T?.[1] && (i.value = null, _.value = {}, A.value = {});
      try {
        if (N) {
          const ce = await oa("photos", N);
          if (se || n.draft.date !== f || n.draft.photoId !== N) return;
          i.value = ce || null, ce?.dataUrl && !n.draft.recognition ? ue(ce) : ce?.dataUrl && n.draft.recognition?.status === "complete" && !n.draft.recognition.confirmed && !["complete", "failed"].includes(n.draft.recognition.estimationStatus) && fe(), !xe.value && n.draft.recognition?.status === "pending" && n.draft.recognition.photoId === N && (ce?.dataUrl ? ue(ce, { resume: !0 }) : n.draft.recognition = { ...n.draft.recognition, status: "failed", error: "照片文件已不可用，请重新选择照片。" });
        } else if (n.legacyPhoto?.dataUrl && !Array.isArray(n.draft.savedEntries)) {
          const ce = { ...n.legacyPhoto, id: crypto.randomUUID(), date: f };
          await yn("photos", ce), !se && n.draft.date === f && (n.draft.photoId = ce.id, i.value = ce);
        }
      } catch (ce) {
        se || (r.value = ce.message, i.value = n.legacyPhoto || null);
      }
    }, { immediate: !0 });
    function le(f) {
      i.value = f, f || z();
    }
    async function z() {
      const f = n.draft.photoId;
      if (n.draft.photoId = null, n.draft.recognition = null, f && !d.records.some((N) => N.photoId === f) && !Object.values(d.drafts).some((N) => N.photoId === f)) try {
        await ia("photos", f);
      } catch (N) {
        r.value = N.message;
      }
    }
    async function K(f) {
      const N = n.draft.date, T = crypto.randomUUID();
      r.value = "";
      try {
        const ne = { ...f, id: T, date: N, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (await yn("photos", ne), n.draft.date !== N) return;
        i.value = ne, n.draft.photoId = T, n.draft.recognition = null, await ue(ne);
      } catch (ne) {
        r.value = ne.message;
      }
    }
    async function ge(f, N) {
      try {
        return await et("recognize", { image: f, requestId: N });
      } catch (T) {
        if (["CREDITS_EXHAUSTED", "NOT_CONFIGURED", "INVALID_CONFIG", "INVALID_IMAGE", "AUTH_FAILED", "INSUFFICIENT_BALANCE", "RATE_LIMITED", "MODEL_REQUEST"].includes(T?.code) || T?.message?.includes("超时")) throw T;
        return await new Promise((ne) => setTimeout(ne, 700)), et("recognize", { image: f, requestId: N });
      }
    }
    async function ue(f = i.value, { resume: N = !1 } = {}) {
      if (Re("photo") || !f?.dataUrl) return;
      const T = Ae(), ne = n.draft, se = ne.photoId, ce = ne.recognition?.status === "pending" && ne.recognition.photoId === se ? ne.recognition : null;
      if (ce && !N) return;
      const he = N && ce?.requestId ? ce.requestId : crypto.randomUUID();
      !N || !ce ? ne.recognition = { requestId: he, photoId: se, status: "pending", startedAt: (/* @__PURE__ */ new Date()).toISOString(), items: [], error: "", confirmed: !1 } : xe.value && (ne.recognition = { ...ce, startedAt: (/* @__PURE__ */ new Date()).toISOString() });
      try {
        const B = se || he;
        let E = v.get(B);
        E || (E = ge(f.dataUrl, B), v.set(B, E), E.finally(() => {
          v.get(B) === E && v.delete(B);
        }).catch(() => {
        }));
        const I = await E, X = d.drafts[ne.date];
        if (!X || X.photoId !== se || X.recognition?.requestId !== he || X.recognition.status !== "pending") return;
        X.recognition = { ...I, requestId: he, photoId: se, status: "complete", error: "", confirmed: !1 }, T === Ae() && I.items?.length && (Bn(T, "photo"), await fe());
      } catch (B) {
        const E = d.drafts[ne.date];
        E && E.photoId === se && E.recognition?.requestId === he && E.recognition.status === "pending" && (E.recognition = { ...E.recognition, status: "failed", error: B.message });
      }
    }
    async function fe() {
      const f = Ae(), N = n.draft, T = N.recognition;
      if (!T || T.status !== "complete" || T.confirmed || !_n(T.items)) return;
      const ne = JSON.stringify(T.items.map(Qt)), se = JSON.stringify([f, N.photoId, T.requestId, ne]), ce = () => f === Ae() && N === d.drafts[N.date] && N.recognition === T && JSON.stringify(T.items.map(Qt)) === ne;
      T.estimationStatus = "pending", T.estimationError = "";
      try {
        if (await We(T.items.map((I) => I.reviewReason === "state_mismatch" ? null : I.foodId)), !ce()) return;
        const he = zn(T.items);
        if (!he.length) {
          T.estimationStatus = "complete";
          return;
        }
        let B = Mt.get(se);
        B || (B = et("photo-food-estimate", { items: he.map(({ entry: I }) => ({ name: I.name, grams: Number(I.grams) })) }), Mt.set(se, B), B.finally(() => {
          Mt.get(se) === B && Mt.delete(se);
        }).catch(() => {
        }));
        const E = await B;
        ce() && (T.items = Il(T.items, he, E), T.estimationStatus = "complete");
      } catch (he) {
        ce() && (T.estimationStatus = "failed", T.estimationError = he.message);
      } finally {
        T.estimationStatus === "pending" && (T.estimationStatus = "idle");
      }
    }
    function Z(f) {
      A.value[f.id] = !0, f.identityDecision = null, f.aiEstimate = null;
    }
    function Se(f) {
      f.foodId = null, f.aiEstimate = null, f.identityDecision = null, f.userCorrected = !0;
    }
    function ve(f, N) {
      f.foodId = N.key, f.name = N.name, f.aiEstimate = null, f.userCorrected = !0, f.identityDecision = "selected", delete A.value[f.id];
    }
    function pe(f) {
      const N = L(f).trim();
      N && (f.name = N, f.foodId = null, f.aiEstimate = null, f.userCorrected = !0, f.identityDecision = "manual", delete A.value[f.id]);
    }
    function Ce(f) {
      f.weightCorrected = !0, f.aiEstimate = null;
    }
    function je(f) {
      const N = de[f.foodId], T = Number(f.grams);
      if (!N || !Number.isFinite(T) || T <= 0) return "";
      const ne = Hl(N, T), se = ne.energy;
      return typeof se == "number" ? `目录实测样本换算：${se.toLocaleString("zh-CN", { maximumFractionDigits: 2 })} kcal` : "目录热量未知";
    }
    function te() {
      n.draft.recognition = { ...n.draft.recognition, status: "complete", recognitionId: n.draft.recognition?.recognitionId || crypto.randomUUID(), items: n.draft.recognition?.items || [], confirmed: !1, error: "", note: n.draft.recognition?.note || "手动补充，请核对名称与份量。" }, n.draft.recognition.items.push({ id: crypto.randomUUID(), name: "", foodId: null, grams: null, uncertainty: "手动补充，请填写实际可食部重量。" });
    }
    function S(f = !0) {
      if (!w.value) return;
      const N = hu(y.value.items);
      N && (y.value.items = N, u("confirm", { estimateMissing: f, batchId: y.value.recognitionId, items: N.map((T) => ({ ...T, estimated: !0, source: "photo" })) }));
    }
    function h(f) {
      const N = f.aiEstimate?.values;
      if (!N) return "";
      const T = (ne) => Number(N[ne]?.value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
      return `AI 估算本份：${T("energy")} kcal · 蛋白质 ${T("protein")} g · 碳水 ${T("carbs")} g · 脂肪 ${T("fat")} g`;
    }
    return (f, N) => (l(), a("section", Ou, [
      e("div", Mu, [
        N[5] || (N[5] = e("div", null, [
          e("h2", null, "这一餐的照片"),
          e("p", null, "拍一餐，核对后再记入。")
        ], -1)),
        e("span", zu, [
          M(V, {
            name: "camera",
            size: 16
          })
        ])
      ]),
      e("p", Fu, "选择照片后自动识别食物、估算重量，并补估缺失营养。压缩照片会经后端发送给维衡 AI。" + s(b(xe) ? "最新一张饮食照片与草稿识别结果按账号同步。" : "照片与识别结果保存在当前浏览器。"), 1),
      M(Mn, { kind: "photo" }),
      e("small", Lu, "需要补估缺失营养时，另消耗 " + s(b(Qe).photo) + " 分；已有补估结果会复用。", 1),
      M(ju, {
        "model-value": i.value,
        "onUpdate:modelValue": le,
        onSelected: K
      }, null, 8, ["model-value"]),
      r.value ? (l(), a("p", Bu, s(r.value), 1)) : k("", !0),
      y.value?.status === "pending" ? (l(), a("div", Vu, [
        N[8] || (N[8] = e("span", { class: "vb-loading-ring" }, null, -1)),
        e("div", null, [
          N[6] || (N[6] = e("strong", null, "正在识别这一餐…", -1)),
          N[7] || (N[7] = e("small", null, "识别食物与份量，结果需要你核对。", -1)),
          g.value ? (l(), a("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            onClick: N[0] || (N[0] = (T) => ue(i.value, { resume: !0 }))
          }, "等待过久，重新识别")) : k("", !0)
        ])
      ])) : k("", !0),
      y.value?.status === "failed" ? (l(), a("div", qu, [
        e("p", Gu, s(y.value.error), 1),
        e("div", null, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: N[1] || (N[1] = (T) => ue()),
            disabled: b(Re)("photo")
          }, "重新识别", 8, Ju),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: te
          }, "手动录入")
        ])
      ])) : k("", !0),
      i.value && !y.value ? (l(), a("button", {
        key: 3,
        type: "button",
        class: "vb-button vb-button-quiet",
        onClick: N[2] || (N[2] = (T) => ue()),
        disabled: b(Re)("photo")
      }, "开始 AI 识别", 8, Hu)) : k("", !0),
      y.value?.status === "complete" ? (l(), a("div", Wu, [
        N[13] || (N[13] = e("p", { class: "vb-data-note" }, "食物与重量由 AI 估算，可直接修改，核对后确认加入。照片估重仅供参考。", -1)),
        y.value.model ? (l(), a("small", Ku, [
          R("由 " + s(b(ct)(y.value.model)) + " 识别", 1),
          p.value ? (l(), a("span", Yu, " · " + s(p.value), 1)) : k("", !0)
        ])) : k("", !0),
        y.value.estimationStatus === "pending" ? (l(), a("p", Xu, "正在自动补估缺失营养…")) : k("", !0),
        y.value.estimationStatus === "failed" ? (l(), a("p", Qu, [
          R("补估未完成：" + s(y.value.estimationError), 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: fe
          }, "重试补估")
        ])) : k("", !0),
        e("div", Zu, [
          (l(!0), a(F, null, q(y.value.items, (T, ne) => (l(), a("div", {
            key: T.id,
            class: "vb-recognized-item"
          }, [
            e("div", null, [
              e("strong", null, s(T.name || "待填写食物"), 1),
              !y.value.confirmed && !t.confirming ? (l(), a("button", {
                key: 0,
                type: "button",
                class: "vb-icon-button",
                "aria-label": "删除识别项" + (ne + 1),
                onClick: (se) => y.value.items.splice(ne, 1)
              }, [
                M(V, {
                  name: "close",
                  size: 14
                })
              ], 8, ed)) : k("", !0)
            ]),
            !y.value.confirmed && !t.confirming ? (l(), a("div", td, [
              j(T) ? k("", !0) : (l(), a("button", {
                key: 0,
                type: "button",
                onClick: (se) => Z(T)
              }, "不对？改选食物", 8, nd))
            ])) : k("", !0),
            !y.value.confirmed && !t.confirming && j(T) ? (l(), a("div", ld, [
              e("label", null, [
                N[9] || (N[9] = R("搜索实际食物", -1)),
                e("input", {
                  value: L(T),
                  maxlength: "100",
                  placeholder: "搜索食物名称",
                  onInput: (se) => G(T, se.target.value)
                }, null, 40, ad)
              ]),
              e("div", sd, [
                (l(!0), a(F, null, q(J(T), (se) => (l(), a("button", {
                  key: se.key,
                  type: "button",
                  onClick: (ce) => ve(T, se)
                }, s(se.name), 9, od))), 128)),
                L(T).trim() ? (l(), a("button", {
                  key: 0,
                  type: "button",
                  onClick: (se) => pe(T)
                }, "使用此名称，不绑定目录", 8, id)) : k("", !0)
              ])
            ])) : k("", !0),
            e("label", rd, [
              N[10] || (N[10] = R("食物名称", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (se) => T.name = se,
                maxlength: "100",
                disabled: y.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ne + 1) + "名称",
                onInput: (se) => Se(T)
              }, null, 40, ud), [
                [ke, T.name]
              ])
            ]),
            e("label", dd, [
              N[11] || (N[11] = R("可食部", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (se) => T.grams = se,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                disabled: y.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ne + 1) + "克数",
                placeholder: "核对克数",
                onInput: (se) => Ce(T)
              }, null, 40, cd), [
                [ke, T.grams]
              ]),
              N[12] || (N[12] = R("克", -1))
            ]),
            y.value.confirmed && T.foodId ? (l(), a("small", vd, s(b(de)[T.foodId]?.source ? "目录实测 · " + je(T) : "目录缺失营养值"), 1)) : y.value.confirmed ? (l(), a("small", md, s(T.aiEstimate ? "AI 估算补缺 · " + h(T) : "未匹配目录；可保留未知或使用 AI 补估"), 1)) : k("", !0),
            y.value.confirmed ? k("", !0) : (l(), a("small", bd, s(T.uncertainty || "AI 估重，请按实际份量核对。"), 1))
          ]))), 128))
        ]),
        y.value.items.length ? k("", !0) : (l(), a("p", pd, "没有识别到可靠的食物项目。可更换照片、重试或手动添加。")),
        e("div", fd, [
          !y.value.confirmed && !t.confirming ? (l(), a("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            disabled: b(Re)("photo"),
            onClick: N[3] || (N[3] = (T) => ue())
          }, "重新识别食物与重量", 8, gd)) : k("", !0),
          !y.value.confirmed && !t.confirming ? (l(), a("button", {
            key: 1,
            type: "button",
            class: "vb-text-button",
            onClick: te
          }, "＋补充遗漏食物")) : k("", !0),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !w.value,
            onClick: N[4] || (N[4] = (T) => S())
          }, s(y.value.confirmed ? "已加入本次选择" : y.value.estimationStatus === "pending" ? "正在补估…" : t.confirming ? "正在加入…" : "确认并加入记录"), 9, yd)
        ])
      ])) : k("", !0)
    ]));
  }
}, kd = /* @__PURE__ */ Ye(hd, [["__scopeId", "data-v-3e859d5e"]]), wd = { class: "vb-diary-page" }, $d = { class: "vb-page-title" }, _d = { class: "vb-date-input" }, Cd = ["max"], Ad = {
  key: 0,
  class: "vb-diary-grid"
}, Sd = {
  class: "vb-diary-aside",
  "aria-label": "记录摘要和最近记录"
}, Id = ["disabled"], Ed = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, xd = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"], jd = { class: "vb-section-heading" }, Ud = { class: "vb-pill" }, Dd = {
  key: 0,
  class: "vb-selected-list"
}, Nd = {
  key: 1,
  class: "vb-muted-empty"
}, Td = { class: "vb-section-heading" }, Pd = {
  key: 0,
  class: "vb-history-list"
}, Rd = ["aria-label", "onClick"], Od = ["onClick"], Md = ["aria-label", "onClick"], zd = {
  key: 1,
  class: "vb-muted-empty"
}, Fd = { class: "vb-section-heading" }, Ld = { class: "vb-diary-search-row" }, Bd = { class: "vb-search-field" }, Vd = { class: "vb-meal-select" }, qd = ["value"], Gd = {
  key: 0,
  class: "vb-search-results"
}, Jd = ["onClick"], Hd = {
  key: 0,
  class: "vb-search-empty"
}, Wd = { class: "vb-diary-entry-heading" }, Kd = {
  key: 1,
  class: "vb-diary-entries"
}, Yd = { class: "vb-diary-entry-title" }, Xd = ["onClick"], Qd = ["value", "onInput", "aria-label"], Zd = ["aria-label", "onClick"], ec = { class: "vb-data-note" }, tc = {
  key: 0,
  class: "vb-pill"
}, nc = { class: "vb-entry-controls" }, lc = ["onUpdate:modelValue", "aria-label"], ac = { class: "vb-entry-meal" }, sc = ["onUpdate:modelValue"], oc = ["value"], ic = {
  key: 0,
  class: "vb-inline-warning"
}, rc = ["onClick"], uc = {
  key: 2,
  class: "vb-muted-empty"
}, dc = ["onToggle"], cc = { key: 0 }, vc = ["onClick"], mc = ["onClick"], bc = { class: "vb-field vb-notes-field" }, pc = { class: "vb-intake-more" }, fc = { key: 0 }, gc = {
  __name: "DiaryPage",
  props: { records: Array, reports: { type: Array, default: () => [] }, profile: Object, nutrition: Object, initialDate: String, saving: Boolean },
  emits: ["save", "remove", "analysis", "browse", "detail"],
  setup(t, { emit: o }) {
    const n = t, u = Cn("pushUndo", () => {
    }), d = o, { state: i, ensureDraft: r, addToDraft: v } = Dn(), { isStale: c } = Pn(), m = St({}), $ = St({});
    function P(S = /* @__PURE__ */ new Date()) {
      const h = S.getHours() * 60 + S.getMinutes();
      return h >= 300 && h < 600 ? "breakfast" : h >= 600 && h <= 840 ? "lunch" : h >= 960 && h <= 1260 ? "dinner" : "snack";
    }
    const y = U(n.initialDate || Ue()), g = U(""), p = U(P()), w = U("selected"), _ = U(null), A = U("");
    ye(() => n.initialDate, (S) => {
      S && (y.value = S);
    }), ye(y, (S) => {
      r(S), A.value = "", g.value = "";
    }, { immediate: !0 });
    const j = H(() => i.drafts[y.value]), L = H(() => sn(j.value?.entries)), G = H(() => En(g.value, 8)), J = H(() => n.records.find((S) => S.date === y.value)), le = H(() => L.value.length > 0 || !!(J.value && !Array.isArray(j.value?.savedEntries))), z = (S) => n.reports.find((h) => h.date === S), K = /* @__PURE__ */ new Set(), ge = U(!1);
    async function ue(S) {
      const h = y.value, f = Ae(), N = p.value, T = h + ":" + S.key;
      if (!K.has(T)) {
        K.add(T);
        try {
          if (await We(S.key), y.value !== h || Ae() !== f) return;
          v({ date: h, foodId: S.key, grams: S.grams || 100, meal: N }), g.value = "", w.value = "selected";
        } catch (ne) {
          A.value = ne.message;
        } finally {
          K.delete(T);
        }
      }
    }
    function fe() {
      j.value.entries.push({ id: crypto.randomUUID(), foodId: null, name: g.value.trim(), grams: 100, meal: p.value, group: "unclassified", source: "manual", referenceConfirmed: !0 }), g.value = "";
    }
    function Z(S) {
      const h = j.value, [f] = h.entries.splice(S, 1);
      f && u({ label: "移除草稿食物", restore: () => h.entries.splice(S, 0, f) });
    }
    function Se(S, h) {
      const f = h.target.value;
      f.trim() !== S.name.trim() && delete S.nutritionSnapshot, S.name = f;
    }
    async function ve({ batchId: S, estimateMissing: h = !1 }) {
      const f = y.value, N = Ae(), T = j.value, ne = T.photoId, se = T.recognition?.requestId;
      if (ge.value || T.appliedBatches.includes(S)) return;
      const ce = T.recognition;
      if (ce?.status !== "complete" || ce.recognitionId !== S || !ku(ce.items)) {
        A.value = "请先逐项确认食物身份和克数。";
        return;
      }
      const he = ce.items.map((B) => ({ ...B }));
      ge.value = !0, A.value = "";
      try {
        await We(he.map((ae) => ae.foodId));
        let B = he, E = sn($n(B).map((ae) => ({ ...ae, id: crypto.randomUUID(), meal: p.value, source: "photo", estimated: !0 })));
        if (E.length !== he.length) throw new Error("请核对每项食物名称与克数。");
        const I = zn(B);
        let X = [];
        if (I.length && h) {
          const ae = await et("photo-food-estimate", { items: I.map(({ entry: re }) => ({ name: re.name, grams: re.grams })) });
          if (!Array.isArray(ae.estimates) || ae.estimates.length !== I.length) throw new Error("AI 估算结果不完整，请重试。");
          B = Il(B, I, ae), X = B.flatMap((re) => re.aiEstimate ? [re.aiEstimate] : []), E = sn($n(B).map((re, it) => ({ ...re, id: E[it].id, meal: p.value, source: "photo", estimated: !0 })));
        }
        if (y.value !== f || Ae() !== N || j.value !== T || T.photoId !== ne || T.recognition?.requestId !== se || T.appliedBatches.includes(S)) return;
        for (const ae of X) T.recognition.items[Number(ae.entryId)].aiEstimate = ae;
        T.entries.push(...E), T.appliedBatches.push(S), T.recognition.confirmed = !0, w.value = "selected";
      } catch (B) {
        A.value = `未收录食物的 AI 营养估算失败：${B.message}。请核对食物后重试，尚未加入记录。`;
      } finally {
        ge.value = !1;
      }
    }
    function pe() {
      if (n.saving || !le.value) return;
      if (A.value = "", L.value.length !== j.value.entries.length) {
        A.value = "请填写每项食物名称，并将克数设为 0.1–5000 克；不需要的项目可删除。";
        return;
      }
      const S = JSON.parse(JSON.stringify(j.value));
      Array.isArray(S.savedEntries) && (S.entries = [...S.savedEntries, ...S.entries], delete S.savedEntries), d("save", S);
    }
    function Ce(S) {
      w.value = S, matchMedia("(max-width:950px)").matches && Ve(() => _.value?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
    function je(S) {
      const h = ["ArrowRight", "ArrowDown", "End"].includes(S.key) ? "history" : ["ArrowLeft", "ArrowUp", "Home"].includes(S.key) ? "selected" : null;
      h && (S.preventDefault(), Ce(h), Ve(() => document.getElementById("vb-tab-" + h)?.focus()));
    }
    function te(S) {
      const h = z(S.date);
      return h ? h.status === "complete" && c(h, S, n.profile) ? "报告需更新" : h.status === "pending" ? "分析中" : h.status === "complete" ? "查看 AI 报告" : "重试 AI 分析" : "生成 AI 报告";
    }
    return (S, h) => (l(), a("div", wd, [
      e("div", $d, [
        h[8] || (h[8] = e("div", null, [
          e("h1", null, "饮食记录"),
          e("p", null, "填写可食部克数，核对食物，再保存这一天。")
        ], -1)),
        e("label", _d, [
          M(V, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": h[0] || (h[0] = (f) => y.value = f),
            type: "date",
            max: b(Ue)(),
            "aria-label": "饮食记录日期"
          }, null, 8, Cd), [
            [ke, y.value]
          ])
        ])
      ]),
      j.value ? (l(), a("div", Ad, [
        e("aside", Sd, [
          (l(), be(kd, {
            key: y.value,
            draft: j.value,
            "legacy-photo": J.value?.photo,
            confirming: ge.value,
            onConfirm: ve
          }, null, 8, ["draft", "legacy-photo", "confirming"])),
          e("div", {
            class: _e(["vb-diary-actions", { "has-analysis": J.value }])
          }, [
            e("button", {
              type: "submit",
              form: "vb-diary-form",
              class: "vb-button vb-button-primary vb-save-record",
              disabled: t.saving || !le.value
            }, [
              R(s(t.saving ? "正在保存…" : "保存记录"), 1),
              M(V, {
                name: "arrow",
                size: 17
              })
            ], 8, Id),
            J.value ? (l(), a("button", {
              key: 0,
              type: "button",
              class: "vb-button vb-button-soft",
              onClick: h[1] || (h[1] = (f) => S.$emit("analysis", y.value))
            }, s(te(J.value)), 1)) : k("", !0),
            A.value ? (l(), a("p", Ed, s(A.value), 1)) : k("", !0)
          ], 2),
          e("div", {
            class: "vb-diary-tabs",
            role: "tablist",
            "aria-label": "饮食记录摘要",
            onKeydown: je
          }, [
            (l(!0), a(F, null, q([["selected", "本次选择", L.value.length], ["history", "最近记录", t.records.length]], ([f, N, T]) => (l(), a("button", {
              id: "vb-tab-" + f,
              key: f,
              type: "button",
              role: "tab",
              "aria-selected": w.value === f,
              "aria-controls": "vb-panel-" + f,
              tabindex: w.value === f ? 0 : -1,
              class: _e({ selected: w.value === f }),
              onClick: (ne) => Ce(f)
            }, [
              R(s(N), 1),
              e("span", null, s(T), 1)
            ], 10, xd))), 128))
          ], 32),
          w.value === "selected" ? (l(), a("section", {
            key: 0,
            id: "vb-panel-selected",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-selected-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-selected",
            tabindex: "0"
          }, [
            e("div", jd, [
              e("div", null, [
                h[9] || (h[9] = e("h2", null, "本次选择", -1)),
                e("p", null, s(y.value), 1)
              ]),
              e("span", Ud, s(L.value.length) + " 项", 1)
            ]),
            M(Un, {
              entries: L.value,
              compact: ""
            }, null, 8, ["entries"]),
            L.value.length ? (l(), a("div", Dd, [
              (l(!0), a(F, null, q(L.value, (f) => (l(), a("div", {
                key: f.id
              }, [
                e("span", null, [
                  R(s(f.name), 1),
                  e("small", null, s(b(Ft).find(([N]) => N === f.meal)?.[1]) + s(f.estimated ? " · 估重" : ""), 1)
                ]),
                e("strong", null, [
                  R(s(f.grams), 1),
                  h[10] || (h[10] = e("small", null, " g", -1))
                ])
              ]))), 128))
            ])) : (l(), a("p", Nd, "选择食物后，会在这里汇总。"))
          ], 512)) : (l(), a("section", {
            key: 1,
            id: "vb-panel-history",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-history-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-history",
            tabindex: "0"
          }, [
            e("div", Td, [
              h[11] || (h[11] = e("div", null, [
                e("h2", null, "最近记录"),
                e("p", null, "打开记录或查看历史分析")
              ], -1)),
              M(V, {
                name: "calendar",
                size: 18
              })
            ]),
            t.records.length ? (l(), a("div", Pd, [
              (l(!0), a(F, null, q(t.records.slice(0, 12), (f) => (l(), a("div", {
                key: f.date,
                class: "vb-history-item vb-history-with-ai"
              }, [
                e("button", {
                  type: "button",
                  "aria-label": `打开 ${f.date} 的饮食记录`,
                  onClick: (N) => y.value = f.date
                }, [
                  h[12] || (h[12] = e("span", { class: "vb-status-dot" }, null, -1)),
                  e("span", null, [
                    e("strong", null, s(f.date), 1),
                    e("small", null, s(Object.values(f.foods || {}).filter((N) => Number(N) > 0).length) + " 类食物", 1)
                  ])
                ], 8, Rd),
                e("button", {
                  type: "button",
                  class: "vb-history-analysis",
                  onClick: (N) => S.$emit("analysis", f.date)
                }, s(te(f)), 9, Od),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "删除" + f.date + "的记录",
                  onClick: (N) => S.$emit("remove", f.date)
                }, [
                  M(V, {
                    name: "close",
                    size: 14
                  })
                ], 8, Md)
              ]))), 128))
            ])) : (l(), a("p", zd, "你的第一天记录，从今天开始。"))
          ], 512))
        ]),
        e("form", {
          id: "vb-diary-form",
          class: "vb-glass vb-diary-form",
          onSubmit: tt(pe, ["prevent"])
        }, [
          e("div", Fd, [
            h[13] || (h[13] = e("div", null, [
              e("h2", null, "这一天，吃了什么？"),
              e("p", null, "条目会保留在本地草稿，保存后进入最近记录。")
            ], -1)),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: h[2] || (h[2] = (f) => S.$emit("browse"))
            }, "食物浏览 →")
          ]),
          e("div", Ld, [
            e("label", Bd, [
              M(V, {
                name: "search",
                size: 18
              }),
              oe(e("input", {
                "onUpdate:modelValue": h[3] || (h[3] = (f) => g.value = f),
                type: "search",
                "aria-label": "搜索记录食物",
                placeholder: "搜索同一食物库，如香蕉、西红柿",
                onKeydown: h[4] || (h[4] = Ml(tt((f) => G.value[0] && ue(G.value[0]), ["prevent"]), ["enter"]))
              }, null, 544), [
                [ke, g.value]
              ])
            ]),
            e("label", Vd, [
              h[14] || (h[14] = e("span", null, "添加到", -1)),
              oe(e("select", {
                "onUpdate:modelValue": h[5] || (h[5] = (f) => p.value = f),
                "aria-label": "添加食物的餐次"
              }, [
                (l(!0), a(F, null, q(b(Ft), ([f, N]) => (l(), a("option", {
                  key: f,
                  value: f
                }, s(N), 9, qd))), 128))
              ], 512), [
                [Oe, p.value]
              ])
            ])
          ]),
          g.value.trim() ? (l(), a("div", Gd, [
            (l(!0), a(F, null, q(G.value, (f) => (l(), a("button", {
              key: f.key,
              type: "button",
              class: "vb-search-result",
              onClick: (N) => ue(f)
            }, [
              e("span", null, [
                e("strong", null, s(f.name), 1),
                e("small", null, s(f.state) + " · " + s(f.source ? "数据库样本" : "暂无成分数据"), 1)
              ]),
              M(V, {
                name: "plus",
                size: 17
              })
            ], 8, Jd))), 128)),
            G.value.length ? k("", !0) : (l(), a("p", Hd, "没有匹配项，可以手动录入；缺失营养数据不会当作 0。")),
            e("button", {
              class: "vb-add-custom-button",
              type: "button",
              onClick: fe
            }, [
              R("手动添加“" + s(g.value) + "”", 1),
              M(V, {
                name: "plus",
                size: 16
              })
            ])
          ])) : k("", !0),
          e("div", Wd, [
            e("h3", null, [
              h[15] || (h[15] = R("已选食物 ", -1)),
              e("small", null, s(j.value.entries.length) + " 项", 1)
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: fe
            }, "＋手动添加")
          ]),
          j.value.entries.length ? (l(), a("div", Kd, [
            (l(!0), a(F, null, q(j.value.entries, (f, N) => (l(), a("article", {
              key: f.id,
              class: "vb-diary-entry"
            }, [
              e("div", Yd, [
                f.foodId ? (l(), a("button", {
                  key: 0,
                  type: "button",
                  class: "vb-entry-name",
                  onClick: (T) => S.$emit("detail", f.foodId)
                }, [
                  R(s(b(en)(b(de)[f.foodId]) || f.name), 1),
                  M(V, {
                    name: "chevron",
                    size: 13
                  })
                ], 8, Xd)) : (l(), a("input", {
                  key: 1,
                  value: f.name,
                  onInput: (T) => Se(f, T),
                  "aria-label": "手动食物" + (N + 1) + "名称",
                  placeholder: "填写食物名称",
                  maxlength: "100",
                  required: ""
                }, null, 40, Qd)),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "移除食物" + (N + 1),
                  onClick: (T) => Z(N)
                }, [
                  M(V, {
                    name: "close",
                    size: 15
                  })
                ], 8, Zd)
              ]),
              e("p", ec, [
                R(s(f.foodId ? b(de)[f.foodId]?.state : f.nutritionSnapshot?.dataType === "ai-estimate" ? "未匹配食物目录" : "未匹配食物目录，尚无成分值") + s(f.estimated ? " · 份量为估算" : ""), 1),
                f.nutritionSnapshot?.dataType === "ai-estimate" ? (l(), a("span", tc, "含AI估算")) : k("", !0)
              ]),
              M(Al, {
                food: b(de)[f.foodId],
                onChoose: (T) => {
                  f.grams = T, f.estimated = !0;
                }
              }, null, 8, ["food", "onChoose"]),
              e("div", nc, [
                e("label", null, [
                  h[16] || (h[16] = R("可食部重量", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (T) => f.grams = T,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    required: "",
                    "aria-label": (b(de)[f.foodId]?.name || f.name || "食物") + "克数"
                  }, null, 8, lc), [
                    [ke, f.grams]
                  ]),
                  h[17] || (h[17] = e("small", null, "克", -1))
                ]),
                e("label", ac, [
                  h[18] || (h[18] = e("span", null, "餐次", -1)),
                  oe(e("select", {
                    "onUpdate:modelValue": (T) => f.meal = T
                  }, [
                    (l(!0), a(F, null, q(b(Ft), ([T, ne]) => (l(), a("option", {
                      key: T,
                      value: T
                    }, s(ne), 9, oc))), 128))
                  ], 8, sc), [
                    [Oe, f.meal]
                  ])
                ])
              ]),
              f.referenceConfirmed === !1 ? (l(), a("p", ic, [
                h[19] || (h[19] = R("这是历史记录，具体数据库样本尚未确认，不计入营养小计。", -1)),
                b(de)[f.foodId]?.source ? (l(), a("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  onClick: (T) => f.referenceConfirmed = !0
                }, "核对后使用此参考样本", 8, rc)) : (l(), a("button", {
                  key: 1,
                  type: "button",
                  class: "vb-text-button",
                  onClick: h[6] || (h[6] = (T) => S.$emit("browse"))
                }, "查找具体食物"))
              ])) : k("", !0)
            ]))), 128))
          ])) : (l(), a("p", uc, "从搜索或下方类别中选择食物，也可以拍照后确认添加。")),
          (l(!0), a(F, null, q(b(gn), (f) => (l(), a("details", {
            key: f.key,
            class: "vb-diary-food-group",
            onToggle: (N) => m[f.key] = N.target.open
          }, [
            e("summary", null, [
              M(V, {
                name: b(cl)[f.key],
                size: 18
              }, null, 8, ["name"]),
              R(s(f.name), 1),
              e("small", null, s(f.items.length) + " 个条目", 1),
              M(V, {
                name: "chevron",
                size: 14
              })
            ]),
            m[f.key] ? (l(), a("div", cc, [
              (l(!0), a(F, null, q(f.items.slice(0, $[f.key] || 24), ([N, T]) => (l(), a("button", {
                key: N,
                type: "button",
                onClick: (ne) => ue(b(de)[N])
              }, s(T) + " ＋", 9, vc))), 128)),
              f.items.length > ($[f.key] || 24) ? (l(), a("button", {
                key: 0,
                type: "button",
                onClick: (N) => $[f.key] = ($[f.key] || 24) + 24
              }, "再显示24项", 8, mc)) : k("", !0)
            ])) : k("", !0)
          ], 40, dc))), 128)),
          e("label", bc, [
            h[20] || (h[20] = R("补充备注 ", -1)),
            h[21] || (h[21] = e("span", null, "可选，不发送给 AI", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": h[7] || (h[7] = (f) => j.value.notes = f),
              rows: "3",
              maxlength: "240",
              placeholder: "记录做法、口味或当天的感受…"
            }, null, 512), [
              [ke, j.value.notes]
            ])
          ]),
          e("details", pc, [
            h[22] || (h[22] = e("summary", null, "查看记录依据", -1)),
            h[23] || (h[23] = e("p", null, "保存所选样本或AI估算快照，未知值不补0。旧记录未保存快照时仍依据原目录计算。", -1)),
            (l(!0), a(F, null, q(L.value, (f) => (l(), a("p", {
              key: f.id
            }, [
              R(s(f.name) + "：" + s(f.nutritionSnapshot?.source?.name || b(ct)(f.nutritionSnapshot?.estimate?.model) || "原目录数据"), 1),
              f.nutritionSnapshot?.estimate ? (l(), a("span", fc, " · " + s(f.nutritionSnapshot.estimate.assumption), 1)) : k("", !0)
            ]))), 128))
          ])
        ], 32)
      ])) : k("", !0)
    ]));
  }
}, yc = { class: "vb-food-card vb-glass" }, hc = ["aria-label"], kc = { class: "vb-food-card-copy" }, wc = { class: "vb-small-label" }, $c = { key: 0 }, _c = { key: 0 }, Cc = {
  key: 1,
  class: "vb-food-composition-note"
}, Ac = { class: "vb-food-card-bottom" }, Sc = ["aria-pressed"], ll = {
  __name: "FoodCard",
  props: { food: Object, compared: Boolean },
  emits: ["detail", "compare"],
  setup(t) {
    const o = t;
    ye(() => o.food.key, (i) => {
      We(i).catch(() => {
      });
    }, { immediate: !0 });
    const { photo: n, loading: u, failed: d } = Cl(() => o.food);
    return (i, r) => (l(), a("article", yc, [
      e("button", {
        type: "button",
        class: "vb-food-card-open",
        "aria-label": "查看" + t.food.name + "详情",
        onClick: r[0] || (r[0] = (v) => i.$emit("detail", t.food.key))
      }, [
        M(On, {
          food: t.food,
          photo: b(n),
          loading: b(u),
          failed: b(d),
          class: "vb-food-card-image",
          label: !1
        }, null, 8, ["food", "photo", "loading", "failed"]),
        e("div", kc, [
          e("span", wc, s(t.food.categoryName), 1),
          e("h3", null, s(b(en)(t.food)), 1),
          e("p", null, s(b(Rn)(t.food)), 1),
          t.food.source ? (l(), a("dl", $c, [
            (l(!0), a(F, null, q(b(Ke), (v) => (l(), a("div", {
              key: v.id
            }, [
              e("dt", null, s(v.id === "carbs" ? "碳水" : v.name), 1),
              e("dd", null, [
                R(s(b(Ze)(t.food.nutrients[v.id])), 1),
                t.food.nutrients[v.id] != null ? (l(), a("small", _c, s(v.unit), 1)) : k("", !0)
              ])
            ]))), 128))
          ])) : (l(), a("p", Cc, [
            r[3] || (r[3] = R("按实际配方记录份量", -1)),
            r[4] || (r[4] = e("br", null, null, -1)),
            R(s(b(ul).estimates?.[t.food.key] ? "已保存AI单值估算 · 查看假设" : "营养数据暂缺 · 可记录份量"), 1)
          ]))
        ])
      ], 8, hc),
      e("div", Ac, [
        e("span", null, s(t.food.source ? "每 100 克可食部" : "按实际食用份量记录"), 1),
        t.food.source ? (l(), a("button", {
          key: 1,
          type: "button",
          "aria-pressed": t.compared,
          class: _e({ selected: t.compared }),
          onClick: r[2] || (r[2] = (v) => i.$emit("compare", t.food.key))
        }, [
          M(V, {
            name: t.compared ? "check" : "plus",
            size: 13
          }, null, 8, ["name"]),
          R(s(t.compared ? "已选对比" : "加入对比"), 1)
        ], 10, Sc)) : (l(), a("button", {
          key: 0,
          type: "button",
          onClick: r[1] || (r[1] = (v) => i.$emit("detail", t.food.key))
        }, "查看与记录 →"))
      ])
    ]));
  }
}, Ic = /* @__PURE__ */ JSON.parse(`[{"key":"01","category":"谷类","filename":"category-01.jpg","title":"Whole wheat grain flour being scooped.jpg","author":"Margaret Hoogstrate","sourceUrl":"https://commons.wikimedia.org/wiki/File:Whole_wheat_grain_flour_being_scooped.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"Whole wheat flour being scooped. Because the whole grain is used, darker colored flakes of bran are visible in the flour. Deutsch: Vollkornweizenmehl wird geschöpft. Da das ganze Korn verwendet wird, sind dunkler gefärbte Kleieschüppchen im Mehl sichtbar. Dieses Mehl wurde in einer Mühle in Schiedam in den Niederlanden gemahlen. Es werden keine Konservierungs- oder Zusatzstoffe verwendet. This flo","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Whole_wheat_grain_flour_being_scooped.jpg/960px-Whole_wheat_grain_flour_being_scooped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"02","category":"薯类","filename":"category-02.jpg","title":"Potato (3780830486).jpg","author":"ben dalton from leeds, uk","sourceUrl":"https://commons.wikimedia.org/wiki/File:Potato_(3780830486).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"these are all experiments with a curved paper background and white bin-liner to diffuse natural light from a window. more to come :) &lt;a href=\\"https://creativecommons.org/publicdomain/zero/1.0/\\" rel=\\"noreferrer nofollow\\"&gt;CC0&lt;/a&gt; To the extent possible under law, &lt;a href=\\"http://bendalton.noii.net/\\" rel=\\"noreferrer nofollow\\"&gt;Ben Dalton&lt;/a&gt; has waived all copyright and related or neighbouring rights to this photo. You can link back to this page if you would like to credit Ben for taking the photo, but you don't have to. However, if you would like to embed the copy of this photo that is hosted on Flickr in outside web sites, you must follow &lt;a href=\\"https://www.flickr.com/guidelines.gne\\"&gt;Flickr's hosting guidelines&lt;/a&gt;.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Potato_%283780830486%29.jpg/1280px-Potato_%283780830486%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"03","category":"豆类","filename":"category-03.jpg","title":"Cooked soybeans on plate.jpg","author":"rawpixel","sourceUrl":"https://commons.wikimedia.org/wiki/File:Cooked_soybeans_on_plate.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Cooked soybeans on plate","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cooked_soybeans_on_plate.jpg/960px-Cooked_soybeans_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"04","category":"蔬菜","filename":"category-04.jpg","title":"Basket with vegetables 2017 G1.jpg","author":"George Chernilevsky","sourceUrl":"https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Basket with vegetables. Cucumbers, vegetable marrows and bush pumpkins. Ukraine, Vinnytsia Oblast, Vinnytsia Raion.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Basket_with_vegetables_2017_G1.jpg/960px-Basket_with_vegetables_2017_G1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"05","category":"菌藻","filename":"category-05.jpg","title":"Lentinula edodes 20101113 a.jpg","author":"Batholith (talk)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lentinula_edodes_20101113_a.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Shiitake. Binomial name: Lentinula edodes","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lentinula_edodes_20101113_a.jpg/960px-Lentinula_edodes_20101113_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"06","category":"水果","filename":"category-06.jpg","title":"Assortment of fruit.jpg","author":"Daniel Sone (Photographer)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Assortment_of_fruit.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Title Assortment of Fruit Description An assortment of fruits, including, strawberries, blueberries, pineapple, raspberries, blackberries, grapes and cantaloupe. Topics/Categories Food and Drink Type Color, Photo Source National Cancer Institute","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Assortment_of_fruit.jpg/960px-Assortment_of_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"07","category":"坚果种子","filename":"category-07.jpg","title":"Mixed Nuts (Alabama Extension).jpg","author":"Alabama Extension","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"ACES | Janet Guynn","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mixed_Nuts_%28Alabama_Extension%29.jpg/960px-Mixed_Nuts_%28Alabama_Extension%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"08","category":"畜肉","filename":"category-08.jpg","title":"Raw beef steak, 2011.jpg","author":"Jellaluna","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_beef_steak,_2011.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Rohes Rindersteak.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Raw_beef_steak%2C_2011.jpg/960px-Raw_beef_steak%2C_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"09","category":"禽肉","filename":"category-09.jpg","title":"Raw chicken thighs.jpg","author":"gran","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"פרגיות עוף","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"10","category":"乳类","filename":"category-10.jpg","title":"Milk 2.jpg","author":"Daria-Yakovleva","sourceUrl":"https://commons.wikimedia.org/wiki/File:Milk_2.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"picture of milk in jug and glasses","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Milk_2.jpg/1280px-Milk_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"11","category":"蛋类","filename":"category-11.jpg","title":"6-Pack-Chicken-Eggs.jpg","author":"Evan-Amos","sourceUrl":"https://commons.wikimedia.org/wiki/File:6-Pack-Chicken-Eggs.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A six pack of organic chicken eggs, from a New York CSA. Included is a mix of white and brown eggs in a standard egg crate.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/960px-6-Pack-Chicken-Eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"12","category":"水产","filename":"category-12.jpg","title":"Raw salmon fillets.jpg","author":"FULVIO_TOGNON","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_salmon_fillets.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Raw salmon fillets","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Raw_salmon_fillets.jpg/1280px-Raw_salmon_fillets.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"13","category":"婴幼儿食品","filename":"category-13.jpg","title":"Starting solids - homemade baby food in a bowl.jpg","author":"MAKY.OREL","sourceUrl":"https://commons.wikimedia.org/wiki/File:Starting_solids_-_homemade_baby_food_in_a_bowl.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Homemade baby food, combination of potato puree mixed with mashed salmon and boiled soft pieces of vegetable (parsley) in a plastic bowl with a spoon","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Starting_solids_-_homemade_baby_food_in_a_bowl.jpg/960px-Starting_solids_-_homemade_baby_food_in_a_bowl.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"14","category":"小吃甜饼","filename":"category-14.jpg","title":"Koekjestrommel open.jpg","author":"Pudding4brains","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koekjestrommel_open.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Biscuits Location: Netherlands Keywords: --- nl: Koekjes in koekjestrommel Locatie: Nederland Trefwoorden:","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/8/8c/Koekjestrommel_open.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"},{"key":"15","category":"速食","filename":"category-15.jpg","title":"Lobster instant noodle.jpg","author":"Ruocaled","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lobster_instant_noodle.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"a bowl of instant noodles with lobster.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/960px-Lobster_instant_noodle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"16","category":"无酒精饮料","filename":"category-16.jpg","title":"Orange juice 1 edit1.jpg","author":"Agency of the United States Department of Agriculture Edited Version by: Arad","sourceUrl":"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A glass of Orange juice.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"17","category":"含酒精饮料","filename":"category-17.jpg","title":"Wine being poured into a glass.jpg","author":"Fabio Ingrosso","sourceUrl":"https://commons.wikimedia.org/wiki/File:Wine_being_poured_into_a_glass.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"A red wine being poured into a wine glass to serve","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"18","category":"糖蜂蜜蜜饯","filename":"category-18.jpg","title":"Dipper stick and honey in a jar.jpg","author":"Shixart1985","sourceUrl":"https://commons.wikimedia.org/wiki/File:Dipper_stick_and_honey_in_a_jar.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Dipper stick and honey in a jar","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dipper_stick_and_honey_in_a_jar.jpg/960px-Dipper_stick_and_honey_in_a_jar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"19","category":"油脂","filename":"category-19.jpg","title":"Bottle of olive oil.jpg","author":"margenauer from Pixabay","sourceUrl":"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"A glass bottle of olive oil","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Bottle_of_olive_oil.jpg/960px-Bottle_of_olive_oil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"20","category":"调味","filename":"category-20.jpg","title":"Spices (5466679811).jpg","author":"Jules Morgan from Montreal, Canada","sourceUrl":"https://commons.wikimedia.org/wiki/File:Spices_(5466679811).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"spices","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/e/ed/Spices_%285466679811%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"}]`), Ec = { class: "vb-food-hub" }, xc = { class: "vb-page-title" }, jc = ["aria-expanded"], Uc = { class: "vb-glass vb-food-search-hero" }, Dc = { class: "vb-icon-badge" }, Nc = { class: "vb-food-search-input" }, Tc = {
  key: 1,
  class: "vb-food-suggestions"
}, Pc = ["onClick"], Rc = { class: "vb-recommended" }, Oc = ["onClick"], Mc = {
  key: 0,
  class: "vb-glass vb-food-ask"
}, zc = { class: "vb-section-heading" }, Fc = {
  key: 0,
  class: "vb-comparison-chips"
}, Lc = ["onClick"], Bc = { class: "vb-field" }, Vc = { class: "vb-ask-bottom" }, qc = ["disabled"], Gc = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Jc = {
  key: 2,
  class: "vb-ai-answer"
}, Hc = {
  key: 0,
  class: "vb-data-note"
}, Wc = { class: "vb-answer-foods" }, Kc = ["onClick"], Yc = { class: "vb-data-note" }, Xc = { class: "vb-data-note" }, Qc = {
  key: 1,
  class: "vb-compare-bar"
}, Zc = ["onClick"], ev = {
  key: 2,
  class: "vb-data-note",
  role: "status"
}, tv = { class: "vb-food-results-grid" }, nv = { class: "vb-section-heading vb-category-heading" }, lv = { class: "vb-food-category-grid" }, av = ["onClick"], sv = ["src", "alt"], ov = { class: "vb-food-results-top" }, iv = { class: "vb-food-filter" }, rv = { key: 0 }, uv = ["onClick"], dv = { key: 1 }, cv = ["value"], vv = { class: "vb-food-results-grid" }, mv = {
  key: 0,
  class: "vb-glass vb-food-empty"
}, bv = {
  key: 1,
  class: "vb-food-pagination",
  "aria-label": "食物列表分页"
}, pv = ["disabled"], fv = ["disabled"], gv = {
  key: 5,
  class: "vb-food-source-note vb-reference-samples"
}, yv = { class: "vb-reference-sample-list" }, hv = ["onClick"], kv = { key: 0 }, wv = { class: "vb-food-source-note" }, $v = ["href"], _v = ["href"], Cv = {
  __name: "FoodBrowserPage",
  emits: ["detail"],
  setup(t) {
    const o = U(""), n = U(""), u = U(""), d = U(""), i = U("relevance"), r = U(1), v = U(!1), c = U([]), m = U(""), $ = U(!1), P = U(""), y = U(!1), g = U(null), p = U(""), w = on, _ = new Set(on.map((te) => te.key)), A = new Set(Wl.map((te) => te.key)), j = H(() => n.value ? rn(n.value).map((te) => te.food).filter((te) => A.has(te.key) && !_.has(te.key)) : []);
    function L(te, S = gt.length) {
      return rn(te).map((h) => h.food).filter((h) => _.has(h.key)).slice(0, S);
    }
    const G = H(() => o.value.trim() ? L(o.value, gt.length).slice(0, 5) : []), J = (te) => w.filter((S) => S.category === te).length, le = on.length, z = [...new Map(["白菜", "西兰花", "西红柿", "胡萝卜", "苹果", "香蕉", "蓝莓", "米饭", "牛奶", "鸡蛋", "豆腐", "鸡胸肉"].map((te) => {
      const S = rn(te).map((h) => h.food).filter((h) => _.has(h.key));
      return S.find((h) => h.source) || S[0];
    }).filter(Boolean).map((te) => [te.key, te])).values()], K = H(() => {
      let te = n.value ? L(n.value) : [...w].sort((S, h) => +!S.source - +!h.source);
      return u.value && (te = te.filter((S) => S.category === u.value)), te;
    }), ge = H(() => [...new Set(K.value.map((te) => te.subcategory))]), ue = H(() => {
      let te = K.value.filter((S) => !d.value || S.subcategory === d.value);
      if (i.value !== "relevance") {
        const [S, h] = i.value.split(":");
        te = [...te].sort((f, N) => {
          if (S === "name") return f.name.localeCompare(N.name, "zh");
          const T = f.nutrients[S], ne = N.nutrients[S];
          return T == null || ne == null ? +(T == null) - +(ne == null) : (h === "asc" ? 1 : -1) * (T - ne);
        });
      }
      return te;
    }), fe = H(() => Math.max(1, Math.ceil(ue.value.length / 12))), Z = H(() => ue.value.slice((r.value - 1) * 12, r.value * 12));
    ye([d, i], () => r.value = 1);
    function Se(te = o.value) {
      o.value = te.trim(), n.value = o.value, u.value = "", d.value = "", r.value = 1, v.value = !1;
    }
    function ve(te) {
      u.value = te, n.value = "", o.value = "", d.value = "", r.value = 1, i.value = "relevance";
    }
    function pe() {
      u.value = "", n.value = "", o.value = "", d.value = "", r.value = 1;
    }
    function Ce(te) {
      m.value = "", c.value.includes(te) ? c.value = c.value.filter((S) => S !== te) : c.value.length < 2 ? c.value.push(te) : m.value = "每次选择两种食物进行比较。";
    }
    async function je() {
      if (!(y.value || !P.value.trim())) {
        y.value = !0, p.value = "", g.value = null;
        try {
          g.value = await et("ask", { question: P.value.trim(), foodIds: c.value });
        } catch (te) {
          p.value = te.message;
        } finally {
          y.value = !1;
        }
      }
    }
    return (te, S) => (l(), a("div", Ec, [
      e("div", xc, [
        e("div", null, [
          S[14] || (S[14] = e("h1", null, "食物浏览与查询", -1)),
          e("p", null, s(b(le).toLocaleString()) + " 项有照片的食材与菜式，按名称搜索，打开卡片查看营养与来源。", 1)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet",
          "aria-expanded": $.value,
          onClick: S[0] || (S[0] = (h) => $.value = !$.value)
        }, [
          M(V, {
            name: "sparkles",
            size: 17
          }),
          S[15] || (S[15] = R("问 AI", -1))
        ], 8, jc)
      ]),
      e("section", Uc, [
        e("span", Dc, [
          M(V, {
            name: "search",
            size: 23
          })
        ]),
        S[18] || (S[18] = e("div", null, [
          e("h2", null, "今天想了解哪一种食物？")
        ], -1)),
        e("form", {
          class: "vb-food-search-form",
          onSubmit: S[3] || (S[3] = tt((h) => Se(), ["prevent"]))
        }, [
          e("div", Nc, [
            M(V, {
              name: "search",
              size: 19
            }),
            oe(e("input", {
              "onUpdate:modelValue": S[1] || (S[1] = (h) => o.value = h),
              type: "search",
              placeholder: "试试香蕉、西红柿、鸡胸肉…",
              "aria-label": "食物查询关键词",
              autocomplete: "off",
              onFocus: S[2] || (S[2] = (h) => v.value = !0)
            }, null, 544), [
              [ke, o.value]
            ]),
            o.value ? (l(), a("button", {
              key: 0,
              type: "button",
              class: "vb-icon-button",
              "aria-label": "清空食物查询",
              onClick: pe
            }, [
              M(V, {
                name: "close",
                size: 15
              })
            ])) : k("", !0),
            v.value && G.value.length ? (l(), a("div", Tc, [
              (l(!0), a(F, null, q(G.value, (h) => (l(), a("button", {
                key: h.key,
                type: "button",
                onClick: (f) => Se(h.name)
              }, [
                R(s(h.name), 1),
                e("small", null, s(h.state), 1)
              ], 8, Pc))), 128))
            ])) : k("", !0)
          ]),
          S[16] || (S[16] = e("button", {
            class: "vb-button vb-button-primary",
            type: "submit"
          }, "搜索", -1))
        ], 32),
        e("div", Rc, [
          S[17] || (S[17] = e("span", null, "推荐搜索", -1)),
          (l(), a(F, null, q(["香蕉", "白菜", "燕麦", "鸡胸肉", "鸡蛋"], (h) => e("button", {
            key: h,
            type: "button",
            onClick: (f) => Se(h)
          }, s(h), 9, Oc)), 64))
        ])
      ]),
      $.value ? (l(), a("section", Mc, [
        e("div", zc, [
          S[19] || (S[19] = e("div", null, [
            e("span", { class: "vb-small-label" }, "以数据库为依据"),
            e("h2", null, "问问 AI，读懂食物数据")
          ], -1)),
          M(V, { name: "sparkles" })
        ]),
        S[23] || (S[23] = e("p", { class: "vb-data-note" }, "问题与相关数据库条目会发送给维衡 AI。数值来自食物库，AI 负责解释。", -1)),
        c.value.length ? (l(), a("div", Fc, [
          (l(!0), a(F, null, q(c.value, (h) => (l(), a("button", {
            key: h,
            type: "button",
            onClick: (f) => Ce(h)
          }, s(b(de)[h].name) + " ×", 9, Lc))), 128))
        ])) : k("", !0),
        e("form", {
          onSubmit: tt(je, ["prevent"])
        }, [
          e("label", Bc, [
            S[20] || (S[20] = R("你的问题", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": S[4] || (S[4] = (h) => P.value = h),
              maxlength: "600",
              rows: "2",
              placeholder: "100 克香蕉大约有多少热量？或先选两种食物，问问蛋白质的区别。"
            }, null, 512), [
              [ke, P.value]
            ])
          ]),
          e("div", Vc, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: S[5] || (S[5] = (h) => P.value = c.value.length === 2 ? "这两种食物的蛋白质有什么区别？" : "100 克香蕉大约有多少热量？")
            }, "填入示例问题"),
            e("button", {
              type: "submit",
              class: "vb-button vb-button-primary",
              disabled: y.value || !P.value.trim()
            }, s(y.value ? "正在查询与分析…" : "发送问题"), 9, qc)
          ])
        ], 32),
        p.value ? (l(), a("p", Gc, s(p.value), 1)) : k("", !0),
        g.value ? (l(), a("div", Jc, [
          S[21] || (S[21] = e("h3", null, "数据库数值", -1)),
          g.value.database.length ? k("", !0) : (l(), a("p", Hc, "没有匹配的数据库条目，暂无精确营养数值。")),
          e("div", Wc, [
            (l(!0), a(F, null, q(g.value.database, (h) => (l(), a("button", {
              key: h.id,
              type: "button",
              onClick: (f) => te.$emit("detail", h.id)
            }, [
              e("strong", null, s(h.name) + " →", 1),
              e("span", null, s(h.grams) + " 克可食部 · 热量 " + s(b(Ze)(h.portion.energy)) + s(h.portion.energy != null ? " kcal" : "") + " · 蛋白质 " + s(b(Ze)(h.portion.protein)) + s(h.portion.protein != null ? " g" : ""), 1),
              e("small", null, s(h.source?.name || "原有目录，暂无成分数据"), 1)
            ], 8, Kc))), 128))
          ]),
          S[22] || (S[22] = e("h3", null, "AI 解释", -1)),
          e("p", null, s(g.value.answer.summary), 1),
          e("p", null, s(g.value.answer.explanation), 1),
          e("p", Yc, s(g.value.answer.limitations), 1),
          e("small", Xc, s(b(ct)(g.value.model)) + " · " + s(new Date(g.value.generatedAt).toLocaleString()), 1)
        ])) : k("", !0)
      ])) : k("", !0),
      c.value.length ? (l(), a("div", Qc, [
        e("span", null, "已选 " + s(c.value.length) + " 种食物", 1),
        (l(!0), a(F, null, q(c.value, (h) => (l(), a("button", {
          key: h,
          onClick: (f) => Ce(h)
        }, s(b(de)[h].name) + " ×", 9, Zc))), 128)),
        e("button", {
          class: "vb-text-button",
          onClick: S[6] || (S[6] = (h) => {
            $.value = !0, P.value = "这两种食物的蛋白质有什么区别？";
          })
        }, "问 AI 比较 →")
      ])) : k("", !0),
      m.value ? (l(), a("p", ev, s(m.value), 1)) : k("", !0),
      !u.value && !n.value ? (l(), a(F, { key: 3 }, [
        S[25] || (S[25] = e("div", { class: "vb-section-heading" }, [
          e("div", null, [
            e("h2", null, "常见食物")
          ])
        ], -1)),
        e("div", tv, [
          (l(), a(F, null, q(z, (h) => M(ll, {
            key: h.key,
            food: h,
            compared: c.value.includes(h.key),
            onDetail: S[7] || (S[7] = (f) => te.$emit("detail", f)),
            onCompare: Ce
          }, null, 8, ["food", "compared"])), 64))
        ]),
        e("div", nv, [
          e("div", null, [
            S[24] || (S[24] = e("h2", null, "按类别探索", -1)),
            e("p", null, s(b(w).length.toLocaleString()) + " 项食材与菜式，每项都有直接展示的真实照片。", 1)
          ])
        ]),
        e("div", lv, [
          (l(!0), a(F, null, q(b(Kl).filter((h) => J(h.id) > 0), (h) => (l(), a("button", {
            key: h.id,
            type: "button",
            class: "vb-food-category-card",
            onClick: (f) => ve(h.id)
          }, [
            e("img", {
              src: h.image,
              alt: h.name + "分类示意图",
              loading: "lazy"
            }, null, 8, sv),
            e("span", null, [
              e("small", null, s(J(h.id).toLocaleString()) + " 种食物", 1),
              e("strong", null, s(h.name), 1),
              e("em", null, [
                R(s(h.description) + " ", 1),
                M(V, {
                  name: "arrow",
                  size: 16
                })
              ])
            ])
          ], 8, av))), 128))
        ]),
        S[26] || (S[26] = e("p", { class: "vb-photo-library-note" }, "照片已随网站保存。图片作者与许可可以在详情中查看；有可靠成分样本的食物显示营养值，其余保持未知。", -1))
      ], 64)) : (l(), a(F, { key: 4 }, [
        e("div", ov, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: pe
          }, [
            M(V, {
              name: "back",
              size: 15
            }),
            S[27] || (S[27] = R("分类总览", -1))
          ]),
          e("h2", null, s(u.value ? b(Jn)[u.value].name : "“" + n.value + "”的食物照片与营养资料"), 1),
          e("span", null, s(ue.value.length.toLocaleString()) + " 个结果 · 每 100 克可食部", 1)
        ]),
        e("div", iv, [
          ge.value.length <= 10 ? (l(), a("div", rv, [
            e("button", {
              class: _e({ selected: !d.value }),
              onClick: S[8] || (S[8] = (h) => d.value = "")
            }, "全部", 2),
            (l(!0), a(F, null, q(ge.value, (h) => (l(), a("button", {
              key: h,
              class: _e({ selected: d.value === h }),
              onClick: (f) => d.value = h
            }, s(h), 11, uv))), 128))
          ])) : (l(), a("label", dv, [
            S[29] || (S[29] = R("筛选", -1)),
            oe(e("select", {
              "onUpdate:modelValue": S[9] || (S[9] = (h) => d.value = h),
              "aria-label": "食物类型筛选"
            }, [
              S[28] || (S[28] = e("option", { value: "" }, "全部类型", -1)),
              (l(!0), a(F, null, q(ge.value, (h) => (l(), a("option", {
                key: h,
                value: h
              }, s(h), 9, cv))), 128))
            ], 512), [
              [Oe, d.value]
            ])
          ])),
          e("label", null, [
            S[31] || (S[31] = R("排序", -1)),
            oe(e("select", {
              "onUpdate:modelValue": S[10] || (S[10] = (h) => i.value = h),
              "aria-label": "食物营养指标排序"
            }, [...S[30] || (S[30] = [
              zl('<option value="relevance">默认顺序</option><option value="energy:asc">热量从低到高</option><option value="energy:desc">热量从高到低</option><option value="protein:desc">蛋白质从高到低</option><option value="fiber:desc">膳食纤维从高到低</option><option value="name:asc">名称</option>', 6)
            ])], 512), [
              [Oe, i.value]
            ])
          ])
        ]),
        e("div", vv, [
          (l(!0), a(F, null, q(Z.value, (h) => (l(), be(ll, {
            key: h.key,
            food: h,
            compared: c.value.includes(h.key),
            onDetail: S[11] || (S[11] = (f) => te.$emit("detail", f)),
            onCompare: Ce
          }, null, 8, ["food", "compared"]))), 128))
        ]),
        ue.value.length ? k("", !0) : (l(), a("div", mv, [
          M(V, {
            name: "search",
            size: 34
          }),
          S[32] || (S[32] = e("h2", null, "没有找到匹配的食物", -1)),
          S[33] || (S[33] = e("p", null, "试试常见中文名、英文原名或类别名称。", -1)),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: pe
          }, "返回食物总览")
        ])),
        fe.value > 1 ? (l(), a("nav", bv, [
          e("button", {
            disabled: r.value === 1,
            onClick: S[12] || (S[12] = (h) => r.value--)
          }, "上一页", 8, pv),
          e("span", null, "第 " + s(r.value) + " / " + s(fe.value) + " 页", 1),
          e("button", {
            disabled: r.value === fe.value,
            onClick: S[13] || (S[13] = (h) => r.value++)
          }, "下一页", 8, fv)
        ])) : k("", !0)
      ], 64)),
      n.value && j.value.length ? (l(), a("details", gv, [
        e("summary", null, "其他营养数据样本 · " + s(j.value.length.toLocaleString()) + " 条", 1),
        S[34] || (S[34] = e("p", null, "细分品种、品牌和加工状态的原始成分样本仍保留。请按你实际食用的食物选择；这些数据样本可能没有单独配图。", -1)),
        e("div", yv, [
          (l(!0), a(F, null, q(j.value.slice(0, 80), (h) => (l(), a("button", {
            key: h.key,
            type: "button",
            onClick: (f) => te.$emit("detail", h.key)
          }, [
            e("strong", null, s(h.name), 1),
            e("span", null, s(h.source?.name || "食物记录目录") + " · 查看数据 →", 1)
          ], 8, hv))), 128))
        ]),
        j.value.length > 80 ? (l(), a("p", kv, "当前显示前80条，请增加名称或加工状态关键词缩小范围。")) : k("", !0)
      ])) : k("", !0),
      e("details", wv, [
        S[35] || (S[35] = e("summary", null, "数据口径与图片署名", -1)),
        S[36] || (S[36] = e("p", null, "营养数据来自 USDA SR28（2016 年 5 月修订，公有领域），展示的是对应品种、生熟和加工状态的数据库样本。原目录中没有准确对应的数据保持缺失，不能视为 0。旧记录需确认具体参考条目后参与营养计算。分类结构参考 HowToEat。食物卡片直接使用固定保存的真实照片，不在用户浏览时自动选择搜索引擎结果。照片与名称关联依据来自具体图片说明、百科食物条目或逐项绑定；作者、来源和许可保留在详情中。食材参考照片不证明营养样本具体品牌或品种；扩展样本保留完整英文描述，中文为食材类别提示；校园混合菜尚无配方时保持营养未知。", -1)),
        S[37] || (S[37] = e("p", null, "碳水采用差减法，含膳食纤维；维 A 为 μg RAE，叶酸为 μg DFE。配方、产地和做法会造成差异。婴幼儿食品类仅为成分查询，不提供婴幼儿膳食推荐。", -1)),
        S[38] || (S[38] = e("p", null, "每项食物照片的作者、原图链接和许可均在食物详情中显示。", -1)),
        S[39] || (S[39] = e("p", null, "分类总览图片：", -1)),
        e("ul", null, [
          (l(!0), a(F, null, q(b(Ic), (h) => (l(), a("li", {
            key: h.key
          }, [
            R(s(b(Jn)[h.key]?.name) + "：", 1),
            e("a", {
              href: h.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, s(h.title), 9, $v),
            R(" · " + s(h.author) + " · ", 1),
            e("a", {
              href: h.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, s(h.license), 9, _v),
            R(" · " + s(h.modifications), 1)
          ]))), 128))
        ])
      ])
    ]));
  }
};
function Av(t) {
  return t instanceof Error ? t.message : "Agent 暂时无法完成，请稍后重试。";
}
function Sv() {
  const t = U(""), o = U((/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE")), n = U("lunch"), u = U(null), d = U(""), i = U(!1), r = U([]);
  async function v(m, $, P = {}) {
    if (i.value) return;
    d.value = "", u.value = null, i.value = !0, r.value = [];
    const y = m ? {
      sex: m.sex,
      age: m.age,
      height: m.height,
      weight: m.weight,
      activity: m.activity,
      ageMonths: m.ageMonths,
      physiologicalStage: m.physiologicalStage
    } : null;
    try {
      u.value = await ha({
        goal: t.value.slice(0, 500),
        date: o.value,
        meal: n.value,
        profile: y,
        conditions: P.conditions,
        recordContext: P.recordContext,
        ...$ ? {
          personalization: {
            preferences: $.preferences?.slice(0, 200),
            safetyFlags: $.safetyFlags?.slice(0, 4)
          }
        } : {}
      }, (g) => r.value.push(g));
    } catch (g) {
      d.value = Av(g);
    } finally {
      i.value = !1;
    }
  }
  function c() {
    u.value = null, d.value = "", r.value = [];
  }
  return { goal: t, date: o, meal: n, response: u, error: d, busy: i, progress: r, run: v, clear: c };
}
const Iv = [
  ["花生", "peanut", "peanuts", "groundnut"],
  ["奶", "牛奶", "乳", "乳制品", "奶制品", "dairy", "milk", "cheese", "yogurt", "yoghurt", "cream", "butter"],
  ["蛋", "鸡蛋", "egg", "eggs"],
  ["海鲜", "seafood", "鱼虾蟹贝", "鱼", "虾", "蟹", "贝", "fish", "shrimp", "prawn", "crab", "clam", "oyster", "salmon", "tuna", "cod", "squid", "mussel"],
  ["肉类", "肉", "牛肉", "猪肉", "鸡肉", "羊肉", "禽", "beef", "pork", "chicken", "lamb", "turkey", "duck", "meat"],
  ["香菜", "coriander", "cilantro"],
  ["大豆", "豆制品", "soy", "tofu"],
  ["小麦", "wheat"],
  ["坚果", "nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"]
], bn = (t, o = 300) => typeof t == "string" ? t.trim().slice(0, o) : "";
function pn(t = {}) {
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("就餐条件格式不正确。");
  const o = t.budget === null || t.budget === void 0 || t.budget === "" ? null : Number(t.budget);
  if (o !== null && (!Number.isFinite(o) || o <= 0 || o > 1e3)) throw new Error("预算需为0以上、1000元以内。");
  const n = (Array.isArray(t.avoids) ? t.avoids.join("、") : bn(t.avoids)).split(/[,，、;；\n]+/).map((i) => i.trim().replace(/^(不吃|不要|回避|避免|忌口[:：]?)/, "").trim()).filter(Boolean);
  if (n.length > 12 || n.some((i) => i.length > 30)) throw new Error("回避项最多12项，每项不超过30字。");
  const u = t.availableFoods ?? [];
  if (!Array.isArray(u) || u.length > 12) throw new Error("可选食物最多12项。");
  const d = u.map((i) => {
    const r = de[i?.foodId], v = Number(i?.grams), c = i?.price === null || i?.price === void 0 || i?.price === "" ? null : Number(i.price);
    if (!r || !Number.isFinite(v) || v < 0.1 || v > 5e3 || c !== null && (!Number.isFinite(c) || c < 0 || c > 1e3)) throw new Error("请核对可选食物、份量和价格。");
    return { foodId: r.key, name: r.name, grams: v, price: c };
  });
  if (new Set(d.map((i) => i.foodId)).size !== d.length) throw new Error("可选食物不能重复，请修改已有条目的份量。");
  return { budget: o, avoids: [...new Set(n)], preferences: bn(t.preferences, 200), exercise: bn(t.exercise, 200), availableFoods: d, onlyAvailable: d.length > 0 && t.onlyAvailable !== !1 };
}
function Dl(t, o = []) {
  const n = [t?.name, t?.source?.description, ...t?.aliases || []].join(" ").toLowerCase(), u = Rt(n);
  return o.filter((d) => {
    const i = /* @__PURE__ */ new Set([d]);
    for (const r of Iv) if (r.some((v) => Rt(v) === Rt(d))) for (const v of r) i.add(v);
    return [...i].some((r) => /^[a-z ]+$/i.test(r) ? new RegExp("\\b" + r.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b", "i").test(n) : u.includes(Rt(r)));
  });
}
function al(t, o) {
  return !!t && !["13", "17"].includes(t.category) && !Dl(t, o.avoids).length && (!o.onlyAvailable || o.availableFoods.some((n) => n.foodId === t.key));
}
const Ev = {
  class: "vb-glass vb-agent-card",
  "aria-labelledby": "meal-agent-title"
}, xv = { class: "vb-agent-heading" }, jv = { class: "vb-icon-badge" }, Uv = { class: "vb-campus-fields" }, Dv = ["max", "disabled"], Nv = ["disabled"], Tv = ["value"], Pv = ["disabled"], Rv = ["disabled"], Ov = { class: "vb-analysis-tabs" }, Mv = ["disabled"], zv = ["disabled", "onClick"], Fv = { class: "vb-more-conditions" }, Lv = { class: "vb-agent-goal" }, Bv = ["disabled"], Vv = { class: "vb-campus-fields" }, qv = ["disabled"], Gv = ["disabled"], Jv = { class: "vb-campus-candidates" }, Hv = { class: "vb-candidate-search" }, Wv = ["disabled"], Kv = ["disabled"], Yv = ["value"], Xv = ["disabled"], Qv = { class: "vb-candidate-list" }, Zv = ["onUpdate:modelValue", "disabled"], em = ["onUpdate:modelValue", "disabled"], tm = ["disabled", "onClick"], nm = {
  key: 0,
  class: "vb-agent-context-optin"
}, lm = ["disabled"], am = { class: "vb-agent-context-optin" }, sm = ["disabled"], om = { class: "vb-agent-context-optin" }, im = ["disabled"], rm = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, um = { class: "vb-agent-submit-row" }, dm = ["disabled"], cm = {
  key: 0,
  class: "vb-loading-ring"
}, vm = {
  key: 0,
  class: "vb-agent-progress",
  role: "status",
  "aria-live": "polite"
}, mm = { key: 0 }, bm = {
  key: 1,
  class: "vb-agent-error",
  role: "alert"
}, pm = ["disabled"], fm = {
  key: 2,
  class: "vb-agent-error",
  role: "status"
}, gm = { key: 0 }, ym = ["disabled", "onClick"], hm = {
  key: 3,
  class: "vb-agent-plan"
}, km = {
  key: 0,
  class: "vb-data-note"
}, wm = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, $m = {
  key: 2,
  class: "vb-agent-decision",
  "aria-label": "Agent 决策依据"
}, _m = { class: "vb-agent-decision-grid" }, Cm = { key: 0 }, Am = { key: 1 }, Sm = { class: "vb-agent-plan-heading" }, Im = { class: "vb-eyebrow" }, Em = { key: 3 }, xm = { class: "vb-data-note" }, jm = { key: 0 }, Um = { key: 1 }, Dm = { class: "vb-agent-items" }, Nm = { class: "vb-agent-item-title" }, Tm = ["onClick"], Pm = ["onClick"], Rm = {
  key: 0,
  class: "vb-candidate-search"
}, Om = ["value"], Mm = ["disabled", "onClick"], zm = { key: 0 }, Fm = { class: "vb-agent-grams" }, Lm = ["value", "onInput"], Bm = { class: "vb-data-note" }, Vm = { class: "vb-agent-evidence" }, qm = { class: "vb-agent-source" }, Gm = ["href"], Jm = { key: 1 }, Hm = { key: 0 }, Wm = {
  key: 6,
  class: "vb-agent-decision"
}, Km = {
  key: 7,
  class: "vb-agent-notes"
}, Ym = {
  key: 8,
  class: "vb-agent-notes is-caution"
}, Xm = { class: "vb-agent-trace" }, Qm = { class: "vb-agent-confirm" }, Zm = ["disabled"], eb = {
  __name: "MealPlanningAgent",
  props: { profile: Object, nutrition: Object, preferences: String, flags: Array, records: Array },
  emits: ["confirm"],
  setup(t, { emit: o }) {
    const n = t, u = o, d = Cn("pushUndo", () => {
    }), { goal: i, date: r, meal: v, response: c, error: m, busy: $, progress: P, run: y, clear: g } = Sv();
    i.value = "结合我的就餐条件，安排一份食物多样、方便选择的下一餐";
    const p = St({ budget: "", avoids: "", preferences: n.preferences || "", exercise: "", availableFoods: [], onlyAvailable: !0 }), w = U(-1), _ = U(""), A = U(!1), j = U(!1), L = U(!0), G = U(!1), J = U(""), le = U(""), z = U(""), K = U(""), ge = [["breakfast", "早餐"], ["lunch", "午餐"], ["dinner", "晚餐"], ["snack", "加餐"]], ue = H(() => z.value.trim() ? En(z.value, 8) : []), fe = H(() => It((n.records || []).find((B) => B.date === r.value))), Z = H(() => c.value?.status === "ready" ? c.value : null), Se = H(() => (Z.value?.plan.items || []).map((B, E) => ({ id: "agent-" + E, foodId: B.foodId, name: B.name, grams: B.grams, meal: B.meal, group: de[B.foodId]?.group || "snacks", source: "catalogue", estimated: !0, referenceConfirmed: !0 }))), ve = H(() => Z.value?.cost || null), pe = U(!1);
    let Ce = null, je = 0;
    He(() => {
      clearTimeout(Ce), je++;
    });
    const te = H(() => !Z.value || pe.value || Z.value.validation?.valid === !1 || !Z.value.confirmationId || !Z.value.plan.items.length || ve.value?.status === "over_budget");
    ye([i, r, v, p, L, G, () => n.profile, () => n.records], () => {
      !$.value && c.value && g(), A.value = !1;
    }, { deep: !0 }), ye(() => n.preferences, (B) => p.preferences = B || "");
    function S() {
      const B = de[K.value];
      if (J.value = "", !!B) {
        if (p.availableFoods.some((E) => E.foodId === B.key)) {
          J.value = "该食物已在备选中，请直接修改份量。";
          return;
        }
        if (p.availableFoods.length >= 12) {
          J.value = "最多加入12项备选食物。";
          return;
        }
        p.availableFoods.push({ foodId: B.key, name: B.name, grams: 100, price: "" }), K.value = "", z.value = "";
      }
    }
    async function h(B = null) {
      if (Re("plan")) return;
      J.value = "", A.value = !1, j.value = !1;
      let E;
      try {
        await We(p.availableFoods.map((re) => re.foodId));
        const X = { ...p, availableFoods: p.availableFoods.map((re) => ({ ...re })) };
        B?.id === "expand_foods" && (X.onlyAvailable = !1), B?.id === "review_avoids" && (X.avoids = ""), B?.id === "review_budget" && (X.budget = ""), le.value = B?.id ? `本次仅按“${B.label}”重解；原条件未改动。` : "", E = pn(X);
        const ae = E.availableFoods.find((re) => Dl(de[re.foodId], E.avoids).length);
        if (ae && E.onlyAvailable) throw Error("备选食物“" + ae.name + "”命中回避项，请先移除或修改条件。");
      } catch (X) {
        J.value = X.message;
        return;
      }
      const I = Ae();
      await y(n.profile, G.value ? { safetyFlags: (n.flags || []).filter((X) => ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"].includes(X)) } : void 0, { conditions: E, ...L.value ? { recordContext: { date: r.value, entries: fe.value.map((X) => ({ foodId: X.foodId, name: X.name, grams: X.grams, meal: X.meal, referenceConfirmed: X.referenceConfirmed })) } } : {} }), I === Ae() && c.value?.status === "ready" && Bn(I, "plan");
    }
    function f() {
      te.value || A.value || (A.value = !0, u("confirm", { confirmationId: Z.value.confirmationId, date: Z.value.date, meal: Z.value.meal, items: Z.value.plan.items, onResult: (B) => {
        A.value = B.ok, B.ok || (J.value = B.error || "加入草稿失败，请重试。");
      } }));
    }
    function N() {
      const B = Z.value;
      if (!B) return;
      j.value = !0, pe.value = !0, B.confirmationId = null, B.validation = { ...B.validation, valid: !1 }, B.cost = null, B.intake = null, B.comparison = [];
      for (const I of B.plan.items) I.portion = { energy: null, protein: null, carbs: null, fat: null };
      const E = ++je;
      clearTimeout(Ce), Ce = setTimeout(async () => {
        if (!B.plan.items.length) {
          pe.value = !1, J.value = "方案至少需要一项食物。";
          return;
        }
        try {
          const I = await et("meal-recalculate", { items: B.plan.items.map((X) => ({ foodId: X.foodId, grams: X.grams })), conditions: B.conditions, profile: n.profile });
          if (E !== je || Z.value !== B) return;
          B.validation = I.validation, B.cost = I.cost, B.intake = I.intake || null, B.comparison = I.comparison || [], B.confirmationId = I.confirmationId;
          for (const X of B.plan.items) {
            const ae = I.items?.find((re) => re.foodId === X.foodId);
            ae && Object.assign(X, ae);
          }
          J.value = I.status === "invalid" ? I.validation.errors.join("；") : "";
        } catch (I) {
          E === je && (J.value = I.message || "方案重新计算失败，请重试。");
        } finally {
          E === je && (pe.value = !1);
        }
      }, 350);
    }
    function T(B, E) {
      !Z.value || A.value || (Z.value.plan.items[B].grams = Number(E), N());
    }
    function ne(B) {
      const E = Z.value;
      if (!E || A.value) return;
      const [I] = E.plan.items.splice(B, 1);
      I && (N(), d({ label: "移除方案食物", restore: () => {
        Z.value === E && (E.plan.items.splice(B, 0, I), N());
      } }));
    }
    const se = H(() => {
      let B;
      try {
        B = pn(p);
      } catch {
        return [];
      }
      return (B.availableFoods.length && B.onlyAvailable ? B.availableFoods.map((I) => de[I.foodId]) : gt).filter((I) => I && !I.__summary && I.source && al(I, B) && !Z.value?.plan.items.some((X) => X.foodId === I.key)).slice(0, 60);
    });
    async function ce(B) {
      const E = _.value, I = Z.value, X = de[E];
      if (!I || !X || !se.value.some((re) => re.key === E)) return;
      try {
        if (await We([E]), Z.value !== I || !al(X, pn(p))) return;
      } catch (re) {
        J.value = re.message || "食物详情读取失败，请重试。";
        return;
      }
      const ae = I.plan.items[B];
      ae && (I.plan.items[B] = { ...ae, foodId: X.key, name: X.name, portion: { energy: null, protein: null, carbs: null, fat: null }, reason: "用户从符合当前回避条件的目录中替换；份量沿用，请核对。", sourceName: X.source?.name || "", source: X.source?.id || "", missing: ["energy", "protein", "carbs", "fat"].filter((re) => typeof X.nutrients?.[re] != "number") }, N(), w.value = -1, _.value = "");
    }
    const he = (B) => typeof B == "number" && Number.isFinite(B) ? B.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) : "暂无数据";
    return (B, E) => (l(), a("section", Ev, [
      e("header", xv, [
        e("span", jv, [
          M(V, {
            name: "sparkles",
            size: 21
          })
        ]),
        E[15] || (E[15] = e("div", null, [
          e("h2", { id: "meal-agent-title" }, "安排我的下一餐"),
          e("p", null, "说清预算和回避项，结合你的备选食物检索与计算。方案先核对，实际吃过后再记录。")
        ], -1))
      ]),
      e("form", {
        class: "vb-agent-form",
        onSubmit: tt(h, ["prevent"])
      }, [
        e("div", Uv, [
          e("label", null, [
            E[16] || (E[16] = R("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[0] || (E[0] = (I) => ln(r) ? r.value = I : null),
              type: "date",
              max: b(Ue)(),
              disabled: b($)
            }, null, 8, Dv), [
              [ke, b(r)]
            ])
          ]),
          e("label", null, [
            E[17] || (E[17] = R("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": E[1] || (E[1] = (I) => ln(v) ? v.value = I : null),
              disabled: b($)
            }, [
              (l(), a(F, null, q(ge, ([I, X]) => e("option", {
                key: I,
                value: I
              }, s(X), 9, Tv)), 64))
            ], 8, Nv), [
              [Oe, b(v)]
            ])
          ]),
          e("label", null, [
            E[18] || (E[18] = R("预算（元，可选）", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[2] || (E[2] = (I) => p.budget = I),
              type: "number",
              min: "0.01",
              max: "1000",
              step: "0.01",
              placeholder: "例如20",
              disabled: b($)
            }, null, 8, Pv), [
              [ke, p.budget]
            ])
          ]),
          e("label", null, [
            E[19] || (E[19] = R("不吃的食物", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[3] || (E[3] = (I) => p.avoids = I),
              maxlength: "300",
              placeholder: "例如花生、香菜，用逗号分开",
              disabled: b($)
            }, null, 8, Rv), [
              [ke, p.avoids]
            ])
          ])
        ]),
        e("div", Ov, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: b($),
            onClick: E[4] || (E[4] = (I) => p.budget = "15")
          }, "预算15元", 8, Mv),
          (l(), a(F, null, q(["清淡", "素食偏好"], (I) => e("button", {
            key: I,
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: b($),
            onClick: (X) => p.preferences = I
          }, s(I), 9, zv)), 64)),
          e("span", null, "已选偏好：" + s(p.preferences || "未设置"), 1)
        ]),
        e("details", Fv, [
          E[29] || (E[29] = e("summary", null, "更多条件 · 目标、口味、运动与备选食物", -1)),
          e("label", Lv, [
            E[20] || (E[20] = e("span", null, "这餐想怎么安排？", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": E[5] || (E[5] = (I) => ln(i) ? i.value = I : null),
              rows: "2",
              maxlength: "500",
              disabled: b($),
              placeholder: "例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐"
            }, null, 8, Bv), [
              [ke, b(i)]
            ])
          ]),
          e("div", Vv, [
            e("label", null, [
              E[21] || (E[21] = R("口味与饮食偏好", -1)),
              oe(e("input", {
                "onUpdate:modelValue": E[6] || (E[6] = (I) => p.preferences = I),
                maxlength: "200",
                placeholder: "例如清淡、喜欢家常菜",
                disabled: b($)
              }, null, 8, qv), [
                [ke, p.preferences]
              ])
            ]),
            e("label", null, [
              E[22] || (E[22] = R("运动情况（可选）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": E[7] || (E[7] = (I) => p.exercise = I),
                maxlength: "200",
                placeholder: "例如今天散步；仅作背景，不自动开运动营养处方",
                disabled: b($)
              }, null, 8, Gv), [
                [ke, p.exercise]
              ])
            ])
          ]),
          e("details", Jv, [
            E[27] || (E[27] = e("summary", null, "我能买到的食物与价格（可选）", -1)),
            E[28] || (E[28] = e("p", null, "从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。", -1)),
            e("div", Hv, [
              oe(e("input", {
                "onUpdate:modelValue": E[8] || (E[8] = (I) => z.value = I),
                "aria-label": "搜索备选食物",
                placeholder: "搜索米饭、鸡肉、豆腐…",
                disabled: b($),
                onInput: E[9] || (E[9] = (I) => K.value = "")
              }, null, 40, Wv), [
                [ke, z.value]
              ]),
              oe(e("select", {
                "onUpdate:modelValue": E[10] || (E[10] = (I) => K.value = I),
                "aria-label": "选择具体食物",
                disabled: b($) || !ue.value.length
              }, [
                E[23] || (E[23] = e("option", {
                  value: "",
                  disabled: ""
                }, "选择具体品种与状态", -1)),
                (l(!0), a(F, null, q(ue.value, (I) => (l(), a("option", {
                  key: I.key,
                  value: I.key
                }, s(I.name), 9, Yv))), 128))
              ], 8, Kv), [
                [Oe, K.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: b($) || !K.value,
                onClick: S
              }, "加入备选", 8, Xv)
            ]),
            e("div", Qv, [
              (l(!0), a(F, null, q(p.availableFoods, (I, X) => (l(), a("article", {
                key: I.foodId
              }, [
                e("strong", null, s(I.name), 1),
                e("label", null, [
                  E[24] || (E[24] = R("这份可食部（克）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ae) => I.grams = ae,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    disabled: b($)
                  }, null, 8, Zv), [
                    [
                      ke,
                      I.grams,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("label", null, [
                  E[25] || (E[25] = R("这份已知价格（元）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ae) => I.price = ae,
                    type: "number",
                    min: "0",
                    max: "1000",
                    step: "0.01",
                    placeholder: "未知则留空",
                    disabled: b($)
                  }, null, 8, em), [
                    [ke, I.price]
                  ])
                ]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  disabled: b($),
                  onClick: (ae) => p.availableFoods.splice(X, 1)
                }, "移除", 8, tm)
              ]))), 128))
            ]),
            p.availableFoods.length ? (l(), a("label", nm, [
              oe(e("input", {
                "onUpdate:modelValue": E[11] || (E[11] = (I) => p.onlyAvailable = I),
                type: "checkbox",
                disabled: b($)
              }, null, 8, lm), [
                [ft, p.onlyAvailable]
              ]),
              E[26] || (E[26] = e("span", null, "仅从这些备选食物中规划", -1))
            ])) : k("", !0)
          ])
        ]),
        e("label", am, [
          oe(e("input", {
            "onUpdate:modelValue": E[12] || (E[12] = (I) => L.value = I),
            type: "checkbox",
            disabled: b($)
          }, null, 8, sm), [
            [ft, L.value]
          ]),
          e("span", null, [
            R("使用所选日期的 " + s(fe.value.length) + " 项已记录食物", 1),
            E[30] || (E[30] = e("small", null, "只发送食物、克数和餐次；备注、照片与聊天不随本次请求发送。", -1))
          ])
        ]),
        e("label", om, [
          oe(e("input", {
            "onUpdate:modelValue": E[13] || (E[13] = (I) => G.value = I),
            type: "checkbox",
            disabled: b($)
          }, null, 8, im), [
            [ft, G.value]
          ]),
          E[31] || (E[31] = e("span", null, [
            R("本次附带我已选择的安全提醒"),
            e("small", null, "用于提示核对，不生成疾病或特殊生理人群的营养处方。")
          ], -1))
        ]),
        E[32] || (E[32] = e("p", { class: "vb-data-note" }, "点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。", -1)),
        J.value ? (l(), a("p", rm, s(J.value), 1)) : k("", !0),
        e("div", um, [
          M(Mn, { kind: "plan" }),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: b($) || !b(i).trim() || b(Re)("plan")
          }, [
            b($) ? (l(), a("span", cm)) : (l(), be(V, {
              key: 1,
              name: "sparkles",
              size: 16
            })),
            R(s(b($) ? "正在等待真实检索与计算…" : Z.value ? "按当前条件重新规划" : "生成待确认方案"), 1)
          ], 8, dm)
        ])
      ], 32),
      b($) || b(P).length ? (l(), a("div", vm, [
        e("div", null, [
          e("strong", null, s(b($) ? "正在执行；仅展示已完成步骤" : "本次实际执行记录"), 1),
          b($) ? (l(), a("p", mm, "模型响应需要一些时间，完成的工具步骤会陆续显示。")) : k("", !0),
          e("ol", null, [
            (l(!0), a(F, null, q(b(P), (I, X) => (l(), a("li", { key: X }, [
              e("strong", null, s(I.label), 1),
              R(" · " + s(I.resultSummary), 1)
            ]))), 128))
          ])
        ])
      ])) : k("", !0),
      b(m) ? (l(), a("div", bm, [
        E[33] || (E[33] = e("strong", null, "没有生成可确认方案", -1)),
        e("p", null, s(b(m)), 1),
        e("button", {
          class: "vb-button vb-button-quiet",
          disabled: b($) || b(Re)("plan"),
          onClick: h
        }, "保留条件并重试", 8, pm)
      ])) : k("", !0),
      b(c)?.status === "needs_evidence" ? (l(), a("div", fm, [
        e("p", null, s(b(c).message) + " 可展开“我能买到的食物”换一种具体食材。", 1),
        b(c).diagnostic?.conflicts?.length ? (l(), a("p", gm, "当前约束：" + s(b(c).diagnostic.conflicts.join("；")), 1)) : k("", !0),
        (l(!0), a(F, null, q(b(c).diagnostic?.suggestions || [], (I) => (l(), a("div", {
          key: I.id
        }, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: b($) || !I.canFindCandidate,
            onClick: (X) => h(I)
          }, s(I.label) + "后重解", 9, ym),
          e("small", null, s(I.canFindCandidate ? "有目录候选，完整方案仍需重新校验" : "仍无目录候选"), 1)
        ]))), 128))
      ])) : k("", !0),
      Z.value ? (l(), a("section", hm, [
        le.value ? (l(), a("p", km, s(le.value), 1)) : k("", !0),
        j.value ? (l(), a("p", wm, s(pe.value ? "服务端正在按当前份量重新计算；确认暂不可用。" : "修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。") + s(A.value ? "这批方案已加入草稿，请在饮食记录中继续修改。" : ""), 1)) : k("", !0),
        !j.value && Z.value.validation ? (l(), a("section", $m, [
          E[36] || (E[36] = e("h3", null, "Agent 决策卡", -1)),
          e("p", null, s(Z.value.nutritionGap?.basis || "本次未提供可用的成人目标"), 1),
          e("div", _m, [
            e("div", null, [
              E[34] || (E[34] = e("strong", null, "全天剩余", -1)),
              Z.value.nutritionGap?.gapAvailable ? (l(), a("ul", Cm, [
                (l(!0), a(F, null, q(Z.value.nutritionGap.metrics, (I) => (l(), a("li", {
                  key: I.id
                }, s(I.name) + "：" + s(I.remaining === null ? "未知" : he(I.remaining) + " " + I.unit), 1))), 128))
              ])) : (l(), a("p", Am, s(Z.value.nutritionGap?.reason), 1))
            ]),
            e("div", null, [
              E[35] || (E[35] = e("strong", null, "工具与校验", -1)),
              e("p", null, "已完成 " + s(Z.value.trace.filter((I) => I.tool !== "read_context").length) + " 步工具与校验 · 修复 " + s(Z.value.validation.repairCount) + " 轮", 1),
              e("ul", null, [
                (l(!0), a(F, null, q(Z.value.validation.checks, (I) => (l(), a("li", {
                  key: I.id
                }, s(I.label) + "：" + s(I.status === "pass" ? "通过" : I.status === "warn" ? "需核对" : "未通过") + " · " + s(I.detail), 1))), 128))
              ])
            ])
          ])
        ])) : k("", !0),
        e("div", Sm, [
          e("div", null, [
            e("p", Im, "待确认 · " + s(Z.value.date) + " · " + s(ge.find((I) => I[0] === Z.value.meal)?.[1]), 1),
            e("h3", null, s(Z.value.plan.title), 1)
          ]),
          E[37] || (E[37] = e("span", { class: "vb-pill" }, "确认后只加入草稿", -1))
        ]),
        j.value ? k("", !0) : (l(), a("p", Em, s(Z.value.plan.summary), 1)),
        e("p", xm, "本次使用 " + s(Z.value.contextSummary.itemCount) + " 项已记录食物；" + s(Z.value.contextSummary.targetsAvailable ? "已结合档案估算目标" : "档案不完整或不适用成人目标，本次不比较成人配额") + "。记录不保证涵盖全天。", 1),
        ve.value ? (l(), a("div", {
          key: 4,
          class: _e(["vb-campus-cost", { "is-caution": ve.value.status === "over_budget" }])
        }, [
          e("h4", null, s(ve.value.complete ? "按录入价格估算：约 ¥" + he(ve.value.total) : "价格待确认"), 1),
          ve.value.budget !== null ? (l(), a("p", jm, "本餐预算 ¥" + s(ve.value.budget) + " · " + s(ve.value.status === "within_budget" ? "按已录入价格估算在预算内" : ve.value.status === "over_budget" ? "当前份量估算超预算，请调整后再确认" : "价格不完整，暂不能判断是否符合预算"), 1)) : k("", !0),
          ve.value.complete ? k("", !0) : (l(), a("p", Um, "已知价格小计约 ¥" + s(he(ve.value.knownSubtotal)) + "，其余食物未计价。", 1)),
          e("small", null, s(ve.value.basis) + "。" + s(ve.value.availability) + "。", 1)
        ], 2)) : k("", !0),
        e("div", Dm, [
          (l(!0), a(F, null, q(Z.value.plan.items, (I, X) => (l(), a("article", {
            key: I.foodId,
            class: "vb-agent-item"
          }, [
            e("div", Nm, [
              e("div", null, [
                M(On, {
                  food: b(de)[I.foodId],
                  class: "vb-plan-photo",
                  label: !1
                }, null, 8, ["food"]),
                e("h4", null, s(b(en)(b(de)[I.foodId])), 1),
                e("small", null, s(b(Rn)(b(de)[I.foodId])), 1),
                e("p", null, s(I.reason), 1)
              ]),
              e("button", {
                type: "button",
                class: "vb-text-button",
                onClick: (ae) => ne(X)
              }, "移除", 8, Tm)
            ]),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (ae) => {
                w.value = X, _.value = "";
              }
            }, "换一道", 8, Pm),
            w.value === X ? (l(), a("div", Rm, [
              oe(e("select", {
                "onUpdate:modelValue": E[14] || (E[14] = (ae) => _.value = ae),
                "aria-label": "替换食物"
              }, [
                E[38] || (E[38] = e("option", { value: "" }, "选择符合当前回避条件的食物", -1)),
                (l(!0), a(F, null, q(se.value, (ae) => (l(), a("option", {
                  key: ae.key,
                  value: ae.key
                }, s(ae.name), 9, Om))), 128))
              ], 512), [
                [Oe, _.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: !_.value,
                onClick: (ae) => ce(X)
              }, "确认替换", 8, Mm),
              se.value.length ? k("", !0) : (l(), a("p", zm, "暂无符合条件的替换项，请修改备选食物后重新规划。"))
            ])) : k("", !0),
            e("label", Fm, [
              E[39] || (E[39] = R("可食部估算克数", -1)),
              e("input", {
                value: I.grams,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                onInput: (ae) => T(X, ae.target.value)
              }, null, 40, Lm),
              E[40] || (E[40] = R("克", -1))
            ]),
            e("p", Bm, "本项费用：" + s(ve.value?.breakdown[X]?.cost == null ? "价格未知" : "约 ¥" + he(ve.value.breakdown[X].cost)), 1),
            e("div", Vm, [
              (l(), a(F, null, q([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (ae) => e("small", {
                key: ae.id
              }, s(ae.name) + " " + s(he(I.portion[ae.id])) + s(I.portion[ae.id] !== null ? " " + ae.unit : ""), 1)), 64))
            ]),
            e("details", qm, [
              E[42] || (E[42] = e("summary", null, "查看这份食物的依据", -1)),
              e("p", null, "状态：" + s(b(de)[I.foodId]?.state), 1),
              e("p", null, [
                E[41] || (E[41] = R("来源：", -1)),
                b(de)[I.foodId]?.source ? (l(), a("a", {
                  key: 0,
                  href: b(de)[I.foodId].source.url,
                  target: "_blank",
                  rel: "noopener"
                }, s(I.sourceName) + " · " + s(I.source), 9, Gm)) : (l(), a("span", Jm, "暂无可核验成分数据"))
              ]),
              e("p", null, s(b(de)[I.foodId]?.source?.description), 1),
              E[43] || (E[43] = e("p", null, "每100克可食部 × 当前克数 ÷ 100。克数是规划估算，营养数据不是身体检测结果。", -1)),
              I.missing.length ? (l(), a("p", Hm, "缺失指标：" + s(I.missing.join("、")), 1)) : k("", !0)
            ])
          ]))), 128))
        ]),
        j.value ? Z.value.intake && !pe.value ? (l(), a("div", Wm, [
          E[44] || (E[44] = e("strong", null, "服务端重算小计", -1)),
          (l(), a(F, null, q([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水化合物", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (I) => e("p", {
            key: I.id
          }, s(I.name) + "：" + s(he(Z.value.intake.totals[I.id]?.value)) + " " + s(I.unit) + s(Z.value.intake.totals[I.id]?.complete ? "" : " · 数据不完整"), 1)), 64))
        ])) : k("", !0) : (l(), be(Un, {
          key: 5,
          entries: Se.value,
          targets: t.nutrition || {},
          compact: "",
          details: ""
        }, null, 8, ["entries", "targets"])),
        E[49] || (E[49] = e("p", { class: "vb-data-note" }, "原始工具记录对应生成时的方案；编辑后以服务端重算为准。本餐占每日目标的比例不能证明全天达标。", -1)),
        !j.value && Z.value.plan.suggestions.length ? (l(), a("div", Km, [
          E[45] || (E[45] = e("h4", null, "执行建议", -1)),
          e("ul", null, [
            (l(!0), a(F, null, q(Z.value.plan.suggestions, (I) => (l(), a("li", { key: I }, s(I), 1))), 128))
          ])
        ])) : k("", !0),
        !j.value && Z.value.plan.cautions.length ? (l(), a("div", Ym, [
          E[46] || (E[46] = e("h4", null, "需要核对", -1)),
          e("ul", null, [
            (l(!0), a(F, null, q(Z.value.plan.cautions, (I) => (l(), a("li", { key: I }, s(I), 1))), 128))
          ])
        ])) : k("", !0),
        e("details", Xm, [
          E[47] || (E[47] = e("summary", null, "原始工具调用与版本", -1)),
          e("ol", null, [
            (l(!0), a(F, null, q(Z.value.trace, (I, X) => (l(), a("li", { key: X }, [
              e("strong", null, s(I.label), 1),
              R(" · " + s(I.inputSummary) + " · " + s(I.resultSummary), 1)
            ]))), 128))
          ]),
          e("small", null, s(b(ct)(Z.value.model)) + " · " + s(Z.value.dataVersion) + " · " + s(new Date(Z.value.generatedAt).toLocaleString("zh-CN")), 1)
        ]),
        M(vl),
        e("div", Qm, [
          E[48] || (E[48] = e("p", null, "仅在确认后加入“本次选择”。实际吃过后，在饮食记录中核对并保存当天记录。", -1)),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: A.value || te.value,
            onClick: f
          }, s(A.value ? "已加入草稿" : "确认并加入饮食草稿"), 9, Zm)
        ])
      ])) : k("", !0)
    ]));
  }
}, tb = /* @__PURE__ */ Ye(eb, [["__scopeId", "data-v-143cc550"]]), nb = { class: "vb-page-title" }, lb = {
  key: 0,
  class: "vb-glass vb-plan-context"
}, ab = { class: "vb-glass vb-record-prompt" }, sb = /* @__PURE__ */ ot({
  __name: "MealplanPage",
  props: {
    nutrition: {},
    preferences: {},
    flags: {},
    profile: {},
    records: {}
  },
  emits: ["navigate", "add-plan"],
  setup(t) {
    return (o, n) => (l(), a(F, null, [
      e("div", nb, [
        n[4] || (n[4] = e("div", null, [
          e("h1", null, "膳食方案"),
          e("p", null, "结合身体档案、饮食记录与就餐条件，安排更适合自己的下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-soft",
          onClick: n[0] || (n[0] = (u) => o.$emit("navigate", "profile"))
        }, "调整档案与饮食偏好")
      ]),
      t.nutrition ? k("", !0) : (l(), a("section", lb, [...n[5] || (n[5] = [
        e("div", null, [
          e("h2", null, "可以先选餐，再逐步完善档案"),
          e("p", null, "身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。")
        ], -1)
      ])])),
      M(tb, {
        profile: t.profile || void 0,
        nutrition: t.nutrition || void 0,
        preferences: t.preferences,
        flags: t.flags,
        records: t.records,
        onConfirm: n[1] || (n[1] = (u) => o.$emit("add-plan", u))
      }, null, 8, ["profile", "nutrition", "preferences", "flags", "records"]),
      e("section", ab, [
        n[6] || (n[6] = e("div", null, [
          e("h3", null, "从下一餐，回到真实记录"),
          e("p", null, "方案不代表已经吃过；食物、配料、价格与实际份量需要你核对。")
        ], -1)),
        e("button", {
          class: "vb-text-button",
          onClick: n[2] || (n[2] = (u) => o.$emit("navigate", "diary"))
        }, "去记录实际饮食 →"),
        e("button", {
          class: "vb-text-button",
          onClick: n[3] || (n[3] = (u) => o.$emit("navigate", "about"))
        }, "查看参考资料 →")
      ])
    ], 64));
  }
}), ob = { class: "vb-page-title" }, ib = { class: "vb-glass vb-profile-details" }, rb = { class: "vb-section-heading" }, ub = { class: "vb-pill" }, db = { key: 0 }, cb = { key: 1 }, vb = { class: "vb-profile-settings" }, mb = { class: "vb-glass" }, bb = { class: "vb-section-heading" }, pb = { class: "vb-field" }, fb = ["value"], gb = { class: "vb-glass" }, yb = { class: "vb-section-heading" }, hb = ["checked", "onChange"], kb = {
  __name: "ProfilePage",
  props: { profile: Object, nutrition: Object, flags: Array, preferences: String },
  emits: ["edit", "update:flags", "update:preferences"],
  setup(t, { emit: o }) {
    const n = t, u = H(() => An.find((v) => v.key === n.profile.activity)), d = o, i = ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"];
    function r(v, c, m) {
      d("update:flags", c ? [...m, v] : m.filter(($) => $ !== v));
    }
    return (v, c) => (l(), a(F, null, [
      e("div", ob, [
        c[3] || (c[3] = e("div", null, [
          e("h1", null, "个人档案"),
          e("p", null, "身体档案支持整体跳过。主页支持0—120岁年龄段参考卡片；婴幼儿、青少年和高龄采用对应分组并注明范围，资料缺失时保持未知。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: c[0] || (c[0] = (m) => v.$emit("edit"))
        }, [
          M(V, {
            name: "edit",
            size: 17
          }),
          c[2] || (c[2] = R("修改基础档案", -1))
        ])
      ]),
      e("section", ib, [
        e("div", rb, [
          c[4] || (c[4] = e("h2", null, "基础信息", -1)),
          e("span", ub, s(b(xe) ? b(Lt) === "synced" ? "账号已同步" : "本机保存 · 账号同步状态见账号面板" : "游客本地保存"), 1)
        ]),
        e("dl", null, [
          e("div", null, [
            c[5] || (c[5] = e("dt", null, "生理性别", -1)),
            e("dd", null, s(t.profile.sex === "male" ? "男性" : t.profile.sex === "female" ? "女性" : "未填写"), 1)
          ]),
          e("div", null, [
            c[6] || (c[6] = e("dt", null, "年龄", -1)),
            e("dd", null, s(t.profile.age == null || t.profile.age === "" ? "未填写" : `${t.profile.age} 岁`), 1)
          ]),
          t.profile.age === 0 ? (l(), a("div", db, [
            c[7] || (c[7] = e("dt", null, "月龄", -1)),
            e("dd", null, s(t.profile.ageMonths == null || t.profile.ageMonths === "" ? "未填写" : t.profile.ageMonths + " 个月"), 1)
          ])) : k("", !0),
          t.profile.physiologicalStage && t.profile.physiologicalStage !== "general" ? (l(), a("div", cb, [
            c[8] || (c[8] = e("dt", null, "生理阶段", -1)),
            e("dd", null, s({ pregnant: "孕期", lactating: "哺乳期", special: "需专业评估" }[t.profile.physiologicalStage]), 1)
          ])) : k("", !0),
          e("div", null, [
            c[9] || (c[9] = e("dt", null, "身高", -1)),
            e("dd", null, s(t.profile.height == null || t.profile.height === "" ? "未填写" : `${t.profile.height} cm`), 1)
          ]),
          e("div", null, [
            c[10] || (c[10] = e("dt", null, "体重", -1)),
            e("dd", null, s(t.profile.weight == null || t.profile.weight === "" ? "未填写" : `${t.profile.weight} kg`), 1)
          ]),
          e("div", null, [
            c[11] || (c[11] = e("dt", null, "每日活动", -1)),
            e("dd", null, s(u.value?.label || "未填写"), 1)
          ]),
          e("div", null, [
            c[12] || (c[12] = e("dt", null, "活动系数", -1)),
            e("dd", null, s(u.value ? "× " + u.value.factor : "未填写"), 1)
          ])
        ])
      ]),
      e("div", vb, [
        e("section", mb, [
          e("div", bb, [
            c[13] || (c[13] = e("div", null, [
              e("h2", null, "饮食偏好"),
              e("p", null, "记下喜欢、回避或需要核对的食物")
            ], -1)),
            M(V, { name: "bowl" })
          ]),
          e("label", pb, [
            c[14] || (c[14] = e("span", { class: "vb-sr-only" }, "饮食偏好备注", -1)),
            e("textarea", {
              value: t.preferences,
              rows: "5",
              maxlength: "200",
              placeholder: "如：偏爱家常菜，不喜欢香菜…",
              onInput: c[1] || (c[1] = (m) => v.$emit("update:preferences", m.target.value))
            }, null, 40, fb)
          ]),
          c[15] || (c[15] = e("p", { class: "vb-section-note" }, "用于饮食备忘和下一餐默认偏好；显式忌口请在规划中单独填写，不能自动验证过敏原。", -1))
        ]),
        e("section", gb, [
          e("div", yb, [
            c[16] || (c[16] = e("div", null, [
              e("h2", null, "需要谨慎核对的情况"),
              e("p", null, "可选，用于显示相应安全提醒")
            ], -1)),
            M(V, { name: "shield" })
          ]),
          (l(), a(F, null, q(i, (m) => e("label", {
            key: m,
            class: "vb-check-row"
          }, [
            e("input", {
              type: "checkbox",
              checked: t.flags.includes(m),
              onChange: ($) => r(m, $.target.checked, t.flags)
            }, null, 40, hb),
            e("span", null, s(m), 1)
          ])), 64)),
          c[17] || (c[17] = e("p", { class: "vb-section-note" }, "勾选孕期或哺乳期后暂停通用目标，需匹配专门参考；其他标记用于提醒核对，不自动调整处方。", -1)),
          c[18] || (c[18] = e("p", { class: "vb-section-note" }, "保存饮食记录后自动生成 AI 分析；调用按会员页积分规则计费。", -1)),
          c[19] || (c[19] = e("p", { class: "vb-section-note" }, "选择照片后自动识别食物并估算重量，核对后确认加入记录。", -1))
        ])
      ])
    ], 64));
  }
}, wb = {
  key: 0,
  class: "vb-page-title"
}, $b = { class: "vb-local-chip" }, _b = {
  key: 1,
  class: "vb-glass vb-safety-highlight"
}, Cb = { class: "vb-safety-grid" }, Ab = { class: "vb-icon-badge" }, Sb = {
  __name: "SafetyPage",
  props: { flags: Array, embedded: Boolean },
  setup(t) {
    const o = [["leaf", "先从食物搭配开始", "营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。"], ["shield", "补充剂需单独核对", "膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。"], ["activity", "估算不是身体检测", "BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。"], ["lock", "账号保存与隐私", xn + jn + " 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。"]];
    return (n, u) => (l(), a(F, null, [
      t.embedded ? k("", !0) : (l(), a("div", wb, [
        u[1] || (u[1] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "了解边界，安心使用"),
          e("h1", null, "安全中心"),
          e("p", null, "把营养信息作为参考，把自己的实际情况放在前面。")
        ], -1)),
        e("span", $b, [
          M(V, {
            name: "lock",
            size: 15
          }),
          u[0] || (u[0] = R("本地隐私模式", -1))
        ])
      ])),
      t.flags.length ? (l(), a("section", _b, [
        M(V, {
          name: "shield",
          size: 25
        }),
        e("div", null, [
          u[2] || (u[2] = e("h2", null, "请让专业人员核对个体需求", -1)),
          e("p", null, "你已标记：" + s(t.flags.join("、")) + "。当前通用目标不覆盖这些特殊情况。", 1)
        ])
      ])) : k("", !0),
      e("div", Cb, [
        (l(), a(F, null, q(o, ([d, i, r]) => e("article", {
          key: i,
          class: "vb-glass"
        }, [
          e("span", Ab, [
            M(V, {
              name: d,
              size: 23
            }, null, 8, ["name"])
          ]),
          e("h2", null, s(i), 1),
          e("p", null, s(r), 1)
        ])), 64))
      ]),
      M(vl)
    ], 64));
  }
}, Ib = {
  key: 0,
  class: "vb-page-title vb-submission-title"
}, Eb = { class: "vb-glass vb-submission-hero" }, xb = { class: "vb-submission-hero-copy" }, jb = { class: "vb-icon-badge" }, Ub = {
  class: "vb-submission-stats",
  "aria-label": "食物数据审计概况"
}, Db = {
  class: "vb-submission-path",
  "aria-label": "产品工作流"
}, Nb = { class: "vb-submission-step-top" }, Tb = { class: "vb-icon-badge" }, Pb = ["onClick"], Rb = { class: "vb-submission-columns" }, Ob = { class: "vb-glass vb-submission-panel" }, Mb = { class: "vb-submission-boundary" }, zb = { class: "vb-icon-badge" }, Fb = { class: "vb-icon-badge" }, Lb = { class: "vb-icon-badge" }, Bb = { class: "vb-glass vb-submission-panel" }, Vb = { class: "vb-submission-flow" }, qb = { class: "vb-inline-note" }, Gb = { class: "vb-glass vb-submission-evidence" }, Jb = { class: "vb-submission-evidence-actions" }, Hb = /* @__PURE__ */ ot({
  __name: "SubmissionGuidePage",
  props: {
    embedded: { type: Boolean }
  },
  emits: ["navigate"],
  setup(t) {
    const o = U(!1), n = {
      foodCount: gt.length,
      sourcedCount: gt.filter((d) => !!d.source?.id).length,
      categories: new Set(gt.map((d) => d.category).filter(Boolean)).size
    }, u = [
      { number: "01", title: "查证食物", copy: "按名称、别名和分类检索；查看品种、生熟状态、每 100 克可食部数据和来源。", icon: "search", page: "food", action: "打开食物浏览" },
      { number: "02", title: "生成待确认方案", copy: "Agent 从同一食物库找证据，调用白名单工具读取详情、计算营养并比较目标。", icon: "sparkles", page: "mealplan", action: "打开膳食方案" },
      { number: "03", title: "用户核对并记录", copy: "用户可调整克数、餐次和食物；方案只有确认后才进入本地饮食草稿。", icon: "list", page: "diary", action: "打开饮食记录" },
      { number: "04", title: "回看每日分析", copy: "程序负责汇总营养数值；AI 对当天记录范围、搭配和调整方向作解释。", icon: "report", page: "assessment", action: "查看营养评估" }
    ];
    return (d, i) => (l(), a(F, null, [
      t.embedded ? k("", !0) : (l(), a("div", Ib, [
        i[6] || (i[6] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "在线评审入口 · 维衡 AI"),
          e("h1", null, "把营养建议放回真实的一餐"),
          e("p", null, "从可核验的食物数据出发，让 AI 协助理解与规划，并把最终决定留给用户。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: i[0] || (i[0] = (r) => d.$emit("navigate", "mealplan"))
        }, [
          M(V, {
            name: "sparkles",
            size: 17
          }),
          i[5] || (i[5] = R("体验餐食规划 ", -1))
        ])
      ])),
      e("section", Eb, [
        e("div", xb, [
          e("span", jb, [
            M(V, {
              name: "leaf",
              size: 22
            })
          ]),
          i[7] || (i[7] = e("div", null, [
            e("h2", null, "让营养计算有依据，让饮食安排更贴近日常。"),
            e("p", null, "面向全年龄段，以饮食记录和营养摄入计算为核心。记录食物与份量，查看能量、维生素和矿物质的已知合计与参考依据，再结合预算、忌口和偏好安排下一餐。不同年龄按适用条件分析，缺失值不补0。")
          ], -1))
        ]),
        e("div", Ub, [
          e("div", null, [
            e("strong", null, s(n.foodCount), 1),
            i[8] || (i[8] = e("span", null, "食物目录条目", -1))
          ]),
          e("div", null, [
            e("strong", null, s(n.sourcedCount), 1),
            i[9] || (i[9] = e("span", null, "有核验来源", -1))
          ]),
          e("div", null, [
            e("strong", null, s(n.categories), 1),
            i[10] || (i[10] = e("span", null, "食物分类", -1))
          ])
        ])
      ]),
      i[33] || (i[33] = e("div", { class: "vb-submission-section-heading" }, [
        e("div", null, [
          e("h2", null, "从检索到回顾")
        ])
      ], -1)),
      e("section", Db, [
        (l(), a(F, null, q(u, (r) => e("article", {
          key: r.number,
          class: "vb-glass vb-submission-step"
        }, [
          e("div", Nb, [
            e("span", null, s(r.number), 1),
            e("span", Tb, [
              M(V, {
                name: r.icon
              }, null, 8, ["name"])
            ])
          ]),
          e("h3", null, s(r.title), 1),
          e("p", null, s(r.copy), 1),
          e("button", {
            class: "vb-text-button",
            onClick: (v) => d.$emit("navigate", r.page)
          }, [
            R(s(r.action), 1),
            M(V, {
              name: "arrow",
              size: 15
            })
          ], 8, Pb)
        ])), 64))
      ]),
      e("div", Rb, [
        e("section", Ob, [
          i[14] || (i[14] = e("h2", null, "哪些由程序决定，哪些由 AI 协助", -1)),
          e("div", Mb, [
            e("article", null, [
              e("span", zb, [
                M(V, { name: "chart" })
              ]),
              i[11] || (i[11] = e("div", null, [
                e("h3", null, "程序与食物库"),
                e("p", null, "食物来源、每 100 克可食部营养值、克数换算和已知小计由目录与程序提供。未知数据保持缺失，并明确标注。")
              ], -1))
            ]),
            e("article", null, [
              e("span", Fb, [
                M(V, { name: "sparkles" })
              ]),
              i[12] || (i[12] = e("div", null, [
                e("h3", null, "AI 的工作"),
                e("p", null, "AI 用检索证据解释差异、整理餐食方案和提出可读建议。缺失值估算会单独标明为参考范围，不回写食物库。")
              ], -1))
            ]),
            e("article", null, [
              e("span", Lb, [
                M(V, { name: "check" })
              ]),
              i[13] || (i[13] = e("div", null, [
                e("h3", null, "用户确认"),
                e("p", null, "餐食方案不会自行保存。用户确认食物、克数和餐次后，才加入本地饮食草稿并由用户保存。")
              ], -1))
            ])
          ])
        ]),
        e("section", Bb, [
          i[20] || (i[20] = e("h2", null, "AI 请求与数据保存", -1)),
          e("ol", Vb, [
            i[16] || (i[16] = e("li", null, [
              e("strong", null, "Vue 3 页面"),
              e("span", null, "食物浏览、Agent、饮食记录与报告共用同一领域数据。")
            ], -1)),
            i[17] || (i[17] = e("li", null, [
              e("strong", null, "Node.js API"),
              e("span", null, "集中管理模型配置、白名单工具、结构校验与错误状态。")
            ], -1)),
            i[18] || (i[18] = e("li", null, [
              e("strong", null, "维衡 AI"),
              e("span", null, "仅在调用相应 AI 功能时接收该功能所需的请求内容。")
            ], -1)),
            e("li", null, [
              i[15] || (i[15] = e("strong", null, "保存与同步", -1)),
              e("span", null, s(b(xn)) + s(b(jn)), 1)
            ])
          ]),
          e("p", qb, [
            M(V, {
              name: "info",
              size: 16
            }),
            i[19] || (i[19] = R("AI 建议用于一般饮食管理，不替代医疗诊断或个体化临床建议。", -1))
          ])
        ])
      ]),
      e("section", Gb, [
        i[23] || (i[23] = e("div", null, [
          e("h2", null, "数据依据和验证入口"),
          e("p", null, "覆盖率来自仓库内可重复执行的数据审计；接口模拟检查与真实模型调用分开记录，未执行真实调用时不会记作通过。")
        ], -1)),
        e("div", Jb, [
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[1] || (i[1] = (r) => d.$emit("navigate", "food"))
          }, [
            M(V, {
              name: "apple",
              size: 16
            }),
            i[21] || (i[21] = R("核对食物来源", -1))
          ]),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[2] || (i[2] = (r) => o.value = !0)
          }, [
            M(V, {
              name: "report",
              size: 16
            }),
            i[22] || (i[22] = R("查看报告样例", -1))
          ])
        ])
      ]),
      o.value ? (l(), be(lt, {
        key: 1,
        title: "AI 营养报告样例",
        onClose: i[4] || (i[4] = (r) => o.value = !1)
      }, {
        default: nt(() => [
          i[24] || (i[24] = e("p", { class: "vb-data-note" }, "静态演示 · 展示报告结构。此样例未调用 AI，也不读取个人档案或记录。", -1)),
          i[25] || (i[25] = e("h3", null, "饮食日期", -1)),
          i[26] || (i[26] = e("p", null, "实际报告显示所分析的饮食日期，生成时间单独标注。", -1)),
          i[27] || (i[27] = e("h3", null, "摄入概况", -1)),
          i[28] || (i[28] = e("p", null, "按已确认食物与克数汇总热量和营养素。缺失数据显示为未知，AI 估算单独标注。", -1)),
          i[29] || (i[29] = e("h3", null, "目标对照", -1)),
          i[30] || (i[30] = e("p", null, "适用档案齐全时才显示参考目标，判断范围限于当天已记录的部分。", -1)),
          i[31] || (i[31] = e("h3", null, "饮食搭配与下一餐", -1)),
          i[32] || (i[32] = e("p", null, "说明已记录的食物类别，提供一般性搭配参考。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-soft",
            onClick: i[3] || (i[3] = (r) => o.value = !1)
          }, "关闭样例")
        ]),
        _: 1
      })) : k("", !0)
    ], 64));
  }
}), Wb = [
  { id: "health-canada-life-stage", title: "Health Canada / NASEM年龄分组参考", version: "2023能量公式及公开RDA/AI表", volume: "能量、维生素和矿物质公开页面", status: "已接入年龄分组公式和部分参考值", scope: "未成年人按年龄/月龄匹配；活动类别近似对应，不作为治疗或婴儿喂养处方", locator: "按年龄段、性别及指标定位；life-stage-references.json保留原始来源链接", units: "能量kcal/天，身高cm、体重kg；营养素g、mg、μg/天", url: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables.html", kind: "人群参考量与公式" },
  { id: "schofield", title: "FAO/WHO/UNU Schofield静息能量公式", version: "Human energy requirements公开附录", volume: "按年龄和性别分组的体重公式", status: "已接入分组公式，明确高龄外推限制", scope: "儿童及高龄仅作参考展示；79岁以上沿用60岁以上组，不宣称已在百岁人群验证", locator: "FAO公开章节中的年龄分组系数", units: "kcal/天，体重kg", url: "https://www.fao.org/4/y5686e/y5686e07.htm", kind: "公式估算" },
  { id: "usda-sr28", title: "USDA National Nutrient Database, SR28", version: "2016年5月修订", volume: "ABBREV 数据文件", status: "已接入营养数据", scope: "对应美国样本，每100克可食部；并非中国食堂配方", locator: "原始NDB ID与英文描述逐条保留", units: "kcal、g、mg、μg；维A RAE、叶酸DFE", url: "https://fdc.nal.usda.gov/download-datasets/", kind: "食物营养数据" },
  { id: "china-food-6", title: "中国食物成分表", version: "标准版第6版", volume: "第一册、第二册，后续录入须确认具体册次", status: "书目已核对，正文及成分数据待授权接入", scope: "具体品种、生熟和加工状态，以实际条目为准", locator: "中国营养学会出版介绍；未录入书中页码或数值", units: "接入时保留原始单位与可食部口径", url: "https://www.cnsoc.org/learnnews/711901200.html", kind: "待接入食物数据" },
  { id: "dri-2023", title: "中国居民膳食营养素参考摄入量", version: "2023版", volume: "中国营养学会公开成人参考表", status: "已接入部分成人公开参考值，未接入整本书", scope: "本产品仅用于一般健康成年人的公开参考分组", locator: "官网表9—14、20—23；各指标以代码映射与来源说明为准", units: "按指标区分g、mg、μg及RAE、DFE", url: "https://www.cnsoc.org/drpostand/", kind: "人群参考量" },
  { id: "guidelines-2022", title: "中国居民膳食指南", version: "2022", volume: "中国营养学会公开八条膳食准则", status: "已接入公开原则摘要，未接入整本书及受限图示", scope: "具体人群需使用对应指南；本产品面向全年龄段，按适用条件匹配参考", locator: "官网公开“2022版平衡膳食八准则”", units: "原则说明；未新增未经核对的定量目标", url: "https://dg.cnsoc.org/newslist_0402_1.htm", kind: "膳食搭配原则" },
  { id: "sport-textbook", title: "运动营养学教材", version: "待确认", volume: "作者、出版社、版次和章节均待提供", status: "待明确具体书目与授权资料，未接入", scope: "暂不提供竞技训练或特殊运动的个体化营养处方", locator: "无已核实章节或页码", units: "未接入定量目标", url: null, kind: "待接入运动营养参考" },
  { id: "mifflin", title: "Mifflin–St Jeor 静息能量预测公式", version: "1990原研究；本产品采用简化表达", volume: "原始论文", status: "已接入公式", scope: "原研究对象19—78岁；18岁显示粗略估算提示，未成年人及高龄采用独立的年龄分组参考并说明限制", locator: "PubMed PMID 2305711", units: "kcal/天；输入kg、cm、岁", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/", kind: "公式估算" }
], Kb = ["食物多样、合理搭配", "吃动平衡，关注健康体重", "关注蔬果、奶类、全谷和大豆", "鱼禽蛋瘦肉适量搭配", "关注盐、油、糖和饮酒", "规律进餐、足量饮水", "会烹会选，阅读食品标签", "分餐与减少浪费"], Yb = [["EAR", "平均需要量", "不能凭单日记录判断个体缺乏。"], ["RNI", "推荐摄入量", "膳食评价和计划的参考，不是补充剂剂量。"], ["AI", "适宜摄入量", "与RNI的制定依据不同，摄入低于AI不直接证明不足。"], ["UL", "可耐受最高摄入量", "是风险边界，不能作为推荐目标。"]], Xb = {
  class: "vb-glass vb-evidence-panel",
  "aria-labelledby": "reference-title"
}, Qb = { class: "vb-reference-list" }, Zb = ["href"], ep = {
  key: 1,
  class: "vb-data-note"
}, tp = { class: "vb-reference-terms" }, np = {
  __name: "ReferencePanel",
  setup(t) {
    return (o, n) => (l(), a("section", Xb, [
      n[8] || (n[8] = e("p", { class: "vb-eyebrow" }, "数据依据与适用范围", -1)),
      n[9] || (n[9] = e("h2", { id: "reference-title" }, "每一种依据，都有明确用途", -1)),
      n[10] || (n[10] = e("p", null, "食物成分数据、个人目标和膳食建议分别注明来源。列出参考书目不代表已经接入整本书。", -1)),
      e("div", Qb, [
        (l(!0), a(F, null, q(b(Wb), (u) => (l(), a("details", {
          key: u.id
        }, [
          e("summary", null, [
            e("strong", null, s(u.title), 1),
            e("span", null, s(u.status), 1)
          ]),
          e("dl", null, [
            e("div", null, [
              n[0] || (n[0] = e("dt", null, "用途与版本", -1)),
              e("dd", null, s(u.kind) + " · " + s(u.version) + " · " + s(u.volume), 1)
            ]),
            e("div", null, [
              n[1] || (n[1] = e("dt", null, "条目定位", -1)),
              e("dd", null, s(u.locator), 1)
            ]),
            e("div", null, [
              n[2] || (n[2] = e("dt", null, "适用范围", -1)),
              e("dd", null, s(u.scope), 1)
            ]),
            e("div", null, [
              n[3] || (n[3] = e("dt", null, "原始单位", -1)),
              e("dd", null, s(u.units), 1)
            ])
          ]),
          u.url ? (l(), a("a", {
            key: 0,
            href: u.url,
            target: "_blank",
            rel: "noopener noreferrer"
          }, "核对公开来源 ↗", 8, Zb)) : (l(), a("p", ep, "等待明确书名、作者、出版社和版本后再核验。"))
        ]))), 128))
      ]),
      e("details", tp, [
        n[4] || (n[4] = e("summary", null, "理解 EAR、RNI、AI 和 UL", -1)),
        (l(!0), a(F, null, q(b(Yb), ([u, d, i]) => (l(), a("p", { key: u }, [
          e("strong", null, s(u) + " · " + s(d), 1),
          R("：" + s(i), 1)
        ]))), 128)),
        n[5] || (n[5] = e("p", null, "这些概念用于膳食评价和计划，单日、不完整的记录不能诊断营养缺乏。每天、每周和每100克的口径应分别核对。", -1))
      ]),
      e("details", null, [
        n[6] || (n[6] = e("summary", null, "膳食指南2022公开原则摘要", -1)),
        e("ul", null, [
          (l(!0), a(F, null, q(b(Kb), (u) => (l(), a("li", { key: u }, s(u), 1))), 128))
        ]),
        n[7] || (n[7] = e("p", { class: "vb-data-note" }, "文字为原则摘要，不复制官方膳食宝塔或餐盘图示；不同人群应采用对应指南。", -1))
      ])
    ]));
  }
}, lp = {
  class: "vb-glass vb-trial-panel",
  id: "participate",
  "aria-labelledby": "vb-trial-title"
}, ap = { class: "vb-trial-consent" }, sp = ["disabled"], op = ["onClick"], ip = { class: "vb-trial-actions" }, rp = ["disabled"], up = ["disabled"], dp = { key: 0 }, cp = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, vp = {
  __name: "TrialParticipationPanel",
  emits: ["navigate"],
  setup(t) {
    const o = U(!1), n = U(""), u = U(null), d = U(""), i = U(""), r = H(() => Ul(u.value)), v = H(() => u.value && r.value.every((w) => w.done >= w.total)), c = { record: "diary", photo: "diary", plan: "mealplan" };
    function m() {
      u.value = Ln(window.localStorage, Ae()), d.value = u.value?.events.find((w) => w.kind === "feedback")?.feedback || "";
    }
    function $(w) {
      i.value = "";
      try {
        w(), m();
      } catch (_) {
        i.value = _.message || "暂时无法保存试用数据。";
      }
    }
    function P() {
      $(() => Tu(window.localStorage, Ae(), { consented: o.value, independent: n.value === "yes" ? !0 : n.value === "no" ? !1 : null }));
    }
    function y() {
      $(() => jl(window.localStorage, Ae(), "feedback", { feedback: d.value }));
    }
    function g() {
      $(() => {
        Pu(window.localStorage, Ae()), o.value = !1, n.value = "";
      });
    }
    function p() {
      $(() => {
        const w = URL.createObjectURL(new Blob([Ru(u.value)], { type: "text/csv;charset=utf-8" })), _ = document.createElement("a");
        _.href = w, _.download = "维衡AI-本人匿名试用.csv", _.click(), setTimeout(() => URL.revokeObjectURL(w), 1e3);
      });
    }
    return ye(xe, m), st(() => {
      m(), window.addEventListener("storage", m);
    }), ol(() => window.removeEventListener("storage", m)), (w, _) => (l(), a("section", lp, [
      _[8] || (_[8] = e("h2", { id: "vb-trial-title" }, "参与试用", -1)),
      _[9] || (_[9] = e("p", null, "面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。", -1)),
      u.value ? (l(), a(F, { key: 1 }, [
        e("p", null, [
          _[6] || (_[6] = e("strong", null, "匿名编号", -1)),
          R(" " + s(u.value.id), 1)
        ]),
        e("ul", null, [
          (l(!0), a(F, null, q(r.value, (A) => (l(), a("li", {
            key: A.kind
          }, [
            e("span", null, s(A.label) + " · " + s(Math.min(A.done, A.total)) + " / " + s(A.total), 1),
            c[A.kind] && A.done < A.total ? (l(), a("button", {
              key: 0,
              class: "vb-text-button",
              onClick: (j) => w.$emit("navigate", c[A.kind])
            }, "前往操作", 8, op)) : k("", !0)
          ]))), 128))
        ]),
        e("label", null, [
          _[7] || (_[7] = R("实际体验反馈", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": _[2] || (_[2] = (A) => d.value = A),
            rows: "3",
            maxlength: "300",
            placeholder: "哪一步顺利，哪一步让你停下来？"
          }, null, 512), [
            [ke, d.value]
          ])
        ]),
        e("div", ip, [
          e("button", {
            class: "vb-button vb-button-quiet",
            disabled: !d.value.trim(),
            onClick: y
          }, "保存反馈", 8, rp),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: !v.value,
            onClick: p
          }, "导出本人试用 CSV", 8, up),
          e("button", {
            class: "vb-text-button",
            onClick: g
          }, "退出并清除本机试用记录")
        ]),
        v.value ? k("", !0) : (l(), a("p", dp, "完成全部任务后可导出。"))
      ], 64)) : (l(), a(F, { key: 0 }, [
        e("label", ap, [
          oe(e("input", {
            "onUpdate:modelValue": _[0] || (_[0] = (A) => o.value = A),
            type: "checkbox"
          }, null, 512), [
            [ft, o.value]
          ]),
          _[3] || (_[3] = R("我已了解用途，自愿参加并同意脱敏汇总。", -1))
        ]),
        e("label", null, [
          _[5] || (_[5] = R("本次任务是否由你独立完成？", -1)),
          oe(e("select", {
            "onUpdate:modelValue": _[1] || (_[1] = (A) => n.value = A)
          }, [..._[4] || (_[4] = [
            e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1),
            e("option", { value: "yes" }, "是", -1),
            e("option", { value: "no" }, "否，有人协助", -1)
          ])], 512), [
            [Oe, n.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: !o.value || !n.value,
          onClick: P
        }, "开始试用并生成匿名编号", 8, sp)
      ], 64)),
      i.value ? (l(), a("p", cp, s(i.value), 1)) : k("", !0)
    ]));
  }
}, mp = /* @__PURE__ */ Ye(vp, [["__scopeId", "data-v-068d40f8"]]), bp = { class: "vb-page-title" }, pp = { class: "vb-local-chip" }, fp = { "aria-labelledby": "about-project-heading" }, gp = {
  class: "vb-about-safety",
  "aria-labelledby": "about-safety-heading"
}, yp = {
  class: "vb-glass vb-reset-section",
  "aria-labelledby": "about-reset-heading"
}, hp = {
  key: 0,
  role: "alert"
}, kp = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, wp = { class: "vb-reset-actions" }, $p = ["disabled"], _p = ["disabled"], Cp = /* @__PURE__ */ ot({
  __name: "AboutPage",
  props: {
    flags: {}
  },
  emits: ["navigate"],
  setup(t) {
    const o = U(!1), n = U(!1), u = U("");
    function d() {
      try {
        const r = JSON.parse(Te.getItem("weiheng.local.v2") || "{}"), v = { format: "weiheng-profile-food-records-v1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), profile: r.profile || null, records: (Array.isArray(r.records) ? r.records : []).map(($) => ({ date: $.date, entries: $.entries })), scope: "仅当前使用空间的档案及食物记录；不含备注、照片、附件和聊天" }, c = URL.createObjectURL(new Blob([JSON.stringify(v, null, 2)], { type: "application/json" })), m = document.createElement("a");
        m.href = c, m.download = "维衡-当前档案与食物记录.json", m.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
      } catch {
        u.value = "导出失败，请检查当前浏览器存储权限。";
      }
    }
    async function i() {
      if (!n.value) {
        n.value = !0, u.value = "";
        try {
          await ra(), window.location.reload();
        } catch {
          u.value = "清理未完成，部分数据可能已清除。请检查浏览器存储权限，关闭其他旧页面后重试。", n.value = !1;
        }
      }
    }
    return (r, v) => (l(), a(F, null, [
      e("div", bp, [
        v[6] || (v[6] = e("div", null, [
          e("h1", null, "关于维衡 AI"),
          e("p", null, "维衡 AI：面向全年龄段的饮食记录与营养分析工具，帮助用户计算能量、宏量营养素、维生素和矿物质摄入，了解饮食结构，并安排下一餐。")
        ], -1)),
        e("span", pp, [
          v[5] || (v[5] = e("span", { class: "vb-status-dot" }, null, -1)),
          R(s(b(xe) ? "账号保存 · AI 按需联网" : "游客本地保存 · AI 按需联网"), 1)
        ])
      ]),
      e("section", fp, [
        v[7] || (v[7] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-project-heading" }, "从食物证据到日常建议")
          ])
        ], -1)),
        M(Hb, {
          embedded: "",
          onNavigate: v[0] || (v[0] = (c) => r.$emit("navigate", c))
        })
      ]),
      M(np),
      M(mp, {
        onNavigate: v[1] || (v[1] = (c) => r.$emit("navigate", c))
      }),
      e("section", gp, [
        v[8] || (v[8] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-safety-heading" }, "使用边界与隐私")
          ])
        ], -1)),
        M(Sb, {
          flags: t.flags,
          embedded: ""
        }, null, 8, ["flags"]),
        v[9] || (v[9] = e("p", { class: "vb-section-note" }, "系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。", -1))
      ]),
      e("section", yp, [
        e("div", null, [
          v[10] || (v[10] = e("h2", { id: "about-reset-heading" }, "导出、清除缓存与数据", -1)),
          e("p", null, "导出当前空间的档案与食物记录，不包含备注、照片、附件和聊天。" + s(b(xe) ? b(jn) : b(xn)), 1),
          e("button", {
            class: "vb-text-button",
            onClick: d
          }, "导出档案与食物记录（JSON）"),
          v[11] || (v[11] = e("p", { class: "vb-section-note" }, "重置会删除当前使用空间的档案、记录、草稿、聊天、照片、报告及设置。已登录时同时清除当前账号服务端数据；共用同一游客空间的使用者都会受影响，其他账号空间不清除。", -1)),
          u.value ? (l(), a("p", hp, s(u.value), 1)) : k("", !0)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet vb-reset-button",
          onClick: v[2] || (v[2] = (c) => o.value = !0)
        }, "清空数据并重置")
      ]),
      o.value ? (l(), be(lt, {
        key: 0,
        title: b(xe) ? "确认清空当前账号数据？" : "确认清空当前游客数据？",
        onClose: v[4] || (v[4] = (c) => !n.value && (o.value = !1))
      }, {
        default: nt(() => [
          e("p", null, "身体档案、饮食记录、草稿、聊天、照片与附件、AI 报告及偏好设置都会被删除，无法撤销。" + s(b(xe) ? "同时会删除此账号保存在本地网站服务端的档案、饮食记录、草稿、膳食方案、文字对话与照片。" : "") + "重置后需要重新建立档案。", 1),
          v[12] || (v[12] = e("p", null, "仅清理当前浏览器当前使用空间；共用同一访客空间的使用者都会受影响。其他账号空间不清除，同一空间的其他页面也会刷新。", -1)),
          u.value ? (l(), a("p", kp, s(u.value), 1)) : k("", !0),
          e("div", wp, [
            e("button", {
              class: "vb-button vb-button-quiet",
              disabled: n.value,
              onClick: v[3] || (v[3] = (c) => o.value = !1)
            }, "取消", 8, $p),
            e("button", {
              class: "vb-button vb-button-primary",
              disabled: n.value,
              onClick: i
            }, s(n.value ? "正在清理…" : "确认清空并重置"), 9, _p)
          ])
        ]),
        _: 1
      }, 8, ["title"])) : k("", !0)
    ], 64));
  }
}), Ap = {
  key: 0,
  class: "vb-glass vb-wechat-recharge",
  "aria-labelledby": "wechat-recharge-title"
}, Sp = {
  key: 0,
  class: "vb-demo-banner",
  role: "status"
}, Ip = { id: "wechat-recharge-title" }, Ep = { key: 1 }, xp = { key: 2 }, jp = ["disabled"], Up = ["value"], Dp = ["disabled"], Np = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Tp = {
  key: 4,
  "aria-live": "polite"
}, Pp = {
  key: 0,
  class: "vb-demo-banner"
}, Rp = { key: 1 }, Op = { key: 2 }, Mp = ["disabled"], zp = ["disabled"], Fp = ["src"], Lp = ["disabled"], zt = "演示支付·本地模拟·不真实扣款", Bp = {
  __name: "WechatCreditRecharge",
  props: { guest: Boolean },
  emits: ["credited", "availability", "mode"],
  setup(t, { emit: o }) {
    const n = o, u = U(!1), d = U([]), i = U(""), r = U(null), v = U(!1), c = U(!1), m = U("");
    let $ = 0, P = !0;
    async function y(L = "", G) {
      const J = await fetch("/api/membership/recharge" + L, { cache: "no-store", ...G ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(G) } : {} }), le = await J.json();
      if (!J.ok) throw Error(le.error || "微信扫码服务暂不可用。");
      return le;
    }
    const g = (L) => new Date(L).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), p = () => ["creating", "pending"].includes(r.value?.status);
    function w() {
      clearTimeout($), !u.value && P && p() && ($ = setTimeout(_, 2500));
    }
    async function _() {
      if (!r.value?.id || c.value || v.value) return;
      const L = r.value.id;
      c.value = !0;
      try {
        const G = await y("/" + L);
        if (!P || r.value?.id !== L) return;
        m.value = "", r.value = { ...r.value, ...G }, G.status === "paid" && n("credited");
      } catch {
        P && r.value?.id === L && (m.value = "暂时无法确认到账状态，请重试查询。");
      } finally {
        c.value = !1, w();
      }
    }
    async function A() {
      if (!(v.value || !i.value)) {
        v.value = !0, m.value = "", clearTimeout($);
        try {
          r.value = await y("", { packageId: i.value }), r.value.status === "paid" && n("credited"), w();
        } catch (L) {
          m.value = L.message;
        } finally {
          v.value = !1;
        }
      }
    }
    async function j() {
      if (!(v.value || !r.value?.id)) {
        v.value = !0, m.value = "";
        try {
          r.value = { ...r.value, ...await y("/" + r.value.id + "/simulate", {}) }, n("credited");
        } catch (L) {
          m.value = L.message;
        } finally {
          v.value = !1;
        }
      }
    }
    return st(async () => {
      try {
        const L = await y();
        if (!P) return;
        d.value = L.packages, u.value = L.demo === !0, n("mode", u.value ? "demo" : "production"), n("availability", !!L.available);
      } catch {
      }
    }), He(() => {
      P = !1, clearTimeout($);
    }), (L, G) => !t.guest && d.value.length ? (l(), a("section", Ap, [
      u.value ? (l(), a("p", Sp, s(zt))) : k("", !0),
      e("h2", Ip, s(u.value ? "演示开通会员" : "微信扫码开通会员"), 1),
      u.value ? (l(), a("p", Ep, s(zt) + "。下单后可点击本地模拟确认，验证回调、到账和升档。")) : (l(), a("p", xp, "微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。")),
      e("form", {
        onSubmit: tt(A, ["prevent"])
      }, [
        e("label", null, [
          G[2] || (G[2] = R("选择会员档位 ", -1)),
          oe(e("select", {
            "onUpdate:modelValue": G[0] || (G[0] = (J) => i.value = J),
            required: "",
            disabled: v.value
          }, [
            G[1] || (G[1] = e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1)),
            (l(!0), a(F, null, q(d.value, (J) => (l(), a("option", {
              key: J.id,
              value: J.id
            }, s(J.label) + " · " + s(b(qt)(J.fen)), 9, Up))), 128))
          ], 8, jp), [
            [Oe, i.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: v.value || !i.value
        }, s(u.value ? "创建演示订单" : "生成微信付款码"), 9, Dp)
      ], 32),
      m.value ? (l(), a("p", Np, s(m.value), 1)) : k("", !0),
      r.value ? (l(), a("div", Tp, [
        u.value ? (l(), a("p", Pp, s(zt) + " · " + s(r.value.status === "paid" ? "演示已完成" : "演示订单"), 1)) : k("", !0),
        r.value.status === "paid" && r.value.startsAt ? (l(), a("p", Rp, s(u.value ? "演示回调已验证，会员时段为" : "已支付，会员时段为") + " " + s(g(r.value.startsAt)) + " 至 " + s(g(r.value.endsAt)) + "（北京时间）。", 1)) : r.value.status === "closed" ? (l(), a("p", Op, "该付款单已关闭，可以重新生成。")) : r.value.status === "expired" ? (l(), a(F, { key: 3 }, [
          G[3] || (G[3] = e("p", null, "付款码已过期。如果刚付过款，请先查询支付状态。", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: v.value || c.value,
            onClick: _
          }, "查询支付状态", 8, Mp)
        ], 64)) : p() && u.value ? (l(), a(F, { key: 4 }, [
          e("p", null, s(zt) + " · 展示金额 " + s(b(qt)(r.value.fen)) + "。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: v.value,
            onClick: j
          }, "本地模拟确认 · 不真实扣款", 8, zp)
        ], 64)) : p() ? (l(), a(F, { key: 5 }, [
          e("p", null, "请用微信扫一扫，确认金额 " + s(b(qt)(r.value.fen)) + "。支付确认后会显示会员有效期。", 1),
          r.value.qr ? (l(), a("img", {
            key: 0,
            src: r.value.qr,
            width: "240",
            height: "240",
            alt: "微信官方扫码付款码"
          }, null, 8, Fp)) : k("", !0),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: v.value || c.value,
            onClick: _
          }, "刷新支付状态", 8, Lp)
        ], 64)) : k("", !0)
      ])) : k("", !0)
    ])) : k("", !0);
  }
}, Vp = /* @__PURE__ */ Ye(Bp, [["__scopeId", "data-v-bee6df36"]]), qp = { class: "vb-membership-page" }, Gp = { class: "vb-section-heading" }, Jp = {
  key: 0,
  class: "vb-eyebrow"
}, Hp = ["disabled"], Wp = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Kp = {
  key: 1,
  role: "status"
}, Yp = {
  key: 2,
  class: "vb-glass vb-membership-current",
  "aria-label": "当前积分"
}, Xp = { class: "vb-credit-balance" }, Qp = { key: 0 }, Zp = { key: 0 }, ef = ["disabled"], tf = { key: 1 }, nf = { key: 0 }, lf = { key: 1 }, af = {
  key: 3,
  class: "vb-data-note"
}, sf = {
  key: 4,
  class: "vb-data-note"
}, of = {
  key: 5,
  class: "vb-data-note"
}, rf = ["disabled"], uf = { class: "vb-data-note" }, df = {
  class: "vb-membership-grid",
  role: "radiogroup",
  "aria-label": "选择会员档位"
}, cf = ["id", "value", "checked", "onChange"], vf = ["for"], mf = { key: 0 }, bf = { key: 0 }, pf = {
  key: 2,
  class: "vb-pill"
}, ff = ["disabled", "onClick"], gf = {
  key: 6,
  class: "vb-data-note"
}, yf = {
  key: 8,
  class: "vb-glass vb-credit-spending",
  "aria-label": "累计积分消耗"
}, hf = {
  key: 9,
  class: "vb-glass vb-credit-history",
  "aria-labelledby": "credit-history-title"
}, kf = { class: "vb-data-note" }, wf = {
  key: 0,
  class: "vb-credit-table"
}, $f = { key: 1 }, _f = {
  __name: "MembershipPage",
  setup(t) {
    const o = U(null), n = U(!1), u = U(""), d = U(""), i = U(!1), r = U("production"), v = U(""), c = H(() => v.value || o.value?.tier || "basic"), m = H(() => Pe.value?.balance), $ = (A) => new Date(A).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), P = (A) => Number(A).toLocaleString("zh-CN");
    async function y(A) {
      n.value = !0, u.value = "", d.value = "";
      try {
        o.value = await A();
      } catch (j) {
        u.value = j.message || "积分信息暂不可用。";
      } finally {
        n.value = !1;
      }
    }
    const g = () => y(() => Nn(!0));
    function p() {
      return y(async () => {
        const A = await un("/claim");
        return d.value = A.ok ? "今日积分已到账。" : A.reason === "already" ? "今日积分已领取。" : "当前档位按月发放积分。", A;
      });
    }
    function w() {
      return y(async () => {
        const A = await un("/judge-demo");
        return d.value = A.ok ? "评委演示积分已到账。" : "本月评委演示积分已领取。", A;
      });
    }
    const _ = (A) => y(() => un("/demo-tier", { tier: A }));
    return st(g), (A, j) => (l(), a("section", qp, [
      e("header", Gp, [
        e("div", null, [
          i.value ? k("", !0) : (l(), a("p", Jp, "微信支付暂未开放")),
          j[2] || (j[2] = e("h1", null, "会员与积分", -1)),
          j[3] || (j[3] = e("p", null, "记录、查看、编辑和食物浏览永久免费。已到账积分可累计。", -1))
        ]),
        e("button", {
          class: "vb-button vb-button-soft",
          disabled: n.value,
          onClick: g
        }, "刷新积分", 8, Hp)
      ]),
      u.value ? (l(), a("p", Wp, s(u.value), 1)) : k("", !0),
      d.value ? (l(), a("p", Kp, s(d.value), 1)) : k("", !0),
      o.value ? (l(), a("section", Yp, [
        e("div", null, [
          e("p", null, s(o.value.label) + " · 当前积分", 1),
          e("strong", Xp, s(P(m.value ?? o.value.balance)), 1),
          j[4] || (j[4] = e("span", null, " 分", -1)),
          o.value.guest ? (l(), a("p", Qp, "游客积分绑定当前浏览器，登录账号可以长期保留账号积分。")) : k("", !0)
        ]),
        o.value.dailyClaim ? (l(), a("div", Zp, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: n.value || !o.value.todayClaimable,
            onClick: p
          }, s(o.value.todayClaimable ? "领取今日积分" : "明日可领"), 9, ef),
          e("p", null, "每天可领 " + s(o.value.dailyClaim) + " 分，按北京时间计算。当天未领不补发。", 1)
        ])) : (l(), a("div", tf, [
          e("p", null, "每月自动发放 " + s(P(o.value.monthlyGrant)) + " 分", 1),
          !o.value.membershipEndsAt || o.value.nextGrantAt < o.value.membershipEndsAt ? (l(), a("small", nf, "下次发放 " + s($(o.value.nextGrantAt)) + "（北京时间）", 1)) : k("", !0),
          o.value.membershipEndsAt ? (l(), a("p", lf, "当前会员有效至 " + s($(o.value.membershipEndsAt)) + "（北京时间）", 1)) : k("", !0)
        ]))
      ])) : k("", !0),
      o.value ? (l(), a("p", af, "调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。")) : k("", !0),
      o.value?.tier === "basic" ? (l(), a("div", sf, [
        e("p", null, "每日可领 " + s(b(Vt)) + " 分，可用于 " + s(Math.floor(b(Vt) / b(Qe).chat)) + " 次文字问答 或 " + s(Math.floor(b(Vt) / b(Qe).photo)) + " 次照片识别；膳食方案需累计积分或升级。" + s(o.value.todayClaimable ? "今日可领取。" : "今日已领取。"), 1),
        e("p", null, [
          j[5] || (j[5] = R("当前余额可负担 ", -1)),
          (l(!0), a(F, null, q(b(Qe), (L, G) => (l(), a("span", {
            key: G,
            class: "vb-credit-price"
          }, s(Math.floor((m.value ?? o.value.balance) / L)) + " 次" + s(b(Ct)[G]), 1))), 128)),
          j[6] || (j[6] = R("，以上次数共享同一余额。", -1))
        ])
      ])) : k("", !0),
      o.value?.judgeDemo ? (l(), a("p", of, [
        e("span", null, "评委演示积分 · 每月可领 " + s(P(o.value.judgeDemo.amount)) + " 分，按北京时间计算，免费领取。", 1),
        j[7] || (j[7] = R()),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: n.value || !o.value.judgeDemo.claimable,
          onClick: w
        }, s(o.value.judgeDemo.claimable ? "领取评委演示积分" : "本月已领"), 9, rf)
      ])) : k("", !0),
      e("p", uf, [
        (l(!0), a(F, null, q(b(Qe), (L, G) => (l(), a("span", {
          key: G,
          class: "vb-credit-price"
        }, s(b(Ct)[G]) + " " + s(L) + " 分/次", 1))), 128))
      ]),
      e("div", df, [
        (l(!0), a(F, null, q(b(gl), (L, G) => (l(), a("article", {
          key: G,
          class: _e(["vb-glass vb-tier-card", { "is-selected": c.value === G }])
        }, [
          e("input", {
            id: "membership-tier-" + G,
            class: "vb-tier-radio",
            type: "radio",
            name: "membership-tier",
            value: G,
            checked: c.value === G,
            onChange: (J) => v.value = G
          }, null, 40, cf),
          e("h2", null, [
            e("label", {
              for: "membership-tier-" + G
            }, s(L.label), 9, vf)
          ]),
          L.dailyClaim ? (l(), a("p", mf, [
            j[8] || (j[8] = e("strong", null, "免费", -1)),
            R(" · 每日领取 " + s(L.dailyClaim) + " 分", 1)
          ])) : (l(), a(F, { key: 1 }, [
            (l(!0), a(F, null, q(b(fa).filter((J) => J.tier === G), (J) => (l(), a("p", {
              key: J.id
            }, [
              e("strong", null, s(b(qt)(J.fen)), 1),
              R(" / " + s(J.period === "year" ? "年" : "月") + " ", 1),
              J.period === "year" ? (l(), a("span", bf, " · 年付 " + s(b(yl) / 10) + " 折", 1)) : k("", !0)
            ]))), 128)),
            e("p", null, "每月 " + s(P(L.monthlyGrant)) + " 积分", 1),
            e("ul", null, [
              (l(!0), a(F, null, q(b(Qe), (J, le) => (l(), a("li", { key: le }, "约 " + s(P(Math.floor(L.monthlyGrant / J))) + " 次" + s(b(Ct)[le]), 1))), 128))
            ])
          ], 64)),
          o.value?.tier === G ? (l(), a("span", pf, "当前档位")) : o.value?.role === "judge" ? (l(), a("button", {
            key: 3,
            class: "vb-button vb-button-soft",
            disabled: n.value,
            onClick: (J) => {
              v.value = G, _(G);
            }
          }, "切换演示档位", 8, ff)) : k("", !0)
        ], 2))), 128))
      ]),
      j[13] || (j[13] = e("p", { class: "vb-data-note" }, "约当次数按单价换算，实际以消耗为准。", -1)),
      i.value && o.value?.guest ? (l(), a("p", gf, s(r.value === "demo" ? "演示支付·本地模拟·不真实扣款。登录后可体验。" : "登录后可扫码开通会员。"), 1)) : k("", !0),
      o.value ? (l(), be(Vp, {
        key: 7,
        guest: o.value.guest,
        onAvailability: j[0] || (j[0] = (L) => i.value = L),
        onMode: j[1] || (j[1] = (L) => r.value = L),
        onCredited: g
      }, null, 8, ["guest"])) : k("", !0),
      o.value ? (l(), a("section", yf, [
        j[9] || (j[9] = e("h2", null, "累计已消耗积分", -1)),
        j[10] || (j[10] = e("p", { class: "vb-data-note" }, "按全部流水汇总，扣除调用失败退回。", -1)),
        e("div", null, [
          (l(), a(F, null, q(["chat", "photo", "plan"], (L) => e("p", { key: L }, [
            R(s(b(Ct)[L]), 1),
            e("strong", null, s(P(o.value.spending?.[L] ?? 0)) + " 分", 1)
          ])), 64))
        ])
      ])) : k("", !0),
      o.value ? (l(), a("section", hf, [
        j[12] || (j[12] = e("h2", { id: "credit-history-title" }, "积分流水", -1)),
        e("p", kf, "最近 " + s(o.value.ledger.length) + " 条 · 北京时间", 1),
        o.value.ledger.length ? (l(), a("div", wf, [
          e("table", null, [
            j[11] || (j[11] = e("thead", null, [
              e("tr", null, [
                e("th", null, "时间"),
                e("th", null, "事由"),
                e("th", null, "变动"),
                e("th", null, "余额")
              ])
            ], -1)),
            e("tbody", null, [
              (l(!0), a(F, null, q(o.value.ledger, (L) => (l(), a("tr", {
                key: L.id
              }, [
                e("td", null, s($(L.at)), 1),
                e("td", null, s(b(ga)[L.reason] || L.reason), 1),
                e("td", {
                  class: _e({ "vb-credit-plus": L.delta > 0 })
                }, s(L.delta > 0 ? "+" : "") + s(P(L.delta)), 3),
                e("td", null, s(P(L.balanceAfter)), 1)
              ]))), 128))
            ])
          ])
        ])) : (l(), a("p", $f, "暂无积分流水。"))
      ])) : k("", !0)
    ]));
  }
}, Cf = /* @__PURE__ */ Ye(_f, [["__scopeId", "data-v-ed0cb394"]]), Af = ["data-theme"], Sf = ["inert"], If = { class: "vb-main" }, Ef = {
  key: 0,
  class: "vb-topbar"
}, xf = { class: "vb-breadcrumb" }, jf = { class: "vb-topbar-actions" }, Uf = { class: "vb-local-chip" }, Df = ["aria-label"], Nf = {
  key: 0,
  class: "vb-storage-error",
  role: "alert"
}, Tf = {
  key: 9,
  role: "alert"
}, Pf = {
  key: 2,
  class: "vb-footer"
}, Rf = { class: "vb-reset-actions" }, Of = {
  key: 5,
  class: "vb-toast",
  role: "status"
}, Mf = {
  __name: "App",
  props: {
    initialPage: String,
    initialEditor: Boolean
  },
  setup(t) {
    const o = Ll(() => import("./BackendPage-DyIBdI7H.js")), { state: n, theme: u, nutrition: d, records: i, storageError: r, updateProfile: v, saveRecord: c, clearDraftAfterSave: m, addToDraft: $, addPlanToDraft: P, toggleHabit: y } = Dn(), { toggleTheme: g } = Yl(u), { reports: p, reportStorageError: w, loadReports: _, latestReport: A, isStale: j, generateReport: L } = Pn();
    _();
    const G = t, J = H(() => n.flags.includes("孕期或哺乳期") ? { ...n.profile, physiologicalStage: "special" } : n.profile || {}), le = { overview: "/", dietAssistant: "/chat", diary: "/diary", mealplan: "/plan", assessment: "/analysis", food: "/foods", profile: "/profile", about: "/about", membership: "/membership", backend: "/backend" }, z = U(location.pathname === "/" ? G.initialPage ?? X() : X()), K = U(G.initialEditor), ge = U(!1), ue = U(!1), fe = U(null), Z = U(null), Se = U(null), ve = U(Ue()), pe = U(!1), Ce = U([]), je = H(() => Ce.value.length > 0), te = H(() => ({ overview: ["查看已记录摄入与能量需求。", "未记录日期不会按零摄入计算。"], diary: ["选择照片后核对食物与克数。", "保存记录后才会计入当天汇总。"], food: ["搜索具体品种并核对生熟状态。", "营养数据按每100克可食部展示。"], mealplan: ["方案只是待确认建议。", "核对份量与价格后再加入草稿。"], dietAssistant: ["提问前可选择是否联网。", "照片识别与 AI 估算都需要核对。"], assessment: ["比较前先确认记录覆盖范围。"], profile: ["在这里调整自动分析和照片识别。"], about: ["查看数据依据、安全与隐私说明。"] })[z.value] || []);
    function S({ label: Y, restore: O }) {
      Ce.value = [...Ce.value.slice(-9), { label: Y, restore: O }], clearTimeout(B), fe.value = { message: Y + "，可撤销", undo: h }, B = setTimeout(() => fe.value = null, 7e3);
    }
    function h() {
      const Y = Ce.value.at(-1);
      Y && (Ce.value = Ce.value.slice(0, -1), Y.restore(), fe.value = null);
    }
    qn("pushUndo", S);
    const f = U(""), N = U(""), T = U(""), ne = H(() => p.value.find((Y) => Y.id === N.value) || A(f.value)), se = H(() => n.records.find((Y) => Y.date === f.value)), ce = { overview: "概览", dietAssistant: "维衡 AI 助手", assessment: "营养分析", mealplan: "膳食方案", diary: "饮食记录", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, he = H(() => xe.value ? Lt.value === "error" ? "账号同步暂不可用 · 本机副本保留" : Lt.value === "syncing" || Lt.value === "pending" ? "账号数据同步中…" : "邮箱账号 · 服务器保存" : "游客本地保存 · AI 按需联网");
    let B, E = 0;
    function I(Y, O = null) {
      O && S({ label: Y, restore: O }), clearTimeout(B), fe.value = { message: Y, undo: O ? h : null }, B = setTimeout(() => fe.value = null, 7e3);
    }
    function X() {
      return /^\/backend(?:\/|$)/.test(location.pathname) ? "backend" : Object.entries(le).find(([, Y]) => Y === location.pathname.replace(/\/$/, "") || Y === location.pathname)?.[0] || "overview";
    }
    function ae() {
      Ve(() => {
        Z.value?.focus({ preventScroll: !0 });
        let Y = "";
        try {
          Y = decodeURIComponent(location.hash.slice(1));
        } catch {
        }
        Y ? document.getElementById(Y)?.scrollIntoView({ block: "start" }) : window.scrollTo({ top: 0, behavior: "auto" });
      });
    }
    function re(Y, O = "") {
      if (!Object.hasOwn(le, Y) || Y === "backend" && xe.value?.role !== "judge") return;
      z.value = Y;
      const ee = le[Y] + (typeof O == "string" && /^[a-z0-9-]+$/i.test(O) ? "#" + O : "");
      location.pathname + location.search + location.hash !== ee && history.pushState(null, "", ee), ae();
    }
    function it() {
      K.value = !1, ge.value = !0;
    }
    function xt() {
      ge.value = !1;
    }
    function vt(Y) {
      ue.value = !1, re("about"), Ve(() => document.getElementById(Y)?.scrollIntoView({ block: "start" }));
    }
    function rt(Y) {
      const O = v(Y);
      if (O) {
        I(O);
        return;
      }
      K.value = !1, re("overview"), I(xe.value ? "身体档案已保存，账号同步状态可在账号面板查看" : "身体档案已保存到当前浏览器");
    }
    async function mt(Y, O = !1) {
      const ee = ++E;
      T.value = "", f.value = Y.date, N.value = "";
      try {
        const Le = L(Y, J.value, { force: O });
        await Ve();
        const Tt = await Le;
        ee === E && f.value === Y.date && (N.value = Tt?.id || "");
      } catch (Le) {
        ee === E && (T.value = Le.message || "分析暂时不可用，请重试。");
      }
    }
    function ht(Y) {
      if (!pe.value) {
        pe.value = !0;
        try {
          const O = c(Y);
          if (!O.ok) {
            I(O.error);
            return;
          }
          Bn(Ae(), "record", { recordDate: O.record.date }), ve.value = O.record.date, m(O.record.date, O.record), I("饮食记录已保存，正在生成 AI 分析"), mt(O.record);
        } finally {
          pe.value = !1;
        }
      }
    }
    function bt(Y, O) {
      f.value = Y, N.value = O || "", T.value = "";
    }
    function qe(Y) {
      Je(Y) && Y <= Ue() && (ve.value = Y), f.value = "", re("diary");
    }
    function Fe(Y = f.value) {
      const O = n.records.find((ee) => ee.date === Y);
      O && mt(O, !0);
    }
    function nn(Y) {
      if (!Je(Y.date) || Y.date > Ue() || Number(Y.grams) < 0.1 || Number(Y.grams) > 5e3) {
        I("请核对日期与食用克数。");
        return;
      }
      const O = $(Y);
      ve.value = Y.date, Se.value = null, re("diary"), I(O ? "已加入“本次选择”，核对后保存这一天。" : "已加入当前页面，但本地存储失败，请保留此页。");
    }
    async function pt(Y) {
      const O = Ae();
      try {
        if (await We(Y.items.map((Le) => Le.foodId)), O !== Ae()) return;
      } catch (Le) {
        Y.onResult?.({ ok: !1, error: Le.message }), I(Le.message);
        return;
      }
      const ee = P(Y);
      if (Y.onResult?.(ee), !ee.ok) {
        I(ee.error);
        return;
      }
      ve.value = Y.date, re("diary"), I(ee.duplicate ? "该方案已加入草稿，不会重复添加。" : "已加入本次选择；实际吃过后核对份量并保存当天记录。");
    }
    function Me(Y) {
      const O = n.records.find((ee) => ee.date === Y);
      O && (n.records = n.records.filter((ee) => ee.date !== Y), I("这条饮食记录已删除，报告快照仍保留。", () => {
        c(O), fe.value = null;
      }));
    }
    function jt(Y) {
      const O = Y.target?.closest?.("input,textarea,[contenteditable]"), ee = Y.ctrlKey || Y.metaKey;
      ee && Y.key.toLowerCase() === "k" ? (Y.preventDefault(), re("food"), Ve(() => document.querySelector('[aria-label="食物查询关键词"]')?.focus())) : ee && Y.key.toLowerCase() === "s" && z.value === "diary" ? (Y.preventDefault(), document.querySelector(".vb-save-record:not(:disabled)")?.click()) : ee && Y.key.toLowerCase() === "z" && !O && je.value ? (Y.preventDefault(), h()) : Y.key === "?" && !ee && !O && (Y.preventDefault(), ue.value = !0);
    }
    function Ut() {
      z.value = X(), ae();
    }
    function Dt() {
      f.value = "", Se.value = null, fe.value = null, re("membership");
    }
    qn("openMembership", Dt);
    function Nt() {
      I("积分不足，可前往会员页查看可领取的积分。"), fe.value.credits = !0;
    }
    const kt = () => {
      Nn().catch(() => {
      });
    };
    return st(() => {
      X() !== z.value && history.replaceState(null, "", le[z.value] || "/"), ae(), kt(), window.addEventListener("focus", kt), window.addEventListener("weiheng-credits-exhausted", Nt), window.addEventListener("keydown", jt), window.addEventListener("popstate", Ut);
    }), He(() => {
      clearTimeout(B), window.removeEventListener("focus", kt), window.removeEventListener("weiheng-credits-exhausted", Nt), window.removeEventListener("keydown", jt), window.removeEventListener("popstate", Ut);
    }), (Y, O) => (l(), a("div", {
      class: _e(["vb-app", { "is-diary": z.value === "diary", "is-chat": z.value === "dietAssistant", "is-admin": z.value === "backend" }]),
      "data-theme": b(u)
    }, [
      e("div", {
        inert: ge.value || K.value || Se.value || f.value || ue.value || void 0
      }, [
        z.value !== "backend" ? (l(), be(Xl, {
          key: 0,
          active: z.value,
          onNavigate: re,
          onHelp: O[0] || (O[0] = (ee) => ue.value = !0)
        }, null, 8, ["active"])) : k("", !0),
        e("div", If, [
          z.value !== "backend" ? (l(), a("header", Ef, [
            e("span", xf, [
              O[25] || (O[25] = e("span", null, "营养工作台", -1)),
              O[26] || (O[26] = e("i", null, "/", -1)),
              R(s(ce[z.value]), 1)
            ]),
            e("div", jf, [
              e("span", Uf, [
                O[27] || (O[27] = e("i", { class: "vb-status-dot" }, null, -1)),
                R(s(he.value), 1)
              ]),
              e("button", {
                class: "vb-account-trigger",
                "aria-label": "使用帮助",
                onClick: O[1] || (O[1] = (ee) => ue.value = !0)
              }, "帮助"),
              e("button", {
                class: "vb-account-trigger",
                onClick: O[2] || (O[2] = (ee) => re("membership"))
              }, "会员"),
              b(xe)?.role === "judge" ? (l(), a("button", {
                key: 0,
                class: "vb-account-trigger",
                onClick: O[3] || (O[3] = (ee) => re("backend"))
              }, "后端管理")) : k("", !0),
              e("button", {
                class: "vb-account-trigger vb-topbar-account",
                onClick: it
              }, s(b(xe) ? "账号" : "登录"), 1),
              e("button", {
                class: "vb-theme-button",
                "aria-label": b(u) === "light" ? "切换至深色模式" : "切换至浅色模式",
                onClick: O[4] || (O[4] = (...ee) => b(g) && b(g)(...ee))
              }, [
                M(V, {
                  name: b(u) === "light" ? "moon" : "sun",
                  size: 19
                }, null, 8, ["name"])
              ], 8, Df),
              e("button", {
                class: "vb-avatar",
                "aria-label": "查看个人档案",
                onClick: O[5] || (O[5] = (ee) => re("profile"))
              }, [
                M(V, {
                  name: "person",
                  size: 18
                })
              ])
            ])
          ])) : k("", !0),
          e("main", {
            ref_key: "content",
            ref: Z,
            class: "vb-content",
            tabindex: "-1"
          }, [
            b(r) || b(w) ? (l(), a("p", Nf, s(b(r) || b(w)), 1)) : k("", !0),
            (l(), a(F, { key: 1 }, [
              oe(M(_r, {
                active: z.value === "dietAssistant",
                records: b(n).records,
                targets: b(d),
                profile: J.value,
                "initial-date": ve.value
              }, null, 8, ["active", "records", "targets", "profile", "initial-date"]), [
                [Fl, z.value === "dietAssistant"]
              ]),
              z.value === "overview" ? (l(), be(Ql, {
                key: 0,
                profile: J.value,
                nutrition: b(d),
                "record-count": b(i).length,
                records: b(i),
                reports: b(p),
                onEdit: O[6] || (O[6] = (ee) => K.value = !0),
                onNavigate: re
              }, null, 8, ["profile", "nutrition", "record-count", "records", "reports"])) : k("", !0),
              z.value === "assessment" ? (l(), be(pu, {
                key: 1,
                records: b(i),
                habits: b(n).habits,
                flags: b(n).flags,
                reports: b(p),
                profile: J.value,
                onNavigate: re,
                onToggleHabit: b(y),
                onOpenReport: bt,
                onRetryReport: Fe,
                onRecordDate: qe
              }, null, 8, ["records", "habits", "flags", "reports", "profile", "onToggleHabit"])) : z.value === "diary" ? (l(), be(gc, {
                key: 2,
                records: b(i),
                reports: b(p),
                profile: J.value,
                nutrition: b(d),
                "initial-date": ve.value,
                saving: pe.value,
                onSave: ht,
                onRemove: Me,
                onAnalysis: bt,
                onBrowse: O[7] || (O[7] = (ee) => re("food")),
                onDetail: O[8] || (O[8] = (ee) => Se.value = b(de)[ee])
              }, null, 8, ["records", "reports", "profile", "nutrition", "initial-date", "saving"])) : z.value === "food" ? (l(), be(Cv, {
                key: 3,
                onDetail: O[9] || (O[9] = (ee) => Se.value = b(de)[ee])
              })) : z.value === "mealplan" ? (l(), be(sb, {
                key: 4,
                nutrition: b(d),
                preferences: b(n).preferences,
                flags: b(n).flags,
                profile: J.value,
                records: b(n).records,
                onNavigate: re,
                onAddPlan: pt
              }, null, 8, ["nutrition", "preferences", "flags", "profile", "records"])) : z.value === "profile" ? (l(), be(kb, {
                key: 5,
                profile: J.value,
                nutrition: b(d),
                flags: b(n).flags,
                "onUpdate:flags": O[10] || (O[10] = (ee) => b(n).flags = ee),
                preferences: b(n).preferences,
                "onUpdate:preferences": O[11] || (O[11] = (ee) => b(n).preferences = ee),
                onEdit: O[12] || (O[12] = (ee) => K.value = !0)
              }, null, 8, ["profile", "nutrition", "flags", "preferences"])) : z.value === "about" ? (l(), be(Cp, {
                key: 6,
                flags: b(n).flags,
                onNavigate: re
              }, null, 8, ["flags"])) : z.value === "backend" && b(xe)?.role === "judge" ? (l(), be(b(o), {
                key: 7,
                onExit: O[13] || (O[13] = (ee) => re("overview")),
                onNavigate: re
              })) : z.value === "membership" ? (l(), be(Cf, { key: 8 })) : z.value === "backend" ? (l(), a("section", Tf, [...O[28] || (O[28] = [
                e("h1", null, "404", -1),
                e("p", null, "页面不存在。", -1)
              ])])) : k("", !0)
            ], 64)),
            z.value !== "backend" ? (l(), a("footer", Pf, [
              M(V, {
                name: "leaf",
                size: 14
              }),
              O[29] || (O[29] = R("维衡 AI · 把健康，放进每一餐", -1)),
              O[30] || (O[30] = e("span", null, "营养信息仅供一般参考 · © 2026 维衡 AI 版权所有", -1))
            ])) : k("", !0)
          ], 512)
        ])
      ], 8, Sf),
      K.value ? (l(), be(ss, {
        key: 0,
        profile: b(n).profile,
        onComplete: rt,
        onClose: O[14] || (O[14] = (ee) => K.value = !1),
        onLogin: it
      }, null, 8, ["profile"])) : k("", !0),
      ge.value ? (l(), be(Zl, {
        key: 1,
        onClose: xt
      })) : k("", !0),
      Se.value ? (l(), be(Xs, {
        key: 2,
        "food-id": Se.value.key,
        onClose: O[15] || (O[15] = (ee) => Se.value = null),
        onAdd: nn
      }, null, 8, ["food-id"])) : k("", !0),
      f.value ? (l(), be(No, {
        key: 3,
        report: ne.value,
        record: se.value,
        stale: ne.value ? b(j)(ne.value, se.value, J.value) : !1,
        error: T.value,
        date: f.value,
        onRecord: O[16] || (O[16] = (ee) => qe(f.value)),
        onClose: O[17] || (O[17] = (ee) => {
          f.value = "", N.value = "";
        }),
        onRetry: O[18] || (O[18] = (ee) => Fe())
      }, null, 8, ["report", "record", "stale", "error", "date"])) : k("", !0),
      ue.value ? (l(), be(lt, {
        key: 4,
        title: "使用帮助",
        onClose: O[22] || (O[22] = (ee) => ue.value = !1)
      }, {
        default: nt(() => [
          e("p", null, "当前页面：" + s(ce[z.value]), 1),
          e("ul", null, [
            (l(!0), a(F, null, q(te.value, (ee) => (l(), a("li", { key: ee }, s(ee), 1))), 128))
          ]),
          O[31] || (O[31] = e("h3", null, "快捷键", -1)),
          O[32] || (O[32] = e("ul", null, [
            e("li", null, "Ctrl/Cmd+K：搜索食物"),
            e("li", null, "Ctrl/Cmd+S：保存饮食记录"),
            e("li", null, "Ctrl/Cmd+Z：撤销最近一次移除或删除"),
            e("li", null, "?：打开帮助；Esc：关闭弹窗")
          ], -1)),
          O[33] || (O[33] = e("h3", null, "常见问题", -1)),
          O[34] || (O[34] = e("ul", null, [
            e("li", null, "未知值不会按零计算。"),
            e("li", null, "AI 估算与数据库值分开标记。"),
            e("li", null, "照片识别结果请核对食物与克数。"),
            e("li", null, "导出前确认记录和日期。")
          ], -1)),
          e("div", Rf, [
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[19] || (O[19] = (ee) => vt("reference-title"))
            }, "数据依据"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[20] || (O[20] = (ee) => vt("about-safety-heading"))
            }, "安全中心"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[21] || (O[21] = (ee) => vt("about-reset-heading"))
            }, "隐私与使用说明")
          ])
        ]),
        _: 1
      })) : k("", !0),
      fe.value ? (l(), a("div", Of, [
        M(V, {
          name: "check",
          size: 17
        }),
        e("span", null, s(fe.value.message), 1),
        fe.value.credits ? (l(), a("button", {
          key: 0,
          onClick: Dt
        }, "查看积分")) : k("", !0),
        fe.value.undo ? (l(), a("button", {
          key: 1,
          onClick: O[23] || (O[23] = (...ee) => fe.value.undo && fe.value.undo(...ee))
        }, "撤销")) : k("", !0),
        e("button", {
          class: "vb-toast-close",
          "aria-label": "关闭通知",
          onClick: O[24] || (O[24] = (ee) => fe.value = null)
        }, [
          M(V, {
            name: "close",
            size: 15
          })
        ])
      ])) : k("", !0)
    ], 10, Af));
  }
}, zf = /* @__PURE__ */ Ye(Mf, [["__scopeId", "data-v-23e847fa"]]), Jf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zf
}, Symbol.toStringTag, { value: "Module" }));
export {
  Jf as A,
  ga as C,
  gl as M
};

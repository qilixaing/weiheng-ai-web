import { r as U, a as H, b as Et, w as fe, o as l, d as s, e, F, f as q, n as ul, g as _e, h as Ge, i as M, j as k, k as lt, t as o, l as ce, m as oe, v as ke, p as T, u as p, q as ze, s as qe, x as Be, y as st, z as it, A as In, B as xe, C as gt, D as Ll, E as Hn, G as dl, H as Bl, I as Vl, J as an, K as ql, L as Gl, M as Wn } from "./vue-runtime-BsJZZWx1.js";
import { v as Ke, t as Re, F as ue, c as en, r as xt, n as Jl, m as Hl, a as yn, b as jt, A as En, d as cl, e as Ye, f as vl, g as Wt, M as Xe, h as xn, i as Kt, j as jn, _ as V, p as Wl, s as ml, k as Lt, l as Kn, N as Kl, o as tt, q as at, L as pl, u as Yl, w as Qe, C as on, G as bl, x as hn, y as Un, z as Xl, B as rn, P as un, R as Ql, D as dn, E as Zl, H as Yn, I as yt, J as Ot, K as fl, O as Dn, Q as Rn, S as es, T as ts, U as ns, V as ls } from "./useThemeTransition-B0GkhC55.js";
import { a as Te, t as gl, b as ss, c as Ce, s as as, d as De, e as os, f as is, g as rs, h as Bt } from "./main-CoknA42W.js";
import { i as ht, l as us, a as kn, b as ds, c as cs, r as vs } from "./localDatabase-BFpf80Up.js";
import { _ as Pn, a as ms } from "./IntakeAnalysis-hdg3cmW7.js";
import { deleteAccountImage as ps, fetchAccountImage as bs, uploadAccountImage as fs } from "./accountMedia-CXS_P02v.js";
function gs(t, a) {
  if (!a || !Ke(a.date) || a.date > Re() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(a.meal) || !Array.isArray(a.items) || !a.items.length || a.items.length > 8) throw new Error("请核对方案日期、餐次和食物列表。");
  const n = String(a.confirmationId || "").slice(0, 100);
  if (!n) throw new Error("方案缺少确认编号，请重新生成。");
  if (t.appliedBatches?.includes(n)) return { draft: t, duplicate: !0 };
  const u = a.items.map((d) => {
    const i = ue[d.foodId], r = Number(d.grams);
    if (!i || !Number.isFinite(r) || r < 0.1 || r > 5e3) throw new Error("方案含无效食物或克数，未加入记录。");
    return { id: n + ":" + i.key, foodId: i.key, name: i.name, grams: r, meal: a.meal, group: i.group, source: "catalogue", estimated: !0, referenceConfirmed: !0, nutritionSnapshot: en(i) };
  });
  if (new Set(u.map((d) => d.foodId)).size !== u.length) throw new Error("方案含重复食物，未加入记录。");
  return { draft: { ...t, entries: [...t.entries || [], ...u], appliedBatches: [...t.appliedBatches || [], n] }, duplicate: !1 };
}
const Yt = "weiheng.local.v2", yl = "weiheng.theme.v1", ut = (t) => t == null || typeof t == "string" && t.trim() === "" ? void 0 : Number.isFinite(Number(t)) ? Number(t) : void 0;
function Xn(t) {
  if (!t) return null;
  const a = ["male", "男", "男性"].includes(t.sex || t.gender) ? "male" : ["female", "女", "女性"].includes(t.sex || t.gender) ? "female" : "", n = (
    /** @type {Record<string,string>} */
    { low: "sedentary", high: "heavy", active: "heavy" }
  ), u = En.some((i) => i.key === t.activity) ? t.activity : n[String(t.activity)] || "";
  if (jt({ ...t, sex: a, activity: u })) return null;
  const d = { ...t, sex: a, age: ut(t.age), height: ut(t.height), weight: ut(t.weight), activity: u };
  return jt(d) ? null : { ...d, sex: (
    /** @type {'male'|'female'} */
    a
  ), activity: String(u) };
}
function hl() {
  const t = { profile: null, records: [], drafts: {}, plans: [], habits: {}, flags: [], preferences: "" };
  try {
    const a = JSON.parse(Te.getItem(Yt) || "null");
    if (a && typeof a == "object") {
      for (const d of [...Array.isArray(a.records) ? a.records : [], ...Object.values(a.drafts || {})]) for (const i of Array.isArray(d?.entries) ? d.entries : []) i.foodId === "cabbage" && i.name === "白菜" && (i.referenceConfirmed = !1);
      return { ...t, ...a, drafts: a.drafts && typeof a.drafts == "object" ? a.drafts : {}, profile: Xn(a.profile), records: Array.isArray(a.records) ? a.records : [] };
    }
    const n = JSON.parse(Te.getItem("vitabalance.v1") || Te.getItem("vitabalance.guest.v1") || "null"), u = [["medication", "正在使用药物"], ["condition", "有需要管理的健康状况"], ["special", "孕期或哺乳期"], ["supplements", "正在使用营养补充剂"]];
    return n ? { ...t, profile: Xn(n.profile), records: Array.isArray(n.records) ? n.records : [], plans: Array.isArray(n.plans) ? n.plans : [], flags: u.filter(([d]) => n.profile?.[d]).map(([, d]) => d), preferences: [n.profile?.avoid, n.profile?.allergies ? "需要核对的过敏或不耐受项：" + n.profile.allergies : ""].filter(Boolean).join("；") } : t;
  } catch {
    return t;
  }
}
const we = Et(hl()), dt = U("");
let wn = !1;
typeof window < "u" && window.addEventListener("weiheng-account-synced", () => {
  wn = !0;
  try {
    Object.assign(we, hl());
  } finally {
    wn = !1;
  }
});
const ys = (() => {
  try {
    return Te.getItem(yl);
  } catch {
    return null;
  }
})(), kl = U(ys === "dark" ? "dark" : "light"), Vt = H(() => cl(we.flags.includes("孕期或哺乳期") ? null : we.profile));
fe(we, () => {
  if (!(ht() || wn))
    try {
      Te.setItem(Yt, JSON.stringify({ ...we, calculated: Vt.value })), dt.value = "";
    } catch {
      dt.value = "浏览器未能保存，请检查本地存储空间或隐私设置。";
    }
}, { deep: !0, flush: "sync" });
fe(kl, (t) => {
  if (!ht())
    try {
      Te.setItem(yl, t);
    } catch {
      dt.value = "主题偏好暂时无法保存。";
    }
});
function Nn() {
  const t = H(() => [...we.records].sort((c, m) => m.date.localeCompare(c.date)));
  function a(c) {
    const m = jt(c);
    return m || (we.profile = { ...we.profile, sex: c.sex || "", ageMonths: ut(c.ageMonths), physiologicalStage: c.physiologicalStage || "general", age: ut(c.age), height: ut(c.height), weight: ut(c.weight), activity: c.activity, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, "");
  }
  function n(c) {
    if (ht()) return { ok: !1, error: "正在重置本地数据，已停止保存。" };
    if (!Ke(c.date)) return { ok: !1, error: "请选择有效日期。" };
    const m = we.records.find((f) => f.date === c.date), $ = Array.isArray(c.entries) ? Hl(c, m) : (
      /** @type {DailyRecord} */
      { ...c, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
    );
    if (m && yn(m) === yn($) && JSON.stringify(m.photoReportIds || []) === JSON.stringify($.photoReportIds || [])) return { ok: !0, record: m, unchanged: !0 };
    const P = [...we.records.filter((f) => f.date !== $.date), $];
    try {
      Te.setItem(Yt, JSON.stringify({ ...we, records: P, calculated: Vt.value }));
    } catch {
      return dt.value = "保存未完成：浏览器本地空间不足或禁止存储。请保留此页，调整后重试。", { ok: !1, error: dt.value };
    }
    return we.records = P, { ok: !0, record: $ };
  }
  function u(c, m) {
    const $ = d(c);
    $ && ($.savedEntries = JSON.parse(JSON.stringify(Array.isArray(m?.entries) ? m.entries : [])), $.entries = [], $.photoId = null, $.recognition = null, $.appliedBatches = [], $.photoReportIds = [...m?.photoReportIds || []]);
  }
  function d(c) {
    if (!Ke(c)) return null;
    if (!we.drafts[c]) {
      const m = we.records.find(($) => $.date === c);
      we.drafts[c] = { date: c, entries: xt(m), notes: m?.notes || "", photoId: m?.photoId || null, recognition: null, appliedBatches: [], photoReportIds: [...m?.photoReportIds || []] };
    }
    return we.drafts[c];
  }
  function i(c) {
    const m = d(c.date);
    if (!m) return !1;
    const $ = ue[c.foodId || ""];
    return m.entries.push({ id: crypto.randomUUID(), foodId: c.foodId || null, name: $?.name || c.name || "", grams: Number(c.grams), meal: c.meal || "unspecified", group: c.group, source: c.source || "catalogue", estimated: !!c.estimated, referenceConfirmed: !0, nutritionSnapshot: Jl(c.nutritionSnapshot, $?.key) || en($) }), !dt.value;
  }
  function r(c, m) {
    const $ = new Set(we.habits[c] || []);
    $.has(m) ? $.delete(m) : $.add(m), we.habits[c] = [...$];
  }
  function v(c) {
    if (ht()) return { ok: !1, error: "正在重置数据，暂停添加。" };
    try {
      const m = we.drafts[c.date] || { date: c.date, entries: xt(we.records.find((f) => f.date === c.date)), appliedBatches: [] }, $ = gs(m, c);
      if ($.duplicate) return { ok: !0, duplicate: !0 };
      const P = { ...we.drafts, [c.date]: $.draft };
      return Te.setItem(Yt, JSON.stringify({ ...we, drafts: P, calculated: Vt.value })), we.drafts = P, { ok: !0, duplicate: !1 };
    } catch (m) {
      return { ok: !1, error: m.message || "方案保存失败，请保留当前页。" };
    }
  }
  return { state: we, theme: kl, nutrition: Vt, records: t, storageError: dt, updateProfile: a, saveRecord: n, clearDraftAfterSave: u, ensureDraft: d, addToDraft: i, addPlanToDraft: v, toggleHabit: r };
}
const ft = Object.freeze({ chat: 10, photo: 30, plan: 50 }), qt = 30, wl = Object.freeze({
  basic: Object.freeze({ label: "基础版", monthlyGrant: 0, dailyClaim: qt, monthlyFen: 0 }),
  standard: Object.freeze({ label: "标准版", monthlyGrant: 3e3, dailyClaim: 0, monthlyFen: 1500 }),
  premium: Object.freeze({ label: "高级版", monthlyGrant: 1e4, dailyClaim: 0, monthlyFen: 2e3 })
}), St = Object.freeze({ chat: "文字问答", photo: "照片识别", plan: "膳食方案" }), $l = 80, hs = [
  { id: "month", label: "月会员", months: 1, pricePercent: 100 },
  { id: "year", label: "年会员", months: 12, pricePercent: $l }
], ks = Object.freeze(Object.entries(wl).flatMap(([t, a]) => a.monthlyFen ? hs.map((n) => Object.freeze({
  id: t + "-" + n.id,
  tier: t,
  period: n.id,
  months: n.months,
  label: a.label + n.label,
  fen: Math.round(a.monthlyFen * n.months * n.pricePercent / 100)
})) : [])), Gt = (t) => "¥" + (t / 100).toLocaleString("zh-CN", { maximumFractionDigits: 2 }), ws = Object.freeze({ ...St, daily_claim: "每日领取", monthly_grant: "月度发放", refund: "失败退回", judge_demo: "评委演示积分", tier_demo: "演示切档", demo_topup: "演示充值", wechat_topup: "微信充值" }), je = U(
  /** @type {CreditSnapshot|null} */
  null
);
let _t, It = 0;
async function _l(t = "", a) {
  const n = await fetch("/api/membership" + t, { cache: "no-store", ...a ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) } : {} }), u = await n.json();
  if (!n.ok) throw Error(u.error || "积分信息暂不可用。");
  return u;
}
async function Tn(t = !1) {
  if (!t && _t) return _t;
  const a = It, n = _l(t ? "?history=1" : "").then((u) => (a === It && (je.value = u), a === It ? u : je.value || u));
  t || (_t = n);
  try {
    return await n;
  } finally {
    _t === n && (_t = void 0);
  }
}
async function cn(t, a = {}) {
  const n = await _l(t, a);
  return It++, je.value = n, n;
}
function Me(t) {
  return je.value !== null && je.value.balance < $n(t);
}
function $n(t) {
  return t === "photo" && je.value?.guest && Number(je.value.guestPhotos?.remaining) > 0 ? 0 : ft[t];
}
function $s(t) {
  t.code === "CREDITS_EXHAUSTED" && (je.value && typeof t.balance == "number" && (It++, je.value = { ...je.value, balance: t.balance, todayClaimable: t.claimable ?? je.value.todayClaimable }), typeof window < "u" && window.dispatchEvent(new Event("weiheng-credits-exhausted")));
}
function _n(t) {
  typeof window > "u" || (t && $s(t), Tn().catch(() => {
  }));
}
async function nt(t, a) {
  const n = t === "recognize" ? 15e4 : 9e4;
  let u;
  try {
    u = await fetch("/api/ai/" + t, { method: a === void 0 ? "GET" : "POST", headers: a === void 0 ? {} : { "Content-Type": "application/json" }, body: a === void 0 ? void 0 : JSON.stringify(a), signal: gl(n) });
  } catch (i) {
    throw new Error(i?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  let d;
  try {
    d = await u.json();
  } catch {
    throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
  }
  if (a !== void 0 && t !== "meal-recalculate" && _n(d), !u.ok) {
    const i = new Error(d.error || "AI 服务暂时不可用。");
    throw i.code = d.code, i;
  }
  return d;
}
async function Cl(t, a, n, u) {
  const d = gl(t === "chat" ? 4e5 : 9e4), i = u ? ss([u, d]) : d;
  let r;
  try {
    r = await fetch("/api/ai/" + t, { method: "POST", headers: { "Content-Type": "application/json", Accept: "text/event-stream" }, body: JSON.stringify({ .../** @type {Record<string, unknown>} */
    a, stream: !0 }), signal: i });
  } catch (b) {
    throw new Error(b?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  if (!r.ok) {
    let b;
    try {
      b = await r.json();
    } catch {
      throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
    }
    _n(b);
    const g = new Error(b.error || "AI 服务暂时不可用。");
    throw g.code = b.code, g;
  }
  if (!r.body) throw new Error("浏览器没有提供流式读取能力，请更新浏览器后重试。");
  const v = r.body.getReader(), c = new TextDecoder();
  let m = "", $ = !1, P = null;
  const f = (b) => {
    const g = b.split(/\r?\n/).filter((_) => _.startsWith("data:")).map((_) => _.slice(5).trimStart()).join(`
`);
    if (!g) return;
    let y;
    try {
      y = JSON.parse(g);
    } catch {
      throw new Error("AI 流式响应格式异常，请重试。");
    }
    if (y?.type === "error") {
      const _ = new Error(y.message || "AI 暂时无法回复，请重试。");
      throw _.code = y.code, _;
    }
    if (y?.type === "progress" && y.step) {
      n(y);
      return;
    }
    if (y?.type === "status" && typeof y.message == "string") {
      n(y);
      return;
    }
    if (y?.type === "delta" && typeof y.text == "string") {
      n(y);
      return;
    }
    y?.type === "done" && typeof y.model == "string" && (P = y, $ = !0, n(y));
  };
  try {
    for (; !$; ) {
      const { value: b, done: g } = await v.read();
      if (g) break;
      m += c.decode(b, { stream: !0 });
      let y;
      for (; (y = m.search(/\r?\n\r?\n/)) >= 0; ) {
        const _ = m.slice(y).match(/^\r?\n\r?\n/)[0];
        if (f(m.slice(0, y)), m = m.slice(y + _.length), $) break;
      }
    }
    if (m += c.decode(), m.trim() && !$ && f(m), !$ || !P) throw new Error("AI 流式连接提前结束，请重试。");
    return P;
  } finally {
    v.releaseLock(), _n();
  }
}
async function _s(t, a) {
  const n = await Cl("meal-plan", t, (u) => {
    u.type === "progress" && a(u.step);
  });
  if (!n.result || !["ready", "needs_evidence"].includes(n.result.status)) throw new Error("方案响应不完整，请保留输入并重试。");
  return n.result;
}
const ot = U([]), Xt = U(""), vn = /* @__PURE__ */ new Map();
let mn;
function On(t) {
  return t instanceof Error ? t.message : "报告暂时无法保存，请检查浏览器存储权限。";
}
function Cs(t) {
  return t.filter((a) => {
    const n = a.referenceConfirmed === !1 ? void 0 : ue[a.foodId || ""];
    return Xe.some((u) => {
      const d = xn(a, n, u.id);
      return typeof d.value != "number" && !d.range;
    });
  });
}
function Qn(t) {
  ot.value = [t, ...ot.value.filter((a) => a.id !== t.id)].sort((a, n) => n.requestedAt.localeCompare(a.requestedAt));
}
async function Jt(t) {
  try {
    await kn("reports", t), Xt.value = "", Qn(t);
  } catch (a) {
    throw Xt.value = On(a), Qn({ ...t, persistenceFailed: !0 }), a;
  }
}
function Al() {
  return mn || (mn = (async () => {
    try {
      ot.value = (await us("reports")).sort((t, a) => a.requestedAt.localeCompare(t.requestedAt));
      for (const t of [...ot.value])
        t.status === "pending" && await Jt({
          ...t,
          status: "interrupted",
          error: "上次分析在完成前中断，请重试。"
        });
    } catch (t) {
      Xt.value = On(t);
    }
  })()), mn;
}
function As(t) {
  return ot.value.find((a) => a.date === t);
}
function Ss(t, a, n) {
  return !a || t.dataVersion !== vl(a, n);
}
async function Is(t, a, { force: n = !1 } = {}) {
  const u = Ce();
  if (await Ye(xt(t).filter((f) => f.foodId && !f.nutritionSnapshot).map((f) => String(f.foodId))), Ce() !== u || (await Al(), Ce() !== u)) return;
  const d = vl(t, a), i = `${u}:${t.date}:${d}`, r = vn.get(i);
  if (r) return r;
  const v = ot.value.find(
    (f) => f.date === t.date && f.dataVersion === d && f.status === "complete" && !f.persistenceFailed
  );
  if (v && !n) return v;
  const c = {
    sex: a?.sex,
    age: a?.age,
    height: a?.height,
    weight: a?.weight,
    activity: a?.activity,
    ageMonths: a?.ageMonths,
    physiologicalStage: a?.physiologicalStage
  }, m = xt(t), $ = {
    id: crypto.randomUUID(),
    date: t.date,
    recordVersion: yn(t),
    dataVersion: d,
    requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
    generatedAt: null,
    status: "pending",
    snapshot: {
      entries: m,
      intake: Wt(m),
      profile: c
    },
    result: null,
    error: ""
  }, P = (async () => {
    await Jt($);
    try {
      const f = await nt("analyze-day", {
        date: t.date,
        entries: m,
        profile: c,
        requestId: $.id,
        ...t.photoReportIds?.length ? { photoReportIds: t.photoReportIds } : {}
      });
      if (Ce() !== u) return;
      const b = Cs(m);
      if (b.length) {
        const _ = f.calculation?.estimation, C = _?.foods || [];
        if (!(_?.status === "complete" && _.missingFoodCount === b.length && C.length === b.length && b.every((L) => {
          const G = C.find((z) => z.entryId === String(m.indexOf(L))), J = L.referenceConfirmed === !1 ? void 0 : ue[L.foodId || ""], se = Xe.filter((z) => {
            const K = xn(L, J, z.id);
            return typeof K.value != "number" && !K.range;
          }).map((z) => z.id);
          return !!(G && se.every((z) => {
            const K = G.values[z], ge = Xe.find((ve) => ve.id === z);
            return K && ge && Kt(K, ge.unit) !== null;
          }));
        })))
          throw new Error("AI 服务端没有返回完整的缺失营养估算。请停止并重新启动当前 Node 服务后重试；当天饮食记录已经保存。");
      }
      const g = jn(m, f.calculation?.estimation?.foods || [], { model: f.model, generatedAt: f.generatedAt }), y = Wt(g);
      await Jt({
        ...$,
        snapshot: { ...$.snapshot, entries: g, intake: y },
        status: "complete",
        generatedAt: f.generatedAt,
        model: f.model,
        result: f.analysis,
        calculation: f.calculation ? { ...f.calculation, intake: y } : f.calculation
      });
    } catch (f) {
      if (Ce() !== u) return;
      await Jt({ ...$, status: "failed", error: On(f) });
    }
    return ot.value.find((f) => f.id === $.id);
  })();
  vn.set(i, P);
  try {
    return await P;
  } finally {
    vn.delete(i);
  }
}
function Mn() {
  return {
    reports: ot,
    reportStorageError: Xt,
    loadReports: Al,
    latestReport: As,
    isStale: Ss,
    generateReport: Is
  };
}
const Es = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"], xs = {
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
  setup(t, { emit: a }) {
    const n = t, u = a, d = U(null), i = U(!1), r = H(() => (n.max - n.min) * 0.16), v = H(() => {
      const _ = Number(n.modelValue);
      return String(n.modelValue).trim() && Number.isFinite(_) ? Math.min(n.max, Math.max(n.min, _)) : n.fallback;
    }), c = H(() => {
      const _ = (v.value - n.min) / r.value, C = _ - Math.round(_);
      return Array.from({ length: 31 }, (j, L) => ({
        key: L,
        major: L % 5 === 0,
        left: `${50 + (L - 15 - C) / 30 * 100}%`
      }));
    });
    let m = null;
    function $(_) {
      const C = Math.round((_ - n.min) / n.step), j = n.step < 1 ? 1 : 0;
      return Number(Math.min(n.max, Math.max(n.min, n.min + C * n.step)).toFixed(j));
    }
    function P(_) {
      u("update:modelValue", $(_));
    }
    function f(_) {
      _.pointerType === "mouse" && _.button !== 0 || (_.preventDefault(), d.value.setPointerCapture(_.pointerId), i.value = !0, m = { x: _.clientX, value: v.value });
    }
    function b(_) {
      if (!m || !i.value) return;
      const C = d.value.getBoundingClientRect().width || 1;
      P(m.value + (_.clientX - m.x) / C * r.value);
    }
    function g() {
      i.value = !1, m = null;
    }
    function y(_) {
      const C = {
        ArrowRight: n.step,
        ArrowUp: n.step,
        ArrowLeft: -n.step,
        ArrowDown: -n.step,
        PageUp: n.step * 10,
        PageDown: -n.step * 10
      };
      _.key === "Home" ? (_.preventDefault(), P(n.min)) : _.key === "End" ? (_.preventDefault(), P(n.max)) : C[_.key] && (_.preventDefault(), P(v.value + C[_.key]));
    }
    return (_, C) => (l(), s("div", {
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
      onPointerdown: f,
      onPointermove: b,
      onPointerup: g,
      onPointercancel: g,
      onLostpointercapture: g,
      onKeydown: y
    }, [
      C[0] || (C[0] = e("span", { class: "vb-ruler-line" }, null, -1)),
      (l(!0), s(F, null, q(c.value, (j) => (l(), s("i", {
        key: j.key,
        class: _e({ major: j.major }),
        style: ul({ left: j.left })
      }, null, 6))), 128)),
      C[1] || (C[1] = e("span", { class: "vb-ruler-indicator" }, null, -1))
    ], 42, Es));
  }
}, js = { class: "vb-dialog-overlay" }, Us = { class: "vb-wizard-top" }, Ds = { class: "vb-icon-badge" }, Rs = ["aria-valuenow", "aria-label"], Ps = { class: "vb-wizard-copy" }, Ns = { class: "vb-small-label" }, Ts = { id: "vb-wizard-title" }, Os = { id: "vb-step-hint" }, Ms = {
  key: 0,
  class: "vb-sex-field"
}, zs = { class: "vb-sr-only" }, Fs = ["aria-pressed", "onClick"], Ls = { class: "vb-person-symbol" }, Bs = { class: "vb-choice-check" }, Vs = {
  key: 1,
  class: "vb-number-step"
}, qs = { for: "vb-step-number" }, Gs = { class: "vb-number-control" }, Js = ["inputmode", "min", "max", "step", "placeholder", "aria-invalid", "aria-describedby"], Hs = {
  key: 0,
  class: "vb-field"
}, Ws = { class: "vb-input-range" }, Ks = {
  key: 2,
  class: "vb-activity-field"
}, Ys = { class: "vb-sr-only" }, Xs = ["aria-pressed", "onClick"], Qs = { class: "vb-activity-icon" }, Zs = { class: "vb-radio-mark" }, ea = { key: 0 }, ta = {
  key: 3,
  class: "vb-field"
}, na = {
  key: 4,
  class: "vb-skip-row"
}, la = {
  id: "vb-step-error",
  class: "vb-field-error",
  "aria-live": "polite"
}, sa = { class: "vb-wizard-actions" }, aa = ["disabled"], oa = {
  class: "vb-button vb-button-primary",
  type: "submit"
}, ia = { class: "vb-wizard-account-login" }, ra = { class: "vb-wizard-privacy" }, ua = {
  __name: "ProfileWizard",
  props: { profile: { type: Object, default: null } },
  emits: ["complete", "close", "login"],
  setup(t, { emit: a }) {
    const n = t, u = a, d = Et(n.profile ? { ...n.profile } : { sex: "", age: "", height: "", weight: "", activity: "", physiologicalStage: "general" }), i = U(0), r = U(""), v = U(null), c = [
      { key: "sex", title: "先认识一下你", question: "你的生理性别是？", hint: "用于选择代谢公式与膳食参考值的分组；不方便填写可以跳过。" },
      { key: "age", title: "处于哪个人生阶段？", question: "你的年龄", unit: "岁", placeholder: "26", min: 0, max: 120, hint: "支持 0–120 岁，按年龄阶段展示参考数据。0 岁可补充月龄。" },
      { key: "height", title: "从身体的尺度开始", question: "你的身高", unit: "cm", placeholder: "170", min: 100, max: 250, hint: "脱鞋后的身高，精确到 0.1 cm 即可。" },
      { key: "weight", title: "记录现在的自己", question: "你目前的体重", unit: "kg", placeholder: "65", min: 25, max: 300, hint: "使用近期测量值，不需要填写目标体重。" },
      { key: "activity", title: "最后，看看日常节奏", question: "你的每日活动水平", hint: "综合工作、走动与运动选择最接近的一项。" }
    ], m = H(() => {
      const _ = c[i.value], C = Wl(d.age)[_.key];
      return C ? { ..._, min: C[0], max: C[1] } : _;
    });
    function $() {
      if (i.value === 0 || i.value === 4 || !String(d[m.value.key] ?? "").trim()) return "";
      const _ = Number(d[m.value.key]);
      return !Number.isFinite(_) || _ < m.value.min || _ > m.value.max || i.value === 1 && !Number.isInteger(_) ? `请输入 ${m.value.min}–${m.value.max} ${m.value.unit}${i.value === 1 ? "的整数年龄" : "范围内的数值"}` : "";
    }
    function P(_) {
      d.sex = _, r.value = "";
    }
    function f() {
      d[m.value.key] = "", r.value = "", i.value < 4 && i.value++;
    }
    function b() {
      if (r.value = $(), !r.value) {
        if (i.value < 4) {
          i.value++;
          return;
        }
        r.value = jt(d), r.value || u("complete", { ...d });
      }
    }
    function g() {
      qe(() => v.value?.querySelector(".vb-step-input, .vb-choice-button, .vb-activity-choice")?.focus());
    }
    fe(i, () => {
      r.value = "", g();
    }), Ge(g);
    function y(_) {
      if (_.key === "Escape" && n.profile) {
        u("close");
        return;
      }
      if (_.key !== "Tab") return;
      const C = [...v.value.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")], j = C[0], L = C.at(-1);
      _.shiftKey && document.activeElement === j ? (_.preventDefault(), L.focus()) : !_.shiftKey && document.activeElement === L && (_.preventDefault(), j.focus());
    }
    return (_, C) => (l(), s("div", js, [
      e("section", {
        ref_key: "dialog",
        ref: v,
        class: "vb-wizard",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "vb-wizard-title",
        "aria-describedby": "vb-step-hint",
        onKeydown: y
      }, [
        e("div", Us, [
          e("span", Ds, [
            M(V, { name: "leaf" })
          ]),
          C[10] || (C[10] = e("span", null, "建立你的营养档案", -1)),
          t.profile ? (l(), s("button", {
            key: 0,
            class: "vb-icon-button",
            "aria-label": "关闭档案编辑",
            onClick: C[0] || (C[0] = (j) => _.$emit("close"))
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
          (l(), s(F, null, q(5, (j) => e("span", {
            key: j,
            class: _e({ filled: j <= i.value + 1 })
          }, null, 2)), 64))
        ], 8, Rs),
        e("form", {
          onSubmit: lt(b, ["prevent"])
        }, [
          e("div", Ps, [
            e("span", Ns, "第 " + o(i.value + 1) + " 步 / 共 5 步", 1),
            e("h2", Ts, o(m.value.title), 1),
            e("p", Os, o(m.value.hint), 1)
          ]),
          i.value === 0 ? (l(), s("fieldset", Ms, [
            e("legend", zs, o(m.value.question), 1),
            (l(), s(F, null, q([["male", "男性"], ["female", "女性"]], ([j, L]) => e("button", {
              key: j,
              type: "button",
              class: _e(["vb-choice-button", { selected: d.sex === j }]),
              "aria-pressed": d.sex === j,
              onClick: (G) => P(j)
            }, [
              e("span", Ls, o(j === "male" ? "♂" : "♀"), 1),
              e("strong", null, o(L), 1),
              e("span", Bs, [
                d.sex === j ? (l(), ce(V, {
                  key: 0,
                  name: "check",
                  size: 14
                })) : k("", !0)
              ])
            ], 10, Fs)), 64))
          ])) : i.value < 4 ? (l(), s("div", Vs, [
            e("label", qs, o(m.value.question), 1),
            e("div", Gs, [
              oe((l(), s("input", {
                id: "vb-step-number",
                key: m.value.key,
                "onUpdate:modelValue": C[1] || (C[1] = (j) => d[m.value.key] = j),
                class: "vb-step-input",
                type: "number",
                inputmode: i.value === 1 ? "numeric" : "decimal",
                min: m.value.min,
                max: m.value.max,
                step: i.value === 1 ? 1 : 0.1,
                placeholder: m.value.placeholder,
                "aria-invalid": !!r.value,
                "aria-describedby": r.value ? "vb-step-error" : "vb-step-hint",
                onInput: C[2] || (C[2] = (j) => r.value = "")
              }, null, 40, Js)), [
                [ke, d[m.value.key]]
              ]),
              e("span", null, o(m.value.unit), 1)
            ]),
            M(xs, {
              modelValue: d[m.value.key],
              "onUpdate:modelValue": [
                C[3] || (C[3] = (j) => d[m.value.key] = j),
                C[4] || (C[4] = (j) => r.value = "")
              ],
              min: m.value.min,
              max: m.value.max,
              step: i.value === 1 ? 1 : 0.1,
              fallback: Number(m.value.placeholder),
              label: m.value.question,
              unit: m.value.unit
            }, null, 8, ["modelValue", "min", "max", "step", "fallback", "label", "unit"]),
            i.value === 1 && String(d.age) === "0" ? (l(), s("label", Hs, [
              C[11] || (C[11] = T("月龄（可选，0–11个月）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": C[5] || (C[5] = (j) => d.ageMonths = j),
                type: "number",
                min: "0",
                max: "11",
                step: "1",
                placeholder: "未填时暂不匹配婴儿参考值"
              }, null, 512), [
                [ke, d.ageMonths]
              ])
            ])) : k("", !0),
            e("p", Ws, o(m.value.min) + "–" + o(m.value.max) + " " + o(m.value.unit) + " · 可拖动刻度调节", 1)
          ])) : (l(), s("fieldset", Ks, [
            e("legend", Ys, o(m.value.question), 1),
            (l(!0), s(F, null, q(p(En), (j) => (l(), s("button", {
              key: j.key,
              type: "button",
              class: _e(["vb-activity-choice", { selected: d.activity === j.key }]),
              "aria-pressed": d.activity === j.key,
              onClick: (L) => d.activity = j.key
            }, [
              e("span", Qs, [
                M(V, {
                  name: j.icon
                }, null, 8, ["name"])
              ]),
              e("span", null, [
                e("strong", null, o(j.label), 1),
                e("small", null, o(j.detail), 1)
              ]),
              e("span", Zs, [
                d.activity === j.key ? (l(), s("i", ea)) : k("", !0)
              ])
            ], 10, Xs))), 128))
          ])),
          i.value === 4 ? (l(), s("label", ta, [
            C[13] || (C[13] = T("生理阶段（可选）", -1)),
            oe(e("select", {
              "onUpdate:modelValue": C[6] || (C[6] = (j) => d.physiologicalStage = j)
            }, [...C[12] || (C[12] = [
              e("option", { value: "general" }, "一般情况", -1),
              e("option", { value: "pregnant" }, "孕期", -1),
              e("option", { value: "lactating" }, "哺乳期", -1),
              e("option", { value: "special" }, "其他需专业评估的情况", -1)
            ])], 512), [
              [ze, d.physiologicalStage]
            ]),
            C[14] || (C[14] = e("small", null, "特殊阶段暂停通用营养目标；记录和查询仍可使用。", -1))
          ])) : k("", !0),
          i.value < 4 ? (l(), s("div", na, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: f
            }, "跳过此项")
          ])) : k("", !0),
          e("p", la, o(r.value), 1),
          e("div", sa, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: i.value === 0 && !t.profile,
              onClick: C[7] || (C[7] = (j) => i.value > 0 ? i.value-- : _.$emit("close"))
            }, [
              M(V, {
                name: "back",
                size: 17
              }),
              T(o(i.value === 0 && t.profile ? "取消" : "上一步"), 1)
            ], 8, aa),
            e("button", oa, [
              T(o(i.value === 4 ? "保存我的身体档案" : "下一步"), 1),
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
          onClick: C[8] || (C[8] = (j) => u("complete", { sex: "", age: "", height: "", weight: "", activity: "" }))
        }, "跳过整个档案，先体验网站"),
        e("p", ia, [
          C[15] || (C[15] = T("已有邮箱账号？ ", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: C[9] || (C[9] = (j) => u("login"))
          }, "登录")
        ]),
        e("p", ra, [
          M(V, {
            name: "lock",
            size: 13
          }),
          C[16] || (C[16] = T("游客档案保存在本机；登录后可同步档案与饮食记录", -1))
        ])
      ], 544)
    ]));
  }
}, tn = (t) => String(t?.name || "").split(" · ")[0].replace(/（[^）]*）/g, "").trim();
function zn(t) {
  if (t?.__summary) return t.state || "";
  if (!t?.expanded) return t?.state || "";
  const a = String(t.source?.description || ""), n = [];
  return /\bRAW\b/.test(a) ? n.push("生") : /\bRSTD\b|ROASTED/.test(a) ? n.push("烤熟") : /\bBKD\b/.test(a) ? n.push("烘焙") : /FRIED/.test(a) ? n.push("煎炸") : /\bCKD\b|COOKED|\bBLD\b/.test(a) && n.push("熟"), /\bDRY MIX\b/.test(a) ? n.push("干混合料") : /\bDRIED\b|\bDRY\b/.test(a) && n.push("干制"), /\bCND\b/.test(a) && n.push("罐装"), /\bFRZ\b|FROZEN/.test(a) && n.push("冷冻"), /WO\/?\s*SALT|WITHOUT SALT/.test(a) ? n.push("无盐") : /\bW\/SALT\b|\bSALTED\b/.test(a) && n.push("加盐"), n.length ? n.join(" · ") : "具体品种与配方见数据来源";
}
const Sl = [
  { name: "豆腐", match: /豆腐|tofu/i, items: [["usda-16427", "普通豆腐 · 硫酸钙凝固"], ["sr28-16126", "硬豆腐 · 硫酸钙与卤水凝固"], ["sr28-16127", "嫩豆腐 · 硫酸钙与卤水凝固"], ["sr28-16159", "特硬豆腐 · 卤水凝固"], ["sr28-16129", "油炸豆腐"]] },
  { name: "西兰花", match: /西兰花|broccoli/i, items: [["broccoli", "西兰花 · 生"], ["sr28-11091", "西兰花 · 水煮沥干，无盐"]] },
  { name: "胡萝卜", match: /胡萝卜|carrot/i, items: [["carrot", "胡萝卜 · 生"], ["sr28-11125", "胡萝卜 · 水煮沥干，无盐"]] },
  { name: "菠菜", match: /菠菜|spinach/i, items: [["spinach", "菠菜 · 生"], ["sr28-11458", "菠菜 · 水煮沥干，无盐"]] },
  { name: "番茄", match: /番茄|西红柿|tomato/i, items: [["tomato", "红番茄 · 生"], ["sr28-11530", "红番茄 · 熟"]] }
];
function da(t) {
  return (Sl.find((n) => n.items.some(([u]) => u === t?.key) || [n.name, ...n.name === "番茄" ? ["西红柿"] : []].includes(t?.name))?.items || []).filter(([n]) => ue[n]?.source).map(([n, u]) => ({ id: n, label: u }));
}
const ca = Object.fromEntries(Sl.flatMap((t) => t.items)), Il = (t) => ca[t] || "";
function va(t) {
  return t?.image ? Promise.resolve({
    ...t.imageCredit,
    image: t.image,
    subject: t.name,
    imageCredit: t.imageCredit,
    imageLabel: "食物照片",
    imageNote: t.imageNote
  }) : Promise.resolve(null);
}
function El(t) {
  const a = U(null), n = U(!1), u = U(!1);
  let d = 0;
  async function i(r = !1) {
    const v = p(typeof t == "function" ? t() : t), c = ++d;
    if (a.value = null, u.value = !1, n.value = !!v && !v.image, !v) {
      n.value = !1;
      return;
    }
    try {
      a.value = await va(v, { force: r }), u.value = !a.value;
    } catch {
      u.value = !0;
    } finally {
      c === d && (n.value = !1);
    }
  }
  return fe(() => {
    const r = p(typeof t == "function" ? t() : t);
    return [r?.key, r?.image];
  }, () => i(), { immediate: !0 }), { photo: a, loading: n, failed: u, retry: () => i(!0) };
}
function ct(t) {
  const a = typeof t == "string" ? t.trim() : "";
  return !a || /deepseek/i.test(a) ? "维衡 AI" : a;
}
const ma = {
  class: "vb-food-estimate vb-glass",
  "aria-live": "polite"
}, pa = { key: 0 }, ba = { key: 1 }, fa = {
  key: 2,
  role: "status"
}, ga = { key: 3 }, ya = { class: "vb-portion-macros" }, ha = { key: 0 }, ka = {
  key: 4,
  class: "vb-feature-error",
  role: "alert"
}, wa = { class: "vb-estimate-adjust" }, $a = { class: "vb-field" }, _a = ["disabled"], Ca = {
  __name: "FoodNutritionEstimate",
  props: { food: Object },
  emits: ["resolved"],
  setup(t, { emit: a }) {
    const n = t, u = a, d = U(!1), i = U(""), r = U(null), v = U("");
    let c = 0;
    function m(b) {
      try {
        const y = JSON.parse(Te.getItem("weiheng.food-estimate." + b?.key) || "null");
        if (y?.estimate)
          return r.value = { ...y, cached: !0 }, v.value = y.recipe || "", u("resolved", r.value), !0;
      } catch {
      }
      const g = ml.estimates?.[b?.key];
      return g ? (r.value = { foodId: b.key, status: "complete", basisGrams: 100, valueType: "ai-estimate", cached: !0, model: g.model, generatedAt: g.generatedAt, estimate: { entryId: b.key, name: b.name, grams: 100, values: g.values, assumption: g.assumption } }, u("resolved", r.value), !0) : !1;
    }
    async function $() {
      const b = ++c, g = n.food?.key;
      d.value = !0, i.value = "", r.value = null, u("resolved", null);
      try {
        const y = await nt("food-estimate", { foodId: g, recipe: v.value.trim() });
        if (b !== c) return;
        r.value = y;
        try {
          Te.setItem("weiheng.food-estimate." + g, JSON.stringify({ ...y, recipe: v.value }));
        } catch {
          i.value = "估算已返回，但本机缓存保存失败。";
        }
        u("resolved", y);
      } catch (y) {
        b === c && (i.value = y.message);
      } finally {
        b === c && (d.value = !1);
      }
    }
    fe(() => n.food?.key, () => {
      c++, v.value = "", i.value = "", d.value = !1, r.value = null, n.food && m(n.food);
    }, { immediate: !0 }), Be(() => {
      c++;
    });
    const P = (b, g) => Kt(b, g), f = () => Object.values(r.value?.estimate?.values || {}).some((b) => b && typeof b.value != "number" && typeof b.low == "number" && typeof b.high == "number");
    return (b, g) => (l(), s("section", ma, [
      e("h3", null, o(r.value ? "AI 估算参考" : "AI 营养估算"), 1),
      r.value?.estimate ? (l(), s("p", pa, [...g[1] || (g[1] = [
        e("strong", null, "每100克可食部 · AI单值参考，不是数据库值", -1)
      ])])) : (l(), s("p", ba, "只估算缺失的热量、蛋白质、碳水和脂肪；数据库已有的营养数值保持原样。")),
      d.value ? (l(), s("p", fa, "正在估算…")) : k("", !0),
      r.value?.estimate ? (l(), s("div", ga, [
        e("div", ya, [
          (l(!0), s(F, null, q(p(Xe).filter((y) => P(r.value.estimate.values[y.id], y.unit) !== null), (y) => (l(), s("div", {
            key: y.id
          }, [
            e("span", null, o(y.name), 1),
            e("strong", null, [
              T(o(P(r.value.estimate.values[y.id], y.unit)) + " ", 1),
              e("small", null, o(y.unit), 1)
            ])
          ]))), 128))
        ]),
        e("p", null, o(f() ? "旧估算范围按上下限中点换为单值参考；" : "") + o(r.value.estimate.assumption), 1),
        r.value.cached ? (l(), s("small", ha, "已保存的预估 · " + o(p(ct)(r.value.model || r.value.requestedModel)) + " · " + o(r.value.generatedAt) + " · 基准100克；不在查询时重新调用AI。", 1)) : k("", !0),
        g[2] || (g[2] = e("small", null, "按常见品种与做法给出单一参考值。实际配方、用油和份量会造成误差；维生素和矿物质仍显示未知。", -1))
      ])) : k("", !0),
      i.value ? (l(), s("p", ka, o(i.value), 1)) : k("", !0),
      e("details", wa, [
        e("summary", null, o(r.value ? "按实际做法调整估算" : "补充实际做法（可选）"), 1),
        e("label", $a, [
          g[3] || (g[3] = T("原料与做法", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": g[0] || (g[0] = (y) => v.value = y),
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
        }, o(d.value ? "估算中…" : i.value ? "重试估算" : r.value ? "按补充内容重新估算" : "生成估算"), 9, _a)
      ])
    ]));
  }
};
function Aa(t) {
  const a = String(t?.name || ""), n = String(t?.state || ""), u = (d, i) => ({ label: `${d} · 估算${i}克`, grams: i });
  return /米饭/.test(a) && !/生|干/.test(n) ? [u("小碗", 100), u("中碗", 150), u("大碗", 200)] : /鸡蛋/.test(a) && !/粉|液|鸭|鹅/.test(a) ? [u("1个去壳", 50)] : /香蕉/.test(a) ? [u("1根去皮", 100)] : /苹果/.test(a) ? [u("小个去核", 150), u("中个去核", 200)] : /牛奶|酸奶/.test(a) && !/粉|干酪|奶油/.test(a) ? [u("小杯（按重量）", 200), u("一份（按重量）", 250)] : [];
}
const Sa = {
  key: 0,
  class: "vb-portion-presets"
}, Ia = ["onClick"], xl = {
  __name: "PortionPicker",
  props: { food: Object },
  emits: ["choose"],
  setup(t, { emit: a }) {
    const n = t, u = a, d = H(() => Aa(n.food));
    return (i, r) => d.value.length ? (l(), s("div", Sa, [
      r[0] || (r[0] = e("span", null, "份量参考", -1)),
      (l(!0), s(F, null, q(d.value, (v) => (l(), s("button", {
        key: v.label,
        class: "vb-button vb-button-quiet",
        type: "button",
        onClick: (c) => u("choose", v.grams)
      }, o(v.label), 9, Ia))), 128)),
      r[1] || (r[1] = e("small", null, "界面估重示例，非标准量具；请按实际大小修改克数。杯按重量估计，不将毫升直接换算为克。", -1))
    ])) : k("", !0);
  }
}, Ea = ["src", "alt", "loading"], xa = {
  key: 1,
  class: "vb-food-photo-placeholder"
}, Fn = /* @__PURE__ */ Object.assign({ inheritAttrs: !0 }, {
  __name: "FoodImage",
  props: { food: Object, photo: Object, loading: Boolean, failed: Boolean, label: { type: Boolean, default: !0 }, lazy: { type: Boolean, default: !0 } },
  emits: ["image-error"],
  setup(t, { emit: a }) {
    const n = t, u = a, d = U(!1);
    return fe(() => n.photo?.image, () => d.value = !1), (i, r) => (l(), s("div", {
      class: _e(["vb-food-visual", { "is-unavailable": !t.photo?.image || d.value, "is-loading": t.loading }])
    }, [
      t.photo?.image && !d.value ? (l(), s("img", {
        key: 0,
        src: t.photo.image,
        alt: t.food?.imageAlt || t.food?.name,
        loading: t.lazy ? "lazy" : "eager",
        decoding: "async",
        onError: r[0] || (r[0] = (v) => {
          d.value = !0, u("image-error");
        })
      }, null, 40, Ea)) : (l(), s("div", xa, [
        M(V, {
          name: "bowl",
          size: 35
        }),
        e("strong", null, o(p(Il)(t.food?.key) || String(t.food?.name || "").split(" · ")[0]), 1),
        e("small", null, o(t.loading ? "正在加载照片…" : "该营养样本暂无单独照片"), 1)
      ])),
      t.label && t.photo?.image && !d.value ? (l(), s("span", {
        key: 2,
        class: _e({ "is-generated": t.photo.imageCredit?.generated, "is-online": t.photo.onlineCandidate })
      }, o(t.photo.imageLabel || "食物照片"), 3)) : k("", !0)
    ], 2));
  }
}), ja = { class: "vb-food-detail-top" }, Ua = { class: "vb-eyebrow" }, Da = { class: "vb-food-state" }, Ra = { class: "vb-pill" }, Pa = {
  key: 0,
  class: "vb-field"
}, Na = ["value"], Ta = ["value"], Oa = {
  key: 0,
  class: "vb-intake-more"
}, Ma = {
  key: 1,
  class: "vb-feature-error"
}, za = { class: "vb-portion-controls" }, Fa = ["max"], La = ["value"], Ba = { class: "vb-portion-macros" }, Va = { key: 0 }, qa = { key: 0 }, Ga = ["disabled"], Ja = { class: "vb-food-all-nutrients" }, Ha = { class: "vb-nutrient-table" }, Wa = { class: "vb-nutrient-table-head" }, Ka = { key: 0 }, Ya = ["href"], Xa = { key: 1 }, Qa = { key: 2 }, Za = ["href"], eo = ["href"], to = {
  __name: "FoodDetailModal",
  props: { foodId: String },
  emits: ["close", "add"],
  setup(t, { emit: a }) {
    const n = t, u = a, d = U(n.foodId), i = U(100), r = U(Re()), v = U("unspecified"), c = U(null);
    fe(() => n.foodId, (se) => {
      d.value = se;
    }), fe(d, () => {
      c.value = null;
    });
    const m = H(() => ue[d.value]), $ = U("");
    async function P() {
      const se = d.value;
      $.value = "";
      try {
        await Ye(se);
      } catch (z) {
        d.value === se && ($.value = z.message);
      }
    }
    fe(d, P, { immediate: !0 });
    const f = H(() => da(ue[n.foodId])), b = H(() => Xe.some((se) => typeof m.value?.nutrients?.[se.id] != "number")), g = H(() => m.value?.__summary ? null : en(m.value, b.value ? c.value : null)), y = H(() => Wt([{ foodId: m.value.key, grams: Number(i.value), nutritionSnapshot: g.value }]).totals), _ = H(() => !m.value?.__summary && Number(i.value) >= 0.1 && Number(i.value) <= 5e3 && r.value && r.value <= Re()), { photo: C, loading: j, failed: L } = El(() => m.value), G = H(() => m.value?.imageCredit || C.value?.imageCredit || C.value);
    function J() {
      _.value && u("add", { foodId: m.value.key, grams: Number(i.value), date: r.value, meal: v.value, nutritionSnapshot: g.value });
    }
    return (se, z) => m.value ? (l(), ce(at, {
      key: 0,
      title: "食物详情",
      wide: "",
      onClose: z[6] || (z[6] = (K) => se.$emit("close"))
    }, {
      default: st(() => [
        e("div", ja, [
          e("figure", null, [
            M(Fn, {
              food: m.value,
              photo: p(C),
              loading: p(j),
              failed: p(L),
              label: !1,
              lazy: !1,
              class: "vb-food-detail-image"
            }, null, 8, ["food", "photo", "loading", "failed"])
          ]),
          e("div", null, [
            e("p", Ua, o(m.value.categoryName), 1),
            e("h1", null, o(p(Il)(m.value.key) || p(tn)(m.value)), 1),
            e("p", Da, o(p(zn)(m.value)), 1),
            e("span", Ra, o(m.value.source ? "数据库" : c.value ? "AI估算" : "数据不完整"), 1),
            f.value.length ? (l(), s("label", Pa, [
              z[7] || (z[7] = T("选择营养样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": z[0] || (z[0] = (K) => d.value = K),
                "aria-label": "选择营养样本"
              }, [
                f.value.some((K) => K.id === n.foodId) ? k("", !0) : (l(), s("option", {
                  key: 0,
                  value: n.foodId
                }, "当前食物 · " + o(p(ue)[n.foodId]?.source ? "数据库" : "通用估算"), 9, Na)),
                (l(!0), s(F, null, q(f.value, (K) => (l(), s("option", {
                  key: K.id,
                  value: K.id
                }, o(K.label), 9, Ta))), 128))
              ], 512), [
                [ze, d.value]
              ]),
              z[8] || (z[8] = e("small", null, "按实际品种和做法选择，不同样本分别计算。", -1))
            ])) : k("", !0)
          ])
        ]),
        b.value && !m.value.__summary ? (l(), s("details", Oa, [
          z[9] || (z[9] = e("summary", null, "查看估算依据与调整", -1)),
          M(Ca, {
            food: m.value,
            onResolved: z[1] || (z[1] = (K) => c.value = K)
          }, null, 8, ["food"])
        ])) : k("", !0),
        $.value ? (l(), s("p", Ma, [
          T(o($.value) + " ", 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: P
          }, "重试")
        ])) : k("", !0),
        e("form", {
          class: "vb-food-portion-form",
          onSubmit: lt(J, ["prevent"])
        }, [
          M(xl, {
            food: m.value,
            onChoose: z[2] || (z[2] = (K) => i.value = K)
          }, null, 8, ["food"]),
          e("div", za, [
            e("label", null, [
              z[10] || (z[10] = T("可食部重量", -1)),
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
              z[12] || (z[12] = T("记录日期", -1)),
              oe(e("input", {
                "onUpdate:modelValue": z[4] || (z[4] = (K) => r.value = K),
                type: "date",
                max: p(Re)(),
                required: ""
              }, null, 8, Fa), [
                [ke, r.value]
              ])
            ]),
            e("label", null, [
              z[13] || (z[13] = T("餐次", -1)),
              oe(e("select", {
                "onUpdate:modelValue": z[5] || (z[5] = (K) => v.value = K)
              }, [
                (l(!0), s(F, null, q(p(Lt), ([K, ge]) => (l(), s("option", {
                  key: K,
                  value: K
                }, o(ge), 9, La))), 128))
              ], 512), [
                [ze, v.value]
              ])
            ])
          ]),
          e("div", Ba, [
            (l(!0), s(F, null, q(p(Xe), (K) => (l(), s("div", {
              key: K.id
            }, [
              e("span", null, o(K.id === "carbs" ? "碳水" : K.name), 1),
              e("strong", null, [
                T(o(p(Kn)(y.value[K.id])) + " ", 1),
                y.value[K.id].value != null || y.value[K.id].range ? (l(), s("small", Va, o(K.unit), 1)) : k("", !0)
              ]),
              y.value[K.id].range ? (l(), s("small", qa, "AI估算")) : k("", !0)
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
            z[14] || (z[14] = T("添加记录", -1))
          ], 8, Ga),
          z[15] || (z[15] = e("small", { class: "vb-data-note" }, "加入本次选择，实际吃过后保存当天记录。", -1))
        ], 32),
        e("details", Ja, [
          z[20] || (z[20] = e("summary", null, "查看完整营养与依据", -1)),
          z[21] || (z[21] = e("p", null, "每100克可食部；未知值不按0计算。AI单值为参考估算，不是实测值；旧估算范围按上下限中点换算。", -1)),
          e("div", Ha, [
            e("div", Wa, [
              z[16] || (z[16] = e("span", null, "营养指标", -1)),
              z[17] || (z[17] = e("span", null, "每100克数据库值", -1)),
              e("span", null, "本份 " + o(i.value) + " 克", 1)
            ]),
            (l(!0), s(F, null, q(p(Kl), (K) => (l(), s("div", {
              key: K.id
            }, [
              e("span", null, o(K.name), 1),
              e("span", null, o(p(tt)(m.value.nutrients[K.id])) + " " + o(m.value.nutrients[K.id] != null ? K.unit : ""), 1),
              e("span", null, o(p(Kn)(y.value[K.id])) + " " + o(y.value[K.id].value != null || y.value[K.id].range ? K.unit : "") + o(y.value[K.id].range ? " · AI估算" : ""), 1)
            ]))), 128))
          ]),
          e("p", null, "完整样本：" + o(m.value.name), 1),
          m.value.source ? (l(), s("p", Ka, [
            e("a", {
              href: m.value.source.url,
              target: "_blank",
              rel: "noopener"
            }, o(m.value.source.name), 9, Ya),
            T(" · " + o(m.value.source.id) + " · " + o(m.value.source.license), 1),
            z[18] || (z[18] = e("br", null, null, -1)),
            T(o(m.value.source.description), 1)
          ])) : (l(), s("p", Xa, "当前食物无可靠配方成分表；仅显示已保存的AI宏量营养估算，其余未知。")),
          z[22] || (z[22] = e("p", null, "碳水为差减法，维A采用RAE，叶酸采用DFE；不同口径不直接换算。", -1)),
          G.value ? (l(), s("p", Qa, [
            z[19] || (z[19] = T("图片：", -1)),
            e("a", {
              href: G.value.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, o(G.value.title), 9, Za),
            T(" / " + o(G.value.author) + " · ", 1),
            e("a", {
              href: G.value.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, o(G.value.license), 9, eo),
            T(" · " + o(G.value.modifications), 1)
          ])) : k("", !0)
        ])
      ]),
      _: 1
    })) : k("", !0);
  }
}, no = { class: "vb-report-heading" }, lo = { class: "vb-small-label" }, so = { class: "vb-pill" }, ao = {
  key: 0,
  class: "vb-data-note"
}, oo = { key: 1 }, io = ["disabled"], ro = {
  key: 2,
  class: "vb-inline-warning"
}, uo = {
  key: 3,
  class: "vb-inline-warning"
}, co = { key: 4 }, vo = {
  key: 5,
  class: "vb-ai-progress vb-report-progress",
  role: "status"
}, mo = {
  key: 6,
  class: "vb-report-error",
  role: "alert"
}, po = ["disabled"], bo = {
  key: 7,
  class: "vb-feature-error"
}, fo = {
  key: 0,
  class: "vb-report-estimation",
  "aria-live": "polite"
}, go = { class: "vb-report-estimation-heading" }, yo = { class: "vb-pill" }, ho = {
  key: 0,
  class: "vb-report-estimation-list"
}, ko = { class: "vb-report-estimation-values" }, wo = {
  key: 1,
  class: "vb-intake-more"
}, $o = { class: "vb-report-comparison" }, _o = { key: 0 }, Co = { key: 1 }, Ao = { key: 2 }, So = { key: 3 }, Io = { key: 4 }, Eo = { key: 5 }, xo = { key: 6 }, jo = { key: 7 }, Uo = {
  key: 9,
  class: "vb-report-content"
}, Do = { class: "vb-report-summary" }, Ro = { class: "vb-inline-warning" }, Po = {
  key: 10,
  class: "vb-intake-more"
}, No = { class: "vb-report-meta" }, To = { key: 0 }, Oo = {
  __name: "AiReportModal",
  props: { report: Object, record: Object, stale: Boolean, error: String, date: String },
  emits: ["close", "retry", "record"],
  setup(t) {
    const a = t, n = H(() => a.report?.calculation?.targets || cl(a.report?.snapshot?.profile)), u = H(() => {
      const f = a.report?.snapshot, b = a.report?.calculation?.estimation?.foods || [];
      if (!f || !b.length) return f?.intake;
      const g = jn(f.entries || [], b, { model: a.report?.model, generatedAt: a.report?.generatedAt });
      return Wt(g);
    }), d = [
      ["overview", "摄入概况"],
      ["targetComparison", "与目标的关系"],
      ["foodMix", "食物搭配"],
      ["attention", "值得关注"],
      ["suggestions", "下一餐可以这样调整"]
    ], i = (f) => f ? new Date(f).toLocaleString("zh-CN", { hour12: !1 }) : "", r = H(() => (a.report?.snapshot?.entries || []).flatMap((f) => {
      const b = f.referenceConfirmed === !1 ? null : ue[f.foodId], g = Xe.filter((y) => {
        const _ = xn(f, b, y.id);
        return typeof _.value != "number" && !_.range;
      }).map((y) => y.id);
      return g.length ? [{ name: f.name, grams: f.grams, missing: g }] : [];
    })), v = H(() => a.report?.calculation?.estimation?.missingFoodCount ?? r.value.length), c = H(() => a.report?.calculation?.estimation?.foods || []), m = (f) => (f > 0 ? "+" : f < 0 ? "−" : "") + tt(Math.abs(f)), $ = (f) => m(Yl(f)), P = (f) => `${Object.values(f?.values || {}).some((g) => g && typeof g.value != "number" && typeof g.low == "number" && typeof g.high == "number") ? "旧估算范围按上下限中点换为单值参考；" : ""}${f?.assumption || ""}`;
    return (f, b) => (l(), ce(at, {
      title: "AI 营养分析",
      wide: "",
      onClose: b[5] || (b[5] = (g) => f.$emit("close"))
    }, {
      default: st(() => [
        e("div", no, [
          e("div", null, [
            e("span", lo, o(t.report?.date || t.record?.date || t.date), 1),
            b[6] || (b[6] = e("h3", null, "读懂这一天的饮食", -1))
          ]),
          e("span", so, o(t.report?.status === "complete" ? "分析完成" : t.report?.status === "pending" ? "分析中" : ["failed", "interrupted"].includes(t.report?.status) || t.error ? "未完成" : t.record ? "尚未生成" : "无饮食记录"), 1)
        ]),
        t.record ? (l(), s("p", ao, "饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。")) : k("", !0),
        t.record && !t.report && !t.error ? (l(), s("section", oo, [
          b[7] || (b[7] = e("p", null, "分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: b[0] || (b[0] = (g) => f.$emit("retry"))
          }, "开始AI分析", 8, io)
        ])) : k("", !0),
        t.stale && t.record && t.report?.status === "complete" ? (l(), s("p", ro, [
          b[8] || (b[8] = T("记录已更新，当前结果对应旧记录。", -1)),
          t.report?.status !== "pending" ? (l(), s("button", {
            key: 0,
            class: "vb-text-button",
            onClick: b[1] || (b[1] = (g) => f.$emit("retry"))
          }, "重新分析")) : k("", !0)
        ])) : k("", !0),
        !t.record && t.report ? (l(), s("p", uo, "当前没有对应的饮食记录，仍可查看已保存的报告快照。")) : t.record ? k("", !0) : (l(), s("section", co, [
          b[9] || (b[9] = e("h3", null, "所选日期还没有饮食记录", -1)),
          b[10] || (b[10] = e("p", null, "先保存一餐，再生成这一天的报告。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: b[2] || (b[2] = (g) => f.$emit("record"))
          }, "去记录饮食")
        ])),
        t.report?.status === "pending" ? (l(), s("div", vo, [
          b[12] || (b[12] = e("span", { class: "vb-loading-ring" }, null, -1)),
          e("div", null, [
            b[11] || (b[11] = e("strong", null, "正在分析饮食搭配与营养目标…", -1)),
            e("small", null, o(v.value ? "同时自动估算 " + v.value + " 项食物的缺失指标。" : "程序已计算营养汇总，维衡 AI 正在生成解释与建议。"), 1)
          ])
        ])) : k("", !0),
        t.error || ["failed", "interrupted"].includes(t.report?.status) ? (l(), s("div", mo, [
          e("h3", null, o(t.report?.status === "interrupted" ? "AI 分析已中断" : "AI 分析生成失败"), 1),
          e("p", null, o(t.error || t.report.error), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: b[3] || (b[3] = (g) => f.$emit("retry"))
          }, "重新分析", 8, po)
        ])) : k("", !0),
        t.report?.persistenceFailed ? (l(), s("p", bo, "报告暂时未写入浏览器数据库，请保留此页并检查存储权限。")) : k("", !0),
        t.report?.snapshot ? (l(), s(F, { key: 8 }, [
          b[16] || (b[16] = e("h3", { class: "vb-report-section-title" }, "今日摄入汇总", -1)),
          M(Pn, {
            summary: u.value || t.report.snapshot.intake,
            targets: n.value,
            estimating: t.report.status === "pending",
            details: ""
          }, null, 8, ["summary", "targets", "estimating"]),
          v.value ? (l(), s("section", fo, [
            e("div", go, [
              e("div", null, [
                e("h3", null, o(v.value === 1 ? "有 1 项食物缺少部分营养数据" : `有多项食物缺少部分营养数据（${v.value} 项）`), 1),
                b[13] || (b[13] = e("p", null, "缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。", -1))
              ]),
              e("span", yo, o(t.report?.status === "pending" ? "正在估算" : "AI 参考估算"), 1)
            ]),
            b[14] || (b[14] = e("p", { class: "vb-data-note" }, "缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。", -1)),
            c.value.length ? (l(), s("ul", ho, [
              (l(!0), s(F, null, q(c.value, (g) => (l(), s("li", {
                key: g.entryId
              }, [
                e("div", null, [
                  e("strong", null, o(g.name) + " · " + o(p(tt)(g.grams)) + " 克", 1),
                  e("small", null, o(P(g)), 1)
                ]),
                e("div", ko, [
                  (l(!0), s(F, null, q(p(Xe).filter((y) => p(Kt)(g.values[y.id], y.unit) !== null), (y) => (l(), s("span", {
                    key: y.id
                  }, o(y.id === "carbs" ? "碳水" : y.name) + " " + o(p(tt)(p(Kt)(g.values[y.id], y.unit))) + " " + o(y.unit), 1))), 128))
                ])
              ]))), 128))
            ])) : k("", !0)
          ])) : k("", !0),
          t.report.calculation?.comparison ? (l(), s("details", wo, [
            b[15] || (b[15] = e("summary", null, "查看与需求参考的比较", -1)),
            e("div", $o, [
              (l(!0), s(F, null, q(t.report.calculation.comparison, (g) => (l(), s("div", {
                key: g.id
              }, [
                e("span", null, o(g.id === "carbs" ? "碳水" : g.name), 1),
                g.estimatedRange?.delta ? (l(), s("strong", _o, " AI 估算参考差值：" + o($(g.estimatedRange.delta)) + " " + o(g.unit), 1)) : g.delta !== null ? (l(), s("strong", Co, o(g.delta > 0 ? "+" : "") + o(p(tt)(g.delta)) + " " + o(g.unit), 1)) : (l(), s("strong", Ao, o(g.estimatedRange || g.complete && g.target === null ? "缺少个人目标，无法计算差值" : "AI 估算尚未完成"), 1)),
                g.estimatedRange?.delta ? (l(), s("small", So, "按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。")) : g.estimatedRange && !g.estimatedRange.delta ? (l(), s("small", Io, "含AI单值估算，暂无适用个人目标。")) : g.delta !== null ? (l(), s("small", Eo, "记录合计减去全天目标，记录未必覆盖全天。")) : g.complete && g.target === null ? (l(), s("small", xo, "请完善个人营养档案后再查看与目标的差值。")) : (l(), s("small", jo, "数据不完整，暂不比较。"))
              ]))), 128))
            ])
          ])) : k("", !0)
        ], 64)) : k("", !0),
        t.report?.result ? (l(), s("div", Uo, [
          b[17] || (b[17] = e("span", { class: "vb-small-label" }, "AI 解释与建议", -1)),
          e("p", Do, o(t.report.result.summary), 1),
          (l(), s(F, null, q(d, ([g, y]) => e("section", { key: g }, [
            t.report.result[g]?.length ? (l(), s(F, { key: 0 }, [
              e("h3", null, o(y), 1),
              e("ul", null, [
                (l(!0), s(F, null, q(t.report.result[g], (_, C) => (l(), s("li", { key: C }, o(_), 1))), 128))
              ])
            ], 64)) : k("", !0)
          ])), 64)),
          e("p", Ro, "分析范围：" + o(t.report.result.scope || "仅针对已记录的食物，不能代替身体检测或专业诊疗。"), 1)
        ])) : k("", !0),
        t.report ? (l(), s("details", Po, [
          b[18] || (b[18] = e("summary", null, "查看分析信息", -1)),
          e("div", No, [
            e("span", null, "生成时间：" + o(i(t.report.generatedAt) || "尚未生成"), 1),
            t.report.model ? (l(), s("span", To, "由 " + o(p(ct)(t.report.model)) + " 生成", 1)) : k("", !0),
            e("span", null, "数据版本：" + o(t.report.dataVersion), 1),
            e("span", null, "食物库：" + o(t.report.snapshot?.intake?.dataVersion), 1),
            e("small", null, o(p(pl)), 1)
          ])
        ])) : k("", !0),
        t.report?.status === "complete" && t.record ? (l(), s("button", {
          key: 11,
          type: "button",
          class: "vb-button vb-button-quiet",
          onClick: b[4] || (b[4] = (g) => f.$emit("retry"))
        }, o(t.stale ? "用最新记录重新分析" : "重新分析这一天"), 1)) : k("", !0)
      ]),
      _: 1
    }));
  }
}, Mo = { class: "vb-credit-hint" }, zo = { key: 0 }, Fo = { key: 1 }, Lo = /* @__PURE__ */ it({
  __name: "CreditCostHint",
  props: {
    kind: {}
  },
  setup(t) {
    const a = t, n = In("openMembership"), u = H(() => Me(a.kind));
    return (d, i) => (l(), s("span", Mo, [
      t.kind === "photo" && p(je)?.guest && p(je).guestPhotos ? (l(), s("span", zo, "游客免费识别剩余 " + o(p(je).guestPhotos.remaining) + " / " + o(p(je).guestPhotos.limit) + " 次 · 本次消耗 " + o(p($n)(t.kind)) + " 分", 1)) : (l(), s("span", Fo, "当前积分 " + o(p(je)?.balance ?? "—") + " · 本次消耗 " + o(p($n)(t.kind)), 1)),
      u.value && p(n) ? (l(), s("button", {
        key: 2,
        class: "vb-text-button",
        type: "button",
        onClick: i[0] || (i[0] = //@ts-ignore
        (...r) => p(n) && p(n)(...r))
      }, "积分不足，" + o(p(je)?.todayClaimable ? "去领取" : "查看会员"), 1)) : k("", !0)
    ]));
  }
}), Ln = /* @__PURE__ */ Qe(Lo, [["__scopeId", "data-v-8c41adcf"]]);
function Cn(t) {
  const a = String(t || "");
  return /^(?:好的[，,\s]*)?pdf(?:格式)?[。.!！]?$/i.test(a.trim()) ? "pdf" : /^(?:好的[，,\s]*)?(?:word|docx)(?:格式)?[。.!！]?$/i.test(a.trim()) ? "docx" : !/(生成|导出|下载|保存|制作|整理|做成|转换|转成|给我|发我|用|格式|create|generate|export|download|save|make|convert)/i.test(a) || /^(什么是|如何|怎么|为什么|what\b|how\b|why\b)/i.test(a.trim()) ? null : [["pdf", /pdf/i], ["docx", /word|docx|\.doc\b/i], ["png", /png|长图|图片文档|图片格式|(?:导出|保存).{0,8}图片/i]].map(([u, d]) => ({ format: u, index: a.search(d) })).filter((u) => u.index >= 0).sort((u, d) => u.index - d.index)[0]?.format || null;
}
function Bo(t) {
  const a = String(t || "").trim(), n = /^\s*#{1,6}\s+\S/m.exec(a);
  if (!n || !n.index) return a;
  const u = a.slice(0, n.index), d = u.split(`
`).map((v) => v.trim()).filter((v) => v && !/^[-*_]{3,}$/.test(v)), i = /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i, r = /(身高|体重|年龄|孕期|哺乳|过敏|疾病|营养|能量|热量|kcal|蛋白|用药)/i;
  return i.test(u) && d.every((v) => /(PDF|Word|文件|附件|导出|下载|复制|格式)/i.test(v) && !r.test(v)) ? a.slice(n.index).trim() : a;
}
function pn(t) {
  const a = String(t || "").trim();
  return a.length < 400 && !/^\s*(?:#{1,6}\s|\|)/m.test(a) && /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i.test(a);
}
function Vo(t) {
  try {
    const a = new URL(t.trim());
    return ["https:", "http:"].includes(a.protocol) ? a.href : null;
  } catch {
    return null;
  }
}
function Ct(t) {
  const a = [], n = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let u = 0, d;
  for (; d = n.exec(t); ) {
    if (d.index > u && a.push(t.slice(u, d.index)), d[1] !== void 0) {
      const i = Vo(d[2]);
      a.push(i ? xe("a", { href: i, target: "_blank", rel: "noopener noreferrer" }, d[1]) : d[0]);
    } else d[3] !== void 0 ? a.push(xe("strong", null, d[3])) : a.push(xe("code", null, d[4]));
    u = n.lastIndex;
  }
  return u < t.length && a.push(t.slice(u)), a;
}
function Zn(t) {
  return t.trim().replace(/^\||\|$/g, "").split("|").map((a) => a.trim());
}
function el(t) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(t);
}
function qo(t) {
  const a = String(t || "").replace(/\r\n?/g, `
`).split(`
`), n = [];
  for (let u = 0; u < a.length; ) {
    const d = a[u];
    if (!d.trim()) {
      u++;
      continue;
    }
    const i = d.match(/^\s*(```|~~~)([^`]*)$/);
    if (i) {
      const m = [], $ = i[2].trim().replace(/[^a-z0-9_-]/gi, "").slice(0, 30);
      for (u++; u < a.length && !a[u].trimStart().startsWith(i[1]); ) m.push(a[u++]);
      u < a.length && u++, n.push(xe("pre", null, xe("code", { class: $ ? `language-${$}` : void 0 }, m.join(`
`))));
      continue;
    }
    const r = d.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
    if (r) {
      n.push(xe(`h${r[1].length}`, null, Ct(r[2]))), u++;
      continue;
    }
    if (u + 1 < a.length && d.includes("|") && el(a[u + 1])) {
      const m = Zn(d), $ = [];
      for (u += 2; u < a.length && a[u].trim() && a[u].includes("|"); ) $.push(Zn(a[u++]));
      n.push(xe("div", { class: "vb-markdown-table-wrap" }, xe("table", null, [
        xe("thead", null, xe("tr", null, m.map((P) => xe("th", null, Ct(P))))),
        xe("tbody", null, $.map((P) => xe("tr", null, m.map((f, b) => xe("td", null, Ct(P[b] || ""))))))
      ])));
      continue;
    }
    const v = d.match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
    if (v) {
      const m = !!v[2], $ = [];
      for (; u < a.length; ) {
        const P = a[u].match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
        if (!P || !!P[2] !== m) break;
        $.push(xe("li", null, Ct(P[3]))), u++;
      }
      n.push(xe(m ? "ol" : "ul", null, $));
      continue;
    }
    const c = [d];
    for (u++; u < a.length && a[u].trim() && !/^\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|```|~~~)/.test(a[u]) && !(u + 1 < a.length && a[u].includes("|") && el(a[u + 1])); ) c.push(a[u++]);
    n.push(xe("p", null, Ct(c.join(`
`))));
  }
  return n;
}
const Ht = it({
  name: "SafeMarkdown",
  props: { content: { type: String, default: "" } },
  setup(t) {
    return () => xe("div", { class: "vb-safe-markdown" }, qo(t.content));
  }
}), Go = ["aria-busy"], Jo = {
  class: "vb-chat-export-options",
  "aria-label": "下载计划"
}, Ho = ["href", "download", "title"], Wo = ["disabled", "onClick"], Ko = {
  key: 0,
  role: "status"
}, Yo = {
  key: 1,
  role: "alert"
}, Xo = { key: 2 }, Qo = {
  __name: "ChatMessageExport",
  props: { content: { type: String, required: !0 }, question: { type: String, default: "" }, auto: Boolean },
  emits: ["retry"],
  setup(t, { emit: a }) {
    const n = t, u = a, d = U({}), i = U(""), r = U(""), v = U("");
    let c = 0, m = !1, $ = !1;
    const P = H(() => Cn(n.question)), f = H(() => i.value || P.value || "pdf"), b = H(() => ({ pdf: "PDF", docx: "Word", png: "图片" })[f.value]), g = H(() => d.value[f.value]), y = H(() => Bo(n.content));
    function _() {
      for (const L of Object.values(d.value)) setTimeout(() => URL.revokeObjectURL(L.url), 3e4);
      d.value = {};
    }
    async function C(L = f.value) {
      if (r.value || d.value[L]) {
        d.value[L] && (i.value = L);
        return;
      }
      const G = c, J = y.value, se = n.question;
      i.value = L, r.value = L, v.value = "";
      try {
        if (P.value && pn(J)) throw new Error("尚未生成文档正文，请重新生成。");
        const { createChatExport: z, preparedChatDownload: K } = await import("./chatExport-BCM5BWUu.js");
        if (G !== c) return;
        const ge = await z(L, J, { question: se });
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
        $ = !1, m && n.auto && P.value && C(P.value);
      }, 0)));
    }
    return fe(() => [n.content, n.question], () => {
      c++, _(), i.value = "", r.value = "", v.value = "", j();
    }), fe(() => n.auto, j), Ge(() => {
      m = !0, j();
    }), Be(() => {
      m = !1, c++, _();
    }), (L, G) => P.value ? (l(), s("div", {
      key: 0,
      class: "vb-chat-document",
      "aria-label": "计划正文与下载",
      "aria-busy": !!r.value
    }, [
      M(p(Ht), {
        class: "vb-chat-document-body",
        content: y.value
      }, null, 8, ["content"]),
      e("div", Jo, [
        (l(), s(F, null, q([["pdf", "PDF"], ["docx", "Word"], ["png", "长图"]], ([J, se]) => (l(), s(F, { key: J }, [
          d.value[J] ? (l(), s("a", {
            key: 0,
            href: d.value[J].url,
            download: d.value[J].filename,
            title: d.value[J].filename
          }, o(J === "png" ? "保存长图" : "下载 " + se), 9, Ho)) : (l(), s("button", {
            key: 1,
            type: "button",
            disabled: !!r.value,
            onClick: (z) => C(J)
          }, o(r.value === J ? "正在生成…" : "生成 " + se), 9, Wo))
        ], 64))), 64))
      ]),
      g.value ? (l(), s("small", Ko, o(b.value) + " 文件已生成", 1)) : k("", !0),
      v.value ? (l(), s("div", Yo, [
        e("p", null, o(v.value), 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: G[0] || (G[0] = (J) => p(pn)(y.value) ? u("retry") : C())
        }, o(p(pn)(y.value) ? "重新生成正文" : "重试生成文件"), 1)
      ])) : k("", !0),
      g.value?.pageCount ? (l(), s("small", Xo, "内容较长，" + o(g.value.pageCount) + " 张图片已打包为 ZIP。", 1)) : k("", !0)
    ], 8, Go)) : k("", !0);
  }
}, Zo = /* @__PURE__ */ Qe(Qo, [["__scopeId", "data-v-3fcab6f8"]]);
function ei({ viewport: t, isActive: a = () => !0, onChange: n = () => {
}, threshold: u = 64 }) {
  let d = !0;
  const i = () => a() && t() && t().clientHeight > 0, r = ($) => Math.max(0, $.scrollHeight - $.clientHeight - $.scrollTop);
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
function ti({ viewport: t, content: a, active: n, thread: u, messages: d }) {
  const i = U(!1), r = ei({ viewport: () => t.value, isActive: () => n.value, onChange: (y) => i.value = y });
  let v = !1, c = !1, m = !1, $, P;
  function f(y = !1) {
    m = m || y, !(!v || c) && (c = !0, qe(() => {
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
  function b() {
    P?.disconnect(), t.value && P?.observe(t.value), a.value && P?.observe(a.value), f();
  }
  const g = () => f();
  return fe(d, () => f(), { deep: !0, flush: "post" }), fe([u, n], () => f(!0), { flush: "post" }), fe([t, a], b, { flush: "post" }), Ge(() => {
    v = !0, typeof ResizeObserver < "u" && (P = new ResizeObserver(g)), b(), window.addEventListener("resize", g), f(!0);
  }), Be(() => {
    v = !1, P?.disconnect(), $ !== void 0 && cancelAnimationFrame($), window.removeEventListener("resize", g);
  }), { showJump: i, onScroll: r.onScroll, onContentLoad: g, jumpToLatest: () => f(!0) };
}
function ni({ root: t, header: a, composer: n, onResize: u = () => {
} }) {
  let d, i, r = !1, v = -1, c = -1;
  function m() {
    if (i = void 0, !r || !t.value) return;
    const f = Math.ceil(a.value?.getBoundingClientRect().height || 0), b = Math.ceil(n.value?.getBoundingClientRect().height || 0);
    !f || !b || f === v && b === c || (v = f, c = b, t.value.style.setProperty("--vb-chat-header-height", f + "px"), t.value.style.setProperty("--vb-chat-composer-height", b + "px"), u());
  }
  function $() {
    r && i === void 0 && (i = requestAnimationFrame(m));
  }
  function P() {
    d?.disconnect();
    for (const f of [a.value, n.value]) f && d?.observe(f);
    $();
  }
  fe([t, a, n], P, { flush: "post" }), Ge(() => {
    r = !0, typeof ResizeObserver < "u" && (d = new ResizeObserver($)), P(), window.addEventListener("resize", $, { passive: !0 });
  }), Be(() => {
    r = !1, d?.disconnect(), window.removeEventListener("resize", $), i !== void 0 && cancelAnimationFrame(i);
  });
}
function li(t, a, n) {
  return t.push({ id: a, role: "assistant", content: "", status: "sending", createdAt: n }), t[t.length - 1];
}
function tl(t, a = {}, n = []) {
  const u = new Set(n), d = {};
  for (const i of new Set((t.threads || []).map((r) => r.date))) {
    const r = (t.threads || []).filter(($) => $.date === i).sort(($, P) => String(P.createdAt || "").localeCompare(String($.createdAt || ""))), v = r.find(($) => $.id === a[i]), c = r.find(($) => $.id === t.activeByDate?.[i]), m = v && (v.messages?.length || u.has(v.id)) ? v : c?.messages?.length ? c : r.find(($) => $.messages?.length) || v || c || r[0];
    m && (d[i] = m.id);
  }
  return d;
}
const si = 24e3, nl = 220;
function ai(t, a) {
  const n = Date.parse(t || a || "");
  return Number.isFinite(n) ? n : 0;
}
function ll(t) {
  const a = String(t || "").trim();
  return a.length > nl ? `${a.slice(0, nl)}…` : a;
}
function oi(t, a, n = !0) {
  if (!n || !Array.isArray(t)) return "";
  const u = [];
  for (const r of t) {
    if (!r || r.id === a || !Array.isArray(r.messages)) continue;
    const v = r.messages;
    for (let c = 0; c < v.length - 1; c++) {
      const m = v[c], $ = v[c + 1];
      if (m?.role !== "user" || $?.role !== "assistant" || m.status !== "complete" || $.status !== "complete" || m.attachments?.length || $.attachments?.length) continue;
      const P = ll(m.content), f = ll($.content);
      !P || !f || (u.push({
        date: typeof r.date == "string" ? r.date : "",
        time: ai(m.createdAt, r.createdAt),
        user: P,
        assistant: f
      }), c++);
    }
  }
  const d = u.sort((r, v) => r.time - v.time).slice(-50);
  let i = d.map((r) => `${r.date ? `日期 ${r.date}：` : ""}用户：${r.user}
助手：${r.assistant}`).join(`

`);
  for (; i.length > si && d.length; )
    d.shift(), i = d.map((r) => `${r.date ? `日期 ${r.date}：` : ""}用户：${r.user}
助手：${r.assistant}`).join(`

`);
  return i;
}
function ii(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || jt(t)) return null;
  const a = (i) => i == null || i === "" ? void 0 : Number(i), n = a(t.age), u = a(t.height), d = a(t.weight);
  return {
    sex: t.sex || "",
    ...n !== void 0 ? { age: n } : {},
    ...u !== void 0 ? { height: u } : {},
    ...d !== void 0 ? { weight: d } : {},
    activity: t.activity,
    ...a(t.ageMonths) !== void 0 ? { ageMonths: a(t.ageMonths) } : {},
    ...t.physiologicalStage ? { physiologicalStage: t.physiologicalStage } : {}
  };
}
const ri = 3, ui = 24e3, sl = 6e4, di = 8e5, ci = 6, vi = ".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt,.md,.csv,.json,.log";
function jl(t) {
  const a = String(t.name || "").split(".").pop().toLowerCase(), n = ["jpg", "jpeg", "png", "webp"].includes(a) ? "image" : ["pdf", "docx", "txt", "md", "csv", "json", "log"].includes(a) ? "document" : null;
  if (!n) throw new Error("支持 JPG、PNG、WebP、PDF、DOCX、TXT、MD、CSV 和 JSON 文件。");
  if (!t.size) throw new Error("这个文件是空的，请重新选择。");
  if (t.size > (n === "image" ? 8 : 10) * 1024 * 1024)
    throw new Error(n === "image" ? "单张照片不能超过 8 MB。" : "单个文件不能超过 10 MB。");
  return n;
}
function mi(t) {
  const a = String(t).replace(/\u0000/g, "").trim();
  if (!a) throw new Error("没有读取到文字。扫描版 PDF 请改为上传页面截图。");
  if (a.length > ui) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
  return a;
}
let At;
function pi() {
  return At || (At = new Promise((t, a) => {
    if (!globalThis.indexedDB) {
      a(new Error("浏览器无法保存聊天附件，请检查隐私设置。"));
      return;
    }
    const n = indexedDB.open(as("weiheng.chat-attachments.v1"), 1);
    n.onupgradeneeded = () => n.result.createObjectStore("attachments", { keyPath: "id" }), n.onsuccess = () => {
      const u = n.result;
      u.onversionchange = () => {
        u.close(), At = void 0;
      }, t(u);
    }, n.onerror = n.onblocked = () => a(new Error("无法打开聊天附件存储，请检查浏览器隐私设置。"));
  }).catch((t) => {
    throw At = void 0, t;
  })), At;
}
async function Qt(t, a) {
  const n = await pi();
  if (t === "readwrite" && ht()) throw new Error("正在重置本地数据，已停止保存附件。");
  return new Promise((u, d) => {
    const i = n.transaction("attachments", t), r = a(i.objectStore("attachments"));
    i.oncomplete = () => u(r.result), i.onerror = i.onabort = () => d(new Error("聊天附件保存失败，可能本地存储空间不足。"));
  });
}
const bi = (t) => Qt("readwrite", (a) => a.put(t));
async function bn(t) {
  const a = await Qt("readonly", (u) => u.get(t));
  if (a) return a;
  const n = await bs("chat-image", t);
  if (n)
    return await Qt("readwrite", (u) => u.put(n)), n;
}
async function Mt(t) {
  const a = await Qt("readwrite", (n) => n.delete(t));
  return await ps("chat-image", t), a;
}
function fi(t) {
  return new Promise((a, n) => {
    const u = new FileReader();
    u.onload = () => a(String(u.result)), u.onerror = () => n(new Error("照片读取失败，请重新选择。")), u.readAsDataURL(t);
  });
}
async function gi(t) {
  const a = await createImageBitmap(t).catch(() => {
    throw new Error("照片无法读取，请换用 JPG、PNG 或 WebP。");
  });
  try {
    if (a.width * a.height > 4e7) throw new Error("照片分辨率过大，请缩小后上传。");
    const n = document.createElement("canvas"), u = Math.min(1, 1600 / Math.max(a.width, a.height));
    n.width = Math.max(1, Math.round(a.width * u)), n.height = Math.max(1, Math.round(a.height * u));
    const d = n.getContext("2d");
    if (!d) throw new Error("浏览器暂不支持照片处理。");
    d.fillStyle = "#fff", d.fillRect(0, 0, n.width, n.height), d.drawImage(a, 0, 0, n.width, n.height);
    for (const i of [0.85, 0.68, 0.5]) {
      const r = await new Promise((c, m) => n.toBlob(($) => $ ? c($) : m(new Error("照片压缩失败。")), "image/jpeg", i)), v = await fi(r);
      if (v.length <= di) return v;
    }
    throw new Error("照片压缩后仍然过大，请裁剪后重试。");
  } finally {
    a.close();
  }
}
async function yi(t) {
  const a = await import("./pdf-jk_a9_-5.js");
  a.GlobalWorkerOptions.workerSrc = "/content-dist/pdf.worker.min.js";
  const n = a.getDocument({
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
async function hi(t) {
  const { unzipSync: a, strFromU8: n } = await import("./browser-CJhYS1h6.js"), u = a(new Uint8Array(await t.arrayBuffer()), {
    filter: (i) => i.name === "word/document.xml" && i.originalSize <= 4 * 1024 * 1024
  });
  if (!u["word/document.xml"]) throw new Error("Word 文件无效或内容过大，请另存为 DOCX 或 TXT 后重试。");
  const d = new DOMParser().parseFromString(n(u["word/document.xml"]), "application/xml");
  if (d.querySelector("parsererror")) throw new Error("Word 文件内容无法读取。");
  return Array.from(d.getElementsByTagNameNS("*", "p")).map((i) => Array.from(i.getElementsByTagNameNS("*", "*")).map((r) => r.localName === "t" ? r.textContent || "" : r.localName === "tab" ? "	" : r.localName === "br" ? `
` : "").join("")).join(`
`);
}
async function ki(t, a) {
  const n = jl(t), u = { id: a, kind: n, name: t.name.slice(0, 180), size: t.size, mimeType: t.type };
  if (n === "image") return { ...u, mimeType: "image/jpeg", dataUrl: await gi(t) };
  const d = t.name.split(".").pop()?.toLowerCase();
  let i;
  try {
    if (d === "pdf") i = await yi(t);
    else if (d === "docx") i = await hi(t);
    else {
      const r = new Uint8Array(await t.arrayBuffer());
      i = new TextDecoder().decode(r), i.includes("�") && (i = new TextDecoder("gb18030").decode(r));
    }
  } catch (r) {
    throw new Error(r instanceof Error && /[\u4e00-\u9fff]/.test(r.message) ? r.message : "文件无法读取，请确认文件完整，或另存为 TXT 后重试。");
  }
  return { ...u, text: mi(i) };
}
const wi = { class: "vb-simple-actions" }, $i = { class: "vb-simple-date" }, _i = ["max", "disabled"], Ci = { class: "vb-simple-options" }, Ai = { "aria-label": "对话选项" }, Si = { class: "vb-simple-options-panel" }, Ii = {
  key: 0,
  class: "vb-simple-history"
}, Ei = ["value", "disabled"], xi = ["value"], ji = ["value"], Ui = { class: "vb-memory-toggle" }, Di = ["disabled"], Ri = { class: "vb-simple-starters" }, Pi = ["onClick"], Ni = { class: "vb-simple-context" }, Ti = {
  key: 0,
  class: "vb-simple-avatar",
  "aria-label": "维衡 AI"
}, Oi = { class: "vb-simple-message-body" }, Mi = {
  key: 0,
  class: "vb-chat-sent-attachments"
}, zi = ["aria-label", "onClick"], Fi = ["src", "alt"], Li = {
  key: 1,
  class: "vb-simple-loading"
}, Bi = {
  key: 2,
  class: "vb-simple-text"
}, Vi = {
  class: "vb-simple-error",
  role: "alert"
}, qi = ["disabled", "onClick"], Gi = {
  key: 4,
  class: "vb-simple-text"
}, Ji = {
  key: 7,
  class: "vb-chat-search-status",
  role: "status"
}, Hi = {
  key: 8,
  class: "vb-chat-search-warning"
}, Wi = {
  key: 9,
  class: "vb-chat-sources"
}, Ki = ["href"], Yi = {
  key: 10,
  class: "vb-chat-sources"
}, Xi = ["href"], Qi = { key: 0 }, Zi = {
  key: 11,
  class: "vb-simple-message-meta"
}, er = { class: "vb-simple-composer-inner" }, tr = {
  key: 0,
  class: "vb-simple-tools"
}, nr = { class: "vb-simple-quick" }, lr = { class: "vb-simple-quick-panel" }, sr = ["onClick"], ar = {
  key: 0,
  class: "vb-simple-status",
  role: "status"
}, or = ["accept"], ir = {
  key: 0,
  class: "vb-chat-draft-attachments",
  "aria-label": "待发送附件"
}, rr = ["disabled", "aria-label", "onClick"], ur = ["src", "alt"], dr = {
  key: 0,
  role: "status"
}, cr = {
  key: 1,
  role: "alert"
}, vr = { key: 2 }, mr = ["aria-label", "onClick"], pr = { class: "vb-simple-editor-bottom" }, br = { class: "vb-chat-input-tools" }, fr = {
  class: "vb-chat-search-toggle",
  title: "开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。"
}, gr = ["disabled"], yr = {
  key: 1,
  class: "vb-simple-notice",
  role: "alert"
}, hr = ["role"], kr = { class: "vb-simple-footnote" }, wr = { class: "vb-simple-privacy" }, $r = { class: "vb-reset-actions" }, _r = ["src", "alt"], Cr = {
  key: 1,
  class: "vb-chat-text-preview"
}, Ar = { class: "vb-data-note" }, al = "weiheng.ai-diet-chat.v1", Sr = /* @__PURE__ */ it({
  __name: "AiDietAssistantPage",
  props: {
    active: { type: Boolean, default: !0 },
    records: { default: () => [] },
    targets: { default: null },
    profile: { default: null },
    initialDate: { default: "" }
  },
  setup(t) {
    const a = t, n = [
      "分析今天已记录的营养摄入，并说明数据完整性。",
      "查看已记录食物的维生素和矿物质摄入情况，缺失数据请说明。",
      "解释我的营养参考值及其适用范围。",
      "根据饮食记录安排下一餐，先询问必要的就餐条件。"
    ];
    function u() {
      return typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    function d(R) {
      return Array.isArray(R) ? R.flatMap((x) => {
        if (!x || typeof x != "object") return [];
        const A = x;
        try {
          const W = new URL(String(A.url || ""));
          return ["https:", "http:"].includes(W.protocol) ? [{
            title: typeof A.title == "string" ? A.title.slice(0, 180) : "网页来源",
            url: W.href,
            siteName: typeof A.siteName == "string" ? A.siteName.slice(0, 100) : void 0,
            date: typeof A.date == "string" ? A.date.slice(0, 40) : void 0
          }] : [];
        } catch {
          return [];
        }
      }).slice(0, 5) : [];
    }
    function i(R) {
      return Array.isArray(R) ? R.flatMap((x) => {
        if (!x || typeof x != "object") return [];
        const A = x;
        try {
          const W = new URL(String(A.url || ""));
          return W.protocol !== "https:" || typeof A.id != "string" || typeof A.title != "string" ? [] : [{
            id: A.id.slice(0, 80),
            title: A.title.slice(0, 180),
            sourceTitle: typeof A.sourceTitle == "string" ? A.sourceTitle.slice(0, 180) : void 0,
            version: typeof A.version == "string" ? A.version.slice(0, 100) : "",
            url: W.href,
            summary: typeof A.summary == "string" ? A.summary.slice(0, 1200) : "",
            kind: typeof A.kind == "string" ? A.kind.slice(0, 40) : "本地整理摘要",
            matchedTerms: Array.isArray(A.matchedTerms) ? A.matchedTerms.filter((ie) => typeof ie == "string").slice(0, 8) : [],
            rank: typeof A.rank == "number" ? A.rank : void 0
          }];
        } catch {
          return [];
        }
      }).slice(0, 3) : [];
    }
    function r() {
      try {
        const R = JSON.parse(Te.getItem(al) || "null");
        if (!R || typeof R != "object") return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1 };
        const x = R, A = Array.isArray(x.threads) ? x.threads.flatMap((ie) => {
          if (!ie || typeof ie != "object") return [];
          const ee = ie;
          return typeof ee.id != "string" || !Ke(ee.date) || !Array.isArray(ee.messages) ? [] : [{
            id: ee.id,
            date: ee.date,
            createdAt: typeof ee.createdAt == "string" ? ee.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
            messages: ee.messages.filter((de) => !!(de && typeof de == "object" && ["user", "assistant"].includes(de.role) && typeof de.content == "string")).map((de) => ({
              ...de,
              status: de.status === "sending" ? "failed" : de.status,
              error: de.status === "sending" ? "页面刷新时请求中断。点击重试可继续这条问题。" : de.error,
              webSearch: typeof de.webSearch == "boolean" ? de.webSearch : void 0,
              webSearchStatus: typeof de.webSearchStatus == "string" ? de.webSearchStatus.slice(0, 80) : void 0,
              webSearchWarning: typeof de.webSearchWarning == "string" ? de.webSearchWarning.slice(0, 160) : void 0,
              webSources: d(de.webSources),
              localSources: i(de.localSources)
            }))
          }];
        }) : [], W = x.activeByDate && typeof x.activeByDate == "object" ? Object.fromEntries(Object.entries(x.activeByDate).filter(([ie, ee]) => Ke(ie) && typeof ee == "string")) : {};
        return { threads: A.slice(-60), activeByDate: W, memoryEnabled: x.memoryEnabled !== !1, webSearchEnabled: x.webSearchEnabled === !0 };
      } catch {
        return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1 };
      }
    }
    const v = r(), c = U(v.threads), m = U(tl(v, v.activeByDate)), $ = /* @__PURE__ */ new Set(), P = U(v.memoryEnabled), f = U(v.webSearchEnabled), b = U(Re());
    fe(() => a.initialDate, (R) => {
      R && Ke(R) && R <= Re() && (b.value = R);
    });
    const g = U(""), y = U(null), _ = U([]), C = U({}), j = U(null), L = H(() => _.value.some((R) => R.status === "ready"));
    let G = 0;
    const J = U(""), se = U(""), z = U(!1), K = U(null), ge = U(null), ve = U(null), me = U(null), Z = U(null), he = H(() => c.value.some((R) => R.messages.some((x) => x.status === "sending"))), pe = H(() => a.records.find((R) => R.date === b.value)), Ae = H(() => pe.value?.entries || []), Ee = H(() => ({
      energy: typeof a.targets?.tdee == "number" ? a.targets.tdee : null,
      protein: a.targets?.macros?.find((R) => R.id === "protein")?.grams ?? null,
      carbs: a.targets?.macros?.find((R) => R.id === "carbs")?.grams ?? null,
      fat: a.targets?.macros?.find((R) => R.id === "fat")?.grams ?? null
    })), Ie = H(() => c.value.find((R) => R.id === m.value[b.value])), X = H(() => Ie.value?.messages || []), { showJump: S, onScroll: w, onContentLoad: h, jumpToLatest: N } = ti({ viewport: me, content: Z, active: H(() => a.active), thread: H(() => Ie.value?.id), messages: X });
    ni({ root: K, header: ge, composer: ve, onResize: h });
    const D = H(() => c.value.filter((R) => R.messages.length).sort((R, x) => x.createdAt.localeCompare(R.createdAt)));
    function le(R) {
      const x = R.target.value, A = c.value.find((W) => W.id === x);
      A && (b.value = A.date, m.value[A.date] = A.id);
    }
    function ae(R) {
      const x = X.value, A = x.findIndex((W) => W.id === R);
      return x.slice(0, A).reverse().find((W) => W.role === "user")?.content || "";
    }
    function re(R) {
      const { id: x, kind: A, name: W, size: ie, mimeType: ee } = R;
      return { id: x, kind: A, name: W, size: ie, mimeType: ee };
    }
    function ye(R) {
      return R >= 1024 * 1024 ? `${(R / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(R / 1024))} KB`;
    }
    async function B(R) {
      const x = G;
      se.value = "";
      for (const A of R) {
        if (x !== G) break;
        if (_.value.length >= ri) {
          se.value = "每条消息最多添加 3 个附件。";
          break;
        }
        let W;
        try {
          W = jl(A);
        } catch (ee) {
          se.value = ee instanceof Error ? ee.message : "这个文件暂不支持。";
          continue;
        }
        const ie = u();
        _.value.push({ id: ie, kind: W, name: A.name.slice(0, 180), size: A.size, mimeType: A.type, status: "reading" });
        try {
          const ee = await ki(A, ie);
          if (!_.value.some((Ue) => Ue.id === ie)) continue;
          if (_.value.reduce((Ue, Pe) => Ue + (Pe.value?.text?.length || 0), ee.text?.length || 0) > sl) throw new Error("本条消息的附件文字总量不能超过 60,000 字。");
          await bi(ee);
          const $e = _.value.find((Ue) => Ue.id === ie);
          if (!$e) {
            await Mt(ie);
            continue;
          }
          C.value[ie] = ee, $e.value = ee, $e.status = "ready";
        } catch (ee) {
          const de = _.value.find(($e) => $e.id === ie);
          de && (de.status = "failed", de.error = ee instanceof Error ? ee.message : "附件读取失败，请重新选择。");
        }
      }
    }
    function E(R) {
      const x = R.target, A = Array.from(x.files || []);
      x.value = "", B(A);
    }
    function I(R) {
      const x = Array.from(R.clipboardData?.files || []).filter((A) => A.type.startsWith("image/"));
      x.length && (R.preventDefault(), B(x));
    }
    function Q(R) {
      R.dataTransfer?.types.includes("Files") && R.preventDefault();
    }
    function ne(R) {
      const x = Array.from(R.dataTransfer?.files || []);
      x.length && (R.preventDefault(), B(x));
    }
    function be(R) {
      _.value = _.value.filter((x) => x.id !== R), delete C.value[R], Mt(R).catch(() => {
        se.value = "本地附件未能移除，请检查存储设置。";
      });
    }
    function rt() {
      const R = _.value.flatMap((A) => A.status === "ready" && A.value ? [A.value] : []), x = new Set(R.map((A) => A.id));
      return _.value = _.value.filter((A) => !x.has(A.id)), R;
    }
    async function Se(R) {
      try {
        const x = C.value[R.id] || await bn(R.id);
        if (!x) throw new Error("附件已不在本地存储中，请重新添加。");
        j.value = x;
      } catch (x) {
        se.value = x instanceof Error ? x.message : "无法预览附件。";
      }
    }
    const kt = U(0), Ut = () => {
      kt.value++;
    };
    window.addEventListener("weiheng-media-synced", Ut), Be(() => window.removeEventListener("weiheng-media-synced", Ut)), fe(() => [X.value.flatMap((R) => R.attachments || []).map((R) => R.id).join(","), kt.value], async () => {
      for (const R of X.value.flatMap((x) => x.attachments || []))
        if (!C.value[R.id])
          try {
            const x = await bn(R.id);
            x && (C.value[R.id] = x);
          } catch {
          }
    }, { immediate: !0 });
    function vt(R) {
      const x = { id: u(), date: R, createdAt: (/* @__PURE__ */ new Date()).toISOString(), messages: [] };
      if (c.value.push(x), c.value.length > 60) {
        const A = c.value.splice(0, c.value.length - 60);
        Dt(A.flatMap((W) => W.messages));
      }
      return m.value[R] = x.id, x;
    }
    function Dt(R) {
      for (const x of R.flatMap((A) => A.attachments || []))
        delete C.value[x.id], Mt(x.id).catch(() => {
          J.value = "部分旧附件未能清理，请检查浏览器存储设置。";
        });
    }
    function Ze(R) {
      const x = m.value[R];
      if (x && c.value.some((W) => W.id === x)) return;
      const A = c.value.filter((W) => W.date === R).sort((W, ie) => ie.createdAt.localeCompare(W.createdAt))[0];
      A ? m.value[R] = A.id : vt(R);
    }
    Ze(b.value), fe(b, (R) => {
      if (!Ke(R) || R > Re()) {
        b.value = Re();
        return;
      }
      Ze(R), se.value = "";
    });
    let wt = !1, mt = !1;
    function pt() {
      if (he.value) {
        mt = !0;
        return;
      }
      mt = !1, wt = !0;
      const R = r();
      c.value = R.threads, m.value = tl(R, m.value, [...$]), P.value = R.memoryEnabled, f.value = R.webSearchEnabled, Ze(b.value), qe(() => {
        wt = !1;
      });
    }
    window.addEventListener("weiheng-chat-synced", pt), Be(() => window.removeEventListener("weiheng-chat-synced", pt));
    let Je;
    function He() {
      if (Je && clearTimeout(Je), Je = void 0, !ht())
        try {
          Te.setItem(al, JSON.stringify({ threads: c.value, activeByDate: m.value, memoryEnabled: P.value, webSearchEnabled: f.value })), J.value = "";
        } catch {
          J.value = "浏览器未能保存对话记录；请检查本地存储空间或隐私设置。";
        }
    }
    function ln() {
      wt || (Je && clearTimeout(Je), Je = setTimeout(He, 160));
    }
    fe([c, m, P, f], ln, { deep: !0 });
    function bt() {
      He();
    }
    typeof window < "u" && (window.addEventListener("pagehide", bt), window.addEventListener("weiheng-chat-flush", bt)), Be(() => {
      He(), typeof window < "u" && (window.removeEventListener("pagehide", bt), window.removeEventListener("weiheng-chat-flush", bt));
    });
    let Oe;
    function Rt() {
      const R = Oe;
      R && (Oe = void 0, R.controller.abort(), R.assistantMessage.status === "sending" && (R.assistantMessage.status = "failed", R.assistantMessage.error = "这条回复已被新消息打断。你可以继续聊天，也可以重试这条问题。"), He());
    }
    function Pt(R) {
      const x = new Date(R);
      return Number.isNaN(x.getTime()) ? "新对话" : x.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    }
    function Nt(R) {
      const x = new Date(R);
      return Number.isNaN(x.getTime()) ? "" : x.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    }
    function $t() {
      return Ae.value.map((R) => ({
        foodId: R.foodId,
        name: R.name,
        grams: R.grams,
        meal: R.meal,
        referenceConfirmed: R.referenceConfirmed,
        source: R.source,
        nutritionSnapshot: R.nutritionSnapshot
      }));
    }
    async function Y(R, x) {
      const A = R.slice(0, x).filter(($e) => $e.status === "complete"), W = [];
      for (const { role: $e, content: Ue, attachments: Pe } of A) {
        const We = { role: $e, content: Ue.slice(0, 1200), attachments: Pe };
        $e === "user" ? W.at(-1)?.role === "user" ? W[W.length - 1] = We : W.push(We) : W.at(-1)?.role === "user" && W.push(We);
      }
      for (; W[0]?.role !== "user"; ) W.shift();
      const ie = W.slice(-11);
      for (; ie.reduce(($e, Ue) => $e + Ue.content.length, 0) > 9e3; ) ie.splice(0, 2);
      let ee = 0, de = 0;
      for (let $e = ie.length - 1; $e >= 0; $e--) {
        const Ue = ie[$e], Pe = [];
        let We = !1;
        for (const Tt of Ue.attachments || []) {
          const et = C.value[Tt.id] || await bn(Tt.id);
          if (!et) {
            if ($e === ie.length - 1) throw new Error("找不到这条问题的本地附件，请重新添加后发送。");
            We = !0;
            continue;
          }
          if (ee + (et.text?.length || 0) > sl || et.kind === "image" && de >= ci) {
            We = !0;
            continue;
          }
          ee += et.text?.length || 0, et.kind === "image" && de++, Pe.push(et);
        }
        Ue.attachments = Pe.length ? Pe : void 0, We && (Ue.content = Ue.content.slice(0, 1100) + `
（这条较早消息的附件未带入本次请求，请勿推测其内容。）`);
      }
      return ie;
    }
    async function O(R, x, A = []) {
      if (Me("chat")) return !1;
      const W = R.trim() || (A.length ? "请帮我分析这些附件。" : "");
      if (!W || W.length > 1200) return !1;
      Rt(), Ze(b.value);
      const ie = Ie.value;
      if (!ie) return !1;
      let ee, de, $e = f.value;
      if (x) {
        de = ie.messages.findIndex((Ve) => Ve.id === x && Ve.role === "assistant");
        const Le = ie.messages[de - 1];
        if (de < 1 || Le?.role !== "user")
          return se.value = "找不到这条问题对应的对话，请开始新对话后重试。", !1;
        $e = Le.webSearch !== !1, ee = ie.messages[de], ee.status = "sending", ee.error = void 0, ee.content = "", ee.webSearchWarning = void 0, ee.webSources = void 0, ee.localSources = void 0, ee.webSearchStatus = $e ? "正在联网搜索…" : "正在回复…";
      } else {
        for (const Le of A)
          Le.kind === "image" && fs("chat-image", Le).catch(() => {
          });
        ie.messages.push({ id: u(), role: "user", content: W, attachments: A.length ? A.map(re) : void 0, webSearch: $e, status: "complete", createdAt: (/* @__PURE__ */ new Date()).toISOString() }), ee = li(ie.messages, u(), (/* @__PURE__ */ new Date()).toISOString()), ee.webSearchStatus = $e ? "正在联网搜索…" : "正在回复…", ie.messages.length > 120 && Dt(ie.messages.splice(0, ie.messages.length - 120)), de = ie.messages.length - 1;
      }
      N(), He(), se.value = "";
      const Ue = new AbortController(), Pe = { controller: Ue, assistantMessage: ee };
      Oe = Pe;
      const We = b.value, Tt = $t(), et = Ee.value, zl = ii(a.profile), Fl = oi(c.value, ie.id, P.value);
      try {
        const Le = await Y(ie.messages, de);
        if (Oe !== Pe) return !1;
        if (Le.at(-1)?.role !== "user") throw new Error("对话状态不完整，请点击重试或开始新对话。");
        const Ve = await Cl("chat", {
          date: We,
          messages: Le,
          entries: Tt,
          targets: et,
          profile: zl,
          memory: Fl,
          webSearch: $e
        }, (Ne) => {
          Oe === Pe && (Ne.type === "status" ? ee.webSearchStatus = Ne.message : Ne.type === "delta" ? ee.content += Ne.text : Ne.type === "done" && (typeof Ne.content == "string" && (ee.content = Ne.content), ee.model = Ne.model, ee.context = Ne.contextSummary, ee.createdAt = Ne.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ee.webSources = d(Ne.webSources), ee.localSources = i(Ne.localSources), ee.webSearchWarning = Ne.webSearchWarning, ee.webSearchStatus = ""));
        }, Ue.signal);
        if (Oe !== Pe) return !1;
        if (!ee.content.trim() || typeof Ve.model != "string")
          throw new Error("AI 返回的数据格式不正确，请重试。");
        return ee.model = Ve.model, ee.context = Ve.contextSummary, ee.createdAt = Ve.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ee.webSources = d(Ve.webSources), ee.localSources = i(Ve.localSources), ee.webSearchWarning = Ve.webSearchWarning, ee.webSearchStatus = "", ee.status = "complete", He(), rs(), !0;
      } catch (Le) {
        return Oe !== Pe || (ee.status = "failed", ee.error = Le instanceof Error ? Le.message : "AI 暂时无法回复，请重试。", ee.webSearchStatus = "", He()), !1;
      } finally {
        Oe === Pe && (Oe = void 0), mt && !he.value && pt();
      }
    }
    function te() {
      if (Me("chat")) return;
      const R = g.value.trim();
      if (!R && !L.value || R.length > 1200) return;
      const x = rt();
      g.value = "", O(R, void 0, x);
    }
    function Fe(R) {
      g.value = R, qe(() => document.getElementById("vb-diet-chat-input")?.focus());
    }
    function sn(R) {
      R.key === "Enter" && !R.shiftKey && !R.isComposing && (R.preventDefault(), te());
    }
    function Jn(R) {
      const x = X.value.findIndex((W) => W.id === R), A = X.value[x - 1];
      x > 0 && A?.role === "user" && O(A.content, R);
    }
    function Ol() {
      G++, $.add(vt(b.value).id);
      for (const R of _.value) be(R.id);
      se.value = "";
    }
    function Ml() {
      z.value = !1;
      const R = c.value.flatMap((x) => x.messages.flatMap((A) => A.attachments || []));
      for (const x of R)
        delete C.value[x.id], Mt(x.id).catch(() => {
          J.value = "部分本地附件未能清除，请检查浏览器存储设置。";
        });
      is(), c.value = [], m.value = {}, J.value = "", Ze(b.value), se.value = "当前空间的聊天记录已清除。";
    }
    return (R, x) => (l(), s("section", {
      ref_key: "chatRoot",
      ref: K,
      class: "vb-chat-page vb-simple-chat",
      "aria-label": "维衡 AI 助手对话"
    }, [
      e("header", {
        ref_key: "chatHeader",
        ref: ge,
        class: "vb-simple-header"
      }, [
        x[19] || (x[19] = e("div", { class: "vb-simple-title" }, [
          e("h1", null, "维衡 AI 助手"),
          e("p", null, "聊聊想法；开启记忆后，也能延续之前的对话。")
        ], -1)),
        e("div", wi, [
          e("label", $i, [
            M(V, {
              name: "calendar",
              size: 16
            }),
            x[13] || (x[13] = e("span", { class: "vb-sr-only" }, "选择饮食日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": x[0] || (x[0] = (A) => b.value = A),
              type: "date",
              max: p(Re)(),
              disabled: he.value,
              "aria-label": "选择饮食日期"
            }, null, 8, _i), [
              [ke, b.value]
            ])
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-new",
            onClick: Ol
          }, [
            M(V, {
              name: "plus",
              size: 16
            }),
            x[14] || (x[14] = T("新对话", -1))
          ]),
          e("details", Ci, [
            e("summary", Ai, [
              x[15] || (x[15] = T("更多", -1)),
              M(V, {
                name: "chevron",
                size: 14
              })
            ]),
            e("div", Si, [
              D.value.length ? (l(), s("label", Ii, [
                x[16] || (x[16] = T(" 历史对话 ", -1)),
                e("select", {
                  value: Ie.value?.id,
                  disabled: he.value,
                  "aria-label": "切换历史对话",
                  onChange: le
                }, [
                  X.value.length ? k("", !0) : (l(), s("option", {
                    key: 0,
                    value: Ie.value?.id
                  }, "当前新对话", 8, xi)),
                  (l(!0), s(F, null, q(D.value, (A) => (l(), s("option", {
                    key: A.id,
                    value: A.id
                  }, o(A.date) + " · " + o(Pt(A.createdAt)) + " · " + o(A.messages.length) + " 条消息", 9, ji))), 128))
                ], 40, Ei)
              ])) : k("", !0),
              e("label", Ui, [
                oe(e("input", {
                  "onUpdate:modelValue": x[1] || (x[1] = (A) => P.value = A),
                  type: "checkbox"
                }, null, 512), [
                  [gt, P.value]
                ]),
                x[17] || (x[17] = e("span", null, [
                  e("strong", null, "跨对话记忆"),
                  e("small", null, "开启后，新对话会参考近期完整文字交流（不含附件），并随提问发送给 AI。")
                ], -1))
              ]),
              x[18] || (x[18] = e("p", null, "游客对话保存在当前浏览器，登录后文字对话按账号同步。测试账号为多人共用，其他使用者也能看到该账号的聊天；个人聊天请使用自己的账号。", -1)),
              e("button", {
                type: "button",
                disabled: he.value,
                onClick: x[2] || (x[2] = (A) => z.value = !0)
              }, "清除本地记录", 8, Di)
            ])
          ])
        ])
      ], 512),
      e("div", {
        ref_key: "conversation",
        ref: me,
        class: _e(["vb-simple-scroll", { "is-empty": !X.value.length }]),
        onScrollPassive: x[3] || (x[3] = //@ts-ignore
        (...A) => p(w) && p(w)(...A)),
        onLoadCapture: x[4] || (x[4] = //@ts-ignore
        (...A) => p(h) && p(h)(...A)),
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text"
      }, [
        X.value.length ? (l(), s("div", {
          key: 1,
          ref_key: "conversationContent",
          ref: Z,
          class: "vb-simple-thread"
        }, [
          (l(!0), s(F, null, q(X.value, (A) => (l(), s("article", {
            key: A.id,
            class: _e(["vb-simple-message", [`is-${A.role}`, `is-${A.status}`]])
          }, [
            A.role === "assistant" ? (l(), s("span", Ti, [
              M(V, {
                name: "sparkles",
                size: 18
              })
            ])) : k("", !0),
            e("div", Oi, [
              A.attachments?.length ? (l(), s("div", Mi, [
                (l(!0), s(F, null, q(A.attachments, (W) => (l(), s("button", {
                  key: W.id,
                  type: "button",
                  class: "vb-chat-file",
                  "aria-label": "查看附件：" + W.name,
                  onClick: (ie) => Se(W)
                }, [
                  W.kind === "image" && C.value[W.id]?.dataUrl ? (l(), s("img", {
                    key: 0,
                    src: C.value[W.id].dataUrl,
                    alt: W.name
                  }, null, 8, Fi)) : (l(), ce(V, {
                    key: 1,
                    name: W.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, o(W.name), 1),
                    e("small", null, o(W.kind === "image" ? "照片" : "文件文字") + " · " + o(ye(W.size)), 1)
                  ])
                ], 8, zi))), 128))
              ])) : k("", !0),
              A.status === "sending" && !A.content ? (l(), s("div", Li, [
                x[22] || (x[22] = e("span", { class: "vb-loading-ring" }, null, -1)),
                e("span", null, o(A.webSearchStatus || "正在回复…"), 1)
              ])) : A.status === "sending" ? (l(), s("div", Bi, [
                M(p(Ht), {
                  content: A.content
                }, null, 8, ["content"]),
                x[23] || (x[23] = e("span", {
                  class: "vb-chat-stream-cursor",
                  "aria-label": "正在生成"
                }, "▍", -1))
              ])) : A.status === "failed" ? (l(), s(F, { key: 3 }, [
                A.content ? (l(), ce(p(Ht), {
                  key: 0,
                  class: "vb-simple-text",
                  content: A.content
                }, null, 8, ["content"])) : k("", !0),
                e("p", Vi, o(A.error || "AI 回复失败。"), 1),
                e("button", {
                  class: "vb-text-button vb-simple-retry",
                  type: "button",
                  disabled: p(Me)("chat"),
                  onClick: (W) => Jn(A.id)
                }, [
                  M(V, {
                    name: "activity",
                    size: 14
                  }),
                  x[24] || (x[24] = T("重试这条问题", -1))
                ], 8, qi)
              ], 64)) : A.role !== "assistant" ? (l(), s("p", Gi, o(A.content), 1)) : p(Cn)(ae(A.id)) ? k("", !0) : (l(), ce(p(Ht), {
                key: 5,
                class: "vb-simple-text",
                content: A.content
              }, null, 8, ["content"])),
              A.role === "assistant" && A.status === "complete" && A.content.trim() && p(Cn)(ae(A.id)) ? (l(), ce(Zo, {
                key: 6,
                content: A.content,
                question: ae(A.id),
                auto: X.value.at(-1)?.id === A.id,
                onRetry: (W) => Jn(A.id)
              }, null, 8, ["content", "question", "auto", "onRetry"])) : k("", !0),
              A.status === "sending" && A.content && A.webSearchStatus ? (l(), s("small", Ji, o(A.webSearchStatus), 1)) : k("", !0),
              A.role === "assistant" && A.status === "complete" && A.webSearchWarning ? (l(), s("p", Hi, o(A.webSearchWarning), 1)) : k("", !0),
              A.role === "assistant" && A.status === "complete" && A.localSources?.length ? (l(), s("details", Wi, [
                e("summary", null, "本地参考依据 · " + o(A.localSources.length), 1),
                e("ol", null, [
                  (l(!0), s(F, null, q(A.localSources, (W, ie) => (l(), s("li", {
                    key: W.id
                  }, [
                    e("a", {
                      href: W.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + o(ie + 1) + "]", 1),
                      T(" " + o(W.sourceTitle || W.title), 1)
                    ], 8, Ki),
                    e("small", null, o(W.version) + " · " + o(W.kind) + " · " + o(W.title) + "：" + o(W.summary), 1)
                  ]))), 128))
                ])
              ])) : k("", !0),
              A.role === "assistant" && A.status === "complete" && A.webSources?.length ? (l(), s("details", Yi, [
                e("summary", null, "联网来源 · " + o(A.webSources.length), 1),
                e("ol", null, [
                  (l(!0), s(F, null, q(A.webSources, (W, ie) => (l(), s("li", {
                    key: W.url
                  }, [
                    e("a", {
                      href: W.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + o(ie + 1) + "]", 1),
                      T(" " + o(W.title), 1)
                    ], 8, Xi),
                    W.siteName || W.date ? (l(), s("small", Qi, o([W.siteName, W.date].filter(Boolean).join(" · ")), 1)) : k("", !0)
                  ]))), 128))
                ])
              ])) : k("", !0),
              A.status === "complete" ? (l(), s("small", Zi, [
                T(o(Nt(A.createdAt)), 1),
                A.role === "assistant" ? (l(), s(F, { key: 0 }, [
                  T(" · " + o(p(ct)(A.model)), 1)
                ], 64)) : k("", !0)
              ])) : k("", !0)
            ])
          ], 2))), 128))
        ], 512)) : (l(), s("div", {
          key: 0,
          ref_key: "conversationContent",
          ref: Z,
          class: "vb-simple-welcome"
        }, [
          x[20] || (x[20] = e("h2", null, "今天想聊些什么？", -1)),
          x[21] || (x[21] = e("p", null, "从一个问题开始，或试试下面的提问。", -1)),
          e("div", Ri, [
            (l(), s(F, null, q(n, (A) => e("button", {
              key: A,
              type: "button",
              onClick: (W) => Fe(A)
            }, [
              e("span", null, o(A), 1),
              M(V, {
                name: "arrow",
                size: 16
              })
            ], 8, Pi)), 64))
          ]),
          e("small", Ni, "饮食参考日期：" + o(b.value), 1)
        ], 512))
      ], 34),
      e("footer", {
        ref_key: "chatComposer",
        ref: ve,
        class: "vb-simple-composer"
      }, [
        p(S) ? (l(), s("button", {
          key: 0,
          type: "button",
          class: "vb-chat-jump-bottom",
          "aria-label": "回到最新消息",
          title: "一键到底",
          onClick: x[5] || (x[5] = //@ts-ignore
          (...A) => p(N) && p(N)(...A))
        }, [
          M(V, {
            name: "arrow",
            size: 20
          })
        ])) : k("", !0),
        e("div", er, [
          X.value.length ? (l(), s("div", tr, [
            e("details", nr, [
              e("summary", null, [
                x[25] || (x[25] = T("快捷提问", -1)),
                M(V, {
                  name: "chevron",
                  size: 12
                })
              ]),
              e("div", lr, [
                (l(), s(F, null, q(n, (A) => e("button", {
                  key: A,
                  type: "button",
                  onClick: (W) => Fe(A)
                }, [
                  T(o(A), 1),
                  M(V, {
                    name: "arrow",
                    size: 14
                  })
                ], 8, sr)), 64))
              ])
            ]),
            he.value ? (l(), s("span", ar, "正在回复，发送新消息可打断")) : k("", !0)
          ])) : k("", !0),
          e("div", {
            class: "vb-simple-editor",
            onDragover: Q,
            onDrop: ne
          }, [
            e("input", {
              ref_key: "fileInput",
              ref: y,
              class: "vb-chat-file-input",
              type: "file",
              multiple: "",
              accept: p(vi),
              "aria-label": "选择照片或文件",
              onChange: E
            }, null, 40, or),
            _.value.length ? (l(), s("div", ir, [
              (l(!0), s(F, null, q(_.value, (A) => (l(), s("div", {
                key: A.id,
                class: _e(["vb-chat-file", { "is-failed": A.status === "failed" }])
              }, [
                e("button", {
                  type: "button",
                  class: "vb-chat-file-preview",
                  disabled: A.status !== "ready",
                  "aria-label": "预览附件：" + A.name,
                  onClick: (W) => Se(A)
                }, [
                  A.value?.dataUrl ? (l(), s("img", {
                    key: 0,
                    src: A.value.dataUrl,
                    alt: A.name
                  }, null, 8, ur)) : (l(), ce(V, {
                    key: 1,
                    name: A.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, o(A.name), 1),
                    A.status === "reading" ? (l(), s("small", dr, "正在读取…")) : A.status === "failed" ? (l(), s("small", cr, o(A.error), 1)) : (l(), s("small", vr, o(ye(A.size)) + " · 待发送", 1))
                  ])
                ], 8, rr),
                e("button", {
                  type: "button",
                  class: "vb-chat-file-remove",
                  "aria-label": "移除附件：" + A.name,
                  onClick: (W) => be(A.id)
                }, [
                  M(V, {
                    name: "close",
                    size: 13
                  })
                ], 8, mr)
              ], 2))), 128))
            ])) : k("", !0),
            x[29] || (x[29] = e("label", {
              class: "vb-sr-only",
              for: "vb-diet-chat-input"
            }, "输入你想聊的内容", -1)),
            oe(e("textarea", {
              id: "vb-diet-chat-input",
              "onUpdate:modelValue": x[6] || (x[6] = (A) => g.value = A),
              rows: "2",
              maxlength: "1200",
              placeholder: "问一个问题，或添加照片、文件…",
              onKeydown: sn,
              onPaste: I
            }, null, 544), [
              [ke, g.value]
            ]),
            e("div", pr, [
              e("div", br, [
                e("button", {
                  type: "button",
                  class: "vb-chat-attach-button",
                  "aria-label": "添加照片或文件",
                  title: "添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB",
                  onClick: x[7] || (x[7] = (A) => y.value?.click())
                }, [
                  M(V, {
                    name: "paperclip",
                    size: 18
                  }),
                  x[26] || (x[26] = e("span", null, "附件", -1))
                ]),
                e("label", fr, [
                  oe(e("input", {
                    "onUpdate:modelValue": x[8] || (x[8] = (A) => f.value = A),
                    type: "checkbox",
                    "aria-label": "联网搜索"
                  }, null, 512), [
                    [gt, f.value]
                  ]),
                  x[27] || (x[27] = e("span", null, "联网搜索", -1))
                ]),
                M(Ln, { kind: "chat" }),
                x[28] || (x[28] = e("span", null, "Enter 发送 · Shift+Enter 换行", -1))
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-primary vb-simple-send",
                disabled: p(Me)("chat") || !g.value.trim() && !L.value,
                onClick: x[9] || (x[9] = (A) => te())
              }, [
                M(V, {
                  name: "arrow",
                  size: 16
                }),
                T(o(he.value ? "打断并发送" : "发送"), 1)
              ], 8, gr)
            ])
          ], 32),
          p(De) && p(os) === "error" ? (l(), s("p", yr, "聊天同步暂时失败，本机记录已保留，将自动重试。")) : k("", !0),
          J.value || se.value ? (l(), s("p", {
            key: 2,
            class: "vb-simple-notice",
            role: J.value ? "alert" : "status"
          }, o(J.value || se.value), 9, hr)) : k("", !0),
          e("div", kr, [
            e("details", wr, [
              e("summary", null, [
                M(V, {
                  name: "lock",
                  size: 12
                }),
                x[30] || (x[30] = T("隐私与使用说明", -1))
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
            e("span", null, o(g.value.length ? `${g.value.length}/1200` : "AI 内容仅供参考"), 1)
          ])
        ])
      ], 512),
      z.value ? (l(), ce(at, {
        key: 0,
        title: "确认清空 AI 对话？",
        onClose: x[11] || (x[11] = (A) => z.value = !1)
      }, {
        default: st(() => [
          x[32] || (x[32] = e("p", null, "将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。", -1)),
          e("div", $r, [
            e("button", {
              class: "vb-button vb-button-quiet",
              onClick: x[10] || (x[10] = (A) => z.value = !1)
            }, "取消"),
            e("button", {
              class: "vb-button vb-button-primary",
              onClick: Ml
            }, "确认清空")
          ])
        ]),
        _: 1
      })) : k("", !0),
      j.value ? (l(), ce(at, {
        key: 1,
        title: j.value.name,
        wide: "",
        onClose: x[12] || (x[12] = (A) => j.value = null)
      }, {
        default: st(() => [
          j.value.kind === "image" ? (l(), s("img", {
            key: 0,
            class: "vb-chat-image-preview",
            src: j.value.dataUrl,
            alt: j.value.name
          }, null, 8, _r)) : (l(), s("pre", Cr, o(j.value.text), 1)),
          e("p", Ar, o(j.value.kind === "image" ? "照片将压缩后发送。" : "这里只展示提取的文件文字。"), 1)
        ]),
        _: 1
      }, 8, ["title"])) : k("", !0)
    ], 512));
  }
}), Ir = /* @__PURE__ */ Qe(Sr, [["__scopeId", "data-v-98d5a650"]]), Er = {
  key: 0,
  class: "vb-page-title"
}, xr = {
  key: 1,
  class: "vb-date-tabs",
  "aria-label": "选择评估日期"
}, jr = ["aria-pressed", "onClick"], Ur = { class: "vb-glass vb-review-hero" }, Dr = { class: "vb-icon-badge vb-large-badge" }, Rr = { class: "vb-small-label" }, Pr = { class: "vb-coverage-score" }, Nr = { class: "vb-assessment-grid" }, Tr = { class: "vb-glass vb-coverage-card" }, Or = { class: "vb-section-heading" }, Mr = { class: "vb-coverage-list" }, zr = { class: "vb-food-category-icon" }, Fr = { class: "vb-coverage-name" }, Lr = { key: 0 }, Br = {
  class: "vb-coverage-track",
  "aria-hidden": "true"
}, Vr = { class: "vb-inline-note" }, qr = { class: "vb-glass vb-suggestion-card" }, Gr = ["checked", "onChange"], Jr = {
  key: 3,
  class: "vb-glass vb-empty-review"
}, Hr = { class: "vb-empty-icon" }, Wr = { class: "vb-glass vb-supplement-card" }, Kr = { class: "vb-icon-badge" }, Yr = {
  __name: "AssessmentPage",
  props: /* @__PURE__ */ Hn({ records: Array, habits: Object, flags: Array, embedded: Boolean }, {
    date: { type: String },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ Hn(["navigate", "toggle-habit"], ["update:date"]),
  setup(t) {
    const a = t, n = Ll(t, "date"), u = U(a.records[0]?.date || ""), d = H({
      get: () => n.value ?? u.value,
      set: (b) => {
        n.value === void 0 ? u.value = b : n.value = b;
      }
    });
    fe(() => a.records, (b) => {
      b.some((g) => g.date === u.value) || (u.value = b[0]?.date || "");
    });
    const i = H(() => a.records.find((b) => b.date === d.value)), r = (b) => Number(i.value?.foods?.[b]) || 0, v = H(() => on.filter((b) => r(b.key) <= 0)), c = H(() => on.length - v.value.length), m = H(() => Math.max(1, ...hn.map((b) => r(b.key)))), $ = {
      vegetables: ["下一餐，多一种蔬菜", "按季节与口味，换一种颜色或种类。"],
      fruit: ["给日常留一份水果", "方便的时候，选择一种完整水果。"],
      staples: ["把主食也记下来", "完整记录，才能更清楚地回顾一天。"],
      wholegrains: ["让主食多一点变化", "试着用全谷物或杂豆替换部分精制主食。"],
      dairy: ["补充适合自己的奶类选择", "可选择奶类，或核对强化配方的替代品。"],
      protein: ["正餐配一种蛋白质食物", "肉、蛋、奶或豆制品可以按偏好轮换。"],
      fish: ["在后续餐次换一种搭配", "条件允许时，将鱼或水产加入食物轮换。"]
    }, P = H(() => (v.value.length ? v.value.slice(0, 3) : [{ key: "variety" }, { key: "record" }]).map((b) => ({ key: b.key, title: $[b.key]?.[0] || (b.key === "variety" ? "继续保持食物多样性" : "记下今天的新搭配"), detail: $[b.key]?.[1] || "按自己的作息与口味，维持可持续的小习惯。" }))), f = (b) => (a.habits[d.value] || []).includes(b);
    return (b, g) => (l(), s(F, null, [
      t.embedded ? k("", !0) : (l(), s("div", Er, [
        g[4] || (g[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "从记录中，了解自己的日常"),
          e("h1", null, "AI 营养评估"),
          e("p", null, "看见食物搭配，找到下一餐可以尝试的小调整。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: g[0] || (g[0] = (y) => b.$emit("navigate", "diary"))
        }, [
          M(V, {
            name: "plus",
            size: 17
          }),
          g[3] || (g[3] = T("添加饮食记录", -1))
        ])
      ])),
      t.records.length > 1 ? (l(), s("div", xr, [
        (l(!0), s(F, null, q(t.records.slice(0, 7), (y) => (l(), s("button", {
          key: y.date,
          class: _e({ selected: d.value === y.date }),
          "aria-pressed": d.value === y.date,
          onClick: (_) => d.value = y.date
        }, o(y.date), 11, jr))), 128))
      ])) : k("", !0),
      i.value ? (l(), s(F, { key: 2 }, [
        e("section", Ur, [
          e("span", Dr, [
            M(V, {
              name: "leaf",
              size: 25
            })
          ]),
          e("div", null, [
            e("span", Rr, o(i.value.date) + " · 饮食回顾", 1),
            e("h2", null, o(v.value.length ? "这些类别，这次还没有记到" : "这次记录覆盖了多类食物"), 1),
            e("p", null, o(v.value.length ? v.value.map((y) => y.name).join("、") : "保持多样性，也继续留意食物的份量与搭配。"), 1)
          ]),
          e("div", Pr, [
            e("strong", null, [
              T(o(c.value), 1),
              e("small", null, " / " + o(p(on).length), 1)
            ]),
            g[5] || (g[5] = e("span", null, "主要类别已记录", -1))
          ])
        ]),
        e("div", Nr, [
          e("section", Tr, [
            e("div", Or, [
              g[6] || (g[6] = e("div", null, [
                e("h2", null, "食物类别覆盖"),
                e("p", null, "按这一日保存的食用克数汇总")
              ], -1)),
              M(V, { name: "chart" })
            ]),
            e("div", Mr, [
              (l(!0), s(F, null, q(p(hn), (y) => (l(), s("div", {
                key: y.key,
                class: "vb-coverage-row"
              }, [
                e("span", zr, [
                  M(V, {
                    name: p(bl)[y.key],
                    size: 17
                  }, null, 8, ["name"])
                ]),
                e("span", Fr, [
                  T(o(y.name), 1),
                  y.key === "snacks" ? (l(), s("small", Lr, "可选记录")) : k("", !0)
                ]),
                e("span", Br, [
                  e("i", {
                    style: ul({ width: r(y.key) / m.value * 100 + "%" })
                  }, null, 4)
                ]),
                e("span", {
                  class: _e(["vb-coverage-value", { "is-missing": !r(y.key) }])
                }, o(r(y.key) ? `${Math.round(r(y.key) * 10) / 10} g` : "未记录"), 3)
              ]))), 128))
            ]),
            e("p", Vr, [
              M(V, {
                name: "info",
                size: 15
              }),
              g[7] || (g[7] = T("未记录不等于没吃，也不能据此判断营养缺乏。", -1))
            ])
          ]),
          e("section", qr, [
            g[8] || (g[8] = e("div", { class: "vb-section-heading" }, [
              e("div", null, [
                e("h2", null, "下一餐，做一点小调整"),
                e("p", null, "选一件适合自己的事就好")
              ]),
              e("span", { class: "vb-pill" }, "可选建议")
            ], -1)),
            (l(!0), s(F, null, q(P.value, (y) => (l(), s("label", {
              key: y.key,
              class: _e(["vb-check-row", { done: f(y.key) }])
            }, [
              e("input", {
                type: "checkbox",
                checked: f(y.key),
                onChange: (_) => b.$emit("toggle-habit", d.value, y.key)
              }, null, 40, Gr),
              e("span", null, [
                e("strong", null, o(y.title), 1),
                e("small", null, o(y.detail), 1)
              ])
            ], 2))), 128)),
            g[9] || (g[9] = e("p", { class: "vb-section-note" }, "勾选仅记录行动，不会改变上面的食物统计。", -1))
          ])
        ])
      ], 64)) : (l(), s("section", Jr, [
        e("span", Hr, [
          M(V, {
            name: "bowl",
            size: 36
          })
        ]),
        e("h2", null, o(d.value ? "所选日期还没有饮食记录" : "先从记录一天饮食开始"), 1),
        g[11] || (g[11] = e("p", null, "保存这一天的饮食后，可以在这里回顾食物类别和搭配。", -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: g[1] || (g[1] = (y) => b.$emit("navigate", "diary"))
        }, [
          g[10] || (g[10] = T("去记录饮食", -1)),
          M(V, {
            name: "arrow",
            size: 17
          })
        ])
      ])),
      e("section", Wr, [
        e("span", Kr, [
          M(V, {
            name: "shield",
            size: 23
          })
        ]),
        e("div", null, [
          g[12] || (g[12] = e("span", { class: "vb-small-label" }, "补充剂安全提示", -1)),
          e("h2", null, o(t.flags.length ? "你标记了需要谨慎核对的情况" : "先看饮食，再考虑补充剂"), 1),
          e("p", null, o(t.flags.length ? "用药、特殊生理阶段或健康状况可能影响适用性，请让医生或药师核对。" : "饮食记录不能判断身体是否缺乏营养素，也不会自动生成补充剂剂量。"), 1)
        ]),
        e("button", {
          class: "vb-text-button",
          onClick: g[2] || (g[2] = (y) => b.$emit("navigate", "about"))
        }, [
          g[13] || (g[13] = T("查看注意事项", -1)),
          M(V, {
            name: "arrow",
            size: 17
          })
        ])
      ])
    ], 64));
  }
}, Xr = {
  key: 0,
  class: "vb-page-title"
}, Qr = { class: "vb-date-input" }, Zr = { class: "vb-data-note vb-report-privacy" }, eu = {
  key: 1,
  class: "vb-report-filter"
}, tu = {
  key: 2,
  class: "vb-report-list"
}, nu = { class: "vb-report-card-top" }, lu = { class: "vb-icon-badge" }, su = {
  key: 0,
  class: "vb-feature-error"
}, au = {
  key: 1,
  class: "vb-inline-warning"
}, ou = { class: "vb-report-card-actions" }, iu = ["onClick"], ru = ["disabled", "onClick"], uu = {
  key: 3,
  class: "vb-glass vb-report-empty"
}, du = { class: "vb-icon-badge" }, cu = /* @__PURE__ */ it({
  __name: "ReportsPage",
  props: {
    reports: {},
    records: {},
    profile: {},
    embedded: { type: Boolean },
    selectedDate: {}
  },
  emits: ["open", "retry", "record", "navigate"],
  setup(t, { emit: a }) {
    const n = t, u = a, d = U(""), i = H(() => n.selectedDate ?? d.value), { isStale: r } = Mn(), v = H(() => n.reports.filter((P) => !i.value || P.date === i.value)), c = H(() => n.records.find((P) => !i.value || P.date === i.value));
    function m(P) {
      return n.records.find((f) => f.date === P.date);
    }
    function $(P) {
      return P.status === "complete" && r(P, m(P), n.profile) ? "需更新" : {
        pending: "正在分析",
        complete: "已完成",
        failed: "分析失败",
        interrupted: "已中断"
      }[P.status];
    }
    return (P, f) => (l(), s(F, null, [
      t.embedded ? k("", !0) : (l(), s("div", Xr, [
        f[4] || (f[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "让每一次记录都有回顾"),
          e("h1", null, "AI 营养报告"),
          e("p", null, "按日期查看饮食分析，记录改变后可随时更新。")
        ], -1)),
        e("label", Qr, [
          M(V, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": f[0] || (f[0] = (b) => d.value = b),
            type: "date",
            "aria-label": "按饮食日期筛选报告"
          }, null, 512), [
            [ke, d.value]
          ])
        ])
      ])),
      e("p", Zr, o(p(pl)) + "生成分析时，已确认的食物、克数与基础营养档案会经网站服务端发送给维衡 AI；照片和备注不随每日分析发送。", 1),
      !t.embedded && i.value ? (l(), s("div", eu, [
        e("span", null, o(v.value.length) + " 份报告", 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: f[1] || (f[1] = (b) => d.value = "")
        }, "清除日期筛选")
      ])) : k("", !0),
      v.value.length ? (l(), s("div", tu, [
        (l(!0), s(F, null, q(v.value, (b) => (l(), s("article", {
          key: b.id,
          class: "vb-glass vb-report-card"
        }, [
          e("div", nu, [
            e("span", lu, [
              M(V, { name: "report" })
            ]),
            e("div", null, [
              e("h2", null, o(b.date), 1),
              e("small", null, "发起时间 · " + o(new Date(b.requestedAt).toLocaleString("zh-CN", { hour12: !1 })), 1)
            ]),
            e("span", {
              class: _e(["vb-pill", { "needs-update": $(b) === "需更新" }])
            }, o($(b)), 3)
          ]),
          e("p", null, o(b.result?.summary || b.error || "AI 正在根据记录生成分析，可以稍后回来查看。"), 1),
          m(b) ? $(b) === "需更新" ? (l(), s("small", au, "记录或个人目标已变化，此报告使用的是旧版本。")) : k("", !0) : (l(), s("small", su, "对应记录已删除，保留报告快照。")),
          e("div", ou, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (g) => u("open", b.date, b.id)
            }, [
              f[5] || (f[5] = T("打开报告", -1)),
              M(V, {
                name: "arrow",
                size: 15
              })
            ], 8, iu),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: b.status === "pending" || !m(b),
              onClick: (g) => u("retry", b.date)
            }, o(["failed", "interrupted"].includes(b.status) ? "重试分析" : "重新分析"), 9, ru)
          ])
        ]))), 128))
      ])) : (l(), s("section", uu, [
        e("span", du, [
          M(V, {
            name: "report",
            size: 25
          })
        ]),
        c.value ? (l(), s(F, { key: 0 }, [
          f[7] || (f[7] = e("h2", null, "有饮食记录，尚无 AI 报告", -1)),
          e("p", null, o(c.value.date) + " 的饮食已经保存，可以手动生成分析。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: f[2] || (f[2] = (b) => u("open", c.value.date, ""))
          }, [
            f[6] || (f[6] = T("前往生成报告", -1)),
            M(V, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64)) : (l(), s(F, { key: 1 }, [
          e("h2", null, o(i.value ? "所选日期还没有饮食记录" : "从记录第一餐开始"), 1),
          f[9] || (f[9] = e("p", null, "先保存饮食记录，再按需生成 AI 分析。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: f[3] || (f[3] = (b) => i.value ? u("record", i.value) : u("navigate", "diary"))
          }, [
            f[8] || (f[8] = T("去记录饮食", -1)),
            M(V, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64))
      ]))
    ], 64));
  }
}), vu = { class: "vb-page-title" }, mu = {
  class: "vb-assessment-block",
  "aria-labelledby": "diet-assessment-heading"
}, pu = { class: "vb-section-heading vb-integrated-heading" }, bu = { class: "vb-subtle-label" }, fu = {
  class: "vb-assessment-block vb-assessment-reports",
  "aria-labelledby": "ai-report-heading"
}, gu = { class: "vb-section-heading vb-integrated-heading" }, yu = { class: "vb-subtle-label" }, hu = /* @__PURE__ */ it({
  __name: "AiNutritionAssessmentPage",
  props: {
    records: {},
    habits: {},
    flags: {},
    reports: {},
    profile: {}
  },
  emits: ["navigate", "toggleHabit", "openReport", "retryReport", "recordDate"],
  setup(t, { emit: a }) {
    const n = a, u = U(Re());
    function d(i, r) {
      n("openReport", i, r);
    }
    return (i, r) => (l(), s(F, null, [
      e("div", vu, [
        r[10] || (r[10] = e("div", null, [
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
          r[9] || (r[9] = T("添加饮食记录 ", -1))
        ])
      ]),
      M(ms, {
        date: u.value,
        "onUpdate:date": r[1] || (r[1] = (v) => u.value = v),
        records: t.records,
        reports: t.reports,
        profile: t.profile || void 0,
        onNavigate: r[2] || (r[2] = (v) => n("navigate", v))
      }, null, 8, ["date", "records", "reports", "profile"]),
      e("section", mu, [
        e("div", pu, [
          r[11] || (r[11] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "饮食结构回顾"),
            e("h2", { id: "diet-assessment-heading" }, "食物类别评估")
          ], -1)),
          e("span", bu, o(u.value) + " · 按已保存记录统计", 1)
        ]),
        M(Yr, {
          records: t.records,
          habits: t.habits,
          flags: t.flags,
          date: u.value,
          "onUpdate:date": r[3] || (r[3] = (v) => u.value = v),
          embedded: "",
          onNavigate: r[4] || (r[4] = (v) => v === "diary" ? n("recordDate", u.value) : n("navigate", v)),
          onToggleHabit: r[5] || (r[5] = (v, c) => n("toggleHabit", v, c))
        }, null, 8, ["records", "habits", "flags", "date"])
      ]),
      e("section", fu, [
        e("div", gu, [
          r[12] || (r[12] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "每日 AI 分析"),
            e("h2", { id: "ai-report-heading" }, "AI 营养报告")
          ], -1)),
          e("span", yu, "饮食日期 " + o(u.value), 1)
        ]),
        M(cu, {
          reports: t.reports,
          records: t.records,
          profile: t.profile,
          "selected-date": u.value,
          embedded: "",
          onOpen: d,
          onRetry: r[6] || (r[6] = (v) => n("retryReport", v)),
          onRecord: r[7] || (r[7] = (v) => n("recordDate", v)),
          onNavigate: r[8] || (r[8] = (v) => n("navigate", v))
        }, null, 8, ["reports", "records", "profile", "selected-date"])
      ])
    ], 64));
  }
}), ku = ["energy", "protein", "carbs", "fat"], Zt = (t) => JSON.stringify([t.name?.trim(), Number(t.grams), t.reviewReason === "state_mismatch" ? null : t.foodId || null]);
function An(t) {
  const a = t.map((n) => {
    const u = n.reviewReason === "state_mismatch" ? null : n.foodId || null;
    return { ...n, foodId: u, referenceConfirmed: !0, nutritionSnapshot: en(ue[u]) };
  });
  return jn(a, t.flatMap((n, u) => n.aiEstimate?.basis === Zt(n) ? [{ ...n.aiEstimate, entryId: String(u) }] : []));
}
function Bn(t) {
  return An(t).map((a, n) => ({ entry: a, index: n })).filter(({ entry: a }) => ku.some((n) => a.nutritionSnapshot?.values?.[n] == null && !a.nutritionSnapshot?.ranges?.[n]));
}
function Ul(t, a, n) {
  if (!Array.isArray(n.estimates) || n.estimates.length !== a.length) throw Error("AI 补估结果不完整，请重试。");
  const u = /* @__PURE__ */ new Set(), d = t.map((i) => ({ ...i }));
  for (const i of n.estimates) {
    const r = Number(i.entryId), v = a[r];
    if (!Number.isInteger(r) || !v || u.has(r)) throw Error("AI 补估条目不匹配，请重试。");
    u.add(r), d[v.index].aiEstimate = { ...i, model: n.model, generatedAt: n.generatedAt, entryId: String(v.index), basis: Zt(t[v.index]) };
  }
  if (Bn(d).length) throw Error("AI 补估结果不完整，请重试。");
  return d;
}
const zt = /* @__PURE__ */ new Map();
function wu(t) {
  return t.reviewReason === "state_mismatch" || !t.foodId;
}
function $u(t) {
  return !!t.name?.trim() && (t.identityDecision === "selected" && !!t.foodId || t.identityDecision === "manual" && !t.foodId || t.identityDecision === "accepted" && !wu(t));
}
function Sn(t) {
  return Array.isArray(t) && t.length > 0 && t.every((a) => typeof a.name == "string" && a.name.trim().length > 0 && a.name.length <= 100 && a.grams !== null && a.grams !== "" && Number.isFinite(Number(a.grams)) && Number(a.grams) >= 0.1 && Number(a.grams) <= 5e3);
}
function _u(t) {
  return Sn(t) ? t.map((a) => {
    const n = a.reviewReason === "state_mismatch" ? null : a.foodId || null;
    return { ...a, foodId: n, name: a.name.trim(), grams: Number(a.grams), identityDecision: n ? "selected" : "manual" };
  }) : null;
}
function Cu(t) {
  return Array.isArray(t) && t.length > 0 && t.every((a) => $u(a) && a.grams !== null && a.grams !== "" && Number.isFinite(Number(a.grams)) && Number(a.grams) >= 0.1 && Number(a.grams) <= 5e3);
}
const Au = { class: "vb-photo-picker" }, Su = {
  key: 0,
  class: "vb-photo-preview"
}, Iu = ["src"], Eu = { class: "vb-photo-actions" }, xu = ["disabled"], ju = ["disabled"], Uu = {
  key: 1,
  class: "vb-photo-hint",
  role: "status"
}, Du = {
  key: 2,
  class: "vb-photo-error",
  role: "alert"
}, Ru = ["src"], Pu = {
  __name: "DiaryPhotoPicker",
  props: { modelValue: { type: Object, default: null } },
  emits: ["update:modelValue", "selected"],
  setup(t, { emit: a }) {
    const n = a, u = U(!1), d = U(null), i = U(null), r = U(""), v = U(!1);
    function c(g) {
      return new Promise((y, _) => {
        const C = URL.createObjectURL(g), j = new Image();
        j.onload = () => y({ image: j, url: C }), j.onerror = () => {
          URL.revokeObjectURL(C), _(new Error("这张图片无法预览，请尝试 JPG、PNG 或 WebP 图片。"));
        }, j.src = C;
      });
    }
    function m(g, y) {
      return new Promise((_, C) => g.toBlob((j) => j ? _(j) : C(new Error("图片处理失败，请重新选择。")), "image/jpeg", y));
    }
    function $(g) {
      return new Promise((y, _) => {
        const C = new FileReader();
        C.onload = () => y(C.result), C.onerror = () => _(new Error("图片读取失败，请重新选择。")), C.readAsDataURL(g);
      });
    }
    async function P(g) {
      let y;
      try {
        const _ = await createImageBitmap(g);
        y = { image: _, width: _.width, height: _.height, cleanup: () => _.close() };
      } catch {
        const _ = await c(g);
        y = { image: _.image, width: _.image.naturalWidth, height: _.image.naturalHeight, cleanup: () => URL.revokeObjectURL(_.url) };
      }
      try {
        const _ = Math.min(1, 1200 / Math.max(y.width, y.height)), C = document.createElement("canvas");
        C.width = Math.max(1, Math.round(y.width * _)), C.height = Math.max(1, Math.round(y.height * _));
        const j = C.getContext("2d");
        if (!j) throw new Error("浏览器暂不支持图片预览。");
        j.drawImage(y.image, 0, 0, C.width, C.height);
        let L = await m(C, 0.76);
        if (L.size > 32e4 && (L = await m(C, 0.58)), L.size > 32e4) {
          const G = document.createElement("canvas");
          G.width = Math.round(C.width * 0.75), G.height = Math.round(C.height * 0.75), G.getContext("2d")?.drawImage(C, 0, 0, G.width, G.height), L = await m(G, 0.58);
        }
        return await $(L);
      } finally {
        y.cleanup();
      }
    }
    async function f(g, y) {
      const _ = g.target, C = _.files?.[0];
      if (_.value = "", !!C) {
        if (r.value = "", !C.type.startsWith("image/") || C.type === "image/svg+xml") {
          r.value = "请选择 JPG、PNG 或其他常见照片格式。";
          return;
        }
        if (C.size > 12 * 1024 * 1024) {
          r.value = "图片需小于 12 MB，请先选择较小的图片。";
          return;
        }
        v.value = !0;
        try {
          const j = await P(C), L = { name: C.name.slice(0, 100), dataUrl: j, source: y, mime: "image/jpeg" };
          n("update:modelValue", L), n("selected", L);
        } catch (j) {
          r.value = j instanceof Error ? j.message : "无法处理这张图片，请重新选择。";
        } finally {
          v.value = !1;
        }
      }
    }
    function b() {
      r.value = "", n("update:modelValue", null);
    }
    return (g, y) => (l(), s("div", Au, [
      e("input", {
        ref_key: "cameraInput",
        ref: d,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        capture: "environment",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: y[0] || (y[0] = (_) => f(_, "拍照"))
      }, null, 544),
      e("input", {
        ref_key: "localInput",
        ref: i,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: y[1] || (y[1] = (_) => f(_, "本地图片"))
      }, null, 544),
      t.modelValue ? (l(), s("div", Su, [
        e("button", {
          type: "button",
          class: "vb-photo-zoom",
          "aria-label": "查看照片大图",
          onClick: y[2] || (y[2] = (_) => u.value = !0)
        }, [
          e("img", {
            src: t.modelValue.dataUrl,
            alt: "本次饮食照片预览"
          }, null, 8, Iu)
        ]),
        e("span", null, [
          e("strong", null, o(t.modelValue.name), 1),
          e("small", null, o(t.modelValue.source) + " · 点击图片查看大图", 1)
        ]),
        e("button", {
          type: "button",
          class: "vb-icon-button",
          "aria-label": "移除照片",
          onClick: b
        }, [
          M(V, {
            name: "close",
            size: 15
          })
        ])
      ])) : k("", !0),
      e("div", Eu, [
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: v.value,
          onClick: y[3] || (y[3] = (_) => d.value?.click())
        }, [
          M(V, {
            name: "camera",
            size: 17
          }),
          y[6] || (y[6] = T("拍照", -1))
        ], 8, xu),
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: v.value,
          onClick: y[4] || (y[4] = (_) => i.value?.click())
        }, [
          M(V, {
            name: "upload",
            size: 17
          }),
          T(o(t.modelValue ? "更换照片" : "本地选择"), 1)
        ], 8, ju)
      ]),
      v.value ? (l(), s("p", Uu, "正在准备图片…")) : r.value ? (l(), s("p", Du, o(r.value), 1)) : k("", !0),
      u.value && t.modelValue ? (l(), ce(at, {
        key: 3,
        title: "饮食照片预览",
        wide: "",
        onClose: y[5] || (y[5] = (_) => u.value = !1)
      }, {
        default: st(() => [
          e("img", {
            class: "vb-photo-large",
            src: t.modelValue.dataUrl,
            alt: "饮食照片大图"
          }, null, 8, Ru)
        ]),
        _: 1
      })) : k("", !0)
    ]));
  }
}, nn = "weiheng.trial.local.v1:", Dl = 1, Vn = { record: "保存一天饮食记录", photo: "使用照片识别", plan: "使用膳食方案", feedback: "提交一条体验反馈" }, Rl = { record: 3, photo: 1, plan: 1, feedback: 1 }, Nu = ["匿名参与者编号", "任务编号", "任务说明", "实际参与时间", "设备及网络", "是否独立完成", "结果成功失败中断", "实际用时秒未测留空", "协助情况", "操作体验1至5", "解释清晰度1至5", "问题与建议", "是否同意用于脱敏汇总"], ol = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10), Tu = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().replace("Z", "+08:00"), Ou = (t) => '"' + String(t ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replaceAll('"', '""') + '"';
function qn(t, a) {
  try {
    const n = JSON.parse(t.getItem(nn + a) || "null");
    return n?.version === Dl && typeof n.id == "string" && Array.isArray(n.events) ? n : null;
  } catch {
    return null;
  }
}
function Mu(t, a, { consented: n, independent: u }, d = (/* @__PURE__ */ new Date()).toISOString()) {
  if (n !== !0) throw Error("请先阅读并勾选自愿参与和同意脱敏汇总。");
  if (typeof u != "boolean") throw Error("请选择是否独立完成任务。");
  const i = qn(t, a);
  if (i) return i;
  const r = { version: Dl, id: "T-" + crypto.randomUUID(), startedAt: d, independent: u, events: [] };
  return t.setItem(nn + a, JSON.stringify(r)), r;
}
function zu(t, a) {
  t.removeItem(nn + a);
}
function Pl(t, a, n, { recordDate: u, feedback: d, now: i = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!Object.hasOwn(Vn, n)) return null;
  const r = qn(t, a);
  if (!r) return null;
  const v = r.events.filter((m) => m.kind === n);
  if (n === "record" && (!/^\d{4}-\d{2}-\d{2}$/.test(u || "") || u < ol(r.startedAt) || u > ol(i) || v.some((m) => m.recordDate === u)) || n !== "feedback" && v.length >= Rl[n]) return r;
  const c = n === "feedback" ? String(d ?? "").trim().slice(0, 300) : "";
  if (n === "feedback" && !c) throw Error("请填写实际体验反馈。");
  return n === "feedback" && (r.events = r.events.filter((m) => m.kind !== n)), r.events.push({ kind: n, at: i, ...n === "record" ? { recordDate: u } : {}, ...c ? { feedback: c } : {} }), t.setItem(nn + a, JSON.stringify(r)), r;
}
function Gn(t, a, n) {
  if (!(typeof window > "u"))
    try {
      Pl(window.localStorage, t, a, n);
    } catch {
    }
}
function Nl(t) {
  return Object.entries(Vn).map(([a, n]) => ({ kind: a, label: n, total: Rl[a], done: t?.events.filter((u) => u.kind === a).length || 0 }));
}
function Fu(t) {
  if (!t || !Nl(t).every((n) => n.done >= n.total)) throw Error("请完成任务清单后再导出。");
  const a = t.events.map((n) => [
    t.id,
    n.kind === "record" ? "record-" + n.recordDate : n.kind,
    Vn[n.kind],
    Tu(n.at),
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
  return "\uFEFF" + [Nu, ...a].map((n) => n.map(Ou).join(",")).join(`\r
`) + `\r
`;
}
const Lu = { class: "vb-glass vb-photo-card" }, Bu = { class: "vb-aside-heading" }, Vu = { class: "vb-photo-badge" }, qu = { class: "vb-photo-disclosure" }, Gu = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Ju = {
  key: 1,
  class: "vb-ai-progress",
  role: "status"
}, Hu = {
  key: 2,
  class: "vb-recognition-failed"
}, Wu = {
  class: "vb-feature-error",
  role: "alert"
}, Ku = ["disabled"], Yu = ["disabled"], Xu = {
  key: 4,
  class: "vb-recognition-results"
}, Qu = {
  key: 0,
  class: "vb-recognition-meta"
}, Zu = { key: 0 }, ed = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, td = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, nd = { class: "vb-recognized-list" }, ld = ["aria-label", "onClick"], sd = {
  key: 0,
  class: "vb-recognition-matches"
}, ad = ["onClick"], od = {
  key: 1,
  class: "vb-photo-choose"
}, id = ["value", "onInput"], rd = { class: "vb-recognition-matches" }, ud = ["onClick"], dd = ["onClick"], cd = { class: "vb-recognition-name" }, vd = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], md = { class: "vb-recognition-weight" }, pd = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], bd = { key: 2 }, fd = { key: 3 }, gd = {
  key: 4,
  class: "vb-data-note"
}, yd = {
  key: 3,
  class: "vb-data-note"
}, hd = { class: "vb-recognition-actions" }, kd = ["disabled"], wd = ["disabled"], $d = {
  __name: "PhotoRecognitionPanel",
  props: { draft: Object, legacyPhoto: Object, confirming: Boolean },
  emits: ["confirm"],
  setup(t, { emit: a }) {
    const n = t, u = a, { state: d } = Nn(), i = U(null), r = U(""), v = /* @__PURE__ */ new Map(), c = U(0), m = () => {
      i.value || c.value++;
    }, $ = U(Date.now());
    let P;
    Ge(() => {
      window.addEventListener("weiheng-media-synced", m), P = setInterval(() => {
        $.value = Date.now();
      }, 1e4);
    }), dl(() => {
      window.removeEventListener("weiheng-media-synced", m), clearInterval(P);
    });
    const f = H(() => n.draft.recognition), b = H(() => De.value && i.value && $.value - Date.parse(f.value?.startedAt || "") >= 12e4), g = H(() => {
      const h = f.value?.generatedAt;
      if (!h) return "";
      const N = new Date(h);
      return Number.isNaN(N.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(N);
    }), y = H(() => !n.confirming && f.value?.estimationStatus !== "pending" && !f.value?.confirmed && Sn(f.value?.items)), _ = U({}), C = U({}), j = (h) => !!C.value[h.id], L = (h) => _.value[h.id] ?? h.name ?? "";
    function G(h, N) {
      _.value[h.id] = N;
    }
    function J(h) {
      const N = (h.candidates || []).map((D) => ue[D.foodId]).filter(Boolean);
      return _.value[h.id] === void 0 && N.length ? N : Un(L(h), 5);
    }
    fe(() => [n.draft.date, n.draft.photoId, c.value], async ([h, N], D, le) => {
      let ae = !1;
      le(() => {
        ae = !0;
      }), r.value = "", N !== D?.[1] && (i.value = null, _.value = {}, C.value = {});
      try {
        if (N) {
          const re = await ds("photos", N);
          if (ae || n.draft.date !== h || n.draft.photoId !== N) return;
          i.value = re || null, re?.dataUrl && !n.draft.recognition ? ve(re) : re?.dataUrl && n.draft.recognition?.status === "complete" && !n.draft.recognition.confirmed && !["complete", "failed"].includes(n.draft.recognition.estimationStatus) && me(), !De.value && n.draft.recognition?.status === "pending" && n.draft.recognition.photoId === N && (re?.dataUrl ? ve(re, { resume: !0 }) : n.draft.recognition = { ...n.draft.recognition, status: "failed", error: "照片文件已不可用，请重新选择照片。" });
        } else if (n.legacyPhoto?.dataUrl && !Array.isArray(n.draft.savedEntries)) {
          const re = { ...n.legacyPhoto, id: crypto.randomUUID(), date: h };
          await kn("photos", re), !ae && n.draft.date === h && (n.draft.photoId = re.id, i.value = re);
        }
      } catch (re) {
        ae || (r.value = re.message, i.value = n.legacyPhoto || null);
      }
    }, { immediate: !0 });
    function se(h) {
      i.value = h, h || z();
    }
    async function z() {
      const h = n.draft.photoId;
      if (n.draft.photoId = null, n.draft.recognition = null, h && !d.records.some((N) => N.photoId === h) && !Object.values(d.drafts).some((N) => N.photoId === h)) try {
        await cs("photos", h);
      } catch (N) {
        r.value = N.message;
      }
    }
    async function K(h) {
      const N = n.draft.date, D = crypto.randomUUID();
      r.value = "";
      try {
        const le = { ...h, id: D, date: N, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (await kn("photos", le), n.draft.date !== N) return;
        i.value = le, n.draft.photoId = D, n.draft.recognition = null, await ve(le);
      } catch (le) {
        r.value = le.message;
      }
    }
    async function ge(h, N) {
      try {
        return await nt("recognize", { image: h, requestId: N, includeNutrition: !0 });
      } catch (D) {
        if (["CREDITS_EXHAUSTED", "NOT_CONFIGURED", "INVALID_CONFIG", "INVALID_IMAGE", "AUTH_FAILED", "INSUFFICIENT_BALANCE", "RATE_LIMITED", "MODEL_REQUEST"].includes(D?.code) || D?.message?.includes("超时")) throw D;
        return await new Promise((le) => setTimeout(le, 700)), nt("recognize", { image: h, requestId: N, includeNutrition: !0 });
      }
    }
    async function ve(h = i.value, { resume: N = !1 } = {}) {
      if (Me("photo") || !h?.dataUrl) return;
      const D = Ce(), le = n.draft, ae = le.photoId, re = le.recognition?.status === "pending" && le.recognition.photoId === ae ? le.recognition : null;
      if (re && !N) return;
      const ye = N && re?.requestId ? re.requestId : crypto.randomUUID();
      !N || !re ? le.recognition = { requestId: ye, photoId: ae, status: "pending", startedAt: (/* @__PURE__ */ new Date()).toISOString(), items: [], error: "", confirmed: !1 } : De.value && (le.recognition = { ...re, startedAt: (/* @__PURE__ */ new Date()).toISOString() });
      try {
        const B = ae || ye;
        let E = v.get(B);
        E || (E = ge(h.dataUrl, B), v.set(B, E), E.finally(() => {
          v.get(B) === E && v.delete(B);
        }).catch(() => {
        }));
        const I = await E, Q = d.drafts[le.date];
        if (!Q || Q.photoId !== ae || Q.recognition?.requestId !== ye || Q.recognition.status !== "pending") return;
        Q.recognition = { ...I, requestId: ye, photoId: ae, status: "complete", error: "", confirmed: !1 }, D === Ce() && I.items?.length && (Gn(D, "photo"), await me());
      } catch (B) {
        const E = d.drafts[le.date];
        E && E.photoId === ae && E.recognition?.requestId === ye && E.recognition.status === "pending" && (E.recognition = { ...E.recognition, status: "failed", error: B.message });
      }
    }
    async function me() {
      const h = Ce(), N = n.draft, D = N.recognition;
      if (!D || D.status !== "complete" || D.confirmed || !Sn(D.items)) return;
      const le = JSON.stringify(D.items.map(Zt)), ae = JSON.stringify([h, N.photoId, D.requestId, le]), re = () => h === Ce() && N === d.drafts[N.date] && N.recognition === D && JSON.stringify(D.items.map(Zt)) === le;
      D.estimationStatus = "pending", D.estimationError = "";
      try {
        if (await Ye(D.items.map((I) => I.reviewReason === "state_mismatch" ? null : I.foodId)), !re()) return;
        const ye = Bn(D.items);
        if (!ye.length) {
          D.estimationStatus = "complete";
          return;
        }
        let B = zt.get(ae);
        B || (B = nt("photo-food-estimate", { items: ye.map(({ entry: I }) => ({ name: I.name, grams: Number(I.grams) })) }), zt.set(ae, B), B.finally(() => {
          zt.get(ae) === B && zt.delete(ae);
        }).catch(() => {
        }));
        const E = await B;
        re() && (D.items = Ul(D.items, ye, E), D.estimationStatus = "complete");
      } catch (ye) {
        re() && (D.estimationStatus = "failed", D.estimationError = ye.message);
      } finally {
        D.estimationStatus === "pending" && (D.estimationStatus = "idle");
      }
    }
    function Z(h) {
      C.value[h.id] = !0, h.identityDecision = null, h.aiEstimate = null;
    }
    function he(h) {
      h.foodId = null, h.aiEstimate = null, h.identityDecision = null, h.userCorrected = !0;
    }
    function pe(h, N) {
      h.foodId = N.key, h.name = N.name, h.aiEstimate = null, h.userCorrected = !0, h.identityDecision = "selected", delete C.value[h.id];
    }
    function Ae(h) {
      const N = L(h).trim();
      N && (h.name = N, h.foodId = null, h.aiEstimate = null, h.userCorrected = !0, h.identityDecision = "manual", delete C.value[h.id]);
    }
    function Ee(h) {
      h.weightCorrected = !0, h.aiEstimate = null;
    }
    function Ie(h) {
      const N = ue[h.foodId], D = Number(h.grams);
      if (!N || !Number.isFinite(D) || D <= 0) return "";
      const le = Xl(N, D), ae = le.energy;
      return typeof ae == "number" ? `目录实测样本换算：${ae.toLocaleString("zh-CN", { maximumFractionDigits: 2 })} kcal` : "目录热量未知";
    }
    function X() {
      n.draft.recognition = { ...n.draft.recognition, status: "complete", recognitionId: n.draft.recognition?.recognitionId || crypto.randomUUID(), items: n.draft.recognition?.items || [], confirmed: !1, error: "", note: n.draft.recognition?.note || "手动补充，请核对名称与份量。" }, n.draft.recognition.items.push({ id: crypto.randomUUID(), name: "", foodId: null, grams: null, uncertainty: "手动补充，请填写实际可食部重量。" });
    }
    function S(h = !0) {
      if (!y.value) return;
      const N = _u(f.value.items);
      N && (f.value.items = N, u("confirm", { estimateMissing: h, batchId: f.value.recognitionId, items: N.map((D) => ({ ...D, estimated: !0, source: "photo" })) }));
    }
    function w(h) {
      const N = h.aiEstimate?.values;
      if (!N) return "";
      const D = (le) => Number(N[le]?.value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
      return `AI 估算本份：${D("energy")} kcal · 蛋白质 ${D("protein")} g · 碳水 ${D("carbs")} g · 脂肪 ${D("fat")} g`;
    }
    return (h, N) => (l(), s("section", Lu, [
      e("div", Bu, [
        N[5] || (N[5] = e("div", null, [
          e("h2", null, "这一餐的照片"),
          e("p", null, "拍一餐，核对后再记入。")
        ], -1)),
        e("span", Vu, [
          M(V, {
            name: "camera",
            size: 16
          })
        ])
      ]),
      e("p", qu, "选择照片后自动识别食物、估算重量，并补估缺失营养。压缩照片会经后端发送给维衡 AI。" + o(p(De) ? "最新一张饮食照片与草稿识别结果按账号同步。" : "照片与识别结果保存在当前浏览器。"), 1),
      M(Ln, { kind: "photo" }),
      N[14] || (N[14] = e("small", { class: "vb-data-note" }, "一次识别包含食物、重量、营养补估及保存后的首次 AI 营养报告，只计费一次；报告失败可重试，不重复扣分。游客免费次数按当前浏览器累计。", -1)),
      M(Pu, {
        "model-value": i.value,
        "onUpdate:modelValue": se,
        onSelected: K
      }, null, 8, ["model-value"]),
      r.value ? (l(), s("p", Gu, o(r.value), 1)) : k("", !0),
      f.value?.status === "pending" ? (l(), s("div", Ju, [
        N[8] || (N[8] = e("span", { class: "vb-loading-ring" }, null, -1)),
        e("div", null, [
          N[6] || (N[6] = e("strong", null, "正在识别这一餐…", -1)),
          N[7] || (N[7] = e("small", null, "识别食物与份量，结果需要你核对。", -1)),
          b.value ? (l(), s("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            onClick: N[0] || (N[0] = (D) => ve(i.value, { resume: !0 }))
          }, "等待过久，重新识别")) : k("", !0)
        ])
      ])) : k("", !0),
      f.value?.status === "failed" ? (l(), s("div", Hu, [
        e("p", Wu, o(f.value.error), 1),
        e("div", null, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: N[1] || (N[1] = (D) => ve()),
            disabled: p(Me)("photo")
          }, "重新识别", 8, Ku),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: X
          }, "手动录入")
        ])
      ])) : k("", !0),
      i.value && !f.value ? (l(), s("button", {
        key: 3,
        type: "button",
        class: "vb-button vb-button-quiet",
        onClick: N[2] || (N[2] = (D) => ve()),
        disabled: p(Me)("photo")
      }, "开始 AI 识别", 8, Yu)) : k("", !0),
      f.value?.status === "complete" ? (l(), s("div", Xu, [
        N[13] || (N[13] = e("p", { class: "vb-data-note" }, "食物与重量由 AI 估算，可直接修改，核对后确认加入。照片估重仅供参考。", -1)),
        f.value.model ? (l(), s("small", Qu, [
          T("由 " + o(p(ct)(f.value.model)) + " 识别", 1),
          g.value ? (l(), s("span", Zu, " · " + o(g.value), 1)) : k("", !0)
        ])) : k("", !0),
        f.value.estimationStatus === "pending" ? (l(), s("p", ed, "正在自动补估缺失营养…")) : k("", !0),
        f.value.estimationStatus === "failed" ? (l(), s("p", td, [
          T("补估未完成：" + o(f.value.estimationError), 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: me
          }, "重试补估")
        ])) : k("", !0),
        e("div", nd, [
          (l(!0), s(F, null, q(f.value.items, (D, le) => (l(), s("div", {
            key: D.id,
            class: "vb-recognized-item"
          }, [
            e("div", null, [
              e("strong", null, o(D.name || "待填写食物"), 1),
              !f.value.confirmed && !t.confirming ? (l(), s("button", {
                key: 0,
                type: "button",
                class: "vb-icon-button",
                "aria-label": "删除识别项" + (le + 1),
                onClick: (ae) => f.value.items.splice(le, 1)
              }, [
                M(V, {
                  name: "close",
                  size: 14
                })
              ], 8, ld)) : k("", !0)
            ]),
            !f.value.confirmed && !t.confirming ? (l(), s("div", sd, [
              j(D) ? k("", !0) : (l(), s("button", {
                key: 0,
                type: "button",
                onClick: (ae) => Z(D)
              }, "不对？改选食物", 8, ad))
            ])) : k("", !0),
            !f.value.confirmed && !t.confirming && j(D) ? (l(), s("div", od, [
              e("label", null, [
                N[9] || (N[9] = T("搜索实际食物", -1)),
                e("input", {
                  value: L(D),
                  maxlength: "100",
                  placeholder: "搜索食物名称",
                  onInput: (ae) => G(D, ae.target.value)
                }, null, 40, id)
              ]),
              e("div", rd, [
                (l(!0), s(F, null, q(J(D), (ae) => (l(), s("button", {
                  key: ae.key,
                  type: "button",
                  onClick: (re) => pe(D, ae)
                }, o(ae.name), 9, ud))), 128)),
                L(D).trim() ? (l(), s("button", {
                  key: 0,
                  type: "button",
                  onClick: (ae) => Ae(D)
                }, "使用此名称，不绑定目录", 8, dd)) : k("", !0)
              ])
            ])) : k("", !0),
            e("label", cd, [
              N[10] || (N[10] = T("食物名称", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (ae) => D.name = ae,
                maxlength: "100",
                disabled: f.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (le + 1) + "名称",
                onInput: (ae) => he(D)
              }, null, 40, vd), [
                [ke, D.name]
              ])
            ]),
            e("label", md, [
              N[11] || (N[11] = T("可食部", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (ae) => D.grams = ae,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                disabled: f.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (le + 1) + "克数",
                placeholder: "核对克数",
                onInput: (ae) => Ee(D)
              }, null, 40, pd), [
                [ke, D.grams]
              ]),
              N[12] || (N[12] = T("克", -1))
            ]),
            f.value.confirmed && D.foodId ? (l(), s("small", bd, o(p(ue)[D.foodId]?.source ? "目录实测 · " + Ie(D) : "目录缺失营养值"), 1)) : f.value.confirmed ? (l(), s("small", fd, o(D.aiEstimate ? "AI 估算补缺 · " + w(D) : "未匹配目录；可保留未知或使用 AI 补估"), 1)) : k("", !0),
            f.value.confirmed ? k("", !0) : (l(), s("small", gd, o(D.uncertainty || "AI 估重，请按实际份量核对。"), 1))
          ]))), 128))
        ]),
        f.value.items.length ? k("", !0) : (l(), s("p", yd, "没有识别到可靠的食物项目。可更换照片、重试或手动添加。")),
        e("div", hd, [
          !f.value.confirmed && !t.confirming ? (l(), s("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            disabled: p(Me)("photo"),
            onClick: N[3] || (N[3] = (D) => ve())
          }, "重新识别食物与重量", 8, kd)) : k("", !0),
          !f.value.confirmed && !t.confirming ? (l(), s("button", {
            key: 1,
            type: "button",
            class: "vb-text-button",
            onClick: X
          }, "＋补充遗漏食物")) : k("", !0),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !y.value,
            onClick: N[4] || (N[4] = (D) => S())
          }, o(f.value.confirmed ? "已加入本次选择" : f.value.estimationStatus === "pending" ? "正在补估…" : t.confirming ? "正在加入…" : "确认并加入记录"), 9, wd)
        ])
      ])) : k("", !0)
    ]));
  }
}, _d = /* @__PURE__ */ Qe($d, [["__scopeId", "data-v-a3b45b6b"]]), Cd = { class: "vb-diary-page" }, Ad = { class: "vb-page-title" }, Sd = { class: "vb-date-input" }, Id = ["max"], Ed = {
  key: 0,
  class: "vb-diary-grid"
}, xd = {
  class: "vb-diary-aside",
  "aria-label": "记录摘要和最近记录"
}, jd = ["disabled"], Ud = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Dd = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"], Rd = { class: "vb-section-heading" }, Pd = { class: "vb-pill" }, Nd = {
  key: 0,
  class: "vb-selected-list"
}, Td = {
  key: 1,
  class: "vb-muted-empty"
}, Od = { class: "vb-section-heading" }, Md = {
  key: 0,
  class: "vb-history-list"
}, zd = ["aria-label", "onClick"], Fd = ["onClick"], Ld = ["aria-label", "onClick"], Bd = {
  key: 1,
  class: "vb-muted-empty"
}, Vd = { class: "vb-section-heading" }, qd = { class: "vb-diary-search-row" }, Gd = { class: "vb-search-field" }, Jd = { class: "vb-meal-select" }, Hd = ["value"], Wd = {
  key: 0,
  class: "vb-search-results"
}, Kd = ["onClick"], Yd = {
  key: 0,
  class: "vb-search-empty"
}, Xd = { class: "vb-diary-entry-heading" }, Qd = {
  key: 1,
  class: "vb-diary-entries"
}, Zd = { class: "vb-diary-entry-title" }, ec = ["onClick"], tc = ["value", "onInput", "aria-label"], nc = ["aria-label", "onClick"], lc = { class: "vb-data-note" }, sc = {
  key: 0,
  class: "vb-pill"
}, ac = { class: "vb-entry-controls" }, oc = ["onUpdate:modelValue", "aria-label"], ic = { class: "vb-entry-meal" }, rc = ["onUpdate:modelValue"], uc = ["value"], dc = {
  key: 0,
  class: "vb-inline-warning"
}, cc = ["onClick"], vc = {
  key: 2,
  class: "vb-muted-empty"
}, mc = ["onToggle"], pc = { key: 0 }, bc = ["onClick"], fc = ["onClick"], gc = { class: "vb-field vb-notes-field" }, yc = { class: "vb-intake-more" }, hc = { key: 0 }, kc = {
  __name: "DiaryPage",
  props: { records: Array, reports: { type: Array, default: () => [] }, profile: Object, nutrition: Object, initialDate: String, saving: Boolean },
  emits: ["save", "remove", "analysis", "browse", "detail"],
  setup(t, { emit: a }) {
    const n = t, u = In("pushUndo", () => {
    }), d = a, { state: i, ensureDraft: r, addToDraft: v } = Nn(), { isStale: c } = Mn(), m = Et({}), $ = Et({});
    function P(S = /* @__PURE__ */ new Date()) {
      const w = S.getHours() * 60 + S.getMinutes();
      return w >= 300 && w < 600 ? "breakfast" : w >= 600 && w <= 840 ? "lunch" : w >= 960 && w <= 1260 ? "dinner" : "snack";
    }
    const f = U(n.initialDate || Re()), b = U(""), g = U(P()), y = U("selected"), _ = U(null), C = U("");
    fe(() => n.initialDate, (S) => {
      S && (f.value = S);
    }), fe(f, (S) => {
      r(S), C.value = "", b.value = "";
    }, { immediate: !0 });
    const j = H(() => i.drafts[f.value]), L = H(() => rn(j.value?.entries)), G = H(() => Un(b.value, 8)), J = H(() => n.records.find((S) => S.date === f.value)), se = H(() => L.value.length > 0 || !!(J.value && !Array.isArray(j.value?.savedEntries))), z = (S) => n.reports.find((w) => w.date === S), K = /* @__PURE__ */ new Set(), ge = U(!1);
    async function ve(S) {
      const w = f.value, h = Ce(), N = g.value, D = w + ":" + S.key;
      if (!K.has(D)) {
        K.add(D);
        try {
          if (await Ye(S.key), f.value !== w || Ce() !== h) return;
          v({ date: w, foodId: S.key, grams: S.grams || 100, meal: N }), b.value = "", y.value = "selected";
        } catch (le) {
          C.value = le.message;
        } finally {
          K.delete(D);
        }
      }
    }
    function me() {
      j.value.entries.push({ id: crypto.randomUUID(), foodId: null, name: b.value.trim(), grams: 100, meal: g.value, group: "unclassified", source: "manual", referenceConfirmed: !0 }), b.value = "";
    }
    function Z(S) {
      const w = j.value, [h] = w.entries.splice(S, 1);
      h && u({ label: "移除草稿食物", restore: () => w.entries.splice(S, 0, h) });
    }
    function he(S, w) {
      const h = w.target.value;
      h.trim() !== S.name.trim() && delete S.nutritionSnapshot, S.name = h;
    }
    async function pe({ batchId: S, estimateMissing: w = !1 }) {
      const h = f.value, N = Ce(), D = j.value, le = D.photoId, ae = D.recognition?.requestId;
      if (ge.value || D.appliedBatches.includes(S)) return;
      const re = D.recognition;
      if (re?.status !== "complete" || re.recognitionId !== S || !Cu(re.items)) {
        C.value = "请先逐项确认食物身份和克数。";
        return;
      }
      const ye = re.items.map((B) => ({ ...B }));
      ge.value = !0, C.value = "";
      try {
        await Ye(ye.map((ne) => ne.foodId));
        let B = ye, E = rn(An(B).map((ne) => ({ ...ne, id: crypto.randomUUID(), meal: g.value, source: "photo", estimated: !0 })));
        if (E.length !== ye.length) throw new Error("请核对每项食物名称与克数。");
        const I = Bn(B);
        let Q = [];
        if (I.length && w) {
          const ne = await nt("photo-food-estimate", { items: I.map(({ entry: be }) => ({ name: be.name, grams: be.grams })) });
          if (!Array.isArray(ne.estimates) || ne.estimates.length !== I.length) throw new Error("AI 估算结果不完整，请重试。");
          B = Ul(B, I, ne), Q = B.flatMap((be) => be.aiEstimate ? [be.aiEstimate] : []), E = rn(An(B).map((be, rt) => ({ ...be, id: E[rt].id, meal: g.value, source: "photo", estimated: !0 })));
        }
        if (f.value !== h || Ce() !== N || j.value !== D || D.photoId !== le || D.recognition?.requestId !== ae || D.appliedBatches.includes(S)) return;
        for (const ne of Q) D.recognition.items[Number(ne.entryId)].aiEstimate = ne;
        D.entries.push(...E), D.appliedBatches.push(S), D.recognition.confirmed = !0, y.value = "selected", re.photoReportId && (D.photoReportIds = [.../* @__PURE__ */ new Set([...D.photoReportIds || [], re.photoReportId])].slice(-16));
      } catch (B) {
        C.value = `未收录食物的 AI 营养估算失败：${B.message}。请核对食物后重试，尚未加入记录。`;
      } finally {
        ge.value = !1;
      }
    }
    function Ae() {
      if (n.saving || !se.value) return;
      if (C.value = "", L.value.length !== j.value.entries.length) {
        C.value = "请填写每项食物名称，并将克数设为 0.1–5000 克；不需要的项目可删除。";
        return;
      }
      const S = JSON.parse(JSON.stringify(j.value));
      Array.isArray(S.savedEntries) && (S.entries = [...S.savedEntries, ...S.entries], delete S.savedEntries), d("save", S);
    }
    function Ee(S) {
      y.value = S, matchMedia("(max-width:950px)").matches && qe(() => _.value?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
    function Ie(S) {
      const w = ["ArrowRight", "ArrowDown", "End"].includes(S.key) ? "history" : ["ArrowLeft", "ArrowUp", "Home"].includes(S.key) ? "selected" : null;
      w && (S.preventDefault(), Ee(w), qe(() => document.getElementById("vb-tab-" + w)?.focus()));
    }
    function X(S) {
      const w = z(S.date);
      return w ? w.status === "complete" && c(w, S, n.profile) ? "报告需更新" : w.status === "pending" ? "分析中" : w.status === "complete" ? "查看 AI 报告" : "重试 AI 分析" : "生成 AI 报告";
    }
    return (S, w) => (l(), s("div", Cd, [
      e("div", Ad, [
        w[8] || (w[8] = e("div", null, [
          e("h1", null, "饮食记录"),
          e("p", null, "填写可食部克数，核对食物，再保存这一天。")
        ], -1)),
        e("label", Sd, [
          M(V, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": w[0] || (w[0] = (h) => f.value = h),
            type: "date",
            max: p(Re)(),
            "aria-label": "饮食记录日期"
          }, null, 8, Id), [
            [ke, f.value]
          ])
        ])
      ]),
      j.value ? (l(), s("div", Ed, [
        e("aside", xd, [
          (l(), ce(_d, {
            key: f.value,
            draft: j.value,
            "legacy-photo": J.value?.photo,
            confirming: ge.value,
            onConfirm: pe
          }, null, 8, ["draft", "legacy-photo", "confirming"])),
          e("div", {
            class: _e(["vb-diary-actions", { "has-analysis": J.value }])
          }, [
            e("button", {
              type: "submit",
              form: "vb-diary-form",
              class: "vb-button vb-button-primary vb-save-record",
              disabled: t.saving || !se.value
            }, [
              T(o(t.saving ? "正在保存…" : "保存记录"), 1),
              M(V, {
                name: "arrow",
                size: 17
              })
            ], 8, jd),
            J.value ? (l(), s("button", {
              key: 0,
              type: "button",
              class: "vb-button vb-button-soft",
              onClick: w[1] || (w[1] = (h) => S.$emit("analysis", f.value))
            }, o(X(J.value)), 1)) : k("", !0),
            C.value ? (l(), s("p", Ud, o(C.value), 1)) : k("", !0)
          ], 2),
          e("div", {
            class: "vb-diary-tabs",
            role: "tablist",
            "aria-label": "饮食记录摘要",
            onKeydown: Ie
          }, [
            (l(!0), s(F, null, q([["selected", "本次选择", L.value.length], ["history", "最近记录", t.records.length]], ([h, N, D]) => (l(), s("button", {
              id: "vb-tab-" + h,
              key: h,
              type: "button",
              role: "tab",
              "aria-selected": y.value === h,
              "aria-controls": "vb-panel-" + h,
              tabindex: y.value === h ? 0 : -1,
              class: _e({ selected: y.value === h }),
              onClick: (le) => Ee(h)
            }, [
              T(o(N), 1),
              e("span", null, o(D), 1)
            ], 10, Dd))), 128))
          ], 32),
          y.value === "selected" ? (l(), s("section", {
            key: 0,
            id: "vb-panel-selected",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-selected-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-selected",
            tabindex: "0"
          }, [
            e("div", Rd, [
              e("div", null, [
                w[9] || (w[9] = e("h2", null, "本次选择", -1)),
                e("p", null, o(f.value), 1)
              ]),
              e("span", Pd, o(L.value.length) + " 项", 1)
            ]),
            M(Pn, {
              entries: L.value,
              compact: ""
            }, null, 8, ["entries"]),
            L.value.length ? (l(), s("div", Nd, [
              (l(!0), s(F, null, q(L.value, (h) => (l(), s("div", {
                key: h.id
              }, [
                e("span", null, [
                  T(o(h.name), 1),
                  e("small", null, o(p(Lt).find(([N]) => N === h.meal)?.[1]) + o(h.estimated ? " · 估重" : ""), 1)
                ]),
                e("strong", null, [
                  T(o(h.grams), 1),
                  w[10] || (w[10] = e("small", null, " g", -1))
                ])
              ]))), 128))
            ])) : (l(), s("p", Td, "选择食物后，会在这里汇总。"))
          ], 512)) : (l(), s("section", {
            key: 1,
            id: "vb-panel-history",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-history-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-history",
            tabindex: "0"
          }, [
            e("div", Od, [
              w[11] || (w[11] = e("div", null, [
                e("h2", null, "最近记录"),
                e("p", null, "打开记录或查看历史分析")
              ], -1)),
              M(V, {
                name: "calendar",
                size: 18
              })
            ]),
            t.records.length ? (l(), s("div", Md, [
              (l(!0), s(F, null, q(t.records.slice(0, 12), (h) => (l(), s("div", {
                key: h.date,
                class: "vb-history-item vb-history-with-ai"
              }, [
                e("button", {
                  type: "button",
                  "aria-label": `打开 ${h.date} 的饮食记录`,
                  onClick: (N) => f.value = h.date
                }, [
                  w[12] || (w[12] = e("span", { class: "vb-status-dot" }, null, -1)),
                  e("span", null, [
                    e("strong", null, o(h.date), 1),
                    e("small", null, o(Object.values(h.foods || {}).filter((N) => Number(N) > 0).length) + " 类食物", 1)
                  ])
                ], 8, zd),
                e("button", {
                  type: "button",
                  class: "vb-history-analysis",
                  onClick: (N) => S.$emit("analysis", h.date)
                }, o(X(h)), 9, Fd),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "删除" + h.date + "的记录",
                  onClick: (N) => S.$emit("remove", h.date)
                }, [
                  M(V, {
                    name: "close",
                    size: 14
                  })
                ], 8, Ld)
              ]))), 128))
            ])) : (l(), s("p", Bd, "你的第一天记录，从今天开始。"))
          ], 512))
        ]),
        e("form", {
          id: "vb-diary-form",
          class: "vb-glass vb-diary-form",
          onSubmit: lt(Ae, ["prevent"])
        }, [
          e("div", Vd, [
            w[13] || (w[13] = e("div", null, [
              e("h2", null, "这一天，吃了什么？"),
              e("p", null, "条目会保留在本地草稿，保存后进入最近记录。")
            ], -1)),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: w[2] || (w[2] = (h) => S.$emit("browse"))
            }, "食物浏览 →")
          ]),
          e("div", qd, [
            e("label", Gd, [
              M(V, {
                name: "search",
                size: 18
              }),
              oe(e("input", {
                "onUpdate:modelValue": w[3] || (w[3] = (h) => b.value = h),
                type: "search",
                "aria-label": "搜索记录食物",
                placeholder: "搜索同一食物库，如香蕉、西红柿",
                onKeydown: w[4] || (w[4] = Bl(lt((h) => G.value[0] && ve(G.value[0]), ["prevent"]), ["enter"]))
              }, null, 544), [
                [ke, b.value]
              ])
            ]),
            e("label", Jd, [
              w[14] || (w[14] = e("span", null, "添加到", -1)),
              oe(e("select", {
                "onUpdate:modelValue": w[5] || (w[5] = (h) => g.value = h),
                "aria-label": "添加食物的餐次"
              }, [
                (l(!0), s(F, null, q(p(Lt), ([h, N]) => (l(), s("option", {
                  key: h,
                  value: h
                }, o(N), 9, Hd))), 128))
              ], 512), [
                [ze, g.value]
              ])
            ])
          ]),
          b.value.trim() ? (l(), s("div", Wd, [
            (l(!0), s(F, null, q(G.value, (h) => (l(), s("button", {
              key: h.key,
              type: "button",
              class: "vb-search-result",
              onClick: (N) => ve(h)
            }, [
              e("span", null, [
                e("strong", null, o(h.name), 1),
                e("small", null, o(h.state) + " · " + o(h.source ? "数据库样本" : "暂无成分数据"), 1)
              ]),
              M(V, {
                name: "plus",
                size: 17
              })
            ], 8, Kd))), 128)),
            G.value.length ? k("", !0) : (l(), s("p", Yd, "没有匹配项，可以手动录入；缺失营养数据不会当作 0。")),
            e("button", {
              class: "vb-add-custom-button",
              type: "button",
              onClick: me
            }, [
              T("手动添加“" + o(b.value) + "”", 1),
              M(V, {
                name: "plus",
                size: 16
              })
            ])
          ])) : k("", !0),
          e("div", Xd, [
            e("h3", null, [
              w[15] || (w[15] = T("已选食物 ", -1)),
              e("small", null, o(j.value.entries.length) + " 项", 1)
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: me
            }, "＋手动添加")
          ]),
          j.value.entries.length ? (l(), s("div", Qd, [
            (l(!0), s(F, null, q(j.value.entries, (h, N) => (l(), s("article", {
              key: h.id,
              class: "vb-diary-entry"
            }, [
              e("div", Zd, [
                h.foodId ? (l(), s("button", {
                  key: 0,
                  type: "button",
                  class: "vb-entry-name",
                  onClick: (D) => S.$emit("detail", h.foodId)
                }, [
                  T(o(p(tn)(p(ue)[h.foodId]) || h.name), 1),
                  M(V, {
                    name: "chevron",
                    size: 13
                  })
                ], 8, ec)) : (l(), s("input", {
                  key: 1,
                  value: h.name,
                  onInput: (D) => he(h, D),
                  "aria-label": "手动食物" + (N + 1) + "名称",
                  placeholder: "填写食物名称",
                  maxlength: "100",
                  required: ""
                }, null, 40, tc)),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "移除食物" + (N + 1),
                  onClick: (D) => Z(N)
                }, [
                  M(V, {
                    name: "close",
                    size: 15
                  })
                ], 8, nc)
              ]),
              e("p", lc, [
                T(o(h.foodId ? p(ue)[h.foodId]?.state : h.nutritionSnapshot?.dataType === "ai-estimate" ? "未匹配食物目录" : "未匹配食物目录，尚无成分值") + o(h.estimated ? " · 份量为估算" : ""), 1),
                h.nutritionSnapshot?.dataType === "ai-estimate" ? (l(), s("span", sc, "含AI估算")) : k("", !0)
              ]),
              M(xl, {
                food: p(ue)[h.foodId],
                onChoose: (D) => {
                  h.grams = D, h.estimated = !0;
                }
              }, null, 8, ["food", "onChoose"]),
              e("div", ac, [
                e("label", null, [
                  w[16] || (w[16] = T("可食部重量", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (D) => h.grams = D,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    required: "",
                    "aria-label": (p(ue)[h.foodId]?.name || h.name || "食物") + "克数"
                  }, null, 8, oc), [
                    [ke, h.grams]
                  ]),
                  w[17] || (w[17] = e("small", null, "克", -1))
                ]),
                e("label", ic, [
                  w[18] || (w[18] = e("span", null, "餐次", -1)),
                  oe(e("select", {
                    "onUpdate:modelValue": (D) => h.meal = D
                  }, [
                    (l(!0), s(F, null, q(p(Lt), ([D, le]) => (l(), s("option", {
                      key: D,
                      value: D
                    }, o(le), 9, uc))), 128))
                  ], 8, rc), [
                    [ze, h.meal]
                  ])
                ])
              ]),
              h.referenceConfirmed === !1 ? (l(), s("p", dc, [
                w[19] || (w[19] = T("这是历史记录，具体数据库样本尚未确认，不计入营养小计。", -1)),
                p(ue)[h.foodId]?.source ? (l(), s("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  onClick: (D) => h.referenceConfirmed = !0
                }, "核对后使用此参考样本", 8, cc)) : (l(), s("button", {
                  key: 1,
                  type: "button",
                  class: "vb-text-button",
                  onClick: w[6] || (w[6] = (D) => S.$emit("browse"))
                }, "查找具体食物"))
              ])) : k("", !0)
            ]))), 128))
          ])) : (l(), s("p", vc, "从搜索或下方类别中选择食物，也可以拍照后确认添加。")),
          (l(!0), s(F, null, q(p(hn), (h) => (l(), s("details", {
            key: h.key,
            class: "vb-diary-food-group",
            onToggle: (N) => m[h.key] = N.target.open
          }, [
            e("summary", null, [
              M(V, {
                name: p(bl)[h.key],
                size: 18
              }, null, 8, ["name"]),
              T(o(h.name), 1),
              e("small", null, o(h.items.length) + " 个条目", 1),
              M(V, {
                name: "chevron",
                size: 14
              })
            ]),
            m[h.key] ? (l(), s("div", pc, [
              (l(!0), s(F, null, q(h.items.slice(0, $[h.key] || 24), ([N, D]) => (l(), s("button", {
                key: N,
                type: "button",
                onClick: (le) => ve(p(ue)[N])
              }, o(D) + " ＋", 9, bc))), 128)),
              h.items.length > ($[h.key] || 24) ? (l(), s("button", {
                key: 0,
                type: "button",
                onClick: (N) => $[h.key] = ($[h.key] || 24) + 24
              }, "再显示24项", 8, fc)) : k("", !0)
            ])) : k("", !0)
          ], 40, mc))), 128)),
          e("label", gc, [
            w[20] || (w[20] = T("补充备注 ", -1)),
            w[21] || (w[21] = e("span", null, "可选，不发送给 AI", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": w[7] || (w[7] = (h) => j.value.notes = h),
              rows: "3",
              maxlength: "240",
              placeholder: "记录做法、口味或当天的感受…"
            }, null, 512), [
              [ke, j.value.notes]
            ])
          ]),
          e("details", yc, [
            w[22] || (w[22] = e("summary", null, "查看记录依据", -1)),
            w[23] || (w[23] = e("p", null, "保存所选样本或AI估算快照，未知值不补0。旧记录未保存快照时仍依据原目录计算。", -1)),
            (l(!0), s(F, null, q(L.value, (h) => (l(), s("p", {
              key: h.id
            }, [
              T(o(h.name) + "：" + o(h.nutritionSnapshot?.source?.name || p(ct)(h.nutritionSnapshot?.estimate?.model) || "原目录数据"), 1),
              h.nutritionSnapshot?.estimate ? (l(), s("span", hc, " · " + o(h.nutritionSnapshot.estimate.assumption), 1)) : k("", !0)
            ]))), 128))
          ])
        ], 32)
      ])) : k("", !0)
    ]));
  }
}, wc = { class: "vb-food-card vb-glass" }, $c = ["aria-label"], _c = { class: "vb-food-card-copy" }, Cc = { class: "vb-small-label" }, Ac = { key: 0 }, Sc = { key: 0 }, Ic = {
  key: 1,
  class: "vb-food-composition-note"
}, Ec = { class: "vb-food-card-bottom" }, xc = ["aria-pressed"], il = {
  __name: "FoodCard",
  props: { food: Object, compared: Boolean },
  emits: ["detail", "compare"],
  setup(t) {
    const a = t;
    fe(() => a.food.key, (i) => {
      Ye(i).catch(() => {
      });
    }, { immediate: !0 });
    const { photo: n, loading: u, failed: d } = El(() => a.food);
    return (i, r) => (l(), s("article", wc, [
      e("button", {
        type: "button",
        class: "vb-food-card-open",
        "aria-label": "查看" + t.food.name + "详情",
        onClick: r[0] || (r[0] = (v) => i.$emit("detail", t.food.key))
      }, [
        M(Fn, {
          food: t.food,
          photo: p(n),
          loading: p(u),
          failed: p(d),
          class: "vb-food-card-image",
          label: !1
        }, null, 8, ["food", "photo", "loading", "failed"]),
        e("div", _c, [
          e("span", Cc, o(t.food.categoryName), 1),
          e("h3", null, o(p(tn)(t.food)), 1),
          e("p", null, o(p(zn)(t.food)), 1),
          t.food.source ? (l(), s("dl", Ac, [
            (l(!0), s(F, null, q(p(Xe), (v) => (l(), s("div", {
              key: v.id
            }, [
              e("dt", null, o(v.id === "carbs" ? "碳水" : v.name), 1),
              e("dd", null, [
                T(o(p(tt)(t.food.nutrients[v.id])), 1),
                t.food.nutrients[v.id] != null ? (l(), s("small", Sc, o(v.unit), 1)) : k("", !0)
              ])
            ]))), 128))
          ])) : (l(), s("p", Ic, [
            r[3] || (r[3] = T("按实际配方记录份量", -1)),
            r[4] || (r[4] = e("br", null, null, -1)),
            T(o(p(ml).estimates?.[t.food.key] ? "已保存AI单值估算 · 查看假设" : "营养数据暂缺 · 可记录份量"), 1)
          ]))
        ])
      ], 8, $c),
      e("div", Ec, [
        e("span", null, o(t.food.source ? "每 100 克可食部" : "按实际食用份量记录"), 1),
        t.food.source ? (l(), s("button", {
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
          T(o(t.compared ? "已选对比" : "加入对比"), 1)
        ], 10, xc)) : (l(), s("button", {
          key: 0,
          type: "button",
          onClick: r[1] || (r[1] = (v) => i.$emit("detail", t.food.key))
        }, "查看与记录 →"))
      ])
    ]));
  }
}, jc = /* @__PURE__ */ JSON.parse(`[{"key":"01","category":"谷类","filename":"category-01.jpg","title":"Whole wheat grain flour being scooped.jpg","author":"Margaret Hoogstrate","sourceUrl":"https://commons.wikimedia.org/wiki/File:Whole_wheat_grain_flour_being_scooped.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"Whole wheat flour being scooped. Because the whole grain is used, darker colored flakes of bran are visible in the flour. Deutsch: Vollkornweizenmehl wird geschöpft. Da das ganze Korn verwendet wird, sind dunkler gefärbte Kleieschüppchen im Mehl sichtbar. Dieses Mehl wurde in einer Mühle in Schiedam in den Niederlanden gemahlen. Es werden keine Konservierungs- oder Zusatzstoffe verwendet. This flo","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Whole_wheat_grain_flour_being_scooped.jpg/960px-Whole_wheat_grain_flour_being_scooped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"02","category":"薯类","filename":"category-02.jpg","title":"Potato (3780830486).jpg","author":"ben dalton from leeds, uk","sourceUrl":"https://commons.wikimedia.org/wiki/File:Potato_(3780830486).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"these are all experiments with a curved paper background and white bin-liner to diffuse natural light from a window. more to come :) &lt;a href=\\"https://creativecommons.org/publicdomain/zero/1.0/\\" rel=\\"noreferrer nofollow\\"&gt;CC0&lt;/a&gt; To the extent possible under law, &lt;a href=\\"http://bendalton.noii.net/\\" rel=\\"noreferrer nofollow\\"&gt;Ben Dalton&lt;/a&gt; has waived all copyright and related or neighbouring rights to this photo. You can link back to this page if you would like to credit Ben for taking the photo, but you don't have to. However, if you would like to embed the copy of this photo that is hosted on Flickr in outside web sites, you must follow &lt;a href=\\"https://www.flickr.com/guidelines.gne\\"&gt;Flickr's hosting guidelines&lt;/a&gt;.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Potato_%283780830486%29.jpg/1280px-Potato_%283780830486%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"03","category":"豆类","filename":"category-03.jpg","title":"Cooked soybeans on plate.jpg","author":"rawpixel","sourceUrl":"https://commons.wikimedia.org/wiki/File:Cooked_soybeans_on_plate.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Cooked soybeans on plate","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cooked_soybeans_on_plate.jpg/960px-Cooked_soybeans_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"04","category":"蔬菜","filename":"category-04.jpg","title":"Basket with vegetables 2017 G1.jpg","author":"George Chernilevsky","sourceUrl":"https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Basket with vegetables. Cucumbers, vegetable marrows and bush pumpkins. Ukraine, Vinnytsia Oblast, Vinnytsia Raion.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Basket_with_vegetables_2017_G1.jpg/960px-Basket_with_vegetables_2017_G1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"05","category":"菌藻","filename":"category-05.jpg","title":"Lentinula edodes 20101113 a.jpg","author":"Batholith (talk)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lentinula_edodes_20101113_a.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Shiitake. Binomial name: Lentinula edodes","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lentinula_edodes_20101113_a.jpg/960px-Lentinula_edodes_20101113_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"06","category":"水果","filename":"category-06.jpg","title":"Assortment of fruit.jpg","author":"Daniel Sone (Photographer)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Assortment_of_fruit.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Title Assortment of Fruit Description An assortment of fruits, including, strawberries, blueberries, pineapple, raspberries, blackberries, grapes and cantaloupe. Topics/Categories Food and Drink Type Color, Photo Source National Cancer Institute","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Assortment_of_fruit.jpg/960px-Assortment_of_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"07","category":"坚果种子","filename":"category-07.jpg","title":"Mixed Nuts (Alabama Extension).jpg","author":"Alabama Extension","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"ACES | Janet Guynn","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mixed_Nuts_%28Alabama_Extension%29.jpg/960px-Mixed_Nuts_%28Alabama_Extension%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"08","category":"畜肉","filename":"category-08.jpg","title":"Raw beef steak, 2011.jpg","author":"Jellaluna","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_beef_steak,_2011.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Rohes Rindersteak.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Raw_beef_steak%2C_2011.jpg/960px-Raw_beef_steak%2C_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"09","category":"禽肉","filename":"category-09.jpg","title":"Raw chicken thighs.jpg","author":"gran","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"פרגיות עוף","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"10","category":"乳类","filename":"category-10.jpg","title":"Milk 2.jpg","author":"Daria-Yakovleva","sourceUrl":"https://commons.wikimedia.org/wiki/File:Milk_2.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"picture of milk in jug and glasses","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Milk_2.jpg/1280px-Milk_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"11","category":"蛋类","filename":"category-11.jpg","title":"6-Pack-Chicken-Eggs.jpg","author":"Evan-Amos","sourceUrl":"https://commons.wikimedia.org/wiki/File:6-Pack-Chicken-Eggs.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A six pack of organic chicken eggs, from a New York CSA. Included is a mix of white and brown eggs in a standard egg crate.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/960px-6-Pack-Chicken-Eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"12","category":"水产","filename":"category-12.jpg","title":"Raw salmon fillets.jpg","author":"FULVIO_TOGNON","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_salmon_fillets.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Raw salmon fillets","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Raw_salmon_fillets.jpg/1280px-Raw_salmon_fillets.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"13","category":"婴幼儿食品","filename":"category-13.jpg","title":"Starting solids - homemade baby food in a bowl.jpg","author":"MAKY.OREL","sourceUrl":"https://commons.wikimedia.org/wiki/File:Starting_solids_-_homemade_baby_food_in_a_bowl.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Homemade baby food, combination of potato puree mixed with mashed salmon and boiled soft pieces of vegetable (parsley) in a plastic bowl with a spoon","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Starting_solids_-_homemade_baby_food_in_a_bowl.jpg/960px-Starting_solids_-_homemade_baby_food_in_a_bowl.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"14","category":"小吃甜饼","filename":"category-14.jpg","title":"Koekjestrommel open.jpg","author":"Pudding4brains","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koekjestrommel_open.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Biscuits Location: Netherlands Keywords: --- nl: Koekjes in koekjestrommel Locatie: Nederland Trefwoorden:","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/8/8c/Koekjestrommel_open.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"},{"key":"15","category":"速食","filename":"category-15.jpg","title":"Lobster instant noodle.jpg","author":"Ruocaled","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lobster_instant_noodle.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"a bowl of instant noodles with lobster.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/960px-Lobster_instant_noodle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"16","category":"无酒精饮料","filename":"category-16.jpg","title":"Orange juice 1 edit1.jpg","author":"Agency of the United States Department of Agriculture Edited Version by: Arad","sourceUrl":"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A glass of Orange juice.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"17","category":"含酒精饮料","filename":"category-17.jpg","title":"Wine being poured into a glass.jpg","author":"Fabio Ingrosso","sourceUrl":"https://commons.wikimedia.org/wiki/File:Wine_being_poured_into_a_glass.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"A red wine being poured into a wine glass to serve","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"18","category":"糖蜂蜜蜜饯","filename":"category-18.jpg","title":"Dipper stick and honey in a jar.jpg","author":"Shixart1985","sourceUrl":"https://commons.wikimedia.org/wiki/File:Dipper_stick_and_honey_in_a_jar.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Dipper stick and honey in a jar","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dipper_stick_and_honey_in_a_jar.jpg/960px-Dipper_stick_and_honey_in_a_jar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"19","category":"油脂","filename":"category-19.jpg","title":"Bottle of olive oil.jpg","author":"margenauer from Pixabay","sourceUrl":"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"A glass bottle of olive oil","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Bottle_of_olive_oil.jpg/960px-Bottle_of_olive_oil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"20","category":"调味","filename":"category-20.jpg","title":"Spices (5466679811).jpg","author":"Jules Morgan from Montreal, Canada","sourceUrl":"https://commons.wikimedia.org/wiki/File:Spices_(5466679811).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"spices","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/e/ed/Spices_%285466679811%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"}]`), Uc = { class: "vb-food-hub" }, Dc = { class: "vb-page-title" }, Rc = ["aria-expanded"], Pc = { class: "vb-glass vb-food-search-hero" }, Nc = { class: "vb-icon-badge" }, Tc = { class: "vb-food-search-input" }, Oc = {
  key: 1,
  class: "vb-food-suggestions"
}, Mc = ["onClick"], zc = { class: "vb-recommended" }, Fc = ["onClick"], Lc = {
  key: 0,
  class: "vb-glass vb-food-ask"
}, Bc = { class: "vb-section-heading" }, Vc = {
  key: 0,
  class: "vb-comparison-chips"
}, qc = ["onClick"], Gc = { class: "vb-field" }, Jc = { class: "vb-ask-bottom" }, Hc = ["disabled"], Wc = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Kc = {
  key: 2,
  class: "vb-ai-answer"
}, Yc = {
  key: 0,
  class: "vb-data-note"
}, Xc = { class: "vb-answer-foods" }, Qc = ["onClick"], Zc = { class: "vb-data-note" }, ev = { class: "vb-data-note" }, tv = {
  key: 1,
  class: "vb-compare-bar"
}, nv = ["onClick"], lv = {
  key: 2,
  class: "vb-data-note",
  role: "status"
}, sv = { class: "vb-food-results-grid" }, av = { class: "vb-section-heading vb-category-heading" }, ov = { class: "vb-food-category-grid" }, iv = ["onClick"], rv = ["src", "alt"], uv = { class: "vb-food-results-top" }, dv = { class: "vb-food-filter" }, cv = { key: 0 }, vv = ["onClick"], mv = { key: 1 }, pv = ["value"], bv = { class: "vb-food-results-grid" }, fv = {
  key: 0,
  class: "vb-glass vb-food-empty"
}, gv = {
  key: 1,
  class: "vb-food-pagination",
  "aria-label": "食物列表分页"
}, yv = ["disabled"], hv = ["disabled"], kv = {
  key: 5,
  class: "vb-food-source-note vb-reference-samples"
}, wv = { class: "vb-reference-sample-list" }, $v = ["onClick"], _v = { key: 0 }, Cv = { class: "vb-food-source-note" }, Av = ["href"], Sv = ["href"], Iv = {
  __name: "FoodBrowserPage",
  emits: ["detail"],
  setup(t) {
    const a = U(""), n = U(""), u = U(""), d = U(""), i = U("relevance"), r = U(1), v = U(!1), c = U([]), m = U(""), $ = U(!1), P = U(""), f = U(!1), b = U(null), g = U(""), y = un, _ = new Set(un.map((X) => X.key)), C = new Set(Ql.map((X) => X.key)), j = H(() => n.value ? dn(n.value).map((X) => X.food).filter((X) => C.has(X.key) && !_.has(X.key)) : []);
    function L(X, S = yt.length) {
      return dn(X).map((w) => w.food).filter((w) => _.has(w.key)).slice(0, S);
    }
    const G = H(() => a.value.trim() ? L(a.value, yt.length).slice(0, 5) : []), J = (X) => y.filter((S) => S.category === X).length, se = un.length, z = [...new Map(["白菜", "西兰花", "西红柿", "胡萝卜", "苹果", "香蕉", "蓝莓", "米饭", "牛奶", "鸡蛋", "豆腐", "鸡胸肉"].map((X) => {
      const S = dn(X).map((w) => w.food).filter((w) => _.has(w.key));
      return S.find((w) => w.source) || S[0];
    }).filter(Boolean).map((X) => [X.key, X])).values()], K = H(() => {
      let X = n.value ? L(n.value) : [...y].sort((S, w) => +!S.source - +!w.source);
      return u.value && (X = X.filter((S) => S.category === u.value)), X;
    }), ge = H(() => [...new Set(K.value.map((X) => X.subcategory))]), ve = H(() => {
      let X = K.value.filter((S) => !d.value || S.subcategory === d.value);
      if (i.value !== "relevance") {
        const [S, w] = i.value.split(":");
        X = [...X].sort((h, N) => {
          if (S === "name") return h.name.localeCompare(N.name, "zh");
          const D = h.nutrients[S], le = N.nutrients[S];
          return D == null || le == null ? +(D == null) - +(le == null) : (w === "asc" ? 1 : -1) * (D - le);
        });
      }
      return X;
    }), me = H(() => Math.max(1, Math.ceil(ve.value.length / 12))), Z = H(() => ve.value.slice((r.value - 1) * 12, r.value * 12));
    fe([d, i], () => r.value = 1);
    function he(X = a.value) {
      a.value = X.trim(), n.value = a.value, u.value = "", d.value = "", r.value = 1, v.value = !1;
    }
    function pe(X) {
      u.value = X, n.value = "", a.value = "", d.value = "", r.value = 1, i.value = "relevance";
    }
    function Ae() {
      u.value = "", n.value = "", a.value = "", d.value = "", r.value = 1;
    }
    function Ee(X) {
      m.value = "", c.value.includes(X) ? c.value = c.value.filter((S) => S !== X) : c.value.length < 2 ? c.value.push(X) : m.value = "每次选择两种食物进行比较。";
    }
    async function Ie() {
      if (!(f.value || !P.value.trim())) {
        f.value = !0, g.value = "", b.value = null;
        try {
          b.value = await nt("ask", { question: P.value.trim(), foodIds: c.value });
        } catch (X) {
          g.value = X.message;
        } finally {
          f.value = !1;
        }
      }
    }
    return (X, S) => (l(), s("div", Uc, [
      e("div", Dc, [
        e("div", null, [
          S[14] || (S[14] = e("h1", null, "食物浏览与查询", -1)),
          e("p", null, o(p(se).toLocaleString()) + " 项有照片的食材与菜式，按名称搜索，打开卡片查看营养与来源。", 1)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet",
          "aria-expanded": $.value,
          onClick: S[0] || (S[0] = (w) => $.value = !$.value)
        }, [
          M(V, {
            name: "sparkles",
            size: 17
          }),
          S[15] || (S[15] = T("问 AI", -1))
        ], 8, Rc)
      ]),
      e("section", Pc, [
        e("span", Nc, [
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
          onSubmit: S[3] || (S[3] = lt((w) => he(), ["prevent"]))
        }, [
          e("div", Tc, [
            M(V, {
              name: "search",
              size: 19
            }),
            oe(e("input", {
              "onUpdate:modelValue": S[1] || (S[1] = (w) => a.value = w),
              type: "search",
              placeholder: "试试香蕉、西红柿、鸡胸肉…",
              "aria-label": "食物查询关键词",
              autocomplete: "off",
              onFocus: S[2] || (S[2] = (w) => v.value = !0)
            }, null, 544), [
              [ke, a.value]
            ]),
            a.value ? (l(), s("button", {
              key: 0,
              type: "button",
              class: "vb-icon-button",
              "aria-label": "清空食物查询",
              onClick: Ae
            }, [
              M(V, {
                name: "close",
                size: 15
              })
            ])) : k("", !0),
            v.value && G.value.length ? (l(), s("div", Oc, [
              (l(!0), s(F, null, q(G.value, (w) => (l(), s("button", {
                key: w.key,
                type: "button",
                onClick: (h) => he(w.name)
              }, [
                T(o(w.name), 1),
                e("small", null, o(w.state), 1)
              ], 8, Mc))), 128))
            ])) : k("", !0)
          ]),
          S[16] || (S[16] = e("button", {
            class: "vb-button vb-button-primary",
            type: "submit"
          }, "搜索", -1))
        ], 32),
        e("div", zc, [
          S[17] || (S[17] = e("span", null, "推荐搜索", -1)),
          (l(), s(F, null, q(["香蕉", "白菜", "燕麦", "鸡胸肉", "鸡蛋"], (w) => e("button", {
            key: w,
            type: "button",
            onClick: (h) => he(w)
          }, o(w), 9, Fc)), 64))
        ])
      ]),
      $.value ? (l(), s("section", Lc, [
        e("div", Bc, [
          S[19] || (S[19] = e("div", null, [
            e("span", { class: "vb-small-label" }, "以数据库为依据"),
            e("h2", null, "问问 AI，读懂食物数据")
          ], -1)),
          M(V, { name: "sparkles" })
        ]),
        S[23] || (S[23] = e("p", { class: "vb-data-note" }, "问题与相关数据库条目会发送给维衡 AI。数值来自食物库，AI 负责解释。", -1)),
        c.value.length ? (l(), s("div", Vc, [
          (l(!0), s(F, null, q(c.value, (w) => (l(), s("button", {
            key: w,
            type: "button",
            onClick: (h) => Ee(w)
          }, o(p(ue)[w].name) + " ×", 9, qc))), 128))
        ])) : k("", !0),
        e("form", {
          onSubmit: lt(Ie, ["prevent"])
        }, [
          e("label", Gc, [
            S[20] || (S[20] = T("你的问题", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": S[4] || (S[4] = (w) => P.value = w),
              maxlength: "600",
              rows: "2",
              placeholder: "100 克香蕉大约有多少热量？或先选两种食物，问问蛋白质的区别。"
            }, null, 512), [
              [ke, P.value]
            ])
          ]),
          e("div", Jc, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: S[5] || (S[5] = (w) => P.value = c.value.length === 2 ? "这两种食物的蛋白质有什么区别？" : "100 克香蕉大约有多少热量？")
            }, "填入示例问题"),
            e("button", {
              type: "submit",
              class: "vb-button vb-button-primary",
              disabled: f.value || !P.value.trim()
            }, o(f.value ? "正在查询与分析…" : "发送问题"), 9, Hc)
          ])
        ], 32),
        g.value ? (l(), s("p", Wc, o(g.value), 1)) : k("", !0),
        b.value ? (l(), s("div", Kc, [
          S[21] || (S[21] = e("h3", null, "数据库数值", -1)),
          b.value.database.length ? k("", !0) : (l(), s("p", Yc, "没有匹配的数据库条目，暂无精确营养数值。")),
          e("div", Xc, [
            (l(!0), s(F, null, q(b.value.database, (w) => (l(), s("button", {
              key: w.id,
              type: "button",
              onClick: (h) => X.$emit("detail", w.id)
            }, [
              e("strong", null, o(w.name) + " →", 1),
              e("span", null, o(w.grams) + " 克可食部 · 热量 " + o(p(tt)(w.portion.energy)) + o(w.portion.energy != null ? " kcal" : "") + " · 蛋白质 " + o(p(tt)(w.portion.protein)) + o(w.portion.protein != null ? " g" : ""), 1),
              e("small", null, o(w.source?.name || "原有目录，暂无成分数据"), 1)
            ], 8, Qc))), 128))
          ]),
          S[22] || (S[22] = e("h3", null, "AI 解释", -1)),
          e("p", null, o(b.value.answer.summary), 1),
          e("p", null, o(b.value.answer.explanation), 1),
          e("p", Zc, o(b.value.answer.limitations), 1),
          e("small", ev, o(p(ct)(b.value.model)) + " · " + o(new Date(b.value.generatedAt).toLocaleString()), 1)
        ])) : k("", !0)
      ])) : k("", !0),
      c.value.length ? (l(), s("div", tv, [
        e("span", null, "已选 " + o(c.value.length) + " 种食物", 1),
        (l(!0), s(F, null, q(c.value, (w) => (l(), s("button", {
          key: w,
          onClick: (h) => Ee(w)
        }, o(p(ue)[w].name) + " ×", 9, nv))), 128)),
        e("button", {
          class: "vb-text-button",
          onClick: S[6] || (S[6] = (w) => {
            $.value = !0, P.value = "这两种食物的蛋白质有什么区别？";
          })
        }, "问 AI 比较 →")
      ])) : k("", !0),
      m.value ? (l(), s("p", lv, o(m.value), 1)) : k("", !0),
      !u.value && !n.value ? (l(), s(F, { key: 3 }, [
        S[25] || (S[25] = e("div", { class: "vb-section-heading" }, [
          e("div", null, [
            e("h2", null, "常见食物")
          ])
        ], -1)),
        e("div", sv, [
          (l(), s(F, null, q(z, (w) => M(il, {
            key: w.key,
            food: w,
            compared: c.value.includes(w.key),
            onDetail: S[7] || (S[7] = (h) => X.$emit("detail", h)),
            onCompare: Ee
          }, null, 8, ["food", "compared"])), 64))
        ]),
        e("div", av, [
          e("div", null, [
            S[24] || (S[24] = e("h2", null, "按类别探索", -1)),
            e("p", null, o(p(y).length.toLocaleString()) + " 项食材与菜式，每项都有直接展示的真实照片。", 1)
          ])
        ]),
        e("div", ov, [
          (l(!0), s(F, null, q(p(Zl).filter((w) => J(w.id) > 0), (w) => (l(), s("button", {
            key: w.id,
            type: "button",
            class: "vb-food-category-card",
            onClick: (h) => pe(w.id)
          }, [
            e("img", {
              src: w.image,
              alt: w.name + "分类示意图",
              loading: "lazy"
            }, null, 8, rv),
            e("span", null, [
              e("small", null, o(J(w.id).toLocaleString()) + " 种食物", 1),
              e("strong", null, o(w.name), 1),
              e("em", null, [
                T(o(w.description) + " ", 1),
                M(V, {
                  name: "arrow",
                  size: 16
                })
              ])
            ])
          ], 8, iv))), 128))
        ]),
        S[26] || (S[26] = e("p", { class: "vb-photo-library-note" }, "照片已随网站保存。图片作者与许可可以在详情中查看；有可靠成分样本的食物显示营养值，其余保持未知。", -1))
      ], 64)) : (l(), s(F, { key: 4 }, [
        e("div", uv, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: Ae
          }, [
            M(V, {
              name: "back",
              size: 15
            }),
            S[27] || (S[27] = T("分类总览", -1))
          ]),
          e("h2", null, o(u.value ? p(Yn)[u.value].name : "“" + n.value + "”的食物照片与营养资料"), 1),
          e("span", null, o(ve.value.length.toLocaleString()) + " 个结果 · 每 100 克可食部", 1)
        ]),
        e("div", dv, [
          ge.value.length <= 10 ? (l(), s("div", cv, [
            e("button", {
              class: _e({ selected: !d.value }),
              onClick: S[8] || (S[8] = (w) => d.value = "")
            }, "全部", 2),
            (l(!0), s(F, null, q(ge.value, (w) => (l(), s("button", {
              key: w,
              class: _e({ selected: d.value === w }),
              onClick: (h) => d.value = w
            }, o(w), 11, vv))), 128))
          ])) : (l(), s("label", mv, [
            S[29] || (S[29] = T("筛选", -1)),
            oe(e("select", {
              "onUpdate:modelValue": S[9] || (S[9] = (w) => d.value = w),
              "aria-label": "食物类型筛选"
            }, [
              S[28] || (S[28] = e("option", { value: "" }, "全部类型", -1)),
              (l(!0), s(F, null, q(ge.value, (w) => (l(), s("option", {
                key: w,
                value: w
              }, o(w), 9, pv))), 128))
            ], 512), [
              [ze, d.value]
            ])
          ])),
          e("label", null, [
            S[31] || (S[31] = T("排序", -1)),
            oe(e("select", {
              "onUpdate:modelValue": S[10] || (S[10] = (w) => i.value = w),
              "aria-label": "食物营养指标排序"
            }, [...S[30] || (S[30] = [
              Vl('<option value="relevance">默认顺序</option><option value="energy:asc">热量从低到高</option><option value="energy:desc">热量从高到低</option><option value="protein:desc">蛋白质从高到低</option><option value="fiber:desc">膳食纤维从高到低</option><option value="name:asc">名称</option>', 6)
            ])], 512), [
              [ze, i.value]
            ])
          ])
        ]),
        e("div", bv, [
          (l(!0), s(F, null, q(Z.value, (w) => (l(), ce(il, {
            key: w.key,
            food: w,
            compared: c.value.includes(w.key),
            onDetail: S[11] || (S[11] = (h) => X.$emit("detail", h)),
            onCompare: Ee
          }, null, 8, ["food", "compared"]))), 128))
        ]),
        ve.value.length ? k("", !0) : (l(), s("div", fv, [
          M(V, {
            name: "search",
            size: 34
          }),
          S[32] || (S[32] = e("h2", null, "没有找到匹配的食物", -1)),
          S[33] || (S[33] = e("p", null, "试试常见中文名、英文原名或类别名称。", -1)),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: Ae
          }, "返回食物总览")
        ])),
        me.value > 1 ? (l(), s("nav", gv, [
          e("button", {
            disabled: r.value === 1,
            onClick: S[12] || (S[12] = (w) => r.value--)
          }, "上一页", 8, yv),
          e("span", null, "第 " + o(r.value) + " / " + o(me.value) + " 页", 1),
          e("button", {
            disabled: r.value === me.value,
            onClick: S[13] || (S[13] = (w) => r.value++)
          }, "下一页", 8, hv)
        ])) : k("", !0)
      ], 64)),
      n.value && j.value.length ? (l(), s("details", kv, [
        e("summary", null, "其他营养数据样本 · " + o(j.value.length.toLocaleString()) + " 条", 1),
        S[34] || (S[34] = e("p", null, "细分品种、品牌和加工状态的原始成分样本仍保留。请按你实际食用的食物选择；这些数据样本可能没有单独配图。", -1)),
        e("div", wv, [
          (l(!0), s(F, null, q(j.value.slice(0, 80), (w) => (l(), s("button", {
            key: w.key,
            type: "button",
            onClick: (h) => X.$emit("detail", w.key)
          }, [
            e("strong", null, o(w.name), 1),
            e("span", null, o(w.source?.name || "食物记录目录") + " · 查看数据 →", 1)
          ], 8, $v))), 128))
        ]),
        j.value.length > 80 ? (l(), s("p", _v, "当前显示前80条，请增加名称或加工状态关键词缩小范围。")) : k("", !0)
      ])) : k("", !0),
      e("details", Cv, [
        S[35] || (S[35] = e("summary", null, "数据口径与图片署名", -1)),
        S[36] || (S[36] = e("p", null, "营养数据来自 USDA SR28（2016 年 5 月修订，公有领域），展示的是对应品种、生熟和加工状态的数据库样本。原目录中没有准确对应的数据保持缺失，不能视为 0。旧记录需确认具体参考条目后参与营养计算。分类结构参考 HowToEat。食物卡片直接使用固定保存的真实照片，不在用户浏览时自动选择搜索引擎结果。照片与名称关联依据来自具体图片说明、百科食物条目或逐项绑定；作者、来源和许可保留在详情中。食材参考照片不证明营养样本具体品牌或品种；扩展样本保留完整英文描述，中文为食材类别提示；校园混合菜尚无配方时保持营养未知。", -1)),
        S[37] || (S[37] = e("p", null, "碳水采用差减法，含膳食纤维；维 A 为 μg RAE，叶酸为 μg DFE。配方、产地和做法会造成差异。婴幼儿食品类仅为成分查询，不提供婴幼儿膳食推荐。", -1)),
        S[38] || (S[38] = e("p", null, "每项食物照片的作者、原图链接和许可均在食物详情中显示。", -1)),
        S[39] || (S[39] = e("p", null, "分类总览图片：", -1)),
        e("ul", null, [
          (l(!0), s(F, null, q(p(jc), (w) => (l(), s("li", {
            key: w.key
          }, [
            T(o(p(Yn)[w.key]?.name) + "：", 1),
            e("a", {
              href: w.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, o(w.title), 9, Av),
            T(" · " + o(w.author) + " · ", 1),
            e("a", {
              href: w.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, o(w.license), 9, Sv),
            T(" · " + o(w.modifications), 1)
          ]))), 128))
        ])
      ])
    ]));
  }
};
function Ev(t) {
  return t instanceof Error ? t.message : "Agent 暂时无法完成，请稍后重试。";
}
function xv() {
  const t = U(""), a = U((/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE")), n = U("lunch"), u = U(null), d = U(""), i = U(!1), r = U([]);
  async function v(m, $, P = {}) {
    if (i.value) return;
    d.value = "", u.value = null, i.value = !0, r.value = [];
    const f = m ? {
      sex: m.sex,
      age: m.age,
      height: m.height,
      weight: m.weight,
      activity: m.activity,
      ageMonths: m.ageMonths,
      physiologicalStage: m.physiologicalStage
    } : null;
    try {
      u.value = await _s({
        goal: t.value.slice(0, 500),
        date: a.value,
        meal: n.value,
        profile: f,
        conditions: P.conditions,
        recordContext: P.recordContext,
        ...$ ? {
          personalization: {
            preferences: $.preferences?.slice(0, 200),
            safetyFlags: $.safetyFlags?.slice(0, 4)
          }
        } : {}
      }, (b) => r.value.push(b));
    } catch (b) {
      d.value = Ev(b);
    } finally {
      i.value = !1;
    }
  }
  function c() {
    u.value = null, d.value = "", r.value = [];
  }
  return { goal: t, date: a, meal: n, response: u, error: d, busy: i, progress: r, run: v, clear: c };
}
const jv = [
  ["花生", "peanut", "peanuts", "groundnut"],
  ["奶", "牛奶", "乳", "乳制品", "奶制品", "dairy", "milk", "cheese", "yogurt", "yoghurt", "cream", "butter"],
  ["蛋", "鸡蛋", "egg", "eggs"],
  ["海鲜", "seafood", "鱼虾蟹贝", "鱼", "虾", "蟹", "贝", "fish", "shrimp", "prawn", "crab", "clam", "oyster", "salmon", "tuna", "cod", "squid", "mussel"],
  ["肉类", "肉", "牛肉", "猪肉", "鸡肉", "羊肉", "禽", "beef", "pork", "chicken", "lamb", "turkey", "duck", "meat"],
  ["香菜", "coriander", "cilantro"],
  ["大豆", "豆制品", "soy", "tofu"],
  ["小麦", "wheat"],
  ["坚果", "nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"]
], fn = (t, a = 300) => typeof t == "string" ? t.trim().slice(0, a) : "";
function gn(t = {}) {
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("就餐条件格式不正确。");
  const a = t.budget === null || t.budget === void 0 || t.budget === "" ? null : Number(t.budget);
  if (a !== null && (!Number.isFinite(a) || a <= 0 || a > 1e3)) throw new Error("预算需为0以上、1000元以内。");
  const n = (Array.isArray(t.avoids) ? t.avoids.join("、") : fn(t.avoids)).split(/[,，、;；\n]+/).map((i) => i.trim().replace(/^(不吃|不要|回避|避免|忌口[:：]?)/, "").trim()).filter(Boolean);
  if (n.length > 12 || n.some((i) => i.length > 30)) throw new Error("回避项最多12项，每项不超过30字。");
  const u = t.availableFoods ?? [];
  if (!Array.isArray(u) || u.length > 12) throw new Error("可选食物最多12项。");
  const d = u.map((i) => {
    const r = ue[i?.foodId], v = Number(i?.grams), c = i?.price === null || i?.price === void 0 || i?.price === "" ? null : Number(i.price);
    if (!r || !Number.isFinite(v) || v < 0.1 || v > 5e3 || c !== null && (!Number.isFinite(c) || c < 0 || c > 1e3)) throw new Error("请核对可选食物、份量和价格。");
    return { foodId: r.key, name: r.name, grams: v, price: c };
  });
  if (new Set(d.map((i) => i.foodId)).size !== d.length) throw new Error("可选食物不能重复，请修改已有条目的份量。");
  return { budget: a, avoids: [...new Set(n)], preferences: fn(t.preferences, 200), exercise: fn(t.exercise, 200), availableFoods: d, onlyAvailable: d.length > 0 && t.onlyAvailable !== !1 };
}
function Tl(t, a = []) {
  const n = [t?.name, t?.source?.description, ...t?.aliases || []].join(" ").toLowerCase(), u = Ot(n);
  return a.filter((d) => {
    const i = /* @__PURE__ */ new Set([d]);
    for (const r of jv) if (r.some((v) => Ot(v) === Ot(d))) for (const v of r) i.add(v);
    return [...i].some((r) => /^[a-z ]+$/i.test(r) ? new RegExp("\\b" + r.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b", "i").test(n) : u.includes(Ot(r)));
  });
}
function rl(t, a) {
  return !!t && !["13", "17"].includes(t.category) && !Tl(t, a.avoids).length && (!a.onlyAvailable || a.availableFoods.some((n) => n.foodId === t.key));
}
const Uv = {
  class: "vb-glass vb-agent-card",
  "aria-labelledby": "meal-agent-title"
}, Dv = { class: "vb-agent-heading" }, Rv = { class: "vb-icon-badge" }, Pv = { class: "vb-campus-fields" }, Nv = ["max", "disabled"], Tv = ["disabled"], Ov = ["value"], Mv = ["disabled"], zv = ["disabled"], Fv = { class: "vb-analysis-tabs" }, Lv = ["disabled"], Bv = ["disabled", "onClick"], Vv = { class: "vb-more-conditions" }, qv = { class: "vb-agent-goal" }, Gv = ["disabled"], Jv = { class: "vb-campus-fields" }, Hv = ["disabled"], Wv = ["disabled"], Kv = { class: "vb-campus-candidates" }, Yv = { class: "vb-candidate-search" }, Xv = ["disabled"], Qv = ["disabled"], Zv = ["value"], em = ["disabled"], tm = { class: "vb-candidate-list" }, nm = ["onUpdate:modelValue", "disabled"], lm = ["onUpdate:modelValue", "disabled"], sm = ["disabled", "onClick"], am = {
  key: 0,
  class: "vb-agent-context-optin"
}, om = ["disabled"], im = { class: "vb-agent-context-optin" }, rm = ["disabled"], um = { class: "vb-agent-context-optin" }, dm = ["disabled"], cm = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, vm = { class: "vb-agent-submit-row" }, mm = ["disabled"], pm = {
  key: 0,
  class: "vb-loading-ring"
}, bm = {
  key: 0,
  class: "vb-agent-progress",
  role: "status",
  "aria-live": "polite"
}, fm = { key: 0 }, gm = {
  key: 1,
  class: "vb-agent-error",
  role: "alert"
}, ym = ["disabled"], hm = {
  key: 2,
  class: "vb-agent-error",
  role: "status"
}, km = { key: 0 }, wm = ["disabled", "onClick"], $m = {
  key: 3,
  class: "vb-agent-plan"
}, _m = {
  key: 0,
  class: "vb-data-note"
}, Cm = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, Am = {
  key: 2,
  class: "vb-agent-decision",
  "aria-label": "Agent 决策依据"
}, Sm = { class: "vb-agent-decision-grid" }, Im = { key: 0 }, Em = { key: 1 }, xm = { class: "vb-agent-plan-heading" }, jm = { class: "vb-eyebrow" }, Um = { key: 3 }, Dm = { class: "vb-data-note" }, Rm = { key: 0 }, Pm = { key: 1 }, Nm = { class: "vb-agent-items" }, Tm = { class: "vb-agent-item-title" }, Om = ["onClick"], Mm = ["onClick"], zm = {
  key: 0,
  class: "vb-candidate-search"
}, Fm = ["value"], Lm = ["disabled", "onClick"], Bm = { key: 0 }, Vm = { class: "vb-agent-grams" }, qm = ["value", "onInput"], Gm = { class: "vb-data-note" }, Jm = { class: "vb-agent-evidence" }, Hm = { class: "vb-agent-source" }, Wm = ["href"], Km = { key: 1 }, Ym = { key: 0 }, Xm = {
  key: 6,
  class: "vb-agent-decision"
}, Qm = {
  key: 7,
  class: "vb-agent-notes"
}, Zm = {
  key: 8,
  class: "vb-agent-notes is-caution"
}, ep = { class: "vb-agent-trace" }, tp = { class: "vb-agent-confirm" }, np = ["disabled"], lp = {
  __name: "MealPlanningAgent",
  props: { profile: Object, nutrition: Object, preferences: String, flags: Array, records: Array },
  emits: ["confirm"],
  setup(t, { emit: a }) {
    const n = t, u = a, d = In("pushUndo", () => {
    }), { goal: i, date: r, meal: v, response: c, error: m, busy: $, progress: P, run: f, clear: b } = xv();
    i.value = "结合我的就餐条件，安排一份食物多样、方便选择的下一餐";
    const g = Et({ budget: "", avoids: "", preferences: n.preferences || "", exercise: "", availableFoods: [], onlyAvailable: !0 }), y = U(-1), _ = U(""), C = U(!1), j = U(!1), L = U(!0), G = U(!1), J = U(""), se = U(""), z = U(""), K = U(""), ge = [["breakfast", "早餐"], ["lunch", "午餐"], ["dinner", "晚餐"], ["snack", "加餐"]], ve = H(() => z.value.trim() ? Un(z.value, 8) : []), me = H(() => xt((n.records || []).find((B) => B.date === r.value))), Z = H(() => c.value?.status === "ready" ? c.value : null), he = H(() => (Z.value?.plan.items || []).map((B, E) => ({ id: "agent-" + E, foodId: B.foodId, name: B.name, grams: B.grams, meal: B.meal, group: ue[B.foodId]?.group || "snacks", source: "catalogue", estimated: !0, referenceConfirmed: !0 }))), pe = H(() => Z.value?.cost || null), Ae = U(!1);
    let Ee = null, Ie = 0;
    Be(() => {
      clearTimeout(Ee), Ie++;
    });
    const X = H(() => !Z.value || Ae.value || Z.value.validation?.valid === !1 || !Z.value.confirmationId || !Z.value.plan.items.length || pe.value?.status === "over_budget");
    fe([i, r, v, g, L, G, () => n.profile, () => n.records], () => {
      !$.value && c.value && b(), C.value = !1;
    }, { deep: !0 }), fe(() => n.preferences, (B) => g.preferences = B || "");
    function S() {
      const B = ue[K.value];
      if (J.value = "", !!B) {
        if (g.availableFoods.some((E) => E.foodId === B.key)) {
          J.value = "该食物已在备选中，请直接修改份量。";
          return;
        }
        if (g.availableFoods.length >= 12) {
          J.value = "最多加入12项备选食物。";
          return;
        }
        g.availableFoods.push({ foodId: B.key, name: B.name, grams: 100, price: "" }), K.value = "", z.value = "";
      }
    }
    async function w(B = null) {
      if (Me("plan")) return;
      J.value = "", C.value = !1, j.value = !1;
      let E;
      try {
        await Ye(g.availableFoods.map((be) => be.foodId));
        const Q = { ...g, availableFoods: g.availableFoods.map((be) => ({ ...be })) };
        B?.id === "expand_foods" && (Q.onlyAvailable = !1), B?.id === "review_avoids" && (Q.avoids = ""), B?.id === "review_budget" && (Q.budget = ""), se.value = B?.id ? `本次仅按“${B.label}”重解；原条件未改动。` : "", E = gn(Q);
        const ne = E.availableFoods.find((be) => Tl(ue[be.foodId], E.avoids).length);
        if (ne && E.onlyAvailable) throw Error("备选食物“" + ne.name + "”命中回避项，请先移除或修改条件。");
      } catch (Q) {
        J.value = Q.message;
        return;
      }
      const I = Ce();
      await f(n.profile, G.value ? { safetyFlags: (n.flags || []).filter((Q) => ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"].includes(Q)) } : void 0, { conditions: E, ...L.value ? { recordContext: { date: r.value, entries: me.value.map((Q) => ({ foodId: Q.foodId, name: Q.name, grams: Q.grams, meal: Q.meal, referenceConfirmed: Q.referenceConfirmed })) } } : {} }), I === Ce() && c.value?.status === "ready" && Gn(I, "plan");
    }
    function h() {
      X.value || C.value || (C.value = !0, u("confirm", { confirmationId: Z.value.confirmationId, date: Z.value.date, meal: Z.value.meal, items: Z.value.plan.items, onResult: (B) => {
        C.value = B.ok, B.ok || (J.value = B.error || "加入草稿失败，请重试。");
      } }));
    }
    function N() {
      const B = Z.value;
      if (!B) return;
      j.value = !0, Ae.value = !0, B.confirmationId = null, B.validation = { ...B.validation, valid: !1 }, B.cost = null, B.intake = null, B.comparison = [];
      for (const I of B.plan.items) I.portion = { energy: null, protein: null, carbs: null, fat: null };
      const E = ++Ie;
      clearTimeout(Ee), Ee = setTimeout(async () => {
        if (!B.plan.items.length) {
          Ae.value = !1, J.value = "方案至少需要一项食物。";
          return;
        }
        try {
          const I = await nt("meal-recalculate", { items: B.plan.items.map((Q) => ({ foodId: Q.foodId, grams: Q.grams })), conditions: B.conditions, profile: n.profile });
          if (E !== Ie || Z.value !== B) return;
          B.validation = I.validation, B.cost = I.cost, B.intake = I.intake || null, B.comparison = I.comparison || [], B.confirmationId = I.confirmationId;
          for (const Q of B.plan.items) {
            const ne = I.items?.find((be) => be.foodId === Q.foodId);
            ne && Object.assign(Q, ne);
          }
          J.value = I.status === "invalid" ? I.validation.errors.join("；") : "";
        } catch (I) {
          E === Ie && (J.value = I.message || "方案重新计算失败，请重试。");
        } finally {
          E === Ie && (Ae.value = !1);
        }
      }, 350);
    }
    function D(B, E) {
      !Z.value || C.value || (Z.value.plan.items[B].grams = Number(E), N());
    }
    function le(B) {
      const E = Z.value;
      if (!E || C.value) return;
      const [I] = E.plan.items.splice(B, 1);
      I && (N(), d({ label: "移除方案食物", restore: () => {
        Z.value === E && (E.plan.items.splice(B, 0, I), N());
      } }));
    }
    const ae = H(() => {
      let B;
      try {
        B = gn(g);
      } catch {
        return [];
      }
      return (B.availableFoods.length && B.onlyAvailable ? B.availableFoods.map((I) => ue[I.foodId]) : yt).filter((I) => I && !I.__summary && I.source && rl(I, B) && !Z.value?.plan.items.some((Q) => Q.foodId === I.key)).slice(0, 60);
    });
    async function re(B) {
      const E = _.value, I = Z.value, Q = ue[E];
      if (!I || !Q || !ae.value.some((be) => be.key === E)) return;
      try {
        if (await Ye([E]), Z.value !== I || !rl(Q, gn(g))) return;
      } catch (be) {
        J.value = be.message || "食物详情读取失败，请重试。";
        return;
      }
      const ne = I.plan.items[B];
      ne && (I.plan.items[B] = { ...ne, foodId: Q.key, name: Q.name, portion: { energy: null, protein: null, carbs: null, fat: null }, reason: "用户从符合当前回避条件的目录中替换；份量沿用，请核对。", sourceName: Q.source?.name || "", source: Q.source?.id || "", missing: ["energy", "protein", "carbs", "fat"].filter((be) => typeof Q.nutrients?.[be] != "number") }, N(), y.value = -1, _.value = "");
    }
    const ye = (B) => typeof B == "number" && Number.isFinite(B) ? B.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) : "暂无数据";
    return (B, E) => (l(), s("section", Uv, [
      e("header", Dv, [
        e("span", Rv, [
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
        onSubmit: lt(w, ["prevent"])
      }, [
        e("div", Pv, [
          e("label", null, [
            E[16] || (E[16] = T("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[0] || (E[0] = (I) => an(r) ? r.value = I : null),
              type: "date",
              max: p(Re)(),
              disabled: p($)
            }, null, 8, Nv), [
              [ke, p(r)]
            ])
          ]),
          e("label", null, [
            E[17] || (E[17] = T("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": E[1] || (E[1] = (I) => an(v) ? v.value = I : null),
              disabled: p($)
            }, [
              (l(), s(F, null, q(ge, ([I, Q]) => e("option", {
                key: I,
                value: I
              }, o(Q), 9, Ov)), 64))
            ], 8, Tv), [
              [ze, p(v)]
            ])
          ]),
          e("label", null, [
            E[18] || (E[18] = T("预算（元，可选）", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[2] || (E[2] = (I) => g.budget = I),
              type: "number",
              min: "0.01",
              max: "1000",
              step: "0.01",
              placeholder: "例如20",
              disabled: p($)
            }, null, 8, Mv), [
              [ke, g.budget]
            ])
          ]),
          e("label", null, [
            E[19] || (E[19] = T("不吃的食物", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[3] || (E[3] = (I) => g.avoids = I),
              maxlength: "300",
              placeholder: "例如花生、香菜，用逗号分开",
              disabled: p($)
            }, null, 8, zv), [
              [ke, g.avoids]
            ])
          ])
        ]),
        e("div", Fv, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: p($),
            onClick: E[4] || (E[4] = (I) => g.budget = "15")
          }, "预算15元", 8, Lv),
          (l(), s(F, null, q(["清淡", "素食偏好"], (I) => e("button", {
            key: I,
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: p($),
            onClick: (Q) => g.preferences = I
          }, o(I), 9, Bv)), 64)),
          e("span", null, "已选偏好：" + o(g.preferences || "未设置"), 1)
        ]),
        e("details", Vv, [
          E[29] || (E[29] = e("summary", null, "更多条件 · 目标、口味、运动与备选食物", -1)),
          e("label", qv, [
            E[20] || (E[20] = e("span", null, "这餐想怎么安排？", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": E[5] || (E[5] = (I) => an(i) ? i.value = I : null),
              rows: "2",
              maxlength: "500",
              disabled: p($),
              placeholder: "例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐"
            }, null, 8, Gv), [
              [ke, p(i)]
            ])
          ]),
          e("div", Jv, [
            e("label", null, [
              E[21] || (E[21] = T("口味与饮食偏好", -1)),
              oe(e("input", {
                "onUpdate:modelValue": E[6] || (E[6] = (I) => g.preferences = I),
                maxlength: "200",
                placeholder: "例如清淡、喜欢家常菜",
                disabled: p($)
              }, null, 8, Hv), [
                [ke, g.preferences]
              ])
            ]),
            e("label", null, [
              E[22] || (E[22] = T("运动情况（可选）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": E[7] || (E[7] = (I) => g.exercise = I),
                maxlength: "200",
                placeholder: "例如今天散步；仅作背景，不自动开运动营养处方",
                disabled: p($)
              }, null, 8, Wv), [
                [ke, g.exercise]
              ])
            ])
          ]),
          e("details", Kv, [
            E[27] || (E[27] = e("summary", null, "我能买到的食物与价格（可选）", -1)),
            E[28] || (E[28] = e("p", null, "从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。", -1)),
            e("div", Yv, [
              oe(e("input", {
                "onUpdate:modelValue": E[8] || (E[8] = (I) => z.value = I),
                "aria-label": "搜索备选食物",
                placeholder: "搜索米饭、鸡肉、豆腐…",
                disabled: p($),
                onInput: E[9] || (E[9] = (I) => K.value = "")
              }, null, 40, Xv), [
                [ke, z.value]
              ]),
              oe(e("select", {
                "onUpdate:modelValue": E[10] || (E[10] = (I) => K.value = I),
                "aria-label": "选择具体食物",
                disabled: p($) || !ve.value.length
              }, [
                E[23] || (E[23] = e("option", {
                  value: "",
                  disabled: ""
                }, "选择具体品种与状态", -1)),
                (l(!0), s(F, null, q(ve.value, (I) => (l(), s("option", {
                  key: I.key,
                  value: I.key
                }, o(I.name), 9, Zv))), 128))
              ], 8, Qv), [
                [ze, K.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: p($) || !K.value,
                onClick: S
              }, "加入备选", 8, em)
            ]),
            e("div", tm, [
              (l(!0), s(F, null, q(g.availableFoods, (I, Q) => (l(), s("article", {
                key: I.foodId
              }, [
                e("strong", null, o(I.name), 1),
                e("label", null, [
                  E[24] || (E[24] = T("这份可食部（克）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ne) => I.grams = ne,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    disabled: p($)
                  }, null, 8, nm), [
                    [
                      ke,
                      I.grams,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("label", null, [
                  E[25] || (E[25] = T("这份已知价格（元）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ne) => I.price = ne,
                    type: "number",
                    min: "0",
                    max: "1000",
                    step: "0.01",
                    placeholder: "未知则留空",
                    disabled: p($)
                  }, null, 8, lm), [
                    [ke, I.price]
                  ])
                ]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  disabled: p($),
                  onClick: (ne) => g.availableFoods.splice(Q, 1)
                }, "移除", 8, sm)
              ]))), 128))
            ]),
            g.availableFoods.length ? (l(), s("label", am, [
              oe(e("input", {
                "onUpdate:modelValue": E[11] || (E[11] = (I) => g.onlyAvailable = I),
                type: "checkbox",
                disabled: p($)
              }, null, 8, om), [
                [gt, g.onlyAvailable]
              ]),
              E[26] || (E[26] = e("span", null, "仅从这些备选食物中规划", -1))
            ])) : k("", !0)
          ])
        ]),
        e("label", im, [
          oe(e("input", {
            "onUpdate:modelValue": E[12] || (E[12] = (I) => L.value = I),
            type: "checkbox",
            disabled: p($)
          }, null, 8, rm), [
            [gt, L.value]
          ]),
          e("span", null, [
            T("使用所选日期的 " + o(me.value.length) + " 项已记录食物", 1),
            E[30] || (E[30] = e("small", null, "只发送食物、克数和餐次；备注、照片与聊天不随本次请求发送。", -1))
          ])
        ]),
        e("label", um, [
          oe(e("input", {
            "onUpdate:modelValue": E[13] || (E[13] = (I) => G.value = I),
            type: "checkbox",
            disabled: p($)
          }, null, 8, dm), [
            [gt, G.value]
          ]),
          E[31] || (E[31] = e("span", null, [
            T("本次附带我已选择的安全提醒"),
            e("small", null, "用于提示核对，不生成疾病或特殊生理人群的营养处方。")
          ], -1))
        ]),
        E[32] || (E[32] = e("p", { class: "vb-data-note" }, "点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。", -1)),
        J.value ? (l(), s("p", cm, o(J.value), 1)) : k("", !0),
        e("div", vm, [
          M(Ln, { kind: "plan" }),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: p($) || !p(i).trim() || p(Me)("plan")
          }, [
            p($) ? (l(), s("span", pm)) : (l(), ce(V, {
              key: 1,
              name: "sparkles",
              size: 16
            })),
            T(o(p($) ? "正在等待真实检索与计算…" : Z.value ? "按当前条件重新规划" : "生成待确认方案"), 1)
          ], 8, mm)
        ])
      ], 32),
      p($) || p(P).length ? (l(), s("div", bm, [
        e("div", null, [
          e("strong", null, o(p($) ? "正在执行；仅展示已完成步骤" : "本次实际执行记录"), 1),
          p($) ? (l(), s("p", fm, "模型响应需要一些时间，完成的工具步骤会陆续显示。")) : k("", !0),
          e("ol", null, [
            (l(!0), s(F, null, q(p(P), (I, Q) => (l(), s("li", { key: Q }, [
              e("strong", null, o(I.label), 1),
              T(" · " + o(I.resultSummary), 1)
            ]))), 128))
          ])
        ])
      ])) : k("", !0),
      p(m) ? (l(), s("div", gm, [
        E[33] || (E[33] = e("strong", null, "没有生成可确认方案", -1)),
        e("p", null, o(p(m)), 1),
        e("button", {
          class: "vb-button vb-button-quiet",
          disabled: p($) || p(Me)("plan"),
          onClick: w
        }, "保留条件并重试", 8, ym)
      ])) : k("", !0),
      p(c)?.status === "needs_evidence" ? (l(), s("div", hm, [
        e("p", null, o(p(c).message) + " 可展开“我能买到的食物”换一种具体食材。", 1),
        p(c).diagnostic?.conflicts?.length ? (l(), s("p", km, "当前约束：" + o(p(c).diagnostic.conflicts.join("；")), 1)) : k("", !0),
        (l(!0), s(F, null, q(p(c).diagnostic?.suggestions || [], (I) => (l(), s("div", {
          key: I.id
        }, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: p($) || !I.canFindCandidate,
            onClick: (Q) => w(I)
          }, o(I.label) + "后重解", 9, wm),
          e("small", null, o(I.canFindCandidate ? "有目录候选，完整方案仍需重新校验" : "仍无目录候选"), 1)
        ]))), 128))
      ])) : k("", !0),
      Z.value ? (l(), s("section", $m, [
        se.value ? (l(), s("p", _m, o(se.value), 1)) : k("", !0),
        j.value ? (l(), s("p", Cm, o(Ae.value ? "服务端正在按当前份量重新计算；确认暂不可用。" : "修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。") + o(C.value ? "这批方案已加入草稿，请在饮食记录中继续修改。" : ""), 1)) : k("", !0),
        !j.value && Z.value.validation ? (l(), s("section", Am, [
          E[36] || (E[36] = e("h3", null, "Agent 决策卡", -1)),
          e("p", null, o(Z.value.nutritionGap?.basis || "本次未提供可用的成人目标"), 1),
          e("div", Sm, [
            e("div", null, [
              E[34] || (E[34] = e("strong", null, "全天剩余", -1)),
              Z.value.nutritionGap?.gapAvailable ? (l(), s("ul", Im, [
                (l(!0), s(F, null, q(Z.value.nutritionGap.metrics, (I) => (l(), s("li", {
                  key: I.id
                }, o(I.name) + "：" + o(I.remaining === null ? "未知" : ye(I.remaining) + " " + I.unit), 1))), 128))
              ])) : (l(), s("p", Em, o(Z.value.nutritionGap?.reason), 1))
            ]),
            e("div", null, [
              E[35] || (E[35] = e("strong", null, "工具与校验", -1)),
              e("p", null, "已完成 " + o(Z.value.trace.filter((I) => I.tool !== "read_context").length) + " 步工具与校验 · 修复 " + o(Z.value.validation.repairCount) + " 轮", 1),
              e("ul", null, [
                (l(!0), s(F, null, q(Z.value.validation.checks, (I) => (l(), s("li", {
                  key: I.id
                }, o(I.label) + "：" + o(I.status === "pass" ? "通过" : I.status === "warn" ? "需核对" : "未通过") + " · " + o(I.detail), 1))), 128))
              ])
            ])
          ])
        ])) : k("", !0),
        e("div", xm, [
          e("div", null, [
            e("p", jm, "待确认 · " + o(Z.value.date) + " · " + o(ge.find((I) => I[0] === Z.value.meal)?.[1]), 1),
            e("h3", null, o(Z.value.plan.title), 1)
          ]),
          E[37] || (E[37] = e("span", { class: "vb-pill" }, "确认后只加入草稿", -1))
        ]),
        j.value ? k("", !0) : (l(), s("p", Um, o(Z.value.plan.summary), 1)),
        e("p", Dm, "本次使用 " + o(Z.value.contextSummary.itemCount) + " 项已记录食物；" + o(Z.value.contextSummary.targetsAvailable ? "已结合档案估算目标" : "档案不完整或不适用成人目标，本次不比较成人配额") + "。记录不保证涵盖全天。", 1),
        pe.value ? (l(), s("div", {
          key: 4,
          class: _e(["vb-campus-cost", { "is-caution": pe.value.status === "over_budget" }])
        }, [
          e("h4", null, o(pe.value.complete ? "按录入价格估算：约 ¥" + ye(pe.value.total) : "价格待确认"), 1),
          pe.value.budget !== null ? (l(), s("p", Rm, "本餐预算 ¥" + o(pe.value.budget) + " · " + o(pe.value.status === "within_budget" ? "按已录入价格估算在预算内" : pe.value.status === "over_budget" ? "当前份量估算超预算，请调整后再确认" : "价格不完整，暂不能判断是否符合预算"), 1)) : k("", !0),
          pe.value.complete ? k("", !0) : (l(), s("p", Pm, "已知价格小计约 ¥" + o(ye(pe.value.knownSubtotal)) + "，其余食物未计价。", 1)),
          e("small", null, o(pe.value.basis) + "。" + o(pe.value.availability) + "。", 1)
        ], 2)) : k("", !0),
        e("div", Nm, [
          (l(!0), s(F, null, q(Z.value.plan.items, (I, Q) => (l(), s("article", {
            key: I.foodId,
            class: "vb-agent-item"
          }, [
            e("div", Tm, [
              e("div", null, [
                M(Fn, {
                  food: p(ue)[I.foodId],
                  class: "vb-plan-photo",
                  label: !1
                }, null, 8, ["food"]),
                e("h4", null, o(p(tn)(p(ue)[I.foodId])), 1),
                e("small", null, o(p(zn)(p(ue)[I.foodId])), 1),
                e("p", null, o(I.reason), 1)
              ]),
              e("button", {
                type: "button",
                class: "vb-text-button",
                onClick: (ne) => le(Q)
              }, "移除", 8, Om)
            ]),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (ne) => {
                y.value = Q, _.value = "";
              }
            }, "换一道", 8, Mm),
            y.value === Q ? (l(), s("div", zm, [
              oe(e("select", {
                "onUpdate:modelValue": E[14] || (E[14] = (ne) => _.value = ne),
                "aria-label": "替换食物"
              }, [
                E[38] || (E[38] = e("option", { value: "" }, "选择符合当前回避条件的食物", -1)),
                (l(!0), s(F, null, q(ae.value, (ne) => (l(), s("option", {
                  key: ne.key,
                  value: ne.key
                }, o(ne.name), 9, Fm))), 128))
              ], 512), [
                [ze, _.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: !_.value,
                onClick: (ne) => re(Q)
              }, "确认替换", 8, Lm),
              ae.value.length ? k("", !0) : (l(), s("p", Bm, "暂无符合条件的替换项，请修改备选食物后重新规划。"))
            ])) : k("", !0),
            e("label", Vm, [
              E[39] || (E[39] = T("可食部估算克数", -1)),
              e("input", {
                value: I.grams,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                onInput: (ne) => D(Q, ne.target.value)
              }, null, 40, qm),
              E[40] || (E[40] = T("克", -1))
            ]),
            e("p", Gm, "本项费用：" + o(pe.value?.breakdown[Q]?.cost == null ? "价格未知" : "约 ¥" + ye(pe.value.breakdown[Q].cost)), 1),
            e("div", Jm, [
              (l(), s(F, null, q([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (ne) => e("small", {
                key: ne.id
              }, o(ne.name) + " " + o(ye(I.portion[ne.id])) + o(I.portion[ne.id] !== null ? " " + ne.unit : ""), 1)), 64))
            ]),
            e("details", Hm, [
              E[42] || (E[42] = e("summary", null, "查看这份食物的依据", -1)),
              e("p", null, "状态：" + o(p(ue)[I.foodId]?.state), 1),
              e("p", null, [
                E[41] || (E[41] = T("来源：", -1)),
                p(ue)[I.foodId]?.source ? (l(), s("a", {
                  key: 0,
                  href: p(ue)[I.foodId].source.url,
                  target: "_blank",
                  rel: "noopener"
                }, o(I.sourceName) + " · " + o(I.source), 9, Wm)) : (l(), s("span", Km, "暂无可核验成分数据"))
              ]),
              e("p", null, o(p(ue)[I.foodId]?.source?.description), 1),
              E[43] || (E[43] = e("p", null, "每100克可食部 × 当前克数 ÷ 100。克数是规划估算，营养数据不是身体检测结果。", -1)),
              I.missing.length ? (l(), s("p", Ym, "缺失指标：" + o(I.missing.join("、")), 1)) : k("", !0)
            ])
          ]))), 128))
        ]),
        j.value ? Z.value.intake && !Ae.value ? (l(), s("div", Xm, [
          E[44] || (E[44] = e("strong", null, "服务端重算小计", -1)),
          (l(), s(F, null, q([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水化合物", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (I) => e("p", {
            key: I.id
          }, o(I.name) + "：" + o(ye(Z.value.intake.totals[I.id]?.value)) + " " + o(I.unit) + o(Z.value.intake.totals[I.id]?.complete ? "" : " · 数据不完整"), 1)), 64))
        ])) : k("", !0) : (l(), ce(Pn, {
          key: 5,
          entries: he.value,
          targets: t.nutrition || {},
          compact: "",
          details: ""
        }, null, 8, ["entries", "targets"])),
        E[49] || (E[49] = e("p", { class: "vb-data-note" }, "原始工具记录对应生成时的方案；编辑后以服务端重算为准。本餐占每日目标的比例不能证明全天达标。", -1)),
        !j.value && Z.value.plan.suggestions.length ? (l(), s("div", Qm, [
          E[45] || (E[45] = e("h4", null, "执行建议", -1)),
          e("ul", null, [
            (l(!0), s(F, null, q(Z.value.plan.suggestions, (I) => (l(), s("li", { key: I }, o(I), 1))), 128))
          ])
        ])) : k("", !0),
        !j.value && Z.value.plan.cautions.length ? (l(), s("div", Zm, [
          E[46] || (E[46] = e("h4", null, "需要核对", -1)),
          e("ul", null, [
            (l(!0), s(F, null, q(Z.value.plan.cautions, (I) => (l(), s("li", { key: I }, o(I), 1))), 128))
          ])
        ])) : k("", !0),
        e("details", ep, [
          E[47] || (E[47] = e("summary", null, "原始工具调用与版本", -1)),
          e("ol", null, [
            (l(!0), s(F, null, q(Z.value.trace, (I, Q) => (l(), s("li", { key: Q }, [
              e("strong", null, o(I.label), 1),
              T(" · " + o(I.inputSummary) + " · " + o(I.resultSummary), 1)
            ]))), 128))
          ]),
          e("small", null, o(p(ct)(Z.value.model)) + " · " + o(Z.value.dataVersion) + " · " + o(new Date(Z.value.generatedAt).toLocaleString("zh-CN")), 1)
        ]),
        M(fl),
        e("div", tp, [
          E[48] || (E[48] = e("p", null, "仅在确认后加入“本次选择”。实际吃过后，在饮食记录中核对并保存当天记录。", -1)),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: C.value || X.value,
            onClick: h
          }, o(C.value ? "已加入草稿" : "确认并加入饮食草稿"), 9, np)
        ])
      ])) : k("", !0)
    ]));
  }
}, sp = /* @__PURE__ */ Qe(lp, [["__scopeId", "data-v-f23d6968"]]), ap = { class: "vb-page-title" }, op = {
  key: 0,
  class: "vb-glass vb-plan-context"
}, ip = { class: "vb-glass vb-record-prompt" }, rp = /* @__PURE__ */ it({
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
    return (a, n) => (l(), s(F, null, [
      e("div", ap, [
        n[4] || (n[4] = e("div", null, [
          e("h1", null, "膳食方案"),
          e("p", null, "结合身体档案、饮食记录与就餐条件，安排更适合自己的下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-soft",
          onClick: n[0] || (n[0] = (u) => a.$emit("navigate", "profile"))
        }, "调整档案与饮食偏好")
      ]),
      t.nutrition ? k("", !0) : (l(), s("section", op, [...n[5] || (n[5] = [
        e("div", null, [
          e("h2", null, "可以先选餐，再逐步完善档案"),
          e("p", null, "身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。")
        ], -1)
      ])])),
      M(sp, {
        profile: t.profile || void 0,
        nutrition: t.nutrition || void 0,
        preferences: t.preferences,
        flags: t.flags,
        records: t.records,
        onConfirm: n[1] || (n[1] = (u) => a.$emit("add-plan", u))
      }, null, 8, ["profile", "nutrition", "preferences", "flags", "records"]),
      e("section", ip, [
        n[6] || (n[6] = e("div", null, [
          e("h3", null, "从下一餐，回到真实记录"),
          e("p", null, "方案不代表已经吃过；食物、配料、价格与实际份量需要你核对。")
        ], -1)),
        e("button", {
          class: "vb-text-button",
          onClick: n[2] || (n[2] = (u) => a.$emit("navigate", "diary"))
        }, "去记录实际饮食 →"),
        e("button", {
          class: "vb-text-button",
          onClick: n[3] || (n[3] = (u) => a.$emit("navigate", "about"))
        }, "查看参考资料 →")
      ])
    ], 64));
  }
}), up = { class: "vb-page-title" }, dp = { class: "vb-glass vb-profile-details" }, cp = { class: "vb-section-heading" }, vp = { class: "vb-pill" }, mp = { key: 0 }, pp = { key: 1 }, bp = { class: "vb-profile-settings" }, fp = { class: "vb-glass" }, gp = { class: "vb-section-heading" }, yp = { class: "vb-field" }, hp = ["value"], kp = { class: "vb-glass" }, wp = { class: "vb-section-heading" }, $p = ["checked", "onChange"], _p = {
  __name: "ProfilePage",
  props: { profile: Object, nutrition: Object, flags: Array, preferences: String },
  emits: ["edit", "update:flags", "update:preferences"],
  setup(t, { emit: a }) {
    const n = t, u = H(() => En.find((v) => v.key === n.profile.activity)), d = a, i = ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"];
    function r(v, c, m) {
      d("update:flags", c ? [...m, v] : m.filter(($) => $ !== v));
    }
    return (v, c) => (l(), s(F, null, [
      e("div", up, [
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
          c[2] || (c[2] = T("修改基础档案", -1))
        ])
      ]),
      e("section", dp, [
        e("div", cp, [
          c[4] || (c[4] = e("h2", null, "基础信息", -1)),
          e("span", vp, o(p(De) ? p(Bt) === "synced" ? "账号已同步" : "本机保存 · 账号同步状态见账号面板" : "游客本地保存"), 1)
        ]),
        e("dl", null, [
          e("div", null, [
            c[5] || (c[5] = e("dt", null, "生理性别", -1)),
            e("dd", null, o(t.profile.sex === "male" ? "男性" : t.profile.sex === "female" ? "女性" : "未填写"), 1)
          ]),
          e("div", null, [
            c[6] || (c[6] = e("dt", null, "年龄", -1)),
            e("dd", null, o(t.profile.age == null || t.profile.age === "" ? "未填写" : `${t.profile.age} 岁`), 1)
          ]),
          t.profile.age === 0 ? (l(), s("div", mp, [
            c[7] || (c[7] = e("dt", null, "月龄", -1)),
            e("dd", null, o(t.profile.ageMonths == null || t.profile.ageMonths === "" ? "未填写" : t.profile.ageMonths + " 个月"), 1)
          ])) : k("", !0),
          t.profile.physiologicalStage && t.profile.physiologicalStage !== "general" ? (l(), s("div", pp, [
            c[8] || (c[8] = e("dt", null, "生理阶段", -1)),
            e("dd", null, o({ pregnant: "孕期", lactating: "哺乳期", special: "需专业评估" }[t.profile.physiologicalStage]), 1)
          ])) : k("", !0),
          e("div", null, [
            c[9] || (c[9] = e("dt", null, "身高", -1)),
            e("dd", null, o(t.profile.height == null || t.profile.height === "" ? "未填写" : `${t.profile.height} cm`), 1)
          ]),
          e("div", null, [
            c[10] || (c[10] = e("dt", null, "体重", -1)),
            e("dd", null, o(t.profile.weight == null || t.profile.weight === "" ? "未填写" : `${t.profile.weight} kg`), 1)
          ]),
          e("div", null, [
            c[11] || (c[11] = e("dt", null, "每日活动", -1)),
            e("dd", null, o(u.value?.label || "未填写"), 1)
          ]),
          e("div", null, [
            c[12] || (c[12] = e("dt", null, "活动系数", -1)),
            e("dd", null, o(u.value ? "× " + u.value.factor : "未填写"), 1)
          ])
        ])
      ]),
      e("div", bp, [
        e("section", fp, [
          e("div", gp, [
            c[13] || (c[13] = e("div", null, [
              e("h2", null, "饮食偏好"),
              e("p", null, "记下喜欢、回避或需要核对的食物")
            ], -1)),
            M(V, { name: "bowl" })
          ]),
          e("label", yp, [
            c[14] || (c[14] = e("span", { class: "vb-sr-only" }, "饮食偏好备注", -1)),
            e("textarea", {
              value: t.preferences,
              rows: "5",
              maxlength: "200",
              placeholder: "如：偏爱家常菜，不喜欢香菜…",
              onInput: c[1] || (c[1] = (m) => v.$emit("update:preferences", m.target.value))
            }, null, 40, hp)
          ]),
          c[15] || (c[15] = e("p", { class: "vb-section-note" }, "用于饮食备忘和下一餐默认偏好；显式忌口请在规划中单独填写，不能自动验证过敏原。", -1))
        ]),
        e("section", kp, [
          e("div", wp, [
            c[16] || (c[16] = e("div", null, [
              e("h2", null, "需要谨慎核对的情况"),
              e("p", null, "可选，用于显示相应安全提醒")
            ], -1)),
            M(V, { name: "shield" })
          ]),
          (l(), s(F, null, q(i, (m) => e("label", {
            key: m,
            class: "vb-check-row"
          }, [
            e("input", {
              type: "checkbox",
              checked: t.flags.includes(m),
              onChange: ($) => r(m, $.target.checked, t.flags)
            }, null, 40, $p),
            e("span", null, o(m), 1)
          ])), 64)),
          c[17] || (c[17] = e("p", { class: "vb-section-note" }, "勾选孕期或哺乳期后暂停通用目标，需匹配专门参考；其他标记用于提醒核对，不自动调整处方。", -1)),
          c[18] || (c[18] = e("p", { class: "vb-section-note" }, "保存饮食记录后自动生成 AI 分析；调用按会员页积分规则计费。", -1)),
          c[19] || (c[19] = e("p", { class: "vb-section-note" }, "选择照片后自动识别食物并估算重量，核对后确认加入记录。", -1))
        ])
      ])
    ], 64));
  }
}, Cp = {
  key: 0,
  class: "vb-page-title"
}, Ap = { class: "vb-local-chip" }, Sp = {
  key: 1,
  class: "vb-glass vb-safety-highlight"
}, Ip = { class: "vb-safety-grid" }, Ep = { class: "vb-icon-badge" }, xp = {
  __name: "SafetyPage",
  props: { flags: Array, embedded: Boolean },
  setup(t) {
    const a = [["leaf", "先从食物搭配开始", "营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。"], ["shield", "补充剂需单独核对", "膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。"], ["activity", "估算不是身体检测", "BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。"], ["lock", "账号保存与隐私", Dn + Rn + " 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。"]];
    return (n, u) => (l(), s(F, null, [
      t.embedded ? k("", !0) : (l(), s("div", Cp, [
        u[1] || (u[1] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "了解边界，安心使用"),
          e("h1", null, "安全中心"),
          e("p", null, "把营养信息作为参考，把自己的实际情况放在前面。")
        ], -1)),
        e("span", Ap, [
          M(V, {
            name: "lock",
            size: 15
          }),
          u[0] || (u[0] = T("本地隐私模式", -1))
        ])
      ])),
      t.flags.length ? (l(), s("section", Sp, [
        M(V, {
          name: "shield",
          size: 25
        }),
        e("div", null, [
          u[2] || (u[2] = e("h2", null, "请让专业人员核对个体需求", -1)),
          e("p", null, "你已标记：" + o(t.flags.join("、")) + "。当前通用目标不覆盖这些特殊情况。", 1)
        ])
      ])) : k("", !0),
      e("div", Ip, [
        (l(), s(F, null, q(a, ([d, i, r]) => e("article", {
          key: i,
          class: "vb-glass"
        }, [
          e("span", Ep, [
            M(V, {
              name: d,
              size: 23
            }, null, 8, ["name"])
          ]),
          e("h2", null, o(i), 1),
          e("p", null, o(r), 1)
        ])), 64))
      ]),
      M(fl)
    ], 64));
  }
}, jp = {
  key: 0,
  class: "vb-page-title vb-submission-title"
}, Up = { class: "vb-glass vb-submission-hero" }, Dp = { class: "vb-submission-hero-copy" }, Rp = { class: "vb-icon-badge" }, Pp = {
  class: "vb-submission-stats",
  "aria-label": "食物数据审计概况"
}, Np = {
  class: "vb-submission-path",
  "aria-label": "产品工作流"
}, Tp = { class: "vb-submission-step-top" }, Op = { class: "vb-icon-badge" }, Mp = ["onClick"], zp = { class: "vb-submission-columns" }, Fp = { class: "vb-glass vb-submission-panel" }, Lp = { class: "vb-submission-boundary" }, Bp = { class: "vb-icon-badge" }, Vp = { class: "vb-icon-badge" }, qp = { class: "vb-icon-badge" }, Gp = { class: "vb-glass vb-submission-panel" }, Jp = { class: "vb-submission-flow" }, Hp = { class: "vb-inline-note" }, Wp = { class: "vb-glass vb-submission-evidence" }, Kp = { class: "vb-submission-evidence-actions" }, Yp = /* @__PURE__ */ it({
  __name: "SubmissionGuidePage",
  props: {
    embedded: { type: Boolean }
  },
  emits: ["navigate"],
  setup(t) {
    const a = U(!1), n = {
      foodCount: yt.length,
      sourcedCount: yt.filter((d) => !!d.source?.id).length,
      categories: new Set(yt.map((d) => d.category).filter(Boolean)).size
    }, u = [
      { number: "01", title: "查证食物", copy: "按名称、别名和分类检索；查看品种、生熟状态、每 100 克可食部数据和来源。", icon: "search", page: "food", action: "打开食物浏览" },
      { number: "02", title: "生成待确认方案", copy: "Agent 从同一食物库找证据，调用白名单工具读取详情、计算营养并比较目标。", icon: "sparkles", page: "mealplan", action: "打开膳食方案" },
      { number: "03", title: "用户核对并记录", copy: "用户可调整克数、餐次和食物；方案只有确认后才进入本地饮食草稿。", icon: "list", page: "diary", action: "打开饮食记录" },
      { number: "04", title: "回看每日分析", copy: "程序负责汇总营养数值；AI 对当天记录范围、搭配和调整方向作解释。", icon: "report", page: "assessment", action: "查看营养评估" }
    ];
    return (d, i) => (l(), s(F, null, [
      t.embedded ? k("", !0) : (l(), s("div", jp, [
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
          i[5] || (i[5] = T("体验餐食规划 ", -1))
        ])
      ])),
      e("section", Up, [
        e("div", Dp, [
          e("span", Rp, [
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
        e("div", Pp, [
          e("div", null, [
            e("strong", null, o(n.foodCount), 1),
            i[8] || (i[8] = e("span", null, "食物目录条目", -1))
          ]),
          e("div", null, [
            e("strong", null, o(n.sourcedCount), 1),
            i[9] || (i[9] = e("span", null, "有核验来源", -1))
          ]),
          e("div", null, [
            e("strong", null, o(n.categories), 1),
            i[10] || (i[10] = e("span", null, "食物分类", -1))
          ])
        ])
      ]),
      i[33] || (i[33] = e("div", { class: "vb-submission-section-heading" }, [
        e("div", null, [
          e("h2", null, "从检索到回顾")
        ])
      ], -1)),
      e("section", Np, [
        (l(), s(F, null, q(u, (r) => e("article", {
          key: r.number,
          class: "vb-glass vb-submission-step"
        }, [
          e("div", Tp, [
            e("span", null, o(r.number), 1),
            e("span", Op, [
              M(V, {
                name: r.icon
              }, null, 8, ["name"])
            ])
          ]),
          e("h3", null, o(r.title), 1),
          e("p", null, o(r.copy), 1),
          e("button", {
            class: "vb-text-button",
            onClick: (v) => d.$emit("navigate", r.page)
          }, [
            T(o(r.action), 1),
            M(V, {
              name: "arrow",
              size: 15
            })
          ], 8, Mp)
        ])), 64))
      ]),
      e("div", zp, [
        e("section", Fp, [
          i[14] || (i[14] = e("h2", null, "哪些由程序决定，哪些由 AI 协助", -1)),
          e("div", Lp, [
            e("article", null, [
              e("span", Bp, [
                M(V, { name: "chart" })
              ]),
              i[11] || (i[11] = e("div", null, [
                e("h3", null, "程序与食物库"),
                e("p", null, "食物来源、每 100 克可食部营养值、克数换算和已知小计由目录与程序提供。未知数据保持缺失，并明确标注。")
              ], -1))
            ]),
            e("article", null, [
              e("span", Vp, [
                M(V, { name: "sparkles" })
              ]),
              i[12] || (i[12] = e("div", null, [
                e("h3", null, "AI 的工作"),
                e("p", null, "AI 用检索证据解释差异、整理餐食方案和提出可读建议。缺失值估算会单独标明为参考范围，不回写食物库。")
              ], -1))
            ]),
            e("article", null, [
              e("span", qp, [
                M(V, { name: "check" })
              ]),
              i[13] || (i[13] = e("div", null, [
                e("h3", null, "用户确认"),
                e("p", null, "餐食方案不会自行保存。用户确认食物、克数和餐次后，才加入本地饮食草稿并由用户保存。")
              ], -1))
            ])
          ])
        ]),
        e("section", Gp, [
          i[20] || (i[20] = e("h2", null, "AI 请求与数据保存", -1)),
          e("ol", Jp, [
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
              e("span", null, o(p(Dn)) + o(p(Rn)), 1)
            ])
          ]),
          e("p", Hp, [
            M(V, {
              name: "info",
              size: 16
            }),
            i[19] || (i[19] = T("AI 建议用于一般饮食管理，不替代医疗诊断或个体化临床建议。", -1))
          ])
        ])
      ]),
      e("section", Wp, [
        i[23] || (i[23] = e("div", null, [
          e("h2", null, "数据依据和验证入口"),
          e("p", null, "覆盖率来自仓库内可重复执行的数据审计；接口模拟检查与真实模型调用分开记录，未执行真实调用时不会记作通过。")
        ], -1)),
        e("div", Kp, [
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[1] || (i[1] = (r) => d.$emit("navigate", "food"))
          }, [
            M(V, {
              name: "apple",
              size: 16
            }),
            i[21] || (i[21] = T("核对食物来源", -1))
          ]),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[2] || (i[2] = (r) => a.value = !0)
          }, [
            M(V, {
              name: "report",
              size: 16
            }),
            i[22] || (i[22] = T("查看报告样例", -1))
          ])
        ])
      ]),
      a.value ? (l(), ce(at, {
        key: 1,
        title: "AI 营养报告样例",
        onClose: i[4] || (i[4] = (r) => a.value = !1)
      }, {
        default: st(() => [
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
            onClick: i[3] || (i[3] = (r) => a.value = !1)
          }, "关闭样例")
        ]),
        _: 1
      })) : k("", !0)
    ], 64));
  }
}), Xp = [
  { id: "health-canada-life-stage", title: "Health Canada / NASEM年龄分组参考", version: "2023能量公式及公开RDA/AI表", volume: "能量、维生素和矿物质公开页面", status: "已接入年龄分组公式和部分参考值", scope: "未成年人按年龄/月龄匹配；活动类别近似对应，不作为治疗或婴儿喂养处方", locator: "按年龄段、性别及指标定位；life-stage-references.json保留原始来源链接", units: "能量kcal/天，身高cm、体重kg；营养素g、mg、μg/天", url: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables.html", kind: "人群参考量与公式" },
  { id: "schofield", title: "FAO/WHO/UNU Schofield静息能量公式", version: "Human energy requirements公开附录", volume: "按年龄和性别分组的体重公式", status: "已接入分组公式，明确高龄外推限制", scope: "儿童及高龄仅作参考展示；79岁以上沿用60岁以上组，不宣称已在百岁人群验证", locator: "FAO公开章节中的年龄分组系数", units: "kcal/天，体重kg", url: "https://www.fao.org/4/y5686e/y5686e07.htm", kind: "公式估算" },
  { id: "usda-sr28", title: "USDA National Nutrient Database, SR28", version: "2016年5月修订", volume: "ABBREV 数据文件", status: "已接入营养数据", scope: "对应美国样本，每100克可食部；并非中国食堂配方", locator: "原始NDB ID与英文描述逐条保留", units: "kcal、g、mg、μg；维A RAE、叶酸DFE", url: "https://fdc.nal.usda.gov/download-datasets/", kind: "食物营养数据" },
  { id: "china-food-6", title: "中国食物成分表", version: "标准版第6版", volume: "第一册、第二册，后续录入须确认具体册次", status: "书目已核对，正文及成分数据待授权接入", scope: "具体品种、生熟和加工状态，以实际条目为准", locator: "中国营养学会出版介绍；未录入书中页码或数值", units: "接入时保留原始单位与可食部口径", url: "https://www.cnsoc.org/learnnews/711901200.html", kind: "待接入食物数据" },
  { id: "dri-2023", title: "中国居民膳食营养素参考摄入量", version: "2023版", volume: "中国营养学会公开成人参考表", status: "已接入部分成人公开参考值，未接入整本书", scope: "本产品仅用于一般健康成年人的公开参考分组", locator: "官网表9—14、20—23；各指标以代码映射与来源说明为准", units: "按指标区分g、mg、μg及RAE、DFE", url: "https://www.cnsoc.org/drpostand/", kind: "人群参考量" },
  { id: "guidelines-2022", title: "中国居民膳食指南", version: "2022", volume: "中国营养学会公开八条膳食准则", status: "已接入公开原则摘要，未接入整本书及受限图示", scope: "具体人群需使用对应指南；本产品面向全年龄段，按适用条件匹配参考", locator: "官网公开“2022版平衡膳食八准则”", units: "原则说明；未新增未经核对的定量目标", url: "https://dg.cnsoc.org/newslist_0402_1.htm", kind: "膳食搭配原则" },
  { id: "sport-textbook", title: "运动营养学教材", version: "待确认", volume: "作者、出版社、版次和章节均待提供", status: "待明确具体书目与授权资料，未接入", scope: "暂不提供竞技训练或特殊运动的个体化营养处方", locator: "无已核实章节或页码", units: "未接入定量目标", url: null, kind: "待接入运动营养参考" },
  { id: "mifflin", title: "Mifflin–St Jeor 静息能量预测公式", version: "1990原研究；本产品采用简化表达", volume: "原始论文", status: "已接入公式", scope: "原研究对象19—78岁；18岁显示粗略估算提示，未成年人及高龄采用独立的年龄分组参考并说明限制", locator: "PubMed PMID 2305711", units: "kcal/天；输入kg、cm、岁", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/", kind: "公式估算" }
], Qp = ["食物多样、合理搭配", "吃动平衡，关注健康体重", "关注蔬果、奶类、全谷和大豆", "鱼禽蛋瘦肉适量搭配", "关注盐、油、糖和饮酒", "规律进餐、足量饮水", "会烹会选，阅读食品标签", "分餐与减少浪费"], Zp = [["EAR", "平均需要量", "不能凭单日记录判断个体缺乏。"], ["RNI", "推荐摄入量", "膳食评价和计划的参考，不是补充剂剂量。"], ["AI", "适宜摄入量", "与RNI的制定依据不同，摄入低于AI不直接证明不足。"], ["UL", "可耐受最高摄入量", "是风险边界，不能作为推荐目标。"]], eb = {
  class: "vb-glass vb-evidence-panel",
  "aria-labelledby": "reference-title"
}, tb = { class: "vb-reference-list" }, nb = ["href"], lb = {
  key: 1,
  class: "vb-data-note"
}, sb = { class: "vb-reference-terms" }, ab = {
  __name: "ReferencePanel",
  setup(t) {
    return (a, n) => (l(), s("section", eb, [
      n[8] || (n[8] = e("p", { class: "vb-eyebrow" }, "数据依据与适用范围", -1)),
      n[9] || (n[9] = e("h2", { id: "reference-title" }, "每一种依据，都有明确用途", -1)),
      n[10] || (n[10] = e("p", null, "食物成分数据、个人目标和膳食建议分别注明来源。列出参考书目不代表已经接入整本书。", -1)),
      e("div", tb, [
        (l(!0), s(F, null, q(p(Xp), (u) => (l(), s("details", {
          key: u.id
        }, [
          e("summary", null, [
            e("strong", null, o(u.title), 1),
            e("span", null, o(u.status), 1)
          ]),
          e("dl", null, [
            e("div", null, [
              n[0] || (n[0] = e("dt", null, "用途与版本", -1)),
              e("dd", null, o(u.kind) + " · " + o(u.version) + " · " + o(u.volume), 1)
            ]),
            e("div", null, [
              n[1] || (n[1] = e("dt", null, "条目定位", -1)),
              e("dd", null, o(u.locator), 1)
            ]),
            e("div", null, [
              n[2] || (n[2] = e("dt", null, "适用范围", -1)),
              e("dd", null, o(u.scope), 1)
            ]),
            e("div", null, [
              n[3] || (n[3] = e("dt", null, "原始单位", -1)),
              e("dd", null, o(u.units), 1)
            ])
          ]),
          u.url ? (l(), s("a", {
            key: 0,
            href: u.url,
            target: "_blank",
            rel: "noopener noreferrer"
          }, "核对公开来源 ↗", 8, nb)) : (l(), s("p", lb, "等待明确书名、作者、出版社和版本后再核验。"))
        ]))), 128))
      ]),
      e("details", sb, [
        n[4] || (n[4] = e("summary", null, "理解 EAR、RNI、AI 和 UL", -1)),
        (l(!0), s(F, null, q(p(Zp), ([u, d, i]) => (l(), s("p", { key: u }, [
          e("strong", null, o(u) + " · " + o(d), 1),
          T("：" + o(i), 1)
        ]))), 128)),
        n[5] || (n[5] = e("p", null, "这些概念用于膳食评价和计划，单日、不完整的记录不能诊断营养缺乏。每天、每周和每100克的口径应分别核对。", -1))
      ]),
      e("details", null, [
        n[6] || (n[6] = e("summary", null, "膳食指南2022公开原则摘要", -1)),
        e("ul", null, [
          (l(!0), s(F, null, q(p(Qp), (u) => (l(), s("li", { key: u }, o(u), 1))), 128))
        ]),
        n[7] || (n[7] = e("p", { class: "vb-data-note" }, "文字为原则摘要，不复制官方膳食宝塔或餐盘图示；不同人群应采用对应指南。", -1))
      ])
    ]));
  }
}, ob = {
  class: "vb-glass vb-trial-panel",
  id: "participate",
  "aria-labelledby": "vb-trial-title"
}, ib = { class: "vb-trial-consent" }, rb = ["disabled"], ub = ["onClick"], db = { class: "vb-trial-actions" }, cb = ["disabled"], vb = ["disabled"], mb = { key: 0 }, pb = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, bb = {
  __name: "TrialParticipationPanel",
  emits: ["navigate"],
  setup(t) {
    const a = U(!1), n = U(""), u = U(null), d = U(""), i = U(""), r = H(() => Nl(u.value)), v = H(() => u.value && r.value.every((y) => y.done >= y.total)), c = { record: "diary", photo: "diary", plan: "mealplan" };
    function m() {
      u.value = qn(window.localStorage, Ce()), d.value = u.value?.events.find((y) => y.kind === "feedback")?.feedback || "";
    }
    function $(y) {
      i.value = "";
      try {
        y(), m();
      } catch (_) {
        i.value = _.message || "暂时无法保存试用数据。";
      }
    }
    function P() {
      $(() => Mu(window.localStorage, Ce(), { consented: a.value, independent: n.value === "yes" ? !0 : n.value === "no" ? !1 : null }));
    }
    function f() {
      $(() => Pl(window.localStorage, Ce(), "feedback", { feedback: d.value }));
    }
    function b() {
      $(() => {
        zu(window.localStorage, Ce()), a.value = !1, n.value = "";
      });
    }
    function g() {
      $(() => {
        const y = URL.createObjectURL(new Blob([Fu(u.value)], { type: "text/csv;charset=utf-8" })), _ = document.createElement("a");
        _.href = y, _.download = "维衡AI-本人匿名试用.csv", _.click(), setTimeout(() => URL.revokeObjectURL(y), 1e3);
      });
    }
    return fe(De, m), Ge(() => {
      m(), window.addEventListener("storage", m);
    }), dl(() => window.removeEventListener("storage", m)), (y, _) => (l(), s("section", ob, [
      _[8] || (_[8] = e("h2", { id: "vb-trial-title" }, "参与试用", -1)),
      _[9] || (_[9] = e("p", null, "面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。", -1)),
      u.value ? (l(), s(F, { key: 1 }, [
        e("p", null, [
          _[6] || (_[6] = e("strong", null, "匿名编号", -1)),
          T(" " + o(u.value.id), 1)
        ]),
        e("ul", null, [
          (l(!0), s(F, null, q(r.value, (C) => (l(), s("li", {
            key: C.kind
          }, [
            e("span", null, o(C.label) + " · " + o(Math.min(C.done, C.total)) + " / " + o(C.total), 1),
            c[C.kind] && C.done < C.total ? (l(), s("button", {
              key: 0,
              class: "vb-text-button",
              onClick: (j) => y.$emit("navigate", c[C.kind])
            }, "前往操作", 8, ub)) : k("", !0)
          ]))), 128))
        ]),
        e("label", null, [
          _[7] || (_[7] = T("实际体验反馈", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": _[2] || (_[2] = (C) => d.value = C),
            rows: "3",
            maxlength: "300",
            placeholder: "哪一步顺利，哪一步让你停下来？"
          }, null, 512), [
            [ke, d.value]
          ])
        ]),
        e("div", db, [
          e("button", {
            class: "vb-button vb-button-quiet",
            disabled: !d.value.trim(),
            onClick: f
          }, "保存反馈", 8, cb),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: !v.value,
            onClick: g
          }, "导出本人试用 CSV", 8, vb),
          e("button", {
            class: "vb-text-button",
            onClick: b
          }, "退出并清除本机试用记录")
        ]),
        v.value ? k("", !0) : (l(), s("p", mb, "完成全部任务后可导出。"))
      ], 64)) : (l(), s(F, { key: 0 }, [
        e("label", ib, [
          oe(e("input", {
            "onUpdate:modelValue": _[0] || (_[0] = (C) => a.value = C),
            type: "checkbox"
          }, null, 512), [
            [gt, a.value]
          ]),
          _[3] || (_[3] = T("我已了解用途，自愿参加并同意脱敏汇总。", -1))
        ]),
        e("label", null, [
          _[5] || (_[5] = T("本次任务是否由你独立完成？", -1)),
          oe(e("select", {
            "onUpdate:modelValue": _[1] || (_[1] = (C) => n.value = C)
          }, [..._[4] || (_[4] = [
            e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1),
            e("option", { value: "yes" }, "是", -1),
            e("option", { value: "no" }, "否，有人协助", -1)
          ])], 512), [
            [ze, n.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: !a.value || !n.value,
          onClick: P
        }, "开始试用并生成匿名编号", 8, rb)
      ], 64)),
      i.value ? (l(), s("p", pb, o(i.value), 1)) : k("", !0)
    ]));
  }
}, fb = /* @__PURE__ */ Qe(bb, [["__scopeId", "data-v-068d40f8"]]), gb = { class: "vb-page-title" }, yb = { class: "vb-local-chip" }, hb = { "aria-labelledby": "about-project-heading" }, kb = {
  class: "vb-about-safety",
  "aria-labelledby": "about-safety-heading"
}, wb = {
  class: "vb-glass vb-reset-section",
  "aria-labelledby": "about-reset-heading"
}, $b = {
  key: 0,
  role: "alert"
}, _b = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, Cb = { class: "vb-reset-actions" }, Ab = ["disabled"], Sb = ["disabled"], Ib = /* @__PURE__ */ it({
  __name: "AboutPage",
  props: {
    flags: {}
  },
  emits: ["navigate"],
  setup(t) {
    const a = U(!1), n = U(!1), u = U("");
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
          await vs(), window.location.reload();
        } catch {
          u.value = "清理未完成，部分数据可能已清除。请检查浏览器存储权限，关闭其他旧页面后重试。", n.value = !1;
        }
      }
    }
    return (r, v) => (l(), s(F, null, [
      e("div", gb, [
        v[6] || (v[6] = e("div", null, [
          e("h1", null, "关于维衡 AI"),
          e("p", null, "维衡 AI：面向全年龄段的饮食记录与营养分析工具，帮助用户计算能量、宏量营养素、维生素和矿物质摄入，了解饮食结构，并安排下一餐。")
        ], -1)),
        e("span", yb, [
          v[5] || (v[5] = e("span", { class: "vb-status-dot" }, null, -1)),
          T(o(p(De) ? "账号保存 · AI 按需联网" : "游客本地保存 · AI 按需联网"), 1)
        ])
      ]),
      e("section", hb, [
        v[7] || (v[7] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-project-heading" }, "从食物证据到日常建议")
          ])
        ], -1)),
        M(Yp, {
          embedded: "",
          onNavigate: v[0] || (v[0] = (c) => r.$emit("navigate", c))
        })
      ]),
      M(ab),
      M(fb, {
        onNavigate: v[1] || (v[1] = (c) => r.$emit("navigate", c))
      }),
      e("section", kb, [
        v[8] || (v[8] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-safety-heading" }, "使用边界与隐私")
          ])
        ], -1)),
        M(xp, {
          flags: t.flags,
          embedded: ""
        }, null, 8, ["flags"]),
        v[9] || (v[9] = e("p", { class: "vb-section-note" }, "系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。", -1))
      ]),
      e("section", wb, [
        e("div", null, [
          v[10] || (v[10] = e("h2", { id: "about-reset-heading" }, "导出、清除缓存与数据", -1)),
          e("p", null, "导出当前空间的档案与食物记录，不包含备注、照片、附件和聊天。" + o(p(De) ? p(Rn) : p(Dn)), 1),
          e("button", {
            class: "vb-text-button",
            onClick: d
          }, "导出档案与食物记录（JSON）"),
          v[11] || (v[11] = e("p", { class: "vb-section-note" }, "重置会删除当前使用空间的档案、记录、草稿、聊天、照片、报告及设置。已登录时同时清除当前账号服务端数据；共用同一游客空间的使用者都会受影响，其他账号空间不清除。", -1)),
          u.value ? (l(), s("p", $b, o(u.value), 1)) : k("", !0)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet vb-reset-button",
          onClick: v[2] || (v[2] = (c) => a.value = !0)
        }, "清空数据并重置")
      ]),
      a.value ? (l(), ce(at, {
        key: 0,
        title: p(De) ? "确认清空当前账号数据？" : "确认清空当前游客数据？",
        onClose: v[4] || (v[4] = (c) => !n.value && (a.value = !1))
      }, {
        default: st(() => [
          e("p", null, "身体档案、饮食记录、草稿、聊天、照片与附件、AI 报告及偏好设置都会被删除，无法撤销。" + o(p(De) ? "同时会删除此账号保存在本地网站服务端的档案、饮食记录、草稿、膳食方案、文字对话与照片。" : "") + "重置后需要重新建立档案。", 1),
          v[12] || (v[12] = e("p", null, "仅清理当前浏览器当前使用空间；共用同一访客空间的使用者都会受影响。其他账号空间不清除，同一空间的其他页面也会刷新。", -1)),
          u.value ? (l(), s("p", _b, o(u.value), 1)) : k("", !0),
          e("div", Cb, [
            e("button", {
              class: "vb-button vb-button-quiet",
              disabled: n.value,
              onClick: v[3] || (v[3] = (c) => a.value = !1)
            }, "取消", 8, Ab),
            e("button", {
              class: "vb-button vb-button-primary",
              disabled: n.value,
              onClick: i
            }, o(n.value ? "正在清理…" : "确认清空并重置"), 9, Sb)
          ])
        ]),
        _: 1
      }, 8, ["title"])) : k("", !0)
    ], 64));
  }
}), Eb = {
  key: 0,
  class: "vb-glass vb-wechat-recharge",
  "aria-labelledby": "wechat-recharge-title"
}, xb = {
  key: 0,
  class: "vb-demo-banner",
  role: "status"
}, jb = { id: "wechat-recharge-title" }, Ub = { key: 1 }, Db = { key: 2 }, Rb = ["disabled"], Pb = ["value"], Nb = ["disabled"], Tb = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Ob = {
  key: 4,
  "aria-live": "polite"
}, Mb = {
  key: 0,
  class: "vb-demo-banner"
}, zb = { key: 1 }, Fb = { key: 2 }, Lb = ["disabled"], Bb = ["disabled"], Vb = ["src"], qb = ["disabled"], Ft = "演示支付·本地模拟·不真实扣款", Gb = {
  __name: "WechatCreditRecharge",
  props: { guest: Boolean },
  emits: ["credited", "availability", "mode"],
  setup(t, { emit: a }) {
    const n = a, u = U(!1), d = U([]), i = U(""), r = U(null), v = U(!1), c = U(!1), m = U("");
    let $ = 0, P = !0;
    async function f(L = "", G) {
      const J = await fetch("/api/membership/recharge" + L, { cache: "no-store", ...G ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(G) } : {} }), se = await J.json();
      if (!J.ok) throw Error(se.error || "微信扫码服务暂不可用。");
      return se;
    }
    const b = (L) => new Date(L).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), g = () => ["creating", "pending"].includes(r.value?.status);
    function y() {
      clearTimeout($), !u.value && P && g() && ($ = setTimeout(_, 2500));
    }
    async function _() {
      if (!r.value?.id || c.value || v.value) return;
      const L = r.value.id;
      c.value = !0;
      try {
        const G = await f("/" + L);
        if (!P || r.value?.id !== L) return;
        m.value = "", r.value = { ...r.value, ...G }, G.status === "paid" && n("credited");
      } catch {
        P && r.value?.id === L && (m.value = "暂时无法确认到账状态，请重试查询。");
      } finally {
        c.value = !1, y();
      }
    }
    async function C() {
      if (!(v.value || !i.value)) {
        v.value = !0, m.value = "", clearTimeout($);
        try {
          r.value = await f("", { packageId: i.value }), r.value.status === "paid" && n("credited"), y();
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
          r.value = { ...r.value, ...await f("/" + r.value.id + "/simulate", {}) }, n("credited");
        } catch (L) {
          m.value = L.message;
        } finally {
          v.value = !1;
        }
      }
    }
    return Ge(async () => {
      try {
        const L = await f();
        if (!P) return;
        d.value = L.packages, u.value = L.demo === !0, n("mode", u.value ? "demo" : "production"), n("availability", !!L.available);
      } catch {
      }
    }), Be(() => {
      P = !1, clearTimeout($);
    }), (L, G) => !t.guest && d.value.length ? (l(), s("section", Eb, [
      u.value ? (l(), s("p", xb, o(Ft))) : k("", !0),
      e("h2", jb, o(u.value ? "演示开通会员" : "微信扫码开通会员"), 1),
      u.value ? (l(), s("p", Ub, o(Ft) + "。下单后可点击本地模拟确认，验证回调、到账和升档。")) : (l(), s("p", Db, "微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。")),
      e("form", {
        onSubmit: lt(C, ["prevent"])
      }, [
        e("label", null, [
          G[2] || (G[2] = T("选择会员档位 ", -1)),
          oe(e("select", {
            "onUpdate:modelValue": G[0] || (G[0] = (J) => i.value = J),
            required: "",
            disabled: v.value
          }, [
            G[1] || (G[1] = e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1)),
            (l(!0), s(F, null, q(d.value, (J) => (l(), s("option", {
              key: J.id,
              value: J.id
            }, o(J.label) + " · " + o(p(Gt)(J.fen)), 9, Pb))), 128))
          ], 8, Rb), [
            [ze, i.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: v.value || !i.value
        }, o(u.value ? "创建演示订单" : "生成微信付款码"), 9, Nb)
      ], 32),
      m.value ? (l(), s("p", Tb, o(m.value), 1)) : k("", !0),
      r.value ? (l(), s("div", Ob, [
        u.value ? (l(), s("p", Mb, o(Ft) + " · " + o(r.value.status === "paid" ? "演示已完成" : "演示订单"), 1)) : k("", !0),
        r.value.status === "paid" && r.value.startsAt ? (l(), s("p", zb, o(u.value ? "演示回调已验证，会员时段为" : "已支付，会员时段为") + " " + o(b(r.value.startsAt)) + " 至 " + o(b(r.value.endsAt)) + "（北京时间）。", 1)) : r.value.status === "closed" ? (l(), s("p", Fb, "该付款单已关闭，可以重新生成。")) : r.value.status === "expired" ? (l(), s(F, { key: 3 }, [
          G[3] || (G[3] = e("p", null, "付款码已过期。如果刚付过款，请先查询支付状态。", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: v.value || c.value,
            onClick: _
          }, "查询支付状态", 8, Lb)
        ], 64)) : g() && u.value ? (l(), s(F, { key: 4 }, [
          e("p", null, o(Ft) + " · 展示金额 " + o(p(Gt)(r.value.fen)) + "。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: v.value,
            onClick: j
          }, "本地模拟确认 · 不真实扣款", 8, Bb)
        ], 64)) : g() ? (l(), s(F, { key: 5 }, [
          e("p", null, "请用微信扫一扫，确认金额 " + o(p(Gt)(r.value.fen)) + "。支付确认后会显示会员有效期。", 1),
          r.value.qr ? (l(), s("img", {
            key: 0,
            src: r.value.qr,
            width: "240",
            height: "240",
            alt: "微信官方扫码付款码"
          }, null, 8, Vb)) : k("", !0),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: v.value || c.value,
            onClick: _
          }, "刷新支付状态", 8, qb)
        ], 64)) : k("", !0)
      ])) : k("", !0)
    ])) : k("", !0);
  }
}, Jb = /* @__PURE__ */ Qe(Gb, [["__scopeId", "data-v-bee6df36"]]), Hb = { class: "vb-membership-page" }, Wb = { class: "vb-section-heading" }, Kb = {
  key: 0,
  class: "vb-eyebrow"
}, Yb = ["disabled"], Xb = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Qb = {
  key: 1,
  role: "status"
}, Zb = {
  key: 2,
  class: "vb-glass vb-membership-current",
  "aria-label": "当前积分"
}, ef = { class: "vb-credit-balance" }, tf = { key: 0 }, nf = { key: 0 }, lf = ["disabled"], sf = { key: 1 }, af = { key: 0 }, of = { key: 1 }, rf = {
  key: 3,
  class: "vb-data-note"
}, uf = {
  key: 4,
  class: "vb-data-note"
}, df = {
  key: 5,
  class: "vb-data-note"
}, cf = ["disabled"], vf = { class: "vb-data-note" }, mf = {
  class: "vb-membership-grid",
  role: "radiogroup",
  "aria-label": "选择会员档位"
}, pf = ["id", "value", "checked", "onChange"], bf = ["for"], ff = { key: 0 }, gf = { key: 0 }, yf = {
  key: 2,
  class: "vb-pill"
}, hf = ["disabled", "onClick"], kf = {
  key: 6,
  class: "vb-data-note"
}, wf = {
  key: 7,
  class: "vb-data-note"
}, $f = {
  key: 9,
  class: "vb-glass vb-credit-spending",
  "aria-label": "累计积分消耗"
}, _f = {
  key: 10,
  class: "vb-glass vb-credit-history",
  "aria-labelledby": "credit-history-title"
}, Cf = { class: "vb-data-note" }, Af = {
  key: 0,
  class: "vb-credit-table"
}, Sf = { key: 1 }, If = {
  __name: "MembershipPage",
  setup(t) {
    const a = U(null), n = U(!1), u = U(""), d = U(""), i = U(!1), r = U("production"), v = U(""), c = H(() => v.value || a.value?.tier || "basic"), m = H(() => je.value?.balance), $ = (C) => new Date(C).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), P = (C) => Number(C).toLocaleString("zh-CN");
    async function f(C) {
      n.value = !0, u.value = "", d.value = "";
      try {
        a.value = await C();
      } catch (j) {
        u.value = j.message || "积分信息暂不可用。";
      } finally {
        n.value = !1;
      }
    }
    const b = () => f(() => Tn(!0));
    function g() {
      return f(async () => {
        const C = await cn("/claim");
        return d.value = C.ok ? "今日积分已到账。" : C.reason === "already" ? "今日积分已领取。" : "当前档位按月发放积分。", C;
      });
    }
    function y() {
      return f(async () => {
        const C = await cn("/judge-demo");
        return d.value = C.ok ? "评委演示积分已到账。" : "本月评委演示积分已领取。", C;
      });
    }
    const _ = (C) => f(() => cn("/demo-tier", { tier: C }));
    return Ge(b), (C, j) => (l(), s("section", Hb, [
      e("header", Wb, [
        e("div", null, [
          i.value ? k("", !0) : (l(), s("p", Kb, "微信支付暂未开放")),
          j[2] || (j[2] = e("h1", null, "会员与积分", -1)),
          j[3] || (j[3] = e("p", null, "记录、查看、编辑和食物浏览永久免费。已到账积分可累计。", -1))
        ]),
        e("button", {
          class: "vb-button vb-button-soft",
          disabled: n.value,
          onClick: b
        }, "刷新积分", 8, Yb)
      ]),
      u.value ? (l(), s("p", Xb, o(u.value), 1)) : k("", !0),
      d.value ? (l(), s("p", Qb, o(d.value), 1)) : k("", !0),
      a.value ? (l(), s("section", Zb, [
        e("div", null, [
          e("p", null, o(a.value.label) + " · 当前积分", 1),
          e("strong", ef, o(P(m.value ?? a.value.balance)), 1),
          j[4] || (j[4] = e("span", null, " 分", -1)),
          a.value.guest ? (l(), s("p", tf, "游客积分绑定当前浏览器，登录账号可以长期保留账号积分。")) : k("", !0)
        ]),
        a.value.dailyClaim ? (l(), s("div", nf, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: n.value || !a.value.todayClaimable,
            onClick: g
          }, o(a.value.todayClaimable ? "领取今日积分" : "明日可领"), 9, lf),
          e("p", null, "每天可领 " + o(a.value.dailyClaim) + " 分，按北京时间计算。当天未领不补发。", 1)
        ])) : (l(), s("div", sf, [
          e("p", null, "每月自动发放 " + o(P(a.value.monthlyGrant)) + " 分", 1),
          !a.value.membershipEndsAt || a.value.nextGrantAt < a.value.membershipEndsAt ? (l(), s("small", af, "下次发放 " + o($(a.value.nextGrantAt)) + "（北京时间）", 1)) : k("", !0),
          a.value.membershipEndsAt ? (l(), s("p", of, "当前会员有效至 " + o($(a.value.membershipEndsAt)) + "（北京时间）", 1)) : k("", !0)
        ]))
      ])) : k("", !0),
      a.value ? (l(), s("p", rf, "调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。")) : k("", !0),
      a.value?.tier === "basic" ? (l(), s("div", uf, [
        e("p", null, "每日可领 " + o(p(qt)) + " 分，可用于 " + o(Math.floor(p(qt) / p(ft).chat)) + " 次文字问答 或 " + o(Math.floor(p(qt) / p(ft).photo)) + " 次照片识别；膳食方案需累计积分或升级。" + o(a.value.todayClaimable ? "今日可领取。" : "今日已领取。"), 1),
        e("p", null, [
          j[5] || (j[5] = T("当前余额可负担 ", -1)),
          (l(!0), s(F, null, q(p(ft), (L, G) => (l(), s("span", {
            key: G,
            class: "vb-credit-price"
          }, o(Math.floor((m.value ?? a.value.balance) / L)) + " 次" + o(p(St)[G]), 1))), 128)),
          j[6] || (j[6] = T("，以上次数共享同一余额。", -1))
        ])
      ])) : k("", !0),
      a.value?.judgeDemo ? (l(), s("p", df, [
        e("span", null, "评委演示积分 · 每月可领 " + o(P(a.value.judgeDemo.amount)) + " 分，按北京时间计算，免费领取。", 1),
        j[7] || (j[7] = T()),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: n.value || !a.value.judgeDemo.claimable,
          onClick: y
        }, o(a.value.judgeDemo.claimable ? "领取评委演示积分" : "本月已领"), 9, cf)
      ])) : k("", !0),
      e("p", vf, [
        (l(!0), s(F, null, q(p(ft), (L, G) => (l(), s("span", {
          key: G,
          class: "vb-credit-price"
        }, o(p(St)[G]) + " " + o(L) + " 分/次", 1))), 128))
      ]),
      e("div", mf, [
        (l(!0), s(F, null, q(p(wl), (L, G) => (l(), s("article", {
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
          }, null, 40, pf),
          e("h2", null, [
            e("label", {
              for: "membership-tier-" + G
            }, o(L.label), 9, bf)
          ]),
          L.dailyClaim ? (l(), s("p", ff, [
            j[8] || (j[8] = e("strong", null, "免费", -1)),
            T(" · 每日领取 " + o(L.dailyClaim) + " 分", 1)
          ])) : (l(), s(F, { key: 1 }, [
            (l(!0), s(F, null, q(p(ks).filter((J) => J.tier === G), (J) => (l(), s("p", {
              key: J.id
            }, [
              e("strong", null, o(p(Gt)(J.fen)), 1),
              T(" / " + o(J.period === "year" ? "年" : "月") + " ", 1),
              J.period === "year" ? (l(), s("span", gf, " · 年付 " + o(p($l) / 10) + " 折", 1)) : k("", !0)
            ]))), 128)),
            e("p", null, "每月 " + o(P(L.monthlyGrant)) + " 积分", 1),
            e("ul", null, [
              (l(!0), s(F, null, q(p(ft), (J, se) => (l(), s("li", { key: se }, "约 " + o(P(Math.floor(L.monthlyGrant / J))) + " 次" + o(p(St)[se]), 1))), 128))
            ])
          ], 64)),
          a.value?.tier === G ? (l(), s("span", yf, "当前档位")) : a.value?.role === "judge" ? (l(), s("button", {
            key: 3,
            class: "vb-button vb-button-soft",
            disabled: n.value,
            onClick: (J) => {
              v.value = G, _(G);
            }
          }, "切换演示档位", 8, hf)) : k("", !0)
        ], 2))), 128))
      ]),
      j[13] || (j[13] = e("p", { class: "vb-data-note" }, "约当次数按单价换算，实际以消耗为准。", -1)),
      a.value?.guestPhotos ? (l(), s("p", kf, "游客累计可免费识别 " + o(a.value.guestPhotos.limit) + " 次照片，当前剩余 " + o(a.value.guestPhotos.remaining) + " 次。每次包含食物、重量与缺失营养补估，不重复扣费；失败不占次数。免费次数绑定当前浏览器的游客身份，不按天重置。", 1)) : k("", !0),
      i.value && a.value?.guest ? (l(), s("p", wf, o(r.value === "demo" ? "演示支付·本地模拟·不真实扣款。登录后可体验。" : "登录后可扫码开通会员。"), 1)) : k("", !0),
      a.value ? (l(), ce(Jb, {
        key: 8,
        guest: a.value.guest,
        onAvailability: j[0] || (j[0] = (L) => i.value = L),
        onMode: j[1] || (j[1] = (L) => r.value = L),
        onCredited: b
      }, null, 8, ["guest"])) : k("", !0),
      a.value ? (l(), s("section", $f, [
        j[9] || (j[9] = e("h2", null, "累计已消耗积分", -1)),
        j[10] || (j[10] = e("p", { class: "vb-data-note" }, "按全部流水汇总，扣除调用失败退回。", -1)),
        e("div", null, [
          (l(), s(F, null, q(["chat", "photo", "plan"], (L) => e("p", { key: L }, [
            T(o(p(St)[L]), 1),
            e("strong", null, o(P(a.value.spending?.[L] ?? 0)) + " 分", 1)
          ])), 64))
        ])
      ])) : k("", !0),
      a.value ? (l(), s("section", _f, [
        j[12] || (j[12] = e("h2", { id: "credit-history-title" }, "积分流水", -1)),
        e("p", Cf, "最近 " + o(a.value.ledger.length) + " 条 · 北京时间", 1),
        a.value.ledger.length ? (l(), s("div", Af, [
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
              (l(!0), s(F, null, q(a.value.ledger, (L) => (l(), s("tr", {
                key: L.id
              }, [
                e("td", null, o($(L.at)), 1),
                e("td", null, o(p(ws)[L.reason] || L.reason), 1),
                e("td", {
                  class: _e({ "vb-credit-plus": L.delta > 0 })
                }, o(L.delta > 0 ? "+" : "") + o(P(L.delta)), 3),
                e("td", null, o(P(L.balanceAfter)), 1)
              ]))), 128))
            ])
          ])
        ])) : (l(), s("p", Sf, "暂无积分流水。"))
      ])) : k("", !0)
    ]));
  }
}, Ef = /* @__PURE__ */ Qe(If, [["__scopeId", "data-v-968b999e"]]);
function xf(t, a, n) {
  let u = !1, d = !1, i = null, r = null, v = null, c = 0, m = "", $ = "";
  const P = "--vb-sticky-topbar-height";
  function f() {
    if (c = 0, d) return;
    const y = t.value, _ = Math.ceil(y?.getBoundingClientRect().height || 0), C = _ + "px", j = document.documentElement.style;
    j.getPropertyValue(P) !== C && j.setProperty(P, C), y?.classList.toggle("is-scrolled", _ > 0 && Math.max(0, window.scrollY || 0) + Math.max(0, a.value?.scrollTop || 0) > 4);
  }
  function b() {
    !c && !d && (c = requestAnimationFrame(f));
  }
  function g() {
    !u || d || (v !== a.value && (v?.removeEventListener("scroll", b), v = a.value, v?.addEventListener("scroll", b, { passive: !0 })), r !== t.value && (r && i?.unobserve(r), r = t.value, r && i?.observe(r)), f());
  }
  fe([t, a, n], g, { flush: "post" }), Ge(() => {
    u = !0;
    const y = document.documentElement.style;
    m = y.getPropertyValue(P), $ = y.getPropertyPriority(P), typeof ResizeObserver < "u" && (i = new ResizeObserver(b)), window.addEventListener("scroll", b, { passive: !0 }), window.addEventListener("resize", b, { passive: !0 }), g();
  }), Be(() => {
    d = !0, cancelAnimationFrame(c), i?.disconnect(), v?.removeEventListener("scroll", b), window.removeEventListener("scroll", b), window.removeEventListener("resize", b), t.value?.classList.remove("is-scrolled");
    const y = document.documentElement.style;
    m ? y.setProperty(P, m, $) : y.removeProperty(P);
  });
}
const jf = ["data-theme"], Uf = ["inert"], Df = { class: "vb-breadcrumb" }, Rf = { class: "vb-topbar-actions" }, Pf = { class: "vb-local-chip" }, Nf = ["aria-label"], Tf = {
  key: 0,
  class: "vb-storage-error",
  role: "alert"
}, Of = {
  key: 9,
  role: "alert"
}, Mf = {
  key: 2,
  class: "vb-footer"
}, zf = { class: "vb-reset-actions" }, Ff = {
  key: 5,
  class: "vb-toast",
  role: "status"
}, Lf = {
  __name: "App",
  props: {
    initialPage: String,
    initialEditor: Boolean
  },
  setup(t) {
    const a = Gl(() => import("./BackendPage-C_GATxqA.js")), { state: n, theme: u, nutrition: d, records: i, storageError: r, updateProfile: v, saveRecord: c, clearDraftAfterSave: m, addToDraft: $, addPlanToDraft: P, toggleHabit: f } = Nn(), { toggleTheme: b } = es(u), { reports: g, reportStorageError: y, loadReports: _, latestReport: C, isStale: j, generateReport: L } = Mn();
    _();
    const G = t, J = H(() => n.flags.includes("孕期或哺乳期") ? { ...n.profile, physiologicalStage: "special" } : n.profile || {}), se = { overview: "/", dietAssistant: "/chat", diary: "/diary", mealplan: "/plan", assessment: "/analysis", food: "/foods", profile: "/profile", about: "/about", membership: "/membership", backend: "/backend" }, z = U(location.pathname === "/" ? G.initialPage ?? be() : be()), K = U(G.initialEditor), ge = U(!1), ve = U(!1), me = U(null), Z = U(null), he = U(null), pe = U(Re()), Ae = U(!1), Ee = U(null), Ie = U(null);
    xf(Ee, Ie, z);
    const X = U([]), S = H(() => X.value.length > 0), w = H(() => ({ overview: ["查看已记录摄入与能量需求。", "未记录日期不会按零摄入计算。"], diary: ["选择照片后核对食物与克数。", "保存记录后才会计入当天汇总。"], food: ["搜索具体品种并核对生熟状态。", "营养数据按每100克可食部展示。"], mealplan: ["方案只是待确认建议。", "核对份量与价格后再加入草稿。"], dietAssistant: ["提问前可选择是否联网。", "照片识别与 AI 估算都需要核对。"], assessment: ["比较前先确认记录覆盖范围。"], profile: ["在这里调整自动分析和照片识别。"], about: ["查看数据依据、安全与隐私说明。"] })[z.value] || []);
    function h({ label: Y, restore: O }) {
      X.value = [...X.value.slice(-9), { label: Y, restore: O }], clearTimeout(I), me.value = { message: Y + "，可撤销", undo: N }, I = setTimeout(() => me.value = null, 7e3);
    }
    function N() {
      const Y = X.value.at(-1);
      Y && (X.value = X.value.slice(0, -1), Y.restore(), me.value = null);
    }
    Wn("pushUndo", h);
    const D = U(""), le = U(""), ae = U(""), re = H(() => g.value.find((Y) => Y.id === le.value) || C(D.value)), ye = H(() => n.records.find((Y) => Y.date === D.value)), B = { overview: "概览", dietAssistant: "维衡 AI 助手", assessment: "营养分析", mealplan: "膳食方案", diary: "饮食记录", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, E = H(() => De.value ? Bt.value === "error" ? "账号同步暂不可用 · 本机副本保留" : Bt.value === "syncing" || Bt.value === "pending" ? "账号数据同步中…" : "邮箱账号 · 服务器保存" : "游客本地保存 · AI 按需联网");
    let I, Q = 0;
    function ne(Y, O = null) {
      O && h({ label: Y, restore: O }), clearTimeout(I), me.value = { message: Y, undo: O ? N : null }, I = setTimeout(() => me.value = null, 7e3);
    }
    function be() {
      return /^\/backend(?:\/|$)/.test(location.pathname) ? "backend" : Object.entries(se).find(([, Y]) => Y === location.pathname.replace(/\/$/, "") || Y === location.pathname)?.[0] || "overview";
    }
    function rt() {
      qe(() => {
        Z.value?.focus({ preventScroll: !0 });
        let Y = "";
        try {
          Y = decodeURIComponent(location.hash.slice(1));
        } catch {
        }
        Y ? document.getElementById(Y)?.scrollIntoView({ block: "start" }) : (Z.value?.closest?.(".vb-main")?.scrollTo?.({ top: 0, behavior: "auto" }), window.scrollTo({ top: 0, behavior: "auto" }));
      });
    }
    function Se(Y, O = "") {
      if (!Object.hasOwn(se, Y) || Y === "backend" && De.value?.role !== "judge") return;
      z.value = Y;
      const te = se[Y] + (typeof O == "string" && /^[a-z0-9-]+$/i.test(O) ? "#" + O : "");
      location.pathname + location.search + location.hash !== te && history.pushState(null, "", te), rt();
    }
    function kt() {
      K.value = !1, ge.value = !0;
    }
    function Ut() {
      ge.value = !1;
    }
    function vt(Y) {
      ve.value = !1, Se("about"), qe(() => document.getElementById(Y)?.scrollIntoView({ block: "start" }));
    }
    function Dt(Y) {
      const O = v(Y);
      if (O) {
        ne(O);
        return;
      }
      K.value = !1, Se("overview"), ne(De.value ? "身体档案已保存，账号同步状态可在账号面板查看" : "身体档案已保存到当前浏览器");
    }
    async function Ze(Y, O = !1) {
      const te = ++Q;
      ae.value = "", D.value = Y.date, le.value = "";
      try {
        const Fe = L(Y, J.value, { force: O });
        await qe();
        const sn = await Fe;
        te === Q && D.value === Y.date && (le.value = sn?.id || "");
      } catch (Fe) {
        te === Q && (ae.value = Fe.message || "分析暂时不可用，请重试。");
      }
    }
    function wt(Y) {
      if (!Ae.value) {
        Ae.value = !0;
        try {
          const O = c(Y);
          if (!O.ok) {
            ne(O.error);
            return;
          }
          Gn(Ce(), "record", { recordDate: O.record.date }), pe.value = O.record.date, m(O.record.date, O.record), ne("饮食记录已保存，正在生成 AI 分析"), Ze(O.record);
        } finally {
          Ae.value = !1;
        }
      }
    }
    function mt(Y, O) {
      D.value = Y, le.value = O || "", ae.value = "";
    }
    function pt(Y) {
      Ke(Y) && Y <= Re() && (pe.value = Y), D.value = "", Se("diary");
    }
    function Je(Y = D.value) {
      const O = n.records.find((te) => te.date === Y);
      O && Ze(O, !0);
    }
    function He(Y) {
      if (!Ke(Y.date) || Y.date > Re() || Number(Y.grams) < 0.1 || Number(Y.grams) > 5e3) {
        ne("请核对日期与食用克数。");
        return;
      }
      const O = $(Y);
      pe.value = Y.date, he.value = null, Se("diary"), ne(O ? "已加入“本次选择”，核对后保存这一天。" : "已加入当前页面，但本地存储失败，请保留此页。");
    }
    async function ln(Y) {
      const O = Ce();
      try {
        if (await Ye(Y.items.map((Fe) => Fe.foodId)), O !== Ce()) return;
      } catch (Fe) {
        Y.onResult?.({ ok: !1, error: Fe.message }), ne(Fe.message);
        return;
      }
      const te = P(Y);
      if (Y.onResult?.(te), !te.ok) {
        ne(te.error);
        return;
      }
      pe.value = Y.date, Se("diary"), ne(te.duplicate ? "该方案已加入草稿，不会重复添加。" : "已加入本次选择；实际吃过后核对份量并保存当天记录。");
    }
    function bt(Y) {
      const O = n.records.find((te) => te.date === Y);
      O && (n.records = n.records.filter((te) => te.date !== Y), ne("这条饮食记录已删除，报告快照仍保留。", () => {
        c(O), me.value = null;
      }));
    }
    function Oe(Y) {
      const O = Y.target?.closest?.("input,textarea,[contenteditable]"), te = Y.ctrlKey || Y.metaKey;
      te && Y.key.toLowerCase() === "k" ? (Y.preventDefault(), Se("food"), qe(() => document.querySelector('[aria-label="食物查询关键词"]')?.focus())) : te && Y.key.toLowerCase() === "s" && z.value === "diary" ? (Y.preventDefault(), document.querySelector(".vb-save-record:not(:disabled)")?.click()) : te && Y.key.toLowerCase() === "z" && !O && S.value ? (Y.preventDefault(), N()) : Y.key === "?" && !te && !O && (Y.preventDefault(), ve.value = !0);
    }
    function Rt() {
      z.value = be(), rt();
    }
    function Pt() {
      D.value = "", he.value = null, me.value = null, Se("membership");
    }
    Wn("openMembership", Pt);
    function Nt() {
      ne("积分不足，可前往会员页查看可领取的积分。"), me.value.credits = !0;
    }
    const $t = () => {
      Tn().catch(() => {
      });
    };
    return Ge(() => {
      be() !== z.value && history.replaceState(null, "", se[z.value] || "/"), rt(), $t(), window.addEventListener("focus", $t), window.addEventListener("weiheng-credits-exhausted", Nt), window.addEventListener("keydown", Oe), window.addEventListener("popstate", Rt);
    }), Be(() => {
      clearTimeout(I), window.removeEventListener("focus", $t), window.removeEventListener("weiheng-credits-exhausted", Nt), window.removeEventListener("keydown", Oe), window.removeEventListener("popstate", Rt);
    }), (Y, O) => (l(), s("div", {
      class: _e(["vb-app", { "is-diary": z.value === "diary", "is-chat": z.value === "dietAssistant", "is-admin": z.value === "backend" }]),
      "data-theme": p(u)
    }, [
      e("div", {
        inert: ge.value || K.value || he.value || D.value || ve.value || void 0
      }, [
        z.value !== "backend" ? (l(), ce(ts, {
          key: 0,
          active: z.value,
          onNavigate: Se,
          onHelp: O[0] || (O[0] = (te) => ve.value = !0)
        }, null, 8, ["active"])) : k("", !0),
        e("div", {
          ref_key: "mainShell",
          ref: Ie,
          class: "vb-main"
        }, [
          z.value !== "backend" ? (l(), s("header", {
            key: 0,
            ref_key: "topbar",
            ref: Ee,
            class: "vb-topbar"
          }, [
            e("span", Df, [
              O[25] || (O[25] = e("span", null, "营养工作台", -1)),
              O[26] || (O[26] = e("i", null, "/", -1)),
              T(o(B[z.value]), 1)
            ]),
            e("div", Rf, [
              e("span", Pf, [
                O[27] || (O[27] = e("i", { class: "vb-status-dot" }, null, -1)),
                T(o(E.value), 1)
              ]),
              e("button", {
                class: "vb-account-trigger vb-topbar-help",
                "aria-label": "使用帮助",
                onClick: O[1] || (O[1] = (te) => ve.value = !0)
              }, "帮助"),
              e("button", {
                class: "vb-account-trigger vb-topbar-membership",
                onClick: O[2] || (O[2] = (te) => Se("membership"))
              }, "会员"),
              p(De)?.role === "judge" ? (l(), s("button", {
                key: 0,
                class: "vb-account-trigger",
                onClick: O[3] || (O[3] = (te) => Se("backend"))
              }, "后端管理")) : k("", !0),
              e("button", {
                class: "vb-account-trigger vb-topbar-account",
                onClick: kt
              }, o(p(De) ? "账号" : "登录"), 1),
              e("button", {
                class: "vb-theme-button",
                "aria-label": p(u) === "light" ? "切换至深色模式" : "切换至浅色模式",
                onClick: O[4] || (O[4] = (...te) => p(b) && p(b)(...te))
              }, [
                M(V, {
                  name: p(u) === "light" ? "moon" : "sun",
                  size: 19
                }, null, 8, ["name"])
              ], 8, Nf),
              e("button", {
                class: "vb-avatar",
                "aria-label": "查看个人档案",
                onClick: O[5] || (O[5] = (te) => Se("profile"))
              }, [
                M(V, {
                  name: "person",
                  size: 18
                })
              ])
            ])
          ], 512)) : k("", !0),
          e("main", {
            ref_key: "content",
            ref: Z,
            class: "vb-content",
            tabindex: "-1"
          }, [
            p(r) || p(y) ? (l(), s("p", Tf, o(p(r) || p(y)), 1)) : k("", !0),
            (l(), s(F, { key: 1 }, [
              oe(M(Ir, {
                active: z.value === "dietAssistant",
                records: p(n).records,
                targets: p(d),
                profile: J.value,
                "initial-date": pe.value
              }, null, 8, ["active", "records", "targets", "profile", "initial-date"]), [
                [ql, z.value === "dietAssistant"]
              ]),
              z.value === "overview" ? (l(), ce(ns, {
                key: 0,
                profile: J.value,
                nutrition: p(d),
                "record-count": p(i).length,
                records: p(i),
                reports: p(g),
                onEdit: O[6] || (O[6] = (te) => K.value = !0),
                onNavigate: Se
              }, null, 8, ["profile", "nutrition", "record-count", "records", "reports"])) : k("", !0),
              z.value === "assessment" ? (l(), ce(hu, {
                key: 1,
                records: p(i),
                habits: p(n).habits,
                flags: p(n).flags,
                reports: p(g),
                profile: J.value,
                onNavigate: Se,
                onToggleHabit: p(f),
                onOpenReport: mt,
                onRetryReport: Je,
                onRecordDate: pt
              }, null, 8, ["records", "habits", "flags", "reports", "profile", "onToggleHabit"])) : z.value === "diary" ? (l(), ce(kc, {
                key: 2,
                records: p(i),
                reports: p(g),
                profile: J.value,
                nutrition: p(d),
                "initial-date": pe.value,
                saving: Ae.value,
                onSave: wt,
                onRemove: bt,
                onAnalysis: mt,
                onBrowse: O[7] || (O[7] = (te) => Se("food")),
                onDetail: O[8] || (O[8] = (te) => he.value = p(ue)[te])
              }, null, 8, ["records", "reports", "profile", "nutrition", "initial-date", "saving"])) : z.value === "food" ? (l(), ce(Iv, {
                key: 3,
                onDetail: O[9] || (O[9] = (te) => he.value = p(ue)[te])
              })) : z.value === "mealplan" ? (l(), ce(rp, {
                key: 4,
                nutrition: p(d),
                preferences: p(n).preferences,
                flags: p(n).flags,
                profile: J.value,
                records: p(n).records,
                onNavigate: Se,
                onAddPlan: ln
              }, null, 8, ["nutrition", "preferences", "flags", "profile", "records"])) : z.value === "profile" ? (l(), ce(_p, {
                key: 5,
                profile: J.value,
                nutrition: p(d),
                flags: p(n).flags,
                "onUpdate:flags": O[10] || (O[10] = (te) => p(n).flags = te),
                preferences: p(n).preferences,
                "onUpdate:preferences": O[11] || (O[11] = (te) => p(n).preferences = te),
                onEdit: O[12] || (O[12] = (te) => K.value = !0)
              }, null, 8, ["profile", "nutrition", "flags", "preferences"])) : z.value === "about" ? (l(), ce(Ib, {
                key: 6,
                flags: p(n).flags,
                onNavigate: Se
              }, null, 8, ["flags"])) : z.value === "backend" && p(De)?.role === "judge" ? (l(), ce(p(a), {
                key: 7,
                onExit: O[13] || (O[13] = (te) => Se("overview")),
                onNavigate: Se
              })) : z.value === "membership" ? (l(), ce(Ef, { key: 8 })) : z.value === "backend" ? (l(), s("section", Of, [...O[28] || (O[28] = [
                e("h1", null, "404", -1),
                e("p", null, "页面不存在。", -1)
              ])])) : k("", !0)
            ], 64)),
            z.value !== "backend" ? (l(), s("footer", Mf, [
              M(V, {
                name: "leaf",
                size: 14
              }),
              O[29] || (O[29] = T("维衡 AI · 把健康，放进每一餐", -1)),
              O[30] || (O[30] = e("span", null, "营养信息仅供一般参考 · © 2026 维衡 AI 版权所有", -1))
            ])) : k("", !0)
          ], 512)
        ], 512)
      ], 8, Uf),
      K.value ? (l(), ce(ua, {
        key: 0,
        profile: p(n).profile,
        onComplete: Dt,
        onClose: O[14] || (O[14] = (te) => K.value = !1),
        onLogin: kt
      }, null, 8, ["profile"])) : k("", !0),
      ge.value ? (l(), ce(ls, {
        key: 1,
        onClose: Ut
      })) : k("", !0),
      he.value ? (l(), ce(to, {
        key: 2,
        "food-id": he.value.key,
        onClose: O[15] || (O[15] = (te) => he.value = null),
        onAdd: He
      }, null, 8, ["food-id"])) : k("", !0),
      D.value ? (l(), ce(Oo, {
        key: 3,
        report: re.value,
        record: ye.value,
        stale: re.value ? p(j)(re.value, ye.value, J.value) : !1,
        error: ae.value,
        date: D.value,
        onRecord: O[16] || (O[16] = (te) => pt(D.value)),
        onClose: O[17] || (O[17] = (te) => {
          D.value = "", le.value = "";
        }),
        onRetry: O[18] || (O[18] = (te) => Je())
      }, null, 8, ["report", "record", "stale", "error", "date"])) : k("", !0),
      ve.value ? (l(), ce(at, {
        key: 4,
        title: "使用帮助",
        onClose: O[22] || (O[22] = (te) => ve.value = !1)
      }, {
        default: st(() => [
          e("p", null, "当前页面：" + o(B[z.value]), 1),
          e("ul", null, [
            (l(!0), s(F, null, q(w.value, (te) => (l(), s("li", { key: te }, o(te), 1))), 128))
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
          e("div", zf, [
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[19] || (O[19] = (te) => vt("reference-title"))
            }, "数据依据"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[20] || (O[20] = (te) => vt("about-safety-heading"))
            }, "安全中心"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[21] || (O[21] = (te) => vt("about-reset-heading"))
            }, "隐私与使用说明")
          ])
        ]),
        _: 1
      })) : k("", !0),
      me.value ? (l(), s("div", Ff, [
        M(V, {
          name: "check",
          size: 17
        }),
        e("span", null, o(me.value.message), 1),
        me.value.credits ? (l(), s("button", {
          key: 0,
          onClick: Pt
        }, "查看积分")) : k("", !0),
        me.value.undo ? (l(), s("button", {
          key: 1,
          onClick: O[23] || (O[23] = (...te) => me.value.undo && me.value.undo(...te))
        }, "撤销")) : k("", !0),
        e("button", {
          class: "vb-toast-close",
          "aria-label": "关闭通知",
          onClick: O[24] || (O[24] = (te) => me.value = null)
        }, [
          M(V, {
            name: "close",
            size: 15
          })
        ])
      ])) : k("", !0)
    ], 10, jf));
  }
}, Bf = /* @__PURE__ */ Qe(Lf, [["__scopeId", "data-v-8f2f0434"]]), Kf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bf
}, Symbol.toStringTag, { value: "Module" }));
export {
  Kf as A,
  ws as C,
  wl as M
};

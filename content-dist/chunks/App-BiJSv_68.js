import { r as U, a as H, b as Et, w as fe, o as l, d as a, e, F as M, f as q, n as rl, g as $e, h as Ge, i as z, j as k, k as at, t as o, l as ce, m as oe, v as ke, p as T, u as p, q as ze, s as qe, x as Be, y as st, z as rt, A as Sn, B as je, C as gt, D as Fl, E as Jn, G as ul, H as Ll, I as Bl, J as an, K as Vl, L as ql, M as Hn } from "./vue-runtime-BsJZZWx1.js";
import { v as Ke, t as Re, F as ue, c as Zt, r as xt, n as Gl, m as Jl, a as gn, b as jt, A as In, d as dl, e as Ye, f as cl, g as Ht, M as Xe, h as En, i as Wt, j as xn, _ as V, p as Hl, s as vl, k as Lt, l as Wn, N as Wl, o as nt, q as ot, L as ml, u as Kl, w as Qe, C as sn, G as pl, x as yn, y as jn, z as Yl, B as on, P as rn, R as Xl, D as un, E as Ql, H as Kn, I as yt, J as Ot, K as bl, O as Un, Q as Dn, S as Zl, T as ea, U as ta, V as na } from "./useThemeTransition-VDB6Plsr.js";
import { a as Te, t as fl, b as la, c as Ce, s as aa, d as De, e as sa, f as oa, g as ia, h as Bt } from "./main-CLA5nSjI.js";
import { i as ht, l as ra, a as hn, b as ua, c as da, r as ca } from "./localDatabase-DNGy2nJ3.js";
import { _ as Rn, a as va } from "./IntakeAnalysis-DI6UhIYB.js";
import { deleteAccountImage as ma, fetchAccountImage as pa, uploadAccountImage as ba } from "./accountMedia-ByBUcaEe.js";
function fa(t, s) {
  if (!s || !Ke(s.date) || s.date > Re() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(s.meal) || !Array.isArray(s.items) || !s.items.length || s.items.length > 8) throw new Error("请核对方案日期、餐次和食物列表。");
  const n = String(s.confirmationId || "").slice(0, 100);
  if (!n) throw new Error("方案缺少确认编号，请重新生成。");
  if (t.appliedBatches?.includes(n)) return { draft: t, duplicate: !0 };
  const u = s.items.map((d) => {
    const i = ue[d.foodId], r = Number(d.grams);
    if (!i || !Number.isFinite(r) || r < 0.1 || r > 5e3) throw new Error("方案含无效食物或克数，未加入记录。");
    return { id: n + ":" + i.key, foodId: i.key, name: i.name, grams: r, meal: s.meal, group: i.group, source: "catalogue", estimated: !0, referenceConfirmed: !0, nutritionSnapshot: Zt(i) };
  });
  if (new Set(u.map((d) => d.foodId)).size !== u.length) throw new Error("方案含重复食物，未加入记录。");
  return { draft: { ...t, entries: [...t.entries || [], ...u], appliedBatches: [...t.appliedBatches || [], n] }, duplicate: !1 };
}
const Kt = "weiheng.local.v2", gl = "weiheng.theme.v1", dt = (t) => t == null || typeof t == "string" && t.trim() === "" ? void 0 : Number.isFinite(Number(t)) ? Number(t) : void 0;
function Yn(t) {
  if (!t) return null;
  const s = ["male", "男", "男性"].includes(t.sex || t.gender) ? "male" : ["female", "女", "女性"].includes(t.sex || t.gender) ? "female" : "", n = (
    /** @type {Record<string,string>} */
    { low: "sedentary", high: "heavy", active: "heavy" }
  ), u = In.some((i) => i.key === t.activity) ? t.activity : n[String(t.activity)] || "";
  if (jt({ ...t, sex: s, activity: u })) return null;
  const d = { ...t, sex: s, age: dt(t.age), height: dt(t.height), weight: dt(t.weight), activity: u };
  return jt(d) ? null : { ...d, sex: (
    /** @type {'male'|'female'} */
    s
  ), activity: String(u) };
}
function yl() {
  const t = { profile: null, records: [], drafts: {}, plans: [], habits: {}, flags: [], preferences: "" };
  try {
    const s = JSON.parse(Te.getItem(Kt) || "null");
    if (s && typeof s == "object") {
      for (const d of [...Array.isArray(s.records) ? s.records : [], ...Object.values(s.drafts || {})]) for (const i of Array.isArray(d?.entries) ? d.entries : []) i.foodId === "cabbage" && i.name === "白菜" && (i.referenceConfirmed = !1);
      return { ...t, ...s, drafts: s.drafts && typeof s.drafts == "object" ? s.drafts : {}, profile: Yn(s.profile), records: Array.isArray(s.records) ? s.records : [] };
    }
    const n = JSON.parse(Te.getItem("vitabalance.v1") || Te.getItem("vitabalance.guest.v1") || "null"), u = [["medication", "正在使用药物"], ["condition", "有需要管理的健康状况"], ["special", "孕期或哺乳期"], ["supplements", "正在使用营养补充剂"]];
    return n ? { ...t, profile: Yn(n.profile), records: Array.isArray(n.records) ? n.records : [], plans: Array.isArray(n.plans) ? n.plans : [], flags: u.filter(([d]) => n.profile?.[d]).map(([, d]) => d), preferences: [n.profile?.avoid, n.profile?.allergies ? "需要核对的过敏或不耐受项：" + n.profile.allergies : ""].filter(Boolean).join("；") } : t;
  } catch {
    return t;
  }
}
const we = Et(yl()), ct = U("");
let kn = !1;
typeof window < "u" && window.addEventListener("weiheng-account-synced", () => {
  kn = !0;
  try {
    Object.assign(we, yl());
  } finally {
    kn = !1;
  }
});
const ga = (() => {
  try {
    return Te.getItem(gl);
  } catch {
    return null;
  }
})(), hl = U(ga === "dark" ? "dark" : "light"), Vt = H(() => dl(we.flags.includes("孕期或哺乳期") ? null : we.profile));
fe(we, () => {
  if (!(ht() || kn))
    try {
      Te.setItem(Kt, JSON.stringify({ ...we, calculated: Vt.value })), ct.value = "";
    } catch {
      ct.value = "浏览器未能保存，请检查本地存储空间或隐私设置。";
    }
}, { deep: !0, flush: "sync" });
fe(hl, (t) => {
  if (!ht())
    try {
      Te.setItem(gl, t);
    } catch {
      ct.value = "主题偏好暂时无法保存。";
    }
});
function Pn() {
  const t = H(() => [...we.records].sort((c, m) => m.date.localeCompare(c.date)));
  function s(c) {
    const m = jt(c);
    return m || (we.profile = { ...we.profile, sex: c.sex || "", ageMonths: dt(c.ageMonths), physiologicalStage: c.physiologicalStage || "general", age: dt(c.age), height: dt(c.height), weight: dt(c.weight), activity: c.activity, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, "");
  }
  function n(c) {
    if (ht()) return { ok: !1, error: "正在重置本地数据，已停止保存。" };
    if (!Ke(c.date)) return { ok: !1, error: "请选择有效日期。" };
    const m = we.records.find((f) => f.date === c.date), $ = Array.isArray(c.entries) ? Jl(c, m) : (
      /** @type {DailyRecord} */
      { ...c, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
    );
    if (m && gn(m) === gn($) && JSON.stringify(m.photoReportIds || []) === JSON.stringify($.photoReportIds || [])) return { ok: !0, record: m, unchanged: !0 };
    const P = [...we.records.filter((f) => f.date !== $.date), $];
    try {
      Te.setItem(Kt, JSON.stringify({ ...we, records: P, calculated: Vt.value }));
    } catch {
      return ct.value = "保存未完成：浏览器本地空间不足或禁止存储。请保留此页，调整后重试。", { ok: !1, error: ct.value };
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
    return m.entries.push({ id: crypto.randomUUID(), foodId: c.foodId || null, name: $?.name || c.name || "", grams: Number(c.grams), meal: c.meal || "unspecified", group: c.group, source: c.source || "catalogue", estimated: !!c.estimated, referenceConfirmed: !0, nutritionSnapshot: Gl(c.nutritionSnapshot, $?.key) || Zt($) }), !ct.value;
  }
  function r(c, m) {
    const $ = new Set(we.habits[c] || []);
    $.has(m) ? $.delete(m) : $.add(m), we.habits[c] = [...$];
  }
  function v(c) {
    if (ht()) return { ok: !1, error: "正在重置数据，暂停添加。" };
    try {
      const m = we.drafts[c.date] || { date: c.date, entries: xt(we.records.find((f) => f.date === c.date)), appliedBatches: [] }, $ = fa(m, c);
      if ($.duplicate) return { ok: !0, duplicate: !0 };
      const P = { ...we.drafts, [c.date]: $.draft };
      return Te.setItem(Kt, JSON.stringify({ ...we, drafts: P, calculated: Vt.value })), we.drafts = P, { ok: !0, duplicate: !1 };
    } catch (m) {
      return { ok: !1, error: m.message || "方案保存失败，请保留当前页。" };
    }
  }
  return { state: we, theme: hl, nutrition: Vt, records: t, storageError: ct, updateProfile: s, saveRecord: n, clearDraftAfterSave: u, ensureDraft: d, addToDraft: i, addPlanToDraft: v, toggleHabit: r };
}
const tt = Object.freeze({ chat: 10, photo: 30, plan: 50 }), ya = 200, ha = 30, kl = Object.freeze({
  basic: Object.freeze({ label: "基础版", monthlyGrant: 0, dailyClaim: ya, monthlyFen: 0 }),
  standard: Object.freeze({ label: "标准版", monthlyGrant: 3e3, dailyClaim: 0, monthlyFen: 1500 }),
  premium: Object.freeze({ label: "高级版", monthlyGrant: 1e4, dailyClaim: 0, monthlyFen: 2e3 })
}), St = Object.freeze({ chat: "文字问答", photo: "照片识别", plan: "膳食方案" }), wl = 80, ka = [
  { id: "month", label: "月会员", months: 1, pricePercent: 100 },
  { id: "year", label: "年会员", months: 12, pricePercent: wl }
], wa = Object.freeze(Object.entries(kl).flatMap(([t, s]) => s.monthlyFen ? ka.map((n) => Object.freeze({
  id: t + "-" + n.id,
  tier: t,
  period: n.id,
  months: n.months,
  label: s.label + n.label,
  fen: Math.round(s.monthlyFen * n.months * n.pricePercent / 100)
})) : [])), qt = (t) => "¥" + (t / 100).toLocaleString("zh-CN", { maximumFractionDigits: 2 }), $a = Object.freeze({ ...St, daily_claim: "每日领取", monthly_grant: "月度发放", refund: "失败退回", judge_demo: "评委演示积分", tier_demo: "演示切档", demo_topup: "演示充值", wechat_topup: "微信充值" }), Ee = U(
  /** @type {CreditSnapshot|null} */
  null
);
let _t, It = 0;
async function $l(t = "", s) {
  const n = await fetch("/api/membership" + t, { cache: "no-store", ...s ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) } : {} }), u = await n.json();
  if (!n.ok) throw Error(u.error || "积分信息暂不可用。");
  return u;
}
async function Nn(t = !1) {
  if (!t && _t) return _t;
  const s = It, n = $l(t ? "?history=1" : "").then((u) => (s === It && (Ee.value = u), s === It ? u : Ee.value || u));
  t || (_t = n);
  try {
    return await n;
  } finally {
    _t === n && (_t = void 0);
  }
}
async function dn(t, s = {}) {
  const n = await $l(t, s);
  return It++, Ee.value = n, n;
}
function Me(t) {
  return Ee.value !== null && Ee.value.balance < wn(t);
}
function wn(t) {
  return t === "photo" && Ee.value?.guest && Number(Ee.value.guestPhotos?.remaining) > 0 ? 0 : tt[t];
}
function _a(t) {
  t.code === "CREDITS_EXHAUSTED" && (Ee.value && typeof t.balance == "number" && (It++, Ee.value = { ...Ee.value, balance: t.balance, todayClaimable: t.claimable ?? Ee.value.todayClaimable }), typeof window < "u" && window.dispatchEvent(new Event("weiheng-credits-exhausted")));
}
function $n(t) {
  typeof window > "u" || (t && _a(t), Nn().catch(() => {
  }));
}
async function lt(t, s) {
  const n = t === "recognize" ? 15e4 : 9e4;
  let u;
  try {
    u = await fetch("/api/ai/" + t, { method: s === void 0 ? "GET" : "POST", headers: s === void 0 ? {} : { "Content-Type": "application/json" }, body: s === void 0 ? void 0 : JSON.stringify(s), signal: fl(n) });
  } catch (i) {
    throw new Error(i?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  let d;
  try {
    d = await u.json();
  } catch {
    throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
  }
  if (s !== void 0 && t !== "meal-recalculate" && $n(d), !u.ok) {
    const i = new Error(d.error || "AI 服务暂时不可用。");
    throw i.code = d.code, i;
  }
  return d;
}
async function _l(t, s, n, u) {
  const d = fl(t === "chat" ? 4e5 : 9e4), i = u ? la([u, d]) : d;
  let r;
  try {
    r = await fetch("/api/ai/" + t, { method: "POST", headers: { "Content-Type": "application/json", Accept: "text/event-stream" }, body: JSON.stringify({ .../** @type {Record<string, unknown>} */
    s, stream: !0 }), signal: i });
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
    $n(b);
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
    v.releaseLock(), $n();
  }
}
async function Ca(t, s) {
  const n = await _l("meal-plan", t, (u) => {
    u.type === "progress" && s(u.step);
  });
  if (!n.result || !["ready", "needs_evidence"].includes(n.result.status)) throw new Error("方案响应不完整，请保留输入并重试。");
  return n.result;
}
const it = U([]), Yt = U(""), cn = /* @__PURE__ */ new Map();
let vn;
function Tn(t) {
  return t instanceof Error ? t.message : "报告暂时无法保存，请检查浏览器存储权限。";
}
function Aa(t) {
  return t.filter((s) => {
    const n = s.referenceConfirmed === !1 ? void 0 : ue[s.foodId || ""];
    return Xe.some((u) => {
      const d = En(s, n, u.id);
      return typeof d.value != "number" && !d.range;
    });
  });
}
function Xn(t) {
  it.value = [t, ...it.value.filter((s) => s.id !== t.id)].sort((s, n) => n.requestedAt.localeCompare(s.requestedAt));
}
async function Gt(t) {
  try {
    await hn("reports", t), Yt.value = "", Xn(t);
  } catch (s) {
    throw Yt.value = Tn(s), Xn({ ...t, persistenceFailed: !0 }), s;
  }
}
function Cl() {
  return vn || (vn = (async () => {
    try {
      it.value = (await ra("reports")).sort((t, s) => s.requestedAt.localeCompare(t.requestedAt));
      for (const t of [...it.value])
        t.status === "pending" && await Gt({
          ...t,
          status: "interrupted",
          error: "上次分析在完成前中断，请重试。"
        });
    } catch (t) {
      Yt.value = Tn(t);
    }
  })()), vn;
}
function Sa(t) {
  return it.value.find((s) => s.date === t);
}
function Ia(t, s, n) {
  return !s || t.dataVersion !== cl(s, n);
}
async function Ea(t, s, { force: n = !1 } = {}) {
  const u = Ce();
  if (await Ye(xt(t).filter((f) => f.foodId && !f.nutritionSnapshot).map((f) => String(f.foodId))), Ce() !== u || (await Cl(), Ce() !== u)) return;
  const d = cl(t, s), i = `${u}:${t.date}:${d}`, r = cn.get(i);
  if (r) return r;
  const v = it.value.find(
    (f) => f.date === t.date && f.dataVersion === d && f.status === "complete" && !f.persistenceFailed
  );
  if (v && !n) return v;
  const c = {
    sex: s?.sex,
    age: s?.age,
    height: s?.height,
    weight: s?.weight,
    activity: s?.activity,
    ageMonths: s?.ageMonths,
    physiologicalStage: s?.physiologicalStage
  }, m = xt(t), $ = {
    id: crypto.randomUUID(),
    date: t.date,
    recordVersion: gn(t),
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
      const f = await lt("analyze-day", {
        date: t.date,
        entries: m,
        profile: c,
        requestId: $.id,
        ...t.photoReportIds?.length ? { photoReportIds: t.photoReportIds } : {}
      });
      if (Ce() !== u) return;
      const b = Aa(m);
      if (b.length) {
        const _ = f.calculation?.estimation, C = _?.foods || [];
        if (!(_?.status === "complete" && _.missingFoodCount === b.length && C.length === b.length && b.every((L) => {
          const G = C.find((F) => F.entryId === String(m.indexOf(L))), J = L.referenceConfirmed === !1 ? void 0 : ue[L.foodId || ""], ae = Xe.filter((F) => {
            const K = En(L, J, F.id);
            return typeof K.value != "number" && !K.range;
          }).map((F) => F.id);
          return !!(G && ae.every((F) => {
            const K = G.values[F], ge = Xe.find((ve) => ve.id === F);
            return K && ge && Wt(K, ge.unit) !== null;
          }));
        })))
          throw new Error("AI 服务端没有返回完整的缺失营养估算。请停止并重新启动当前 Node 服务后重试；当天饮食记录已经保存。");
      }
      const g = xn(m, f.calculation?.estimation?.foods || [], { model: f.model, generatedAt: f.generatedAt }), y = Ht(g);
      await Gt({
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
      await Gt({ ...$, status: "failed", error: Tn(f) });
    }
    return it.value.find((f) => f.id === $.id);
  })();
  cn.set(i, P);
  try {
    return await P;
  } finally {
    cn.delete(i);
  }
}
function On() {
  return {
    reports: it,
    reportStorageError: Yt,
    loadReports: Cl,
    latestReport: Sa,
    isStale: Ia,
    generateReport: Ea
  };
}
const xa = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"], ja = {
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
  setup(t, { emit: s }) {
    const n = t, u = s, d = U(null), i = U(!1), r = H(() => (n.max - n.min) * 0.16), v = H(() => {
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
    return (_, C) => (l(), a("div", {
      ref_key: "ruler",
      ref: d,
      class: $e(["vb-ruler", { "is-dragging": i.value }]),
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
      (l(!0), a(M, null, q(c.value, (j) => (l(), a("i", {
        key: j.key,
        class: $e({ major: j.major }),
        style: rl({ left: j.left })
      }, null, 6))), 128)),
      C[1] || (C[1] = e("span", { class: "vb-ruler-indicator" }, null, -1))
    ], 42, xa));
  }
}, Ua = { class: "vb-dialog-overlay" }, Da = { class: "vb-wizard-top" }, Ra = { class: "vb-icon-badge" }, Pa = ["aria-valuenow", "aria-label"], Na = { class: "vb-wizard-copy" }, Ta = { class: "vb-small-label" }, Oa = { id: "vb-wizard-title" }, Ma = { id: "vb-step-hint" }, za = {
  key: 0,
  class: "vb-sex-field"
}, Fa = { class: "vb-sr-only" }, La = ["aria-pressed", "onClick"], Ba = { class: "vb-person-symbol" }, Va = { class: "vb-choice-check" }, qa = {
  key: 1,
  class: "vb-number-step"
}, Ga = { for: "vb-step-number" }, Ja = { class: "vb-number-control" }, Ha = ["inputmode", "min", "max", "step", "placeholder", "aria-invalid", "aria-describedby"], Wa = {
  key: 0,
  class: "vb-field"
}, Ka = { class: "vb-input-range" }, Ya = {
  key: 2,
  class: "vb-activity-field"
}, Xa = { class: "vb-sr-only" }, Qa = ["aria-pressed", "onClick"], Za = { class: "vb-activity-icon" }, es = { class: "vb-radio-mark" }, ts = { key: 0 }, ns = {
  key: 3,
  class: "vb-field"
}, ls = {
  key: 4,
  class: "vb-skip-row"
}, as = {
  id: "vb-step-error",
  class: "vb-field-error",
  "aria-live": "polite"
}, ss = { class: "vb-wizard-actions" }, os = ["disabled"], is = {
  class: "vb-button vb-button-primary",
  type: "submit"
}, rs = { class: "vb-wizard-account-login" }, us = { class: "vb-wizard-privacy" }, ds = {
  __name: "ProfileWizard",
  props: { profile: { type: Object, default: null } },
  emits: ["complete", "close", "login"],
  setup(t, { emit: s }) {
    const n = t, u = s, d = Et(n.profile ? { ...n.profile } : { sex: "", age: "", height: "", weight: "", activity: "", physiologicalStage: "general" }), i = U(0), r = U(""), v = U(null), c = [
      { key: "sex", title: "先认识一下你", question: "你的生理性别是？", hint: "用于选择代谢公式与膳食参考值的分组；不方便填写可以跳过。" },
      { key: "age", title: "处于哪个人生阶段？", question: "你的年龄", unit: "岁", placeholder: "26", min: 0, max: 120, hint: "支持 0–120 岁，按年龄阶段展示参考数据。0 岁可补充月龄。" },
      { key: "height", title: "从身体的尺度开始", question: "你的身高", unit: "cm", placeholder: "170", min: 100, max: 250, hint: "脱鞋后的身高，精确到 0.1 cm 即可。" },
      { key: "weight", title: "记录现在的自己", question: "你目前的体重", unit: "kg", placeholder: "65", min: 25, max: 300, hint: "使用近期测量值，不需要填写目标体重。" },
      { key: "activity", title: "最后，看看日常节奏", question: "你的每日活动水平", hint: "综合工作、走动与运动选择最接近的一项。" }
    ], m = H(() => {
      const _ = c[i.value], C = Hl(d.age)[_.key];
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
    return (_, C) => (l(), a("div", Ua, [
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
        e("div", Da, [
          e("span", Ra, [
            z(V, { name: "leaf" })
          ]),
          C[10] || (C[10] = e("span", null, "建立你的营养档案", -1)),
          t.profile ? (l(), a("button", {
            key: 0,
            class: "vb-icon-button",
            "aria-label": "关闭档案编辑",
            onClick: C[0] || (C[0] = (j) => _.$emit("close"))
          }, [
            z(V, { name: "close" })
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
          (l(), a(M, null, q(5, (j) => e("span", {
            key: j,
            class: $e({ filled: j <= i.value + 1 })
          }, null, 2)), 64))
        ], 8, Pa),
        e("form", {
          onSubmit: at(b, ["prevent"])
        }, [
          e("div", Na, [
            e("span", Ta, "第 " + o(i.value + 1) + " 步 / 共 5 步", 1),
            e("h2", Oa, o(m.value.title), 1),
            e("p", Ma, o(m.value.hint), 1)
          ]),
          i.value === 0 ? (l(), a("fieldset", za, [
            e("legend", Fa, o(m.value.question), 1),
            (l(), a(M, null, q([["male", "男性"], ["female", "女性"]], ([j, L]) => e("button", {
              key: j,
              type: "button",
              class: $e(["vb-choice-button", { selected: d.sex === j }]),
              "aria-pressed": d.sex === j,
              onClick: (G) => P(j)
            }, [
              e("span", Ba, o(j === "male" ? "♂" : "♀"), 1),
              e("strong", null, o(L), 1),
              e("span", Va, [
                d.sex === j ? (l(), ce(V, {
                  key: 0,
                  name: "check",
                  size: 14
                })) : k("", !0)
              ])
            ], 10, La)), 64))
          ])) : i.value < 4 ? (l(), a("div", qa, [
            e("label", Ga, o(m.value.question), 1),
            e("div", Ja, [
              oe((l(), a("input", {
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
              }, null, 40, Ha)), [
                [ke, d[m.value.key]]
              ]),
              e("span", null, o(m.value.unit), 1)
            ]),
            z(ja, {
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
            i.value === 1 && String(d.age) === "0" ? (l(), a("label", Wa, [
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
            e("p", Ka, o(m.value.min) + "–" + o(m.value.max) + " " + o(m.value.unit) + " · 可拖动刻度调节", 1)
          ])) : (l(), a("fieldset", Ya, [
            e("legend", Xa, o(m.value.question), 1),
            (l(!0), a(M, null, q(p(In), (j) => (l(), a("button", {
              key: j.key,
              type: "button",
              class: $e(["vb-activity-choice", { selected: d.activity === j.key }]),
              "aria-pressed": d.activity === j.key,
              onClick: (L) => d.activity = j.key
            }, [
              e("span", Za, [
                z(V, {
                  name: j.icon
                }, null, 8, ["name"])
              ]),
              e("span", null, [
                e("strong", null, o(j.label), 1),
                e("small", null, o(j.detail), 1)
              ]),
              e("span", es, [
                d.activity === j.key ? (l(), a("i", ts)) : k("", !0)
              ])
            ], 10, Qa))), 128))
          ])),
          i.value === 4 ? (l(), a("label", ns, [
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
          i.value < 4 ? (l(), a("div", ls, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: f
            }, "跳过此项")
          ])) : k("", !0),
          e("p", as, o(r.value), 1),
          e("div", ss, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: i.value === 0 && !t.profile,
              onClick: C[7] || (C[7] = (j) => i.value > 0 ? i.value-- : _.$emit("close"))
            }, [
              z(V, {
                name: "back",
                size: 17
              }),
              T(o(i.value === 0 && t.profile ? "取消" : "上一步"), 1)
            ], 8, os),
            e("button", is, [
              T(o(i.value === 4 ? "保存我的身体档案" : "下一步"), 1),
              z(V, {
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
        e("p", rs, [
          C[15] || (C[15] = T("已有邮箱账号？ ", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: C[9] || (C[9] = (j) => u("login"))
          }, "登录")
        ]),
        e("p", us, [
          z(V, {
            name: "lock",
            size: 13
          }),
          C[16] || (C[16] = T("游客档案保存在本机；登录后可同步档案与饮食记录", -1))
        ])
      ], 544)
    ]));
  }
}, en = (t) => String(t?.name || "").split(" · ")[0].replace(/（[^）]*）/g, "").trim();
function Mn(t) {
  if (t?.__summary) return t.state || "";
  if (!t?.expanded) return t?.state || "";
  const s = String(t.source?.description || ""), n = [];
  return /\bRAW\b/.test(s) ? n.push("生") : /\bRSTD\b|ROASTED/.test(s) ? n.push("烤熟") : /\bBKD\b/.test(s) ? n.push("烘焙") : /FRIED/.test(s) ? n.push("煎炸") : /\bCKD\b|COOKED|\bBLD\b/.test(s) && n.push("熟"), /\bDRY MIX\b/.test(s) ? n.push("干混合料") : /\bDRIED\b|\bDRY\b/.test(s) && n.push("干制"), /\bCND\b/.test(s) && n.push("罐装"), /\bFRZ\b|FROZEN/.test(s) && n.push("冷冻"), /WO\/?\s*SALT|WITHOUT SALT/.test(s) ? n.push("无盐") : /\bW\/SALT\b|\bSALTED\b/.test(s) && n.push("加盐"), n.length ? n.join(" · ") : "具体品种与配方见数据来源";
}
const Al = [
  { name: "豆腐", match: /豆腐|tofu/i, items: [["usda-16427", "普通豆腐 · 硫酸钙凝固"], ["sr28-16126", "硬豆腐 · 硫酸钙与卤水凝固"], ["sr28-16127", "嫩豆腐 · 硫酸钙与卤水凝固"], ["sr28-16159", "特硬豆腐 · 卤水凝固"], ["sr28-16129", "油炸豆腐"]] },
  { name: "西兰花", match: /西兰花|broccoli/i, items: [["broccoli", "西兰花 · 生"], ["sr28-11091", "西兰花 · 水煮沥干，无盐"]] },
  { name: "胡萝卜", match: /胡萝卜|carrot/i, items: [["carrot", "胡萝卜 · 生"], ["sr28-11125", "胡萝卜 · 水煮沥干，无盐"]] },
  { name: "菠菜", match: /菠菜|spinach/i, items: [["spinach", "菠菜 · 生"], ["sr28-11458", "菠菜 · 水煮沥干，无盐"]] },
  { name: "番茄", match: /番茄|西红柿|tomato/i, items: [["tomato", "红番茄 · 生"], ["sr28-11530", "红番茄 · 熟"]] }
];
function cs(t) {
  return (Al.find((n) => n.items.some(([u]) => u === t?.key) || [n.name, ...n.name === "番茄" ? ["西红柿"] : []].includes(t?.name))?.items || []).filter(([n]) => ue[n]?.source).map(([n, u]) => ({ id: n, label: u }));
}
const vs = Object.fromEntries(Al.flatMap((t) => t.items)), Sl = (t) => vs[t] || "";
function ms(t) {
  return t?.image ? Promise.resolve({
    ...t.imageCredit,
    image: t.image,
    subject: t.name,
    imageCredit: t.imageCredit,
    imageLabel: "食物照片",
    imageNote: t.imageNote
  }) : Promise.resolve(null);
}
function Il(t) {
  const s = U(null), n = U(!1), u = U(!1);
  let d = 0;
  async function i(r = !1) {
    const v = p(typeof t == "function" ? t() : t), c = ++d;
    if (s.value = null, u.value = !1, n.value = !!v && !v.image, !v) {
      n.value = !1;
      return;
    }
    try {
      s.value = await ms(v, { force: r }), u.value = !s.value;
    } catch {
      u.value = !0;
    } finally {
      c === d && (n.value = !1);
    }
  }
  return fe(() => {
    const r = p(typeof t == "function" ? t() : t);
    return [r?.key, r?.image];
  }, () => i(), { immediate: !0 }), { photo: s, loading: n, failed: u, retry: () => i(!0) };
}
function vt(t) {
  const s = typeof t == "string" ? t.trim() : "";
  return !s || /deepseek/i.test(s) ? "维衡 AI" : s;
}
const ps = {
  class: "vb-food-estimate vb-glass",
  "aria-live": "polite"
}, bs = { key: 0 }, fs = { key: 1 }, gs = {
  key: 2,
  role: "status"
}, ys = { key: 3 }, hs = { class: "vb-portion-macros" }, ks = { key: 0 }, ws = {
  key: 4,
  class: "vb-feature-error",
  role: "alert"
}, $s = { class: "vb-estimate-adjust" }, _s = { class: "vb-field" }, Cs = ["disabled"], As = {
  __name: "FoodNutritionEstimate",
  props: { food: Object },
  emits: ["resolved"],
  setup(t, { emit: s }) {
    const n = t, u = s, d = U(!1), i = U(""), r = U(null), v = U("");
    let c = 0;
    function m(b) {
      try {
        const y = JSON.parse(Te.getItem("weiheng.food-estimate." + b?.key) || "null");
        if (y?.estimate)
          return r.value = { ...y, cached: !0 }, v.value = y.recipe || "", u("resolved", r.value), !0;
      } catch {
      }
      const g = vl.estimates?.[b?.key];
      return g ? (r.value = { foodId: b.key, status: "complete", basisGrams: 100, valueType: "ai-estimate", cached: !0, model: g.model, generatedAt: g.generatedAt, estimate: { entryId: b.key, name: b.name, grams: 100, values: g.values, assumption: g.assumption } }, u("resolved", r.value), !0) : !1;
    }
    async function $() {
      const b = ++c, g = n.food?.key;
      d.value = !0, i.value = "", r.value = null, u("resolved", null);
      try {
        const y = await lt("food-estimate", { foodId: g, recipe: v.value.trim() });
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
    const P = (b, g) => Wt(b, g), f = () => Object.values(r.value?.estimate?.values || {}).some((b) => b && typeof b.value != "number" && typeof b.low == "number" && typeof b.high == "number");
    return (b, g) => (l(), a("section", ps, [
      e("h3", null, o(r.value ? "AI 估算参考" : "AI 营养估算"), 1),
      r.value?.estimate ? (l(), a("p", bs, [...g[1] || (g[1] = [
        e("strong", null, "每100克可食部 · AI单值参考，不是数据库值", -1)
      ])])) : (l(), a("p", fs, "只估算缺失的热量、蛋白质、碳水和脂肪；数据库已有的营养数值保持原样。")),
      d.value ? (l(), a("p", gs, "正在估算…")) : k("", !0),
      r.value?.estimate ? (l(), a("div", ys, [
        e("div", hs, [
          (l(!0), a(M, null, q(p(Xe).filter((y) => P(r.value.estimate.values[y.id], y.unit) !== null), (y) => (l(), a("div", {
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
        r.value.cached ? (l(), a("small", ks, "已保存的预估 · " + o(p(vt)(r.value.model || r.value.requestedModel)) + " · " + o(r.value.generatedAt) + " · 基准100克；不在查询时重新调用AI。", 1)) : k("", !0),
        g[2] || (g[2] = e("small", null, "按常见品种与做法给出单一参考值。实际配方、用油和份量会造成误差；维生素和矿物质仍显示未知。", -1))
      ])) : k("", !0),
      i.value ? (l(), a("p", ws, o(i.value), 1)) : k("", !0),
      e("details", $s, [
        e("summary", null, o(r.value ? "按实际做法调整估算" : "补充实际做法（可选）"), 1),
        e("label", _s, [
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
        }, o(d.value ? "估算中…" : i.value ? "重试估算" : r.value ? "按补充内容重新估算" : "生成估算"), 9, Cs)
      ])
    ]));
  }
};
function Ss(t) {
  const s = String(t?.name || ""), n = String(t?.state || ""), u = (d, i) => ({ label: `${d} · 估算${i}克`, grams: i });
  return /米饭/.test(s) && !/生|干/.test(n) ? [u("小碗", 100), u("中碗", 150), u("大碗", 200)] : /鸡蛋/.test(s) && !/粉|液|鸭|鹅/.test(s) ? [u("1个去壳", 50)] : /香蕉/.test(s) ? [u("1根去皮", 100)] : /苹果/.test(s) ? [u("小个去核", 150), u("中个去核", 200)] : /牛奶|酸奶/.test(s) && !/粉|干酪|奶油/.test(s) ? [u("小杯（按重量）", 200), u("一份（按重量）", 250)] : [];
}
const Is = {
  key: 0,
  class: "vb-portion-presets"
}, Es = ["onClick"], El = {
  __name: "PortionPicker",
  props: { food: Object },
  emits: ["choose"],
  setup(t, { emit: s }) {
    const n = t, u = s, d = H(() => Ss(n.food));
    return (i, r) => d.value.length ? (l(), a("div", Is, [
      r[0] || (r[0] = e("span", null, "份量参考", -1)),
      (l(!0), a(M, null, q(d.value, (v) => (l(), a("button", {
        key: v.label,
        class: "vb-button vb-button-quiet",
        type: "button",
        onClick: (c) => u("choose", v.grams)
      }, o(v.label), 9, Es))), 128)),
      r[1] || (r[1] = e("small", null, "界面估重示例，非标准量具；请按实际大小修改克数。杯按重量估计，不将毫升直接换算为克。", -1))
    ])) : k("", !0);
  }
}, xs = ["src", "alt", "loading"], js = {
  key: 1,
  class: "vb-food-photo-placeholder"
}, zn = /* @__PURE__ */ Object.assign({ inheritAttrs: !0 }, {
  __name: "FoodImage",
  props: { food: Object, photo: Object, loading: Boolean, failed: Boolean, label: { type: Boolean, default: !0 }, lazy: { type: Boolean, default: !0 } },
  emits: ["image-error"],
  setup(t, { emit: s }) {
    const n = t, u = s, d = U(!1);
    return fe(() => n.photo?.image, () => d.value = !1), (i, r) => (l(), a("div", {
      class: $e(["vb-food-visual", { "is-unavailable": !t.photo?.image || d.value, "is-loading": t.loading }])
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
      }, null, 40, xs)) : (l(), a("div", js, [
        z(V, {
          name: "bowl",
          size: 35
        }),
        e("strong", null, o(p(Sl)(t.food?.key) || String(t.food?.name || "").split(" · ")[0]), 1),
        e("small", null, o(t.loading ? "正在加载照片…" : "该营养样本暂无单独照片"), 1)
      ])),
      t.label && t.photo?.image && !d.value ? (l(), a("span", {
        key: 2,
        class: $e({ "is-generated": t.photo.imageCredit?.generated, "is-online": t.photo.onlineCandidate })
      }, o(t.photo.imageLabel || "食物照片"), 3)) : k("", !0)
    ], 2));
  }
}), Us = { class: "vb-food-detail-top" }, Ds = { class: "vb-eyebrow" }, Rs = { class: "vb-food-state" }, Ps = { class: "vb-pill" }, Ns = {
  key: 0,
  class: "vb-field"
}, Ts = ["value"], Os = ["value"], Ms = {
  key: 0,
  class: "vb-intake-more"
}, zs = {
  key: 1,
  class: "vb-feature-error"
}, Fs = { class: "vb-portion-controls" }, Ls = ["max"], Bs = ["value"], Vs = { class: "vb-portion-macros" }, qs = { key: 0 }, Gs = { key: 0 }, Js = ["disabled"], Hs = { class: "vb-food-all-nutrients" }, Ws = { class: "vb-nutrient-table" }, Ks = { class: "vb-nutrient-table-head" }, Ys = { key: 0 }, Xs = ["href"], Qs = { key: 1 }, Zs = { key: 2 }, eo = ["href"], to = ["href"], no = {
  __name: "FoodDetailModal",
  props: { foodId: String },
  emits: ["close", "add"],
  setup(t, { emit: s }) {
    const n = t, u = s, d = U(n.foodId), i = U(100), r = U(Re()), v = U("unspecified"), c = U(null);
    fe(() => n.foodId, (ae) => {
      d.value = ae;
    }), fe(d, () => {
      c.value = null;
    });
    const m = H(() => ue[d.value]), $ = U("");
    async function P() {
      const ae = d.value;
      $.value = "";
      try {
        await Ye(ae);
      } catch (F) {
        d.value === ae && ($.value = F.message);
      }
    }
    fe(d, P, { immediate: !0 });
    const f = H(() => cs(ue[n.foodId])), b = H(() => Xe.some((ae) => typeof m.value?.nutrients?.[ae.id] != "number")), g = H(() => m.value?.__summary ? null : Zt(m.value, b.value ? c.value : null)), y = H(() => Ht([{ foodId: m.value.key, grams: Number(i.value), nutritionSnapshot: g.value }]).totals), _ = H(() => !m.value?.__summary && Number(i.value) >= 0.1 && Number(i.value) <= 5e3 && r.value && r.value <= Re()), { photo: C, loading: j, failed: L } = Il(() => m.value), G = H(() => m.value?.imageCredit || C.value?.imageCredit || C.value);
    function J() {
      _.value && u("add", { foodId: m.value.key, grams: Number(i.value), date: r.value, meal: v.value, nutritionSnapshot: g.value });
    }
    return (ae, F) => m.value ? (l(), ce(ot, {
      key: 0,
      title: "食物详情",
      wide: "",
      onClose: F[6] || (F[6] = (K) => ae.$emit("close"))
    }, {
      default: st(() => [
        e("div", Us, [
          e("figure", null, [
            z(zn, {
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
            e("p", Ds, o(m.value.categoryName), 1),
            e("h1", null, o(p(Sl)(m.value.key) || p(en)(m.value)), 1),
            e("p", Rs, o(p(Mn)(m.value)), 1),
            e("span", Ps, o(m.value.source ? "数据库" : c.value ? "AI估算" : "数据不完整"), 1),
            f.value.length ? (l(), a("label", Ns, [
              F[7] || (F[7] = T("选择营养样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": F[0] || (F[0] = (K) => d.value = K),
                "aria-label": "选择营养样本"
              }, [
                f.value.some((K) => K.id === n.foodId) ? k("", !0) : (l(), a("option", {
                  key: 0,
                  value: n.foodId
                }, "当前食物 · " + o(p(ue)[n.foodId]?.source ? "数据库" : "通用估算"), 9, Ts)),
                (l(!0), a(M, null, q(f.value, (K) => (l(), a("option", {
                  key: K.id,
                  value: K.id
                }, o(K.label), 9, Os))), 128))
              ], 512), [
                [ze, d.value]
              ]),
              F[8] || (F[8] = e("small", null, "按实际品种和做法选择，不同样本分别计算。", -1))
            ])) : k("", !0)
          ])
        ]),
        b.value && !m.value.__summary ? (l(), a("details", Ms, [
          F[9] || (F[9] = e("summary", null, "查看估算依据与调整", -1)),
          z(As, {
            food: m.value,
            onResolved: F[1] || (F[1] = (K) => c.value = K)
          }, null, 8, ["food"])
        ])) : k("", !0),
        $.value ? (l(), a("p", zs, [
          T(o($.value) + " ", 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: P
          }, "重试")
        ])) : k("", !0),
        e("form", {
          class: "vb-food-portion-form",
          onSubmit: at(J, ["prevent"])
        }, [
          z(El, {
            food: m.value,
            onChoose: F[2] || (F[2] = (K) => i.value = K)
          }, null, 8, ["food"]),
          e("div", Fs, [
            e("label", null, [
              F[10] || (F[10] = T("可食部重量", -1)),
              oe(e("input", {
                "onUpdate:modelValue": F[3] || (F[3] = (K) => i.value = K),
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                "aria-label": "实际食用克数"
              }, null, 512), [
                [ke, i.value]
              ]),
              F[11] || (F[11] = e("small", null, "克", -1))
            ]),
            e("label", null, [
              F[12] || (F[12] = T("记录日期", -1)),
              oe(e("input", {
                "onUpdate:modelValue": F[4] || (F[4] = (K) => r.value = K),
                type: "date",
                max: p(Re)(),
                required: ""
              }, null, 8, Ls), [
                [ke, r.value]
              ])
            ]),
            e("label", null, [
              F[13] || (F[13] = T("餐次", -1)),
              oe(e("select", {
                "onUpdate:modelValue": F[5] || (F[5] = (K) => v.value = K)
              }, [
                (l(!0), a(M, null, q(p(Lt), ([K, ge]) => (l(), a("option", {
                  key: K,
                  value: K
                }, o(ge), 9, Bs))), 128))
              ], 512), [
                [ze, v.value]
              ])
            ])
          ]),
          e("div", Vs, [
            (l(!0), a(M, null, q(p(Xe), (K) => (l(), a("div", {
              key: K.id
            }, [
              e("span", null, o(K.id === "carbs" ? "碳水" : K.name), 1),
              e("strong", null, [
                T(o(p(Wn)(y.value[K.id])) + " ", 1),
                y.value[K.id].value != null || y.value[K.id].range ? (l(), a("small", qs, o(K.unit), 1)) : k("", !0)
              ]),
              y.value[K.id].range ? (l(), a("small", Gs, "AI估算")) : k("", !0)
            ]))), 128))
          ]),
          e("button", {
            class: "vb-button vb-button-primary",
            type: "submit",
            disabled: !_.value
          }, [
            z(V, {
              name: "plus",
              size: 16
            }),
            F[14] || (F[14] = T("添加记录", -1))
          ], 8, Js),
          F[15] || (F[15] = e("small", { class: "vb-data-note" }, "加入本次选择，实际吃过后保存当天记录。", -1))
        ], 32),
        e("details", Hs, [
          F[20] || (F[20] = e("summary", null, "查看完整营养与依据", -1)),
          F[21] || (F[21] = e("p", null, "每100克可食部；未知值不按0计算。AI单值为参考估算，不是实测值；旧估算范围按上下限中点换算。", -1)),
          e("div", Ws, [
            e("div", Ks, [
              F[16] || (F[16] = e("span", null, "营养指标", -1)),
              F[17] || (F[17] = e("span", null, "每100克数据库值", -1)),
              e("span", null, "本份 " + o(i.value) + " 克", 1)
            ]),
            (l(!0), a(M, null, q(p(Wl), (K) => (l(), a("div", {
              key: K.id
            }, [
              e("span", null, o(K.name), 1),
              e("span", null, o(p(nt)(m.value.nutrients[K.id])) + " " + o(m.value.nutrients[K.id] != null ? K.unit : ""), 1),
              e("span", null, o(p(Wn)(y.value[K.id])) + " " + o(y.value[K.id].value != null || y.value[K.id].range ? K.unit : "") + o(y.value[K.id].range ? " · AI估算" : ""), 1)
            ]))), 128))
          ]),
          e("p", null, "完整样本：" + o(m.value.name), 1),
          m.value.source ? (l(), a("p", Ys, [
            e("a", {
              href: m.value.source.url,
              target: "_blank",
              rel: "noopener"
            }, o(m.value.source.name), 9, Xs),
            T(" · " + o(m.value.source.id) + " · " + o(m.value.source.license), 1),
            F[18] || (F[18] = e("br", null, null, -1)),
            T(o(m.value.source.description), 1)
          ])) : (l(), a("p", Qs, "当前食物无可靠配方成分表；仅显示已保存的AI宏量营养估算，其余未知。")),
          F[22] || (F[22] = e("p", null, "碳水为差减法，维A采用RAE，叶酸采用DFE；不同口径不直接换算。", -1)),
          G.value ? (l(), a("p", Zs, [
            F[19] || (F[19] = T("图片：", -1)),
            e("a", {
              href: G.value.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, o(G.value.title), 9, eo),
            T(" / " + o(G.value.author) + " · ", 1),
            e("a", {
              href: G.value.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, o(G.value.license), 9, to),
            T(" · " + o(G.value.modifications), 1)
          ])) : k("", !0)
        ])
      ]),
      _: 1
    })) : k("", !0);
  }
}, lo = { class: "vb-report-heading" }, ao = { class: "vb-small-label" }, so = { class: "vb-pill" }, oo = {
  key: 0,
  class: "vb-data-note"
}, io = { key: 1 }, ro = ["disabled"], uo = {
  key: 2,
  class: "vb-inline-warning"
}, co = {
  key: 3,
  class: "vb-inline-warning"
}, vo = { key: 4 }, mo = {
  key: 5,
  class: "vb-ai-progress vb-report-progress",
  role: "status"
}, po = {
  key: 6,
  class: "vb-report-error",
  role: "alert"
}, bo = ["disabled"], fo = {
  key: 7,
  class: "vb-feature-error"
}, go = {
  key: 0,
  class: "vb-report-estimation",
  "aria-live": "polite"
}, yo = { class: "vb-report-estimation-heading" }, ho = { class: "vb-pill" }, ko = {
  key: 0,
  class: "vb-report-estimation-list"
}, wo = { class: "vb-report-estimation-values" }, $o = {
  key: 1,
  class: "vb-intake-more"
}, _o = { class: "vb-report-comparison" }, Co = { key: 0 }, Ao = { key: 1 }, So = { key: 2 }, Io = { key: 3 }, Eo = { key: 4 }, xo = { key: 5 }, jo = { key: 6 }, Uo = { key: 7 }, Do = {
  key: 9,
  class: "vb-report-content"
}, Ro = { class: "vb-report-summary" }, Po = { class: "vb-inline-warning" }, No = {
  key: 10,
  class: "vb-intake-more"
}, To = { class: "vb-report-meta" }, Oo = { key: 0 }, Mo = {
  __name: "AiReportModal",
  props: { report: Object, record: Object, stale: Boolean, error: String, date: String },
  emits: ["close", "retry", "record"],
  setup(t) {
    const s = t, n = H(() => s.report?.calculation?.targets || dl(s.report?.snapshot?.profile)), u = H(() => {
      const f = s.report?.snapshot, b = s.report?.calculation?.estimation?.foods || [];
      if (!f || !b.length) return f?.intake;
      const g = xn(f.entries || [], b, { model: s.report?.model, generatedAt: s.report?.generatedAt });
      return Ht(g);
    }), d = [
      ["overview", "摄入概况"],
      ["targetComparison", "与目标的关系"],
      ["foodMix", "食物搭配"],
      ["attention", "值得关注"],
      ["suggestions", "下一餐可以这样调整"]
    ], i = (f) => f ? new Date(f).toLocaleString("zh-CN", { hour12: !1 }) : "", r = H(() => (s.report?.snapshot?.entries || []).flatMap((f) => {
      const b = f.referenceConfirmed === !1 ? null : ue[f.foodId], g = Xe.filter((y) => {
        const _ = En(f, b, y.id);
        return typeof _.value != "number" && !_.range;
      }).map((y) => y.id);
      return g.length ? [{ name: f.name, grams: f.grams, missing: g }] : [];
    })), v = H(() => s.report?.calculation?.estimation?.missingFoodCount ?? r.value.length), c = H(() => s.report?.calculation?.estimation?.foods || []), m = (f) => (f > 0 ? "+" : f < 0 ? "−" : "") + nt(Math.abs(f)), $ = (f) => m(Kl(f)), P = (f) => `${Object.values(f?.values || {}).some((g) => g && typeof g.value != "number" && typeof g.low == "number" && typeof g.high == "number") ? "旧估算范围按上下限中点换为单值参考；" : ""}${f?.assumption || ""}`;
    return (f, b) => (l(), ce(ot, {
      title: "AI 营养分析",
      wide: "",
      onClose: b[5] || (b[5] = (g) => f.$emit("close"))
    }, {
      default: st(() => [
        e("div", lo, [
          e("div", null, [
            e("span", ao, o(t.report?.date || t.record?.date || t.date), 1),
            b[6] || (b[6] = e("h3", null, "读懂这一天的饮食", -1))
          ]),
          e("span", so, o(t.report?.status === "complete" ? "分析完成" : t.report?.status === "pending" ? "分析中" : ["failed", "interrupted"].includes(t.report?.status) || t.error ? "未完成" : t.record ? "尚未生成" : "无饮食记录"), 1)
        ]),
        t.record ? (l(), a("p", oo, "饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。")) : k("", !0),
        t.record && !t.report && !t.error ? (l(), a("section", io, [
          b[7] || (b[7] = e("p", null, "分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: b[0] || (b[0] = (g) => f.$emit("retry"))
          }, "开始AI分析", 8, ro)
        ])) : k("", !0),
        t.stale && t.record && t.report?.status === "complete" ? (l(), a("p", uo, [
          b[8] || (b[8] = T("记录已更新，当前结果对应旧记录。", -1)),
          t.report?.status !== "pending" ? (l(), a("button", {
            key: 0,
            class: "vb-text-button",
            onClick: b[1] || (b[1] = (g) => f.$emit("retry"))
          }, "重新分析")) : k("", !0)
        ])) : k("", !0),
        !t.record && t.report ? (l(), a("p", co, "当前没有对应的饮食记录，仍可查看已保存的报告快照。")) : t.record ? k("", !0) : (l(), a("section", vo, [
          b[9] || (b[9] = e("h3", null, "所选日期还没有饮食记录", -1)),
          b[10] || (b[10] = e("p", null, "先保存一餐，再生成这一天的报告。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: b[2] || (b[2] = (g) => f.$emit("record"))
          }, "去记录饮食")
        ])),
        t.report?.status === "pending" ? (l(), a("div", mo, [
          b[12] || (b[12] = e("span", { class: "vb-loading-ring" }, null, -1)),
          e("div", null, [
            b[11] || (b[11] = e("strong", null, "正在分析饮食搭配与营养目标…", -1)),
            e("small", null, o(v.value ? "同时自动估算 " + v.value + " 项食物的缺失指标。" : "程序已计算营养汇总，维衡 AI 正在生成解释与建议。"), 1)
          ])
        ])) : k("", !0),
        t.error || ["failed", "interrupted"].includes(t.report?.status) ? (l(), a("div", po, [
          e("h3", null, o(t.report?.status === "interrupted" ? "AI 分析已中断" : "AI 分析生成失败"), 1),
          e("p", null, o(t.error || t.report.error), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: b[3] || (b[3] = (g) => f.$emit("retry"))
          }, "重新分析", 8, bo)
        ])) : k("", !0),
        t.report?.persistenceFailed ? (l(), a("p", fo, "报告暂时未写入浏览器数据库，请保留此页并检查存储权限。")) : k("", !0),
        t.report?.snapshot ? (l(), a(M, { key: 8 }, [
          b[16] || (b[16] = e("h3", { class: "vb-report-section-title" }, "今日摄入汇总", -1)),
          z(Rn, {
            summary: u.value || t.report.snapshot.intake,
            targets: n.value,
            estimating: t.report.status === "pending",
            details: ""
          }, null, 8, ["summary", "targets", "estimating"]),
          v.value ? (l(), a("section", go, [
            e("div", yo, [
              e("div", null, [
                e("h3", null, o(v.value === 1 ? "有 1 项食物缺少部分营养数据" : `有多项食物缺少部分营养数据（${v.value} 项）`), 1),
                b[13] || (b[13] = e("p", null, "缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。", -1))
              ]),
              e("span", ho, o(t.report?.status === "pending" ? "正在估算" : "AI 参考估算"), 1)
            ]),
            b[14] || (b[14] = e("p", { class: "vb-data-note" }, "缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。", -1)),
            c.value.length ? (l(), a("ul", ko, [
              (l(!0), a(M, null, q(c.value, (g) => (l(), a("li", {
                key: g.entryId
              }, [
                e("div", null, [
                  e("strong", null, o(g.name) + " · " + o(p(nt)(g.grams)) + " 克", 1),
                  e("small", null, o(P(g)), 1)
                ]),
                e("div", wo, [
                  (l(!0), a(M, null, q(p(Xe).filter((y) => p(Wt)(g.values[y.id], y.unit) !== null), (y) => (l(), a("span", {
                    key: y.id
                  }, o(y.id === "carbs" ? "碳水" : y.name) + " " + o(p(nt)(p(Wt)(g.values[y.id], y.unit))) + " " + o(y.unit), 1))), 128))
                ])
              ]))), 128))
            ])) : k("", !0)
          ])) : k("", !0),
          t.report.calculation?.comparison ? (l(), a("details", $o, [
            b[15] || (b[15] = e("summary", null, "查看与需求参考的比较", -1)),
            e("div", _o, [
              (l(!0), a(M, null, q(t.report.calculation.comparison, (g) => (l(), a("div", {
                key: g.id
              }, [
                e("span", null, o(g.id === "carbs" ? "碳水" : g.name), 1),
                g.estimatedRange?.delta ? (l(), a("strong", Co, " AI 估算参考差值：" + o($(g.estimatedRange.delta)) + " " + o(g.unit), 1)) : g.delta !== null ? (l(), a("strong", Ao, o(g.delta > 0 ? "+" : "") + o(p(nt)(g.delta)) + " " + o(g.unit), 1)) : (l(), a("strong", So, o(g.estimatedRange || g.complete && g.target === null ? "缺少个人目标，无法计算差值" : "AI 估算尚未完成"), 1)),
                g.estimatedRange?.delta ? (l(), a("small", Io, "按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。")) : g.estimatedRange && !g.estimatedRange.delta ? (l(), a("small", Eo, "含AI单值估算，暂无适用个人目标。")) : g.delta !== null ? (l(), a("small", xo, "记录合计减去全天目标，记录未必覆盖全天。")) : g.complete && g.target === null ? (l(), a("small", jo, "请完善个人营养档案后再查看与目标的差值。")) : (l(), a("small", Uo, "数据不完整，暂不比较。"))
              ]))), 128))
            ])
          ])) : k("", !0)
        ], 64)) : k("", !0),
        t.report?.result ? (l(), a("div", Do, [
          b[17] || (b[17] = e("span", { class: "vb-small-label" }, "AI 解释与建议", -1)),
          e("p", Ro, o(t.report.result.summary), 1),
          (l(), a(M, null, q(d, ([g, y]) => e("section", { key: g }, [
            t.report.result[g]?.length ? (l(), a(M, { key: 0 }, [
              e("h3", null, o(y), 1),
              e("ul", null, [
                (l(!0), a(M, null, q(t.report.result[g], (_, C) => (l(), a("li", { key: C }, o(_), 1))), 128))
              ])
            ], 64)) : k("", !0)
          ])), 64)),
          e("p", Po, "分析范围：" + o(t.report.result.scope || "仅针对已记录的食物，不能代替身体检测或专业诊疗。"), 1)
        ])) : k("", !0),
        t.report ? (l(), a("details", No, [
          b[18] || (b[18] = e("summary", null, "查看分析信息", -1)),
          e("div", To, [
            e("span", null, "生成时间：" + o(i(t.report.generatedAt) || "尚未生成"), 1),
            t.report.model ? (l(), a("span", Oo, "由 " + o(p(vt)(t.report.model)) + " 生成", 1)) : k("", !0),
            e("span", null, "数据版本：" + o(t.report.dataVersion), 1),
            e("span", null, "食物库：" + o(t.report.snapshot?.intake?.dataVersion), 1),
            e("small", null, o(p(ml)), 1)
          ])
        ])) : k("", !0),
        t.report?.status === "complete" && t.record ? (l(), a("button", {
          key: 11,
          type: "button",
          class: "vb-button vb-button-quiet",
          onClick: b[4] || (b[4] = (g) => f.$emit("retry"))
        }, o(t.stale ? "用最新记录重新分析" : "重新分析这一天"), 1)) : k("", !0)
      ]),
      _: 1
    }));
  }
}, zo = { key: 0 }, Fo = { key: 1 }, Lo = {
  key: 2,
  role: "status"
}, Bo = /* @__PURE__ */ rt({
  __name: "CreditCostHint",
  props: {
    kind: {}
  },
  setup(t) {
    const s = t, n = Sn("openMembership"), u = H(() => Me(s.kind)), d = H(() => Ee.value?.balance === 0);
    return (i, r) => (l(), a("span", {
      class: $e(["vb-credit-hint", { "is-credit-short": u.value || d.value }])
    }, [
      t.kind === "photo" && p(Ee)?.guest && p(Ee).guestPhotos ? (l(), a("span", zo, "游客免费识别剩余 " + o(p(Ee).guestPhotos.remaining) + " / " + o(p(Ee).guestPhotos.limit) + " 次 · 本次消耗 " + o(p(wn)(t.kind)) + " 分", 1)) : (l(), a("span", Fo, "当前积分 " + o(p(Ee)?.balance ?? "—") + " · 本次消耗 " + o(p(wn)(t.kind)), 1)),
      u.value || d.value ? (l(), a("span", Lo, o(d.value ? "当前暂无积分。" : "当前积分不足以完成本次操作。") + o(p(Ee)?.todayClaimable ? "可领取今日免费积分。" : "可查看会员方案。"), 1)) : k("", !0),
      (u.value || d.value) && p(n) ? (l(), a("button", {
        key: 3,
        class: "vb-text-button",
        type: "button",
        onClick: r[0] || (r[0] = //@ts-ignore
        (...v) => p(n) && p(n)(...v))
      }, "前往会员中心")) : k("", !0)
    ], 2));
  }
}), Fn = /* @__PURE__ */ Qe(Bo, [["__scopeId", "data-v-06f41179"]]);
function _n(t) {
  const s = String(t || "");
  return /^(?:好的[，,\s]*)?pdf(?:格式)?[。.!！]?$/i.test(s.trim()) ? "pdf" : /^(?:好的[，,\s]*)?(?:word|docx)(?:格式)?[。.!！]?$/i.test(s.trim()) ? "docx" : !/(生成|导出|下载|保存|制作|整理|做成|转换|转成|给我|发我|用|格式|create|generate|export|download|save|make|convert)/i.test(s) || /^(什么是|如何|怎么|为什么|what\b|how\b|why\b)/i.test(s.trim()) ? null : [["pdf", /pdf/i], ["docx", /word|docx|\.doc\b/i], ["png", /png|长图|图片文档|图片格式|(?:导出|保存).{0,8}图片/i]].map(([u, d]) => ({ format: u, index: s.search(d) })).filter((u) => u.index >= 0).sort((u, d) => u.index - d.index)[0]?.format || null;
}
function Vo(t) {
  const s = String(t || "").trim(), n = /^\s*#{1,6}\s+\S/m.exec(s);
  if (!n || !n.index) return s;
  const u = s.slice(0, n.index), d = u.split(`
`).map((v) => v.trim()).filter((v) => v && !/^[-*_]{3,}$/.test(v)), i = /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i, r = /(身高|体重|年龄|孕期|哺乳|过敏|疾病|营养|能量|热量|kcal|蛋白|用药)/i;
  return i.test(u) && d.every((v) => /(PDF|Word|文件|附件|导出|下载|复制|格式)/i.test(v) && !r.test(v)) ? s.slice(n.index).trim() : s;
}
function mn(t) {
  const s = String(t || "").trim();
  return s.length < 400 && !/^\s*(?:#{1,6}\s|\|)/m.test(s) && /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i.test(s);
}
function qo(t) {
  try {
    const s = new URL(t.trim());
    return ["https:", "http:"].includes(s.protocol) ? s.href : null;
  } catch {
    return null;
  }
}
function Ct(t) {
  const s = [], n = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let u = 0, d;
  for (; d = n.exec(t); ) {
    if (d.index > u && s.push(t.slice(u, d.index)), d[1] !== void 0) {
      const i = qo(d[2]);
      s.push(i ? je("a", { href: i, target: "_blank", rel: "noopener noreferrer" }, d[1]) : d[0]);
    } else d[3] !== void 0 ? s.push(je("strong", null, d[3])) : s.push(je("code", null, d[4]));
    u = n.lastIndex;
  }
  return u < t.length && s.push(t.slice(u)), s;
}
function Qn(t) {
  return t.trim().replace(/^\||\|$/g, "").split("|").map((s) => s.trim());
}
function Zn(t) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(t);
}
function Go(t) {
  const s = String(t || "").replace(/\r\n?/g, `
`).split(`
`), n = [];
  for (let u = 0; u < s.length; ) {
    const d = s[u];
    if (!d.trim()) {
      u++;
      continue;
    }
    const i = d.match(/^\s*(```|~~~)([^`]*)$/);
    if (i) {
      const m = [], $ = i[2].trim().replace(/[^a-z0-9_-]/gi, "").slice(0, 30);
      for (u++; u < s.length && !s[u].trimStart().startsWith(i[1]); ) m.push(s[u++]);
      u < s.length && u++, n.push(je("pre", null, je("code", { class: $ ? `language-${$}` : void 0 }, m.join(`
`))));
      continue;
    }
    const r = d.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
    if (r) {
      n.push(je(`h${r[1].length}`, null, Ct(r[2]))), u++;
      continue;
    }
    if (u + 1 < s.length && d.includes("|") && Zn(s[u + 1])) {
      const m = Qn(d), $ = [];
      for (u += 2; u < s.length && s[u].trim() && s[u].includes("|"); ) $.push(Qn(s[u++]));
      n.push(je("div", { class: "vb-markdown-table-wrap" }, je("table", null, [
        je("thead", null, je("tr", null, m.map((P) => je("th", null, Ct(P))))),
        je("tbody", null, $.map((P) => je("tr", null, m.map((f, b) => je("td", null, Ct(P[b] || ""))))))
      ])));
      continue;
    }
    const v = d.match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
    if (v) {
      const m = !!v[2], $ = [];
      for (; u < s.length; ) {
        const P = s[u].match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
        if (!P || !!P[2] !== m) break;
        $.push(je("li", null, Ct(P[3]))), u++;
      }
      n.push(je(m ? "ol" : "ul", null, $));
      continue;
    }
    const c = [d];
    for (u++; u < s.length && s[u].trim() && !/^\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|```|~~~)/.test(s[u]) && !(u + 1 < s.length && s[u].includes("|") && Zn(s[u + 1])); ) c.push(s[u++]);
    n.push(je("p", null, Ct(c.join(`
`))));
  }
  return n;
}
const Jt = rt({
  name: "SafeMarkdown",
  props: { content: { type: String, default: "" } },
  setup(t) {
    return () => je("div", { class: "vb-safe-markdown" }, Go(t.content));
  }
}), Jo = ["aria-busy"], Ho = {
  class: "vb-chat-export-options",
  "aria-label": "下载计划"
}, Wo = ["href", "download", "title"], Ko = ["disabled", "onClick"], Yo = {
  key: 0,
  role: "status"
}, Xo = {
  key: 1,
  role: "alert"
}, Qo = { key: 2 }, Zo = {
  __name: "ChatMessageExport",
  props: { content: { type: String, required: !0 }, question: { type: String, default: "" }, auto: Boolean },
  emits: ["retry"],
  setup(t, { emit: s }) {
    const n = t, u = s, d = U({}), i = U(""), r = U(""), v = U("");
    let c = 0, m = !1, $ = !1;
    const P = H(() => _n(n.question)), f = H(() => i.value || P.value || "pdf"), b = H(() => ({ pdf: "PDF", docx: "Word", png: "图片" })[f.value]), g = H(() => d.value[f.value]), y = H(() => Vo(n.content));
    function _() {
      for (const L of Object.values(d.value)) setTimeout(() => URL.revokeObjectURL(L.url), 3e4);
      d.value = {};
    }
    async function C(L = f.value) {
      if (r.value || d.value[L]) {
        d.value[L] && (i.value = L);
        return;
      }
      const G = c, J = y.value, ae = n.question;
      i.value = L, r.value = L, v.value = "";
      try {
        if (P.value && mn(J)) throw new Error("尚未生成文档正文，请重新生成。");
        const { createChatExport: F, preparedChatDownload: K } = await import("./chatExport-BCM5BWUu.js");
        if (G !== c) return;
        const ge = await F(L, J, { question: ae });
        if (G !== c) return;
        d.value = { ...d.value, [L]: K(ge) };
      } catch (F) {
        G === c && (v.value = F instanceof Error ? F.message : "文件生成失败，请重试。");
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
    }), (L, G) => P.value ? (l(), a("div", {
      key: 0,
      class: "vb-chat-document",
      "aria-label": "计划正文与下载",
      "aria-busy": !!r.value
    }, [
      z(p(Jt), {
        class: "vb-chat-document-body",
        content: y.value
      }, null, 8, ["content"]),
      e("div", Ho, [
        (l(), a(M, null, q([["pdf", "PDF"], ["docx", "Word"], ["png", "长图"]], ([J, ae]) => (l(), a(M, { key: J }, [
          d.value[J] ? (l(), a("a", {
            key: 0,
            href: d.value[J].url,
            download: d.value[J].filename,
            title: d.value[J].filename
          }, o(J === "png" ? "保存长图" : "下载 " + ae), 9, Wo)) : (l(), a("button", {
            key: 1,
            type: "button",
            disabled: !!r.value,
            onClick: (F) => C(J)
          }, o(r.value === J ? "正在生成…" : "生成 " + ae), 9, Ko))
        ], 64))), 64))
      ]),
      g.value ? (l(), a("small", Yo, o(b.value) + " 文件已生成", 1)) : k("", !0),
      v.value ? (l(), a("div", Xo, [
        e("p", null, o(v.value), 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: G[0] || (G[0] = (J) => p(mn)(y.value) ? u("retry") : C())
        }, o(p(mn)(y.value) ? "重新生成正文" : "重试生成文件"), 1)
      ])) : k("", !0),
      g.value?.pageCount ? (l(), a("small", Qo, "内容较长，" + o(g.value.pageCount) + " 张图片已打包为 ZIP。", 1)) : k("", !0)
    ], 8, Jo)) : k("", !0);
  }
}, ei = /* @__PURE__ */ Qe(Zo, [["__scopeId", "data-v-3fcab6f8"]]);
function ti({ viewport: t, isActive: s = () => !0, onChange: n = () => {
}, threshold: u = 64 }) {
  let d = !0;
  const i = () => s() && t() && t().clientHeight > 0, r = ($) => Math.max(0, $.scrollHeight - $.clientHeight - $.scrollTop);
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
function ni({ viewport: t, content: s, active: n, thread: u, messages: d }) {
  const i = U(!1), r = ti({ viewport: () => t.value, isActive: () => n.value, onChange: (y) => i.value = y });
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
    P?.disconnect(), t.value && P?.observe(t.value), s.value && P?.observe(s.value), f();
  }
  const g = () => f();
  return fe(d, () => f(), { deep: !0, flush: "post" }), fe([u, n], () => f(!0), { flush: "post" }), fe([t, s], b, { flush: "post" }), Ge(() => {
    v = !0, typeof ResizeObserver < "u" && (P = new ResizeObserver(g)), b(), window.addEventListener("resize", g), f(!0);
  }), Be(() => {
    v = !1, P?.disconnect(), $ !== void 0 && cancelAnimationFrame($), window.removeEventListener("resize", g);
  }), { showJump: i, onScroll: r.onScroll, onContentLoad: g, jumpToLatest: () => f(!0) };
}
function li({ root: t, header: s, composer: n, onResize: u = () => {
} }) {
  let d, i, r = !1, v = -1, c = -1;
  function m() {
    if (i = void 0, !r || !t.value) return;
    const f = Math.ceil(s.value?.getBoundingClientRect().height || 0), b = Math.ceil(n.value?.getBoundingClientRect().height || 0);
    !f || !b || f === v && b === c || (v = f, c = b, t.value.style.setProperty("--vb-chat-header-height", f + "px"), t.value.style.setProperty("--vb-chat-composer-height", b + "px"), u());
  }
  function $() {
    r && i === void 0 && (i = requestAnimationFrame(m));
  }
  function P() {
    d?.disconnect();
    for (const f of [s.value, n.value]) f && d?.observe(f);
    $();
  }
  fe([t, s, n], P, { flush: "post" }), Ge(() => {
    r = !0, typeof ResizeObserver < "u" && (d = new ResizeObserver($)), P(), window.addEventListener("resize", $, { passive: !0 });
  }), Be(() => {
    r = !1, d?.disconnect(), window.removeEventListener("resize", $), i !== void 0 && cancelAnimationFrame(i);
  });
}
function ai(t, s, n) {
  return t.push({ id: s, role: "assistant", content: "", status: "sending", createdAt: n }), t[t.length - 1];
}
function el(t, s = {}, n = []) {
  const u = new Set(n), d = {};
  for (const i of new Set((t.threads || []).map((r) => r.date))) {
    const r = (t.threads || []).filter(($) => $.date === i).sort(($, P) => String(P.createdAt || "").localeCompare(String($.createdAt || ""))), v = r.find(($) => $.id === s[i]), c = r.find(($) => $.id === t.activeByDate?.[i]), m = v && (v.messages?.length || u.has(v.id)) ? v : c?.messages?.length ? c : r.find(($) => $.messages?.length) || v || c || r[0];
    m && (d[i] = m.id);
  }
  return d;
}
const si = 24e3, tl = 220;
function oi(t, s) {
  const n = Date.parse(t || s || "");
  return Number.isFinite(n) ? n : 0;
}
function nl(t) {
  const s = String(t || "").trim();
  return s.length > tl ? `${s.slice(0, tl)}…` : s;
}
function ii(t, s, n = !0) {
  if (!n || !Array.isArray(t)) return "";
  const u = [];
  for (const r of t) {
    if (!r || r.id === s || !Array.isArray(r.messages)) continue;
    const v = r.messages;
    for (let c = 0; c < v.length - 1; c++) {
      const m = v[c], $ = v[c + 1];
      if (m?.role !== "user" || $?.role !== "assistant" || m.status !== "complete" || $.status !== "complete" || m.attachments?.length || $.attachments?.length) continue;
      const P = nl(m.content), f = nl($.content);
      !P || !f || (u.push({
        date: typeof r.date == "string" ? r.date : "",
        time: oi(m.createdAt, r.createdAt),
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
function ri(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || jt(t)) return null;
  const s = (i) => i == null || i === "" ? void 0 : Number(i), n = s(t.age), u = s(t.height), d = s(t.weight);
  return {
    sex: t.sex || "",
    ...n !== void 0 ? { age: n } : {},
    ...u !== void 0 ? { height: u } : {},
    ...d !== void 0 ? { weight: d } : {},
    activity: t.activity,
    ...s(t.ageMonths) !== void 0 ? { ageMonths: s(t.ageMonths) } : {},
    ...t.physiologicalStage ? { physiologicalStage: t.physiologicalStage } : {}
  };
}
const ui = 3, di = 24e3, ll = 6e4, ci = 8e5, vi = 6, mi = ".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt,.md,.csv,.json,.log";
function xl(t) {
  const s = String(t.name || "").split(".").pop().toLowerCase(), n = ["jpg", "jpeg", "png", "webp"].includes(s) ? "image" : ["pdf", "docx", "txt", "md", "csv", "json", "log"].includes(s) ? "document" : null;
  if (!n) throw new Error("支持 JPG、PNG、WebP、PDF、DOCX、TXT、MD、CSV 和 JSON 文件。");
  if (!t.size) throw new Error("这个文件是空的，请重新选择。");
  if (t.size > (n === "image" ? 8 : 10) * 1024 * 1024)
    throw new Error(n === "image" ? "单张照片不能超过 8 MB。" : "单个文件不能超过 10 MB。");
  return n;
}
function pi(t) {
  const s = String(t).replace(/\u0000/g, "").trim();
  if (!s) throw new Error("没有读取到文字。扫描版 PDF 请改为上传页面截图。");
  if (s.length > di) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
  return s;
}
let At;
function bi() {
  return At || (At = new Promise((t, s) => {
    if (!globalThis.indexedDB) {
      s(new Error("浏览器无法保存聊天附件，请检查隐私设置。"));
      return;
    }
    const n = indexedDB.open(aa("weiheng.chat-attachments.v1"), 1);
    n.onupgradeneeded = () => n.result.createObjectStore("attachments", { keyPath: "id" }), n.onsuccess = () => {
      const u = n.result;
      u.onversionchange = () => {
        u.close(), At = void 0;
      }, t(u);
    }, n.onerror = n.onblocked = () => s(new Error("无法打开聊天附件存储，请检查浏览器隐私设置。"));
  }).catch((t) => {
    throw At = void 0, t;
  })), At;
}
async function Xt(t, s) {
  const n = await bi();
  if (t === "readwrite" && ht()) throw new Error("正在重置本地数据，已停止保存附件。");
  return new Promise((u, d) => {
    const i = n.transaction("attachments", t), r = s(i.objectStore("attachments"));
    i.oncomplete = () => u(r.result), i.onerror = i.onabort = () => d(new Error("聊天附件保存失败，可能本地存储空间不足。"));
  });
}
const fi = (t) => Xt("readwrite", (s) => s.put(t));
async function pn(t) {
  const s = await Xt("readonly", (u) => u.get(t));
  if (s) return s;
  const n = await pa("chat-image", t);
  if (n)
    return await Xt("readwrite", (u) => u.put(n)), n;
}
async function Mt(t) {
  const s = await Xt("readwrite", (n) => n.delete(t));
  return await ma("chat-image", t), s;
}
function gi(t) {
  return new Promise((s, n) => {
    const u = new FileReader();
    u.onload = () => s(String(u.result)), u.onerror = () => n(new Error("照片读取失败，请重新选择。")), u.readAsDataURL(t);
  });
}
async function yi(t) {
  const s = await createImageBitmap(t).catch(() => {
    throw new Error("照片无法读取，请换用 JPG、PNG 或 WebP。");
  });
  try {
    if (s.width * s.height > 4e7) throw new Error("照片分辨率过大，请缩小后上传。");
    const n = document.createElement("canvas"), u = Math.min(1, 1600 / Math.max(s.width, s.height));
    n.width = Math.max(1, Math.round(s.width * u)), n.height = Math.max(1, Math.round(s.height * u));
    const d = n.getContext("2d");
    if (!d) throw new Error("浏览器暂不支持照片处理。");
    d.fillStyle = "#fff", d.fillRect(0, 0, n.width, n.height), d.drawImage(s, 0, 0, n.width, n.height);
    for (const i of [0.85, 0.68, 0.5]) {
      const r = await new Promise((c, m) => n.toBlob(($) => $ ? c($) : m(new Error("照片压缩失败。")), "image/jpeg", i)), v = await gi(r);
      if (v.length <= ci) return v;
    }
    throw new Error("照片压缩后仍然过大，请裁剪后重试。");
  } finally {
    s.close();
  }
}
async function hi(t) {
  const s = await import("./pdf-jk_a9_-5.js");
  s.GlobalWorkerOptions.workerSrc = "/content-dist/pdf.worker.min.js";
  const n = s.getDocument({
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
async function ki(t) {
  const { unzipSync: s, strFromU8: n } = await import("./browser-CJhYS1h6.js"), u = s(new Uint8Array(await t.arrayBuffer()), {
    filter: (i) => i.name === "word/document.xml" && i.originalSize <= 4 * 1024 * 1024
  });
  if (!u["word/document.xml"]) throw new Error("Word 文件无效或内容过大，请另存为 DOCX 或 TXT 后重试。");
  const d = new DOMParser().parseFromString(n(u["word/document.xml"]), "application/xml");
  if (d.querySelector("parsererror")) throw new Error("Word 文件内容无法读取。");
  return Array.from(d.getElementsByTagNameNS("*", "p")).map((i) => Array.from(i.getElementsByTagNameNS("*", "*")).map((r) => r.localName === "t" ? r.textContent || "" : r.localName === "tab" ? "	" : r.localName === "br" ? `
` : "").join("")).join(`
`);
}
async function wi(t, s) {
  const n = xl(t), u = { id: s, kind: n, name: t.name.slice(0, 180), size: t.size, mimeType: t.type };
  if (n === "image") return { ...u, mimeType: "image/jpeg", dataUrl: await yi(t) };
  const d = t.name.split(".").pop()?.toLowerCase();
  let i;
  try {
    if (d === "pdf") i = await hi(t);
    else if (d === "docx") i = await ki(t);
    else {
      const r = new Uint8Array(await t.arrayBuffer());
      i = new TextDecoder().decode(r), i.includes("�") && (i = new TextDecoder("gb18030").decode(r));
    }
  } catch (r) {
    throw new Error(r instanceof Error && /[\u4e00-\u9fff]/.test(r.message) ? r.message : "文件无法读取，请确认文件完整，或另存为 TXT 后重试。");
  }
  return { ...u, text: pi(i) };
}
const $i = { class: "vb-simple-actions" }, _i = { class: "vb-simple-date" }, Ci = ["max", "disabled"], Ai = { class: "vb-simple-options" }, Si = { "aria-label": "对话选项" }, Ii = { class: "vb-simple-options-panel" }, Ei = {
  key: 0,
  class: "vb-simple-history"
}, xi = ["value", "disabled"], ji = ["value"], Ui = ["value"], Di = { class: "vb-memory-toggle" }, Ri = ["disabled"], Pi = { class: "vb-simple-starters" }, Ni = ["onClick"], Ti = { class: "vb-simple-context" }, Oi = {
  key: 0,
  class: "vb-simple-avatar",
  "aria-label": "维衡 AI"
}, Mi = { class: "vb-simple-message-body" }, zi = {
  key: 0,
  class: "vb-chat-sent-attachments"
}, Fi = ["aria-label", "onClick"], Li = ["src", "alt"], Bi = {
  key: 1,
  class: "vb-simple-loading"
}, Vi = {
  key: 2,
  class: "vb-simple-text"
}, qi = {
  class: "vb-simple-error",
  role: "alert"
}, Gi = ["disabled", "onClick"], Ji = {
  key: 4,
  class: "vb-simple-text"
}, Hi = {
  key: 7,
  class: "vb-chat-search-status",
  role: "status"
}, Wi = {
  key: 8,
  class: "vb-chat-search-warning"
}, Ki = {
  key: 9,
  class: "vb-chat-sources"
}, Yi = ["href"], Xi = {
  key: 10,
  class: "vb-chat-sources"
}, Qi = ["href"], Zi = { key: 0 }, er = {
  key: 11,
  class: "vb-simple-message-meta"
}, tr = { class: "vb-simple-composer-inner" }, nr = {
  key: 0,
  class: "vb-simple-tools"
}, lr = { class: "vb-simple-quick" }, ar = { class: "vb-simple-quick-panel" }, sr = ["onClick"], or = {
  key: 0,
  class: "vb-simple-status",
  role: "status"
}, ir = ["accept"], rr = {
  key: 0,
  class: "vb-chat-draft-attachments",
  "aria-label": "待发送附件"
}, ur = ["disabled", "aria-label", "onClick"], dr = ["src", "alt"], cr = {
  key: 0,
  role: "status"
}, vr = {
  key: 1,
  role: "alert"
}, mr = { key: 2 }, pr = ["aria-label", "onClick"], br = { class: "vb-simple-editor-bottom" }, fr = { class: "vb-chat-input-tools" }, gr = {
  class: "vb-chat-search-toggle",
  title: "开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。"
}, yr = ["disabled"], hr = {
  key: 1,
  class: "vb-simple-notice",
  role: "alert"
}, kr = ["role"], wr = { class: "vb-simple-footnote" }, $r = { class: "vb-simple-privacy" }, _r = { class: "vb-reset-actions" }, Cr = ["src", "alt"], Ar = {
  key: 1,
  class: "vb-chat-text-preview"
}, Sr = { class: "vb-data-note" }, al = "weiheng.ai-diet-chat.v1", Ir = /* @__PURE__ */ rt({
  __name: "AiDietAssistantPage",
  props: {
    active: { type: Boolean, default: !0 },
    records: { default: () => [] },
    targets: { default: null },
    profile: { default: null },
    initialDate: { default: "" }
  },
  setup(t) {
    const s = t, n = [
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
    const v = r(), c = U(v.threads), m = U(el(v, v.activeByDate)), $ = /* @__PURE__ */ new Set(), P = U(v.memoryEnabled), f = U(v.webSearchEnabled), b = U(Re());
    fe(() => s.initialDate, (R) => {
      R && Ke(R) && R <= Re() && (b.value = R);
    });
    const g = U(""), y = U(null), _ = U([]), C = U({}), j = U(null), L = H(() => _.value.some((R) => R.status === "ready"));
    let G = 0;
    const J = U(""), ae = U(""), F = U(!1), K = U(null), ge = U(null), ve = U(null), me = U(null), Z = U(null), he = H(() => c.value.some((R) => R.messages.some((x) => x.status === "sending"))), pe = H(() => s.records.find((R) => R.date === b.value)), Ae = H(() => pe.value?.entries || []), xe = H(() => ({
      energy: typeof s.targets?.tdee == "number" ? s.targets.tdee : null,
      protein: s.targets?.macros?.find((R) => R.id === "protein")?.grams ?? null,
      carbs: s.targets?.macros?.find((R) => R.id === "carbs")?.grams ?? null,
      fat: s.targets?.macros?.find((R) => R.id === "fat")?.grams ?? null
    })), Ie = H(() => c.value.find((R) => R.id === m.value[b.value])), X = H(() => Ie.value?.messages || []), { showJump: S, onScroll: w, onContentLoad: h, jumpToLatest: N } = ni({ viewport: me, content: Z, active: H(() => s.active), thread: H(() => Ie.value?.id), messages: X });
    li({ root: K, header: ge, composer: ve, onResize: h });
    const D = H(() => c.value.filter((R) => R.messages.length).sort((R, x) => x.createdAt.localeCompare(R.createdAt)));
    function le(R) {
      const x = R.target.value, A = c.value.find((W) => W.id === x);
      A && (b.value = A.date, m.value[A.date] = A.id);
    }
    function se(R) {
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
      ae.value = "";
      for (const A of R) {
        if (x !== G) break;
        if (_.value.length >= ui) {
          ae.value = "每条消息最多添加 3 个附件。";
          break;
        }
        let W;
        try {
          W = xl(A);
        } catch (ee) {
          ae.value = ee instanceof Error ? ee.message : "这个文件暂不支持。";
          continue;
        }
        const ie = u();
        _.value.push({ id: ie, kind: W, name: A.name.slice(0, 180), size: A.size, mimeType: A.type, status: "reading" });
        try {
          const ee = await wi(A, ie);
          if (!_.value.some((Ue) => Ue.id === ie)) continue;
          if (_.value.reduce((Ue, Pe) => Ue + (Pe.value?.text?.length || 0), ee.text?.length || 0) > ll) throw new Error("本条消息的附件文字总量不能超过 60,000 字。");
          await fi(ee);
          const _e = _.value.find((Ue) => Ue.id === ie);
          if (!_e) {
            await Mt(ie);
            continue;
          }
          C.value[ie] = ee, _e.value = ee, _e.status = "ready";
        } catch (ee) {
          const de = _.value.find((_e) => _e.id === ie);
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
        ae.value = "本地附件未能移除，请检查存储设置。";
      });
    }
    function ut() {
      const R = _.value.flatMap((A) => A.status === "ready" && A.value ? [A.value] : []), x = new Set(R.map((A) => A.id));
      return _.value = _.value.filter((A) => !x.has(A.id)), R;
    }
    async function Se(R) {
      try {
        const x = C.value[R.id] || await pn(R.id);
        if (!x) throw new Error("附件已不在本地存储中，请重新添加。");
        j.value = x;
      } catch (x) {
        ae.value = x instanceof Error ? x.message : "无法预览附件。";
      }
    }
    const kt = U(0), Ut = () => {
      kt.value++;
    };
    window.addEventListener("weiheng-media-synced", Ut), Be(() => window.removeEventListener("weiheng-media-synced", Ut)), fe(() => [X.value.flatMap((R) => R.attachments || []).map((R) => R.id).join(","), kt.value], async () => {
      for (const R of X.value.flatMap((x) => x.attachments || []))
        if (!C.value[R.id])
          try {
            const x = await pn(R.id);
            x && (C.value[R.id] = x);
          } catch {
          }
    }, { immediate: !0 });
    function mt(R) {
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
      A ? m.value[R] = A.id : mt(R);
    }
    Ze(b.value), fe(b, (R) => {
      if (!Ke(R) || R > Re()) {
        b.value = Re();
        return;
      }
      Ze(R), ae.value = "";
    });
    let wt = !1, pt = !1;
    function bt() {
      if (he.value) {
        pt = !0;
        return;
      }
      pt = !1, wt = !0;
      const R = r();
      c.value = R.threads, m.value = el(R, m.value, [...$]), P.value = R.memoryEnabled, f.value = R.webSearchEnabled, Ze(b.value), qe(() => {
        wt = !1;
      });
    }
    window.addEventListener("weiheng-chat-synced", bt), Be(() => window.removeEventListener("weiheng-chat-synced", bt));
    let Je;
    function He() {
      if (Je && clearTimeout(Je), Je = void 0, !ht())
        try {
          Te.setItem(al, JSON.stringify({ threads: c.value, activeByDate: m.value, memoryEnabled: P.value, webSearchEnabled: f.value })), J.value = "";
        } catch {
          J.value = "浏览器未能保存对话记录；请检查本地存储空间或隐私设置。";
        }
    }
    function nn() {
      wt || (Je && clearTimeout(Je), Je = setTimeout(He, 160));
    }
    fe([c, m, P, f], nn, { deep: !0 });
    function ft() {
      He();
    }
    typeof window < "u" && (window.addEventListener("pagehide", ft), window.addEventListener("weiheng-chat-flush", ft)), Be(() => {
      He(), typeof window < "u" && (window.removeEventListener("pagehide", ft), window.removeEventListener("weiheng-chat-flush", ft));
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
      const A = R.slice(0, x).filter((_e) => _e.status === "complete"), W = [];
      for (const { role: _e, content: Ue, attachments: Pe } of A) {
        const We = { role: _e, content: Ue.slice(0, 1200), attachments: Pe };
        _e === "user" ? W.at(-1)?.role === "user" ? W[W.length - 1] = We : W.push(We) : W.at(-1)?.role === "user" && W.push(We);
      }
      for (; W[0]?.role !== "user"; ) W.shift();
      const ie = W.slice(-11);
      for (; ie.reduce((_e, Ue) => _e + Ue.content.length, 0) > 9e3; ) ie.splice(0, 2);
      let ee = 0, de = 0;
      for (let _e = ie.length - 1; _e >= 0; _e--) {
        const Ue = ie[_e], Pe = [];
        let We = !1;
        for (const Tt of Ue.attachments || []) {
          const et = C.value[Tt.id] || await pn(Tt.id);
          if (!et) {
            if (_e === ie.length - 1) throw new Error("找不到这条问题的本地附件，请重新添加后发送。");
            We = !0;
            continue;
          }
          if (ee + (et.text?.length || 0) > ll || et.kind === "image" && de >= vi) {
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
      let ee, de, _e = f.value;
      if (x) {
        de = ie.messages.findIndex((Ve) => Ve.id === x && Ve.role === "assistant");
        const Le = ie.messages[de - 1];
        if (de < 1 || Le?.role !== "user")
          return ae.value = "找不到这条问题对应的对话，请开始新对话后重试。", !1;
        _e = Le.webSearch !== !1, ee = ie.messages[de], ee.status = "sending", ee.error = void 0, ee.content = "", ee.webSearchWarning = void 0, ee.webSources = void 0, ee.localSources = void 0, ee.webSearchStatus = _e ? "正在联网搜索…" : "正在回复…";
      } else {
        for (const Le of A)
          Le.kind === "image" && ba("chat-image", Le).catch(() => {
          });
        ie.messages.push({ id: u(), role: "user", content: W, attachments: A.length ? A.map(re) : void 0, webSearch: _e, status: "complete", createdAt: (/* @__PURE__ */ new Date()).toISOString() }), ee = ai(ie.messages, u(), (/* @__PURE__ */ new Date()).toISOString()), ee.webSearchStatus = _e ? "正在联网搜索…" : "正在回复…", ie.messages.length > 120 && Dt(ie.messages.splice(0, ie.messages.length - 120)), de = ie.messages.length - 1;
      }
      N(), He(), ae.value = "";
      const Ue = new AbortController(), Pe = { controller: Ue, assistantMessage: ee };
      Oe = Pe;
      const We = b.value, Tt = $t(), et = xe.value, Ml = ri(s.profile), zl = ii(c.value, ie.id, P.value);
      try {
        const Le = await Y(ie.messages, de);
        if (Oe !== Pe) return !1;
        if (Le.at(-1)?.role !== "user") throw new Error("对话状态不完整，请点击重试或开始新对话。");
        const Ve = await _l("chat", {
          date: We,
          messages: Le,
          entries: Tt,
          targets: et,
          profile: Ml,
          memory: zl,
          webSearch: _e
        }, (Ne) => {
          Oe === Pe && (Ne.type === "status" ? ee.webSearchStatus = Ne.message : Ne.type === "delta" ? ee.content += Ne.text : Ne.type === "done" && (typeof Ne.content == "string" && (ee.content = Ne.content), ee.model = Ne.model, ee.context = Ne.contextSummary, ee.createdAt = Ne.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ee.webSources = d(Ne.webSources), ee.localSources = i(Ne.localSources), ee.webSearchWarning = Ne.webSearchWarning, ee.webSearchStatus = ""));
        }, Ue.signal);
        if (Oe !== Pe) return !1;
        if (!ee.content.trim() || typeof Ve.model != "string")
          throw new Error("AI 返回的数据格式不正确，请重试。");
        return ee.model = Ve.model, ee.context = Ve.contextSummary, ee.createdAt = Ve.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ee.webSources = d(Ve.webSources), ee.localSources = i(Ve.localSources), ee.webSearchWarning = Ve.webSearchWarning, ee.webSearchStatus = "", ee.status = "complete", He(), ia(), !0;
      } catch (Le) {
        return Oe !== Pe || (ee.status = "failed", ee.error = Le instanceof Error ? Le.message : "AI 暂时无法回复，请重试。", ee.webSearchStatus = "", He()), !1;
      } finally {
        Oe === Pe && (Oe = void 0), pt && !he.value && bt();
      }
    }
    function te() {
      if (Me("chat")) return;
      const R = g.value.trim();
      if (!R && !L.value || R.length > 1200) return;
      const x = ut();
      g.value = "", O(R, void 0, x);
    }
    function Fe(R) {
      g.value = R, qe(() => document.getElementById("vb-diet-chat-input")?.focus());
    }
    function ln(R) {
      R.key === "Enter" && !R.shiftKey && !R.isComposing && (R.preventDefault(), te());
    }
    function Gn(R) {
      const x = X.value.findIndex((W) => W.id === R), A = X.value[x - 1];
      x > 0 && A?.role === "user" && O(A.content, R);
    }
    function Tl() {
      G++, $.add(mt(b.value).id);
      for (const R of _.value) be(R.id);
      ae.value = "";
    }
    function Ol() {
      F.value = !1;
      const R = c.value.flatMap((x) => x.messages.flatMap((A) => A.attachments || []));
      for (const x of R)
        delete C.value[x.id], Mt(x.id).catch(() => {
          J.value = "部分本地附件未能清除，请检查浏览器存储设置。";
        });
      oa(), c.value = [], m.value = {}, J.value = "", Ze(b.value), ae.value = "当前空间的聊天记录已清除。";
    }
    return (R, x) => (l(), a("section", {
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
        e("div", $i, [
          e("label", _i, [
            z(V, {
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
            }, null, 8, Ci), [
              [ke, b.value]
            ])
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-new",
            onClick: Tl
          }, [
            z(V, {
              name: "plus",
              size: 16
            }),
            x[14] || (x[14] = T("新对话", -1))
          ]),
          e("details", Ai, [
            e("summary", Si, [
              x[15] || (x[15] = T("更多", -1)),
              z(V, {
                name: "chevron",
                size: 14
              })
            ]),
            e("div", Ii, [
              D.value.length ? (l(), a("label", Ei, [
                x[16] || (x[16] = T(" 历史对话 ", -1)),
                e("select", {
                  value: Ie.value?.id,
                  disabled: he.value,
                  "aria-label": "切换历史对话",
                  onChange: le
                }, [
                  X.value.length ? k("", !0) : (l(), a("option", {
                    key: 0,
                    value: Ie.value?.id
                  }, "当前新对话", 8, ji)),
                  (l(!0), a(M, null, q(D.value, (A) => (l(), a("option", {
                    key: A.id,
                    value: A.id
                  }, o(A.date) + " · " + o(Pt(A.createdAt)) + " · " + o(A.messages.length) + " 条消息", 9, Ui))), 128))
                ], 40, xi)
              ])) : k("", !0),
              e("label", Di, [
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
                onClick: x[2] || (x[2] = (A) => F.value = !0)
              }, "清除本地记录", 8, Ri)
            ])
          ])
        ])
      ], 512),
      e("div", {
        ref_key: "conversation",
        ref: me,
        class: $e(["vb-simple-scroll", { "is-empty": !X.value.length }]),
        onScrollPassive: x[3] || (x[3] = //@ts-ignore
        (...A) => p(w) && p(w)(...A)),
        onLoadCapture: x[4] || (x[4] = //@ts-ignore
        (...A) => p(h) && p(h)(...A)),
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text"
      }, [
        X.value.length ? (l(), a("div", {
          key: 1,
          ref_key: "conversationContent",
          ref: Z,
          class: "vb-simple-thread"
        }, [
          (l(!0), a(M, null, q(X.value, (A) => (l(), a("article", {
            key: A.id,
            class: $e(["vb-simple-message", [`is-${A.role}`, `is-${A.status}`]])
          }, [
            A.role === "assistant" ? (l(), a("span", Oi, [
              z(V, {
                name: "sparkles",
                size: 18
              })
            ])) : k("", !0),
            e("div", Mi, [
              A.attachments?.length ? (l(), a("div", zi, [
                (l(!0), a(M, null, q(A.attachments, (W) => (l(), a("button", {
                  key: W.id,
                  type: "button",
                  class: "vb-chat-file",
                  "aria-label": "查看附件：" + W.name,
                  onClick: (ie) => Se(W)
                }, [
                  W.kind === "image" && C.value[W.id]?.dataUrl ? (l(), a("img", {
                    key: 0,
                    src: C.value[W.id].dataUrl,
                    alt: W.name
                  }, null, 8, Li)) : (l(), ce(V, {
                    key: 1,
                    name: W.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, o(W.name), 1),
                    e("small", null, o(W.kind === "image" ? "照片" : "文件文字") + " · " + o(ye(W.size)), 1)
                  ])
                ], 8, Fi))), 128))
              ])) : k("", !0),
              A.status === "sending" && !A.content ? (l(), a("div", Bi, [
                x[22] || (x[22] = e("span", { class: "vb-loading-ring" }, null, -1)),
                e("span", null, o(A.webSearchStatus || "正在回复…"), 1)
              ])) : A.status === "sending" ? (l(), a("div", Vi, [
                z(p(Jt), {
                  content: A.content
                }, null, 8, ["content"]),
                x[23] || (x[23] = e("span", {
                  class: "vb-chat-stream-cursor",
                  "aria-label": "正在生成"
                }, "▍", -1))
              ])) : A.status === "failed" ? (l(), a(M, { key: 3 }, [
                A.content ? (l(), ce(p(Jt), {
                  key: 0,
                  class: "vb-simple-text",
                  content: A.content
                }, null, 8, ["content"])) : k("", !0),
                e("p", qi, o(A.error || "AI 回复失败。"), 1),
                e("button", {
                  class: "vb-text-button vb-simple-retry",
                  type: "button",
                  disabled: p(Me)("chat"),
                  onClick: (W) => Gn(A.id)
                }, [
                  z(V, {
                    name: "activity",
                    size: 14
                  }),
                  x[24] || (x[24] = T("重试这条问题", -1))
                ], 8, Gi)
              ], 64)) : A.role !== "assistant" ? (l(), a("p", Ji, o(A.content), 1)) : p(_n)(se(A.id)) ? k("", !0) : (l(), ce(p(Jt), {
                key: 5,
                class: "vb-simple-text",
                content: A.content
              }, null, 8, ["content"])),
              A.role === "assistant" && A.status === "complete" && A.content.trim() && p(_n)(se(A.id)) ? (l(), ce(ei, {
                key: 6,
                content: A.content,
                question: se(A.id),
                auto: X.value.at(-1)?.id === A.id,
                onRetry: (W) => Gn(A.id)
              }, null, 8, ["content", "question", "auto", "onRetry"])) : k("", !0),
              A.status === "sending" && A.content && A.webSearchStatus ? (l(), a("small", Hi, o(A.webSearchStatus), 1)) : k("", !0),
              A.role === "assistant" && A.status === "complete" && A.webSearchWarning ? (l(), a("p", Wi, o(A.webSearchWarning), 1)) : k("", !0),
              A.role === "assistant" && A.status === "complete" && A.localSources?.length ? (l(), a("details", Ki, [
                e("summary", null, "本地参考依据 · " + o(A.localSources.length), 1),
                e("ol", null, [
                  (l(!0), a(M, null, q(A.localSources, (W, ie) => (l(), a("li", {
                    key: W.id
                  }, [
                    e("a", {
                      href: W.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + o(ie + 1) + "]", 1),
                      T(" " + o(W.sourceTitle || W.title), 1)
                    ], 8, Yi),
                    e("small", null, o(W.version) + " · " + o(W.kind) + " · " + o(W.title) + "：" + o(W.summary), 1)
                  ]))), 128))
                ])
              ])) : k("", !0),
              A.role === "assistant" && A.status === "complete" && A.webSources?.length ? (l(), a("details", Xi, [
                e("summary", null, "联网来源 · " + o(A.webSources.length), 1),
                e("ol", null, [
                  (l(!0), a(M, null, q(A.webSources, (W, ie) => (l(), a("li", {
                    key: W.url
                  }, [
                    e("a", {
                      href: W.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + o(ie + 1) + "]", 1),
                      T(" " + o(W.title), 1)
                    ], 8, Qi),
                    W.siteName || W.date ? (l(), a("small", Zi, o([W.siteName, W.date].filter(Boolean).join(" · ")), 1)) : k("", !0)
                  ]))), 128))
                ])
              ])) : k("", !0),
              A.status === "complete" ? (l(), a("small", er, [
                T(o(Nt(A.createdAt)), 1),
                A.role === "assistant" ? (l(), a(M, { key: 0 }, [
                  T(" · " + o(p(vt)(A.model)), 1)
                ], 64)) : k("", !0)
              ])) : k("", !0)
            ])
          ], 2))), 128))
        ], 512)) : (l(), a("div", {
          key: 0,
          ref_key: "conversationContent",
          ref: Z,
          class: "vb-simple-welcome"
        }, [
          x[20] || (x[20] = e("h2", null, "今天想聊些什么？", -1)),
          x[21] || (x[21] = e("p", null, "从一个问题开始，或试试下面的提问。", -1)),
          e("div", Pi, [
            (l(), a(M, null, q(n, (A) => e("button", {
              key: A,
              type: "button",
              onClick: (W) => Fe(A)
            }, [
              e("span", null, o(A), 1),
              z(V, {
                name: "arrow",
                size: 16
              })
            ], 8, Ni)), 64))
          ]),
          e("small", Ti, "饮食参考日期：" + o(b.value), 1)
        ], 512))
      ], 34),
      e("footer", {
        ref_key: "chatComposer",
        ref: ve,
        class: "vb-simple-composer"
      }, [
        p(S) ? (l(), a("button", {
          key: 0,
          type: "button",
          class: "vb-chat-jump-bottom",
          "aria-label": "回到最新消息",
          title: "一键到底",
          onClick: x[5] || (x[5] = //@ts-ignore
          (...A) => p(N) && p(N)(...A))
        }, [
          z(V, {
            name: "arrow",
            size: 20
          })
        ])) : k("", !0),
        e("div", tr, [
          X.value.length ? (l(), a("div", nr, [
            e("details", lr, [
              e("summary", null, [
                x[25] || (x[25] = T("快捷提问", -1)),
                z(V, {
                  name: "chevron",
                  size: 12
                })
              ]),
              e("div", ar, [
                (l(), a(M, null, q(n, (A) => e("button", {
                  key: A,
                  type: "button",
                  onClick: (W) => Fe(A)
                }, [
                  T(o(A), 1),
                  z(V, {
                    name: "arrow",
                    size: 14
                  })
                ], 8, sr)), 64))
              ])
            ]),
            he.value ? (l(), a("span", or, "正在回复，发送新消息可打断")) : k("", !0)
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
              accept: p(mi),
              "aria-label": "选择照片或文件",
              onChange: E
            }, null, 40, ir),
            _.value.length ? (l(), a("div", rr, [
              (l(!0), a(M, null, q(_.value, (A) => (l(), a("div", {
                key: A.id,
                class: $e(["vb-chat-file", { "is-failed": A.status === "failed" }])
              }, [
                e("button", {
                  type: "button",
                  class: "vb-chat-file-preview",
                  disabled: A.status !== "ready",
                  "aria-label": "预览附件：" + A.name,
                  onClick: (W) => Se(A)
                }, [
                  A.value?.dataUrl ? (l(), a("img", {
                    key: 0,
                    src: A.value.dataUrl,
                    alt: A.name
                  }, null, 8, dr)) : (l(), ce(V, {
                    key: 1,
                    name: A.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, o(A.name), 1),
                    A.status === "reading" ? (l(), a("small", cr, "正在读取…")) : A.status === "failed" ? (l(), a("small", vr, o(A.error), 1)) : (l(), a("small", mr, o(ye(A.size)) + " · 待发送", 1))
                  ])
                ], 8, ur),
                e("button", {
                  type: "button",
                  class: "vb-chat-file-remove",
                  "aria-label": "移除附件：" + A.name,
                  onClick: (W) => be(A.id)
                }, [
                  z(V, {
                    name: "close",
                    size: 13
                  })
                ], 8, pr)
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
              onKeydown: ln,
              onPaste: I
            }, null, 544), [
              [ke, g.value]
            ]),
            e("div", br, [
              e("div", fr, [
                e("button", {
                  type: "button",
                  class: "vb-chat-attach-button",
                  "aria-label": "添加照片或文件",
                  title: "添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB",
                  onClick: x[7] || (x[7] = (A) => y.value?.click())
                }, [
                  z(V, {
                    name: "paperclip",
                    size: 18
                  }),
                  x[26] || (x[26] = e("span", null, "附件", -1))
                ]),
                e("label", gr, [
                  oe(e("input", {
                    "onUpdate:modelValue": x[8] || (x[8] = (A) => f.value = A),
                    type: "checkbox",
                    "aria-label": "联网搜索"
                  }, null, 512), [
                    [gt, f.value]
                  ]),
                  x[27] || (x[27] = e("span", null, "联网搜索", -1))
                ]),
                z(Fn, { kind: "chat" }),
                x[28] || (x[28] = e("span", null, "Enter 发送 · Shift+Enter 换行", -1))
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-primary vb-simple-send",
                disabled: p(Me)("chat") || !g.value.trim() && !L.value,
                onClick: x[9] || (x[9] = (A) => te())
              }, [
                z(V, {
                  name: "arrow",
                  size: 16
                }),
                T(o(he.value ? "打断并发送" : "发送"), 1)
              ], 8, yr)
            ])
          ], 32),
          p(De) && p(sa) === "error" ? (l(), a("p", hr, "聊天同步暂时失败，本机记录已保留，将自动重试。")) : k("", !0),
          J.value || ae.value ? (l(), a("p", {
            key: 2,
            class: "vb-simple-notice",
            role: J.value ? "alert" : "status"
          }, o(J.value || ae.value), 9, kr)) : k("", !0),
          e("div", wr, [
            e("details", $r, [
              e("summary", null, [
                z(V, {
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
      F.value ? (l(), ce(ot, {
        key: 0,
        title: "确认清空 AI 对话？",
        onClose: x[11] || (x[11] = (A) => F.value = !1)
      }, {
        default: st(() => [
          x[32] || (x[32] = e("p", null, "将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。", -1)),
          e("div", _r, [
            e("button", {
              class: "vb-button vb-button-quiet",
              onClick: x[10] || (x[10] = (A) => F.value = !1)
            }, "取消"),
            e("button", {
              class: "vb-button vb-button-primary",
              onClick: Ol
            }, "确认清空")
          ])
        ]),
        _: 1
      })) : k("", !0),
      j.value ? (l(), ce(ot, {
        key: 1,
        title: j.value.name,
        wide: "",
        onClose: x[12] || (x[12] = (A) => j.value = null)
      }, {
        default: st(() => [
          j.value.kind === "image" ? (l(), a("img", {
            key: 0,
            class: "vb-chat-image-preview",
            src: j.value.dataUrl,
            alt: j.value.name
          }, null, 8, Cr)) : (l(), a("pre", Ar, o(j.value.text), 1)),
          e("p", Sr, o(j.value.kind === "image" ? "照片将压缩后发送。" : "这里只展示提取的文件文字。"), 1)
        ]),
        _: 1
      }, 8, ["title"])) : k("", !0)
    ], 512));
  }
}), Er = /* @__PURE__ */ Qe(Ir, [["__scopeId", "data-v-19f4d36b"]]), xr = {
  key: 0,
  class: "vb-page-title"
}, jr = {
  key: 1,
  class: "vb-date-tabs",
  "aria-label": "选择评估日期"
}, Ur = ["aria-pressed", "onClick"], Dr = { class: "vb-glass vb-review-hero" }, Rr = { class: "vb-icon-badge vb-large-badge" }, Pr = { class: "vb-small-label" }, Nr = { class: "vb-coverage-score" }, Tr = { class: "vb-assessment-grid" }, Or = { class: "vb-glass vb-coverage-card" }, Mr = { class: "vb-section-heading" }, zr = { class: "vb-coverage-list" }, Fr = { class: "vb-food-category-icon" }, Lr = { class: "vb-coverage-name" }, Br = { key: 0 }, Vr = {
  class: "vb-coverage-track",
  "aria-hidden": "true"
}, qr = { class: "vb-inline-note" }, Gr = { class: "vb-glass vb-suggestion-card" }, Jr = ["checked", "onChange"], Hr = {
  key: 3,
  class: "vb-glass vb-empty-review"
}, Wr = { class: "vb-empty-icon" }, Kr = { class: "vb-glass vb-supplement-card" }, Yr = { class: "vb-icon-badge" }, Xr = {
  __name: "AssessmentPage",
  props: /* @__PURE__ */ Jn({ records: Array, habits: Object, flags: Array, embedded: Boolean }, {
    date: { type: String },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ Jn(["navigate", "toggle-habit"], ["update:date"]),
  setup(t) {
    const s = t, n = Fl(t, "date"), u = U(s.records[0]?.date || ""), d = H({
      get: () => n.value ?? u.value,
      set: (b) => {
        n.value === void 0 ? u.value = b : n.value = b;
      }
    });
    fe(() => s.records, (b) => {
      b.some((g) => g.date === u.value) || (u.value = b[0]?.date || "");
    });
    const i = H(() => s.records.find((b) => b.date === d.value)), r = (b) => Number(i.value?.foods?.[b]) || 0, v = H(() => sn.filter((b) => r(b.key) <= 0)), c = H(() => sn.length - v.value.length), m = H(() => Math.max(1, ...yn.map((b) => r(b.key)))), $ = {
      vegetables: ["下一餐，多一种蔬菜", "按季节与口味，换一种颜色或种类。"],
      fruit: ["给日常留一份水果", "方便的时候，选择一种完整水果。"],
      staples: ["把主食也记下来", "完整记录，才能更清楚地回顾一天。"],
      wholegrains: ["让主食多一点变化", "试着用全谷物或杂豆替换部分精制主食。"],
      dairy: ["补充适合自己的奶类选择", "可选择奶类，或核对强化配方的替代品。"],
      protein: ["正餐配一种蛋白质食物", "肉、蛋、奶或豆制品可以按偏好轮换。"],
      fish: ["在后续餐次换一种搭配", "条件允许时，将鱼或水产加入食物轮换。"]
    }, P = H(() => (v.value.length ? v.value.slice(0, 3) : [{ key: "variety" }, { key: "record" }]).map((b) => ({ key: b.key, title: $[b.key]?.[0] || (b.key === "variety" ? "继续保持食物多样性" : "记下今天的新搭配"), detail: $[b.key]?.[1] || "按自己的作息与口味，维持可持续的小习惯。" }))), f = (b) => (s.habits[d.value] || []).includes(b);
    return (b, g) => (l(), a(M, null, [
      t.embedded ? k("", !0) : (l(), a("div", xr, [
        g[4] || (g[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "从记录中，了解自己的日常"),
          e("h1", null, "AI 营养评估"),
          e("p", null, "看见食物搭配，找到下一餐可以尝试的小调整。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: g[0] || (g[0] = (y) => b.$emit("navigate", "diary"))
        }, [
          z(V, {
            name: "plus",
            size: 17
          }),
          g[3] || (g[3] = T("添加饮食记录", -1))
        ])
      ])),
      t.records.length > 1 ? (l(), a("div", jr, [
        (l(!0), a(M, null, q(t.records.slice(0, 7), (y) => (l(), a("button", {
          key: y.date,
          class: $e({ selected: d.value === y.date }),
          "aria-pressed": d.value === y.date,
          onClick: (_) => d.value = y.date
        }, o(y.date), 11, Ur))), 128))
      ])) : k("", !0),
      i.value ? (l(), a(M, { key: 2 }, [
        e("section", Dr, [
          e("span", Rr, [
            z(V, {
              name: "leaf",
              size: 25
            })
          ]),
          e("div", null, [
            e("span", Pr, o(i.value.date) + " · 饮食回顾", 1),
            e("h2", null, o(v.value.length ? "这些类别，这次还没有记到" : "这次记录覆盖了多类食物"), 1),
            e("p", null, o(v.value.length ? v.value.map((y) => y.name).join("、") : "保持多样性，也继续留意食物的份量与搭配。"), 1)
          ]),
          e("div", Nr, [
            e("strong", null, [
              T(o(c.value), 1),
              e("small", null, " / " + o(p(sn).length), 1)
            ]),
            g[5] || (g[5] = e("span", null, "主要类别已记录", -1))
          ])
        ]),
        e("div", Tr, [
          e("section", Or, [
            e("div", Mr, [
              g[6] || (g[6] = e("div", null, [
                e("h2", null, "食物类别覆盖"),
                e("p", null, "按这一日保存的食用克数汇总")
              ], -1)),
              z(V, { name: "chart" })
            ]),
            e("div", zr, [
              (l(!0), a(M, null, q(p(yn), (y) => (l(), a("div", {
                key: y.key,
                class: "vb-coverage-row"
              }, [
                e("span", Fr, [
                  z(V, {
                    name: p(pl)[y.key],
                    size: 17
                  }, null, 8, ["name"])
                ]),
                e("span", Lr, [
                  T(o(y.name), 1),
                  y.key === "snacks" ? (l(), a("small", Br, "可选记录")) : k("", !0)
                ]),
                e("span", Vr, [
                  e("i", {
                    style: rl({ width: r(y.key) / m.value * 100 + "%" })
                  }, null, 4)
                ]),
                e("span", {
                  class: $e(["vb-coverage-value", { "is-missing": !r(y.key) }])
                }, o(r(y.key) ? `${Math.round(r(y.key) * 10) / 10} g` : "未记录"), 3)
              ]))), 128))
            ]),
            e("p", qr, [
              z(V, {
                name: "info",
                size: 15
              }),
              g[7] || (g[7] = T("未记录不等于没吃，也不能据此判断营养缺乏。", -1))
            ])
          ]),
          e("section", Gr, [
            g[8] || (g[8] = e("div", { class: "vb-section-heading" }, [
              e("div", null, [
                e("h2", null, "下一餐，做一点小调整"),
                e("p", null, "选一件适合自己的事就好")
              ]),
              e("span", { class: "vb-pill" }, "可选建议")
            ], -1)),
            (l(!0), a(M, null, q(P.value, (y) => (l(), a("label", {
              key: y.key,
              class: $e(["vb-check-row", { done: f(y.key) }])
            }, [
              e("input", {
                type: "checkbox",
                checked: f(y.key),
                onChange: (_) => b.$emit("toggle-habit", d.value, y.key)
              }, null, 40, Jr),
              e("span", null, [
                e("strong", null, o(y.title), 1),
                e("small", null, o(y.detail), 1)
              ])
            ], 2))), 128)),
            g[9] || (g[9] = e("p", { class: "vb-section-note" }, "勾选仅记录行动，不会改变上面的食物统计。", -1))
          ])
        ])
      ], 64)) : (l(), a("section", Hr, [
        e("span", Wr, [
          z(V, {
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
          z(V, {
            name: "arrow",
            size: 17
          })
        ])
      ])),
      e("section", Kr, [
        e("span", Yr, [
          z(V, {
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
          z(V, {
            name: "arrow",
            size: 17
          })
        ])
      ])
    ], 64));
  }
}, Qr = {
  key: 0,
  class: "vb-page-title"
}, Zr = { class: "vb-date-input" }, eu = { class: "vb-data-note vb-report-privacy" }, tu = {
  key: 1,
  class: "vb-report-filter"
}, nu = {
  key: 2,
  class: "vb-report-list"
}, lu = { class: "vb-report-card-top" }, au = { class: "vb-icon-badge" }, su = {
  key: 0,
  class: "vb-feature-error"
}, ou = {
  key: 1,
  class: "vb-inline-warning"
}, iu = { class: "vb-report-card-actions" }, ru = ["onClick"], uu = ["disabled", "onClick"], du = {
  key: 3,
  class: "vb-glass vb-report-empty"
}, cu = { class: "vb-icon-badge" }, vu = /* @__PURE__ */ rt({
  __name: "ReportsPage",
  props: {
    reports: {},
    records: {},
    profile: {},
    embedded: { type: Boolean },
    selectedDate: {}
  },
  emits: ["open", "retry", "record", "navigate"],
  setup(t, { emit: s }) {
    const n = t, u = s, d = U(""), i = H(() => n.selectedDate ?? d.value), { isStale: r } = On(), v = H(() => n.reports.filter((P) => !i.value || P.date === i.value)), c = H(() => n.records.find((P) => !i.value || P.date === i.value));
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
    return (P, f) => (l(), a(M, null, [
      t.embedded ? k("", !0) : (l(), a("div", Qr, [
        f[4] || (f[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "让每一次记录都有回顾"),
          e("h1", null, "AI 营养报告"),
          e("p", null, "按日期查看饮食分析，记录改变后可随时更新。")
        ], -1)),
        e("label", Zr, [
          z(V, {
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
      e("p", eu, o(p(ml)) + "生成分析时，已确认的食物、克数与基础营养档案会经网站服务端发送给维衡 AI；照片和备注不随每日分析发送。", 1),
      !t.embedded && i.value ? (l(), a("div", tu, [
        e("span", null, o(v.value.length) + " 份报告", 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: f[1] || (f[1] = (b) => d.value = "")
        }, "清除日期筛选")
      ])) : k("", !0),
      v.value.length ? (l(), a("div", nu, [
        (l(!0), a(M, null, q(v.value, (b) => (l(), a("article", {
          key: b.id,
          class: "vb-glass vb-report-card"
        }, [
          e("div", lu, [
            e("span", au, [
              z(V, { name: "report" })
            ]),
            e("div", null, [
              e("h2", null, o(b.date), 1),
              e("small", null, "发起时间 · " + o(new Date(b.requestedAt).toLocaleString("zh-CN", { hour12: !1 })), 1)
            ]),
            e("span", {
              class: $e(["vb-pill", { "needs-update": $(b) === "需更新" }])
            }, o($(b)), 3)
          ]),
          e("p", null, o(b.result?.summary || b.error || "AI 正在根据记录生成分析，可以稍后回来查看。"), 1),
          m(b) ? $(b) === "需更新" ? (l(), a("small", ou, "记录或个人目标已变化，此报告使用的是旧版本。")) : k("", !0) : (l(), a("small", su, "对应记录已删除，保留报告快照。")),
          e("div", iu, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (g) => u("open", b.date, b.id)
            }, [
              f[5] || (f[5] = T("打开报告", -1)),
              z(V, {
                name: "arrow",
                size: 15
              })
            ], 8, ru),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: b.status === "pending" || !m(b),
              onClick: (g) => u("retry", b.date)
            }, o(["failed", "interrupted"].includes(b.status) ? "重试分析" : "重新分析"), 9, uu)
          ])
        ]))), 128))
      ])) : (l(), a("section", du, [
        e("span", cu, [
          z(V, {
            name: "report",
            size: 25
          })
        ]),
        c.value ? (l(), a(M, { key: 0 }, [
          f[7] || (f[7] = e("h2", null, "有饮食记录，尚无 AI 报告", -1)),
          e("p", null, o(c.value.date) + " 的饮食已经保存，可以手动生成分析。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: f[2] || (f[2] = (b) => u("open", c.value.date, ""))
          }, [
            f[6] || (f[6] = T("前往生成报告", -1)),
            z(V, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64)) : (l(), a(M, { key: 1 }, [
          e("h2", null, o(i.value ? "所选日期还没有饮食记录" : "从记录第一餐开始"), 1),
          f[9] || (f[9] = e("p", null, "先保存饮食记录，再按需生成 AI 分析。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: f[3] || (f[3] = (b) => i.value ? u("record", i.value) : u("navigate", "diary"))
          }, [
            f[8] || (f[8] = T("去记录饮食", -1)),
            z(V, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64))
      ]))
    ], 64));
  }
}), mu = { class: "vb-page-title" }, pu = {
  class: "vb-assessment-block",
  "aria-labelledby": "diet-assessment-heading"
}, bu = { class: "vb-section-heading vb-integrated-heading" }, fu = { class: "vb-subtle-label" }, gu = {
  class: "vb-assessment-block vb-assessment-reports",
  "aria-labelledby": "ai-report-heading"
}, yu = { class: "vb-section-heading vb-integrated-heading" }, hu = { class: "vb-subtle-label" }, ku = /* @__PURE__ */ rt({
  __name: "AiNutritionAssessmentPage",
  props: {
    records: {},
    habits: {},
    flags: {},
    reports: {},
    profile: {}
  },
  emits: ["navigate", "toggleHabit", "openReport", "retryReport", "recordDate"],
  setup(t, { emit: s }) {
    const n = s, u = U(Re());
    function d(i, r) {
      n("openReport", i, r);
    }
    return (i, r) => (l(), a(M, null, [
      e("div", mu, [
        r[10] || (r[10] = e("div", null, [
          e("h1", null, "营养摄入分析"),
          e("p", null, "摄入汇总、饮食结构和 AI 报告使用下方所选的同一饮食日期。未记录不计为 0。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: r[0] || (r[0] = (v) => n("recordDate", u.value))
        }, [
          z(V, {
            name: "plus",
            size: 17
          }),
          r[9] || (r[9] = T("添加饮食记录 ", -1))
        ])
      ]),
      z(va, {
        date: u.value,
        "onUpdate:date": r[1] || (r[1] = (v) => u.value = v),
        records: t.records,
        reports: t.reports,
        profile: t.profile || void 0,
        onNavigate: r[2] || (r[2] = (v) => n("navigate", v))
      }, null, 8, ["date", "records", "reports", "profile"]),
      e("section", pu, [
        e("div", bu, [
          r[11] || (r[11] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "饮食结构回顾"),
            e("h2", { id: "diet-assessment-heading" }, "食物类别评估")
          ], -1)),
          e("span", fu, o(u.value) + " · 按已保存记录统计", 1)
        ]),
        z(Xr, {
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
      e("section", gu, [
        e("div", yu, [
          r[12] || (r[12] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "每日 AI 分析"),
            e("h2", { id: "ai-report-heading" }, "AI 营养报告")
          ], -1)),
          e("span", hu, "饮食日期 " + o(u.value), 1)
        ]),
        z(vu, {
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
}), wu = ["energy", "protein", "carbs", "fat"], Qt = (t) => JSON.stringify([t.name?.trim(), Number(t.grams), t.reviewReason === "state_mismatch" ? null : t.foodId || null]);
function Cn(t) {
  const s = t.map((n) => {
    const u = n.reviewReason === "state_mismatch" ? null : n.foodId || null;
    return { ...n, foodId: u, referenceConfirmed: !0, nutritionSnapshot: Zt(ue[u]) };
  });
  return xn(s, t.flatMap((n, u) => n.aiEstimate?.basis === Qt(n) ? [{ ...n.aiEstimate, entryId: String(u) }] : []));
}
function Ln(t) {
  return Cn(t).map((s, n) => ({ entry: s, index: n })).filter(({ entry: s }) => wu.some((n) => s.nutritionSnapshot?.values?.[n] == null && !s.nutritionSnapshot?.ranges?.[n]));
}
function jl(t, s, n) {
  if (!Array.isArray(n.estimates) || n.estimates.length !== s.length) throw Error("AI 补估结果不完整，请重试。");
  const u = /* @__PURE__ */ new Set(), d = t.map((i) => ({ ...i }));
  for (const i of n.estimates) {
    const r = Number(i.entryId), v = s[r];
    if (!Number.isInteger(r) || !v || u.has(r)) throw Error("AI 补估条目不匹配，请重试。");
    u.add(r), d[v.index].aiEstimate = { ...i, model: n.model, generatedAt: n.generatedAt, entryId: String(v.index), basis: Qt(t[v.index]) };
  }
  if (Ln(d).length) throw Error("AI 补估结果不完整，请重试。");
  return d;
}
const zt = /* @__PURE__ */ new Map();
function $u(t) {
  return t.reviewReason === "state_mismatch" || !t.foodId;
}
function _u(t) {
  return !!t.name?.trim() && (t.identityDecision === "selected" && !!t.foodId || t.identityDecision === "manual" && !t.foodId || t.identityDecision === "accepted" && !$u(t));
}
function An(t) {
  return Array.isArray(t) && t.length > 0 && t.every((s) => typeof s.name == "string" && s.name.trim().length > 0 && s.name.length <= 100 && s.grams !== null && s.grams !== "" && Number.isFinite(Number(s.grams)) && Number(s.grams) >= 0.1 && Number(s.grams) <= 5e3);
}
function Cu(t) {
  return An(t) ? t.map((s) => {
    const n = s.reviewReason === "state_mismatch" ? null : s.foodId || null;
    return { ...s, foodId: n, name: s.name.trim(), grams: Number(s.grams), identityDecision: n ? "selected" : "manual" };
  }) : null;
}
function Au(t) {
  return Array.isArray(t) && t.length > 0 && t.every((s) => _u(s) && s.grams !== null && s.grams !== "" && Number.isFinite(Number(s.grams)) && Number(s.grams) >= 0.1 && Number(s.grams) <= 5e3);
}
const Su = { class: "vb-photo-picker" }, Iu = {
  key: 0,
  class: "vb-photo-preview"
}, Eu = ["src"], xu = { class: "vb-photo-actions" }, ju = ["disabled"], Uu = ["disabled"], Du = {
  key: 1,
  class: "vb-photo-hint",
  role: "status"
}, Ru = {
  key: 2,
  class: "vb-photo-error",
  role: "alert"
}, Pu = ["src"], Nu = {
  __name: "DiaryPhotoPicker",
  props: { modelValue: { type: Object, default: null } },
  emits: ["update:modelValue", "selected"],
  setup(t, { emit: s }) {
    const n = s, u = U(!1), d = U(null), i = U(null), r = U(""), v = U(!1);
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
    return (g, y) => (l(), a("div", Su, [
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
      t.modelValue ? (l(), a("div", Iu, [
        e("button", {
          type: "button",
          class: "vb-photo-zoom",
          "aria-label": "查看照片大图",
          onClick: y[2] || (y[2] = (_) => u.value = !0)
        }, [
          e("img", {
            src: t.modelValue.dataUrl,
            alt: "本次饮食照片预览"
          }, null, 8, Eu)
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
          z(V, {
            name: "close",
            size: 15
          })
        ])
      ])) : k("", !0),
      e("div", xu, [
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: v.value,
          onClick: y[3] || (y[3] = (_) => d.value?.click())
        }, [
          z(V, {
            name: "camera",
            size: 17
          }),
          y[6] || (y[6] = T("拍照", -1))
        ], 8, ju),
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: v.value,
          onClick: y[4] || (y[4] = (_) => i.value?.click())
        }, [
          z(V, {
            name: "upload",
            size: 17
          }),
          T(o(t.modelValue ? "更换照片" : "本地选择"), 1)
        ], 8, Uu)
      ]),
      v.value ? (l(), a("p", Du, "正在准备图片…")) : r.value ? (l(), a("p", Ru, o(r.value), 1)) : k("", !0),
      u.value && t.modelValue ? (l(), ce(ot, {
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
          }, null, 8, Pu)
        ]),
        _: 1
      })) : k("", !0)
    ]));
  }
}, tn = "weiheng.trial.local.v1:", Ul = 1, Bn = { record: "保存一天饮食记录", photo: "使用照片识别", plan: "使用膳食方案", feedback: "提交一条体验反馈" }, Dl = { record: 3, photo: 1, plan: 1, feedback: 1 }, Tu = ["匿名参与者编号", "任务编号", "任务说明", "实际参与时间", "设备及网络", "是否独立完成", "结果成功失败中断", "实际用时秒未测留空", "协助情况", "操作体验1至5", "解释清晰度1至5", "问题与建议", "是否同意用于脱敏汇总"], sl = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10), Ou = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().replace("Z", "+08:00"), Mu = (t) => '"' + String(t ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replaceAll('"', '""') + '"';
function Vn(t, s) {
  try {
    const n = JSON.parse(t.getItem(tn + s) || "null");
    return n?.version === Ul && typeof n.id == "string" && Array.isArray(n.events) ? n : null;
  } catch {
    return null;
  }
}
function zu(t, s, { consented: n, independent: u }, d = (/* @__PURE__ */ new Date()).toISOString()) {
  if (n !== !0) throw Error("请先阅读并勾选自愿参与和同意脱敏汇总。");
  if (typeof u != "boolean") throw Error("请选择是否独立完成任务。");
  const i = Vn(t, s);
  if (i) return i;
  const r = { version: Ul, id: "T-" + crypto.randomUUID(), startedAt: d, independent: u, events: [] };
  return t.setItem(tn + s, JSON.stringify(r)), r;
}
function Fu(t, s) {
  t.removeItem(tn + s);
}
function Rl(t, s, n, { recordDate: u, feedback: d, now: i = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!Object.hasOwn(Bn, n)) return null;
  const r = Vn(t, s);
  if (!r) return null;
  const v = r.events.filter((m) => m.kind === n);
  if (n === "record" && (!/^\d{4}-\d{2}-\d{2}$/.test(u || "") || u < sl(r.startedAt) || u > sl(i) || v.some((m) => m.recordDate === u)) || n !== "feedback" && v.length >= Dl[n]) return r;
  const c = n === "feedback" ? String(d ?? "").trim().slice(0, 300) : "";
  if (n === "feedback" && !c) throw Error("请填写实际体验反馈。");
  return n === "feedback" && (r.events = r.events.filter((m) => m.kind !== n)), r.events.push({ kind: n, at: i, ...n === "record" ? { recordDate: u } : {}, ...c ? { feedback: c } : {} }), t.setItem(tn + s, JSON.stringify(r)), r;
}
function qn(t, s, n) {
  if (!(typeof window > "u"))
    try {
      Rl(window.localStorage, t, s, n);
    } catch {
    }
}
function Pl(t) {
  return Object.entries(Bn).map(([s, n]) => ({ kind: s, label: n, total: Dl[s], done: t?.events.filter((u) => u.kind === s).length || 0 }));
}
function Lu(t) {
  if (!t || !Pl(t).every((n) => n.done >= n.total)) throw Error("请完成任务清单后再导出。");
  const s = t.events.map((n) => [
    t.id,
    n.kind === "record" ? "record-" + n.recordDate : n.kind,
    Bn[n.kind],
    Ou(n.at),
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
  return "\uFEFF" + [Tu, ...s].map((n) => n.map(Mu).join(",")).join(`\r
`) + `\r
`;
}
const Bu = { class: "vb-glass vb-photo-card" }, Vu = { class: "vb-aside-heading" }, qu = { class: "vb-photo-badge" }, Gu = { class: "vb-photo-disclosure" }, Ju = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Hu = {
  key: 1,
  class: "vb-ai-progress",
  role: "status"
}, Wu = {
  key: 2,
  class: "vb-recognition-failed"
}, Ku = {
  class: "vb-feature-error",
  role: "alert"
}, Yu = ["disabled"], Xu = ["disabled"], Qu = {
  key: 4,
  class: "vb-recognition-results"
}, Zu = {
  key: 0,
  class: "vb-recognition-meta"
}, ed = { key: 0 }, td = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, nd = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, ld = { class: "vb-recognized-list" }, ad = ["aria-label", "onClick"], sd = {
  key: 0,
  class: "vb-recognition-matches"
}, od = ["onClick"], id = {
  key: 1,
  class: "vb-photo-choose"
}, rd = ["value", "onInput"], ud = { class: "vb-recognition-matches" }, dd = ["onClick"], cd = ["onClick"], vd = { class: "vb-recognition-name" }, md = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], pd = { class: "vb-recognition-weight" }, bd = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], fd = { key: 2 }, gd = { key: 3 }, yd = {
  key: 4,
  class: "vb-data-note"
}, hd = {
  key: 3,
  class: "vb-data-note"
}, kd = { class: "vb-recognition-actions" }, wd = ["disabled"], $d = ["disabled"], _d = {
  __name: "PhotoRecognitionPanel",
  props: { draft: Object, legacyPhoto: Object, confirming: Boolean },
  emits: ["confirm"],
  setup(t, { emit: s }) {
    const n = t, u = s, { state: d } = Pn(), i = U(null), r = U(""), v = /* @__PURE__ */ new Map(), c = U(0), m = () => {
      i.value || c.value++;
    }, $ = U(Date.now());
    let P;
    Ge(() => {
      window.addEventListener("weiheng-media-synced", m), P = setInterval(() => {
        $.value = Date.now();
      }, 1e4);
    }), ul(() => {
      window.removeEventListener("weiheng-media-synced", m), clearInterval(P);
    });
    const f = H(() => n.draft.recognition), b = H(() => De.value && i.value && $.value - Date.parse(f.value?.startedAt || "") >= 12e4), g = H(() => {
      const h = f.value?.generatedAt;
      if (!h) return "";
      const N = new Date(h);
      return Number.isNaN(N.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(N);
    }), y = H(() => !n.confirming && f.value?.estimationStatus !== "pending" && !f.value?.confirmed && An(f.value?.items)), _ = U({}), C = U({}), j = (h) => !!C.value[h.id], L = (h) => _.value[h.id] ?? h.name ?? "";
    function G(h, N) {
      _.value[h.id] = N;
    }
    function J(h) {
      const N = (h.candidates || []).map((D) => ue[D.foodId]).filter(Boolean);
      return _.value[h.id] === void 0 && N.length ? N : jn(L(h), 5);
    }
    fe(() => [n.draft.date, n.draft.photoId, c.value], async ([h, N], D, le) => {
      let se = !1;
      le(() => {
        se = !0;
      }), r.value = "", N !== D?.[1] && (i.value = null, _.value = {}, C.value = {});
      try {
        if (N) {
          const re = await ua("photos", N);
          if (se || n.draft.date !== h || n.draft.photoId !== N) return;
          i.value = re || null, re?.dataUrl && !n.draft.recognition ? ve(re) : re?.dataUrl && n.draft.recognition?.status === "complete" && !n.draft.recognition.confirmed && !["complete", "failed"].includes(n.draft.recognition.estimationStatus) && me(), !De.value && n.draft.recognition?.status === "pending" && n.draft.recognition.photoId === N && (re?.dataUrl ? ve(re, { resume: !0 }) : n.draft.recognition = { ...n.draft.recognition, status: "failed", error: "照片文件已不可用，请重新选择照片。" });
        } else if (n.legacyPhoto?.dataUrl && !Array.isArray(n.draft.savedEntries)) {
          const re = { ...n.legacyPhoto, id: crypto.randomUUID(), date: h };
          await hn("photos", re), !se && n.draft.date === h && (n.draft.photoId = re.id, i.value = re);
        }
      } catch (re) {
        se || (r.value = re.message, i.value = n.legacyPhoto || null);
      }
    }, { immediate: !0 });
    function ae(h) {
      i.value = h, h || F();
    }
    async function F() {
      const h = n.draft.photoId;
      if (n.draft.photoId = null, n.draft.recognition = null, h && !d.records.some((N) => N.photoId === h) && !Object.values(d.drafts).some((N) => N.photoId === h)) try {
        await da("photos", h);
      } catch (N) {
        r.value = N.message;
      }
    }
    async function K(h) {
      const N = n.draft.date, D = crypto.randomUUID();
      r.value = "";
      try {
        const le = { ...h, id: D, date: N, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (await hn("photos", le), n.draft.date !== N) return;
        i.value = le, n.draft.photoId = D, n.draft.recognition = null, await ve(le);
      } catch (le) {
        r.value = le.message;
      }
    }
    async function ge(h, N) {
      try {
        return await lt("recognize", { image: h, requestId: N, includeNutrition: !0 });
      } catch (D) {
        if (["CREDITS_EXHAUSTED", "NOT_CONFIGURED", "INVALID_CONFIG", "INVALID_IMAGE", "AUTH_FAILED", "INSUFFICIENT_BALANCE", "RATE_LIMITED", "MODEL_REQUEST"].includes(D?.code) || D?.message?.includes("超时")) throw D;
        return await new Promise((le) => setTimeout(le, 700)), lt("recognize", { image: h, requestId: N, includeNutrition: !0 });
      }
    }
    async function ve(h = i.value, { resume: N = !1 } = {}) {
      if (Me("photo") || !h?.dataUrl) return;
      const D = Ce(), le = n.draft, se = le.photoId, re = le.recognition?.status === "pending" && le.recognition.photoId === se ? le.recognition : null;
      if (re && !N) return;
      const ye = N && re?.requestId ? re.requestId : crypto.randomUUID();
      !N || !re ? le.recognition = { requestId: ye, photoId: se, status: "pending", startedAt: (/* @__PURE__ */ new Date()).toISOString(), items: [], error: "", confirmed: !1 } : De.value && (le.recognition = { ...re, startedAt: (/* @__PURE__ */ new Date()).toISOString() });
      try {
        const B = se || ye;
        let E = v.get(B);
        E || (E = ge(h.dataUrl, B), v.set(B, E), E.finally(() => {
          v.get(B) === E && v.delete(B);
        }).catch(() => {
        }));
        const I = await E, Q = d.drafts[le.date];
        if (!Q || Q.photoId !== se || Q.recognition?.requestId !== ye || Q.recognition.status !== "pending") return;
        Q.recognition = { ...I, requestId: ye, photoId: se, status: "complete", error: "", confirmed: !1 }, D === Ce() && I.items?.length && (qn(D, "photo"), await me());
      } catch (B) {
        const E = d.drafts[le.date];
        E && E.photoId === se && E.recognition?.requestId === ye && E.recognition.status === "pending" && (E.recognition = { ...E.recognition, status: "failed", error: B.message });
      }
    }
    async function me() {
      const h = Ce(), N = n.draft, D = N.recognition;
      if (!D || D.status !== "complete" || D.confirmed || !An(D.items)) return;
      const le = JSON.stringify(D.items.map(Qt)), se = JSON.stringify([h, N.photoId, D.requestId, le]), re = () => h === Ce() && N === d.drafts[N.date] && N.recognition === D && JSON.stringify(D.items.map(Qt)) === le;
      D.estimationStatus = "pending", D.estimationError = "";
      try {
        if (await Ye(D.items.map((I) => I.reviewReason === "state_mismatch" ? null : I.foodId)), !re()) return;
        const ye = Ln(D.items);
        if (!ye.length) {
          D.estimationStatus = "complete";
          return;
        }
        let B = zt.get(se);
        B || (B = lt("photo-food-estimate", { items: ye.map(({ entry: I }) => ({ name: I.name, grams: Number(I.grams) })) }), zt.set(se, B), B.finally(() => {
          zt.get(se) === B && zt.delete(se);
        }).catch(() => {
        }));
        const E = await B;
        re() && (D.items = jl(D.items, ye, E), D.estimationStatus = "complete");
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
    function xe(h) {
      h.weightCorrected = !0, h.aiEstimate = null;
    }
    function Ie(h) {
      const N = ue[h.foodId], D = Number(h.grams);
      if (!N || !Number.isFinite(D) || D <= 0) return "";
      const le = Yl(N, D), se = le.energy;
      return typeof se == "number" ? `目录实测样本换算：${se.toLocaleString("zh-CN", { maximumFractionDigits: 2 })} kcal` : "目录热量未知";
    }
    function X() {
      n.draft.recognition = { ...n.draft.recognition, status: "complete", recognitionId: n.draft.recognition?.recognitionId || crypto.randomUUID(), items: n.draft.recognition?.items || [], confirmed: !1, error: "", note: n.draft.recognition?.note || "手动补充，请核对名称与份量。" }, n.draft.recognition.items.push({ id: crypto.randomUUID(), name: "", foodId: null, grams: null, uncertainty: "手动补充，请填写实际可食部重量。" });
    }
    function S(h = !0) {
      if (!y.value) return;
      const N = Cu(f.value.items);
      N && (f.value.items = N, u("confirm", { estimateMissing: h, batchId: f.value.recognitionId, items: N.map((D) => ({ ...D, estimated: !0, source: "photo" })) }));
    }
    function w(h) {
      const N = h.aiEstimate?.values;
      if (!N) return "";
      const D = (le) => Number(N[le]?.value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
      return `AI 估算本份：${D("energy")} kcal · 蛋白质 ${D("protein")} g · 碳水 ${D("carbs")} g · 脂肪 ${D("fat")} g`;
    }
    return (h, N) => (l(), a("section", Bu, [
      e("div", Vu, [
        N[5] || (N[5] = e("div", null, [
          e("h2", null, "这一餐的照片"),
          e("p", null, "拍一餐，核对后再记入。")
        ], -1)),
        e("span", qu, [
          z(V, {
            name: "camera",
            size: 16
          })
        ])
      ]),
      e("p", Gu, "选择照片后自动识别食物、估算重量，并补估缺失营养。压缩照片会经后端发送给维衡 AI。" + o(p(De) ? "最新一张饮食照片与草稿识别结果按账号同步。" : "照片与识别结果保存在当前浏览器。"), 1),
      z(Fn, { kind: "photo" }),
      N[14] || (N[14] = e("small", { class: "vb-data-note" }, "一次识别包含食物、重量、营养补估及保存后的首次 AI 营养报告，只计费一次；报告失败可重试，不重复扣分。游客免费次数按当前浏览器累计。", -1)),
      z(Nu, {
        "model-value": i.value,
        "onUpdate:modelValue": ae,
        onSelected: K
      }, null, 8, ["model-value"]),
      r.value ? (l(), a("p", Ju, o(r.value), 1)) : k("", !0),
      f.value?.status === "pending" ? (l(), a("div", Hu, [
        N[8] || (N[8] = e("span", { class: "vb-loading-ring" }, null, -1)),
        e("div", null, [
          N[6] || (N[6] = e("strong", null, "正在识别这一餐…", -1)),
          N[7] || (N[7] = e("small", null, "识别食物与份量，结果需要你核对。", -1)),
          b.value ? (l(), a("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            onClick: N[0] || (N[0] = (D) => ve(i.value, { resume: !0 }))
          }, "等待过久，重新识别")) : k("", !0)
        ])
      ])) : k("", !0),
      f.value?.status === "failed" ? (l(), a("div", Wu, [
        e("p", Ku, o(f.value.error), 1),
        e("div", null, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: N[1] || (N[1] = (D) => ve()),
            disabled: p(Me)("photo")
          }, "重新识别", 8, Yu),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: X
          }, "手动录入")
        ])
      ])) : k("", !0),
      i.value && !f.value ? (l(), a("button", {
        key: 3,
        type: "button",
        class: "vb-button vb-button-quiet",
        onClick: N[2] || (N[2] = (D) => ve()),
        disabled: p(Me)("photo")
      }, "开始 AI 识别", 8, Xu)) : k("", !0),
      f.value?.status === "complete" ? (l(), a("div", Qu, [
        N[13] || (N[13] = e("p", { class: "vb-data-note" }, "食物与重量由 AI 估算，可直接修改，核对后确认加入。照片估重仅供参考。", -1)),
        f.value.model ? (l(), a("small", Zu, [
          T("由 " + o(p(vt)(f.value.model)) + " 识别", 1),
          g.value ? (l(), a("span", ed, " · " + o(g.value), 1)) : k("", !0)
        ])) : k("", !0),
        f.value.estimationStatus === "pending" ? (l(), a("p", td, "正在自动补估缺失营养…")) : k("", !0),
        f.value.estimationStatus === "failed" ? (l(), a("p", nd, [
          T("补估未完成：" + o(f.value.estimationError), 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: me
          }, "重试补估")
        ])) : k("", !0),
        e("div", ld, [
          (l(!0), a(M, null, q(f.value.items, (D, le) => (l(), a("div", {
            key: D.id,
            class: "vb-recognized-item"
          }, [
            e("div", null, [
              e("strong", null, o(D.name || "待填写食物"), 1),
              !f.value.confirmed && !t.confirming ? (l(), a("button", {
                key: 0,
                type: "button",
                class: "vb-icon-button",
                "aria-label": "删除识别项" + (le + 1),
                onClick: (se) => f.value.items.splice(le, 1)
              }, [
                z(V, {
                  name: "close",
                  size: 14
                })
              ], 8, ad)) : k("", !0)
            ]),
            !f.value.confirmed && !t.confirming ? (l(), a("div", sd, [
              j(D) ? k("", !0) : (l(), a("button", {
                key: 0,
                type: "button",
                onClick: (se) => Z(D)
              }, "不对？改选食物", 8, od))
            ])) : k("", !0),
            !f.value.confirmed && !t.confirming && j(D) ? (l(), a("div", id, [
              e("label", null, [
                N[9] || (N[9] = T("搜索实际食物", -1)),
                e("input", {
                  value: L(D),
                  maxlength: "100",
                  placeholder: "搜索食物名称",
                  onInput: (se) => G(D, se.target.value)
                }, null, 40, rd)
              ]),
              e("div", ud, [
                (l(!0), a(M, null, q(J(D), (se) => (l(), a("button", {
                  key: se.key,
                  type: "button",
                  onClick: (re) => pe(D, se)
                }, o(se.name), 9, dd))), 128)),
                L(D).trim() ? (l(), a("button", {
                  key: 0,
                  type: "button",
                  onClick: (se) => Ae(D)
                }, "使用此名称，不绑定目录", 8, cd)) : k("", !0)
              ])
            ])) : k("", !0),
            e("label", vd, [
              N[10] || (N[10] = T("食物名称", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (se) => D.name = se,
                maxlength: "100",
                disabled: f.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (le + 1) + "名称",
                onInput: (se) => he(D)
              }, null, 40, md), [
                [ke, D.name]
              ])
            ]),
            e("label", pd, [
              N[11] || (N[11] = T("可食部", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (se) => D.grams = se,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                disabled: f.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (le + 1) + "克数",
                placeholder: "核对克数",
                onInput: (se) => xe(D)
              }, null, 40, bd), [
                [ke, D.grams]
              ]),
              N[12] || (N[12] = T("克", -1))
            ]),
            f.value.confirmed && D.foodId ? (l(), a("small", fd, o(p(ue)[D.foodId]?.source ? "目录实测 · " + Ie(D) : "目录缺失营养值"), 1)) : f.value.confirmed ? (l(), a("small", gd, o(D.aiEstimate ? "AI 估算补缺 · " + w(D) : "未匹配目录；可保留未知或使用 AI 补估"), 1)) : k("", !0),
            f.value.confirmed ? k("", !0) : (l(), a("small", yd, o(D.uncertainty || "AI 估重，请按实际份量核对。"), 1))
          ]))), 128))
        ]),
        f.value.items.length ? k("", !0) : (l(), a("p", hd, "没有识别到可靠的食物项目。可更换照片、重试或手动添加。")),
        e("div", kd, [
          !f.value.confirmed && !t.confirming ? (l(), a("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            disabled: p(Me)("photo"),
            onClick: N[3] || (N[3] = (D) => ve())
          }, "重新识别食物与重量", 8, wd)) : k("", !0),
          !f.value.confirmed && !t.confirming ? (l(), a("button", {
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
          }, o(f.value.confirmed ? "已加入本次选择" : f.value.estimationStatus === "pending" ? "正在补估…" : t.confirming ? "正在加入…" : "确认并加入记录"), 9, $d)
        ])
      ])) : k("", !0)
    ]));
  }
}, Cd = /* @__PURE__ */ Qe(_d, [["__scopeId", "data-v-a3b45b6b"]]), Ad = { class: "vb-diary-page" }, Sd = { class: "vb-page-title" }, Id = { class: "vb-date-input" }, Ed = ["max"], xd = {
  key: 0,
  class: "vb-diary-grid"
}, jd = {
  class: "vb-diary-aside",
  "aria-label": "记录摘要和最近记录"
}, Ud = ["disabled"], Dd = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Rd = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"], Pd = { class: "vb-section-heading" }, Nd = { class: "vb-pill" }, Td = {
  key: 0,
  class: "vb-selected-list"
}, Od = {
  key: 1,
  class: "vb-muted-empty"
}, Md = { class: "vb-section-heading" }, zd = {
  key: 0,
  class: "vb-history-list"
}, Fd = ["aria-label", "onClick"], Ld = ["onClick"], Bd = ["aria-label", "onClick"], Vd = {
  key: 1,
  class: "vb-muted-empty"
}, qd = { class: "vb-section-heading" }, Gd = { class: "vb-diary-search-row" }, Jd = { class: "vb-search-field" }, Hd = { class: "vb-meal-select" }, Wd = ["value"], Kd = {
  key: 0,
  class: "vb-search-results"
}, Yd = ["onClick"], Xd = {
  key: 0,
  class: "vb-search-empty"
}, Qd = { class: "vb-diary-entry-heading" }, Zd = {
  key: 1,
  class: "vb-diary-entries"
}, ec = { class: "vb-diary-entry-title" }, tc = ["onClick"], nc = ["value", "onInput", "aria-label"], lc = ["aria-label", "onClick"], ac = { class: "vb-data-note" }, sc = {
  key: 0,
  class: "vb-pill"
}, oc = { class: "vb-entry-controls" }, ic = ["onUpdate:modelValue", "aria-label"], rc = { class: "vb-entry-meal" }, uc = ["onUpdate:modelValue"], dc = ["value"], cc = {
  key: 0,
  class: "vb-inline-warning"
}, vc = ["onClick"], mc = {
  key: 2,
  class: "vb-muted-empty"
}, pc = ["onToggle"], bc = { key: 0 }, fc = ["onClick"], gc = ["onClick"], yc = { class: "vb-field vb-notes-field" }, hc = { class: "vb-intake-more" }, kc = { key: 0 }, wc = {
  __name: "DiaryPage",
  props: { records: Array, reports: { type: Array, default: () => [] }, profile: Object, nutrition: Object, initialDate: String, saving: Boolean },
  emits: ["save", "remove", "analysis", "browse", "detail"],
  setup(t, { emit: s }) {
    const n = t, u = Sn("pushUndo", () => {
    }), d = s, { state: i, ensureDraft: r, addToDraft: v } = Pn(), { isStale: c } = On(), m = Et({}), $ = Et({});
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
    const j = H(() => i.drafts[f.value]), L = H(() => on(j.value?.entries)), G = H(() => jn(b.value, 8)), J = H(() => n.records.find((S) => S.date === f.value)), ae = H(() => L.value.length > 0 || !!(J.value && !Array.isArray(j.value?.savedEntries))), F = (S) => n.reports.find((w) => w.date === S), K = /* @__PURE__ */ new Set(), ge = U(!1);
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
      const h = f.value, N = Ce(), D = j.value, le = D.photoId, se = D.recognition?.requestId;
      if (ge.value || D.appliedBatches.includes(S)) return;
      const re = D.recognition;
      if (re?.status !== "complete" || re.recognitionId !== S || !Au(re.items)) {
        C.value = "请先逐项确认食物身份和克数。";
        return;
      }
      const ye = re.items.map((B) => ({ ...B }));
      ge.value = !0, C.value = "";
      try {
        await Ye(ye.map((ne) => ne.foodId));
        let B = ye, E = on(Cn(B).map((ne) => ({ ...ne, id: crypto.randomUUID(), meal: g.value, source: "photo", estimated: !0 })));
        if (E.length !== ye.length) throw new Error("请核对每项食物名称与克数。");
        const I = Ln(B);
        let Q = [];
        if (I.length && w) {
          const ne = await lt("photo-food-estimate", { items: I.map(({ entry: be }) => ({ name: be.name, grams: be.grams })) });
          if (!Array.isArray(ne.estimates) || ne.estimates.length !== I.length) throw new Error("AI 估算结果不完整，请重试。");
          B = jl(B, I, ne), Q = B.flatMap((be) => be.aiEstimate ? [be.aiEstimate] : []), E = on(Cn(B).map((be, ut) => ({ ...be, id: E[ut].id, meal: g.value, source: "photo", estimated: !0 })));
        }
        if (f.value !== h || Ce() !== N || j.value !== D || D.photoId !== le || D.recognition?.requestId !== se || D.appliedBatches.includes(S)) return;
        for (const ne of Q) D.recognition.items[Number(ne.entryId)].aiEstimate = ne;
        D.entries.push(...E), D.appliedBatches.push(S), D.recognition.confirmed = !0, y.value = "selected", re.photoReportId && (D.photoReportIds = [.../* @__PURE__ */ new Set([...D.photoReportIds || [], re.photoReportId])].slice(-16));
      } catch (B) {
        C.value = `未收录食物的 AI 营养估算失败：${B.message}。请核对食物后重试，尚未加入记录。`;
      } finally {
        ge.value = !1;
      }
    }
    function Ae() {
      if (n.saving || !ae.value) return;
      if (C.value = "", L.value.length !== j.value.entries.length) {
        C.value = "请填写每项食物名称，并将克数设为 0.1–5000 克；不需要的项目可删除。";
        return;
      }
      const S = JSON.parse(JSON.stringify(j.value));
      Array.isArray(S.savedEntries) && (S.entries = [...S.savedEntries, ...S.entries], delete S.savedEntries), d("save", S);
    }
    function xe(S) {
      y.value = S, matchMedia("(max-width:950px)").matches && qe(() => _.value?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
    function Ie(S) {
      const w = ["ArrowRight", "ArrowDown", "End"].includes(S.key) ? "history" : ["ArrowLeft", "ArrowUp", "Home"].includes(S.key) ? "selected" : null;
      w && (S.preventDefault(), xe(w), qe(() => document.getElementById("vb-tab-" + w)?.focus()));
    }
    function X(S) {
      const w = F(S.date);
      return w ? w.status === "complete" && c(w, S, n.profile) ? "报告需更新" : w.status === "pending" ? "分析中" : w.status === "complete" ? "查看 AI 报告" : "重试 AI 分析" : "生成 AI 报告";
    }
    return (S, w) => (l(), a("div", Ad, [
      e("div", Sd, [
        w[8] || (w[8] = e("div", null, [
          e("h1", null, "饮食记录"),
          e("p", null, "填写可食部克数，核对食物，再保存这一天。")
        ], -1)),
        e("label", Id, [
          z(V, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": w[0] || (w[0] = (h) => f.value = h),
            type: "date",
            max: p(Re)(),
            "aria-label": "饮食记录日期"
          }, null, 8, Ed), [
            [ke, f.value]
          ])
        ])
      ]),
      j.value ? (l(), a("div", xd, [
        e("aside", jd, [
          (l(), ce(Cd, {
            key: f.value,
            draft: j.value,
            "legacy-photo": J.value?.photo,
            confirming: ge.value,
            onConfirm: pe
          }, null, 8, ["draft", "legacy-photo", "confirming"])),
          e("div", {
            class: $e(["vb-diary-actions", { "has-analysis": J.value }])
          }, [
            e("button", {
              type: "submit",
              form: "vb-diary-form",
              class: "vb-button vb-button-primary vb-save-record",
              disabled: t.saving || !ae.value
            }, [
              T(o(t.saving ? "正在保存…" : "保存记录"), 1),
              z(V, {
                name: "arrow",
                size: 17
              })
            ], 8, Ud),
            J.value ? (l(), a("button", {
              key: 0,
              type: "button",
              class: "vb-button vb-button-soft",
              onClick: w[1] || (w[1] = (h) => S.$emit("analysis", f.value))
            }, o(X(J.value)), 1)) : k("", !0),
            C.value ? (l(), a("p", Dd, o(C.value), 1)) : k("", !0)
          ], 2),
          e("div", {
            class: "vb-diary-tabs",
            role: "tablist",
            "aria-label": "饮食记录摘要",
            onKeydown: Ie
          }, [
            (l(!0), a(M, null, q([["selected", "本次选择", L.value.length], ["history", "最近记录", t.records.length]], ([h, N, D]) => (l(), a("button", {
              id: "vb-tab-" + h,
              key: h,
              type: "button",
              role: "tab",
              "aria-selected": y.value === h,
              "aria-controls": "vb-panel-" + h,
              tabindex: y.value === h ? 0 : -1,
              class: $e({ selected: y.value === h }),
              onClick: (le) => xe(h)
            }, [
              T(o(N), 1),
              e("span", null, o(D), 1)
            ], 10, Rd))), 128))
          ], 32),
          y.value === "selected" ? (l(), a("section", {
            key: 0,
            id: "vb-panel-selected",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-selected-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-selected",
            tabindex: "0"
          }, [
            e("div", Pd, [
              e("div", null, [
                w[9] || (w[9] = e("h2", null, "本次选择", -1)),
                e("p", null, o(f.value), 1)
              ]),
              e("span", Nd, o(L.value.length) + " 项", 1)
            ]),
            z(Rn, {
              entries: L.value,
              compact: ""
            }, null, 8, ["entries"]),
            L.value.length ? (l(), a("div", Td, [
              (l(!0), a(M, null, q(L.value, (h) => (l(), a("div", {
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
            ])) : (l(), a("p", Od, "选择食物后，会在这里汇总。"))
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
            e("div", Md, [
              w[11] || (w[11] = e("div", null, [
                e("h2", null, "最近记录"),
                e("p", null, "打开记录或查看历史分析")
              ], -1)),
              z(V, {
                name: "calendar",
                size: 18
              })
            ]),
            t.records.length ? (l(), a("div", zd, [
              (l(!0), a(M, null, q(t.records.slice(0, 12), (h) => (l(), a("div", {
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
                ], 8, Fd),
                e("button", {
                  type: "button",
                  class: "vb-history-analysis",
                  onClick: (N) => S.$emit("analysis", h.date)
                }, o(X(h)), 9, Ld),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "删除" + h.date + "的记录",
                  onClick: (N) => S.$emit("remove", h.date)
                }, [
                  z(V, {
                    name: "close",
                    size: 14
                  })
                ], 8, Bd)
              ]))), 128))
            ])) : (l(), a("p", Vd, "你的第一天记录，从今天开始。"))
          ], 512))
        ]),
        e("form", {
          id: "vb-diary-form",
          class: "vb-glass vb-diary-form",
          onSubmit: at(Ae, ["prevent"])
        }, [
          e("div", qd, [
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
          e("div", Gd, [
            e("label", Jd, [
              z(V, {
                name: "search",
                size: 18
              }),
              oe(e("input", {
                "onUpdate:modelValue": w[3] || (w[3] = (h) => b.value = h),
                type: "search",
                "aria-label": "搜索记录食物",
                placeholder: "搜索同一食物库，如香蕉、西红柿",
                onKeydown: w[4] || (w[4] = Ll(at((h) => G.value[0] && ve(G.value[0]), ["prevent"]), ["enter"]))
              }, null, 544), [
                [ke, b.value]
              ])
            ]),
            e("label", Hd, [
              w[14] || (w[14] = e("span", null, "添加到", -1)),
              oe(e("select", {
                "onUpdate:modelValue": w[5] || (w[5] = (h) => g.value = h),
                "aria-label": "添加食物的餐次"
              }, [
                (l(!0), a(M, null, q(p(Lt), ([h, N]) => (l(), a("option", {
                  key: h,
                  value: h
                }, o(N), 9, Wd))), 128))
              ], 512), [
                [ze, g.value]
              ])
            ])
          ]),
          b.value.trim() ? (l(), a("div", Kd, [
            (l(!0), a(M, null, q(G.value, (h) => (l(), a("button", {
              key: h.key,
              type: "button",
              class: "vb-search-result",
              onClick: (N) => ve(h)
            }, [
              e("span", null, [
                e("strong", null, o(h.name), 1),
                e("small", null, o(h.state) + " · " + o(h.source ? "数据库样本" : "暂无成分数据"), 1)
              ]),
              z(V, {
                name: "plus",
                size: 17
              })
            ], 8, Yd))), 128)),
            G.value.length ? k("", !0) : (l(), a("p", Xd, "没有匹配项，可以手动录入；缺失营养数据不会当作 0。")),
            e("button", {
              class: "vb-add-custom-button",
              type: "button",
              onClick: me
            }, [
              T("手动添加“" + o(b.value) + "”", 1),
              z(V, {
                name: "plus",
                size: 16
              })
            ])
          ])) : k("", !0),
          e("div", Qd, [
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
          j.value.entries.length ? (l(), a("div", Zd, [
            (l(!0), a(M, null, q(j.value.entries, (h, N) => (l(), a("article", {
              key: h.id,
              class: "vb-diary-entry"
            }, [
              e("div", ec, [
                h.foodId ? (l(), a("button", {
                  key: 0,
                  type: "button",
                  class: "vb-entry-name",
                  onClick: (D) => S.$emit("detail", h.foodId)
                }, [
                  T(o(p(en)(p(ue)[h.foodId]) || h.name), 1),
                  z(V, {
                    name: "chevron",
                    size: 13
                  })
                ], 8, tc)) : (l(), a("input", {
                  key: 1,
                  value: h.name,
                  onInput: (D) => he(h, D),
                  "aria-label": "手动食物" + (N + 1) + "名称",
                  placeholder: "填写食物名称",
                  maxlength: "100",
                  required: ""
                }, null, 40, nc)),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "移除食物" + (N + 1),
                  onClick: (D) => Z(N)
                }, [
                  z(V, {
                    name: "close",
                    size: 15
                  })
                ], 8, lc)
              ]),
              e("p", ac, [
                T(o(h.foodId ? p(ue)[h.foodId]?.state : h.nutritionSnapshot?.dataType === "ai-estimate" ? "未匹配食物目录" : "未匹配食物目录，尚无成分值") + o(h.estimated ? " · 份量为估算" : ""), 1),
                h.nutritionSnapshot?.dataType === "ai-estimate" ? (l(), a("span", sc, "含AI估算")) : k("", !0)
              ]),
              z(El, {
                food: p(ue)[h.foodId],
                onChoose: (D) => {
                  h.grams = D, h.estimated = !0;
                }
              }, null, 8, ["food", "onChoose"]),
              e("div", oc, [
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
                  }, null, 8, ic), [
                    [ke, h.grams]
                  ]),
                  w[17] || (w[17] = e("small", null, "克", -1))
                ]),
                e("label", rc, [
                  w[18] || (w[18] = e("span", null, "餐次", -1)),
                  oe(e("select", {
                    "onUpdate:modelValue": (D) => h.meal = D
                  }, [
                    (l(!0), a(M, null, q(p(Lt), ([D, le]) => (l(), a("option", {
                      key: D,
                      value: D
                    }, o(le), 9, dc))), 128))
                  ], 8, uc), [
                    [ze, h.meal]
                  ])
                ])
              ]),
              h.referenceConfirmed === !1 ? (l(), a("p", cc, [
                w[19] || (w[19] = T("这是历史记录，具体数据库样本尚未确认，不计入营养小计。", -1)),
                p(ue)[h.foodId]?.source ? (l(), a("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  onClick: (D) => h.referenceConfirmed = !0
                }, "核对后使用此参考样本", 8, vc)) : (l(), a("button", {
                  key: 1,
                  type: "button",
                  class: "vb-text-button",
                  onClick: w[6] || (w[6] = (D) => S.$emit("browse"))
                }, "查找具体食物"))
              ])) : k("", !0)
            ]))), 128))
          ])) : (l(), a("p", mc, "从搜索或下方类别中选择食物，也可以拍照后确认添加。")),
          (l(!0), a(M, null, q(p(yn), (h) => (l(), a("details", {
            key: h.key,
            class: "vb-diary-food-group",
            onToggle: (N) => m[h.key] = N.target.open
          }, [
            e("summary", null, [
              z(V, {
                name: p(pl)[h.key],
                size: 18
              }, null, 8, ["name"]),
              T(o(h.name), 1),
              e("small", null, o(h.items.length) + " 个条目", 1),
              z(V, {
                name: "chevron",
                size: 14
              })
            ]),
            m[h.key] ? (l(), a("div", bc, [
              (l(!0), a(M, null, q(h.items.slice(0, $[h.key] || 24), ([N, D]) => (l(), a("button", {
                key: N,
                type: "button",
                onClick: (le) => ve(p(ue)[N])
              }, o(D) + " ＋", 9, fc))), 128)),
              h.items.length > ($[h.key] || 24) ? (l(), a("button", {
                key: 0,
                type: "button",
                onClick: (N) => $[h.key] = ($[h.key] || 24) + 24
              }, "再显示24项", 8, gc)) : k("", !0)
            ])) : k("", !0)
          ], 40, pc))), 128)),
          e("label", yc, [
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
          e("details", hc, [
            w[22] || (w[22] = e("summary", null, "查看记录依据", -1)),
            w[23] || (w[23] = e("p", null, "保存所选样本或AI估算快照，未知值不补0。旧记录未保存快照时仍依据原目录计算。", -1)),
            (l(!0), a(M, null, q(L.value, (h) => (l(), a("p", {
              key: h.id
            }, [
              T(o(h.name) + "：" + o(h.nutritionSnapshot?.source?.name || p(vt)(h.nutritionSnapshot?.estimate?.model) || "原目录数据"), 1),
              h.nutritionSnapshot?.estimate ? (l(), a("span", kc, " · " + o(h.nutritionSnapshot.estimate.assumption), 1)) : k("", !0)
            ]))), 128))
          ])
        ], 32)
      ])) : k("", !0)
    ]));
  }
}, $c = { class: "vb-food-card vb-glass" }, _c = ["aria-label"], Cc = { class: "vb-food-card-copy" }, Ac = { class: "vb-small-label" }, Sc = { key: 0 }, Ic = { key: 0 }, Ec = {
  key: 1,
  class: "vb-food-composition-note"
}, xc = { class: "vb-food-card-bottom" }, jc = ["aria-pressed"], ol = {
  __name: "FoodCard",
  props: { food: Object, compared: Boolean },
  emits: ["detail", "compare"],
  setup(t) {
    const s = t;
    fe(() => s.food.key, (i) => {
      Ye(i).catch(() => {
      });
    }, { immediate: !0 });
    const { photo: n, loading: u, failed: d } = Il(() => s.food);
    return (i, r) => (l(), a("article", $c, [
      e("button", {
        type: "button",
        class: "vb-food-card-open",
        "aria-label": "查看" + t.food.name + "详情",
        onClick: r[0] || (r[0] = (v) => i.$emit("detail", t.food.key))
      }, [
        z(zn, {
          food: t.food,
          photo: p(n),
          loading: p(u),
          failed: p(d),
          class: "vb-food-card-image",
          label: !1
        }, null, 8, ["food", "photo", "loading", "failed"]),
        e("div", Cc, [
          e("span", Ac, o(t.food.categoryName), 1),
          e("h3", null, o(p(en)(t.food)), 1),
          e("p", null, o(p(Mn)(t.food)), 1),
          t.food.source ? (l(), a("dl", Sc, [
            (l(!0), a(M, null, q(p(Xe), (v) => (l(), a("div", {
              key: v.id
            }, [
              e("dt", null, o(v.id === "carbs" ? "碳水" : v.name), 1),
              e("dd", null, [
                T(o(p(nt)(t.food.nutrients[v.id])), 1),
                t.food.nutrients[v.id] != null ? (l(), a("small", Ic, o(v.unit), 1)) : k("", !0)
              ])
            ]))), 128))
          ])) : (l(), a("p", Ec, [
            r[3] || (r[3] = T("按实际配方记录份量", -1)),
            r[4] || (r[4] = e("br", null, null, -1)),
            T(o(p(vl).estimates?.[t.food.key] ? "已保存AI单值估算 · 查看假设" : "营养数据暂缺 · 可记录份量"), 1)
          ]))
        ])
      ], 8, _c),
      e("div", xc, [
        e("span", null, o(t.food.source ? "每 100 克可食部" : "按实际食用份量记录"), 1),
        t.food.source ? (l(), a("button", {
          key: 1,
          type: "button",
          "aria-pressed": t.compared,
          class: $e({ selected: t.compared }),
          onClick: r[2] || (r[2] = (v) => i.$emit("compare", t.food.key))
        }, [
          z(V, {
            name: t.compared ? "check" : "plus",
            size: 13
          }, null, 8, ["name"]),
          T(o(t.compared ? "已选对比" : "加入对比"), 1)
        ], 10, jc)) : (l(), a("button", {
          key: 0,
          type: "button",
          onClick: r[1] || (r[1] = (v) => i.$emit("detail", t.food.key))
        }, "查看与记录 →"))
      ])
    ]));
  }
}, Uc = /* @__PURE__ */ JSON.parse(`[{"key":"01","category":"谷类","filename":"category-01.jpg","title":"Whole wheat grain flour being scooped.jpg","author":"Margaret Hoogstrate","sourceUrl":"https://commons.wikimedia.org/wiki/File:Whole_wheat_grain_flour_being_scooped.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"Whole wheat flour being scooped. Because the whole grain is used, darker colored flakes of bran are visible in the flour. Deutsch: Vollkornweizenmehl wird geschöpft. Da das ganze Korn verwendet wird, sind dunkler gefärbte Kleieschüppchen im Mehl sichtbar. Dieses Mehl wurde in einer Mühle in Schiedam in den Niederlanden gemahlen. Es werden keine Konservierungs- oder Zusatzstoffe verwendet. This flo","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Whole_wheat_grain_flour_being_scooped.jpg/960px-Whole_wheat_grain_flour_being_scooped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"02","category":"薯类","filename":"category-02.jpg","title":"Potato (3780830486).jpg","author":"ben dalton from leeds, uk","sourceUrl":"https://commons.wikimedia.org/wiki/File:Potato_(3780830486).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"these are all experiments with a curved paper background and white bin-liner to diffuse natural light from a window. more to come :) &lt;a href=\\"https://creativecommons.org/publicdomain/zero/1.0/\\" rel=\\"noreferrer nofollow\\"&gt;CC0&lt;/a&gt; To the extent possible under law, &lt;a href=\\"http://bendalton.noii.net/\\" rel=\\"noreferrer nofollow\\"&gt;Ben Dalton&lt;/a&gt; has waived all copyright and related or neighbouring rights to this photo. You can link back to this page if you would like to credit Ben for taking the photo, but you don't have to. However, if you would like to embed the copy of this photo that is hosted on Flickr in outside web sites, you must follow &lt;a href=\\"https://www.flickr.com/guidelines.gne\\"&gt;Flickr's hosting guidelines&lt;/a&gt;.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Potato_%283780830486%29.jpg/1280px-Potato_%283780830486%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"03","category":"豆类","filename":"category-03.jpg","title":"Cooked soybeans on plate.jpg","author":"rawpixel","sourceUrl":"https://commons.wikimedia.org/wiki/File:Cooked_soybeans_on_plate.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Cooked soybeans on plate","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cooked_soybeans_on_plate.jpg/960px-Cooked_soybeans_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"04","category":"蔬菜","filename":"category-04.jpg","title":"Basket with vegetables 2017 G1.jpg","author":"George Chernilevsky","sourceUrl":"https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Basket with vegetables. Cucumbers, vegetable marrows and bush pumpkins. Ukraine, Vinnytsia Oblast, Vinnytsia Raion.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Basket_with_vegetables_2017_G1.jpg/960px-Basket_with_vegetables_2017_G1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"05","category":"菌藻","filename":"category-05.jpg","title":"Lentinula edodes 20101113 a.jpg","author":"Batholith (talk)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lentinula_edodes_20101113_a.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Shiitake. Binomial name: Lentinula edodes","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lentinula_edodes_20101113_a.jpg/960px-Lentinula_edodes_20101113_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"06","category":"水果","filename":"category-06.jpg","title":"Assortment of fruit.jpg","author":"Daniel Sone (Photographer)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Assortment_of_fruit.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Title Assortment of Fruit Description An assortment of fruits, including, strawberries, blueberries, pineapple, raspberries, blackberries, grapes and cantaloupe. Topics/Categories Food and Drink Type Color, Photo Source National Cancer Institute","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Assortment_of_fruit.jpg/960px-Assortment_of_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"07","category":"坚果种子","filename":"category-07.jpg","title":"Mixed Nuts (Alabama Extension).jpg","author":"Alabama Extension","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"ACES | Janet Guynn","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mixed_Nuts_%28Alabama_Extension%29.jpg/960px-Mixed_Nuts_%28Alabama_Extension%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"08","category":"畜肉","filename":"category-08.jpg","title":"Raw beef steak, 2011.jpg","author":"Jellaluna","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_beef_steak,_2011.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Rohes Rindersteak.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Raw_beef_steak%2C_2011.jpg/960px-Raw_beef_steak%2C_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"09","category":"禽肉","filename":"category-09.jpg","title":"Raw chicken thighs.jpg","author":"gran","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"פרגיות עוף","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"10","category":"乳类","filename":"category-10.jpg","title":"Milk 2.jpg","author":"Daria-Yakovleva","sourceUrl":"https://commons.wikimedia.org/wiki/File:Milk_2.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"picture of milk in jug and glasses","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Milk_2.jpg/1280px-Milk_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"11","category":"蛋类","filename":"category-11.jpg","title":"6-Pack-Chicken-Eggs.jpg","author":"Evan-Amos","sourceUrl":"https://commons.wikimedia.org/wiki/File:6-Pack-Chicken-Eggs.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A six pack of organic chicken eggs, from a New York CSA. Included is a mix of white and brown eggs in a standard egg crate.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/960px-6-Pack-Chicken-Eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"12","category":"水产","filename":"category-12.jpg","title":"Raw salmon fillets.jpg","author":"FULVIO_TOGNON","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_salmon_fillets.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Raw salmon fillets","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Raw_salmon_fillets.jpg/1280px-Raw_salmon_fillets.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"13","category":"婴幼儿食品","filename":"category-13.jpg","title":"Starting solids - homemade baby food in a bowl.jpg","author":"MAKY.OREL","sourceUrl":"https://commons.wikimedia.org/wiki/File:Starting_solids_-_homemade_baby_food_in_a_bowl.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Homemade baby food, combination of potato puree mixed with mashed salmon and boiled soft pieces of vegetable (parsley) in a plastic bowl with a spoon","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Starting_solids_-_homemade_baby_food_in_a_bowl.jpg/960px-Starting_solids_-_homemade_baby_food_in_a_bowl.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"14","category":"小吃甜饼","filename":"category-14.jpg","title":"Koekjestrommel open.jpg","author":"Pudding4brains","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koekjestrommel_open.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Biscuits Location: Netherlands Keywords: --- nl: Koekjes in koekjestrommel Locatie: Nederland Trefwoorden:","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/8/8c/Koekjestrommel_open.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"},{"key":"15","category":"速食","filename":"category-15.jpg","title":"Lobster instant noodle.jpg","author":"Ruocaled","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lobster_instant_noodle.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"a bowl of instant noodles with lobster.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/960px-Lobster_instant_noodle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"16","category":"无酒精饮料","filename":"category-16.jpg","title":"Orange juice 1 edit1.jpg","author":"Agency of the United States Department of Agriculture Edited Version by: Arad","sourceUrl":"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A glass of Orange juice.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"17","category":"含酒精饮料","filename":"category-17.jpg","title":"Wine being poured into a glass.jpg","author":"Fabio Ingrosso","sourceUrl":"https://commons.wikimedia.org/wiki/File:Wine_being_poured_into_a_glass.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"A red wine being poured into a wine glass to serve","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"18","category":"糖蜂蜜蜜饯","filename":"category-18.jpg","title":"Dipper stick and honey in a jar.jpg","author":"Shixart1985","sourceUrl":"https://commons.wikimedia.org/wiki/File:Dipper_stick_and_honey_in_a_jar.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Dipper stick and honey in a jar","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dipper_stick_and_honey_in_a_jar.jpg/960px-Dipper_stick_and_honey_in_a_jar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"19","category":"油脂","filename":"category-19.jpg","title":"Bottle of olive oil.jpg","author":"margenauer from Pixabay","sourceUrl":"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"A glass bottle of olive oil","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Bottle_of_olive_oil.jpg/960px-Bottle_of_olive_oil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"20","category":"调味","filename":"category-20.jpg","title":"Spices (5466679811).jpg","author":"Jules Morgan from Montreal, Canada","sourceUrl":"https://commons.wikimedia.org/wiki/File:Spices_(5466679811).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"spices","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/e/ed/Spices_%285466679811%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"}]`), Dc = { class: "vb-food-hub" }, Rc = { class: "vb-page-title" }, Pc = ["aria-expanded"], Nc = { class: "vb-glass vb-food-search-hero" }, Tc = { class: "vb-icon-badge" }, Oc = { class: "vb-food-search-input" }, Mc = {
  key: 1,
  class: "vb-food-suggestions"
}, zc = ["onClick"], Fc = { class: "vb-recommended" }, Lc = ["onClick"], Bc = {
  key: 0,
  class: "vb-glass vb-food-ask"
}, Vc = { class: "vb-section-heading" }, qc = {
  key: 0,
  class: "vb-comparison-chips"
}, Gc = ["onClick"], Jc = { class: "vb-field" }, Hc = { class: "vb-ask-bottom" }, Wc = ["disabled"], Kc = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Yc = {
  key: 2,
  class: "vb-ai-answer"
}, Xc = {
  key: 0,
  class: "vb-data-note"
}, Qc = { class: "vb-answer-foods" }, Zc = ["onClick"], ev = { class: "vb-data-note" }, tv = { class: "vb-data-note" }, nv = {
  key: 1,
  class: "vb-compare-bar"
}, lv = ["onClick"], av = {
  key: 2,
  class: "vb-data-note",
  role: "status"
}, sv = { class: "vb-food-results-grid" }, ov = { class: "vb-section-heading vb-category-heading" }, iv = { class: "vb-food-category-grid" }, rv = ["onClick"], uv = ["src", "alt"], dv = { class: "vb-food-results-top" }, cv = { class: "vb-food-filter" }, vv = { key: 0 }, mv = ["onClick"], pv = { key: 1 }, bv = ["value"], fv = { class: "vb-food-results-grid" }, gv = {
  key: 0,
  class: "vb-glass vb-food-empty"
}, yv = {
  key: 1,
  class: "vb-food-pagination",
  "aria-label": "食物列表分页"
}, hv = ["disabled"], kv = ["disabled"], wv = {
  key: 5,
  class: "vb-food-source-note vb-reference-samples"
}, $v = { class: "vb-reference-sample-list" }, _v = ["onClick"], Cv = { key: 0 }, Av = { class: "vb-food-source-note" }, Sv = ["href"], Iv = ["href"], Ev = {
  __name: "FoodBrowserPage",
  emits: ["detail"],
  setup(t) {
    const s = U(""), n = U(""), u = U(""), d = U(""), i = U("relevance"), r = U(1), v = U(!1), c = U([]), m = U(""), $ = U(!1), P = U(""), f = U(!1), b = U(null), g = U(""), y = rn, _ = new Set(rn.map((X) => X.key)), C = new Set(Xl.map((X) => X.key)), j = H(() => n.value ? un(n.value).map((X) => X.food).filter((X) => C.has(X.key) && !_.has(X.key)) : []);
    function L(X, S = yt.length) {
      return un(X).map((w) => w.food).filter((w) => _.has(w.key)).slice(0, S);
    }
    const G = H(() => s.value.trim() ? L(s.value, yt.length).slice(0, 5) : []), J = (X) => y.filter((S) => S.category === X).length, ae = rn.length, F = [...new Map(["白菜", "西兰花", "西红柿", "胡萝卜", "苹果", "香蕉", "蓝莓", "米饭", "牛奶", "鸡蛋", "豆腐", "鸡胸肉"].map((X) => {
      const S = un(X).map((w) => w.food).filter((w) => _.has(w.key));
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
    function he(X = s.value) {
      s.value = X.trim(), n.value = s.value, u.value = "", d.value = "", r.value = 1, v.value = !1;
    }
    function pe(X) {
      u.value = X, n.value = "", s.value = "", d.value = "", r.value = 1, i.value = "relevance";
    }
    function Ae() {
      u.value = "", n.value = "", s.value = "", d.value = "", r.value = 1;
    }
    function xe(X) {
      m.value = "", c.value.includes(X) ? c.value = c.value.filter((S) => S !== X) : c.value.length < 2 ? c.value.push(X) : m.value = "每次选择两种食物进行比较。";
    }
    async function Ie() {
      if (!(f.value || !P.value.trim())) {
        f.value = !0, g.value = "", b.value = null;
        try {
          b.value = await lt("ask", { question: P.value.trim(), foodIds: c.value });
        } catch (X) {
          g.value = X.message;
        } finally {
          f.value = !1;
        }
      }
    }
    return (X, S) => (l(), a("div", Dc, [
      e("div", Rc, [
        e("div", null, [
          S[14] || (S[14] = e("h1", null, "食物浏览与查询", -1)),
          e("p", null, o(p(ae).toLocaleString()) + " 项有照片的食材与菜式，按名称搜索，打开卡片查看营养与来源。", 1)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet",
          "aria-expanded": $.value,
          onClick: S[0] || (S[0] = (w) => $.value = !$.value)
        }, [
          z(V, {
            name: "sparkles",
            size: 17
          }),
          S[15] || (S[15] = T("问 AI", -1))
        ], 8, Pc)
      ]),
      e("section", Nc, [
        e("span", Tc, [
          z(V, {
            name: "search",
            size: 23
          })
        ]),
        S[18] || (S[18] = e("div", null, [
          e("h2", null, "今天想了解哪一种食物？")
        ], -1)),
        e("form", {
          class: "vb-food-search-form",
          onSubmit: S[3] || (S[3] = at((w) => he(), ["prevent"]))
        }, [
          e("div", Oc, [
            z(V, {
              name: "search",
              size: 19
            }),
            oe(e("input", {
              "onUpdate:modelValue": S[1] || (S[1] = (w) => s.value = w),
              type: "search",
              placeholder: "试试香蕉、西红柿、鸡胸肉…",
              "aria-label": "食物查询关键词",
              autocomplete: "off",
              onFocus: S[2] || (S[2] = (w) => v.value = !0)
            }, null, 544), [
              [ke, s.value]
            ]),
            s.value ? (l(), a("button", {
              key: 0,
              type: "button",
              class: "vb-icon-button",
              "aria-label": "清空食物查询",
              onClick: Ae
            }, [
              z(V, {
                name: "close",
                size: 15
              })
            ])) : k("", !0),
            v.value && G.value.length ? (l(), a("div", Mc, [
              (l(!0), a(M, null, q(G.value, (w) => (l(), a("button", {
                key: w.key,
                type: "button",
                onClick: (h) => he(w.name)
              }, [
                T(o(w.name), 1),
                e("small", null, o(w.state), 1)
              ], 8, zc))), 128))
            ])) : k("", !0)
          ]),
          S[16] || (S[16] = e("button", {
            class: "vb-button vb-button-primary",
            type: "submit"
          }, "搜索", -1))
        ], 32),
        e("div", Fc, [
          S[17] || (S[17] = e("span", null, "推荐搜索", -1)),
          (l(), a(M, null, q(["香蕉", "白菜", "燕麦", "鸡胸肉", "鸡蛋"], (w) => e("button", {
            key: w,
            type: "button",
            onClick: (h) => he(w)
          }, o(w), 9, Lc)), 64))
        ])
      ]),
      $.value ? (l(), a("section", Bc, [
        e("div", Vc, [
          S[19] || (S[19] = e("div", null, [
            e("span", { class: "vb-small-label" }, "以数据库为依据"),
            e("h2", null, "问问 AI，读懂食物数据")
          ], -1)),
          z(V, { name: "sparkles" })
        ]),
        S[23] || (S[23] = e("p", { class: "vb-data-note" }, "问题与相关数据库条目会发送给维衡 AI。数值来自食物库，AI 负责解释。", -1)),
        c.value.length ? (l(), a("div", qc, [
          (l(!0), a(M, null, q(c.value, (w) => (l(), a("button", {
            key: w,
            type: "button",
            onClick: (h) => xe(w)
          }, o(p(ue)[w].name) + " ×", 9, Gc))), 128))
        ])) : k("", !0),
        e("form", {
          onSubmit: at(Ie, ["prevent"])
        }, [
          e("label", Jc, [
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
          e("div", Hc, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: S[5] || (S[5] = (w) => P.value = c.value.length === 2 ? "这两种食物的蛋白质有什么区别？" : "100 克香蕉大约有多少热量？")
            }, "填入示例问题"),
            e("button", {
              type: "submit",
              class: "vb-button vb-button-primary",
              disabled: f.value || !P.value.trim()
            }, o(f.value ? "正在查询与分析…" : "发送问题"), 9, Wc)
          ])
        ], 32),
        g.value ? (l(), a("p", Kc, o(g.value), 1)) : k("", !0),
        b.value ? (l(), a("div", Yc, [
          S[21] || (S[21] = e("h3", null, "数据库数值", -1)),
          b.value.database.length ? k("", !0) : (l(), a("p", Xc, "没有匹配的数据库条目，暂无精确营养数值。")),
          e("div", Qc, [
            (l(!0), a(M, null, q(b.value.database, (w) => (l(), a("button", {
              key: w.id,
              type: "button",
              onClick: (h) => X.$emit("detail", w.id)
            }, [
              e("strong", null, o(w.name) + " →", 1),
              e("span", null, o(w.grams) + " 克可食部 · 热量 " + o(p(nt)(w.portion.energy)) + o(w.portion.energy != null ? " kcal" : "") + " · 蛋白质 " + o(p(nt)(w.portion.protein)) + o(w.portion.protein != null ? " g" : ""), 1),
              e("small", null, o(w.source?.name || "原有目录，暂无成分数据"), 1)
            ], 8, Zc))), 128))
          ]),
          S[22] || (S[22] = e("h3", null, "AI 解释", -1)),
          e("p", null, o(b.value.answer.summary), 1),
          e("p", null, o(b.value.answer.explanation), 1),
          e("p", ev, o(b.value.answer.limitations), 1),
          e("small", tv, o(p(vt)(b.value.model)) + " · " + o(new Date(b.value.generatedAt).toLocaleString()), 1)
        ])) : k("", !0)
      ])) : k("", !0),
      c.value.length ? (l(), a("div", nv, [
        e("span", null, "已选 " + o(c.value.length) + " 种食物", 1),
        (l(!0), a(M, null, q(c.value, (w) => (l(), a("button", {
          key: w,
          onClick: (h) => xe(w)
        }, o(p(ue)[w].name) + " ×", 9, lv))), 128)),
        e("button", {
          class: "vb-text-button",
          onClick: S[6] || (S[6] = (w) => {
            $.value = !0, P.value = "这两种食物的蛋白质有什么区别？";
          })
        }, "问 AI 比较 →")
      ])) : k("", !0),
      m.value ? (l(), a("p", av, o(m.value), 1)) : k("", !0),
      !u.value && !n.value ? (l(), a(M, { key: 3 }, [
        S[25] || (S[25] = e("div", { class: "vb-section-heading" }, [
          e("div", null, [
            e("h2", null, "常见食物")
          ])
        ], -1)),
        e("div", sv, [
          (l(), a(M, null, q(F, (w) => z(ol, {
            key: w.key,
            food: w,
            compared: c.value.includes(w.key),
            onDetail: S[7] || (S[7] = (h) => X.$emit("detail", h)),
            onCompare: xe
          }, null, 8, ["food", "compared"])), 64))
        ]),
        e("div", ov, [
          e("div", null, [
            S[24] || (S[24] = e("h2", null, "按类别探索", -1)),
            e("p", null, o(p(y).length.toLocaleString()) + " 项食材与菜式，每项都有直接展示的真实照片。", 1)
          ])
        ]),
        e("div", iv, [
          (l(!0), a(M, null, q(p(Ql).filter((w) => J(w.id) > 0), (w) => (l(), a("button", {
            key: w.id,
            type: "button",
            class: "vb-food-category-card",
            onClick: (h) => pe(w.id)
          }, [
            e("img", {
              src: w.image,
              alt: w.name + "分类示意图",
              loading: "lazy"
            }, null, 8, uv),
            e("span", null, [
              e("small", null, o(J(w.id).toLocaleString()) + " 种食物", 1),
              e("strong", null, o(w.name), 1),
              e("em", null, [
                T(o(w.description) + " ", 1),
                z(V, {
                  name: "arrow",
                  size: 16
                })
              ])
            ])
          ], 8, rv))), 128))
        ]),
        S[26] || (S[26] = e("p", { class: "vb-photo-library-note" }, "照片已随网站保存。图片作者与许可可以在详情中查看；有可靠成分样本的食物显示营养值，其余保持未知。", -1))
      ], 64)) : (l(), a(M, { key: 4 }, [
        e("div", dv, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: Ae
          }, [
            z(V, {
              name: "back",
              size: 15
            }),
            S[27] || (S[27] = T("分类总览", -1))
          ]),
          e("h2", null, o(u.value ? p(Kn)[u.value].name : "“" + n.value + "”的食物照片与营养资料"), 1),
          e("span", null, o(ve.value.length.toLocaleString()) + " 个结果 · 每 100 克可食部", 1)
        ]),
        e("div", cv, [
          ge.value.length <= 10 ? (l(), a("div", vv, [
            e("button", {
              class: $e({ selected: !d.value }),
              onClick: S[8] || (S[8] = (w) => d.value = "")
            }, "全部", 2),
            (l(!0), a(M, null, q(ge.value, (w) => (l(), a("button", {
              key: w,
              class: $e({ selected: d.value === w }),
              onClick: (h) => d.value = w
            }, o(w), 11, mv))), 128))
          ])) : (l(), a("label", pv, [
            S[29] || (S[29] = T("筛选", -1)),
            oe(e("select", {
              "onUpdate:modelValue": S[9] || (S[9] = (w) => d.value = w),
              "aria-label": "食物类型筛选"
            }, [
              S[28] || (S[28] = e("option", { value: "" }, "全部类型", -1)),
              (l(!0), a(M, null, q(ge.value, (w) => (l(), a("option", {
                key: w,
                value: w
              }, o(w), 9, bv))), 128))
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
              Bl('<option value="relevance">默认顺序</option><option value="energy:asc">热量从低到高</option><option value="energy:desc">热量从高到低</option><option value="protein:desc">蛋白质从高到低</option><option value="fiber:desc">膳食纤维从高到低</option><option value="name:asc">名称</option>', 6)
            ])], 512), [
              [ze, i.value]
            ])
          ])
        ]),
        e("div", fv, [
          (l(!0), a(M, null, q(Z.value, (w) => (l(), ce(ol, {
            key: w.key,
            food: w,
            compared: c.value.includes(w.key),
            onDetail: S[11] || (S[11] = (h) => X.$emit("detail", h)),
            onCompare: xe
          }, null, 8, ["food", "compared"]))), 128))
        ]),
        ve.value.length ? k("", !0) : (l(), a("div", gv, [
          z(V, {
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
        me.value > 1 ? (l(), a("nav", yv, [
          e("button", {
            disabled: r.value === 1,
            onClick: S[12] || (S[12] = (w) => r.value--)
          }, "上一页", 8, hv),
          e("span", null, "第 " + o(r.value) + " / " + o(me.value) + " 页", 1),
          e("button", {
            disabled: r.value === me.value,
            onClick: S[13] || (S[13] = (w) => r.value++)
          }, "下一页", 8, kv)
        ])) : k("", !0)
      ], 64)),
      n.value && j.value.length ? (l(), a("details", wv, [
        e("summary", null, "其他营养数据样本 · " + o(j.value.length.toLocaleString()) + " 条", 1),
        S[34] || (S[34] = e("p", null, "细分品种、品牌和加工状态的原始成分样本仍保留。请按你实际食用的食物选择；这些数据样本可能没有单独配图。", -1)),
        e("div", $v, [
          (l(!0), a(M, null, q(j.value.slice(0, 80), (w) => (l(), a("button", {
            key: w.key,
            type: "button",
            onClick: (h) => X.$emit("detail", w.key)
          }, [
            e("strong", null, o(w.name), 1),
            e("span", null, o(w.source?.name || "食物记录目录") + " · 查看数据 →", 1)
          ], 8, _v))), 128))
        ]),
        j.value.length > 80 ? (l(), a("p", Cv, "当前显示前80条，请增加名称或加工状态关键词缩小范围。")) : k("", !0)
      ])) : k("", !0),
      e("details", Av, [
        S[35] || (S[35] = e("summary", null, "数据口径与图片署名", -1)),
        S[36] || (S[36] = e("p", null, "营养数据来自 USDA SR28（2016 年 5 月修订，公有领域），展示的是对应品种、生熟和加工状态的数据库样本。原目录中没有准确对应的数据保持缺失，不能视为 0。旧记录需确认具体参考条目后参与营养计算。分类结构参考 HowToEat。食物卡片直接使用固定保存的真实照片，不在用户浏览时自动选择搜索引擎结果。照片与名称关联依据来自具体图片说明、百科食物条目或逐项绑定；作者、来源和许可保留在详情中。食材参考照片不证明营养样本具体品牌或品种；扩展样本保留完整英文描述，中文为食材类别提示；校园混合菜尚无配方时保持营养未知。", -1)),
        S[37] || (S[37] = e("p", null, "碳水采用差减法，含膳食纤维；维 A 为 μg RAE，叶酸为 μg DFE。配方、产地和做法会造成差异。婴幼儿食品类仅为成分查询，不提供婴幼儿膳食推荐。", -1)),
        S[38] || (S[38] = e("p", null, "每项食物照片的作者、原图链接和许可均在食物详情中显示。", -1)),
        S[39] || (S[39] = e("p", null, "分类总览图片：", -1)),
        e("ul", null, [
          (l(!0), a(M, null, q(p(Uc), (w) => (l(), a("li", {
            key: w.key
          }, [
            T(o(p(Kn)[w.key]?.name) + "：", 1),
            e("a", {
              href: w.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, o(w.title), 9, Sv),
            T(" · " + o(w.author) + " · ", 1),
            e("a", {
              href: w.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, o(w.license), 9, Iv),
            T(" · " + o(w.modifications), 1)
          ]))), 128))
        ])
      ])
    ]));
  }
};
function xv(t) {
  return t instanceof Error ? t.message : "Agent 暂时无法完成，请稍后重试。";
}
function jv() {
  const t = U(""), s = U((/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE")), n = U("lunch"), u = U(null), d = U(""), i = U(!1), r = U([]);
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
      u.value = await Ca({
        goal: t.value.slice(0, 500),
        date: s.value,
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
      d.value = xv(b);
    } finally {
      i.value = !1;
    }
  }
  function c() {
    u.value = null, d.value = "", r.value = [];
  }
  return { goal: t, date: s, meal: n, response: u, error: d, busy: i, progress: r, run: v, clear: c };
}
const Uv = [
  ["花生", "peanut", "peanuts", "groundnut"],
  ["奶", "牛奶", "乳", "乳制品", "奶制品", "dairy", "milk", "cheese", "yogurt", "yoghurt", "cream", "butter"],
  ["蛋", "鸡蛋", "egg", "eggs"],
  ["海鲜", "seafood", "鱼虾蟹贝", "鱼", "虾", "蟹", "贝", "fish", "shrimp", "prawn", "crab", "clam", "oyster", "salmon", "tuna", "cod", "squid", "mussel"],
  ["肉类", "肉", "牛肉", "猪肉", "鸡肉", "羊肉", "禽", "beef", "pork", "chicken", "lamb", "turkey", "duck", "meat"],
  ["香菜", "coriander", "cilantro"],
  ["大豆", "豆制品", "soy", "tofu"],
  ["小麦", "wheat"],
  ["坚果", "nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"]
], bn = (t, s = 300) => typeof t == "string" ? t.trim().slice(0, s) : "";
function fn(t = {}) {
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("就餐条件格式不正确。");
  const s = t.budget === null || t.budget === void 0 || t.budget === "" ? null : Number(t.budget);
  if (s !== null && (!Number.isFinite(s) || s <= 0 || s > 1e3)) throw new Error("预算需为0以上、1000元以内。");
  const n = (Array.isArray(t.avoids) ? t.avoids.join("、") : bn(t.avoids)).split(/[,，、;；\n]+/).map((i) => i.trim().replace(/^(不吃|不要|回避|避免|忌口[:：]?)/, "").trim()).filter(Boolean);
  if (n.length > 12 || n.some((i) => i.length > 30)) throw new Error("回避项最多12项，每项不超过30字。");
  const u = t.availableFoods ?? [];
  if (!Array.isArray(u) || u.length > 12) throw new Error("可选食物最多12项。");
  const d = u.map((i) => {
    const r = ue[i?.foodId], v = Number(i?.grams), c = i?.price === null || i?.price === void 0 || i?.price === "" ? null : Number(i.price);
    if (!r || !Number.isFinite(v) || v < 0.1 || v > 5e3 || c !== null && (!Number.isFinite(c) || c < 0 || c > 1e3)) throw new Error("请核对可选食物、份量和价格。");
    return { foodId: r.key, name: r.name, grams: v, price: c };
  });
  if (new Set(d.map((i) => i.foodId)).size !== d.length) throw new Error("可选食物不能重复，请修改已有条目的份量。");
  return { budget: s, avoids: [...new Set(n)], preferences: bn(t.preferences, 200), exercise: bn(t.exercise, 200), availableFoods: d, onlyAvailable: d.length > 0 && t.onlyAvailable !== !1 };
}
function Nl(t, s = []) {
  const n = [t?.name, t?.source?.description, ...t?.aliases || []].join(" ").toLowerCase(), u = Ot(n);
  return s.filter((d) => {
    const i = /* @__PURE__ */ new Set([d]);
    for (const r of Uv) if (r.some((v) => Ot(v) === Ot(d))) for (const v of r) i.add(v);
    return [...i].some((r) => /^[a-z ]+$/i.test(r) ? new RegExp("\\b" + r.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b", "i").test(n) : u.includes(Ot(r)));
  });
}
function il(t, s) {
  return !!t && !["13", "17"].includes(t.category) && !Nl(t, s.avoids).length && (!s.onlyAvailable || s.availableFoods.some((n) => n.foodId === t.key));
}
const Dv = {
  class: "vb-glass vb-agent-card",
  "aria-labelledby": "meal-agent-title"
}, Rv = { class: "vb-agent-heading" }, Pv = { class: "vb-icon-badge" }, Nv = { class: "vb-campus-fields" }, Tv = ["max", "disabled"], Ov = ["disabled"], Mv = ["value"], zv = ["disabled"], Fv = ["disabled"], Lv = { class: "vb-analysis-tabs" }, Bv = ["disabled"], Vv = ["disabled", "onClick"], qv = { class: "vb-more-conditions" }, Gv = { class: "vb-agent-goal" }, Jv = ["disabled"], Hv = { class: "vb-campus-fields" }, Wv = ["disabled"], Kv = ["disabled"], Yv = { class: "vb-campus-candidates" }, Xv = { class: "vb-candidate-search" }, Qv = ["disabled"], Zv = ["disabled"], em = ["value"], tm = ["disabled"], nm = { class: "vb-candidate-list" }, lm = ["onUpdate:modelValue", "disabled"], am = ["onUpdate:modelValue", "disabled"], sm = ["disabled", "onClick"], om = {
  key: 0,
  class: "vb-agent-context-optin"
}, im = ["disabled"], rm = { class: "vb-agent-context-optin" }, um = ["disabled"], dm = { class: "vb-agent-context-optin" }, cm = ["disabled"], vm = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, mm = { class: "vb-agent-submit-row" }, pm = ["disabled"], bm = {
  key: 0,
  class: "vb-loading-ring"
}, fm = {
  key: 0,
  class: "vb-agent-progress",
  role: "status",
  "aria-live": "polite"
}, gm = { key: 0 }, ym = {
  key: 1,
  class: "vb-agent-error",
  role: "alert"
}, hm = ["disabled"], km = {
  key: 2,
  class: "vb-agent-error",
  role: "status"
}, wm = { key: 0 }, $m = ["disabled", "onClick"], _m = {
  key: 3,
  class: "vb-agent-plan"
}, Cm = {
  key: 0,
  class: "vb-data-note"
}, Am = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, Sm = {
  key: 2,
  class: "vb-agent-decision",
  "aria-label": "Agent 决策依据"
}, Im = { class: "vb-agent-decision-grid" }, Em = { key: 0 }, xm = { key: 1 }, jm = { class: "vb-agent-plan-heading" }, Um = { class: "vb-eyebrow" }, Dm = { key: 3 }, Rm = { class: "vb-data-note" }, Pm = { key: 0 }, Nm = { key: 1 }, Tm = { class: "vb-agent-items" }, Om = { class: "vb-agent-item-title" }, Mm = ["onClick"], zm = ["onClick"], Fm = {
  key: 0,
  class: "vb-candidate-search"
}, Lm = ["value"], Bm = ["disabled", "onClick"], Vm = { key: 0 }, qm = { class: "vb-agent-grams" }, Gm = ["value", "onInput"], Jm = { class: "vb-data-note" }, Hm = { class: "vb-agent-evidence" }, Wm = { class: "vb-agent-source" }, Km = ["href"], Ym = { key: 1 }, Xm = { key: 0 }, Qm = {
  key: 6,
  class: "vb-agent-decision"
}, Zm = {
  key: 7,
  class: "vb-agent-notes"
}, ep = {
  key: 8,
  class: "vb-agent-notes is-caution"
}, tp = { class: "vb-agent-trace" }, np = { class: "vb-agent-confirm" }, lp = ["disabled"], ap = {
  __name: "MealPlanningAgent",
  props: { profile: Object, nutrition: Object, preferences: String, flags: Array, records: Array },
  emits: ["confirm"],
  setup(t, { emit: s }) {
    const n = t, u = s, d = Sn("pushUndo", () => {
    }), { goal: i, date: r, meal: v, response: c, error: m, busy: $, progress: P, run: f, clear: b } = jv();
    i.value = "结合我的就餐条件，安排一份食物多样、方便选择的下一餐";
    const g = Et({ budget: "", avoids: "", preferences: n.preferences || "", exercise: "", availableFoods: [], onlyAvailable: !0 }), y = U(-1), _ = U(""), C = U(!1), j = U(!1), L = U(!0), G = U(!1), J = U(""), ae = U(""), F = U(""), K = U(""), ge = [["breakfast", "早餐"], ["lunch", "午餐"], ["dinner", "晚餐"], ["snack", "加餐"]], ve = H(() => F.value.trim() ? jn(F.value, 8) : []), me = H(() => xt((n.records || []).find((B) => B.date === r.value))), Z = H(() => c.value?.status === "ready" ? c.value : null), he = H(() => (Z.value?.plan.items || []).map((B, E) => ({ id: "agent-" + E, foodId: B.foodId, name: B.name, grams: B.grams, meal: B.meal, group: ue[B.foodId]?.group || "snacks", source: "catalogue", estimated: !0, referenceConfirmed: !0 }))), pe = H(() => Z.value?.cost || null), Ae = U(!1);
    let xe = null, Ie = 0;
    Be(() => {
      clearTimeout(xe), Ie++;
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
        g.availableFoods.push({ foodId: B.key, name: B.name, grams: 100, price: "" }), K.value = "", F.value = "";
      }
    }
    async function w(B = null) {
      if (Me("plan")) return;
      J.value = "", C.value = !1, j.value = !1;
      let E;
      try {
        await Ye(g.availableFoods.map((be) => be.foodId));
        const Q = { ...g, availableFoods: g.availableFoods.map((be) => ({ ...be })) };
        B?.id === "expand_foods" && (Q.onlyAvailable = !1), B?.id === "review_avoids" && (Q.avoids = ""), B?.id === "review_budget" && (Q.budget = ""), ae.value = B?.id ? `本次仅按“${B.label}”重解；原条件未改动。` : "", E = fn(Q);
        const ne = E.availableFoods.find((be) => Nl(ue[be.foodId], E.avoids).length);
        if (ne && E.onlyAvailable) throw Error("备选食物“" + ne.name + "”命中回避项，请先移除或修改条件。");
      } catch (Q) {
        J.value = Q.message;
        return;
      }
      const I = Ce();
      await f(n.profile, G.value ? { safetyFlags: (n.flags || []).filter((Q) => ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"].includes(Q)) } : void 0, { conditions: E, ...L.value ? { recordContext: { date: r.value, entries: me.value.map((Q) => ({ foodId: Q.foodId, name: Q.name, grams: Q.grams, meal: Q.meal, referenceConfirmed: Q.referenceConfirmed })) } } : {} }), I === Ce() && c.value?.status === "ready" && qn(I, "plan");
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
      clearTimeout(xe), xe = setTimeout(async () => {
        if (!B.plan.items.length) {
          Ae.value = !1, J.value = "方案至少需要一项食物。";
          return;
        }
        try {
          const I = await lt("meal-recalculate", { items: B.plan.items.map((Q) => ({ foodId: Q.foodId, grams: Q.grams })), conditions: B.conditions, profile: n.profile });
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
    const se = H(() => {
      let B;
      try {
        B = fn(g);
      } catch {
        return [];
      }
      return (B.availableFoods.length && B.onlyAvailable ? B.availableFoods.map((I) => ue[I.foodId]) : yt).filter((I) => I && !I.__summary && I.source && il(I, B) && !Z.value?.plan.items.some((Q) => Q.foodId === I.key)).slice(0, 60);
    });
    async function re(B) {
      const E = _.value, I = Z.value, Q = ue[E];
      if (!I || !Q || !se.value.some((be) => be.key === E)) return;
      try {
        if (await Ye([E]), Z.value !== I || !il(Q, fn(g))) return;
      } catch (be) {
        J.value = be.message || "食物详情读取失败，请重试。";
        return;
      }
      const ne = I.plan.items[B];
      ne && (I.plan.items[B] = { ...ne, foodId: Q.key, name: Q.name, portion: { energy: null, protein: null, carbs: null, fat: null }, reason: "用户从符合当前回避条件的目录中替换；份量沿用，请核对。", sourceName: Q.source?.name || "", source: Q.source?.id || "", missing: ["energy", "protein", "carbs", "fat"].filter((be) => typeof Q.nutrients?.[be] != "number") }, N(), y.value = -1, _.value = "");
    }
    const ye = (B) => typeof B == "number" && Number.isFinite(B) ? B.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) : "暂无数据";
    return (B, E) => (l(), a("section", Dv, [
      e("header", Rv, [
        e("span", Pv, [
          z(V, {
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
        onSubmit: at(w, ["prevent"])
      }, [
        e("div", Nv, [
          e("label", null, [
            E[16] || (E[16] = T("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[0] || (E[0] = (I) => an(r) ? r.value = I : null),
              type: "date",
              max: p(Re)(),
              disabled: p($)
            }, null, 8, Tv), [
              [ke, p(r)]
            ])
          ]),
          e("label", null, [
            E[17] || (E[17] = T("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": E[1] || (E[1] = (I) => an(v) ? v.value = I : null),
              disabled: p($)
            }, [
              (l(), a(M, null, q(ge, ([I, Q]) => e("option", {
                key: I,
                value: I
              }, o(Q), 9, Mv)), 64))
            ], 8, Ov), [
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
            }, null, 8, zv), [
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
            }, null, 8, Fv), [
              [ke, g.avoids]
            ])
          ])
        ]),
        e("div", Lv, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: p($),
            onClick: E[4] || (E[4] = (I) => g.budget = "15")
          }, "预算15元", 8, Bv),
          (l(), a(M, null, q(["清淡", "素食偏好"], (I) => e("button", {
            key: I,
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: p($),
            onClick: (Q) => g.preferences = I
          }, o(I), 9, Vv)), 64)),
          e("span", null, "已选偏好：" + o(g.preferences || "未设置"), 1)
        ]),
        e("details", qv, [
          E[29] || (E[29] = e("summary", null, "更多条件 · 目标、口味、运动与备选食物", -1)),
          e("label", Gv, [
            E[20] || (E[20] = e("span", null, "这餐想怎么安排？", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": E[5] || (E[5] = (I) => an(i) ? i.value = I : null),
              rows: "2",
              maxlength: "500",
              disabled: p($),
              placeholder: "例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐"
            }, null, 8, Jv), [
              [ke, p(i)]
            ])
          ]),
          e("div", Hv, [
            e("label", null, [
              E[21] || (E[21] = T("口味与饮食偏好", -1)),
              oe(e("input", {
                "onUpdate:modelValue": E[6] || (E[6] = (I) => g.preferences = I),
                maxlength: "200",
                placeholder: "例如清淡、喜欢家常菜",
                disabled: p($)
              }, null, 8, Wv), [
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
              }, null, 8, Kv), [
                [ke, g.exercise]
              ])
            ])
          ]),
          e("details", Yv, [
            E[27] || (E[27] = e("summary", null, "我能买到的食物与价格（可选）", -1)),
            E[28] || (E[28] = e("p", null, "从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。", -1)),
            e("div", Xv, [
              oe(e("input", {
                "onUpdate:modelValue": E[8] || (E[8] = (I) => F.value = I),
                "aria-label": "搜索备选食物",
                placeholder: "搜索米饭、鸡肉、豆腐…",
                disabled: p($),
                onInput: E[9] || (E[9] = (I) => K.value = "")
              }, null, 40, Qv), [
                [ke, F.value]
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
                (l(!0), a(M, null, q(ve.value, (I) => (l(), a("option", {
                  key: I.key,
                  value: I.key
                }, o(I.name), 9, em))), 128))
              ], 8, Zv), [
                [ze, K.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: p($) || !K.value,
                onClick: S
              }, "加入备选", 8, tm)
            ]),
            e("div", nm, [
              (l(!0), a(M, null, q(g.availableFoods, (I, Q) => (l(), a("article", {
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
                  }, null, 8, lm), [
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
                  }, null, 8, am), [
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
            g.availableFoods.length ? (l(), a("label", om, [
              oe(e("input", {
                "onUpdate:modelValue": E[11] || (E[11] = (I) => g.onlyAvailable = I),
                type: "checkbox",
                disabled: p($)
              }, null, 8, im), [
                [gt, g.onlyAvailable]
              ]),
              E[26] || (E[26] = e("span", null, "仅从这些备选食物中规划", -1))
            ])) : k("", !0)
          ])
        ]),
        e("label", rm, [
          oe(e("input", {
            "onUpdate:modelValue": E[12] || (E[12] = (I) => L.value = I),
            type: "checkbox",
            disabled: p($)
          }, null, 8, um), [
            [gt, L.value]
          ]),
          e("span", null, [
            T("使用所选日期的 " + o(me.value.length) + " 项已记录食物", 1),
            E[30] || (E[30] = e("small", null, "只发送食物、克数和餐次；备注、照片与聊天不随本次请求发送。", -1))
          ])
        ]),
        e("label", dm, [
          oe(e("input", {
            "onUpdate:modelValue": E[13] || (E[13] = (I) => G.value = I),
            type: "checkbox",
            disabled: p($)
          }, null, 8, cm), [
            [gt, G.value]
          ]),
          E[31] || (E[31] = e("span", null, [
            T("本次附带我已选择的安全提醒"),
            e("small", null, "用于提示核对，不生成疾病或特殊生理人群的营养处方。")
          ], -1))
        ]),
        E[32] || (E[32] = e("p", { class: "vb-data-note" }, "点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。", -1)),
        J.value ? (l(), a("p", vm, o(J.value), 1)) : k("", !0),
        e("div", mm, [
          z(Fn, { kind: "plan" }),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: p($) || !p(i).trim() || p(Me)("plan")
          }, [
            p($) ? (l(), a("span", bm)) : (l(), ce(V, {
              key: 1,
              name: "sparkles",
              size: 16
            })),
            T(o(p($) ? "正在等待真实检索与计算…" : Z.value ? "按当前条件重新规划" : "生成待确认方案"), 1)
          ], 8, pm)
        ])
      ], 32),
      p($) || p(P).length ? (l(), a("div", fm, [
        e("div", null, [
          e("strong", null, o(p($) ? "正在执行；仅展示已完成步骤" : "本次实际执行记录"), 1),
          p($) ? (l(), a("p", gm, "模型响应需要一些时间，完成的工具步骤会陆续显示。")) : k("", !0),
          e("ol", null, [
            (l(!0), a(M, null, q(p(P), (I, Q) => (l(), a("li", { key: Q }, [
              e("strong", null, o(I.label), 1),
              T(" · " + o(I.resultSummary), 1)
            ]))), 128))
          ])
        ])
      ])) : k("", !0),
      p(m) ? (l(), a("div", ym, [
        E[33] || (E[33] = e("strong", null, "没有生成可确认方案", -1)),
        e("p", null, o(p(m)), 1),
        e("button", {
          class: "vb-button vb-button-quiet",
          disabled: p($) || p(Me)("plan"),
          onClick: w
        }, "保留条件并重试", 8, hm)
      ])) : k("", !0),
      p(c)?.status === "needs_evidence" ? (l(), a("div", km, [
        e("p", null, o(p(c).message) + " 可展开“我能买到的食物”换一种具体食材。", 1),
        p(c).diagnostic?.conflicts?.length ? (l(), a("p", wm, "当前约束：" + o(p(c).diagnostic.conflicts.join("；")), 1)) : k("", !0),
        (l(!0), a(M, null, q(p(c).diagnostic?.suggestions || [], (I) => (l(), a("div", {
          key: I.id
        }, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: p($) || !I.canFindCandidate,
            onClick: (Q) => w(I)
          }, o(I.label) + "后重解", 9, $m),
          e("small", null, o(I.canFindCandidate ? "有目录候选，完整方案仍需重新校验" : "仍无目录候选"), 1)
        ]))), 128))
      ])) : k("", !0),
      Z.value ? (l(), a("section", _m, [
        ae.value ? (l(), a("p", Cm, o(ae.value), 1)) : k("", !0),
        j.value ? (l(), a("p", Am, o(Ae.value ? "服务端正在按当前份量重新计算；确认暂不可用。" : "修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。") + o(C.value ? "这批方案已加入草稿，请在饮食记录中继续修改。" : ""), 1)) : k("", !0),
        !j.value && Z.value.validation ? (l(), a("section", Sm, [
          E[36] || (E[36] = e("h3", null, "Agent 决策卡", -1)),
          e("p", null, o(Z.value.nutritionGap?.basis || "本次未提供可用的成人目标"), 1),
          e("div", Im, [
            e("div", null, [
              E[34] || (E[34] = e("strong", null, "全天剩余", -1)),
              Z.value.nutritionGap?.gapAvailable ? (l(), a("ul", Em, [
                (l(!0), a(M, null, q(Z.value.nutritionGap.metrics, (I) => (l(), a("li", {
                  key: I.id
                }, o(I.name) + "：" + o(I.remaining === null ? "未知" : ye(I.remaining) + " " + I.unit), 1))), 128))
              ])) : (l(), a("p", xm, o(Z.value.nutritionGap?.reason), 1))
            ]),
            e("div", null, [
              E[35] || (E[35] = e("strong", null, "工具与校验", -1)),
              e("p", null, "已完成 " + o(Z.value.trace.filter((I) => I.tool !== "read_context").length) + " 步工具与校验 · 修复 " + o(Z.value.validation.repairCount) + " 轮", 1),
              e("ul", null, [
                (l(!0), a(M, null, q(Z.value.validation.checks, (I) => (l(), a("li", {
                  key: I.id
                }, o(I.label) + "：" + o(I.status === "pass" ? "通过" : I.status === "warn" ? "需核对" : "未通过") + " · " + o(I.detail), 1))), 128))
              ])
            ])
          ])
        ])) : k("", !0),
        e("div", jm, [
          e("div", null, [
            e("p", Um, "待确认 · " + o(Z.value.date) + " · " + o(ge.find((I) => I[0] === Z.value.meal)?.[1]), 1),
            e("h3", null, o(Z.value.plan.title), 1)
          ]),
          E[37] || (E[37] = e("span", { class: "vb-pill" }, "确认后只加入草稿", -1))
        ]),
        j.value ? k("", !0) : (l(), a("p", Dm, o(Z.value.plan.summary), 1)),
        e("p", Rm, "本次使用 " + o(Z.value.contextSummary.itemCount) + " 项已记录食物；" + o(Z.value.contextSummary.targetsAvailable ? "已结合档案估算目标" : "档案不完整或不适用成人目标，本次不比较成人配额") + "。记录不保证涵盖全天。", 1),
        pe.value ? (l(), a("div", {
          key: 4,
          class: $e(["vb-campus-cost", { "is-caution": pe.value.status === "over_budget" }])
        }, [
          e("h4", null, o(pe.value.complete ? "按录入价格估算：约 ¥" + ye(pe.value.total) : "价格待确认"), 1),
          pe.value.budget !== null ? (l(), a("p", Pm, "本餐预算 ¥" + o(pe.value.budget) + " · " + o(pe.value.status === "within_budget" ? "按已录入价格估算在预算内" : pe.value.status === "over_budget" ? "当前份量估算超预算，请调整后再确认" : "价格不完整，暂不能判断是否符合预算"), 1)) : k("", !0),
          pe.value.complete ? k("", !0) : (l(), a("p", Nm, "已知价格小计约 ¥" + o(ye(pe.value.knownSubtotal)) + "，其余食物未计价。", 1)),
          e("small", null, o(pe.value.basis) + "。" + o(pe.value.availability) + "。", 1)
        ], 2)) : k("", !0),
        e("div", Tm, [
          (l(!0), a(M, null, q(Z.value.plan.items, (I, Q) => (l(), a("article", {
            key: I.foodId,
            class: "vb-agent-item"
          }, [
            e("div", Om, [
              e("div", null, [
                z(zn, {
                  food: p(ue)[I.foodId],
                  class: "vb-plan-photo",
                  label: !1
                }, null, 8, ["food"]),
                e("h4", null, o(p(en)(p(ue)[I.foodId])), 1),
                e("small", null, o(p(Mn)(p(ue)[I.foodId])), 1),
                e("p", null, o(I.reason), 1)
              ]),
              e("button", {
                type: "button",
                class: "vb-text-button",
                onClick: (ne) => le(Q)
              }, "移除", 8, Mm)
            ]),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (ne) => {
                y.value = Q, _.value = "";
              }
            }, "换一道", 8, zm),
            y.value === Q ? (l(), a("div", Fm, [
              oe(e("select", {
                "onUpdate:modelValue": E[14] || (E[14] = (ne) => _.value = ne),
                "aria-label": "替换食物"
              }, [
                E[38] || (E[38] = e("option", { value: "" }, "选择符合当前回避条件的食物", -1)),
                (l(!0), a(M, null, q(se.value, (ne) => (l(), a("option", {
                  key: ne.key,
                  value: ne.key
                }, o(ne.name), 9, Lm))), 128))
              ], 512), [
                [ze, _.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: !_.value,
                onClick: (ne) => re(Q)
              }, "确认替换", 8, Bm),
              se.value.length ? k("", !0) : (l(), a("p", Vm, "暂无符合条件的替换项，请修改备选食物后重新规划。"))
            ])) : k("", !0),
            e("label", qm, [
              E[39] || (E[39] = T("可食部估算克数", -1)),
              e("input", {
                value: I.grams,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                onInput: (ne) => D(Q, ne.target.value)
              }, null, 40, Gm),
              E[40] || (E[40] = T("克", -1))
            ]),
            e("p", Jm, "本项费用：" + o(pe.value?.breakdown[Q]?.cost == null ? "价格未知" : "约 ¥" + ye(pe.value.breakdown[Q].cost)), 1),
            e("div", Hm, [
              (l(), a(M, null, q([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (ne) => e("small", {
                key: ne.id
              }, o(ne.name) + " " + o(ye(I.portion[ne.id])) + o(I.portion[ne.id] !== null ? " " + ne.unit : ""), 1)), 64))
            ]),
            e("details", Wm, [
              E[42] || (E[42] = e("summary", null, "查看这份食物的依据", -1)),
              e("p", null, "状态：" + o(p(ue)[I.foodId]?.state), 1),
              e("p", null, [
                E[41] || (E[41] = T("来源：", -1)),
                p(ue)[I.foodId]?.source ? (l(), a("a", {
                  key: 0,
                  href: p(ue)[I.foodId].source.url,
                  target: "_blank",
                  rel: "noopener"
                }, o(I.sourceName) + " · " + o(I.source), 9, Km)) : (l(), a("span", Ym, "暂无可核验成分数据"))
              ]),
              e("p", null, o(p(ue)[I.foodId]?.source?.description), 1),
              E[43] || (E[43] = e("p", null, "每100克可食部 × 当前克数 ÷ 100。克数是规划估算，营养数据不是身体检测结果。", -1)),
              I.missing.length ? (l(), a("p", Xm, "缺失指标：" + o(I.missing.join("、")), 1)) : k("", !0)
            ])
          ]))), 128))
        ]),
        j.value ? Z.value.intake && !Ae.value ? (l(), a("div", Qm, [
          E[44] || (E[44] = e("strong", null, "服务端重算小计", -1)),
          (l(), a(M, null, q([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水化合物", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (I) => e("p", {
            key: I.id
          }, o(I.name) + "：" + o(ye(Z.value.intake.totals[I.id]?.value)) + " " + o(I.unit) + o(Z.value.intake.totals[I.id]?.complete ? "" : " · 数据不完整"), 1)), 64))
        ])) : k("", !0) : (l(), ce(Rn, {
          key: 5,
          entries: he.value,
          targets: t.nutrition || {},
          compact: "",
          details: ""
        }, null, 8, ["entries", "targets"])),
        E[49] || (E[49] = e("p", { class: "vb-data-note" }, "原始工具记录对应生成时的方案；编辑后以服务端重算为准。本餐占每日目标的比例不能证明全天达标。", -1)),
        !j.value && Z.value.plan.suggestions.length ? (l(), a("div", Zm, [
          E[45] || (E[45] = e("h4", null, "执行建议", -1)),
          e("ul", null, [
            (l(!0), a(M, null, q(Z.value.plan.suggestions, (I) => (l(), a("li", { key: I }, o(I), 1))), 128))
          ])
        ])) : k("", !0),
        !j.value && Z.value.plan.cautions.length ? (l(), a("div", ep, [
          E[46] || (E[46] = e("h4", null, "需要核对", -1)),
          e("ul", null, [
            (l(!0), a(M, null, q(Z.value.plan.cautions, (I) => (l(), a("li", { key: I }, o(I), 1))), 128))
          ])
        ])) : k("", !0),
        e("details", tp, [
          E[47] || (E[47] = e("summary", null, "原始工具调用与版本", -1)),
          e("ol", null, [
            (l(!0), a(M, null, q(Z.value.trace, (I, Q) => (l(), a("li", { key: Q }, [
              e("strong", null, o(I.label), 1),
              T(" · " + o(I.inputSummary) + " · " + o(I.resultSummary), 1)
            ]))), 128))
          ]),
          e("small", null, o(p(vt)(Z.value.model)) + " · " + o(Z.value.dataVersion) + " · " + o(new Date(Z.value.generatedAt).toLocaleString("zh-CN")), 1)
        ]),
        z(bl),
        e("div", np, [
          E[48] || (E[48] = e("p", null, "仅在确认后加入“本次选择”。实际吃过后，在饮食记录中核对并保存当天记录。", -1)),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: C.value || X.value,
            onClick: h
          }, o(C.value ? "已加入草稿" : "确认并加入饮食草稿"), 9, lp)
        ])
      ])) : k("", !0)
    ]));
  }
}, sp = /* @__PURE__ */ Qe(ap, [["__scopeId", "data-v-f23d6968"]]), op = { class: "vb-page-title" }, ip = {
  key: 0,
  class: "vb-glass vb-plan-context"
}, rp = { class: "vb-glass vb-record-prompt" }, up = /* @__PURE__ */ rt({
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
    return (s, n) => (l(), a(M, null, [
      e("div", op, [
        n[4] || (n[4] = e("div", null, [
          e("h1", null, "膳食方案"),
          e("p", null, "结合身体档案、饮食记录与就餐条件，安排更适合自己的下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-soft",
          onClick: n[0] || (n[0] = (u) => s.$emit("navigate", "profile"))
        }, "调整档案与饮食偏好")
      ]),
      t.nutrition ? k("", !0) : (l(), a("section", ip, [...n[5] || (n[5] = [
        e("div", null, [
          e("h2", null, "可以先选餐，再逐步完善档案"),
          e("p", null, "身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。")
        ], -1)
      ])])),
      z(sp, {
        profile: t.profile || void 0,
        nutrition: t.nutrition || void 0,
        preferences: t.preferences,
        flags: t.flags,
        records: t.records,
        onConfirm: n[1] || (n[1] = (u) => s.$emit("add-plan", u))
      }, null, 8, ["profile", "nutrition", "preferences", "flags", "records"]),
      e("section", rp, [
        n[6] || (n[6] = e("div", null, [
          e("h3", null, "从下一餐，回到真实记录"),
          e("p", null, "方案不代表已经吃过；食物、配料、价格与实际份量需要你核对。")
        ], -1)),
        e("button", {
          class: "vb-text-button",
          onClick: n[2] || (n[2] = (u) => s.$emit("navigate", "diary"))
        }, "去记录实际饮食 →"),
        e("button", {
          class: "vb-text-button",
          onClick: n[3] || (n[3] = (u) => s.$emit("navigate", "about"))
        }, "查看参考资料 →")
      ])
    ], 64));
  }
}), dp = { class: "vb-page-title" }, cp = { class: "vb-glass vb-profile-details" }, vp = { class: "vb-section-heading" }, mp = { class: "vb-pill" }, pp = { key: 0 }, bp = { key: 1 }, fp = { class: "vb-profile-settings" }, gp = { class: "vb-glass" }, yp = { class: "vb-section-heading" }, hp = { class: "vb-field" }, kp = ["value"], wp = { class: "vb-glass" }, $p = { class: "vb-section-heading" }, _p = ["checked", "onChange"], Cp = {
  __name: "ProfilePage",
  props: { profile: Object, nutrition: Object, flags: Array, preferences: String },
  emits: ["edit", "update:flags", "update:preferences"],
  setup(t, { emit: s }) {
    const n = t, u = H(() => In.find((v) => v.key === n.profile.activity)), d = s, i = ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"];
    function r(v, c, m) {
      d("update:flags", c ? [...m, v] : m.filter(($) => $ !== v));
    }
    return (v, c) => (l(), a(M, null, [
      e("div", dp, [
        c[3] || (c[3] = e("div", null, [
          e("h1", null, "个人档案"),
          e("p", null, "身体档案支持整体跳过。主页支持0—120岁年龄段参考卡片；婴幼儿、青少年和高龄采用对应分组并注明范围，资料缺失时保持未知。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: c[0] || (c[0] = (m) => v.$emit("edit"))
        }, [
          z(V, {
            name: "edit",
            size: 17
          }),
          c[2] || (c[2] = T("修改基础档案", -1))
        ])
      ]),
      e("section", cp, [
        e("div", vp, [
          c[4] || (c[4] = e("h2", null, "基础信息", -1)),
          e("span", mp, o(p(De) ? p(Bt) === "synced" ? "账号已同步" : "本机保存 · 账号同步状态见账号面板" : "游客本地保存"), 1)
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
          t.profile.age === 0 ? (l(), a("div", pp, [
            c[7] || (c[7] = e("dt", null, "月龄", -1)),
            e("dd", null, o(t.profile.ageMonths == null || t.profile.ageMonths === "" ? "未填写" : t.profile.ageMonths + " 个月"), 1)
          ])) : k("", !0),
          t.profile.physiologicalStage && t.profile.physiologicalStage !== "general" ? (l(), a("div", bp, [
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
      e("div", fp, [
        e("section", gp, [
          e("div", yp, [
            c[13] || (c[13] = e("div", null, [
              e("h2", null, "饮食偏好"),
              e("p", null, "记下喜欢、回避或需要核对的食物")
            ], -1)),
            z(V, { name: "bowl" })
          ]),
          e("label", hp, [
            c[14] || (c[14] = e("span", { class: "vb-sr-only" }, "饮食偏好备注", -1)),
            e("textarea", {
              value: t.preferences,
              rows: "5",
              maxlength: "200",
              placeholder: "如：偏爱家常菜，不喜欢香菜…",
              onInput: c[1] || (c[1] = (m) => v.$emit("update:preferences", m.target.value))
            }, null, 40, kp)
          ]),
          c[15] || (c[15] = e("p", { class: "vb-section-note" }, "用于饮食备忘和下一餐默认偏好；显式忌口请在规划中单独填写，不能自动验证过敏原。", -1))
        ]),
        e("section", wp, [
          e("div", $p, [
            c[16] || (c[16] = e("div", null, [
              e("h2", null, "需要谨慎核对的情况"),
              e("p", null, "可选，用于显示相应安全提醒")
            ], -1)),
            z(V, { name: "shield" })
          ]),
          (l(), a(M, null, q(i, (m) => e("label", {
            key: m,
            class: "vb-check-row"
          }, [
            e("input", {
              type: "checkbox",
              checked: t.flags.includes(m),
              onChange: ($) => r(m, $.target.checked, t.flags)
            }, null, 40, _p),
            e("span", null, o(m), 1)
          ])), 64)),
          c[17] || (c[17] = e("p", { class: "vb-section-note" }, "勾选孕期或哺乳期后暂停通用目标，需匹配专门参考；其他标记用于提醒核对，不自动调整处方。", -1)),
          c[18] || (c[18] = e("p", { class: "vb-section-note" }, "保存饮食记录后自动生成 AI 分析；调用按会员页积分规则计费。", -1)),
          c[19] || (c[19] = e("p", { class: "vb-section-note" }, "选择照片后自动识别食物并估算重量，核对后确认加入记录。", -1))
        ])
      ])
    ], 64));
  }
}, Ap = {
  key: 0,
  class: "vb-page-title"
}, Sp = { class: "vb-local-chip" }, Ip = {
  key: 1,
  class: "vb-glass vb-safety-highlight"
}, Ep = { class: "vb-safety-grid" }, xp = { class: "vb-icon-badge" }, jp = {
  __name: "SafetyPage",
  props: { flags: Array, embedded: Boolean },
  setup(t) {
    const s = [["leaf", "先从食物搭配开始", "营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。"], ["shield", "补充剂需单独核对", "膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。"], ["activity", "估算不是身体检测", "BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。"], ["lock", "账号保存与隐私", Un + Dn + " 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。"]];
    return (n, u) => (l(), a(M, null, [
      t.embedded ? k("", !0) : (l(), a("div", Ap, [
        u[1] || (u[1] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "了解边界，安心使用"),
          e("h1", null, "安全中心"),
          e("p", null, "把营养信息作为参考，把自己的实际情况放在前面。")
        ], -1)),
        e("span", Sp, [
          z(V, {
            name: "lock",
            size: 15
          }),
          u[0] || (u[0] = T("本地隐私模式", -1))
        ])
      ])),
      t.flags.length ? (l(), a("section", Ip, [
        z(V, {
          name: "shield",
          size: 25
        }),
        e("div", null, [
          u[2] || (u[2] = e("h2", null, "请让专业人员核对个体需求", -1)),
          e("p", null, "你已标记：" + o(t.flags.join("、")) + "。当前通用目标不覆盖这些特殊情况。", 1)
        ])
      ])) : k("", !0),
      e("div", Ep, [
        (l(), a(M, null, q(s, ([d, i, r]) => e("article", {
          key: i,
          class: "vb-glass"
        }, [
          e("span", xp, [
            z(V, {
              name: d,
              size: 23
            }, null, 8, ["name"])
          ]),
          e("h2", null, o(i), 1),
          e("p", null, o(r), 1)
        ])), 64))
      ]),
      z(bl)
    ], 64));
  }
}, Up = {
  key: 0,
  class: "vb-page-title vb-submission-title"
}, Dp = { class: "vb-glass vb-submission-hero" }, Rp = { class: "vb-submission-hero-copy" }, Pp = { class: "vb-icon-badge" }, Np = {
  class: "vb-submission-stats",
  "aria-label": "食物数据审计概况"
}, Tp = {
  class: "vb-submission-path",
  "aria-label": "产品工作流"
}, Op = { class: "vb-submission-step-top" }, Mp = { class: "vb-icon-badge" }, zp = ["onClick"], Fp = { class: "vb-submission-columns" }, Lp = { class: "vb-glass vb-submission-panel" }, Bp = { class: "vb-submission-boundary" }, Vp = { class: "vb-icon-badge" }, qp = { class: "vb-icon-badge" }, Gp = { class: "vb-icon-badge" }, Jp = { class: "vb-glass vb-submission-panel" }, Hp = { class: "vb-submission-flow" }, Wp = { class: "vb-inline-note" }, Kp = { class: "vb-glass vb-submission-evidence" }, Yp = { class: "vb-submission-evidence-actions" }, Xp = /* @__PURE__ */ rt({
  __name: "SubmissionGuidePage",
  props: {
    embedded: { type: Boolean }
  },
  emits: ["navigate"],
  setup(t) {
    const s = U(!1), n = {
      foodCount: yt.length,
      sourcedCount: yt.filter((d) => !!d.source?.id).length,
      categories: new Set(yt.map((d) => d.category).filter(Boolean)).size
    }, u = [
      { number: "01", title: "查证食物", copy: "按名称、别名和分类检索；查看品种、生熟状态、每 100 克可食部数据和来源。", icon: "search", page: "food", action: "打开食物浏览" },
      { number: "02", title: "生成待确认方案", copy: "Agent 从同一食物库找证据，调用白名单工具读取详情、计算营养并比较目标。", icon: "sparkles", page: "mealplan", action: "打开膳食方案" },
      { number: "03", title: "用户核对并记录", copy: "用户可调整克数、餐次和食物；方案只有确认后才进入本地饮食草稿。", icon: "list", page: "diary", action: "打开饮食记录" },
      { number: "04", title: "回看每日分析", copy: "程序负责汇总营养数值；AI 对当天记录范围、搭配和调整方向作解释。", icon: "report", page: "assessment", action: "查看营养评估" }
    ];
    return (d, i) => (l(), a(M, null, [
      t.embedded ? k("", !0) : (l(), a("div", Up, [
        i[6] || (i[6] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "在线评审入口 · 维衡 AI"),
          e("h1", null, "把营养建议放回真实的一餐"),
          e("p", null, "从可核验的食物数据出发，让 AI 协助理解与规划，并把最终决定留给用户。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: i[0] || (i[0] = (r) => d.$emit("navigate", "mealplan"))
        }, [
          z(V, {
            name: "sparkles",
            size: 17
          }),
          i[5] || (i[5] = T("体验餐食规划 ", -1))
        ])
      ])),
      e("section", Dp, [
        e("div", Rp, [
          e("span", Pp, [
            z(V, {
              name: "leaf",
              size: 22
            })
          ]),
          i[7] || (i[7] = e("div", null, [
            e("h2", null, "让营养计算有依据，让饮食安排更贴近日常。"),
            e("p", null, "面向全年龄段，以饮食记录和营养摄入计算为核心。记录食物与份量，查看能量、维生素和矿物质的已知合计与参考依据，再结合预算、忌口和偏好安排下一餐。不同年龄按适用条件分析，缺失值不补0。")
          ], -1))
        ]),
        e("div", Np, [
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
      e("section", Tp, [
        (l(), a(M, null, q(u, (r) => e("article", {
          key: r.number,
          class: "vb-glass vb-submission-step"
        }, [
          e("div", Op, [
            e("span", null, o(r.number), 1),
            e("span", Mp, [
              z(V, {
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
            z(V, {
              name: "arrow",
              size: 15
            })
          ], 8, zp)
        ])), 64))
      ]),
      e("div", Fp, [
        e("section", Lp, [
          i[14] || (i[14] = e("h2", null, "哪些由程序决定，哪些由 AI 协助", -1)),
          e("div", Bp, [
            e("article", null, [
              e("span", Vp, [
                z(V, { name: "chart" })
              ]),
              i[11] || (i[11] = e("div", null, [
                e("h3", null, "程序与食物库"),
                e("p", null, "食物来源、每 100 克可食部营养值、克数换算和已知小计由目录与程序提供。未知数据保持缺失，并明确标注。")
              ], -1))
            ]),
            e("article", null, [
              e("span", qp, [
                z(V, { name: "sparkles" })
              ]),
              i[12] || (i[12] = e("div", null, [
                e("h3", null, "AI 的工作"),
                e("p", null, "AI 用检索证据解释差异、整理餐食方案和提出可读建议。缺失值估算会单独标明为参考范围，不回写食物库。")
              ], -1))
            ]),
            e("article", null, [
              e("span", Gp, [
                z(V, { name: "check" })
              ]),
              i[13] || (i[13] = e("div", null, [
                e("h3", null, "用户确认"),
                e("p", null, "餐食方案不会自行保存。用户确认食物、克数和餐次后，才加入本地饮食草稿并由用户保存。")
              ], -1))
            ])
          ])
        ]),
        e("section", Jp, [
          i[20] || (i[20] = e("h2", null, "AI 请求与数据保存", -1)),
          e("ol", Hp, [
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
              e("span", null, o(p(Un)) + o(p(Dn)), 1)
            ])
          ]),
          e("p", Wp, [
            z(V, {
              name: "info",
              size: 16
            }),
            i[19] || (i[19] = T("AI 建议用于一般饮食管理，不替代医疗诊断或个体化临床建议。", -1))
          ])
        ])
      ]),
      e("section", Kp, [
        i[23] || (i[23] = e("div", null, [
          e("h2", null, "数据依据和验证入口"),
          e("p", null, "覆盖率来自仓库内可重复执行的数据审计；接口模拟检查与真实模型调用分开记录，未执行真实调用时不会记作通过。")
        ], -1)),
        e("div", Yp, [
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[1] || (i[1] = (r) => d.$emit("navigate", "food"))
          }, [
            z(V, {
              name: "apple",
              size: 16
            }),
            i[21] || (i[21] = T("核对食物来源", -1))
          ]),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[2] || (i[2] = (r) => s.value = !0)
          }, [
            z(V, {
              name: "report",
              size: 16
            }),
            i[22] || (i[22] = T("查看报告样例", -1))
          ])
        ])
      ]),
      s.value ? (l(), ce(ot, {
        key: 1,
        title: "AI 营养报告样例",
        onClose: i[4] || (i[4] = (r) => s.value = !1)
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
            onClick: i[3] || (i[3] = (r) => s.value = !1)
          }, "关闭样例")
        ]),
        _: 1
      })) : k("", !0)
    ], 64));
  }
}), Qp = [
  { id: "health-canada-life-stage", title: "Health Canada / NASEM年龄分组参考", version: "2023能量公式及公开RDA/AI表", volume: "能量、维生素和矿物质公开页面", status: "已接入年龄分组公式和部分参考值", scope: "未成年人按年龄/月龄匹配；活动类别近似对应，不作为治疗或婴儿喂养处方", locator: "按年龄段、性别及指标定位；life-stage-references.json保留原始来源链接", units: "能量kcal/天，身高cm、体重kg；营养素g、mg、μg/天", url: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables.html", kind: "人群参考量与公式" },
  { id: "schofield", title: "FAO/WHO/UNU Schofield静息能量公式", version: "Human energy requirements公开附录", volume: "按年龄和性别分组的体重公式", status: "已接入分组公式，明确高龄外推限制", scope: "儿童及高龄仅作参考展示；79岁以上沿用60岁以上组，不宣称已在百岁人群验证", locator: "FAO公开章节中的年龄分组系数", units: "kcal/天，体重kg", url: "https://www.fao.org/4/y5686e/y5686e07.htm", kind: "公式估算" },
  { id: "usda-sr28", title: "USDA National Nutrient Database, SR28", version: "2016年5月修订", volume: "ABBREV 数据文件", status: "已接入营养数据", scope: "对应美国样本，每100克可食部；并非中国食堂配方", locator: "原始NDB ID与英文描述逐条保留", units: "kcal、g、mg、μg；维A RAE、叶酸DFE", url: "https://fdc.nal.usda.gov/download-datasets/", kind: "食物营养数据" },
  { id: "china-food-6", title: "中国食物成分表", version: "标准版第6版", volume: "第一册、第二册，后续录入须确认具体册次", status: "书目已核对，正文及成分数据待授权接入", scope: "具体品种、生熟和加工状态，以实际条目为准", locator: "中国营养学会出版介绍；未录入书中页码或数值", units: "接入时保留原始单位与可食部口径", url: "https://www.cnsoc.org/learnnews/711901200.html", kind: "待接入食物数据" },
  { id: "dri-2023", title: "中国居民膳食营养素参考摄入量", version: "2023版", volume: "中国营养学会公开成人参考表", status: "已接入部分成人公开参考值，未接入整本书", scope: "本产品仅用于一般健康成年人的公开参考分组", locator: "官网表9—14、20—23；各指标以代码映射与来源说明为准", units: "按指标区分g、mg、μg及RAE、DFE", url: "https://www.cnsoc.org/drpostand/", kind: "人群参考量" },
  { id: "guidelines-2022", title: "中国居民膳食指南", version: "2022", volume: "中国营养学会公开八条膳食准则", status: "已接入公开原则摘要，未接入整本书及受限图示", scope: "具体人群需使用对应指南；本产品面向全年龄段，按适用条件匹配参考", locator: "官网公开“2022版平衡膳食八准则”", units: "原则说明；未新增未经核对的定量目标", url: "https://dg.cnsoc.org/newslist_0402_1.htm", kind: "膳食搭配原则" },
  { id: "sport-textbook", title: "运动营养学教材", version: "待确认", volume: "作者、出版社、版次和章节均待提供", status: "待明确具体书目与授权资料，未接入", scope: "暂不提供竞技训练或特殊运动的个体化营养处方", locator: "无已核实章节或页码", units: "未接入定量目标", url: null, kind: "待接入运动营养参考" },
  { id: "mifflin", title: "Mifflin–St Jeor 静息能量预测公式", version: "1990原研究；本产品采用简化表达", volume: "原始论文", status: "已接入公式", scope: "原研究对象19—78岁；18岁显示粗略估算提示，未成年人及高龄采用独立的年龄分组参考并说明限制", locator: "PubMed PMID 2305711", units: "kcal/天；输入kg、cm、岁", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/", kind: "公式估算" }
], Zp = ["食物多样、合理搭配", "吃动平衡，关注健康体重", "关注蔬果、奶类、全谷和大豆", "鱼禽蛋瘦肉适量搭配", "关注盐、油、糖和饮酒", "规律进餐、足量饮水", "会烹会选，阅读食品标签", "分餐与减少浪费"], eb = [["EAR", "平均需要量", "不能凭单日记录判断个体缺乏。"], ["RNI", "推荐摄入量", "膳食评价和计划的参考，不是补充剂剂量。"], ["AI", "适宜摄入量", "与RNI的制定依据不同，摄入低于AI不直接证明不足。"], ["UL", "可耐受最高摄入量", "是风险边界，不能作为推荐目标。"]], tb = {
  class: "vb-glass vb-evidence-panel",
  "aria-labelledby": "reference-title"
}, nb = { class: "vb-reference-list" }, lb = ["href"], ab = {
  key: 1,
  class: "vb-data-note"
}, sb = { class: "vb-reference-terms" }, ob = {
  __name: "ReferencePanel",
  setup(t) {
    return (s, n) => (l(), a("section", tb, [
      n[8] || (n[8] = e("p", { class: "vb-eyebrow" }, "数据依据与适用范围", -1)),
      n[9] || (n[9] = e("h2", { id: "reference-title" }, "每一种依据，都有明确用途", -1)),
      n[10] || (n[10] = e("p", null, "食物成分数据、个人目标和膳食建议分别注明来源。列出参考书目不代表已经接入整本书。", -1)),
      e("div", nb, [
        (l(!0), a(M, null, q(p(Qp), (u) => (l(), a("details", {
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
          u.url ? (l(), a("a", {
            key: 0,
            href: u.url,
            target: "_blank",
            rel: "noopener noreferrer"
          }, "核对公开来源 ↗", 8, lb)) : (l(), a("p", ab, "等待明确书名、作者、出版社和版本后再核验。"))
        ]))), 128))
      ]),
      e("details", sb, [
        n[4] || (n[4] = e("summary", null, "理解 EAR、RNI、AI 和 UL", -1)),
        (l(!0), a(M, null, q(p(eb), ([u, d, i]) => (l(), a("p", { key: u }, [
          e("strong", null, o(u) + " · " + o(d), 1),
          T("：" + o(i), 1)
        ]))), 128)),
        n[5] || (n[5] = e("p", null, "这些概念用于膳食评价和计划，单日、不完整的记录不能诊断营养缺乏。每天、每周和每100克的口径应分别核对。", -1))
      ]),
      e("details", null, [
        n[6] || (n[6] = e("summary", null, "膳食指南2022公开原则摘要", -1)),
        e("ul", null, [
          (l(!0), a(M, null, q(p(Zp), (u) => (l(), a("li", { key: u }, o(u), 1))), 128))
        ]),
        n[7] || (n[7] = e("p", { class: "vb-data-note" }, "文字为原则摘要，不复制官方膳食宝塔或餐盘图示；不同人群应采用对应指南。", -1))
      ])
    ]));
  }
}, ib = {
  class: "vb-glass vb-trial-panel",
  id: "participate",
  "aria-labelledby": "vb-trial-title"
}, rb = { class: "vb-trial-consent" }, ub = ["disabled"], db = ["onClick"], cb = { class: "vb-trial-actions" }, vb = ["disabled"], mb = ["disabled"], pb = { key: 0 }, bb = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, fb = {
  __name: "TrialParticipationPanel",
  emits: ["navigate"],
  setup(t) {
    const s = U(!1), n = U(""), u = U(null), d = U(""), i = U(""), r = H(() => Pl(u.value)), v = H(() => u.value && r.value.every((y) => y.done >= y.total)), c = { record: "diary", photo: "diary", plan: "mealplan" };
    function m() {
      u.value = Vn(window.localStorage, Ce()), d.value = u.value?.events.find((y) => y.kind === "feedback")?.feedback || "";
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
      $(() => zu(window.localStorage, Ce(), { consented: s.value, independent: n.value === "yes" ? !0 : n.value === "no" ? !1 : null }));
    }
    function f() {
      $(() => Rl(window.localStorage, Ce(), "feedback", { feedback: d.value }));
    }
    function b() {
      $(() => {
        Fu(window.localStorage, Ce()), s.value = !1, n.value = "";
      });
    }
    function g() {
      $(() => {
        const y = URL.createObjectURL(new Blob([Lu(u.value)], { type: "text/csv;charset=utf-8" })), _ = document.createElement("a");
        _.href = y, _.download = "维衡AI-本人匿名试用.csv", _.click(), setTimeout(() => URL.revokeObjectURL(y), 1e3);
      });
    }
    return fe(De, m), Ge(() => {
      m(), window.addEventListener("storage", m);
    }), ul(() => window.removeEventListener("storage", m)), (y, _) => (l(), a("section", ib, [
      _[8] || (_[8] = e("h2", { id: "vb-trial-title" }, "参与试用", -1)),
      _[9] || (_[9] = e("p", null, "面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。", -1)),
      u.value ? (l(), a(M, { key: 1 }, [
        e("p", null, [
          _[6] || (_[6] = e("strong", null, "匿名编号", -1)),
          T(" " + o(u.value.id), 1)
        ]),
        e("ul", null, [
          (l(!0), a(M, null, q(r.value, (C) => (l(), a("li", {
            key: C.kind
          }, [
            e("span", null, o(C.label) + " · " + o(Math.min(C.done, C.total)) + " / " + o(C.total), 1),
            c[C.kind] && C.done < C.total ? (l(), a("button", {
              key: 0,
              class: "vb-text-button",
              onClick: (j) => y.$emit("navigate", c[C.kind])
            }, "前往操作", 8, db)) : k("", !0)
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
        e("div", cb, [
          e("button", {
            class: "vb-button vb-button-quiet",
            disabled: !d.value.trim(),
            onClick: f
          }, "保存反馈", 8, vb),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: !v.value,
            onClick: g
          }, "导出本人试用 CSV", 8, mb),
          e("button", {
            class: "vb-text-button",
            onClick: b
          }, "退出并清除本机试用记录")
        ]),
        v.value ? k("", !0) : (l(), a("p", pb, "完成全部任务后可导出。"))
      ], 64)) : (l(), a(M, { key: 0 }, [
        e("label", rb, [
          oe(e("input", {
            "onUpdate:modelValue": _[0] || (_[0] = (C) => s.value = C),
            type: "checkbox"
          }, null, 512), [
            [gt, s.value]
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
          disabled: !s.value || !n.value,
          onClick: P
        }, "开始试用并生成匿名编号", 8, ub)
      ], 64)),
      i.value ? (l(), a("p", bb, o(i.value), 1)) : k("", !0)
    ]));
  }
}, gb = /* @__PURE__ */ Qe(fb, [["__scopeId", "data-v-068d40f8"]]), yb = { class: "vb-page-title" }, hb = { class: "vb-local-chip" }, kb = { "aria-labelledby": "about-project-heading" }, wb = {
  class: "vb-about-safety",
  "aria-labelledby": "about-safety-heading"
}, $b = {
  class: "vb-glass vb-reset-section",
  "aria-labelledby": "about-reset-heading"
}, _b = {
  key: 0,
  role: "alert"
}, Cb = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, Ab = { class: "vb-reset-actions" }, Sb = ["disabled"], Ib = ["disabled"], Eb = /* @__PURE__ */ rt({
  __name: "AboutPage",
  props: {
    flags: {}
  },
  emits: ["navigate"],
  setup(t) {
    const s = U(!1), n = U(!1), u = U("");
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
          await ca(), window.location.reload();
        } catch {
          u.value = "清理未完成，部分数据可能已清除。请检查浏览器存储权限，关闭其他旧页面后重试。", n.value = !1;
        }
      }
    }
    return (r, v) => (l(), a(M, null, [
      e("div", yb, [
        v[6] || (v[6] = e("div", null, [
          e("h1", null, "关于维衡 AI"),
          e("p", null, "维衡 AI：面向全年龄段的饮食记录与营养分析工具，帮助用户计算能量、宏量营养素、维生素和矿物质摄入，了解饮食结构，并安排下一餐。")
        ], -1)),
        e("span", hb, [
          v[5] || (v[5] = e("span", { class: "vb-status-dot" }, null, -1)),
          T(o(p(De) ? "账号保存 · AI 按需联网" : "游客本地保存 · AI 按需联网"), 1)
        ])
      ]),
      e("section", kb, [
        v[7] || (v[7] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-project-heading" }, "从食物证据到日常建议")
          ])
        ], -1)),
        z(Xp, {
          embedded: "",
          onNavigate: v[0] || (v[0] = (c) => r.$emit("navigate", c))
        })
      ]),
      z(ob),
      z(gb, {
        onNavigate: v[1] || (v[1] = (c) => r.$emit("navigate", c))
      }),
      e("section", wb, [
        v[8] || (v[8] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-safety-heading" }, "使用边界与隐私")
          ])
        ], -1)),
        z(jp, {
          flags: t.flags,
          embedded: ""
        }, null, 8, ["flags"]),
        v[9] || (v[9] = e("p", { class: "vb-section-note" }, "系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。", -1))
      ]),
      e("section", $b, [
        e("div", null, [
          v[10] || (v[10] = e("h2", { id: "about-reset-heading" }, "导出、清除缓存与数据", -1)),
          e("p", null, "导出当前空间的档案与食物记录，不包含备注、照片、附件和聊天。" + o(p(De) ? p(Dn) : p(Un)), 1),
          e("button", {
            class: "vb-text-button",
            onClick: d
          }, "导出档案与食物记录（JSON）"),
          v[11] || (v[11] = e("p", { class: "vb-section-note" }, "重置会删除当前使用空间的档案、记录、草稿、聊天、照片、报告及设置。已登录时同时清除当前账号服务端数据；共用同一游客空间的使用者都会受影响，其他账号空间不清除。", -1)),
          u.value ? (l(), a("p", _b, o(u.value), 1)) : k("", !0)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet vb-reset-button",
          onClick: v[2] || (v[2] = (c) => s.value = !0)
        }, "清空数据并重置")
      ]),
      s.value ? (l(), ce(ot, {
        key: 0,
        title: p(De) ? "确认清空当前账号数据？" : "确认清空当前游客数据？",
        onClose: v[4] || (v[4] = (c) => !n.value && (s.value = !1))
      }, {
        default: st(() => [
          e("p", null, "身体档案、饮食记录、草稿、聊天、照片与附件、AI 报告及偏好设置都会被删除，无法撤销。" + o(p(De) ? "同时会删除此账号保存在本地网站服务端的档案、饮食记录、草稿、膳食方案、文字对话与照片。" : "") + "重置后需要重新建立档案。", 1),
          v[12] || (v[12] = e("p", null, "仅清理当前浏览器当前使用空间；共用同一访客空间的使用者都会受影响。其他账号空间不清除，同一空间的其他页面也会刷新。", -1)),
          u.value ? (l(), a("p", Cb, o(u.value), 1)) : k("", !0),
          e("div", Ab, [
            e("button", {
              class: "vb-button vb-button-quiet",
              disabled: n.value,
              onClick: v[3] || (v[3] = (c) => s.value = !1)
            }, "取消", 8, Sb),
            e("button", {
              class: "vb-button vb-button-primary",
              disabled: n.value,
              onClick: i
            }, o(n.value ? "正在清理…" : "确认清空并重置"), 9, Ib)
          ])
        ]),
        _: 1
      }, 8, ["title"])) : k("", !0)
    ], 64));
  }
}), xb = {
  key: 0,
  class: "vb-glass vb-wechat-recharge",
  "aria-labelledby": "wechat-recharge-title"
}, jb = {
  key: 0,
  class: "vb-demo-banner",
  role: "status"
}, Ub = { id: "wechat-recharge-title" }, Db = { key: 1 }, Rb = { key: 2 }, Pb = ["disabled"], Nb = ["value"], Tb = ["disabled"], Ob = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Mb = {
  key: 4,
  "aria-live": "polite"
}, zb = {
  key: 0,
  class: "vb-demo-banner"
}, Fb = { key: 1 }, Lb = { key: 2 }, Bb = ["disabled"], Vb = ["disabled"], qb = ["src"], Gb = ["disabled"], Ft = "演示支付·本地模拟·不真实扣款", Jb = {
  __name: "WechatCreditRecharge",
  props: { guest: Boolean },
  emits: ["credited", "availability", "mode"],
  setup(t, { emit: s }) {
    const n = s, u = U(!1), d = U([]), i = U(""), r = U(null), v = U(!1), c = U(!1), m = U("");
    let $ = 0, P = !0;
    async function f(L = "", G) {
      const J = await fetch("/api/membership/recharge" + L, { cache: "no-store", ...G ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(G) } : {} }), ae = await J.json();
      if (!J.ok) throw Error(ae.error || "微信扫码服务暂不可用。");
      return ae;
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
    }), (L, G) => !t.guest && d.value.length ? (l(), a("section", xb, [
      u.value ? (l(), a("p", jb, o(Ft))) : k("", !0),
      e("h2", Ub, o(u.value ? "演示开通会员" : "微信扫码开通会员"), 1),
      u.value ? (l(), a("p", Db, o(Ft) + "。下单后可点击本地模拟确认，验证回调、到账和升档。")) : (l(), a("p", Rb, "微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。")),
      e("form", {
        onSubmit: at(C, ["prevent"])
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
            (l(!0), a(M, null, q(d.value, (J) => (l(), a("option", {
              key: J.id,
              value: J.id
            }, o(J.label) + " · " + o(p(qt)(J.fen)), 9, Nb))), 128))
          ], 8, Pb), [
            [ze, i.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: v.value || !i.value
        }, o(u.value ? "创建演示订单" : "生成微信付款码"), 9, Tb)
      ], 32),
      m.value ? (l(), a("p", Ob, o(m.value), 1)) : k("", !0),
      r.value ? (l(), a("div", Mb, [
        u.value ? (l(), a("p", zb, o(Ft) + " · " + o(r.value.status === "paid" ? "演示已完成" : "演示订单"), 1)) : k("", !0),
        r.value.status === "paid" && r.value.startsAt ? (l(), a("p", Fb, o(u.value ? "演示回调已验证，会员时段为" : "已支付，会员时段为") + " " + o(b(r.value.startsAt)) + " 至 " + o(b(r.value.endsAt)) + "（北京时间）。", 1)) : r.value.status === "closed" ? (l(), a("p", Lb, "该付款单已关闭，可以重新生成。")) : r.value.status === "expired" ? (l(), a(M, { key: 3 }, [
          G[3] || (G[3] = e("p", null, "付款码已过期。如果刚付过款，请先查询支付状态。", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: v.value || c.value,
            onClick: _
          }, "查询支付状态", 8, Bb)
        ], 64)) : g() && u.value ? (l(), a(M, { key: 4 }, [
          e("p", null, o(Ft) + " · 展示金额 " + o(p(qt)(r.value.fen)) + "。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: v.value,
            onClick: j
          }, "本地模拟确认 · 不真实扣款", 8, Vb)
        ], 64)) : g() ? (l(), a(M, { key: 5 }, [
          e("p", null, "请用微信扫一扫，确认金额 " + o(p(qt)(r.value.fen)) + "。支付确认后会显示会员有效期。", 1),
          r.value.qr ? (l(), a("img", {
            key: 0,
            src: r.value.qr,
            width: "240",
            height: "240",
            alt: "微信官方扫码付款码"
          }, null, 8, qb)) : k("", !0),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: v.value || c.value,
            onClick: _
          }, "刷新支付状态", 8, Gb)
        ], 64)) : k("", !0)
      ])) : k("", !0)
    ])) : k("", !0);
  }
}, Hb = /* @__PURE__ */ Qe(Jb, [["__scopeId", "data-v-bee6df36"]]), Wb = { class: "vb-membership-page" }, Kb = { class: "vb-section-heading" }, Yb = {
  key: 0,
  class: "vb-eyebrow"
}, Xb = ["disabled"], Qb = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Zb = {
  key: 1,
  role: "status"
}, ef = {
  key: 2,
  class: "vb-glass vb-membership-current",
  "aria-label": "当前积分"
}, tf = { class: "vb-credit-balance" }, nf = { key: 0 }, lf = { key: 0 }, af = ["disabled"], sf = { key: 1 }, of = { key: 0 }, rf = { key: 1 }, uf = {
  key: 3,
  class: "vb-data-note"
}, df = {
  key: 4,
  class: "vb-data-note"
}, cf = {
  key: 5,
  class: "vb-data-note"
}, vf = ["disabled"], mf = { class: "vb-data-note" }, pf = {
  class: "vb-membership-grid",
  role: "radiogroup",
  "aria-label": "选择会员档位"
}, bf = ["id", "value", "checked", "onChange"], ff = ["for"], gf = { key: 0 }, yf = { key: 1 }, hf = { key: 0 }, kf = {
  key: 3,
  class: "vb-pill"
}, wf = ["disabled", "onClick"], $f = {
  key: 6,
  class: "vb-data-note"
}, _f = {
  key: 7,
  class: "vb-data-note"
}, Cf = {
  key: 9,
  class: "vb-glass vb-credit-spending",
  "aria-label": "累计积分消耗"
}, Af = {
  key: 10,
  class: "vb-glass vb-credit-history",
  "aria-labelledby": "credit-history-title"
}, Sf = { class: "vb-data-note" }, If = {
  key: 0,
  class: "vb-credit-table"
}, Ef = { key: 1 }, xf = {
  __name: "MembershipPage",
  setup(t) {
    const s = U(null), n = U(!1), u = U(""), d = U(""), i = U(!1), r = U("production"), v = U(""), c = H(() => v.value || s.value?.tier || "basic"), m = H(() => Ee.value?.balance), $ = (C) => new Date(C).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), P = (C) => Number(C).toLocaleString("zh-CN");
    async function f(C) {
      n.value = !0, u.value = "", d.value = "";
      try {
        s.value = await C();
      } catch (j) {
        u.value = j.message || "积分信息暂不可用。";
      } finally {
        n.value = !1;
      }
    }
    const b = () => f(() => Nn(!0));
    function g() {
      return f(async () => {
        const C = await dn("/claim");
        return d.value = C.ok ? "今日积分已到账。" : C.reason === "already" ? "今日积分已领取。" : "当前档位按月发放积分。", C;
      });
    }
    function y() {
      return f(async () => {
        const C = await dn("/judge-demo");
        return d.value = C.ok ? "评委演示积分已到账。" : "本月评委演示积分已领取。", C;
      });
    }
    const _ = (C) => f(() => dn("/demo-tier", { tier: C }));
    return Ge(b), (C, j) => (l(), a("section", Wb, [
      e("header", Kb, [
        e("div", null, [
          i.value ? k("", !0) : (l(), a("p", Yb, "微信支付暂未开放")),
          j[2] || (j[2] = e("h1", null, "会员与积分", -1)),
          j[3] || (j[3] = e("p", null, "记录、查看、编辑和食物浏览永久免费。已到账积分可累计。", -1))
        ]),
        e("button", {
          class: "vb-button vb-button-soft",
          disabled: n.value,
          onClick: b
        }, "刷新积分", 8, Xb)
      ]),
      u.value ? (l(), a("p", Qb, o(u.value), 1)) : k("", !0),
      d.value ? (l(), a("p", Zb, o(d.value), 1)) : k("", !0),
      s.value ? (l(), a("section", ef, [
        e("div", null, [
          e("p", null, o(s.value.label) + " · 当前积分", 1),
          e("strong", tf, o(P(m.value ?? s.value.balance)), 1),
          j[4] || (j[4] = e("span", null, " 分", -1)),
          s.value.guest ? (l(), a("p", nf, "游客积分绑定当前浏览器，登录账号可以长期保留账号积分。")) : k("", !0)
        ]),
        s.value.dailyClaim ? (l(), a("div", lf, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: n.value || !s.value.todayClaimable,
            onClick: g
          }, o(s.value.todayClaimable ? "领取今日积分" : "明日可领"), 9, af),
          e("p", null, "每天可领 " + o(s.value.dailyClaim) + " 分，按北京时间计算。当天未领不补发。", 1)
        ])) : (l(), a("div", sf, [
          e("p", null, "每月自动发放 " + o(P(s.value.monthlyGrant)) + " 分", 1),
          !s.value.membershipEndsAt || s.value.nextGrantAt < s.value.membershipEndsAt ? (l(), a("small", of, "下次发放 " + o($(s.value.nextGrantAt)) + "（北京时间）", 1)) : k("", !0),
          s.value.membershipEndsAt ? (l(), a("p", rf, "当前会员有效至 " + o($(s.value.membershipEndsAt)) + "（北京时间）", 1)) : k("", !0)
        ]))
      ])) : k("", !0),
      s.value ? (l(), a("p", uf, "调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。")) : k("", !0),
      s.value?.tier === "basic" ? (l(), a("div", df, [
        e("p", null, [
          T("每日可领 " + o(s.value.dailyClaim) + " 分，可用于 " + o(Math.floor(s.value.dailyClaim / p(tt).chat)) + " 次文字问答 或 " + o(Math.floor(s.value.dailyClaim / p(tt).photo)) + " 次照片识别", 1),
          s.value.dailyClaim >= p(tt).plan ? (l(), a(M, { key: 0 }, [
            T(" 或 " + o(Math.floor(s.value.dailyClaim / p(tt).plan)) + " 次膳食方案", 1)
          ], 64)) : (l(), a(M, { key: 1 }, [
            T("；膳食方案需累计积分或升级")
          ], 64)),
          T("。" + o(s.value.todayClaimable ? "今日可领取。" : "今日已领取。"), 1)
        ]),
        e("p", null, [
          j[5] || (j[5] = T("当前余额可负担 ", -1)),
          (l(!0), a(M, null, q(p(tt), (L, G) => (l(), a("span", {
            key: G,
            class: "vb-credit-price"
          }, o(Math.floor((m.value ?? s.value.balance) / L)) + " 次" + o(p(St)[G]), 1))), 128)),
          j[6] || (j[6] = T("，以上次数共享同一余额。", -1))
        ])
      ])) : k("", !0),
      s.value?.judgeDemo ? (l(), a("p", cf, [
        e("span", null, "评委演示积分 · 每月可领 " + o(P(s.value.judgeDemo.amount)) + " 分，按北京时间计算，免费领取。", 1),
        j[7] || (j[7] = T()),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: n.value || !s.value.judgeDemo.claimable,
          onClick: y
        }, o(s.value.judgeDemo.claimable ? "领取评委演示积分" : "本月已领"), 9, vf)
      ])) : k("", !0),
      e("p", mf, [
        (l(!0), a(M, null, q(p(tt), (L, G) => (l(), a("span", {
          key: G,
          class: "vb-credit-price"
        }, o(p(St)[G]) + " " + o(L) + " 分/次", 1))), 128))
      ]),
      e("div", pf, [
        (l(!0), a(M, null, q(p(kl), (L, G) => (l(), a("article", {
          key: G,
          class: $e(["vb-glass vb-tier-card", { "is-selected": c.value === G }])
        }, [
          e("input", {
            id: "membership-tier-" + G,
            class: "vb-tier-radio",
            type: "radio",
            name: "membership-tier",
            value: G,
            checked: c.value === G,
            onChange: (J) => v.value = G
          }, null, 40, bf),
          e("h2", null, [
            e("label", {
              for: "membership-tier-" + G
            }, o(L.label), 9, ff)
          ]),
          L.dailyClaim ? (l(), a("p", gf, [
            j[8] || (j[8] = e("strong", null, "免费", -1)),
            T(" · 普通用户每日领取 " + o(L.dailyClaim) + " 分", 1)
          ])) : k("", !0),
          L.dailyClaim ? (l(), a("p", yf, "游客每日可免费领取 " + o(p(ha)) + " 分。", 1)) : (l(), a(M, { key: 2 }, [
            (l(!0), a(M, null, q(p(wa).filter((J) => J.tier === G), (J) => (l(), a("p", {
              key: J.id
            }, [
              e("strong", null, o(p(qt)(J.fen)), 1),
              T(" / " + o(J.period === "year" ? "年" : "月") + " ", 1),
              J.period === "year" ? (l(), a("span", hf, " · 年付 " + o(p(wl) / 10) + " 折", 1)) : k("", !0)
            ]))), 128)),
            e("p", null, "每月 " + o(P(L.monthlyGrant)) + " 积分", 1),
            e("ul", null, [
              (l(!0), a(M, null, q(p(tt), (J, ae) => (l(), a("li", { key: ae }, "约 " + o(P(Math.floor(L.monthlyGrant / J))) + " 次" + o(p(St)[ae]), 1))), 128))
            ])
          ], 64)),
          s.value?.tier === G ? (l(), a("span", kf, "当前档位")) : s.value?.role === "judge" ? (l(), a("button", {
            key: 4,
            class: "vb-button vb-button-soft",
            disabled: n.value,
            onClick: (J) => {
              v.value = G, _(G);
            }
          }, "切换演示档位", 8, wf)) : k("", !0)
        ], 2))), 128))
      ]),
      j[13] || (j[13] = e("p", { class: "vb-data-note" }, "约当次数按单价换算，实际以消耗为准。", -1)),
      s.value?.guestPhotos ? (l(), a("p", $f, "游客累计可免费识别 " + o(s.value.guestPhotos.limit) + " 次照片，当前剩余 " + o(s.value.guestPhotos.remaining) + " 次。每次包含食物、重量与缺失营养补估，不重复扣费；失败不占次数。免费次数绑定当前浏览器的游客身份，不按天重置。", 1)) : k("", !0),
      i.value && s.value?.guest ? (l(), a("p", _f, o(r.value === "demo" ? "演示支付·本地模拟·不真实扣款。登录后可体验。" : "登录后可扫码开通会员。"), 1)) : k("", !0),
      s.value ? (l(), ce(Hb, {
        key: 8,
        guest: s.value.guest,
        onAvailability: j[0] || (j[0] = (L) => i.value = L),
        onMode: j[1] || (j[1] = (L) => r.value = L),
        onCredited: b
      }, null, 8, ["guest"])) : k("", !0),
      s.value ? (l(), a("section", Cf, [
        j[9] || (j[9] = e("h2", null, "累计已消耗积分", -1)),
        j[10] || (j[10] = e("p", { class: "vb-data-note" }, "按全部流水汇总，扣除调用失败退回。", -1)),
        e("div", null, [
          (l(), a(M, null, q(["chat", "photo", "plan"], (L) => e("p", { key: L }, [
            T(o(p(St)[L]), 1),
            e("strong", null, o(P(s.value.spending?.[L] ?? 0)) + " 分", 1)
          ])), 64))
        ])
      ])) : k("", !0),
      s.value ? (l(), a("section", Af, [
        j[12] || (j[12] = e("h2", { id: "credit-history-title" }, "积分流水", -1)),
        e("p", Sf, "最近 " + o(s.value.ledger.length) + " 条 · 北京时间", 1),
        s.value.ledger.length ? (l(), a("div", If, [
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
              (l(!0), a(M, null, q(s.value.ledger, (L) => (l(), a("tr", {
                key: L.id
              }, [
                e("td", null, o($(L.at)), 1),
                e("td", null, o(p($a)[L.reason] || L.reason), 1),
                e("td", {
                  class: $e({ "vb-credit-plus": L.delta > 0 })
                }, o(L.delta > 0 ? "+" : "") + o(P(L.delta)), 3),
                e("td", null, o(P(L.balanceAfter)), 1)
              ]))), 128))
            ])
          ])
        ])) : (l(), a("p", Ef, "暂无积分流水。"))
      ])) : k("", !0)
    ]));
  }
}, jf = /* @__PURE__ */ Qe(xf, [["__scopeId", "data-v-6b6b9c16"]]);
function Uf(t, s, n) {
  let u = !1, d = !1, i = null, r = null, v = null, c = 0, m = "", $ = "";
  const P = "--vb-sticky-topbar-height";
  function f() {
    if (c = 0, d) return;
    const y = t.value, _ = Math.ceil(y?.getBoundingClientRect().height || 0), C = _ + "px", j = document.documentElement.style;
    j.getPropertyValue(P) !== C && j.setProperty(P, C), y?.classList.toggle("is-scrolled", _ > 0 && Math.max(0, window.scrollY || 0) + Math.max(0, s.value?.scrollTop || 0) > 4);
  }
  function b() {
    !c && !d && (c = requestAnimationFrame(f));
  }
  function g() {
    !u || d || (v !== s.value && (v?.removeEventListener("scroll", b), v = s.value, v?.addEventListener("scroll", b, { passive: !0 })), r !== t.value && (r && i?.unobserve(r), r = t.value, r && i?.observe(r)), f());
  }
  fe([t, s, n], g, { flush: "post" }), Ge(() => {
    u = !0;
    const y = document.documentElement.style;
    m = y.getPropertyValue(P), $ = y.getPropertyPriority(P), typeof ResizeObserver < "u" && (i = new ResizeObserver(b)), window.addEventListener("scroll", b, { passive: !0 }), window.addEventListener("resize", b, { passive: !0 }), g();
  }), Be(() => {
    d = !0, cancelAnimationFrame(c), i?.disconnect(), v?.removeEventListener("scroll", b), window.removeEventListener("scroll", b), window.removeEventListener("resize", b), t.value?.classList.remove("is-scrolled");
    const y = document.documentElement.style;
    m ? y.setProperty(P, m, $) : y.removeProperty(P);
  });
}
const Df = ["data-theme"], Rf = ["inert"], Pf = { class: "vb-breadcrumb" }, Nf = { class: "vb-topbar-actions" }, Tf = { class: "vb-local-chip" }, Of = ["aria-label"], Mf = {
  key: 0,
  class: "vb-storage-error",
  role: "alert"
}, zf = {
  key: 9,
  role: "alert"
}, Ff = {
  key: 2,
  class: "vb-footer"
}, Lf = { class: "vb-reset-actions" }, Bf = {
  key: 5,
  class: "vb-toast",
  role: "status"
}, Vf = {
  __name: "App",
  props: {
    initialPage: String,
    initialEditor: Boolean
  },
  setup(t) {
    const s = ql(() => import("./BackendPage-DKIfc3Ks.js")), { state: n, theme: u, nutrition: d, records: i, storageError: r, updateProfile: v, saveRecord: c, clearDraftAfterSave: m, addToDraft: $, addPlanToDraft: P, toggleHabit: f } = Pn(), { toggleTheme: b } = Zl(u), { reports: g, reportStorageError: y, loadReports: _, latestReport: C, isStale: j, generateReport: L } = On();
    _();
    const G = t, J = H(() => n.flags.includes("孕期或哺乳期") ? { ...n.profile, physiologicalStage: "special" } : n.profile || {}), ae = { overview: "/", dietAssistant: "/chat", diary: "/diary", mealplan: "/plan", assessment: "/analysis", food: "/foods", profile: "/profile", about: "/about", membership: "/membership", backend: "/backend" }, F = U(location.pathname === "/" ? G.initialPage ?? be() : be()), K = U(G.initialEditor), ge = U(!1), ve = U(!1), me = U(null), Z = U(null), he = U(null), pe = U(Re()), Ae = U(!1), xe = U(null), Ie = U(null);
    Uf(xe, Ie, F);
    const X = U([]), S = H(() => X.value.length > 0), w = H(() => ({ overview: ["查看已记录摄入与能量需求。", "未记录日期不会按零摄入计算。"], diary: ["选择照片后核对食物与克数。", "保存记录后才会计入当天汇总。"], food: ["搜索具体品种并核对生熟状态。", "营养数据按每100克可食部展示。"], mealplan: ["方案只是待确认建议。", "核对份量与价格后再加入草稿。"], dietAssistant: ["提问前可选择是否联网。", "照片识别与 AI 估算都需要核对。"], assessment: ["比较前先确认记录覆盖范围。"], profile: ["在这里调整自动分析和照片识别。"], about: ["查看数据依据、安全与隐私说明。"] })[F.value] || []);
    function h({ label: Y, restore: O }) {
      X.value = [...X.value.slice(-9), { label: Y, restore: O }], clearTimeout(I), me.value = { message: Y + "，可撤销", undo: N }, I = setTimeout(() => me.value = null, 7e3);
    }
    function N() {
      const Y = X.value.at(-1);
      Y && (X.value = X.value.slice(0, -1), Y.restore(), me.value = null);
    }
    Hn("pushUndo", h);
    const D = U(""), le = U(""), se = U(""), re = H(() => g.value.find((Y) => Y.id === le.value) || C(D.value)), ye = H(() => n.records.find((Y) => Y.date === D.value)), B = { overview: "概览", dietAssistant: "维衡 AI 助手", assessment: "营养分析", mealplan: "膳食方案", diary: "饮食记录", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, E = H(() => De.value ? Bt.value === "error" ? "账号同步暂不可用 · 本机副本保留" : Bt.value === "syncing" || Bt.value === "pending" ? "账号数据同步中…" : "邮箱账号 · 服务器保存" : "游客本地保存 · AI 按需联网");
    let I, Q = 0;
    function ne(Y, O = null) {
      O && h({ label: Y, restore: O }), clearTimeout(I), me.value = { message: Y, undo: O ? N : null }, I = setTimeout(() => me.value = null, 7e3);
    }
    function be() {
      return /^\/backend(?:\/|$)/.test(location.pathname) ? "backend" : Object.entries(ae).find(([, Y]) => Y === location.pathname.replace(/\/$/, "") || Y === location.pathname)?.[0] || "overview";
    }
    function ut() {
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
      if (!Object.hasOwn(ae, Y) || Y === "backend" && De.value?.role !== "judge") return;
      F.value = Y;
      const te = ae[Y] + (typeof O == "string" && /^[a-z0-9-]+$/i.test(O) ? "#" + O : "");
      location.pathname + location.search + location.hash !== te && history.pushState(null, "", te), ut();
    }
    function kt() {
      K.value = !1, ge.value = !0;
    }
    function Ut() {
      ge.value = !1;
    }
    function mt(Y) {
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
      se.value = "", D.value = Y.date, le.value = "";
      try {
        const Fe = L(Y, J.value, { force: O });
        await qe();
        const ln = await Fe;
        te === Q && D.value === Y.date && (le.value = ln?.id || "");
      } catch (Fe) {
        te === Q && (se.value = Fe.message || "分析暂时不可用，请重试。");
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
          qn(Ce(), "record", { recordDate: O.record.date }), pe.value = O.record.date, m(O.record.date, O.record), ne("饮食记录已保存，正在生成 AI 分析"), Ze(O.record);
        } finally {
          Ae.value = !1;
        }
      }
    }
    function pt(Y, O) {
      D.value = Y, le.value = O || "", se.value = "";
    }
    function bt(Y) {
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
    async function nn(Y) {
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
    function ft(Y) {
      const O = n.records.find((te) => te.date === Y);
      O && (n.records = n.records.filter((te) => te.date !== Y), ne("这条饮食记录已删除，报告快照仍保留。", () => {
        c(O), me.value = null;
      }));
    }
    function Oe(Y) {
      const O = Y.target?.closest?.("input,textarea,[contenteditable]"), te = Y.ctrlKey || Y.metaKey;
      te && Y.key.toLowerCase() === "k" ? (Y.preventDefault(), Se("food"), qe(() => document.querySelector('[aria-label="食物查询关键词"]')?.focus())) : te && Y.key.toLowerCase() === "s" && F.value === "diary" ? (Y.preventDefault(), document.querySelector(".vb-save-record:not(:disabled)")?.click()) : te && Y.key.toLowerCase() === "z" && !O && S.value ? (Y.preventDefault(), N()) : Y.key === "?" && !te && !O && (Y.preventDefault(), ve.value = !0);
    }
    function Rt() {
      F.value = be(), ut();
    }
    function Pt() {
      D.value = "", he.value = null, me.value = null, Se("membership");
    }
    Hn("openMembership", Pt);
    function Nt() {
      ne("当前积分不足，可前往会员中心领取积分或查看会员方案。"), me.value.credits = !0;
    }
    const $t = () => {
      Nn().catch(() => {
      });
    };
    return Ge(() => {
      be() !== F.value && history.replaceState(null, "", ae[F.value] || "/"), ut(), $t(), window.addEventListener("focus", $t), window.addEventListener("weiheng-credits-exhausted", Nt), window.addEventListener("keydown", Oe), window.addEventListener("popstate", Rt);
    }), Be(() => {
      clearTimeout(I), window.removeEventListener("focus", $t), window.removeEventListener("weiheng-credits-exhausted", Nt), window.removeEventListener("keydown", Oe), window.removeEventListener("popstate", Rt);
    }), (Y, O) => (l(), a("div", {
      class: $e(["vb-app", { "is-diary": F.value === "diary", "is-chat": F.value === "dietAssistant", "is-admin": F.value === "backend" }]),
      "data-theme": p(u)
    }, [
      e("div", {
        inert: ge.value || K.value || he.value || D.value || ve.value || void 0
      }, [
        F.value !== "backend" ? (l(), ce(ea, {
          key: 0,
          active: F.value,
          onNavigate: Se,
          onHelp: O[0] || (O[0] = (te) => ve.value = !0)
        }, null, 8, ["active"])) : k("", !0),
        e("div", {
          ref_key: "mainShell",
          ref: Ie,
          class: "vb-main"
        }, [
          F.value !== "backend" ? (l(), a("header", {
            key: 0,
            ref_key: "topbar",
            ref: xe,
            class: "vb-topbar"
          }, [
            e("span", Pf, [
              O[25] || (O[25] = e("span", null, "营养工作台", -1)),
              O[26] || (O[26] = e("i", null, "/", -1)),
              T(o(B[F.value]), 1)
            ]),
            e("div", Nf, [
              e("span", Tf, [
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
              p(De)?.role === "judge" ? (l(), a("button", {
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
                z(V, {
                  name: p(u) === "light" ? "moon" : "sun",
                  size: 19
                }, null, 8, ["name"])
              ], 8, Of),
              e("button", {
                class: "vb-avatar",
                "aria-label": "查看个人档案",
                onClick: O[5] || (O[5] = (te) => Se("profile"))
              }, [
                z(V, {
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
            p(r) || p(y) ? (l(), a("p", Mf, o(p(r) || p(y)), 1)) : k("", !0),
            (l(), a(M, { key: 1 }, [
              oe(z(Er, {
                active: F.value === "dietAssistant",
                records: p(n).records,
                targets: p(d),
                profile: J.value,
                "initial-date": pe.value
              }, null, 8, ["active", "records", "targets", "profile", "initial-date"]), [
                [Vl, F.value === "dietAssistant"]
              ]),
              F.value === "overview" ? (l(), ce(ta, {
                key: 0,
                profile: J.value,
                nutrition: p(d),
                "record-count": p(i).length,
                records: p(i),
                reports: p(g),
                onEdit: O[6] || (O[6] = (te) => K.value = !0),
                onNavigate: Se
              }, null, 8, ["profile", "nutrition", "record-count", "records", "reports"])) : k("", !0),
              F.value === "assessment" ? (l(), ce(ku, {
                key: 1,
                records: p(i),
                habits: p(n).habits,
                flags: p(n).flags,
                reports: p(g),
                profile: J.value,
                onNavigate: Se,
                onToggleHabit: p(f),
                onOpenReport: pt,
                onRetryReport: Je,
                onRecordDate: bt
              }, null, 8, ["records", "habits", "flags", "reports", "profile", "onToggleHabit"])) : F.value === "diary" ? (l(), ce(wc, {
                key: 2,
                records: p(i),
                reports: p(g),
                profile: J.value,
                nutrition: p(d),
                "initial-date": pe.value,
                saving: Ae.value,
                onSave: wt,
                onRemove: ft,
                onAnalysis: pt,
                onBrowse: O[7] || (O[7] = (te) => Se("food")),
                onDetail: O[8] || (O[8] = (te) => he.value = p(ue)[te])
              }, null, 8, ["records", "reports", "profile", "nutrition", "initial-date", "saving"])) : F.value === "food" ? (l(), ce(Ev, {
                key: 3,
                onDetail: O[9] || (O[9] = (te) => he.value = p(ue)[te])
              })) : F.value === "mealplan" ? (l(), ce(up, {
                key: 4,
                nutrition: p(d),
                preferences: p(n).preferences,
                flags: p(n).flags,
                profile: J.value,
                records: p(n).records,
                onNavigate: Se,
                onAddPlan: nn
              }, null, 8, ["nutrition", "preferences", "flags", "profile", "records"])) : F.value === "profile" ? (l(), ce(Cp, {
                key: 5,
                profile: J.value,
                nutrition: p(d),
                flags: p(n).flags,
                "onUpdate:flags": O[10] || (O[10] = (te) => p(n).flags = te),
                preferences: p(n).preferences,
                "onUpdate:preferences": O[11] || (O[11] = (te) => p(n).preferences = te),
                onEdit: O[12] || (O[12] = (te) => K.value = !0)
              }, null, 8, ["profile", "nutrition", "flags", "preferences"])) : F.value === "about" ? (l(), ce(Eb, {
                key: 6,
                flags: p(n).flags,
                onNavigate: Se
              }, null, 8, ["flags"])) : F.value === "backend" && p(De)?.role === "judge" ? (l(), ce(p(s), {
                key: 7,
                onExit: O[13] || (O[13] = (te) => Se("overview")),
                onNavigate: Se
              })) : F.value === "membership" ? (l(), ce(jf, { key: 8 })) : F.value === "backend" ? (l(), a("section", zf, [...O[28] || (O[28] = [
                e("h1", null, "404", -1),
                e("p", null, "页面不存在。", -1)
              ])])) : k("", !0)
            ], 64)),
            F.value !== "backend" ? (l(), a("footer", Ff, [
              z(V, {
                name: "leaf",
                size: 14
              }),
              O[29] || (O[29] = T("维衡 AI · 把健康，放进每一餐", -1)),
              O[30] || (O[30] = e("span", null, "营养信息仅供一般参考 · © 2026 维衡 AI 版权所有", -1))
            ])) : k("", !0)
          ], 512)
        ], 512)
      ], 8, Rf),
      K.value ? (l(), ce(ds, {
        key: 0,
        profile: p(n).profile,
        onComplete: Dt,
        onClose: O[14] || (O[14] = (te) => K.value = !1),
        onLogin: kt
      }, null, 8, ["profile"])) : k("", !0),
      ge.value ? (l(), ce(na, {
        key: 1,
        onClose: Ut
      })) : k("", !0),
      he.value ? (l(), ce(no, {
        key: 2,
        "food-id": he.value.key,
        onClose: O[15] || (O[15] = (te) => he.value = null),
        onAdd: He
      }, null, 8, ["food-id"])) : k("", !0),
      D.value ? (l(), ce(Mo, {
        key: 3,
        report: re.value,
        record: ye.value,
        stale: re.value ? p(j)(re.value, ye.value, J.value) : !1,
        error: se.value,
        date: D.value,
        onRecord: O[16] || (O[16] = (te) => bt(D.value)),
        onClose: O[17] || (O[17] = (te) => {
          D.value = "", le.value = "";
        }),
        onRetry: O[18] || (O[18] = (te) => Je())
      }, null, 8, ["report", "record", "stale", "error", "date"])) : k("", !0),
      ve.value ? (l(), ce(ot, {
        key: 4,
        title: "使用帮助",
        onClose: O[22] || (O[22] = (te) => ve.value = !1)
      }, {
        default: st(() => [
          e("p", null, "当前页面：" + o(B[F.value]), 1),
          e("ul", null, [
            (l(!0), a(M, null, q(w.value, (te) => (l(), a("li", { key: te }, o(te), 1))), 128))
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
          e("div", Lf, [
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[19] || (O[19] = (te) => mt("reference-title"))
            }, "数据依据"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[20] || (O[20] = (te) => mt("about-safety-heading"))
            }, "安全中心"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: O[21] || (O[21] = (te) => mt("about-reset-heading"))
            }, "隐私与使用说明")
          ])
        ]),
        _: 1
      })) : k("", !0),
      me.value ? (l(), a("div", Bf, [
        z(V, {
          name: "check",
          size: 17
        }),
        e("span", null, o(me.value.message), 1),
        me.value.credits ? (l(), a("button", {
          key: 0,
          onClick: Pt
        }, "前往会员中心")) : k("", !0),
        me.value.undo ? (l(), a("button", {
          key: 1,
          onClick: O[23] || (O[23] = (...te) => me.value.undo && me.value.undo(...te))
        }, "撤销")) : k("", !0),
        e("button", {
          class: "vb-toast-close",
          "aria-label": "关闭通知",
          onClick: O[24] || (O[24] = (te) => me.value = null)
        }, [
          z(V, {
            name: "close",
            size: 15
          })
        ])
      ])) : k("", !0)
    ], 10, Df));
  }
}, qf = /* @__PURE__ */ Qe(Vf, [["__scopeId", "data-v-3b5aee23"]]), Xf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qf
}, Symbol.toStringTag, { value: "Module" }));
export {
  Xf as A,
  $a as C,
  kl as M
};

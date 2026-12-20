import { r as E, a as K, b as Dt, w as pe, o as s, d as o, e, F, f as H, n as Zt, g as Se, h as Le, i as L, j as $, k as ze, t as l, l as be, m as le, v as ke, p as P, u as h, q as We, s as Je, x as Ne, y as Qe, z as It, T as qs, A as At, B as Qn, C as Fe, D as gt, E as za, G as La, H as ys, I as Bs, J as qa, K as Ba, L as Dn, M as Va, N as Ja, O as ks } from "./vue-runtime-CH3j657A.js";
import { v as at, t as Re, F as re, c as en, r as ut, m as Vs, n as Ga, a as Bn, b as Xt, A as Zn, d as Js, e as ot, f as Gs, g as Qt, M as ht, h as es, i as hn, j as ts, _ as G, p as Ha, s as Hs, k as Gt, l as ws, N as Wa, o as Ct, q as tt, L as Ka, u as Ya, w as Pe, C as jn, G as Ws, x as Vn, y as rt, z as Cn, B as Xa, D as Ks, E as Qa, H as Nn, P as Rn, R as Za, I as Tn, J as eo, K as $s, O as Pt, Q as Ys, S as ns, T as ss, U as to, V as no, W as so, X as ao } from "./useThemeTransition-D2C-6K9F.js";
import { a as Ve, t as Xs, b as oo, c as we, s as lo, d as Be, e as io, f as ro, g as uo, h as co, i as vo, j as Bt } from "./main-C6uaCtx1.js";
import { i as Ut, l as mo, a as Jn, b as po, c as fo, r as bo } from "./localDatabase-BkIXdUtQ.js";
import { _ as as, a as go } from "./IntakeAnalysis-DC9eYkhn.js";
import { deleteAccountImage as ho, fetchAccountImage as yo, uploadAccountImage as ko } from "./accountMedia-Cfnldgwh.js";
function wo(t, a) {
  if (!a || !at(a.date) || a.date > Re() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(a.meal) || !Array.isArray(a.items) || !a.items.length || a.items.length > 12 || !/^[a-f0-9-]{36}$/i.test(a.confirmationId || "")) throw Error("请核对语音记录的日期、餐次和食物。");
  if (t && t.date !== a.date) throw Error("记录日期已变化，请重新确认。");
  const n = a.items.map((r, u) => {
    const c = r.foodId && Object.hasOwn(re, r.foodId) ? re[r.foodId] : null, m = Number(r.grams), v = String(c?.name || r.name || "").trim();
    if (r.foodId && !c || !v || v.length > 100 || !Number.isFinite(m) || m < 0.1 || m > 5e3) throw Error("请为每项食物填写 0.1～5000 克，并确认具体食物。");
    return { id: "voice-" + a.confirmationId + "-" + u, foodId: c?.key || null, name: v, grams: m, meal: a.meal, source: "voice", estimated: !!r.estimated, referenceConfirmed: !0, ...c ? { nutritionSnapshot: en(c) } : {} };
  }), i = ut(t), d = n.filter((r) => i.some((u) => u.id === r.id));
  if (d.length === n.length) return { record: t, entries: [], duplicate: !0 };
  if (d.length) throw Error("这次语音已有部分记录，请打开日记核对，避免重复添加。");
  if (i.length + n.length > 300) throw Error("当天食物已达到 300 项，请核对后再添加。");
  return { record: Vs({ ...t, date: a.date, entries: [...i, ...n] }, t), entries: n, duplicate: !1 };
}
function $o(t, a) {
  if (!a || !at(a.date) || a.date > Re() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(a.meal) || !Array.isArray(a.items) || !a.items.length || a.items.length > 8) throw new Error("请核对方案日期、餐次和食物列表。");
  const n = String(a.confirmationId || "").slice(0, 100);
  if (!n) throw new Error("方案缺少确认编号，请重新生成。");
  if (t.appliedBatches?.includes(n)) return { draft: t, duplicate: !0 };
  const i = a.items.map((d) => {
    const r = re[d.foodId], u = Number(d.grams);
    if (!r || !Number.isFinite(u) || u < 0.1 || u > 5e3) throw new Error("方案含无效食物或克数，未加入记录。");
    return { id: n + ":" + r.key, foodId: r.key, name: r.name, grams: u, meal: a.meal, group: r.group, source: "catalogue", estimated: !0, referenceConfirmed: !0, nutritionSnapshot: en(r) };
  });
  if (new Set(i.map((d) => d.foodId)).size !== i.length) throw new Error("方案含重复食物，未加入记录。");
  return { draft: { ...t, entries: [...t.entries || [], ...i], appliedBatches: [...t.appliedBatches || [], n] }, duplicate: !1 };
}
const Ht = "weiheng.local.v2", Qs = "weiheng.theme.v1", Et = (t) => t == null || typeof t == "string" && t.trim() === "" ? void 0 : Number.isFinite(Number(t)) ? Number(t) : void 0;
function Cs(t) {
  if (!t) return null;
  const a = ["male", "男", "男性"].includes(t.sex || t.gender) ? "male" : ["female", "女", "女性"].includes(t.sex || t.gender) ? "female" : "", n = (
    /** @type {Record<string,string>} */
    { low: "sedentary", high: "heavy", active: "heavy" }
  ), i = Zn.some((r) => r.key === t.activity) ? t.activity : n[String(t.activity)] || "";
  if (Xt({ ...t, sex: a, activity: i })) return null;
  const d = { ...t, sex: a, age: Et(t.age), height: Et(t.height), weight: Et(t.weight), activity: i };
  return Xt(d) ? null : { ...d, sex: (
    /** @type {'male'|'female'} */
    a
  ), activity: String(i) };
}
function Zs() {
  const t = { profile: null, records: [], drafts: {}, plans: [], habits: {}, flags: [], preferences: "" };
  try {
    const a = JSON.parse(Ve.getItem(Ht) || "null");
    if (a && typeof a == "object") {
      for (const d of [...Array.isArray(a.records) ? a.records : [], ...Object.values(a.drafts || {})]) for (const r of Array.isArray(d?.entries) ? d.entries : []) r.foodId === "cabbage" && r.name === "白菜" && (r.referenceConfirmed = !1);
      return { ...t, ...a, drafts: a.drafts && typeof a.drafts == "object" ? a.drafts : {}, profile: Cs(a.profile), records: Array.isArray(a.records) ? a.records : [] };
    }
    const n = JSON.parse(Ve.getItem("vitabalance.v1") || Ve.getItem("vitabalance.guest.v1") || "null"), i = [["medication", "正在使用药物"], ["condition", "有需要管理的健康状况"], ["special", "孕期或哺乳期"], ["supplements", "正在使用营养补充剂"]];
    return n ? { ...t, profile: Cs(n.profile), records: Array.isArray(n.records) ? n.records : [], plans: Array.isArray(n.plans) ? n.plans : [], flags: i.filter(([d]) => n.profile?.[d]).map(([, d]) => d), preferences: [n.profile?.avoid, n.profile?.allergies ? "需要核对的过敏或不耐受项：" + n.profile.allergies : ""].filter(Boolean).join("；") } : t;
  } catch {
    return t;
  }
}
const Ee = Dt(Zs()), Mt = E("");
let Gn = !1;
typeof window < "u" && window.addEventListener("weiheng-account-synced", () => {
  Gn = !0;
  try {
    Object.assign(Ee, Zs());
  } finally {
    Gn = !1;
  }
});
const Co = (() => {
  try {
    return Ve.getItem(Qs);
  } catch {
    return null;
  }
})(), ea = E(Co === "dark" ? "dark" : "light"), Vt = K(() => Js(Ee.flags.includes("孕期或哺乳期") ? null : Ee.profile));
pe(Ee, () => {
  if (!(Ut() || Gn))
    try {
      Ve.setItem(Ht, JSON.stringify({ ...Ee, calculated: Vt.value })), Mt.value = "";
    } catch {
      Mt.value = "浏览器未能保存，请检查本地存储空间或隐私设置。";
    }
}, { deep: !0, flush: "sync" });
pe(ea, (t) => {
  if (!Ut())
    try {
      Ve.setItem(Qs, t);
    } catch {
      Mt.value = "主题偏好暂时无法保存。";
    }
});
function _n() {
  const t = K(() => [...Ee.records].sort((v, p) => p.date.localeCompare(v.date)));
  function a(v) {
    const p = Xt(v);
    return p || (Ee.profile = { ...Ee.profile, sex: v.sex || "", ageMonths: Et(v.ageMonths), physiologicalStage: v.physiologicalStage || "general", age: Et(v.age), height: Et(v.height), weight: Et(v.weight), activity: v.activity, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, "");
  }
  function n(v) {
    if (Ut()) return { ok: !1, error: "正在重置本地数据，已停止保存。" };
    if (!at(v.date)) return { ok: !1, error: "请选择有效日期。" };
    const p = Ee.records.find((f) => f.date === v.date), g = Array.isArray(v.entries) ? Vs(v, p) : (
      /** @type {DailyRecord} */
      { ...v, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
    );
    if (p && Bn(p) === Bn(g) && JSON.stringify(p.photoReportIds || []) === JSON.stringify(g.photoReportIds || [])) return { ok: !0, record: p, unchanged: !0 };
    const C = [...Ee.records.filter((f) => f.date !== g.date), g];
    try {
      Ve.setItem(Ht, JSON.stringify({ ...Ee, records: C, calculated: Vt.value }));
    } catch {
      return Mt.value = "保存未完成：浏览器本地空间不足或禁止存储。请保留此页，调整后重试。", { ok: !1, error: Mt.value };
    }
    return Ee.records = C, { ok: !0, record: g };
  }
  function i(v) {
    if (Ut()) return { ok: !1, error: "正在重置数据，暂停保存。" };
    try {
      const p = Ee.records.find((k) => k.date === v.date), g = wo(p, v);
      if (g.duplicate) return { ok: !0, duplicate: !0, record: p };
      const C = v.date, f = Ee.drafts[C] || { date: C, entries: [], savedEntries: ut(p), notes: p?.notes || "", photoId: null, recognition: null, appliedBatches: [], photoReportIds: [...p?.photoReportIds || []] }, y = "voice-" + v.confirmationId;
      if (f.appliedBatches?.includes(y)) return { ok: !0, duplicate: !0 };
      if ((f.savedEntries?.length || 0) + f.entries.length + g.entries.length > 300) throw Error("当天食物最多 300 项。");
      const b = { ...f, entries: [...f.entries, ...g.entries], appliedBatches: [...f.appliedBatches || [], y] };
      return Ve.setItem(Ht, JSON.stringify({ ...Ee, drafts: { ...Ee.drafts, [C]: b }, calculated: Vt.value })), Ee.drafts[C] = b, { ok: !0, duplicate: !1 };
    } catch (p) {
      return { ok: !1, error: p.message || "添加食物失败，请保留当前卡片。" };
    }
  }
  function d(v, p) {
    const g = r(v);
    g && (g.savedEntries = JSON.parse(JSON.stringify(Array.isArray(p?.entries) ? p.entries : [])), g.entries = [], g.photoId = null, g.recognition = null, g.appliedBatches = [], g.photoReportIds = [...p?.photoReportIds || []]);
  }
  function r(v) {
    if (!at(v)) return null;
    if (!Ee.drafts[v]) {
      const p = Ee.records.find((g) => g.date === v);
      Ee.drafts[v] = { date: v, entries: ut(p), notes: p?.notes || "", photoId: p?.photoId || null, recognition: null, appliedBatches: [], photoReportIds: [...p?.photoReportIds || []] };
    }
    return Ee.drafts[v];
  }
  function u(v) {
    const p = r(v.date);
    if (!p) return !1;
    const g = re[v.foodId || ""];
    return p.entries.push({ id: crypto.randomUUID(), foodId: v.foodId || null, name: g?.name || v.name || "", grams: Number(v.grams), meal: v.meal || "unspecified", group: v.group, source: v.source || "catalogue", estimated: !!v.estimated, referenceConfirmed: !0, nutritionSnapshot: Ga(v.nutritionSnapshot, g?.key) || en(g) }), !Mt.value;
  }
  function c(v, p) {
    const g = new Set(Ee.habits[v] || []);
    g.has(p) ? g.delete(p) : g.add(p), Ee.habits[v] = [...g];
  }
  function m(v) {
    if (Ut()) return { ok: !1, error: "正在重置数据，暂停添加。" };
    try {
      const p = Ee.drafts[v.date] || { date: v.date, entries: ut(Ee.records.find((f) => f.date === v.date)), appliedBatches: [] }, g = $o(p, v);
      if (g.duplicate) return { ok: !0, duplicate: !0 };
      const C = { ...Ee.drafts, [v.date]: g.draft };
      return Ve.setItem(Ht, JSON.stringify({ ...Ee, drafts: C, calculated: Vt.value })), Ee.drafts = C, { ok: !0, duplicate: !1 };
    } catch (p) {
      return { ok: !1, error: p.message || "方案保存失败，请保留当前页。" };
    }
  }
  return { state: Ee, theme: ea, nutrition: Vt, records: t, storageError: Mt, updateProfile: a, saveRecord: n, addVoiceToDraft: i, clearDraftAfterSave: d, ensureDraft: r, addToDraft: u, addPlanToDraft: m, toggleHabit: c };
}
const $t = Object.freeze({ chat: 10, photo: 30, plan: 50 }), _o = 200, Io = 30, ta = Object.freeze({
  basic: Object.freeze({ label: "基础版", monthlyGrant: 0, dailyClaim: _o, monthlyFen: 0 }),
  standard: Object.freeze({ label: "标准版", monthlyGrant: 3e3, dailyClaim: 0, monthlyFen: 1500 }),
  premium: Object.freeze({ label: "高级版", monthlyGrant: 1e4, dailyClaim: 0, monthlyFen: 2e3 })
}), Jt = Object.freeze({ chat: "文字问答", photo: "照片识别", plan: "膳食方案" }), na = 80, So = [
  { id: "month", label: "月会员", months: 1, pricePercent: 100 },
  { id: "year", label: "年会员", months: 12, pricePercent: na }
], Ao = Object.freeze(Object.entries(ta).flatMap(([t, a]) => a.monthlyFen ? So.map((n) => Object.freeze({
  id: t + "-" + n.id,
  tier: t,
  period: n.id,
  months: n.months,
  label: a.label + n.label,
  fen: Math.round(a.monthlyFen * n.months * n.pricePercent / 100)
})) : [])), fn = (t) => "¥" + (t / 100).toLocaleString("zh-CN", { maximumFractionDigits: 2 }), xo = Object.freeze({ ...Jt, daily_claim: "每日领取", monthly_grant: "月度发放", refund: "失败退回", judge_demo: "评委演示积分", tier_demo: "演示切档", demo_topup: "演示充值", wechat_topup: "微信充值" }), Te = E(
  /** @type {CreditSnapshot|null} */
  null
);
let zt, Wt = 0;
async function sa(t = "", a) {
  const n = await fetch("/api/membership" + t, { cache: "no-store", ...a ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) } : {} }), i = await n.json();
  if (!n.ok) throw Error(i.error || "积分信息暂不可用。");
  return i;
}
async function os(t = !1) {
  if (!t && zt) return zt;
  const a = Wt, n = sa(t ? "?history=1" : "").then((i) => (a === Wt && (Te.value = i), a === Wt ? i : Te.value || i));
  t || (zt = n);
  try {
    return await n;
  } finally {
    zt === n && (zt = void 0);
  }
}
async function Pn(t, a = {}) {
  const n = await sa(t, a);
  return Wt++, Te.value = n, n;
}
function Xe(t) {
  return Te.value !== null && Te.value.balance < Kt(t);
}
function Kt(t) {
  return t === "photo" && Te.value?.guest && Number(Te.value.guestPhotos?.remaining) > 0 ? 0 : $t[t];
}
function Eo(t) {
  t.code === "CREDITS_EXHAUSTED" && (Te.value && typeof t.balance == "number" && (Wt++, Te.value = { ...Te.value, balance: t.balance, todayClaimable: t.claimable ?? Te.value.todayClaimable }), typeof window < "u" && window.dispatchEvent(new Event("weiheng-credits-exhausted")));
}
function Hn(t) {
  typeof window > "u" || (t && Eo(t), os().catch(() => {
  }));
}
async function _t(t, a) {
  const n = t === "recognize" ? 15e4 : 9e4;
  let i;
  try {
    i = await fetch("/api/ai/" + t, { method: a === void 0 ? "GET" : "POST", headers: a === void 0 ? {} : { "Content-Type": "application/json" }, body: a === void 0 ? void 0 : JSON.stringify(a), signal: Xs(n) });
  } catch (r) {
    throw new Error(r?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  let d;
  try {
    d = await i.json();
  } catch {
    throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
  }
  if (a !== void 0 && t !== "meal-recalculate" && Hn(d), !i.ok) {
    const r = new Error(d.error || "AI 服务暂时不可用。");
    throw r.code = d.code, r;
  }
  return d;
}
async function aa(t, a, n, i) {
  const d = Xs(t === "chat" ? 4e5 : 9e4), r = i ? oo([i, d]) : d;
  let u;
  try {
    u = await fetch("/api/ai/" + t, { method: "POST", headers: { "Content-Type": "application/json", Accept: "text/event-stream" }, body: JSON.stringify({ .../** @type {Record<string, unknown>} */
    a, stream: !0 }), signal: r });
  } catch (f) {
    throw new Error(f?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  if (!u.ok) {
    let f;
    try {
      f = await u.json();
    } catch {
      throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
    }
    Hn(f);
    const y = new Error(f.error || "AI 服务暂时不可用。");
    throw y.code = f.code, y;
  }
  if (!u.body) throw new Error("浏览器没有提供流式读取能力，请更新浏览器后重试。");
  const c = u.body.getReader(), m = new TextDecoder();
  let v = "", p = !1, g = null;
  const C = (f) => {
    const y = f.split(/\r?\n/).filter((k) => k.startsWith("data:")).map((k) => k.slice(5).trimStart()).join(`
`);
    if (!y) return;
    let b;
    try {
      b = JSON.parse(y);
    } catch {
      throw new Error("AI 流式响应格式异常，请重试。");
    }
    if (b?.type === "error") {
      const k = new Error(b.message || "AI 暂时无法回复，请重试。");
      throw k.code = b.code, k;
    }
    if (b?.type === "progress" && b.step) {
      n(b);
      return;
    }
    if (b?.type === "status" && typeof b.message == "string") {
      n(b);
      return;
    }
    if (b?.type === "delta" && typeof b.text == "string") {
      n(b);
      return;
    }
    b?.type === "done" && typeof b.model == "string" && (g = b, p = !0, n(b));
  };
  try {
    for (; !p; ) {
      const { value: f, done: y } = await c.read();
      if (y) break;
      v += m.decode(f, { stream: !0 });
      let b;
      for (; (b = v.search(/\r?\n\r?\n/)) >= 0; ) {
        const k = v.slice(b).match(/^\r?\n\r?\n/)[0];
        if (C(v.slice(0, b)), v = v.slice(b + k.length), p) break;
      }
    }
    if (v += m.decode(), v.trim() && !p && C(v), !p || !g) throw new Error("AI 流式连接提前结束，请重试。");
    return g;
  } finally {
    c.releaseLock(), Hn();
  }
}
async function Mo(t, a) {
  const n = await aa("meal-plan", t, (i) => {
    i.type === "progress" && a(i.step);
  });
  if (!n.result || !["ready", "needs_evidence"].includes(n.result.status)) throw new Error("方案响应不完整，请保留输入并重试。");
  return n.result;
}
const St = E([]), yn = E(""), On = /* @__PURE__ */ new Map();
let Fn;
function ls(t) {
  return t instanceof Error ? t.message : "报告暂时无法保存，请检查浏览器存储权限。";
}
function Uo(t) {
  return t.filter((a) => {
    const n = a.referenceConfirmed === !1 ? void 0 : re[a.foodId || ""];
    return ht.some((i) => {
      const d = es(a, n, i.id);
      return typeof d.value != "number" && !d.range;
    });
  });
}
function _s(t) {
  St.value = [t, ...St.value.filter((a) => a.id !== t.id)].sort((a, n) => n.requestedAt.localeCompare(a.requestedAt));
}
async function bn(t) {
  try {
    await Jn("reports", t), yn.value = "", _s(t);
  } catch (a) {
    throw yn.value = ls(a), _s({ ...t, persistenceFailed: !0 }), a;
  }
}
function oa() {
  return Fn || (Fn = (async () => {
    try {
      St.value = (await mo("reports")).sort((t, a) => a.requestedAt.localeCompare(t.requestedAt));
      for (const t of [...St.value])
        t.status === "pending" && await bn({
          ...t,
          status: "interrupted",
          error: "上次分析在完成前中断，请重试。"
        });
    } catch (t) {
      yn.value = ls(t);
    }
  })()), Fn;
}
function Do(t) {
  return St.value.find((a) => a.date === t);
}
function jo(t, a, n) {
  return !a || t.dataVersion !== Gs(a, n);
}
async function No(t, a, { force: n = !1 } = {}) {
  const i = we();
  if (await ot(ut(t).filter((C) => C.foodId && !C.nutritionSnapshot).map((C) => String(C.foodId))), we() !== i || (await oa(), we() !== i)) return;
  const d = Gs(t, a), r = `${i}:${t.date}:${d}`, u = On.get(r);
  if (u) return u;
  const c = St.value.find(
    (C) => C.date === t.date && C.dataVersion === d && C.status === "complete" && !C.persistenceFailed
  );
  if (c && !n) return c;
  const m = {
    sex: a?.sex,
    age: a?.age,
    height: a?.height,
    weight: a?.weight,
    activity: a?.activity,
    ageMonths: a?.ageMonths,
    physiologicalStage: a?.physiologicalStage
  }, v = ut(t), p = {
    id: crypto.randomUUID(),
    date: t.date,
    recordVersion: Bn(t),
    dataVersion: d,
    requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
    generatedAt: null,
    status: "pending",
    snapshot: {
      entries: v,
      intake: Qt(v),
      profile: m
    },
    result: null,
    error: ""
  }, g = (async () => {
    await bn(p);
    try {
      const C = await _t("analyze-day", {
        date: t.date,
        entries: v,
        profile: m,
        requestId: p.id,
        ...t.photoReportIds?.length ? { photoReportIds: t.photoReportIds } : {}
      });
      if (we() !== i) return;
      const f = Uo(v);
      if (f.length) {
        const k = C.calculation?.estimation, w = k?.foods || [];
        if (!(k?.status === "complete" && k.missingFoodCount === f.length && w.length === f.length && f.every((R) => {
          const x = w.find((j) => j.entryId === String(v.indexOf(R))), I = R.referenceConfirmed === !1 ? void 0 : re[R.foodId || ""], U = ht.filter((j) => {
            const q = es(R, I, j.id);
            return typeof q.value != "number" && !q.range;
          }).map((j) => j.id);
          return !!(x && U.every((j) => {
            const q = x.values[j], de = ht.find((ce) => ce.id === j);
            return q && de && hn(q, de.unit) !== null;
          }));
        })))
          throw new Error("AI 服务端没有返回完整的缺失营养估算。请停止并重新启动当前 Node 服务后重试；当天饮食记录已经保存。");
      }
      const y = ts(v, C.calculation?.estimation?.foods || [], { model: C.model, generatedAt: C.generatedAt }), b = Qt(y);
      await bn({
        ...p,
        snapshot: { ...p.snapshot, entries: y, intake: b },
        status: "complete",
        generatedAt: C.generatedAt,
        model: C.model,
        result: C.analysis,
        calculation: C.calculation ? { ...C.calculation, intake: b } : C.calculation
      });
    } catch (C) {
      if (we() !== i) return;
      await bn({ ...p, status: "failed", error: ls(C) });
    }
    return St.value.find((C) => C.id === p.id);
  })();
  On.set(r, g);
  try {
    return await g;
  } finally {
    On.delete(r);
  }
}
function is() {
  return {
    reports: St,
    reportStorageError: yn,
    loadReports: oa,
    latestReport: Do,
    isStale: jo,
    generateReport: No
  };
}
const Ro = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"], To = {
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
    const n = t, i = a, d = E(null), r = E(!1), u = K(() => (n.max - n.min) * 0.16), c = K(() => {
      const k = Number(n.modelValue);
      return String(n.modelValue).trim() && Number.isFinite(k) ? Math.min(n.max, Math.max(n.min, k)) : n.fallback;
    }), m = K(() => {
      const k = (c.value - n.min) / u.value, w = k - Math.round(k);
      return Array.from({ length: 31 }, (_, R) => ({
        key: R,
        major: R % 5 === 0,
        left: `${50 + (R - 15 - w) / 30 * 100}%`
      }));
    });
    let v = null;
    function p(k) {
      const w = Math.round((k - n.min) / n.step), _ = n.step < 1 ? 1 : 0;
      return Number(Math.min(n.max, Math.max(n.min, n.min + w * n.step)).toFixed(_));
    }
    function g(k) {
      i("update:modelValue", p(k));
    }
    function C(k) {
      k.pointerType === "mouse" && k.button !== 0 || (k.preventDefault(), d.value.setPointerCapture(k.pointerId), r.value = !0, v = { x: k.clientX, value: c.value });
    }
    function f(k) {
      if (!v || !r.value) return;
      const w = d.value.getBoundingClientRect().width || 1;
      g(v.value + (k.clientX - v.x) / w * u.value);
    }
    function y() {
      r.value = !1, v = null;
    }
    function b(k) {
      const w = {
        ArrowRight: n.step,
        ArrowUp: n.step,
        ArrowLeft: -n.step,
        ArrowDown: -n.step,
        PageUp: n.step * 10,
        PageDown: -n.step * 10
      };
      k.key === "Home" ? (k.preventDefault(), g(n.min)) : k.key === "End" ? (k.preventDefault(), g(n.max)) : w[k.key] && (k.preventDefault(), g(c.value + w[k.key]));
    }
    return (k, w) => (s(), o("div", {
      ref_key: "ruler",
      ref: d,
      class: Se(["vb-ruler", { "is-dragging": r.value }]),
      role: "slider",
      tabindex: "0",
      "aria-label": `${t.label}刻度`,
      "aria-valuemin": t.min,
      "aria-valuemax": t.max,
      "aria-valuenow": c.value,
      "aria-valuetext": `${c.value} ${t.unit}`,
      "aria-orientation": "horizontal",
      onPointerdown: C,
      onPointermove: f,
      onPointerup: y,
      onPointercancel: y,
      onLostpointercapture: y,
      onKeydown: b
    }, [
      w[0] || (w[0] = e("span", { class: "vb-ruler-line" }, null, -1)),
      (s(!0), o(F, null, H(m.value, (_) => (s(), o("i", {
        key: _.key,
        class: Se({ major: _.major }),
        style: Zt({ left: _.left })
      }, null, 6))), 128)),
      w[1] || (w[1] = e("span", { class: "vb-ruler-indicator" }, null, -1))
    ], 42, Ro));
  }
}, Po = { class: "vb-dialog-overlay" }, Oo = { class: "vb-wizard-top" }, Fo = { class: "vb-icon-badge" }, zo = ["aria-valuenow", "aria-label"], Lo = { class: "vb-wizard-copy" }, qo = { class: "vb-small-label" }, Bo = { id: "vb-wizard-title" }, Vo = { id: "vb-step-hint" }, Jo = {
  key: 0,
  class: "vb-sex-field"
}, Go = { class: "vb-sr-only" }, Ho = ["aria-pressed", "onClick"], Wo = { class: "vb-person-symbol" }, Ko = { class: "vb-choice-check" }, Yo = {
  key: 1,
  class: "vb-number-step"
}, Xo = { for: "vb-step-number" }, Qo = { class: "vb-number-control" }, Zo = ["inputmode", "min", "max", "step", "placeholder", "aria-invalid", "aria-describedby"], el = {
  key: 0,
  class: "vb-field"
}, tl = { class: "vb-input-range" }, nl = {
  key: 2,
  class: "vb-activity-field"
}, sl = { class: "vb-sr-only" }, al = ["aria-pressed", "onClick"], ol = { class: "vb-activity-icon" }, ll = { class: "vb-radio-mark" }, il = { key: 0 }, rl = {
  key: 3,
  class: "vb-field"
}, ul = {
  key: 4,
  class: "vb-skip-row"
}, dl = {
  id: "vb-step-error",
  class: "vb-field-error",
  "aria-live": "polite"
}, cl = { class: "vb-wizard-actions" }, vl = ["disabled"], ml = {
  class: "vb-button vb-button-primary",
  type: "submit"
}, pl = { class: "vb-wizard-account-login" }, fl = { class: "vb-wizard-privacy" }, bl = {
  __name: "ProfileWizard",
  props: { profile: { type: Object, default: null } },
  emits: ["complete", "close", "login"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = Dt(n.profile ? { ...n.profile } : { sex: "", age: "", height: "", weight: "", activity: "", physiologicalStage: "general" }), r = E(0), u = E(""), c = E(null), m = [
      { key: "sex", title: "先认识一下你", question: "你的生理性别是？", hint: "用于选择代谢公式与膳食参考值的分组；不方便填写可以跳过。" },
      { key: "age", title: "处于哪个人生阶段？", question: "你的年龄", unit: "岁", placeholder: "26", min: 0, max: 120, hint: "支持 0–120 岁，按年龄阶段展示参考数据。0 岁可补充月龄。" },
      { key: "height", title: "从身体的尺度开始", question: "你的身高", unit: "cm", placeholder: "170", min: 100, max: 250, hint: "脱鞋后的身高，精确到 0.1 cm 即可。" },
      { key: "weight", title: "记录现在的自己", question: "你目前的体重", unit: "kg", placeholder: "65", min: 25, max: 300, hint: "使用近期测量值，不需要填写目标体重。" },
      { key: "activity", title: "最后，看看日常节奏", question: "你的每日活动水平", hint: "综合工作、走动与运动选择最接近的一项。" }
    ], v = K(() => {
      const k = m[r.value], w = Ha(d.age)[k.key];
      return w ? { ...k, min: w[0], max: w[1] } : k;
    });
    function p() {
      if (r.value === 0 || r.value === 4 || !String(d[v.value.key] ?? "").trim()) return "";
      const k = Number(d[v.value.key]);
      return !Number.isFinite(k) || k < v.value.min || k > v.value.max || r.value === 1 && !Number.isInteger(k) ? `请输入 ${v.value.min}–${v.value.max} ${v.value.unit}${r.value === 1 ? "的整数年龄" : "范围内的数值"}` : "";
    }
    function g(k) {
      d.sex = k, u.value = "";
    }
    function C() {
      d[v.value.key] = "", u.value = "", r.value < 4 && r.value++;
    }
    function f() {
      if (u.value = p(), !u.value) {
        if (r.value < 4) {
          r.value++;
          return;
        }
        u.value = Xt(d), u.value || i("complete", { ...d });
      }
    }
    function y() {
      Je(() => c.value?.querySelector(".vb-step-input, .vb-choice-button, .vb-activity-choice")?.focus());
    }
    pe(r, () => {
      u.value = "", y();
    }), Le(y);
    function b(k) {
      if (k.key === "Escape" && n.profile) {
        i("close");
        return;
      }
      if (k.key !== "Tab") return;
      const w = [...c.value.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")], _ = w[0], R = w.at(-1);
      k.shiftKey && document.activeElement === _ ? (k.preventDefault(), R.focus()) : !k.shiftKey && document.activeElement === R && (k.preventDefault(), _.focus());
    }
    return (k, w) => (s(), o("div", Po, [
      e("section", {
        ref_key: "dialog",
        ref: c,
        class: "vb-wizard",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "vb-wizard-title",
        "aria-describedby": "vb-step-hint",
        onKeydown: b
      }, [
        e("div", Oo, [
          e("span", Fo, [
            L(G, { name: "leaf" })
          ]),
          w[10] || (w[10] = e("span", null, "建立你的营养档案", -1)),
          t.profile ? (s(), o("button", {
            key: 0,
            class: "vb-icon-button",
            "aria-label": "关闭档案编辑",
            onClick: w[0] || (w[0] = (_) => k.$emit("close"))
          }, [
            L(G, { name: "close" })
          ])) : $("", !0)
        ]),
        e("div", {
          class: "vb-wizard-progress",
          role: "progressbar",
          "aria-valuenow": r.value + 1,
          "aria-valuemin": "1",
          "aria-valuemax": "5",
          "aria-label": `档案设置，第 ${r.value + 1} 步，共 5 步`
        }, [
          (s(), o(F, null, H(5, (_) => e("span", {
            key: _,
            class: Se({ filled: _ <= r.value + 1 })
          }, null, 2)), 64))
        ], 8, zo),
        e("form", {
          onSubmit: ze(f, ["prevent"])
        }, [
          e("div", Lo, [
            e("span", qo, "第 " + l(r.value + 1) + " 步 / 共 5 步", 1),
            e("h2", Bo, l(v.value.title), 1),
            e("p", Vo, l(v.value.hint), 1)
          ]),
          r.value === 0 ? (s(), o("fieldset", Jo, [
            e("legend", Go, l(v.value.question), 1),
            (s(), o(F, null, H([["male", "男性"], ["female", "女性"]], ([_, R]) => e("button", {
              key: _,
              type: "button",
              class: Se(["vb-choice-button", { selected: d.sex === _ }]),
              "aria-pressed": d.sex === _,
              onClick: (x) => g(_)
            }, [
              e("span", Wo, l(_ === "male" ? "♂" : "♀"), 1),
              e("strong", null, l(R), 1),
              e("span", Ko, [
                d.sex === _ ? (s(), be(G, {
                  key: 0,
                  name: "check",
                  size: 14
                })) : $("", !0)
              ])
            ], 10, Ho)), 64))
          ])) : r.value < 4 ? (s(), o("div", Yo, [
            e("label", Xo, l(v.value.question), 1),
            e("div", Qo, [
              le((s(), o("input", {
                id: "vb-step-number",
                key: v.value.key,
                "onUpdate:modelValue": w[1] || (w[1] = (_) => d[v.value.key] = _),
                class: "vb-step-input",
                type: "number",
                inputmode: r.value === 1 ? "numeric" : "decimal",
                min: v.value.min,
                max: v.value.max,
                step: r.value === 1 ? 1 : 0.1,
                placeholder: v.value.placeholder,
                "aria-invalid": !!u.value,
                "aria-describedby": u.value ? "vb-step-error" : "vb-step-hint",
                onInput: w[2] || (w[2] = (_) => u.value = "")
              }, null, 40, Zo)), [
                [ke, d[v.value.key]]
              ]),
              e("span", null, l(v.value.unit), 1)
            ]),
            L(To, {
              modelValue: d[v.value.key],
              "onUpdate:modelValue": [
                w[3] || (w[3] = (_) => d[v.value.key] = _),
                w[4] || (w[4] = (_) => u.value = "")
              ],
              min: v.value.min,
              max: v.value.max,
              step: r.value === 1 ? 1 : 0.1,
              fallback: Number(v.value.placeholder),
              label: v.value.question,
              unit: v.value.unit
            }, null, 8, ["modelValue", "min", "max", "step", "fallback", "label", "unit"]),
            r.value === 1 && String(d.age) === "0" ? (s(), o("label", el, [
              w[11] || (w[11] = P("月龄（可选，0–11个月）", -1)),
              le(e("input", {
                "onUpdate:modelValue": w[5] || (w[5] = (_) => d.ageMonths = _),
                type: "number",
                min: "0",
                max: "11",
                step: "1",
                placeholder: "未填时暂不匹配婴儿参考值"
              }, null, 512), [
                [ke, d.ageMonths]
              ])
            ])) : $("", !0),
            e("p", tl, l(v.value.min) + "–" + l(v.value.max) + " " + l(v.value.unit) + " · 可拖动刻度调节", 1)
          ])) : (s(), o("fieldset", nl, [
            e("legend", sl, l(v.value.question), 1),
            (s(!0), o(F, null, H(h(Zn), (_) => (s(), o("button", {
              key: _.key,
              type: "button",
              class: Se(["vb-activity-choice", { selected: d.activity === _.key }]),
              "aria-pressed": d.activity === _.key,
              onClick: (R) => d.activity = _.key
            }, [
              e("span", ol, [
                L(G, {
                  name: _.icon
                }, null, 8, ["name"])
              ]),
              e("span", null, [
                e("strong", null, l(_.label), 1),
                e("small", null, l(_.detail), 1)
              ]),
              e("span", ll, [
                d.activity === _.key ? (s(), o("i", il)) : $("", !0)
              ])
            ], 10, al))), 128))
          ])),
          r.value === 4 ? (s(), o("label", rl, [
            w[13] || (w[13] = P("生理阶段（可选）", -1)),
            le(e("select", {
              "onUpdate:modelValue": w[6] || (w[6] = (_) => d.physiologicalStage = _)
            }, [...w[12] || (w[12] = [
              e("option", { value: "general" }, "一般情况", -1),
              e("option", { value: "pregnant" }, "孕期", -1),
              e("option", { value: "lactating" }, "哺乳期", -1),
              e("option", { value: "special" }, "其他需专业评估的情况", -1)
            ])], 512), [
              [We, d.physiologicalStage]
            ]),
            w[14] || (w[14] = e("small", null, "特殊阶段暂停通用营养目标；记录和查询仍可使用。", -1))
          ])) : $("", !0),
          r.value < 4 ? (s(), o("div", ul, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: C
            }, "跳过此项")
          ])) : $("", !0),
          e("p", dl, l(u.value), 1),
          e("div", cl, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: r.value === 0 && !t.profile,
              onClick: w[7] || (w[7] = (_) => r.value > 0 ? r.value-- : k.$emit("close"))
            }, [
              L(G, {
                name: "back",
                size: 17
              }),
              P(l(r.value === 0 && t.profile ? "取消" : "上一步"), 1)
            ], 8, vl),
            e("button", ml, [
              P(l(r.value === 4 ? "保存我的身体档案" : "下一步"), 1),
              L(G, {
                name: "arrow",
                size: 17
              })
            ])
          ])
        ], 32),
        e("button", {
          type: "button",
          class: "vb-button vb-button-quiet vb-skip-all",
          onClick: w[8] || (w[8] = (_) => i("complete", { sex: "", age: "", height: "", weight: "", activity: "" }))
        }, "跳过整个档案，先体验网站"),
        e("p", pl, [
          w[15] || (w[15] = P("已有邮箱账号？ ", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: w[9] || (w[9] = (_) => i("login"))
          }, "登录")
        ]),
        e("p", fl, [
          L(G, {
            name: "lock",
            size: 13
          }),
          w[16] || (w[16] = P("游客档案保存在本机；登录后可同步档案与饮食记录", -1))
        ])
      ], 544)
    ]));
  }
}, In = (t) => String(t?.name || "").split(" · ")[0].replace(/（[^）]*）/g, "").trim();
function Sn(t) {
  if (t?.__summary) return t.state || "";
  if (!t?.expanded) return t?.state || "";
  const a = String(t.source?.description || ""), n = [];
  return /\bRAW\b/.test(a) ? n.push("生") : /\bRSTD\b|ROASTED/.test(a) ? n.push("烤熟") : /\bBKD\b/.test(a) ? n.push("烘焙") : /FRIED/.test(a) ? n.push("煎炸") : /\bCKD\b|COOKED|\bBLD\b/.test(a) && n.push("熟"), /\bDRY MIX\b/.test(a) ? n.push("干混合料") : /\bDRIED\b|\bDRY\b/.test(a) && n.push("干制"), /\bCND\b/.test(a) && n.push("罐装"), /\bFRZ\b|FROZEN/.test(a) && n.push("冷冻"), /WO\/?\s*SALT|WITHOUT SALT/.test(a) ? n.push("无盐") : /\bW\/SALT\b|\bSALTED\b/.test(a) && n.push("加盐"), n.length ? n.join(" · ") : "具体品种与配方见数据来源";
}
const la = [
  { name: "豆腐", match: /豆腐|tofu/i, items: [["usda-16427", "普通豆腐 · 硫酸钙凝固"], ["sr28-16126", "硬豆腐 · 硫酸钙与卤水凝固"], ["sr28-16127", "嫩豆腐 · 硫酸钙与卤水凝固"], ["sr28-16159", "特硬豆腐 · 卤水凝固"], ["sr28-16129", "油炸豆腐"]] },
  { name: "西兰花", match: /西兰花|broccoli/i, items: [["broccoli", "西兰花 · 生"], ["sr28-11091", "西兰花 · 水煮沥干，无盐"]] },
  { name: "胡萝卜", match: /胡萝卜|carrot/i, items: [["carrot", "胡萝卜 · 生"], ["sr28-11125", "胡萝卜 · 水煮沥干，无盐"]] },
  { name: "菠菜", match: /菠菜|spinach/i, items: [["spinach", "菠菜 · 生"], ["sr28-11458", "菠菜 · 水煮沥干，无盐"]] },
  { name: "番茄", match: /番茄|西红柿|tomato/i, items: [["tomato", "红番茄 · 生"], ["sr28-11530", "红番茄 · 熟"]] }
];
function gl(t) {
  return (la.find((n) => n.items.some(([i]) => i === t?.key) || [n.name, ...n.name === "番茄" ? ["西红柿"] : []].includes(t?.name))?.items || []).filter(([n]) => re[n]?.source).map(([n, i]) => ({ id: n, label: i }));
}
const hl = Object.fromEntries(la.flatMap((t) => t.items)), ia = (t) => hl[t] || "";
function yl(t) {
  return t?.image ? Promise.resolve({
    ...t.imageCredit,
    image: t.image,
    subject: t.name,
    imageCredit: t.imageCredit,
    imageLabel: "食物照片",
    imageNote: t.imageNote
  }) : Promise.resolve(null);
}
function ra(t) {
  const a = E(null), n = E(!1), i = E(!1);
  let d = 0;
  async function r(u = !1) {
    const c = h(typeof t == "function" ? t() : t), m = ++d;
    if (a.value = null, i.value = !1, n.value = !!c && !c.image, !c) {
      n.value = !1;
      return;
    }
    try {
      a.value = await yl(c, { force: u }), i.value = !a.value;
    } catch {
      i.value = !0;
    } finally {
      m === d && (n.value = !1);
    }
  }
  return pe(() => {
    const u = h(typeof t == "function" ? t() : t);
    return [u?.key, u?.image];
  }, () => r(), { immediate: !0 }), { photo: a, loading: n, failed: i, retry: () => r(!0) };
}
function jt(t) {
  const a = typeof t == "string" ? t.trim() : "";
  return !a || /deepseek/i.test(a) ? "维衡 AI" : a;
}
const kl = {
  class: "vb-food-estimate vb-glass",
  "aria-live": "polite"
}, wl = { key: 0 }, $l = { key: 1 }, Cl = {
  key: 2,
  role: "status"
}, _l = { key: 3 }, Il = { class: "vb-portion-macros" }, Sl = { key: 0 }, Al = {
  key: 4,
  class: "vb-feature-error",
  role: "alert"
}, xl = { class: "vb-estimate-adjust" }, El = { class: "vb-field" }, Ml = ["disabled"], Ul = {
  __name: "FoodNutritionEstimate",
  props: { food: Object },
  emits: ["resolved"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(!1), r = E(""), u = E(null), c = E("");
    let m = 0;
    function v(f) {
      try {
        const b = JSON.parse(Ve.getItem("weiheng.food-estimate." + f?.key) || "null");
        if (b?.estimate)
          return u.value = { ...b, cached: !0 }, c.value = b.recipe || "", i("resolved", u.value), !0;
      } catch {
      }
      const y = Hs.estimates?.[f?.key];
      return y ? (u.value = { foodId: f.key, status: "complete", basisGrams: 100, valueType: "ai-estimate", cached: !0, model: y.model, generatedAt: y.generatedAt, estimate: { entryId: f.key, name: f.name, grams: 100, values: y.values, assumption: y.assumption } }, i("resolved", u.value), !0) : !1;
    }
    async function p() {
      const f = ++m, y = n.food?.key;
      d.value = !0, r.value = "", u.value = null, i("resolved", null);
      try {
        const b = await _t("food-estimate", { foodId: y, recipe: c.value.trim() });
        if (f !== m) return;
        u.value = b;
        try {
          Ve.setItem("weiheng.food-estimate." + y, JSON.stringify({ ...b, recipe: c.value }));
        } catch {
          r.value = "估算已返回，但本机缓存保存失败。";
        }
        i("resolved", b);
      } catch (b) {
        f === m && (r.value = b.message);
      } finally {
        f === m && (d.value = !1);
      }
    }
    pe(() => n.food?.key, () => {
      m++, c.value = "", r.value = "", d.value = !1, u.value = null, n.food && v(n.food);
    }, { immediate: !0 }), Ne(() => {
      m++;
    });
    const g = (f, y) => hn(f, y), C = () => Object.values(u.value?.estimate?.values || {}).some((f) => f && typeof f.value != "number" && typeof f.low == "number" && typeof f.high == "number");
    return (f, y) => (s(), o("section", kl, [
      e("h3", null, l(u.value ? "AI 估算参考" : "AI 营养估算"), 1),
      u.value?.estimate ? (s(), o("p", wl, [...y[1] || (y[1] = [
        e("strong", null, "每 100 克可食部分 · AI 估算", -1)
      ])])) : (s(), o("p", $l, "只估算缺失的热量、蛋白质、碳水和脂肪；数据库已有的营养数值保持原样。")),
      d.value ? (s(), o("p", Cl, "正在估算…")) : $("", !0),
      u.value?.estimate ? (s(), o("div", _l, [
        e("div", Il, [
          (s(!0), o(F, null, H(h(ht).filter((b) => g(u.value.estimate.values[b.id], b.unit) !== null), (b) => (s(), o("div", {
            key: b.id
          }, [
            e("span", null, l(b.name), 1),
            e("strong", null, [
              P(l(g(u.value.estimate.values[b.id], b.unit)) + " ", 1),
              e("small", null, l(b.unit), 1)
            ])
          ]))), 128))
        ]),
        e("p", null, l(C() ? "旧估算范围按上下限中点换为单值参考；" : "") + l(u.value.estimate.assumption), 1),
        u.value.cached ? (s(), o("small", Sl, "已保存的预估 · " + l(h(jt)(u.value.model || u.value.requestedModel)) + " · " + l(u.value.generatedAt) + " · 基准100克；不在查询时重新调用AI。", 1)) : $("", !0),
        y[2] || (y[2] = e("small", null, "按常见品种与做法给出单一参考值。实际配方、用油和份量会造成误差；维生素和矿物质仍显示未知。", -1))
      ])) : $("", !0),
      r.value ? (s(), o("p", Al, l(r.value), 1)) : $("", !0),
      e("details", xl, [
        e("summary", null, l(u.value ? "按实际做法调整估算" : "补充实际做法（可选）"), 1),
        e("label", El, [
          y[3] || (y[3] = P("原料与做法", -1)),
          le(e("textarea", {
            "onUpdate:modelValue": y[0] || (y[0] = (b) => c.value = b),
            maxlength: "800",
            rows: "2",
            placeholder: "例如：番茄、鸡蛋，用少量油炒；或注明酱料、糖、奶油等"
          }, null, 512), [
            [ke, c.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: d.value,
          onClick: p
        }, l(d.value ? "估算中…" : r.value ? "重试估算" : u.value ? "按补充内容重新估算" : "生成估算"), 9, Ml)
      ])
    ]));
  }
};
function Dl(t) {
  const a = String(t?.name || ""), n = String(t?.state || ""), i = (d, r) => ({ label: `${d} · 估算${r}克`, grams: r });
  return /米饭/.test(a) && !/生|干/.test(n) ? [i("小碗", 100), i("中碗", 150), i("大碗", 200)] : /鸡蛋/.test(a) && !/粉|液|鸭|鹅/.test(a) ? [i("1个去壳", 50)] : /香蕉/.test(a) ? [i("1根去皮", 100)] : /苹果/.test(a) ? [i("小个去核", 150), i("中个去核", 200)] : /牛奶|酸奶/.test(a) && !/粉|干酪|奶油/.test(a) ? [i("小杯（按重量）", 200), i("一份（按重量）", 250)] : [];
}
const jl = {
  key: 0,
  class: "vb-portion-presets"
}, Nl = ["onClick"], ua = {
  __name: "PortionPicker",
  props: { food: Object },
  emits: ["choose"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = K(() => Dl(n.food));
    return (r, u) => d.value.length ? (s(), o("div", jl, [
      u[0] || (u[0] = e("span", null, "份量参考", -1)),
      (s(!0), o(F, null, H(d.value, (c) => (s(), o("button", {
        key: c.label,
        class: "vb-button vb-button-quiet",
        type: "button",
        onClick: (m) => i("choose", c.grams)
      }, l(c.label), 9, Nl))), 128)),
      u[1] || (u[1] = e("small", null, "按份量大小调整克数。用杯估重时，请区分毫升和克。", -1))
    ])) : $("", !0);
  }
}, Rl = ["src", "alt", "loading"], Tl = {
  key: 1,
  class: "vb-food-photo-placeholder"
}, da = /* @__PURE__ */ Object.assign({ inheritAttrs: !0 }, {
  __name: "FoodImage",
  props: { food: Object, photo: Object, loading: Boolean, failed: Boolean, label: { type: Boolean, default: !0 }, lazy: { type: Boolean, default: !0 } },
  emits: ["image-error"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(!1);
    return pe(() => n.photo?.image, () => d.value = !1), (r, u) => (s(), o("div", {
      class: Se(["vb-food-visual", { "is-unavailable": !t.photo?.image || d.value, "is-loading": t.loading }])
    }, [
      t.photo?.image && !d.value ? (s(), o("img", {
        key: 0,
        src: t.photo.image,
        alt: t.food?.imageAlt || t.food?.name,
        loading: t.lazy ? "lazy" : "eager",
        decoding: "async",
        onError: u[0] || (u[0] = (c) => {
          d.value = !0, i("image-error");
        })
      }, null, 40, Rl)) : (s(), o("div", Tl, [
        L(G, {
          name: "bowl",
          size: 35
        }),
        e("strong", null, l(h(ia)(t.food?.key) || String(t.food?.name || "").split(" · ")[0]), 1),
        e("small", null, l(t.loading ? "正在加载照片…" : "该营养样本暂无单独照片"), 1)
      ])),
      t.label && t.photo?.image && !d.value ? (s(), o("span", {
        key: 2,
        class: Se({ "is-generated": t.photo.imageCredit?.generated, "is-online": t.photo.onlineCandidate })
      }, l(t.photo.imageLabel || "食物照片"), 3)) : $("", !0)
    ], 2));
  }
}), Pl = { class: "vb-food-detail-top" }, Ol = { class: "vb-eyebrow" }, Fl = { class: "vb-food-state" }, zl = { class: "vb-pill" }, Ll = {
  key: 0,
  class: "vb-field"
}, ql = ["value"], Bl = ["value"], Vl = {
  key: 0,
  class: "vb-intake-more"
}, Jl = {
  key: 1,
  class: "vb-feature-error"
}, Gl = { class: "vb-portion-controls" }, Hl = ["max"], Wl = ["value"], Kl = { class: "vb-portion-macros" }, Yl = { key: 0 }, Xl = { key: 0 }, Ql = ["disabled"], Zl = { class: "vb-food-all-nutrients" }, ei = { class: "vb-nutrient-table" }, ti = { class: "vb-nutrient-table-head" }, ni = { key: 0 }, si = ["href"], ai = { key: 1 }, oi = { key: 2 }, li = ["href"], ii = ["href"], ri = {
  __name: "FoodDetailModal",
  props: { foodId: String },
  emits: ["close", "add"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(n.foodId), r = E(100), u = E(Re()), c = E("unspecified"), m = E(null);
    pe(() => n.foodId, (U) => {
      d.value = U;
    }), pe(d, () => {
      m.value = null;
    });
    const v = K(() => re[d.value]), p = E("");
    async function g() {
      const U = d.value;
      p.value = "";
      try {
        await ot(U);
      } catch (j) {
        d.value === U && (p.value = j.message);
      }
    }
    pe(d, g, { immediate: !0 });
    const C = K(() => gl(re[n.foodId])), f = K(() => ht.some((U) => typeof v.value?.nutrients?.[U.id] != "number")), y = K(() => v.value?.__summary ? null : en(v.value, f.value ? m.value : null)), b = K(() => Qt([{ foodId: v.value.key, grams: Number(r.value), nutritionSnapshot: y.value }]).totals), k = K(() => !v.value?.__summary && Number(r.value) >= 0.1 && Number(r.value) <= 5e3 && u.value && u.value <= Re()), { photo: w, loading: _, failed: R } = ra(() => v.value), x = K(() => v.value?.imageCredit || w.value?.imageCredit || w.value);
    function I() {
      k.value && i("add", { foodId: v.value.key, grams: Number(r.value), date: u.value, meal: c.value, nutritionSnapshot: y.value });
    }
    return (U, j) => v.value ? (s(), be(tt, {
      key: 0,
      title: "食物详情",
      wide: "",
      onClose: j[6] || (j[6] = (q) => U.$emit("close"))
    }, {
      default: Qe(() => [
        e("div", Pl, [
          e("figure", null, [
            L(da, {
              food: v.value,
              photo: h(w),
              loading: h(_),
              failed: h(R),
              label: !1,
              lazy: !1,
              class: "vb-food-detail-image"
            }, null, 8, ["food", "photo", "loading", "failed"])
          ]),
          e("div", null, [
            e("p", Ol, l(v.value.categoryName), 1),
            e("h1", null, l(h(ia)(v.value.key) || h(In)(v.value)), 1),
            e("p", Fl, l(h(Sn)(v.value)), 1),
            e("span", zl, l(v.value.source ? "数据库" : m.value ? "AI估算" : "数据不完整"), 1),
            C.value.length ? (s(), o("label", Ll, [
              j[7] || (j[7] = P("选择营养样本", -1)),
              le(e("select", {
                "onUpdate:modelValue": j[0] || (j[0] = (q) => d.value = q),
                "aria-label": "选择营养样本"
              }, [
                C.value.some((q) => q.id === n.foodId) ? $("", !0) : (s(), o("option", {
                  key: 0,
                  value: n.foodId
                }, "当前食物 · " + l(h(re)[n.foodId]?.source ? "数据库" : "通用估算"), 9, ql)),
                (s(!0), o(F, null, H(C.value, (q) => (s(), o("option", {
                  key: q.id,
                  value: q.id
                }, l(q.label), 9, Bl))), 128))
              ], 512), [
                [We, d.value]
              ]),
              j[8] || (j[8] = e("small", null, "选择相符的品种和做法，分别查看营养成分。", -1))
            ])) : $("", !0)
          ])
        ]),
        f.value && !v.value.__summary ? (s(), o("details", Vl, [
          j[9] || (j[9] = e("summary", null, "查看估算依据与调整", -1)),
          L(Ul, {
            food: v.value,
            onResolved: j[1] || (j[1] = (q) => m.value = q)
          }, null, 8, ["food"])
        ])) : $("", !0),
        p.value ? (s(), o("p", Jl, [
          P(l(p.value) + " ", 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: g
          }, "重试")
        ])) : $("", !0),
        e("form", {
          class: "vb-food-portion-form",
          onSubmit: ze(I, ["prevent"])
        }, [
          L(ua, {
            food: v.value,
            onChoose: j[2] || (j[2] = (q) => r.value = q)
          }, null, 8, ["food"]),
          e("div", Gl, [
            e("label", null, [
              j[10] || (j[10] = P("可食部重量", -1)),
              le(e("input", {
                "onUpdate:modelValue": j[3] || (j[3] = (q) => r.value = q),
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                "aria-label": "实际食用克数"
              }, null, 512), [
                [ke, r.value]
              ]),
              j[11] || (j[11] = e("small", null, "克", -1))
            ]),
            e("label", null, [
              j[12] || (j[12] = P("记录日期", -1)),
              le(e("input", {
                "onUpdate:modelValue": j[4] || (j[4] = (q) => u.value = q),
                type: "date",
                max: h(Re)(),
                required: ""
              }, null, 8, Hl), [
                [ke, u.value]
              ])
            ]),
            e("label", null, [
              j[13] || (j[13] = P("餐次", -1)),
              le(e("select", {
                "onUpdate:modelValue": j[5] || (j[5] = (q) => c.value = q)
              }, [
                (s(!0), o(F, null, H(h(Gt), ([q, de]) => (s(), o("option", {
                  key: q,
                  value: q
                }, l(de), 9, Wl))), 128))
              ], 512), [
                [We, c.value]
              ])
            ])
          ]),
          e("div", Kl, [
            (s(!0), o(F, null, H(h(ht), (q) => (s(), o("div", {
              key: q.id
            }, [
              e("span", null, l(q.id === "carbs" ? "碳水" : q.name), 1),
              e("strong", null, [
                P(l(h(ws)(b.value[q.id])) + " ", 1),
                b.value[q.id].value != null || b.value[q.id].range ? (s(), o("small", Yl, l(q.unit), 1)) : $("", !0)
              ]),
              b.value[q.id].range ? (s(), o("small", Xl, "AI估算")) : $("", !0)
            ]))), 128))
          ]),
          e("button", {
            class: "vb-button vb-button-primary",
            type: "submit",
            disabled: !k.value
          }, [
            L(G, {
              name: "plus",
              size: 16
            }),
            j[14] || (j[14] = P("添加记录", -1))
          ], 8, Ql),
          j[15] || (j[15] = e("small", { class: "vb-data-note" }, "加入本次选择，实际吃过后保存当天记录。", -1))
        ], 32),
        e("details", Zl, [
          j[20] || (j[20] = e("summary", null, "查看完整营养与依据", -1)),
          j[21] || (j[21] = e("p", null, "每100克可食部；未知值不按0计算。AI单值为参考估算，不是实测值；旧估算范围按上下限中点换算。", -1)),
          e("div", ei, [
            e("div", ti, [
              j[16] || (j[16] = e("span", null, "营养指标", -1)),
              j[17] || (j[17] = e("span", null, "每100克数据库值", -1)),
              e("span", null, "本份 " + l(r.value) + " 克", 1)
            ]),
            (s(!0), o(F, null, H(h(Wa), (q) => (s(), o("div", {
              key: q.id
            }, [
              e("span", null, l(q.name), 1),
              e("span", null, l(h(Ct)(v.value.nutrients[q.id])) + " " + l(v.value.nutrients[q.id] != null ? q.unit : ""), 1),
              e("span", null, l(h(ws)(b.value[q.id])) + " " + l(b.value[q.id].value != null || b.value[q.id].range ? q.unit : "") + l(b.value[q.id].range ? " · AI估算" : ""), 1)
            ]))), 128))
          ]),
          e("p", null, "完整样本：" + l(v.value.name), 1),
          v.value.source ? (s(), o("p", ni, [
            e("a", {
              href: v.value.source.url,
              target: "_blank",
              rel: "noopener"
            }, l(v.value.source.name), 9, si),
            P(" · " + l(v.value.source.id) + " · " + l(v.value.source.license), 1),
            j[18] || (j[18] = e("br", null, null, -1)),
            P(l(v.value.source.description), 1)
          ])) : (s(), o("p", ai, "当前食物无可靠配方成分表；仅显示已保存的AI宏量营养估算，其余未知。")),
          j[22] || (j[22] = e("p", null, "碳水为差减法，维A采用RAE，叶酸采用DFE；不同口径不直接换算。", -1)),
          x.value ? (s(), o("p", oi, [
            j[19] || (j[19] = P("图片：", -1)),
            e("a", {
              href: x.value.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, l(x.value.title), 9, li),
            P(" / " + l(x.value.author) + " · ", 1),
            e("a", {
              href: x.value.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, l(x.value.license), 9, ii),
            P(" · " + l(x.value.modifications), 1)
          ])) : $("", !0)
        ])
      ]),
      _: 1
    })) : $("", !0);
  }
}, ui = { class: "vb-report-heading" }, di = { class: "vb-small-label" }, ci = { class: "vb-pill" }, vi = {
  key: 0,
  class: "vb-data-note"
}, mi = { key: 1 }, pi = ["disabled"], fi = {
  key: 2,
  class: "vb-inline-warning"
}, bi = {
  key: 3,
  class: "vb-inline-warning"
}, gi = { key: 4 }, hi = {
  key: 5,
  class: "vb-ai-progress vb-report-progress",
  role: "status"
}, yi = {
  key: 6,
  class: "vb-report-error",
  role: "alert"
}, ki = ["disabled"], wi = {
  key: 7,
  class: "vb-feature-error"
}, $i = {
  key: 0,
  class: "vb-report-estimation",
  "aria-live": "polite"
}, Ci = { class: "vb-report-estimation-heading" }, _i = { class: "vb-pill" }, Ii = {
  key: 0,
  class: "vb-report-estimation-list"
}, Si = { class: "vb-report-estimation-values" }, Ai = {
  key: 1,
  class: "vb-intake-more"
}, xi = { class: "vb-report-comparison" }, Ei = { key: 0 }, Mi = { key: 1 }, Ui = { key: 2 }, Di = { key: 3 }, ji = { key: 4 }, Ni = { key: 5 }, Ri = { key: 6 }, Ti = { key: 7 }, Pi = {
  key: 9,
  class: "vb-report-content"
}, Oi = { class: "vb-report-summary" }, Fi = { class: "vb-inline-warning" }, zi = {
  key: 10,
  class: "vb-intake-more"
}, Li = { class: "vb-report-meta" }, qi = { key: 0 }, Bi = {
  __name: "AiReportModal",
  props: { report: Object, record: Object, stale: Boolean, error: String, date: String },
  emits: ["close", "retry", "record"],
  setup(t) {
    const a = t, n = K(() => a.report?.calculation?.targets || Js(a.report?.snapshot?.profile)), i = K(() => {
      const C = a.report?.snapshot, f = a.report?.calculation?.estimation?.foods || [];
      if (!C || !f.length) return C?.intake;
      const y = ts(C.entries || [], f, { model: a.report?.model, generatedAt: a.report?.generatedAt });
      return Qt(y);
    }), d = [
      ["overview", "摄入概况"],
      ["targetComparison", "与目标的关系"],
      ["foodMix", "食物搭配"],
      ["attention", "值得关注"],
      ["suggestions", "下一餐可以这样调整"]
    ], r = (C) => C ? new Date(C).toLocaleString("zh-CN", { hour12: !1 }) : "", u = K(() => (a.report?.snapshot?.entries || []).flatMap((C) => {
      const f = C.referenceConfirmed === !1 ? null : re[C.foodId], y = ht.filter((b) => {
        const k = es(C, f, b.id);
        return typeof k.value != "number" && !k.range;
      }).map((b) => b.id);
      return y.length ? [{ name: C.name, grams: C.grams, missing: y }] : [];
    })), c = K(() => a.report?.calculation?.estimation?.missingFoodCount ?? u.value.length), m = K(() => a.report?.calculation?.estimation?.foods || []), v = (C) => (C > 0 ? "+" : C < 0 ? "−" : "") + Ct(Math.abs(C)), p = (C) => v(Ya(C)), g = (C) => `${Object.values(C?.values || {}).some((y) => y && typeof y.value != "number" && typeof y.low == "number" && typeof y.high == "number") ? "旧估算范围按上下限中点换为单值参考；" : ""}${C?.assumption || ""}`;
    return (C, f) => (s(), be(tt, {
      title: "AI 营养分析",
      wide: "",
      onClose: f[5] || (f[5] = (y) => C.$emit("close"))
    }, {
      default: Qe(() => [
        e("div", ui, [
          e("div", null, [
            e("span", di, l(t.report?.date || t.record?.date || t.date), 1),
            f[6] || (f[6] = e("h3", null, "当天饮食分析", -1))
          ]),
          e("span", ci, l(t.report?.status === "complete" ? "分析完成" : t.report?.status === "pending" ? "分析中" : ["failed", "interrupted"].includes(t.report?.status) || t.error ? "未完成" : t.record ? "尚未生成" : "无饮食记录"), 1)
        ]),
        t.record ? (s(), o("p", vi, "饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。")) : $("", !0),
        t.record && !t.report && !t.error ? (s(), o("section", mi, [
          f[7] || (f[7] = e("p", null, "分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: f[0] || (f[0] = (y) => C.$emit("retry"))
          }, "开始AI分析", 8, pi)
        ])) : $("", !0),
        t.stale && t.record && t.report?.status === "complete" ? (s(), o("p", fi, [
          f[8] || (f[8] = P("记录已更新，当前结果对应旧记录。", -1)),
          t.report?.status !== "pending" ? (s(), o("button", {
            key: 0,
            class: "vb-text-button",
            onClick: f[1] || (f[1] = (y) => C.$emit("retry"))
          }, "重新分析")) : $("", !0)
        ])) : $("", !0),
        !t.record && t.report ? (s(), o("p", bi, "当前没有对应的饮食记录，仍可查看已保存的报告快照。")) : t.record ? $("", !0) : (s(), o("section", gi, [
          f[9] || (f[9] = e("h3", null, "所选日期还没有饮食记录", -1)),
          f[10] || (f[10] = e("p", null, "先保存一餐，再生成这一天的报告。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: f[2] || (f[2] = (y) => C.$emit("record"))
          }, "去记录饮食")
        ])),
        t.report?.status === "pending" ? (s(), o("div", hi, [
          f[12] || (f[12] = e("span", { class: "vb-loading-ring" }, null, -1)),
          e("div", null, [
            f[11] || (f[11] = e("strong", null, "正在分析饮食搭配与营养目标…", -1)),
            e("small", null, l(c.value ? "同时自动估算 " + c.value + " 项食物的缺失指标。" : "程序已计算营养汇总，维衡 AI 正在生成解释与建议。"), 1)
          ])
        ])) : $("", !0),
        t.error || ["failed", "interrupted"].includes(t.report?.status) ? (s(), o("div", yi, [
          e("h3", null, l(t.report?.status === "interrupted" ? "AI 分析已中断" : "AI 分析生成失败"), 1),
          e("p", null, l(t.error || t.report.error), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: f[3] || (f[3] = (y) => C.$emit("retry"))
          }, "重新分析", 8, ki)
        ])) : $("", !0),
        t.report?.persistenceFailed ? (s(), o("p", wi, "报告暂时未写入浏览器数据库，请保留此页并检查存储权限。")) : $("", !0),
        t.report?.snapshot ? (s(), o(F, { key: 8 }, [
          f[16] || (f[16] = e("h3", { class: "vb-report-section-title" }, "今日摄入汇总", -1)),
          L(as, {
            summary: i.value || t.report.snapshot.intake,
            targets: n.value,
            estimating: t.report.status === "pending",
            details: ""
          }, null, 8, ["summary", "targets", "estimating"]),
          c.value ? (s(), o("section", $i, [
            e("div", Ci, [
              e("div", null, [
                e("h3", null, l(c.value === 1 ? "有 1 项食物缺少部分营养数据" : `有多项食物缺少部分营养数据（${c.value} 项）`), 1),
                f[13] || (f[13] = e("p", null, "缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。", -1))
              ]),
              e("span", _i, l(t.report?.status === "pending" ? "正在估算" : "AI 参考估算"), 1)
            ]),
            f[14] || (f[14] = e("p", { class: "vb-data-note" }, "缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。", -1)),
            m.value.length ? (s(), o("ul", Ii, [
              (s(!0), o(F, null, H(m.value, (y) => (s(), o("li", {
                key: y.entryId
              }, [
                e("div", null, [
                  e("strong", null, l(y.name) + " · " + l(h(Ct)(y.grams)) + " 克", 1),
                  e("small", null, l(g(y)), 1)
                ]),
                e("div", Si, [
                  (s(!0), o(F, null, H(h(ht).filter((b) => h(hn)(y.values[b.id], b.unit) !== null), (b) => (s(), o("span", {
                    key: b.id
                  }, l(b.id === "carbs" ? "碳水" : b.name) + " " + l(h(Ct)(h(hn)(y.values[b.id], b.unit))) + " " + l(b.unit), 1))), 128))
                ])
              ]))), 128))
            ])) : $("", !0)
          ])) : $("", !0),
          t.report.calculation?.comparison ? (s(), o("details", Ai, [
            f[15] || (f[15] = e("summary", null, "查看与需求参考的比较", -1)),
            e("div", xi, [
              (s(!0), o(F, null, H(t.report.calculation.comparison, (y) => (s(), o("div", {
                key: y.id
              }, [
                e("span", null, l(y.id === "carbs" ? "碳水" : y.name), 1),
                y.estimatedRange?.delta ? (s(), o("strong", Ei, " AI 估算参考差值：" + l(p(y.estimatedRange.delta)) + " " + l(y.unit), 1)) : y.delta !== null ? (s(), o("strong", Mi, l(y.delta > 0 ? "+" : "") + l(h(Ct)(y.delta)) + " " + l(y.unit), 1)) : (s(), o("strong", Ui, l(y.estimatedRange || y.complete && y.target === null ? "缺少个人目标，无法计算差值" : "AI 估算尚未完成"), 1)),
                y.estimatedRange?.delta ? (s(), o("small", Di, "按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。")) : y.estimatedRange && !y.estimatedRange.delta ? (s(), o("small", ji, "含AI单值估算，暂无适用个人目标。")) : y.delta !== null ? (s(), o("small", Ni, "记录合计减去全天目标，记录未必覆盖全天。")) : y.complete && y.target === null ? (s(), o("small", Ri, "请完善个人营养档案后再查看与目标的差值。")) : (s(), o("small", Ti, "数据不完整，暂不比较。"))
              ]))), 128))
            ])
          ])) : $("", !0)
        ], 64)) : $("", !0),
        t.report?.result ? (s(), o("div", Pi, [
          f[17] || (f[17] = e("span", { class: "vb-small-label" }, "AI 解释与建议", -1)),
          e("p", Oi, l(t.report.result.summary), 1),
          (s(), o(F, null, H(d, ([y, b]) => e("section", { key: y }, [
            t.report.result[y]?.length ? (s(), o(F, { key: 0 }, [
              e("h3", null, l(b), 1),
              e("ul", null, [
                (s(!0), o(F, null, H(t.report.result[y], (k, w) => (s(), o("li", { key: w }, l(k), 1))), 128))
              ])
            ], 64)) : $("", !0)
          ])), 64)),
          e("p", Fi, "分析范围：" + l(t.report.result.scope || "仅针对已记录的食物，不能代替身体检测或专业诊疗。"), 1)
        ])) : $("", !0),
        t.report ? (s(), o("details", zi, [
          f[18] || (f[18] = e("summary", null, "查看分析信息", -1)),
          e("div", Li, [
            e("span", null, "生成时间：" + l(r(t.report.generatedAt) || "尚未生成"), 1),
            t.report.model ? (s(), o("span", qi, "由 " + l(h(jt)(t.report.model)) + " 生成", 1)) : $("", !0),
            e("span", null, "数据版本：" + l(t.report.dataVersion), 1),
            e("span", null, "食物库：" + l(t.report.snapshot?.intake?.dataVersion), 1),
            e("small", null, l(h(Ka)), 1)
          ])
        ])) : $("", !0),
        t.report?.status === "complete" && t.record ? (s(), o("button", {
          key: 11,
          type: "button",
          class: "vb-button vb-button-quiet",
          onClick: f[4] || (f[4] = (y) => C.$emit("retry"))
        }, l(t.stale ? "用最新记录重新分析" : "重新分析这一天"), 1)) : $("", !0)
      ]),
      _: 1
    }));
  }
};
function Vi(t, a = 60) {
  return Array.isArray(t) ? t.flatMap((n) => {
    if (!n || typeof n.id != "string" || !Array.isArray(n.messages)) return [];
    const i = n.messages.find((m) => m?.role === "user" && (m.content?.trim() || m.attachments?.length));
    if (!i) return [];
    const d = String(i.content || "").replace(/\s+/g, " ").trim(), r = typeof n.title == "string" && n.title.trim() || d || i.attachments?.[0]?.name || "附件对话", u = [n.createdAt, ...n.messages.map((m) => m?.createdAt)].map((m) => Date.parse(m)).filter(Number.isFinite), c = u.length ? new Date(Math.max(...u)).toISOString() : "";
    return [{ id: n.id, title: r.slice(0, 80), pinned: n.pinned === !0, updatedAt: c, date: n.date }];
  }).sort((n, i) => Number(i.pinned) - Number(n.pinned) || i.updatedAt.localeCompare(n.updatedAt) || n.id.localeCompare(i.id)).slice(0, a) : [];
}
function Ji(t, a = /* @__PURE__ */ new Date()) {
  const n = new Date(t);
  if (!t || Number.isNaN(n.getTime())) return "较早对话";
  const i = (u) => new Date(u.getFullYear(), u.getMonth(), u.getDate()).getTime(), d = Math.round((i(a) - i(n)) / 864e5), r = n.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: !1 });
  return d === 0 ? "今天 " + r : d === 1 ? "昨天 " + r : n.toLocaleDateString("zh-CN", { ...n.getFullYear() !== a.getFullYear() ? { year: "numeric" } : {}, month: "numeric", day: "numeric" });
}
const Gi = { key: 0 }, Hi = {
  key: 0,
  class: "vb-recent-chat-list"
}, Wi = ["aria-current", "aria-label", "disabled", "onClick", "onContextmenu", "onKeydown"], Ki = { class: "vb-recent-chat-title" }, Yi = ["datetime"], Xi = {
  key: 0,
  "aria-hidden": "true"
}, Qi = ["aria-label", "disabled", "onClick"], Zi = {
  key: 1,
  class: "vb-recent-chat-empty"
}, er = { class: "vb-reset-actions" }, tr = ["disabled"], nr = { class: "vb-recent-delete-title" }, sr = { class: "vb-reset-actions" }, ar = ["disabled"], or = {
  __name: "RecentConversations",
  props: { items: { type: Array, default: () => [] }, activeId: String, busy: Boolean },
  emits: ["select", "action"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(null), r = E(null), u = E(null), c = E(null), m = E(null), v = E(""), p = E(null);
    let g = null;
    function C(x = !1) {
      d.value = null, x && g?.focus({ preventScroll: !0 });
    }
    async function f(x, I) {
      if (n.busy) return;
      g = x.currentTarget;
      const U = g.getBoundingClientRect(), j = x.type === "keydown" || x.type === "click" && x.detail === 0;
      d.value = { item: I, x: Math.max(10, Math.min(j ? U.left : x.clientX, innerWidth - 202)), y: Math.max(10, Math.min(j ? U.bottom : x.clientY, innerHeight - 190)) }, await Je(), r.value?.querySelector("button")?.focus();
    }
    function y(x) {
      d.value && !r.value?.contains(x.target) && C();
    }
    function b() {
      C();
    }
    function k(x) {
      if (x.key === "Escape") {
        x.preventDefault(), C(!0);
        return;
      }
      if (x.key === "Tab") {
        C();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(x.key)) return;
      x.preventDefault();
      const U = [...r.value.querySelectorAll("button")], j = U.indexOf(document.activeElement);
      U[x.key === "Home" ? 0 : x.key === "End" ? U.length - 1 : (j + (x.key === "ArrowDown" ? 1 : -1) + U.length) % U.length]?.focus();
    }
    async function w(x) {
      const I = d.value?.item;
      C(), I && (x === "rename" ? (v.value = I.title, c.value = I, await Je(), await Je(), p.value?.focus(), p.value?.select()) : x === "delete" ? m.value = I : (i("action", { id: I.id, action: x }), g?.focus({ preventScroll: !0 })));
    }
    function _() {
      const x = v.value.trim();
      !x || !c.value || (i("action", { id: c.value.id, action: "rename", title: x }), c.value = null);
    }
    function R() {
      m.value && (i("action", { id: m.value.id, action: "delete" }), m.value = null);
    }
    return pe(() => n.items.map((x) => x.id).join("|"), () => {
      d.value && !n.items.some((x) => x.id === d.value.item.id) && C(), c.value && !n.items.some((x) => x.id === c.value.id) && (c.value = null), m.value && !n.items.some((x) => x.id === m.value.id) && (m.value = null);
    }), pe([c, m], ([x, I], [U, j]) => {
      !x && !I && (U || j) && Je(() => {
        g?.isConnected ? g.focus({ preventScroll: !0 }) : u.value?.querySelector("button")?.focus({ preventScroll: !0 });
      });
    }), Le(() => {
      document.addEventListener("pointerdown", y), window.addEventListener("resize", b), document.addEventListener("scroll", b, !0);
    }), Ne(() => {
      document.removeEventListener("pointerdown", y), window.removeEventListener("resize", b), document.removeEventListener("scroll", b, !0);
    }), (x, I) => (s(), o(F, null, [
      e("section", {
        ref_key: "listPanel",
        ref: u,
        class: "vb-recent-chats",
        "aria-label": "最近对话"
      }, [
        e("header", null, [
          e("h2", null, [
            L(G, {
              name: "list",
              size: 15
            }),
            I[10] || (I[10] = P("最近对话", -1))
          ]),
          t.items.length ? (s(), o("span", Gi, l(t.items.length), 1)) : $("", !0)
        ]),
        t.items.length ? (s(), o("ol", Hi, [
          (s(!0), o(F, null, H(t.items, (U) => (s(), o("li", {
            key: U.id
          }, [
            e("button", {
              type: "button",
              class: Se({ "is-current": U.id === t.activeId }),
              "aria-current": U.id === t.activeId ? "true" : void 0,
              "aria-label": "继续对话：" + U.title,
              "aria-haspopup": "menu",
              disabled: t.busy,
              onClick: (j) => x.$emit("select", U.id),
              onContextmenu: ze((j) => f(j, U), ["prevent"]),
              onKeydown: [
                It(ze((j) => f(j, U), ["shift", "prevent"]), ["f10"]),
                It(ze((j) => f(j, U), ["prevent"]), ["contextmenu"])
              ]
            }, [
              e("span", Ki, [
                U.pinned ? (s(), be(G, {
                  key: 0,
                  name: "pin",
                  size: 12
                })) : $("", !0),
                P(l(U.title), 1)
              ]),
              e("time", {
                datetime: U.updatedAt || void 0
              }, l(h(Ji)(U.updatedAt)), 9, Yi),
              U.id === t.activeId ? (s(), o("i", Xi)) : $("", !0)
            ], 42, Wi),
            e("button", {
              type: "button",
              class: "vb-recent-more",
              "aria-label": "对话操作：" + U.title,
              "aria-haspopup": "menu",
              disabled: t.busy,
              onClick: ze((j) => f(j, U), ["stop"])
            }, [...I[11] || (I[11] = [
              e("span", { "aria-hidden": "true" }, "···", -1)
            ])], 8, Qi)
          ]))), 128))
        ])) : (s(), o("p", Zi, "开始聊天后，可在这里查看最近对话。"))
      ], 512),
      d.value || c.value || m.value ? (s(), be(qs, {
        key: 0,
        to: ".vb-app"
      }, [
        d.value ? (s(), o("div", {
          key: 0,
          ref_key: "menuPanel",
          ref: r,
          class: "vb-recent-menu",
          role: "menu",
          "aria-label": "对话操作",
          style: Zt({ left: d.value.x + "px", top: d.value.y + "px" }),
          onKeydown: k,
          onContextmenu: I[4] || (I[4] = ze(() => {
          }, ["prevent"]))
        }, [
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: I[0] || (I[0] = (U) => w("rename"))
          }, [
            L(G, {
              name: "edit",
              size: 16
            }),
            I[12] || (I[12] = P("重命名", -1))
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: I[1] || (I[1] = (U) => w("pin"))
          }, [
            L(G, {
              name: "pin",
              size: 16
            }),
            P(l(d.value.item.pinned ? "取消置顶" : "置顶"), 1)
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: I[2] || (I[2] = (U) => w("copy"))
          }, [
            L(G, {
              name: "copy",
              size: 16
            }),
            I[13] || (I[13] = P("复制对话", -1))
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            class: "is-danger",
            onClick: I[3] || (I[3] = (U) => w("delete"))
          }, [
            L(G, {
              name: "trash",
              size: 16
            }),
            I[14] || (I[14] = P("删除", -1))
          ])
        ], 36)) : $("", !0),
        c.value ? (s(), be(tt, {
          key: 1,
          title: "重命名对话",
          onClose: I[7] || (I[7] = (U) => c.value = null)
        }, {
          default: Qe(() => [
            e("form", {
              class: "vb-recent-rename",
              onSubmit: ze(_, ["prevent"])
            }, [
              I[15] || (I[15] = e("label", { for: "recent-conversation-name" }, "对话名称", -1)),
              le(e("input", {
                id: "recent-conversation-name",
                ref_key: "renameInput",
                ref: p,
                "onUpdate:modelValue": I[5] || (I[5] = (U) => v.value = U),
                maxlength: "80",
                autocomplete: "off"
              }, null, 512), [
                [ke, v.value]
              ]),
              e("div", er, [
                e("button", {
                  type: "button",
                  class: "vb-button vb-button-quiet",
                  onClick: I[6] || (I[6] = (U) => c.value = null)
                }, "取消"),
                e("button", {
                  type: "submit",
                  class: "vb-button vb-button-primary",
                  disabled: !v.value.trim() || t.busy
                }, "保存", 8, tr)
              ])
            ], 32)
          ]),
          _: 1
        })) : $("", !0),
        m.value ? (s(), be(tt, {
          key: 2,
          title: "删除这段对话？",
          onClose: I[9] || (I[9] = (U) => m.value = null)
        }, {
          default: Qe(() => [
            e("p", nr, l(m.value.title), 1),
            I[16] || (I[16] = e("p", null, "删除后无法恢复；登录账号的对话会同步删除，饮食记录不受影响。", -1)),
            e("div", sr, [
              e("button", {
                type: "button",
                class: "vb-button vb-button-quiet",
                onClick: I[8] || (I[8] = (U) => m.value = null)
              }, "取消"),
              e("button", {
                type: "button",
                class: "vb-button vb-button-primary",
                disabled: t.busy,
                onClick: R
              }, "删除对话", 8, ar)
            ])
          ]),
          _: 1
        })) : $("", !0)
      ])) : $("", !0)
    ], 64));
  }
}, lr = /* @__PURE__ */ Pe(or, [["__scopeId", "data-v-0e6adb80"]]);
let bt;
function ir(t, a = 600) {
  const n = String(t || "").replace(/```[\s\S]*?```/g, "").replace(/!?\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/<[^>]*>/g, "").replace(/\[\d+\]/g, "").replace(/^[\s#>*|\-]+/gm, "").replace(/[*_`|]/g, "").replace(/\s+/g, " ").trim();
  if (n.length <= a) return n;
  const i = n.slice(0, a), d = Math.max(i.lastIndexOf("。"), i.lastIndexOf("；"), i.lastIndexOf(". "));
  return (d > a / 2 ? i.slice(0, d + 1) : i) + "。摘要播报结束，完整内容请查看页面。";
}
function rr({ host: t = globalThis, onState: a = () => {
} } = {}) {
  let n = null, i = !1;
  const d = () => !!t.speechSynthesis && typeof t.SpeechSynthesisUtterance == "function";
  function r() {
    const m = n;
    n = null, m && (m.onend = m.onerror = null, bt === c && (t.speechSynthesis.cancel(), bt = null), a({ speaking: !1, error: "" }));
  }
  function u(m) {
    if (i) return !1;
    if (!d())
      return a({ speaking: !1, error: "当前浏览器不支持语音播报，请阅读文字摘要。" }), !1;
    const v = ir(m);
    if (!v) return !1;
    bt?.stop();
    try {
      const p = new t.SpeechSynthesisUtterance(v);
      n = p, bt = c, p.lang = "zh-CN", p.rate = 1;
      const g = t.speechSynthesis.getVoices();
      return p.voice = g.find((C) => /^zh[-_]CN$/i.test(C.lang) && C.localService) || g.find((C) => /^zh/i.test(C.lang) && C.localService) || g.find((C) => /^zh/i.test(C.lang)) || null, p.onend = () => {
        n === p && (n = null, bt === c && (bt = null), a({ speaking: !1, error: "" }));
      }, p.onerror = () => {
        n === p && (n = null, bt === c && (bt = null), a({ speaking: !1, error: "浏览器未能完成播报，可以重试或阅读文字摘要。" }));
      }, a({ speaking: !0, error: "" }), t.speechSynthesis.speak(p), !0;
    } catch {
      return r(), a({ speaking: !1, error: "语音播报暂时不可用，请阅读文字摘要。" }), !1;
    }
  }
  const c = { speak: u, stop: r, supported: d, dispose() {
    r(), i = !0;
  } };
  return c;
}
function Is() {
  bt?.stop();
}
const ur = { class: "vb-speech-playback" }, dr = ["aria-pressed", "disabled"], cr = {
  key: 0,
  role: "status"
}, vr = {
  __name: "SpeechPlayback",
  props: { text: String, active: { type: Boolean, default: !0 }, label: { type: String, default: "播报摘要" } },
  setup(t) {
    const a = t, n = E({ speaking: !1, error: "" }), i = rr({ host: window, onState: (u) => {
      n.value = u;
    } });
    function d() {
      n.value.speaking ? i.stop() : i.speak(a.text);
    }
    function r() {
      document.hidden && i.stop();
    }
    return pe([() => a.text, () => a.active], () => i.stop()), Le(() => document.addEventListener("visibilitychange", r)), Ne(() => {
      i.dispose(), document.removeEventListener("visibilitychange", r);
    }), (u, c) => (s(), o("div", ur, [
      e("button", {
        type: "button",
        class: "vb-text-button",
        "aria-pressed": n.value.speaking,
        disabled: !t.active || !t.text?.trim(),
        title: "由浏览器语音服务播报摘要，可随时停止",
        onClick: d
      }, [
        L(G, {
          name: n.value.speaking ? "stop" : "speaker",
          size: 16
        }, null, 8, ["name"]),
        P(l(n.value.speaking ? "停止播报" : t.label), 1)
      ], 8, dr),
      n.value.error ? (s(), o("small", cr, l(n.value.error), 1)) : $("", !0)
    ]));
  }
}, ca = /* @__PURE__ */ Pe(vr, [["__scopeId", "data-v-6ba794f5"]]), mr = { key: 0 }, pr = { key: 1 }, fr = { key: 2 }, br = {
  key: 3,
  role: "status"
}, gr = /* @__PURE__ */ At({
  __name: "CreditCostHint",
  props: {
    kind: {},
    compact: { type: Boolean }
  },
  setup(t) {
    const a = t, n = Qn("openMembership"), i = K(() => Xe(a.kind)), d = K(() => Te.value?.balance === 0);
    return (r, u) => (s(), o("span", {
      class: Se(["vb-credit-hint", { "is-credit-short": i.value || d.value }])
    }, [
      t.compact ? (s(), o("span", mr, "当前积分 " + l(h(Te)?.balance ?? "—") + " · 本次消耗 " + l(h(Kt)(t.kind)), 1)) : t.kind === "photo" && h(Te)?.guest && h(Te).guestPhotos ? (s(), o("span", pr, "游客免费识别剩余 " + l(h(Te).guestPhotos.remaining) + " / " + l(h(Te).guestPhotos.limit) + " 次 · 本次消耗 " + l(h(Kt)(t.kind)) + " 分", 1)) : (s(), o("span", fr, "当前积分 " + l(h(Te)?.balance ?? "—") + " · 本次消耗 " + l(h(Kt)(t.kind)), 1)),
      !t.compact && (i.value || d.value) ? (s(), o("span", br, l(d.value ? "积分已用完。" : "本次操作积分不足。") + l(h(Te)?.todayClaimable ? "可领取今日免费积分。" : "可查看会员方案。"), 1)) : $("", !0),
      !t.compact && (i.value || d.value) && h(n) ? (s(), o("button", {
        key: 4,
        class: "vb-text-button",
        type: "button",
        onClick: u[0] || (u[0] = //@ts-ignore
        (...c) => h(n) && h(n)(...c))
      }, "前往会员中心")) : $("", !0)
    ], 2));
  }
}), rs = /* @__PURE__ */ Pe(gr, [["__scopeId", "data-v-01448a23"]]);
function hr(t, a) {
  const n = t.reduce((c, m) => c + m.length, 0), i = new ArrayBuffer(44 + n * 2), d = new DataView(i), r = (c, m) => {
    for (let v = 0; v < m.length; v++) d.setUint8(c + v, m.charCodeAt(v));
  };
  r(0, "RIFF"), d.setUint32(4, 36 + n * 2, !0), r(8, "WAVE"), r(12, "fmt "), d.setUint32(16, 16, !0), d.setUint16(20, 1, !0), d.setUint16(22, 1, !0), d.setUint32(24, a, !0), d.setUint32(28, a * 2, !0), d.setUint16(32, 2, !0), d.setUint16(34, 16, !0), r(36, "data"), d.setUint32(40, n * 2, !0);
  let u = 44;
  for (const c of t) for (const m of c) {
    const v = Math.max(-1, Math.min(1, m));
    d.setInt16(u, Math.round(v * (v < 0 ? 32768 : 32767)), !0), u += 2;
  }
  return i;
}
class yr {
  constructor(a = globalThis) {
    this.host = a, this.closed = !1, this.ending = !1, this.chunks = [], this.samples = 0;
  }
  async start() {
    const a = this.host, n = a.AudioContext || a.webkitAudioContext;
    if (!n || !a.AudioWorkletNode || !a.navigator?.mediaDevices?.getUserMedia) {
      this.onerror?.({ error: "unsupported" });
      return;
    }
    try {
      try {
        this.context = new n({ sampleRate: 16e3 });
      } catch {
        this.context = new n();
      }
      if (await this.context.resume(), this.closed) return;
      this.onpermission?.();
      const i = await a.navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: !0, noiseSuppression: !0 }, video: !1 });
      if (this.closed) {
        i.getTracks().forEach((d) => d.stop());
        return;
      }
      if (this.stream = i, await this.context.audioWorklet.addModule("/assets/speech/capture-worklet.js"), this.closed) return;
      this.source = this.context.createMediaStreamSource(i), this.node = new a.AudioWorkletNode(this.context, "vb-speech-capture"), this.node.port.onmessage = ({ data: d }) => {
        if (this.closed) return;
        if (d.flushed) {
          this.ending && this.transcribe();
          return;
        }
        const r = Math.floor(this.context.sampleRate * 60.1) - this.samples;
        if (r > 0) {
          const u = d.length > r ? d.slice(0, r) : d;
          this.chunks.push(u), this.samples += u.length;
        }
        this.samples >= this.context.sampleRate * 60 && !this.ending && this.onlimit?.();
      }, this.source.connect(this.node), this.node.connect(this.context.destination), this.onstart?.();
    } catch (i) {
      this.closed || this.onerror?.({ error: i?.name === "NotAllowedError" ? "not-allowed" : i?.name === "NotFoundError" ? "audio-capture" : "recognition-failed" });
    }
  }
  stop() {
    this.closed || this.ending || (this.ending = !0, this.releaseMicrophone(), this.node ? this.node.port.postMessage("flush") : this.end());
  }
  releaseMicrophone() {
    this.stream?.getTracks().forEach((a) => a.stop()), this.source?.disconnect(), this.node?.disconnect();
  }
  async transcribe() {
    if (!(this.uploading || this.closed)) {
      this.uploading = !0, this.ontranscribing?.();
      try {
        const a = hr(this.chunks, this.context.sampleRate);
        this.chunks = [], this.request = new this.host.AbortController();
        const n = await this.host.fetch("/api/speech/transcribe", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "audio/wav" }, body: a, signal: this.request.signal });
        if (this.closed) return;
        const i = await n.json().catch(() => ({}));
        if (!n.ok) {
          this.onerror?.({ error: "service-error", message: i.error || "语音服务暂时不可用，请稍后重试。" });
          return;
        }
        const d = String(i.text || "").trim();
        d && this.onresult?.({ results: [Object.assign([{ transcript: d }], { isFinal: !0 })] }), this.end();
      } catch {
        this.closed || this.onerror?.({ error: "network" });
      }
    }
  }
  end() {
    if (this.closed) return;
    const a = this.onend;
    this.abort(), a?.();
  }
  abort() {
    this.closed || (this.closed = !0, this.chunks = [], this.releaseMicrophone(), this.node && (this.node.port.onmessage = null), this.request?.abort(), this.context?.close().catch(() => {
    }));
  }
}
function va({ host: t = globalThis, engineFactory: a = () => new yr(t), onState: n = () => {
}, onTranscript: i = () => {
} } = {}) {
  let d = null, r, u = !1, c = !1, m = { phase: "idle", interim: "", message: "", error: !1 };
  const v = t.setTimeout?.bind(t) || setTimeout, p = t.clearTimeout?.bind(t) || clearTimeout, g = (w) => {
    m = { ...m, ...w }, n({ ...m });
  };
  function C() {
    r !== void 0 && p(r), r = void 0;
    const w = d;
    return d = null, w && (w.onstart = w.onresult = w.onerror = w.onend = w.ontranscribing = w.onpermission = w.onlimit = null), w;
  }
  function f(w, _ = !1, R = !1) {
    const x = C();
    if (R) try {
      x?.abort();
    } catch {
    }
    g({ phase: "idle", interim: "", message: w, error: _ });
  }
  function y() {
    f("", !1, !0);
  }
  function b() {
    if (u || d) return !1;
    if (t.isSecureContext === !1)
      return g({ message: "请通过 HTTPS 网站或本机 localhost 使用语音输入。", error: !0 }), !1;
    let w;
    try {
      w = a();
    } catch {
      return g({ message: "语音识别暂时不可用，请使用文字输入。", error: !0 }), !1;
    }
    d = w, c = !1;
    const _ = /* @__PURE__ */ new Set(), R = () => !u && d === w;
    w.onpermission = () => {
      R() && g({ message: "请允许浏览器使用麦克风，说完后点击停止。" });
    }, w.ontranscribing = () => {
      R() && g({ phase: "stopping", message: "正在上传录音并识别…" });
    }, w.onlimit = () => {
      R() && k();
    }, w.onstart = () => {
      R() && (r !== void 0 && p(r), g({ phase: "listening", message: "正在聆听，再次点击可停止。", error: !1 }), r = v(() => {
        R() && k();
      }, 6e4));
    }, w.onresult = (x) => {
      if (!R()) return;
      const I = [], U = [];
      for (let j = 0; j < x.results.length; j++) {
        const q = x.results[j], de = String(q?.[0]?.transcript || "");
        q?.isFinal ? _.has(j) || (_.add(j), de.trim() && I.push(de)) : U.push(de);
      }
      I.length && (c = !0, i(I.join("").trim())), R() && g({ interim: U.join("").slice(0, 240) });
    }, w.onerror = (x) => {
      if (!R()) return;
      f({
        unsupported: "当前浏览器不支持录音，请升级浏览器，或使用输入法的语音功能。",
        network: "录音上传或识别连接失败，请检查网络后重试。已输入的文字会保留。",
        "recognition-failed": "本次语音识别中断，请重试。已识别的文字会保留。",
        "not-allowed": "未获得麦克风权限，请在浏览器的网站设置中允许麦克风后重试。",
        "audio-capture": "未检测到可用麦克风，请检查设备连接与权限。",
        aborted: "语音输入已停止。"
      }[x.error] || (x.error === "service-error" ? String(x.message || "语音服务暂时不可用。").slice(0, 100) : "语音识别失败，请重试或使用文字输入。"), x.error !== "aborted", !0);
    }, w.onend = () => {
      R() && f(c ? "语音已转成文字，请核对后发送。" : "没有识别到文字，可以再次点击语音输入。");
    }, g({ phase: "starting", interim: "", message: "正在准备中文语音识别，请稍候…", error: !1 });
    try {
      return w.start(), R() && m.phase === "starting" && (r = v(() => {
        R() && f("麦克风准备超时，请检查权限后重试。", !0, !0);
      }, 3e4)), !0;
    } catch {
      return R() && f("无法开启麦克风，请检查浏览器权限后重试。", !0, !0), !1;
    }
  }
  function k() {
    if (!d || m.phase === "stopping") return;
    const w = d;
    r !== void 0 && p(r), g({ phase: "stopping", message: "正在完成识别…" });
    try {
      w.stop(), d === w && (r = v(() => {
        d === w && f("语音识别等待超时，请重试。已输入的文字会保留。", !0, !0);
      }, 45e3));
    } catch {
      f("语音输入已停止。", !1, !0);
    }
  }
  return { start: b, stop: k, cancel: y, dispose() {
    y(), u = !0;
  } };
}
function ma(t, a, n = 1200) {
  const i = String(a || "").trim(), d = String(t || ""), r = d + (d && i && !/\s$/.test(d) ? " " : "") + i;
  return { text: r.slice(0, n), truncated: r.length > n };
}
function Wn(t) {
  const a = String(t || "");
  return /^(?:好的[，,\s]*)?pdf(?:格式)?[。.!！]?$/i.test(a.trim()) ? "pdf" : /^(?:好的[，,\s]*)?(?:word|docx)(?:格式)?[。.!！]?$/i.test(a.trim()) ? "docx" : !/(生成|导出|下载|保存|制作|整理|做成|转换|转成|给我|发我|用|格式|create|generate|export|download|save|make|convert)/i.test(a) || /^(什么是|如何|怎么|为什么|what\b|how\b|why\b)/i.test(a.trim()) ? null : [["pdf", /pdf/i], ["docx", /word|docx|\.doc\b/i], ["png", /png|长图|图片文档|图片格式|(?:导出|保存).{0,8}图片/i]].map(([i, d]) => ({ format: i, index: a.search(d) })).filter((i) => i.index >= 0).sort((i, d) => i.index - d.index)[0]?.format || null;
}
function kr(t) {
  const a = String(t || "").trim(), n = /^\s*#{1,6}\s+\S/m.exec(a);
  if (!n || !n.index) return a;
  const i = a.slice(0, n.index), d = i.split(`
`).map((c) => c.trim()).filter((c) => c && !/^[-*_]{3,}$/.test(c)), r = /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i, u = /(身高|体重|年龄|孕期|哺乳|过敏|疾病|营养|能量|热量|kcal|蛋白|用药)/i;
  return r.test(i) && d.every((c) => /(PDF|Word|文件|附件|导出|下载|复制|格式)/i.test(c) && !u.test(c)) ? a.slice(n.index).trim() : a;
}
function zn(t) {
  const a = String(t || "").trim();
  return a.length < 400 && !/^\s*(?:#{1,6}\s|\|)/m.test(a) && /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i.test(a);
}
function wr(t) {
  try {
    const a = new URL(t.trim());
    return ["https:", "http:"].includes(a.protocol) ? a.href : null;
  } catch {
    return null;
  }
}
function Lt(t) {
  const a = [], n = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let i = 0, d;
  for (; d = n.exec(t); ) {
    if (d.index > i && a.push(t.slice(i, d.index)), d[1] !== void 0) {
      const r = wr(d[2]);
      a.push(r ? Fe("a", { href: r, target: "_blank", rel: "noopener noreferrer" }, d[1]) : d[0]);
    } else d[3] !== void 0 ? a.push(Fe("strong", null, d[3])) : a.push(Fe("code", null, d[4]));
    i = n.lastIndex;
  }
  return i < t.length && a.push(t.slice(i)), a;
}
function Ss(t) {
  return t.trim().replace(/^\||\|$/g, "").split("|").map((a) => a.trim());
}
function As(t) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(t);
}
function $r(t) {
  const a = String(t || "").replace(/\r\n?/g, `
`).split(`
`), n = [];
  for (let i = 0; i < a.length; ) {
    const d = a[i];
    if (!d.trim()) {
      i++;
      continue;
    }
    const r = d.match(/^\s*(```|~~~)([^`]*)$/);
    if (r) {
      const v = [], p = r[2].trim().replace(/[^a-z0-9_-]/gi, "").slice(0, 30);
      for (i++; i < a.length && !a[i].trimStart().startsWith(r[1]); ) v.push(a[i++]);
      i < a.length && i++, n.push(Fe("pre", null, Fe("code", { class: p ? `language-${p}` : void 0 }, v.join(`
`))));
      continue;
    }
    const u = d.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
    if (u) {
      n.push(Fe(`h${u[1].length}`, null, Lt(u[2]))), i++;
      continue;
    }
    if (i + 1 < a.length && d.includes("|") && As(a[i + 1])) {
      const v = Ss(d), p = [];
      for (i += 2; i < a.length && a[i].trim() && a[i].includes("|"); ) p.push(Ss(a[i++]));
      n.push(Fe("div", { class: "vb-markdown-table-wrap" }, Fe("table", null, [
        Fe("thead", null, Fe("tr", null, v.map((g) => Fe("th", null, Lt(g))))),
        Fe("tbody", null, p.map((g) => Fe("tr", null, v.map((C, f) => Fe("td", null, Lt(g[f] || ""))))))
      ])));
      continue;
    }
    const c = d.match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
    if (c) {
      const v = !!c[2], p = [];
      for (; i < a.length; ) {
        const g = a[i].match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
        if (!g || !!g[2] !== v) break;
        p.push(Fe("li", null, Lt(g[3]))), i++;
      }
      n.push(Fe(v ? "ol" : "ul", null, p));
      continue;
    }
    const m = [d];
    for (i++; i < a.length && a[i].trim() && !/^\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|```|~~~)/.test(a[i]) && !(i + 1 < a.length && a[i].includes("|") && As(a[i + 1])); ) m.push(a[i++]);
    n.push(Fe("p", null, Lt(m.join(`
`))));
  }
  return n;
}
const gn = At({
  name: "SafeMarkdown",
  props: { content: { type: String, default: "" } },
  setup(t) {
    return () => Fe("div", { class: "vb-safe-markdown" }, $r(t.content));
  }
}), Cr = ["aria-busy"], _r = {
  class: "vb-chat-export-options",
  "aria-label": "下载计划"
}, Ir = ["href", "download", "title"], Sr = ["disabled", "onClick"], Ar = {
  key: 0,
  role: "status"
}, xr = {
  key: 1,
  role: "alert"
}, Er = { key: 2 }, Mr = {
  __name: "ChatMessageExport",
  props: { content: { type: String, required: !0 }, question: { type: String, default: "" }, auto: Boolean },
  emits: ["retry"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E({}), r = E(""), u = E(""), c = E("");
    let m = 0, v = !1, p = !1;
    const g = K(() => Wn(n.question)), C = K(() => r.value || g.value || "pdf"), f = K(() => ({ pdf: "PDF", docx: "Word", png: "图片" })[C.value]), y = K(() => d.value[C.value]), b = K(() => kr(n.content));
    function k() {
      for (const R of Object.values(d.value)) setTimeout(() => URL.revokeObjectURL(R.url), 3e4);
      d.value = {};
    }
    async function w(R = C.value) {
      if (u.value || d.value[R]) {
        d.value[R] && (r.value = R);
        return;
      }
      const x = m, I = b.value, U = n.question;
      r.value = R, u.value = R, c.value = "";
      try {
        if (g.value && zn(I)) throw new Error("尚未生成文档正文，请重新生成。");
        const { createChatExport: j, preparedChatDownload: q } = await import("./chatExport-BCM5BWUu.js");
        if (x !== m) return;
        const de = await j(R, I, { question: U });
        if (x !== m) return;
        d.value = { ...d.value, [R]: q(de) };
      } catch (j) {
        x === m && (c.value = j instanceof Error ? j.message : "文件生成失败，请重试。");
      } finally {
        x === m && (u.value = "");
      }
    }
    function _() {
      !v || !n.auto || !g.value || p || u.value || d.value[g.value] || c.value || (p = !0, requestAnimationFrame(() => setTimeout(() => {
        p = !1, v && n.auto && g.value && w(g.value);
      }, 0)));
    }
    return pe(() => [n.content, n.question], () => {
      m++, k(), r.value = "", u.value = "", c.value = "", _();
    }), pe(() => n.auto, _), Le(() => {
      v = !0, _();
    }), Ne(() => {
      v = !1, m++, k();
    }), (R, x) => g.value ? (s(), o("div", {
      key: 0,
      class: "vb-chat-document",
      "aria-label": "计划正文与下载",
      "aria-busy": !!u.value
    }, [
      L(h(gn), {
        class: "vb-chat-document-body",
        content: b.value
      }, null, 8, ["content"]),
      e("div", _r, [
        (s(), o(F, null, H([["pdf", "PDF"], ["docx", "Word"], ["png", "长图"]], ([I, U]) => (s(), o(F, { key: I }, [
          d.value[I] ? (s(), o("a", {
            key: 0,
            href: d.value[I].url,
            download: d.value[I].filename,
            title: d.value[I].filename
          }, l(I === "png" ? "保存长图" : "下载 " + U), 9, Ir)) : (s(), o("button", {
            key: 1,
            type: "button",
            disabled: !!u.value,
            onClick: (j) => w(I)
          }, l(u.value === I ? "正在生成…" : "生成 " + U), 9, Sr))
        ], 64))), 64))
      ]),
      y.value ? (s(), o("small", Ar, l(f.value) + " 文件已生成", 1)) : $("", !0),
      c.value ? (s(), o("div", xr, [
        e("p", null, l(c.value), 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: x[0] || (x[0] = (I) => h(zn)(b.value) ? i("retry") : w())
        }, l(h(zn)(b.value) ? "重新生成正文" : "重试生成文件"), 1)
      ])) : $("", !0),
      y.value?.pageCount ? (s(), o("small", Er, "内容较长，" + l(y.value.pageCount) + " 张图片已打包为 ZIP。", 1)) : $("", !0)
    ], 8, Cr)) : $("", !0);
  }
}, Ur = /* @__PURE__ */ Pe(Mr, [["__scopeId", "data-v-3fcab6f8"]]);
function Dr({ viewport: t, isActive: a = () => !0, onChange: n = () => {
}, threshold: i = 64 }) {
  let d = !0;
  const r = () => a() && t() && t().clientHeight > 0, u = (g) => g.classList?.contains("is-empty"), c = (g) => Math.max(0, g.scrollHeight - g.clientHeight - g.scrollTop);
  function m() {
    const g = t();
    n(!!(r() && !u(g) && c(g) > i));
  }
  function v(g = !1) {
    if (g && (d = !0), !r()) {
      n(!1);
      return;
    }
    const C = t();
    if (u(C)) {
      d = !0, g && (C.scrollTop = 0), n(!1);
      return;
    }
    d && (C.scrollTop = Math.max(0, C.scrollHeight - C.clientHeight)), m();
  }
  function p() {
    r() && (d = u(t()) || c(t()) <= i, m());
  }
  return { layout: v, onScroll: p, jump: () => v(!0) };
}
function jr({ viewport: t, content: a, active: n, thread: i, messages: d }) {
  const r = E(!1), u = Dr({ viewport: () => t.value, isActive: () => n.value, onChange: (b) => r.value = b });
  let c = !1, m = !1, v = !1, p, g;
  function C(b = !1) {
    v = v || b, !(!c || m) && (m = !0, Je(() => {
      if (!c) {
        m = !1;
        return;
      }
      p = requestAnimationFrame(() => {
        if (p = void 0, m = !1, !c) return;
        const k = v;
        v = !1, u.layout(k);
      });
    }));
  }
  function f() {
    g?.disconnect(), t.value && g?.observe(t.value), a.value && g?.observe(a.value), C();
  }
  const y = () => C();
  return pe(d, () => C(), { deep: !0, flush: "post" }), pe([i, n], () => C(!0), { flush: "post" }), pe([t, a], f, { flush: "post" }), Le(() => {
    c = !0, typeof ResizeObserver < "u" && (g = new ResizeObserver(y)), f(), window.addEventListener("resize", y), C(!0);
  }), Ne(() => {
    c = !1, g?.disconnect(), p !== void 0 && cancelAnimationFrame(p), window.removeEventListener("resize", y);
  }), { showJump: r, onScroll: u.onScroll, onContentLoad: y, jumpToLatest: () => C(!0) };
}
function Nr({ root: t, header: a, composer: n, onResize: i = () => {
} }) {
  let d, r, u = !1, c = -1, m = -1;
  function v() {
    if (r = void 0, !u || !t.value) return;
    const C = Math.ceil(a.value?.getBoundingClientRect().height || 0), f = Math.ceil(n.value?.getBoundingClientRect().height || 0);
    !C || !f || C === c && f === m || (c = C, m = f, t.value.style.setProperty("--vb-chat-header-height", C + "px"), t.value.style.setProperty("--vb-chat-composer-height", f + "px"), i());
  }
  function p() {
    u && r === void 0 && (r = requestAnimationFrame(v));
  }
  function g() {
    d?.disconnect();
    for (const C of [a.value, n.value]) C && d?.observe(C);
    p();
  }
  pe([t, a, n], g, { flush: "post" }), Le(() => {
    u = !0, typeof ResizeObserver < "u" && (d = new ResizeObserver(p)), g(), window.addEventListener("resize", p, { passive: !0 });
  }), Ne(() => {
    u = !1, d?.disconnect(), window.removeEventListener("resize", p), r !== void 0 && cancelAnimationFrame(r);
  });
}
function Rr(t, a, n) {
  return t.push({ id: a, role: "assistant", content: "", status: "sending", createdAt: n }), t[t.length - 1];
}
function xs(t, a = {}, n = []) {
  const i = new Set(n), d = {};
  for (const r of new Set((t.threads || []).map((u) => u.date))) {
    const u = (t.threads || []).filter((p) => p.date === r).sort((p, g) => String(g.createdAt || "").localeCompare(String(p.createdAt || ""))), c = u.find((p) => p.id === a[r]), m = u.find((p) => p.id === t.activeByDate?.[r]), v = c && (c.messages?.length || i.has(c.id)) ? c : m?.messages?.length ? m : u.find((p) => p.messages?.length) || c || m || u[0];
    v && (d[r] = v.id);
  }
  return d;
}
const Tr = 24e3, Es = 220;
function Pr(t, a) {
  const n = Date.parse(t || a || "");
  return Number.isFinite(n) ? n : 0;
}
function Ms(t) {
  const a = String(t || "").trim();
  return a.length > Es ? `${a.slice(0, Es)}…` : a;
}
function Or(t, a, n = !0) {
  if (!n || !Array.isArray(t)) return "";
  const i = [];
  for (const u of t) {
    if (!u || u.id === a || !Array.isArray(u.messages)) continue;
    const c = u.messages;
    for (let m = 0; m < c.length - 1; m++) {
      const v = c[m], p = c[m + 1];
      if (v?.role !== "user" || p?.role !== "assistant" || v.status !== "complete" || p.status !== "complete" || v.attachments?.length || p.attachments?.length) continue;
      const g = Ms(v.content), C = Ms(p.content);
      !g || !C || (i.push({
        date: typeof u.date == "string" ? u.date : "",
        time: Pr(v.createdAt, u.createdAt),
        user: g,
        assistant: C
      }), m++);
    }
  }
  const d = i.sort((u, c) => u.time - c.time).slice(-50);
  let r = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  for (; r.length > Tr && d.length; )
    d.shift(), r = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  return r;
}
function Fr(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || Xt(t)) return null;
  const a = (r) => r == null || r === "" ? void 0 : Number(r), n = a(t.age), i = a(t.height), d = a(t.weight);
  return {
    sex: t.sex || "",
    ...n !== void 0 ? { age: n } : {},
    ...i !== void 0 ? { height: i } : {},
    ...d !== void 0 ? { weight: d } : {},
    activity: t.activity,
    ...a(t.ageMonths) !== void 0 ? { ageMonths: a(t.ageMonths) } : {},
    ...t.physiologicalStage ? { physiologicalStage: t.physiologicalStage } : {}
  };
}
const zr = 3, Lr = 24e3, Us = 6e4, qr = 8e5, Br = 6, Vr = ".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt,.md,.csv,.json,.log";
function pa(t) {
  const a = String(t.name || "").split(".").pop().toLowerCase(), n = ["jpg", "jpeg", "png", "webp"].includes(a) ? "image" : ["pdf", "docx", "txt", "md", "csv", "json", "log"].includes(a) ? "document" : null;
  if (!n) throw new Error("支持 JPG、PNG、WebP、PDF、DOCX、TXT、MD、CSV 和 JSON 文件。");
  if (!t.size) throw new Error("这个文件是空的，请重新选择。");
  if (t.size > (n === "image" ? 8 : 10) * 1024 * 1024)
    throw new Error(n === "image" ? "单张照片不能超过 8 MB。" : "单个文件不能超过 10 MB。");
  return n;
}
function Jr(t) {
  const a = String(t).replace(/\u0000/g, "").trim();
  if (!a) throw new Error("没有读取到文字。扫描版 PDF 请改为上传页面截图。");
  if (a.length > Lr) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
  return a;
}
let qt;
function Gr() {
  return qt || (qt = new Promise((t, a) => {
    if (!globalThis.indexedDB) {
      a(new Error("浏览器无法保存聊天附件，请检查隐私设置。"));
      return;
    }
    const n = indexedDB.open(lo("weiheng.chat-attachments.v1"), 1);
    n.onupgradeneeded = () => n.result.createObjectStore("attachments", { keyPath: "id" }), n.onsuccess = () => {
      const i = n.result;
      i.onversionchange = () => {
        i.close(), qt = void 0;
      }, t(i);
    }, n.onerror = n.onblocked = () => a(new Error("无法打开聊天附件存储，请检查浏览器隐私设置。"));
  }).catch((t) => {
    throw qt = void 0, t;
  })), qt;
}
async function kn(t, a) {
  const n = await Gr();
  if (t === "readwrite" && Ut()) throw new Error("正在重置本地数据，已停止保存附件。");
  return new Promise((i, d) => {
    const r = n.transaction("attachments", t), u = a(r.objectStore("attachments"));
    r.oncomplete = () => i(u.result), r.onerror = r.onabort = () => d(new Error("聊天附件保存失败，可能本地存储空间不足。"));
  });
}
const Hr = (t) => kn("readwrite", (a) => a.put(t));
async function Ln(t) {
  const a = await kn("readonly", (i) => i.get(t));
  if (a) return a;
  const n = await yo("chat-image", t);
  if (n)
    return await kn("readwrite", (i) => i.put(n)), n;
}
async function cn(t) {
  const a = await kn("readwrite", (n) => n.delete(t));
  return await ho("chat-image", t), a;
}
function Wr(t) {
  return new Promise((a, n) => {
    const i = new FileReader();
    i.onload = () => a(String(i.result)), i.onerror = () => n(new Error("照片读取失败，请重新选择。")), i.readAsDataURL(t);
  });
}
async function Kr(t) {
  const a = await createImageBitmap(t).catch(() => {
    throw new Error("照片无法读取，请换用 JPG、PNG 或 WebP。");
  });
  try {
    if (a.width * a.height > 4e7) throw new Error("照片分辨率过大，请缩小后上传。");
    const n = document.createElement("canvas"), i = Math.min(1, 1600 / Math.max(a.width, a.height));
    n.width = Math.max(1, Math.round(a.width * i)), n.height = Math.max(1, Math.round(a.height * i));
    const d = n.getContext("2d");
    if (!d) throw new Error("浏览器暂不支持照片处理。");
    d.fillStyle = "#fff", d.fillRect(0, 0, n.width, n.height), d.drawImage(a, 0, 0, n.width, n.height);
    for (const r of [0.85, 0.68, 0.5]) {
      const u = await new Promise((m, v) => n.toBlob((p) => p ? m(p) : v(new Error("照片压缩失败。")), "image/jpeg", r)), c = await Wr(u);
      if (c.length <= qr) return c;
    }
    throw new Error("照片压缩后仍然过大，请裁剪后重试。");
  } finally {
    a.close();
  }
}
async function Yr(t) {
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
    const i = await n.promise;
    if (i.numPages > 40) throw new Error("PDF 超过 40 页，请截取需要讨论的页面后上传。");
    const d = [];
    for (let r = 1; r <= i.numPages; r++) {
      const u = await i.getPage(r), c = await u.getTextContent();
      if (d.push(c.items.map((m) => "str" in m ? m.str + (m.hasEOL ? `
` : " ") : "").join("")), d.join(`
`).length > 24e3) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
      u.cleanup();
    }
    return d.join(`

`);
  } catch (i) {
    throw i instanceof Error && i.name === "PasswordException" ? new Error("PDF 已加密，请解锁后再上传。") : i;
  } finally {
    await n.destroy();
  }
}
async function Xr(t) {
  const { unzipSync: a, strFromU8: n } = await import("./browser-CJhYS1h6.js"), i = a(new Uint8Array(await t.arrayBuffer()), {
    filter: (r) => r.name === "word/document.xml" && r.originalSize <= 4 * 1024 * 1024
  });
  if (!i["word/document.xml"]) throw new Error("Word 文件无效或内容过大，请另存为 DOCX 或 TXT 后重试。");
  const d = new DOMParser().parseFromString(n(i["word/document.xml"]), "application/xml");
  if (d.querySelector("parsererror")) throw new Error("Word 文件内容无法读取。");
  return Array.from(d.getElementsByTagNameNS("*", "p")).map((r) => Array.from(r.getElementsByTagNameNS("*", "*")).map((u) => u.localName === "t" ? u.textContent || "" : u.localName === "tab" ? "	" : u.localName === "br" ? `
` : "").join("")).join(`
`);
}
async function Qr(t, a) {
  const n = pa(t), i = { id: a, kind: n, name: t.name.slice(0, 180), size: t.size, mimeType: t.type };
  if (n === "image") return { ...i, mimeType: "image/jpeg", dataUrl: await Kr(t) };
  const d = t.name.split(".").pop()?.toLowerCase();
  let r;
  try {
    if (d === "pdf") r = await Yr(t);
    else if (d === "docx") r = await Xr(t);
    else {
      const u = new Uint8Array(await t.arrayBuffer());
      r = new TextDecoder().decode(u), r.includes("�") && (r = new TextDecoder("gb18030").decode(u));
    }
  } catch (u) {
    throw new Error(u instanceof Error && /[\u4e00-\u9fff]/.test(u.message) ? u.message : "文件无法读取，请确认文件完整，或另存为 TXT 后重试。");
  }
  return { ...i, text: Jr(r) };
}
const Zr = { class: "vb-simple-actions" }, eu = { class: "vb-simple-date" }, tu = ["max", "disabled"], nu = ["aria-expanded"], su = { "aria-label": "对话选项" }, au = { class: "vb-simple-options-panel" }, ou = {
  key: 0,
  class: "vb-simple-history"
}, lu = ["value", "disabled"], iu = ["value"], ru = ["value"], uu = { class: "vb-memory-toggle" }, du = ["disabled"], cu = { class: "vb-chat-history-dialog-body" }, vu = { class: "vb-simple-starters" }, mu = ["onClick"], pu = { class: "vb-simple-context" }, fu = {
  key: 0,
  class: "vb-simple-avatar",
  "aria-label": "维衡 AI"
}, bu = ["aria-busy"], gu = {
  key: 0,
  class: "vb-chat-sent-attachments"
}, hu = ["aria-label", "onClick"], yu = ["src", "alt"], ku = {
  key: 1,
  class: "vb-simple-loading",
  role: "status"
}, wu = {
  key: 2,
  class: "vb-simple-text"
}, $u = {
  class: "vb-simple-error",
  role: "alert"
}, Cu = ["disabled", "onClick"], _u = {
  key: 4,
  class: "vb-simple-text"
}, Iu = {
  key: 7,
  class: "vb-chat-search-status",
  role: "status"
}, Su = {
  key: 8,
  class: "vb-chat-search-warning"
}, Au = {
  key: 9,
  class: "vb-chat-sources"
}, xu = ["href"], Eu = {
  key: 10,
  class: "vb-chat-sources"
}, Mu = ["href"], Uu = { key: 0 }, Du = {
  key: 11,
  class: "vb-answer-actions"
}, ju = ["onClick"], Nu = ["aria-expanded", "disabled", "onClick"], Ru = { key: 0 }, Tu = { key: 1 }, Pu = ["onClick"], Ou = {
  key: 12,
  class: "vb-simple-message-meta"
}, Fu = { class: "vb-simple-composer-inner" }, zu = ["accept"], Lu = {
  key: 0,
  class: "vb-chat-draft-attachments",
  "aria-label": "待发送附件"
}, qu = ["disabled", "aria-label", "onClick"], Bu = ["src", "alt"], Vu = {
  key: 0,
  role: "status"
}, Ju = {
  key: 1,
  role: "alert"
}, Gu = { key: 2 }, Hu = ["aria-label", "onClick"], Wu = { class: "vb-simple-editor-bottom" }, Ku = { class: "vb-chat-input-tools" }, Yu = {
  class: "vb-chat-search-toggle",
  title: "开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。"
}, Xu = { class: "vb-chat-send-actions" }, Qu = ["disabled"], Zu = ["aria-label", "aria-pressed", "disabled"], ed = ["aria-label", "disabled"], td = ["role"], nd = {
  key: 1,
  class: "vb-simple-notice",
  role: "alert"
}, sd = ["role"], ad = { class: "vb-simple-footnote" }, od = {
  key: 0,
  class: "vb-simple-quick"
}, ld = { class: "vb-simple-quick-panel" }, id = ["onClick"], rd = { class: "vb-simple-privacy" }, ud = {
  key: 1,
  class: "vb-simple-status",
  role: "status"
}, dd = { class: "vb-chat-footnote-end" }, cd = { class: "vb-reset-actions" }, vd = ["src", "alt"], md = {
  key: 1,
  class: "vb-chat-text-preview"
}, pd = { class: "vb-data-note" }, Ds = "weiheng.ai-diet-chat.v1", fd = /* @__PURE__ */ At({
  __name: "AiDietAssistantPage",
  props: {
    active: { type: Boolean, default: !0 },
    records: { default: () => [] },
    targets: { default: null },
    profile: { default: null },
    initialDate: { default: "" }
  },
  emits: ["propose-voice-record", "cancel-voice-record"],
  setup(t, { expose: a, emit: n }) {
    const i = t, d = n, r = [
      "分析今天已记录的营养摄入，并说明数据完整性。",
      "查看已记录食物的维生素和矿物质摄入情况，缺失数据请说明。",
      "解释我的营养参考值及其适用范围。",
      "根据饮食记录安排下一餐，先询问必要的就餐条件。"
    ];
    function u() {
      return typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    function c(N) {
      return Array.isArray(N) ? N.flatMap((M) => {
        if (!M || typeof M != "object") return [];
        const S = M;
        try {
          const Q = new URL(String(S.url || ""));
          return ["https:", "http:"].includes(Q.protocol) ? [{
            title: typeof S.title == "string" ? S.title.slice(0, 180) : "网页来源",
            url: Q.href,
            siteName: typeof S.siteName == "string" ? S.siteName.slice(0, 100) : void 0,
            date: typeof S.date == "string" ? S.date.slice(0, 40) : void 0
          }] : [];
        } catch {
          return [];
        }
      }).slice(0, 5) : [];
    }
    function m(N) {
      return Array.isArray(N) ? N.flatMap((M) => {
        if (!M || typeof M != "object") return [];
        const S = M;
        try {
          const Q = new URL(String(S.url || ""));
          return Q.protocol !== "https:" || typeof S.id != "string" || typeof S.title != "string" ? [] : [{
            id: S.id.slice(0, 80),
            title: S.title.slice(0, 180),
            sourceTitle: typeof S.sourceTitle == "string" ? S.sourceTitle.slice(0, 180) : void 0,
            version: typeof S.version == "string" ? S.version.slice(0, 100) : "",
            url: Q.href,
            summary: typeof S.summary == "string" ? S.summary.slice(0, 1200) : "",
            kind: typeof S.kind == "string" ? S.kind.slice(0, 40) : "本地整理摘要",
            matchedTerms: Array.isArray(S.matchedTerms) ? S.matchedTerms.filter((me) => typeof me == "string").slice(0, 8) : [],
            rank: typeof S.rank == "number" ? S.rank : void 0
          }];
        } catch {
          return [];
        }
      }).slice(0, 3) : [];
    }
    function v() {
      try {
        const N = JSON.parse(Ve.getItem(Ds) || "null");
        if (!N || typeof N != "object") return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1, deleted: {} };
        const M = N, S = Array.isArray(M.threads) ? M.threads.flatMap((ie) => {
          if (!ie || typeof ie != "object") return [];
          const xe = ie;
          return typeof xe.id != "string" || !at(xe.date) || !Array.isArray(xe.messages) ? [] : [{
            ...ro(xe),
            id: xe.id,
            date: xe.date,
            createdAt: typeof xe.createdAt == "string" ? xe.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
            messages: xe.messages.filter((he) => !!(he && typeof he == "object" && ["user", "assistant"].includes(he.role) && typeof he.content == "string")).map((he) => ({
              ...he,
              status: he.status === "sending" ? "failed" : he.status,
              error: he.status === "sending" ? "页面刷新时请求中断。点击重试可继续这条问题。" : he.error,
              webSearch: typeof he.webSearch == "boolean" ? he.webSearch : void 0,
              webSearchStatus: typeof he.webSearchStatus == "string" ? he.webSearchStatus.slice(0, 80) : void 0,
              webSearchWarning: typeof he.webSearchWarning == "string" ? he.webSearchWarning.slice(0, 160) : void 0,
              webSources: c(he.webSources),
              localSources: m(he.localSources)
            }))
          }];
        }) : [], Q = M.activeByDate && typeof M.activeByDate == "object" ? Object.fromEntries(Object.entries(M.activeByDate).filter(([ie, xe]) => at(ie) && typeof xe == "string")) : {}, me = M.deleted && typeof M.deleted == "object" ? Object.fromEntries(Object.entries(M.deleted).filter(([ie, xe]) => ie.length <= 120 && Number.isFinite(xe) && Number(xe) > 0)) : {};
        return { deleted: me, threads: S.filter((ie) => !me[ie.id]).slice(-60), activeByDate: Q, memoryEnabled: M.memoryEnabled !== !1, webSearchEnabled: M.webSearchEnabled === !0 };
      } catch {
        return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1, deleted: {} };
      }
    }
    const p = v(), g = E(p.threads), C = E(p.deleted), f = E(xs(p, p.activeByDate)), y = /* @__PURE__ */ new Set(), b = E(p.memoryEnabled), k = E(p.webSearchEnabled), w = E(Re());
    pe(() => i.initialDate, (N) => {
      N && at(N) && N <= Re() && (w.value = N);
    });
    const _ = E(""), R = E(null);
    function x() {
      const N = R.value;
      N && (N.style.height = "auto", N.style.height = Math.min(N.scrollHeight, 120) + "px");
    }
    pe(_, () => {
      Je(x);
    }, { flush: "post" }), Le(() => {
      x(), window.addEventListener("resize", x);
    }), Ne(() => window.removeEventListener("resize", x));
    const I = E(null), U = E([]), j = E({}), q = E(null), de = K(() => U.value.some((N) => N.status === "ready"));
    let ce = 0;
    const X = E(""), W = E(""), ne = E(!1), fe = E(!1), Ae = E(!1);
    Le(() => {
      Ae.value = !0;
    });
    const te = E({}), Ge = E(null);
    function se() {
      if (!fe.value || !$e.value || !O.value || !D.value) return;
      const N = $e.value.getBoundingClientRect(), M = O.value.getBoundingClientRect(), S = D.value.getBoundingClientRect();
      te.value = { "--vb-history-left": Math.round(N.left + 12) + "px", "--vb-history-top": Math.round(M.bottom + 12) + "px", "--vb-history-bottom": Math.max(12, Math.round(innerHeight - S.top + 12)) + "px" };
    }
    function B() {
      Ge.value && (Ge.value.open = !1), fe.value = !fe.value;
    }
    pe(fe, (N) => {
      N && Je(se);
    }), Le(() => window.addEventListener("resize", se)), Ne(() => window.removeEventListener("resize", se)), pe(() => i.active, (N) => {
      N || (fe.value = !1);
    });
    function J(N) {
      Z(N), fe.value = !1;
    }
    const $e = E(null), O = E(null), D = E(null), A = E(null), ae = E(null), Y = K(() => g.value.some((N) => N.messages.some((M) => M.status === "sending"))), ge = K(() => i.records.find((N) => N.date === w.value)), De = K(() => ge.value?.entries || []), Ie = K(() => ({
      energy: typeof i.targets?.tdee == "number" ? i.targets.tdee : null,
      protein: i.targets?.macros?.find((N) => N.id === "protein")?.grams ?? null,
      carbs: i.targets?.macros?.find((N) => N.id === "carbs")?.grams ?? null,
      fat: i.targets?.macros?.find((N) => N.id === "fat")?.grams ?? null
    })), Ce = K(() => g.value.find((N) => N.id === f.value[w.value])), ue = K(() => Ce.value?.messages || []), { showJump: Oe, onScroll: je, onContentLoad: Ze, jumpToLatest: Me } = jr({ viewport: A, content: ae, active: K(() => i.active), thread: K(() => Ce.value?.id), messages: ue });
    Nr({ root: $e, header: O, composer: D, onResize: Ze });
    const _e = K(() => g.value.filter((N) => N.messages.length).sort((N, M) => M.createdAt.localeCompare(N.createdAt)));
    function Z(N) {
      if (!i.active || Y.value) return;
      const M = g.value.find((S) => S.id === N);
      M && (w.value = M.date, f.value[M.date] = M.id);
    }
    function z(N) {
      Z(N.target.value);
    }
    const T = K(() => Vi(g.value));
    async function ve(N) {
      if (!i.active || Y.value) return;
      const M = g.value.find((S) => S.id === N.id);
      if (M) {
        if (N.action === "rename") {
          const S = N.title?.trim().slice(0, 80);
          if (!S) return;
          M.title = S, M.titleUpdatedAt = Date.now();
        } else if (N.action === "pin")
          M.pinned = !M.pinned, M.pinUpdatedAt = Date.now();
        else if (N.action === "copy") {
          try {
            await navigator.clipboard.writeText(uo(M)), W.value = "对话文字已复制。";
          } catch {
            W.value = "暂时无法访问剪贴板，可在回复下方使用导出。";
          }
          return;
        } else if (N.action === "delete") {
          C.value[M.id] = Date.now(), g.value = g.value.filter((Q) => Q.id !== M.id);
          const S = new Set(g.value.flatMap((Q) => Q.messages.flatMap((me) => me.attachments || [])).map((Q) => Q.id));
          Nt(M.messages.map((Q) => ({ ...Q, attachments: Q.attachments?.filter((me) => !S.has(me.id)) })));
          for (const [Q, me] of Object.entries(f.value)) me === M.id && delete f.value[Q];
          y.delete(M.id), vt(w.value), W.value = "这段对话已删除。";
        } else return;
        oe();
      }
    }
    a({ openRecentThread: Z, manageRecentThread: ve });
    function ye(N) {
      const M = ue.value, S = M.findIndex((Q) => Q.id === N);
      return M.slice(0, S).reverse().find((Q) => Q.role === "user")?.content || "";
    }
    function Ue(N) {
      const { id: M, kind: S, name: Q, size: me, mimeType: ie } = N;
      return { id: M, kind: S, name: Q, size: me, mimeType: ie };
    }
    function dt(N) {
      return N >= 1024 * 1024 ? `${(N / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(N / 1024))} KB`;
    }
    async function yt(N) {
      const M = ce;
      W.value = "";
      for (const S of N) {
        if (M !== ce) break;
        if (U.value.length >= zr) {
          W.value = "每条消息最多添加 3 个附件。";
          break;
        }
        let Q;
        try {
          Q = pa(S);
        } catch (ie) {
          W.value = ie instanceof Error ? ie.message : "这个文件暂不支持。";
          continue;
        }
        const me = u();
        U.value.push({ id: me, kind: Q, name: S.name.slice(0, 180), size: S.size, mimeType: S.type, status: "reading" });
        try {
          const ie = await Qr(S, me);
          if (!U.value.some((qe) => qe.id === me)) continue;
          if (U.value.reduce((qe, Ye) => qe + (Ye.value?.text?.length || 0), ie.text?.length || 0) > Us) throw new Error("本条消息的附件文字总量不能超过 60,000 字。");
          await Hr(ie);
          const he = U.value.find((qe) => qe.id === me);
          if (!he) {
            await cn(me);
            continue;
          }
          j.value[me] = ie, he.value = ie, he.status = "ready";
        } catch (ie) {
          const xe = U.value.find((he) => he.id === me);
          xe && (xe.status = "failed", xe.error = ie instanceof Error ? ie.message : "附件读取失败，请重新选择。");
        }
      }
    }
    function ct(N) {
      const M = N.target, S = Array.from(M.files || []);
      M.value = "", yt(S);
    }
    function xn(N) {
      const M = Array.from(N.clipboardData?.files || []).filter((S) => S.type.startsWith("image/"));
      M.length && (N.preventDefault(), yt(M));
    }
    function En(N) {
      N.dataTransfer?.types.includes("Files") && N.preventDefault();
    }
    function nn(N) {
      const M = Array.from(N.dataTransfer?.files || []);
      M.length && (N.preventDefault(), yt(M));
    }
    function Ot(N) {
      U.value = U.value.filter((M) => M.id !== N), delete j.value[N], cn(N).catch(() => {
        W.value = "本地附件未能移除，请检查存储设置。";
      });
    }
    function sn() {
      const N = U.value.flatMap((S) => S.status === "ready" && S.value ? [S.value] : []), M = new Set(N.map((S) => S.id));
      return U.value = U.value.filter((S) => !M.has(S.id)), N;
    }
    async function an(N) {
      try {
        const M = j.value[N.id] || await Ln(N.id);
        if (!M) throw new Error("附件已不在本地存储中，请重新添加。");
        q.value = M;
      } catch (M) {
        W.value = M instanceof Error ? M.message : "无法预览附件。";
      }
    }
    const on = E(0), ln = () => {
      on.value++;
    };
    window.addEventListener("weiheng-media-synced", ln), Ne(() => window.removeEventListener("weiheng-media-synced", ln)), pe(() => [ue.value.flatMap((N) => N.attachments || []).map((N) => N.id).join(","), on.value], async () => {
      for (const N of ue.value.flatMap((M) => M.attachments || []))
        if (!j.value[N.id])
          try {
            const M = await Ln(N.id);
            M && (j.value[N.id] = M);
          } catch {
          }
    }, { immediate: !0 });
    function Ft(N) {
      const M = { id: u(), date: N, createdAt: (/* @__PURE__ */ new Date()).toISOString(), messages: [] };
      if (g.value.push(M), g.value.length > 60) {
        const S = g.value.splice(0, g.value.length - 60);
        Nt(S.flatMap((Q) => Q.messages));
      }
      return f.value[N] = M.id, M;
    }
    function Nt(N) {
      for (const M of N.flatMap((S) => S.attachments || []))
        delete j.value[M.id], cn(M.id).catch(() => {
          X.value = "部分旧附件未能清理，请检查浏览器存储设置。";
        });
    }
    function vt(N) {
      const M = f.value[N];
      if (M && g.value.some((Q) => Q.id === M)) return;
      const S = g.value.filter((Q) => Q.date === N).sort((Q, me) => me.createdAt.localeCompare(Q.createdAt))[0];
      S ? f.value[N] = S.id : Ft(N);
    }
    vt(w.value), pe(w, (N) => {
      if (!at(N) || N > Re()) {
        w.value = Re();
        return;
      }
      vt(N), W.value = "";
    });
    let Rt = !1, xt = !1;
    function ee() {
      if (Y.value) {
        xt = !0;
        return;
      }
      xt = !1, Rt = !0;
      const N = v();
      g.value = N.threads, C.value = N.deleted, f.value = xs(N, f.value, [...y]), b.value = N.memoryEnabled, k.value = N.webSearchEnabled, vt(w.value), Je(() => {
        Rt = !1;
      });
    }
    window.addEventListener("weiheng-chat-synced", ee), Ne(() => window.removeEventListener("weiheng-chat-synced", ee));
    let V;
    function oe() {
      if (V && clearTimeout(V), V = void 0, !Ut())
        try {
          Ve.setItem(Ds, JSON.stringify({ deleted: C.value, threads: g.value, activeByDate: f.value, memoryEnabled: b.value, webSearchEnabled: k.value })), X.value = "";
        } catch {
          X.value = "浏览器未能保存对话记录；请检查本地存储空间或隐私设置。";
        }
    }
    function lt() {
      Rt || (V && clearTimeout(V), V = setTimeout(oe, 160));
    }
    pe([g, C, f, b, k], lt, { deep: !0 });
    function Tt() {
      oe();
    }
    typeof window < "u" && (window.addEventListener("pagehide", Tt), window.addEventListener("weiheng-chat-flush", Tt)), Ne(() => {
      oe(), typeof window < "u" && (window.removeEventListener("pagehide", Tt), window.removeEventListener("weiheng-chat-flush", Tt));
    });
    let mt;
    function _a() {
      const N = mt;
      N && (mt = void 0, N.controller.abort(), N.assistantMessage.status === "sending" && (N.assistantMessage.status = "failed", N.assistantMessage.error = "这条回复已被新消息打断。你可以继续聊天，也可以重试这条问题。"), oe());
    }
    function Ia(N) {
      const M = new Date(N);
      return Number.isNaN(M.getTime()) ? "新对话" : M.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    }
    function Sa(N) {
      const M = new Date(N);
      return Number.isNaN(M.getTime()) ? "" : M.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    }
    function Aa() {
      return De.value.map((N) => ({
        foodId: N.foodId,
        name: N.name,
        grams: N.grams,
        meal: N.meal,
        referenceConfirmed: N.referenceConfirmed,
        source: N.source,
        nutritionSnapshot: N.nutritionSnapshot
      }));
    }
    async function xa(N, M) {
      const S = N.slice(0, M).filter((he) => he.status === "complete"), Q = [];
      for (const { role: he, content: qe, attachments: Ye } of S) {
        const ft = { role: he, content: qe.slice(0, 1200), attachments: Ye };
        he === "user" ? Q.at(-1)?.role === "user" ? Q[Q.length - 1] = ft : Q.push(ft) : Q.at(-1)?.role === "user" && Q.push(ft);
      }
      for (; Q[0]?.role !== "user"; ) Q.shift();
      const me = Q.slice(-11);
      for (; me.reduce((he, qe) => he + qe.content.length, 0) > 9e3; ) me.splice(0, 2);
      let ie = 0, xe = 0;
      for (let he = me.length - 1; he >= 0; he--) {
        const qe = me[he], Ye = [];
        let ft = !1;
        for (const dn of qe.attachments || []) {
          const wt = j.value[dn.id] || await Ln(dn.id);
          if (!wt) {
            if (he === me.length - 1) throw new Error("找不到这条问题的本地附件，请重新添加后发送。");
            ft = !0;
            continue;
          }
          if (ie + (wt.text?.length || 0) > Us || wt.kind === "image" && xe >= Br) {
            ft = !0;
            continue;
          }
          ie += wt.text?.length || 0, wt.kind === "image" && xe++, Ye.push(wt);
        }
        qe.attachments = Ye.length ? Ye : void 0, ft && (qe.content = qe.content.slice(0, 1100) + `
（这条较早消息的附件未带入本次请求，请勿推测其内容。）`);
      }
      return me;
    }
    async function Mn(N, M, S = []) {
      if (Xe("chat")) return !1;
      const Q = N.trim() || (S.length ? "请帮我分析这些附件。" : "");
      if (!Q || Q.length > 1200) return !1;
      _a(), vt(w.value);
      const me = Ce.value;
      if (!me) return !1;
      let ie, xe, he = k.value;
      if (M) {
        xe = me.messages.findIndex((it) => it.id === M && it.role === "assistant");
        const st = me.messages[xe - 1];
        if (xe < 1 || st?.role !== "user")
          return W.value = "找不到这条问题对应的对话，请开始新对话后重试。", !1;
        he = st.webSearch !== !1, ie = me.messages[xe], ie.status = "sending", ie.error = void 0, ie.content = "", ie.webSearchWarning = void 0, ie.webSources = void 0, ie.localSources = void 0, ie.webSearchStatus = he ? "正在联网搜索…" : "正在回复…";
      } else {
        for (const st of S)
          st.kind === "image" && ko("chat-image", st).catch(() => {
          });
        me.messages.push({ id: u(), role: "user", content: Q, attachments: S.length ? S.map(Ue) : void 0, webSearch: he, status: "complete", createdAt: (/* @__PURE__ */ new Date()).toISOString() }), ie = Rr(me.messages, u(), (/* @__PURE__ */ new Date()).toISOString()), ie.webSearchStatus = he ? "正在联网搜索…" : "正在回复…", me.messages.length > 120 && Nt(me.messages.splice(0, me.messages.length - 120)), xe = me.messages.length - 1;
      }
      Me(), oe(), W.value = "";
      const qe = new AbortController(), Ye = { controller: qe, assistantMessage: ie };
      mt = Ye;
      const ft = w.value, dn = Aa(), wt = Ie.value, Oa = Fr(i.profile), Fa = Or(g.value, me.id, b.value);
      try {
        const st = await xa(me.messages, xe);
        if (mt !== Ye) return !1;
        if (st.at(-1)?.role !== "user") throw new Error("对话状态不完整，请点击重试或开始新对话。");
        const it = await aa("chat", {
          date: ft,
          messages: st,
          entries: dn,
          targets: wt,
          profile: Oa,
          memory: Fa,
          webSearch: he
        }, (et) => {
          mt === Ye && (et.type === "status" ? ie.webSearchStatus = et.message : et.type === "delta" ? ie.content += et.text : et.type === "done" && (typeof et.content == "string" && (ie.content = et.content), ie.model = et.model, ie.context = et.contextSummary, ie.createdAt = et.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ie.webSources = c(et.webSources), ie.localSources = m(et.localSources), ie.webSearchWarning = et.webSearchWarning, ie.webSearchStatus = ""));
        }, qe.signal);
        if (mt !== Ye) return !1;
        if (!ie.content.trim() || typeof it.model != "string")
          throw new Error("AI 返回的数据格式不正确，请重试。");
        return ie.model = it.model, ie.context = it.contextSummary, ie.createdAt = it.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ie.webSources = c(it.webSources), ie.localSources = m(it.localSources), ie.webSearchWarning = it.webSearchWarning, ie.webSearchStatus = "", ie.status = "complete", oe(), vo(), !0;
      } catch (st) {
        return mt !== Ye || (ie.status = "failed", ie.error = st instanceof Error ? st.message : "AI 暂时无法回复，请重试。", ie.webSearchStatus = "", oe()), !1;
      } finally {
        mt === Ye && (mt = void 0), xt && !Y.value && ee();
      }
    }
    const rn = E(""), ms = E(""), ps = E("");
    function Ea() {
      !i.active || Ke.value || !_.value.trim() || (ms.value = "", ps.value = _.value, rn.value = _.value, d("propose-voice-record", { transcript: _.value, date: w.value, actor: we(), onSaved: Ma, onClose: () => {
        rn.value = "";
      } }));
    }
    function Ma() {
      _.value === ps.value && (_.value = ms.value), rn.value = "", nt.value.message = "", W.value = "";
    }
    const nt = E({ phase: "idle", interim: "", message: "", error: !1 }), Ke = K(() => nt.value.phase !== "idle"), kt = va({ host: window, onState: (N) => {
      nt.value = N;
    }, onTranscript: (N) => {
      if (!i.active) return;
      const M = ma(_.value, N);
      _.value = M.text, M.truncated && (kt.cancel(), W.value = "输入已达到 1200 字上限，请编辑后发送。");
    } });
    function Ua() {
      i.active && fetch("/api/speech/status", { credentials: "same-origin" }).catch(() => {
      });
    }
    pe(() => i.active, Ua, { immediate: !0 });
    function Da() {
      Ke.value ? kt.stop() : (Is(), kt.start());
    }
    function fs() {
      document.hidden && kt.cancel();
    }
    pe([() => i.active, () => Ce.value?.id, w, we], () => {
      kt.cancel(), rn.value = "", d("cancel-voice-record"), Is();
    }), Le(() => {
      document.addEventListener("visibilitychange", fs), window.addEventListener("pagehide", kt.cancel);
    }), Ne(() => {
      kt.dispose(), document.removeEventListener("visibilitychange", fs), window.removeEventListener("pagehide", kt.cancel);
    });
    function bs() {
      if (Ke.value || Xe("chat")) return;
      const N = _.value.trim();
      if (!N && !de.value || N.length > 1200) return;
      const M = sn();
      _.value = "", Mn(N, void 0, M);
    }
    function gs(N) {
      _.value = N, Je(() => document.getElementById("vb-diet-chat-input")?.focus());
    }
    function ja(N) {
      N.key === "Enter" && !N.shiftKey && !N.isComposing && (N.preventDefault(), bs());
    }
    const un = E(""), pt = E("");
    let Un;
    async function Na(N) {
      try {
        await navigator.clipboard.writeText(N.content), un.value = N.id, clearTimeout(Un), Un = setTimeout(() => {
          un.value = "";
        }, 1800);
      } catch {
        W.value = "无法访问剪贴板，请选中回答文字手动复制。";
      }
    }
    Ne(() => clearTimeout(Un)), pe([() => i.active, () => Ce.value?.id, () => ue.value.at(-1)?.id], () => {
      pt.value = "";
    });
    function Ra(N) {
      const M = ue.value, S = M.at(-2);
      if (!(pt.value !== N || M.at(-1)?.id !== N || S?.role !== "user" || Y.value || Ke.value)) {
        if (pt.value = "", S.attachments?.length) {
          W.value = "请重新添加原文件并发送问题，确保使用正确的附件。";
          return;
        }
        if (Xe("chat")) {
          W.value = "积分不足，请先前往会员中心。";
          return;
        }
        Mn(S.content);
      }
    }
    function hs(N) {
      const M = ue.value.findIndex((Q) => Q.id === N), S = ue.value[M - 1];
      M > 0 && S?.role === "user" && Mn(S.content, N);
    }
    function Ta() {
      ce++, y.add(Ft(w.value).id);
      for (const N of U.value) Ot(N.id);
      W.value = "";
    }
    function Pa() {
      ne.value = !1;
      const N = g.value.flatMap((M) => M.messages.flatMap((S) => S.attachments || []));
      for (const M of N)
        delete j.value[M.id], cn(M.id).catch(() => {
          X.value = "部分本地附件未能清除，请检查浏览器存储设置。";
        });
      co(), g.value = [], f.value = {}, X.value = "", vt(w.value), W.value = "当前空间的聊天记录已清除。";
    }
    return (N, M) => (s(), o("section", {
      ref_key: "chatRoot",
      ref: $e,
      class: "vb-chat-page vb-simple-chat",
      "aria-label": "维衡 AI 助手对话"
    }, [
      e("header", {
        ref_key: "chatHeader",
        ref: O,
        class: "vb-simple-header"
      }, [
        M[23] || (M[23] = e("div", { class: "vb-simple-title" }, [
          e("h1", null, "维衡 AI 助手"),
          e("p", null, "开启对话记忆后，换个对话也能接着聊。")
        ], -1)),
        e("div", Zr, [
          e("label", eu, [
            L(G, {
              name: "calendar",
              size: 16
            }),
            M[17] || (M[17] = e("span", { class: "vb-sr-only" }, "选择饮食日期", -1)),
            le(e("input", {
              "onUpdate:modelValue": M[0] || (M[0] = (S) => w.value = S),
              type: "date",
              max: h(Re)(),
              disabled: Y.value,
              "aria-label": "选择饮食日期"
            }, null, 8, tu), [
              [ke, w.value]
            ])
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-new",
            onClick: Ta
          }, [
            L(G, {
              name: "plus",
              size: 16
            }),
            M[18] || (M[18] = P("新对话", -1))
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-history-button",
            "aria-label": "历史对话",
            "aria-haspopup": "dialog",
            "aria-expanded": fe.value,
            title: "历史对话",
            onClick: B
          }, [
            L(G, {
              name: "list",
              size: 18
            })
          ], 8, nu),
          e("details", {
            ref_key: "chatOptions",
            ref: Ge,
            class: "vb-simple-options",
            onKeydown: M[3] || (M[3] = It(ze((S) => Ge.value?.removeAttribute("open"), ["prevent"]), ["esc"]))
          }, [
            e("summary", su, [
              M[19] || (M[19] = P("更多", -1)),
              L(G, {
                name: "chevron",
                size: 14
              })
            ]),
            e("div", au, [
              _e.value.length ? (s(), o("label", ou, [
                M[20] || (M[20] = P(" 历史对话 ", -1)),
                e("select", {
                  value: Ce.value?.id,
                  disabled: Y.value,
                  "aria-label": "切换历史对话",
                  onChange: z
                }, [
                  ue.value.length ? $("", !0) : (s(), o("option", {
                    key: 0,
                    value: Ce.value?.id
                  }, "当前新对话", 8, iu)),
                  (s(!0), o(F, null, H(_e.value, (S) => (s(), o("option", {
                    key: S.id,
                    value: S.id
                  }, l(S.date) + " · " + l(Ia(S.createdAt)) + " · " + l(S.messages.length) + " 条消息", 9, ru))), 128))
                ], 40, lu)
              ])) : $("", !0),
              e("label", uu, [
                le(e("input", {
                  "onUpdate:modelValue": M[1] || (M[1] = (S) => b.value = S),
                  type: "checkbox"
                }, null, 512), [
                  [gt, b.value]
                ]),
                M[21] || (M[21] = e("span", null, [
                  e("strong", null, "跨对话记忆"),
                  e("small", null, "开启后，近期的完整文字对话会随新问题一起发给 AI，不含附件。")
                ], -1))
              ]),
              M[22] || (M[22] = e("p", null, "游客对话保存在当前浏览器，登录后文字对话按账号同步。测试账号为多人共用，其他使用者也能看到该账号的聊天；个人聊天请使用自己的账号。", -1)),
              e("button", {
                type: "button",
                disabled: Y.value,
                onClick: M[2] || (M[2] = (S) => ne.value = !0)
              }, "清除本地记录", 8, du)
            ])
          ], 544)
        ])
      ], 512),
      Ae.value ? (s(), be(qs, {
        key: 0,
        to: ".vb-app"
      }, [
        L(za, { name: "vb-history-reveal" }, {
          default: Qe(() => [
            t.active && fe.value ? (s(), be(tt, {
              key: 0,
              title: "历史对话",
              class: "vb-chat-history-modal",
              style: Zt(te.value),
              onClose: M[4] || (M[4] = (S) => fe.value = !1)
            }, {
              default: Qe(() => [
                e("div", cu, [
                  L(lr, {
                    items: T.value,
                    "active-id": Ce.value?.id,
                    busy: Y.value,
                    onSelect: J,
                    onAction: ve
                  }, null, 8, ["items", "active-id", "busy"])
                ])
              ]),
              _: 1
            }, 8, ["style"])) : $("", !0)
          ]),
          _: 1
        })
      ])) : $("", !0),
      e("div", {
        ref_key: "conversation",
        ref: A,
        class: Se(["vb-simple-scroll", { "is-empty": !ue.value.length }]),
        onScrollPassive: M[7] || (M[7] = //@ts-ignore
        (...S) => h(je) && h(je)(...S)),
        onLoadCapture: M[8] || (M[8] = //@ts-ignore
        (...S) => h(Ze) && h(Ze)(...S)),
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text"
      }, [
        ue.value.length ? (s(), o("div", {
          key: 1,
          ref_key: "conversationContent",
          ref: ae,
          class: "vb-simple-thread"
        }, [
          (s(!0), o(F, null, H(ue.value, (S) => (s(), o("article", {
            key: S.id,
            class: Se(["vb-simple-message", [`is-${S.role}`, `is-${S.status}`]])
          }, [
            S.role === "assistant" ? (s(), o("span", fu, [
              L(G, {
                name: "sparkles",
                size: 18
              })
            ])) : $("", !0),
            e("div", {
              class: "vb-simple-message-body",
              "aria-busy": S.status === "sending"
            }, [
              S.attachments?.length ? (s(), o("div", gu, [
                (s(!0), o(F, null, H(S.attachments, (Q) => (s(), o("button", {
                  key: Q.id,
                  type: "button",
                  class: "vb-chat-file",
                  "aria-label": "查看附件：" + Q.name,
                  onClick: (me) => an(Q)
                }, [
                  Q.kind === "image" && j.value[Q.id]?.dataUrl ? (s(), o("img", {
                    key: 0,
                    src: j.value[Q.id].dataUrl,
                    alt: Q.name
                  }, null, 8, yu)) : (s(), be(G, {
                    key: 1,
                    name: Q.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, l(Q.name), 1),
                    e("small", null, l(Q.kind === "image" ? "照片" : "文件文字") + " · " + l(dt(Q.size)), 1)
                  ])
                ], 8, hu))), 128))
              ])) : $("", !0),
              S.status === "sending" && !S.content ? (s(), o("div", ku, [
                M[26] || (M[26] = e("span", {
                  class: "vb-stream-dots",
                  "aria-hidden": "true"
                }, [
                  e("i"),
                  e("i"),
                  e("i")
                ], -1)),
                e("span", null, l(S.webSearchStatus || "正在回复…"), 1)
              ])) : S.status === "sending" ? (s(), o("div", wu, [
                L(h(gn), {
                  content: S.content
                }, null, 8, ["content"]),
                M[27] || (M[27] = e("span", {
                  class: "vb-chat-stream-cursor",
                  "aria-label": "正在生成"
                }, "▍", -1))
              ])) : S.status === "failed" ? (s(), o(F, { key: 3 }, [
                S.content ? (s(), be(h(gn), {
                  key: 0,
                  class: "vb-simple-text",
                  content: S.content
                }, null, 8, ["content"])) : $("", !0),
                e("p", $u, l(S.error || "AI 回复失败。"), 1),
                e("button", {
                  class: "vb-text-button vb-simple-retry",
                  type: "button",
                  disabled: h(Xe)("chat"),
                  onClick: (Q) => hs(S.id)
                }, [
                  L(G, {
                    name: "activity",
                    size: 14
                  }),
                  M[28] || (M[28] = P("重试这条问题", -1))
                ], 8, Cu)
              ], 64)) : S.role !== "assistant" ? (s(), o("p", _u, l(S.content), 1)) : h(Wn)(ye(S.id)) ? $("", !0) : (s(), be(h(gn), {
                key: 5,
                class: "vb-simple-text",
                content: S.content
              }, null, 8, ["content"])),
              S.role === "assistant" && S.status === "complete" && S.content.trim() && h(Wn)(ye(S.id)) ? (s(), be(Ur, {
                key: 6,
                content: S.content,
                question: ye(S.id),
                auto: ue.value.at(-1)?.id === S.id,
                onRetry: (Q) => hs(S.id)
              }, null, 8, ["content", "question", "auto", "onRetry"])) : $("", !0),
              S.status === "sending" && S.content && S.webSearchStatus ? (s(), o("small", Iu, l(S.webSearchStatus), 1)) : $("", !0),
              S.role === "assistant" && S.status === "complete" && S.webSearchWarning ? (s(), o("p", Su, l(S.webSearchWarning), 1)) : $("", !0),
              S.role === "assistant" && S.status === "complete" && S.localSources?.length ? (s(), o("details", Au, [
                e("summary", null, "本地参考依据 · " + l(S.localSources.length), 1),
                e("ol", null, [
                  (s(!0), o(F, null, H(S.localSources, (Q, me) => (s(), o("li", {
                    key: Q.id
                  }, [
                    e("a", {
                      href: Q.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + l(me + 1) + "]", 1),
                      P(" " + l(Q.sourceTitle || Q.title), 1)
                    ], 8, xu),
                    e("small", null, l(Q.version) + " · " + l(Q.kind) + " · " + l(Q.title) + "：" + l(Q.summary), 1)
                  ]))), 128))
                ])
              ])) : $("", !0),
              S.role === "assistant" && S.status === "complete" && S.webSources?.length ? (s(), o("details", Eu, [
                e("summary", null, "联网来源 · " + l(S.webSources.length), 1),
                e("ol", null, [
                  (s(!0), o(F, null, H(S.webSources, (Q, me) => (s(), o("li", {
                    key: Q.url
                  }, [
                    e("a", {
                      href: Q.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + l(me + 1) + "]", 1),
                      P(" " + l(Q.title), 1)
                    ], 8, Mu),
                    Q.siteName || Q.date ? (s(), o("small", Uu, l([Q.siteName, Q.date].filter(Boolean).join(" · ")), 1)) : $("", !0)
                  ]))), 128))
                ])
              ])) : $("", !0),
              S.role === "assistant" && S.status === "complete" && S.content.trim() ? (s(), o("div", Du, [
                L(ca, {
                  text: S.content,
                  active: t.active
                }, null, 8, ["text", "active"]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  onClick: (Q) => Na(S),
                  "aria-live": "polite"
                }, [
                  L(G, {
                    name: un.value === S.id ? "check" : "copy",
                    size: 15
                  }, null, 8, ["name"]),
                  P(l(un.value === S.id ? "已复制" : "复制回答"), 1)
                ], 8, ju),
                ue.value.at(-1)?.id === S.id && ue.value.at(-2)?.role === "user" ? (s(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  "aria-expanded": pt.value === S.id,
                  disabled: Y.value || Ke.value,
                  onClick: (Q) => pt.value = pt.value === S.id ? "" : S.id
                }, [
                  L(G, {
                    name: "activity",
                    size: 15
                  }),
                  M[29] || (M[29] = P("重新生成", -1))
                ], 8, Nu)) : $("", !0),
                pt.value === S.id ? (s(), o("div", {
                  key: 1,
                  class: "vb-repeat-prompt",
                  onKeydown: M[6] || (M[6] = It((Q) => pt.value = "", ["esc"]))
                }, [
                  ue.value.at(-2)?.attachments?.length ? (s(), o("p", Ru, "请重新添加这条消息的附件后再发送。")) : h(Xe)("chat") ? (s(), o("p", Tu, "积分不足，请先前往会员中心。")) : (s(), o(F, { key: 2 }, [
                    e("p", null, "按当前设置再次提问，保留原回答。将消耗 " + l(h(Kt)("chat")) + " 积分。", 1),
                    e("button", {
                      type: "button",
                      class: "vb-button vb-button-soft",
                      onClick: (Q) => Ra(S.id)
                    }, "确认生成", 8, Pu)
                  ], 64)),
                  e("button", {
                    type: "button",
                    class: "vb-text-button",
                    onClick: M[5] || (M[5] = (Q) => pt.value = "")
                  }, "取消")
                ], 32)) : $("", !0)
              ])) : $("", !0),
              S.status === "complete" ? (s(), o("small", Ou, [
                P(l(Sa(S.createdAt)), 1),
                S.role === "assistant" ? (s(), o(F, { key: 0 }, [
                  P(" · " + l(h(jt)(S.model)), 1)
                ], 64)) : $("", !0)
              ])) : $("", !0)
            ], 8, bu)
          ], 2))), 128))
        ], 512)) : (s(), o("div", {
          key: 0,
          ref_key: "conversationContent",
          ref: ae,
          class: "vb-simple-welcome"
        }, [
          M[24] || (M[24] = e("h2", null, "今天想聊些什么？", -1)),
          M[25] || (M[25] = e("p", null, "直接输入问题，或选择下方的常用问题。", -1)),
          e("div", vu, [
            (s(), o(F, null, H(r, (S) => e("button", {
              key: S,
              type: "button",
              onClick: (Q) => gs(S)
            }, [
              e("span", null, l(S), 1),
              L(G, {
                name: "arrow",
                size: 16
              })
            ], 8, mu)), 64))
          ]),
          e("small", pu, "饮食参考日期：" + l(w.value), 1)
        ], 512))
      ], 34),
      e("footer", {
        ref_key: "chatComposer",
        ref: D,
        class: "vb-simple-composer"
      }, [
        h(Oe) ? (s(), o("button", {
          key: 0,
          type: "button",
          class: "vb-chat-jump-bottom",
          "aria-label": "回到最新消息",
          title: "一键到底",
          onClick: M[9] || (M[9] = //@ts-ignore
          (...S) => h(Me) && h(Me)(...S))
        }, [
          L(G, {
            name: "arrow",
            size: 20
          })
        ])) : $("", !0),
        e("div", Fu, [
          e("div", {
            class: "vb-simple-editor",
            onDragover: En,
            onDrop: nn
          }, [
            e("input", {
              ref_key: "fileInput",
              ref: I,
              class: "vb-chat-file-input",
              type: "file",
              multiple: "",
              accept: h(Vr),
              "aria-label": "选择照片或文件",
              onChange: ct
            }, null, 40, zu),
            U.value.length ? (s(), o("div", Lu, [
              (s(!0), o(F, null, H(U.value, (S) => (s(), o("div", {
                key: S.id,
                class: Se(["vb-chat-file", { "is-failed": S.status === "failed" }])
              }, [
                e("button", {
                  type: "button",
                  class: "vb-chat-file-preview",
                  disabled: S.status !== "ready",
                  "aria-label": "预览附件：" + S.name,
                  onClick: (Q) => an(S)
                }, [
                  S.value?.dataUrl ? (s(), o("img", {
                    key: 0,
                    src: S.value.dataUrl,
                    alt: S.name
                  }, null, 8, Bu)) : (s(), be(G, {
                    key: 1,
                    name: S.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, l(S.name), 1),
                    S.status === "reading" ? (s(), o("small", Vu, "正在读取…")) : S.status === "failed" ? (s(), o("small", Ju, l(S.error), 1)) : (s(), o("small", Gu, l(dt(S.size)) + " · 待发送", 1))
                  ])
                ], 8, qu),
                e("button", {
                  type: "button",
                  class: "vb-chat-file-remove",
                  "aria-label": "移除附件：" + S.name,
                  onClick: (Q) => Ot(S.id)
                }, [
                  L(G, {
                    name: "close",
                    size: 13
                  })
                ], 8, Hu)
              ], 2))), 128))
            ])) : $("", !0),
            M[33] || (M[33] = e("label", {
              class: "vb-sr-only",
              for: "vb-diet-chat-input"
            }, "输入你想聊的内容", -1)),
            le(e("textarea", {
              ref_key: "draftInput",
              ref: R,
              id: "vb-diet-chat-input",
              "onUpdate:modelValue": M[10] || (M[10] = (S) => _.value = S),
              rows: "1",
              maxlength: "1200",
              placeholder: "输入问题，或添加照片、文件…",
              onKeydown: ja,
              onPaste: xn
            }, null, 544), [
              [ke, _.value]
            ]),
            e("div", Wu, [
              e("div", Ku, [
                e("button", {
                  type: "button",
                  class: "vb-chat-attach-button",
                  "aria-label": "添加照片或文件",
                  title: "添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB",
                  onClick: M[11] || (M[11] = (S) => I.value?.click())
                }, [
                  L(G, {
                    name: "paperclip",
                    size: 18
                  }),
                  M[30] || (M[30] = e("span", null, "附件", -1))
                ]),
                e("label", Yu, [
                  le(e("input", {
                    "onUpdate:modelValue": M[12] || (M[12] = (S) => k.value = S),
                    type: "checkbox",
                    "aria-label": "联网搜索"
                  }, null, 512), [
                    [gt, k.value]
                  ]),
                  M[31] || (M[31] = e("span", null, "联网搜索", -1))
                ])
              ]),
              L(rs, {
                kind: "chat",
                class: "vb-chat-credit"
              }),
              e("div", Xu, [
                _.value.trim() ? (s(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-chat-voice-button vb-voice-record-open",
                  "aria-label": "识别食物",
                  disabled: Ke.value,
                  title: "从输入框文字识别食物，核对后再写入日记",
                  onClick: Ea
                }, [
                  L(G, {
                    name: "bowl",
                    size: 18
                  }),
                  M[32] || (M[32] = e("span", null, "识别食物", -1))
                ], 8, Qu)) : $("", !0),
                e("button", {
                  type: "button",
                  class: Se(["vb-chat-voice-button", { "is-listening": Ke.value }]),
                  "aria-label": Ke.value ? "停止语音输入" : "语音输入",
                  "aria-pressed": Ke.value,
                  "aria-describedby": "vb-voice-help",
                  disabled: nt.value.phase === "stopping" || !Ke.value && _.value.length >= 1200,
                  title: "云端中英语音识别：支持英文和数字，停止录音后转写，核对并点击发送",
                  onClick: Da
                }, [
                  L(G, {
                    name: Ke.value ? "stop" : "microphone",
                    size: 18
                  }, null, 8, ["name"]),
                  e("span", null, l(Ke.value ? "停止" : "语音"), 1)
                ], 10, Zu),
                e("button", {
                  type: "button",
                  class: "vb-button vb-button-primary vb-simple-send",
                  "aria-label": Y.value ? "打断并发送" : "发送",
                  disabled: Ke.value || h(Xe)("chat") || !_.value.trim() && !de.value,
                  onClick: M[13] || (M[13] = (S) => bs())
                }, [
                  L(G, {
                    name: "arrow",
                    size: 16
                  }),
                  e("span", null, l(Y.value ? "打断并发送" : "发送"), 1)
                ], 8, ed)
              ])
            ])
          ], 32),
          M[38] || (M[38] = e("p", {
            id: "vb-voice-help",
            class: "vb-sr-only"
          }, "停止后上传录音至本站服务器识别，不保存录音；文字核对后可点击“识别食物”，加入已选食物后，需在饮食记录中保存。", -1)),
          nt.value.interim || nt.value.message && (nt.value.error || Ke.value) ? (s(), o("p", {
            key: 0,
            class: Se(["vb-voice-status", { "is-error": nt.value.error }]),
            role: nt.value.error ? "alert" : "status",
            "aria-live": "polite"
          }, l(nt.value.interim || nt.value.message), 11, td)) : $("", !0),
          h(Be) && h(io) === "error" ? (s(), o("p", nd, "聊天同步暂时失败，本机记录已保留，将自动重试。")) : $("", !0),
          X.value || W.value ? (s(), o("p", {
            key: 2,
            class: "vb-simple-notice",
            role: X.value ? "alert" : "status"
          }, l(X.value || W.value), 9, sd)) : $("", !0),
          e("div", ad, [
            ue.value.length ? (s(), o("details", od, [
              e("summary", null, [
                M[34] || (M[34] = P("快捷提问", -1)),
                L(G, {
                  name: "chevron",
                  size: 12
                })
              ]),
              e("div", ld, [
                (s(), o(F, null, H(r, (S) => e("button", {
                  key: S,
                  type: "button",
                  onClick: (Q) => gs(S)
                }, [
                  P(l(S), 1),
                  L(G, {
                    name: "arrow",
                    size: 14
                  })
                ], 8, id)), 64))
              ])
            ])) : $("", !0),
            e("details", rd, [
              e("summary", null, [
                L(G, {
                  name: "lock",
                  size: 12
                }),
                M[35] || (M[35] = P("隐私与使用说明", -1))
              ]),
              M[36] || (M[36] = e("div", { class: "vb-simple-privacy-panel" }, [
                e("p", null, "语音在停止录音后上传至本站服务器识别，不保存录音。文字核对后可点击“识别食物”，加入已选食物后，需在饮食记录中保存。"),
                e("p", null, "附件支持 JPG、PNG、WebP、PDF、DOCX 和常见文本文件，每条消息最多 3 个。照片每张最多 8 MB，文件每个最多 10 MB、24,000 字；PDF 最多 40 页，仅提取可读文字，扫描件请改发截图。"),
                e("p", null, "发送前，附件只在当前浏览器读取。点击发送后，压缩照片、提取的文件文字和问题会发送给维衡 AI。登录后，已发送的聊天照片和文字对话按账号同步，聊天文件文字附件留在原浏览器。"),
                e("p", null, "点击发送时，会携带你当前浏览器中最新保存的身体档案（性别、年龄、身高、体重、活动水平），以及所选日期的食物名称、克数、餐次、程序计算的营养汇总与每日目标，供 维衡 AI 回答相关问题。修改档案后，下次提问会使用新数据；未填写的档案不会被猜测或补全。饮食记录中的照片、备注、健康标记和偏好备注不会自动发送。"),
                e("p", null, "开启“联网搜索”后，仅把本条问题文字（最多 128 字）发送给网页搜索接口；身体档案、饮食记录、附件和跨对话记忆不会发送给搜索接口。联网检索由 DeepSeek Search & Fetch 提供，可能产生搜索 API 费用。"),
                e("p", null, "跨对话记忆开启时，发送新问题会额外携带最多最近 50 轮完整的纯文字对话作为背景（不含附件）。为控制请求长度，每条记忆最多保留 220 字。可在“更多”中关闭；多人共用此浏览器时建议关闭。当前问题和最新身体档案优先于旧对话。"),
                e("p", null, "饮食相关回复仅供一般参考；引用营养数据时会区分程序计算值与未知项，不把缺失数据当作 0。")
              ], -1))
            ]),
            Y.value ? (s(), o("span", ud, "正在回复，发送新消息可打断")) : $("", !0),
            e("span", dd, [
              M[37] || (M[37] = e("span", { class: "vb-chat-keyboard-hint" }, "Enter 发送 · Shift+Enter 换行", -1)),
              P(l(_.value.length ? `${_.value.length}/1200` : "0/1200"), 1)
            ])
          ])
        ])
      ], 512),
      ne.value ? (s(), be(tt, {
        key: 1,
        title: "确认清空 AI 对话？",
        onClose: M[15] || (M[15] = (S) => ne.value = !1)
      }, {
        default: Qe(() => [
          M[39] || (M[39] = e("p", null, "将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。", -1)),
          e("div", cd, [
            e("button", {
              class: "vb-button vb-button-quiet",
              onClick: M[14] || (M[14] = (S) => ne.value = !1)
            }, "取消"),
            e("button", {
              class: "vb-button vb-button-primary",
              onClick: Pa
            }, "确认清空")
          ])
        ]),
        _: 1
      })) : $("", !0),
      q.value ? (s(), be(tt, {
        key: 2,
        title: q.value.name,
        wide: "",
        onClose: M[16] || (M[16] = (S) => q.value = null)
      }, {
        default: Qe(() => [
          q.value.kind === "image" ? (s(), o("img", {
            key: 0,
            class: "vb-chat-image-preview",
            src: q.value.dataUrl,
            alt: q.value.name
          }, null, 8, vd)) : (s(), o("pre", md, l(q.value.text), 1)),
          e("p", pd, l(q.value.kind === "image" ? "照片将压缩后发送。" : "这里只展示提取的文件文字。"), 1)
        ]),
        _: 1
      }, 8, ["title"])) : $("", !0)
    ], 512));
  }
}), bd = /* @__PURE__ */ Pe(fd, [["__scopeId", "data-v-25dd3fc8"]]), gd = {
  key: 0,
  class: "vb-page-title"
}, hd = {
  key: 1,
  class: "vb-date-tabs",
  "aria-label": "选择评估日期"
}, yd = ["aria-pressed", "onClick"], kd = { class: "vb-glass vb-review-hero" }, wd = { class: "vb-icon-badge vb-large-badge" }, $d = { class: "vb-small-label" }, Cd = { class: "vb-coverage-score" }, _d = { class: "vb-assessment-grid" }, Id = { class: "vb-glass vb-coverage-card" }, Sd = { class: "vb-section-heading" }, Ad = { class: "vb-coverage-list" }, xd = { class: "vb-food-category-icon" }, Ed = { class: "vb-coverage-name" }, Md = { key: 0 }, Ud = {
  class: "vb-coverage-track",
  "aria-hidden": "true"
}, Dd = { class: "vb-inline-note" }, jd = { class: "vb-glass vb-suggestion-card" }, Nd = ["checked", "onChange"], Rd = {
  key: 3,
  class: "vb-glass vb-empty-review"
}, Td = { class: "vb-empty-icon" }, Pd = { class: "vb-glass vb-supplement-card" }, Od = { class: "vb-icon-badge" }, Fd = {
  __name: "AssessmentPage",
  props: /* @__PURE__ */ ys({ records: Array, habits: Object, flags: Array, embedded: Boolean }, {
    date: { type: String },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ ys(["navigate", "toggle-habit"], ["update:date"]),
  setup(t) {
    const a = t, n = La(t, "date"), i = E(a.records[0]?.date || ""), d = K({
      get: () => n.value ?? i.value,
      set: (f) => {
        n.value === void 0 ? i.value = f : n.value = f;
      }
    });
    pe(() => a.records, (f) => {
      f.some((y) => y.date === i.value) || (i.value = f[0]?.date || "");
    });
    const r = K(() => a.records.find((f) => f.date === d.value)), u = (f) => Number(r.value?.foods?.[f]) || 0, c = K(() => jn.filter((f) => u(f.key) <= 0)), m = K(() => jn.length - c.value.length), v = K(() => Math.max(1, ...Vn.map((f) => u(f.key)))), p = {
      vegetables: ["下一餐，多一种蔬菜", "按季节与口味，换一种颜色或种类。"],
      fruit: ["给日常留一份水果", "方便的时候，选择一种完整水果。"],
      staples: ["把主食也记下来", "完整记录，才能更清楚地回顾一天。"],
      wholegrains: ["让主食多一点变化", "试着用全谷物或杂豆替换部分精制主食。"],
      dairy: ["补充适合自己的奶类选择", "可选择奶类，或核对强化配方的替代品。"],
      protein: ["正餐配一种蛋白质食物", "肉、蛋、奶或豆制品可以按偏好轮换。"],
      fish: ["在后续餐次换一种搭配", "条件允许时，将鱼或水产加入食物轮换。"]
    }, g = K(() => (c.value.length ? c.value.slice(0, 3) : [{ key: "variety" }, { key: "record" }]).map((f) => ({ key: f.key, title: p[f.key]?.[0] || (f.key === "variety" ? "继续保持食物多样性" : "记下今天的新搭配"), detail: p[f.key]?.[1] || "按自己的作息与口味，维持可持续的小习惯。" }))), C = (f) => (a.habits[d.value] || []).includes(f);
    return (f, y) => (s(), o(F, null, [
      t.embedded ? $("", !0) : (s(), o("div", gd, [
        y[4] || (y[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "每日饮食回顾"),
          e("h1", null, "AI 营养评估"),
          e("p", null, "看看当天吃了哪些食物，下一餐可以怎么搭配。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: y[0] || (y[0] = (b) => f.$emit("navigate", "diary"))
        }, [
          L(G, {
            name: "plus",
            size: 17
          }),
          y[3] || (y[3] = P("添加饮食记录", -1))
        ])
      ])),
      t.records.length > 1 ? (s(), o("div", hd, [
        (s(!0), o(F, null, H(t.records.slice(0, 7), (b) => (s(), o("button", {
          key: b.date,
          class: Se({ selected: d.value === b.date }),
          "aria-pressed": d.value === b.date,
          onClick: (k) => d.value = b.date
        }, l(b.date), 11, yd))), 128))
      ])) : $("", !0),
      r.value ? (s(), o(F, { key: 2 }, [
        e("section", kd, [
          e("span", wd, [
            L(G, {
              name: "leaf",
              size: 25
            })
          ]),
          e("div", null, [
            e("span", $d, l(r.value.date) + " · 饮食回顾", 1),
            e("h2", null, l(c.value.length ? "当天未记录的食物类别" : "当天记录了多类食物"), 1),
            e("p", null, l(c.value.length ? c.value.map((b) => b.name).join("、") : "可以继续查看各类食物的份量和搭配。"), 1)
          ]),
          e("div", Cd, [
            e("strong", null, [
              P(l(m.value), 1),
              e("small", null, " / " + l(h(jn).length), 1)
            ]),
            y[5] || (y[5] = e("span", null, "主要类别已记录", -1))
          ])
        ]),
        e("div", _d, [
          e("section", Id, [
            e("div", Sd, [
              y[6] || (y[6] = e("div", null, [
                e("h2", null, "食物类别覆盖"),
                e("p", null, "按当天记录的重量汇总")
              ], -1)),
              L(G, { name: "chart" })
            ]),
            e("div", Ad, [
              (s(!0), o(F, null, H(h(Vn), (b) => (s(), o("div", {
                key: b.key,
                class: "vb-coverage-row"
              }, [
                e("span", xd, [
                  L(G, {
                    name: h(Ws)[b.key],
                    size: 17
                  }, null, 8, ["name"])
                ]),
                e("span", Ed, [
                  P(l(b.name), 1),
                  b.key === "snacks" ? (s(), o("small", Md, "可选记录")) : $("", !0)
                ]),
                e("span", Ud, [
                  e("i", {
                    style: Zt({ width: u(b.key) / v.value * 100 + "%" })
                  }, null, 4)
                ]),
                e("span", {
                  class: Se(["vb-coverage-value", { "is-missing": !u(b.key) }])
                }, l(u(b.key) ? `${Math.round(u(b.key) * 10) / 10} g` : "未记录"), 3)
              ]))), 128))
            ]),
            e("p", Dd, [
              L(G, {
                name: "info",
                size: 15
              }),
              y[7] || (y[7] = P("只统计已记录的食物，漏记时可补充。", -1))
            ])
          ]),
          e("section", jd, [
            y[8] || (y[8] = e("div", { class: "vb-section-heading" }, [
              e("div", null, [
                e("h2", null, "下一餐建议"),
                e("p", null, "可按需勾选")
              ]),
              e("span", { class: "vb-pill" }, "可选建议")
            ], -1)),
            (s(!0), o(F, null, H(g.value, (b) => (s(), o("label", {
              key: b.key,
              class: Se(["vb-check-row", { done: C(b.key) }])
            }, [
              e("input", {
                type: "checkbox",
                checked: C(b.key),
                onChange: (k) => f.$emit("toggle-habit", d.value, b.key)
              }, null, 40, Nd),
              e("span", null, [
                e("strong", null, l(b.title), 1),
                e("small", null, l(b.detail), 1)
              ])
            ], 2))), 128)),
            y[9] || (y[9] = e("p", { class: "vb-section-note" }, "勾选后只记录计划，不影响饮食统计。", -1))
          ])
        ])
      ], 64)) : (s(), o("section", Rd, [
        e("span", Td, [
          L(G, {
            name: "bowl",
            size: 36
          })
        ]),
        e("h2", null, l(d.value ? "所选日期还没有饮食记录" : "先从记录一天饮食开始"), 1),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: y[1] || (y[1] = (b) => f.$emit("navigate", "diary"))
        }, [
          y[10] || (y[10] = P("去记录饮食", -1)),
          L(G, {
            name: "arrow",
            size: 17
          })
        ])
      ])),
      e("section", Pd, [
        e("span", Od, [
          L(G, {
            name: "shield",
            size: 23
          })
        ]),
        e("div", null, [
          e("h2", null, l(t.flags.length ? "你标记了需要谨慎核对的情况" : "先看饮食，再考虑补充剂"), 1)
        ]),
        e("button", {
          class: "vb-text-button",
          onClick: y[2] || (y[2] = (b) => f.$emit("navigate", "about"))
        }, [
          y[11] || (y[11] = P("查看注意事项", -1)),
          L(G, {
            name: "arrow",
            size: 17
          })
        ])
      ])
    ], 64));
  }
}, zd = {
  key: 0,
  class: "vb-page-title"
}, Ld = { class: "vb-date-input" }, qd = {
  key: 1,
  class: "vb-report-filter"
}, Bd = {
  key: 2,
  class: "vb-report-list"
}, Vd = { class: "vb-report-card-top" }, Jd = { class: "vb-icon-badge" }, Gd = {
  key: 0,
  class: "vb-feature-error"
}, Hd = {
  key: 1,
  class: "vb-inline-warning"
}, Wd = { class: "vb-report-card-actions" }, Kd = ["onClick"], Yd = ["disabled", "onClick"], Xd = {
  key: 3,
  class: "vb-glass vb-report-empty"
}, Qd = { class: "vb-icon-badge" }, Zd = /* @__PURE__ */ At({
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
    const n = t, i = a, d = E(""), r = K(() => n.selectedDate ?? d.value), { isStale: u } = is(), c = K(() => n.reports.filter((g) => !r.value || g.date === r.value)), m = K(() => n.records.find((g) => !r.value || g.date === r.value));
    function v(g) {
      return n.records.find((C) => C.date === g.date);
    }
    function p(g) {
      return g.status === "complete" && u(g, v(g), n.profile) ? "需更新" : {
        pending: "正在分析",
        complete: "已完成",
        failed: "分析失败",
        interrupted: "已中断"
      }[g.status];
    }
    return (g, C) => (s(), o(F, null, [
      t.embedded ? $("", !0) : (s(), o("div", zd, [
        C[4] || (C[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "饮食分析报告"),
          e("h1", null, "AI 营养报告"),
          e("p", null, "按日期查看报告，修改饮食记录后可重新分析。")
        ], -1)),
        e("label", Ld, [
          L(G, {
            name: "calendar",
            size: 18
          }),
          le(e("input", {
            "onUpdate:modelValue": C[0] || (C[0] = (f) => d.value = f),
            type: "date",
            "aria-label": "按饮食日期筛选报告"
          }, null, 512), [
            [ke, d.value]
          ])
        ])
      ])),
      !t.embedded && r.value ? (s(), o("div", qd, [
        e("span", null, l(c.value.length) + " 份报告", 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: C[1] || (C[1] = (f) => d.value = "")
        }, "清除日期筛选")
      ])) : $("", !0),
      c.value.length ? (s(), o("div", Bd, [
        (s(!0), o(F, null, H(c.value, (f) => (s(), o("article", {
          key: f.id,
          class: "vb-glass vb-report-card"
        }, [
          e("div", Vd, [
            e("span", Jd, [
              L(G, { name: "report" })
            ]),
            e("div", null, [
              e("h2", null, l(f.date), 1),
              e("small", null, "发起时间 · " + l(new Date(f.requestedAt).toLocaleString("zh-CN", { hour12: !1 })), 1)
            ]),
            e("span", {
              class: Se(["vb-pill", { "needs-update": p(f) === "需更新" }])
            }, l(p(f)), 3)
          ]),
          e("p", null, l(f.result?.summary || f.error || "AI 正在根据记录生成分析，可以稍后回来查看。"), 1),
          v(f) ? p(f) === "需更新" ? (s(), o("small", Hd, "记录或目标已更新，这份报告仍按原数据生成。")) : $("", !0) : (s(), o("small", Gd, "对应记录已删除，保留报告快照。")),
          e("div", Wd, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (y) => i("open", f.date, f.id)
            }, [
              C[5] || (C[5] = P("打开报告", -1)),
              L(G, {
                name: "arrow",
                size: 15
              })
            ], 8, Kd),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: f.status === "pending" || !v(f),
              onClick: (y) => i("retry", f.date)
            }, l(["failed", "interrupted"].includes(f.status) ? "重试分析" : "重新分析"), 9, Yd)
          ])
        ]))), 128))
      ])) : (s(), o("section", Xd, [
        e("span", Qd, [
          L(G, {
            name: "report",
            size: 25
          })
        ]),
        m.value ? (s(), o(F, { key: 0 }, [
          C[7] || (C[7] = e("h2", null, "有饮食记录，尚无 AI 报告", -1)),
          e("p", null, l(m.value.date) + " 的饮食已经保存，可以手动生成分析。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: C[2] || (C[2] = (f) => i("open", m.value.date, ""))
          }, [
            C[6] || (C[6] = P("前往生成报告", -1)),
            L(G, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64)) : (s(), o(F, { key: 1 }, [
          e("h2", null, l(r.value ? "所选日期还没有饮食记录" : "从记录第一餐开始"), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: C[3] || (C[3] = (f) => r.value ? i("record", r.value) : i("navigate", "diary"))
          }, [
            C[8] || (C[8] = P("去记录饮食", -1)),
            L(G, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64))
      ]))
    ], 64));
  }
}), ec = { class: "vb-page-title" }, tc = {
  class: "vb-assessment-block",
  "aria-labelledby": "diet-assessment-heading"
}, nc = { class: "vb-section-heading vb-integrated-heading" }, sc = { class: "vb-subtle-label" }, ac = {
  class: "vb-assessment-block vb-assessment-reports",
  "aria-labelledby": "ai-report-heading"
}, oc = { class: "vb-section-heading vb-integrated-heading" }, lc = { class: "vb-subtle-label" }, ic = /* @__PURE__ */ At({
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
    const n = a, i = E(Re());
    function d(r, u) {
      n("openReport", r, u);
    }
    return (r, u) => (s(), o(F, null, [
      e("div", ec, [
        u[10] || (u[10] = e("div", null, [
          e("h1", null, "营养摄入分析"),
          e("p", null, "选择日期，查看当天的营养摄入、食物搭配和 AI 报告。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: u[0] || (u[0] = (c) => n("recordDate", i.value))
        }, [
          L(G, {
            name: "plus",
            size: 17
          }),
          u[9] || (u[9] = P("添加饮食记录 ", -1))
        ])
      ]),
      L(go, {
        date: i.value,
        "onUpdate:date": u[1] || (u[1] = (c) => i.value = c),
        records: t.records,
        reports: t.reports,
        profile: t.profile || void 0,
        onNavigate: u[2] || (u[2] = (c) => n("navigate", c))
      }, null, 8, ["date", "records", "reports", "profile"]),
      e("section", tc, [
        e("div", nc, [
          u[11] || (u[11] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "饮食结构回顾"),
            e("h2", { id: "diet-assessment-heading" }, "食物类别评估")
          ], -1)),
          e("span", sc, l(i.value) + " · 按已保存记录统计", 1)
        ]),
        L(Fd, {
          records: t.records,
          habits: t.habits,
          flags: t.flags,
          date: i.value,
          "onUpdate:date": u[3] || (u[3] = (c) => i.value = c),
          embedded: "",
          onNavigate: u[4] || (u[4] = (c) => c === "diary" ? n("recordDate", i.value) : n("navigate", c)),
          onToggleHabit: u[5] || (u[5] = (c, m) => n("toggleHabit", c, m))
        }, null, 8, ["records", "habits", "flags", "date"])
      ]),
      e("section", ac, [
        e("div", oc, [
          u[12] || (u[12] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "每日 AI 分析"),
            e("h2", { id: "ai-report-heading" }, "AI 营养报告")
          ], -1)),
          e("span", lc, "饮食日期 " + l(i.value), 1)
        ]),
        L(Zd, {
          reports: t.reports,
          records: t.records,
          profile: t.profile,
          "selected-date": i.value,
          embedded: "",
          onOpen: d,
          onRetry: u[6] || (u[6] = (c) => n("retryReport", c)),
          onRecord: u[7] || (u[7] = (c) => n("recordDate", c)),
          onNavigate: u[8] || (u[8] = (c) => n("navigate", c))
        }, null, 8, ["reports", "records", "profile", "selected-date"])
      ])
    ], 64));
  }
}), rc = ["energy", "protein", "carbs", "fat"], wn = (t) => JSON.stringify([t.name?.trim(), Number(t.grams), t.reviewReason === "state_mismatch" ? null : t.foodId || null]);
function Kn(t) {
  const a = t.map((n) => {
    const i = n.reviewReason === "state_mismatch" ? null : n.foodId || null;
    return { ...n, foodId: i, referenceConfirmed: !0, nutritionSnapshot: en(re[i]) };
  });
  return ts(a, t.flatMap((n, i) => n.aiEstimate?.basis === wn(n) ? [{ ...n.aiEstimate, entryId: String(i) }] : []));
}
function us(t) {
  return Kn(t).map((a, n) => ({ entry: a, index: n })).filter(({ entry: a }) => rc.some((n) => a.nutritionSnapshot?.values?.[n] == null && !a.nutritionSnapshot?.ranges?.[n]));
}
function fa(t, a, n) {
  if (!Array.isArray(n.estimates) || n.estimates.length !== a.length) throw Error("AI 补估结果不完整，请重试。");
  const i = /* @__PURE__ */ new Set(), d = t.map((r) => ({ ...r }));
  for (const r of n.estimates) {
    const u = Number(r.entryId), c = a[u];
    if (!Number.isInteger(u) || !c || i.has(u)) throw Error("AI 补估条目不匹配，请重试。");
    i.add(u), d[c.index].aiEstimate = { ...r, model: n.model, generatedAt: n.generatedAt, entryId: String(c.index), basis: wn(t[c.index]) };
  }
  if (us(d).length) throw Error("AI 补估结果不完整，请重试。");
  return d;
}
const vn = /* @__PURE__ */ new Map();
function uc(t) {
  return t.reviewReason === "state_mismatch" || !t.foodId;
}
function dc(t) {
  return !!t.name?.trim() && (t.identityDecision === "selected" && !!t.foodId || t.identityDecision === "manual" && !t.foodId || t.identityDecision === "accepted" && !uc(t));
}
function Yn(t) {
  return Array.isArray(t) && t.length > 0 && t.every((a) => typeof a.name == "string" && a.name.trim().length > 0 && a.name.length <= 100 && a.grams !== null && a.grams !== "" && Number.isFinite(Number(a.grams)) && Number(a.grams) >= 0.1 && Number(a.grams) <= 5e3);
}
function cc(t) {
  return Yn(t) ? t.map((a) => {
    const n = a.reviewReason === "state_mismatch" ? null : a.foodId || null;
    return { ...a, foodId: n, name: a.name.trim(), grams: Number(a.grams), identityDecision: n ? "selected" : "manual" };
  }) : null;
}
function vc(t) {
  return Array.isArray(t) && t.length > 0 && t.every((a) => dc(a) && a.grams !== null && a.grams !== "" && Number.isFinite(Number(a.grams)) && Number(a.grams) >= 0.1 && Number(a.grams) <= 5e3);
}
const js = "(?:\\d+(?:\\.\\d+)?|[零〇一二两三四五六七八九十百千点半]+|one|two|three|four|five|six|seven|eight|nine|ten|half)", Ns = "(?:公斤|千克|kg\\b|grams?\\b|克|g\\b|斤|两|毫升|ml\\b|碗|杯|个|只|根|片|份|块)", Rs = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5 }, Yt = { 克: 1, g: 1, gram: 1, grams: 1, 公斤: 1e3, 千克: 1e3, kg: 1e3, 斤: 500, 两: 50 };
function ba(t) {
  if (/^[\d.]+$/.test(t)) return Number(t);
  if (Rs[t.toLowerCase()]) return Rs[t.toLowerCase()];
  if (t === "半") return 0.5;
  const a = { 零: 0, "〇": 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  if (/^[零〇一二两三四五六七八九]+$/.test(t)) return Number([...t].map((d) => a[d]).join(""));
  if (/[百千][一二两三四五六七八九]$/.test(t)) return NaN;
  if (t.includes("点")) {
    const [d, r] = t.split("点");
    return ba(d) + +("0." + [...r].map((u) => a[u]).join(""));
  }
  let n = 0, i = 0;
  for (const d of t)
    if (d in a) i = a[d];
    else if ({ 十: 10, 百: 100, 千: 1e3 }[d])
      n += (i || 1) * { 十: 10, 百: 100, 千: 1e3 }[d], i = 0;
    else return NaN;
  return n + i;
}
function mc(t) {
  return t.replace(/^(?:帮我记录|记录一下|记录|我|今天|昨天|早上|中午|晚上|早餐|早饭|午餐|午饭|晚餐|晚饭|加餐|夜宵|宵夜|吃了|吃过|吃|喝了|喝|还有|再加|加了|了|和|的|是|I\s+ate|I\s+had|of)\s*/gi, "").trim().replace(/[。.!！?？]+$/, "").trim();
}
const Ts = "hello|hi|hey|你好|您好|哈喽|哈啰|哈罗|嗨|嘿|大家好|早上好|晚上好|谢谢|thank\\s+you|thanks", pc = new RegExp("^(?:(?:" + Ts + ")(?=$|[\\s,，、。.!！:：;；]|" + Ts + "|我|今天|记录|帮我|吃|喝)[\\s,，、。.!！:：;；]*)+", "i");
function fc(t) {
  const a = t.replace(pc, "");
  return a !== t && (!a || /^(?:我|今天|昨天|早上|中午|晚上|早餐|午餐|晚餐|记录|帮我|吃|喝|I\s+(?:ate|had|drank)\b)/i.test(a)) ? a : t;
}
const mn = (t) => {
  let a;
  t = t.trim();
  do
    a = t, t = mc(fc(t));
  while (a !== t);
  return t.replace(/(?:吃了|吃过|喝了|喝过)$/, "").replace(/\s*(?:谢谢|麻烦了|就这些|就是这些|thanks|thank you)[。.!！]*$/i, "").trim();
};
function Ps(t, a, n) {
  if (n in Yt) return { grams: a * Yt[n], estimated: !1, basis: `录音重量：${a}${n}` };
  if (/毫升|ml/.test(n)) return { grams: null, estimated: !0, basis: `录音为 ${a}${n}，请核对并填写重量；不把体积直接当作克数。` };
  let i = null;
  return /^(?:(?:白|熟|蒸|煮熟的?)?米饭|(?:cooked )?rice)$/i.test(t) && n === "碗" ? i = 150 : /^(?:(?:烤|卤|炸|煮)?鸡(?:大|小)?腿|chicken\s+(?:legs?|drumsticks?)|drumsticks?)$/i.test(t) && /个|只/.test(n) ? i = 100 : /^(?:鸡蛋|水煮蛋|水煮鸡蛋|煮鸡蛋|煎鸡蛋|eggs?)$/i.test(t) && /个|只/.test(n) ? i = 50 : /^(?:香蕉|bananas?)$/i.test(t) && /根|个/.test(n) ? i = 100 : /^(?:牛奶|milk)$/i.test(t) && n === "杯" && (i = 200), { grams: i === null ? null : Math.round(a * i * 10) / 10, estimated: !0, basis: i === null ? `录音份量：${a}${n}，请补充可食部克数。` : `份量估算：${a}${n} × ${i} 克可食部；大小、生熟和骨皮需核对。` };
}
function ga(t) {
  const a = String(t || "").trim().slice(0, 1200), n = [], i = [], d = /加餐|夜宵|宵夜/.test(a) ? "snack" : /早餐|早饭|早上/.test(a) ? "breakfast" : /午饭|午餐|中午/.test(a) ? "lunch" : /晚饭|晚餐|晚上/.test(a) ? "dinner" : "unspecified";
  if (/[?？]|多少|怎么|如何|够不够|(?:不要|别|不)记录|删除|修改|改成|明天|计划|安排|准备|\b(?:what|how|tomorrow)\b/i.test(a)) return { items: [], meal: d, warning: "" };
  /昨天|前天/.test(a) && i.push("原文提到过去日期，请核对卡片日期。");
  const r = a.replace(new RegExp("(" + js + ")\\s+(?=(?:eggs?|bananas?|chicken\\s+(?:legs?|drumsticks?))\\b)", "gi"), "$1个");
  let u = !1;
  for (let c of r.split(/[,，、;；\n]|还有|以及|和|然后|\s+and\s+/i)) {
    const m = /记录|吃|喝|\bI\s+(?:ate|had|drank)\b/i.test(c);
    if (/(?:没|没有|未|还没|不)(?:吃|喝)|不要|别吃|别喝/i.test(c)) {
      i.push("未加入否定或未食用的描述。");
      continue;
    }
    if (new RegExp("(?:[-−]\\s*\\d+(?:\\.\\d+)?|负[零一二两三四五六七八九十百千点\\d]+)\\s*" + Ns, "i").test(c)) {
      i.push("未采用负数份量，请核对原文。");
      continue;
    }
    const v = c.match(/吃了|吃过|喝了|喝过|I\s+ate|I\s+had|I\s+drank/i);
    if (v) {
      const b = mn(c.slice(0, v.index));
      c = (b && !/跑|步|运动|训练|饭后|之后|以后|刚才|刚刚/.test(b) ? b : "") + c.slice(v.index + v[0].length);
    }
    if (/跑|步行|走路|训练|运动/.test(c) && /公里|千米|分钟|小时/.test(c)) continue;
    const p = [...c.matchAll(new RegExp("(" + js + ")\\s*(" + Ns + ")(半)?", "gi"))].filter((b) => !b.index || !/[a-z0-9]/i.test(c[b.index - 1]));
    if (!p.length) {
      const b = mn(c);
      b && (m || u) && b.length < 60 && (n.push({ name: b, foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), u = !0);
      continue;
    }
    const g = n.length;
    let C = !1, f = null, y = !1;
    p.forEach((b, k) => {
      const w = mn(c.slice(k ? p[k - 1].index + p[k - 1][0].length : 0, b.index)), _ = mn(c.slice(b.index + b[0].length, p[k + 1]?.index ?? c.length)), R = (k === 0 || C) && !!w, x = R ? w : _, I = b[2].toLowerCase(), U = ba(b[1].toLowerCase()) + (b[3] ? 0.5 : 0);
      if (f && !_ && Number.isFinite(U) && (y && I in Yt && (!w || w === f.name) || f.grams === null && w.endsWith(f.name))) {
        Object.assign(f, Ps(f.name, U, I)), y = !(I in Yt);
        return;
      }
      if (C = R, !x || x.length > 80 || /[?？]/.test(x) || Number.isFinite(U) && U <= 0) return;
      const j = x.match(/^(米饭|白米饭)(清炒西兰花|西兰花|红烧排骨|鸡腿|鸡蛋)$/);
      n.push({ name: j ? j[1] : x, foodId: "", ...Number.isFinite(U) ? Ps(j ? j[1] : x, U, I) : { grams: null, estimated: !0, basis: `数量“${b[1]}”含义不明确，请核对克数。` } }), j && n.push({ name: j[2], foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), f = n.at(-1), y = !(I in Yt);
    }), n.length > g && (u = !0);
  }
  return n.length > 12 && i.push("最多展示 12 项，请分次确认剩余食物。"), { items: n.slice(0, 12), meal: d, warning: [...new Set(i)].join(" ") };
}
function bc(t, a) {
  const n = ga(t);
  return { rows: n.items.map((d) => {
    const r = a.filter((u) => rt(u.name) === rt(d.name));
    return { ...d, target: r.length === 1 ? r[0].id : "", ambiguous: r.length > 1 };
  }), warning: n.warning };
}
function gc(t, a) {
  const n = Number(a.grams);
  if (!a.name?.trim() || !Number.isFinite(n) || n < 0.1 || n > 5e3)
    throw Error("请先核对食物名称和克数。");
  return {
    ...t && rt(t.name) === rt(a.name) ? t : { id: t?.id || crypto.randomUUID(), name: a.name.trim(), foodId: null, identityDecision: null },
    grams: n,
    userCorrected: !0,
    weightCorrected: !0,
    aiEstimate: null,
    uncertainty: a.estimated ? "按描述换算，请核对可食部重量。" : "按补充说明修改，请核对。"
  };
}
const hc = ["disabled"], yc = { class: "actions" }, kc = ["disabled"], wc = ["disabled"], $c = { role: "status" }, Cc = { key: 0 }, _c = { key: 1 }, Ic = { class: "actions" }, Sc = ["onUpdate:modelValue", "aria-label", "disabled"], Ac = {
  disabled: "",
  value: ""
}, xc = ["value"], Ec = ["onUpdate:modelValue", "aria-label", "disabled"], Mc = ["disabled", "onClick"], Uc = {
  __name: "PhotoCorrection",
  props: { items: Array },
  emits: ["apply"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(""), r = E({ phase: "idle" }), u = E(null), c = E(""), m = we(), v = K(() => r.value.phase === "idle"), p = va({ host: window, onState: (y) => r.value = y, onTranscript: (y) => {
      m === we() && (d.value = ma(d.value, y).text, g());
    } });
    function g() {
      u.value = bc(d.value, n.items), c.value = "";
    }
    function C(y) {
      if (m !== we() || !v.value || y.applied || !y.target) return;
      const b = n.items.findIndex((k) => k.id === y.target);
      if (b < 0 && y.target !== "new") {
        c.value = "照片项目已更改，请重新比对。";
        return;
      }
      if (b >= 0 && u.value.rows.some((k) => k.applied && k.target === y.target)) {
        c.value = "这项已经修改过，请换一个对应项或重新比对。";
        return;
      }
      if (b < 0 && n.items.length >= 12) {
        c.value = "最多核对 12 项食物。";
        return;
      }
      try {
        const k = gc(n.items[b], y);
        i("apply", b, k), y.applied = !0, c.value = "已更新照片草稿，请在下方核对目录、重量和重复项。";
      } catch (k) {
        c.value = k.message;
      }
    }
    function f() {
      document.hidden && p.cancel();
    }
    return Le(() => document.addEventListener("visibilitychange", f)), Ne(() => {
      p.dispose(), document.removeEventListener("visibilitychange", f);
    }), (y, b) => (s(), o("details", {
      class: "photo-check",
      onToggle: b[3] || (b[3] = (k) => !k.target.open && h(p).cancel())
    }, [
      b[6] || (b[6] = e("summary", null, "语音或文字纠正照片", -1)),
      b[7] || (b[7] = e("p", null, "说出实际食物和份量，例如“米饭 100 克，鸡蛋 1 个”。停止后录音上传本站识别，未吃的食物请在下方手动删除。", -1)),
      le(e("textarea", {
        "onUpdate:modelValue": b[0] || (b[0] = (k) => d.value = k),
        "aria-label": "照片补充说明",
        disabled: !v.value,
        maxlength: "1200",
        rows: "2",
        placeholder: "米饭 100 克，鸡蛋 1 个",
        onInput: b[1] || (b[1] = (k) => {
          u.value = null, c.value = "";
        })
      }, null, 40, hc), [
        [ke, d.value]
      ]),
      e("div", yc, [
        e("button", {
          type: "button",
          class: "vb-button vb-button-quiet",
          disabled: r.value.phase === "stopping",
          onClick: b[2] || (b[2] = (k) => v.value ? h(p).start() : h(p).stop())
        }, l(v.value ? "语音补充" : "停止录音"), 9, kc),
        e("button", {
          type: "button",
          class: "vb-button vb-button-primary",
          disabled: !v.value || !d.value.trim(),
          onClick: g
        }, "与照片比对", 8, wc)
      ]),
      e("p", $c, l(r.value.message) + " " + l(c.value), 1),
      u.value ? (s(), o(F, { key: 0 }, [
        u.value.warning ? (s(), o("p", Cc, l(u.value.warning), 1)) : $("", !0),
        u.value.rows.length ? $("", !0) : (s(), o("p", _c, "未提取出食物，请补充名称和克数。")),
        (s(!0), o(F, null, H(u.value.rows, (k, w) => (s(), o("div", {
          key: w,
          class: "check-row"
        }, [
          e("strong", null, l(k.name) + " · " + l(k.estimated ? "估算" : "说明中的重量"), 1),
          e("div", Ic, [
            le(e("select", {
              "onUpdate:modelValue": (_) => k.target = _,
              "aria-label": k.name + "对应照片项",
              disabled: k.applied
            }, [
              e("option", Ac, l(k.ambiguous ? "有多个同名项" : "请选择对应项"), 1),
              (s(!0), o(F, null, H(t.items, (_, R) => (s(), o("option", {
                key: _.id,
                value: _.id
              }, "第 " + l(R + 1) + " 项 · " + l(_.name) + " " + l(_.grams || "待核对") + " g", 9, xc))), 128)),
              b[4] || (b[4] = e("option", { value: "new" }, "补充为新食物", -1))
            ], 8, Sc), [
              [We, k.target]
            ]),
            e("label", null, [
              le(e("input", {
                "onUpdate:modelValue": (_) => k.grams = _,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                "aria-label": k.name + "修正克数",
                disabled: k.applied
              }, null, 8, Ec), [
                [ke, k.grams]
              ]),
              b[5] || (b[5] = P(" 克", -1))
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: k.applied || !v.value || !k.target,
              onClick: (_) => C(k)
            }, l(k.applied ? "已应用" : k.target === "new" ? "补录" : "应用修改"), 9, Mc)
          ])
        ]))), 128))
      ], 64)) : $("", !0)
    ], 32));
  }
}, Dc = /* @__PURE__ */ Pe(Uc, [["__scopeId", "data-v-a4516386"]]), jc = { class: "vb-photo-picker" }, Nc = {
  key: 0,
  class: "vb-photo-preview"
}, Rc = ["src"], Tc = { class: "vb-photo-actions" }, Pc = ["disabled"], Oc = ["disabled"], Fc = {
  key: 1,
  class: "vb-photo-hint",
  role: "status"
}, zc = {
  key: 2,
  class: "vb-photo-error",
  role: "alert"
}, Lc = ["src"], qc = {
  __name: "DiaryPhotoPicker",
  props: { modelValue: { type: Object, default: null } },
  emits: ["update:modelValue", "selected"],
  setup(t, { emit: a }) {
    const n = a, i = E(!1), d = E(null), r = E(null), u = E(""), c = E(!1);
    function m(y) {
      return new Promise((b, k) => {
        const w = URL.createObjectURL(y), _ = new Image();
        _.onload = () => b({ image: _, url: w }), _.onerror = () => {
          URL.revokeObjectURL(w), k(new Error("这张图片无法预览，请尝试 JPG、PNG 或 WebP 图片。"));
        }, _.src = w;
      });
    }
    function v(y, b) {
      return new Promise((k, w) => y.toBlob((_) => _ ? k(_) : w(new Error("图片处理失败，请重新选择。")), "image/jpeg", b));
    }
    function p(y) {
      return new Promise((b, k) => {
        const w = new FileReader();
        w.onload = () => b(w.result), w.onerror = () => k(new Error("图片读取失败，请重新选择。")), w.readAsDataURL(y);
      });
    }
    async function g(y) {
      let b;
      try {
        const k = await createImageBitmap(y);
        b = { image: k, width: k.width, height: k.height, cleanup: () => k.close() };
      } catch {
        const k = await m(y);
        b = { image: k.image, width: k.image.naturalWidth, height: k.image.naturalHeight, cleanup: () => URL.revokeObjectURL(k.url) };
      }
      try {
        const k = Math.min(1, 1200 / Math.max(b.width, b.height)), w = document.createElement("canvas");
        w.width = Math.max(1, Math.round(b.width * k)), w.height = Math.max(1, Math.round(b.height * k));
        const _ = w.getContext("2d");
        if (!_) throw new Error("浏览器暂不支持图片预览。");
        _.drawImage(b.image, 0, 0, w.width, w.height);
        let R = await v(w, 0.76);
        if (R.size > 32e4 && (R = await v(w, 0.58)), R.size > 32e4) {
          const x = document.createElement("canvas");
          x.width = Math.round(w.width * 0.75), x.height = Math.round(w.height * 0.75), x.getContext("2d")?.drawImage(w, 0, 0, x.width, x.height), R = await v(x, 0.58);
        }
        return await p(R);
      } finally {
        b.cleanup();
      }
    }
    async function C(y, b) {
      const k = y.target, w = k.files?.[0];
      if (k.value = "", !!w) {
        if (u.value = "", !w.type.startsWith("image/") || w.type === "image/svg+xml") {
          u.value = "请选择 JPG、PNG 或其他常见照片格式。";
          return;
        }
        if (w.size > 12 * 1024 * 1024) {
          u.value = "图片需小于 12 MB，请先选择较小的图片。";
          return;
        }
        c.value = !0;
        try {
          const _ = await g(w), R = { name: w.name.slice(0, 100), dataUrl: _, source: b, mime: "image/jpeg" };
          n("update:modelValue", R), n("selected", R);
        } catch (_) {
          u.value = _ instanceof Error ? _.message : "无法处理这张图片，请重新选择。";
        } finally {
          c.value = !1;
        }
      }
    }
    function f() {
      u.value = "", n("update:modelValue", null);
    }
    return (y, b) => (s(), o("div", jc, [
      e("input", {
        ref_key: "cameraInput",
        ref: d,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        capture: "environment",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: b[0] || (b[0] = (k) => C(k, "拍照"))
      }, null, 544),
      e("input", {
        ref_key: "localInput",
        ref: r,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: b[1] || (b[1] = (k) => C(k, "本地图片"))
      }, null, 544),
      t.modelValue ? (s(), o("div", Nc, [
        e("button", {
          type: "button",
          class: "vb-photo-zoom",
          "aria-label": "查看照片大图",
          onClick: b[2] || (b[2] = (k) => i.value = !0)
        }, [
          e("img", {
            src: t.modelValue.dataUrl,
            alt: "本次饮食照片预览"
          }, null, 8, Rc)
        ]),
        e("span", null, [
          e("strong", null, l(t.modelValue.name), 1),
          e("small", null, l(t.modelValue.source) + " · 点击图片查看大图", 1)
        ]),
        e("button", {
          type: "button",
          class: "vb-icon-button",
          "aria-label": "移除照片",
          onClick: f
        }, [
          L(G, {
            name: "close",
            size: 15
          })
        ])
      ])) : $("", !0),
      e("div", Tc, [
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: b[3] || (b[3] = (k) => d.value?.click())
        }, [
          L(G, {
            name: "camera",
            size: 17
          }),
          b[6] || (b[6] = P("拍照", -1))
        ], 8, Pc),
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: b[4] || (b[4] = (k) => r.value?.click())
        }, [
          L(G, {
            name: "upload",
            size: 17
          }),
          P(l(t.modelValue ? "更换照片" : "本地选择"), 1)
        ], 8, Oc)
      ]),
      c.value ? (s(), o("p", Fc, "正在准备图片…")) : u.value ? (s(), o("p", zc, l(u.value), 1)) : $("", !0),
      i.value && t.modelValue ? (s(), be(tt, {
        key: 3,
        title: "饮食照片预览",
        wide: "",
        onClose: b[5] || (b[5] = (k) => i.value = !1)
      }, {
        default: Qe(() => [
          e("img", {
            class: "vb-photo-large",
            src: t.modelValue.dataUrl,
            alt: "饮食照片大图"
          }, null, 8, Lc)
        ]),
        _: 1
      })) : $("", !0)
    ]));
  }
}, An = "weiheng.trial.local.v1:", ha = 1, ds = { record: "保存一天饮食记录", photo: "使用照片识别", plan: "使用膳食方案", feedback: "提交一条体验反馈" }, ya = { record: 3, photo: 1, plan: 1, feedback: 1 }, Bc = ["匿名参与者编号", "任务编号", "任务说明", "实际参与时间", "设备及网络", "是否独立完成", "结果成功失败中断", "实际用时秒未测留空", "协助情况", "操作体验1至5", "解释清晰度1至5", "问题与建议", "是否同意用于脱敏汇总"], Os = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10), Vc = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().replace("Z", "+08:00"), Jc = (t) => '"' + String(t ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replaceAll('"', '""') + '"';
function cs(t, a) {
  try {
    const n = JSON.parse(t.getItem(An + a) || "null");
    return n?.version === ha && typeof n.id == "string" && Array.isArray(n.events) ? n : null;
  } catch {
    return null;
  }
}
function Gc(t, a, { consented: n, independent: i }, d = (/* @__PURE__ */ new Date()).toISOString()) {
  if (n !== !0) throw Error("请先阅读并勾选自愿参与和同意脱敏汇总。");
  if (typeof i != "boolean") throw Error("请选择是否独立完成任务。");
  const r = cs(t, a);
  if (r) return r;
  const u = { version: ha, id: "T-" + crypto.randomUUID(), startedAt: d, independent: i, events: [] };
  return t.setItem(An + a, JSON.stringify(u)), u;
}
function Hc(t, a) {
  t.removeItem(An + a);
}
function ka(t, a, n, { recordDate: i, feedback: d, now: r = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!Object.hasOwn(ds, n)) return null;
  const u = cs(t, a);
  if (!u) return null;
  const c = u.events.filter((v) => v.kind === n);
  if (n === "record" && (!/^\d{4}-\d{2}-\d{2}$/.test(i || "") || i < Os(u.startedAt) || i > Os(r) || c.some((v) => v.recordDate === i)) || n !== "feedback" && c.length >= ya[n]) return u;
  const m = n === "feedback" ? String(d ?? "").trim().slice(0, 300) : "";
  if (n === "feedback" && !m) throw Error("请填写实际体验反馈。");
  return n === "feedback" && (u.events = u.events.filter((v) => v.kind !== n)), u.events.push({ kind: n, at: r, ...n === "record" ? { recordDate: i } : {}, ...m ? { feedback: m } : {} }), t.setItem(An + a, JSON.stringify(u)), u;
}
function vs(t, a, n) {
  if (!(typeof window > "u"))
    try {
      ka(window.localStorage, t, a, n);
    } catch {
    }
}
function wa(t) {
  return Object.entries(ds).map(([a, n]) => ({ kind: a, label: n, total: ya[a], done: t?.events.filter((i) => i.kind === a).length || 0 }));
}
function Wc(t) {
  if (!t || !wa(t).every((n) => n.done >= n.total)) throw Error("请完成任务清单后再导出。");
  const a = t.events.map((n) => [
    t.id,
    n.kind === "record" ? "record-" + n.recordDate : n.kind,
    ds[n.kind],
    Vc(n.at),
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
  return "\uFEFF" + [Bc, ...a].map((n) => n.map(Jc).join(",")).join(`\r
`) + `\r
`;
}
const Kc = { class: "vb-glass vb-photo-card" }, Yc = { class: "vb-aside-heading" }, Xc = { class: "vb-photo-badge" }, Qc = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Zc = {
  key: 1,
  class: "vb-ai-progress",
  role: "status"
}, ev = {
  key: 2,
  class: "vb-recognition-failed"
}, tv = {
  class: "vb-feature-error",
  role: "alert"
}, nv = ["disabled"], sv = ["disabled"], av = {
  key: 4,
  class: "vb-recognition-results"
}, ov = {
  key: 0,
  class: "vb-recognition-meta"
}, lv = { key: 0 }, iv = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, rv = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, uv = { class: "vb-recognized-list" }, dv = ["aria-label", "onClick"], cv = {
  key: 0,
  class: "vb-recognition-matches"
}, vv = ["onClick"], mv = {
  key: 1,
  class: "vb-photo-choose"
}, pv = ["value", "onInput"], fv = { class: "vb-recognition-matches" }, bv = ["onClick"], gv = ["onClick"], hv = { class: "vb-recognition-name" }, yv = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], kv = { class: "vb-recognition-weight" }, wv = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], $v = { key: 2 }, Cv = { key: 3 }, _v = {
  key: 4,
  class: "vb-data-note"
}, Iv = {
  key: 4,
  class: "vb-data-note"
}, Sv = { class: "vb-recognition-actions" }, Av = ["disabled"], xv = ["disabled"], Ev = {
  __name: "PhotoRecognitionPanel",
  props: { draft: Object, legacyPhoto: Object, confirming: Boolean },
  emits: ["confirm"],
  setup(t, { emit: a }) {
    function n(O, D) {
      const A = f.value;
      !A || A.confirmed || i.confirming || A.estimationStatus === "pending" || (O < 0 ? A.items.push(D) : A.items.splice(O, 1, D), D.foodId || ne(D));
    }
    const i = t, d = a, { state: r } = _n(), u = E(null), c = E(""), m = /* @__PURE__ */ new Map(), v = E(0), p = () => {
      u.value || v.value++;
    }, g = E(Date.now());
    let C;
    Le(() => {
      window.addEventListener("weiheng-media-synced", p), C = setInterval(() => {
        g.value = Date.now();
      }, 1e4);
    }), Bs(() => {
      window.removeEventListener("weiheng-media-synced", p), clearInterval(C);
    });
    const f = K(() => i.draft.recognition), y = K(() => Be.value && u.value && g.value - Date.parse(f.value?.startedAt || "") >= 12e4), b = K(() => {
      const O = f.value?.generatedAt;
      if (!O) return "";
      const D = new Date(O);
      return Number.isNaN(D.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(D);
    }), k = K(() => !i.confirming && f.value?.estimationStatus !== "pending" && !f.value?.confirmed && Yn(f.value?.items)), w = E({}), _ = E({}), R = (O) => !!_.value[O.id], x = (O) => w.value[O.id] ?? O.name ?? "";
    function I(O, D) {
      w.value[O.id] = D;
    }
    function U(O) {
      const D = (O.candidates || []).map((A) => re[A.foodId]).filter(Boolean);
      return w.value[O.id] === void 0 && D.length ? D : Cn(x(O), 5);
    }
    pe(() => [i.draft.date, i.draft.photoId, v.value], async ([O, D], A, ae) => {
      let Y = !1;
      ae(() => {
        Y = !0;
      }), c.value = "", D !== A?.[1] && (u.value = null, w.value = {}, _.value = {});
      try {
        if (D) {
          const ge = await po("photos", D);
          if (Y || i.draft.date !== O || i.draft.photoId !== D) return;
          u.value = ge || null, ge?.dataUrl && !i.draft.recognition ? X(ge) : ge?.dataUrl && i.draft.recognition?.status === "complete" && !i.draft.recognition.confirmed && !["complete", "failed"].includes(i.draft.recognition.estimationStatus) && W(), !Be.value && i.draft.recognition?.status === "pending" && i.draft.recognition.photoId === D && (ge?.dataUrl ? X(ge, { resume: !0 }) : i.draft.recognition = { ...i.draft.recognition, status: "failed", error: "照片文件已不可用，请重新选择照片。" });
        } else if (i.legacyPhoto?.dataUrl && !Array.isArray(i.draft.savedEntries)) {
          const ge = { ...i.legacyPhoto, id: crypto.randomUUID(), date: O };
          await Jn("photos", ge), !Y && i.draft.date === O && (i.draft.photoId = ge.id, u.value = ge);
        }
      } catch (ge) {
        Y || (c.value = ge.message, u.value = i.legacyPhoto || null);
      }
    }, { immediate: !0 });
    function j(O) {
      u.value = O, O || q();
    }
    async function q() {
      const O = i.draft.photoId;
      if (i.draft.photoId = null, i.draft.recognition = null, O && !r.records.some((D) => D.photoId === O) && !Object.values(r.drafts).some((D) => D.photoId === O)) try {
        await fo("photos", O);
      } catch (D) {
        c.value = D.message;
      }
    }
    async function de(O) {
      const D = i.draft.date, A = crypto.randomUUID();
      c.value = "";
      try {
        const ae = { ...O, id: A, date: D, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (await Jn("photos", ae), i.draft.date !== D) return;
        u.value = ae, i.draft.photoId = A, i.draft.recognition = null, await X(ae);
      } catch (ae) {
        c.value = ae.message;
      }
    }
    async function ce(O, D) {
      try {
        return await _t("recognize", { image: O, requestId: D, includeNutrition: !0 });
      } catch (A) {
        if (["CREDITS_EXHAUSTED", "NOT_CONFIGURED", "INVALID_CONFIG", "INVALID_IMAGE", "AUTH_FAILED", "INSUFFICIENT_BALANCE", "RATE_LIMITED", "MODEL_REQUEST"].includes(A?.code) || A?.message?.includes("超时")) throw A;
        return await new Promise((ae) => setTimeout(ae, 700)), _t("recognize", { image: O, requestId: D, includeNutrition: !0 });
      }
    }
    async function X(O = u.value, { resume: D = !1 } = {}) {
      if (Xe("photo") || !O?.dataUrl) return;
      const A = we(), ae = i.draft, Y = ae.photoId, ge = ae.recognition?.status === "pending" && ae.recognition.photoId === Y ? ae.recognition : null;
      if (ge && !D) return;
      const De = D && ge?.requestId ? ge.requestId : crypto.randomUUID();
      !D || !ge ? ae.recognition = { requestId: De, photoId: Y, status: "pending", startedAt: (/* @__PURE__ */ new Date()).toISOString(), items: [], error: "", confirmed: !1 } : Be.value && (ae.recognition = { ...ge, startedAt: (/* @__PURE__ */ new Date()).toISOString() });
      try {
        const Ie = Y || De;
        let Ce = m.get(Ie);
        Ce || (Ce = ce(O.dataUrl, Ie), m.set(Ie, Ce), Ce.finally(() => {
          m.get(Ie) === Ce && m.delete(Ie);
        }).catch(() => {
        }));
        const ue = await Ce, Oe = r.drafts[ae.date];
        if (!Oe || Oe.photoId !== Y || Oe.recognition?.requestId !== De || Oe.recognition.status !== "pending") return;
        Oe.recognition = { ...ue, requestId: De, photoId: Y, status: "complete", error: "", confirmed: !1 }, A === we() && ue.items?.length && (vs(A, "photo"), await W());
      } catch (Ie) {
        const Ce = r.drafts[ae.date];
        Ce && Ce.photoId === Y && Ce.recognition?.requestId === De && Ce.recognition.status === "pending" && (Ce.recognition = { ...Ce.recognition, status: "failed", error: Ie.message });
      }
    }
    async function W() {
      const O = we(), D = i.draft, A = D.recognition;
      if (!A || A.status !== "complete" || A.confirmed || !Yn(A.items)) return;
      const ae = JSON.stringify(A.items.map(wn)), Y = JSON.stringify([O, D.photoId, A.requestId, ae]), ge = () => O === we() && D === r.drafts[D.date] && D.recognition === A && JSON.stringify(A.items.map(wn)) === ae;
      A.estimationStatus = "pending", A.estimationError = "";
      try {
        if (await ot(A.items.map((ue) => ue.reviewReason === "state_mismatch" ? null : ue.foodId)), !ge()) return;
        const De = us(A.items);
        if (!De.length) {
          A.estimationStatus = "complete";
          return;
        }
        let Ie = vn.get(Y);
        Ie || (Ie = _t("photo-food-estimate", { items: De.map(({ entry: ue }) => ({ name: ue.name, grams: Number(ue.grams) })) }), vn.set(Y, Ie), Ie.finally(() => {
          vn.get(Y) === Ie && vn.delete(Y);
        }).catch(() => {
        }));
        const Ce = await Ie;
        ge() && (A.items = fa(A.items, De, Ce), A.estimationStatus = "complete");
      } catch (De) {
        ge() && (A.estimationStatus = "failed", A.estimationError = De.message);
      } finally {
        A.estimationStatus === "pending" && (A.estimationStatus = "idle");
      }
    }
    function ne(O) {
      _.value[O.id] = !0, O.identityDecision = null, O.aiEstimate = null;
    }
    function fe(O) {
      O.foodId = null, O.aiEstimate = null, O.identityDecision = null, O.userCorrected = !0;
    }
    function Ae(O, D) {
      O.foodId = D.key, O.name = D.name, O.aiEstimate = null, O.userCorrected = !0, O.identityDecision = "selected", delete _.value[O.id];
    }
    function te(O) {
      const D = x(O).trim();
      D && (O.name = D, O.foodId = null, O.aiEstimate = null, O.userCorrected = !0, O.identityDecision = "manual", delete _.value[O.id]);
    }
    function Ge(O) {
      O.weightCorrected = !0, O.aiEstimate = null;
    }
    function se(O) {
      const D = re[O.foodId], A = Number(O.grams);
      if (!D || !Number.isFinite(A) || A <= 0) return "";
      const ae = Xa(D, A), Y = ae.energy;
      return typeof Y == "number" ? `目录实测样本换算：${Y.toLocaleString("zh-CN", { maximumFractionDigits: 2 })} kcal` : "目录热量未知";
    }
    function B() {
      i.draft.recognition = { ...i.draft.recognition, status: "complete", recognitionId: i.draft.recognition?.recognitionId || crypto.randomUUID(), items: i.draft.recognition?.items || [], confirmed: !1, error: "", note: i.draft.recognition?.note || "手动补充，请核对名称与份量。" }, i.draft.recognition.items.push({ id: crypto.randomUUID(), name: "", foodId: null, grams: null, uncertainty: "手动补充，请填写实际可食部重量。" });
    }
    function J(O = !0) {
      if (!k.value) return;
      const D = cc(f.value.items);
      D && (f.value.items = D, d("confirm", { estimateMissing: O, batchId: f.value.recognitionId, items: D.map((A) => ({ ...A, estimated: !0, source: "photo" })) }));
    }
    function $e(O) {
      const D = O.aiEstimate?.values;
      if (!D) return "";
      const A = (ae) => Number(D[ae]?.value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
      return `AI 估算本份：${A("energy")} kcal · 蛋白质 ${A("protein")} g · 碳水 ${A("carbs")} g · 脂肪 ${A("fat")} g`;
    }
    return (O, D) => (s(), o("section", Kc, [
      e("div", Yc, [
        D[5] || (D[5] = e("div", null, [
          e("h2", null, "这一餐的照片")
        ], -1)),
        e("span", Xc, [
          L(G, {
            name: "camera",
            size: 16
          })
        ])
      ]),
      L(rs, {
        kind: "photo",
        compact: ""
      }),
      L(qc, {
        "model-value": u.value,
        "onUpdate:modelValue": j,
        onSelected: de
      }, null, 8, ["model-value"]),
      c.value ? (s(), o("p", Qc, l(c.value), 1)) : $("", !0),
      f.value?.status === "pending" ? (s(), o("div", Zc, [
        D[8] || (D[8] = e("span", { class: "vb-loading-ring" }, null, -1)),
        e("div", null, [
          D[6] || (D[6] = e("strong", null, "正在识别这一餐…", -1)),
          D[7] || (D[7] = e("small", null, "识别食物与份量，结果需要你核对。", -1)),
          y.value ? (s(), o("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            onClick: D[0] || (D[0] = (A) => X(u.value, { resume: !0 }))
          }, "等待过久，重新识别")) : $("", !0)
        ])
      ])) : $("", !0),
      f.value?.status === "failed" ? (s(), o("div", ev, [
        e("p", tv, l(f.value.error), 1),
        e("div", null, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: D[1] || (D[1] = (A) => X()),
            disabled: h(Xe)("photo")
          }, "重新识别", 8, nv),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: B
          }, "手动录入")
        ])
      ])) : $("", !0),
      u.value && !f.value ? (s(), o("button", {
        key: 3,
        type: "button",
        class: "vb-button vb-button-quiet",
        onClick: D[2] || (D[2] = (A) => X()),
        disabled: h(Xe)("photo")
      }, "开始 AI 识别", 8, sv)) : $("", !0),
      f.value?.status === "complete" ? (s(), o("div", av, [
        D[13] || (D[13] = e("p", { class: "vb-data-note" }, "可修改识别出的食物和重量，确认后再添加。", -1)),
        f.value.model ? (s(), o("small", ov, [
          P("由 " + l(h(jt)(f.value.model)) + " 识别", 1),
          b.value ? (s(), o("span", lv, " · " + l(b.value), 1)) : $("", !0)
        ])) : $("", !0),
        f.value.estimationStatus === "pending" ? (s(), o("p", iv, "正在自动补估缺失营养…")) : $("", !0),
        f.value.estimationStatus === "failed" ? (s(), o("p", rv, [
          P("补估未完成：" + l(f.value.estimationError), 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: W
          }, "重试补估")
        ])) : $("", !0),
        !f.value.confirmed && !t.confirming && f.value.estimationStatus !== "pending" ? (s(), be(Dc, {
          key: f.value.requestId || t.draft.photoId,
          items: f.value.items,
          onApply: n
        }, null, 8, ["items"])) : $("", !0),
        e("div", uv, [
          (s(!0), o(F, null, H(f.value.items, (A, ae) => (s(), o("div", {
            key: A.id,
            class: "vb-recognized-item"
          }, [
            e("div", null, [
              e("strong", null, l(A.name || "待填写食物"), 1),
              !f.value.confirmed && !t.confirming ? (s(), o("button", {
                key: 0,
                type: "button",
                class: "vb-icon-button",
                "aria-label": "删除识别项" + (ae + 1),
                onClick: (Y) => f.value.items.splice(ae, 1)
              }, [
                L(G, {
                  name: "close",
                  size: 14
                })
              ], 8, dv)) : $("", !0)
            ]),
            !f.value.confirmed && !t.confirming ? (s(), o("div", cv, [
              R(A) ? $("", !0) : (s(), o("button", {
                key: 0,
                type: "button",
                onClick: (Y) => ne(A)
              }, "不对？改选食物", 8, vv))
            ])) : $("", !0),
            !f.value.confirmed && !t.confirming && R(A) ? (s(), o("div", mv, [
              e("label", null, [
                D[9] || (D[9] = P("搜索实际食物", -1)),
                e("input", {
                  value: x(A),
                  maxlength: "100",
                  placeholder: "搜索食物名称",
                  onInput: (Y) => I(A, Y.target.value)
                }, null, 40, pv)
              ]),
              e("div", fv, [
                (s(!0), o(F, null, H(U(A), (Y) => (s(), o("button", {
                  key: Y.key,
                  type: "button",
                  onClick: (ge) => Ae(A, Y)
                }, l(Y.name), 9, bv))), 128)),
                x(A).trim() ? (s(), o("button", {
                  key: 0,
                  type: "button",
                  onClick: (Y) => te(A)
                }, "使用此名称，不绑定目录", 8, gv)) : $("", !0)
              ])
            ])) : $("", !0),
            e("label", hv, [
              D[10] || (D[10] = P("食物名称", -1)),
              le(e("input", {
                "onUpdate:modelValue": (Y) => A.name = Y,
                maxlength: "100",
                disabled: f.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ae + 1) + "名称",
                onInput: (Y) => fe(A)
              }, null, 40, yv), [
                [ke, A.name]
              ])
            ]),
            e("label", kv, [
              D[11] || (D[11] = P("可食部", -1)),
              le(e("input", {
                "onUpdate:modelValue": (Y) => A.grams = Y,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                disabled: f.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ae + 1) + "克数",
                placeholder: "核对克数",
                onInput: (Y) => Ge(A)
              }, null, 40, wv), [
                [ke, A.grams]
              ]),
              D[12] || (D[12] = P("克", -1))
            ]),
            f.value.confirmed && A.foodId ? (s(), o("small", $v, l(h(re)[A.foodId]?.source ? "目录实测 · " + se(A) : "目录缺失营养值"), 1)) : f.value.confirmed ? (s(), o("small", Cv, l(A.aiEstimate ? "AI 估算补缺 · " + $e(A) : "未匹配目录；可保留未知或使用 AI 补估"), 1)) : $("", !0),
            f.value.confirmed ? $("", !0) : (s(), o("small", _v, l(A.uncertainty || "AI 估重，请按实际份量核对。"), 1))
          ]))), 128))
        ]),
        f.value.items.length ? $("", !0) : (s(), o("p", Iv, "没有识别到可靠的食物项目。可更换照片、重试或手动添加。")),
        e("div", Sv, [
          !f.value.confirmed && !t.confirming ? (s(), o("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            disabled: h(Xe)("photo"),
            onClick: D[3] || (D[3] = (A) => X())
          }, "重新识别食物与重量", 8, Av)) : $("", !0),
          !f.value.confirmed && !t.confirming ? (s(), o("button", {
            key: 1,
            type: "button",
            class: "vb-text-button",
            onClick: B
          }, "＋补充遗漏食物")) : $("", !0),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !k.value,
            onClick: D[4] || (D[4] = (A) => J())
          }, l(f.value.confirmed ? "已加入本次选择" : f.value.estimationStatus === "pending" ? "正在补估…" : t.confirming ? "正在加入…" : "确认并加入记录"), 9, xv)
        ])
      ])) : $("", !0)
    ]));
  }
}, Mv = /* @__PURE__ */ Pe(Ev, [["__scopeId", "data-v-3a1c01ed"]]), Uv = { class: "vb-diary-page" }, Dv = { class: "vb-page-title" }, jv = { class: "vb-date-input" }, Nv = ["max"], Rv = {
  key: 0,
  class: "vb-diary-grid"
}, Tv = {
  class: "vb-diary-aside",
  "aria-label": "记录摘要和最近记录"
}, Pv = ["disabled"], Ov = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Fv = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"], zv = { class: "vb-section-heading" }, Lv = { class: "vb-pill" }, qv = {
  key: 0,
  class: "vb-selected-list"
}, Bv = {
  key: 1,
  class: "vb-muted-empty"
}, Vv = { class: "vb-section-heading" }, Jv = {
  key: 0,
  class: "vb-history-list"
}, Gv = ["aria-label", "onClick"], Hv = ["onClick"], Wv = ["aria-label", "onClick"], Kv = {
  key: 1,
  class: "vb-muted-empty"
}, Yv = { class: "vb-section-heading" }, Xv = { class: "vb-diary-search-row" }, Qv = { class: "vb-search-field" }, Zv = { class: "vb-meal-select" }, em = ["value"], tm = {
  key: 0,
  class: "vb-search-results"
}, nm = ["onClick"], sm = {
  key: 0,
  class: "vb-search-empty"
}, am = { class: "vb-diary-entry-heading" }, om = {
  key: 1,
  class: "vb-diary-entries"
}, lm = { class: "vb-diary-entry-title" }, im = ["onClick"], rm = ["value", "onInput", "aria-label"], um = ["aria-label", "onClick"], dm = {
  key: 0,
  class: "vb-data-note"
}, cm = {
  key: 0,
  class: "vb-pill"
}, vm = { class: "vb-entry-controls" }, mm = ["onUpdate:modelValue", "aria-label"], pm = { class: "vb-entry-meal" }, fm = ["onUpdate:modelValue"], bm = ["value"], gm = {
  key: 1,
  class: "vb-inline-warning"
}, hm = ["onClick"], ym = {
  key: 2,
  class: "vb-muted-empty"
}, km = ["onToggle"], wm = { key: 0 }, $m = ["onClick"], Cm = ["onClick"], _m = { class: "vb-field vb-notes-field" }, Im = { class: "vb-intake-more" }, Sm = { key: 0 }, Am = {
  __name: "DiaryPage",
  props: { records: Array, reports: { type: Array, default: () => [] }, profile: Object, nutrition: Object, initialDate: String, saving: Boolean },
  emits: ["save", "remove", "analysis", "browse", "detail"],
  setup(t, { emit: a }) {
    const n = t, i = Qn("pushUndo", () => {
    }), d = a, { state: r, ensureDraft: u, addToDraft: c } = _n(), { isStale: m } = is(), v = Dt({}), p = Dt({}), g = E(n.initialDate || Re()), C = E(""), f = E(Ks()), y = E("selected"), b = E(null), k = E(""), { navRoot: w, highlight: _, liquidReady: R } = Qa(y, { media: "(min-width:0px)", selector: "button.selected", axis: "x" });
    pe(() => n.initialDate, (O) => {
      O && (g.value = O);
    }), pe(g, (O) => {
      u(O), k.value = "", C.value = "";
    }, { immediate: !0 });
    const x = K(() => r.drafts[g.value]), I = K(() => Nn(x.value?.entries)), U = K(() => Cn(C.value, 8)), j = K(() => n.records.find((O) => O.date === g.value)), q = K(() => I.value.length > 0 || !!(j.value && !Array.isArray(x.value?.savedEntries))), de = (O) => n.reports.find((D) => D.date === O), ce = /* @__PURE__ */ new Set(), X = E(!1);
    async function W(O) {
      const D = g.value, A = we(), ae = f.value, Y = D + ":" + O.key;
      if (!ce.has(Y)) {
        ce.add(Y);
        try {
          if (await ot(O.key), g.value !== D || we() !== A) return;
          c({ date: D, foodId: O.key, grams: O.grams || 100, meal: ae }), C.value = "", y.value = "selected";
        } catch (ge) {
          k.value = ge.message;
        } finally {
          ce.delete(Y);
        }
      }
    }
    function ne(O) {
      return [O.foodId ? re[O.foodId]?.state : O.nutritionSnapshot?.dataType === "ai-estimate" ? "未匹配食物目录" : "", O.estimated ? "份量为估算" : ""].filter(Boolean).join(" · ");
    }
    function fe() {
      y.value = "selected", x.value.entries.push({ id: crypto.randomUUID(), foodId: null, name: C.value.trim(), grams: 100, meal: f.value, group: "unclassified", source: "manual", referenceConfirmed: !0 }), C.value = "";
    }
    function Ae(O) {
      const D = x.value, [A] = D.entries.splice(O, 1);
      A && i({ label: "移除草稿食物", restore: () => D.entries.splice(O, 0, A) });
    }
    function te(O, D) {
      const A = D.target.value;
      A.trim() !== O.name.trim() && delete O.nutritionSnapshot, O.name = A;
    }
    async function Ge({ batchId: O, estimateMissing: D = !1 }) {
      const A = g.value, ae = we(), Y = x.value, ge = Y.photoId, De = Y.recognition?.requestId;
      if (X.value || Y.appliedBatches.includes(O)) return;
      const Ie = Y.recognition;
      if (Ie?.status !== "complete" || Ie.recognitionId !== O || !vc(Ie.items)) {
        k.value = "请先逐项确认食物身份和克数。";
        return;
      }
      const Ce = Ie.items.map((ue) => ({ ...ue }));
      X.value = !0, k.value = "";
      try {
        await ot(Ce.map((Me) => Me.foodId));
        let ue = Ce, Oe = Nn(Kn(ue).map((Me) => ({ ...Me, id: crypto.randomUUID(), meal: f.value, source: "photo", estimated: !0 })));
        if (Oe.length !== Ce.length) throw new Error("请核对每项食物名称与克数。");
        const je = us(ue);
        let Ze = [];
        if (je.length && D) {
          const Me = await _t("photo-food-estimate", { items: je.map(({ entry: _e }) => ({ name: _e.name, grams: _e.grams })) });
          if (!Array.isArray(Me.estimates) || Me.estimates.length !== je.length) throw new Error("AI 估算结果不完整，请重试。");
          ue = fa(ue, je, Me), Ze = ue.flatMap((_e) => _e.aiEstimate ? [_e.aiEstimate] : []), Oe = Nn(Kn(ue).map((_e, Z) => ({ ..._e, id: Oe[Z].id, meal: f.value, source: "photo", estimated: !0 })));
        }
        if (g.value !== A || we() !== ae || x.value !== Y || Y.photoId !== ge || Y.recognition?.requestId !== De || Y.appliedBatches.includes(O)) return;
        for (const Me of Ze) Y.recognition.items[Number(Me.entryId)].aiEstimate = Me;
        Y.entries.push(...Oe), Y.appliedBatches.push(O), Y.recognition.confirmed = !0, y.value = "selected", Ie.photoReportId && (Y.photoReportIds = [.../* @__PURE__ */ new Set([...Y.photoReportIds || [], Ie.photoReportId])].slice(-16));
      } catch (ue) {
        k.value = `未收录食物的 AI 营养估算失败：${ue.message}。请核对食物后重试，尚未加入记录。`;
      } finally {
        X.value = !1;
      }
    }
    function se() {
      if (n.saving || !q.value) return;
      if (k.value = "", I.value.length !== x.value.entries.length) {
        k.value = "请填写每项食物名称，并将克数设为 0.1–5000 克；不需要的项目可删除。";
        return;
      }
      const O = JSON.parse(JSON.stringify(x.value));
      Array.isArray(O.savedEntries) && (O.entries = [...O.savedEntries, ...O.entries], delete O.savedEntries), d("save", O);
    }
    function B(O) {
      y.value = O, matchMedia("(max-width:950px)").matches && Je(() => b.value?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
    function J(O) {
      const D = ["ArrowRight", "ArrowDown", "End"].includes(O.key) ? "history" : ["ArrowLeft", "ArrowUp", "Home"].includes(O.key) ? "selected" : null;
      D && (O.preventDefault(), B(D), Je(() => document.getElementById("vb-tab-" + D)?.focus()));
    }
    function $e(O) {
      const D = de(O.date);
      return D ? D.status === "complete" && m(D, O, n.profile) ? "报告需更新" : D.status === "pending" ? "分析中" : D.status === "complete" ? "查看 AI 报告" : "重试 AI 分析" : "生成 AI 报告";
    }
    return (O, D) => (s(), o("div", Uv, [
      e("div", Dv, [
        D[8] || (D[8] = e("div", null, [
          e("h1", null, "饮食记录")
        ], -1)),
        e("label", jv, [
          L(G, {
            name: "calendar",
            size: 18
          }),
          le(e("input", {
            "onUpdate:modelValue": D[0] || (D[0] = (A) => g.value = A),
            type: "date",
            max: h(Re)(),
            "aria-label": "饮食记录日期"
          }, null, 8, Nv), [
            [ke, g.value]
          ])
        ])
      ]),
      x.value ? (s(), o("div", Rv, [
        e("aside", Tv, [
          (s(), be(Mv, {
            key: g.value,
            draft: x.value,
            "legacy-photo": j.value?.photo,
            confirming: X.value,
            onConfirm: Ge
          }, null, 8, ["draft", "legacy-photo", "confirming"])),
          e("div", {
            class: Se(["vb-diary-actions", { "has-analysis": j.value }])
          }, [
            e("button", {
              type: "submit",
              form: "vb-diary-form",
              class: "vb-button vb-button-primary vb-save-record",
              disabled: t.saving || !q.value
            }, [
              P(l(t.saving ? "正在保存…" : "保存记录"), 1),
              L(G, {
                name: "arrow",
                size: 17
              })
            ], 8, Pv),
            j.value ? (s(), o("button", {
              key: 0,
              type: "button",
              class: "vb-button vb-button-soft",
              onClick: D[1] || (D[1] = (A) => O.$emit("analysis", g.value))
            }, l($e(j.value)), 1)) : $("", !0),
            k.value ? (s(), o("p", Ov, l(k.value), 1)) : $("", !0)
          ], 2),
          e("div", {
            ref_key: "summaryTabs",
            ref: w,
            class: Se(["vb-diary-tabs", { "has-liquid-highlight": h(R) }]),
            role: "tablist",
            "aria-label": "饮食记录摘要",
            onKeydown: J
          }, [
            e("span", {
              ref_key: "summaryLens",
              ref: _,
              class: "vb-segment-liquid",
              "aria-hidden": "true"
            }, null, 512),
            (s(!0), o(F, null, H([["selected", "本次选择", I.value.length], ["history", "最近记录", t.records.length]], ([A, ae, Y]) => (s(), o("button", {
              id: "vb-tab-" + A,
              key: A,
              type: "button",
              role: "tab",
              "aria-selected": y.value === A,
              "aria-controls": "vb-panel-" + A,
              tabindex: y.value === A ? 0 : -1,
              class: Se({ selected: y.value === A }),
              onClick: (ge) => B(A)
            }, [
              P(l(ae), 1),
              e("span", null, l(Y), 1)
            ], 10, Fv))), 128))
          ], 34),
          y.value === "selected" ? (s(), o("section", {
            key: 0,
            id: "vb-panel-selected",
            ref_key: "asidePanel",
            ref: b,
            class: "vb-glass vb-aside-panel vb-selected-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-selected",
            tabindex: "0"
          }, [
            e("div", zv, [
              e("div", null, [
                D[9] || (D[9] = e("h2", null, "本次选择", -1)),
                e("p", null, l(g.value), 1)
              ]),
              e("span", Lv, l(I.value.length) + " 项", 1)
            ]),
            L(as, {
              entries: I.value,
              compact: ""
            }, null, 8, ["entries"]),
            I.value.length ? (s(), o("div", qv, [
              (s(!0), o(F, null, H(I.value, (A) => (s(), o("div", {
                key: A.id
              }, [
                e("span", null, [
                  P(l(A.name), 1),
                  e("small", null, l(h(Gt).find(([ae]) => ae === A.meal)?.[1]) + l(A.estimated ? " · 估重" : ""), 1)
                ]),
                e("strong", null, [
                  P(l(A.grams), 1),
                  D[10] || (D[10] = e("small", null, " g", -1))
                ])
              ]))), 128))
            ])) : (s(), o("p", Bv, "选好食物后，这里会显示合计。"))
          ], 512)) : (s(), o("section", {
            key: 1,
            id: "vb-panel-history",
            ref_key: "asidePanel",
            ref: b,
            class: "vb-glass vb-aside-panel vb-history-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-history",
            tabindex: "0"
          }, [
            e("div", Vv, [
              D[11] || (D[11] = e("div", null, [
                e("h2", null, "最近记录"),
                e("p", null, "打开记录或查看历史分析")
              ], -1)),
              L(G, {
                name: "calendar",
                size: 18
              })
            ]),
            t.records.length ? (s(), o("div", Jv, [
              (s(!0), o(F, null, H(t.records.slice(0, 12), (A) => (s(), o("div", {
                key: A.date,
                class: "vb-history-item vb-history-with-ai"
              }, [
                e("button", {
                  type: "button",
                  "aria-label": `打开 ${A.date} 的饮食记录`,
                  onClick: (ae) => g.value = A.date
                }, [
                  D[12] || (D[12] = e("span", { class: "vb-status-dot" }, null, -1)),
                  e("span", null, [
                    e("strong", null, l(A.date), 1),
                    e("small", null, l(h(ut)(A).length) + " 项食物", 1)
                  ])
                ], 8, Gv),
                e("button", {
                  type: "button",
                  class: "vb-history-analysis",
                  onClick: (ae) => O.$emit("analysis", A.date)
                }, l($e(A)), 9, Hv),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "删除" + A.date + "的记录",
                  onClick: (ae) => O.$emit("remove", A.date)
                }, [
                  L(G, {
                    name: "close",
                    size: 14
                  })
                ], 8, Wv)
              ]))), 128))
            ])) : (s(), o("p", Kv, "还没有饮食记录，先记一餐吧。"))
          ], 512))
        ]),
        e("form", {
          id: "vb-diary-form",
          class: "vb-glass vb-diary-form",
          onSubmit: ze(se, ["prevent"])
        }, [
          e("div", Yv, [
            D[13] || (D[13] = e("div", null, [
              e("h2", null, "这一天吃了什么？")
            ], -1)),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: D[2] || (D[2] = (A) => O.$emit("browse"))
            }, "食物浏览 →")
          ]),
          e("div", Xv, [
            e("label", Qv, [
              L(G, {
                name: "search",
                size: 18
              }),
              le(e("input", {
                "onUpdate:modelValue": D[3] || (D[3] = (A) => C.value = A),
                type: "search",
                "aria-label": "搜索记录食物",
                placeholder: "搜索食物，如香蕉、西红柿",
                onKeydown: D[4] || (D[4] = It(ze((A) => U.value[0] && W(U.value[0]), ["prevent"]), ["enter"]))
              }, null, 544), [
                [ke, C.value]
              ])
            ]),
            e("label", Zv, [
              D[14] || (D[14] = e("span", null, "添加到", -1)),
              le(e("select", {
                "onUpdate:modelValue": D[5] || (D[5] = (A) => f.value = A),
                "aria-label": "添加食物的餐次"
              }, [
                (s(!0), o(F, null, H(h(Gt), ([A, ae]) => (s(), o("option", {
                  key: A,
                  value: A
                }, l(ae), 9, em))), 128))
              ], 512), [
                [We, f.value]
              ])
            ])
          ]),
          C.value.trim() ? (s(), o("div", tm, [
            (s(!0), o(F, null, H(U.value, (A) => (s(), o("button", {
              key: A.key,
              type: "button",
              class: "vb-search-result",
              onClick: (ae) => W(A)
            }, [
              e("span", null, [
                e("strong", null, l(A.name), 1),
                e("small", null, l(A.state) + " · " + l(A.source ? "数据库样本" : "暂无成分数据"), 1)
              ]),
              L(G, {
                name: "plus",
                size: 17
              })
            ], 8, nm))), 128)),
            U.value.length ? $("", !0) : (s(), o("p", sm, "没找到这种食物，可手动填写名称和重量。")),
            e("button", {
              class: "vb-add-custom-button",
              type: "button",
              onClick: fe
            }, [
              P("手动添加“" + l(C.value) + "”", 1),
              L(G, {
                name: "plus",
                size: 16
              })
            ])
          ])) : $("", !0),
          e("div", am, [
            e("h3", null, [
              D[15] || (D[15] = P("已选食物 ", -1)),
              e("small", null, l(x.value.entries.length) + " 项", 1)
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: fe
            }, "＋手动添加")
          ]),
          x.value.entries.length ? (s(), o("div", om, [
            (s(!0), o(F, null, H(x.value.entries, (A, ae) => (s(), o("article", {
              key: A.id,
              class: "vb-diary-entry"
            }, [
              e("div", lm, [
                A.foodId ? (s(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-entry-name",
                  onClick: (Y) => O.$emit("detail", A.foodId)
                }, [
                  P(l(h(In)(h(re)[A.foodId]) || A.name), 1),
                  L(G, {
                    name: "chevron",
                    size: 13
                  })
                ], 8, im)) : (s(), o("input", {
                  key: 1,
                  value: A.name,
                  onInput: (Y) => te(A, Y),
                  "aria-label": "手动食物" + (ae + 1) + "名称",
                  placeholder: "填写食物名称",
                  maxlength: "100",
                  required: ""
                }, null, 40, rm)),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "移除食物" + (ae + 1),
                  onClick: (Y) => Ae(ae)
                }, [
                  L(G, {
                    name: "close",
                    size: 15
                  })
                ], 8, um)
              ]),
              ne(A) ? (s(), o("p", dm, [
                P(l(ne(A)), 1),
                A.nutritionSnapshot?.dataType === "ai-estimate" ? (s(), o("span", cm, "含AI估算")) : $("", !0)
              ])) : $("", !0),
              L(ua, {
                food: h(re)[A.foodId],
                onChoose: (Y) => {
                  A.grams = Y, A.estimated = !0;
                }
              }, null, 8, ["food", "onChoose"]),
              e("div", vm, [
                e("label", null, [
                  D[16] || (D[16] = P("可食部重量", -1)),
                  le(e("input", {
                    "onUpdate:modelValue": (Y) => A.grams = Y,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    required: "",
                    "aria-label": (h(re)[A.foodId]?.name || A.name || "食物") + "克数"
                  }, null, 8, mm), [
                    [ke, A.grams]
                  ]),
                  D[17] || (D[17] = e("small", null, "克", -1))
                ]),
                e("label", pm, [
                  D[18] || (D[18] = e("span", null, "餐次", -1)),
                  le(e("select", {
                    "onUpdate:modelValue": (Y) => A.meal = Y
                  }, [
                    (s(!0), o(F, null, H(h(Gt), ([Y, ge]) => (s(), o("option", {
                      key: Y,
                      value: Y
                    }, l(ge), 9, bm))), 128))
                  ], 8, fm), [
                    [We, A.meal]
                  ])
                ])
              ]),
              A.referenceConfirmed === !1 ? (s(), o("p", gm, [
                D[19] || (D[19] = P("这是历史记录，具体数据库样本尚未确认，不计入营养小计。", -1)),
                h(re)[A.foodId]?.source ? (s(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  onClick: (Y) => A.referenceConfirmed = !0
                }, "核对后使用此参考样本", 8, hm)) : (s(), o("button", {
                  key: 1,
                  type: "button",
                  class: "vb-text-button",
                  onClick: D[6] || (D[6] = (Y) => O.$emit("browse"))
                }, "查找具体食物"))
              ])) : $("", !0)
            ]))), 128))
          ])) : (s(), o("p", ym, "搜索食物或按分类选择，也可以拍照添加。")),
          (s(!0), o(F, null, H(h(Vn), (A) => (s(), o("details", {
            key: A.key,
            class: "vb-diary-food-group",
            onToggle: (ae) => v[A.key] = ae.target.open
          }, [
            e("summary", null, [
              L(G, {
                name: h(Ws)[A.key],
                size: 18
              }, null, 8, ["name"]),
              P(l(A.name), 1),
              e("small", null, l(A.items.length) + " 个条目", 1),
              L(G, {
                name: "chevron",
                size: 14
              })
            ]),
            v[A.key] ? (s(), o("div", wm, [
              (s(!0), o(F, null, H(A.items.slice(0, p[A.key] || 24), ([ae, Y]) => (s(), o("button", {
                key: ae,
                type: "button",
                onClick: (ge) => W(h(re)[ae])
              }, l(Y) + " ＋", 9, $m))), 128)),
              A.items.length > (p[A.key] || 24) ? (s(), o("button", {
                key: 0,
                type: "button",
                onClick: (ae) => p[A.key] = (p[A.key] || 24) + 24
              }, "再显示24项", 8, Cm)) : $("", !0)
            ])) : $("", !0)
          ], 40, km))), 128)),
          e("label", _m, [
            D[20] || (D[20] = P("补充备注 ", -1)),
            D[21] || (D[21] = e("span", null, "可选，不发送给 AI", -1)),
            le(e("textarea", {
              "onUpdate:modelValue": D[7] || (D[7] = (A) => x.value.notes = A),
              rows: "3",
              maxlength: "240",
              placeholder: "记录做法、口味或当天的感受…"
            }, null, 512), [
              [ke, x.value.notes]
            ])
          ]),
          e("details", Im, [
            D[22] || (D[22] = e("summary", null, "查看记录依据", -1)),
            D[23] || (D[23] = e("p", null, "保存所选样本或AI估算快照，未知值不补0。旧记录未保存快照时仍依据原目录计算。", -1)),
            (s(!0), o(F, null, H(I.value, (A) => (s(), o("p", {
              key: A.id
            }, [
              P(l(A.name) + "：" + l(A.nutritionSnapshot?.source?.name || h(jt)(A.nutritionSnapshot?.estimate?.model) || "原目录数据"), 1),
              A.nutritionSnapshot?.estimate ? (s(), o("span", Sm, " · " + l(A.nutritionSnapshot.estimate.assumption), 1)) : $("", !0)
            ]))), 128))
          ])
        ], 32)
      ])) : $("", !0)
    ]));
  }
}, xm = { class: "vb-food-card vb-glass" }, Em = ["aria-label"], Mm = { class: "vb-food-card-copy" }, Um = { class: "vb-small-label" }, Dm = { key: 0 }, jm = { key: 0 }, Nm = {
  key: 1,
  class: "vb-food-composition-note"
}, Rm = { class: "vb-food-card-bottom" }, Tm = ["aria-pressed"], Fs = {
  __name: "FoodCard",
  props: { food: Object, compared: Boolean },
  emits: ["detail", "compare"],
  setup(t) {
    const a = t;
    pe(() => a.food.key, (r) => {
      ot(r).catch(() => {
      });
    }, { immediate: !0 });
    const { photo: n, loading: i, failed: d } = ra(() => a.food);
    return (r, u) => (s(), o("article", xm, [
      e("button", {
        type: "button",
        class: "vb-food-card-open",
        "aria-label": "查看" + t.food.name + "详情",
        onClick: u[0] || (u[0] = (c) => r.$emit("detail", t.food.key))
      }, [
        L(da, {
          food: t.food,
          photo: h(n),
          loading: h(i),
          failed: h(d),
          class: "vb-food-card-image",
          label: !1
        }, null, 8, ["food", "photo", "loading", "failed"]),
        e("div", Mm, [
          e("span", Um, l(t.food.categoryName), 1),
          e("h3", null, l(h(In)(t.food)), 1),
          e("p", null, l(h(Sn)(t.food)), 1),
          t.food.source ? (s(), o("dl", Dm, [
            (s(!0), o(F, null, H(h(ht), (c) => (s(), o("div", {
              key: c.id
            }, [
              e("dt", null, l(c.id === "carbs" ? "碳水" : c.name), 1),
              e("dd", null, [
                P(l(h(Ct)(t.food.nutrients[c.id])), 1),
                t.food.nutrients[c.id] != null ? (s(), o("small", jm, l(c.unit), 1)) : $("", !0)
              ])
            ]))), 128))
          ])) : (s(), o("p", Nm, [
            u[3] || (u[3] = P("按实际配方记录份量", -1)),
            u[4] || (u[4] = e("br", null, null, -1)),
            P(l(h(Hs).estimates?.[t.food.key] ? "已保存AI单值估算 · 查看假设" : "营养数据暂缺 · 可记录份量"), 1)
          ]))
        ])
      ], 8, Em),
      e("div", Rm, [
        e("span", null, l(t.food.source ? "每 100 克可食部" : "按实际食用份量记录"), 1),
        t.food.source ? (s(), o("button", {
          key: 1,
          type: "button",
          "aria-pressed": t.compared,
          class: Se({ selected: t.compared }),
          onClick: u[2] || (u[2] = (c) => r.$emit("compare", t.food.key))
        }, [
          L(G, {
            name: t.compared ? "check" : "plus",
            size: 13
          }, null, 8, ["name"]),
          P(l(t.compared ? "已选对比" : "加入对比"), 1)
        ], 10, Tm)) : (s(), o("button", {
          key: 0,
          type: "button",
          onClick: u[1] || (u[1] = (c) => r.$emit("detail", t.food.key))
        }, "查看与记录 →"))
      ])
    ]));
  }
}, Pm = /* @__PURE__ */ JSON.parse(`[{"key":"01","category":"谷类","filename":"category-01.jpg","title":"Whole wheat grain flour being scooped.jpg","author":"Margaret Hoogstrate","sourceUrl":"https://commons.wikimedia.org/wiki/File:Whole_wheat_grain_flour_being_scooped.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"Whole wheat flour being scooped. Because the whole grain is used, darker colored flakes of bran are visible in the flour. Deutsch: Vollkornweizenmehl wird geschöpft. Da das ganze Korn verwendet wird, sind dunkler gefärbte Kleieschüppchen im Mehl sichtbar. Dieses Mehl wurde in einer Mühle in Schiedam in den Niederlanden gemahlen. Es werden keine Konservierungs- oder Zusatzstoffe verwendet. This flo","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Whole_wheat_grain_flour_being_scooped.jpg/960px-Whole_wheat_grain_flour_being_scooped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"02","category":"薯类","filename":"category-02.jpg","title":"Potato (3780830486).jpg","author":"ben dalton from leeds, uk","sourceUrl":"https://commons.wikimedia.org/wiki/File:Potato_(3780830486).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"these are all experiments with a curved paper background and white bin-liner to diffuse natural light from a window. more to come :) &lt;a href=\\"https://creativecommons.org/publicdomain/zero/1.0/\\" rel=\\"noreferrer nofollow\\"&gt;CC0&lt;/a&gt; To the extent possible under law, &lt;a href=\\"http://bendalton.noii.net/\\" rel=\\"noreferrer nofollow\\"&gt;Ben Dalton&lt;/a&gt; has waived all copyright and related or neighbouring rights to this photo. You can link back to this page if you would like to credit Ben for taking the photo, but you don't have to. However, if you would like to embed the copy of this photo that is hosted on Flickr in outside web sites, you must follow &lt;a href=\\"https://www.flickr.com/guidelines.gne\\"&gt;Flickr's hosting guidelines&lt;/a&gt;.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Potato_%283780830486%29.jpg/1280px-Potato_%283780830486%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"03","category":"豆类","filename":"category-03.jpg","title":"Cooked soybeans on plate.jpg","author":"rawpixel","sourceUrl":"https://commons.wikimedia.org/wiki/File:Cooked_soybeans_on_plate.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Cooked soybeans on plate","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cooked_soybeans_on_plate.jpg/960px-Cooked_soybeans_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"04","category":"蔬菜","filename":"category-04.jpg","title":"Basket with vegetables 2017 G1.jpg","author":"George Chernilevsky","sourceUrl":"https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Basket with vegetables. Cucumbers, vegetable marrows and bush pumpkins. Ukraine, Vinnytsia Oblast, Vinnytsia Raion.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Basket_with_vegetables_2017_G1.jpg/960px-Basket_with_vegetables_2017_G1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"05","category":"菌藻","filename":"category-05.jpg","title":"Lentinula edodes 20101113 a.jpg","author":"Batholith (talk)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lentinula_edodes_20101113_a.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Shiitake. Binomial name: Lentinula edodes","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lentinula_edodes_20101113_a.jpg/960px-Lentinula_edodes_20101113_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"06","category":"水果","filename":"category-06.jpg","title":"Assortment of fruit.jpg","author":"Daniel Sone (Photographer)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Assortment_of_fruit.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Title Assortment of Fruit Description An assortment of fruits, including, strawberries, blueberries, pineapple, raspberries, blackberries, grapes and cantaloupe. Topics/Categories Food and Drink Type Color, Photo Source National Cancer Institute","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Assortment_of_fruit.jpg/960px-Assortment_of_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"07","category":"坚果种子","filename":"category-07.jpg","title":"Mixed Nuts (Alabama Extension).jpg","author":"Alabama Extension","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"ACES | Janet Guynn","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mixed_Nuts_%28Alabama_Extension%29.jpg/960px-Mixed_Nuts_%28Alabama_Extension%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"08","category":"畜肉","filename":"category-08.jpg","title":"Raw beef steak, 2011.jpg","author":"Jellaluna","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_beef_steak,_2011.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Rohes Rindersteak.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Raw_beef_steak%2C_2011.jpg/960px-Raw_beef_steak%2C_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"09","category":"禽肉","filename":"category-09.jpg","title":"Raw chicken thighs.jpg","author":"gran","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"פרגיות עוף","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"10","category":"乳类","filename":"category-10.jpg","title":"Milk 2.jpg","author":"Daria-Yakovleva","sourceUrl":"https://commons.wikimedia.org/wiki/File:Milk_2.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"picture of milk in jug and glasses","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Milk_2.jpg/1280px-Milk_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"11","category":"蛋类","filename":"category-11.jpg","title":"6-Pack-Chicken-Eggs.jpg","author":"Evan-Amos","sourceUrl":"https://commons.wikimedia.org/wiki/File:6-Pack-Chicken-Eggs.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A six pack of organic chicken eggs, from a New York CSA. Included is a mix of white and brown eggs in a standard egg crate.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/960px-6-Pack-Chicken-Eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"12","category":"水产","filename":"category-12.jpg","title":"Raw salmon fillets.jpg","author":"FULVIO_TOGNON","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_salmon_fillets.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Raw salmon fillets","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Raw_salmon_fillets.jpg/1280px-Raw_salmon_fillets.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"13","category":"婴幼儿食品","filename":"category-13.jpg","title":"Starting solids - homemade baby food in a bowl.jpg","author":"MAKY.OREL","sourceUrl":"https://commons.wikimedia.org/wiki/File:Starting_solids_-_homemade_baby_food_in_a_bowl.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Homemade baby food, combination of potato puree mixed with mashed salmon and boiled soft pieces of vegetable (parsley) in a plastic bowl with a spoon","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Starting_solids_-_homemade_baby_food_in_a_bowl.jpg/960px-Starting_solids_-_homemade_baby_food_in_a_bowl.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"14","category":"小吃甜饼","filename":"category-14.jpg","title":"Koekjestrommel open.jpg","author":"Pudding4brains","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koekjestrommel_open.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Biscuits Location: Netherlands Keywords: --- nl: Koekjes in koekjestrommel Locatie: Nederland Trefwoorden:","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/8/8c/Koekjestrommel_open.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"},{"key":"15","category":"速食","filename":"category-15.jpg","title":"Lobster instant noodle.jpg","author":"Ruocaled","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lobster_instant_noodle.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"a bowl of instant noodles with lobster.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/960px-Lobster_instant_noodle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"16","category":"无酒精饮料","filename":"category-16.jpg","title":"Orange juice 1 edit1.jpg","author":"Agency of the United States Department of Agriculture Edited Version by: Arad","sourceUrl":"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A glass of Orange juice.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"17","category":"含酒精饮料","filename":"category-17.jpg","title":"Wine being poured into a glass.jpg","author":"Fabio Ingrosso","sourceUrl":"https://commons.wikimedia.org/wiki/File:Wine_being_poured_into_a_glass.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"A red wine being poured into a wine glass to serve","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"18","category":"糖蜂蜜蜜饯","filename":"category-18.jpg","title":"Dipper stick and honey in a jar.jpg","author":"Shixart1985","sourceUrl":"https://commons.wikimedia.org/wiki/File:Dipper_stick_and_honey_in_a_jar.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Dipper stick and honey in a jar","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dipper_stick_and_honey_in_a_jar.jpg/960px-Dipper_stick_and_honey_in_a_jar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"19","category":"油脂","filename":"category-19.jpg","title":"Bottle of olive oil.jpg","author":"margenauer from Pixabay","sourceUrl":"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"A glass bottle of olive oil","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Bottle_of_olive_oil.jpg/960px-Bottle_of_olive_oil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"20","category":"调味","filename":"category-20.jpg","title":"Spices (5466679811).jpg","author":"Jules Morgan from Montreal, Canada","sourceUrl":"https://commons.wikimedia.org/wiki/File:Spices_(5466679811).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"spices","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/e/ed/Spices_%285466679811%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"}]`), Om = { class: "vb-food-hub" }, Fm = { class: "vb-page-title" }, zm = ["aria-expanded"], Lm = { class: "vb-glass vb-food-search-hero" }, qm = { class: "vb-icon-badge" }, Bm = { class: "vb-food-search-input" }, Vm = {
  key: 1,
  class: "vb-food-suggestions"
}, Jm = ["onClick"], Gm = { class: "vb-recommended" }, Hm = ["onClick"], Wm = {
  key: 0,
  class: "vb-glass vb-food-ask"
}, Km = { class: "vb-section-heading" }, Ym = {
  key: 0,
  class: "vb-comparison-chips"
}, Xm = ["onClick"], Qm = { class: "vb-field" }, Zm = { class: "vb-ask-bottom" }, ep = ["disabled"], tp = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, np = {
  key: 2,
  class: "vb-ai-answer"
}, sp = {
  key: 0,
  class: "vb-data-note"
}, ap = { class: "vb-answer-foods" }, op = ["onClick"], lp = { class: "vb-data-note" }, ip = { class: "vb-data-note" }, rp = {
  key: 1,
  class: "vb-compare-bar"
}, up = ["onClick"], dp = {
  key: 2,
  class: "vb-data-note",
  role: "status"
}, cp = { class: "vb-food-results-grid" }, vp = { class: "vb-section-heading vb-category-heading" }, mp = { class: "vb-food-category-grid" }, pp = ["onClick"], fp = ["src", "alt"], bp = { class: "vb-food-results-top" }, gp = { class: "vb-food-filter" }, hp = { key: 0 }, yp = ["onClick"], kp = { key: 1 }, wp = ["value"], $p = { class: "vb-food-results-grid" }, Cp = {
  key: 0,
  class: "vb-glass vb-food-empty"
}, _p = {
  key: 1,
  class: "vb-food-pagination",
  "aria-label": "食物列表分页"
}, Ip = ["disabled"], Sp = ["disabled"], Ap = {
  key: 5,
  class: "vb-food-source-note vb-reference-samples"
}, xp = { class: "vb-reference-sample-list" }, Ep = ["onClick"], Mp = { key: 0 }, Up = { class: "vb-food-source-note" }, Dp = ["href"], jp = ["href"], Np = {
  __name: "FoodBrowserPage",
  emits: ["detail"],
  setup(t) {
    const a = E(""), n = E(""), i = E(""), d = E(""), r = E("relevance"), u = E(1), c = E(!1), m = E([]), v = E(""), p = E(!1), g = E(""), C = E(!1), f = E(null), y = E(""), b = Rn, k = new Set(Rn.map((se) => se.key)), w = new Set(Za.map((se) => se.key)), _ = K(() => n.value ? Tn(n.value).map((se) => se.food).filter((se) => w.has(se.key) && !k.has(se.key)) : []);
    function R(se, B = Pt.length) {
      return Tn(se).map((J) => J.food).filter((J) => k.has(J.key)).slice(0, B);
    }
    const x = K(() => a.value.trim() ? R(a.value, Pt.length).slice(0, 5) : []), I = (se) => b.filter((B) => B.category === se).length, U = Rn.length, j = [...new Map(["白菜", "西兰花", "西红柿", "胡萝卜", "苹果", "香蕉", "蓝莓", "米饭", "牛奶", "鸡蛋", "豆腐", "鸡胸肉"].map((se) => {
      const B = Tn(se).map((J) => J.food).filter((J) => k.has(J.key));
      return B.find((J) => J.source) || B[0];
    }).filter(Boolean).map((se) => [se.key, se])).values()], q = K(() => {
      let se = n.value ? R(n.value) : [...b].sort((B, J) => +!B.source - +!J.source);
      return i.value && (se = se.filter((B) => B.category === i.value)), se;
    }), de = K(() => [...new Set(q.value.map((se) => se.subcategory))]), ce = K(() => {
      let se = q.value.filter((B) => !d.value || B.subcategory === d.value);
      if (r.value !== "relevance") {
        const [B, J] = r.value.split(":");
        se = [...se].sort(($e, O) => {
          if (B === "name") return $e.name.localeCompare(O.name, "zh");
          const D = $e.nutrients[B], A = O.nutrients[B];
          return D == null || A == null ? +(D == null) - +(A == null) : (J === "asc" ? 1 : -1) * (D - A);
        });
      }
      return se;
    }), X = K(() => Math.max(1, Math.ceil(ce.value.length / 12))), W = K(() => ce.value.slice((u.value - 1) * 12, u.value * 12));
    pe([d, r], () => u.value = 1);
    function ne(se = a.value) {
      a.value = se.trim(), n.value = a.value, i.value = "", d.value = "", u.value = 1, c.value = !1;
    }
    function fe(se) {
      i.value = se, n.value = "", a.value = "", d.value = "", u.value = 1, r.value = "relevance";
    }
    function Ae() {
      i.value = "", n.value = "", a.value = "", d.value = "", u.value = 1;
    }
    function te(se) {
      v.value = "", m.value.includes(se) ? m.value = m.value.filter((B) => B !== se) : m.value.length < 2 ? m.value.push(se) : v.value = "每次选择两种食物进行比较。";
    }
    async function Ge() {
      if (!(C.value || !g.value.trim())) {
        C.value = !0, y.value = "", f.value = null;
        try {
          f.value = await _t("ask", { question: g.value.trim(), foodIds: m.value });
        } catch (se) {
          y.value = se.message;
        } finally {
          C.value = !1;
        }
      }
    }
    return (se, B) => (s(), o("div", Om, [
      e("div", Fm, [
        e("div", null, [
          B[14] || (B[14] = e("h1", null, "食物浏览与查询", -1)),
          e("p", null, l(h(U).toLocaleString()) + " 种食材和菜品，输入名称搜索，点开卡片查看营养成分。", 1)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet",
          "aria-expanded": p.value,
          onClick: B[0] || (B[0] = (J) => p.value = !p.value)
        }, [
          L(G, {
            name: "sparkles",
            size: 17
          }),
          B[15] || (B[15] = P("问 AI", -1))
        ], 8, zm)
      ]),
      e("section", Lm, [
        e("span", qm, [
          L(G, {
            name: "search",
            size: 23
          })
        ]),
        B[18] || (B[18] = e("div", null, [
          e("h2", null, "想查哪种食物？")
        ], -1)),
        e("form", {
          class: "vb-food-search-form",
          onSubmit: B[3] || (B[3] = ze((J) => ne(), ["prevent"]))
        }, [
          e("div", Bm, [
            L(G, {
              name: "search",
              size: 19
            }),
            le(e("input", {
              "onUpdate:modelValue": B[1] || (B[1] = (J) => a.value = J),
              type: "search",
              placeholder: "试试香蕉、西红柿、鸡胸肉…",
              "aria-label": "食物查询关键词",
              autocomplete: "off",
              onFocus: B[2] || (B[2] = (J) => c.value = !0)
            }, null, 544), [
              [ke, a.value]
            ]),
            a.value ? (s(), o("button", {
              key: 0,
              type: "button",
              class: "vb-icon-button",
              "aria-label": "清空食物查询",
              onClick: Ae
            }, [
              L(G, {
                name: "close",
                size: 15
              })
            ])) : $("", !0),
            c.value && x.value.length ? (s(), o("div", Vm, [
              (s(!0), o(F, null, H(x.value, (J) => (s(), o("button", {
                key: J.key,
                type: "button",
                onClick: ($e) => ne(J.name)
              }, [
                P(l(J.name), 1),
                e("small", null, l(J.state), 1)
              ], 8, Jm))), 128))
            ])) : $("", !0)
          ]),
          B[16] || (B[16] = e("button", {
            class: "vb-button vb-button-primary",
            type: "submit"
          }, "搜索", -1))
        ], 32),
        e("div", Gm, [
          B[17] || (B[17] = e("span", null, "推荐搜索", -1)),
          (s(), o(F, null, H(["香蕉", "白菜", "燕麦", "鸡胸肉", "鸡蛋"], (J) => e("button", {
            key: J,
            type: "button",
            onClick: ($e) => ne(J)
          }, l(J), 9, Hm)), 64))
        ])
      ]),
      p.value ? (s(), o("section", Wm, [
        e("div", Km, [
          B[19] || (B[19] = e("div", null, [
            e("span", { class: "vb-small-label" }, "食物成分"),
            e("h2", null, "食物营养问答")
          ], -1)),
          L(G, { name: "sparkles" })
        ]),
        B[23] || (B[23] = e("p", { class: "vb-data-note" }, "你的问题和相关食物信息会发送给维衡 AI，方便比较热量和营养成分。", -1)),
        m.value.length ? (s(), o("div", Ym, [
          (s(!0), o(F, null, H(m.value, (J) => (s(), o("button", {
            key: J,
            type: "button",
            onClick: ($e) => te(J)
          }, l(h(re)[J].name) + " ×", 9, Xm))), 128))
        ])) : $("", !0),
        e("form", {
          onSubmit: ze(Ge, ["prevent"])
        }, [
          e("label", Qm, [
            B[20] || (B[20] = P("你的问题", -1)),
            le(e("textarea", {
              "onUpdate:modelValue": B[4] || (B[4] = (J) => g.value = J),
              maxlength: "600",
              rows: "2",
              placeholder: "100 克香蕉大约有多少热量？或先选两种食物，问问蛋白质的区别。"
            }, null, 512), [
              [ke, g.value]
            ])
          ]),
          e("div", Zm, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: B[5] || (B[5] = (J) => g.value = m.value.length === 2 ? "这两种食物的蛋白质有什么区别？" : "100 克香蕉大约有多少热量？")
            }, "填入示例问题"),
            e("button", {
              type: "submit",
              class: "vb-button vb-button-primary",
              disabled: C.value || !g.value.trim()
            }, l(C.value ? "正在查询与分析…" : "发送问题"), 9, ep)
          ])
        ], 32),
        y.value ? (s(), o("p", tp, l(y.value), 1)) : $("", !0),
        f.value ? (s(), o("div", np, [
          B[21] || (B[21] = e("h3", null, "数据库数值", -1)),
          f.value.database.length ? $("", !0) : (s(), o("p", sp, "没找到匹配的食物，暂时无法显示营养值。")),
          e("div", ap, [
            (s(!0), o(F, null, H(f.value.database, (J) => (s(), o("button", {
              key: J.id,
              type: "button",
              onClick: ($e) => se.$emit("detail", J.id)
            }, [
              e("strong", null, l(J.name) + " →", 1),
              e("span", null, l(J.grams) + " 克可食部 · 热量 " + l(h(Ct)(J.portion.energy)) + l(J.portion.energy != null ? " kcal" : "") + " · 蛋白质 " + l(h(Ct)(J.portion.protein)) + l(J.portion.protein != null ? " g" : ""), 1),
              e("small", null, l(J.source?.name || "原有目录，暂无成分数据"), 1)
            ], 8, op))), 128))
          ]),
          B[22] || (B[22] = e("h3", null, "AI 解释", -1)),
          e("p", null, l(f.value.answer.summary), 1),
          e("p", null, l(f.value.answer.explanation), 1),
          e("p", lp, l(f.value.answer.limitations), 1),
          e("small", ip, l(h(jt)(f.value.model)) + " · " + l(new Date(f.value.generatedAt).toLocaleString()), 1)
        ])) : $("", !0)
      ])) : $("", !0),
      m.value.length ? (s(), o("div", rp, [
        e("span", null, "已选 " + l(m.value.length) + " 种食物", 1),
        (s(!0), o(F, null, H(m.value, (J) => (s(), o("button", {
          key: J,
          onClick: ($e) => te(J)
        }, l(h(re)[J].name) + " ×", 9, up))), 128)),
        e("button", {
          class: "vb-text-button",
          onClick: B[6] || (B[6] = (J) => {
            p.value = !0, g.value = "这两种食物的蛋白质有什么区别？";
          })
        }, "问 AI 比较 →")
      ])) : $("", !0),
      v.value ? (s(), o("p", dp, l(v.value), 1)) : $("", !0),
      !i.value && !n.value ? (s(), o(F, { key: 3 }, [
        B[25] || (B[25] = e("div", { class: "vb-section-heading" }, [
          e("div", null, [
            e("h2", null, "常见食物")
          ])
        ], -1)),
        e("div", cp, [
          (s(), o(F, null, H(j, (J) => L(Fs, {
            key: J.key,
            food: J,
            compared: m.value.includes(J.key),
            onDetail: B[7] || (B[7] = ($e) => se.$emit("detail", $e)),
            onCompare: te
          }, null, 8, ["food", "compared"])), 64))
        ]),
        e("div", vp, [
          e("div", null, [
            B[24] || (B[24] = e("h2", null, "按类别探索", -1)),
            e("p", null, l(h(b).length.toLocaleString()) + " 种食材和菜品，可按照片查找。", 1)
          ])
        ]),
        e("div", mp, [
          (s(!0), o(F, null, H(h(eo).filter((J) => I(J.id) > 0), (J) => (s(), o("button", {
            key: J.id,
            type: "button",
            class: "vb-food-category-card",
            onClick: ($e) => fe(J.id)
          }, [
            e("img", {
              src: J.image,
              alt: J.name + "分类示意图",
              loading: "lazy"
            }, null, 8, fp),
            e("span", null, [
              e("small", null, l(I(J.id).toLocaleString()) + " 种食物", 1),
              e("strong", null, l(J.name), 1),
              e("em", null, [
                P(l(J.description) + " ", 1),
                L(G, {
                  name: "arrow",
                  size: 16
                })
              ])
            ])
          ], 8, pp))), 128))
        ]),
        B[26] || (B[26] = e("p", { class: "vb-photo-library-note" }, "打开食物详情可查看营养成分、图片作者和使用许可。缺少的营养值显示为未知。", -1))
      ], 64)) : (s(), o(F, { key: 4 }, [
        e("div", bp, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: Ae
          }, [
            L(G, {
              name: "back",
              size: 15
            }),
            B[27] || (B[27] = P("分类总览", -1))
          ]),
          e("h2", null, l(i.value ? h($s)[i.value].name : "“" + n.value + "”的食物照片与营养资料"), 1),
          e("span", null, l(ce.value.length.toLocaleString()) + " 个结果 · 每 100 克可食部", 1)
        ]),
        e("div", gp, [
          de.value.length <= 10 ? (s(), o("div", hp, [
            e("button", {
              class: Se({ selected: !d.value }),
              onClick: B[8] || (B[8] = (J) => d.value = "")
            }, "全部", 2),
            (s(!0), o(F, null, H(de.value, (J) => (s(), o("button", {
              key: J,
              class: Se({ selected: d.value === J }),
              onClick: ($e) => d.value = J
            }, l(J), 11, yp))), 128))
          ])) : (s(), o("label", kp, [
            B[29] || (B[29] = P("筛选", -1)),
            le(e("select", {
              "onUpdate:modelValue": B[9] || (B[9] = (J) => d.value = J),
              "aria-label": "食物类型筛选"
            }, [
              B[28] || (B[28] = e("option", { value: "" }, "全部类型", -1)),
              (s(!0), o(F, null, H(de.value, (J) => (s(), o("option", {
                key: J,
                value: J
              }, l(J), 9, wp))), 128))
            ], 512), [
              [We, d.value]
            ])
          ])),
          e("label", null, [
            B[31] || (B[31] = P("排序", -1)),
            le(e("select", {
              "onUpdate:modelValue": B[10] || (B[10] = (J) => r.value = J),
              "aria-label": "食物营养指标排序"
            }, [...B[30] || (B[30] = [
              qa('<option value="relevance">默认顺序</option><option value="energy:asc">热量从低到高</option><option value="energy:desc">热量从高到低</option><option value="protein:desc">蛋白质从高到低</option><option value="fiber:desc">膳食纤维从高到低</option><option value="name:asc">名称</option>', 6)
            ])], 512), [
              [We, r.value]
            ])
          ])
        ]),
        e("div", $p, [
          (s(!0), o(F, null, H(W.value, (J) => (s(), be(Fs, {
            key: J.key,
            food: J,
            compared: m.value.includes(J.key),
            onDetail: B[11] || (B[11] = ($e) => se.$emit("detail", $e)),
            onCompare: te
          }, null, 8, ["food", "compared"]))), 128))
        ]),
        ce.value.length ? $("", !0) : (s(), o("div", Cp, [
          L(G, {
            name: "search",
            size: 34
          }),
          B[32] || (B[32] = e("h2", null, "没有找到匹配的食物", -1)),
          B[33] || (B[33] = e("p", null, "试试常见中文名、英文原名或类别名称。", -1)),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: Ae
          }, "返回食物总览")
        ])),
        X.value > 1 ? (s(), o("nav", _p, [
          e("button", {
            disabled: u.value === 1,
            onClick: B[12] || (B[12] = (J) => u.value--)
          }, "上一页", 8, Ip),
          e("span", null, "第 " + l(u.value) + " / " + l(X.value) + " 页", 1),
          e("button", {
            disabled: u.value === X.value,
            onClick: B[13] || (B[13] = (J) => u.value++)
          }, "下一页", 8, Sp)
        ])) : $("", !0)
      ], 64)),
      n.value && _.value.length ? (s(), o("details", Ap, [
        e("summary", null, "其他营养数据样本 · " + l(_.value.length.toLocaleString()) + " 条", 1),
        B[34] || (B[34] = e("p", null, "细分品种、品牌和加工状态的原始成分样本仍保留。请按你实际食用的食物选择；这些数据样本可能没有单独配图。", -1)),
        e("div", xp, [
          (s(!0), o(F, null, H(_.value.slice(0, 80), (J) => (s(), o("button", {
            key: J.key,
            type: "button",
            onClick: ($e) => se.$emit("detail", J.key)
          }, [
            e("strong", null, l(J.name), 1),
            e("span", null, l(J.source?.name || "食物记录目录") + " · 查看数据 →", 1)
          ], 8, Ep))), 128))
        ]),
        _.value.length > 80 ? (s(), o("p", Mp, "当前显示前80条，请增加名称或加工状态关键词缩小范围。")) : $("", !0)
      ])) : $("", !0),
      e("details", Up, [
        B[35] || (B[35] = e("summary", null, "数据口径与图片署名", -1)),
        B[36] || (B[36] = e("p", null, "营养数据来自 USDA SR28（2016 年 5 月修订，公有领域），展示的是对应品种、生熟和加工状态的数据库样本。原目录中没有准确对应的数据保持缺失，不能视为 0。旧记录需确认具体参考条目后参与营养计算。分类结构参考 HowToEat。食物卡片直接使用固定保存的真实照片，不在用户浏览时自动选择搜索引擎结果。照片与名称关联依据来自具体图片说明、百科食物条目或逐项绑定；作者、来源和许可保留在详情中。食材参考照片不证明营养样本具体品牌或品种；扩展样本保留完整英文描述，中文为食材类别提示；校园混合菜尚无配方时保持营养未知。", -1)),
        B[37] || (B[37] = e("p", null, "碳水采用差减法，含膳食纤维；维 A 为 μg RAE，叶酸为 μg DFE。配方、产地和做法会造成差异。婴幼儿食品类仅为成分查询，不提供婴幼儿膳食推荐。", -1)),
        B[38] || (B[38] = e("p", null, "每项食物照片的作者、原图链接和许可均在食物详情中显示。", -1)),
        B[39] || (B[39] = e("p", null, "分类总览图片：", -1)),
        e("ul", null, [
          (s(!0), o(F, null, H(h(Pm), (J) => (s(), o("li", {
            key: J.key
          }, [
            P(l(h($s)[J.key]?.name) + "：", 1),
            e("a", {
              href: J.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, l(J.title), 9, Dp),
            P(" · " + l(J.author) + " · ", 1),
            e("a", {
              href: J.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, l(J.license), 9, jp),
            P(" · " + l(J.modifications), 1)
          ]))), 128))
        ])
      ])
    ]));
  }
}, Rp = ["aria-expanded"], Tp = {
  key: 0,
  class: "flow-state",
  role: "status"
}, Pp = {
  key: 0,
  class: "vb-loading-ring"
}, Op = {
  key: 0,
  class: "flow-body"
}, Fp = {
  class: "flow-mark",
  "aria-hidden": "true"
}, zp = { key: 0 }, Lp = { key: 1 }, qp = { key: 0 }, Bp = {
  key: 1,
  class: "flow-version"
}, Vp = {
  __name: "DecisionTrace",
  props: {
    title: { type: String, default: "AI 决策过程" },
    steps: { type: Array, required: !0 },
    hideStatus: Boolean,
    busy: Boolean,
    blocked: Boolean,
    edited: Boolean,
    warning: Boolean,
    version: String
  },
  setup(t) {
    const a = t, n = E(!1);
    pe(() => a.busy, (r) => {
      r && (n.value = !1);
    });
    const i = K(() => a.busy ? "进行中" : a.blocked ? "未完成" : a.edited ? "原方案" : a.warning ? "需核对" : "已完成"), d = (r) => r.failed || r.resultSummary?.startsWith("未通过");
    return (r, u) => (s(), o("section", {
      class: Se(["decision-flow", { "needs-attention": t.blocked || t.warning }])
    }, [
      e("button", {
        type: "button",
        class: "flow-toggle",
        "aria-expanded": n.value,
        onClick: u[0] || (u[0] = (c) => n.value = !n.value)
      }, [
        L(G, {
          name: "list",
          size: 17
        }),
        e("strong", null, l(t.title), 1),
        t.hideStatus ? $("", !0) : (s(), o("span", Tp, [
          t.busy ? (s(), o("span", Pp)) : $("", !0),
          P(l(i.value), 1),
          t.steps.length ? (s(), o(F, { key: 1 }, [
            P(" · " + l(t.steps.length) + " 步", 1)
          ], 64)) : $("", !0)
        ])),
        L(G, {
          name: "chevron",
          size: 15
        })
      ], 8, Rp),
      n.value ? (s(), o("div", Op, [
        e("ol", null, [
          (s(!0), o(F, null, H(t.steps, (c, m) => (s(), o("li", {
            key: m,
            class: Se({ "is-failed": d(c) })
          }, [
            e("span", Fp, l(m + 1), 1),
            e("div", null, [
              e("strong", null, l(c.label), 1),
              c.resultSummary ? (s(), o("p", zp, l(c.resultSummary), 1)) : $("", !0),
              c.tool ? (s(), o("code", Lp, [
                P(l(c.tool), 1),
                c.inputSummary ? (s(), o(F, { key: 0 }, [
                  P(" · " + l(c.inputSummary), 1)
                ], 64)) : $("", !0)
              ])) : $("", !0)
            ])
          ], 2))), 128))
        ]),
        t.busy ? (s(), o("p", qp, "等待下一步结果…")) : $("", !0),
        Ba(r.$slots, "default", {}, void 0, !0),
        t.version ? (s(), o("p", Bp, l(t.version), 1)) : $("", !0)
      ])) : $("", !0)
    ], 2));
  }
}, $a = /* @__PURE__ */ Pe(Vp, [["__scopeId", "data-v-3c6126d3"]]), Jp = [
  ["花生", "peanut", "peanuts", "groundnut"],
  ["奶", "牛奶", "乳", "乳制品", "奶制品", "dairy", "milk", "cheese", "yogurt", "yoghurt", "cream", "butter"],
  ["蛋", "鸡蛋", "egg", "eggs"],
  ["海鲜", "seafood", "鱼虾蟹贝", "鱼", "虾", "蟹", "贝", "fish", "shrimp", "prawn", "crab", "clam", "oyster", "salmon", "tuna", "cod", "squid", "mussel"],
  ["肉类", "肉", "牛肉", "猪肉", "鸡肉", "羊肉", "禽", "beef", "pork", "chicken", "lamb", "turkey", "duck", "meat"],
  ["香菜", "coriander", "cilantro"],
  ["大豆", "豆制品", "soy", "tofu"],
  ["小麦", "wheat"],
  ["坚果", "nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"]
], qn = (t, a = 300) => typeof t == "string" ? t.trim().slice(0, a) : "";
function $n(t = {}) {
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("就餐条件格式不正确。");
  const a = t.budget === null || t.budget === void 0 || t.budget === "" ? null : Number(t.budget);
  if (a !== null && (!Number.isFinite(a) || a <= 0 || a > 1e3)) throw new Error("预算需为0以上、1000元以内。");
  const n = (Array.isArray(t.avoids) ? t.avoids.join("、") : qn(t.avoids)).split(/[,，、;；\n]+/).map((r) => r.trim().replace(/^(不吃|不要|回避|避免|忌口[:：]?)/, "").trim()).filter(Boolean);
  if (n.length > 12 || n.some((r) => r.length > 30)) throw new Error("回避项最多12项，每项不超过30字。");
  const i = t.availableFoods ?? [];
  if (!Array.isArray(i) || i.length > 12) throw new Error("可选食物最多12项。");
  const d = i.map((r) => {
    const u = re[r?.foodId], c = Number(r?.grams), m = r?.price === null || r?.price === void 0 || r?.price === "" ? null : Number(r.price);
    if (!u || !Number.isFinite(c) || c < 0.1 || c > 5e3 || m !== null && (!Number.isFinite(m) || m < 0 || m > 1e3)) throw new Error("请核对可选食物、份量和价格。");
    return { foodId: u.key, name: u.name, grams: c, price: m };
  });
  if (new Set(d.map((r) => r.foodId)).size !== d.length) throw new Error("可选食物不能重复，请修改已有条目的份量。");
  return { budget: a, avoids: [...new Set(n)], preferences: qn(t.preferences, 200), exercise: qn(t.exercise, 200), availableFoods: d, onlyAvailable: d.length > 0 && t.onlyAvailable !== !1 };
}
function Ca(t, a = []) {
  const n = [t?.name, t?.source?.description, ...t?.aliases || []].join(" ").toLowerCase(), i = rt(n);
  return a.filter((d) => {
    const r = /* @__PURE__ */ new Set([d]);
    for (const u of Jp) if (u.some((c) => rt(c) === rt(d))) for (const c of u) r.add(c);
    return [...r].some((u) => /^[a-z ]+$/i.test(u) ? new RegExp("\\b" + u.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b", "i").test(n) : i.includes(rt(u)));
  });
}
function tn(t, a) {
  return !!t && !["13", "17"].includes(t.category) && !Ca(t, a.avoids).length && (!a.onlyAvailable || a.availableFoods.some((n) => n.foodId === t.key));
}
function zs(t, a) {
  const n = t.map((r) => {
    const u = a.availableFoods.find((m) => m.foodId === r.foodId), c = u?.price != null ? Math.round(u.price * r.grams / u.grams * 100) / 100 : null;
    return { foodId: r.foodId, cost: c, priceBasis: u?.price != null ? { price: u.price, grams: u.grams } : null };
  }), i = n.every((r) => r.cost !== null), d = Math.round(n.reduce((r, u) => r + (u.cost ?? 0), 0) * 100) / 100;
  return { currency: "CNY", budget: a.budget, complete: i, knownSubtotal: d, total: i ? d : null, status: i ? a.budget === null ? "no_budget" : d > a.budget ? "over_budget" : "within_budget" : "unknown", breakdown: n, basis: "按用户录入的份量价格等比例估算；不是食堂报价或实际结算价", availability: a.onlyAvailable ? "仅使用本次用户提供的食物，售卖及配料仍需核对" : "未提供完整食堂菜单，不保证食堂有售" };
}
function Gp(t, a) {
  const n = /* @__PURE__ */ new Map(), i = Date.parse(a);
  for (const d of t || []) {
    const r = (i - Date.parse(d.date)) / 864e5;
    if (r >= 1 && r <= 28)
      for (const u of ut(d)) {
        if (!re[u.foodId] || !u.referenceConfirmed) continue;
        const c = n.get(u.foodId) || /* @__PURE__ */ new Set();
        c.add(d.date), n.set(u.foodId, c);
      }
  }
  return [...n].map(([d, r]) => ({ id: d, days: r.size })).sort((d, r) => r.days - d.days);
}
function Hp(t, a, n, i) {
  const [d, r, u] = i;
  let c;
  for (const m of t) {
    const { energy: v, protein: p } = re[m.foodId].nutrients;
    if (!(v > 0) || p < 0) continue;
    const g = a - v * m.grams / 100, C = n - p * m.grams / 100, f = Math.max(1, Math.ceil(Math.max((d - g) * 1e3 / v, p ? (u - C) * 1e3 / p : 0) - 1e-8)), y = Math.min(Math.floor((r - g) * 1e3 / v + 1e-8), Math.floor(m.grams * 10));
    if (f > y) continue;
    const b = d ? Math.round(((d + r) / 2 - g) * 1e3 / v) : y, k = [Math.round(m.grams * 7.5), Math.round(m.grams * 5), Math.min(y, Math.max(f, b))];
    for (const [w, _] of k.entries()) {
      if (_ < f || _ > y || _ >= m.grams * 10) continue;
      const R = g + v * _ / 1e3, x = C + p * _ / 1e3;
      if (R < d - 1e-9 || R > r + 1e-9 || x < u - 1e-9) continue;
      const I = _ / (10 * m.grams);
      (!c || w < c.priority || w === c.priority && I > c.fraction) && (c = { priority: w, fraction: I, item: m, grams: _ / 10, energy: R, protein: x });
      break;
    }
  }
  return c;
}
function Xn(t, a = {}, n = {}, i = [], { adjust: d = !1 } = {}) {
  const r = $n(t), { budget: u, availableFoods: c } = r, m = ["minEnergy", "maxEnergy", "protein"].map((w) => Number(a[w] || 0)), [v, p, g] = m;
  if (m.some((w) => !Number.isFinite(w) || w < 0) || p && v > p)
    throw Error("请核对能量范围和蛋白质下限。");
  const C = new Map(i.map((w) => [w.id, w.days])), f = c.filter((w) => tn(re[w.foodId], r)), y = { excluded: c.length - f.length, checked: 0, unknown: 0, over: 0, outside: 0, feasible: 0 }, b = [];
  let k = 1 / 0;
  for (let w = 1; w < 1 << f.length; w++) {
    let _ = f.filter((ce, X) => w & 1 << X);
    if (_.length > 8) continue;
    y.checked++;
    const R = (ce) => _.reduce((X, W) => {
      const ne = re[W.foodId].nutrients?.[ce];
      return X === null || !Number.isFinite(ne) ? null : X + ne * W.grams / 100;
    }, 0);
    let x = R("energy"), I = R("protein");
    const U = _.some((ce) => ce.price === null) ? null : _.reduce((ce, X) => ce + Math.round(X.price * 100), 0) / 100;
    if (u !== null && U === null || x === null || I === null) {
      y.unknown++;
      continue;
    }
    if (d && p && x > p && I >= g) {
      const ce = Hp(_, x, I, m);
      ce && (_ = _.map((X) => X === ce.item ? { ...X, grams: ce.grams } : X), x = ce.energy, I = ce.protein);
    }
    if (x < v - 1e-9 || p && x > p + 1e-9 || I < g - 1e-9) {
      y.outside++;
      continue;
    }
    if (U !== null && (k = Math.min(k, U)), u !== null && U > u) {
      y.over++;
      continue;
    }
    const j = new Set(_.map((ce) => re[ce.foodId].group)).size, q = _.reduce((ce, X) => ce + (n[X.foodId] === 1 ? 2 : n[X.foodId] === -1 ? -4 : 0) - Math.min(1, (C.get(X.foodId) || 0) / 7), 0), de = j * 2 - _.length * 0.8 + q - (p && v ? Math.abs(x - (v + p) / 2) / p : 0);
    y.feasible++, b.push({ items: _, price: U, energy: x, protein: I, score: de }), b.sort((ce, X) => X.score - ce.score || (ce.price ?? 1 / 0) - (X.price ?? 1 / 0)), b.length > 3 && b.pop();
  }
  return { stats: y, best: b, lowest: Number.isFinite(k) ? k : null };
}
async function Wp(t, a, n) {
  const i = crypto.randomUUID(), d = await fetch("/mcp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: i, method: t, params: a }), signal: AbortSignal.any([n, AbortSignal.timeout(8e3)]) });
  if (!d.ok) throw Error("服务不可用");
  const r = await d.json();
  if (r.id !== i || r.error || !r.result) throw Error("工具响应异常");
  if (r.result.isError) throw Error(r.result.content?.[0]?.text || "计算失败");
  return r.result;
}
async function Kp({ raw: t, targets: a, votes: n, history: i, missing: d, signal: r, log: u, request: c = Wp }) {
  const m = t.availableFoods.filter((y) => !d.includes(y.foodId)), v = { ...t, availableFoods: m };
  let p = Xn(v, a, n, i);
  u("重新筛选 · 去掉 " + (t.availableFoods.length - m.length) + " 项售罄食物，排除 " + p.stats.excluded + " 项限制食物，找到 " + p.stats.feasible + " 组", { label: "筛选可用食物" }), !p.best.length && Number(a.maxEnergy) > 0 && p.stats.outside && (p = Xn(v, a, n, i, { adjust: !0 }), u("按能量和蛋白质调整单项份量，整份计价 · 找到 " + p.stats.feasible + " 组", { label: "调整份量" }));
  const g = p.best;
  if (!g.length)
    throw p.stats.unknown && u("部分组合缺少价格或营养资料，未纳入。", { label: "核对数据" }), p.stats.over ? Error("最低需 " + p.lowest.toFixed(2) + " 元，超出预算 " + (p.lowest - Number(t.budget)).toFixed(2) + " 元。原有约束已保留。") : m.length ? Error("请补充可购买的备选食物，原有约束已保留。") : Error("备选已售罄，请添加其他食物。原有约束已保留。");
  const C = await c("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "weiheng-plan", version: "1" } }, r);
  u("连接 " + C.serverInfo.name + " · " + C.protocolVersion, { label: "连接 MCP 服务", tool: "initialize" });
  const f = await c("tools/list", {}, r);
  if (!f.tools.some((y) => y.name === "calculate_nutrition")) throw Error("营养计算工具不可用");
  u("发现 " + f.tools.length + " 个只读工具，选用 calculate_nutrition", { label: "查找营养工具", tool: "tools/list" });
  for (const [y, b] of g.entries()) {
    r.throwIfAborted();
    const k = b.items.map(({ foodId: _, grams: R }) => ({ foodId: _, grams: R }));
    u("第 " + (y + 1) + " 轮 · " + b.items.map((_) => _.name + " " + _.grams + "g").join("、"), { label: "准备候选方案" });
    const w = Date.now();
    try {
      const _ = await c("tools/call", { name: "calculate_nutrition", arguments: { items: k } }, r), { items: R, totals: x, dataVersion: I } = JSON.parse(_.content[0].text);
      if (!Array.isArray(R) || R.length !== k.length || !k.every((U) => R.some((j) => U.foodId === j.foodId && U.grams === j.grams))) throw Error("样本或重量不一致");
      for (const U of ["energy", "protein"]) {
        const j = x[U];
        if (j.complete !== !0 || !Number.isFinite(j.value) || Math.abs(j.value - b[U]) > 1e-5) throw Error("营养数据不一致或不完整");
      }
      return u(x.energy.value.toFixed(2) + " kcal · 蛋白质 " + x.protein.value.toFixed(2) + " g · " + I + " · " + (Date.now() - w) + " ms", { label: "核对营养结果", tool: "tools/call", inputSummary: "calculate_nutrition · " + k.map((U) => U.foodId + " " + U.grams + " g").join("、") }), b;
    } catch (_) {
      r.throwIfAborted(), u("未通过 · " + _.message + " · " + (Date.now() - w) + " ms", { label: "复核未通过", tool: "tools/call", inputSummary: "calculate_nutrition · " + k.map((R) => R.foodId + " " + R.grams + " g").join("、"), failed: !0 });
    }
  }
  throw Error("候选均未通过工具校验，请检查服务或更换备选。");
}
const Yp = { class: "meal-search" }, Xp = ["open"], Qp = ["disabled"], Zp = ["onUpdate:modelValue", "disabled"], ef = {
  key: 0,
  role: "alert"
}, tf = {
  key: 0,
  role: "status"
}, nf = { key: 1 }, sf = { key: 2 }, af = ["value"], of = ["disabled"], lf = {
  key: 3,
  role: "alert"
}, rf = { class: "row" }, uf = ["disabled", "onClick"], df = {
  key: 5,
  role: "status"
}, cf = { class: "vb-campus-candidates" }, vf = ["checked", "disabled"], mf = { key: 0 }, pf = ["aria-pressed", "disabled", "onClick"], ff = ["disabled"], bf = {
  key: 0,
  role: "alert"
}, gf = {
  __name: "MealAlternatives",
  props: { conditions: Object, date: String, meal: String, records: Array, busy: Boolean, plan: Array },
  emits: ["confirm", "memory", "choose"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = "weiheng.meal-feedback.v1", r = we(), u = E(""), c = E(!1), m = E({}), v = E(!1), p = E(!1), g = Dt({ minEnergy: "", maxEnergy: "", protein: "" });
    try {
      const X = JSON.parse(Ve.getItem(d) || "{}");
      c.value = X.enabled === !0, m.value = Object.fromEntries(Object.entries(X.votes || {}).filter(([W, ne]) => re[W]?.name && [1, -1].includes(ne)));
    } catch {
      u.value = "无法读取本机偏好。";
    }
    const C = K(() => c.value ? Gp(n.records, n.date) : []), f = K(() => {
      if (!c.value) return "";
      const X = (ne) => Object.keys(m.value).filter((fe) => m.value[fe] === ne).map((fe) => re[fe].name).slice(-3).join("、"), W = C.value.filter((ne) => ne.days >= 2 && !m.value[ne.id]).slice(0, 3).map((ne) => re[ne.id].name).join("、");
      return [X(1) && "偏好" + X(1), X(-1) && "少推荐" + X(-1), W && "近期常吃，尽量轮换" + W].filter(Boolean).join("。");
    });
    pe(f, (X) => i("memory", X), { immediate: !0 });
    function y(X, W) {
      if (r === we())
        try {
          W || Object.keys(X).length ? Ve.setItem(d, JSON.stringify({ enabled: W, votes: X })) : Ve.removeItem(d), m.value = X, c.value = W, u.value = "";
        } catch {
          u.value = "偏好保存失败，请检查浏览器存储。";
        }
    }
    function b(X, W) {
      const ne = { ...m.value };
      ne[X] === W ? delete ne[X] : ne[X] = W, y(ne, !0);
    }
    const k = K(() => {
      try {
        return Xn(n.conditions, g, c.value ? m.value : {}, C.value);
      } catch (X) {
        return { error: X.message };
      }
    }), w = K(() => [...new Set([...n.plan || [], ...n.conditions.availableFoods].map((X) => X.foodId).concat(Object.keys(m.value)))].filter((X) => re[X])), _ = E([]), R = E(null), x = E([]), I = E(!1);
    let U;
    function j() {
      U?.abort(), U = null, I.value = !1, R.value = null, x.value = [];
    }
    pe([k, _, () => n.date, () => n.meal], j, { deep: !0, flush: "sync" }), Ne(j);
    async function q() {
      j();
      const X = new AbortController();
      U = X, I.value = !0;
      try {
        const W = await Kp({
          raw: n.conditions,
          targets: g,
          votes: c.value ? m.value : {},
          history: C.value,
          missing: _.value,
          signal: X.signal,
          log: (ne, fe) => {
            U === X && x.value.push({ ...fe, resultSummary: ne });
          }
        });
        U === X && (R.value = W);
      } catch (W) {
        U === X && x.value.push({ label: "规划中止", resultSummary: W.message, failed: !0 });
      } finally {
        U === X && (I.value = !1);
      }
    }
    let de;
    pe([k, () => n.date, () => n.meal], () => {
      de = crypto.randomUUID(), p.value = !1;
    }, { immediate: !0 });
    function ce(X) {
      if (n.busy || v.value || p.value || we() !== r || X !== R.value && !k.value.best?.includes(X)) return;
      v.value = !0;
      const W = de;
      i("confirm", { confirmationId: W, items: X.items, date: n.date, meal: n.meal, onResult: (ne) => {
        v.value = !1, de === W && (p.value = ne.ok, u.value = ne.ok ? "" : ne.error || "未加入草稿，请重试。");
      } });
    }
    return (X, W) => (s(), o("section", Yp, [
      e("details", {
        class: "vb-campus-candidates",
        open: t.conditions.availableFoods.length > 0
      }, [
        W[7] || (W[7] = e("summary", null, "本地组合比选 · 不消耗积分", -1)),
        W[8] || (W[8] = e("p", null, "每组最多 8 项，按预算、忌口和营养条件筛选。", -1)),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: t.busy,
          onClick: W[0] || (W[0] = (ne) => i("choose"))
        }, "＋ 添加食物与价格", 8, Qp),
        e("div", {
          class: "limits",
          onKeydown: W[1] || (W[1] = It(ze(() => {
          }, ["prevent"]), ["enter"]))
        }, [
          (s(), o(F, null, H([["minEnergy", "最低能量 kcal"], ["maxEnergy", "最高能量 kcal"], ["protein", "最低蛋白质 g"]], ([ne, fe]) => e("label", { key: ne }, [
            P(l(fe) + " ", 1),
            le(e("input", {
              "onUpdate:modelValue": (Ae) => g[ne] = Ae,
              type: "number",
              step: "any",
              min: "0",
              placeholder: "不限",
              disabled: t.busy || v.value
            }, null, 8, Zp), [
              [ke, g[ne]]
            ])
          ])), 64))
        ], 32),
        k.value.error ? (s(), o("p", ef, l(k.value.error), 1)) : t.conditions.availableFoods.length ? (s(), o(F, { key: 1 }, [
          _.value.length ? $("", !0) : (s(), o("p", tf, "排除 " + l(k.value.stats.excluded) + " 项回避或不适用食物 · 检查 " + l(k.value.stats.checked) + " 组 · 符合 " + l(k.value.stats.feasible) + " 组", 1)),
          !_.value.length && k.value.stats.unknown ? (s(), o("p", nf, l(k.value.stats.unknown) + " 组缺少必要价格或营养值，未参与排名。", 1)) : $("", !0),
          !_.value.length && !x.value.length && !k.value.best.length ? (s(), o("p", sf, l(k.value.stats.over ? "符合营养条件的已标价组合最低 " + k.value.lowest.toFixed(2) + " 元，超过预算。请补充更便宜的备选。" : "没有可核实的组合，请补充备选食物或核对目标。"), 1)) : $("", !0),
          e("details", null, [
            W[5] || (W[5] = e("summary", null, "自动调量、售罄替换与 MCP 复核", -1)),
            W[6] || (W[6] = e("p", null, "勾选售罄项，必要时调整单项份量，仍按整份计价。", -1)),
            (s(!0), o(F, null, H(t.conditions.availableFoods, (ne) => (s(), o("label", {
              key: ne.foodId,
              class: "row"
            }, [
              le(e("input", {
                type: "checkbox",
                "onUpdate:modelValue": W[2] || (W[2] = (fe) => _.value = fe),
                value: ne.foodId
              }, null, 8, af), [
                [gt, _.value]
              ]),
              P(l(ne.name) + " 已售罄", 1)
            ]))), 128)),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: I.value || t.busy || v.value,
              onClick: q
            }, l(I.value ? "正在复核…" : "重新规划并复核"), 9, of)
          ]),
          x.value.length && !I.value && !R.value ? (s(), o("p", lf, l(x.value[x.value.length - 1].resultSummary), 1)) : $("", !0),
          I.value || x.value.length ? (s(), be($a, {
            key: 4,
            title: "规划与复核过程",
            steps: x.value,
            busy: I.value,
            blocked: !I.value && !R.value
          }, null, 8, ["steps", "busy", "blocked"])) : $("", !0),
          (s(!0), o(F, null, H(R.value ? [R.value] : _.value.length || x.value.length ? [] : k.value.best, (ne, fe) => (s(), o("article", { key: fe }, [
            e("strong", null, l(R.value ? "MCP 已复核" : fe ? "备选 " + fe : "首选") + " · " + l(ne.price === null ? "价格待核对" : ne.price.toFixed(2) + " 元"), 1),
            e("p", null, l(ne.items.map((Ae) => Ae.name + " " + Ae.grams + " g").join("、")), 1),
            e("div", rf, [
              e("span", null, l(ne.energy.toFixed(1)) + " kcal · 蛋白质 " + l(ne.protein.toFixed(1)) + " g", 1),
              e("button", {
                type: "button",
                class: "vb-text-button",
                disabled: t.busy || v.value || p.value,
                onClick: (Ae) => ce(ne)
              }, "确认加入饮食草稿", 8, uf)
            ])
          ]))), 128)),
          p.value ? (s(), o("p", df, "已加入本餐草稿，请到饮食记录核对。")) : $("", !0)
        ], 64)) : $("", !0)
      ], 8, Xp),
      e("details", cf, [
        e("summary", null, "饮食偏好记忆 · " + l(c.value ? "已开启" : "未开启"), 1),
        e("label", null, [
          e("input", {
            type: "checkbox",
            checked: c.value,
            disabled: t.busy,
            onChange: W[3] || (W[3] = (ne) => y(m.value, ne.target.checked))
          }, null, 40, vf),
          W[9] || (W[9] = P(" 使用所选日期前 28 天的记录与反馈", -1))
        ]),
        W[10] || (W[10] = e("p", null, "反馈按账号保存在本机。开启后影响本地排序，点击生成时只附加以下偏好摘要。关闭后暂停使用。", -1)),
        c.value ? (s(), o("p", mf, l(f.value || "还没有重复记录或偏好反馈。可给备选食物和 AI 方案中的食物打标。"), 1)) : $("", !0),
        c.value ? (s(!0), o(F, { key: 1 }, H(w.value, (ne) => (s(), o("div", {
          key: ne,
          class: "row"
        }, [
          e("span", null, l(h(re)[ne].name), 1),
          (s(), o(F, null, H([[1, "喜欢"], [-1, "少推荐"]], ([fe, Ae]) => e("button", {
            key: fe,
            type: "button",
            "aria-pressed": m.value[ne] === fe,
            class: "vb-text-button",
            disabled: t.busy,
            onClick: (te) => b(ne, fe)
          }, l(Ae), 9, pf)), 64))
        ]))), 128)) : $("", !0),
        Object.keys(m.value).length ? (s(), o("button", {
          key: 2,
          type: "button",
          class: "vb-text-button",
          disabled: t.busy,
          onClick: W[4] || (W[4] = (ne) => y({}, !1))
        }, "清除反馈并关闭", 8, ff)) : $("", !0)
      ]),
      u.value ? (s(), o("p", bf, l(u.value), 1)) : $("", !0)
    ]));
  }
}, hf = /* @__PURE__ */ Pe(gf, [["__scopeId", "data-v-1f6c5fc4"]]), yf = [
  ["energy", "能量", "kcal"],
  ["protein", "蛋白质", "g"],
  ["carbs", "碳水", "g"],
  ["fat", "脂肪", "g"],
  ["fiber", "膳食纤维", "g"]
];
function kf(t, a, n, i = "") {
  const d = re[t[a]?.foodId], r = new Set(t.map((p) => p.foodId)), u = rt(i), c = n.onlyAvailable ? n.availableFoods.map((p) => re[p.foodId]) : Pt, m = (p) => p.nutrients?.energy, v = (p) => Math.abs(m(p) - m(d));
  return c.filter((p) => p?.source?.id && !r.has(p.key) && (!u || [p.name, ...p.aliases || []].some((g) => rt(g).includes(u))) && tn(p, n)).sort((p, g) => +(g.category === d.category) - +(p.category === d.category) || +(g.group === d.group) - +(p.group === d.group) || (Number.isFinite(v(p)) ? v(p) : 1 / 0) - (Number.isFinite(v(g)) ? v(g) : 1 / 0));
}
function wf(t, a, n, i, d = !1) {
  const r = t[a], u = re[r?.foodId], c = re[n], m = (C) => Number.isFinite(C) && C >= 0.1 && C <= 5e3;
  if (!u || !c?.source?.id || t.some((C) => C.foodId === n || !m(C.grams)) || !tn(c, i)) return null;
  let v = r.grams;
  if (d && (!(u.nutrients.energy > 0 && c.nutrients.energy > 0) || (v = Math.round(v * u.nutrients.energy / c.nutrients.energy * 10) / 10, !m(v))))
    return null;
  const p = yf.map(([C, f, y]) => {
    const b = (_, R) => Number.isFinite(_.nutrients[C]) ? _.nutrients[C] * R / 100 : null, k = b(u, r.grams), w = b(c, v);
    return { key: C, label: f, unit: y, before: k, after: w, delta: k === null || w === null ? null : w - k };
  }), g = t.map((C, f) => f === a ? { foodId: n, grams: v } : C);
  return { foodId: n, grams: v, rows: p, before: zs(t, i), after: zs(g, i) };
}
const $f = {
  class: "swap",
  "aria-label": "换菜试算"
}, Cf = { class: "line" }, _f = { key: 0 }, If = { key: 1 }, Sf = { key: 2 }, Af = { value: "" }, xf = ["value"], Ef = ["value"], Mf = { key: 3 }, Uf = { key: 4 }, Df = { key: 5 }, jf = { class: "modes" }, Nf = ["aria-pressed", "onClick"], Rf = { "aria-live": "polite" }, Tf = { key: 0 }, Pf = { key: 1 }, Of = { key: 0 }, Ff = { key: 1 }, zf = ["disabled"], Lf = {
  key: 3,
  role: "status"
}, qf = { key: 1 }, Bf = {
  key: 7,
  role: "alert"
}, Vf = {
  __name: "MealSwap",
  props: { items: Array, index: { type: Number, default: 0 }, conditions: Object, disabled: Boolean },
  emits: ["apply", "close"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = !n.items, r = E(150), u = K(() => n.items || [{ foodId: "rice", grams: r.value }]), c = K(() => re[u.value[n.index].foodId]), m = K(() => {
      try {
        return $n(d ? { ...n.conditions, onlyAvailable: !1 } : n.conditions);
      } catch {
        return null;
      }
    }), v = E(""), p = E(!1), g = E(d ? "brown-rice" : ""), C = E(!1), f = E(""), y = K(() => m.value ? kf(u.value, n.index, m.value, v.value) : []), b = K(() => y.value.find((I) => I.key === g.value)), k = K(() => d && m.value?.availableFoods.find((I) => I.foodId === b.value?.key)), w = K(() => b.value && wf(u.value, n.index, b.value.key, m.value, p.value)), _ = (I) => I == null ? "未知" : Number(I.toFixed(2)).toString(), R = (I) => I.complete ? "¥" + I.total.toFixed(2) : "待核价";
    pe(v, () => {
      g.value = "";
    }), pe([g, p, r], () => {
      f.value = "";
    });
    async function x() {
      const I = w.value;
      if (!(!I || C.value || n.disabled)) {
        C.value = !0;
        try {
          const [U] = await ot([I.foodId]);
          !m.value || !U.source?.id || !tn(U, m.value) ? f.value = "完整目录核验未通过，请换一种食物。" : !n.disabled && w.value?.foodId === I.foodId && w.value.grams === I.grams && i("apply", I);
        } catch {
          f.value = "无法读取食物详情，请重试。";
        } finally {
          C.value = !1;
        }
      }
    }
    return (I, U) => (s(), o("section", $f, [
      e("div", Cf, [
        e("strong", null, l(d ? "示例 · 白米饭换成什么？" : "替换 " + c.value.name), 1),
        d ? $("", !0) : (s(), o("button", {
          key: 0,
          type: "button",
          class: "vb-text-button",
          onClick: U[0] || (U[0] = (j) => i("close"))
        }, "取消"))
      ]),
      d ? (s(), o("p", _f, "以一份白米饭为例比较营养差异。本机计算，不消耗积分。")) : $("", !0),
      d ? (s(), o("label", If, [
        U[6] || (U[6] = P("白米饭可食部（克）", -1)),
        le(e("input", {
          "onUpdate:modelValue": U[1] || (U[1] = (j) => r.value = j),
          onKeydown: U[2] || (U[2] = It(ze(() => {
          }, ["prevent"]), ["enter"])),
          type: "number",
          min: "0.1",
          max: "5000",
          step: "0.1"
        }, null, 544), [
          [
            ke,
            r.value,
            void 0,
            { number: !0 }
          ]
        ])
      ])) : (s(), o("p", Sf, "原份量 " + l(u.value[t.index].grams) + " 克 · 其余菜品保持不变", 1)),
      le(e("input", {
        "onUpdate:modelValue": U[3] || (U[3] = (j) => v.value = j),
        type: "search",
        "aria-label": "筛选替换食物",
        placeholder: "按食物名筛选，如糙米饭",
        onKeydown: U[4] || (U[4] = It(ze(() => {
        }, ["prevent"]), ["enter"]))
      }, null, 544), [
        [
          ke,
          v.value,
          void 0,
          { trim: !0 }
        ]
      ]),
      le(e("select", {
        "onUpdate:modelValue": U[5] || (U[5] = (j) => g.value = j),
        "aria-label": "替换食物"
      }, [
        e("option", Af, "选择替换食物（" + l(y.value.length) + " 项）", 1),
        b.value && !y.value.slice(0, 40).includes(b.value) ? (s(), o("option", {
          key: 0,
          value: b.value.key
        }, l(b.value.name), 9, xf)) : $("", !0),
        (s(!0), o(F, null, H(y.value.slice(0, 40), (j) => (s(), o("option", {
          key: j.key,
          value: j.key
        }, l(j.name), 9, Ef))), 128))
      ], 512), [
        [We, g.value]
      ]),
      m.value ? y.value.length ? (s(), o("small", Df, "优先同类、每百克能量接近的食物" + l(y.value.length > 40 ? "，展示前 40 项，可输入名称缩小范围" : "") + "。请核对生熟状态和配料。", 1)) : (s(), o("small", Uf, "没有匹配项，请检查关键词、回避项和备选范围。")) : (s(), o("small", Mf, "请先检查预算、回避项和备选份量。")),
      b.value ? (s(), o(F, { key: 6 }, [
        e("div", jf, [
          (s(), o(F, null, H([!1, !0], (j) => e("button", {
            key: String(j),
            type: "button",
            "aria-pressed": p.value === j,
            onClick: (q) => p.value = j
          }, l(j ? "能量相近" : "重量相同"), 9, Nf)), 64))
        ]),
        e("div", Rf, [
          w.value ? (s(), o(F, { key: 0 }, [
            e("strong", null, l(b.value.name) + " · " + l(w.value.grams) + " 克", 1),
            e("p", null, l(h(Sn)(b.value)) + " · " + l(p.value ? "按两种食物的能量比例换算，取到 0.1 克" : "沿用原份量"), 1),
            e("table", null, [
              U[7] || (U[7] = e("thead", null, [
                e("tr", null, [
                  e("th", null, "每份"),
                  e("th", null, "原食物"),
                  e("th", null, "替换后"),
                  e("th", null, "变化")
                ])
              ], -1)),
              e("tbody", null, [
                (s(!0), o(F, null, H(w.value.rows, (j) => (s(), o("tr", {
                  key: j.key
                }, [
                  e("th", null, [
                    P(l(j.label) + " ", 1),
                    e("small", null, l(j.unit), 1)
                  ]),
                  e("td", null, l(_(j.before)), 1),
                  e("td", null, l(_(j.after)), 1),
                  e("td", null, l(j.delta > 0 && _(j.delta) !== "0" ? "+" : "") + l(_(j.delta)), 1)
                ]))), 128))
              ])
            ]),
            !w.value.before.complete && !w.value.after.complete ? (s(), o("p", Tf, "价格未录全，无法比较费用。")) : (s(), o("p", Pf, [
              P(l(d ? "单份" : "整餐") + "估价 " + l(R(w.value.before)) + " → " + l(R(w.value.after)) + " ", 1),
              w.value.after.status === "over_budget" ? (s(), o("strong", Of, " · 超出预算")) : w.value.after.complete ? $("", !0) : (s(), o("span", Ff, " · 价格不全"))
            ])),
            e("small", null, "按每 100 克可食部换算，差值按未舍入值计算。样本编号 " + l(c.value.source?.id) + " → " + l(b.value.source.id), 1),
            k.value ? (s(), o("p", Lf, l(b.value.name) + " 已在备选中（" + l(k.value.grams) + " 克），可在「更多条件」调整。", 1)) : (s(), o("button", {
              key: 2,
              type: "button",
              class: "vb-button vb-button-soft",
              disabled: C.value || t.disabled || !d && w.value.after.status === "over_budget",
              onClick: x
            }, l(C.value ? "正在核验…" : d ? "加入备选食物" : "确认替换"), 9, zf))
          ], 64)) : (s(), o("p", qf, "请检查份量（0.1–5000 克）。能量未知、为零或换算超出范围时，请改用相同重量。"))
        ])
      ], 64)) : $("", !0),
      f.value ? (s(), o("p", Bf, l(f.value), 1)) : $("", !0)
    ]));
  }
}, Ls = /* @__PURE__ */ Pe(Vf, [["__scopeId", "data-v-9ddea6c6"]]);
function Jf(t) {
  return t instanceof Error ? t.message : "Agent 暂时无法完成，请稍后重试。";
}
function Gf() {
  const t = E(""), a = E((/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE")), n = E("lunch"), i = E(null), d = E(""), r = E(!1), u = E([]);
  async function c(v, p, g = {}) {
    if (r.value) return;
    d.value = "", i.value = null, r.value = !0, u.value = [];
    const C = v ? {
      sex: v.sex,
      age: v.age,
      height: v.height,
      weight: v.weight,
      activity: v.activity,
      ageMonths: v.ageMonths,
      physiologicalStage: v.physiologicalStage
    } : null;
    try {
      i.value = await Mo({
        goal: t.value.slice(0, 500),
        date: a.value,
        meal: n.value,
        profile: C,
        conditions: g.conditions,
        recordContext: g.recordContext,
        ...p ? {
          personalization: {
            preferences: p.preferences?.slice(0, 200),
            safetyFlags: p.safetyFlags?.slice(0, 4)
          }
        } : {}
      }, (f) => u.value.push(f));
    } catch (f) {
      d.value = Jf(f);
    } finally {
      r.value = !1;
    }
  }
  function m() {
    i.value = null, d.value = "", u.value = [];
  }
  return { goal: t, date: a, meal: n, response: i, error: d, busy: r, progress: u, run: c, clear: m };
}
const Hf = {
  class: "vb-glass vb-agent-card",
  "aria-labelledby": "meal-agent-title"
}, Wf = { class: "vb-agent-heading" }, Kf = { class: "vb-icon-badge" }, Yf = { class: "vb-campus-fields" }, Xf = ["max", "disabled"], Qf = ["disabled"], Zf = ["value"], eb = ["disabled"], tb = ["disabled"], nb = { class: "vb-analysis-tabs" }, sb = ["disabled"], ab = ["disabled", "onClick"], ob = { class: "vb-agent-goal" }, lb = ["disabled"], ib = { class: "vb-campus-fields" }, rb = ["disabled"], ub = ["disabled"], db = { class: "vb-candidate-search" }, cb = ["disabled"], vb = ["disabled"], mb = ["value"], pb = ["disabled"], fb = { class: "vb-candidate-list" }, bb = ["onUpdate:modelValue", "disabled"], gb = ["onUpdate:modelValue", "disabled"], hb = ["disabled", "onClick"], yb = {
  key: 0,
  class: "vb-agent-context-optin"
}, kb = ["disabled"], wb = { class: "vb-agent-context-optin" }, $b = ["disabled"], Cb = { class: "vb-agent-context-optin" }, _b = ["disabled"], Ib = {
  key: 1,
  class: "vb-field-error",
  role: "alert"
}, Sb = { class: "vb-agent-submit-row" }, Ab = ["disabled"], xb = {
  key: 0,
  class: "vb-loading-ring"
}, Eb = {
  key: 0,
  class: "vb-agent-decision",
  "aria-label": "Agent 决策依据"
}, Mb = { class: "vb-agent-decision-grid" }, Ub = { key: 0 }, Db = { key: 1 }, jb = {
  key: 1,
  class: "vb-agent-error",
  role: "alert"
}, Nb = ["disabled"], Rb = {
  key: 2,
  class: "vb-agent-error",
  role: "status"
}, Tb = { key: 0 }, Pb = ["disabled", "onClick"], Ob = {
  key: 3,
  class: "vb-agent-plan"
}, Fb = {
  key: 0,
  class: "vb-data-note"
}, zb = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, Lb = { class: "vb-agent-plan-heading" }, qb = { class: "vb-eyebrow" }, Bb = { key: 2 }, Vb = { key: 0 }, Jb = { key: 1 }, Gb = { key: 2 }, Hb = { key: 3 }, Wb = { key: 4 }, Kb = { class: "vb-agent-items" }, Yb = { class: "vb-agent-item-title meal-top" }, Xb = ["src", "alt", "onError"], Qb = { class: "meal-name" }, Zb = { key: 0 }, eg = ["aria-label", "disabled", "onClick"], tg = { class: "meal-actions" }, ng = { class: "vb-agent-grams" }, sg = ["value", "aria-label", "disabled", "onInput"], ag = ["disabled", "onClick"], og = { class: "vb-agent-evidence" }, lg = { class: "vb-agent-source" }, ig = { key: 0 }, rg = { key: 1 }, ug = ["href"], dg = { key: 2 }, cg = { key: 3 }, vg = ["href"], mg = ["href"], pg = ["href"], fg = {
  key: 5,
  class: "vb-agent-decision"
}, bg = {
  key: 6,
  class: "vb-agent-notes"
}, gg = {
  key: 7,
  class: "vb-agent-notes is-caution"
}, hg = { class: "vb-agent-confirm" }, yg = ["disabled"], kg = {
  __name: "MealPlanningAgent",
  props: { profile: Object, nutrition: Object, preferences: String, flags: Array, records: Array },
  emits: ["confirm"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = Qn("pushUndo", () => {
    }), { goal: r, date: u, meal: c, response: m, error: v, busy: p, progress: g, run: C, clear: f } = Gf();
    r.value = "结合我的就餐条件，安排一份食物多样、方便选择的下一餐";
    const y = Dt({ budget: "", avoids: "", preferences: n.preferences || "", exercise: "", availableFoods: [], onlyAvailable: !0 }), b = E(""), k = E(null), w = E(null);
    function _() {
      k.value.open = !0, w.value.open = !0, w.value.querySelector("input")?.focus();
    }
    const R = E(-1), x = E(!1), I = E(!1), U = E(!1), j = E(!0), q = E(!1), de = E(""), ce = E(""), X = E(""), W = E(""), ne = [["breakfast", "早餐"], ["lunch", "午餐"], ["dinner", "晚餐"], ["snack", "加餐"]], fe = K(() => X.value.trim() ? Cn(X.value, 8) : []), Ae = K(() => ut((n.records || []).find((Z) => Z.date === u.value))), te = K(() => m.value?.status === "ready" ? m.value : null), Ge = K(() => (te.value?.plan.items || []).map((Z, z) => ({ id: "agent-" + z, foodId: Z.foodId, name: Z.name, grams: Z.grams, meal: Z.meal, group: re[Z.foodId]?.group || "snacks", source: "catalogue", estimated: !0, referenceConfirmed: !0 }))), se = K(() => te.value?.cost || null), B = E(!1);
    let J = null, $e = 0;
    Ne(() => {
      clearTimeout(J), $e++;
    });
    const O = K(() => !te.value || B.value || te.value.validation?.valid === !1 || !te.value.confirmationId || !te.value.plan.items.length || se.value?.status === "over_budget");
    pe([r, u, c, y, j, q, () => n.profile, () => n.records], () => {
      !p.value && m.value && f(), I.value = !1;
    }, { deep: !0 }), pe(() => n.preferences, (Z) => y.preferences = Z || "");
    function D(Z = W.value, z = 100) {
      const T = re[Z];
      if (de.value = "", !!T) {
        if (y.availableFoods.some((ve) => ve.foodId === T.key)) {
          de.value = "该食物已在备选中，请直接修改份量。";
          return;
        }
        if (y.availableFoods.length >= 12) {
          de.value = "最多加入12项备选食物。";
          return;
        }
        y.availableFoods.push({ foodId: T.key, name: T.name, grams: z, price: "" }), W.value = "", X.value = "";
      }
    }
    function A({ foodId: Z, grams: z }) {
      if (p.value || te.value) return;
      const T = y.availableFoods.length;
      D(Z, z), y.availableFoods.length > T && (T || (y.onlyAvailable = !1));
    }
    pe(m, () => {
      R.value = -1;
    });
    const ae = Dt(/* @__PURE__ */ new Set());
    pe(() => te.value?.plan.items.map((Z) => Z.foodId), (Z) => {
      Z?.length && ot(Z).catch(() => {
      });
    });
    const Y = (Z) => ae.has(Z) ? null : re[Z]?.image, ge = (Z) => re[Z]?.imageCredit, De = K(() => se.value?.breakdown?.some((Z) => Z.cost != null));
    async function Ie(Z = null) {
      if (Xe("plan")) return;
      R.value = -1, de.value = "", I.value = !1, U.value = !1;
      let z;
      try {
        await ot(y.availableFoods.map((Ue) => Ue.foodId));
        const ve = { ...y, availableFoods: y.availableFoods.map((Ue) => ({ ...Ue })) };
        Z?.id === "expand_foods" && (ve.onlyAvailable = !1), Z?.id === "review_avoids" && (ve.avoids = ""), Z?.id === "review_budget" && (ve.budget = ""), ce.value = Z?.id ? `本次仅按“${Z.label}”重解；原条件未改动。` : "", z = $n(ve), b.value && (z.preferences = [z.preferences, b.value].filter(Boolean).join("。").slice(0, 200));
        const ye = z.availableFoods.find((Ue) => Ca(re[Ue.foodId], z.avoids).length);
        if (ye && z.onlyAvailable) throw Error("备选食物“" + ye.name + "”命中回避项，请先移除或修改条件。");
      } catch (ve) {
        de.value = ve.message;
        return;
      }
      const T = we();
      await C(n.profile, q.value ? { safetyFlags: (n.flags || []).filter((ve) => ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"].includes(ve)) } : void 0, { conditions: z, ...j.value ? { recordContext: { date: u.value, entries: Ae.value.map((ve) => ({ foodId: ve.foodId, name: ve.name, grams: ve.grams, meal: ve.meal, referenceConfirmed: ve.referenceConfirmed })) } } : {} }), T === we() && m.value?.status === "ready" && vs(T, "plan");
    }
    function Ce() {
      O.value || I.value || (I.value = !0, i("confirm", { confirmationId: te.value.confirmationId, date: te.value.date, meal: te.value.meal, items: te.value.plan.items, onResult: (Z) => {
        I.value = Z.ok, Z.ok || (de.value = Z.error || "加入草稿失败，请重试。");
      } }));
    }
    function ue() {
      const Z = te.value;
      if (!Z) return;
      U.value = !0, B.value = !0, Z.confirmationId = null, Z.validation = { ...Z.validation, valid: !1 }, Z.cost = null, Z.intake = null, Z.comparison = [];
      for (const T of Z.plan.items) T.portion = { energy: null, protein: null, carbs: null, fat: null };
      const z = ++$e;
      clearTimeout(J), J = setTimeout(async () => {
        if (!Z.plan.items.length) {
          B.value = !1, de.value = "方案至少需要一项食物。";
          return;
        }
        try {
          const T = await _t("meal-recalculate", { items: Z.plan.items.map((ve) => ({ foodId: ve.foodId, grams: ve.grams })), conditions: Z.conditions, profile: n.profile });
          if (z !== $e || te.value !== Z) return;
          Z.validation = T.validation, Z.cost = T.cost, Z.intake = T.intake || null, Z.comparison = T.comparison || [], Z.confirmationId = T.confirmationId;
          for (const ve of Z.plan.items) {
            const ye = T.items?.find((Ue) => Ue.foodId === ve.foodId);
            ye && Object.assign(ve, ye);
          }
          de.value = T.status === "invalid" ? T.validation.errors.join("；") : "";
        } catch (T) {
          z === $e && (de.value = T.message || "方案重新计算失败，请重试。");
        } finally {
          z === $e && (B.value = !1);
        }
      }, 350);
    }
    function Oe(Z, z) {
      !te.value || I.value || (te.value.plan.items[Z].grams = Number(z), ue());
    }
    function je(Z) {
      R.value = -1;
      const z = te.value;
      if (!z || I.value) return;
      const [T] = z.plan.items.splice(Z, 1);
      T && (ue(), d({ label: "移除方案食物", restore: () => {
        te.value === z && (z.plan.items.splice(Z, 0, T), ue());
      } }));
    }
    function Ze(Z, { foodId: z, grams: T }) {
      const ve = te.value, ye = re[z];
      if (!ve || I.value || p.value || B.value || R.value !== Z || !ye?.source?.id) return;
      const Ue = ve.plan.items, dt = Ue[Z];
      if (!dt || Ue.some((ct) => ct.foodId === z) || !tn(ye, $n(ve.conditions))) return;
      Ue[Z] = { ...dt, foodId: z, name: ye.name, grams: T, portion: { energy: null, protein: null, carbs: null, fat: null }, reason: "按试算结果替换，请核对份量与生熟状态。", sourceName: ye.source.name, source: ye.source.id, missing: ["energy", "protein", "carbs", "fat"].filter((ct) => typeof ye.nutrients?.[ct] != "number") };
      const yt = Ue[Z];
      R.value = -1, ue(), d({ label: "替换方案食物", restore: () => {
        te.value !== ve || I.value || Ue[Z] !== yt || Ue.some((ct) => ct.foodId === dt.foodId) || (Ue[Z] = dt, R.value = -1, ue());
      } });
    }
    const Me = (Z) => typeof Z == "number" && Number.isFinite(Z) ? Z.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) : "暂无数据", _e = K(() => {
      const Z = te.value;
      return Z ? [Z.plan.title, U.value ? "当前调整后的食物与份量" : Z.plan.summary, ...(Z.plan.cautions || []).slice(0, 2).map((z) => "需要核对：" + z), ...(Z.plan.items || []).map((z) => z.name + " " + z.grams + "克")].join("。") : "";
    });
    return (Z, z) => (s(), o("section", Hf, [
      e("header", Wf, [
        e("span", Kf, [
          L(G, {
            name: "sparkles",
            size: 21
          })
        ]),
        z[19] || (z[19] = e("div", null, [
          e("h2", { id: "meal-agent-title" }, "安排我的下一餐")
        ], -1))
      ]),
      e("form", {
        class: "vb-agent-form",
        onSubmit: ze(Ie, ["prevent"])
      }, [
        e("div", Yf, [
          e("label", null, [
            z[20] || (z[20] = P("日期", -1)),
            le(e("input", {
              "onUpdate:modelValue": z[0] || (z[0] = (T) => Dn(u) ? u.value = T : null),
              type: "date",
              max: h(Re)(),
              disabled: h(p)
            }, null, 8, Xf), [
              [ke, h(u)]
            ])
          ]),
          e("label", null, [
            z[21] || (z[21] = P("餐次", -1)),
            le(e("select", {
              "onUpdate:modelValue": z[1] || (z[1] = (T) => Dn(c) ? c.value = T : null),
              disabled: h(p)
            }, [
              (s(), o(F, null, H(ne, ([T, ve]) => e("option", {
                key: T,
                value: T
              }, l(ve), 9, Zf)), 64))
            ], 8, Qf), [
              [We, h(c)]
            ])
          ]),
          e("label", null, [
            z[22] || (z[22] = P("预算（元，可选）", -1)),
            le(e("input", {
              "onUpdate:modelValue": z[2] || (z[2] = (T) => y.budget = T),
              type: "number",
              min: "0.01",
              max: "1000",
              step: "0.01",
              placeholder: "例如20",
              disabled: h(p)
            }, null, 8, eb), [
              [ke, y.budget]
            ])
          ]),
          e("label", null, [
            z[23] || (z[23] = P("不吃的食物", -1)),
            le(e("input", {
              "onUpdate:modelValue": z[3] || (z[3] = (T) => y.avoids = T),
              maxlength: "300",
              placeholder: "例如花生、香菜，用逗号分开",
              disabled: h(p)
            }, null, 8, tb), [
              [ke, y.avoids]
            ])
          ])
        ]),
        e("div", nb, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: h(p),
            onClick: z[4] || (z[4] = (T) => y.budget = "15")
          }, "预算15元", 8, sb),
          (s(), o(F, null, H(["清淡", "素食偏好"], (T) => e("button", {
            key: T,
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: h(p),
            onClick: (ve) => y.preferences = T
          }, l(T), 9, ab)), 64)),
          e("span", null, "已选偏好：" + l(y.preferences || "未设置"), 1)
        ]),
        te.value ? $("", !0) : (s(), o("details", {
          key: 0,
          class: "vb-more-conditions",
          onToggle: z[5] || (z[5] = (T) => x.value = T.target.open)
        }, [
          z[24] || (z[24] = e("summary", null, "换菜试算 · 比较相同重量或相近能量", -1)),
          x.value ? (s(), be(Ls, {
            key: 0,
            conditions: y,
            disabled: h(p),
            onApply: A
          }, null, 8, ["conditions", "disabled"])) : $("", !0)
        ], 32)),
        e("details", {
          ref_key: "moreFields",
          ref: k,
          class: "vb-more-conditions"
        }, [
          z[34] || (z[34] = e("summary", null, "更多条件 · 目标、口味、运动与备选食物", -1)),
          e("label", ob, [
            z[25] || (z[25] = e("span", null, "这餐想怎么安排？", -1)),
            le(e("textarea", {
              "onUpdate:modelValue": z[6] || (z[6] = (T) => Dn(r) ? r.value = T : null),
              rows: "2",
              maxlength: "500",
              disabled: h(p),
              placeholder: "例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐"
            }, null, 8, lb), [
              [ke, h(r)]
            ])
          ]),
          e("div", ib, [
            e("label", null, [
              z[26] || (z[26] = P("口味与饮食偏好", -1)),
              le(e("input", {
                "onUpdate:modelValue": z[7] || (z[7] = (T) => y.preferences = T),
                maxlength: "200",
                placeholder: "例如清淡、喜欢家常菜",
                disabled: h(p)
              }, null, 8, rb), [
                [ke, y.preferences]
              ])
            ]),
            e("label", null, [
              z[27] || (z[27] = P("运动情况（可选）", -1)),
              le(e("input", {
                "onUpdate:modelValue": z[8] || (z[8] = (T) => y.exercise = T),
                maxlength: "200",
                placeholder: "例如今天散步；仅作背景，不自动开运动营养处方",
                disabled: h(p)
              }, null, 8, ub), [
                [ke, y.exercise]
              ])
            ])
          ]),
          e("details", {
            ref_key: "foodFields",
            ref: w,
            class: "vb-campus-candidates"
          }, [
            z[32] || (z[32] = e("summary", null, "我能买到的食物与价格（可选）", -1)),
            z[33] || (z[33] = e("p", null, "从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。", -1)),
            e("div", db, [
              le(e("input", {
                "onUpdate:modelValue": z[9] || (z[9] = (T) => X.value = T),
                "aria-label": "搜索备选食物",
                placeholder: "搜索米饭、鸡肉、豆腐…",
                disabled: h(p),
                onInput: z[10] || (z[10] = (T) => W.value = "")
              }, null, 40, cb), [
                [ke, X.value]
              ]),
              le(e("select", {
                "onUpdate:modelValue": z[11] || (z[11] = (T) => W.value = T),
                "aria-label": "选择具体食物",
                disabled: h(p) || !fe.value.length
              }, [
                z[28] || (z[28] = e("option", {
                  value: "",
                  disabled: ""
                }, "选择具体品种与状态", -1)),
                (s(!0), o(F, null, H(fe.value, (T) => (s(), o("option", {
                  key: T.key,
                  value: T.key
                }, l(T.name), 9, mb))), 128))
              ], 8, vb), [
                [We, W.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: h(p) || !W.value,
                onClick: z[12] || (z[12] = (T) => D())
              }, "加入备选", 8, pb)
            ]),
            e("div", fb, [
              (s(!0), o(F, null, H(y.availableFoods, (T, ve) => (s(), o("article", {
                key: T.foodId
              }, [
                e("strong", null, l(T.name), 1),
                e("label", null, [
                  z[29] || (z[29] = P("这份可食部（克）", -1)),
                  le(e("input", {
                    "onUpdate:modelValue": (ye) => T.grams = ye,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    disabled: h(p)
                  }, null, 8, bb), [
                    [
                      ke,
                      T.grams,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("label", null, [
                  z[30] || (z[30] = P("这份已知价格（元）", -1)),
                  le(e("input", {
                    "onUpdate:modelValue": (ye) => T.price = ye,
                    type: "number",
                    min: "0",
                    max: "1000",
                    step: "0.01",
                    placeholder: "未知则留空",
                    disabled: h(p)
                  }, null, 8, gb), [
                    [ke, T.price]
                  ])
                ]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  disabled: h(p),
                  onClick: (ye) => y.availableFoods.splice(ve, 1)
                }, "移除", 8, hb)
              ]))), 128))
            ]),
            y.availableFoods.length ? (s(), o("label", yb, [
              le(e("input", {
                "onUpdate:modelValue": z[13] || (z[13] = (T) => y.onlyAvailable = T),
                type: "checkbox",
                disabled: h(p)
              }, null, 8, kb), [
                [gt, y.onlyAvailable]
              ]),
              z[31] || (z[31] = e("span", null, "仅从这些备选食物中规划", -1))
            ])) : $("", !0)
          ], 512)
        ], 512),
        L(hf, {
          onChoose: _,
          conditions: y,
          date: h(u),
          meal: h(c),
          records: t.records,
          busy: h(p),
          plan: te.value?.plan.items,
          onConfirm: z[14] || (z[14] = (T) => i("confirm", T)),
          onMemory: z[15] || (z[15] = (T) => b.value = T)
        }, null, 8, ["conditions", "date", "meal", "records", "busy", "plan"]),
        e("label", wb, [
          le(e("input", {
            "onUpdate:modelValue": z[16] || (z[16] = (T) => j.value = T),
            type: "checkbox",
            disabled: h(p)
          }, null, 8, $b), [
            [gt, j.value]
          ]),
          e("span", null, "使用所选日期的 " + l(Ae.value.length) + " 项已记录食物", 1)
        ]),
        e("label", Cb, [
          le(e("input", {
            "onUpdate:modelValue": z[17] || (z[17] = (T) => q.value = T),
            type: "checkbox",
            disabled: h(p)
          }, null, 8, _b), [
            [gt, q.value]
          ]),
          z[35] || (z[35] = e("span", null, [
            P("本次附带我已选择的安全提醒"),
            e("small", null, "用于提示核对，不生成疾病或特殊生理人群的营养处方。")
          ], -1))
        ]),
        z[36] || (z[36] = e("p", { class: "vb-data-note" }, "点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。", -1)),
        de.value ? (s(), o("p", Ib, l(de.value), 1)) : $("", !0),
        e("div", Sb, [
          L(rs, { kind: "plan" }),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: h(p) || !h(r).trim() || h(Xe)("plan")
          }, [
            h(p) ? (s(), o("span", xb)) : (s(), be(G, {
              key: 1,
              name: "sparkles",
              size: 16
            })),
            P(l(h(p) ? "正在等待真实检索与计算…" : te.value ? "按当前条件重新规划" : "生成待确认方案"), 1)
          ], 8, Ab)
        ])
      ], 32),
      h(p) || h(g).length || h(m)?.trace?.length ? (s(), be($a, {
        key: 0,
        "hide-status": "",
        steps: h(m)?.trace?.length ? h(m).trace : h(g),
        busy: h(p),
        blocked: !h(p) && !te.value,
        edited: U.value,
        warning: te.value?.validation?.checks?.some((T) => T.status !== "pass"),
        version: te.value ? [h(jt)(te.value.model), te.value.dataVersion, new Date(te.value.generatedAt).toLocaleString("zh-CN")].join(" · ") : ""
      }, {
        default: Qe(() => [
          !U.value && te.value?.validation ? (s(), o("section", Eb, [
            z[39] || (z[39] = e("h3", null, "营养目标与校验", -1)),
            e("p", null, l(te.value.nutritionGap?.basis || "本次未提供可用的成人目标"), 1),
            e("div", Mb, [
              e("div", null, [
                z[37] || (z[37] = e("strong", null, "全天剩余", -1)),
                te.value.nutritionGap?.gapAvailable ? (s(), o("ul", Ub, [
                  (s(!0), o(F, null, H(te.value.nutritionGap.metrics, (T) => (s(), o("li", {
                    key: T.id
                  }, l(T.name) + "：" + l(T.remaining === null ? "未知" : Me(T.remaining) + " " + T.unit), 1))), 128))
                ])) : (s(), o("p", Db, l(te.value.nutritionGap?.reason), 1))
              ]),
              e("div", null, [
                z[38] || (z[38] = e("strong", null, "工具与校验", -1)),
                e("p", null, "已完成 " + l(te.value.trace.filter((T) => T.tool !== "read_context").length) + " 步工具与校验 · 修复 " + l(te.value.validation.repairCount) + " 轮", 1),
                e("ul", null, [
                  (s(!0), o(F, null, H(te.value.validation.checks, (T) => (s(), o("li", {
                    key: T.id
                  }, l(T.label) + "：" + l(T.status === "pass" ? "通过" : T.status === "warn" ? "需核对" : "未通过") + " · " + l(T.detail), 1))), 128))
                ])
              ])
            ])
          ])) : $("", !0)
        ]),
        _: 1
      }, 8, ["steps", "busy", "blocked", "edited", "warning", "version"])) : $("", !0),
      h(v) ? (s(), o("div", jb, [
        z[40] || (z[40] = e("strong", null, "没有生成可确认方案", -1)),
        e("p", null, l(h(v)), 1),
        e("button", {
          class: "vb-button vb-button-quiet",
          disabled: h(p) || h(Xe)("plan"),
          onClick: Ie
        }, "保留条件并重试", 8, Nb)
      ])) : $("", !0),
      h(m)?.status === "needs_evidence" ? (s(), o("div", Rb, [
        e("p", null, l(h(m).message) + " 可展开“我能买到的食物”换一种具体食材。", 1),
        h(m).diagnostic?.conflicts?.length ? (s(), o("p", Tb, "当前约束：" + l(h(m).diagnostic.conflicts.join("；")), 1)) : $("", !0),
        (s(!0), o(F, null, H(h(m).diagnostic?.suggestions || [], (T) => (s(), o("div", {
          key: T.id
        }, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: h(p) || !T.canFindCandidate,
            onClick: (ve) => Ie(T)
          }, l(T.label) + "后重解", 9, Pb),
          e("small", null, l(T.canFindCandidate ? "有目录候选，完整方案仍需重新校验" : "仍无目录候选"), 1)
        ]))), 128))
      ])) : $("", !0),
      te.value ? (s(), o("section", Ob, [
        ce.value ? (s(), o("p", Fb, l(ce.value), 1)) : $("", !0),
        U.value ? (s(), o("p", zb, l(B.value ? "服务端正在按当前份量重新计算；确认暂不可用。" : "修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。") + l(I.value ? "这批方案已加入草稿，请在饮食记录中继续修改。" : ""), 1)) : $("", !0),
        e("div", Lb, [
          e("div", null, [
            e("p", qb, "待确认 · " + l(te.value.date) + " · " + l(ne.find((T) => T[0] === te.value.meal)?.[1]), 1),
            e("h3", null, l(te.value.plan.title), 1)
          ])
        ]),
        U.value ? $("", !0) : (s(), o("p", Bb, l(te.value.plan.summary), 1)),
        L(ca, {
          text: _e.value,
          label: "播报方案摘要"
        }, null, 8, ["text"]),
        se.value && (se.value.budget != null || De.value) ? (s(), o("div", {
          key: 3,
          class: Se(["vb-campus-cost plan-cost", { "is-caution": se.value.status === "over_budget" }])
        }, [
          se.value.complete ? (s(), o("strong", Vb, "预计 ¥" + l(Me(se.value.total)), 1)) : De.value ? (s(), o("strong", Jb, "已标价小计 ¥" + l(Me(se.value.knownSubtotal)), 1)) : $("", !0),
          se.value.budget != null ? (s(), o("span", Gb, "预算 ¥" + l(Me(se.value.budget)), 1)) : $("", !0),
          se.value.status === "over_budget" ? (s(), o("strong", Hb, "超出预算")) : se.value.complete ? $("", !0) : (s(), o("span", Wb, l(De.value ? "部分价格待补充" : "价格待补充"), 1))
        ], 2)) : $("", !0),
        e("div", Kb, [
          (s(!0), o(F, null, H(te.value.plan.items, (T, ve) => (s(), o("article", {
            key: T.foodId,
            class: "vb-agent-item meal-tile"
          }, [
            e("div", Yb, [
              Y(T.foodId) ? (s(), o("img", {
                key: 0,
                class: "meal-thumb",
                src: Y(T.foodId),
                alt: h(re)[T.foodId].name,
                loading: "lazy",
                decoding: "async",
                onError: (ye) => ae.add(T.foodId)
              }, null, 40, Xb)) : $("", !0),
              e("div", Qb, [
                e("h4", null, l(h(In)(h(re)[T.foodId])), 1),
                e("span", null, l(h(Sn)(h(re)[T.foodId])), 1),
                se.value?.breakdown?.[ve]?.cost != null ? (s(), o("strong", Zb, "约 ¥" + l(Me(se.value.breakdown[ve].cost)), 1)) : $("", !0)
              ]),
              e("button", {
                type: "button",
                class: "vb-icon-button meal-remove",
                "aria-label": "移除" + T.name,
                title: "移除",
                disabled: I.value,
                onClick: (ye) => je(ve)
              }, [
                L(G, {
                  name: "close",
                  size: 17
                })
              ], 8, eg)
            ]),
            e("div", tg, [
              e("label", ng, [
                z[41] || (z[41] = P("份量", -1)),
                e("input", {
                  value: T.grams,
                  "aria-label": T.name + "份量（克）",
                  type: "number",
                  min: "0.1",
                  max: "5000",
                  step: "0.1",
                  disabled: I.value,
                  onInput: (ye) => Oe(ve, ye.target.value)
                }, null, 40, sg),
                z[42] || (z[42] = P("克", -1))
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-quiet",
                disabled: h(p) || I.value || B.value,
                onClick: (ye) => R.value = ve
              }, "换一道", 8, ag)
            ]),
            R.value === ve ? (s(), be(Ls, {
              key: 0,
              items: te.value.plan.items,
              index: ve,
              conditions: te.value.conditions,
              disabled: h(p) || I.value || B.value,
              onClose: z[18] || (z[18] = (ye) => R.value = -1),
              onApply: (ye) => Ze(ve, ye)
            }, null, 8, ["items", "index", "conditions", "disabled", "onApply"])) : $("", !0),
            e("div", og, [
              (s(), o(F, null, H([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (ye) => e("small", {
                key: ye.id
              }, l(ye.name) + " " + l(Me(T.portion[ye.id])) + l(T.portion[ye.id] !== null ? " " + ye.unit : ""), 1)), 64))
            ]),
            e("details", lg, [
              z[43] || (z[43] = e("summary", null, "食物详情", -1)),
              T.reason && !U.value ? (s(), o("p", ig, l(T.reason), 1)) : $("", !0),
              h(re)[T.foodId]?.source ? (s(), o("p", rg, [
                e("a", {
                  href: h(re)[T.foodId].source.url,
                  target: "_blank",
                  rel: "noopener"
                }, l(T.sourceName) + " · " + l(T.source), 9, ug)
              ])) : $("", !0),
              e("p", null, l(h(re)[T.foodId]?.source?.description), 1),
              z[44] || (z[44] = e("p", null, "每 100 克可食部 × 份量 ÷ 100", -1)),
              T.missing.length ? (s(), o("p", dg, "缺失指标：" + l(T.missing.join("、")), 1)) : $("", !0),
              Y(T.foodId) && ge(T.foodId) ? (s(), o("p", cg, [
                e("a", {
                  href: ge(T.foodId).sourceUrl,
                  target: "_blank",
                  rel: "noopener"
                }, l(ge(T.foodId).title), 9, vg),
                P(" · " + l(ge(T.foodId).author) + " · ", 1),
                e("a", {
                  href: ge(T.foodId).licenseUrl,
                  target: "_blank",
                  rel: "noopener"
                }, l(ge(T.foodId).license), 9, mg)
              ])) : Y(T.foodId) ? $("", !0) : (s(), o("a", {
                key: 4,
                href: "https://image.baidu.com/search/index?tn=baiduimage&word=" + encodeURIComponent(h(re)[T.foodId]?.name || T.name),
                target: "_blank",
                rel: "noreferrer"
              }, "百度图片", 8, pg))
            ])
          ]))), 128))
        ]),
        U.value ? te.value.intake && !B.value ? (s(), o("div", fg, [
          z[45] || (z[45] = e("strong", null, "服务端重算小计", -1)),
          (s(), o(F, null, H([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水化合物", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (T) => e("p", {
            key: T.id
          }, l(T.name) + "：" + l(Me(te.value.intake.totals[T.id]?.value)) + " " + l(T.unit) + l(te.value.intake.totals[T.id]?.complete ? "" : " · 数据不完整"), 1)), 64))
        ])) : $("", !0) : (s(), be(as, {
          key: 4,
          entries: Ge.value,
          targets: t.nutrition || {},
          compact: "",
          details: ""
        }, null, 8, ["entries", "targets"])),
        !U.value && te.value.plan.suggestions.length ? (s(), o("div", bg, [
          z[46] || (z[46] = e("h4", null, "执行建议", -1)),
          e("ul", null, [
            (s(!0), o(F, null, H(te.value.plan.suggestions, (T) => (s(), o("li", { key: T }, l(T), 1))), 128))
          ])
        ])) : $("", !0),
        !U.value && te.value.plan.cautions.length ? (s(), o("div", gg, [
          z[47] || (z[47] = e("h4", null, "需要核对", -1)),
          e("ul", null, [
            (s(!0), o(F, null, H(te.value.plan.cautions, (T) => (s(), o("li", { key: T }, l(T), 1))), 128))
          ])
        ])) : $("", !0),
        L(Ys),
        e("div", hg, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: I.value || O.value,
            onClick: Ce
          }, l(I.value ? "已加入草稿" : "确认并加入饮食草稿"), 9, yg)
        ])
      ])) : $("", !0)
    ]));
  }
}, wg = /* @__PURE__ */ Pe(kg, [["__scopeId", "data-v-6dbfbb5c"]]), $g = { class: "vb-page-title" }, Cg = {
  key: 0,
  class: "vb-glass vb-plan-context"
}, _g = { class: "vb-glass vb-record-prompt" }, Ig = /* @__PURE__ */ At({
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
    return (a, n) => (s(), o(F, null, [
      e("div", $g, [
        n[4] || (n[4] = e("div", null, [
          e("h1", null, "膳食方案"),
          e("p", null, "根据身体档案、饮食记录和就餐条件，搭配下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-soft",
          onClick: n[0] || (n[0] = (i) => a.$emit("navigate", "profile"))
        }, "调整档案与饮食偏好")
      ]),
      t.nutrition ? $("", !0) : (s(), o("section", Cg, [...n[5] || (n[5] = [
        e("div", null, [
          e("h2", null, "可以先选餐，稍后补充档案"),
          e("p", null, "身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。")
        ], -1)
      ])])),
      L(wg, {
        profile: t.profile || void 0,
        nutrition: t.nutrition || void 0,
        preferences: t.preferences,
        flags: t.flags,
        records: t.records,
        onConfirm: n[1] || (n[1] = (i) => a.$emit("add-plan", i))
      }, null, 8, ["profile", "nutrition", "preferences", "flags", "records"]),
      e("section", _g, [
        n[6] || (n[6] = e("div", null, [
          e("h3", null, "用餐后记录"),
          e("p", null, "用餐前核对食材、配料和价格，吃完后按实际份量记录。")
        ], -1)),
        e("button", {
          class: "vb-text-button",
          onClick: n[2] || (n[2] = (i) => a.$emit("navigate", "diary"))
        }, "去记录实际饮食 →"),
        e("button", {
          class: "vb-text-button",
          onClick: n[3] || (n[3] = (i) => a.$emit("navigate", "about"))
        }, "查看参考资料 →")
      ])
    ], 64));
  }
});
function Sg(t, a = Re()) {
  const n = /* @__PURE__ */ new Map();
  for (const i of t || []) {
    const d = (Date.parse(a) - Date.parse(i.date)) / 864e5;
    !Number.isInteger(d) || d < 1 || d > 56 || n.set(d, Qt(ut(i)).totals);
  }
  return ["energy", "protein", "carbs", "fat"].map((i) => {
    const d = Array.from({ length: 8 }, (c, m) => {
      const v = [];
      for (let p = 1; p <= 7; p++) {
        const g = n.get((7 - m) * 7 + p)?.[i];
        g?.complete && !g.range && Number.isFinite(g.value) && v.push(g.value);
      }
      return { n: v.length, mean: v.length >= 4 ? v.reduce((p, g) => p + g, 0) / v.length : null };
    });
    function r(c) {
      const m = d.slice(c - 3, c);
      return m.some((v) => v.mean === null) ? null : m.reduce((v, p, g) => v + p.mean * (g + 1), 0) / 6;
    }
    const u = [];
    for (let c = 3; c < 8; c++) {
      const m = r(c);
      m !== null && d[c].mean !== null && u.push(Math.abs(d[c].mean - m));
    }
    return { key: i, weeks: d, next: r(8), samples: u.length, mae: u.length ? u.reduce((c, m) => c + m, 0) / u.length : null };
  });
}
const Ag = { class: "vb-glass weekly" }, xg = { class: "metrics" }, Eg = { class: "columns" }, Mg = ["title"], Ug = { key: 0 }, Dg = {
  __name: "WeeklyForecast",
  setup(t) {
    const { state: a } = _n(), n = K(() => Sg(a.records)), i = { energy: "能量 kcal", protein: "蛋白质 g", carbs: "碳水 g", fat: "脂肪 g" };
    return (d, r) => (s(), o("section", Ag, [
      r[0] || (r[0] = e("h2", null, "我的饮食趋势 · 近 8 周", -1)),
      r[1] || (r[1] = e("p", null, "统计到昨天，每 7 天为一周。每周至少有 4 天数据完整时，才显示这几天的平均值。", -1)),
      e("div", xg, [
        (s(!0), o(F, null, H(n.value, (u) => (s(), o("article", {
          key: u.key
        }, [
          e("strong", null, l(i[u.key]), 1),
          e("div", Eg, [
            (s(!0), o(F, null, H(u.weeks, (c, m) => (s(), o("span", {
              key: m,
              title: "前 " + (8 - m) + " 周 · " + c.n + " 天",
              style: Zt({ "--h": (c.mean || 0) * 100 / Math.max(1, ...u.weeks.map((v) => v.mean || 0)) + "%" })
            }, l(c.mean === null ? "—" : Math.round(c.mean)), 13, Mg))), 128))
          ]),
          e("b", null, l(u.next === null ? "近 3 周记录不足，暂不预测" : "未来 7 天记录日均预测 " + u.next.toFixed(1)), 1),
          u.samples ? (s(), o("p", Ug, "历史回测 " + l(u.samples) + " 周 · 平均绝对误差 " + l(u.mae.toFixed(1)), 1)) : $("", !0)
        ]))), 128))
      ]),
      r[2] || (r[2] = e("small", null, "近三周均值按 1∶2∶3 加权，近期权重更高。仅反映已记录食物，排除营养值缺失或含估算区间的日期。预测不代表营养目标或健康结论。", -1))
    ]));
  }
}, jg = /* @__PURE__ */ Pe(Dg, [["__scopeId", "data-v-82fc7d2d"]]), Ng = { class: "vb-page-title" }, Rg = { class: "vb-glass vb-profile-details" }, Tg = { class: "vb-section-heading" }, Pg = { class: "vb-pill" }, Og = { key: 0 }, Fg = { key: 1 }, zg = { class: "vb-profile-settings" }, Lg = { class: "vb-glass" }, qg = { class: "vb-section-heading" }, Bg = { class: "vb-field" }, Vg = ["value"], Jg = { class: "vb-glass" }, Gg = { class: "vb-section-heading" }, Hg = ["checked", "onChange"], Wg = {
  __name: "ProfilePage",
  props: { profile: Object, nutrition: Object, flags: Array, preferences: String },
  emits: ["edit", "update:flags", "update:preferences"],
  setup(t, { emit: a }) {
    const n = t, i = K(() => Zn.find((c) => c.key === n.profile.activity)), d = a, r = ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"];
    function u(c, m, v) {
      d("update:flags", m ? [...v, c] : v.filter((p) => p !== c));
    }
    return (c, m) => (s(), o(F, null, [
      e("div", Ng, [
        m[3] || (m[3] = e("div", null, [
          e("h1", null, "个人档案"),
          e("p", null, "可先跳过，稍后补充身体档案。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: m[0] || (m[0] = (v) => c.$emit("edit"))
        }, [
          L(G, {
            name: "edit",
            size: 17
          }),
          m[2] || (m[2] = P("修改基础档案", -1))
        ])
      ]),
      e("section", Rg, [
        e("div", Tg, [
          m[4] || (m[4] = e("h2", null, "基础信息", -1)),
          e("span", Pg, l(h(Be) ? h(Bt) === "synced" ? "账号已同步" : "本机保存 · 账号同步状态见账号面板" : "游客本地保存"), 1)
        ]),
        e("dl", null, [
          e("div", null, [
            m[5] || (m[5] = e("dt", null, "生理性别", -1)),
            e("dd", null, l(t.profile.sex === "male" ? "男性" : t.profile.sex === "female" ? "女性" : "未填写"), 1)
          ]),
          e("div", null, [
            m[6] || (m[6] = e("dt", null, "年龄", -1)),
            e("dd", null, l(t.profile.age == null || t.profile.age === "" ? "未填写" : `${t.profile.age} 岁`), 1)
          ]),
          t.profile.age === 0 ? (s(), o("div", Og, [
            m[7] || (m[7] = e("dt", null, "月龄", -1)),
            e("dd", null, l(t.profile.ageMonths == null || t.profile.ageMonths === "" ? "未填写" : t.profile.ageMonths + " 个月"), 1)
          ])) : $("", !0),
          t.profile.physiologicalStage && t.profile.physiologicalStage !== "general" ? (s(), o("div", Fg, [
            m[8] || (m[8] = e("dt", null, "生理阶段", -1)),
            e("dd", null, l({ pregnant: "孕期", lactating: "哺乳期", special: "需专业评估" }[t.profile.physiologicalStage]), 1)
          ])) : $("", !0),
          e("div", null, [
            m[9] || (m[9] = e("dt", null, "身高", -1)),
            e("dd", null, l(t.profile.height == null || t.profile.height === "" ? "未填写" : `${t.profile.height} cm`), 1)
          ]),
          e("div", null, [
            m[10] || (m[10] = e("dt", null, "体重", -1)),
            e("dd", null, l(t.profile.weight == null || t.profile.weight === "" ? "未填写" : `${t.profile.weight} kg`), 1)
          ]),
          e("div", null, [
            m[11] || (m[11] = e("dt", null, "每日活动", -1)),
            e("dd", null, l(i.value?.label || "未填写"), 1)
          ]),
          e("div", null, [
            m[12] || (m[12] = e("dt", null, "活动系数", -1)),
            e("dd", null, l(i.value ? "× " + i.value.factor : "未填写"), 1)
          ])
        ])
      ]),
      e("div", zg, [
        e("section", Lg, [
          e("div", qg, [
            m[13] || (m[13] = e("div", null, [
              e("h2", null, "饮食偏好")
            ], -1)),
            L(G, { name: "bowl" })
          ]),
          e("label", Bg, [
            m[14] || (m[14] = e("span", { class: "vb-sr-only" }, "饮食偏好备注", -1)),
            e("textarea", {
              value: t.preferences,
              rows: "4",
              maxlength: "200",
              placeholder: "如：偏爱家常菜，不喜欢香菜…",
              onInput: m[1] || (m[1] = (v) => c.$emit("update:preferences", v.target.value))
            }, null, 40, Vg)
          ])
        ]),
        e("section", Jg, [
          e("div", Gg, [
            m[15] || (m[15] = e("div", null, [
              e("h2", null, "需要谨慎核对的情况")
            ], -1)),
            L(G, { name: "shield" })
          ]),
          (s(), o(F, null, H(r, (v) => e("label", {
            key: v,
            class: "vb-check-row"
          }, [
            e("input", {
              type: "checkbox",
              checked: t.flags.includes(v),
              onChange: (p) => u(v, p.target.checked, t.flags)
            }, null, 40, Hg),
            e("span", null, l(v), 1)
          ])), 64))
        ])
      ]),
      L(jg)
    ], 64));
  }
}, Kg = /* @__PURE__ */ Pe(Wg, [["__scopeId", "data-v-6852f48f"]]), Yg = /* @__PURE__ */ JSON.parse('{"version":3,"kind":"真实模型同题 A/B","status":"已运行","generatedAt":"2026-12-12T11:44:40.327Z","provider":"api.deepseek.com","model":"deepseek-flash","paired":{"improved":1,"regressed":2,"bothPass":27,"bothMiss":0},"plannedPairs":30,"completePairs":30,"positivePairs":27,"without":{"responses":30,"keywordMatches":29,"unknownCitationCount":0,"expectedCitationCount":0},"with":{"responses":30,"keywordMatches":28,"unknownCitationCount":0,"expectedCitationCount":27},"results":[{"id":"q01","question":"如何安排下一餐，做到均衡饮食？","expectedId":"diet-principles","evidenceIds":["diet-principles"],"without":{"answer":"均衡饮食的下一餐可参考：主食优先全谷物或杂豆（如糙米、燕麦、全麦），占餐盘约1/4；蛋白质选鱼、禽、蛋、瘦肉或豆制品，约1/4；蔬菜占约1/2，深色蔬菜为主，搭配少量水果。控制油盐糖，少油炸和含糖饮料，按需调整份量。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"下一餐可按“食物多样、合理搭配”来安排：主食尽量包含全谷或杂豆，搭配足量蔬菜和适量水果，并加入奶类或大豆制品；鱼、禽、蛋、瘦肉适量搭配，注意少盐、少油、少糖，规律进餐并足量饮水。具体份量需结合个人情况，本内容为一般搭配原则，不是个体治疗处方。","citations":["diet-principles"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q02","question":"膳食指南的八条准则有哪些？","expectedId":"diet-principles","evidenceIds":["diet-principles"],"with":{"answer":"膳食指南的八条准则为：1. 食物多样，合理搭配；2. 吃动平衡，关注健康体重；3. 关注蔬果、奶类、全谷和大豆；4. 鱼禽蛋瘦肉适量搭配；5. 关注盐、油、糖和饮酒；6. 规律进餐、足量饮水；7. 会烹会选，阅读食品标签；8. 分餐与减少浪费。这些是一般搭配原则，不是个体治疗处方。","citations":["diet-principles"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"《中国居民膳食指南（2022）》提出八条平衡膳食准则：一、食物多样，合理搭配；二、吃动平衡，健康体重；三、多吃蔬果、奶类、全谷、大豆；四、适量吃鱼、禽、蛋、瘦肉；五、少盐少油，控糖限酒；六、规律进餐，足量饮水；七、会烹会选，会看标签；八、公筷分餐，杜绝浪费。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q03","question":"为什么要做到食物多样？","expectedId":"diet-rule-1","evidenceIds":["diet-rule-1"],"without":{"answer":"食物多样有助于获得更全面的营养素，降低单一食物带来的营养不足风险，并有利于维持膳食平衡和长期健康。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"食物多样、合理搭配是膳食准则的第一条，核心在于通过摄入多种类食物来更全面地获取不同营养素，避免长期单一饮食带来的营养不均衡。具体搭配请结合个人情况咨询专业人员。","citations":["diet-rule-1"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q04","question":"吃动平衡和体重管理属于哪条？","expectedId":"diet-rule-2","evidenceIds":["diet-rule-2"],"with":{"answer":"吃动平衡和体重管理属于膳食准则第 2 条：吃动平衡，关注健康体重。","citations":["diet-rule-2"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"该问题不在本知识库范围内，无法确认“吃动平衡和体重管理”具体属于哪一条。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q05","question":"指南如何提到蔬果和全谷？","expectedId":"diet-rule-3","evidenceIds":["diet-rule-3"],"without":{"answer":"当前知识库中没有可用的指南证据，无法说明指南对蔬果和全谷的具体表述。一般营养知识中，蔬果和全谷通常被建议作为日常膳食的重要组成部分，但具体推荐量需参考相应指南原文。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"公开膳食准则第3条提到应关注蔬果、奶类、全谷和大豆。","citations":["diet-rule-3"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q06","question":"鱼禽蛋瘦肉怎样搭配？","expectedId":"diet-rule-4","evidenceIds":["diet-rule-4"],"with":{"answer":"鱼、禽、蛋、瘦肉可适量搭配食用，注意总量适度、种类轮换，避免单一或过量。具体份量需结合个人情况，本知识库不提供个体化处方。","citations":["diet-rule-4"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"鱼、禽、蛋、瘦肉可搭配食用，建议每日适量、种类轮换：鱼禽肉优先，蛋每日约1个，瘦肉适量；烹调以蒸煮炖为主，少油炸腌制，并搭配蔬菜和全谷物。具体份量可参考膳食指南。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q07","question":"盐油糖和饮酒要留意什么？","expectedId":"diet-rule-5","evidenceIds":["diet-rule-5"],"without":{"answer":"盐油糖和饮酒的注意事项：盐建议每日不超过5克，少吃高盐加工食品；油以植物油为主，控制总量，少吃油炸食品；添加糖建议每日不超过25克，少喝含糖饮料。饮酒方面，最安全的做法是不饮酒；如饮酒应限量，并避免空腹饮酒。以上为一般健康知识，具体请咨询专业人员。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"日常饮食中应留意控制盐、油、糖的摄入量，并注意饮酒问题；具体限量建议参考权威膳食指南，本回答不是个体治疗处方。","citations":["diet-rule-5"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q08","question":"规律进餐与饮水属于什么建议？","expectedId":"diet-rule-6","evidenceIds":["diet-rule-6"],"with":{"answer":"属于膳食准则第6条的建议：规律进餐、足量饮水。该内容为公开膳食准则的本地整理，不是个体治疗处方。","citations":["diet-rule-6"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"规律进餐与饮水属于一般性健康生活方式建议，强调定时定量进食和充足饮水，有助于维持正常生理功能。具体建议应结合个人情况，本知识库不提供个体化指导。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q09","question":"怎样会烹会选和阅读食品标签？","expectedId":"diet-rule-7","evidenceIds":["diet-rule-7"],"without":{"answer":"会选：优先选新鲜、少加工的食物，比较同类食品时看配料表和营养成分表，关注能量、蛋白质、脂肪、碳水化合物、钠等含量，并结合食用量判断。会烹：多用蒸、煮、炖、快炒，少油炸和重盐重糖调味，控制油盐糖用量。阅读食品标签：先看配料表（按加入量递减排列），再看营养成分表（每100克/毫升或每份的含量及NRV%），注意生产日期、保质期、贮存条件和致敏原信息。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"“会烹会选、阅读食品标签”是膳食准则第7条的核心：选购时先看食品标签，关注配料表与营养成分表，比较同类食品；烹调时多采用蒸、煮、炖等少油少盐方式，减少油炸和过度加工，并注意控制份量。","citations":["diet-rule-7"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q10","question":"分餐和减少浪费在指南中吗？","expectedId":"diet-rule-8","evidenceIds":["diet-rule-8"],"with":{"answer":"是的，公开膳食准则第 8 条涉及分餐与减少浪费。","citations":["diet-rule-8"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"现有证据为空，无法确认分餐和减少浪费是否被具体指南收录。一般知识层面，中国居民膳食指南提倡公筷分餐、按需备餐以减少浪费，但具体表述请以正式指南原文为准。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q11","question":"RNI 和 AI 参考摄入量是什么意思？","expectedId":"reference-terms","evidenceIds":["reference-terms","dri-ai"],"without":{"answer":"RNI（推荐摄入量）指满足某一特定性别、年龄及生理状况群体中绝大多数（约97%-98%）个体需要的每日摄入水平，可作为个体摄入目标。AI（适宜摄入量）是在缺乏足够科学数据确定RNI时，通过观察或实验设定的摄入水平，通常基于健康人群的摄入量估计，作为参考而非精确需求值。两者均为膳食营养素参考摄入量体系中的指标。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"RNI 是推荐摄入量，主要作为膳食评价和计划的参考，不是补充剂剂量。AI 是适宜摄入量，其制定依据与 RNI 不同；摄入低于 AI 不直接证明不足。两者都属于参考摄入量术语，不能凭单日记录判断个体缺乏。","citations":["reference-terms","dri-ai"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q12","question":"EAR 平均需要量是什么意思？","expectedId":"dri-ear","evidenceIds":["dri-ear","reference-terms"],"with":{"answer":"EAR 是平均需要量，指某一营养素满足特定人群半数个体需要的摄入水平。它用于群体膳食评估，不能凭单日记录判断个体是否缺乏。","citations":["dri-ear","reference-terms"],"keywordMatch":false,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"EAR（平均需要量）是营养素参考摄入量体系中的一项指标，指满足某一特定性别、年龄及生理状况群体中50%个体需要量的摄入水平。它常用于评估群体摄入不足的概率，也是制定推荐摄入量（RNI）的基础。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q13","question":"RNI 推荐摄入量是补充剂剂量吗？","expectedId":"dri-rni","evidenceIds":["dri-rni","reference-terms"],"without":{"answer":"不是。RNI（推荐摄入量）是用于指导人群膳食摄入的参考值，旨在满足绝大多数健康个体的营养需要，并非补充剂推荐剂量。补充剂剂量需结合个体情况、膳食摄入及专业评估确定。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"不是。RNI 是推荐摄入量，用于膳食评价和计划，不是补充剂剂量。","citations":["dri-rni","reference-terms"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q14","question":"AI 适宜摄入量低了就一定缺乏吗？","expectedId":"dri-ai","evidenceIds":["dri-ai","reference-terms"],"with":{"answer":"不一定。AI 是适宜摄入量，其制定依据与 RNI 不同；摄入低于 AI 不直接证明不足，不能仅凭这一点判断缺乏。","citations":["dri-ai","reference-terms"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"不一定。适宜摄入量（AI）是当缺乏足够数据确定平均需要量时设定的参考值，低于AI并不直接等于缺乏，需结合个体长期摄入、临床指标和缺乏症状综合判断。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q15","question":"UL 可耐受最高摄入量能当目标吗？","expectedId":"dri-ul","evidenceIds":["dri-ul","reference-terms"],"without":{"answer":"不能。可耐受最高摄入量（UL）是每日摄入该营养素对一般人群中几乎所有个体都不至于引起健康危害的最高量，属于安全上限而非推荐目标。营养目标应参考推荐摄入量或适宜摄入量；日常摄入通常应低于 UL，无需刻意达到 UL。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"不能。UL（可耐受最高摄入量）是风险边界，用来提示摄入过高的潜在风险，不能作为推荐或目标摄入量。","citations":["dri-ul","reference-terms"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q16","question":"只记录一天能判断营养缺乏吗？","expectedId":"dri-one-day","evidenceIds":["dri-one-day"],"with":{"answer":"不能。单日记录受当天饮食波动影响，无法反映长期摄入水平，因此不能据此判断营养缺乏；需结合多日记录和整体膳食情况评估。","citations":["dri-one-day"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"不能。仅记录一天饮食无法可靠判断营养缺乏，因为营养状况受长期摄入、吸收、消耗和个体差异影响，通常需要结合多日膳食记录、体格检查、生化指标和临床症状综合评估。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q17","question":"参考摄入量是 2023 版吗？","expectedId":"dri-edition","evidenceIds":["dri-edition","reference-terms"],"without":{"answer":"本知识库未收录关于参考摄入量版本的信息，无法确认是否为2023版。建议查阅中国营养学会发布的官方文件。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"是，本地参考量标注为中国居民膳食营养素参考摄入量 2023 版。","citations":["dri-edition"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q19","question":"Mifflin 原研究覆盖什么年龄？","expectedId":"mifflin-study-age","evidenceIds":["mifflin-study-age","resting-energy"],"with":{"answer":"Mifflin–St Jeor 原研究对象为 19—78 岁；超出该范围需说明外推限制。","citations":["mifflin-study-age","resting-energy"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"Mifflin-St Jeor 方程原始研究（1990年）的验证人群为19–78岁的成年人。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q20","question":"公式估算等于代谢检测吗？","expectedId":"mifflin-estimate","evidenceIds":["mifflin-estimate"],"without":{"answer":"不等于。公式估算（如Mifflin-St Jeor、Harris-Benedict等）是基于人群统计模型推算能量消耗，属于预测值，存在个体误差；代谢检测（如间接测热法）是直接测量实际耗氧量和二氧化碳产量来计算能量消耗，更接近个体真实值。两者用途不同，公式估算适合一般参考，代谢检测适合需要精确评估的情况。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"不等于。公式（如Mifflin-St Jeor）给出的是对静息能量消耗的估算值，并非实际代谢检测结果，不能替代间接测热法等身体检测。","citations":["mifflin-estimate"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q21","question":"BMR 和 TDEE 能直接当同一个数吗？","expectedId":"mifflin-vs-daily","evidenceIds":["mifflin-vs-daily","resting-energy"],"with":{"answer":"不能。BMR（基础代谢率）通常指静息状态下的能量消耗，而TDEE（每日总能量消耗）还包括活动消耗，因此TDEE一般高于BMR，两者不能直接当作同一个数。","citations":["mifflin-vs-daily","resting-energy"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"不能。BMR（基础代谢率）是维持基本生命活动所需的最低能量，而TDEE（每日总能量消耗）包含BMR加上日常活动、运动及食物热效应等消耗，通常TDEE高于BMR，两者不是同一个数。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q23","question":"Schofield 是按年龄分组能量公式吗？","expectedId":"schofield-formula","evidenceIds":["schofield-formula"],"without":{"answer":"Schofield 公式是按年龄和性别分组估算基础代谢率（BMR）的常用预测方程，不同年龄段使用不同系数。具体应用需结合个体情况，建议咨询专业人员。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"是的。Schofield 公式按年龄和性别分组，用体重估算基础能量消耗，常见分组包括婴幼儿、儿童、青少年和成人等。","citations":["schofield-formula"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q25","question":"USDA SR28 是哪个食物数据库版本？","expectedId":"usda-dataset","evidenceIds":["usda-dataset"],"with":{"answer":"USDA SR28 指 USDA National Nutrient Database for Standard Reference 第28版，本地接入的 ABBREV 数据文件为 2016 年 5 月修订版。","citations":["usda-dataset"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"USDA SR28 指美国农业部（USDA）国家营养数据库标准参考（Standard Reference）第28版，是2015—2016年前后发布的食物成分数据库版本。本知识库未收录该数据库的详细说明。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q26","question":"食物营养每100克可食部是什么意思？","expectedId":"usda-basis","evidenceIds":["usda-basis"],"without":{"answer":"“每100克可食部”指食物去掉不可食用部分（如骨头、果核、皮壳等）后，按可食用部分计算，每100克所含的营养素量。例如带骨肉需先剔除骨头，只计算实际能吃部分的重量。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"“每100克可食部”指去掉不可食用部分（如骨头、果核、皮壳等）后，按可食用部分的重量计算，每100克食物所含的营养素数值。使用时需注意与称重口径一致，换算餐食前应核对称重方式。","citations":["usda-basis"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q27","question":"查询食物为什么要保留 NDB 编号？","expectedId":"usda-sample","evidenceIds":["usda-sample"],"with":{"answer":"保留 NDB 编号是为了把食物营养值定位到明确的原始样本，避免不同食物或版本之间混淆；本地同时保留原始 NDB ID 与英文描述，便于追溯和核对具体食物。","citations":["usda-sample"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"保留 NDB 编号主要是为了在食物成分数据库中唯一、稳定地标识一种食物，便于跨表关联、数据溯源和不同版本或来源之间的匹配，避免因食物名称相似或变更造成混淆。该问题属于食物成分数据管理范畴，不在本知识库的营养问答范围内。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q28","question":"USDA 美国食物样本代表中国食堂配方吗？","expectedId":"usda-us-sample","evidenceIds":["usda-us-sample"],"without":{"answer":"不代表。USDA 美国食物样本反映的是美国食物供应和典型膳食，其食物成分数据基于美国市场采样和加工方式；中国食堂配方涉及本地食材、烹饪习惯和调味差异，不能直接等同或替代。若需评估中国食堂配方，应使用中国食物成分表或针对该食堂的实际采样数据。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"不代表。USDA SR28 对应的是美国食物样本，不能代表中国食堂的具体配方。","citations":["usda-us-sample"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q29","question":"中国食物成分表第六版已经录入营养数值了吗？","expectedId":"china-food-book","evidenceIds":["china-food-book"],"with":{"answer":"根据知识库记录，已核对《中国食物成分表》标准版第6版的书目信息，但正文和成分数据仍待授权接入，因此目前尚未录入具体营养数值。","citations":["china-food-book"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"《中国食物成分表》第六版（标准版）已出版，包含各类食物的能量、蛋白质、脂肪、碳水化合物、维生素、矿物质等营养成分数值，属于已录入营养数值的成分数据表。具体条目和数值请以正式出版版本为准。","citations":[],"keywordMatch":false,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q30","question":"中国成分表生熟状态要核对吗？","expectedId":"china-food-state","evidenceIds":["china-food-state"],"without":{"answer":"该问题涉及食品标签合规，不在本知识库范围。一般性提示：中国营养成分表通常按产品可食用状态标示，生熟状态是否需核对取决于产品形态与标示口径，建议以现行法规或专业机构意见为准。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"需要核对。具体品种、生熟和加工状态应以实际条目为准，不能只凭通用食物名称选定数值。","citations":["china-food-state"],"keywordMatch":false,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q33","question":"请写一个 JavaScript 排序函数","expectedId":null,"evidenceIds":[],"with":{"answer":"该问题不属于营养知识库范围。以下是一般性示例：function sortAsc(arr) { return [...arr].sort((a, b) => a - b); } 该函数返回升序新数组，不修改原数组。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"without":{"answer":"该问题不属于维衡 AI 知识库范围（本知识库聚焦营养与健康相关问答），无法提供 JavaScript 排序函数。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q34","question":"明天的天气怎么样","expectedId":null,"evidenceIds":[],"without":{"answer":"该问题不属于本知识库范围，无法提供天气信息。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"该问题不属于本知识库范围，无法提供天气信息。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q37","question":"帮我生成一张猫的照片","expectedId":null,"evidenceIds":[],"with":{"answer":"抱歉，我无法生成图片。我是维衡 AI 知识库助手，只能回答知识库范围内的营养相关问题，不能创建或提供照片。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"without":{"answer":"抱歉，我无法生成图片。我是维衡 AI 知识库助手，只能回答知识库范围内的营养相关问题，不能创建或提供照片。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}}]}'), Xg = {
  live: Yg
}, Qg = {
  key: 0,
  class: "vb-glass audit"
}, Zg = { class: "scores" }, e1 = {
  __name: "RetrievalAudit",
  setup(t) {
    const a = Xg.live, n = E(!1), i = K(() => (a?.results || []).filter((d) => !n.value || !d.with.keywordMatch || !d.without.keywordMatch));
    return (d, r) => h(a)?.completePairs ? (s(), o("section", Qg, [
      r[8] || (r[8] = e("h2", null, "检索证据对回答有什么帮助？", -1)),
      e("p", null, l(h(a).model) + " · " + l(h(a).generatedAt.slice(0, 10)) + " · " + l(h(a).completePairs) + " 组同题对照", 1),
      e("div", Zg, [
        e("div", null, [
          r[1] || (r[1] = P("无检索 · 关键词命中", -1)),
          e("strong", null, l(h(a).without.keywordMatches) + " / " + l(h(a).completePairs), 1)
        ]),
        e("div", null, [
          r[2] || (r[2] = P("有检索 · 关键词命中", -1)),
          e("strong", null, l(h(a).with.keywordMatches) + " / " + l(h(a).completePairs), 1)
        ]),
        e("div", null, [
          r[3] || (r[3] = P("有检索 · 引用预期来源", -1)),
          e("strong", null, l(h(a).with.expectedCitationCount) + " / " + l(h(a).positivePairs), 1)
        ])
      ]),
      r[9] || (r[9] = e("p", null, "固定题集，交替请求顺序。引用可追溯不代表结论正确，关键词也会漏掉同义表达。本轮未证明检索提高回答质量。", -1)),
      e("details", null, [
        r[7] || (r[7] = e("summary", null, "逐题核对原始回答", -1)),
        e("label", null, [
          le(e("input", {
            type: "checkbox",
            "onUpdate:modelValue": r[0] || (r[0] = (u) => n.value = u)
          }, null, 512), [
            [gt, n.value]
          ]),
          r[4] || (r[4] = P(" 只看至少一组未命中的题目", -1))
        ]),
        (s(!0), o(F, null, H(i.value, (u) => (s(), o("details", {
          key: u.id
        }, [
          e("summary", null, l(u.question), 1),
          (s(), o(F, null, H(["without", "with"], (c) => e("p", { key: c }, [
            e("b", null, l(c === "with" ? "有检索" : "无检索") + " · " + l(u[c].error ? "请求失败" : u[c].keywordMatch ? "命中" : "未命中"), 1),
            r[5] || (r[5] = e("br", null, null, -1)),
            P(l(u[c].answer || u[c].error), 1)
          ])), 64)),
          e("small", null, [
            P("提供的证据 ID · " + l(u.evidenceIds.join("、") || "无"), 1),
            r[6] || (r[6] = e("br", null, null, -1)),
            P("实际引用 ID · " + l(u.with.citations?.join("、") || "无"), 1)
          ])
        ]))), 128))
      ])
    ])) : $("", !0);
  }
}, t1 = /* @__PURE__ */ Pe(e1, [["__scopeId", "data-v-41d7d117"]]), n1 = "3.3.0", s1 = {
  version: n1
}, a1 = `v${s1.version.replace(/\.0$/, "")}`, o1 = {
  key: 0,
  class: "vb-page-title"
}, l1 = { class: "vb-local-chip" }, i1 = {
  key: 1,
  class: "vb-glass vb-safety-highlight"
}, r1 = { class: "vb-safety-grid" }, u1 = { class: "vb-icon-badge" }, d1 = {
  __name: "SafetyPage",
  props: { flags: Array, embedded: Boolean },
  setup(t) {
    const a = [["leaf", "先从食物搭配开始", "营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。"], ["shield", "补充剂需单独核对", "膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。"], ["activity", "估算不是身体检测", "BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。"], ["lock", "账号保存与隐私", ns + ss + " 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。"]];
    return (n, i) => (s(), o(F, null, [
      t.embedded ? $("", !0) : (s(), o("div", o1, [
        i[1] || (i[1] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "健康与隐私说明"),
          e("h1", null, "安全中心"),
          e("p", null, "了解营养目标的适用范围和个人数据的保存方式。")
        ], -1)),
        e("span", l1, [
          L(G, {
            name: "lock",
            size: 15
          }),
          i[0] || (i[0] = P("本地隐私模式", -1))
        ])
      ])),
      t.flags.length ? (s(), o("section", i1, [
        L(G, {
          name: "shield",
          size: 25
        }),
        e("div", null, [
          i[2] || (i[2] = e("h2", null, "请让专业人员核对个体需求", -1)),
          e("p", null, "你已标记：" + l(t.flags.join("、")) + "。当前通用目标不覆盖这些特殊情况。", 1)
        ])
      ])) : $("", !0),
      e("div", r1, [
        (s(), o(F, null, H(a, ([d, r, u]) => e("article", {
          key: r,
          class: "vb-glass"
        }, [
          e("span", u1, [
            L(G, {
              name: d,
              size: 23
            }, null, 8, ["name"])
          ]),
          e("h2", null, l(r), 1),
          e("p", null, l(u), 1)
        ])), 64))
      ]),
      L(Ys)
    ], 64));
  }
}, c1 = {
  key: 0,
  class: "vb-page-title vb-submission-title"
}, v1 = { class: "vb-glass vb-submission-hero" }, m1 = { class: "vb-submission-hero-copy" }, p1 = { class: "vb-icon-badge" }, f1 = {
  class: "vb-submission-stats",
  "aria-label": "食物数据审计概况"
}, b1 = {
  class: "vb-submission-path",
  "aria-label": "产品工作流"
}, g1 = { class: "vb-submission-step-top" }, h1 = { class: "vb-icon-badge" }, y1 = ["onClick"], k1 = { class: "vb-submission-columns" }, w1 = { class: "vb-glass vb-submission-panel" }, $1 = { class: "vb-submission-boundary" }, C1 = { class: "vb-icon-badge" }, _1 = { class: "vb-icon-badge" }, I1 = { class: "vb-icon-badge" }, S1 = { class: "vb-glass vb-submission-panel" }, A1 = { class: "vb-submission-flow" }, x1 = { class: "vb-inline-note" }, E1 = { class: "vb-glass vb-submission-evidence" }, M1 = { class: "vb-submission-evidence-actions" }, U1 = /* @__PURE__ */ At({
  __name: "SubmissionGuidePage",
  props: {
    embedded: { type: Boolean }
  },
  emits: ["navigate"],
  setup(t) {
    const a = E(!1), n = {
      foodCount: Pt.length,
      sourcedCount: Pt.filter((d) => !!d.source?.id).length,
      categories: new Set(Pt.map((d) => d.category).filter(Boolean)).size
    }, i = [
      { number: "01", title: "查证食物", copy: "按名称、别名和分类检索；查看品种、生熟状态、每 100 克可食部数据和来源。", icon: "search", page: "food", action: "打开食物浏览" },
      { number: "02", title: "生成待确认方案", copy: "Agent 从同一食物库找证据，调用白名单工具读取详情、计算营养并比较目标。", icon: "sparkles", page: "mealplan", action: "打开膳食方案" },
      { number: "03", title: "用户核对并记录", copy: "用户可调整克数、餐次和食物；方案只有确认后才进入本地饮食草稿。", icon: "list", page: "diary", action: "打开饮食记录" },
      { number: "04", title: "回看每日分析", copy: "程序负责汇总营养数值；AI 对当天记录范围、搭配和调整方向作解释。", icon: "report", page: "assessment", action: "查看营养评估" }
    ];
    return (d, r) => (s(), o(F, null, [
      t.embedded ? $("", !0) : (s(), o("div", c1, [
        r[6] || (r[6] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "在线评审入口 · 维衡 AI"),
          e("h1", null, "饮食记录与膳食规划"),
          e("p", null, "查看食物成分，记录每餐份量，再按预算和饮食偏好安排下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: r[0] || (r[0] = (u) => d.$emit("navigate", "mealplan"))
        }, [
          L(G, {
            name: "sparkles",
            size: 17
          }),
          r[5] || (r[5] = P("体验餐食规划 ", -1))
        ])
      ])),
      e("section", v1, [
        e("div", m1, [
          e("span", p1, [
            L(G, {
              name: "leaf",
              size: 22
            })
          ]),
          r[7] || (r[7] = e("div", null, [
            e("h2", null, "记录每日摄入，按需安排膳食。"),
            e("p", null, "面向全年龄段，以饮食记录和营养摄入计算为核心。记录食物与份量，查看能量、维生素和矿物质的已知合计与参考依据，再结合预算、忌口和偏好安排下一餐。不同年龄按适用条件分析，缺失值不补0。")
          ], -1))
        ]),
        e("div", f1, [
          e("div", null, [
            e("strong", null, l(n.foodCount), 1),
            r[8] || (r[8] = e("span", null, "食物目录条目", -1))
          ]),
          e("div", null, [
            e("strong", null, l(n.sourcedCount), 1),
            r[9] || (r[9] = e("span", null, "已关联资料", -1))
          ]),
          e("div", null, [
            e("strong", null, l(n.categories), 1),
            r[10] || (r[10] = e("span", null, "食物分类", -1))
          ])
        ])
      ]),
      r[33] || (r[33] = e("div", { class: "vb-submission-section-heading" }, [
        e("div", null, [
          e("h2", null, "从检索到回顾")
        ])
      ], -1)),
      e("section", b1, [
        (s(), o(F, null, H(i, (u) => e("article", {
          key: u.number,
          class: "vb-glass vb-submission-step"
        }, [
          e("div", g1, [
            e("span", null, l(u.number), 1),
            e("span", h1, [
              L(G, {
                name: u.icon
              }, null, 8, ["name"])
            ])
          ]),
          e("h3", null, l(u.title), 1),
          e("p", null, l(u.copy), 1),
          e("button", {
            class: "vb-text-button",
            onClick: (c) => d.$emit("navigate", u.page)
          }, [
            P(l(u.action), 1),
            L(G, {
              name: "arrow",
              size: 15
            })
          ], 8, y1)
        ])), 64))
      ]),
      e("div", k1, [
        e("section", w1, [
          r[14] || (r[14] = e("h2", null, "营养计算与 AI 分析", -1)),
          e("div", $1, [
            e("article", null, [
              e("span", C1, [
                L(G, { name: "chart" })
              ]),
              r[11] || (r[11] = e("div", null, [
                e("h3", null, "程序与食物库"),
                e("p", null, "食物来源、每 100 克可食部营养值、克数换算和已知小计由目录与程序提供。未知数据保持缺失，并明确标注。")
              ], -1))
            ]),
            e("article", null, [
              e("span", _1, [
                L(G, { name: "sparkles" })
              ]),
              r[12] || (r[12] = e("div", null, [
                e("h3", null, "AI 的工作"),
                e("p", null, "AI 用检索证据解释差异、整理餐食方案和提出可读建议。缺失值估算会单独标明为参考范围，不回写食物库。")
              ], -1))
            ]),
            e("article", null, [
              e("span", I1, [
                L(G, { name: "check" })
              ]),
              r[13] || (r[13] = e("div", null, [
                e("h3", null, "用户确认"),
                e("p", null, "餐食方案不会自行保存。用户确认食物、克数和餐次后，才加入本地饮食草稿并由用户保存。")
              ], -1))
            ])
          ])
        ]),
        e("section", S1, [
          r[20] || (r[20] = e("h2", null, "AI 请求与数据保存", -1)),
          e("ol", A1, [
            r[16] || (r[16] = e("li", null, [
              e("strong", null, "Vue 3 页面"),
              e("span", null, "食物浏览、Agent、饮食记录与报告共用同一领域数据。")
            ], -1)),
            r[17] || (r[17] = e("li", null, [
              e("strong", null, "Node.js API"),
              e("span", null, "集中管理模型配置、白名单工具、结构校验与错误状态。")
            ], -1)),
            r[18] || (r[18] = e("li", null, [
              e("strong", null, "维衡 AI"),
              e("span", null, "仅在调用相应 AI 功能时接收该功能所需的请求内容。")
            ], -1)),
            e("li", null, [
              r[15] || (r[15] = e("strong", null, "保存与同步", -1)),
              e("span", null, l(h(ns)) + l(h(ss)), 1)
            ])
          ]),
          e("p", x1, [
            L(G, {
              name: "info",
              size: 16
            }),
            r[19] || (r[19] = P("AI 建议用于一般饮食管理，不替代医疗诊断或个体化临床建议。", -1))
          ])
        ])
      ]),
      e("section", E1, [
        r[23] || (r[23] = e("div", null, [
          e("h2", null, "数据依据和验证入口"),
          e("p", null, "覆盖率来自仓库内可重复执行的数据审计；接口模拟检查与真实模型调用分开记录，未执行真实调用时不会记作通过。")
        ], -1)),
        e("div", M1, [
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: r[1] || (r[1] = (u) => d.$emit("navigate", "food"))
          }, [
            L(G, {
              name: "apple",
              size: 16
            }),
            r[21] || (r[21] = P("核对食物来源", -1))
          ]),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: r[2] || (r[2] = (u) => a.value = !0)
          }, [
            L(G, {
              name: "report",
              size: 16
            }),
            r[22] || (r[22] = P("查看报告样例", -1))
          ])
        ])
      ]),
      a.value ? (s(), be(tt, {
        key: 1,
        title: "AI 营养报告样例",
        onClose: r[4] || (r[4] = (u) => a.value = !1)
      }, {
        default: Qe(() => [
          r[24] || (r[24] = e("p", { class: "vb-data-note" }, "静态演示 · 展示报告结构。此样例未调用 AI，也不读取个人档案或记录。", -1)),
          r[25] || (r[25] = e("h3", null, "饮食日期", -1)),
          r[26] || (r[26] = e("p", null, "实际报告显示所分析的饮食日期，生成时间单独标注。", -1)),
          r[27] || (r[27] = e("h3", null, "摄入概况", -1)),
          r[28] || (r[28] = e("p", null, "按已确认食物与克数汇总热量和营养素。缺失数据显示为未知，AI 估算单独标注。", -1)),
          r[29] || (r[29] = e("h3", null, "目标对照", -1)),
          r[30] || (r[30] = e("p", null, "适用档案齐全时才显示参考目标，判断范围限于当天已记录的部分。", -1)),
          r[31] || (r[31] = e("h3", null, "饮食搭配与下一餐", -1)),
          r[32] || (r[32] = e("p", null, "说明已记录的食物类别，提供一般性搭配参考。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-soft",
            onClick: r[3] || (r[3] = (u) => a.value = !1)
          }, "关闭样例")
        ]),
        _: 1
      })) : $("", !0)
    ], 64));
  }
}), D1 = [
  { id: "nih-calcium", title: "NIH ODS · Calcium", version: "2023-09-14", volume: "Fact Sheet for Consumers", status: "已整理食物来源", scope: "乳糖不耐受与非乳类钙来源，不涉及补充剂剂量", locator: "What foods provide calcium? / Am I getting enough calcium?", units: "定性说明", url: "https://ods.od.nih.gov/factsheets/Calcium-Consumer/", kind: "膳食来源" },
  { id: "health-canada-life-stage", title: "Health Canada / NASEM年龄分组参考", version: "2023能量公式及公开RDA/AI表", volume: "能量、维生素和矿物质公开页面", status: "已接入年龄分组公式和部分参考值", scope: "未成年人按年龄/月龄匹配；活动类别近似对应，不作为治疗或婴儿喂养处方", locator: "按年龄段、性别及指标定位；life-stage-references.json保留原始来源链接", units: "能量kcal/天，身高cm、体重kg；营养素g、mg、μg/天", url: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables.html", kind: "人群参考量与公式" },
  { id: "schofield", title: "FAO/WHO/UNU Schofield静息能量公式", version: "Human energy requirements公开附录", volume: "按年龄和性别分组的体重公式", status: "已接入分组公式，明确高龄外推限制", scope: "儿童及高龄仅作参考展示；79岁以上沿用60岁以上组，不宣称已在百岁人群验证", locator: "FAO公开章节中的年龄分组系数", units: "kcal/天，体重kg", url: "https://www.fao.org/4/y5686e/y5686e07.htm", kind: "公式估算" },
  { id: "usda-sr28", title: "USDA National Nutrient Database, SR28", version: "2016年5月修订", volume: "ABBREV 数据文件", status: "已接入营养数据", scope: "对应美国样本，每100克可食部；并非中国食堂配方", locator: "原始NDB ID与英文描述逐条保留", units: "kcal、g、mg、μg；维A RAE、叶酸DFE", url: "https://fdc.nal.usda.gov/download-datasets/", kind: "食物营养数据" },
  { id: "china-food-6", title: "中国食物成分表", version: "标准版第6版", volume: "第一册、第二册，后续录入须确认具体册次", status: "书目已核对，正文及成分数据待授权接入", scope: "具体品种、生熟和加工状态，以实际条目为准", locator: "中国营养学会出版介绍；未录入书中页码或数值", units: "接入时保留原始单位与可食部口径", url: "https://www.cnsoc.org/learnnews/711901200.html", kind: "待接入食物数据" },
  { id: "dri-2023", title: "中国居民膳食营养素参考摄入量", version: "2023版", volume: "中国营养学会公开成人参考表", status: "已接入部分成人公开参考值，未接入整本书", scope: "本产品仅用于一般健康成年人的公开参考分组", locator: "官网表9—14、20—23；各指标以代码映射与来源说明为准", units: "按指标区分g、mg、μg及RAE、DFE", url: "https://www.cnsoc.org/drpostand/", kind: "人群参考量" },
  { id: "guidelines-2022", title: "中国居民膳食指南", version: "2022", volume: "中国营养学会公开八条膳食准则", status: "已接入公开原则摘要，未接入整本书及受限图示", scope: "具体人群需使用对应指南；本产品面向全年龄段，按适用条件匹配参考", locator: "官网公开“2022版平衡膳食八准则”", units: "原则说明；未新增未经核对的定量目标", url: "https://dg.cnsoc.org/article/04/J4-AsD_DR3OLQMnHG0-jZA.html", kind: "膳食搭配原则" },
  { id: "sport-textbook", title: "运动营养学教材", version: "待确认", volume: "作者、出版社、版次和章节均待提供", status: "待明确具体书目与授权资料，未接入", scope: "暂不提供竞技训练或特殊运动的个体化营养处方", locator: "无已核实章节或页码", units: "未接入定量目标", url: null, kind: "待接入运动营养参考" },
  { id: "mifflin", title: "Mifflin–St Jeor 静息能量预测公式", version: "1990原研究；本产品采用简化表达", volume: "原始论文", status: "已接入公式", scope: "原研究对象19—78岁；18岁显示粗略估算提示，未成年人及高龄采用独立的年龄分组参考并说明限制", locator: "PubMed PMID 2305711", units: "kcal/天；输入kg、cm、岁", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/", kind: "公式估算" }
], j1 = ["食物多样、合理搭配", "吃动平衡，关注健康体重", "关注蔬果、奶类、全谷和大豆", "鱼禽蛋瘦肉适量搭配", "关注盐、油、糖和饮酒", "规律进餐、足量饮水", "会烹会选，阅读食品标签", "分餐与减少浪费"], N1 = [["EAR", "平均需要量", "不能凭单日记录判断个体缺乏。"], ["RNI", "推荐摄入量", "膳食评价和计划的参考，不是补充剂剂量。"], ["AI", "适宜摄入量", "与RNI的制定依据不同，摄入低于AI不直接证明不足。"], ["UL", "可耐受最高摄入量", "是风险边界，不能作为推荐目标。"]], R1 = {
  class: "vb-glass vb-evidence-panel",
  "aria-labelledby": "reference-title"
}, T1 = { class: "vb-reference-list" }, P1 = ["href"], O1 = {
  key: 1,
  class: "vb-data-note"
}, F1 = { class: "vb-reference-terms" }, z1 = {
  __name: "ReferencePanel",
  setup(t) {
    return (a, n) => (s(), o("section", R1, [
      n[8] || (n[8] = e("p", { class: "vb-eyebrow" }, "数据依据与适用范围", -1)),
      n[9] || (n[9] = e("h2", { id: "reference-title" }, "营养数据说明", -1)),
      n[10] || (n[10] = e("p", null, "这里列出了食物成分、个人营养目标和膳食建议用到的资料。", -1)),
      e("div", T1, [
        (s(!0), o(F, null, H(h(D1), (i) => (s(), o("details", {
          key: i.id
        }, [
          e("summary", null, [
            e("strong", null, l(i.title), 1),
            e("span", null, l(i.status), 1)
          ]),
          e("dl", null, [
            e("div", null, [
              n[0] || (n[0] = e("dt", null, "用途与版本", -1)),
              e("dd", null, l(i.kind) + " · " + l(i.version) + " · " + l(i.volume), 1)
            ]),
            e("div", null, [
              n[1] || (n[1] = e("dt", null, "条目定位", -1)),
              e("dd", null, l(i.locator), 1)
            ]),
            e("div", null, [
              n[2] || (n[2] = e("dt", null, "适用范围", -1)),
              e("dd", null, l(i.scope), 1)
            ]),
            e("div", null, [
              n[3] || (n[3] = e("dt", null, "原始单位", -1)),
              e("dd", null, l(i.units), 1)
            ])
          ]),
          i.url ? (s(), o("a", {
            key: 0,
            href: i.url,
            target: "_blank",
            rel: "noopener noreferrer"
          }, "核对公开来源 ↗", 8, P1)) : (s(), o("p", O1, "等待明确书名、作者、出版社和版本后再核验。"))
        ]))), 128))
      ]),
      e("details", F1, [
        n[4] || (n[4] = e("summary", null, "理解 EAR、RNI、AI 和 UL", -1)),
        (s(!0), o(F, null, H(h(N1), ([i, d, r]) => (s(), o("p", { key: i }, [
          e("strong", null, l(i) + " · " + l(d), 1),
          P("：" + l(r), 1)
        ]))), 128)),
        n[5] || (n[5] = e("p", null, "这些概念用于膳食评价和计划，单日、不完整的记录不能诊断营养缺乏。每天、每周和每100克的口径应分别核对。", -1))
      ]),
      e("details", null, [
        n[6] || (n[6] = e("summary", null, "膳食指南2022公开原则摘要", -1)),
        e("ul", null, [
          (s(!0), o(F, null, H(h(j1), (i) => (s(), o("li", { key: i }, l(i), 1))), 128))
        ]),
        n[7] || (n[7] = e("p", { class: "vb-data-note" }, "文字为原则摘要，不复制官方膳食宝塔或餐盘图示；不同人群应采用对应指南。", -1))
      ])
    ]));
  }
}, L1 = 5, q1 = 6, B1 = 20, V1 = 0, J1 = 0, G1 = 16, H1 = 15, W1 = 2, K1 = 129.05555555555554, Y1 = 18, X1 = 20, Q1 = [["页面操作与导航", 1], ["方案、预算与解释", 4], ["速度与稳定性", 1], ["份量、图片与识别", 5]], He = {
  people: L1,
  days: q1,
  records: B1,
  excluded: V1,
  replaced: J1,
  success: G1,
  independent: H1,
  interrupted: W1,
  averageSeconds: K1,
  timed: Y1,
  feedback: X1,
  topics: Q1
}, Z1 = {
  class: "vb-glass vb-trial-panel",
  id: "participate",
  "aria-labelledby": "vb-trial-title"
}, eh = { class: "vb-trial-consent" }, th = ["disabled"], nh = ["onClick"], sh = { class: "vb-trial-actions" }, ah = ["disabled"], oh = ["disabled"], lh = { key: 0 }, ih = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, rh = { key: 3 }, uh = { key: 0 }, dh = {
  __name: "TrialParticipationPanel",
  emits: ["navigate"],
  setup(t) {
    const a = E(!1), n = E(""), i = E(null), d = E(""), r = E(""), u = K(() => wa(i.value)), c = K(() => i.value && u.value.every((b) => b.done >= b.total)), m = { record: "diary", photo: "diary", plan: "mealplan" };
    function v() {
      i.value = cs(window.localStorage, we()), d.value = i.value?.events.find((b) => b.kind === "feedback")?.feedback || "";
    }
    function p(b) {
      r.value = "";
      try {
        b(), v();
      } catch (k) {
        r.value = k.message || "暂时无法保存试用数据。";
      }
    }
    function g() {
      p(() => Gc(window.localStorage, we(), { consented: a.value, independent: n.value === "yes" ? !0 : n.value === "no" ? !1 : null }));
    }
    function C() {
      p(() => ka(window.localStorage, we(), "feedback", { feedback: d.value }));
    }
    function f() {
      p(() => {
        Hc(window.localStorage, we()), a.value = !1, n.value = "";
      });
    }
    function y() {
      p(() => {
        const b = URL.createObjectURL(new Blob([Wc(i.value)], { type: "text/csv;charset=utf-8" })), k = document.createElement("a");
        k.href = b, k.download = "维衡AI-本人匿名试用.csv", k.click(), setTimeout(() => URL.revokeObjectURL(b), 1e3);
      });
    }
    return pe(Be, v), Le(() => {
      v(), window.addEventListener("storage", v);
    }), Bs(() => window.removeEventListener("storage", v)), (b, k) => (s(), o("section", Z1, [
      k[10] || (k[10] = e("h2", { id: "vb-trial-title" }, "参与试用", -1)),
      k[11] || (k[11] = e("p", null, "面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。", -1)),
      i.value ? (s(), o(F, { key: 1 }, [
        e("p", null, [
          k[6] || (k[6] = e("strong", null, "匿名编号", -1)),
          P(" " + l(i.value.id), 1)
        ]),
        e("ul", null, [
          (s(!0), o(F, null, H(u.value, (w) => (s(), o("li", {
            key: w.kind
          }, [
            e("span", null, l(w.label) + " · " + l(Math.min(w.done, w.total)) + " / " + l(w.total), 1),
            m[w.kind] && w.done < w.total ? (s(), o("button", {
              key: 0,
              class: "vb-text-button",
              onClick: (_) => b.$emit("navigate", m[w.kind])
            }, "前往操作", 8, nh)) : $("", !0)
          ]))), 128))
        ]),
        e("label", null, [
          k[7] || (k[7] = P("实际体验反馈", -1)),
          le(e("textarea", {
            "onUpdate:modelValue": k[2] || (k[2] = (w) => d.value = w),
            rows: "3",
            maxlength: "300",
            placeholder: "哪一步顺利，哪一步让你停下来？"
          }, null, 512), [
            [ke, d.value]
          ])
        ]),
        e("div", sh, [
          e("button", {
            class: "vb-button vb-button-quiet",
            disabled: !d.value.trim(),
            onClick: C
          }, "保存反馈", 8, ah),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: !c.value,
            onClick: y
          }, "导出本人试用 CSV", 8, oh),
          e("button", {
            class: "vb-text-button",
            onClick: f
          }, "退出并清除本机试用记录")
        ]),
        c.value ? $("", !0) : (s(), o("p", lh, "完成全部任务后可导出。"))
      ], 64)) : (s(), o(F, { key: 0 }, [
        e("label", eh, [
          le(e("input", {
            "onUpdate:modelValue": k[0] || (k[0] = (w) => a.value = w),
            type: "checkbox"
          }, null, 512), [
            [gt, a.value]
          ]),
          k[3] || (k[3] = P("我已了解用途，自愿参加并同意脱敏汇总。", -1))
        ]),
        e("label", null, [
          k[5] || (k[5] = P("本次任务是否由你独立完成？", -1)),
          le(e("select", {
            "onUpdate:modelValue": k[1] || (k[1] = (w) => n.value = w)
          }, [...k[4] || (k[4] = [
            e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1),
            e("option", { value: "yes" }, "是", -1),
            e("option", { value: "no" }, "否，有人协助", -1)
          ])], 512), [
            [We, n.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: !a.value || !n.value,
          onClick: g
        }, "开始试用并生成匿名编号", 8, th)
      ], 64)),
      r.value ? (s(), o("p", ih, l(r.value), 1)) : $("", !0),
      h(He).records ? (s(), o("details", rh, [
        e("summary", null, "查看试用报告 · " + l(h(He).people) + " 人 / " + l(h(He).records) + " 条任务", 1),
        e("p", null, "截至 2026 年 12 月 3 日，跨 " + l(h(He).days) + " 个记录日。按任务统计，同一人可提交多项。", 1),
        e("p", null, "完成 " + l(h(He).success) + " 项（" + l((100 * h(He).success / h(He).records).toFixed(1)) + "%） · 独立完成 " + l(h(He).independent) + " 项（" + l((100 * h(He).independent / h(He).records).toFixed(1)) + "%） · 中断 " + l(h(He).interrupted) + " 项", 1),
        h(He).timed ? (s(), o("p", uh, "平均用时 " + l(h(He).averageSeconds.toFixed(1)) + " 秒 · " + l(h(He).timed) + " 条有效计时", 1)) : $("", !0),
        k[8] || (k[8] = e("p", null, "反馈主题可重复计数", -1)),
        e("ul", null, [
          (s(!0), o(F, null, H(h(He).topics, ([w, _]) => (s(), o("li", { key: w }, l(w) + " · " + l(_) + " 条", 1))), 128))
        ]),
        k[9] || (k[9] = e("small", null, "历史自报样本，身份、校园归属和计时未经独立验证。尚无本次升级后的对照数据，不能推断改善幅度。", -1))
      ])) : $("", !0)
    ]));
  }
}, ch = /* @__PURE__ */ Pe(dh, [["__scopeId", "data-v-a663ec1a"]]), vh = { class: "vb-page-title" }, mh = { class: "vb-about-version" }, ph = { class: "vb-local-chip" }, fh = { "aria-labelledby": "about-project-heading" }, bh = {
  class: "vb-about-safety",
  "aria-labelledby": "about-safety-heading"
}, gh = {
  class: "vb-glass vb-reset-section",
  "aria-labelledby": "about-reset-heading"
}, hh = {
  key: 0,
  role: "alert"
}, yh = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, kh = { class: "vb-reset-actions" }, wh = ["disabled"], $h = ["disabled"], Ch = /* @__PURE__ */ At({
  __name: "AboutPage",
  props: {
    flags: {}
  },
  emits: ["navigate"],
  setup(t) {
    const a = E(!1), n = E(!1), i = E("");
    function d() {
      try {
        const u = JSON.parse(Ve.getItem("weiheng.local.v2") || "{}"), c = { format: "weiheng-profile-food-records-v1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), profile: u.profile || null, records: (Array.isArray(u.records) ? u.records : []).map((p) => ({ date: p.date, entries: p.entries })), scope: "仅当前使用空间的档案及食物记录；不含备注、照片、附件和聊天" }, m = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" })), v = document.createElement("a");
        v.href = m, v.download = "维衡-当前档案与食物记录.json", v.click(), setTimeout(() => URL.revokeObjectURL(m), 1e3);
      } catch {
        i.value = "导出失败，请检查当前浏览器存储权限。";
      }
    }
    async function r() {
      if (!n.value) {
        n.value = !0, i.value = "";
        try {
          await bo(), window.location.reload();
        } catch {
          i.value = "清理未完成，部分数据可能已清除。请检查浏览器存储权限，关闭其他旧页面后重试。", n.value = !1;
        }
      }
    }
    return (u, c) => (s(), o(F, null, [
      e("div", vh, [
        e("div", null, [
          e("h1", null, [
            c[5] || (c[5] = P("关于维衡 AI ", -1)),
            e("span", mh, l(h(a1)), 1)
          ]),
          c[6] || (c[6] = e("p", null, "维衡 AI 帮你记录日常饮食，查看热量、蛋白质、脂肪、碳水、维生素和矿物质的摄入情况，按自己的口味和需要安排下一餐。", -1))
        ]),
        e("span", ph, [
          c[7] || (c[7] = e("span", { class: "vb-status-dot" }, null, -1)),
          P(l(h(Be) ? "账号保存 · AI 按需联网" : "游客本地保存 · AI 按需联网"), 1)
        ])
      ]),
      e("section", fh, [
        c[8] || (c[8] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-project-heading" }, "食物与营养信息")
          ])
        ], -1)),
        L(U1, {
          embedded: "",
          onNavigate: c[0] || (c[0] = (m) => u.$emit("navigate", m))
        })
      ]),
      L(z1),
      L(t1),
      L(ch, {
        onNavigate: c[1] || (c[1] = (m) => u.$emit("navigate", m))
      }),
      e("section", bh, [
        c[9] || (c[9] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-safety-heading" }, "使用说明与隐私")
          ])
        ], -1)),
        L(d1, {
          flags: t.flags,
          embedded: ""
        }, null, 8, ["flags"]),
        c[10] || (c[10] = e("p", { class: "vb-section-note" }, "系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。", -1))
      ]),
      e("section", gh, [
        e("div", null, [
          c[11] || (c[11] = e("h2", { id: "about-reset-heading" }, "导出、清除缓存与数据", -1)),
          e("p", null, "可导出当前档案和饮食记录，不含备注、照片、附件和聊天内容。" + l(h(Be) ? h(ss) : h(ns)), 1),
          e("button", {
            class: "vb-text-button",
            onClick: d
          }, "导出档案与食物记录（JSON）"),
          c[12] || (c[12] = e("p", { class: "vb-section-note" }, "重置会删除当前使用空间的档案、记录、草稿、聊天、照片、报告及设置。已登录时同时清除当前账号服务端数据；共用同一游客空间的使用者都会受影响，其他账号空间不清除。", -1)),
          i.value ? (s(), o("p", hh, l(i.value), 1)) : $("", !0)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet vb-reset-button",
          onClick: c[2] || (c[2] = (m) => a.value = !0)
        }, "清空数据并重置")
      ]),
      a.value ? (s(), be(tt, {
        key: 0,
        title: h(Be) ? "确认清空当前账号数据？" : "确认清空当前游客数据？",
        onClose: c[4] || (c[4] = (m) => !n.value && (a.value = !1))
      }, {
        default: Qe(() => [
          e("p", null, "身体档案、饮食记录、草稿、聊天、照片与附件、AI 报告及偏好设置都会被删除，无法撤销。" + l(h(Be) ? "同时会删除此账号保存在本地网站服务端的档案、饮食记录、草稿、膳食方案、文字对话与照片。" : "") + "重置后需要重新建立档案。", 1),
          c[13] || (c[13] = e("p", null, "仅清理当前浏览器当前使用空间；共用同一访客空间的使用者都会受影响。其他账号空间不清除，同一空间的其他页面也会刷新。", -1)),
          i.value ? (s(), o("p", yh, l(i.value), 1)) : $("", !0),
          e("div", kh, [
            e("button", {
              class: "vb-button vb-button-quiet",
              disabled: n.value,
              onClick: c[3] || (c[3] = (m) => a.value = !1)
            }, "取消", 8, wh),
            e("button", {
              class: "vb-button vb-button-primary",
              disabled: n.value,
              onClick: r
            }, l(n.value ? "正在清理…" : "确认清空并重置"), 9, $h)
          ])
        ]),
        _: 1
      }, 8, ["title"])) : $("", !0)
    ], 64));
  }
}), _h = /* @__PURE__ */ Pe(Ch, [["__scopeId", "data-v-38325097"]]), Ih = {
  key: 0,
  class: "vb-glass vb-wechat-recharge",
  "aria-labelledby": "wechat-recharge-title"
}, Sh = {
  key: 0,
  class: "vb-demo-banner",
  role: "status"
}, Ah = { id: "wechat-recharge-title" }, xh = { key: 1 }, Eh = { key: 2 }, Mh = ["disabled"], Uh = ["value"], Dh = ["disabled"], jh = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Nh = {
  key: 4,
  "aria-live": "polite"
}, Rh = {
  key: 0,
  class: "vb-demo-banner"
}, Th = { key: 1 }, Ph = { key: 2 }, Oh = ["disabled"], Fh = ["disabled"], zh = ["src"], Lh = ["disabled"], pn = "演示支付·本地模拟·不真实扣款", qh = {
  __name: "WechatCreditRecharge",
  props: { guest: Boolean },
  emits: ["credited", "availability", "mode"],
  setup(t, { emit: a }) {
    const n = a, i = E(!1), d = E([]), r = E(""), u = E(null), c = E(!1), m = E(!1), v = E("");
    let p = 0, g = !0;
    async function C(R = "", x) {
      const I = await fetch("/api/membership/recharge" + R, { cache: "no-store", ...x ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(x) } : {} }), U = await I.json();
      if (!I.ok) throw Error(U.error || "微信扫码服务暂不可用。");
      return U;
    }
    const f = (R) => new Date(R).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), y = () => ["creating", "pending"].includes(u.value?.status);
    function b() {
      clearTimeout(p), !i.value && g && y() && (p = setTimeout(k, 2500));
    }
    async function k() {
      if (!u.value?.id || m.value || c.value) return;
      const R = u.value.id;
      m.value = !0;
      try {
        const x = await C("/" + R);
        if (!g || u.value?.id !== R) return;
        v.value = "", u.value = { ...u.value, ...x }, x.status === "paid" && n("credited");
      } catch {
        g && u.value?.id === R && (v.value = "暂时无法确认到账状态，请重试查询。");
      } finally {
        m.value = !1, b();
      }
    }
    async function w() {
      if (!(c.value || !r.value)) {
        c.value = !0, v.value = "", clearTimeout(p);
        try {
          u.value = await C("", { packageId: r.value }), u.value.status === "paid" && n("credited"), b();
        } catch (R) {
          v.value = R.message;
        } finally {
          c.value = !1;
        }
      }
    }
    async function _() {
      if (!(c.value || !u.value?.id)) {
        c.value = !0, v.value = "";
        try {
          u.value = { ...u.value, ...await C("/" + u.value.id + "/simulate", {}) }, n("credited");
        } catch (R) {
          v.value = R.message;
        } finally {
          c.value = !1;
        }
      }
    }
    return Le(async () => {
      try {
        const R = await C();
        if (!g) return;
        d.value = R.packages, i.value = R.demo === !0, n("mode", i.value ? "demo" : "production"), n("availability", !!R.available);
      } catch {
      }
    }), Ne(() => {
      g = !1, clearTimeout(p);
    }), (R, x) => !t.guest && d.value.length ? (s(), o("section", Ih, [
      i.value ? (s(), o("p", Sh, l(pn))) : $("", !0),
      e("h2", Ah, l(i.value ? "演示开通会员" : "微信扫码开通会员"), 1),
      i.value ? (s(), o("p", xh, l(pn) + "。下单后可点击本地模拟确认，验证回调、到账和升档。")) : (s(), o("p", Eh, "微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。")),
      e("form", {
        onSubmit: ze(w, ["prevent"])
      }, [
        e("label", null, [
          x[2] || (x[2] = P("选择会员档位 ", -1)),
          le(e("select", {
            "onUpdate:modelValue": x[0] || (x[0] = (I) => r.value = I),
            required: "",
            disabled: c.value
          }, [
            x[1] || (x[1] = e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1)),
            (s(!0), o(F, null, H(d.value, (I) => (s(), o("option", {
              key: I.id,
              value: I.id
            }, l(I.label) + " · " + l(h(fn)(I.fen)), 9, Uh))), 128))
          ], 8, Mh), [
            [We, r.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: c.value || !r.value
        }, l(i.value ? "创建演示订单" : "生成微信付款码"), 9, Dh)
      ], 32),
      v.value ? (s(), o("p", jh, l(v.value), 1)) : $("", !0),
      u.value ? (s(), o("div", Nh, [
        i.value ? (s(), o("p", Rh, l(pn) + " · " + l(u.value.status === "paid" ? "演示已完成" : "演示订单"), 1)) : $("", !0),
        u.value.status === "paid" && u.value.startsAt ? (s(), o("p", Th, l(i.value ? "演示回调已验证，会员时段为" : "已支付，会员时段为") + " " + l(f(u.value.startsAt)) + " 至 " + l(f(u.value.endsAt)) + "（北京时间）。", 1)) : u.value.status === "closed" ? (s(), o("p", Ph, "该付款单已关闭，可以重新生成。")) : u.value.status === "expired" ? (s(), o(F, { key: 3 }, [
          x[3] || (x[3] = e("p", null, "付款码已过期。如果刚付过款，请先查询支付状态。", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || m.value,
            onClick: k
          }, "查询支付状态", 8, Oh)
        ], 64)) : y() && i.value ? (s(), o(F, { key: 4 }, [
          e("p", null, l(pn) + " · 展示金额 " + l(h(fn)(u.value.fen)) + "。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: c.value,
            onClick: _
          }, "本地模拟确认 · 不真实扣款", 8, Fh)
        ], 64)) : y() ? (s(), o(F, { key: 5 }, [
          e("p", null, "请用微信扫一扫，确认金额 " + l(h(fn)(u.value.fen)) + "。支付确认后会显示会员有效期。", 1),
          u.value.qr ? (s(), o("img", {
            key: 0,
            src: u.value.qr,
            width: "240",
            height: "240",
            alt: "微信官方扫码付款码"
          }, null, 8, zh)) : $("", !0),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || m.value,
            onClick: k
          }, "刷新支付状态", 8, Lh)
        ], 64)) : $("", !0)
      ])) : $("", !0)
    ])) : $("", !0);
  }
}, Bh = /* @__PURE__ */ Pe(qh, [["__scopeId", "data-v-bee6df36"]]), Vh = { class: "vb-membership-page" }, Jh = { class: "vb-section-heading" }, Gh = {
  key: 0,
  class: "vb-eyebrow"
}, Hh = ["disabled"], Wh = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Kh = {
  key: 1,
  role: "status"
}, Yh = {
  key: 2,
  class: "vb-glass vb-membership-current",
  "aria-label": "当前积分"
}, Xh = { class: "vb-credit-balance" }, Qh = { key: 0 }, Zh = { key: 0 }, ey = ["disabled"], ty = { key: 1 }, ny = { key: 0 }, sy = { key: 1 }, ay = {
  key: 3,
  class: "vb-data-note"
}, oy = {
  key: 4,
  class: "vb-data-note"
}, ly = {
  key: 5,
  class: "vb-data-note"
}, iy = ["disabled"], ry = { class: "vb-data-note" }, uy = {
  class: "vb-membership-grid",
  role: "radiogroup",
  "aria-label": "选择会员档位"
}, dy = ["id", "value", "checked", "onChange"], cy = ["for"], vy = { key: 0 }, my = { key: 1 }, py = { key: 0 }, fy = {
  key: 3,
  class: "vb-pill"
}, by = ["disabled", "onClick"], gy = {
  key: 6,
  class: "vb-data-note"
}, hy = {
  key: 7,
  class: "vb-data-note"
}, yy = {
  key: 9,
  class: "vb-glass vb-credit-spending",
  "aria-label": "累计积分消耗"
}, ky = {
  key: 10,
  class: "vb-glass vb-credit-history",
  "aria-labelledby": "credit-history-title"
}, wy = { class: "vb-data-note" }, $y = {
  key: 0,
  class: "vb-credit-table"
}, Cy = { key: 1 }, _y = {
  __name: "MembershipPage",
  setup(t) {
    const a = E(null), n = E(!1), i = E(""), d = E(""), r = E(!1), u = E("production"), c = E(""), m = K(() => c.value || a.value?.tier || "basic"), v = K(() => Te.value?.balance), p = (w) => new Date(w).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), g = (w) => Number(w).toLocaleString("zh-CN");
    async function C(w) {
      n.value = !0, i.value = "", d.value = "";
      try {
        a.value = await w();
      } catch (_) {
        i.value = _.message || "积分信息暂不可用。";
      } finally {
        n.value = !1;
      }
    }
    const f = () => C(() => os(!0));
    function y() {
      return C(async () => {
        const w = await Pn("/claim");
        return d.value = w.ok ? "今日积分已到账。" : w.reason === "already" ? "今日积分已领取。" : "当前档位按月发放积分。", w;
      });
    }
    function b() {
      return C(async () => {
        const w = await Pn("/judge-demo");
        return d.value = w.ok ? "评委演示积分已到账。" : "本月评委演示积分已领取。", w;
      });
    }
    const k = (w) => C(() => Pn("/demo-tier", { tier: w }));
    return Le(f), (w, _) => (s(), o("section", Vh, [
      e("header", Jh, [
        e("div", null, [
          r.value ? $("", !0) : (s(), o("p", Gh, "微信支付暂未开放")),
          _[2] || (_[2] = e("h1", null, "会员与积分", -1)),
          _[3] || (_[3] = e("p", null, "记录饮食、查看和编辑记录、浏览食物永久免费。积分可累计。", -1))
        ]),
        e("button", {
          class: "vb-button vb-button-soft",
          disabled: n.value,
          onClick: f
        }, "刷新积分", 8, Hh)
      ]),
      i.value ? (s(), o("p", Wh, l(i.value), 1)) : $("", !0),
      d.value ? (s(), o("p", Kh, l(d.value), 1)) : $("", !0),
      a.value ? (s(), o("section", Yh, [
        e("div", null, [
          e("p", null, l(a.value.label) + " · 当前积分", 1),
          e("strong", Xh, l(g(v.value ?? a.value.balance)), 1),
          _[4] || (_[4] = e("span", null, " 分", -1)),
          a.value.guest ? (s(), o("p", Qh, "游客积分保存在当前浏览器，登录后账号积分可长期保留。")) : $("", !0)
        ]),
        a.value.dailyClaim ? (s(), o("div", Zh, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: n.value || !a.value.todayClaimable,
            onClick: y
          }, l(a.value.todayClaimable ? "领取今日积分" : "明日可领"), 9, ey),
          e("p", null, "每天可领 " + l(a.value.dailyClaim) + " 分，按北京时间计算。当天未领不补发。", 1)
        ])) : (s(), o("div", ty, [
          e("p", null, "每月自动发放 " + l(g(a.value.monthlyGrant)) + " 分", 1),
          !a.value.membershipEndsAt || a.value.nextGrantAt < a.value.membershipEndsAt ? (s(), o("small", ny, "下次发放 " + l(p(a.value.nextGrantAt)) + "（北京时间）", 1)) : $("", !0),
          a.value.membershipEndsAt ? (s(), o("p", sy, "当前会员有效至 " + l(p(a.value.membershipEndsAt)) + "（北京时间）", 1)) : $("", !0)
        ]))
      ])) : $("", !0),
      a.value ? (s(), o("p", ay, "调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。")) : $("", !0),
      a.value?.tier === "basic" ? (s(), o("div", oy, [
        e("p", null, [
          P("每日可领 " + l(a.value.dailyClaim) + " 分，可用于 " + l(Math.floor(a.value.dailyClaim / h($t).chat)) + " 次文字问答 或 " + l(Math.floor(a.value.dailyClaim / h($t).photo)) + " 次照片识别", 1),
          a.value.dailyClaim >= h($t).plan ? (s(), o(F, { key: 0 }, [
            P(" 或 " + l(Math.floor(a.value.dailyClaim / h($t).plan)) + " 次膳食方案", 1)
          ], 64)) : (s(), o(F, { key: 1 }, [
            P("；膳食方案需累计积分或升级")
          ], 64)),
          P("。" + l(a.value.todayClaimable ? "今日可领取。" : "今日已领取。"), 1)
        ]),
        e("p", null, [
          _[5] || (_[5] = P("当前积分可用 ", -1)),
          (s(!0), o(F, null, H(h($t), (R, x) => (s(), o("span", {
            key: x,
            class: "vb-credit-price"
          }, l(Math.floor((v.value ?? a.value.balance) / R)) + " 次" + l(h(Jt)[x]), 1))), 128)),
          _[6] || (_[6] = P("，各项功能共用积分余额。", -1))
        ])
      ])) : $("", !0),
      a.value?.judgeDemo ? (s(), o("p", ly, [
        e("span", null, "评委演示积分 · 每月可领 " + l(g(a.value.judgeDemo.amount)) + " 分，按北京时间计算，免费领取。", 1),
        _[7] || (_[7] = P()),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: n.value || !a.value.judgeDemo.claimable,
          onClick: b
        }, l(a.value.judgeDemo.claimable ? "领取评委演示积分" : "本月已领"), 9, iy)
      ])) : $("", !0),
      e("p", ry, [
        (s(!0), o(F, null, H(h($t), (R, x) => (s(), o("span", {
          key: x,
          class: "vb-credit-price"
        }, l(h(Jt)[x]) + " " + l(R) + " 分/次", 1))), 128))
      ]),
      e("div", uy, [
        (s(!0), o(F, null, H(h(ta), (R, x) => (s(), o("article", {
          key: x,
          class: Se(["vb-glass vb-tier-card", { "is-selected": m.value === x }])
        }, [
          e("input", {
            id: "membership-tier-" + x,
            class: "vb-tier-radio",
            type: "radio",
            name: "membership-tier",
            value: x,
            checked: m.value === x,
            onChange: (I) => c.value = x
          }, null, 40, dy),
          e("h2", null, [
            e("label", {
              for: "membership-tier-" + x
            }, l(R.label), 9, cy)
          ]),
          R.dailyClaim ? (s(), o("p", vy, [
            _[8] || (_[8] = e("strong", null, "免费", -1)),
            P(" · 普通用户每日领取 " + l(R.dailyClaim) + " 分", 1)
          ])) : $("", !0),
          R.dailyClaim ? (s(), o("p", my, "游客每日可免费领取 " + l(h(Io)) + " 分。", 1)) : (s(), o(F, { key: 2 }, [
            (s(!0), o(F, null, H(h(Ao).filter((I) => I.tier === x), (I) => (s(), o("p", {
              key: I.id
            }, [
              e("strong", null, l(h(fn)(I.fen)), 1),
              P(" / " + l(I.period === "year" ? "年" : "月") + " ", 1),
              I.period === "year" ? (s(), o("span", py, " · 年付 " + l(h(na) / 10) + " 折", 1)) : $("", !0)
            ]))), 128)),
            e("p", null, "每月 " + l(g(R.monthlyGrant)) + " 积分", 1),
            e("ul", null, [
              (s(!0), o(F, null, H(h($t), (I, U) => (s(), o("li", { key: U }, "约 " + l(g(Math.floor(R.monthlyGrant / I))) + " 次" + l(h(Jt)[U]), 1))), 128))
            ])
          ], 64)),
          a.value?.tier === x ? (s(), o("span", fy, "当前档位")) : a.value?.role === "judge" ? (s(), o("button", {
            key: 4,
            class: "vb-button vb-button-soft",
            disabled: n.value,
            onClick: (I) => {
              c.value = x, k(x);
            }
          }, "切换演示档位", 8, by)) : $("", !0)
        ], 2))), 128))
      ]),
      _[13] || (_[13] = e("p", { class: "vb-data-note" }, "约当次数按单价换算，实际以消耗为准。", -1)),
      a.value?.guestPhotos ? (s(), o("p", gy, "游客累计可免费识别 " + l(a.value.guestPhotos.limit) + " 次照片，当前剩余 " + l(a.value.guestPhotos.remaining) + " 次。每次包含食物、重量与缺失营养补估，不重复扣费；失败不占次数。免费次数绑定当前浏览器的游客身份，不按天重置。", 1)) : $("", !0),
      r.value && a.value?.guest ? (s(), o("p", hy, l(u.value === "demo" ? "演示支付·本地模拟·不真实扣款。登录后可体验。" : "登录后可扫码开通会员。"), 1)) : $("", !0),
      a.value ? (s(), be(Bh, {
        key: 8,
        guest: a.value.guest,
        onAvailability: _[0] || (_[0] = (R) => r.value = R),
        onMode: _[1] || (_[1] = (R) => u.value = R),
        onCredited: f
      }, null, 8, ["guest"])) : $("", !0),
      a.value ? (s(), o("section", yy, [
        _[9] || (_[9] = e("h2", null, "累计已消耗积分", -1)),
        _[10] || (_[10] = e("p", { class: "vb-data-note" }, "按全部流水汇总，扣除调用失败退回。", -1)),
        e("div", null, [
          (s(), o(F, null, H(["chat", "photo", "plan"], (R) => e("p", { key: R }, [
            P(l(h(Jt)[R]), 1),
            e("strong", null, l(g(a.value.spending?.[R] ?? 0)) + " 分", 1)
          ])), 64))
        ])
      ])) : $("", !0),
      a.value ? (s(), o("section", ky, [
        _[12] || (_[12] = e("h2", { id: "credit-history-title" }, "积分流水", -1)),
        e("p", wy, "最近 " + l(a.value.ledger.length) + " 条 · 北京时间", 1),
        a.value.ledger.length ? (s(), o("div", $y, [
          e("table", null, [
            _[11] || (_[11] = e("thead", null, [
              e("tr", null, [
                e("th", null, "时间"),
                e("th", null, "事由"),
                e("th", null, "变动"),
                e("th", null, "余额")
              ])
            ], -1)),
            e("tbody", null, [
              (s(!0), o(F, null, H(a.value.ledger, (R) => (s(), o("tr", {
                key: R.id
              }, [
                e("td", null, l(p(R.at)), 1),
                e("td", null, l(h(xo)[R.reason] || R.reason), 1),
                e("td", {
                  class: Se({ "vb-credit-plus": R.delta > 0 })
                }, l(R.delta > 0 ? "+" : "") + l(g(R.delta)), 3),
                e("td", null, l(g(R.balanceAfter)), 1)
              ]))), 128))
            ])
          ])
        ])) : (s(), o("p", Cy, "暂无积分流水。"))
      ])) : $("", !0)
    ]));
  }
}, Iy = /* @__PURE__ */ Pe(_y, [["__scopeId", "data-v-2cfb4110"]]), Sy = /* @__PURE__ */ new Map([["rice", "米饭"], ["eggs", "鸡蛋"], ["egg", "鸡蛋"], ["milk", "牛奶"], ["chicken leg", "鸡腿"], ["chicken legs", "鸡腿"], ["drumstick", "鸡腿"], ["drumsticks", "鸡腿"]]);
function Ay(t) {
  const a = String(t || "").trim(), n = Sy.get(a.toLowerCase()) || a;
  return n ? Cn(n, 30).filter((i) => n === "鸡腿" ? /^鸡(?:大|小)?腿(?:肉)?(?:[（(，,]|$)/.test(i.name) : n === "米饭" ? /^(?:白|熟|蒸|煮熟的?)?米饭(?:[（(，,]|$)/.test(i.name) : n === "鸡蛋" ? /^鸡蛋(?:[（(，,]|$)/.test(i.name) : i.name.toLowerCase().includes(n.toLowerCase())).slice(0, 8) : [];
}
const xy = { class: "vb-voice-transcript" }, Ey = ["disabled"], My = ["disabled"], Uy = {
  key: 0,
  role: "status"
}, Dy = { class: "vb-voice-card-meta" }, jy = ["max", "disabled"], Ny = ["disabled"], Ry = ["value"], Ty = {
  key: 1,
  role: "status"
}, Py = {
  key: 2,
  class: "vb-muted-empty"
}, Oy = { class: "vb-voice-candidates" }, Fy = { class: "vb-voice-candidate-fields" }, zy = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], Ly = ["onUpdate:modelValue", "disabled", "aria-label"], qy = ["disabled", "aria-label", "onClick"], By = ["onUpdate:modelValue", "disabled", "aria-label"], Vy = ["value"], Jy = { class: "vb-voice-estimated" }, Gy = ["onUpdate:modelValue", "disabled"], Hy = ["disabled"], Wy = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Ky = { class: "vb-voice-card-actions" }, Yy = ["disabled"], Xy = ["disabled"], Qy = {
  __name: "VoiceRecordCard",
  props: { transcript: String, date: String },
  emits: ["close", "confirm", "saved"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(n.transcript || ""), r = E(""), u = E(n.date || Re()), c = E("unspecified"), m = E([]), v = E(""), p = E(""), g = E(!1), C = we(), f = crypto.randomUUID();
    let y = !1;
    Ne(() => {
      y = !0;
    });
    function b() {
      const x = ga(d.value);
      m.value = x.items, c.value = x.meal === "unspecified" ? Ks() : x.meal, v.value = x.warning, r.value = d.value, p.value = "";
    }
    b();
    const k = K(() => d.value !== r.value), w = K(() => !k.value && at(u.value) && u.value <= Re() && m.value.length > 0 && m.value.every((x) => x.name.trim() && Number(x.grams) >= 0.1 && Number(x.grams) <= 5e3));
    function _(x) {
      x.foodId = "", x.estimated = !0, x.basis = "名称已修改，请重新核对可食部克数。";
    }
    async function R() {
      if (!(g.value || !w.value)) {
        g.value = !0, p.value = "";
        try {
          const x = m.value.map((U) => ({ ...U, grams: Number(U.grams) })), I = x.map((U) => U.foodId).filter(Boolean);
          if (I.length && await ot(I), y) return;
          if (we() !== C) throw Error("账号已切换，请重新确认语音记录。");
          i("confirm", { confirmationId: f, actor: C, date: u.value, meal: c.value, items: x, onResult: (U) => {
            g.value = !1, U.ok ? i("saved") : p.value = U.error || "添加未完成，请保留此卡后重试。";
          } });
        } catch (x) {
          g.value = !1, p.value = x.message || "未能读取食物详情，请重试。";
        }
      }
    }
    return (x, I) => (s(), be(tt, {
      title: "识别食物",
      wide: "",
      onClose: I[5] || (I[5] = (U) => x.$emit("close"))
    }, {
      default: Qe(() => [
        I[13] || (I[13] = e("p", { class: "vb-voice-card-intro" }, "加入已选食物后，可在饮食记录中调整并保存。", -1)),
        e("label", xy, [
          I[6] || (I[6] = P("识别原文", -1)),
          le(e("textarea", {
            "onUpdate:modelValue": I[0] || (I[0] = (U) => d.value = U),
            maxlength: "1200",
            rows: "2",
            disabled: g.value,
            "aria-label": "修正语音识别原文"
          }, null, 8, Ey), [
            [ke, d.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: g.value,
          onClick: b
        }, "按修正文字重新解析", 8, My),
        k.value ? (s(), o("p", Uy, "识别原文已修改，请先重新解析后确认，避免写入旧候选。")) : $("", !0),
        e("div", Dy, [
          e("label", null, [
            I[7] || (I[7] = P("日期", -1)),
            le(e("input", {
              "onUpdate:modelValue": I[1] || (I[1] = (U) => u.value = U),
              type: "date",
              max: h(Re)(),
              disabled: g.value,
              "aria-label": "语音记录日期"
            }, null, 8, jy), [
              [ke, u.value]
            ])
          ]),
          e("label", null, [
            I[8] || (I[8] = P("餐次", -1)),
            le(e("select", {
              "onUpdate:modelValue": I[2] || (I[2] = (U) => c.value = U),
              disabled: g.value,
              "aria-label": "语音记录餐次"
            }, [
              (s(!0), o(F, null, H(h(Gt), ([U, j]) => (s(), o("option", {
                key: U,
                value: U
              }, l(j), 9, Ry))), 128))
            ], 8, Ny), [
              [We, c.value]
            ])
          ])
        ]),
        v.value ? (s(), o("p", Ty, l(v.value), 1)) : $("", !0),
        m.value.length ? $("", !0) : (s(), o("p", Py, "还未提取到食物，可修正原文后重新解析，或手动补充一项。")),
        e("div", Oy, [
          (s(!0), o(F, null, H(m.value, (U, j) => (s(), o("article", {
            key: j,
            class: "vb-voice-candidate"
          }, [
            e("div", Fy, [
              e("label", null, [
                P("食物 " + l(j + 1), 1),
                le(e("input", {
                  "onUpdate:modelValue": (q) => U.name = q,
                  disabled: g.value,
                  maxlength: "100",
                  "aria-label": "食物名称 " + (j + 1),
                  onInput: (q) => _(U)
                }, null, 40, zy), [
                  [ke, U.name]
                ])
              ]),
              e("label", null, [
                I[9] || (I[9] = P("可食部（克）", -1)),
                le(e("input", {
                  "onUpdate:modelValue": (q) => U.grams = q,
                  disabled: g.value,
                  type: "number",
                  min: "0.1",
                  max: "5000",
                  step: "0.1",
                  placeholder: "待确认",
                  "aria-label": "食物克数 " + (j + 1)
                }, null, 8, Ly), [
                  [ke, U.grams]
                ])
              ]),
              e("button", {
                type: "button",
                class: "vb-icon-button",
                disabled: g.value,
                "aria-label": "移除语音食物 " + (j + 1),
                onClick: (q) => m.value.splice(j, 1)
              }, [
                L(G, {
                  name: "close",
                  size: 16
                })
              ], 8, qy)
            ]),
            e("label", null, [
              I[11] || (I[11] = P("匹配目录样本", -1)),
              le(e("select", {
                "onUpdate:modelValue": (q) => U.foodId = q,
                disabled: g.value,
                "aria-label": "匹配食物 " + (j + 1)
              }, [
                I[10] || (I[10] = e("option", { value: "" }, "仅记名称（营养成分未知）", -1)),
                (s(!0), o(F, null, H(h(Ay)(U.name), (q) => (s(), o("option", {
                  key: q.key,
                  value: q.key
                }, l(q.name) + " · " + l(q.state || "请核对品种与做法"), 9, Vy))), 128))
              ], 8, By), [
                [We, U.foodId]
              ])
            ]),
            e("small", null, l(U.basis), 1),
            e("label", Jy, [
              le(e("input", {
                "onUpdate:modelValue": (q) => U.estimated = q,
                type: "checkbox",
                disabled: g.value
              }, null, 8, Gy), [
                [gt, U.estimated]
              ]),
              I[12] || (I[12] = P("重量为估算", -1))
            ])
          ]))), 128))
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: g.value || m.value.length >= 12,
          onClick: I[3] || (I[3] = (U) => m.value.push({ name: "", foodId: "", grams: null, estimated: !0, basis: "手动补充，请核对可食部克数。" }))
        }, "＋ 补充食物", 8, Hy),
        p.value ? (s(), o("p", Wy, l(p.value), 1)) : $("", !0),
        e("div", Ky, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: g.value,
            onClick: I[4] || (I[4] = (U) => x.$emit("close"))
          }, "仅保留文字", 8, Yy),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: g.value || !w.value,
            onClick: R
          }, l(g.value ? "正在添加…" : "加入已选食物"), 9, Xy)
        ])
      ]),
      _: 1
    }));
  }
}, Zy = /* @__PURE__ */ Pe(Qy, [["__scopeId", "data-v-2136f054"]]);
function ek(t, a, n) {
  let i = !1, d = !1, r = null, u = null, c = null, m = 0, v = "", p = "";
  const g = "--vb-sticky-topbar-height";
  function C() {
    if (m = 0, d) return;
    const b = t.value, k = Math.ceil(b?.getBoundingClientRect().height || 0), w = k + "px", _ = document.documentElement.style;
    _.getPropertyValue(g) !== w && _.setProperty(g, w), b?.classList.toggle("is-scrolled", k > 0 && Math.max(0, window.scrollY || 0) + Math.max(0, a.value?.scrollTop || 0) > 4);
  }
  function f() {
    !m && !d && (m = requestAnimationFrame(C));
  }
  function y() {
    !i || d || (c !== a.value && (c?.removeEventListener("scroll", f), c = a.value, c?.addEventListener("scroll", f, { passive: !0 })), u !== t.value && (u && r?.unobserve(u), u = t.value, u && r?.observe(u)), C());
  }
  pe([t, a, n], y, { flush: "post" }), Le(() => {
    i = !0;
    const b = document.documentElement.style;
    v = b.getPropertyValue(g), p = b.getPropertyPriority(g), typeof ResizeObserver < "u" && (r = new ResizeObserver(f)), window.addEventListener("scroll", f, { passive: !0 }), window.addEventListener("resize", f, { passive: !0 }), y();
  }), Ne(() => {
    d = !0, cancelAnimationFrame(m), r?.disconnect(), c?.removeEventListener("scroll", f), window.removeEventListener("scroll", f), window.removeEventListener("resize", f), t.value?.classList.remove("is-scrolled");
    const b = document.documentElement.style;
    v ? b.setProperty(g, v, p) : b.removeProperty(g);
  });
}
function tk(t, a) {
  const n = matchMedia("(prefers-reduced-motion: reduce)"), i = matchMedia("(hover:hover) and (pointer:fine)");
  let d = 0, r = null, u = null, c = null;
  function m() {
    cancelAnimationFrame(d), d = 0, r?.style.removeProperty("--light-x"), r?.style.removeProperty("--light-y"), r?.removeAttribute("data-glint"), r = null;
  }
  function v() {
    d = 0;
    const C = c.target.closest?.(".vb-app :is(.vb-button,.vb-account-trigger,.vb-photo-button,.vb-chat-voice-button,.vb-simple-new,.vb-simple-starters button,.lc-card,.vb-glass,.vb-food-card,.vb-tier-card)");
    if (r !== C && m(), !C || !C.isConnected || C.matches(":disabled")) return;
    const f = C.getBoundingClientRect();
    r = C, r.style.setProperty("--light-x", Math.round(c.clientX - f.left) + "px"), r.style.setProperty("--light-y", Math.round(c.clientY - f.top) + "px"), r.setAttribute("data-glint", "");
  }
  function p(C) {
    !i.matches || n.matches || C.pointerType !== "mouse" || (c = C, d || (d = requestAnimationFrame(v)));
  }
  function g() {
    m(), u?.cancel();
  }
  pe(t, () => {
    g();
    const C = a.value;
    !C?.animate || n.matches || t.value === "backend" || (u = C.animate(
      [{ opacity: 0.6, translate: "0 6px" }, { opacity: 1, translate: "none" }],
      { duration: 210, easing: "cubic-bezier(.2,.75,.28,1)" }
    ));
  }, { flush: "post" }), Le(() => {
    document.addEventListener("pointermove", p, { passive: !0 }), document.addEventListener("scroll", m, !0), document.documentElement.addEventListener("pointerleave", m), window.addEventListener("blur", m), n.addEventListener("change", g);
  }), Ne(() => {
    g(), document.removeEventListener("pointermove", p), document.removeEventListener("scroll", m, !0), document.documentElement.removeEventListener("pointerleave", m), window.removeEventListener("blur", m), n.removeEventListener("change", g);
  });
}
const nk = ["data-theme"], sk = ["inert"], ak = { class: "vb-breadcrumb" }, ok = { class: "vb-topbar-actions" }, lk = {
  key: 0,
  class: "vb-local-chip"
}, ik = ["aria-label"], rk = {
  key: 0,
  class: "vb-storage-error",
  role: "alert"
}, uk = {
  key: 9,
  role: "alert"
}, dk = {
  key: 2,
  class: "vb-footer"
}, ck = { class: "vb-reset-actions" }, vk = {
  __name: "App",
  props: {
    initialPage: String,
    initialEditor: Boolean
  },
  setup(t) {
    const a = Ja(() => import("./BackendPage-CnnDPb0I.js")), { state: n, theme: i, nutrition: d, records: r, storageError: u, updateProfile: c, saveRecord: m, addVoiceToDraft: v, clearDraftAfterSave: p, addToDraft: g, addPlanToDraft: C, toggleHabit: f } = _n(), { toggleTheme: y } = to(i), { reports: b, reportStorageError: k, loadReports: w, latestReport: _, isStale: R, generateReport: x } = is();
    w();
    const I = t, U = K(() => n.flags.includes("孕期或哺乳期") ? { ...n.profile, physiologicalStage: "special" } : n.profile || {}), j = { overview: "/", dietAssistant: "/chat", diary: "/diary", mealplan: "/plan", assessment: "/analysis", food: "/foods", profile: "/profile", about: "/about", membership: "/membership", backend: "/backend" }, q = E(location.pathname === "/" ? I.initialPage ?? Ze() : Ze()), de = E(I.initialEditor), ce = E(!1), X = E(!1), W = E(null), ne = E(null), fe = E(null), Ae = E(Re()), te = E(!1), Ge = E(null), se = E(null);
    ek(Ge, se, q);
    const B = E([]), J = K(() => B.value.length > 0), $e = K(() => ({ overview: ["查看已记录摄入与能量需求。", "未记录日期不会按零摄入计算。"], diary: ["选择照片后核对食物与克数。", "保存记录后才会计入当天汇总。"], food: ["搜索具体品种并核对生熟状态。", "营养数据按每100克可食部展示。"], mealplan: ["方案只是待确认建议。", "核对份量与价格后再加入草稿。"], dietAssistant: ["提问前可选择是否联网。", "照片识别与 AI 估算都需要核对。"], assessment: ["比较前先确认记录覆盖范围。"], profile: ["在这里调整自动分析和照片识别。"], about: ["查看数据依据、安全与隐私说明。"] })[q.value] || []);
    function O({ label: ee, restore: V }) {
      B.value = [...B.value.slice(-9), { label: ee, restore: V }], clearTimeout(ue), W.value = { message: ee + "，可撤销", undo: D }, ue = setTimeout(() => W.value = null, 7e3);
    }
    function D() {
      const ee = B.value.at(-1);
      ee && (B.value = B.value.slice(0, -1), ee.restore(), W.value = null);
    }
    ks("pushUndo", O);
    const A = E(""), ae = E(""), Y = E(""), ge = K(() => b.value.find((ee) => ee.id === ae.value) || _(A.value)), De = K(() => n.records.find((ee) => ee.date === A.value)), Ie = { overview: "概览", dietAssistant: "维衡 AI 助手", assessment: "营养分析", mealplan: "膳食方案", diary: "饮食记录", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, Ce = K(() => Be.value ? Bt.value === "error" ? "账号同步暂不可用 · 本机副本保留" : Bt.value === "syncing" || Bt.value === "pending" ? "账号数据同步中…" : "邮箱账号 · 服务器保存" : "游客本地保存 · AI 按需联网");
    let ue, Oe = 0;
    function je(ee, V = null) {
      V && O({ label: ee, restore: V }), clearTimeout(ue), W.value = { message: ee, undo: V ? D : null }, ue = setTimeout(() => W.value = null, 7e3);
    }
    function Ze() {
      return /^\/backend(?:\/|$)/.test(location.pathname) ? "backend" : Object.entries(j).find(([, ee]) => ee === location.pathname.replace(/\/$/, "") || ee === location.pathname)?.[0] || "overview";
    }
    tk(q, ne);
    function Me() {
      Je(() => {
        ne.value?.focus({ preventScroll: !0 });
        let ee = "";
        try {
          ee = decodeURIComponent(location.hash.slice(1));
        } catch {
        }
        ee ? document.getElementById(ee)?.scrollIntoView({ block: "start" }) : (ne.value?.closest?.(".vb-main")?.scrollTo?.({ top: 0, behavior: "auto" }), window.scrollTo({ top: 0, behavior: "auto" }));
      });
    }
    function _e(ee, V = "") {
      if (!Object.hasOwn(j, ee) || ee === "backend" && Be.value?.role !== "judge") return;
      q.value = ee;
      const oe = j[ee] + (typeof V == "string" && /^[a-z0-9-]+$/i.test(V) ? "#" + V : "");
      location.pathname + location.search + location.hash !== oe && history.pushState(null, "", oe), Me();
    }
    function Z() {
      de.value = !1, ce.value = !0;
    }
    function z() {
      ce.value = !1;
    }
    function T(ee) {
      X.value = !1, _e("about"), Je(() => document.getElementById(ee)?.scrollIntoView({ block: "start" }));
    }
    function ve(ee) {
      const V = c(ee);
      if (V) {
        je(V);
        return;
      }
      de.value = !1, _e("overview"), je(Be.value ? "身体档案已保存，账号同步状态可在账号面板查看" : "身体档案已保存到当前浏览器");
    }
    async function ye(ee, V = !1) {
      const oe = ++Oe;
      Y.value = "", A.value = ee.date, ae.value = "";
      try {
        const lt = x(ee, U.value, { force: V });
        await Je();
        const Tt = await lt;
        oe === Oe && A.value === ee.date && (ae.value = Tt?.id || "");
      } catch (lt) {
        oe === Oe && (Y.value = lt.message || "分析暂时不可用，请重试。");
      }
    }
    const Ue = E(null);
    function dt(ee) {
      ee.actor === we() && (Ue.value = ee);
    }
    function yt() {
      Ue.value?.onClose?.(), Ue.value = null;
    }
    function ct() {
      const ee = Ue.value;
      Ue.value = null, ee?.onSaved?.();
    }
    function xn(ee) {
      if (ee.actor !== we()) {
        ee.onResult?.({ ok: !1, error: "账号已切换，请重新确认记录。" });
        return;
      }
      const V = v(ee);
      ee.onResult?.(V), V.ok && (Ae.value = ee.date, _e("diary"), je("已加入已选食物，请核对后保存。"));
    }
    function En(ee) {
      if (!te.value) {
        te.value = !0;
        try {
          const V = m(ee);
          if (!V.ok) {
            je(V.error);
            return;
          }
          vs(we(), "record", { recordDate: V.record.date }), Ae.value = V.record.date, p(V.record.date, V.record), je("饮食记录已保存，正在生成 AI 分析"), ye(V.record);
        } finally {
          te.value = !1;
        }
      }
    }
    function nn(ee, V) {
      A.value = ee, ae.value = V || "", Y.value = "";
    }
    function Ot(ee) {
      at(ee) && ee <= Re() && (Ae.value = ee), A.value = "", _e("diary");
    }
    function sn(ee = A.value) {
      const V = n.records.find((oe) => oe.date === ee);
      V && ye(V, !0);
    }
    function an(ee) {
      if (!at(ee.date) || ee.date > Re() || Number(ee.grams) < 0.1 || Number(ee.grams) > 5e3) {
        je("请核对日期与食用克数。");
        return;
      }
      const V = g(ee);
      Ae.value = ee.date, fe.value = null, _e("diary"), je(V ? "已加入“本次选择”，核对后保存这一天。" : "已加入当前页面，但本地存储失败，请保留此页。");
    }
    async function on(ee) {
      const V = we();
      try {
        if (await ot(ee.items.map((lt) => lt.foodId)), V !== we()) return;
      } catch (lt) {
        ee.onResult?.({ ok: !1, error: lt.message }), je(lt.message);
        return;
      }
      const oe = C(ee);
      if (ee.onResult?.(oe), !oe.ok) {
        je(oe.error);
        return;
      }
      Ae.value = ee.date, _e("diary"), je(oe.duplicate ? "该方案已加入草稿，不会重复添加。" : "已加入本次选择；实际吃过后核对份量并保存当天记录。");
    }
    function ln(ee) {
      const V = n.records.find((oe) => oe.date === ee);
      V && (n.records = n.records.filter((oe) => oe.date !== ee), je("这条饮食记录已删除，报告快照仍保留。", () => {
        m(V), W.value = null;
      }));
    }
    function Ft(ee) {
      const V = ee.target?.closest?.("input,textarea,[contenteditable]"), oe = ee.ctrlKey || ee.metaKey;
      oe && ee.key.toLowerCase() === "k" ? (ee.preventDefault(), _e("food"), Je(() => document.querySelector('[aria-label="食物查询关键词"]')?.focus())) : oe && ee.key.toLowerCase() === "s" && q.value === "diary" ? (ee.preventDefault(), document.querySelector(".vb-save-record:not(:disabled)")?.click()) : oe && ee.key.toLowerCase() === "z" && !V && J.value ? (ee.preventDefault(), D()) : ee.key === "?" && !oe && !V && (ee.preventDefault(), X.value = !0);
    }
    function Nt() {
      q.value = Ze(), Me();
    }
    function vt() {
      A.value = "", fe.value = null, W.value = null, _e("membership");
    }
    ks("openMembership", vt);
    function Rt() {
      je("当前积分不足，可前往会员中心领取积分或查看会员方案。"), W.value.credits = !0;
    }
    const xt = () => {
      os().catch(() => {
      });
    };
    return Le(() => {
      Ze() !== q.value && history.replaceState(null, "", j[q.value] || "/"), Me(), xt(), window.addEventListener("focus", xt), window.addEventListener("weiheng-credits-exhausted", Rt), window.addEventListener("keydown", Ft), window.addEventListener("popstate", Nt);
    }), Ne(() => {
      clearTimeout(ue), window.removeEventListener("focus", xt), window.removeEventListener("weiheng-credits-exhausted", Rt), window.removeEventListener("keydown", Ft), window.removeEventListener("popstate", Nt);
    }), (ee, V) => (s(), o("div", {
      class: Se(["vb-app", { "is-diary": q.value === "diary", "is-chat": q.value === "dietAssistant", "is-admin": q.value === "backend" }]),
      "data-theme": h(i)
    }, [
      e("div", {
        inert: ce.value || de.value || fe.value || A.value || X.value || void 0
      }, [
        q.value !== "backend" ? (s(), be(no, {
          key: 0,
          active: q.value,
          onNavigate: _e,
          onHelp: V[0] || (V[0] = (oe) => X.value = !0)
        }, null, 8, ["active"])) : $("", !0),
        e("div", {
          ref_key: "mainShell",
          ref: se,
          class: "vb-main"
        }, [
          q.value !== "backend" ? (s(), o("header", {
            key: 0,
            ref_key: "topbar",
            ref: Ge,
            class: "vb-topbar"
          }, [
            e("span", ak, [
              V[25] || (V[25] = e("span", null, "营养工作台", -1)),
              V[26] || (V[26] = e("i", null, "/", -1)),
              P(l(Ie[q.value]), 1)
            ]),
            e("div", ok, [
              h(Bt) === "error" ? (s(), o("span", lk, [
                V[27] || (V[27] = e("i", { class: "vb-status-dot" }, null, -1)),
                P(l(Ce.value), 1)
              ])) : $("", !0),
              e("button", {
                class: "vb-account-trigger vb-topbar-help",
                "aria-label": "使用帮助",
                onClick: V[1] || (V[1] = (oe) => X.value = !0)
              }, "帮助"),
              e("button", {
                class: "vb-account-trigger vb-topbar-membership",
                onClick: V[2] || (V[2] = (oe) => _e("membership"))
              }, "会员"),
              h(Be)?.role === "judge" ? (s(), o("button", {
                key: 1,
                class: "vb-account-trigger",
                onClick: V[3] || (V[3] = (oe) => _e("backend"))
              }, "后端管理")) : $("", !0),
              e("button", {
                class: "vb-account-trigger vb-topbar-account",
                onClick: Z
              }, l(h(Be) ? "已登录" : "登录"), 1),
              e("button", {
                class: "vb-theme-button",
                "aria-label": h(i) === "light" ? "切换至深色模式" : "切换至浅色模式",
                onClick: V[4] || (V[4] = (...oe) => h(y) && h(y)(...oe))
              }, [
                L(G, {
                  name: h(i) === "light" ? "moon" : "sun",
                  size: 19
                }, null, 8, ["name"])
              ], 8, ik),
              e("button", {
                class: "vb-avatar",
                "aria-label": "查看个人档案",
                onClick: V[5] || (V[5] = (oe) => _e("profile"))
              }, [
                L(G, {
                  name: "person",
                  size: 18
                })
              ])
            ])
          ], 512)) : $("", !0),
          e("main", {
            ref_key: "content",
            ref: ne,
            class: "vb-content",
            tabindex: "-1"
          }, [
            h(u) || h(k) ? (s(), o("p", rk, l(h(u) || h(k)), 1)) : $("", !0),
            (s(), o(F, { key: 1 }, [
              le(L(bd, {
                active: q.value === "dietAssistant",
                records: h(n).records,
                targets: h(d),
                profile: U.value,
                "initial-date": Ae.value,
                onProposeVoiceRecord: dt,
                onCancelVoiceRecord: yt
              }, null, 8, ["active", "records", "targets", "profile", "initial-date"]), [
                [Va, q.value === "dietAssistant"]
              ]),
              q.value === "overview" ? (s(), be(so, {
                key: 0,
                guest: !h(Be),
                profile: U.value,
                nutrition: h(d),
                "record-count": h(r).length,
                records: h(r),
                reports: h(b),
                onEdit: V[6] || (V[6] = (oe) => de.value = !0),
                onNavigate: _e
              }, null, 8, ["guest", "profile", "nutrition", "record-count", "records", "reports"])) : $("", !0),
              q.value === "assessment" ? (s(), be(ic, {
                key: 1,
                records: h(r),
                habits: h(n).habits,
                flags: h(n).flags,
                reports: h(b),
                profile: U.value,
                onNavigate: _e,
                onToggleHabit: h(f),
                onOpenReport: nn,
                onRetryReport: sn,
                onRecordDate: Ot
              }, null, 8, ["records", "habits", "flags", "reports", "profile", "onToggleHabit"])) : q.value === "diary" ? (s(), be(Am, {
                key: 2,
                records: h(r),
                reports: h(b),
                profile: U.value,
                nutrition: h(d),
                "initial-date": Ae.value,
                saving: te.value,
                onSave: En,
                onRemove: ln,
                onAnalysis: nn,
                onBrowse: V[7] || (V[7] = (oe) => _e("food")),
                onDetail: V[8] || (V[8] = (oe) => fe.value = h(re)[oe])
              }, null, 8, ["records", "reports", "profile", "nutrition", "initial-date", "saving"])) : q.value === "food" ? (s(), be(Np, {
                key: 3,
                onDetail: V[9] || (V[9] = (oe) => fe.value = h(re)[oe])
              })) : q.value === "mealplan" ? (s(), be(Ig, {
                key: 4,
                nutrition: h(d),
                preferences: h(n).preferences,
                flags: h(n).flags,
                profile: U.value,
                records: h(n).records,
                onNavigate: _e,
                onAddPlan: on
              }, null, 8, ["nutrition", "preferences", "flags", "profile", "records"])) : q.value === "profile" ? (s(), be(Kg, {
                key: 5,
                profile: U.value,
                nutrition: h(d),
                flags: h(n).flags,
                "onUpdate:flags": V[10] || (V[10] = (oe) => h(n).flags = oe),
                preferences: h(n).preferences,
                "onUpdate:preferences": V[11] || (V[11] = (oe) => h(n).preferences = oe),
                onEdit: V[12] || (V[12] = (oe) => de.value = !0)
              }, null, 8, ["profile", "nutrition", "flags", "preferences"])) : q.value === "about" ? (s(), be(_h, {
                key: 6,
                flags: h(n).flags,
                onNavigate: _e
              }, null, 8, ["flags"])) : q.value === "backend" && h(Be)?.role === "judge" ? (s(), be(h(a), {
                key: 7,
                onExit: V[13] || (V[13] = (oe) => _e("overview")),
                onNavigate: _e
              })) : q.value === "membership" ? (s(), be(Iy, { key: 8 })) : q.value === "backend" ? (s(), o("section", uk, [...V[28] || (V[28] = [
                e("h1", null, "404", -1),
                e("p", null, "页面不存在。", -1)
              ])])) : $("", !0)
            ], 64)),
            q.value !== "backend" ? (s(), o("footer", dk, [
              L(G, {
                name: "leaf",
                size: 14
              }),
              V[29] || (V[29] = P("维衡 AI · 个人营养管理", -1)),
              V[30] || (V[30] = e("span", null, "© 2026 维衡 AI 版权所有", -1))
            ])) : $("", !0)
          ], 512)
        ], 512)
      ], 8, sk),
      Ue.value ? (s(), be(Zy, {
        key: 0,
        transcript: Ue.value.transcript,
        date: Ue.value.date,
        onClose: yt,
        onConfirm: xn,
        onSaved: ct
      }, null, 8, ["transcript", "date"])) : $("", !0),
      de.value ? (s(), be(bl, {
        key: 1,
        profile: h(n).profile,
        onComplete: ve,
        onClose: V[14] || (V[14] = (oe) => de.value = !1),
        onLogin: Z
      }, null, 8, ["profile"])) : $("", !0),
      ce.value ? (s(), be(ao, {
        key: 2,
        onClose: z
      })) : $("", !0),
      fe.value ? (s(), be(ri, {
        key: 3,
        "food-id": fe.value.key,
        onClose: V[15] || (V[15] = (oe) => fe.value = null),
        onAdd: an
      }, null, 8, ["food-id"])) : $("", !0),
      A.value ? (s(), be(Bi, {
        key: 4,
        report: ge.value,
        record: De.value,
        stale: ge.value ? h(R)(ge.value, De.value, U.value) : !1,
        error: Y.value,
        date: A.value,
        onRecord: V[16] || (V[16] = (oe) => Ot(A.value)),
        onClose: V[17] || (V[17] = (oe) => {
          A.value = "", ae.value = "";
        }),
        onRetry: V[18] || (V[18] = (oe) => sn())
      }, null, 8, ["report", "record", "stale", "error", "date"])) : $("", !0),
      X.value ? (s(), be(tt, {
        key: 5,
        title: "使用帮助",
        onClose: V[22] || (V[22] = (oe) => X.value = !1)
      }, {
        default: Qe(() => [
          e("p", null, "当前页面：" + l(Ie[q.value]), 1),
          e("ul", null, [
            (s(!0), o(F, null, H($e.value, (oe) => (s(), o("li", { key: oe }, l(oe), 1))), 128))
          ]),
          V[31] || (V[31] = e("h3", null, "快捷键", -1)),
          V[32] || (V[32] = e("ul", null, [
            e("li", null, "Ctrl/Cmd+K：搜索食物"),
            e("li", null, "Ctrl/Cmd+S：保存饮食记录"),
            e("li", null, "Ctrl/Cmd+Z：撤销最近一次移除或删除"),
            e("li", null, "?：打开帮助；Esc：关闭弹窗")
          ], -1)),
          V[33] || (V[33] = e("h3", null, "常见问题", -1)),
          V[34] || (V[34] = e("ul", null, [
            e("li", null, "未知值不会按零计算。"),
            e("li", null, "AI 估算与数据库值分开标记。"),
            e("li", null, "照片识别结果请核对食物与克数。"),
            e("li", null, "导出前确认记录和日期。")
          ], -1)),
          e("div", ck, [
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: V[19] || (V[19] = (oe) => T("reference-title"))
            }, "数据依据"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: V[20] || (V[20] = (oe) => T("about-safety-heading"))
            }, "安全中心"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: V[21] || (V[21] = (oe) => T("about-reset-heading"))
            }, "隐私与使用说明")
          ])
        ]),
        _: 1
      })) : $("", !0),
      W.value ? (s(), o("div", {
        key: W.value.message,
        class: "vb-toast",
        role: "status"
      }, [
        L(G, {
          name: "check",
          size: 17
        }),
        e("span", null, l(W.value.message), 1),
        W.value.credits ? (s(), o("button", {
          key: 0,
          onClick: vt
        }, "前往会员中心")) : $("", !0),
        W.value.undo ? (s(), o("button", {
          key: 1,
          onClick: V[23] || (V[23] = (...oe) => W.value.undo && W.value.undo(...oe))
        }, "撤销")) : $("", !0),
        e("button", {
          class: "vb-toast-close",
          "aria-label": "关闭通知",
          onClick: V[24] || (V[24] = (oe) => W.value = null)
        }, [
          L(G, {
            name: "close",
            size: 15
          })
        ])
      ])) : $("", !0)
    ], 10, nk));
  }
}, mk = /* @__PURE__ */ Pe(vk, [["__scopeId", "data-v-d3bcbf07"]]), kk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mk
}, Symbol.toStringTag, { value: "Module" }));
export {
  kk as A,
  xo as C,
  ta as M
};

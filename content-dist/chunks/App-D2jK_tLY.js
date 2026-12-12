import { r as E, a as K, b as Rt, w as pe, o as s, d as l, e, F as z, f as G, n as Ht, g as Se, h as Oe, i as L, j as C, k as Pe, t as o, l as fe, m as ie, v as ke, p as O, u as g, q as Je, s as Le, x as Ee, y as Ye, z as wt, T as Vs, A as Ct, B as Zn, C as Re, D as mt, E as Fa, G as za, H as ks, I as Bs, J as La, K as jn, L as qa, M as Va, N as ws } from "./vue-runtime-DKvuWrwv.js";
import { v as tt, t as Me, F as de, c as Wt, r as pt, m as Js, n as Ba, a as Bn, b as Jt, A as es, d as Gs, e as it, f as Hs, g as Gt, M as ft, h as ts, i as fn, j as ns, _ as H, p as Ja, s as Ws, k as qt, l as $s, N as Ga, o as yt, q as Qe, L as Ks, u as Ha, w as Fe, C as Nn, G as Ys, x as Jn, y as lt, z as Cn, B as Wa, D as Ka, E as Rn, P as Tn, R as Ya, H as Pn, I as Xa, J as Cs, K as Nt, O as Xs, Q as ss, S as as, T as Qa, U as Za, V as eo, W as to } from "./useThemeTransition-DWmCjcGQ.js";
import { a as qe, t as Qs, b as no, c as we, s as so, d as Te, e as ao, f as oo, g as lo, h as io, i as ro, j as dn } from "./main-J67mFBC9.js";
import { i as St, l as uo, a as Gn, b as co, c as vo, r as mo } from "./localDatabase-C9XNJjPL.js";
import { _ as os, a as po } from "./IntakeAnalysis-lC7Y4J41.js";
import { deleteAccountImage as fo, fetchAccountImage as bo, uploadAccountImage as go } from "./accountMedia-B3fVKxaE.js";
function ho(t, a) {
  if (!a || !tt(a.date) || a.date > Me() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(a.meal) || !Array.isArray(a.items) || !a.items.length || a.items.length > 12 || !/^[a-f0-9-]{36}$/i.test(a.confirmationId || "")) throw Error("请核对语音记录的日期、餐次和食物。");
  if (t && t.date !== a.date) throw Error("记录日期已变化，请重新确认。");
  const n = a.items.map((r, u) => {
    const c = r.foodId && Object.hasOwn(de, r.foodId) ? de[r.foodId] : null, m = Number(r.grams), v = String(c?.name || r.name || "").trim();
    if (r.foodId && !c || !v || v.length > 100 || !Number.isFinite(m) || m < 0.1 || m > 5e3) throw Error("请为每项食物填写 0.1～5000 克，并确认具体食物。");
    return { id: "voice-" + a.confirmationId + "-" + u, foodId: c?.key || null, name: v, grams: m, meal: a.meal, source: "voice", estimated: !!r.estimated, referenceConfirmed: !0, ...c ? { nutritionSnapshot: Wt(c) } : {} };
  }), i = pt(t), d = n.filter((r) => i.some((u) => u.id === r.id));
  if (d.length === n.length) return { record: t, entries: [], duplicate: !0 };
  if (d.length) throw Error("这次语音已有部分记录，请打开日记核对，避免重复添加。");
  if (i.length + n.length > 300) throw Error("当天食物已达到 300 项，请核对后再添加。");
  return { record: Js({ ...t, date: a.date, entries: [...i, ...n] }, t), entries: n, duplicate: !1 };
}
function yo(t, a, n) {
  if (t)
    if (Array.isArray(t.savedEntries)) t.savedEntries = pt(a);
    else for (const i of n) t.entries.some((d) => d.id === i.id) || t.entries.push(i);
}
function ko(t, a) {
  if (!a || !tt(a.date) || a.date > Me() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(a.meal) || !Array.isArray(a.items) || !a.items.length || a.items.length > 8) throw new Error("请核对方案日期、餐次和食物列表。");
  const n = String(a.confirmationId || "").slice(0, 100);
  if (!n) throw new Error("方案缺少确认编号，请重新生成。");
  if (t.appliedBatches?.includes(n)) return { draft: t, duplicate: !0 };
  const i = a.items.map((d) => {
    const r = de[d.foodId], u = Number(d.grams);
    if (!r || !Number.isFinite(u) || u < 0.1 || u > 5e3) throw new Error("方案含无效食物或克数，未加入记录。");
    return { id: n + ":" + r.key, foodId: r.key, name: r.name, grams: u, meal: a.meal, group: r.group, source: "catalogue", estimated: !0, referenceConfirmed: !0, nutritionSnapshot: Wt(r) };
  });
  if (new Set(i.map((d) => d.foodId)).size !== i.length) throw new Error("方案含重复食物，未加入记录。");
  return { draft: { ...t, entries: [...t.entries || [], ...i], appliedBatches: [...t.appliedBatches || [], n] }, duplicate: !1 };
}
const bn = "weiheng.local.v2", Zs = "weiheng.theme.v1", _t = (t) => t == null || typeof t == "string" && t.trim() === "" ? void 0 : Number.isFinite(Number(t)) ? Number(t) : void 0;
function Is(t) {
  if (!t) return null;
  const a = ["male", "男", "男性"].includes(t.sex || t.gender) ? "male" : ["female", "女", "女性"].includes(t.sex || t.gender) ? "female" : "", n = (
    /** @type {Record<string,string>} */
    { low: "sedentary", high: "heavy", active: "heavy" }
  ), i = es.some((r) => r.key === t.activity) ? t.activity : n[String(t.activity)] || "";
  if (Jt({ ...t, sex: a, activity: i })) return null;
  const d = { ...t, sex: a, age: _t(t.age), height: _t(t.height), weight: _t(t.weight), activity: i };
  return Jt(d) ? null : { ...d, sex: (
    /** @type {'male'|'female'} */
    a
  ), activity: String(i) };
}
function ea() {
  const t = { profile: null, records: [], drafts: {}, plans: [], habits: {}, flags: [], preferences: "" };
  try {
    const a = JSON.parse(qe.getItem(bn) || "null");
    if (a && typeof a == "object") {
      for (const d of [...Array.isArray(a.records) ? a.records : [], ...Object.values(a.drafts || {})]) for (const r of Array.isArray(d?.entries) ? d.entries : []) r.foodId === "cabbage" && r.name === "白菜" && (r.referenceConfirmed = !1);
      return { ...t, ...a, drafts: a.drafts && typeof a.drafts == "object" ? a.drafts : {}, profile: Is(a.profile), records: Array.isArray(a.records) ? a.records : [] };
    }
    const n = JSON.parse(qe.getItem("vitabalance.v1") || qe.getItem("vitabalance.guest.v1") || "null"), i = [["medication", "正在使用药物"], ["condition", "有需要管理的健康状况"], ["special", "孕期或哺乳期"], ["supplements", "正在使用营养补充剂"]];
    return n ? { ...t, profile: Is(n.profile), records: Array.isArray(n.records) ? n.records : [], plans: Array.isArray(n.plans) ? n.plans : [], flags: i.filter(([d]) => n.profile?.[d]).map(([, d]) => d), preferences: [n.profile?.avoid, n.profile?.allergies ? "需要核对的过敏或不耐受项：" + n.profile.allergies : ""].filter(Boolean).join("；") } : t;
  } catch {
    return t;
  }
}
const xe = Rt(ea()), At = E("");
let Hn = !1;
typeof window < "u" && window.addEventListener("weiheng-account-synced", () => {
  Hn = !0;
  try {
    Object.assign(xe, ea());
  } finally {
    Hn = !1;
  }
});
const wo = (() => {
  try {
    return qe.getItem(Zs);
  } catch {
    return null;
  }
})(), ta = E(wo === "dark" ? "dark" : "light"), cn = K(() => Gs(xe.flags.includes("孕期或哺乳期") ? null : xe.profile));
pe(xe, () => {
  if (!(St() || Hn))
    try {
      qe.setItem(bn, JSON.stringify({ ...xe, calculated: cn.value })), At.value = "";
    } catch {
      At.value = "浏览器未能保存，请检查本地存储空间或隐私设置。";
    }
}, { deep: !0, flush: "sync" });
pe(ta, (t) => {
  if (!St())
    try {
      qe.setItem(Zs, t);
    } catch {
      At.value = "主题偏好暂时无法保存。";
    }
});
function In() {
  const t = K(() => [...xe.records].sort((v, f) => f.date.localeCompare(v.date)));
  function a(v) {
    const f = Jt(v);
    return f || (xe.profile = { ...xe.profile, sex: v.sex || "", ageMonths: _t(v.ageMonths), physiologicalStage: v.physiologicalStage || "general", age: _t(v.age), height: _t(v.height), weight: _t(v.weight), activity: v.activity, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, "");
  }
  function n(v) {
    if (St()) return { ok: !1, error: "正在重置本地数据，已停止保存。" };
    if (!tt(v.date)) return { ok: !1, error: "请选择有效日期。" };
    const f = xe.records.find((p) => p.date === v.date), h = Array.isArray(v.entries) ? Js(v, f) : (
      /** @type {DailyRecord} */
      { ...v, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
    );
    if (f && Bn(f) === Bn(h) && JSON.stringify(f.photoReportIds || []) === JSON.stringify(h.photoReportIds || [])) return { ok: !0, record: f, unchanged: !0 };
    const $ = [...xe.records.filter((p) => p.date !== h.date), h];
    try {
      qe.setItem(bn, JSON.stringify({ ...xe, records: $, calculated: cn.value }));
    } catch {
      return At.value = "保存未完成：浏览器本地空间不足或禁止存储。请保留此页，调整后重试。", { ok: !1, error: At.value };
    }
    return xe.records = $, { ok: !0, record: h };
  }
  function i(v) {
    if (St()) return { ok: !1, error: "正在重置数据，暂停保存。" };
    try {
      const f = xe.records.find((p) => p.date === v.date), h = ho(f, v);
      if (h.duplicate) return { ok: !0, duplicate: !0, record: f };
      const $ = n(h.record);
      return $.ok ? (yo(xe.drafts[v.date], $.record, h.entries), { ...$, duplicate: !1 }) : $;
    } catch (f) {
      return { ok: !1, error: f.message || "语音记录保存失败，请保留当前卡片。" };
    }
  }
  function d(v, f) {
    const h = r(v);
    h && (h.savedEntries = JSON.parse(JSON.stringify(Array.isArray(f?.entries) ? f.entries : [])), h.entries = [], h.photoId = null, h.recognition = null, h.appliedBatches = [], h.photoReportIds = [...f?.photoReportIds || []]);
  }
  function r(v) {
    if (!tt(v)) return null;
    if (!xe.drafts[v]) {
      const f = xe.records.find((h) => h.date === v);
      xe.drafts[v] = { date: v, entries: pt(f), notes: f?.notes || "", photoId: f?.photoId || null, recognition: null, appliedBatches: [], photoReportIds: [...f?.photoReportIds || []] };
    }
    return xe.drafts[v];
  }
  function u(v) {
    const f = r(v.date);
    if (!f) return !1;
    const h = de[v.foodId || ""];
    return f.entries.push({ id: crypto.randomUUID(), foodId: v.foodId || null, name: h?.name || v.name || "", grams: Number(v.grams), meal: v.meal || "unspecified", group: v.group, source: v.source || "catalogue", estimated: !!v.estimated, referenceConfirmed: !0, nutritionSnapshot: Ba(v.nutritionSnapshot, h?.key) || Wt(h) }), !At.value;
  }
  function c(v, f) {
    const h = new Set(xe.habits[v] || []);
    h.has(f) ? h.delete(f) : h.add(f), xe.habits[v] = [...h];
  }
  function m(v) {
    if (St()) return { ok: !1, error: "正在重置数据，暂停添加。" };
    try {
      const f = xe.drafts[v.date] || { date: v.date, entries: pt(xe.records.find((p) => p.date === v.date)), appliedBatches: [] }, h = ko(f, v);
      if (h.duplicate) return { ok: !0, duplicate: !0 };
      const $ = { ...xe.drafts, [v.date]: h.draft };
      return qe.setItem(bn, JSON.stringify({ ...xe, drafts: $, calculated: cn.value })), xe.drafts = $, { ok: !0, duplicate: !1 };
    } catch (f) {
      return { ok: !1, error: f.message || "方案保存失败，请保留当前页。" };
    }
  }
  return { state: xe, theme: ta, nutrition: cn, records: t, storageError: At, updateProfile: a, saveRecord: n, saveVoiceRecord: i, clearDraftAfterSave: d, ensureDraft: r, addToDraft: u, addPlanToDraft: m, toggleHabit: c };
}
const ht = Object.freeze({ chat: 10, photo: 30, plan: 50 }), $o = 200, Co = 30, na = Object.freeze({
  basic: Object.freeze({ label: "基础版", monthlyGrant: 0, dailyClaim: $o, monthlyFen: 0 }),
  standard: Object.freeze({ label: "标准版", monthlyGrant: 3e3, dailyClaim: 0, monthlyFen: 1500 }),
  premium: Object.freeze({ label: "高级版", monthlyGrant: 1e4, dailyClaim: 0, monthlyFen: 2e3 })
}), Lt = Object.freeze({ chat: "文字问答", photo: "照片识别", plan: "膳食方案" }), sa = 80, Io = [
  { id: "month", label: "月会员", months: 1, pricePercent: 100 },
  { id: "year", label: "年会员", months: 12, pricePercent: sa }
], _o = Object.freeze(Object.entries(na).flatMap(([t, a]) => a.monthlyFen ? Io.map((n) => Object.freeze({
  id: t + "-" + n.id,
  tier: t,
  period: n.id,
  months: n.months,
  label: a.label + n.label,
  fen: Math.round(a.monthlyFen * n.months * n.pricePercent / 100)
})) : [])), vn = (t) => "¥" + (t / 100).toLocaleString("zh-CN", { maximumFractionDigits: 2 }), Ao = Object.freeze({ ...Lt, daily_claim: "每日领取", monthly_grant: "月度发放", refund: "失败退回", judge_demo: "评委演示积分", tier_demo: "演示切档", demo_topup: "演示充值", wechat_topup: "微信充值" }), je = E(
  /** @type {CreditSnapshot|null} */
  null
);
let Ot, Vt = 0;
async function aa(t = "", a) {
  const n = await fetch("/api/membership" + t, { cache: "no-store", ...a ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) } : {} }), i = await n.json();
  if (!n.ok) throw Error(i.error || "积分信息暂不可用。");
  return i;
}
async function ls(t = !1) {
  if (!t && Ot) return Ot;
  const a = Vt, n = aa(t ? "?history=1" : "").then((i) => (a === Vt && (je.value = i), a === Vt ? i : je.value || i));
  t || (Ot = n);
  try {
    return await n;
  } finally {
    Ot === n && (Ot = void 0);
  }
}
async function On(t, a = {}) {
  const n = await aa(t, a);
  return Vt++, je.value = n, n;
}
function We(t) {
  return je.value !== null && je.value.balance < gn(t);
}
function gn(t) {
  return t === "photo" && je.value?.guest && Number(je.value.guestPhotos?.remaining) > 0 ? 0 : ht[t];
}
function So(t) {
  t.code === "CREDITS_EXHAUSTED" && (je.value && typeof t.balance == "number" && (Vt++, je.value = { ...je.value, balance: t.balance, todayClaimable: t.claimable ?? je.value.todayClaimable }), typeof window < "u" && window.dispatchEvent(new Event("weiheng-credits-exhausted")));
}
function Wn(t) {
  typeof window > "u" || (t && So(t), ls().catch(() => {
  }));
}
async function kt(t, a) {
  const n = t === "recognize" ? 15e4 : 9e4;
  let i;
  try {
    i = await fetch("/api/ai/" + t, { method: a === void 0 ? "GET" : "POST", headers: a === void 0 ? {} : { "Content-Type": "application/json" }, body: a === void 0 ? void 0 : JSON.stringify(a), signal: Qs(n) });
  } catch (r) {
    throw new Error(r?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  let d;
  try {
    d = await i.json();
  } catch {
    throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
  }
  if (a !== void 0 && t !== "meal-recalculate" && Wn(d), !i.ok) {
    const r = new Error(d.error || "AI 服务暂时不可用。");
    throw r.code = d.code, r;
  }
  return d;
}
async function oa(t, a, n, i) {
  const d = Qs(t === "chat" ? 4e5 : 9e4), r = i ? no([i, d]) : d;
  let u;
  try {
    u = await fetch("/api/ai/" + t, { method: "POST", headers: { "Content-Type": "application/json", Accept: "text/event-stream" }, body: JSON.stringify({ .../** @type {Record<string, unknown>} */
    a, stream: !0 }), signal: r });
  } catch (p) {
    throw new Error(p?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  if (!u.ok) {
    let p;
    try {
      p = await u.json();
    } catch {
      throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
    }
    Wn(p);
    const w = new Error(p.error || "AI 服务暂时不可用。");
    throw w.code = p.code, w;
  }
  if (!u.body) throw new Error("浏览器没有提供流式读取能力，请更新浏览器后重试。");
  const c = u.body.getReader(), m = new TextDecoder();
  let v = "", f = !1, h = null;
  const $ = (p) => {
    const w = p.split(/\r?\n/).filter((y) => y.startsWith("data:")).map((y) => y.slice(5).trimStart()).join(`
`);
    if (!w) return;
    let b;
    try {
      b = JSON.parse(w);
    } catch {
      throw new Error("AI 流式响应格式异常，请重试。");
    }
    if (b?.type === "error") {
      const y = new Error(b.message || "AI 暂时无法回复，请重试。");
      throw y.code = b.code, y;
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
    b?.type === "done" && typeof b.model == "string" && (h = b, f = !0, n(b));
  };
  try {
    for (; !f; ) {
      const { value: p, done: w } = await c.read();
      if (w) break;
      v += m.decode(p, { stream: !0 });
      let b;
      for (; (b = v.search(/\r?\n\r?\n/)) >= 0; ) {
        const y = v.slice(b).match(/^\r?\n\r?\n/)[0];
        if ($(v.slice(0, b)), v = v.slice(b + y.length), f) break;
      }
    }
    if (v += m.decode(), v.trim() && !f && $(v), !f || !h) throw new Error("AI 流式连接提前结束，请重试。");
    return h;
  } finally {
    c.releaseLock(), Wn();
  }
}
async function xo(t, a) {
  const n = await oa("meal-plan", t, (i) => {
    i.type === "progress" && a(i.step);
  });
  if (!n.result || !["ready", "needs_evidence"].includes(n.result.status)) throw new Error("方案响应不完整，请保留输入并重试。");
  return n.result;
}
const $t = E([]), hn = E(""), Fn = /* @__PURE__ */ new Map();
let zn;
function is(t) {
  return t instanceof Error ? t.message : "报告暂时无法保存，请检查浏览器存储权限。";
}
function Eo(t) {
  return t.filter((a) => {
    const n = a.referenceConfirmed === !1 ? void 0 : de[a.foodId || ""];
    return ft.some((i) => {
      const d = ts(a, n, i.id);
      return typeof d.value != "number" && !d.range;
    });
  });
}
function _s(t) {
  $t.value = [t, ...$t.value.filter((a) => a.id !== t.id)].sort((a, n) => n.requestedAt.localeCompare(a.requestedAt));
}
async function mn(t) {
  try {
    await Gn("reports", t), hn.value = "", _s(t);
  } catch (a) {
    throw hn.value = is(a), _s({ ...t, persistenceFailed: !0 }), a;
  }
}
function la() {
  return zn || (zn = (async () => {
    try {
      $t.value = (await uo("reports")).sort((t, a) => a.requestedAt.localeCompare(t.requestedAt));
      for (const t of [...$t.value])
        t.status === "pending" && await mn({
          ...t,
          status: "interrupted",
          error: "上次分析在完成前中断，请重试。"
        });
    } catch (t) {
      hn.value = is(t);
    }
  })()), zn;
}
function Mo(t) {
  return $t.value.find((a) => a.date === t);
}
function Uo(t, a, n) {
  return !a || t.dataVersion !== Hs(a, n);
}
async function Do(t, a, { force: n = !1 } = {}) {
  const i = we();
  if (await it(pt(t).filter(($) => $.foodId && !$.nutritionSnapshot).map(($) => String($.foodId))), we() !== i || (await la(), we() !== i)) return;
  const d = Hs(t, a), r = `${i}:${t.date}:${d}`, u = Fn.get(r);
  if (u) return u;
  const c = $t.value.find(
    ($) => $.date === t.date && $.dataVersion === d && $.status === "complete" && !$.persistenceFailed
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
  }, v = pt(t), f = {
    id: crypto.randomUUID(),
    date: t.date,
    recordVersion: Bn(t),
    dataVersion: d,
    requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
    generatedAt: null,
    status: "pending",
    snapshot: {
      entries: v,
      intake: Gt(v),
      profile: m
    },
    result: null,
    error: ""
  }, h = (async () => {
    await mn(f);
    try {
      const $ = await kt("analyze-day", {
        date: t.date,
        entries: v,
        profile: m,
        requestId: f.id,
        ...t.photoReportIds?.length ? { photoReportIds: t.photoReportIds } : {}
      });
      if (we() !== i) return;
      const p = Eo(v);
      if (p.length) {
        const y = $.calculation?.estimation, k = y?.foods || [];
        if (!(y?.status === "complete" && y.missingFoodCount === p.length && k.length === p.length && p.every((R) => {
          const D = k.find((j) => j.entryId === String(v.indexOf(R))), A = R.referenceConfirmed === !1 ? void 0 : de[R.foodId || ""], M = ft.filter((j) => {
            const q = ts(R, A, j.id);
            return typeof q.value != "number" && !q.range;
          }).map((j) => j.id);
          return !!(D && M.every((j) => {
            const q = D.values[j], re = ft.find((he) => he.id === j);
            return q && re && fn(q, re.unit) !== null;
          }));
        })))
          throw new Error("AI 服务端没有返回完整的缺失营养估算。请停止并重新启动当前 Node 服务后重试；当天饮食记录已经保存。");
      }
      const w = ns(v, $.calculation?.estimation?.foods || [], { model: $.model, generatedAt: $.generatedAt }), b = Gt(w);
      await mn({
        ...f,
        snapshot: { ...f.snapshot, entries: w, intake: b },
        status: "complete",
        generatedAt: $.generatedAt,
        model: $.model,
        result: $.analysis,
        calculation: $.calculation ? { ...$.calculation, intake: b } : $.calculation
      });
    } catch ($) {
      if (we() !== i) return;
      await mn({ ...f, status: "failed", error: is($) });
    }
    return $t.value.find(($) => $.id === f.id);
  })();
  Fn.set(r, h);
  try {
    return await h;
  } finally {
    Fn.delete(r);
  }
}
function rs() {
  return {
    reports: $t,
    reportStorageError: hn,
    loadReports: la,
    latestReport: Mo,
    isStale: Uo,
    generateReport: Do
  };
}
const jo = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"], No = {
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
      const y = Number(n.modelValue);
      return String(n.modelValue).trim() && Number.isFinite(y) ? Math.min(n.max, Math.max(n.min, y)) : n.fallback;
    }), m = K(() => {
      const y = (c.value - n.min) / u.value, k = y - Math.round(y);
      return Array.from({ length: 31 }, (S, R) => ({
        key: R,
        major: R % 5 === 0,
        left: `${50 + (R - 15 - k) / 30 * 100}%`
      }));
    });
    let v = null;
    function f(y) {
      const k = Math.round((y - n.min) / n.step), S = n.step < 1 ? 1 : 0;
      return Number(Math.min(n.max, Math.max(n.min, n.min + k * n.step)).toFixed(S));
    }
    function h(y) {
      i("update:modelValue", f(y));
    }
    function $(y) {
      y.pointerType === "mouse" && y.button !== 0 || (y.preventDefault(), d.value.setPointerCapture(y.pointerId), r.value = !0, v = { x: y.clientX, value: c.value });
    }
    function p(y) {
      if (!v || !r.value) return;
      const k = d.value.getBoundingClientRect().width || 1;
      h(v.value + (y.clientX - v.x) / k * u.value);
    }
    function w() {
      r.value = !1, v = null;
    }
    function b(y) {
      const k = {
        ArrowRight: n.step,
        ArrowUp: n.step,
        ArrowLeft: -n.step,
        ArrowDown: -n.step,
        PageUp: n.step * 10,
        PageDown: -n.step * 10
      };
      y.key === "Home" ? (y.preventDefault(), h(n.min)) : y.key === "End" ? (y.preventDefault(), h(n.max)) : k[y.key] && (y.preventDefault(), h(c.value + k[y.key]));
    }
    return (y, k) => (s(), l("div", {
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
      onPointerdown: $,
      onPointermove: p,
      onPointerup: w,
      onPointercancel: w,
      onLostpointercapture: w,
      onKeydown: b
    }, [
      k[0] || (k[0] = e("span", { class: "vb-ruler-line" }, null, -1)),
      (s(!0), l(z, null, G(m.value, (S) => (s(), l("i", {
        key: S.key,
        class: Se({ major: S.major }),
        style: Ht({ left: S.left })
      }, null, 6))), 128)),
      k[1] || (k[1] = e("span", { class: "vb-ruler-indicator" }, null, -1))
    ], 42, jo));
  }
}, Ro = { class: "vb-dialog-overlay" }, To = { class: "vb-wizard-top" }, Po = { class: "vb-icon-badge" }, Oo = ["aria-valuenow", "aria-label"], Fo = { class: "vb-wizard-copy" }, zo = { class: "vb-small-label" }, Lo = { id: "vb-wizard-title" }, qo = { id: "vb-step-hint" }, Vo = {
  key: 0,
  class: "vb-sex-field"
}, Bo = { class: "vb-sr-only" }, Jo = ["aria-pressed", "onClick"], Go = { class: "vb-person-symbol" }, Ho = { class: "vb-choice-check" }, Wo = {
  key: 1,
  class: "vb-number-step"
}, Ko = { for: "vb-step-number" }, Yo = { class: "vb-number-control" }, Xo = ["inputmode", "min", "max", "step", "placeholder", "aria-invalid", "aria-describedby"], Qo = {
  key: 0,
  class: "vb-field"
}, Zo = { class: "vb-input-range" }, el = {
  key: 2,
  class: "vb-activity-field"
}, tl = { class: "vb-sr-only" }, nl = ["aria-pressed", "onClick"], sl = { class: "vb-activity-icon" }, al = { class: "vb-radio-mark" }, ol = { key: 0 }, ll = {
  key: 3,
  class: "vb-field"
}, il = {
  key: 4,
  class: "vb-skip-row"
}, rl = {
  id: "vb-step-error",
  class: "vb-field-error",
  "aria-live": "polite"
}, ul = { class: "vb-wizard-actions" }, dl = ["disabled"], cl = {
  class: "vb-button vb-button-primary",
  type: "submit"
}, vl = { class: "vb-wizard-account-login" }, ml = { class: "vb-wizard-privacy" }, pl = {
  __name: "ProfileWizard",
  props: { profile: { type: Object, default: null } },
  emits: ["complete", "close", "login"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = Rt(n.profile ? { ...n.profile } : { sex: "", age: "", height: "", weight: "", activity: "", physiologicalStage: "general" }), r = E(0), u = E(""), c = E(null), m = [
      { key: "sex", title: "先认识一下你", question: "你的生理性别是？", hint: "用于选择代谢公式与膳食参考值的分组；不方便填写可以跳过。" },
      { key: "age", title: "处于哪个人生阶段？", question: "你的年龄", unit: "岁", placeholder: "26", min: 0, max: 120, hint: "支持 0–120 岁，按年龄阶段展示参考数据。0 岁可补充月龄。" },
      { key: "height", title: "从身体的尺度开始", question: "你的身高", unit: "cm", placeholder: "170", min: 100, max: 250, hint: "脱鞋后的身高，精确到 0.1 cm 即可。" },
      { key: "weight", title: "记录现在的自己", question: "你目前的体重", unit: "kg", placeholder: "65", min: 25, max: 300, hint: "使用近期测量值，不需要填写目标体重。" },
      { key: "activity", title: "最后，看看日常节奏", question: "你的每日活动水平", hint: "综合工作、走动与运动选择最接近的一项。" }
    ], v = K(() => {
      const y = m[r.value], k = Ja(d.age)[y.key];
      return k ? { ...y, min: k[0], max: k[1] } : y;
    });
    function f() {
      if (r.value === 0 || r.value === 4 || !String(d[v.value.key] ?? "").trim()) return "";
      const y = Number(d[v.value.key]);
      return !Number.isFinite(y) || y < v.value.min || y > v.value.max || r.value === 1 && !Number.isInteger(y) ? `请输入 ${v.value.min}–${v.value.max} ${v.value.unit}${r.value === 1 ? "的整数年龄" : "范围内的数值"}` : "";
    }
    function h(y) {
      d.sex = y, u.value = "";
    }
    function $() {
      d[v.value.key] = "", u.value = "", r.value < 4 && r.value++;
    }
    function p() {
      if (u.value = f(), !u.value) {
        if (r.value < 4) {
          r.value++;
          return;
        }
        u.value = Jt(d), u.value || i("complete", { ...d });
      }
    }
    function w() {
      Le(() => c.value?.querySelector(".vb-step-input, .vb-choice-button, .vb-activity-choice")?.focus());
    }
    pe(r, () => {
      u.value = "", w();
    }), Oe(w);
    function b(y) {
      if (y.key === "Escape" && n.profile) {
        i("close");
        return;
      }
      if (y.key !== "Tab") return;
      const k = [...c.value.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")], S = k[0], R = k.at(-1);
      y.shiftKey && document.activeElement === S ? (y.preventDefault(), R.focus()) : !y.shiftKey && document.activeElement === R && (y.preventDefault(), S.focus());
    }
    return (y, k) => (s(), l("div", Ro, [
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
        e("div", To, [
          e("span", Po, [
            L(H, { name: "leaf" })
          ]),
          k[10] || (k[10] = e("span", null, "建立你的营养档案", -1)),
          t.profile ? (s(), l("button", {
            key: 0,
            class: "vb-icon-button",
            "aria-label": "关闭档案编辑",
            onClick: k[0] || (k[0] = (S) => y.$emit("close"))
          }, [
            L(H, { name: "close" })
          ])) : C("", !0)
        ]),
        e("div", {
          class: "vb-wizard-progress",
          role: "progressbar",
          "aria-valuenow": r.value + 1,
          "aria-valuemin": "1",
          "aria-valuemax": "5",
          "aria-label": `档案设置，第 ${r.value + 1} 步，共 5 步`
        }, [
          (s(), l(z, null, G(5, (S) => e("span", {
            key: S,
            class: Se({ filled: S <= r.value + 1 })
          }, null, 2)), 64))
        ], 8, Oo),
        e("form", {
          onSubmit: Pe(p, ["prevent"])
        }, [
          e("div", Fo, [
            e("span", zo, "第 " + o(r.value + 1) + " 步 / 共 5 步", 1),
            e("h2", Lo, o(v.value.title), 1),
            e("p", qo, o(v.value.hint), 1)
          ]),
          r.value === 0 ? (s(), l("fieldset", Vo, [
            e("legend", Bo, o(v.value.question), 1),
            (s(), l(z, null, G([["male", "男性"], ["female", "女性"]], ([S, R]) => e("button", {
              key: S,
              type: "button",
              class: Se(["vb-choice-button", { selected: d.sex === S }]),
              "aria-pressed": d.sex === S,
              onClick: (D) => h(S)
            }, [
              e("span", Go, o(S === "male" ? "♂" : "♀"), 1),
              e("strong", null, o(R), 1),
              e("span", Ho, [
                d.sex === S ? (s(), fe(H, {
                  key: 0,
                  name: "check",
                  size: 14
                })) : C("", !0)
              ])
            ], 10, Jo)), 64))
          ])) : r.value < 4 ? (s(), l("div", Wo, [
            e("label", Ko, o(v.value.question), 1),
            e("div", Yo, [
              ie((s(), l("input", {
                id: "vb-step-number",
                key: v.value.key,
                "onUpdate:modelValue": k[1] || (k[1] = (S) => d[v.value.key] = S),
                class: "vb-step-input",
                type: "number",
                inputmode: r.value === 1 ? "numeric" : "decimal",
                min: v.value.min,
                max: v.value.max,
                step: r.value === 1 ? 1 : 0.1,
                placeholder: v.value.placeholder,
                "aria-invalid": !!u.value,
                "aria-describedby": u.value ? "vb-step-error" : "vb-step-hint",
                onInput: k[2] || (k[2] = (S) => u.value = "")
              }, null, 40, Xo)), [
                [ke, d[v.value.key]]
              ]),
              e("span", null, o(v.value.unit), 1)
            ]),
            L(No, {
              modelValue: d[v.value.key],
              "onUpdate:modelValue": [
                k[3] || (k[3] = (S) => d[v.value.key] = S),
                k[4] || (k[4] = (S) => u.value = "")
              ],
              min: v.value.min,
              max: v.value.max,
              step: r.value === 1 ? 1 : 0.1,
              fallback: Number(v.value.placeholder),
              label: v.value.question,
              unit: v.value.unit
            }, null, 8, ["modelValue", "min", "max", "step", "fallback", "label", "unit"]),
            r.value === 1 && String(d.age) === "0" ? (s(), l("label", Qo, [
              k[11] || (k[11] = O("月龄（可选，0–11个月）", -1)),
              ie(e("input", {
                "onUpdate:modelValue": k[5] || (k[5] = (S) => d.ageMonths = S),
                type: "number",
                min: "0",
                max: "11",
                step: "1",
                placeholder: "未填时暂不匹配婴儿参考值"
              }, null, 512), [
                [ke, d.ageMonths]
              ])
            ])) : C("", !0),
            e("p", Zo, o(v.value.min) + "–" + o(v.value.max) + " " + o(v.value.unit) + " · 可拖动刻度调节", 1)
          ])) : (s(), l("fieldset", el, [
            e("legend", tl, o(v.value.question), 1),
            (s(!0), l(z, null, G(g(es), (S) => (s(), l("button", {
              key: S.key,
              type: "button",
              class: Se(["vb-activity-choice", { selected: d.activity === S.key }]),
              "aria-pressed": d.activity === S.key,
              onClick: (R) => d.activity = S.key
            }, [
              e("span", sl, [
                L(H, {
                  name: S.icon
                }, null, 8, ["name"])
              ]),
              e("span", null, [
                e("strong", null, o(S.label), 1),
                e("small", null, o(S.detail), 1)
              ]),
              e("span", al, [
                d.activity === S.key ? (s(), l("i", ol)) : C("", !0)
              ])
            ], 10, nl))), 128))
          ])),
          r.value === 4 ? (s(), l("label", ll, [
            k[13] || (k[13] = O("生理阶段（可选）", -1)),
            ie(e("select", {
              "onUpdate:modelValue": k[6] || (k[6] = (S) => d.physiologicalStage = S)
            }, [...k[12] || (k[12] = [
              e("option", { value: "general" }, "一般情况", -1),
              e("option", { value: "pregnant" }, "孕期", -1),
              e("option", { value: "lactating" }, "哺乳期", -1),
              e("option", { value: "special" }, "其他需专业评估的情况", -1)
            ])], 512), [
              [Je, d.physiologicalStage]
            ]),
            k[14] || (k[14] = e("small", null, "特殊阶段暂停通用营养目标；记录和查询仍可使用。", -1))
          ])) : C("", !0),
          r.value < 4 ? (s(), l("div", il, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: $
            }, "跳过此项")
          ])) : C("", !0),
          e("p", rl, o(u.value), 1),
          e("div", ul, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: r.value === 0 && !t.profile,
              onClick: k[7] || (k[7] = (S) => r.value > 0 ? r.value-- : y.$emit("close"))
            }, [
              L(H, {
                name: "back",
                size: 17
              }),
              O(o(r.value === 0 && t.profile ? "取消" : "上一步"), 1)
            ], 8, dl),
            e("button", cl, [
              O(o(r.value === 4 ? "保存我的身体档案" : "下一步"), 1),
              L(H, {
                name: "arrow",
                size: 17
              })
            ])
          ])
        ], 32),
        e("button", {
          type: "button",
          class: "vb-button vb-button-quiet vb-skip-all",
          onClick: k[8] || (k[8] = (S) => i("complete", { sex: "", age: "", height: "", weight: "", activity: "" }))
        }, "跳过整个档案，先体验网站"),
        e("p", vl, [
          k[15] || (k[15] = O("已有邮箱账号？ ", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: k[9] || (k[9] = (S) => i("login"))
          }, "登录")
        ]),
        e("p", ml, [
          L(H, {
            name: "lock",
            size: 13
          }),
          k[16] || (k[16] = O("游客档案保存在本机；登录后可同步档案与饮食记录", -1))
        ])
      ], 544)
    ]));
  }
}, _n = (t) => String(t?.name || "").split(" · ")[0].replace(/（[^）]*）/g, "").trim();
function An(t) {
  if (t?.__summary) return t.state || "";
  if (!t?.expanded) return t?.state || "";
  const a = String(t.source?.description || ""), n = [];
  return /\bRAW\b/.test(a) ? n.push("生") : /\bRSTD\b|ROASTED/.test(a) ? n.push("烤熟") : /\bBKD\b/.test(a) ? n.push("烘焙") : /FRIED/.test(a) ? n.push("煎炸") : /\bCKD\b|COOKED|\bBLD\b/.test(a) && n.push("熟"), /\bDRY MIX\b/.test(a) ? n.push("干混合料") : /\bDRIED\b|\bDRY\b/.test(a) && n.push("干制"), /\bCND\b/.test(a) && n.push("罐装"), /\bFRZ\b|FROZEN/.test(a) && n.push("冷冻"), /WO\/?\s*SALT|WITHOUT SALT/.test(a) ? n.push("无盐") : /\bW\/SALT\b|\bSALTED\b/.test(a) && n.push("加盐"), n.length ? n.join(" · ") : "具体品种与配方见数据来源";
}
const ia = [
  { name: "豆腐", match: /豆腐|tofu/i, items: [["usda-16427", "普通豆腐 · 硫酸钙凝固"], ["sr28-16126", "硬豆腐 · 硫酸钙与卤水凝固"], ["sr28-16127", "嫩豆腐 · 硫酸钙与卤水凝固"], ["sr28-16159", "特硬豆腐 · 卤水凝固"], ["sr28-16129", "油炸豆腐"]] },
  { name: "西兰花", match: /西兰花|broccoli/i, items: [["broccoli", "西兰花 · 生"], ["sr28-11091", "西兰花 · 水煮沥干，无盐"]] },
  { name: "胡萝卜", match: /胡萝卜|carrot/i, items: [["carrot", "胡萝卜 · 生"], ["sr28-11125", "胡萝卜 · 水煮沥干，无盐"]] },
  { name: "菠菜", match: /菠菜|spinach/i, items: [["spinach", "菠菜 · 生"], ["sr28-11458", "菠菜 · 水煮沥干，无盐"]] },
  { name: "番茄", match: /番茄|西红柿|tomato/i, items: [["tomato", "红番茄 · 生"], ["sr28-11530", "红番茄 · 熟"]] }
];
function fl(t) {
  return (ia.find((n) => n.items.some(([i]) => i === t?.key) || [n.name, ...n.name === "番茄" ? ["西红柿"] : []].includes(t?.name))?.items || []).filter(([n]) => de[n]?.source).map(([n, i]) => ({ id: n, label: i }));
}
const bl = Object.fromEntries(ia.flatMap((t) => t.items)), ra = (t) => bl[t] || "";
function gl(t) {
  return t?.image ? Promise.resolve({
    ...t.imageCredit,
    image: t.image,
    subject: t.name,
    imageCredit: t.imageCredit,
    imageLabel: "食物照片",
    imageNote: t.imageNote
  }) : Promise.resolve(null);
}
function ua(t) {
  const a = E(null), n = E(!1), i = E(!1);
  let d = 0;
  async function r(u = !1) {
    const c = g(typeof t == "function" ? t() : t), m = ++d;
    if (a.value = null, i.value = !1, n.value = !!c && !c.image, !c) {
      n.value = !1;
      return;
    }
    try {
      a.value = await gl(c, { force: u }), i.value = !a.value;
    } catch {
      i.value = !0;
    } finally {
      m === d && (n.value = !1);
    }
  }
  return pe(() => {
    const u = g(typeof t == "function" ? t() : t);
    return [u?.key, u?.image];
  }, () => r(), { immediate: !0 }), { photo: a, loading: n, failed: i, retry: () => r(!0) };
}
function xt(t) {
  const a = typeof t == "string" ? t.trim() : "";
  return !a || /deepseek/i.test(a) ? "维衡 AI" : a;
}
const hl = {
  class: "vb-food-estimate vb-glass",
  "aria-live": "polite"
}, yl = { key: 0 }, kl = { key: 1 }, wl = {
  key: 2,
  role: "status"
}, $l = { key: 3 }, Cl = { class: "vb-portion-macros" }, Il = { key: 0 }, _l = {
  key: 4,
  class: "vb-feature-error",
  role: "alert"
}, Al = { class: "vb-estimate-adjust" }, Sl = { class: "vb-field" }, xl = ["disabled"], El = {
  __name: "FoodNutritionEstimate",
  props: { food: Object },
  emits: ["resolved"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(!1), r = E(""), u = E(null), c = E("");
    let m = 0;
    function v(p) {
      try {
        const b = JSON.parse(qe.getItem("weiheng.food-estimate." + p?.key) || "null");
        if (b?.estimate)
          return u.value = { ...b, cached: !0 }, c.value = b.recipe || "", i("resolved", u.value), !0;
      } catch {
      }
      const w = Ws.estimates?.[p?.key];
      return w ? (u.value = { foodId: p.key, status: "complete", basisGrams: 100, valueType: "ai-estimate", cached: !0, model: w.model, generatedAt: w.generatedAt, estimate: { entryId: p.key, name: p.name, grams: 100, values: w.values, assumption: w.assumption } }, i("resolved", u.value), !0) : !1;
    }
    async function f() {
      const p = ++m, w = n.food?.key;
      d.value = !0, r.value = "", u.value = null, i("resolved", null);
      try {
        const b = await kt("food-estimate", { foodId: w, recipe: c.value.trim() });
        if (p !== m) return;
        u.value = b;
        try {
          qe.setItem("weiheng.food-estimate." + w, JSON.stringify({ ...b, recipe: c.value }));
        } catch {
          r.value = "估算已返回，但本机缓存保存失败。";
        }
        i("resolved", b);
      } catch (b) {
        p === m && (r.value = b.message);
      } finally {
        p === m && (d.value = !1);
      }
    }
    pe(() => n.food?.key, () => {
      m++, c.value = "", r.value = "", d.value = !1, u.value = null, n.food && v(n.food);
    }, { immediate: !0 }), Ee(() => {
      m++;
    });
    const h = (p, w) => fn(p, w), $ = () => Object.values(u.value?.estimate?.values || {}).some((p) => p && typeof p.value != "number" && typeof p.low == "number" && typeof p.high == "number");
    return (p, w) => (s(), l("section", hl, [
      e("h3", null, o(u.value ? "AI 估算参考" : "AI 营养估算"), 1),
      u.value?.estimate ? (s(), l("p", yl, [...w[1] || (w[1] = [
        e("strong", null, "每100克可食部 · AI单值参考，不是数据库值", -1)
      ])])) : (s(), l("p", kl, "只估算缺失的热量、蛋白质、碳水和脂肪；数据库已有的营养数值保持原样。")),
      d.value ? (s(), l("p", wl, "正在估算…")) : C("", !0),
      u.value?.estimate ? (s(), l("div", $l, [
        e("div", Cl, [
          (s(!0), l(z, null, G(g(ft).filter((b) => h(u.value.estimate.values[b.id], b.unit) !== null), (b) => (s(), l("div", {
            key: b.id
          }, [
            e("span", null, o(b.name), 1),
            e("strong", null, [
              O(o(h(u.value.estimate.values[b.id], b.unit)) + " ", 1),
              e("small", null, o(b.unit), 1)
            ])
          ]))), 128))
        ]),
        e("p", null, o($() ? "旧估算范围按上下限中点换为单值参考；" : "") + o(u.value.estimate.assumption), 1),
        u.value.cached ? (s(), l("small", Il, "已保存的预估 · " + o(g(xt)(u.value.model || u.value.requestedModel)) + " · " + o(u.value.generatedAt) + " · 基准100克；不在查询时重新调用AI。", 1)) : C("", !0),
        w[2] || (w[2] = e("small", null, "按常见品种与做法给出单一参考值。实际配方、用油和份量会造成误差；维生素和矿物质仍显示未知。", -1))
      ])) : C("", !0),
      r.value ? (s(), l("p", _l, o(r.value), 1)) : C("", !0),
      e("details", Al, [
        e("summary", null, o(u.value ? "按实际做法调整估算" : "补充实际做法（可选）"), 1),
        e("label", Sl, [
          w[3] || (w[3] = O("原料与做法", -1)),
          ie(e("textarea", {
            "onUpdate:modelValue": w[0] || (w[0] = (b) => c.value = b),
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
          onClick: f
        }, o(d.value ? "估算中…" : r.value ? "重试估算" : u.value ? "按补充内容重新估算" : "生成估算"), 9, xl)
      ])
    ]));
  }
};
function Ml(t) {
  const a = String(t?.name || ""), n = String(t?.state || ""), i = (d, r) => ({ label: `${d} · 估算${r}克`, grams: r });
  return /米饭/.test(a) && !/生|干/.test(n) ? [i("小碗", 100), i("中碗", 150), i("大碗", 200)] : /鸡蛋/.test(a) && !/粉|液|鸭|鹅/.test(a) ? [i("1个去壳", 50)] : /香蕉/.test(a) ? [i("1根去皮", 100)] : /苹果/.test(a) ? [i("小个去核", 150), i("中个去核", 200)] : /牛奶|酸奶/.test(a) && !/粉|干酪|奶油/.test(a) ? [i("小杯（按重量）", 200), i("一份（按重量）", 250)] : [];
}
const Ul = {
  key: 0,
  class: "vb-portion-presets"
}, Dl = ["onClick"], da = {
  __name: "PortionPicker",
  props: { food: Object },
  emits: ["choose"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = K(() => Ml(n.food));
    return (r, u) => d.value.length ? (s(), l("div", Ul, [
      u[0] || (u[0] = e("span", null, "份量参考", -1)),
      (s(!0), l(z, null, G(d.value, (c) => (s(), l("button", {
        key: c.label,
        class: "vb-button vb-button-quiet",
        type: "button",
        onClick: (m) => i("choose", c.grams)
      }, o(c.label), 9, Dl))), 128)),
      u[1] || (u[1] = e("small", null, "界面估重示例，非标准量具；请按实际大小修改克数。杯按重量估计，不将毫升直接换算为克。", -1))
    ])) : C("", !0);
  }
}, jl = ["src", "alt", "loading"], Nl = {
  key: 1,
  class: "vb-food-photo-placeholder"
}, us = /* @__PURE__ */ Object.assign({ inheritAttrs: !0 }, {
  __name: "FoodImage",
  props: { food: Object, photo: Object, loading: Boolean, failed: Boolean, label: { type: Boolean, default: !0 }, lazy: { type: Boolean, default: !0 } },
  emits: ["image-error"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(!1);
    return pe(() => n.photo?.image, () => d.value = !1), (r, u) => (s(), l("div", {
      class: Se(["vb-food-visual", { "is-unavailable": !t.photo?.image || d.value, "is-loading": t.loading }])
    }, [
      t.photo?.image && !d.value ? (s(), l("img", {
        key: 0,
        src: t.photo.image,
        alt: t.food?.imageAlt || t.food?.name,
        loading: t.lazy ? "lazy" : "eager",
        decoding: "async",
        onError: u[0] || (u[0] = (c) => {
          d.value = !0, i("image-error");
        })
      }, null, 40, jl)) : (s(), l("div", Nl, [
        L(H, {
          name: "bowl",
          size: 35
        }),
        e("strong", null, o(g(ra)(t.food?.key) || String(t.food?.name || "").split(" · ")[0]), 1),
        e("small", null, o(t.loading ? "正在加载照片…" : "该营养样本暂无单独照片"), 1)
      ])),
      t.label && t.photo?.image && !d.value ? (s(), l("span", {
        key: 2,
        class: Se({ "is-generated": t.photo.imageCredit?.generated, "is-online": t.photo.onlineCandidate })
      }, o(t.photo.imageLabel || "食物照片"), 3)) : C("", !0)
    ], 2));
  }
}), Rl = { class: "vb-food-detail-top" }, Tl = { class: "vb-eyebrow" }, Pl = { class: "vb-food-state" }, Ol = { class: "vb-pill" }, Fl = {
  key: 0,
  class: "vb-field"
}, zl = ["value"], Ll = ["value"], ql = {
  key: 0,
  class: "vb-intake-more"
}, Vl = {
  key: 1,
  class: "vb-feature-error"
}, Bl = { class: "vb-portion-controls" }, Jl = ["max"], Gl = ["value"], Hl = { class: "vb-portion-macros" }, Wl = { key: 0 }, Kl = { key: 0 }, Yl = ["disabled"], Xl = { class: "vb-food-all-nutrients" }, Ql = { class: "vb-nutrient-table" }, Zl = { class: "vb-nutrient-table-head" }, ei = { key: 0 }, ti = ["href"], ni = { key: 1 }, si = { key: 2 }, ai = ["href"], oi = ["href"], li = {
  __name: "FoodDetailModal",
  props: { foodId: String },
  emits: ["close", "add"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(n.foodId), r = E(100), u = E(Me()), c = E("unspecified"), m = E(null);
    pe(() => n.foodId, (M) => {
      d.value = M;
    }), pe(d, () => {
      m.value = null;
    });
    const v = K(() => de[d.value]), f = E("");
    async function h() {
      const M = d.value;
      f.value = "";
      try {
        await it(M);
      } catch (j) {
        d.value === M && (f.value = j.message);
      }
    }
    pe(d, h, { immediate: !0 });
    const $ = K(() => fl(de[n.foodId])), p = K(() => ft.some((M) => typeof v.value?.nutrients?.[M.id] != "number")), w = K(() => v.value?.__summary ? null : Wt(v.value, p.value ? m.value : null)), b = K(() => Gt([{ foodId: v.value.key, grams: Number(r.value), nutritionSnapshot: w.value }]).totals), y = K(() => !v.value?.__summary && Number(r.value) >= 0.1 && Number(r.value) <= 5e3 && u.value && u.value <= Me()), { photo: k, loading: S, failed: R } = ua(() => v.value), D = K(() => v.value?.imageCredit || k.value?.imageCredit || k.value);
    function A() {
      y.value && i("add", { foodId: v.value.key, grams: Number(r.value), date: u.value, meal: c.value, nutritionSnapshot: w.value });
    }
    return (M, j) => v.value ? (s(), fe(Qe, {
      key: 0,
      title: "食物详情",
      wide: "",
      onClose: j[6] || (j[6] = (q) => M.$emit("close"))
    }, {
      default: Ye(() => [
        e("div", Rl, [
          e("figure", null, [
            L(us, {
              food: v.value,
              photo: g(k),
              loading: g(S),
              failed: g(R),
              label: !1,
              lazy: !1,
              class: "vb-food-detail-image"
            }, null, 8, ["food", "photo", "loading", "failed"])
          ]),
          e("div", null, [
            e("p", Tl, o(v.value.categoryName), 1),
            e("h1", null, o(g(ra)(v.value.key) || g(_n)(v.value)), 1),
            e("p", Pl, o(g(An)(v.value)), 1),
            e("span", Ol, o(v.value.source ? "数据库" : m.value ? "AI估算" : "数据不完整"), 1),
            $.value.length ? (s(), l("label", Fl, [
              j[7] || (j[7] = O("选择营养样本", -1)),
              ie(e("select", {
                "onUpdate:modelValue": j[0] || (j[0] = (q) => d.value = q),
                "aria-label": "选择营养样本"
              }, [
                $.value.some((q) => q.id === n.foodId) ? C("", !0) : (s(), l("option", {
                  key: 0,
                  value: n.foodId
                }, "当前食物 · " + o(g(de)[n.foodId]?.source ? "数据库" : "通用估算"), 9, zl)),
                (s(!0), l(z, null, G($.value, (q) => (s(), l("option", {
                  key: q.id,
                  value: q.id
                }, o(q.label), 9, Ll))), 128))
              ], 512), [
                [Je, d.value]
              ]),
              j[8] || (j[8] = e("small", null, "按实际品种和做法选择，不同样本分别计算。", -1))
            ])) : C("", !0)
          ])
        ]),
        p.value && !v.value.__summary ? (s(), l("details", ql, [
          j[9] || (j[9] = e("summary", null, "查看估算依据与调整", -1)),
          L(El, {
            food: v.value,
            onResolved: j[1] || (j[1] = (q) => m.value = q)
          }, null, 8, ["food"])
        ])) : C("", !0),
        f.value ? (s(), l("p", Vl, [
          O(o(f.value) + " ", 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: h
          }, "重试")
        ])) : C("", !0),
        e("form", {
          class: "vb-food-portion-form",
          onSubmit: Pe(A, ["prevent"])
        }, [
          L(da, {
            food: v.value,
            onChoose: j[2] || (j[2] = (q) => r.value = q)
          }, null, 8, ["food"]),
          e("div", Bl, [
            e("label", null, [
              j[10] || (j[10] = O("可食部重量", -1)),
              ie(e("input", {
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
              j[12] || (j[12] = O("记录日期", -1)),
              ie(e("input", {
                "onUpdate:modelValue": j[4] || (j[4] = (q) => u.value = q),
                type: "date",
                max: g(Me)(),
                required: ""
              }, null, 8, Jl), [
                [ke, u.value]
              ])
            ]),
            e("label", null, [
              j[13] || (j[13] = O("餐次", -1)),
              ie(e("select", {
                "onUpdate:modelValue": j[5] || (j[5] = (q) => c.value = q)
              }, [
                (s(!0), l(z, null, G(g(qt), ([q, re]) => (s(), l("option", {
                  key: q,
                  value: q
                }, o(re), 9, Gl))), 128))
              ], 512), [
                [Je, c.value]
              ])
            ])
          ]),
          e("div", Hl, [
            (s(!0), l(z, null, G(g(ft), (q) => (s(), l("div", {
              key: q.id
            }, [
              e("span", null, o(q.id === "carbs" ? "碳水" : q.name), 1),
              e("strong", null, [
                O(o(g($s)(b.value[q.id])) + " ", 1),
                b.value[q.id].value != null || b.value[q.id].range ? (s(), l("small", Wl, o(q.unit), 1)) : C("", !0)
              ]),
              b.value[q.id].range ? (s(), l("small", Kl, "AI估算")) : C("", !0)
            ]))), 128))
          ]),
          e("button", {
            class: "vb-button vb-button-primary",
            type: "submit",
            disabled: !y.value
          }, [
            L(H, {
              name: "plus",
              size: 16
            }),
            j[14] || (j[14] = O("添加记录", -1))
          ], 8, Yl),
          j[15] || (j[15] = e("small", { class: "vb-data-note" }, "加入本次选择，实际吃过后保存当天记录。", -1))
        ], 32),
        e("details", Xl, [
          j[20] || (j[20] = e("summary", null, "查看完整营养与依据", -1)),
          j[21] || (j[21] = e("p", null, "每100克可食部；未知值不按0计算。AI单值为参考估算，不是实测值；旧估算范围按上下限中点换算。", -1)),
          e("div", Ql, [
            e("div", Zl, [
              j[16] || (j[16] = e("span", null, "营养指标", -1)),
              j[17] || (j[17] = e("span", null, "每100克数据库值", -1)),
              e("span", null, "本份 " + o(r.value) + " 克", 1)
            ]),
            (s(!0), l(z, null, G(g(Ga), (q) => (s(), l("div", {
              key: q.id
            }, [
              e("span", null, o(q.name), 1),
              e("span", null, o(g(yt)(v.value.nutrients[q.id])) + " " + o(v.value.nutrients[q.id] != null ? q.unit : ""), 1),
              e("span", null, o(g($s)(b.value[q.id])) + " " + o(b.value[q.id].value != null || b.value[q.id].range ? q.unit : "") + o(b.value[q.id].range ? " · AI估算" : ""), 1)
            ]))), 128))
          ]),
          e("p", null, "完整样本：" + o(v.value.name), 1),
          v.value.source ? (s(), l("p", ei, [
            e("a", {
              href: v.value.source.url,
              target: "_blank",
              rel: "noopener"
            }, o(v.value.source.name), 9, ti),
            O(" · " + o(v.value.source.id) + " · " + o(v.value.source.license), 1),
            j[18] || (j[18] = e("br", null, null, -1)),
            O(o(v.value.source.description), 1)
          ])) : (s(), l("p", ni, "当前食物无可靠配方成分表；仅显示已保存的AI宏量营养估算，其余未知。")),
          j[22] || (j[22] = e("p", null, "碳水为差减法，维A采用RAE，叶酸采用DFE；不同口径不直接换算。", -1)),
          D.value ? (s(), l("p", si, [
            j[19] || (j[19] = O("图片：", -1)),
            e("a", {
              href: D.value.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, o(D.value.title), 9, ai),
            O(" / " + o(D.value.author) + " · ", 1),
            e("a", {
              href: D.value.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, o(D.value.license), 9, oi),
            O(" · " + o(D.value.modifications), 1)
          ])) : C("", !0)
        ])
      ]),
      _: 1
    })) : C("", !0);
  }
}, ii = { class: "vb-report-heading" }, ri = { class: "vb-small-label" }, ui = { class: "vb-pill" }, di = {
  key: 0,
  class: "vb-data-note"
}, ci = { key: 1 }, vi = ["disabled"], mi = {
  key: 2,
  class: "vb-inline-warning"
}, pi = {
  key: 3,
  class: "vb-inline-warning"
}, fi = { key: 4 }, bi = {
  key: 5,
  class: "vb-ai-progress vb-report-progress",
  role: "status"
}, gi = {
  key: 6,
  class: "vb-report-error",
  role: "alert"
}, hi = ["disabled"], yi = {
  key: 7,
  class: "vb-feature-error"
}, ki = {
  key: 0,
  class: "vb-report-estimation",
  "aria-live": "polite"
}, wi = { class: "vb-report-estimation-heading" }, $i = { class: "vb-pill" }, Ci = {
  key: 0,
  class: "vb-report-estimation-list"
}, Ii = { class: "vb-report-estimation-values" }, _i = {
  key: 1,
  class: "vb-intake-more"
}, Ai = { class: "vb-report-comparison" }, Si = { key: 0 }, xi = { key: 1 }, Ei = { key: 2 }, Mi = { key: 3 }, Ui = { key: 4 }, Di = { key: 5 }, ji = { key: 6 }, Ni = { key: 7 }, Ri = {
  key: 9,
  class: "vb-report-content"
}, Ti = { class: "vb-report-summary" }, Pi = { class: "vb-inline-warning" }, Oi = {
  key: 10,
  class: "vb-intake-more"
}, Fi = { class: "vb-report-meta" }, zi = { key: 0 }, Li = {
  __name: "AiReportModal",
  props: { report: Object, record: Object, stale: Boolean, error: String, date: String },
  emits: ["close", "retry", "record"],
  setup(t) {
    const a = t, n = K(() => a.report?.calculation?.targets || Gs(a.report?.snapshot?.profile)), i = K(() => {
      const $ = a.report?.snapshot, p = a.report?.calculation?.estimation?.foods || [];
      if (!$ || !p.length) return $?.intake;
      const w = ns($.entries || [], p, { model: a.report?.model, generatedAt: a.report?.generatedAt });
      return Gt(w);
    }), d = [
      ["overview", "摄入概况"],
      ["targetComparison", "与目标的关系"],
      ["foodMix", "食物搭配"],
      ["attention", "值得关注"],
      ["suggestions", "下一餐可以这样调整"]
    ], r = ($) => $ ? new Date($).toLocaleString("zh-CN", { hour12: !1 }) : "", u = K(() => (a.report?.snapshot?.entries || []).flatMap(($) => {
      const p = $.referenceConfirmed === !1 ? null : de[$.foodId], w = ft.filter((b) => {
        const y = ts($, p, b.id);
        return typeof y.value != "number" && !y.range;
      }).map((b) => b.id);
      return w.length ? [{ name: $.name, grams: $.grams, missing: w }] : [];
    })), c = K(() => a.report?.calculation?.estimation?.missingFoodCount ?? u.value.length), m = K(() => a.report?.calculation?.estimation?.foods || []), v = ($) => ($ > 0 ? "+" : $ < 0 ? "−" : "") + yt(Math.abs($)), f = ($) => v(Ha($)), h = ($) => `${Object.values($?.values || {}).some((w) => w && typeof w.value != "number" && typeof w.low == "number" && typeof w.high == "number") ? "旧估算范围按上下限中点换为单值参考；" : ""}${$?.assumption || ""}`;
    return ($, p) => (s(), fe(Qe, {
      title: "AI 营养分析",
      wide: "",
      onClose: p[5] || (p[5] = (w) => $.$emit("close"))
    }, {
      default: Ye(() => [
        e("div", ii, [
          e("div", null, [
            e("span", ri, o(t.report?.date || t.record?.date || t.date), 1),
            p[6] || (p[6] = e("h3", null, "读懂这一天的饮食", -1))
          ]),
          e("span", ui, o(t.report?.status === "complete" ? "分析完成" : t.report?.status === "pending" ? "分析中" : ["failed", "interrupted"].includes(t.report?.status) || t.error ? "未完成" : t.record ? "尚未生成" : "无饮食记录"), 1)
        ]),
        t.record ? (s(), l("p", di, "饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。")) : C("", !0),
        t.record && !t.report && !t.error ? (s(), l("section", ci, [
          p[7] || (p[7] = e("p", null, "分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: p[0] || (p[0] = (w) => $.$emit("retry"))
          }, "开始AI分析", 8, vi)
        ])) : C("", !0),
        t.stale && t.record && t.report?.status === "complete" ? (s(), l("p", mi, [
          p[8] || (p[8] = O("记录已更新，当前结果对应旧记录。", -1)),
          t.report?.status !== "pending" ? (s(), l("button", {
            key: 0,
            class: "vb-text-button",
            onClick: p[1] || (p[1] = (w) => $.$emit("retry"))
          }, "重新分析")) : C("", !0)
        ])) : C("", !0),
        !t.record && t.report ? (s(), l("p", pi, "当前没有对应的饮食记录，仍可查看已保存的报告快照。")) : t.record ? C("", !0) : (s(), l("section", fi, [
          p[9] || (p[9] = e("h3", null, "所选日期还没有饮食记录", -1)),
          p[10] || (p[10] = e("p", null, "先保存一餐，再生成这一天的报告。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: p[2] || (p[2] = (w) => $.$emit("record"))
          }, "去记录饮食")
        ])),
        t.report?.status === "pending" ? (s(), l("div", bi, [
          p[12] || (p[12] = e("span", { class: "vb-loading-ring" }, null, -1)),
          e("div", null, [
            p[11] || (p[11] = e("strong", null, "正在分析饮食搭配与营养目标…", -1)),
            e("small", null, o(c.value ? "同时自动估算 " + c.value + " 项食物的缺失指标。" : "程序已计算营养汇总，维衡 AI 正在生成解释与建议。"), 1)
          ])
        ])) : C("", !0),
        t.error || ["failed", "interrupted"].includes(t.report?.status) ? (s(), l("div", gi, [
          e("h3", null, o(t.report?.status === "interrupted" ? "AI 分析已中断" : "AI 分析生成失败"), 1),
          e("p", null, o(t.error || t.report.error), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: p[3] || (p[3] = (w) => $.$emit("retry"))
          }, "重新分析", 8, hi)
        ])) : C("", !0),
        t.report?.persistenceFailed ? (s(), l("p", yi, "报告暂时未写入浏览器数据库，请保留此页并检查存储权限。")) : C("", !0),
        t.report?.snapshot ? (s(), l(z, { key: 8 }, [
          p[16] || (p[16] = e("h3", { class: "vb-report-section-title" }, "今日摄入汇总", -1)),
          L(os, {
            summary: i.value || t.report.snapshot.intake,
            targets: n.value,
            estimating: t.report.status === "pending",
            details: ""
          }, null, 8, ["summary", "targets", "estimating"]),
          c.value ? (s(), l("section", ki, [
            e("div", wi, [
              e("div", null, [
                e("h3", null, o(c.value === 1 ? "有 1 项食物缺少部分营养数据" : `有多项食物缺少部分营养数据（${c.value} 项）`), 1),
                p[13] || (p[13] = e("p", null, "缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。", -1))
              ]),
              e("span", $i, o(t.report?.status === "pending" ? "正在估算" : "AI 参考估算"), 1)
            ]),
            p[14] || (p[14] = e("p", { class: "vb-data-note" }, "缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。", -1)),
            m.value.length ? (s(), l("ul", Ci, [
              (s(!0), l(z, null, G(m.value, (w) => (s(), l("li", {
                key: w.entryId
              }, [
                e("div", null, [
                  e("strong", null, o(w.name) + " · " + o(g(yt)(w.grams)) + " 克", 1),
                  e("small", null, o(h(w)), 1)
                ]),
                e("div", Ii, [
                  (s(!0), l(z, null, G(g(ft).filter((b) => g(fn)(w.values[b.id], b.unit) !== null), (b) => (s(), l("span", {
                    key: b.id
                  }, o(b.id === "carbs" ? "碳水" : b.name) + " " + o(g(yt)(g(fn)(w.values[b.id], b.unit))) + " " + o(b.unit), 1))), 128))
                ])
              ]))), 128))
            ])) : C("", !0)
          ])) : C("", !0),
          t.report.calculation?.comparison ? (s(), l("details", _i, [
            p[15] || (p[15] = e("summary", null, "查看与需求参考的比较", -1)),
            e("div", Ai, [
              (s(!0), l(z, null, G(t.report.calculation.comparison, (w) => (s(), l("div", {
                key: w.id
              }, [
                e("span", null, o(w.id === "carbs" ? "碳水" : w.name), 1),
                w.estimatedRange?.delta ? (s(), l("strong", Si, " AI 估算参考差值：" + o(f(w.estimatedRange.delta)) + " " + o(w.unit), 1)) : w.delta !== null ? (s(), l("strong", xi, o(w.delta > 0 ? "+" : "") + o(g(yt)(w.delta)) + " " + o(w.unit), 1)) : (s(), l("strong", Ei, o(w.estimatedRange || w.complete && w.target === null ? "缺少个人目标，无法计算差值" : "AI 估算尚未完成"), 1)),
                w.estimatedRange?.delta ? (s(), l("small", Mi, "按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。")) : w.estimatedRange && !w.estimatedRange.delta ? (s(), l("small", Ui, "含AI单值估算，暂无适用个人目标。")) : w.delta !== null ? (s(), l("small", Di, "记录合计减去全天目标，记录未必覆盖全天。")) : w.complete && w.target === null ? (s(), l("small", ji, "请完善个人营养档案后再查看与目标的差值。")) : (s(), l("small", Ni, "数据不完整，暂不比较。"))
              ]))), 128))
            ])
          ])) : C("", !0)
        ], 64)) : C("", !0),
        t.report?.result ? (s(), l("div", Ri, [
          p[17] || (p[17] = e("span", { class: "vb-small-label" }, "AI 解释与建议", -1)),
          e("p", Ti, o(t.report.result.summary), 1),
          (s(), l(z, null, G(d, ([w, b]) => e("section", { key: w }, [
            t.report.result[w]?.length ? (s(), l(z, { key: 0 }, [
              e("h3", null, o(b), 1),
              e("ul", null, [
                (s(!0), l(z, null, G(t.report.result[w], (y, k) => (s(), l("li", { key: k }, o(y), 1))), 128))
              ])
            ], 64)) : C("", !0)
          ])), 64)),
          e("p", Pi, "分析范围：" + o(t.report.result.scope || "仅针对已记录的食物，不能代替身体检测或专业诊疗。"), 1)
        ])) : C("", !0),
        t.report ? (s(), l("details", Oi, [
          p[18] || (p[18] = e("summary", null, "查看分析信息", -1)),
          e("div", Fi, [
            e("span", null, "生成时间：" + o(r(t.report.generatedAt) || "尚未生成"), 1),
            t.report.model ? (s(), l("span", zi, "由 " + o(g(xt)(t.report.model)) + " 生成", 1)) : C("", !0),
            e("span", null, "数据版本：" + o(t.report.dataVersion), 1),
            e("span", null, "食物库：" + o(t.report.snapshot?.intake?.dataVersion), 1),
            e("small", null, o(g(Ks)), 1)
          ])
        ])) : C("", !0),
        t.report?.status === "complete" && t.record ? (s(), l("button", {
          key: 11,
          type: "button",
          class: "vb-button vb-button-quiet",
          onClick: p[4] || (p[4] = (w) => $.$emit("retry"))
        }, o(t.stale ? "用最新记录重新分析" : "重新分析这一天"), 1)) : C("", !0)
      ]),
      _: 1
    }));
  }
};
function qi(t, a = 60) {
  return Array.isArray(t) ? t.flatMap((n) => {
    if (!n || typeof n.id != "string" || !Array.isArray(n.messages)) return [];
    const i = n.messages.find((m) => m?.role === "user" && (m.content?.trim() || m.attachments?.length));
    if (!i) return [];
    const d = String(i.content || "").replace(/\s+/g, " ").trim(), r = typeof n.title == "string" && n.title.trim() || d || i.attachments?.[0]?.name || "附件对话", u = [n.createdAt, ...n.messages.map((m) => m?.createdAt)].map((m) => Date.parse(m)).filter(Number.isFinite), c = u.length ? new Date(Math.max(...u)).toISOString() : "";
    return [{ id: n.id, title: r.slice(0, 80), pinned: n.pinned === !0, updatedAt: c, date: n.date }];
  }).sort((n, i) => Number(i.pinned) - Number(n.pinned) || i.updatedAt.localeCompare(n.updatedAt) || n.id.localeCompare(i.id)).slice(0, a) : [];
}
function Vi(t, a = /* @__PURE__ */ new Date()) {
  const n = new Date(t);
  if (!t || Number.isNaN(n.getTime())) return "较早对话";
  const i = (u) => new Date(u.getFullYear(), u.getMonth(), u.getDate()).getTime(), d = Math.round((i(a) - i(n)) / 864e5), r = n.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: !1 });
  return d === 0 ? "今天 " + r : d === 1 ? "昨天 " + r : n.toLocaleDateString("zh-CN", { ...n.getFullYear() !== a.getFullYear() ? { year: "numeric" } : {}, month: "numeric", day: "numeric" });
}
const Bi = { key: 0 }, Ji = {
  key: 0,
  class: "vb-recent-chat-list"
}, Gi = ["aria-current", "aria-label", "disabled", "onClick", "onContextmenu", "onKeydown"], Hi = { class: "vb-recent-chat-title" }, Wi = ["datetime"], Ki = {
  key: 0,
  "aria-hidden": "true"
}, Yi = ["aria-label", "disabled", "onClick"], Xi = {
  key: 1,
  class: "vb-recent-chat-empty"
}, Qi = { class: "vb-reset-actions" }, Zi = ["disabled"], er = { class: "vb-recent-delete-title" }, tr = { class: "vb-reset-actions" }, nr = ["disabled"], sr = {
  __name: "RecentConversations",
  props: { items: { type: Array, default: () => [] }, activeId: String, busy: Boolean },
  emits: ["select", "action"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(null), r = E(null), u = E(null), c = E(null), m = E(null), v = E(""), f = E(null);
    let h = null;
    function $(D = !1) {
      d.value = null, D && h?.focus({ preventScroll: !0 });
    }
    async function p(D, A) {
      if (n.busy) return;
      h = D.currentTarget;
      const M = h.getBoundingClientRect(), j = D.type === "keydown" || D.type === "click" && D.detail === 0;
      d.value = { item: A, x: Math.max(10, Math.min(j ? M.left : D.clientX, innerWidth - 202)), y: Math.max(10, Math.min(j ? M.bottom : D.clientY, innerHeight - 190)) }, await Le(), r.value?.querySelector("button")?.focus();
    }
    function w(D) {
      d.value && !r.value?.contains(D.target) && $();
    }
    function b() {
      $();
    }
    function y(D) {
      if (D.key === "Escape") {
        D.preventDefault(), $(!0);
        return;
      }
      if (D.key === "Tab") {
        $();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(D.key)) return;
      D.preventDefault();
      const M = [...r.value.querySelectorAll("button")], j = M.indexOf(document.activeElement);
      M[D.key === "Home" ? 0 : D.key === "End" ? M.length - 1 : (j + (D.key === "ArrowDown" ? 1 : -1) + M.length) % M.length]?.focus();
    }
    async function k(D) {
      const A = d.value?.item;
      $(), A && (D === "rename" ? (v.value = A.title, c.value = A, await Le(), await Le(), f.value?.focus(), f.value?.select()) : D === "delete" ? m.value = A : (i("action", { id: A.id, action: D }), h?.focus({ preventScroll: !0 })));
    }
    function S() {
      const D = v.value.trim();
      !D || !c.value || (i("action", { id: c.value.id, action: "rename", title: D }), c.value = null);
    }
    function R() {
      m.value && (i("action", { id: m.value.id, action: "delete" }), m.value = null);
    }
    return pe(() => n.items.map((D) => D.id).join("|"), () => {
      d.value && !n.items.some((D) => D.id === d.value.item.id) && $(), c.value && !n.items.some((D) => D.id === c.value.id) && (c.value = null), m.value && !n.items.some((D) => D.id === m.value.id) && (m.value = null);
    }), pe([c, m], ([D, A], [M, j]) => {
      !D && !A && (M || j) && Le(() => {
        h?.isConnected ? h.focus({ preventScroll: !0 }) : u.value?.querySelector("button")?.focus({ preventScroll: !0 });
      });
    }), Oe(() => {
      document.addEventListener("pointerdown", w), window.addEventListener("resize", b), document.addEventListener("scroll", b, !0);
    }), Ee(() => {
      document.removeEventListener("pointerdown", w), window.removeEventListener("resize", b), document.removeEventListener("scroll", b, !0);
    }), (D, A) => (s(), l(z, null, [
      e("section", {
        ref_key: "listPanel",
        ref: u,
        class: "vb-recent-chats",
        "aria-label": "最近对话"
      }, [
        e("header", null, [
          e("h2", null, [
            L(H, {
              name: "list",
              size: 15
            }),
            A[10] || (A[10] = O("最近对话", -1))
          ]),
          t.items.length ? (s(), l("span", Bi, o(t.items.length), 1)) : C("", !0)
        ]),
        t.items.length ? (s(), l("ol", Ji, [
          (s(!0), l(z, null, G(t.items, (M) => (s(), l("li", {
            key: M.id
          }, [
            e("button", {
              type: "button",
              class: Se({ "is-current": M.id === t.activeId }),
              "aria-current": M.id === t.activeId ? "true" : void 0,
              "aria-label": "继续对话：" + M.title,
              "aria-haspopup": "menu",
              disabled: t.busy,
              onClick: (j) => D.$emit("select", M.id),
              onContextmenu: Pe((j) => p(j, M), ["prevent"]),
              onKeydown: [
                wt(Pe((j) => p(j, M), ["shift", "prevent"]), ["f10"]),
                wt(Pe((j) => p(j, M), ["prevent"]), ["contextmenu"])
              ]
            }, [
              e("span", Hi, [
                M.pinned ? (s(), fe(H, {
                  key: 0,
                  name: "pin",
                  size: 12
                })) : C("", !0),
                O(o(M.title), 1)
              ]),
              e("time", {
                datetime: M.updatedAt || void 0
              }, o(g(Vi)(M.updatedAt)), 9, Wi),
              M.id === t.activeId ? (s(), l("i", Ki)) : C("", !0)
            ], 42, Gi),
            e("button", {
              type: "button",
              class: "vb-recent-more",
              "aria-label": "对话操作：" + M.title,
              "aria-haspopup": "menu",
              disabled: t.busy,
              onClick: Pe((j) => p(j, M), ["stop"])
            }, [...A[11] || (A[11] = [
              e("span", { "aria-hidden": "true" }, "···", -1)
            ])], 8, Yi)
          ]))), 128))
        ])) : (s(), l("p", Xi, "开始聊天后，对话会显示在这里。"))
      ], 512),
      d.value || c.value || m.value ? (s(), fe(Vs, {
        key: 0,
        to: ".vb-app"
      }, [
        d.value ? (s(), l("div", {
          key: 0,
          ref_key: "menuPanel",
          ref: r,
          class: "vb-recent-menu",
          role: "menu",
          "aria-label": "对话操作",
          style: Ht({ left: d.value.x + "px", top: d.value.y + "px" }),
          onKeydown: y,
          onContextmenu: A[4] || (A[4] = Pe(() => {
          }, ["prevent"]))
        }, [
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: A[0] || (A[0] = (M) => k("rename"))
          }, [
            L(H, {
              name: "edit",
              size: 16
            }),
            A[12] || (A[12] = O("重命名", -1))
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: A[1] || (A[1] = (M) => k("pin"))
          }, [
            L(H, {
              name: "pin",
              size: 16
            }),
            O(o(d.value.item.pinned ? "取消置顶" : "置顶"), 1)
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: A[2] || (A[2] = (M) => k("copy"))
          }, [
            L(H, {
              name: "copy",
              size: 16
            }),
            A[13] || (A[13] = O("复制对话", -1))
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            class: "is-danger",
            onClick: A[3] || (A[3] = (M) => k("delete"))
          }, [
            L(H, {
              name: "trash",
              size: 16
            }),
            A[14] || (A[14] = O("删除", -1))
          ])
        ], 36)) : C("", !0),
        c.value ? (s(), fe(Qe, {
          key: 1,
          title: "重命名对话",
          onClose: A[7] || (A[7] = (M) => c.value = null)
        }, {
          default: Ye(() => [
            e("form", {
              class: "vb-recent-rename",
              onSubmit: Pe(S, ["prevent"])
            }, [
              A[15] || (A[15] = e("label", { for: "recent-conversation-name" }, "对话名称", -1)),
              ie(e("input", {
                id: "recent-conversation-name",
                ref_key: "renameInput",
                ref: f,
                "onUpdate:modelValue": A[5] || (A[5] = (M) => v.value = M),
                maxlength: "80",
                autocomplete: "off"
              }, null, 512), [
                [ke, v.value]
              ]),
              e("div", Qi, [
                e("button", {
                  type: "button",
                  class: "vb-button vb-button-quiet",
                  onClick: A[6] || (A[6] = (M) => c.value = null)
                }, "取消"),
                e("button", {
                  type: "submit",
                  class: "vb-button vb-button-primary",
                  disabled: !v.value.trim() || t.busy
                }, "保存", 8, Zi)
              ])
            ], 32)
          ]),
          _: 1
        })) : C("", !0),
        m.value ? (s(), fe(Qe, {
          key: 2,
          title: "删除这段对话？",
          onClose: A[9] || (A[9] = (M) => m.value = null)
        }, {
          default: Ye(() => [
            e("p", er, o(m.value.title), 1),
            A[16] || (A[16] = e("p", null, "删除后无法恢复；登录账号的对话会同步删除，饮食记录不受影响。", -1)),
            e("div", tr, [
              e("button", {
                type: "button",
                class: "vb-button vb-button-quiet",
                onClick: A[8] || (A[8] = (M) => m.value = null)
              }, "取消"),
              e("button", {
                type: "button",
                class: "vb-button vb-button-primary",
                disabled: t.busy,
                onClick: R
              }, "删除对话", 8, nr)
            ])
          ]),
          _: 1
        })) : C("", !0)
      ])) : C("", !0)
    ], 64));
  }
}, ar = /* @__PURE__ */ Fe(sr, [["__scopeId", "data-v-1a331c4e"]]);
let vt;
function or(t, a = 600) {
  const n = String(t || "").replace(/```[\s\S]*?```/g, "").replace(/!?\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/<[^>]*>/g, "").replace(/\[\d+\]/g, "").replace(/^[\s#>*|\-]+/gm, "").replace(/[*_`|]/g, "").replace(/\s+/g, " ").trim();
  if (n.length <= a) return n;
  const i = n.slice(0, a), d = Math.max(i.lastIndexOf("。"), i.lastIndexOf("；"), i.lastIndexOf(". "));
  return (d > a / 2 ? i.slice(0, d + 1) : i) + "。摘要播报结束，完整内容请查看页面。";
}
function lr({ host: t = globalThis, onState: a = () => {
} } = {}) {
  let n = null, i = !1;
  const d = () => !!t.speechSynthesis && typeof t.SpeechSynthesisUtterance == "function";
  function r() {
    const m = n;
    n = null, m && (m.onend = m.onerror = null, vt === c && (t.speechSynthesis.cancel(), vt = null), a({ speaking: !1, error: "" }));
  }
  function u(m) {
    if (i) return !1;
    if (!d())
      return a({ speaking: !1, error: "当前浏览器不支持语音播报，请阅读文字摘要。" }), !1;
    const v = or(m);
    if (!v) return !1;
    vt?.stop();
    try {
      const f = new t.SpeechSynthesisUtterance(v);
      n = f, vt = c, f.lang = "zh-CN", f.rate = 1;
      const h = t.speechSynthesis.getVoices();
      return f.voice = h.find(($) => /^zh[-_]CN$/i.test($.lang) && $.localService) || h.find(($) => /^zh/i.test($.lang) && $.localService) || h.find(($) => /^zh/i.test($.lang)) || null, f.onend = () => {
        n === f && (n = null, vt === c && (vt = null), a({ speaking: !1, error: "" }));
      }, f.onerror = () => {
        n === f && (n = null, vt === c && (vt = null), a({ speaking: !1, error: "浏览器未能完成播报，可以重试或阅读文字摘要。" }));
      }, a({ speaking: !0, error: "" }), t.speechSynthesis.speak(f), !0;
    } catch {
      return r(), a({ speaking: !1, error: "语音播报暂时不可用，请阅读文字摘要。" }), !1;
    }
  }
  const c = { speak: u, stop: r, supported: d, dispose() {
    r(), i = !0;
  } };
  return c;
}
function As() {
  vt?.stop();
}
const ir = { class: "vb-speech-playback" }, rr = ["aria-pressed", "disabled"], ur = {
  key: 0,
  role: "status"
}, dr = {
  __name: "SpeechPlayback",
  props: { text: String, active: { type: Boolean, default: !0 }, label: { type: String, default: "播报摘要" } },
  setup(t) {
    const a = t, n = E({ speaking: !1, error: "" }), i = lr({ host: window, onState: (u) => {
      n.value = u;
    } });
    function d() {
      n.value.speaking ? i.stop() : i.speak(a.text);
    }
    function r() {
      document.hidden && i.stop();
    }
    return pe([() => a.text, () => a.active], () => i.stop()), Oe(() => document.addEventListener("visibilitychange", r)), Ee(() => {
      i.dispose(), document.removeEventListener("visibilitychange", r);
    }), (u, c) => (s(), l("div", ir, [
      e("button", {
        type: "button",
        class: "vb-text-button",
        "aria-pressed": n.value.speaking,
        disabled: !t.active || !t.text?.trim(),
        title: "由浏览器语音服务播报摘要，可随时停止",
        onClick: d
      }, [
        L(H, {
          name: n.value.speaking ? "stop" : "speaker",
          size: 16
        }, null, 8, ["name"]),
        O(o(n.value.speaking ? "停止播报" : t.label), 1)
      ], 8, rr),
      n.value.error ? (s(), l("small", ur, o(n.value.error), 1)) : C("", !0)
    ]));
  }
}, ca = /* @__PURE__ */ Fe(dr, [["__scopeId", "data-v-6ba794f5"]]), cr = { key: 0 }, vr = { key: 1 }, mr = {
  key: 2,
  role: "status"
}, pr = /* @__PURE__ */ Ct({
  __name: "CreditCostHint",
  props: {
    kind: {}
  },
  setup(t) {
    const a = t, n = Zn("openMembership"), i = K(() => We(a.kind)), d = K(() => je.value?.balance === 0);
    return (r, u) => (s(), l("span", {
      class: Se(["vb-credit-hint", { "is-credit-short": i.value || d.value }])
    }, [
      t.kind === "photo" && g(je)?.guest && g(je).guestPhotos ? (s(), l("span", cr, "游客免费识别剩余 " + o(g(je).guestPhotos.remaining) + " / " + o(g(je).guestPhotos.limit) + " 次 · 本次消耗 " + o(g(gn)(t.kind)) + " 分", 1)) : (s(), l("span", vr, "当前积分 " + o(g(je)?.balance ?? "—") + " · 本次消耗 " + o(g(gn)(t.kind)), 1)),
      i.value || d.value ? (s(), l("span", mr, o(d.value ? "当前暂无积分。" : "当前积分不足以完成本次操作。") + o(g(je)?.todayClaimable ? "可领取今日免费积分。" : "可查看会员方案。"), 1)) : C("", !0),
      (i.value || d.value) && g(n) ? (s(), l("button", {
        key: 3,
        class: "vb-text-button",
        type: "button",
        onClick: u[0] || (u[0] = //@ts-ignore
        (...c) => g(n) && g(n)(...c))
      }, "前往会员中心")) : C("", !0)
    ], 2));
  }
}), ds = /* @__PURE__ */ Fe(pr, [["__scopeId", "data-v-06f41179"]]);
function fr(t, a) {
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
class br {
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
        const a = fr(this.chunks, this.context.sampleRate);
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
function va({ host: t = globalThis, engineFactory: a = () => new br(t), onState: n = () => {
}, onTranscript: i = () => {
} } = {}) {
  let d = null, r, u = !1, c = !1, m = { phase: "idle", interim: "", message: "", error: !1 };
  const v = t.setTimeout?.bind(t) || setTimeout, f = t.clearTimeout?.bind(t) || clearTimeout, h = (k) => {
    m = { ...m, ...k }, n({ ...m });
  };
  function $() {
    r !== void 0 && f(r), r = void 0;
    const k = d;
    return d = null, k && (k.onstart = k.onresult = k.onerror = k.onend = k.ontranscribing = k.onpermission = k.onlimit = null), k;
  }
  function p(k, S = !1, R = !1) {
    const D = $();
    if (R) try {
      D?.abort();
    } catch {
    }
    h({ phase: "idle", interim: "", message: k, error: S });
  }
  function w() {
    p("", !1, !0);
  }
  function b() {
    if (u || d) return !1;
    if (t.isSecureContext === !1)
      return h({ message: "请通过 HTTPS 网站或本机 localhost 使用语音输入。", error: !0 }), !1;
    let k;
    try {
      k = a();
    } catch {
      return h({ message: "语音识别暂时不可用，请使用文字输入。", error: !0 }), !1;
    }
    d = k, c = !1;
    const S = /* @__PURE__ */ new Set(), R = () => !u && d === k;
    k.onpermission = () => {
      R() && h({ message: "请允许浏览器使用麦克风，说完后点击停止。" });
    }, k.ontranscribing = () => {
      R() && h({ phase: "stopping", message: "正在上传录音并识别…" });
    }, k.onlimit = () => {
      R() && y();
    }, k.onstart = () => {
      R() && (r !== void 0 && f(r), h({ phase: "listening", message: "正在聆听，再次点击可停止。", error: !1 }), r = v(() => {
        R() && y();
      }, 6e4));
    }, k.onresult = (D) => {
      if (!R()) return;
      const A = [], M = [];
      for (let j = 0; j < D.results.length; j++) {
        const q = D.results[j], re = String(q?.[0]?.transcript || "");
        q?.isFinal ? S.has(j) || (S.add(j), re.trim() && A.push(re)) : M.push(re);
      }
      A.length && (c = !0, i(A.join("").trim())), R() && h({ interim: M.join("").slice(0, 240) });
    }, k.onerror = (D) => {
      if (!R()) return;
      p({
        unsupported: "当前浏览器不支持录音，请升级浏览器，或使用输入法的语音功能。",
        network: "录音上传或识别连接失败，请检查网络后重试。已输入的文字会保留。",
        "recognition-failed": "本次语音识别中断，请重试。已识别的文字会保留。",
        "not-allowed": "未获得麦克风权限，请在浏览器的网站设置中允许麦克风后重试。",
        "audio-capture": "未检测到可用麦克风，请检查设备连接与权限。",
        aborted: "语音输入已停止。"
      }[D.error] || (D.error === "service-error" ? String(D.message || "语音服务暂时不可用。").slice(0, 100) : "语音识别失败，请重试或使用文字输入。"), D.error !== "aborted", !0);
    }, k.onend = () => {
      R() && p(c ? "语音已转成文字，请核对后发送。" : "没有识别到文字，可以再次点击语音输入。");
    }, h({ phase: "starting", interim: "", message: "正在准备中文语音识别，请稍候…", error: !1 });
    try {
      return k.start(), R() && m.phase === "starting" && (r = v(() => {
        R() && p("麦克风准备超时，请检查权限后重试。", !0, !0);
      }, 3e4)), !0;
    } catch {
      return R() && p("无法开启麦克风，请检查浏览器权限后重试。", !0, !0), !1;
    }
  }
  function y() {
    if (!d || m.phase === "stopping") return;
    const k = d;
    r !== void 0 && f(r), h({ phase: "stopping", message: "正在完成识别…" });
    try {
      k.stop(), d === k && (r = v(() => {
        d === k && p("语音识别等待超时，请重试。已输入的文字会保留。", !0, !0);
      }, 45e3));
    } catch {
      p("语音输入已停止。", !1, !0);
    }
  }
  return { start: b, stop: y, cancel: w, dispose() {
    w(), u = !0;
  } };
}
function ma(t, a, n = 1200) {
  const i = String(a || "").trim(), d = String(t || ""), r = d + (d && i && !/\s$/.test(d) ? " " : "") + i;
  return { text: r.slice(0, n), truncated: r.length > n };
}
function Kn(t) {
  const a = String(t || "");
  return /^(?:好的[，,\s]*)?pdf(?:格式)?[。.!！]?$/i.test(a.trim()) ? "pdf" : /^(?:好的[，,\s]*)?(?:word|docx)(?:格式)?[。.!！]?$/i.test(a.trim()) ? "docx" : !/(生成|导出|下载|保存|制作|整理|做成|转换|转成|给我|发我|用|格式|create|generate|export|download|save|make|convert)/i.test(a) || /^(什么是|如何|怎么|为什么|what\b|how\b|why\b)/i.test(a.trim()) ? null : [["pdf", /pdf/i], ["docx", /word|docx|\.doc\b/i], ["png", /png|长图|图片文档|图片格式|(?:导出|保存).{0,8}图片/i]].map(([i, d]) => ({ format: i, index: a.search(d) })).filter((i) => i.index >= 0).sort((i, d) => i.index - d.index)[0]?.format || null;
}
function gr(t) {
  const a = String(t || "").trim(), n = /^\s*#{1,6}\s+\S/m.exec(a);
  if (!n || !n.index) return a;
  const i = a.slice(0, n.index), d = i.split(`
`).map((c) => c.trim()).filter((c) => c && !/^[-*_]{3,}$/.test(c)), r = /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i, u = /(身高|体重|年龄|孕期|哺乳|过敏|疾病|营养|能量|热量|kcal|蛋白|用药)/i;
  return r.test(i) && d.every((c) => /(PDF|Word|文件|附件|导出|下载|复制|格式)/i.test(c) && !u.test(c)) ? a.slice(n.index).trim() : a;
}
function Ln(t) {
  const a = String(t || "").trim();
  return a.length < 400 && !/^\s*(?:#{1,6}\s|\|)/m.test(a) && /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i.test(a);
}
function hr(t) {
  try {
    const a = new URL(t.trim());
    return ["https:", "http:"].includes(a.protocol) ? a.href : null;
  } catch {
    return null;
  }
}
function Ft(t) {
  const a = [], n = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let i = 0, d;
  for (; d = n.exec(t); ) {
    if (d.index > i && a.push(t.slice(i, d.index)), d[1] !== void 0) {
      const r = hr(d[2]);
      a.push(r ? Re("a", { href: r, target: "_blank", rel: "noopener noreferrer" }, d[1]) : d[0]);
    } else d[3] !== void 0 ? a.push(Re("strong", null, d[3])) : a.push(Re("code", null, d[4]));
    i = n.lastIndex;
  }
  return i < t.length && a.push(t.slice(i)), a;
}
function Ss(t) {
  return t.trim().replace(/^\||\|$/g, "").split("|").map((a) => a.trim());
}
function xs(t) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(t);
}
function yr(t) {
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
      const v = [], f = r[2].trim().replace(/[^a-z0-9_-]/gi, "").slice(0, 30);
      for (i++; i < a.length && !a[i].trimStart().startsWith(r[1]); ) v.push(a[i++]);
      i < a.length && i++, n.push(Re("pre", null, Re("code", { class: f ? `language-${f}` : void 0 }, v.join(`
`))));
      continue;
    }
    const u = d.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
    if (u) {
      n.push(Re(`h${u[1].length}`, null, Ft(u[2]))), i++;
      continue;
    }
    if (i + 1 < a.length && d.includes("|") && xs(a[i + 1])) {
      const v = Ss(d), f = [];
      for (i += 2; i < a.length && a[i].trim() && a[i].includes("|"); ) f.push(Ss(a[i++]));
      n.push(Re("div", { class: "vb-markdown-table-wrap" }, Re("table", null, [
        Re("thead", null, Re("tr", null, v.map((h) => Re("th", null, Ft(h))))),
        Re("tbody", null, f.map((h) => Re("tr", null, v.map(($, p) => Re("td", null, Ft(h[p] || ""))))))
      ])));
      continue;
    }
    const c = d.match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
    if (c) {
      const v = !!c[2], f = [];
      for (; i < a.length; ) {
        const h = a[i].match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
        if (!h || !!h[2] !== v) break;
        f.push(Re("li", null, Ft(h[3]))), i++;
      }
      n.push(Re(v ? "ol" : "ul", null, f));
      continue;
    }
    const m = [d];
    for (i++; i < a.length && a[i].trim() && !/^\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|```|~~~)/.test(a[i]) && !(i + 1 < a.length && a[i].includes("|") && xs(a[i + 1])); ) m.push(a[i++]);
    n.push(Re("p", null, Ft(m.join(`
`))));
  }
  return n;
}
const pn = Ct({
  name: "SafeMarkdown",
  props: { content: { type: String, default: "" } },
  setup(t) {
    return () => Re("div", { class: "vb-safe-markdown" }, yr(t.content));
  }
}), kr = ["aria-busy"], wr = {
  class: "vb-chat-export-options",
  "aria-label": "下载计划"
}, $r = ["href", "download", "title"], Cr = ["disabled", "onClick"], Ir = {
  key: 0,
  role: "status"
}, _r = {
  key: 1,
  role: "alert"
}, Ar = { key: 2 }, Sr = {
  __name: "ChatMessageExport",
  props: { content: { type: String, required: !0 }, question: { type: String, default: "" }, auto: Boolean },
  emits: ["retry"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E({}), r = E(""), u = E(""), c = E("");
    let m = 0, v = !1, f = !1;
    const h = K(() => Kn(n.question)), $ = K(() => r.value || h.value || "pdf"), p = K(() => ({ pdf: "PDF", docx: "Word", png: "图片" })[$.value]), w = K(() => d.value[$.value]), b = K(() => gr(n.content));
    function y() {
      for (const R of Object.values(d.value)) setTimeout(() => URL.revokeObjectURL(R.url), 3e4);
      d.value = {};
    }
    async function k(R = $.value) {
      if (u.value || d.value[R]) {
        d.value[R] && (r.value = R);
        return;
      }
      const D = m, A = b.value, M = n.question;
      r.value = R, u.value = R, c.value = "";
      try {
        if (h.value && Ln(A)) throw new Error("尚未生成文档正文，请重新生成。");
        const { createChatExport: j, preparedChatDownload: q } = await import("./chatExport-BCM5BWUu.js");
        if (D !== m) return;
        const re = await j(R, A, { question: M });
        if (D !== m) return;
        d.value = { ...d.value, [R]: q(re) };
      } catch (j) {
        D === m && (c.value = j instanceof Error ? j.message : "文件生成失败，请重试。");
      } finally {
        D === m && (u.value = "");
      }
    }
    function S() {
      !v || !n.auto || !h.value || f || u.value || d.value[h.value] || c.value || (f = !0, requestAnimationFrame(() => setTimeout(() => {
        f = !1, v && n.auto && h.value && k(h.value);
      }, 0)));
    }
    return pe(() => [n.content, n.question], () => {
      m++, y(), r.value = "", u.value = "", c.value = "", S();
    }), pe(() => n.auto, S), Oe(() => {
      v = !0, S();
    }), Ee(() => {
      v = !1, m++, y();
    }), (R, D) => h.value ? (s(), l("div", {
      key: 0,
      class: "vb-chat-document",
      "aria-label": "计划正文与下载",
      "aria-busy": !!u.value
    }, [
      L(g(pn), {
        class: "vb-chat-document-body",
        content: b.value
      }, null, 8, ["content"]),
      e("div", wr, [
        (s(), l(z, null, G([["pdf", "PDF"], ["docx", "Word"], ["png", "长图"]], ([A, M]) => (s(), l(z, { key: A }, [
          d.value[A] ? (s(), l("a", {
            key: 0,
            href: d.value[A].url,
            download: d.value[A].filename,
            title: d.value[A].filename
          }, o(A === "png" ? "保存长图" : "下载 " + M), 9, $r)) : (s(), l("button", {
            key: 1,
            type: "button",
            disabled: !!u.value,
            onClick: (j) => k(A)
          }, o(u.value === A ? "正在生成…" : "生成 " + M), 9, Cr))
        ], 64))), 64))
      ]),
      w.value ? (s(), l("small", Ir, o(p.value) + " 文件已生成", 1)) : C("", !0),
      c.value ? (s(), l("div", _r, [
        e("p", null, o(c.value), 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: D[0] || (D[0] = (A) => g(Ln)(b.value) ? i("retry") : k())
        }, o(g(Ln)(b.value) ? "重新生成正文" : "重试生成文件"), 1)
      ])) : C("", !0),
      w.value?.pageCount ? (s(), l("small", Ar, "内容较长，" + o(w.value.pageCount) + " 张图片已打包为 ZIP。", 1)) : C("", !0)
    ], 8, kr)) : C("", !0);
  }
}, xr = /* @__PURE__ */ Fe(Sr, [["__scopeId", "data-v-3fcab6f8"]]);
function Er({ viewport: t, isActive: a = () => !0, onChange: n = () => {
}, threshold: i = 64 }) {
  let d = !0;
  const r = () => a() && t() && t().clientHeight > 0, u = (h) => h.classList?.contains("is-empty"), c = (h) => Math.max(0, h.scrollHeight - h.clientHeight - h.scrollTop);
  function m() {
    const h = t();
    n(!!(r() && !u(h) && c(h) > i));
  }
  function v(h = !1) {
    if (h && (d = !0), !r()) {
      n(!1);
      return;
    }
    const $ = t();
    if (u($)) {
      d = !0, h && ($.scrollTop = 0), n(!1);
      return;
    }
    d && ($.scrollTop = Math.max(0, $.scrollHeight - $.clientHeight)), m();
  }
  function f() {
    r() && (d = u(t()) || c(t()) <= i, m());
  }
  return { layout: v, onScroll: f, jump: () => v(!0) };
}
function Mr({ viewport: t, content: a, active: n, thread: i, messages: d }) {
  const r = E(!1), u = Er({ viewport: () => t.value, isActive: () => n.value, onChange: (b) => r.value = b });
  let c = !1, m = !1, v = !1, f, h;
  function $(b = !1) {
    v = v || b, !(!c || m) && (m = !0, Le(() => {
      if (!c) {
        m = !1;
        return;
      }
      f = requestAnimationFrame(() => {
        if (f = void 0, m = !1, !c) return;
        const y = v;
        v = !1, u.layout(y);
      });
    }));
  }
  function p() {
    h?.disconnect(), t.value && h?.observe(t.value), a.value && h?.observe(a.value), $();
  }
  const w = () => $();
  return pe(d, () => $(), { deep: !0, flush: "post" }), pe([i, n], () => $(!0), { flush: "post" }), pe([t, a], p, { flush: "post" }), Oe(() => {
    c = !0, typeof ResizeObserver < "u" && (h = new ResizeObserver(w)), p(), window.addEventListener("resize", w), $(!0);
  }), Ee(() => {
    c = !1, h?.disconnect(), f !== void 0 && cancelAnimationFrame(f), window.removeEventListener("resize", w);
  }), { showJump: r, onScroll: u.onScroll, onContentLoad: w, jumpToLatest: () => $(!0) };
}
function Ur({ root: t, header: a, composer: n, onResize: i = () => {
} }) {
  let d, r, u = !1, c = -1, m = -1;
  function v() {
    if (r = void 0, !u || !t.value) return;
    const $ = Math.ceil(a.value?.getBoundingClientRect().height || 0), p = Math.ceil(n.value?.getBoundingClientRect().height || 0);
    !$ || !p || $ === c && p === m || (c = $, m = p, t.value.style.setProperty("--vb-chat-header-height", $ + "px"), t.value.style.setProperty("--vb-chat-composer-height", p + "px"), i());
  }
  function f() {
    u && r === void 0 && (r = requestAnimationFrame(v));
  }
  function h() {
    d?.disconnect();
    for (const $ of [a.value, n.value]) $ && d?.observe($);
    f();
  }
  pe([t, a, n], h, { flush: "post" }), Oe(() => {
    u = !0, typeof ResizeObserver < "u" && (d = new ResizeObserver(f)), h(), window.addEventListener("resize", f, { passive: !0 });
  }), Ee(() => {
    u = !1, d?.disconnect(), window.removeEventListener("resize", f), r !== void 0 && cancelAnimationFrame(r);
  });
}
function Dr(t, a, n) {
  return t.push({ id: a, role: "assistant", content: "", status: "sending", createdAt: n }), t[t.length - 1];
}
function Es(t, a = {}, n = []) {
  const i = new Set(n), d = {};
  for (const r of new Set((t.threads || []).map((u) => u.date))) {
    const u = (t.threads || []).filter((f) => f.date === r).sort((f, h) => String(h.createdAt || "").localeCompare(String(f.createdAt || ""))), c = u.find((f) => f.id === a[r]), m = u.find((f) => f.id === t.activeByDate?.[r]), v = c && (c.messages?.length || i.has(c.id)) ? c : m?.messages?.length ? m : u.find((f) => f.messages?.length) || c || m || u[0];
    v && (d[r] = v.id);
  }
  return d;
}
const jr = 24e3, Ms = 220;
function Nr(t, a) {
  const n = Date.parse(t || a || "");
  return Number.isFinite(n) ? n : 0;
}
function Us(t) {
  const a = String(t || "").trim();
  return a.length > Ms ? `${a.slice(0, Ms)}…` : a;
}
function Rr(t, a, n = !0) {
  if (!n || !Array.isArray(t)) return "";
  const i = [];
  for (const u of t) {
    if (!u || u.id === a || !Array.isArray(u.messages)) continue;
    const c = u.messages;
    for (let m = 0; m < c.length - 1; m++) {
      const v = c[m], f = c[m + 1];
      if (v?.role !== "user" || f?.role !== "assistant" || v.status !== "complete" || f.status !== "complete" || v.attachments?.length || f.attachments?.length) continue;
      const h = Us(v.content), $ = Us(f.content);
      !h || !$ || (i.push({
        date: typeof u.date == "string" ? u.date : "",
        time: Nr(v.createdAt, u.createdAt),
        user: h,
        assistant: $
      }), m++);
    }
  }
  const d = i.sort((u, c) => u.time - c.time).slice(-50);
  let r = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  for (; r.length > jr && d.length; )
    d.shift(), r = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  return r;
}
function Tr(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || Jt(t)) return null;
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
const Pr = 3, Or = 24e3, Ds = 6e4, Fr = 8e5, zr = 6, Lr = ".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt,.md,.csv,.json,.log";
function pa(t) {
  const a = String(t.name || "").split(".").pop().toLowerCase(), n = ["jpg", "jpeg", "png", "webp"].includes(a) ? "image" : ["pdf", "docx", "txt", "md", "csv", "json", "log"].includes(a) ? "document" : null;
  if (!n) throw new Error("支持 JPG、PNG、WebP、PDF、DOCX、TXT、MD、CSV 和 JSON 文件。");
  if (!t.size) throw new Error("这个文件是空的，请重新选择。");
  if (t.size > (n === "image" ? 8 : 10) * 1024 * 1024)
    throw new Error(n === "image" ? "单张照片不能超过 8 MB。" : "单个文件不能超过 10 MB。");
  return n;
}
function qr(t) {
  const a = String(t).replace(/\u0000/g, "").trim();
  if (!a) throw new Error("没有读取到文字。扫描版 PDF 请改为上传页面截图。");
  if (a.length > Or) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
  return a;
}
let zt;
function Vr() {
  return zt || (zt = new Promise((t, a) => {
    if (!globalThis.indexedDB) {
      a(new Error("浏览器无法保存聊天附件，请检查隐私设置。"));
      return;
    }
    const n = indexedDB.open(so("weiheng.chat-attachments.v1"), 1);
    n.onupgradeneeded = () => n.result.createObjectStore("attachments", { keyPath: "id" }), n.onsuccess = () => {
      const i = n.result;
      i.onversionchange = () => {
        i.close(), zt = void 0;
      }, t(i);
    }, n.onerror = n.onblocked = () => a(new Error("无法打开聊天附件存储，请检查浏览器隐私设置。"));
  }).catch((t) => {
    throw zt = void 0, t;
  })), zt;
}
async function yn(t, a) {
  const n = await Vr();
  if (t === "readwrite" && St()) throw new Error("正在重置本地数据，已停止保存附件。");
  return new Promise((i, d) => {
    const r = n.transaction("attachments", t), u = a(r.objectStore("attachments"));
    r.oncomplete = () => i(u.result), r.onerror = r.onabort = () => d(new Error("聊天附件保存失败，可能本地存储空间不足。"));
  });
}
const Br = (t) => yn("readwrite", (a) => a.put(t));
async function qn(t) {
  const a = await yn("readonly", (i) => i.get(t));
  if (a) return a;
  const n = await bo("chat-image", t);
  if (n)
    return await yn("readwrite", (i) => i.put(n)), n;
}
async function on(t) {
  const a = await yn("readwrite", (n) => n.delete(t));
  return await fo("chat-image", t), a;
}
function Jr(t) {
  return new Promise((a, n) => {
    const i = new FileReader();
    i.onload = () => a(String(i.result)), i.onerror = () => n(new Error("照片读取失败，请重新选择。")), i.readAsDataURL(t);
  });
}
async function Gr(t) {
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
      const u = await new Promise((m, v) => n.toBlob((f) => f ? m(f) : v(new Error("照片压缩失败。")), "image/jpeg", r)), c = await Jr(u);
      if (c.length <= Fr) return c;
    }
    throw new Error("照片压缩后仍然过大，请裁剪后重试。");
  } finally {
    a.close();
  }
}
async function Hr(t) {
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
async function Wr(t) {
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
async function Kr(t, a) {
  const n = pa(t), i = { id: a, kind: n, name: t.name.slice(0, 180), size: t.size, mimeType: t.type };
  if (n === "image") return { ...i, mimeType: "image/jpeg", dataUrl: await Gr(t) };
  const d = t.name.split(".").pop()?.toLowerCase();
  let r;
  try {
    if (d === "pdf") r = await Hr(t);
    else if (d === "docx") r = await Wr(t);
    else {
      const u = new Uint8Array(await t.arrayBuffer());
      r = new TextDecoder().decode(u), r.includes("�") && (r = new TextDecoder("gb18030").decode(u));
    }
  } catch (u) {
    throw new Error(u instanceof Error && /[\u4e00-\u9fff]/.test(u.message) ? u.message : "文件无法读取，请确认文件完整，或另存为 TXT 后重试。");
  }
  return { ...i, text: qr(r) };
}
const Yr = { class: "vb-simple-actions" }, Xr = { class: "vb-simple-date" }, Qr = ["max", "disabled"], Zr = ["aria-expanded"], eu = { "aria-label": "对话选项" }, tu = { class: "vb-simple-options-panel" }, nu = {
  key: 0,
  class: "vb-simple-history"
}, su = ["value", "disabled"], au = ["value"], ou = ["value"], lu = { class: "vb-memory-toggle" }, iu = ["disabled"], ru = { class: "vb-chat-history-dialog-body" }, uu = { class: "vb-simple-starters" }, du = ["onClick"], cu = { class: "vb-simple-context" }, vu = {
  key: 0,
  class: "vb-simple-avatar",
  "aria-label": "维衡 AI"
}, mu = ["aria-busy"], pu = {
  key: 0,
  class: "vb-chat-sent-attachments"
}, fu = ["aria-label", "onClick"], bu = ["src", "alt"], gu = {
  key: 1,
  class: "vb-simple-loading",
  role: "status"
}, hu = {
  key: 2,
  class: "vb-simple-text"
}, yu = {
  class: "vb-simple-error",
  role: "alert"
}, ku = ["disabled", "onClick"], wu = {
  key: 4,
  class: "vb-simple-text"
}, $u = {
  key: 7,
  class: "vb-chat-search-status",
  role: "status"
}, Cu = {
  key: 8,
  class: "vb-chat-search-warning"
}, Iu = {
  key: 9,
  class: "vb-chat-sources"
}, _u = ["href"], Au = {
  key: 10,
  class: "vb-chat-sources"
}, Su = ["href"], xu = { key: 0 }, Eu = {
  key: 11,
  class: "vb-answer-actions"
}, Mu = ["onClick"], Uu = ["aria-expanded", "disabled", "onClick"], Du = { key: 0 }, ju = { key: 1 }, Nu = ["onClick"], Ru = {
  key: 12,
  class: "vb-simple-message-meta"
}, Tu = { class: "vb-simple-composer-inner" }, Pu = ["accept"], Ou = {
  key: 0,
  class: "vb-chat-draft-attachments",
  "aria-label": "待发送附件"
}, Fu = ["disabled", "aria-label", "onClick"], zu = ["src", "alt"], Lu = {
  key: 0,
  role: "status"
}, qu = {
  key: 1,
  role: "alert"
}, Vu = { key: 2 }, Bu = ["aria-label", "onClick"], Ju = { class: "vb-simple-editor-bottom" }, Gu = { class: "vb-chat-input-tools" }, Hu = {
  class: "vb-chat-search-toggle",
  title: "开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。"
}, Wu = { class: "vb-chat-send-actions" }, Ku = ["disabled"], Yu = ["aria-label", "aria-pressed", "disabled"], Xu = ["aria-label", "disabled"], Qu = ["role"], Zu = {
  key: 1,
  class: "vb-simple-notice",
  role: "alert"
}, ed = ["role"], td = { class: "vb-simple-footnote" }, nd = {
  key: 0,
  class: "vb-simple-quick"
}, sd = { class: "vb-simple-quick-panel" }, ad = ["onClick"], od = { class: "vb-simple-privacy" }, ld = {
  key: 1,
  class: "vb-simple-status",
  role: "status"
}, id = { class: "vb-chat-footnote-end" }, rd = { class: "vb-reset-actions" }, ud = ["src", "alt"], dd = {
  key: 1,
  class: "vb-chat-text-preview"
}, cd = { class: "vb-data-note" }, js = "weiheng.ai-diet-chat.v1", vd = /* @__PURE__ */ Ct({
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
      return Array.isArray(N) ? N.flatMap((x) => {
        if (!x || typeof x != "object") return [];
        const _ = x;
        try {
          const X = new URL(String(_.url || ""));
          return ["https:", "http:"].includes(X.protocol) ? [{
            title: typeof _.title == "string" ? _.title.slice(0, 180) : "网页来源",
            url: X.href,
            siteName: typeof _.siteName == "string" ? _.siteName.slice(0, 100) : void 0,
            date: typeof _.date == "string" ? _.date.slice(0, 40) : void 0
          }] : [];
        } catch {
          return [];
        }
      }).slice(0, 5) : [];
    }
    function m(N) {
      return Array.isArray(N) ? N.flatMap((x) => {
        if (!x || typeof x != "object") return [];
        const _ = x;
        try {
          const X = new URL(String(_.url || ""));
          return X.protocol !== "https:" || typeof _.id != "string" || typeof _.title != "string" ? [] : [{
            id: _.id.slice(0, 80),
            title: _.title.slice(0, 180),
            sourceTitle: typeof _.sourceTitle == "string" ? _.sourceTitle.slice(0, 180) : void 0,
            version: typeof _.version == "string" ? _.version.slice(0, 100) : "",
            url: X.href,
            summary: typeof _.summary == "string" ? _.summary.slice(0, 1200) : "",
            kind: typeof _.kind == "string" ? _.kind.slice(0, 40) : "本地整理摘要",
            matchedTerms: Array.isArray(_.matchedTerms) ? _.matchedTerms.filter((ve) => typeof ve == "string").slice(0, 8) : [],
            rank: typeof _.rank == "number" ? _.rank : void 0
          }];
        } catch {
          return [];
        }
      }).slice(0, 3) : [];
    }
    function v() {
      try {
        const N = JSON.parse(qe.getItem(js) || "null");
        if (!N || typeof N != "object") return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1, deleted: {} };
        const x = N, _ = Array.isArray(x.threads) ? x.threads.flatMap((ue) => {
          if (!ue || typeof ue != "object") return [];
          const _e = ue;
          return typeof _e.id != "string" || !tt(_e.date) || !Array.isArray(_e.messages) ? [] : [{
            ...oo(_e),
            id: _e.id,
            date: _e.date,
            createdAt: typeof _e.createdAt == "string" ? _e.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
            messages: _e.messages.filter((ge) => !!(ge && typeof ge == "object" && ["user", "assistant"].includes(ge.role) && typeof ge.content == "string")).map((ge) => ({
              ...ge,
              status: ge.status === "sending" ? "failed" : ge.status,
              error: ge.status === "sending" ? "页面刷新时请求中断。点击重试可继续这条问题。" : ge.error,
              webSearch: typeof ge.webSearch == "boolean" ? ge.webSearch : void 0,
              webSearchStatus: typeof ge.webSearchStatus == "string" ? ge.webSearchStatus.slice(0, 80) : void 0,
              webSearchWarning: typeof ge.webSearchWarning == "string" ? ge.webSearchWarning.slice(0, 160) : void 0,
              webSources: c(ge.webSources),
              localSources: m(ge.localSources)
            }))
          }];
        }) : [], X = x.activeByDate && typeof x.activeByDate == "object" ? Object.fromEntries(Object.entries(x.activeByDate).filter(([ue, _e]) => tt(ue) && typeof _e == "string")) : {}, ve = x.deleted && typeof x.deleted == "object" ? Object.fromEntries(Object.entries(x.deleted).filter(([ue, _e]) => ue.length <= 120 && Number.isFinite(_e) && Number(_e) > 0)) : {};
        return { deleted: ve, threads: _.filter((ue) => !ve[ue.id]).slice(-60), activeByDate: X, memoryEnabled: x.memoryEnabled !== !1, webSearchEnabled: x.webSearchEnabled === !0 };
      } catch {
        return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1, deleted: {} };
      }
    }
    const f = v(), h = E(f.threads), $ = E(f.deleted), p = E(Es(f, f.activeByDate)), w = /* @__PURE__ */ new Set(), b = E(f.memoryEnabled), y = E(f.webSearchEnabled), k = E(Me());
    pe(() => i.initialDate, (N) => {
      N && tt(N) && N <= Me() && (k.value = N);
    });
    const S = E(""), R = E(null);
    function D() {
      const N = R.value;
      N && (N.style.height = "auto", N.style.height = Math.min(N.scrollHeight, 120) + "px");
    }
    pe(S, () => {
      Le(D);
    }, { flush: "post" }), Oe(() => {
      D(), window.addEventListener("resize", D);
    }), Ee(() => window.removeEventListener("resize", D));
    const A = E(null), M = E([]), j = E({}), q = E(null), re = K(() => M.value.some((N) => N.status === "ready"));
    let he = 0;
    const ee = E(""), W = E(""), ne = E(!1), me = E(!1), Ie = E(!1);
    Oe(() => {
      Ie.value = !0;
    });
    const se = E({}), Ve = E(null);
    function oe() {
      if (!me.value || !$e.value || !F.value || !U.value) return;
      const N = $e.value.getBoundingClientRect(), x = F.value.getBoundingClientRect(), _ = U.value.getBoundingClientRect();
      se.value = { "--vb-history-left": Math.round(N.left + 12) + "px", "--vb-history-top": Math.round(x.bottom + 12) + "px", "--vb-history-bottom": Math.max(12, Math.round(innerHeight - _.top + 12)) + "px" };
    }
    function V() {
      Ve.value && (Ve.value.open = !1), me.value = !me.value;
    }
    pe(me, (N) => {
      N && Le(oe);
    }), Oe(() => window.addEventListener("resize", oe)), Ee(() => window.removeEventListener("resize", oe)), pe(() => i.active, (N) => {
      N || (me.value = !1);
    });
    function J(N) {
      ye(N), me.value = !1;
    }
    const $e = E(null), F = E(null), U = E(null), I = E(null), ae = E(null), Y = K(() => h.value.some((N) => N.messages.some((x) => x.status === "sending"))), be = K(() => i.records.find((N) => N.date === k.value)), Ue = K(() => be.value?.entries || []), Ae = K(() => ({
      energy: typeof i.targets?.tdee == "number" ? i.targets.tdee : null,
      protein: i.targets?.macros?.find((N) => N.id === "protein")?.grams ?? null,
      carbs: i.targets?.macros?.find((N) => N.id === "carbs")?.grams ?? null,
      fat: i.targets?.macros?.find((N) => N.id === "fat")?.grams ?? null
    })), Ce = K(() => h.value.find((N) => N.id === p.value[k.value])), ce = K(() => Ce.value?.messages || []), { showJump: Ne, onScroll: Z, onContentLoad: P, jumpToLatest: T } = Mr({ viewport: I, content: ae, active: K(() => i.active), thread: K(() => Ce.value?.id), messages: ce });
    Ur({ root: $e, header: F, composer: U, onResize: P });
    const te = K(() => h.value.filter((N) => N.messages.length).sort((N, x) => x.createdAt.localeCompare(N.createdAt)));
    function ye(N) {
      if (!i.active || Y.value) return;
      const x = h.value.find((_) => _.id === N);
      x && (k.value = x.date, p.value[x.date] = x.id);
    }
    function De(N) {
      ye(N.target.value);
    }
    const nt = K(() => qi(h.value));
    async function Et(N) {
      if (!i.active || Y.value) return;
      const x = h.value.find((_) => _.id === N.id);
      if (x) {
        if (N.action === "rename") {
          const _ = N.title?.trim().slice(0, 80);
          if (!_) return;
          x.title = _, x.titleUpdatedAt = Date.now();
        } else if (N.action === "pin")
          x.pinned = !x.pinned, x.pinUpdatedAt = Date.now();
        else if (N.action === "copy") {
          try {
            await navigator.clipboard.writeText(lo(x)), W.value = "对话文字已复制。";
          } catch {
            W.value = "暂时无法访问剪贴板，可在回复下方使用导出。";
          }
          return;
        } else if (N.action === "delete") {
          $.value[x.id] = Date.now(), h.value = h.value.filter((X) => X.id !== x.id);
          const _ = new Set(h.value.flatMap((X) => X.messages.flatMap((ve) => ve.attachments || [])).map((X) => X.id));
          Ut(x.messages.map((X) => ({ ...X, attachments: X.attachments?.filter((ve) => !_.has(ve.id)) })));
          for (const [X, ve] of Object.entries(p.value)) ve === x.id && delete p.value[X];
          w.delete(x.id), rt(k.value), W.value = "这段对话已删除。";
        } else return;
        le();
      }
    }
    a({ openRecentThread: ye, manageRecentThread: Et });
    function Xe(N) {
      const x = ce.value, _ = x.findIndex((X) => X.id === N);
      return x.slice(0, _).reverse().find((X) => X.role === "user")?.content || "";
    }
    function st(N) {
      const { id: x, kind: _, name: X, size: ve, mimeType: ue } = N;
      return { id: x, kind: _, name: X, size: ve, mimeType: ue };
    }
    function Yt(N) {
      return N >= 1024 * 1024 ? `${(N / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(N / 1024))} KB`;
    }
    async function Mt(N) {
      const x = he;
      W.value = "";
      for (const _ of N) {
        if (x !== he) break;
        if (M.value.length >= Pr) {
          W.value = "每条消息最多添加 3 个附件。";
          break;
        }
        let X;
        try {
          X = pa(_);
        } catch (ue) {
          W.value = ue instanceof Error ? ue.message : "这个文件暂不支持。";
          continue;
        }
        const ve = u();
        M.value.push({ id: ve, kind: X, name: _.name.slice(0, 180), size: _.size, mimeType: _.type, status: "reading" });
        try {
          const ue = await Kr(_, ve);
          if (!M.value.some((ze) => ze.id === ve)) continue;
          if (M.value.reduce((ze, He) => ze + (He.value?.text?.length || 0), ue.text?.length || 0) > Ds) throw new Error("本条消息的附件文字总量不能超过 60,000 字。");
          await Br(ue);
          const ge = M.value.find((ze) => ze.id === ve);
          if (!ge) {
            await on(ve);
            continue;
          }
          j.value[ve] = ue, ge.value = ue, ge.status = "ready";
        } catch (ue) {
          const _e = M.value.find((ge) => ge.id === ve);
          _e && (_e.status = "failed", _e.error = ue instanceof Error ? ue.message : "附件读取失败，请重新选择。");
        }
      }
    }
    function xn(N) {
      const x = N.target, _ = Array.from(x.files || []);
      x.value = "", Mt(_);
    }
    function En(N) {
      const x = Array.from(N.clipboardData?.files || []).filter((_) => _.type.startsWith("image/"));
      x.length && (N.preventDefault(), Mt(x));
    }
    function Mn(N) {
      N.dataTransfer?.types.includes("Files") && N.preventDefault();
    }
    function Xt(N) {
      const x = Array.from(N.dataTransfer?.files || []);
      x.length && (N.preventDefault(), Mt(x));
    }
    function Tt(N) {
      M.value = M.value.filter((x) => x.id !== N), delete j.value[N], on(N).catch(() => {
        W.value = "本地附件未能移除，请检查存储设置。";
      });
    }
    function Qt() {
      const N = M.value.flatMap((_) => _.status === "ready" && _.value ? [_.value] : []), x = new Set(N.map((_) => _.id));
      return M.value = M.value.filter((_) => !x.has(_.id)), N;
    }
    async function Zt(N) {
      try {
        const x = j.value[N.id] || await qn(N.id);
        if (!x) throw new Error("附件已不在本地存储中，请重新添加。");
        q.value = x;
      } catch (x) {
        W.value = x instanceof Error ? x.message : "无法预览附件。";
      }
    }
    const en = E(0), tn = () => {
      en.value++;
    };
    window.addEventListener("weiheng-media-synced", tn), Ee(() => window.removeEventListener("weiheng-media-synced", tn)), pe(() => [ce.value.flatMap((N) => N.attachments || []).map((N) => N.id).join(","), en.value], async () => {
      for (const N of ce.value.flatMap((x) => x.attachments || []))
        if (!j.value[N.id])
          try {
            const x = await qn(N.id);
            x && (j.value[N.id] = x);
          } catch {
          }
    }, { immediate: !0 });
    function Pt(N) {
      const x = { id: u(), date: N, createdAt: (/* @__PURE__ */ new Date()).toISOString(), messages: [] };
      if (h.value.push(x), h.value.length > 60) {
        const _ = h.value.splice(0, h.value.length - 60);
        Ut(_.flatMap((X) => X.messages));
      }
      return p.value[N] = x.id, x;
    }
    function Ut(N) {
      for (const x of N.flatMap((_) => _.attachments || []))
        delete j.value[x.id], on(x.id).catch(() => {
          ee.value = "部分旧附件未能清理，请检查浏览器存储设置。";
        });
    }
    function rt(N) {
      const x = p.value[N];
      if (x && h.value.some((X) => X.id === x)) return;
      const _ = h.value.filter((X) => X.date === N).sort((X, ve) => ve.createdAt.localeCompare(X.createdAt))[0];
      _ ? p.value[N] = _.id : Pt(N);
    }
    rt(k.value), pe(k, (N) => {
      if (!tt(N) || N > Me()) {
        k.value = Me();
        return;
      }
      rt(N), W.value = "";
    });
    let Dt = !1, It = !1;
    function Q() {
      if (Y.value) {
        It = !0;
        return;
      }
      It = !1, Dt = !0;
      const N = v();
      h.value = N.threads, $.value = N.deleted, p.value = Es(N, p.value, [...w]), b.value = N.memoryEnabled, y.value = N.webSearchEnabled, rt(k.value), Le(() => {
        Dt = !1;
      });
    }
    window.addEventListener("weiheng-chat-synced", Q), Ee(() => window.removeEventListener("weiheng-chat-synced", Q));
    let B;
    function le() {
      if (B && clearTimeout(B), B = void 0, !St())
        try {
          qe.setItem(js, JSON.stringify({ deleted: $.value, threads: h.value, activeByDate: p.value, memoryEnabled: b.value, webSearchEnabled: y.value })), ee.value = "";
        } catch {
          ee.value = "浏览器未能保存对话记录；请检查本地存储空间或隐私设置。";
        }
    }
    function at() {
      Dt || (B && clearTimeout(B), B = setTimeout(le, 160));
    }
    pe([h, $, p, b, y], at, { deep: !0 });
    function jt() {
      le();
    }
    typeof window < "u" && (window.addEventListener("pagehide", jt), window.addEventListener("weiheng-chat-flush", jt)), Ee(() => {
      le(), typeof window < "u" && (window.removeEventListener("pagehide", jt), window.removeEventListener("weiheng-chat-flush", jt));
    });
    let ut;
    function Ca() {
      const N = ut;
      N && (ut = void 0, N.controller.abort(), N.assistantMessage.status === "sending" && (N.assistantMessage.status = "failed", N.assistantMessage.error = "这条回复已被新消息打断。你可以继续聊天，也可以重试这条问题。"), le());
    }
    function Ia(N) {
      const x = new Date(N);
      return Number.isNaN(x.getTime()) ? "新对话" : x.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    }
    function _a(N) {
      const x = new Date(N);
      return Number.isNaN(x.getTime()) ? "" : x.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    }
    function Aa() {
      return Ue.value.map((N) => ({
        foodId: N.foodId,
        name: N.name,
        grams: N.grams,
        meal: N.meal,
        referenceConfirmed: N.referenceConfirmed,
        source: N.source,
        nutritionSnapshot: N.nutritionSnapshot
      }));
    }
    async function Sa(N, x) {
      const _ = N.slice(0, x).filter((ge) => ge.status === "complete"), X = [];
      for (const { role: ge, content: ze, attachments: He } of _) {
        const ct = { role: ge, content: ze.slice(0, 1200), attachments: He };
        ge === "user" ? X.at(-1)?.role === "user" ? X[X.length - 1] = ct : X.push(ct) : X.at(-1)?.role === "user" && X.push(ct);
      }
      for (; X[0]?.role !== "user"; ) X.shift();
      const ve = X.slice(-11);
      for (; ve.reduce((ge, ze) => ge + ze.content.length, 0) > 9e3; ) ve.splice(0, 2);
      let ue = 0, _e = 0;
      for (let ge = ve.length - 1; ge >= 0; ge--) {
        const ze = ve[ge], He = [];
        let ct = !1;
        for (const an of ze.attachments || []) {
          const gt = j.value[an.id] || await qn(an.id);
          if (!gt) {
            if (ge === ve.length - 1) throw new Error("找不到这条问题的本地附件，请重新添加后发送。");
            ct = !0;
            continue;
          }
          if (ue + (gt.text?.length || 0) > Ds || gt.kind === "image" && _e >= zr) {
            ct = !0;
            continue;
          }
          ue += gt.text?.length || 0, gt.kind === "image" && _e++, He.push(gt);
        }
        ze.attachments = He.length ? He : void 0, ct && (ze.content = ze.content.slice(0, 1100) + `
（这条较早消息的附件未带入本次请求，请勿推测其内容。）`);
      }
      return ve;
    }
    async function Un(N, x, _ = []) {
      if (We("chat")) return !1;
      const X = N.trim() || (_.length ? "请帮我分析这些附件。" : "");
      if (!X || X.length > 1200) return !1;
      Ca(), rt(k.value);
      const ve = Ce.value;
      if (!ve) return !1;
      let ue, _e, ge = y.value;
      if (x) {
        _e = ve.messages.findIndex((ot) => ot.id === x && ot.role === "assistant");
        const et = ve.messages[_e - 1];
        if (_e < 1 || et?.role !== "user")
          return W.value = "找不到这条问题对应的对话，请开始新对话后重试。", !1;
        ge = et.webSearch !== !1, ue = ve.messages[_e], ue.status = "sending", ue.error = void 0, ue.content = "", ue.webSearchWarning = void 0, ue.webSources = void 0, ue.localSources = void 0, ue.webSearchStatus = ge ? "正在联网搜索…" : "正在回复…";
      } else {
        for (const et of _)
          et.kind === "image" && go("chat-image", et).catch(() => {
          });
        ve.messages.push({ id: u(), role: "user", content: X, attachments: _.length ? _.map(st) : void 0, webSearch: ge, status: "complete", createdAt: (/* @__PURE__ */ new Date()).toISOString() }), ue = Dr(ve.messages, u(), (/* @__PURE__ */ new Date()).toISOString()), ue.webSearchStatus = ge ? "正在联网搜索…" : "正在回复…", ve.messages.length > 120 && Ut(ve.messages.splice(0, ve.messages.length - 120)), _e = ve.messages.length - 1;
      }
      T(), le(), W.value = "";
      const ze = new AbortController(), He = { controller: ze, assistantMessage: ue };
      ut = He;
      const ct = k.value, an = Aa(), gt = Ae.value, Pa = Tr(i.profile), Oa = Rr(h.value, ve.id, b.value);
      try {
        const et = await Sa(ve.messages, _e);
        if (ut !== He) return !1;
        if (et.at(-1)?.role !== "user") throw new Error("对话状态不完整，请点击重试或开始新对话。");
        const ot = await oa("chat", {
          date: ct,
          messages: et,
          entries: an,
          targets: gt,
          profile: Pa,
          memory: Oa,
          webSearch: ge
        }, (Ke) => {
          ut === He && (Ke.type === "status" ? ue.webSearchStatus = Ke.message : Ke.type === "delta" ? ue.content += Ke.text : Ke.type === "done" && (typeof Ke.content == "string" && (ue.content = Ke.content), ue.model = Ke.model, ue.context = Ke.contextSummary, ue.createdAt = Ke.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ue.webSources = c(Ke.webSources), ue.localSources = m(Ke.localSources), ue.webSearchWarning = Ke.webSearchWarning, ue.webSearchStatus = ""));
        }, ze.signal);
        if (ut !== He) return !1;
        if (!ue.content.trim() || typeof ot.model != "string")
          throw new Error("AI 返回的数据格式不正确，请重试。");
        return ue.model = ot.model, ue.context = ot.contextSummary, ue.createdAt = ot.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ue.webSources = c(ot.webSources), ue.localSources = m(ot.localSources), ue.webSearchWarning = ot.webSearchWarning, ue.webSearchStatus = "", ue.status = "complete", le(), ro(), !0;
      } catch (et) {
        return ut !== He || (ue.status = "failed", ue.error = et instanceof Error ? et.message : "AI 暂时无法回复，请重试。", ue.webSearchStatus = "", le()), !1;
      } finally {
        ut === He && (ut = void 0), It && !Y.value && Q();
      }
    }
    const nn = E(""), ps = E(""), fs = E("");
    function xa() {
      !i.active || Ge.value || !S.value.trim() || (ps.value = "", fs.value = S.value, nn.value = S.value, d("propose-voice-record", { transcript: S.value, date: k.value, actor: we(), onSaved: Ea, onClose: () => {
        nn.value = "";
      } }));
    }
    function Ea() {
      S.value === fs.value && (S.value = ps.value), nn.value = "", Ze.value.message = "语音食物已保存，可在饮食记录中查看。", W.value = "已确认写入饮食日记。";
    }
    const Ze = E({ phase: "idle", interim: "", message: "", error: !1 }), Ge = K(() => Ze.value.phase !== "idle"), bt = va({ host: window, onState: (N) => {
      Ze.value = N;
    }, onTranscript: (N) => {
      if (!i.active) return;
      const x = ma(S.value, N);
      S.value = x.text, x.truncated && (bt.cancel(), W.value = "输入已达到 1200 字上限，请编辑后发送。");
    } });
    function Ma() {
      i.active && fetch("/api/speech/status", { credentials: "same-origin" }).catch(() => {
      });
    }
    pe(() => i.active, Ma, { immediate: !0 });
    function Ua() {
      Ge.value ? bt.stop() : (As(), bt.start());
    }
    function bs() {
      document.hidden && bt.cancel();
    }
    pe([() => i.active, () => Ce.value?.id, k, we], () => {
      bt.cancel(), nn.value = "", d("cancel-voice-record"), As();
    }), Oe(() => {
      document.addEventListener("visibilitychange", bs), window.addEventListener("pagehide", bt.cancel);
    }), Ee(() => {
      bt.dispose(), document.removeEventListener("visibilitychange", bs), window.removeEventListener("pagehide", bt.cancel);
    });
    function gs() {
      if (Ge.value || We("chat")) return;
      const N = S.value.trim();
      if (!N && !re.value || N.length > 1200) return;
      const x = Qt();
      S.value = "", Un(N, void 0, x);
    }
    function hs(N) {
      S.value = N, Le(() => document.getElementById("vb-diet-chat-input")?.focus());
    }
    function Da(N) {
      N.key === "Enter" && !N.shiftKey && !N.isComposing && (N.preventDefault(), gs());
    }
    const sn = E(""), dt = E("");
    let Dn;
    async function ja(N) {
      try {
        await navigator.clipboard.writeText(N.content), sn.value = N.id, clearTimeout(Dn), Dn = setTimeout(() => {
          sn.value = "";
        }, 1800);
      } catch {
        W.value = "无法访问剪贴板，请选中回答文字手动复制。";
      }
    }
    Ee(() => clearTimeout(Dn)), pe([() => i.active, () => Ce.value?.id, () => ce.value.at(-1)?.id], () => {
      dt.value = "";
    });
    function Na(N) {
      const x = ce.value, _ = x.at(-2);
      if (!(dt.value !== N || x.at(-1)?.id !== N || _?.role !== "user" || Y.value || Ge.value)) {
        if (dt.value = "", _.attachments?.length) {
          W.value = "请重新添加原文件并发送问题，确保使用正确的附件。";
          return;
        }
        if (We("chat")) {
          W.value = "积分不足，请先前往会员中心。";
          return;
        }
        Un(_.content);
      }
    }
    function ys(N) {
      const x = ce.value.findIndex((X) => X.id === N), _ = ce.value[x - 1];
      x > 0 && _?.role === "user" && Un(_.content, N);
    }
    function Ra() {
      he++, w.add(Pt(k.value).id);
      for (const N of M.value) Tt(N.id);
      W.value = "";
    }
    function Ta() {
      ne.value = !1;
      const N = h.value.flatMap((x) => x.messages.flatMap((_) => _.attachments || []));
      for (const x of N)
        delete j.value[x.id], on(x.id).catch(() => {
          ee.value = "部分本地附件未能清除，请检查浏览器存储设置。";
        });
      io(), h.value = [], p.value = {}, ee.value = "", rt(k.value), W.value = "当前空间的聊天记录已清除。";
    }
    return (N, x) => (s(), l("section", {
      ref_key: "chatRoot",
      ref: $e,
      class: "vb-chat-page vb-simple-chat",
      "aria-label": "维衡 AI 助手对话"
    }, [
      e("header", {
        ref_key: "chatHeader",
        ref: F,
        class: "vb-simple-header"
      }, [
        x[23] || (x[23] = e("div", { class: "vb-simple-title" }, [
          e("h1", null, "维衡 AI 助手"),
          e("p", null, "聊聊想法；开启记忆后，也能延续之前的对话。")
        ], -1)),
        e("div", Yr, [
          e("label", Xr, [
            L(H, {
              name: "calendar",
              size: 16
            }),
            x[17] || (x[17] = e("span", { class: "vb-sr-only" }, "选择饮食日期", -1)),
            ie(e("input", {
              "onUpdate:modelValue": x[0] || (x[0] = (_) => k.value = _),
              type: "date",
              max: g(Me)(),
              disabled: Y.value,
              "aria-label": "选择饮食日期"
            }, null, 8, Qr), [
              [ke, k.value]
            ])
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-new",
            onClick: Ra
          }, [
            L(H, {
              name: "plus",
              size: 16
            }),
            x[18] || (x[18] = O("新对话", -1))
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-history-button",
            "aria-label": "历史对话",
            "aria-haspopup": "dialog",
            "aria-expanded": me.value,
            title: "历史对话",
            onClick: V
          }, [
            L(H, {
              name: "list",
              size: 18
            })
          ], 8, Zr),
          e("details", {
            ref_key: "chatOptions",
            ref: Ve,
            class: "vb-simple-options",
            onKeydown: x[3] || (x[3] = wt(Pe((_) => Ve.value?.removeAttribute("open"), ["prevent"]), ["esc"]))
          }, [
            e("summary", eu, [
              x[19] || (x[19] = O("更多", -1)),
              L(H, {
                name: "chevron",
                size: 14
              })
            ]),
            e("div", tu, [
              te.value.length ? (s(), l("label", nu, [
                x[20] || (x[20] = O(" 历史对话 ", -1)),
                e("select", {
                  value: Ce.value?.id,
                  disabled: Y.value,
                  "aria-label": "切换历史对话",
                  onChange: De
                }, [
                  ce.value.length ? C("", !0) : (s(), l("option", {
                    key: 0,
                    value: Ce.value?.id
                  }, "当前新对话", 8, au)),
                  (s(!0), l(z, null, G(te.value, (_) => (s(), l("option", {
                    key: _.id,
                    value: _.id
                  }, o(_.date) + " · " + o(Ia(_.createdAt)) + " · " + o(_.messages.length) + " 条消息", 9, ou))), 128))
                ], 40, su)
              ])) : C("", !0),
              e("label", lu, [
                ie(e("input", {
                  "onUpdate:modelValue": x[1] || (x[1] = (_) => b.value = _),
                  type: "checkbox"
                }, null, 512), [
                  [mt, b.value]
                ]),
                x[21] || (x[21] = e("span", null, [
                  e("strong", null, "跨对话记忆"),
                  e("small", null, "开启后，新对话会参考近期完整文字交流（不含附件），并随提问发送给 AI。")
                ], -1))
              ]),
              x[22] || (x[22] = e("p", null, "游客对话保存在当前浏览器，登录后文字对话按账号同步。测试账号为多人共用，其他使用者也能看到该账号的聊天；个人聊天请使用自己的账号。", -1)),
              e("button", {
                type: "button",
                disabled: Y.value,
                onClick: x[2] || (x[2] = (_) => ne.value = !0)
              }, "清除本地记录", 8, iu)
            ])
          ], 544)
        ])
      ], 512),
      Ie.value ? (s(), fe(Vs, {
        key: 0,
        to: ".vb-app"
      }, [
        L(Fa, { name: "vb-history-reveal" }, {
          default: Ye(() => [
            t.active && me.value ? (s(), fe(Qe, {
              key: 0,
              title: "历史对话",
              class: "vb-chat-history-modal",
              style: Ht(se.value),
              onClose: x[4] || (x[4] = (_) => me.value = !1)
            }, {
              default: Ye(() => [
                e("div", ru, [
                  L(ar, {
                    items: nt.value,
                    "active-id": Ce.value?.id,
                    busy: Y.value,
                    onSelect: J,
                    onAction: Et
                  }, null, 8, ["items", "active-id", "busy"])
                ])
              ]),
              _: 1
            }, 8, ["style"])) : C("", !0)
          ]),
          _: 1
        })
      ])) : C("", !0),
      e("div", {
        ref_key: "conversation",
        ref: I,
        class: Se(["vb-simple-scroll", { "is-empty": !ce.value.length }]),
        onScrollPassive: x[7] || (x[7] = //@ts-ignore
        (..._) => g(Z) && g(Z)(..._)),
        onLoadCapture: x[8] || (x[8] = //@ts-ignore
        (..._) => g(P) && g(P)(..._)),
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text"
      }, [
        ce.value.length ? (s(), l("div", {
          key: 1,
          ref_key: "conversationContent",
          ref: ae,
          class: "vb-simple-thread"
        }, [
          (s(!0), l(z, null, G(ce.value, (_) => (s(), l("article", {
            key: _.id,
            class: Se(["vb-simple-message", [`is-${_.role}`, `is-${_.status}`]])
          }, [
            _.role === "assistant" ? (s(), l("span", vu, [
              L(H, {
                name: "sparkles",
                size: 18
              })
            ])) : C("", !0),
            e("div", {
              class: "vb-simple-message-body",
              "aria-busy": _.status === "sending"
            }, [
              _.attachments?.length ? (s(), l("div", pu, [
                (s(!0), l(z, null, G(_.attachments, (X) => (s(), l("button", {
                  key: X.id,
                  type: "button",
                  class: "vb-chat-file",
                  "aria-label": "查看附件：" + X.name,
                  onClick: (ve) => Zt(X)
                }, [
                  X.kind === "image" && j.value[X.id]?.dataUrl ? (s(), l("img", {
                    key: 0,
                    src: j.value[X.id].dataUrl,
                    alt: X.name
                  }, null, 8, bu)) : (s(), fe(H, {
                    key: 1,
                    name: X.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, o(X.name), 1),
                    e("small", null, o(X.kind === "image" ? "照片" : "文件文字") + " · " + o(Yt(X.size)), 1)
                  ])
                ], 8, fu))), 128))
              ])) : C("", !0),
              _.status === "sending" && !_.content ? (s(), l("div", gu, [
                x[26] || (x[26] = e("span", {
                  class: "vb-stream-dots",
                  "aria-hidden": "true"
                }, [
                  e("i"),
                  e("i"),
                  e("i")
                ], -1)),
                e("span", null, o(_.webSearchStatus || "正在回复…"), 1)
              ])) : _.status === "sending" ? (s(), l("div", hu, [
                L(g(pn), {
                  content: _.content
                }, null, 8, ["content"]),
                x[27] || (x[27] = e("span", {
                  class: "vb-chat-stream-cursor",
                  "aria-label": "正在生成"
                }, "▍", -1))
              ])) : _.status === "failed" ? (s(), l(z, { key: 3 }, [
                _.content ? (s(), fe(g(pn), {
                  key: 0,
                  class: "vb-simple-text",
                  content: _.content
                }, null, 8, ["content"])) : C("", !0),
                e("p", yu, o(_.error || "AI 回复失败。"), 1),
                e("button", {
                  class: "vb-text-button vb-simple-retry",
                  type: "button",
                  disabled: g(We)("chat"),
                  onClick: (X) => ys(_.id)
                }, [
                  L(H, {
                    name: "activity",
                    size: 14
                  }),
                  x[28] || (x[28] = O("重试这条问题", -1))
                ], 8, ku)
              ], 64)) : _.role !== "assistant" ? (s(), l("p", wu, o(_.content), 1)) : g(Kn)(Xe(_.id)) ? C("", !0) : (s(), fe(g(pn), {
                key: 5,
                class: "vb-simple-text",
                content: _.content
              }, null, 8, ["content"])),
              _.role === "assistant" && _.status === "complete" && _.content.trim() && g(Kn)(Xe(_.id)) ? (s(), fe(xr, {
                key: 6,
                content: _.content,
                question: Xe(_.id),
                auto: ce.value.at(-1)?.id === _.id,
                onRetry: (X) => ys(_.id)
              }, null, 8, ["content", "question", "auto", "onRetry"])) : C("", !0),
              _.status === "sending" && _.content && _.webSearchStatus ? (s(), l("small", $u, o(_.webSearchStatus), 1)) : C("", !0),
              _.role === "assistant" && _.status === "complete" && _.webSearchWarning ? (s(), l("p", Cu, o(_.webSearchWarning), 1)) : C("", !0),
              _.role === "assistant" && _.status === "complete" && _.localSources?.length ? (s(), l("details", Iu, [
                e("summary", null, "本地参考依据 · " + o(_.localSources.length), 1),
                e("ol", null, [
                  (s(!0), l(z, null, G(_.localSources, (X, ve) => (s(), l("li", {
                    key: X.id
                  }, [
                    e("a", {
                      href: X.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + o(ve + 1) + "]", 1),
                      O(" " + o(X.sourceTitle || X.title), 1)
                    ], 8, _u),
                    e("small", null, o(X.version) + " · " + o(X.kind) + " · " + o(X.title) + "：" + o(X.summary), 1)
                  ]))), 128))
                ])
              ])) : C("", !0),
              _.role === "assistant" && _.status === "complete" && _.webSources?.length ? (s(), l("details", Au, [
                e("summary", null, "联网来源 · " + o(_.webSources.length), 1),
                e("ol", null, [
                  (s(!0), l(z, null, G(_.webSources, (X, ve) => (s(), l("li", {
                    key: X.url
                  }, [
                    e("a", {
                      href: X.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + o(ve + 1) + "]", 1),
                      O(" " + o(X.title), 1)
                    ], 8, Su),
                    X.siteName || X.date ? (s(), l("small", xu, o([X.siteName, X.date].filter(Boolean).join(" · ")), 1)) : C("", !0)
                  ]))), 128))
                ])
              ])) : C("", !0),
              _.role === "assistant" && _.status === "complete" && _.content.trim() ? (s(), l("div", Eu, [
                L(ca, {
                  text: _.content,
                  active: t.active
                }, null, 8, ["text", "active"]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  onClick: (X) => ja(_),
                  "aria-live": "polite"
                }, [
                  L(H, {
                    name: sn.value === _.id ? "check" : "copy",
                    size: 15
                  }, null, 8, ["name"]),
                  O(o(sn.value === _.id ? "已复制" : "复制回答"), 1)
                ], 8, Mu),
                ce.value.at(-1)?.id === _.id && ce.value.at(-2)?.role === "user" ? (s(), l("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  "aria-expanded": dt.value === _.id,
                  disabled: Y.value || Ge.value,
                  onClick: (X) => dt.value = dt.value === _.id ? "" : _.id
                }, [
                  L(H, {
                    name: "activity",
                    size: 15
                  }),
                  x[29] || (x[29] = O("重新生成", -1))
                ], 8, Uu)) : C("", !0),
                dt.value === _.id ? (s(), l("div", {
                  key: 1,
                  class: "vb-repeat-prompt",
                  onKeydown: x[6] || (x[6] = wt((X) => dt.value = "", ["esc"]))
                }, [
                  ce.value.at(-2)?.attachments?.length ? (s(), l("p", Du, "这条问题包含附件，请重新添加文件后再发送。")) : g(We)("chat") ? (s(), l("p", ju, "积分不足，请先前往会员中心。")) : (s(), l(z, { key: 2 }, [
                    e("p", null, "按当前设置再次提问，保留原回答。将消耗 " + o(g(gn)("chat")) + " 积分。", 1),
                    e("button", {
                      type: "button",
                      class: "vb-button vb-button-soft",
                      onClick: (X) => Na(_.id)
                    }, "确认生成", 8, Nu)
                  ], 64)),
                  e("button", {
                    type: "button",
                    class: "vb-text-button",
                    onClick: x[5] || (x[5] = (X) => dt.value = "")
                  }, "取消")
                ], 32)) : C("", !0)
              ])) : C("", !0),
              _.status === "complete" ? (s(), l("small", Ru, [
                O(o(_a(_.createdAt)), 1),
                _.role === "assistant" ? (s(), l(z, { key: 0 }, [
                  O(" · " + o(g(xt)(_.model)), 1)
                ], 64)) : C("", !0)
              ])) : C("", !0)
            ], 8, mu)
          ], 2))), 128))
        ], 512)) : (s(), l("div", {
          key: 0,
          ref_key: "conversationContent",
          ref: ae,
          class: "vb-simple-welcome"
        }, [
          x[24] || (x[24] = e("h2", null, "今天想聊些什么？", -1)),
          x[25] || (x[25] = e("p", null, "从一个问题开始，或试试下面的提问。", -1)),
          e("div", uu, [
            (s(), l(z, null, G(r, (_) => e("button", {
              key: _,
              type: "button",
              onClick: (X) => hs(_)
            }, [
              e("span", null, o(_), 1),
              L(H, {
                name: "arrow",
                size: 16
              })
            ], 8, du)), 64))
          ]),
          e("small", cu, "饮食参考日期：" + o(k.value), 1)
        ], 512))
      ], 34),
      e("footer", {
        ref_key: "chatComposer",
        ref: U,
        class: "vb-simple-composer"
      }, [
        g(Ne) ? (s(), l("button", {
          key: 0,
          type: "button",
          class: "vb-chat-jump-bottom",
          "aria-label": "回到最新消息",
          title: "一键到底",
          onClick: x[9] || (x[9] = //@ts-ignore
          (..._) => g(T) && g(T)(..._))
        }, [
          L(H, {
            name: "arrow",
            size: 20
          })
        ])) : C("", !0),
        e("div", Tu, [
          e("div", {
            class: "vb-simple-editor",
            onDragover: Mn,
            onDrop: Xt
          }, [
            e("input", {
              ref_key: "fileInput",
              ref: A,
              class: "vb-chat-file-input",
              type: "file",
              multiple: "",
              accept: g(Lr),
              "aria-label": "选择照片或文件",
              onChange: xn
            }, null, 40, Pu),
            M.value.length ? (s(), l("div", Ou, [
              (s(!0), l(z, null, G(M.value, (_) => (s(), l("div", {
                key: _.id,
                class: Se(["vb-chat-file", { "is-failed": _.status === "failed" }])
              }, [
                e("button", {
                  type: "button",
                  class: "vb-chat-file-preview",
                  disabled: _.status !== "ready",
                  "aria-label": "预览附件：" + _.name,
                  onClick: (X) => Zt(_)
                }, [
                  _.value?.dataUrl ? (s(), l("img", {
                    key: 0,
                    src: _.value.dataUrl,
                    alt: _.name
                  }, null, 8, zu)) : (s(), fe(H, {
                    key: 1,
                    name: _.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, o(_.name), 1),
                    _.status === "reading" ? (s(), l("small", Lu, "正在读取…")) : _.status === "failed" ? (s(), l("small", qu, o(_.error), 1)) : (s(), l("small", Vu, o(Yt(_.size)) + " · 待发送", 1))
                  ])
                ], 8, Fu),
                e("button", {
                  type: "button",
                  class: "vb-chat-file-remove",
                  "aria-label": "移除附件：" + _.name,
                  onClick: (X) => Tt(_.id)
                }, [
                  L(H, {
                    name: "close",
                    size: 13
                  })
                ], 8, Bu)
              ], 2))), 128))
            ])) : C("", !0),
            x[33] || (x[33] = e("label", {
              class: "vb-sr-only",
              for: "vb-diet-chat-input"
            }, "输入你想聊的内容", -1)),
            ie(e("textarea", {
              ref_key: "draftInput",
              ref: R,
              id: "vb-diet-chat-input",
              "onUpdate:modelValue": x[10] || (x[10] = (_) => S.value = _),
              rows: "1",
              maxlength: "1200",
              placeholder: "问一个问题，或添加照片、文件…",
              onKeydown: Da,
              onPaste: En
            }, null, 544), [
              [ke, S.value]
            ]),
            e("div", Ju, [
              e("div", Gu, [
                e("button", {
                  type: "button",
                  class: "vb-chat-attach-button",
                  "aria-label": "添加照片或文件",
                  title: "添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB",
                  onClick: x[11] || (x[11] = (_) => A.value?.click())
                }, [
                  L(H, {
                    name: "paperclip",
                    size: 18
                  }),
                  x[30] || (x[30] = e("span", null, "附件", -1))
                ]),
                e("label", Hu, [
                  ie(e("input", {
                    "onUpdate:modelValue": x[12] || (x[12] = (_) => y.value = _),
                    type: "checkbox",
                    "aria-label": "联网搜索"
                  }, null, 512), [
                    [mt, y.value]
                  ]),
                  x[31] || (x[31] = e("span", null, "联网搜索", -1))
                ])
              ]),
              L(ds, {
                kind: "chat",
                class: "vb-chat-credit"
              }),
              e("div", Wu, [
                S.value.trim() ? (s(), l("button", {
                  key: 0,
                  type: "button",
                  class: "vb-chat-voice-button vb-voice-record-open",
                  "aria-label": "识别食物",
                  disabled: Ge.value,
                  title: "从输入框文字识别食物，核对后再写入日记",
                  onClick: xa
                }, [
                  L(H, {
                    name: "bowl",
                    size: 18
                  }),
                  x[32] || (x[32] = e("span", null, "识别食物", -1))
                ], 8, Ku)) : C("", !0),
                e("button", {
                  type: "button",
                  class: Se(["vb-chat-voice-button", { "is-listening": Ge.value }]),
                  "aria-label": Ge.value ? "停止语音输入" : "语音输入",
                  "aria-pressed": Ge.value,
                  "aria-describedby": "vb-voice-help",
                  disabled: Ze.value.phase === "stopping" || !Ge.value && S.value.length >= 1200,
                  title: "云端中英语音识别：支持英文和数字，停止录音后转写，核对并点击发送",
                  onClick: Ua
                }, [
                  L(H, {
                    name: Ge.value ? "stop" : "microphone",
                    size: 18
                  }, null, 8, ["name"]),
                  e("span", null, o(Ge.value ? "停止" : "语音"), 1)
                ], 10, Yu),
                e("button", {
                  type: "button",
                  class: "vb-button vb-button-primary vb-simple-send",
                  "aria-label": Y.value ? "打断并发送" : "发送",
                  disabled: Ge.value || g(We)("chat") || !S.value.trim() && !re.value,
                  onClick: x[13] || (x[13] = (_) => gs())
                }, [
                  L(H, {
                    name: "arrow",
                    size: 16
                  }),
                  e("span", null, o(Y.value ? "打断并发送" : "发送"), 1)
                ], 8, Xu)
              ])
            ])
          ], 32),
          x[38] || (x[38] = e("p", {
            id: "vb-voice-help",
            class: "vb-sr-only"
          }, "停止后上传录音至本站服务器识别，不保存录音；文字核对后可点击“识别食物”，确认后才写入日记。", -1)),
          Ze.value.interim || Ze.value.message && (Ze.value.error || Ge.value) ? (s(), l("p", {
            key: 0,
            class: Se(["vb-voice-status", { "is-error": Ze.value.error }]),
            role: Ze.value.error ? "alert" : "status",
            "aria-live": "polite"
          }, o(Ze.value.interim || Ze.value.message), 11, Qu)) : C("", !0),
          g(Te) && g(ao) === "error" ? (s(), l("p", Zu, "聊天同步暂时失败，本机记录已保留，将自动重试。")) : C("", !0),
          ee.value || W.value ? (s(), l("p", {
            key: 2,
            class: "vb-simple-notice",
            role: ee.value ? "alert" : "status"
          }, o(ee.value || W.value), 9, ed)) : C("", !0),
          e("div", td, [
            ce.value.length ? (s(), l("details", nd, [
              e("summary", null, [
                x[34] || (x[34] = O("快捷提问", -1)),
                L(H, {
                  name: "chevron",
                  size: 12
                })
              ]),
              e("div", sd, [
                (s(), l(z, null, G(r, (_) => e("button", {
                  key: _,
                  type: "button",
                  onClick: (X) => hs(_)
                }, [
                  O(o(_), 1),
                  L(H, {
                    name: "arrow",
                    size: 14
                  })
                ], 8, ad)), 64))
              ])
            ])) : C("", !0),
            e("details", od, [
              e("summary", null, [
                L(H, {
                  name: "lock",
                  size: 12
                }),
                x[35] || (x[35] = O("隐私与使用说明", -1))
              ]),
              x[36] || (x[36] = e("div", { class: "vb-simple-privacy-panel" }, [
                e("p", null, "语音在停止录音后上传至本站服务器识别，不保存录音。文字核对后可点击“识别食物”，确认后才写入日记。"),
                e("p", null, "附件支持 JPG、PNG、WebP、PDF、DOCX 和常见文本文件，每条消息最多 3 个。照片每张最多 8 MB，文件每个最多 10 MB、24,000 字；PDF 最多 40 页，仅提取可读文字，扫描件请改发截图。"),
                e("p", null, "发送前，附件只在当前浏览器读取。点击发送后，压缩照片、提取的文件文字和问题会发送给维衡 AI。登录后，已发送的聊天照片和文字对话按账号同步，聊天文件文字附件留在原浏览器。"),
                e("p", null, "点击发送时，会携带你当前浏览器中最新保存的身体档案（性别、年龄、身高、体重、活动水平），以及所选日期的食物名称、克数、餐次、程序计算的营养汇总与每日目标，供 维衡 AI 回答相关问题。修改档案后，下次提问会使用新数据；未填写的档案不会被猜测或补全。饮食记录中的照片、备注、健康标记和偏好备注不会自动发送。"),
                e("p", null, "开启“联网搜索”后，仅把本条问题文字（最多 128 字）发送给网页搜索接口；身体档案、饮食记录、附件和跨对话记忆不会发送给搜索接口。联网检索由 DeepSeek Search & Fetch 提供，可能产生搜索 API 费用。"),
                e("p", null, "跨对话记忆开启时，发送新问题会额外携带最多最近 50 轮完整的纯文字对话作为背景（不含附件）。为控制请求长度，每条记忆最多保留 220 字。可在“更多”中关闭；多人共用此浏览器时建议关闭。当前问题和最新身体档案优先于旧对话。"),
                e("p", null, "饮食相关回复仅供一般参考；引用营养数据时会区分程序计算值与未知项，不把缺失数据当作 0。")
              ], -1))
            ]),
            Y.value ? (s(), l("span", ld, "正在回复，发送新消息可打断")) : C("", !0),
            e("span", id, [
              x[37] || (x[37] = e("span", { class: "vb-chat-keyboard-hint" }, "Enter 发送 · Shift+Enter 换行", -1)),
              O(o(S.value.length ? `${S.value.length}/1200` : "AI 内容仅供参考"), 1)
            ])
          ])
        ])
      ], 512),
      ne.value ? (s(), fe(Qe, {
        key: 1,
        title: "确认清空 AI 对话？",
        onClose: x[15] || (x[15] = (_) => ne.value = !1)
      }, {
        default: Ye(() => [
          x[39] || (x[39] = e("p", null, "将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。", -1)),
          e("div", rd, [
            e("button", {
              class: "vb-button vb-button-quiet",
              onClick: x[14] || (x[14] = (_) => ne.value = !1)
            }, "取消"),
            e("button", {
              class: "vb-button vb-button-primary",
              onClick: Ta
            }, "确认清空")
          ])
        ]),
        _: 1
      })) : C("", !0),
      q.value ? (s(), fe(Qe, {
        key: 2,
        title: q.value.name,
        wide: "",
        onClose: x[16] || (x[16] = (_) => q.value = null)
      }, {
        default: Ye(() => [
          q.value.kind === "image" ? (s(), l("img", {
            key: 0,
            class: "vb-chat-image-preview",
            src: q.value.dataUrl,
            alt: q.value.name
          }, null, 8, ud)) : (s(), l("pre", dd, o(q.value.text), 1)),
          e("p", cd, o(q.value.kind === "image" ? "照片将压缩后发送。" : "这里只展示提取的文件文字。"), 1)
        ]),
        _: 1
      }, 8, ["title"])) : C("", !0)
    ], 512));
  }
}), md = /* @__PURE__ */ Fe(vd, [["__scopeId", "data-v-060539de"]]), pd = {
  key: 0,
  class: "vb-page-title"
}, fd = {
  key: 1,
  class: "vb-date-tabs",
  "aria-label": "选择评估日期"
}, bd = ["aria-pressed", "onClick"], gd = { class: "vb-glass vb-review-hero" }, hd = { class: "vb-icon-badge vb-large-badge" }, yd = { class: "vb-small-label" }, kd = { class: "vb-coverage-score" }, wd = { class: "vb-assessment-grid" }, $d = { class: "vb-glass vb-coverage-card" }, Cd = { class: "vb-section-heading" }, Id = { class: "vb-coverage-list" }, _d = { class: "vb-food-category-icon" }, Ad = { class: "vb-coverage-name" }, Sd = { key: 0 }, xd = {
  class: "vb-coverage-track",
  "aria-hidden": "true"
}, Ed = { class: "vb-inline-note" }, Md = { class: "vb-glass vb-suggestion-card" }, Ud = ["checked", "onChange"], Dd = {
  key: 3,
  class: "vb-glass vb-empty-review"
}, jd = { class: "vb-empty-icon" }, Nd = { class: "vb-glass vb-supplement-card" }, Rd = { class: "vb-icon-badge" }, Td = {
  __name: "AssessmentPage",
  props: /* @__PURE__ */ ks({ records: Array, habits: Object, flags: Array, embedded: Boolean }, {
    date: { type: String },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ ks(["navigate", "toggle-habit"], ["update:date"]),
  setup(t) {
    const a = t, n = za(t, "date"), i = E(a.records[0]?.date || ""), d = K({
      get: () => n.value ?? i.value,
      set: (p) => {
        n.value === void 0 ? i.value = p : n.value = p;
      }
    });
    pe(() => a.records, (p) => {
      p.some((w) => w.date === i.value) || (i.value = p[0]?.date || "");
    });
    const r = K(() => a.records.find((p) => p.date === d.value)), u = (p) => Number(r.value?.foods?.[p]) || 0, c = K(() => Nn.filter((p) => u(p.key) <= 0)), m = K(() => Nn.length - c.value.length), v = K(() => Math.max(1, ...Jn.map((p) => u(p.key)))), f = {
      vegetables: ["下一餐，多一种蔬菜", "按季节与口味，换一种颜色或种类。"],
      fruit: ["给日常留一份水果", "方便的时候，选择一种完整水果。"],
      staples: ["把主食也记下来", "完整记录，才能更清楚地回顾一天。"],
      wholegrains: ["让主食多一点变化", "试着用全谷物或杂豆替换部分精制主食。"],
      dairy: ["补充适合自己的奶类选择", "可选择奶类，或核对强化配方的替代品。"],
      protein: ["正餐配一种蛋白质食物", "肉、蛋、奶或豆制品可以按偏好轮换。"],
      fish: ["在后续餐次换一种搭配", "条件允许时，将鱼或水产加入食物轮换。"]
    }, h = K(() => (c.value.length ? c.value.slice(0, 3) : [{ key: "variety" }, { key: "record" }]).map((p) => ({ key: p.key, title: f[p.key]?.[0] || (p.key === "variety" ? "继续保持食物多样性" : "记下今天的新搭配"), detail: f[p.key]?.[1] || "按自己的作息与口味，维持可持续的小习惯。" }))), $ = (p) => (a.habits[d.value] || []).includes(p);
    return (p, w) => (s(), l(z, null, [
      t.embedded ? C("", !0) : (s(), l("div", pd, [
        w[4] || (w[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "从记录中，了解自己的日常"),
          e("h1", null, "AI 营养评估"),
          e("p", null, "看见食物搭配，找到下一餐可以尝试的小调整。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: w[0] || (w[0] = (b) => p.$emit("navigate", "diary"))
        }, [
          L(H, {
            name: "plus",
            size: 17
          }),
          w[3] || (w[3] = O("添加饮食记录", -1))
        ])
      ])),
      t.records.length > 1 ? (s(), l("div", fd, [
        (s(!0), l(z, null, G(t.records.slice(0, 7), (b) => (s(), l("button", {
          key: b.date,
          class: Se({ selected: d.value === b.date }),
          "aria-pressed": d.value === b.date,
          onClick: (y) => d.value = b.date
        }, o(b.date), 11, bd))), 128))
      ])) : C("", !0),
      r.value ? (s(), l(z, { key: 2 }, [
        e("section", gd, [
          e("span", hd, [
            L(H, {
              name: "leaf",
              size: 25
            })
          ]),
          e("div", null, [
            e("span", yd, o(r.value.date) + " · 饮食回顾", 1),
            e("h2", null, o(c.value.length ? "这些类别，这次还没有记到" : "这次记录覆盖了多类食物"), 1),
            e("p", null, o(c.value.length ? c.value.map((b) => b.name).join("、") : "保持多样性，也继续留意食物的份量与搭配。"), 1)
          ]),
          e("div", kd, [
            e("strong", null, [
              O(o(m.value), 1),
              e("small", null, " / " + o(g(Nn).length), 1)
            ]),
            w[5] || (w[5] = e("span", null, "主要类别已记录", -1))
          ])
        ]),
        e("div", wd, [
          e("section", $d, [
            e("div", Cd, [
              w[6] || (w[6] = e("div", null, [
                e("h2", null, "食物类别覆盖"),
                e("p", null, "按这一日保存的食用克数汇总")
              ], -1)),
              L(H, { name: "chart" })
            ]),
            e("div", Id, [
              (s(!0), l(z, null, G(g(Jn), (b) => (s(), l("div", {
                key: b.key,
                class: "vb-coverage-row"
              }, [
                e("span", _d, [
                  L(H, {
                    name: g(Ys)[b.key],
                    size: 17
                  }, null, 8, ["name"])
                ]),
                e("span", Ad, [
                  O(o(b.name), 1),
                  b.key === "snacks" ? (s(), l("small", Sd, "可选记录")) : C("", !0)
                ]),
                e("span", xd, [
                  e("i", {
                    style: Ht({ width: u(b.key) / v.value * 100 + "%" })
                  }, null, 4)
                ]),
                e("span", {
                  class: Se(["vb-coverage-value", { "is-missing": !u(b.key) }])
                }, o(u(b.key) ? `${Math.round(u(b.key) * 10) / 10} g` : "未记录"), 3)
              ]))), 128))
            ]),
            e("p", Ed, [
              L(H, {
                name: "info",
                size: 15
              }),
              w[7] || (w[7] = O("未记录不等于没吃，也不能据此判断营养缺乏。", -1))
            ])
          ]),
          e("section", Md, [
            w[8] || (w[8] = e("div", { class: "vb-section-heading" }, [
              e("div", null, [
                e("h2", null, "下一餐，做一点小调整"),
                e("p", null, "选一件适合自己的事就好")
              ]),
              e("span", { class: "vb-pill" }, "可选建议")
            ], -1)),
            (s(!0), l(z, null, G(h.value, (b) => (s(), l("label", {
              key: b.key,
              class: Se(["vb-check-row", { done: $(b.key) }])
            }, [
              e("input", {
                type: "checkbox",
                checked: $(b.key),
                onChange: (y) => p.$emit("toggle-habit", d.value, b.key)
              }, null, 40, Ud),
              e("span", null, [
                e("strong", null, o(b.title), 1),
                e("small", null, o(b.detail), 1)
              ])
            ], 2))), 128)),
            w[9] || (w[9] = e("p", { class: "vb-section-note" }, "勾选仅记录行动，不会改变上面的食物统计。", -1))
          ])
        ])
      ], 64)) : (s(), l("section", Dd, [
        e("span", jd, [
          L(H, {
            name: "bowl",
            size: 36
          })
        ]),
        e("h2", null, o(d.value ? "所选日期还没有饮食记录" : "先从记录一天饮食开始"), 1),
        w[11] || (w[11] = e("p", null, "保存这一天的饮食后，可以在这里回顾食物类别和搭配。", -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: w[1] || (w[1] = (b) => p.$emit("navigate", "diary"))
        }, [
          w[10] || (w[10] = O("去记录饮食", -1)),
          L(H, {
            name: "arrow",
            size: 17
          })
        ])
      ])),
      e("section", Nd, [
        e("span", Rd, [
          L(H, {
            name: "shield",
            size: 23
          })
        ]),
        e("div", null, [
          w[12] || (w[12] = e("span", { class: "vb-small-label" }, "补充剂安全提示", -1)),
          e("h2", null, o(t.flags.length ? "你标记了需要谨慎核对的情况" : "先看饮食，再考虑补充剂"), 1),
          e("p", null, o(t.flags.length ? "用药、特殊生理阶段或健康状况可能影响适用性，请让医生或药师核对。" : "饮食记录不能判断身体是否缺乏营养素，也不会自动生成补充剂剂量。"), 1)
        ]),
        e("button", {
          class: "vb-text-button",
          onClick: w[2] || (w[2] = (b) => p.$emit("navigate", "about"))
        }, [
          w[13] || (w[13] = O("查看注意事项", -1)),
          L(H, {
            name: "arrow",
            size: 17
          })
        ])
      ])
    ], 64));
  }
}, Pd = {
  key: 0,
  class: "vb-page-title"
}, Od = { class: "vb-date-input" }, Fd = { class: "vb-data-note vb-report-privacy" }, zd = {
  key: 1,
  class: "vb-report-filter"
}, Ld = {
  key: 2,
  class: "vb-report-list"
}, qd = { class: "vb-report-card-top" }, Vd = { class: "vb-icon-badge" }, Bd = {
  key: 0,
  class: "vb-feature-error"
}, Jd = {
  key: 1,
  class: "vb-inline-warning"
}, Gd = { class: "vb-report-card-actions" }, Hd = ["onClick"], Wd = ["disabled", "onClick"], Kd = {
  key: 3,
  class: "vb-glass vb-report-empty"
}, Yd = { class: "vb-icon-badge" }, Xd = /* @__PURE__ */ Ct({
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
    const n = t, i = a, d = E(""), r = K(() => n.selectedDate ?? d.value), { isStale: u } = rs(), c = K(() => n.reports.filter((h) => !r.value || h.date === r.value)), m = K(() => n.records.find((h) => !r.value || h.date === r.value));
    function v(h) {
      return n.records.find(($) => $.date === h.date);
    }
    function f(h) {
      return h.status === "complete" && u(h, v(h), n.profile) ? "需更新" : {
        pending: "正在分析",
        complete: "已完成",
        failed: "分析失败",
        interrupted: "已中断"
      }[h.status];
    }
    return (h, $) => (s(), l(z, null, [
      t.embedded ? C("", !0) : (s(), l("div", Pd, [
        $[4] || ($[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "让每一次记录都有回顾"),
          e("h1", null, "AI 营养报告"),
          e("p", null, "按日期查看饮食分析，记录改变后可随时更新。")
        ], -1)),
        e("label", Od, [
          L(H, {
            name: "calendar",
            size: 18
          }),
          ie(e("input", {
            "onUpdate:modelValue": $[0] || ($[0] = (p) => d.value = p),
            type: "date",
            "aria-label": "按饮食日期筛选报告"
          }, null, 512), [
            [ke, d.value]
          ])
        ])
      ])),
      e("p", Fd, o(g(Ks)) + "生成分析时，已确认的食物、克数与基础营养档案会经网站服务端发送给维衡 AI；照片和备注不随每日分析发送。", 1),
      !t.embedded && r.value ? (s(), l("div", zd, [
        e("span", null, o(c.value.length) + " 份报告", 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: $[1] || ($[1] = (p) => d.value = "")
        }, "清除日期筛选")
      ])) : C("", !0),
      c.value.length ? (s(), l("div", Ld, [
        (s(!0), l(z, null, G(c.value, (p) => (s(), l("article", {
          key: p.id,
          class: "vb-glass vb-report-card"
        }, [
          e("div", qd, [
            e("span", Vd, [
              L(H, { name: "report" })
            ]),
            e("div", null, [
              e("h2", null, o(p.date), 1),
              e("small", null, "发起时间 · " + o(new Date(p.requestedAt).toLocaleString("zh-CN", { hour12: !1 })), 1)
            ]),
            e("span", {
              class: Se(["vb-pill", { "needs-update": f(p) === "需更新" }])
            }, o(f(p)), 3)
          ]),
          e("p", null, o(p.result?.summary || p.error || "AI 正在根据记录生成分析，可以稍后回来查看。"), 1),
          v(p) ? f(p) === "需更新" ? (s(), l("small", Jd, "记录或个人目标已变化，此报告使用的是旧版本。")) : C("", !0) : (s(), l("small", Bd, "对应记录已删除，保留报告快照。")),
          e("div", Gd, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (w) => i("open", p.date, p.id)
            }, [
              $[5] || ($[5] = O("打开报告", -1)),
              L(H, {
                name: "arrow",
                size: 15
              })
            ], 8, Hd),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: p.status === "pending" || !v(p),
              onClick: (w) => i("retry", p.date)
            }, o(["failed", "interrupted"].includes(p.status) ? "重试分析" : "重新分析"), 9, Wd)
          ])
        ]))), 128))
      ])) : (s(), l("section", Kd, [
        e("span", Yd, [
          L(H, {
            name: "report",
            size: 25
          })
        ]),
        m.value ? (s(), l(z, { key: 0 }, [
          $[7] || ($[7] = e("h2", null, "有饮食记录，尚无 AI 报告", -1)),
          e("p", null, o(m.value.date) + " 的饮食已经保存，可以手动生成分析。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: $[2] || ($[2] = (p) => i("open", m.value.date, ""))
          }, [
            $[6] || ($[6] = O("前往生成报告", -1)),
            L(H, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64)) : (s(), l(z, { key: 1 }, [
          e("h2", null, o(r.value ? "所选日期还没有饮食记录" : "从记录第一餐开始"), 1),
          $[9] || ($[9] = e("p", null, "先保存饮食记录，再按需生成 AI 分析。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: $[3] || ($[3] = (p) => r.value ? i("record", r.value) : i("navigate", "diary"))
          }, [
            $[8] || ($[8] = O("去记录饮食", -1)),
            L(H, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64))
      ]))
    ], 64));
  }
}), Qd = { class: "vb-page-title" }, Zd = {
  class: "vb-assessment-block",
  "aria-labelledby": "diet-assessment-heading"
}, ec = { class: "vb-section-heading vb-integrated-heading" }, tc = { class: "vb-subtle-label" }, nc = {
  class: "vb-assessment-block vb-assessment-reports",
  "aria-labelledby": "ai-report-heading"
}, sc = { class: "vb-section-heading vb-integrated-heading" }, ac = { class: "vb-subtle-label" }, oc = /* @__PURE__ */ Ct({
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
    const n = a, i = E(Me());
    function d(r, u) {
      n("openReport", r, u);
    }
    return (r, u) => (s(), l(z, null, [
      e("div", Qd, [
        u[10] || (u[10] = e("div", null, [
          e("h1", null, "营养摄入分析"),
          e("p", null, "摄入汇总、饮食结构和 AI 报告使用下方所选的同一饮食日期。未记录不计为 0。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: u[0] || (u[0] = (c) => n("recordDate", i.value))
        }, [
          L(H, {
            name: "plus",
            size: 17
          }),
          u[9] || (u[9] = O("添加饮食记录 ", -1))
        ])
      ]),
      L(po, {
        date: i.value,
        "onUpdate:date": u[1] || (u[1] = (c) => i.value = c),
        records: t.records,
        reports: t.reports,
        profile: t.profile || void 0,
        onNavigate: u[2] || (u[2] = (c) => n("navigate", c))
      }, null, 8, ["date", "records", "reports", "profile"]),
      e("section", Zd, [
        e("div", ec, [
          u[11] || (u[11] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "饮食结构回顾"),
            e("h2", { id: "diet-assessment-heading" }, "食物类别评估")
          ], -1)),
          e("span", tc, o(i.value) + " · 按已保存记录统计", 1)
        ]),
        L(Td, {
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
      e("section", nc, [
        e("div", sc, [
          u[12] || (u[12] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "每日 AI 分析"),
            e("h2", { id: "ai-report-heading" }, "AI 营养报告")
          ], -1)),
          e("span", ac, "饮食日期 " + o(i.value), 1)
        ]),
        L(Xd, {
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
}), lc = ["energy", "protein", "carbs", "fat"], kn = (t) => JSON.stringify([t.name?.trim(), Number(t.grams), t.reviewReason === "state_mismatch" ? null : t.foodId || null]);
function Yn(t) {
  const a = t.map((n) => {
    const i = n.reviewReason === "state_mismatch" ? null : n.foodId || null;
    return { ...n, foodId: i, referenceConfirmed: !0, nutritionSnapshot: Wt(de[i]) };
  });
  return ns(a, t.flatMap((n, i) => n.aiEstimate?.basis === kn(n) ? [{ ...n.aiEstimate, entryId: String(i) }] : []));
}
function cs(t) {
  return Yn(t).map((a, n) => ({ entry: a, index: n })).filter(({ entry: a }) => lc.some((n) => a.nutritionSnapshot?.values?.[n] == null && !a.nutritionSnapshot?.ranges?.[n]));
}
function fa(t, a, n) {
  if (!Array.isArray(n.estimates) || n.estimates.length !== a.length) throw Error("AI 补估结果不完整，请重试。");
  const i = /* @__PURE__ */ new Set(), d = t.map((r) => ({ ...r }));
  for (const r of n.estimates) {
    const u = Number(r.entryId), c = a[u];
    if (!Number.isInteger(u) || !c || i.has(u)) throw Error("AI 补估条目不匹配，请重试。");
    i.add(u), d[c.index].aiEstimate = { ...r, model: n.model, generatedAt: n.generatedAt, entryId: String(c.index), basis: kn(t[c.index]) };
  }
  if (cs(d).length) throw Error("AI 补估结果不完整，请重试。");
  return d;
}
const ln = /* @__PURE__ */ new Map();
function ic(t) {
  return t.reviewReason === "state_mismatch" || !t.foodId;
}
function rc(t) {
  return !!t.name?.trim() && (t.identityDecision === "selected" && !!t.foodId || t.identityDecision === "manual" && !t.foodId || t.identityDecision === "accepted" && !ic(t));
}
function Xn(t) {
  return Array.isArray(t) && t.length > 0 && t.every((a) => typeof a.name == "string" && a.name.trim().length > 0 && a.name.length <= 100 && a.grams !== null && a.grams !== "" && Number.isFinite(Number(a.grams)) && Number(a.grams) >= 0.1 && Number(a.grams) <= 5e3);
}
function uc(t) {
  return Xn(t) ? t.map((a) => {
    const n = a.reviewReason === "state_mismatch" ? null : a.foodId || null;
    return { ...a, foodId: n, name: a.name.trim(), grams: Number(a.grams), identityDecision: n ? "selected" : "manual" };
  }) : null;
}
function dc(t) {
  return Array.isArray(t) && t.length > 0 && t.every((a) => rc(a) && a.grams !== null && a.grams !== "" && Number.isFinite(Number(a.grams)) && Number(a.grams) >= 0.1 && Number(a.grams) <= 5e3);
}
const Ns = "(?:\\d+(?:\\.\\d+)?|[零〇一二两三四五六七八九十百千点半]+|one|two|three|four|five|six|seven|eight|nine|ten|half)", Rs = "(?:公斤|千克|kg\\b|grams?\\b|克|g\\b|斤|两|毫升|ml\\b|碗|杯|个|只|根|片|份|块)", Ts = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5 }, Bt = { 克: 1, g: 1, gram: 1, grams: 1, 公斤: 1e3, 千克: 1e3, kg: 1e3, 斤: 500, 两: 50 };
function ba(t) {
  if (/^[\d.]+$/.test(t)) return Number(t);
  if (Ts[t.toLowerCase()]) return Ts[t.toLowerCase()];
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
function cc(t) {
  return t.replace(/^(?:帮我记录|记录一下|记录|我|今天|昨天|早上|中午|晚上|早餐|早饭|午餐|午饭|晚餐|晚饭|加餐|吃了|吃过|吃|喝了|喝|还有|再加|加了|了|和|的|是|I\s+ate|I\s+had|of)\s*/gi, "").trim().replace(/[。.!！?？]+$/, "").trim();
}
const Ps = "hello|hi|hey|你好|您好|哈喽|哈啰|哈罗|嗨|嘿|大家好|早上好|晚上好|谢谢|thank\\s+you|thanks", vc = new RegExp("^(?:(?:" + Ps + ")(?=$|[\\s,，、。.!！:：;；]|" + Ps + "|我|今天|记录|帮我|吃|喝)[\\s,，、。.!！:：;；]*)+", "i");
function mc(t) {
  const a = t.replace(vc, "");
  return a !== t && (!a || /^(?:我|今天|昨天|早上|中午|晚上|早餐|午餐|晚餐|记录|帮我|吃|喝|I\s+(?:ate|had|drank)\b)/i.test(a)) ? a : t;
}
const rn = (t) => {
  let a;
  t = t.trim();
  do
    a = t, t = cc(mc(t));
  while (a !== t);
  return t.replace(/(?:吃了|吃过|喝了|喝过)$/, "").replace(/\s*(?:谢谢|麻烦了|就这些|就是这些|thanks|thank you)[。.!！]*$/i, "").trim();
};
function Os(t, a, n) {
  if (n in Bt) return { grams: a * Bt[n], estimated: !1, basis: `录音重量：${a}${n}` };
  if (/毫升|ml/.test(n)) return { grams: null, estimated: !0, basis: `录音为 ${a}${n}，请核对并填写重量；不把体积直接当作克数。` };
  let i = null;
  return /^(?:(?:白|熟|蒸|煮熟的?)?米饭|(?:cooked )?rice)$/i.test(t) && n === "碗" ? i = 150 : /^(?:(?:烤|卤|炸|煮)?鸡(?:大|小)?腿|chicken\s+(?:legs?|drumsticks?)|drumsticks?)$/i.test(t) && /个|只/.test(n) ? i = 100 : /^(?:鸡蛋|水煮蛋|水煮鸡蛋|煮鸡蛋|煎鸡蛋|eggs?)$/i.test(t) && /个|只/.test(n) ? i = 50 : /^(?:香蕉|bananas?)$/i.test(t) && /根|个/.test(n) ? i = 100 : /^(?:牛奶|milk)$/i.test(t) && n === "杯" && (i = 200), { grams: i === null ? null : Math.round(a * i * 10) / 10, estimated: !0, basis: i === null ? `录音份量：${a}${n}，请补充可食部克数。` : `份量估算：${a}${n} × ${i} 克可食部；大小、生熟和骨皮需核对。` };
}
function ga(t) {
  const a = String(t || "").trim().slice(0, 1200), n = [], i = [], d = /早餐|早饭|早上/.test(a) ? "breakfast" : /午饭|午餐|中午/.test(a) ? "lunch" : /晚饭|晚餐|晚上/.test(a) ? "dinner" : "unspecified";
  if (/[?？]|多少|怎么|如何|够不够|(?:不要|别|不)记录|删除|修改|改成|明天|计划|安排|准备|\b(?:what|how|tomorrow)\b/i.test(a)) return { items: [], meal: d, warning: "" };
  /昨天|前天/.test(a) && i.push("原文提到过去日期，请核对卡片日期。");
  const r = a.replace(new RegExp("(" + Ns + ")\\s+(?=(?:eggs?|bananas?|chicken\\s+(?:legs?|drumsticks?))\\b)", "gi"), "$1个");
  let u = !1;
  for (let c of r.split(/[,，、;；\n]|还有|以及|和|然后|\s+and\s+/i)) {
    const m = /记录|吃|喝|\bI\s+(?:ate|had|drank)\b/i.test(c);
    if (/(?:没|没有|未|还没|不)(?:吃|喝)|不要|别吃|别喝/i.test(c)) {
      i.push("未加入否定或未食用的描述。");
      continue;
    }
    if (new RegExp("(?:[-−]\\s*\\d+(?:\\.\\d+)?|负[零一二两三四五六七八九十百千点\\d]+)\\s*" + Rs, "i").test(c)) {
      i.push("未采用负数份量，请核对原文。");
      continue;
    }
    const v = c.match(/吃了|吃过|喝了|喝过|I\s+ate|I\s+had|I\s+drank/i);
    if (v) {
      const b = rn(c.slice(0, v.index));
      c = (b && !/跑|步|运动|训练|饭后|之后|以后|刚才|刚刚/.test(b) ? b : "") + c.slice(v.index + v[0].length);
    }
    if (/跑|步行|走路|训练|运动/.test(c) && /公里|千米|分钟|小时/.test(c)) continue;
    const f = [...c.matchAll(new RegExp("(" + Ns + ")\\s*(" + Rs + ")(半)?", "gi"))].filter((b) => !b.index || !/[a-z0-9]/i.test(c[b.index - 1]));
    if (!f.length) {
      const b = rn(c);
      b && (m || u) && b.length < 60 && (n.push({ name: b, foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), u = !0);
      continue;
    }
    const h = n.length;
    let $ = !1, p = null, w = !1;
    f.forEach((b, y) => {
      const k = rn(c.slice(y ? f[y - 1].index + f[y - 1][0].length : 0, b.index)), S = rn(c.slice(b.index + b[0].length, f[y + 1]?.index ?? c.length)), R = (y === 0 || $) && !!k, D = R ? k : S, A = b[2].toLowerCase(), M = ba(b[1].toLowerCase()) + (b[3] ? 0.5 : 0);
      if (p && !S && Number.isFinite(M) && (w && A in Bt && (!k || k === p.name) || p.grams === null && k.endsWith(p.name))) {
        Object.assign(p, Os(p.name, M, A)), w = !(A in Bt);
        return;
      }
      if ($ = R, !D || D.length > 80 || /[?？]/.test(D) || Number.isFinite(M) && M <= 0) return;
      const j = D.match(/^(米饭|白米饭)(清炒西兰花|西兰花|红烧排骨|鸡腿|鸡蛋)$/);
      n.push({ name: j ? j[1] : D, foodId: "", ...Number.isFinite(M) ? Os(j ? j[1] : D, M, A) : { grams: null, estimated: !0, basis: `数量“${b[1]}”含义不明确，请核对克数。` } }), j && n.push({ name: j[2], foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), p = n.at(-1), w = !(A in Bt);
    }), n.length > h && (u = !0);
  }
  return n.length > 12 && i.push("最多展示 12 项，请分次确认剩余食物。"), { items: n.slice(0, 12), meal: d, warning: [...new Set(i)].join(" ") };
}
function pc(t, a) {
  const n = ga(t);
  return { rows: n.items.map((d) => {
    const r = a.filter((u) => lt(u.name) === lt(d.name));
    return { ...d, target: r.length === 1 ? r[0].id : "", ambiguous: r.length > 1 };
  }), warning: n.warning };
}
function fc(t, a) {
  const n = Number(a.grams);
  if (!a.name?.trim() || !Number.isFinite(n) || n < 0.1 || n > 5e3)
    throw Error("请先核对食物名称和克数。");
  return {
    ...t && lt(t.name) === lt(a.name) ? t : { id: t?.id || crypto.randomUUID(), name: a.name.trim(), foodId: null, identityDecision: null },
    grams: n,
    userCorrected: !0,
    weightCorrected: !0,
    aiEstimate: null,
    uncertainty: a.estimated ? "按描述换算，请核对可食部重量。" : "按补充说明修改，请核对。"
  };
}
const bc = ["disabled"], gc = { class: "actions" }, hc = ["disabled"], yc = ["disabled"], kc = { role: "status" }, wc = { key: 0 }, $c = { key: 1 }, Cc = { class: "actions" }, Ic = ["onUpdate:modelValue", "aria-label", "disabled"], _c = {
  disabled: "",
  value: ""
}, Ac = ["value"], Sc = ["onUpdate:modelValue", "aria-label", "disabled"], xc = ["disabled", "onClick"], Ec = {
  __name: "PhotoCorrection",
  props: { items: Array },
  emits: ["apply"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(""), r = E({ phase: "idle" }), u = E(null), c = E(""), m = we(), v = K(() => r.value.phase === "idle"), f = va({ host: window, onState: (w) => r.value = w, onTranscript: (w) => {
      m === we() && (d.value = ma(d.value, w).text, h());
    } });
    function h() {
      u.value = pc(d.value, n.items), c.value = "";
    }
    function $(w) {
      if (m !== we() || !v.value || w.applied || !w.target) return;
      const b = n.items.findIndex((y) => y.id === w.target);
      if (b < 0 && w.target !== "new") {
        c.value = "照片项目已更改，请重新比对。";
        return;
      }
      if (b >= 0 && u.value.rows.some((y) => y.applied && y.target === w.target)) {
        c.value = "这项已经修改过，请换一个对应项或重新比对。";
        return;
      }
      if (b < 0 && n.items.length >= 12) {
        c.value = "最多核对 12 项食物。";
        return;
      }
      try {
        const y = fc(n.items[b], w);
        i("apply", b, y), w.applied = !0, c.value = "已更新照片草稿，请在下方核对目录、重量和重复项。";
      } catch (y) {
        c.value = y.message;
      }
    }
    function p() {
      document.hidden && f.cancel();
    }
    return Oe(() => document.addEventListener("visibilitychange", p)), Ee(() => {
      f.dispose(), document.removeEventListener("visibilitychange", p);
    }), (w, b) => (s(), l("details", {
      class: "photo-check",
      onToggle: b[3] || (b[3] = (y) => !y.target.open && g(f).cancel())
    }, [
      b[6] || (b[6] = e("summary", null, "语音或文字纠正照片", -1)),
      b[7] || (b[7] = e("p", null, "说出实际食物和份量，例如“米饭 100 克，鸡蛋 1 个”。停止后录音上传本站识别，未吃的食物请在下方手动删除。", -1)),
      ie(e("textarea", {
        "onUpdate:modelValue": b[0] || (b[0] = (y) => d.value = y),
        "aria-label": "照片补充说明",
        disabled: !v.value,
        maxlength: "1200",
        rows: "2",
        placeholder: "米饭 100 克，鸡蛋 1 个",
        onInput: b[1] || (b[1] = (y) => {
          u.value = null, c.value = "";
        })
      }, null, 40, bc), [
        [ke, d.value]
      ]),
      e("div", gc, [
        e("button", {
          type: "button",
          class: "vb-button vb-button-quiet",
          disabled: r.value.phase === "stopping",
          onClick: b[2] || (b[2] = (y) => v.value ? g(f).start() : g(f).stop())
        }, o(v.value ? "语音补充" : "停止录音"), 9, hc),
        e("button", {
          type: "button",
          class: "vb-button vb-button-primary",
          disabled: !v.value || !d.value.trim(),
          onClick: h
        }, "与照片比对", 8, yc)
      ]),
      e("p", kc, o(r.value.message) + " " + o(c.value), 1),
      u.value ? (s(), l(z, { key: 0 }, [
        u.value.warning ? (s(), l("p", wc, o(u.value.warning), 1)) : C("", !0),
        u.value.rows.length ? C("", !0) : (s(), l("p", $c, "未提取出食物，请补充名称和克数。")),
        (s(!0), l(z, null, G(u.value.rows, (y, k) => (s(), l("div", {
          key: k,
          class: "check-row"
        }, [
          e("strong", null, o(y.name) + " · " + o(y.estimated ? "估算" : "说明中的重量"), 1),
          e("div", Cc, [
            ie(e("select", {
              "onUpdate:modelValue": (S) => y.target = S,
              "aria-label": y.name + "对应照片项",
              disabled: y.applied
            }, [
              e("option", _c, o(y.ambiguous ? "有多个同名项" : "请选择对应项"), 1),
              (s(!0), l(z, null, G(t.items, (S, R) => (s(), l("option", {
                key: S.id,
                value: S.id
              }, "第 " + o(R + 1) + " 项 · " + o(S.name) + " " + o(S.grams || "待核对") + " g", 9, Ac))), 128)),
              b[4] || (b[4] = e("option", { value: "new" }, "补充为新食物", -1))
            ], 8, Ic), [
              [Je, y.target]
            ]),
            e("label", null, [
              ie(e("input", {
                "onUpdate:modelValue": (S) => y.grams = S,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                "aria-label": y.name + "修正克数",
                disabled: y.applied
              }, null, 8, Sc), [
                [ke, y.grams]
              ]),
              b[5] || (b[5] = O(" 克", -1))
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: y.applied || !v.value || !y.target,
              onClick: (S) => $(y)
            }, o(y.applied ? "已应用" : y.target === "new" ? "补录" : "应用修改"), 9, xc)
          ])
        ]))), 128))
      ], 64)) : C("", !0)
    ], 32));
  }
}, Mc = /* @__PURE__ */ Fe(Ec, [["__scopeId", "data-v-a4516386"]]), Uc = { class: "vb-photo-picker" }, Dc = {
  key: 0,
  class: "vb-photo-preview"
}, jc = ["src"], Nc = { class: "vb-photo-actions" }, Rc = ["disabled"], Tc = ["disabled"], Pc = {
  key: 1,
  class: "vb-photo-hint",
  role: "status"
}, Oc = {
  key: 2,
  class: "vb-photo-error",
  role: "alert"
}, Fc = ["src"], zc = {
  __name: "DiaryPhotoPicker",
  props: { modelValue: { type: Object, default: null } },
  emits: ["update:modelValue", "selected"],
  setup(t, { emit: a }) {
    const n = a, i = E(!1), d = E(null), r = E(null), u = E(""), c = E(!1);
    function m(w) {
      return new Promise((b, y) => {
        const k = URL.createObjectURL(w), S = new Image();
        S.onload = () => b({ image: S, url: k }), S.onerror = () => {
          URL.revokeObjectURL(k), y(new Error("这张图片无法预览，请尝试 JPG、PNG 或 WebP 图片。"));
        }, S.src = k;
      });
    }
    function v(w, b) {
      return new Promise((y, k) => w.toBlob((S) => S ? y(S) : k(new Error("图片处理失败，请重新选择。")), "image/jpeg", b));
    }
    function f(w) {
      return new Promise((b, y) => {
        const k = new FileReader();
        k.onload = () => b(k.result), k.onerror = () => y(new Error("图片读取失败，请重新选择。")), k.readAsDataURL(w);
      });
    }
    async function h(w) {
      let b;
      try {
        const y = await createImageBitmap(w);
        b = { image: y, width: y.width, height: y.height, cleanup: () => y.close() };
      } catch {
        const y = await m(w);
        b = { image: y.image, width: y.image.naturalWidth, height: y.image.naturalHeight, cleanup: () => URL.revokeObjectURL(y.url) };
      }
      try {
        const y = Math.min(1, 1200 / Math.max(b.width, b.height)), k = document.createElement("canvas");
        k.width = Math.max(1, Math.round(b.width * y)), k.height = Math.max(1, Math.round(b.height * y));
        const S = k.getContext("2d");
        if (!S) throw new Error("浏览器暂不支持图片预览。");
        S.drawImage(b.image, 0, 0, k.width, k.height);
        let R = await v(k, 0.76);
        if (R.size > 32e4 && (R = await v(k, 0.58)), R.size > 32e4) {
          const D = document.createElement("canvas");
          D.width = Math.round(k.width * 0.75), D.height = Math.round(k.height * 0.75), D.getContext("2d")?.drawImage(k, 0, 0, D.width, D.height), R = await v(D, 0.58);
        }
        return await f(R);
      } finally {
        b.cleanup();
      }
    }
    async function $(w, b) {
      const y = w.target, k = y.files?.[0];
      if (y.value = "", !!k) {
        if (u.value = "", !k.type.startsWith("image/") || k.type === "image/svg+xml") {
          u.value = "请选择 JPG、PNG 或其他常见照片格式。";
          return;
        }
        if (k.size > 12 * 1024 * 1024) {
          u.value = "图片需小于 12 MB，请先选择较小的图片。";
          return;
        }
        c.value = !0;
        try {
          const S = await h(k), R = { name: k.name.slice(0, 100), dataUrl: S, source: b, mime: "image/jpeg" };
          n("update:modelValue", R), n("selected", R);
        } catch (S) {
          u.value = S instanceof Error ? S.message : "无法处理这张图片，请重新选择。";
        } finally {
          c.value = !1;
        }
      }
    }
    function p() {
      u.value = "", n("update:modelValue", null);
    }
    return (w, b) => (s(), l("div", Uc, [
      e("input", {
        ref_key: "cameraInput",
        ref: d,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        capture: "environment",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: b[0] || (b[0] = (y) => $(y, "拍照"))
      }, null, 544),
      e("input", {
        ref_key: "localInput",
        ref: r,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: b[1] || (b[1] = (y) => $(y, "本地图片"))
      }, null, 544),
      t.modelValue ? (s(), l("div", Dc, [
        e("button", {
          type: "button",
          class: "vb-photo-zoom",
          "aria-label": "查看照片大图",
          onClick: b[2] || (b[2] = (y) => i.value = !0)
        }, [
          e("img", {
            src: t.modelValue.dataUrl,
            alt: "本次饮食照片预览"
          }, null, 8, jc)
        ]),
        e("span", null, [
          e("strong", null, o(t.modelValue.name), 1),
          e("small", null, o(t.modelValue.source) + " · 点击图片查看大图", 1)
        ]),
        e("button", {
          type: "button",
          class: "vb-icon-button",
          "aria-label": "移除照片",
          onClick: p
        }, [
          L(H, {
            name: "close",
            size: 15
          })
        ])
      ])) : C("", !0),
      e("div", Nc, [
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: b[3] || (b[3] = (y) => d.value?.click())
        }, [
          L(H, {
            name: "camera",
            size: 17
          }),
          b[6] || (b[6] = O("拍照", -1))
        ], 8, Rc),
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: b[4] || (b[4] = (y) => r.value?.click())
        }, [
          L(H, {
            name: "upload",
            size: 17
          }),
          O(o(t.modelValue ? "更换照片" : "本地选择"), 1)
        ], 8, Tc)
      ]),
      c.value ? (s(), l("p", Pc, "正在准备图片…")) : u.value ? (s(), l("p", Oc, o(u.value), 1)) : C("", !0),
      i.value && t.modelValue ? (s(), fe(Qe, {
        key: 3,
        title: "饮食照片预览",
        wide: "",
        onClose: b[5] || (b[5] = (y) => i.value = !1)
      }, {
        default: Ye(() => [
          e("img", {
            class: "vb-photo-large",
            src: t.modelValue.dataUrl,
            alt: "饮食照片大图"
          }, null, 8, Fc)
        ]),
        _: 1
      })) : C("", !0)
    ]));
  }
}, Sn = "weiheng.trial.local.v1:", ha = 1, vs = { record: "保存一天饮食记录", photo: "使用照片识别", plan: "使用膳食方案", feedback: "提交一条体验反馈" }, ya = { record: 3, photo: 1, plan: 1, feedback: 1 }, Lc = ["匿名参与者编号", "任务编号", "任务说明", "实际参与时间", "设备及网络", "是否独立完成", "结果成功失败中断", "实际用时秒未测留空", "协助情况", "操作体验1至5", "解释清晰度1至5", "问题与建议", "是否同意用于脱敏汇总"], Fs = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10), qc = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().replace("Z", "+08:00"), Vc = (t) => '"' + String(t ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replaceAll('"', '""') + '"';
function ms(t, a) {
  try {
    const n = JSON.parse(t.getItem(Sn + a) || "null");
    return n?.version === ha && typeof n.id == "string" && Array.isArray(n.events) ? n : null;
  } catch {
    return null;
  }
}
function Bc(t, a, { consented: n, independent: i }, d = (/* @__PURE__ */ new Date()).toISOString()) {
  if (n !== !0) throw Error("请先阅读并勾选自愿参与和同意脱敏汇总。");
  if (typeof i != "boolean") throw Error("请选择是否独立完成任务。");
  const r = ms(t, a);
  if (r) return r;
  const u = { version: ha, id: "T-" + crypto.randomUUID(), startedAt: d, independent: i, events: [] };
  return t.setItem(Sn + a, JSON.stringify(u)), u;
}
function Jc(t, a) {
  t.removeItem(Sn + a);
}
function ka(t, a, n, { recordDate: i, feedback: d, now: r = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!Object.hasOwn(vs, n)) return null;
  const u = ms(t, a);
  if (!u) return null;
  const c = u.events.filter((v) => v.kind === n);
  if (n === "record" && (!/^\d{4}-\d{2}-\d{2}$/.test(i || "") || i < Fs(u.startedAt) || i > Fs(r) || c.some((v) => v.recordDate === i)) || n !== "feedback" && c.length >= ya[n]) return u;
  const m = n === "feedback" ? String(d ?? "").trim().slice(0, 300) : "";
  if (n === "feedback" && !m) throw Error("请填写实际体验反馈。");
  return n === "feedback" && (u.events = u.events.filter((v) => v.kind !== n)), u.events.push({ kind: n, at: r, ...n === "record" ? { recordDate: i } : {}, ...m ? { feedback: m } : {} }), t.setItem(Sn + a, JSON.stringify(u)), u;
}
function wn(t, a, n) {
  if (!(typeof window > "u"))
    try {
      ka(window.localStorage, t, a, n);
    } catch {
    }
}
function wa(t) {
  return Object.entries(vs).map(([a, n]) => ({ kind: a, label: n, total: ya[a], done: t?.events.filter((i) => i.kind === a).length || 0 }));
}
function Gc(t) {
  if (!t || !wa(t).every((n) => n.done >= n.total)) throw Error("请完成任务清单后再导出。");
  const a = t.events.map((n) => [
    t.id,
    n.kind === "record" ? "record-" + n.recordDate : n.kind,
    vs[n.kind],
    qc(n.at),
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
  return "\uFEFF" + [Lc, ...a].map((n) => n.map(Vc).join(",")).join(`\r
`) + `\r
`;
}
const Hc = { class: "vb-glass vb-photo-card" }, Wc = { class: "vb-aside-heading" }, Kc = { class: "vb-photo-badge" }, Yc = { class: "vb-photo-disclosure" }, Xc = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Qc = {
  key: 1,
  class: "vb-ai-progress",
  role: "status"
}, Zc = {
  key: 2,
  class: "vb-recognition-failed"
}, ev = {
  class: "vb-feature-error",
  role: "alert"
}, tv = ["disabled"], nv = ["disabled"], sv = {
  key: 4,
  class: "vb-recognition-results"
}, av = {
  key: 0,
  class: "vb-recognition-meta"
}, ov = { key: 0 }, lv = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, iv = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, rv = { class: "vb-recognized-list" }, uv = ["aria-label", "onClick"], dv = {
  key: 0,
  class: "vb-recognition-matches"
}, cv = ["onClick"], vv = {
  key: 1,
  class: "vb-photo-choose"
}, mv = ["value", "onInput"], pv = { class: "vb-recognition-matches" }, fv = ["onClick"], bv = ["onClick"], gv = { class: "vb-recognition-name" }, hv = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], yv = { class: "vb-recognition-weight" }, kv = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], wv = { key: 2 }, $v = { key: 3 }, Cv = {
  key: 4,
  class: "vb-data-note"
}, Iv = {
  key: 4,
  class: "vb-data-note"
}, _v = { class: "vb-recognition-actions" }, Av = ["disabled"], Sv = ["disabled"], xv = {
  __name: "PhotoRecognitionPanel",
  props: { draft: Object, legacyPhoto: Object, confirming: Boolean },
  emits: ["confirm"],
  setup(t, { emit: a }) {
    function n(F, U) {
      const I = p.value;
      !I || I.confirmed || i.confirming || I.estimationStatus === "pending" || (F < 0 ? I.items.push(U) : I.items.splice(F, 1, U), U.foodId || ne(U));
    }
    const i = t, d = a, { state: r } = In(), u = E(null), c = E(""), m = /* @__PURE__ */ new Map(), v = E(0), f = () => {
      u.value || v.value++;
    }, h = E(Date.now());
    let $;
    Oe(() => {
      window.addEventListener("weiheng-media-synced", f), $ = setInterval(() => {
        h.value = Date.now();
      }, 1e4);
    }), Bs(() => {
      window.removeEventListener("weiheng-media-synced", f), clearInterval($);
    });
    const p = K(() => i.draft.recognition), w = K(() => Te.value && u.value && h.value - Date.parse(p.value?.startedAt || "") >= 12e4), b = K(() => {
      const F = p.value?.generatedAt;
      if (!F) return "";
      const U = new Date(F);
      return Number.isNaN(U.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(U);
    }), y = K(() => !i.confirming && p.value?.estimationStatus !== "pending" && !p.value?.confirmed && Xn(p.value?.items)), k = E({}), S = E({}), R = (F) => !!S.value[F.id], D = (F) => k.value[F.id] ?? F.name ?? "";
    function A(F, U) {
      k.value[F.id] = U;
    }
    function M(F) {
      const U = (F.candidates || []).map((I) => de[I.foodId]).filter(Boolean);
      return k.value[F.id] === void 0 && U.length ? U : Cn(D(F), 5);
    }
    pe(() => [i.draft.date, i.draft.photoId, v.value], async ([F, U], I, ae) => {
      let Y = !1;
      ae(() => {
        Y = !0;
      }), c.value = "", U !== I?.[1] && (u.value = null, k.value = {}, S.value = {});
      try {
        if (U) {
          const be = await co("photos", U);
          if (Y || i.draft.date !== F || i.draft.photoId !== U) return;
          u.value = be || null, be?.dataUrl && !i.draft.recognition ? ee(be) : be?.dataUrl && i.draft.recognition?.status === "complete" && !i.draft.recognition.confirmed && !["complete", "failed"].includes(i.draft.recognition.estimationStatus) && W(), !Te.value && i.draft.recognition?.status === "pending" && i.draft.recognition.photoId === U && (be?.dataUrl ? ee(be, { resume: !0 }) : i.draft.recognition = { ...i.draft.recognition, status: "failed", error: "照片文件已不可用，请重新选择照片。" });
        } else if (i.legacyPhoto?.dataUrl && !Array.isArray(i.draft.savedEntries)) {
          const be = { ...i.legacyPhoto, id: crypto.randomUUID(), date: F };
          await Gn("photos", be), !Y && i.draft.date === F && (i.draft.photoId = be.id, u.value = be);
        }
      } catch (be) {
        Y || (c.value = be.message, u.value = i.legacyPhoto || null);
      }
    }, { immediate: !0 });
    function j(F) {
      u.value = F, F || q();
    }
    async function q() {
      const F = i.draft.photoId;
      if (i.draft.photoId = null, i.draft.recognition = null, F && !r.records.some((U) => U.photoId === F) && !Object.values(r.drafts).some((U) => U.photoId === F)) try {
        await vo("photos", F);
      } catch (U) {
        c.value = U.message;
      }
    }
    async function re(F) {
      const U = i.draft.date, I = crypto.randomUUID();
      c.value = "";
      try {
        const ae = { ...F, id: I, date: U, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (await Gn("photos", ae), i.draft.date !== U) return;
        u.value = ae, i.draft.photoId = I, i.draft.recognition = null, await ee(ae);
      } catch (ae) {
        c.value = ae.message;
      }
    }
    async function he(F, U) {
      try {
        return await kt("recognize", { image: F, requestId: U, includeNutrition: !0 });
      } catch (I) {
        if (["CREDITS_EXHAUSTED", "NOT_CONFIGURED", "INVALID_CONFIG", "INVALID_IMAGE", "AUTH_FAILED", "INSUFFICIENT_BALANCE", "RATE_LIMITED", "MODEL_REQUEST"].includes(I?.code) || I?.message?.includes("超时")) throw I;
        return await new Promise((ae) => setTimeout(ae, 700)), kt("recognize", { image: F, requestId: U, includeNutrition: !0 });
      }
    }
    async function ee(F = u.value, { resume: U = !1 } = {}) {
      if (We("photo") || !F?.dataUrl) return;
      const I = we(), ae = i.draft, Y = ae.photoId, be = ae.recognition?.status === "pending" && ae.recognition.photoId === Y ? ae.recognition : null;
      if (be && !U) return;
      const Ue = U && be?.requestId ? be.requestId : crypto.randomUUID();
      !U || !be ? ae.recognition = { requestId: Ue, photoId: Y, status: "pending", startedAt: (/* @__PURE__ */ new Date()).toISOString(), items: [], error: "", confirmed: !1 } : Te.value && (ae.recognition = { ...be, startedAt: (/* @__PURE__ */ new Date()).toISOString() });
      try {
        const Ae = Y || Ue;
        let Ce = m.get(Ae);
        Ce || (Ce = he(F.dataUrl, Ae), m.set(Ae, Ce), Ce.finally(() => {
          m.get(Ae) === Ce && m.delete(Ae);
        }).catch(() => {
        }));
        const ce = await Ce, Ne = r.drafts[ae.date];
        if (!Ne || Ne.photoId !== Y || Ne.recognition?.requestId !== Ue || Ne.recognition.status !== "pending") return;
        Ne.recognition = { ...ce, requestId: Ue, photoId: Y, status: "complete", error: "", confirmed: !1 }, I === we() && ce.items?.length && (wn(I, "photo"), await W());
      } catch (Ae) {
        const Ce = r.drafts[ae.date];
        Ce && Ce.photoId === Y && Ce.recognition?.requestId === Ue && Ce.recognition.status === "pending" && (Ce.recognition = { ...Ce.recognition, status: "failed", error: Ae.message });
      }
    }
    async function W() {
      const F = we(), U = i.draft, I = U.recognition;
      if (!I || I.status !== "complete" || I.confirmed || !Xn(I.items)) return;
      const ae = JSON.stringify(I.items.map(kn)), Y = JSON.stringify([F, U.photoId, I.requestId, ae]), be = () => F === we() && U === r.drafts[U.date] && U.recognition === I && JSON.stringify(I.items.map(kn)) === ae;
      I.estimationStatus = "pending", I.estimationError = "";
      try {
        if (await it(I.items.map((ce) => ce.reviewReason === "state_mismatch" ? null : ce.foodId)), !be()) return;
        const Ue = cs(I.items);
        if (!Ue.length) {
          I.estimationStatus = "complete";
          return;
        }
        let Ae = ln.get(Y);
        Ae || (Ae = kt("photo-food-estimate", { items: Ue.map(({ entry: ce }) => ({ name: ce.name, grams: Number(ce.grams) })) }), ln.set(Y, Ae), Ae.finally(() => {
          ln.get(Y) === Ae && ln.delete(Y);
        }).catch(() => {
        }));
        const Ce = await Ae;
        be() && (I.items = fa(I.items, Ue, Ce), I.estimationStatus = "complete");
      } catch (Ue) {
        be() && (I.estimationStatus = "failed", I.estimationError = Ue.message);
      } finally {
        I.estimationStatus === "pending" && (I.estimationStatus = "idle");
      }
    }
    function ne(F) {
      S.value[F.id] = !0, F.identityDecision = null, F.aiEstimate = null;
    }
    function me(F) {
      F.foodId = null, F.aiEstimate = null, F.identityDecision = null, F.userCorrected = !0;
    }
    function Ie(F, U) {
      F.foodId = U.key, F.name = U.name, F.aiEstimate = null, F.userCorrected = !0, F.identityDecision = "selected", delete S.value[F.id];
    }
    function se(F) {
      const U = D(F).trim();
      U && (F.name = U, F.foodId = null, F.aiEstimate = null, F.userCorrected = !0, F.identityDecision = "manual", delete S.value[F.id]);
    }
    function Ve(F) {
      F.weightCorrected = !0, F.aiEstimate = null;
    }
    function oe(F) {
      const U = de[F.foodId], I = Number(F.grams);
      if (!U || !Number.isFinite(I) || I <= 0) return "";
      const ae = Wa(U, I), Y = ae.energy;
      return typeof Y == "number" ? `目录实测样本换算：${Y.toLocaleString("zh-CN", { maximumFractionDigits: 2 })} kcal` : "目录热量未知";
    }
    function V() {
      i.draft.recognition = { ...i.draft.recognition, status: "complete", recognitionId: i.draft.recognition?.recognitionId || crypto.randomUUID(), items: i.draft.recognition?.items || [], confirmed: !1, error: "", note: i.draft.recognition?.note || "手动补充，请核对名称与份量。" }, i.draft.recognition.items.push({ id: crypto.randomUUID(), name: "", foodId: null, grams: null, uncertainty: "手动补充，请填写实际可食部重量。" });
    }
    function J(F = !0) {
      if (!y.value) return;
      const U = uc(p.value.items);
      U && (p.value.items = U, d("confirm", { estimateMissing: F, batchId: p.value.recognitionId, items: U.map((I) => ({ ...I, estimated: !0, source: "photo" })) }));
    }
    function $e(F) {
      const U = F.aiEstimate?.values;
      if (!U) return "";
      const I = (ae) => Number(U[ae]?.value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
      return `AI 估算本份：${I("energy")} kcal · 蛋白质 ${I("protein")} g · 碳水 ${I("carbs")} g · 脂肪 ${I("fat")} g`;
    }
    return (F, U) => (s(), l("section", Hc, [
      e("div", Wc, [
        U[5] || (U[5] = e("div", null, [
          e("h2", null, "这一餐的照片"),
          e("p", null, "拍一餐，核对后再记入。")
        ], -1)),
        e("span", Kc, [
          L(H, {
            name: "camera",
            size: 16
          })
        ])
      ]),
      e("p", Yc, "选择照片后自动识别食物、估算重量，并补估缺失营养。压缩照片会经后端发送给维衡 AI。" + o(g(Te) ? "最新一张饮食照片与草稿识别结果按账号同步。" : "照片与识别结果保存在当前浏览器。"), 1),
      L(ds, { kind: "photo" }),
      U[14] || (U[14] = e("small", { class: "vb-data-note" }, "一次识别包含食物、重量、营养补估及保存后的首次 AI 营养报告，只计费一次；报告失败可重试，不重复扣分。游客免费次数按当前浏览器累计。", -1)),
      L(zc, {
        "model-value": u.value,
        "onUpdate:modelValue": j,
        onSelected: re
      }, null, 8, ["model-value"]),
      c.value ? (s(), l("p", Xc, o(c.value), 1)) : C("", !0),
      p.value?.status === "pending" ? (s(), l("div", Qc, [
        U[8] || (U[8] = e("span", { class: "vb-loading-ring" }, null, -1)),
        e("div", null, [
          U[6] || (U[6] = e("strong", null, "正在识别这一餐…", -1)),
          U[7] || (U[7] = e("small", null, "识别食物与份量，结果需要你核对。", -1)),
          w.value ? (s(), l("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            onClick: U[0] || (U[0] = (I) => ee(u.value, { resume: !0 }))
          }, "等待过久，重新识别")) : C("", !0)
        ])
      ])) : C("", !0),
      p.value?.status === "failed" ? (s(), l("div", Zc, [
        e("p", ev, o(p.value.error), 1),
        e("div", null, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: U[1] || (U[1] = (I) => ee()),
            disabled: g(We)("photo")
          }, "重新识别", 8, tv),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: V
          }, "手动录入")
        ])
      ])) : C("", !0),
      u.value && !p.value ? (s(), l("button", {
        key: 3,
        type: "button",
        class: "vb-button vb-button-quiet",
        onClick: U[2] || (U[2] = (I) => ee()),
        disabled: g(We)("photo")
      }, "开始 AI 识别", 8, nv)) : C("", !0),
      p.value?.status === "complete" ? (s(), l("div", sv, [
        U[13] || (U[13] = e("p", { class: "vb-data-note" }, "食物与重量由 AI 估算，可直接修改，核对后确认加入。照片估重仅供参考。", -1)),
        p.value.model ? (s(), l("small", av, [
          O("由 " + o(g(xt)(p.value.model)) + " 识别", 1),
          b.value ? (s(), l("span", ov, " · " + o(b.value), 1)) : C("", !0)
        ])) : C("", !0),
        p.value.estimationStatus === "pending" ? (s(), l("p", lv, "正在自动补估缺失营养…")) : C("", !0),
        p.value.estimationStatus === "failed" ? (s(), l("p", iv, [
          O("补估未完成：" + o(p.value.estimationError), 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: W
          }, "重试补估")
        ])) : C("", !0),
        !p.value.confirmed && !t.confirming && p.value.estimationStatus !== "pending" ? (s(), fe(Mc, {
          key: p.value.requestId || t.draft.photoId,
          items: p.value.items,
          onApply: n
        }, null, 8, ["items"])) : C("", !0),
        e("div", rv, [
          (s(!0), l(z, null, G(p.value.items, (I, ae) => (s(), l("div", {
            key: I.id,
            class: "vb-recognized-item"
          }, [
            e("div", null, [
              e("strong", null, o(I.name || "待填写食物"), 1),
              !p.value.confirmed && !t.confirming ? (s(), l("button", {
                key: 0,
                type: "button",
                class: "vb-icon-button",
                "aria-label": "删除识别项" + (ae + 1),
                onClick: (Y) => p.value.items.splice(ae, 1)
              }, [
                L(H, {
                  name: "close",
                  size: 14
                })
              ], 8, uv)) : C("", !0)
            ]),
            !p.value.confirmed && !t.confirming ? (s(), l("div", dv, [
              R(I) ? C("", !0) : (s(), l("button", {
                key: 0,
                type: "button",
                onClick: (Y) => ne(I)
              }, "不对？改选食物", 8, cv))
            ])) : C("", !0),
            !p.value.confirmed && !t.confirming && R(I) ? (s(), l("div", vv, [
              e("label", null, [
                U[9] || (U[9] = O("搜索实际食物", -1)),
                e("input", {
                  value: D(I),
                  maxlength: "100",
                  placeholder: "搜索食物名称",
                  onInput: (Y) => A(I, Y.target.value)
                }, null, 40, mv)
              ]),
              e("div", pv, [
                (s(!0), l(z, null, G(M(I), (Y) => (s(), l("button", {
                  key: Y.key,
                  type: "button",
                  onClick: (be) => Ie(I, Y)
                }, o(Y.name), 9, fv))), 128)),
                D(I).trim() ? (s(), l("button", {
                  key: 0,
                  type: "button",
                  onClick: (Y) => se(I)
                }, "使用此名称，不绑定目录", 8, bv)) : C("", !0)
              ])
            ])) : C("", !0),
            e("label", gv, [
              U[10] || (U[10] = O("食物名称", -1)),
              ie(e("input", {
                "onUpdate:modelValue": (Y) => I.name = Y,
                maxlength: "100",
                disabled: p.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ae + 1) + "名称",
                onInput: (Y) => me(I)
              }, null, 40, hv), [
                [ke, I.name]
              ])
            ]),
            e("label", yv, [
              U[11] || (U[11] = O("可食部", -1)),
              ie(e("input", {
                "onUpdate:modelValue": (Y) => I.grams = Y,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                disabled: p.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ae + 1) + "克数",
                placeholder: "核对克数",
                onInput: (Y) => Ve(I)
              }, null, 40, kv), [
                [ke, I.grams]
              ]),
              U[12] || (U[12] = O("克", -1))
            ]),
            p.value.confirmed && I.foodId ? (s(), l("small", wv, o(g(de)[I.foodId]?.source ? "目录实测 · " + oe(I) : "目录缺失营养值"), 1)) : p.value.confirmed ? (s(), l("small", $v, o(I.aiEstimate ? "AI 估算补缺 · " + $e(I) : "未匹配目录；可保留未知或使用 AI 补估"), 1)) : C("", !0),
            p.value.confirmed ? C("", !0) : (s(), l("small", Cv, o(I.uncertainty || "AI 估重，请按实际份量核对。"), 1))
          ]))), 128))
        ]),
        p.value.items.length ? C("", !0) : (s(), l("p", Iv, "没有识别到可靠的食物项目。可更换照片、重试或手动添加。")),
        e("div", _v, [
          !p.value.confirmed && !t.confirming ? (s(), l("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            disabled: g(We)("photo"),
            onClick: U[3] || (U[3] = (I) => ee())
          }, "重新识别食物与重量", 8, Av)) : C("", !0),
          !p.value.confirmed && !t.confirming ? (s(), l("button", {
            key: 1,
            type: "button",
            class: "vb-text-button",
            onClick: V
          }, "＋补充遗漏食物")) : C("", !0),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !y.value,
            onClick: U[4] || (U[4] = (I) => J())
          }, o(p.value.confirmed ? "已加入本次选择" : p.value.estimationStatus === "pending" ? "正在补估…" : t.confirming ? "正在加入…" : "确认并加入记录"), 9, Sv)
        ])
      ])) : C("", !0)
    ]));
  }
}, Ev = /* @__PURE__ */ Fe(xv, [["__scopeId", "data-v-a0b5f606"]]), Mv = { class: "vb-diary-page" }, Uv = { class: "vb-page-title" }, Dv = { class: "vb-date-input" }, jv = ["max"], Nv = {
  key: 0,
  class: "vb-diary-grid"
}, Rv = {
  class: "vb-diary-aside",
  "aria-label": "记录摘要和最近记录"
}, Tv = ["disabled"], Pv = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Ov = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"], Fv = { class: "vb-section-heading" }, zv = { class: "vb-pill" }, Lv = {
  key: 0,
  class: "vb-selected-list"
}, qv = {
  key: 1,
  class: "vb-muted-empty"
}, Vv = { class: "vb-section-heading" }, Bv = {
  key: 0,
  class: "vb-history-list"
}, Jv = ["aria-label", "onClick"], Gv = ["onClick"], Hv = ["aria-label", "onClick"], Wv = {
  key: 1,
  class: "vb-muted-empty"
}, Kv = { class: "vb-section-heading" }, Yv = { class: "vb-diary-search-row" }, Xv = { class: "vb-search-field" }, Qv = { class: "vb-meal-select" }, Zv = ["value"], em = {
  key: 0,
  class: "vb-search-results"
}, tm = ["onClick"], nm = {
  key: 0,
  class: "vb-search-empty"
}, sm = { class: "vb-diary-entry-heading" }, am = {
  key: 1,
  class: "vb-diary-entries"
}, om = { class: "vb-diary-entry-title" }, lm = ["onClick"], im = ["value", "onInput", "aria-label"], rm = ["aria-label", "onClick"], um = { class: "vb-data-note" }, dm = {
  key: 0,
  class: "vb-pill"
}, cm = { class: "vb-entry-controls" }, vm = ["onUpdate:modelValue", "aria-label"], mm = { class: "vb-entry-meal" }, pm = ["onUpdate:modelValue"], fm = ["value"], bm = {
  key: 0,
  class: "vb-inline-warning"
}, gm = ["onClick"], hm = {
  key: 2,
  class: "vb-muted-empty"
}, ym = ["onToggle"], km = { key: 0 }, wm = ["onClick"], $m = ["onClick"], Cm = { class: "vb-field vb-notes-field" }, Im = { class: "vb-intake-more" }, _m = { key: 0 }, Am = {
  __name: "DiaryPage",
  props: { records: Array, reports: { type: Array, default: () => [] }, profile: Object, nutrition: Object, initialDate: String, saving: Boolean },
  emits: ["save", "remove", "analysis", "browse", "detail"],
  setup(t, { emit: a }) {
    const n = t, i = Zn("pushUndo", () => {
    }), d = a, { state: r, ensureDraft: u, addToDraft: c } = In(), { isStale: m } = rs(), v = Rt({}), f = Rt({});
    function h(F = /* @__PURE__ */ new Date()) {
      const U = F.getHours() * 60 + F.getMinutes();
      return U >= 300 && U < 600 ? "breakfast" : U >= 600 && U <= 840 ? "lunch" : U >= 960 && U <= 1260 ? "dinner" : "snack";
    }
    const $ = E(n.initialDate || Me()), p = E(""), w = E(h()), b = E("selected"), y = E(null), k = E(""), { navRoot: S, highlight: R, liquidReady: D } = Ka(b, { media: "(min-width:0px)", selector: "button.selected", axis: "x" });
    pe(() => n.initialDate, (F) => {
      F && ($.value = F);
    }), pe($, (F) => {
      u(F), k.value = "", p.value = "";
    }, { immediate: !0 });
    const A = K(() => r.drafts[$.value]), M = K(() => Rn(A.value?.entries)), j = K(() => Cn(p.value, 8)), q = K(() => n.records.find((F) => F.date === $.value)), re = K(() => M.value.length > 0 || !!(q.value && !Array.isArray(A.value?.savedEntries))), he = (F) => n.reports.find((U) => U.date === F), ee = /* @__PURE__ */ new Set(), W = E(!1);
    async function ne(F) {
      const U = $.value, I = we(), ae = w.value, Y = U + ":" + F.key;
      if (!ee.has(Y)) {
        ee.add(Y);
        try {
          if (await it(F.key), $.value !== U || we() !== I) return;
          c({ date: U, foodId: F.key, grams: F.grams || 100, meal: ae }), p.value = "", b.value = "selected";
        } catch (be) {
          k.value = be.message;
        } finally {
          ee.delete(Y);
        }
      }
    }
    function me() {
      A.value.entries.push({ id: crypto.randomUUID(), foodId: null, name: p.value.trim(), grams: 100, meal: w.value, group: "unclassified", source: "manual", referenceConfirmed: !0 }), p.value = "";
    }
    function Ie(F) {
      const U = A.value, [I] = U.entries.splice(F, 1);
      I && i({ label: "移除草稿食物", restore: () => U.entries.splice(F, 0, I) });
    }
    function se(F, U) {
      const I = U.target.value;
      I.trim() !== F.name.trim() && delete F.nutritionSnapshot, F.name = I;
    }
    async function Ve({ batchId: F, estimateMissing: U = !1 }) {
      const I = $.value, ae = we(), Y = A.value, be = Y.photoId, Ue = Y.recognition?.requestId;
      if (W.value || Y.appliedBatches.includes(F)) return;
      const Ae = Y.recognition;
      if (Ae?.status !== "complete" || Ae.recognitionId !== F || !dc(Ae.items)) {
        k.value = "请先逐项确认食物身份和克数。";
        return;
      }
      const Ce = Ae.items.map((ce) => ({ ...ce }));
      W.value = !0, k.value = "";
      try {
        await it(Ce.map((T) => T.foodId));
        let ce = Ce, Ne = Rn(Yn(ce).map((T) => ({ ...T, id: crypto.randomUUID(), meal: w.value, source: "photo", estimated: !0 })));
        if (Ne.length !== Ce.length) throw new Error("请核对每项食物名称与克数。");
        const Z = cs(ce);
        let P = [];
        if (Z.length && U) {
          const T = await kt("photo-food-estimate", { items: Z.map(({ entry: te }) => ({ name: te.name, grams: te.grams })) });
          if (!Array.isArray(T.estimates) || T.estimates.length !== Z.length) throw new Error("AI 估算结果不完整，请重试。");
          ce = fa(ce, Z, T), P = ce.flatMap((te) => te.aiEstimate ? [te.aiEstimate] : []), Ne = Rn(Yn(ce).map((te, ye) => ({ ...te, id: Ne[ye].id, meal: w.value, source: "photo", estimated: !0 })));
        }
        if ($.value !== I || we() !== ae || A.value !== Y || Y.photoId !== be || Y.recognition?.requestId !== Ue || Y.appliedBatches.includes(F)) return;
        for (const T of P) Y.recognition.items[Number(T.entryId)].aiEstimate = T;
        Y.entries.push(...Ne), Y.appliedBatches.push(F), Y.recognition.confirmed = !0, b.value = "selected", Ae.photoReportId && (Y.photoReportIds = [.../* @__PURE__ */ new Set([...Y.photoReportIds || [], Ae.photoReportId])].slice(-16));
      } catch (ce) {
        k.value = `未收录食物的 AI 营养估算失败：${ce.message}。请核对食物后重试，尚未加入记录。`;
      } finally {
        W.value = !1;
      }
    }
    function oe() {
      if (n.saving || !re.value) return;
      if (k.value = "", M.value.length !== A.value.entries.length) {
        k.value = "请填写每项食物名称，并将克数设为 0.1–5000 克；不需要的项目可删除。";
        return;
      }
      const F = JSON.parse(JSON.stringify(A.value));
      Array.isArray(F.savedEntries) && (F.entries = [...F.savedEntries, ...F.entries], delete F.savedEntries), d("save", F);
    }
    function V(F) {
      b.value = F, matchMedia("(max-width:950px)").matches && Le(() => y.value?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
    function J(F) {
      const U = ["ArrowRight", "ArrowDown", "End"].includes(F.key) ? "history" : ["ArrowLeft", "ArrowUp", "Home"].includes(F.key) ? "selected" : null;
      U && (F.preventDefault(), V(U), Le(() => document.getElementById("vb-tab-" + U)?.focus()));
    }
    function $e(F) {
      const U = he(F.date);
      return U ? U.status === "complete" && m(U, F, n.profile) ? "报告需更新" : U.status === "pending" ? "分析中" : U.status === "complete" ? "查看 AI 报告" : "重试 AI 分析" : "生成 AI 报告";
    }
    return (F, U) => (s(), l("div", Mv, [
      e("div", Uv, [
        U[8] || (U[8] = e("div", null, [
          e("h1", null, "饮食记录"),
          e("p", null, "填写可食部克数，核对食物，再保存这一天。")
        ], -1)),
        e("label", Dv, [
          L(H, {
            name: "calendar",
            size: 18
          }),
          ie(e("input", {
            "onUpdate:modelValue": U[0] || (U[0] = (I) => $.value = I),
            type: "date",
            max: g(Me)(),
            "aria-label": "饮食记录日期"
          }, null, 8, jv), [
            [ke, $.value]
          ])
        ])
      ]),
      A.value ? (s(), l("div", Nv, [
        e("aside", Rv, [
          (s(), fe(Ev, {
            key: $.value,
            draft: A.value,
            "legacy-photo": q.value?.photo,
            confirming: W.value,
            onConfirm: Ve
          }, null, 8, ["draft", "legacy-photo", "confirming"])),
          e("div", {
            class: Se(["vb-diary-actions", { "has-analysis": q.value }])
          }, [
            e("button", {
              type: "submit",
              form: "vb-diary-form",
              class: "vb-button vb-button-primary vb-save-record",
              disabled: t.saving || !re.value
            }, [
              O(o(t.saving ? "正在保存…" : "保存记录"), 1),
              L(H, {
                name: "arrow",
                size: 17
              })
            ], 8, Tv),
            q.value ? (s(), l("button", {
              key: 0,
              type: "button",
              class: "vb-button vb-button-soft",
              onClick: U[1] || (U[1] = (I) => F.$emit("analysis", $.value))
            }, o($e(q.value)), 1)) : C("", !0),
            k.value ? (s(), l("p", Pv, o(k.value), 1)) : C("", !0)
          ], 2),
          e("div", {
            ref_key: "summaryTabs",
            ref: S,
            class: Se(["vb-diary-tabs", { "has-liquid-highlight": g(D) }]),
            role: "tablist",
            "aria-label": "饮食记录摘要",
            onKeydown: J
          }, [
            e("span", {
              ref_key: "summaryLens",
              ref: R,
              class: "vb-segment-liquid",
              "aria-hidden": "true"
            }, null, 512),
            (s(!0), l(z, null, G([["selected", "本次选择", M.value.length], ["history", "最近记录", t.records.length]], ([I, ae, Y]) => (s(), l("button", {
              id: "vb-tab-" + I,
              key: I,
              type: "button",
              role: "tab",
              "aria-selected": b.value === I,
              "aria-controls": "vb-panel-" + I,
              tabindex: b.value === I ? 0 : -1,
              class: Se({ selected: b.value === I }),
              onClick: (be) => V(I)
            }, [
              O(o(ae), 1),
              e("span", null, o(Y), 1)
            ], 10, Ov))), 128))
          ], 34),
          b.value === "selected" ? (s(), l("section", {
            key: 0,
            id: "vb-panel-selected",
            ref_key: "asidePanel",
            ref: y,
            class: "vb-glass vb-aside-panel vb-selected-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-selected",
            tabindex: "0"
          }, [
            e("div", Fv, [
              e("div", null, [
                U[9] || (U[9] = e("h2", null, "本次选择", -1)),
                e("p", null, o($.value), 1)
              ]),
              e("span", zv, o(M.value.length) + " 项", 1)
            ]),
            L(os, {
              entries: M.value,
              compact: ""
            }, null, 8, ["entries"]),
            M.value.length ? (s(), l("div", Lv, [
              (s(!0), l(z, null, G(M.value, (I) => (s(), l("div", {
                key: I.id
              }, [
                e("span", null, [
                  O(o(I.name), 1),
                  e("small", null, o(g(qt).find(([ae]) => ae === I.meal)?.[1]) + o(I.estimated ? " · 估重" : ""), 1)
                ]),
                e("strong", null, [
                  O(o(I.grams), 1),
                  U[10] || (U[10] = e("small", null, " g", -1))
                ])
              ]))), 128))
            ])) : (s(), l("p", qv, "选择食物后，会在这里汇总。"))
          ], 512)) : (s(), l("section", {
            key: 1,
            id: "vb-panel-history",
            ref_key: "asidePanel",
            ref: y,
            class: "vb-glass vb-aside-panel vb-history-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-history",
            tabindex: "0"
          }, [
            e("div", Vv, [
              U[11] || (U[11] = e("div", null, [
                e("h2", null, "最近记录"),
                e("p", null, "打开记录或查看历史分析")
              ], -1)),
              L(H, {
                name: "calendar",
                size: 18
              })
            ]),
            t.records.length ? (s(), l("div", Bv, [
              (s(!0), l(z, null, G(t.records.slice(0, 12), (I) => (s(), l("div", {
                key: I.date,
                class: "vb-history-item vb-history-with-ai"
              }, [
                e("button", {
                  type: "button",
                  "aria-label": `打开 ${I.date} 的饮食记录`,
                  onClick: (ae) => $.value = I.date
                }, [
                  U[12] || (U[12] = e("span", { class: "vb-status-dot" }, null, -1)),
                  e("span", null, [
                    e("strong", null, o(I.date), 1),
                    e("small", null, o(Object.values(I.foods || {}).filter((ae) => Number(ae) > 0).length) + " 类食物", 1)
                  ])
                ], 8, Jv),
                e("button", {
                  type: "button",
                  class: "vb-history-analysis",
                  onClick: (ae) => F.$emit("analysis", I.date)
                }, o($e(I)), 9, Gv),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "删除" + I.date + "的记录",
                  onClick: (ae) => F.$emit("remove", I.date)
                }, [
                  L(H, {
                    name: "close",
                    size: 14
                  })
                ], 8, Hv)
              ]))), 128))
            ])) : (s(), l("p", Wv, "你的第一天记录，从今天开始。"))
          ], 512))
        ]),
        e("form", {
          id: "vb-diary-form",
          class: "vb-glass vb-diary-form",
          onSubmit: Pe(oe, ["prevent"])
        }, [
          e("div", Kv, [
            U[13] || (U[13] = e("div", null, [
              e("h2", null, "这一天，吃了什么？"),
              e("p", null, "条目会保留在本地草稿，保存后进入最近记录。")
            ], -1)),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: U[2] || (U[2] = (I) => F.$emit("browse"))
            }, "食物浏览 →")
          ]),
          e("div", Yv, [
            e("label", Xv, [
              L(H, {
                name: "search",
                size: 18
              }),
              ie(e("input", {
                "onUpdate:modelValue": U[3] || (U[3] = (I) => p.value = I),
                type: "search",
                "aria-label": "搜索记录食物",
                placeholder: "搜索同一食物库，如香蕉、西红柿",
                onKeydown: U[4] || (U[4] = wt(Pe((I) => j.value[0] && ne(j.value[0]), ["prevent"]), ["enter"]))
              }, null, 544), [
                [ke, p.value]
              ])
            ]),
            e("label", Qv, [
              U[14] || (U[14] = e("span", null, "添加到", -1)),
              ie(e("select", {
                "onUpdate:modelValue": U[5] || (U[5] = (I) => w.value = I),
                "aria-label": "添加食物的餐次"
              }, [
                (s(!0), l(z, null, G(g(qt), ([I, ae]) => (s(), l("option", {
                  key: I,
                  value: I
                }, o(ae), 9, Zv))), 128))
              ], 512), [
                [Je, w.value]
              ])
            ])
          ]),
          p.value.trim() ? (s(), l("div", em, [
            (s(!0), l(z, null, G(j.value, (I) => (s(), l("button", {
              key: I.key,
              type: "button",
              class: "vb-search-result",
              onClick: (ae) => ne(I)
            }, [
              e("span", null, [
                e("strong", null, o(I.name), 1),
                e("small", null, o(I.state) + " · " + o(I.source ? "数据库样本" : "暂无成分数据"), 1)
              ]),
              L(H, {
                name: "plus",
                size: 17
              })
            ], 8, tm))), 128)),
            j.value.length ? C("", !0) : (s(), l("p", nm, "没有匹配项，可以手动录入；缺失营养数据不会当作 0。")),
            e("button", {
              class: "vb-add-custom-button",
              type: "button",
              onClick: me
            }, [
              O("手动添加“" + o(p.value) + "”", 1),
              L(H, {
                name: "plus",
                size: 16
              })
            ])
          ])) : C("", !0),
          e("div", sm, [
            e("h3", null, [
              U[15] || (U[15] = O("已选食物 ", -1)),
              e("small", null, o(A.value.entries.length) + " 项", 1)
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: me
            }, "＋手动添加")
          ]),
          A.value.entries.length ? (s(), l("div", am, [
            (s(!0), l(z, null, G(A.value.entries, (I, ae) => (s(), l("article", {
              key: I.id,
              class: "vb-diary-entry"
            }, [
              e("div", om, [
                I.foodId ? (s(), l("button", {
                  key: 0,
                  type: "button",
                  class: "vb-entry-name",
                  onClick: (Y) => F.$emit("detail", I.foodId)
                }, [
                  O(o(g(_n)(g(de)[I.foodId]) || I.name), 1),
                  L(H, {
                    name: "chevron",
                    size: 13
                  })
                ], 8, lm)) : (s(), l("input", {
                  key: 1,
                  value: I.name,
                  onInput: (Y) => se(I, Y),
                  "aria-label": "手动食物" + (ae + 1) + "名称",
                  placeholder: "填写食物名称",
                  maxlength: "100",
                  required: ""
                }, null, 40, im)),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "移除食物" + (ae + 1),
                  onClick: (Y) => Ie(ae)
                }, [
                  L(H, {
                    name: "close",
                    size: 15
                  })
                ], 8, rm)
              ]),
              e("p", um, [
                O(o(I.foodId ? g(de)[I.foodId]?.state : I.nutritionSnapshot?.dataType === "ai-estimate" ? "未匹配食物目录" : "未匹配食物目录，尚无成分值") + o(I.estimated ? " · 份量为估算" : ""), 1),
                I.nutritionSnapshot?.dataType === "ai-estimate" ? (s(), l("span", dm, "含AI估算")) : C("", !0)
              ]),
              L(da, {
                food: g(de)[I.foodId],
                onChoose: (Y) => {
                  I.grams = Y, I.estimated = !0;
                }
              }, null, 8, ["food", "onChoose"]),
              e("div", cm, [
                e("label", null, [
                  U[16] || (U[16] = O("可食部重量", -1)),
                  ie(e("input", {
                    "onUpdate:modelValue": (Y) => I.grams = Y,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    required: "",
                    "aria-label": (g(de)[I.foodId]?.name || I.name || "食物") + "克数"
                  }, null, 8, vm), [
                    [ke, I.grams]
                  ]),
                  U[17] || (U[17] = e("small", null, "克", -1))
                ]),
                e("label", mm, [
                  U[18] || (U[18] = e("span", null, "餐次", -1)),
                  ie(e("select", {
                    "onUpdate:modelValue": (Y) => I.meal = Y
                  }, [
                    (s(!0), l(z, null, G(g(qt), ([Y, be]) => (s(), l("option", {
                      key: Y,
                      value: Y
                    }, o(be), 9, fm))), 128))
                  ], 8, pm), [
                    [Je, I.meal]
                  ])
                ])
              ]),
              I.referenceConfirmed === !1 ? (s(), l("p", bm, [
                U[19] || (U[19] = O("这是历史记录，具体数据库样本尚未确认，不计入营养小计。", -1)),
                g(de)[I.foodId]?.source ? (s(), l("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  onClick: (Y) => I.referenceConfirmed = !0
                }, "核对后使用此参考样本", 8, gm)) : (s(), l("button", {
                  key: 1,
                  type: "button",
                  class: "vb-text-button",
                  onClick: U[6] || (U[6] = (Y) => F.$emit("browse"))
                }, "查找具体食物"))
              ])) : C("", !0)
            ]))), 128))
          ])) : (s(), l("p", hm, "从搜索或下方类别中选择食物，也可以拍照后确认添加。")),
          (s(!0), l(z, null, G(g(Jn), (I) => (s(), l("details", {
            key: I.key,
            class: "vb-diary-food-group",
            onToggle: (ae) => v[I.key] = ae.target.open
          }, [
            e("summary", null, [
              L(H, {
                name: g(Ys)[I.key],
                size: 18
              }, null, 8, ["name"]),
              O(o(I.name), 1),
              e("small", null, o(I.items.length) + " 个条目", 1),
              L(H, {
                name: "chevron",
                size: 14
              })
            ]),
            v[I.key] ? (s(), l("div", km, [
              (s(!0), l(z, null, G(I.items.slice(0, f[I.key] || 24), ([ae, Y]) => (s(), l("button", {
                key: ae,
                type: "button",
                onClick: (be) => ne(g(de)[ae])
              }, o(Y) + " ＋", 9, wm))), 128)),
              I.items.length > (f[I.key] || 24) ? (s(), l("button", {
                key: 0,
                type: "button",
                onClick: (ae) => f[I.key] = (f[I.key] || 24) + 24
              }, "再显示24项", 8, $m)) : C("", !0)
            ])) : C("", !0)
          ], 40, ym))), 128)),
          e("label", Cm, [
            U[20] || (U[20] = O("补充备注 ", -1)),
            U[21] || (U[21] = e("span", null, "可选，不发送给 AI", -1)),
            ie(e("textarea", {
              "onUpdate:modelValue": U[7] || (U[7] = (I) => A.value.notes = I),
              rows: "3",
              maxlength: "240",
              placeholder: "记录做法、口味或当天的感受…"
            }, null, 512), [
              [ke, A.value.notes]
            ])
          ]),
          e("details", Im, [
            U[22] || (U[22] = e("summary", null, "查看记录依据", -1)),
            U[23] || (U[23] = e("p", null, "保存所选样本或AI估算快照，未知值不补0。旧记录未保存快照时仍依据原目录计算。", -1)),
            (s(!0), l(z, null, G(M.value, (I) => (s(), l("p", {
              key: I.id
            }, [
              O(o(I.name) + "：" + o(I.nutritionSnapshot?.source?.name || g(xt)(I.nutritionSnapshot?.estimate?.model) || "原目录数据"), 1),
              I.nutritionSnapshot?.estimate ? (s(), l("span", _m, " · " + o(I.nutritionSnapshot.estimate.assumption), 1)) : C("", !0)
            ]))), 128))
          ])
        ], 32)
      ])) : C("", !0)
    ]));
  }
}, Sm = { class: "vb-food-card vb-glass" }, xm = ["aria-label"], Em = { class: "vb-food-card-copy" }, Mm = { class: "vb-small-label" }, Um = { key: 0 }, Dm = { key: 0 }, jm = {
  key: 1,
  class: "vb-food-composition-note"
}, Nm = { class: "vb-food-card-bottom" }, Rm = ["aria-pressed"], zs = {
  __name: "FoodCard",
  props: { food: Object, compared: Boolean },
  emits: ["detail", "compare"],
  setup(t) {
    const a = t;
    pe(() => a.food.key, (r) => {
      it(r).catch(() => {
      });
    }, { immediate: !0 });
    const { photo: n, loading: i, failed: d } = ua(() => a.food);
    return (r, u) => (s(), l("article", Sm, [
      e("button", {
        type: "button",
        class: "vb-food-card-open",
        "aria-label": "查看" + t.food.name + "详情",
        onClick: u[0] || (u[0] = (c) => r.$emit("detail", t.food.key))
      }, [
        L(us, {
          food: t.food,
          photo: g(n),
          loading: g(i),
          failed: g(d),
          class: "vb-food-card-image",
          label: !1
        }, null, 8, ["food", "photo", "loading", "failed"]),
        e("div", Em, [
          e("span", Mm, o(t.food.categoryName), 1),
          e("h3", null, o(g(_n)(t.food)), 1),
          e("p", null, o(g(An)(t.food)), 1),
          t.food.source ? (s(), l("dl", Um, [
            (s(!0), l(z, null, G(g(ft), (c) => (s(), l("div", {
              key: c.id
            }, [
              e("dt", null, o(c.id === "carbs" ? "碳水" : c.name), 1),
              e("dd", null, [
                O(o(g(yt)(t.food.nutrients[c.id])), 1),
                t.food.nutrients[c.id] != null ? (s(), l("small", Dm, o(c.unit), 1)) : C("", !0)
              ])
            ]))), 128))
          ])) : (s(), l("p", jm, [
            u[3] || (u[3] = O("按实际配方记录份量", -1)),
            u[4] || (u[4] = e("br", null, null, -1)),
            O(o(g(Ws).estimates?.[t.food.key] ? "已保存AI单值估算 · 查看假设" : "营养数据暂缺 · 可记录份量"), 1)
          ]))
        ])
      ], 8, xm),
      e("div", Nm, [
        e("span", null, o(t.food.source ? "每 100 克可食部" : "按实际食用份量记录"), 1),
        t.food.source ? (s(), l("button", {
          key: 1,
          type: "button",
          "aria-pressed": t.compared,
          class: Se({ selected: t.compared }),
          onClick: u[2] || (u[2] = (c) => r.$emit("compare", t.food.key))
        }, [
          L(H, {
            name: t.compared ? "check" : "plus",
            size: 13
          }, null, 8, ["name"]),
          O(o(t.compared ? "已选对比" : "加入对比"), 1)
        ], 10, Rm)) : (s(), l("button", {
          key: 0,
          type: "button",
          onClick: u[1] || (u[1] = (c) => r.$emit("detail", t.food.key))
        }, "查看与记录 →"))
      ])
    ]));
  }
}, Tm = /* @__PURE__ */ JSON.parse(`[{"key":"01","category":"谷类","filename":"category-01.jpg","title":"Whole wheat grain flour being scooped.jpg","author":"Margaret Hoogstrate","sourceUrl":"https://commons.wikimedia.org/wiki/File:Whole_wheat_grain_flour_being_scooped.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"Whole wheat flour being scooped. Because the whole grain is used, darker colored flakes of bran are visible in the flour. Deutsch: Vollkornweizenmehl wird geschöpft. Da das ganze Korn verwendet wird, sind dunkler gefärbte Kleieschüppchen im Mehl sichtbar. Dieses Mehl wurde in einer Mühle in Schiedam in den Niederlanden gemahlen. Es werden keine Konservierungs- oder Zusatzstoffe verwendet. This flo","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Whole_wheat_grain_flour_being_scooped.jpg/960px-Whole_wheat_grain_flour_being_scooped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"02","category":"薯类","filename":"category-02.jpg","title":"Potato (3780830486).jpg","author":"ben dalton from leeds, uk","sourceUrl":"https://commons.wikimedia.org/wiki/File:Potato_(3780830486).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"these are all experiments with a curved paper background and white bin-liner to diffuse natural light from a window. more to come :) &lt;a href=\\"https://creativecommons.org/publicdomain/zero/1.0/\\" rel=\\"noreferrer nofollow\\"&gt;CC0&lt;/a&gt; To the extent possible under law, &lt;a href=\\"http://bendalton.noii.net/\\" rel=\\"noreferrer nofollow\\"&gt;Ben Dalton&lt;/a&gt; has waived all copyright and related or neighbouring rights to this photo. You can link back to this page if you would like to credit Ben for taking the photo, but you don't have to. However, if you would like to embed the copy of this photo that is hosted on Flickr in outside web sites, you must follow &lt;a href=\\"https://www.flickr.com/guidelines.gne\\"&gt;Flickr's hosting guidelines&lt;/a&gt;.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Potato_%283780830486%29.jpg/1280px-Potato_%283780830486%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"03","category":"豆类","filename":"category-03.jpg","title":"Cooked soybeans on plate.jpg","author":"rawpixel","sourceUrl":"https://commons.wikimedia.org/wiki/File:Cooked_soybeans_on_plate.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Cooked soybeans on plate","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cooked_soybeans_on_plate.jpg/960px-Cooked_soybeans_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"04","category":"蔬菜","filename":"category-04.jpg","title":"Basket with vegetables 2017 G1.jpg","author":"George Chernilevsky","sourceUrl":"https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Basket with vegetables. Cucumbers, vegetable marrows and bush pumpkins. Ukraine, Vinnytsia Oblast, Vinnytsia Raion.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Basket_with_vegetables_2017_G1.jpg/960px-Basket_with_vegetables_2017_G1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"05","category":"菌藻","filename":"category-05.jpg","title":"Lentinula edodes 20101113 a.jpg","author":"Batholith (talk)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lentinula_edodes_20101113_a.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Shiitake. Binomial name: Lentinula edodes","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lentinula_edodes_20101113_a.jpg/960px-Lentinula_edodes_20101113_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"06","category":"水果","filename":"category-06.jpg","title":"Assortment of fruit.jpg","author":"Daniel Sone (Photographer)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Assortment_of_fruit.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Title Assortment of Fruit Description An assortment of fruits, including, strawberries, blueberries, pineapple, raspberries, blackberries, grapes and cantaloupe. Topics/Categories Food and Drink Type Color, Photo Source National Cancer Institute","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Assortment_of_fruit.jpg/960px-Assortment_of_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"07","category":"坚果种子","filename":"category-07.jpg","title":"Mixed Nuts (Alabama Extension).jpg","author":"Alabama Extension","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"ACES | Janet Guynn","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mixed_Nuts_%28Alabama_Extension%29.jpg/960px-Mixed_Nuts_%28Alabama_Extension%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"08","category":"畜肉","filename":"category-08.jpg","title":"Raw beef steak, 2011.jpg","author":"Jellaluna","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_beef_steak,_2011.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Rohes Rindersteak.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Raw_beef_steak%2C_2011.jpg/960px-Raw_beef_steak%2C_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"09","category":"禽肉","filename":"category-09.jpg","title":"Raw chicken thighs.jpg","author":"gran","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"פרגיות עוף","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"10","category":"乳类","filename":"category-10.jpg","title":"Milk 2.jpg","author":"Daria-Yakovleva","sourceUrl":"https://commons.wikimedia.org/wiki/File:Milk_2.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"picture of milk in jug and glasses","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Milk_2.jpg/1280px-Milk_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"11","category":"蛋类","filename":"category-11.jpg","title":"6-Pack-Chicken-Eggs.jpg","author":"Evan-Amos","sourceUrl":"https://commons.wikimedia.org/wiki/File:6-Pack-Chicken-Eggs.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A six pack of organic chicken eggs, from a New York CSA. Included is a mix of white and brown eggs in a standard egg crate.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/960px-6-Pack-Chicken-Eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"12","category":"水产","filename":"category-12.jpg","title":"Raw salmon fillets.jpg","author":"FULVIO_TOGNON","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_salmon_fillets.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Raw salmon fillets","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Raw_salmon_fillets.jpg/1280px-Raw_salmon_fillets.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"13","category":"婴幼儿食品","filename":"category-13.jpg","title":"Starting solids - homemade baby food in a bowl.jpg","author":"MAKY.OREL","sourceUrl":"https://commons.wikimedia.org/wiki/File:Starting_solids_-_homemade_baby_food_in_a_bowl.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Homemade baby food, combination of potato puree mixed with mashed salmon and boiled soft pieces of vegetable (parsley) in a plastic bowl with a spoon","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Starting_solids_-_homemade_baby_food_in_a_bowl.jpg/960px-Starting_solids_-_homemade_baby_food_in_a_bowl.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"14","category":"小吃甜饼","filename":"category-14.jpg","title":"Koekjestrommel open.jpg","author":"Pudding4brains","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koekjestrommel_open.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Biscuits Location: Netherlands Keywords: --- nl: Koekjes in koekjestrommel Locatie: Nederland Trefwoorden:","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/8/8c/Koekjestrommel_open.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"},{"key":"15","category":"速食","filename":"category-15.jpg","title":"Lobster instant noodle.jpg","author":"Ruocaled","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lobster_instant_noodle.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"a bowl of instant noodles with lobster.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/960px-Lobster_instant_noodle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"16","category":"无酒精饮料","filename":"category-16.jpg","title":"Orange juice 1 edit1.jpg","author":"Agency of the United States Department of Agriculture Edited Version by: Arad","sourceUrl":"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A glass of Orange juice.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"17","category":"含酒精饮料","filename":"category-17.jpg","title":"Wine being poured into a glass.jpg","author":"Fabio Ingrosso","sourceUrl":"https://commons.wikimedia.org/wiki/File:Wine_being_poured_into_a_glass.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"A red wine being poured into a wine glass to serve","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"18","category":"糖蜂蜜蜜饯","filename":"category-18.jpg","title":"Dipper stick and honey in a jar.jpg","author":"Shixart1985","sourceUrl":"https://commons.wikimedia.org/wiki/File:Dipper_stick_and_honey_in_a_jar.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Dipper stick and honey in a jar","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dipper_stick_and_honey_in_a_jar.jpg/960px-Dipper_stick_and_honey_in_a_jar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"19","category":"油脂","filename":"category-19.jpg","title":"Bottle of olive oil.jpg","author":"margenauer from Pixabay","sourceUrl":"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"A glass bottle of olive oil","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Bottle_of_olive_oil.jpg/960px-Bottle_of_olive_oil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"20","category":"调味","filename":"category-20.jpg","title":"Spices (5466679811).jpg","author":"Jules Morgan from Montreal, Canada","sourceUrl":"https://commons.wikimedia.org/wiki/File:Spices_(5466679811).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"spices","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/e/ed/Spices_%285466679811%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"}]`), Pm = { class: "vb-food-hub" }, Om = { class: "vb-page-title" }, Fm = ["aria-expanded"], zm = { class: "vb-glass vb-food-search-hero" }, Lm = { class: "vb-icon-badge" }, qm = { class: "vb-food-search-input" }, Vm = {
  key: 1,
  class: "vb-food-suggestions"
}, Bm = ["onClick"], Jm = { class: "vb-recommended" }, Gm = ["onClick"], Hm = {
  key: 0,
  class: "vb-glass vb-food-ask"
}, Wm = { class: "vb-section-heading" }, Km = {
  key: 0,
  class: "vb-comparison-chips"
}, Ym = ["onClick"], Xm = { class: "vb-field" }, Qm = { class: "vb-ask-bottom" }, Zm = ["disabled"], ep = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, tp = {
  key: 2,
  class: "vb-ai-answer"
}, np = {
  key: 0,
  class: "vb-data-note"
}, sp = { class: "vb-answer-foods" }, ap = ["onClick"], op = { class: "vb-data-note" }, lp = { class: "vb-data-note" }, ip = {
  key: 1,
  class: "vb-compare-bar"
}, rp = ["onClick"], up = {
  key: 2,
  class: "vb-data-note",
  role: "status"
}, dp = { class: "vb-food-results-grid" }, cp = { class: "vb-section-heading vb-category-heading" }, vp = { class: "vb-food-category-grid" }, mp = ["onClick"], pp = ["src", "alt"], fp = { class: "vb-food-results-top" }, bp = { class: "vb-food-filter" }, gp = { key: 0 }, hp = ["onClick"], yp = { key: 1 }, kp = ["value"], wp = { class: "vb-food-results-grid" }, $p = {
  key: 0,
  class: "vb-glass vb-food-empty"
}, Cp = {
  key: 1,
  class: "vb-food-pagination",
  "aria-label": "食物列表分页"
}, Ip = ["disabled"], _p = ["disabled"], Ap = {
  key: 5,
  class: "vb-food-source-note vb-reference-samples"
}, Sp = { class: "vb-reference-sample-list" }, xp = ["onClick"], Ep = { key: 0 }, Mp = { class: "vb-food-source-note" }, Up = ["href"], Dp = ["href"], jp = {
  __name: "FoodBrowserPage",
  emits: ["detail"],
  setup(t) {
    const a = E(""), n = E(""), i = E(""), d = E(""), r = E("relevance"), u = E(1), c = E(!1), m = E([]), v = E(""), f = E(!1), h = E(""), $ = E(!1), p = E(null), w = E(""), b = Tn, y = new Set(Tn.map((oe) => oe.key)), k = new Set(Ya.map((oe) => oe.key)), S = K(() => n.value ? Pn(n.value).map((oe) => oe.food).filter((oe) => k.has(oe.key) && !y.has(oe.key)) : []);
    function R(oe, V = Nt.length) {
      return Pn(oe).map((J) => J.food).filter((J) => y.has(J.key)).slice(0, V);
    }
    const D = K(() => a.value.trim() ? R(a.value, Nt.length).slice(0, 5) : []), A = (oe) => b.filter((V) => V.category === oe).length, M = Tn.length, j = [...new Map(["白菜", "西兰花", "西红柿", "胡萝卜", "苹果", "香蕉", "蓝莓", "米饭", "牛奶", "鸡蛋", "豆腐", "鸡胸肉"].map((oe) => {
      const V = Pn(oe).map((J) => J.food).filter((J) => y.has(J.key));
      return V.find((J) => J.source) || V[0];
    }).filter(Boolean).map((oe) => [oe.key, oe])).values()], q = K(() => {
      let oe = n.value ? R(n.value) : [...b].sort((V, J) => +!V.source - +!J.source);
      return i.value && (oe = oe.filter((V) => V.category === i.value)), oe;
    }), re = K(() => [...new Set(q.value.map((oe) => oe.subcategory))]), he = K(() => {
      let oe = q.value.filter((V) => !d.value || V.subcategory === d.value);
      if (r.value !== "relevance") {
        const [V, J] = r.value.split(":");
        oe = [...oe].sort(($e, F) => {
          if (V === "name") return $e.name.localeCompare(F.name, "zh");
          const U = $e.nutrients[V], I = F.nutrients[V];
          return U == null || I == null ? +(U == null) - +(I == null) : (J === "asc" ? 1 : -1) * (U - I);
        });
      }
      return oe;
    }), ee = K(() => Math.max(1, Math.ceil(he.value.length / 12))), W = K(() => he.value.slice((u.value - 1) * 12, u.value * 12));
    pe([d, r], () => u.value = 1);
    function ne(oe = a.value) {
      a.value = oe.trim(), n.value = a.value, i.value = "", d.value = "", u.value = 1, c.value = !1;
    }
    function me(oe) {
      i.value = oe, n.value = "", a.value = "", d.value = "", u.value = 1, r.value = "relevance";
    }
    function Ie() {
      i.value = "", n.value = "", a.value = "", d.value = "", u.value = 1;
    }
    function se(oe) {
      v.value = "", m.value.includes(oe) ? m.value = m.value.filter((V) => V !== oe) : m.value.length < 2 ? m.value.push(oe) : v.value = "每次选择两种食物进行比较。";
    }
    async function Ve() {
      if (!($.value || !h.value.trim())) {
        $.value = !0, w.value = "", p.value = null;
        try {
          p.value = await kt("ask", { question: h.value.trim(), foodIds: m.value });
        } catch (oe) {
          w.value = oe.message;
        } finally {
          $.value = !1;
        }
      }
    }
    return (oe, V) => (s(), l("div", Pm, [
      e("div", Om, [
        e("div", null, [
          V[14] || (V[14] = e("h1", null, "食物浏览与查询", -1)),
          e("p", null, o(g(M).toLocaleString()) + " 项有照片的食材与菜式，按名称搜索，打开卡片查看营养与来源。", 1)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet",
          "aria-expanded": f.value,
          onClick: V[0] || (V[0] = (J) => f.value = !f.value)
        }, [
          L(H, {
            name: "sparkles",
            size: 17
          }),
          V[15] || (V[15] = O("问 AI", -1))
        ], 8, Fm)
      ]),
      e("section", zm, [
        e("span", Lm, [
          L(H, {
            name: "search",
            size: 23
          })
        ]),
        V[18] || (V[18] = e("div", null, [
          e("h2", null, "今天想了解哪一种食物？")
        ], -1)),
        e("form", {
          class: "vb-food-search-form",
          onSubmit: V[3] || (V[3] = Pe((J) => ne(), ["prevent"]))
        }, [
          e("div", qm, [
            L(H, {
              name: "search",
              size: 19
            }),
            ie(e("input", {
              "onUpdate:modelValue": V[1] || (V[1] = (J) => a.value = J),
              type: "search",
              placeholder: "试试香蕉、西红柿、鸡胸肉…",
              "aria-label": "食物查询关键词",
              autocomplete: "off",
              onFocus: V[2] || (V[2] = (J) => c.value = !0)
            }, null, 544), [
              [ke, a.value]
            ]),
            a.value ? (s(), l("button", {
              key: 0,
              type: "button",
              class: "vb-icon-button",
              "aria-label": "清空食物查询",
              onClick: Ie
            }, [
              L(H, {
                name: "close",
                size: 15
              })
            ])) : C("", !0),
            c.value && D.value.length ? (s(), l("div", Vm, [
              (s(!0), l(z, null, G(D.value, (J) => (s(), l("button", {
                key: J.key,
                type: "button",
                onClick: ($e) => ne(J.name)
              }, [
                O(o(J.name), 1),
                e("small", null, o(J.state), 1)
              ], 8, Bm))), 128))
            ])) : C("", !0)
          ]),
          V[16] || (V[16] = e("button", {
            class: "vb-button vb-button-primary",
            type: "submit"
          }, "搜索", -1))
        ], 32),
        e("div", Jm, [
          V[17] || (V[17] = e("span", null, "推荐搜索", -1)),
          (s(), l(z, null, G(["香蕉", "白菜", "燕麦", "鸡胸肉", "鸡蛋"], (J) => e("button", {
            key: J,
            type: "button",
            onClick: ($e) => ne(J)
          }, o(J), 9, Gm)), 64))
        ])
      ]),
      f.value ? (s(), l("section", Hm, [
        e("div", Wm, [
          V[19] || (V[19] = e("div", null, [
            e("span", { class: "vb-small-label" }, "以数据库为依据"),
            e("h2", null, "问问 AI，读懂食物数据")
          ], -1)),
          L(H, { name: "sparkles" })
        ]),
        V[23] || (V[23] = e("p", { class: "vb-data-note" }, "问题与相关数据库条目会发送给维衡 AI。数值来自食物库，AI 负责解释。", -1)),
        m.value.length ? (s(), l("div", Km, [
          (s(!0), l(z, null, G(m.value, (J) => (s(), l("button", {
            key: J,
            type: "button",
            onClick: ($e) => se(J)
          }, o(g(de)[J].name) + " ×", 9, Ym))), 128))
        ])) : C("", !0),
        e("form", {
          onSubmit: Pe(Ve, ["prevent"])
        }, [
          e("label", Xm, [
            V[20] || (V[20] = O("你的问题", -1)),
            ie(e("textarea", {
              "onUpdate:modelValue": V[4] || (V[4] = (J) => h.value = J),
              maxlength: "600",
              rows: "2",
              placeholder: "100 克香蕉大约有多少热量？或先选两种食物，问问蛋白质的区别。"
            }, null, 512), [
              [ke, h.value]
            ])
          ]),
          e("div", Qm, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: V[5] || (V[5] = (J) => h.value = m.value.length === 2 ? "这两种食物的蛋白质有什么区别？" : "100 克香蕉大约有多少热量？")
            }, "填入示例问题"),
            e("button", {
              type: "submit",
              class: "vb-button vb-button-primary",
              disabled: $.value || !h.value.trim()
            }, o($.value ? "正在查询与分析…" : "发送问题"), 9, Zm)
          ])
        ], 32),
        w.value ? (s(), l("p", ep, o(w.value), 1)) : C("", !0),
        p.value ? (s(), l("div", tp, [
          V[21] || (V[21] = e("h3", null, "数据库数值", -1)),
          p.value.database.length ? C("", !0) : (s(), l("p", np, "没有匹配的数据库条目，暂无精确营养数值。")),
          e("div", sp, [
            (s(!0), l(z, null, G(p.value.database, (J) => (s(), l("button", {
              key: J.id,
              type: "button",
              onClick: ($e) => oe.$emit("detail", J.id)
            }, [
              e("strong", null, o(J.name) + " →", 1),
              e("span", null, o(J.grams) + " 克可食部 · 热量 " + o(g(yt)(J.portion.energy)) + o(J.portion.energy != null ? " kcal" : "") + " · 蛋白质 " + o(g(yt)(J.portion.protein)) + o(J.portion.protein != null ? " g" : ""), 1),
              e("small", null, o(J.source?.name || "原有目录，暂无成分数据"), 1)
            ], 8, ap))), 128))
          ]),
          V[22] || (V[22] = e("h3", null, "AI 解释", -1)),
          e("p", null, o(p.value.answer.summary), 1),
          e("p", null, o(p.value.answer.explanation), 1),
          e("p", op, o(p.value.answer.limitations), 1),
          e("small", lp, o(g(xt)(p.value.model)) + " · " + o(new Date(p.value.generatedAt).toLocaleString()), 1)
        ])) : C("", !0)
      ])) : C("", !0),
      m.value.length ? (s(), l("div", ip, [
        e("span", null, "已选 " + o(m.value.length) + " 种食物", 1),
        (s(!0), l(z, null, G(m.value, (J) => (s(), l("button", {
          key: J,
          onClick: ($e) => se(J)
        }, o(g(de)[J].name) + " ×", 9, rp))), 128)),
        e("button", {
          class: "vb-text-button",
          onClick: V[6] || (V[6] = (J) => {
            f.value = !0, h.value = "这两种食物的蛋白质有什么区别？";
          })
        }, "问 AI 比较 →")
      ])) : C("", !0),
      v.value ? (s(), l("p", up, o(v.value), 1)) : C("", !0),
      !i.value && !n.value ? (s(), l(z, { key: 3 }, [
        V[25] || (V[25] = e("div", { class: "vb-section-heading" }, [
          e("div", null, [
            e("h2", null, "常见食物")
          ])
        ], -1)),
        e("div", dp, [
          (s(), l(z, null, G(j, (J) => L(zs, {
            key: J.key,
            food: J,
            compared: m.value.includes(J.key),
            onDetail: V[7] || (V[7] = ($e) => oe.$emit("detail", $e)),
            onCompare: se
          }, null, 8, ["food", "compared"])), 64))
        ]),
        e("div", cp, [
          e("div", null, [
            V[24] || (V[24] = e("h2", null, "按类别探索", -1)),
            e("p", null, o(g(b).length.toLocaleString()) + " 项食材与菜式，每项都有直接展示的真实照片。", 1)
          ])
        ]),
        e("div", vp, [
          (s(!0), l(z, null, G(g(Xa).filter((J) => A(J.id) > 0), (J) => (s(), l("button", {
            key: J.id,
            type: "button",
            class: "vb-food-category-card",
            onClick: ($e) => me(J.id)
          }, [
            e("img", {
              src: J.image,
              alt: J.name + "分类示意图",
              loading: "lazy"
            }, null, 8, pp),
            e("span", null, [
              e("small", null, o(A(J.id).toLocaleString()) + " 种食物", 1),
              e("strong", null, o(J.name), 1),
              e("em", null, [
                O(o(J.description) + " ", 1),
                L(H, {
                  name: "arrow",
                  size: 16
                })
              ])
            ])
          ], 8, mp))), 128))
        ]),
        V[26] || (V[26] = e("p", { class: "vb-photo-library-note" }, "照片已随网站保存。图片作者与许可可以在详情中查看；有可靠成分样本的食物显示营养值，其余保持未知。", -1))
      ], 64)) : (s(), l(z, { key: 4 }, [
        e("div", fp, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: Ie
          }, [
            L(H, {
              name: "back",
              size: 15
            }),
            V[27] || (V[27] = O("分类总览", -1))
          ]),
          e("h2", null, o(i.value ? g(Cs)[i.value].name : "“" + n.value + "”的食物照片与营养资料"), 1),
          e("span", null, o(he.value.length.toLocaleString()) + " 个结果 · 每 100 克可食部", 1)
        ]),
        e("div", bp, [
          re.value.length <= 10 ? (s(), l("div", gp, [
            e("button", {
              class: Se({ selected: !d.value }),
              onClick: V[8] || (V[8] = (J) => d.value = "")
            }, "全部", 2),
            (s(!0), l(z, null, G(re.value, (J) => (s(), l("button", {
              key: J,
              class: Se({ selected: d.value === J }),
              onClick: ($e) => d.value = J
            }, o(J), 11, hp))), 128))
          ])) : (s(), l("label", yp, [
            V[29] || (V[29] = O("筛选", -1)),
            ie(e("select", {
              "onUpdate:modelValue": V[9] || (V[9] = (J) => d.value = J),
              "aria-label": "食物类型筛选"
            }, [
              V[28] || (V[28] = e("option", { value: "" }, "全部类型", -1)),
              (s(!0), l(z, null, G(re.value, (J) => (s(), l("option", {
                key: J,
                value: J
              }, o(J), 9, kp))), 128))
            ], 512), [
              [Je, d.value]
            ])
          ])),
          e("label", null, [
            V[31] || (V[31] = O("排序", -1)),
            ie(e("select", {
              "onUpdate:modelValue": V[10] || (V[10] = (J) => r.value = J),
              "aria-label": "食物营养指标排序"
            }, [...V[30] || (V[30] = [
              La('<option value="relevance">默认顺序</option><option value="energy:asc">热量从低到高</option><option value="energy:desc">热量从高到低</option><option value="protein:desc">蛋白质从高到低</option><option value="fiber:desc">膳食纤维从高到低</option><option value="name:asc">名称</option>', 6)
            ])], 512), [
              [Je, r.value]
            ])
          ])
        ]),
        e("div", wp, [
          (s(!0), l(z, null, G(W.value, (J) => (s(), fe(zs, {
            key: J.key,
            food: J,
            compared: m.value.includes(J.key),
            onDetail: V[11] || (V[11] = ($e) => oe.$emit("detail", $e)),
            onCompare: se
          }, null, 8, ["food", "compared"]))), 128))
        ]),
        he.value.length ? C("", !0) : (s(), l("div", $p, [
          L(H, {
            name: "search",
            size: 34
          }),
          V[32] || (V[32] = e("h2", null, "没有找到匹配的食物", -1)),
          V[33] || (V[33] = e("p", null, "试试常见中文名、英文原名或类别名称。", -1)),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: Ie
          }, "返回食物总览")
        ])),
        ee.value > 1 ? (s(), l("nav", Cp, [
          e("button", {
            disabled: u.value === 1,
            onClick: V[12] || (V[12] = (J) => u.value--)
          }, "上一页", 8, Ip),
          e("span", null, "第 " + o(u.value) + " / " + o(ee.value) + " 页", 1),
          e("button", {
            disabled: u.value === ee.value,
            onClick: V[13] || (V[13] = (J) => u.value++)
          }, "下一页", 8, _p)
        ])) : C("", !0)
      ], 64)),
      n.value && S.value.length ? (s(), l("details", Ap, [
        e("summary", null, "其他营养数据样本 · " + o(S.value.length.toLocaleString()) + " 条", 1),
        V[34] || (V[34] = e("p", null, "细分品种、品牌和加工状态的原始成分样本仍保留。请按你实际食用的食物选择；这些数据样本可能没有单独配图。", -1)),
        e("div", Sp, [
          (s(!0), l(z, null, G(S.value.slice(0, 80), (J) => (s(), l("button", {
            key: J.key,
            type: "button",
            onClick: ($e) => oe.$emit("detail", J.key)
          }, [
            e("strong", null, o(J.name), 1),
            e("span", null, o(J.source?.name || "食物记录目录") + " · 查看数据 →", 1)
          ], 8, xp))), 128))
        ]),
        S.value.length > 80 ? (s(), l("p", Ep, "当前显示前80条，请增加名称或加工状态关键词缩小范围。")) : C("", !0)
      ])) : C("", !0),
      e("details", Mp, [
        V[35] || (V[35] = e("summary", null, "数据口径与图片署名", -1)),
        V[36] || (V[36] = e("p", null, "营养数据来自 USDA SR28（2016 年 5 月修订，公有领域），展示的是对应品种、生熟和加工状态的数据库样本。原目录中没有准确对应的数据保持缺失，不能视为 0。旧记录需确认具体参考条目后参与营养计算。分类结构参考 HowToEat。食物卡片直接使用固定保存的真实照片，不在用户浏览时自动选择搜索引擎结果。照片与名称关联依据来自具体图片说明、百科食物条目或逐项绑定；作者、来源和许可保留在详情中。食材参考照片不证明营养样本具体品牌或品种；扩展样本保留完整英文描述，中文为食材类别提示；校园混合菜尚无配方时保持营养未知。", -1)),
        V[37] || (V[37] = e("p", null, "碳水采用差减法，含膳食纤维；维 A 为 μg RAE，叶酸为 μg DFE。配方、产地和做法会造成差异。婴幼儿食品类仅为成分查询，不提供婴幼儿膳食推荐。", -1)),
        V[38] || (V[38] = e("p", null, "每项食物照片的作者、原图链接和许可均在食物详情中显示。", -1)),
        V[39] || (V[39] = e("p", null, "分类总览图片：", -1)),
        e("ul", null, [
          (s(!0), l(z, null, G(g(Tm), (J) => (s(), l("li", {
            key: J.key
          }, [
            O(o(g(Cs)[J.key]?.name) + "：", 1),
            e("a", {
              href: J.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, o(J.title), 9, Up),
            O(" · " + o(J.author) + " · ", 1),
            e("a", {
              href: J.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, o(J.license), 9, Dp),
            O(" · " + o(J.modifications), 1)
          ]))), 128))
        ])
      ])
    ]));
  }
}, Np = [
  ["花生", "peanut", "peanuts", "groundnut"],
  ["奶", "牛奶", "乳", "乳制品", "奶制品", "dairy", "milk", "cheese", "yogurt", "yoghurt", "cream", "butter"],
  ["蛋", "鸡蛋", "egg", "eggs"],
  ["海鲜", "seafood", "鱼虾蟹贝", "鱼", "虾", "蟹", "贝", "fish", "shrimp", "prawn", "crab", "clam", "oyster", "salmon", "tuna", "cod", "squid", "mussel"],
  ["肉类", "肉", "牛肉", "猪肉", "鸡肉", "羊肉", "禽", "beef", "pork", "chicken", "lamb", "turkey", "duck", "meat"],
  ["香菜", "coriander", "cilantro"],
  ["大豆", "豆制品", "soy", "tofu"],
  ["小麦", "wheat"],
  ["坚果", "nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"]
], Vn = (t, a = 300) => typeof t == "string" ? t.trim().slice(0, a) : "";
function $n(t = {}) {
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("就餐条件格式不正确。");
  const a = t.budget === null || t.budget === void 0 || t.budget === "" ? null : Number(t.budget);
  if (a !== null && (!Number.isFinite(a) || a <= 0 || a > 1e3)) throw new Error("预算需为0以上、1000元以内。");
  const n = (Array.isArray(t.avoids) ? t.avoids.join("、") : Vn(t.avoids)).split(/[,，、;；\n]+/).map((r) => r.trim().replace(/^(不吃|不要|回避|避免|忌口[:：]?)/, "").trim()).filter(Boolean);
  if (n.length > 12 || n.some((r) => r.length > 30)) throw new Error("回避项最多12项，每项不超过30字。");
  const i = t.availableFoods ?? [];
  if (!Array.isArray(i) || i.length > 12) throw new Error("可选食物最多12项。");
  const d = i.map((r) => {
    const u = de[r?.foodId], c = Number(r?.grams), m = r?.price === null || r?.price === void 0 || r?.price === "" ? null : Number(r.price);
    if (!u || !Number.isFinite(c) || c < 0.1 || c > 5e3 || m !== null && (!Number.isFinite(m) || m < 0 || m > 1e3)) throw new Error("请核对可选食物、份量和价格。");
    return { foodId: u.key, name: u.name, grams: c, price: m };
  });
  if (new Set(d.map((r) => r.foodId)).size !== d.length) throw new Error("可选食物不能重复，请修改已有条目的份量。");
  return { budget: a, avoids: [...new Set(n)], preferences: Vn(t.preferences, 200), exercise: Vn(t.exercise, 200), availableFoods: d, onlyAvailable: d.length > 0 && t.onlyAvailable !== !1 };
}
function $a(t, a = []) {
  const n = [t?.name, t?.source?.description, ...t?.aliases || []].join(" ").toLowerCase(), i = lt(n);
  return a.filter((d) => {
    const r = /* @__PURE__ */ new Set([d]);
    for (const u of Np) if (u.some((c) => lt(c) === lt(d))) for (const c of u) r.add(c);
    return [...r].some((u) => /^[a-z ]+$/i.test(u) ? new RegExp("\\b" + u.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b", "i").test(n) : i.includes(lt(u)));
  });
}
function Kt(t, a) {
  return !!t && !["13", "17"].includes(t.category) && !$a(t, a.avoids).length && (!a.onlyAvailable || a.availableFoods.some((n) => n.foodId === t.key));
}
function Ls(t, a) {
  const n = t.map((r) => {
    const u = a.availableFoods.find((m) => m.foodId === r.foodId), c = u?.price != null ? Math.round(u.price * r.grams / u.grams * 100) / 100 : null;
    return { foodId: r.foodId, cost: c, priceBasis: u?.price != null ? { price: u.price, grams: u.grams } : null };
  }), i = n.every((r) => r.cost !== null), d = Math.round(n.reduce((r, u) => r + (u.cost ?? 0), 0) * 100) / 100;
  return { currency: "CNY", budget: a.budget, complete: i, knownSubtotal: d, total: i ? d : null, status: i ? a.budget === null ? "no_budget" : d > a.budget ? "over_budget" : "within_budget" : "unknown", breakdown: n, basis: "按用户录入的份量价格等比例估算；不是食堂报价或实际结算价", availability: a.onlyAvailable ? "仅使用本次用户提供的食物，售卖及配料仍需核对" : "未提供完整食堂菜单，不保证食堂有售" };
}
function Rp(t, a) {
  const n = /* @__PURE__ */ new Map(), i = Date.parse(a);
  for (const d of t || []) {
    const r = (i - Date.parse(d.date)) / 864e5;
    if (r >= 1 && r <= 28)
      for (const u of pt(d)) {
        if (!de[u.foodId] || !u.referenceConfirmed) continue;
        const c = n.get(u.foodId) || /* @__PURE__ */ new Set();
        c.add(d.date), n.set(u.foodId, c);
      }
  }
  return [...n].map(([d, r]) => ({ id: d, days: r.size })).sort((d, r) => r.days - d.days);
}
function Qn(t, a = {}, n = {}, i = []) {
  const d = $n(t), { budget: r, availableFoods: u } = d, c = ["minEnergy", "maxEnergy", "protein"].map((y) => Number(a[y] || 0)), [m, v, f] = c;
  if (c.some((y) => !Number.isFinite(y) || y < 0) || v && m > v)
    throw Error("请核对能量范围和蛋白质下限。");
  const h = new Map(i.map((y) => [y.id, y.days])), $ = u.filter((y) => Kt(de[y.foodId], d)), p = { excluded: u.length - $.length, checked: 0, unknown: 0, over: 0, outside: 0, feasible: 0 }, w = [];
  let b = 1 / 0;
  for (let y = 1; y < 1 << $.length; y++) {
    const k = $.filter((re, he) => y & 1 << he);
    if (k.length > 8) continue;
    p.checked++;
    const S = (re) => k.reduce((he, ee) => {
      const W = de[ee.foodId].nutrients?.[re];
      return he === null || !Number.isFinite(W) ? null : he + W * ee.grams / 100;
    }, 0), R = S("energy"), D = S("protein"), A = k.some((re) => re.price === null) ? null : k.reduce((re, he) => re + Math.round(he.price * 100), 0) / 100;
    if (r !== null && A === null || R === null || D === null) {
      p.unknown++;
      continue;
    }
    if (R < m || v && R > v || D < f) {
      p.outside++;
      continue;
    }
    if (A !== null && (b = Math.min(b, A)), r !== null && A > r) {
      p.over++;
      continue;
    }
    const M = new Set(k.map((re) => de[re.foodId].group)).size, j = k.reduce((re, he) => re + (n[he.foodId] === 1 ? 2 : n[he.foodId] === -1 ? -4 : 0) - Math.min(1, (h.get(he.foodId) || 0) / 7), 0), q = M * 2 - k.length * 0.8 + j - (v && m ? Math.abs(R - (m + v) / 2) / v : 0);
    p.feasible++, w.push({ items: k, price: A, energy: R, protein: D, score: q }), w.sort((re, he) => he.score - re.score || (re.price ?? 1 / 0) - (he.price ?? 1 / 0)), w.length > 3 && w.pop();
  }
  return { stats: p, best: w, lowest: Number.isFinite(b) ? b : null };
}
async function Tp(t, a, n) {
  const i = crypto.randomUUID(), d = await fetch("/mcp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: i, method: t, params: a }), signal: AbortSignal.any([n, AbortSignal.timeout(8e3)]) });
  if (!d.ok) throw Error("服务不可用");
  const r = await d.json();
  if (r.id !== i || r.error || !r.result) throw Error("工具响应异常");
  if (r.result.isError) throw Error(r.result.content?.[0]?.text || "计算失败");
  return r.result;
}
async function Pp({ raw: t, targets: a, votes: n, history: i, missing: d, signal: r, log: u, request: c = Tp }) {
  const m = t.availableFoods.filter((w) => !d.includes(w.foodId)), v = { ...t, availableFoods: m }, f = Qn(v, a, n, i);
  u("重新筛选 · 去掉 " + (t.availableFoods.length - m.length) + " 项售罄食物，排除 " + f.stats.excluded + " 项限制食物，找到 " + f.stats.feasible + " 组");
  const h = f.best;
  if (!h.length && Number(a.maxEnergy) > 0 && f.stats.outside) {
    const w = /* @__PURE__ */ new Set();
    for (const b of [0.75, 0.5]) {
      for (const y of m) {
        if (y.grams * b < 0.1) continue;
        const k = m.map((R) => R === y ? { ...R, grams: Math.round(R.grams * b * 10) / 10 } : R), S = Qn({ ...v, availableFoods: k }, a, n, i);
        for (const R of S.best) {
          const D = JSON.stringify(R.items);
          w.has(D) || (h.push(R), w.add(D));
        }
      }
      if (u("调整单项至 " + b * 100 + "% 份量，仍按整份计价 · 找到 " + h.length + " 组"), h.length) break;
    }
    h.sort((b, y) => y.score - b.score).splice(3);
  }
  if (!h.length)
    throw f.stats.unknown && u("部分组合缺少价格或营养资料，未纳入。"), f.stats.over && u("满足营养要求最低需 " + f.lowest.toFixed(2) + " 元，未放宽预算。"), Error("请补充可购买的备选食物，原有约束已保留。");
  const $ = await c("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "weiheng-plan", version: "1" } }, r);
  u("连接 " + $.serverInfo.name + " · " + $.protocolVersion);
  const p = await c("tools/list", {}, r);
  if (!p.tools.some((w) => w.name === "calculate_nutrition")) throw Error("营养计算工具不可用");
  u("发现 " + p.tools.length + " 个只读工具，选用 calculate_nutrition");
  for (const [w, b] of h.entries()) {
    r.throwIfAborted();
    const y = b.items.map(({ foodId: S, grams: R }) => ({ foodId: S, grams: R }));
    u("第 " + (w + 1) + " 轮 · " + b.items.map((S) => S.name + " " + S.grams + "g").join("、"));
    const k = Date.now();
    try {
      const S = await c("tools/call", { name: "calculate_nutrition", arguments: { items: y } }, r), { items: R, totals: D, dataVersion: A } = JSON.parse(S.content[0].text);
      if (R.length !== y.length || !y.every((M) => R.some((j) => M.foodId === j.foodId && M.grams === j.grams))) throw Error("样本或重量不一致");
      for (const M of ["energy", "protein"]) {
        const j = D[M];
        if (!j.complete || !Number.isFinite(j.value) || Math.abs(j.value - b[M]) > 1e-5) throw Error("营养数据不一致或不完整");
      }
      return u("通过 · " + A + " · " + (Date.now() - k) + " ms"), b;
    } catch (S) {
      r.throwIfAborted(), u("未通过 · " + S.message + " · " + (Date.now() - k) + " ms");
    }
  }
  throw Error("候选均未通过工具校验，请检查服务或更换备选。");
}
const Op = { class: "meal-search" }, Fp = ["open"], zp = ["disabled"], Lp = ["onUpdate:modelValue", "disabled"], qp = {
  key: 0,
  role: "alert"
}, Vp = {
  key: 0,
  role: "status"
}, Bp = { key: 1 }, Jp = { key: 2 }, Gp = ["value"], Hp = ["disabled"], Wp = { "aria-live": "polite" }, Kp = { class: "row" }, Yp = ["disabled", "onClick"], Xp = {
  key: 3,
  role: "status"
}, Qp = { class: "vb-campus-candidates" }, Zp = ["checked", "disabled"], ef = { key: 0 }, tf = ["aria-pressed", "disabled", "onClick"], nf = ["disabled"], sf = {
  key: 0,
  role: "alert"
}, af = {
  __name: "MealAlternatives",
  props: { conditions: Object, date: String, meal: String, records: Array, busy: Boolean, plan: Array },
  emits: ["confirm", "memory", "choose"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = "weiheng.meal-feedback.v1", r = we(), u = E(""), c = E(!1), m = E({}), v = E(!1), f = E(!1), h = Rt({ minEnergy: "", maxEnergy: "", protein: "" });
    try {
      const ee = JSON.parse(qe.getItem(d) || "{}");
      c.value = ee.enabled === !0, m.value = Object.fromEntries(Object.entries(ee.votes || {}).filter(([W, ne]) => de[W]?.name && [1, -1].includes(ne)));
    } catch {
      u.value = "无法读取本机偏好。";
    }
    const $ = K(() => c.value ? Rp(n.records, n.date) : []), p = K(() => {
      if (!c.value) return "";
      const ee = (ne) => Object.keys(m.value).filter((me) => m.value[me] === ne).map((me) => de[me].name).slice(-3).join("、"), W = $.value.filter((ne) => ne.days >= 2 && !m.value[ne.id]).slice(0, 3).map((ne) => de[ne.id].name).join("、");
      return [ee(1) && "偏好" + ee(1), ee(-1) && "少推荐" + ee(-1), W && "近期常吃，尽量轮换" + W].filter(Boolean).join("。");
    });
    pe(p, (ee) => i("memory", ee), { immediate: !0 });
    function w(ee, W) {
      if (r === we())
        try {
          W || Object.keys(ee).length ? qe.setItem(d, JSON.stringify({ enabled: W, votes: ee })) : qe.removeItem(d), m.value = ee, c.value = W, u.value = "";
        } catch {
          u.value = "偏好保存失败，请检查浏览器存储。";
        }
    }
    function b(ee, W) {
      const ne = { ...m.value };
      ne[ee] === W ? delete ne[ee] : ne[ee] = W, w(ne, !0);
    }
    const y = K(() => {
      try {
        return Qn(n.conditions, h, c.value ? m.value : {}, $.value);
      } catch (ee) {
        return { error: ee.message };
      }
    }), k = K(() => [...new Set([...n.plan || [], ...n.conditions.availableFoods].map((ee) => ee.foodId).concat(Object.keys(m.value)))].filter((ee) => de[ee])), S = E([]), R = E(null), D = E([]), A = E(!1);
    let M;
    function j() {
      M?.abort(), M = null, A.value = !1, R.value = null, D.value = [];
    }
    pe([y, S, () => n.date, () => n.meal], j, { deep: !0, flush: "sync" }), Ee(j);
    async function q() {
      j();
      const ee = new AbortController();
      M = ee, A.value = !0;
      try {
        const W = await Pp({
          raw: n.conditions,
          targets: h,
          votes: c.value ? m.value : {},
          history: $.value,
          missing: S.value,
          signal: ee.signal,
          log: (ne) => {
            M === ee && D.value.push(ne);
          }
        });
        M === ee && (R.value = W);
      } catch (W) {
        M === ee && D.value.push(W.message);
      } finally {
        M === ee && (A.value = !1);
      }
    }
    let re;
    pe([y, () => n.date, () => n.meal], () => {
      re = crypto.randomUUID(), f.value = !1;
    }, { immediate: !0 });
    function he(ee) {
      if (n.busy || v.value || f.value || we() !== r || ee !== R.value && !y.value.best?.includes(ee)) return;
      v.value = !0;
      const W = re;
      i("confirm", { confirmationId: W, items: ee.items, date: n.date, meal: n.meal, onResult: (ne) => {
        v.value = !1, re === W && (f.value = ne.ok, u.value = ne.ok ? "" : ne.error || "未加入草稿，请重试。");
      } });
    }
    return (ee, W) => (s(), l("section", Op, [
      e("details", {
        class: "vb-campus-candidates",
        open: t.conditions.availableFoods.length > 0
      }, [
        W[7] || (W[7] = e("summary", null, "本地组合比选 · 不消耗积分", -1)),
        W[8] || (W[8] = e("p", null, "在上方添加能买到的食物。按整份组合，每组最多 8 项，先筛回避项、预算与下方数值，再按食物多样性和偏好排序。其他文字目标留给 AI 处理。", -1)),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: t.busy,
          onClick: W[0] || (W[0] = (ne) => i("choose"))
        }, "＋ 添加食物与价格", 8, zp),
        e("div", {
          class: "limits",
          onKeydown: W[1] || (W[1] = wt(Pe(() => {
          }, ["prevent"]), ["enter"]))
        }, [
          (s(), l(z, null, G([["minEnergy", "最低能量 kcal"], ["maxEnergy", "最高能量 kcal"], ["protein", "最低蛋白质 g"]], ([ne, me]) => e("label", { key: ne }, [
            O(o(me) + " ", 1),
            ie(e("input", {
              "onUpdate:modelValue": (Ie) => h[ne] = Ie,
              type: "number",
              step: "any",
              min: "0",
              placeholder: "不限",
              disabled: t.busy || v.value
            }, null, 8, Lp), [
              [ke, h[ne]]
            ])
          ])), 64))
        ], 32),
        y.value.error ? (s(), l("p", qp, o(y.value.error), 1)) : t.conditions.availableFoods.length ? (s(), l(z, { key: 1 }, [
          S.value.length ? C("", !0) : (s(), l("p", Vp, "排除 " + o(y.value.stats.excluded) + " 项回避或不适用食物 · 检查 " + o(y.value.stats.checked) + " 组 · 符合 " + o(y.value.stats.feasible) + " 组", 1)),
          !S.value.length && y.value.stats.unknown ? (s(), l("p", Bp, o(y.value.stats.unknown) + " 组缺少必要价格或营养值，未参与排名。", 1)) : C("", !0),
          !S.value.length && !D.value.length && !y.value.best.length ? (s(), l("p", Jp, o(y.value.stats.over ? "符合营养条件的已标价组合最低 " + y.value.lowest.toFixed(2) + " 元，超过预算。请补充更便宜的备选。" : "没有可核实的组合，请补充备选食物或核对目标。"), 1)) : C("", !0),
          e("details", null, [
            W[5] || (W[5] = e("summary", null, "自动调量、售罄替换与 MCP 复核", -1)),
            W[6] || (W[6] = e("p", null, "勾选临时售罄的食物。整份无解且设有能量上限时，会尝试将单项减至 75% 或 50%，仍按整份计价。仅向本站提交候选目录 ID 和克数，最多依次验证三组，不放宽预算与忌口。", -1)),
            (s(!0), l(z, null, G(t.conditions.availableFoods, (ne) => (s(), l("label", {
              key: ne.foodId,
              class: "row"
            }, [
              ie(e("input", {
                type: "checkbox",
                "onUpdate:modelValue": W[2] || (W[2] = (me) => S.value = me),
                value: ne.foodId
              }, null, 8, Gp), [
                [mt, S.value]
              ]),
              O(o(ne.name) + " 已售罄", 1)
            ]))), 128)),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: A.value || t.busy || v.value,
              onClick: q
            }, o(A.value ? "正在复核…" : "重新规划并复核"), 9, Hp),
            e("ol", Wp, [
              (s(!0), l(z, null, G(D.value, (ne, me) => (s(), l("li", { key: me }, o(ne), 1))), 128))
            ])
          ]),
          (s(!0), l(z, null, G(R.value ? [R.value] : S.value.length || D.value.length ? [] : y.value.best, (ne, me) => (s(), l("article", { key: me }, [
            e("strong", null, o(R.value ? "MCP 已复核" : me ? "备选 " + me : "首选") + " · " + o(ne.price === null ? "价格待核对" : ne.price.toFixed(2) + " 元"), 1),
            e("p", null, o(ne.items.map((Ie) => Ie.name + " " + Ie.grams + " g").join("、")), 1),
            e("div", Kp, [
              e("span", null, o(ne.energy.toFixed(1)) + " kcal · 蛋白质 " + o(ne.protein.toFixed(1)) + " g", 1),
              e("button", {
                type: "button",
                class: "vb-text-button",
                disabled: t.busy || v.value || f.value,
                onClick: (Ie) => he(ne)
              }, "确认加入饮食草稿", 8, Yp)
            ])
          ]))), 128)),
          f.value ? (s(), l("p", Xp, "已加入本餐草稿，请到饮食记录核对。")) : C("", !0)
        ], 64)) : C("", !0)
      ], 8, Fp),
      e("details", Qp, [
        e("summary", null, "饮食偏好记忆 · " + o(c.value ? "已开启" : "未开启"), 1),
        e("label", null, [
          e("input", {
            type: "checkbox",
            checked: c.value,
            disabled: t.busy,
            onChange: W[3] || (W[3] = (ne) => w(m.value, ne.target.checked))
          }, null, 40, Zp),
          W[9] || (W[9] = O(" 使用所选日期前 28 天的记录与反馈", -1))
        ]),
        W[10] || (W[10] = e("p", null, "反馈按账号保存在本机。开启后影响本地排序，点击生成时只附加以下偏好摘要。关闭后暂停使用。", -1)),
        c.value ? (s(), l("p", ef, o(p.value || "还没有重复记录或偏好反馈。可给备选食物和 AI 方案中的食物打标。"), 1)) : C("", !0),
        c.value ? (s(!0), l(z, { key: 1 }, G(k.value, (ne) => (s(), l("div", {
          key: ne,
          class: "row"
        }, [
          e("span", null, o(g(de)[ne].name), 1),
          (s(), l(z, null, G([[1, "喜欢"], [-1, "少推荐"]], ([me, Ie]) => e("button", {
            key: me,
            type: "button",
            "aria-pressed": m.value[ne] === me,
            class: "vb-text-button",
            disabled: t.busy,
            onClick: (se) => b(ne, me)
          }, o(Ie), 9, tf)), 64))
        ]))), 128)) : C("", !0),
        Object.keys(m.value).length ? (s(), l("button", {
          key: 2,
          type: "button",
          class: "vb-text-button",
          disabled: t.busy,
          onClick: W[4] || (W[4] = (ne) => w({}, !1))
        }, "清除反馈并关闭", 8, nf)) : C("", !0)
      ]),
      u.value ? (s(), l("p", sf, o(u.value), 1)) : C("", !0)
    ]));
  }
}, of = /* @__PURE__ */ Fe(af, [["__scopeId", "data-v-4a3921e6"]]), lf = [
  ["energy", "能量", "kcal"],
  ["protein", "蛋白质", "g"],
  ["carbs", "碳水", "g"],
  ["fat", "脂肪", "g"],
  ["fiber", "膳食纤维", "g"]
];
function rf(t, a, n, i = "") {
  const d = de[t[a]?.foodId], r = new Set(t.map((f) => f.foodId)), u = lt(i), c = n.onlyAvailable ? n.availableFoods.map((f) => de[f.foodId]) : Nt, m = (f) => f.nutrients?.energy, v = (f) => Math.abs(m(f) - m(d));
  return c.filter((f) => f?.source?.id && !r.has(f.key) && (!u || [f.name, ...f.aliases || []].some((h) => lt(h).includes(u))) && Kt(f, n)).sort((f, h) => +(h.category === d.category) - +(f.category === d.category) || +(h.group === d.group) - +(f.group === d.group) || (Number.isFinite(v(f)) ? v(f) : 1 / 0) - (Number.isFinite(v(h)) ? v(h) : 1 / 0));
}
function uf(t, a, n, i, d = !1) {
  const r = t[a], u = de[r?.foodId], c = de[n], m = ($) => Number.isFinite($) && $ >= 0.1 && $ <= 5e3;
  if (!u || !c?.source?.id || t.some(($) => $.foodId === n || !m($.grams)) || !Kt(c, i)) return null;
  let v = r.grams;
  if (d && (!(u.nutrients.energy > 0 && c.nutrients.energy > 0) || (v = Math.round(v * u.nutrients.energy / c.nutrients.energy * 10) / 10, !m(v))))
    return null;
  const f = lf.map(([$, p, w]) => {
    const b = (S, R) => Number.isFinite(S.nutrients[$]) ? S.nutrients[$] * R / 100 : null, y = b(u, r.grams), k = b(c, v);
    return { key: $, label: p, unit: w, before: y, after: k, delta: y === null || k === null ? null : k - y };
  }), h = t.map(($, p) => p === a ? { foodId: n, grams: v } : $);
  return { foodId: n, grams: v, rows: f, before: Ls(t, i), after: Ls(h, i) };
}
const df = {
  class: "swap",
  "aria-label": "换菜试算"
}, cf = { class: "line" }, vf = { key: 0 }, mf = { key: 1 }, pf = { key: 2 }, ff = { value: "" }, bf = ["value"], gf = ["value"], hf = { key: 3 }, yf = { key: 4 }, kf = { key: 5 }, wf = { class: "modes" }, $f = ["aria-pressed", "onClick"], Cf = { "aria-live": "polite" }, If = { key: 0 }, _f = { key: 1 }, Af = { key: 0 }, Sf = { key: 1 }, xf = ["disabled"], Ef = {
  key: 3,
  role: "status"
}, Mf = { key: 1 }, Uf = {
  key: 7,
  role: "alert"
}, Df = {
  __name: "MealSwap",
  props: { items: Array, index: { type: Number, default: 0 }, conditions: Object, disabled: Boolean },
  emits: ["apply", "close"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = !n.items, r = E(150), u = K(() => n.items || [{ foodId: "rice", grams: r.value }]), c = K(() => de[u.value[n.index].foodId]), m = K(() => {
      try {
        return $n(d ? { ...n.conditions, onlyAvailable: !1 } : n.conditions);
      } catch {
        return null;
      }
    }), v = E(""), f = E(!1), h = E(d ? "brown-rice" : ""), $ = E(!1), p = E(""), w = K(() => m.value ? rf(u.value, n.index, m.value, v.value) : []), b = K(() => w.value.find((A) => A.key === h.value)), y = K(() => d && m.value?.availableFoods.find((A) => A.foodId === b.value?.key)), k = K(() => b.value && uf(u.value, n.index, b.value.key, m.value, f.value)), S = (A) => A == null ? "未知" : Number(A.toFixed(2)).toString(), R = (A) => A.complete ? "¥" + A.total.toFixed(2) : "待核价";
    pe(v, () => {
      h.value = "";
    }), pe([h, f, r], () => {
      p.value = "";
    });
    async function D() {
      const A = k.value;
      if (!(!A || $.value || n.disabled)) {
        $.value = !0;
        try {
          const [M] = await it([A.foodId]);
          !m.value || !M.source?.id || !Kt(M, m.value) ? p.value = "完整目录核验未通过，请换一种食物。" : !n.disabled && k.value?.foodId === A.foodId && k.value.grams === A.grams && i("apply", A);
        } catch {
          p.value = "无法读取食物详情，请重试。";
        } finally {
          $.value = !1;
        }
      }
    }
    return (A, M) => (s(), l("section", df, [
      e("div", cf, [
        e("strong", null, o(d ? "示例 · 白米饭换成什么？" : "替换 " + c.value.name), 1),
        d ? C("", !0) : (s(), l("button", {
          key: 0,
          type: "button",
          class: "vb-text-button",
          onClick: M[0] || (M[0] = (j) => i("close"))
        }, "取消"))
      ]),
      d ? (s(), l("p", vf, "以白米饭为对照，试算单份差异。仅在本机计算，不消耗积分。")) : C("", !0),
      d ? (s(), l("label", mf, [
        M[6] || (M[6] = O("白米饭可食部（克）", -1)),
        ie(e("input", {
          "onUpdate:modelValue": M[1] || (M[1] = (j) => r.value = j),
          onKeydown: M[2] || (M[2] = wt(Pe(() => {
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
      ])) : (s(), l("p", pf, "原份量 " + o(u.value[t.index].grams) + " 克 · 其余菜品保持不变", 1)),
      ie(e("input", {
        "onUpdate:modelValue": M[3] || (M[3] = (j) => v.value = j),
        type: "search",
        "aria-label": "筛选替换食物",
        placeholder: "按食物名筛选，如糙米饭",
        onKeydown: M[4] || (M[4] = wt(Pe(() => {
        }, ["prevent"]), ["enter"]))
      }, null, 544), [
        [
          ke,
          v.value,
          void 0,
          { trim: !0 }
        ]
      ]),
      ie(e("select", {
        "onUpdate:modelValue": M[5] || (M[5] = (j) => h.value = j),
        "aria-label": "替换食物"
      }, [
        e("option", ff, "选择替换食物（" + o(w.value.length) + " 项）", 1),
        b.value && !w.value.slice(0, 40).includes(b.value) ? (s(), l("option", {
          key: 0,
          value: b.value.key
        }, o(b.value.name), 9, bf)) : C("", !0),
        (s(!0), l(z, null, G(w.value.slice(0, 40), (j) => (s(), l("option", {
          key: j.key,
          value: j.key
        }, o(j.name), 9, gf))), 128))
      ], 512), [
        [Je, h.value]
      ]),
      m.value ? w.value.length ? (s(), l("small", kf, "优先同类、每百克能量接近的食物" + o(w.value.length > 40 ? "，展示前 40 项，可输入名称缩小范围" : "") + "。请核对生熟状态和配料。", 1)) : (s(), l("small", yf, "没有匹配项，请检查关键词、回避项和备选范围。")) : (s(), l("small", hf, "请先检查预算、回避项和备选份量。")),
      b.value ? (s(), l(z, { key: 6 }, [
        e("div", wf, [
          (s(), l(z, null, G([!1, !0], (j) => e("button", {
            key: String(j),
            type: "button",
            "aria-pressed": f.value === j,
            onClick: (q) => f.value = j
          }, o(j ? "能量相近" : "重量相同"), 9, $f)), 64))
        ]),
        e("div", Cf, [
          k.value ? (s(), l(z, { key: 0 }, [
            e("strong", null, o(b.value.name) + " · " + o(k.value.grams) + " 克", 1),
            e("p", null, o(g(An)(b.value)) + " · " + o(f.value ? "按两种食物的能量比例换算，取到 0.1 克" : "沿用原份量"), 1),
            e("table", null, [
              M[7] || (M[7] = e("thead", null, [
                e("tr", null, [
                  e("th", null, "每份"),
                  e("th", null, "原食物"),
                  e("th", null, "替换后"),
                  e("th", null, "变化")
                ])
              ], -1)),
              e("tbody", null, [
                (s(!0), l(z, null, G(k.value.rows, (j) => (s(), l("tr", {
                  key: j.key
                }, [
                  e("th", null, [
                    O(o(j.label) + " ", 1),
                    e("small", null, o(j.unit), 1)
                  ]),
                  e("td", null, o(S(j.before)), 1),
                  e("td", null, o(S(j.after)), 1),
                  e("td", null, o(j.delta > 0 && S(j.delta) !== "0" ? "+" : "") + o(S(j.delta)), 1)
                ]))), 128))
              ])
            ]),
            !k.value.before.complete && !k.value.after.complete ? (s(), l("p", If, "价格未录全，无法比较费用。")) : (s(), l("p", _f, [
              O(o(d ? "单份" : "整餐") + "估价 " + o(R(k.value.before)) + " → " + o(R(k.value.after)) + " ", 1),
              k.value.after.status === "over_budget" ? (s(), l("strong", Af, " · 超出预算")) : k.value.after.complete ? C("", !0) : (s(), l("span", Sf, " · 价格不全"))
            ])),
            e("small", null, "按每 100 克可食部换算，差值按未舍入值计算。样本编号 " + o(c.value.source?.id) + " → " + o(b.value.source.id), 1),
            y.value ? (s(), l("p", Ef, o(b.value.name) + " 已在备选中（" + o(y.value.grams) + " 克），可在「更多条件」调整。", 1)) : (s(), l("button", {
              key: 2,
              type: "button",
              class: "vb-button vb-button-soft",
              disabled: $.value || t.disabled || !d && k.value.after.status === "over_budget",
              onClick: D
            }, o($.value ? "正在核验…" : d ? "加入备选食物" : "确认替换"), 9, xf))
          ], 64)) : (s(), l("p", Mf, "请检查份量（0.1–5000 克）。能量未知、为零或换算超出范围时，请改用相同重量。"))
        ])
      ], 64)) : C("", !0),
      p.value ? (s(), l("p", Uf, o(p.value), 1)) : C("", !0)
    ]));
  }
}, qs = /* @__PURE__ */ Fe(Df, [["__scopeId", "data-v-2988a0b4"]]);
function jf(t) {
  return t instanceof Error ? t.message : "Agent 暂时无法完成，请稍后重试。";
}
function Nf() {
  const t = E(""), a = E((/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE")), n = E("lunch"), i = E(null), d = E(""), r = E(!1), u = E([]);
  async function c(v, f, h = {}) {
    if (r.value) return;
    d.value = "", i.value = null, r.value = !0, u.value = [];
    const $ = v ? {
      sex: v.sex,
      age: v.age,
      height: v.height,
      weight: v.weight,
      activity: v.activity,
      ageMonths: v.ageMonths,
      physiologicalStage: v.physiologicalStage
    } : null;
    try {
      i.value = await xo({
        goal: t.value.slice(0, 500),
        date: a.value,
        meal: n.value,
        profile: $,
        conditions: h.conditions,
        recordContext: h.recordContext,
        ...f ? {
          personalization: {
            preferences: f.preferences?.slice(0, 200),
            safetyFlags: f.safetyFlags?.slice(0, 4)
          }
        } : {}
      }, (p) => u.value.push(p));
    } catch (p) {
      d.value = jf(p);
    } finally {
      r.value = !1;
    }
  }
  function m() {
    i.value = null, d.value = "", u.value = [];
  }
  return { goal: t, date: a, meal: n, response: i, error: d, busy: r, progress: u, run: c, clear: m };
}
const Rf = {
  class: "vb-glass vb-agent-card",
  "aria-labelledby": "meal-agent-title"
}, Tf = { class: "vb-agent-heading" }, Pf = { class: "vb-icon-badge" }, Of = { class: "vb-campus-fields" }, Ff = ["max", "disabled"], zf = ["disabled"], Lf = ["value"], qf = ["disabled"], Vf = ["disabled"], Bf = { class: "vb-analysis-tabs" }, Jf = ["disabled"], Gf = ["disabled", "onClick"], Hf = { class: "vb-agent-goal" }, Wf = ["disabled"], Kf = { class: "vb-campus-fields" }, Yf = ["disabled"], Xf = ["disabled"], Qf = { class: "vb-candidate-search" }, Zf = ["disabled"], eb = ["disabled"], tb = ["value"], nb = ["disabled"], sb = { class: "vb-candidate-list" }, ab = ["onUpdate:modelValue", "disabled"], ob = ["onUpdate:modelValue", "disabled"], lb = ["disabled", "onClick"], ib = {
  key: 0,
  class: "vb-agent-context-optin"
}, rb = ["disabled"], ub = { class: "vb-agent-context-optin" }, db = ["disabled"], cb = { class: "vb-agent-context-optin" }, vb = ["disabled"], mb = {
  key: 1,
  class: "vb-field-error",
  role: "alert"
}, pb = { class: "vb-agent-submit-row" }, fb = ["disabled"], bb = {
  key: 0,
  class: "vb-loading-ring"
}, gb = {
  key: 0,
  class: "vb-agent-progress",
  role: "status",
  "aria-live": "polite"
}, hb = { key: 0 }, yb = {
  key: 1,
  class: "vb-agent-error",
  role: "alert"
}, kb = ["disabled"], wb = {
  key: 2,
  class: "vb-agent-error",
  role: "status"
}, $b = { key: 0 }, Cb = ["disabled", "onClick"], Ib = {
  key: 3,
  class: "vb-agent-plan"
}, _b = {
  key: 0,
  class: "vb-data-note"
}, Ab = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, Sb = {
  key: 2,
  class: "vb-agent-decision",
  "aria-label": "Agent 决策依据"
}, xb = { class: "vb-agent-decision-grid" }, Eb = { key: 0 }, Mb = { key: 1 }, Ub = { class: "vb-agent-plan-heading" }, Db = { class: "vb-eyebrow" }, jb = { key: 3 }, Nb = { class: "vb-data-note" }, Rb = { key: 0 }, Tb = { key: 1 }, Pb = { class: "vb-agent-items" }, Ob = { class: "vb-agent-item-title" }, Fb = ["onClick"], zb = ["disabled", "onClick"], Lb = { class: "vb-agent-grams" }, qb = ["value", "onInput"], Vb = { class: "vb-data-note" }, Bb = { class: "vb-agent-evidence" }, Jb = { class: "vb-agent-source" }, Gb = ["href"], Hb = { key: 1 }, Wb = { key: 0 }, Kb = {
  key: 6,
  class: "vb-agent-decision"
}, Yb = {
  key: 7,
  class: "vb-agent-notes"
}, Xb = {
  key: 8,
  class: "vb-agent-notes is-caution"
}, Qb = { class: "vb-agent-trace" }, Zb = { class: "vb-agent-confirm" }, eg = ["disabled"], tg = {
  __name: "MealPlanningAgent",
  props: { profile: Object, nutrition: Object, preferences: String, flags: Array, records: Array },
  emits: ["confirm"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = Zn("pushUndo", () => {
    }), { goal: r, date: u, meal: c, response: m, error: v, busy: f, progress: h, run: $, clear: p } = Nf();
    r.value = "结合我的就餐条件，安排一份食物多样、方便选择的下一餐";
    const w = Rt({ budget: "", avoids: "", preferences: n.preferences || "", exercise: "", availableFoods: [], onlyAvailable: !0 }), b = E(""), y = E(null), k = E(null);
    function S() {
      y.value.open = !0, k.value.open = !0, k.value.querySelector("input")?.focus();
    }
    const R = E(-1), D = E(!1), A = E(!1), M = E(!1), j = E(!0), q = E(!1), re = E(""), he = E(""), ee = E(""), W = E(""), ne = [["breakfast", "早餐"], ["lunch", "午餐"], ["dinner", "晚餐"], ["snack", "加餐"]], me = K(() => ee.value.trim() ? Cn(ee.value, 8) : []), Ie = K(() => pt((n.records || []).find((Z) => Z.date === u.value))), se = K(() => m.value?.status === "ready" ? m.value : null), Ve = K(() => (se.value?.plan.items || []).map((Z, P) => ({ id: "agent-" + P, foodId: Z.foodId, name: Z.name, grams: Z.grams, meal: Z.meal, group: de[Z.foodId]?.group || "snacks", source: "catalogue", estimated: !0, referenceConfirmed: !0 }))), oe = K(() => se.value?.cost || null), V = E(!1);
    let J = null, $e = 0;
    Ee(() => {
      clearTimeout(J), $e++;
    });
    const F = K(() => !se.value || V.value || se.value.validation?.valid === !1 || !se.value.confirmationId || !se.value.plan.items.length || oe.value?.status === "over_budget");
    pe([r, u, c, w, j, q, () => n.profile, () => n.records], () => {
      !f.value && m.value && p(), A.value = !1;
    }, { deep: !0 }), pe(() => n.preferences, (Z) => w.preferences = Z || "");
    function U(Z = W.value, P = 100) {
      const T = de[Z];
      if (re.value = "", !!T) {
        if (w.availableFoods.some((te) => te.foodId === T.key)) {
          re.value = "该食物已在备选中，请直接修改份量。";
          return;
        }
        if (w.availableFoods.length >= 12) {
          re.value = "最多加入12项备选食物。";
          return;
        }
        w.availableFoods.push({ foodId: T.key, name: T.name, grams: P, price: "" }), W.value = "", ee.value = "";
      }
    }
    function I({ foodId: Z, grams: P }) {
      if (f.value || se.value) return;
      const T = w.availableFoods.length;
      U(Z, P), w.availableFoods.length > T && (T || (w.onlyAvailable = !1));
    }
    pe(m, () => {
      R.value = -1;
    });
    async function ae(Z = null) {
      if (We("plan")) return;
      R.value = -1, re.value = "", A.value = !1, M.value = !1;
      let P;
      try {
        await it(w.availableFoods.map((De) => De.foodId));
        const te = { ...w, availableFoods: w.availableFoods.map((De) => ({ ...De })) };
        Z?.id === "expand_foods" && (te.onlyAvailable = !1), Z?.id === "review_avoids" && (te.avoids = ""), Z?.id === "review_budget" && (te.budget = ""), he.value = Z?.id ? `本次仅按“${Z.label}”重解；原条件未改动。` : "", P = $n(te), b.value && (P.preferences = [P.preferences, b.value].filter(Boolean).join("。").slice(0, 200));
        const ye = P.availableFoods.find((De) => $a(de[De.foodId], P.avoids).length);
        if (ye && P.onlyAvailable) throw Error("备选食物“" + ye.name + "”命中回避项，请先移除或修改条件。");
      } catch (te) {
        re.value = te.message;
        return;
      }
      const T = we();
      await $(n.profile, q.value ? { safetyFlags: (n.flags || []).filter((te) => ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"].includes(te)) } : void 0, { conditions: P, ...j.value ? { recordContext: { date: u.value, entries: Ie.value.map((te) => ({ foodId: te.foodId, name: te.name, grams: te.grams, meal: te.meal, referenceConfirmed: te.referenceConfirmed })) } } : {} }), T === we() && m.value?.status === "ready" && wn(T, "plan");
    }
    function Y() {
      F.value || A.value || (A.value = !0, i("confirm", { confirmationId: se.value.confirmationId, date: se.value.date, meal: se.value.meal, items: se.value.plan.items, onResult: (Z) => {
        A.value = Z.ok, Z.ok || (re.value = Z.error || "加入草稿失败，请重试。");
      } }));
    }
    function be() {
      const Z = se.value;
      if (!Z) return;
      M.value = !0, V.value = !0, Z.confirmationId = null, Z.validation = { ...Z.validation, valid: !1 }, Z.cost = null, Z.intake = null, Z.comparison = [];
      for (const T of Z.plan.items) T.portion = { energy: null, protein: null, carbs: null, fat: null };
      const P = ++$e;
      clearTimeout(J), J = setTimeout(async () => {
        if (!Z.plan.items.length) {
          V.value = !1, re.value = "方案至少需要一项食物。";
          return;
        }
        try {
          const T = await kt("meal-recalculate", { items: Z.plan.items.map((te) => ({ foodId: te.foodId, grams: te.grams })), conditions: Z.conditions, profile: n.profile });
          if (P !== $e || se.value !== Z) return;
          Z.validation = T.validation, Z.cost = T.cost, Z.intake = T.intake || null, Z.comparison = T.comparison || [], Z.confirmationId = T.confirmationId;
          for (const te of Z.plan.items) {
            const ye = T.items?.find((De) => De.foodId === te.foodId);
            ye && Object.assign(te, ye);
          }
          re.value = T.status === "invalid" ? T.validation.errors.join("；") : "";
        } catch (T) {
          P === $e && (re.value = T.message || "方案重新计算失败，请重试。");
        } finally {
          P === $e && (V.value = !1);
        }
      }, 350);
    }
    function Ue(Z, P) {
      !se.value || A.value || (se.value.plan.items[Z].grams = Number(P), be());
    }
    function Ae(Z) {
      R.value = -1;
      const P = se.value;
      if (!P || A.value) return;
      const [T] = P.plan.items.splice(Z, 1);
      T && (be(), d({ label: "移除方案食物", restore: () => {
        se.value === P && (P.plan.items.splice(Z, 0, T), be());
      } }));
    }
    function Ce(Z, { foodId: P, grams: T }) {
      const te = se.value, ye = de[P];
      if (!te || A.value || f.value || V.value || R.value !== Z || !ye?.source?.id) return;
      const De = te.plan.items, nt = De[Z];
      if (!nt || De.some((Xe) => Xe.foodId === P) || !Kt(ye, $n(te.conditions))) return;
      De[Z] = { ...nt, foodId: P, name: ye.name, grams: T, portion: { energy: null, protein: null, carbs: null, fat: null }, reason: "按试算结果替换，请核对份量与生熟状态。", sourceName: ye.source.name, source: ye.source.id, missing: ["energy", "protein", "carbs", "fat"].filter((Xe) => typeof ye.nutrients?.[Xe] != "number") };
      const Et = De[Z];
      R.value = -1, be(), d({ label: "替换方案食物", restore: () => {
        se.value !== te || A.value || De[Z] !== Et || De.some((Xe) => Xe.foodId === nt.foodId) || (De[Z] = nt, R.value = -1, be());
      } });
    }
    const ce = (Z) => typeof Z == "number" && Number.isFinite(Z) ? Z.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) : "暂无数据", Ne = K(() => {
      const Z = se.value;
      return Z ? [Z.plan.title, M.value ? "当前调整后的食物与份量" : Z.plan.summary, ...(Z.plan.cautions || []).slice(0, 2).map((P) => "需要核对：" + P), ...(Z.plan.items || []).map((P) => P.name + " " + P.grams + "克")].join("。") : "";
    });
    return (Z, P) => (s(), l("section", Rf, [
      e("header", Tf, [
        e("span", Pf, [
          L(H, {
            name: "sparkles",
            size: 21
          })
        ]),
        P[19] || (P[19] = e("div", null, [
          e("h2", { id: "meal-agent-title" }, "安排我的下一餐"),
          e("p", null, "说清预算和回避项，结合你的备选食物检索与计算。方案先核对，实际吃过后再记录。")
        ], -1))
      ]),
      e("form", {
        class: "vb-agent-form",
        onSubmit: Pe(ae, ["prevent"])
      }, [
        e("div", Of, [
          e("label", null, [
            P[20] || (P[20] = O("日期", -1)),
            ie(e("input", {
              "onUpdate:modelValue": P[0] || (P[0] = (T) => jn(u) ? u.value = T : null),
              type: "date",
              max: g(Me)(),
              disabled: g(f)
            }, null, 8, Ff), [
              [ke, g(u)]
            ])
          ]),
          e("label", null, [
            P[21] || (P[21] = O("餐次", -1)),
            ie(e("select", {
              "onUpdate:modelValue": P[1] || (P[1] = (T) => jn(c) ? c.value = T : null),
              disabled: g(f)
            }, [
              (s(), l(z, null, G(ne, ([T, te]) => e("option", {
                key: T,
                value: T
              }, o(te), 9, Lf)), 64))
            ], 8, zf), [
              [Je, g(c)]
            ])
          ]),
          e("label", null, [
            P[22] || (P[22] = O("预算（元，可选）", -1)),
            ie(e("input", {
              "onUpdate:modelValue": P[2] || (P[2] = (T) => w.budget = T),
              type: "number",
              min: "0.01",
              max: "1000",
              step: "0.01",
              placeholder: "例如20",
              disabled: g(f)
            }, null, 8, qf), [
              [ke, w.budget]
            ])
          ]),
          e("label", null, [
            P[23] || (P[23] = O("不吃的食物", -1)),
            ie(e("input", {
              "onUpdate:modelValue": P[3] || (P[3] = (T) => w.avoids = T),
              maxlength: "300",
              placeholder: "例如花生、香菜，用逗号分开",
              disabled: g(f)
            }, null, 8, Vf), [
              [ke, w.avoids]
            ])
          ])
        ]),
        e("div", Bf, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: g(f),
            onClick: P[4] || (P[4] = (T) => w.budget = "15")
          }, "预算15元", 8, Jf),
          (s(), l(z, null, G(["清淡", "素食偏好"], (T) => e("button", {
            key: T,
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: g(f),
            onClick: (te) => w.preferences = T
          }, o(T), 9, Gf)), 64)),
          e("span", null, "已选偏好：" + o(w.preferences || "未设置"), 1)
        ]),
        se.value ? C("", !0) : (s(), l("details", {
          key: 0,
          class: "vb-more-conditions",
          onToggle: P[5] || (P[5] = (T) => D.value = T.target.open)
        }, [
          P[24] || (P[24] = e("summary", null, "换菜试算 · 比较相同重量或相近能量", -1)),
          D.value ? (s(), fe(qs, {
            key: 0,
            conditions: w,
            disabled: g(f),
            onApply: I
          }, null, 8, ["conditions", "disabled"])) : C("", !0)
        ], 32)),
        e("details", {
          ref_key: "moreFields",
          ref: y,
          class: "vb-more-conditions"
        }, [
          P[34] || (P[34] = e("summary", null, "更多条件 · 目标、口味、运动与备选食物", -1)),
          e("label", Hf, [
            P[25] || (P[25] = e("span", null, "这餐想怎么安排？", -1)),
            ie(e("textarea", {
              "onUpdate:modelValue": P[6] || (P[6] = (T) => jn(r) ? r.value = T : null),
              rows: "2",
              maxlength: "500",
              disabled: g(f),
              placeholder: "例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐"
            }, null, 8, Wf), [
              [ke, g(r)]
            ])
          ]),
          e("div", Kf, [
            e("label", null, [
              P[26] || (P[26] = O("口味与饮食偏好", -1)),
              ie(e("input", {
                "onUpdate:modelValue": P[7] || (P[7] = (T) => w.preferences = T),
                maxlength: "200",
                placeholder: "例如清淡、喜欢家常菜",
                disabled: g(f)
              }, null, 8, Yf), [
                [ke, w.preferences]
              ])
            ]),
            e("label", null, [
              P[27] || (P[27] = O("运动情况（可选）", -1)),
              ie(e("input", {
                "onUpdate:modelValue": P[8] || (P[8] = (T) => w.exercise = T),
                maxlength: "200",
                placeholder: "例如今天散步；仅作背景，不自动开运动营养处方",
                disabled: g(f)
              }, null, 8, Xf), [
                [ke, w.exercise]
              ])
            ])
          ]),
          e("details", {
            ref_key: "foodFields",
            ref: k,
            class: "vb-campus-candidates"
          }, [
            P[32] || (P[32] = e("summary", null, "我能买到的食物与价格（可选）", -1)),
            P[33] || (P[33] = e("p", null, "从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。", -1)),
            e("div", Qf, [
              ie(e("input", {
                "onUpdate:modelValue": P[9] || (P[9] = (T) => ee.value = T),
                "aria-label": "搜索备选食物",
                placeholder: "搜索米饭、鸡肉、豆腐…",
                disabled: g(f),
                onInput: P[10] || (P[10] = (T) => W.value = "")
              }, null, 40, Zf), [
                [ke, ee.value]
              ]),
              ie(e("select", {
                "onUpdate:modelValue": P[11] || (P[11] = (T) => W.value = T),
                "aria-label": "选择具体食物",
                disabled: g(f) || !me.value.length
              }, [
                P[28] || (P[28] = e("option", {
                  value: "",
                  disabled: ""
                }, "选择具体品种与状态", -1)),
                (s(!0), l(z, null, G(me.value, (T) => (s(), l("option", {
                  key: T.key,
                  value: T.key
                }, o(T.name), 9, tb))), 128))
              ], 8, eb), [
                [Je, W.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: g(f) || !W.value,
                onClick: P[12] || (P[12] = (T) => U())
              }, "加入备选", 8, nb)
            ]),
            e("div", sb, [
              (s(!0), l(z, null, G(w.availableFoods, (T, te) => (s(), l("article", {
                key: T.foodId
              }, [
                e("strong", null, o(T.name), 1),
                e("label", null, [
                  P[29] || (P[29] = O("这份可食部（克）", -1)),
                  ie(e("input", {
                    "onUpdate:modelValue": (ye) => T.grams = ye,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    disabled: g(f)
                  }, null, 8, ab), [
                    [
                      ke,
                      T.grams,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("label", null, [
                  P[30] || (P[30] = O("这份已知价格（元）", -1)),
                  ie(e("input", {
                    "onUpdate:modelValue": (ye) => T.price = ye,
                    type: "number",
                    min: "0",
                    max: "1000",
                    step: "0.01",
                    placeholder: "未知则留空",
                    disabled: g(f)
                  }, null, 8, ob), [
                    [ke, T.price]
                  ])
                ]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  disabled: g(f),
                  onClick: (ye) => w.availableFoods.splice(te, 1)
                }, "移除", 8, lb)
              ]))), 128))
            ]),
            w.availableFoods.length ? (s(), l("label", ib, [
              ie(e("input", {
                "onUpdate:modelValue": P[13] || (P[13] = (T) => w.onlyAvailable = T),
                type: "checkbox",
                disabled: g(f)
              }, null, 8, rb), [
                [mt, w.onlyAvailable]
              ]),
              P[31] || (P[31] = e("span", null, "仅从这些备选食物中规划", -1))
            ])) : C("", !0)
          ], 512)
        ], 512),
        L(of, {
          onChoose: S,
          conditions: w,
          date: g(u),
          meal: g(c),
          records: t.records,
          busy: g(f),
          plan: se.value?.plan.items,
          onConfirm: P[14] || (P[14] = (T) => i("confirm", T)),
          onMemory: P[15] || (P[15] = (T) => b.value = T)
        }, null, 8, ["conditions", "date", "meal", "records", "busy", "plan"]),
        e("label", ub, [
          ie(e("input", {
            "onUpdate:modelValue": P[16] || (P[16] = (T) => j.value = T),
            type: "checkbox",
            disabled: g(f)
          }, null, 8, db), [
            [mt, j.value]
          ]),
          e("span", null, [
            O("使用所选日期的 " + o(Ie.value.length) + " 项已记录食物", 1),
            P[35] || (P[35] = e("small", null, "只发送食物、克数和餐次；备注、照片与聊天不随本次请求发送。", -1))
          ])
        ]),
        e("label", cb, [
          ie(e("input", {
            "onUpdate:modelValue": P[17] || (P[17] = (T) => q.value = T),
            type: "checkbox",
            disabled: g(f)
          }, null, 8, vb), [
            [mt, q.value]
          ]),
          P[36] || (P[36] = e("span", null, [
            O("本次附带我已选择的安全提醒"),
            e("small", null, "用于提示核对，不生成疾病或特殊生理人群的营养处方。")
          ], -1))
        ]),
        P[37] || (P[37] = e("p", { class: "vb-data-note" }, "点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。", -1)),
        re.value ? (s(), l("p", mb, o(re.value), 1)) : C("", !0),
        e("div", pb, [
          L(ds, { kind: "plan" }),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: g(f) || !g(r).trim() || g(We)("plan")
          }, [
            g(f) ? (s(), l("span", bb)) : (s(), fe(H, {
              key: 1,
              name: "sparkles",
              size: 16
            })),
            O(o(g(f) ? "正在等待真实检索与计算…" : se.value ? "按当前条件重新规划" : "生成待确认方案"), 1)
          ], 8, fb)
        ])
      ], 32),
      g(f) || g(h).length ? (s(), l("div", gb, [
        e("div", null, [
          e("strong", null, o(g(f) ? "正在执行；仅展示已完成步骤" : "本次实际执行记录"), 1),
          g(f) ? (s(), l("p", hb, "模型响应需要一些时间，完成的工具步骤会陆续显示。")) : C("", !0),
          e("ol", null, [
            (s(!0), l(z, null, G(g(h), (T, te) => (s(), l("li", { key: te }, [
              e("strong", null, o(T.label), 1),
              O(" · " + o(T.resultSummary), 1)
            ]))), 128))
          ])
        ])
      ])) : C("", !0),
      g(v) ? (s(), l("div", yb, [
        P[38] || (P[38] = e("strong", null, "没有生成可确认方案", -1)),
        e("p", null, o(g(v)), 1),
        e("button", {
          class: "vb-button vb-button-quiet",
          disabled: g(f) || g(We)("plan"),
          onClick: ae
        }, "保留条件并重试", 8, kb)
      ])) : C("", !0),
      g(m)?.status === "needs_evidence" ? (s(), l("div", wb, [
        e("p", null, o(g(m).message) + " 可展开“我能买到的食物”换一种具体食材。", 1),
        g(m).diagnostic?.conflicts?.length ? (s(), l("p", $b, "当前约束：" + o(g(m).diagnostic.conflicts.join("；")), 1)) : C("", !0),
        (s(!0), l(z, null, G(g(m).diagnostic?.suggestions || [], (T) => (s(), l("div", {
          key: T.id
        }, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: g(f) || !T.canFindCandidate,
            onClick: (te) => ae(T)
          }, o(T.label) + "后重解", 9, Cb),
          e("small", null, o(T.canFindCandidate ? "有目录候选，完整方案仍需重新校验" : "仍无目录候选"), 1)
        ]))), 128))
      ])) : C("", !0),
      se.value ? (s(), l("section", Ib, [
        he.value ? (s(), l("p", _b, o(he.value), 1)) : C("", !0),
        M.value ? (s(), l("p", Ab, o(V.value ? "服务端正在按当前份量重新计算；确认暂不可用。" : "修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。") + o(A.value ? "这批方案已加入草稿，请在饮食记录中继续修改。" : ""), 1)) : C("", !0),
        !M.value && se.value.validation ? (s(), l("section", Sb, [
          P[41] || (P[41] = e("h3", null, "Agent 决策卡", -1)),
          e("p", null, o(se.value.nutritionGap?.basis || "本次未提供可用的成人目标"), 1),
          e("div", xb, [
            e("div", null, [
              P[39] || (P[39] = e("strong", null, "全天剩余", -1)),
              se.value.nutritionGap?.gapAvailable ? (s(), l("ul", Eb, [
                (s(!0), l(z, null, G(se.value.nutritionGap.metrics, (T) => (s(), l("li", {
                  key: T.id
                }, o(T.name) + "：" + o(T.remaining === null ? "未知" : ce(T.remaining) + " " + T.unit), 1))), 128))
              ])) : (s(), l("p", Mb, o(se.value.nutritionGap?.reason), 1))
            ]),
            e("div", null, [
              P[40] || (P[40] = e("strong", null, "工具与校验", -1)),
              e("p", null, "已完成 " + o(se.value.trace.filter((T) => T.tool !== "read_context").length) + " 步工具与校验 · 修复 " + o(se.value.validation.repairCount) + " 轮", 1),
              e("ul", null, [
                (s(!0), l(z, null, G(se.value.validation.checks, (T) => (s(), l("li", {
                  key: T.id
                }, o(T.label) + "：" + o(T.status === "pass" ? "通过" : T.status === "warn" ? "需核对" : "未通过") + " · " + o(T.detail), 1))), 128))
              ])
            ])
          ])
        ])) : C("", !0),
        e("div", Ub, [
          e("div", null, [
            e("p", Db, "待确认 · " + o(se.value.date) + " · " + o(ne.find((T) => T[0] === se.value.meal)?.[1]), 1),
            e("h3", null, o(se.value.plan.title), 1)
          ]),
          P[42] || (P[42] = e("span", { class: "vb-pill" }, "确认后只加入草稿", -1))
        ]),
        M.value ? C("", !0) : (s(), l("p", jb, o(se.value.plan.summary), 1)),
        L(ca, {
          text: Ne.value,
          label: "播报方案摘要"
        }, null, 8, ["text"]),
        e("p", Nb, "本次使用 " + o(se.value.contextSummary.itemCount) + " 项已记录食物；" + o(se.value.contextSummary.targetsAvailable ? "已结合档案估算目标" : "档案不完整或不适用成人目标，本次不比较成人配额") + "。记录不保证涵盖全天。", 1),
        oe.value ? (s(), l("div", {
          key: 4,
          class: Se(["vb-campus-cost", { "is-caution": oe.value.status === "over_budget" }])
        }, [
          e("h4", null, o(oe.value.complete ? "按录入价格估算：约 ¥" + ce(oe.value.total) : "价格待确认"), 1),
          oe.value.budget !== null ? (s(), l("p", Rb, "本餐预算 ¥" + o(oe.value.budget) + " · " + o(oe.value.status === "within_budget" ? "按已录入价格估算在预算内" : oe.value.status === "over_budget" ? "当前份量估算超预算，请调整后再确认" : "价格不完整，暂不能判断是否符合预算"), 1)) : C("", !0),
          oe.value.complete ? C("", !0) : (s(), l("p", Tb, "已知价格小计约 ¥" + o(ce(oe.value.knownSubtotal)) + "，其余食物未计价。", 1)),
          e("small", null, o(oe.value.basis) + "。" + o(oe.value.availability) + "。", 1)
        ], 2)) : C("", !0),
        e("div", Pb, [
          (s(!0), l(z, null, G(se.value.plan.items, (T, te) => (s(), l("article", {
            key: T.foodId,
            class: "vb-agent-item"
          }, [
            e("div", Ob, [
              e("div", null, [
                L(us, {
                  food: g(de)[T.foodId],
                  class: "vb-plan-photo",
                  label: !1
                }, null, 8, ["food"]),
                e("h4", null, o(g(_n)(g(de)[T.foodId])), 1),
                e("small", null, o(g(An)(g(de)[T.foodId])), 1),
                e("p", null, o(T.reason), 1)
              ]),
              e("button", {
                type: "button",
                class: "vb-text-button",
                onClick: (ye) => Ae(te)
              }, "移除", 8, Fb)
            ]),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: g(f) || A.value || V.value,
              onClick: (ye) => R.value = te
            }, "换一道", 8, zb),
            R.value === te ? (s(), fe(qs, {
              key: 0,
              items: se.value.plan.items,
              index: te,
              conditions: se.value.conditions,
              disabled: g(f) || A.value || V.value,
              onClose: P[18] || (P[18] = (ye) => R.value = -1),
              onApply: (ye) => Ce(te, ye)
            }, null, 8, ["items", "index", "conditions", "disabled", "onApply"])) : C("", !0),
            e("label", Lb, [
              P[43] || (P[43] = O("可食部估算克数", -1)),
              e("input", {
                value: T.grams,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                onInput: (ye) => Ue(te, ye.target.value)
              }, null, 40, qb),
              P[44] || (P[44] = O("克", -1))
            ]),
            e("p", Vb, "本项费用：" + o(oe.value?.breakdown[te]?.cost == null ? "价格未知" : "约 ¥" + ce(oe.value.breakdown[te].cost)), 1),
            e("div", Bb, [
              (s(), l(z, null, G([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (ye) => e("small", {
                key: ye.id
              }, o(ye.name) + " " + o(ce(T.portion[ye.id])) + o(T.portion[ye.id] !== null ? " " + ye.unit : ""), 1)), 64))
            ]),
            e("details", Jb, [
              P[46] || (P[46] = e("summary", null, "查看这份食物的依据", -1)),
              e("p", null, "状态：" + o(g(de)[T.foodId]?.state), 1),
              e("p", null, [
                P[45] || (P[45] = O("来源：", -1)),
                g(de)[T.foodId]?.source ? (s(), l("a", {
                  key: 0,
                  href: g(de)[T.foodId].source.url,
                  target: "_blank",
                  rel: "noopener"
                }, o(T.sourceName) + " · " + o(T.source), 9, Gb)) : (s(), l("span", Hb, "暂无可核验成分数据"))
              ]),
              e("p", null, o(g(de)[T.foodId]?.source?.description), 1),
              P[47] || (P[47] = e("p", null, "每100克可食部 × 当前克数 ÷ 100。克数是规划估算，营养数据不是身体检测结果。", -1)),
              T.missing.length ? (s(), l("p", Wb, "缺失指标：" + o(T.missing.join("、")), 1)) : C("", !0)
            ])
          ]))), 128))
        ]),
        M.value ? se.value.intake && !V.value ? (s(), l("div", Kb, [
          P[48] || (P[48] = e("strong", null, "服务端重算小计", -1)),
          (s(), l(z, null, G([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水化合物", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (T) => e("p", {
            key: T.id
          }, o(T.name) + "：" + o(ce(se.value.intake.totals[T.id]?.value)) + " " + o(T.unit) + o(se.value.intake.totals[T.id]?.complete ? "" : " · 数据不完整"), 1)), 64))
        ])) : C("", !0) : (s(), fe(os, {
          key: 5,
          entries: Ve.value,
          targets: t.nutrition || {},
          compact: "",
          details: ""
        }, null, 8, ["entries", "targets"])),
        P[53] || (P[53] = e("p", { class: "vb-data-note" }, "原始工具记录对应生成时的方案；编辑后以服务端重算为准。本餐占每日目标的比例不能证明全天达标。", -1)),
        !M.value && se.value.plan.suggestions.length ? (s(), l("div", Yb, [
          P[49] || (P[49] = e("h4", null, "执行建议", -1)),
          e("ul", null, [
            (s(!0), l(z, null, G(se.value.plan.suggestions, (T) => (s(), l("li", { key: T }, o(T), 1))), 128))
          ])
        ])) : C("", !0),
        !M.value && se.value.plan.cautions.length ? (s(), l("div", Xb, [
          P[50] || (P[50] = e("h4", null, "需要核对", -1)),
          e("ul", null, [
            (s(!0), l(z, null, G(se.value.plan.cautions, (T) => (s(), l("li", { key: T }, o(T), 1))), 128))
          ])
        ])) : C("", !0),
        e("details", Qb, [
          P[51] || (P[51] = e("summary", null, "原始工具调用与版本", -1)),
          e("ol", null, [
            (s(!0), l(z, null, G(se.value.trace, (T, te) => (s(), l("li", { key: te }, [
              e("strong", null, o(T.label), 1),
              O(" · " + o(T.inputSummary) + " · " + o(T.resultSummary), 1)
            ]))), 128))
          ]),
          e("small", null, o(g(xt)(se.value.model)) + " · " + o(se.value.dataVersion) + " · " + o(new Date(se.value.generatedAt).toLocaleString("zh-CN")), 1)
        ]),
        L(Xs),
        e("div", Zb, [
          P[52] || (P[52] = e("p", null, "仅在确认后加入“本次选择”。实际吃过后，在饮食记录中核对并保存当天记录。", -1)),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: A.value || F.value,
            onClick: Y
          }, o(A.value ? "已加入草稿" : "确认并加入饮食草稿"), 9, eg)
        ])
      ])) : C("", !0)
    ]));
  }
}, ng = /* @__PURE__ */ Fe(tg, [["__scopeId", "data-v-41b162db"]]), sg = { class: "vb-page-title" }, ag = {
  key: 0,
  class: "vb-glass vb-plan-context"
}, og = { class: "vb-glass vb-record-prompt" }, lg = /* @__PURE__ */ Ct({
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
    return (a, n) => (s(), l(z, null, [
      e("div", sg, [
        n[4] || (n[4] = e("div", null, [
          e("h1", null, "膳食方案"),
          e("p", null, "结合身体档案、饮食记录与就餐条件，安排更适合自己的下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-soft",
          onClick: n[0] || (n[0] = (i) => a.$emit("navigate", "profile"))
        }, "调整档案与饮食偏好")
      ]),
      t.nutrition ? C("", !0) : (s(), l("section", ag, [...n[5] || (n[5] = [
        e("div", null, [
          e("h2", null, "可以先选餐，再逐步完善档案"),
          e("p", null, "身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。")
        ], -1)
      ])])),
      L(ng, {
        profile: t.profile || void 0,
        nutrition: t.nutrition || void 0,
        preferences: t.preferences,
        flags: t.flags,
        records: t.records,
        onConfirm: n[1] || (n[1] = (i) => a.$emit("add-plan", i))
      }, null, 8, ["profile", "nutrition", "preferences", "flags", "records"]),
      e("section", og, [
        n[6] || (n[6] = e("div", null, [
          e("h3", null, "从下一餐，回到真实记录"),
          e("p", null, "方案不代表已经吃过；食物、配料、价格与实际份量需要你核对。")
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
function ig(t, a = Me()) {
  const n = /* @__PURE__ */ new Map();
  for (const i of t || []) {
    const d = (Date.parse(a) - Date.parse(i.date)) / 864e5;
    !Number.isInteger(d) || d < 1 || d > 56 || n.set(d, Gt(pt(i)).totals);
  }
  return ["energy", "protein", "carbs", "fat"].map((i) => {
    const d = Array.from({ length: 8 }, (c, m) => {
      const v = [];
      for (let f = 1; f <= 7; f++) {
        const h = n.get((7 - m) * 7 + f)?.[i];
        h?.complete && !h.range && Number.isFinite(h.value) && v.push(h.value);
      }
      return { n: v.length, mean: v.length >= 4 ? v.reduce((f, h) => f + h, 0) / v.length : null };
    });
    function r(c) {
      const m = d.slice(c - 3, c);
      return m.some((v) => v.mean === null) ? null : m.reduce((v, f, h) => v + f.mean * (h + 1), 0) / 6;
    }
    const u = [];
    for (let c = 3; c < 8; c++) {
      const m = r(c);
      m !== null && d[c].mean !== null && u.push(Math.abs(d[c].mean - m));
    }
    return { key: i, weeks: d, next: r(8), samples: u.length, mae: u.length ? u.reduce((c, m) => c + m, 0) / u.length : null };
  });
}
const rg = { class: "vb-glass weekly" }, ug = { class: "metrics" }, dg = { class: "columns" }, cg = ["title"], vg = { key: 0 }, mg = {
  __name: "WeeklyForecast",
  setup(t) {
    const { state: a } = In(), n = K(() => ig(a.records)), i = { energy: "能量 kcal", protein: "蛋白质 g", carbs: "碳水 g", fat: "脂肪 g" };
    return (d, r) => (s(), l("section", rg, [
      r[0] || (r[0] = e("h2", null, "我的饮食趋势 · 近 8 周", -1)),
      r[1] || (r[1] = e("p", null, "截至昨天，按连续 7 天分组，从左到右显示记录日均值。每周至少 4 天有完整数值才绘制，空缺不补零。", -1)),
      e("div", ug, [
        (s(!0), l(z, null, G(n.value, (u) => (s(), l("article", {
          key: u.key
        }, [
          e("strong", null, o(i[u.key]), 1),
          e("div", dg, [
            (s(!0), l(z, null, G(u.weeks, (c, m) => (s(), l("span", {
              key: m,
              title: "前 " + (8 - m) + " 周 · " + c.n + " 天",
              style: Ht({ "--h": (c.mean || 0) * 100 / Math.max(1, ...u.weeks.map((v) => v.mean || 0)) + "%" })
            }, o(c.mean === null ? "—" : Math.round(c.mean)), 13, cg))), 128))
          ]),
          e("b", null, o(u.next === null ? "近 3 周记录不足，暂不预测" : "未来 7 天记录日均预测 " + u.next.toFixed(1)), 1),
          u.samples ? (s(), l("p", vg, "历史回测 " + o(u.samples) + " 周 · 平均绝对误差 " + o(u.mae.toFixed(1)), 1)) : C("", !0)
        ]))), 128))
      ]),
      r[2] || (r[2] = e("small", null, "近三周均值按 1∶2∶3 加权，近期权重更高。仅反映已记录食物，排除营养值缺失或含估算区间的日期。预测不代表营养目标或健康结论。", -1))
    ]));
  }
}, pg = /* @__PURE__ */ Fe(mg, [["__scopeId", "data-v-377358b6"]]), fg = { class: "vb-page-title" }, bg = { class: "vb-glass vb-profile-details" }, gg = { class: "vb-section-heading" }, hg = { class: "vb-pill" }, yg = { key: 0 }, kg = { key: 1 }, wg = { class: "vb-profile-settings" }, $g = { class: "vb-glass" }, Cg = { class: "vb-section-heading" }, Ig = { class: "vb-field" }, _g = ["value"], Ag = { class: "vb-glass" }, Sg = { class: "vb-section-heading" }, xg = ["checked", "onChange"], Eg = {
  __name: "ProfilePage",
  props: { profile: Object, nutrition: Object, flags: Array, preferences: String },
  emits: ["edit", "update:flags", "update:preferences"],
  setup(t, { emit: a }) {
    const n = t, i = K(() => es.find((c) => c.key === n.profile.activity)), d = a, r = ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"];
    function u(c, m, v) {
      d("update:flags", m ? [...v, c] : v.filter((f) => f !== c));
    }
    return (c, m) => (s(), l(z, null, [
      e("div", fg, [
        m[3] || (m[3] = e("div", null, [
          e("h1", null, "个人档案"),
          e("p", null, "身体档案支持整体跳过。主页支持0—120岁年龄段参考卡片；婴幼儿、青少年和高龄采用对应分组并注明范围，资料缺失时保持未知。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: m[0] || (m[0] = (v) => c.$emit("edit"))
        }, [
          L(H, {
            name: "edit",
            size: 17
          }),
          m[2] || (m[2] = O("修改基础档案", -1))
        ])
      ]),
      e("section", bg, [
        e("div", gg, [
          m[4] || (m[4] = e("h2", null, "基础信息", -1)),
          e("span", hg, o(g(Te) ? g(dn) === "synced" ? "账号已同步" : "本机保存 · 账号同步状态见账号面板" : "游客本地保存"), 1)
        ]),
        e("dl", null, [
          e("div", null, [
            m[5] || (m[5] = e("dt", null, "生理性别", -1)),
            e("dd", null, o(t.profile.sex === "male" ? "男性" : t.profile.sex === "female" ? "女性" : "未填写"), 1)
          ]),
          e("div", null, [
            m[6] || (m[6] = e("dt", null, "年龄", -1)),
            e("dd", null, o(t.profile.age == null || t.profile.age === "" ? "未填写" : `${t.profile.age} 岁`), 1)
          ]),
          t.profile.age === 0 ? (s(), l("div", yg, [
            m[7] || (m[7] = e("dt", null, "月龄", -1)),
            e("dd", null, o(t.profile.ageMonths == null || t.profile.ageMonths === "" ? "未填写" : t.profile.ageMonths + " 个月"), 1)
          ])) : C("", !0),
          t.profile.physiologicalStage && t.profile.physiologicalStage !== "general" ? (s(), l("div", kg, [
            m[8] || (m[8] = e("dt", null, "生理阶段", -1)),
            e("dd", null, o({ pregnant: "孕期", lactating: "哺乳期", special: "需专业评估" }[t.profile.physiologicalStage]), 1)
          ])) : C("", !0),
          e("div", null, [
            m[9] || (m[9] = e("dt", null, "身高", -1)),
            e("dd", null, o(t.profile.height == null || t.profile.height === "" ? "未填写" : `${t.profile.height} cm`), 1)
          ]),
          e("div", null, [
            m[10] || (m[10] = e("dt", null, "体重", -1)),
            e("dd", null, o(t.profile.weight == null || t.profile.weight === "" ? "未填写" : `${t.profile.weight} kg`), 1)
          ]),
          e("div", null, [
            m[11] || (m[11] = e("dt", null, "每日活动", -1)),
            e("dd", null, o(i.value?.label || "未填写"), 1)
          ]),
          e("div", null, [
            m[12] || (m[12] = e("dt", null, "活动系数", -1)),
            e("dd", null, o(i.value ? "× " + i.value.factor : "未填写"), 1)
          ])
        ])
      ]),
      e("div", wg, [
        e("section", $g, [
          e("div", Cg, [
            m[13] || (m[13] = e("div", null, [
              e("h2", null, "饮食偏好"),
              e("p", null, "记下喜欢、回避或需要核对的食物")
            ], -1)),
            L(H, { name: "bowl" })
          ]),
          e("label", Ig, [
            m[14] || (m[14] = e("span", { class: "vb-sr-only" }, "饮食偏好备注", -1)),
            e("textarea", {
              value: t.preferences,
              rows: "5",
              maxlength: "200",
              placeholder: "如：偏爱家常菜，不喜欢香菜…",
              onInput: m[1] || (m[1] = (v) => c.$emit("update:preferences", v.target.value))
            }, null, 40, _g)
          ]),
          m[15] || (m[15] = e("p", { class: "vb-section-note" }, "用于饮食备忘和下一餐默认偏好；显式忌口请在规划中单独填写，不能自动验证过敏原。", -1))
        ]),
        e("section", Ag, [
          e("div", Sg, [
            m[16] || (m[16] = e("div", null, [
              e("h2", null, "需要谨慎核对的情况"),
              e("p", null, "可选，用于显示相应安全提醒")
            ], -1)),
            L(H, { name: "shield" })
          ]),
          (s(), l(z, null, G(r, (v) => e("label", {
            key: v,
            class: "vb-check-row"
          }, [
            e("input", {
              type: "checkbox",
              checked: t.flags.includes(v),
              onChange: (f) => u(v, f.target.checked, t.flags)
            }, null, 40, xg),
            e("span", null, o(v), 1)
          ])), 64)),
          m[17] || (m[17] = e("p", { class: "vb-section-note" }, "勾选孕期或哺乳期后暂停通用目标，需匹配专门参考；其他标记用于提醒核对，不自动调整处方。", -1)),
          m[18] || (m[18] = e("p", { class: "vb-section-note" }, "保存饮食记录后自动生成 AI 分析；调用按会员页积分规则计费。", -1)),
          m[19] || (m[19] = e("p", { class: "vb-section-note" }, "选择照片后自动识别食物并估算重量，核对后确认加入记录。", -1))
        ])
      ]),
      L(pg)
    ], 64));
  }
}, Mg = /* @__PURE__ */ JSON.parse('{"version":3,"kind":"真实模型同题 A/B","status":"已运行","generatedAt":"2026-12-12T11:44:40.327Z","provider":"api.deepseek.com","model":"deepseek-flash","paired":{"improved":1,"regressed":2,"bothPass":27,"bothMiss":0},"plannedPairs":30,"completePairs":30,"positivePairs":27,"without":{"responses":30,"keywordMatches":29,"unknownCitationCount":0,"expectedCitationCount":0},"with":{"responses":30,"keywordMatches":28,"unknownCitationCount":0,"expectedCitationCount":27},"results":[{"id":"q01","question":"如何安排下一餐，做到均衡饮食？","expectedId":"diet-principles","evidenceIds":["diet-principles"],"without":{"answer":"均衡饮食的下一餐可参考：主食优先全谷物或杂豆（如糙米、燕麦、全麦），占餐盘约1/4；蛋白质选鱼、禽、蛋、瘦肉或豆制品，约1/4；蔬菜占约1/2，深色蔬菜为主，搭配少量水果。控制油盐糖，少油炸和含糖饮料，按需调整份量。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"下一餐可按“食物多样、合理搭配”来安排：主食尽量包含全谷或杂豆，搭配足量蔬菜和适量水果，并加入奶类或大豆制品；鱼、禽、蛋、瘦肉适量搭配，注意少盐、少油、少糖，规律进餐并足量饮水。具体份量需结合个人情况，本内容为一般搭配原则，不是个体治疗处方。","citations":["diet-principles"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q02","question":"膳食指南的八条准则有哪些？","expectedId":"diet-principles","evidenceIds":["diet-principles"],"with":{"answer":"膳食指南的八条准则为：1. 食物多样，合理搭配；2. 吃动平衡，关注健康体重；3. 关注蔬果、奶类、全谷和大豆；4. 鱼禽蛋瘦肉适量搭配；5. 关注盐、油、糖和饮酒；6. 规律进餐、足量饮水；7. 会烹会选，阅读食品标签；8. 分餐与减少浪费。这些是一般搭配原则，不是个体治疗处方。","citations":["diet-principles"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"《中国居民膳食指南（2022）》提出八条平衡膳食准则：一、食物多样，合理搭配；二、吃动平衡，健康体重；三、多吃蔬果、奶类、全谷、大豆；四、适量吃鱼、禽、蛋、瘦肉；五、少盐少油，控糖限酒；六、规律进餐，足量饮水；七、会烹会选，会看标签；八、公筷分餐，杜绝浪费。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q03","question":"为什么要做到食物多样？","expectedId":"diet-rule-1","evidenceIds":["diet-rule-1"],"without":{"answer":"食物多样有助于获得更全面的营养素，降低单一食物带来的营养不足风险，并有利于维持膳食平衡和长期健康。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"食物多样、合理搭配是膳食准则的第一条，核心在于通过摄入多种类食物来更全面地获取不同营养素，避免长期单一饮食带来的营养不均衡。具体搭配请结合个人情况咨询专业人员。","citations":["diet-rule-1"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q04","question":"吃动平衡和体重管理属于哪条？","expectedId":"diet-rule-2","evidenceIds":["diet-rule-2"],"with":{"answer":"吃动平衡和体重管理属于膳食准则第 2 条：吃动平衡，关注健康体重。","citations":["diet-rule-2"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"该问题不在本知识库范围内，无法确认“吃动平衡和体重管理”具体属于哪一条。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q05","question":"指南如何提到蔬果和全谷？","expectedId":"diet-rule-3","evidenceIds":["diet-rule-3"],"without":{"answer":"当前知识库中没有可用的指南证据，无法说明指南对蔬果和全谷的具体表述。一般营养知识中，蔬果和全谷通常被建议作为日常膳食的重要组成部分，但具体推荐量需参考相应指南原文。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"公开膳食准则第3条提到应关注蔬果、奶类、全谷和大豆。","citations":["diet-rule-3"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q06","question":"鱼禽蛋瘦肉怎样搭配？","expectedId":"diet-rule-4","evidenceIds":["diet-rule-4"],"with":{"answer":"鱼、禽、蛋、瘦肉可适量搭配食用，注意总量适度、种类轮换，避免单一或过量。具体份量需结合个人情况，本知识库不提供个体化处方。","citations":["diet-rule-4"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"鱼、禽、蛋、瘦肉可搭配食用，建议每日适量、种类轮换：鱼禽肉优先，蛋每日约1个，瘦肉适量；烹调以蒸煮炖为主，少油炸腌制，并搭配蔬菜和全谷物。具体份量可参考膳食指南。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q07","question":"盐油糖和饮酒要留意什么？","expectedId":"diet-rule-5","evidenceIds":["diet-rule-5"],"without":{"answer":"盐油糖和饮酒的注意事项：盐建议每日不超过5克，少吃高盐加工食品；油以植物油为主，控制总量，少吃油炸食品；添加糖建议每日不超过25克，少喝含糖饮料。饮酒方面，最安全的做法是不饮酒；如饮酒应限量，并避免空腹饮酒。以上为一般健康知识，具体请咨询专业人员。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"日常饮食中应留意控制盐、油、糖的摄入量，并注意饮酒问题；具体限量建议参考权威膳食指南，本回答不是个体治疗处方。","citations":["diet-rule-5"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q08","question":"规律进餐与饮水属于什么建议？","expectedId":"diet-rule-6","evidenceIds":["diet-rule-6"],"with":{"answer":"属于膳食准则第6条的建议：规律进餐、足量饮水。该内容为公开膳食准则的本地整理，不是个体治疗处方。","citations":["diet-rule-6"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"规律进餐与饮水属于一般性健康生活方式建议，强调定时定量进食和充足饮水，有助于维持正常生理功能。具体建议应结合个人情况，本知识库不提供个体化指导。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q09","question":"怎样会烹会选和阅读食品标签？","expectedId":"diet-rule-7","evidenceIds":["diet-rule-7"],"without":{"answer":"会选：优先选新鲜、少加工的食物，比较同类食品时看配料表和营养成分表，关注能量、蛋白质、脂肪、碳水化合物、钠等含量，并结合食用量判断。会烹：多用蒸、煮、炖、快炒，少油炸和重盐重糖调味，控制油盐糖用量。阅读食品标签：先看配料表（按加入量递减排列），再看营养成分表（每100克/毫升或每份的含量及NRV%），注意生产日期、保质期、贮存条件和致敏原信息。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"“会烹会选、阅读食品标签”是膳食准则第7条的核心：选购时先看食品标签，关注配料表与营养成分表，比较同类食品；烹调时多采用蒸、煮、炖等少油少盐方式，减少油炸和过度加工，并注意控制份量。","citations":["diet-rule-7"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q10","question":"分餐和减少浪费在指南中吗？","expectedId":"diet-rule-8","evidenceIds":["diet-rule-8"],"with":{"answer":"是的，公开膳食准则第 8 条涉及分餐与减少浪费。","citations":["diet-rule-8"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"现有证据为空，无法确认分餐和减少浪费是否被具体指南收录。一般知识层面，中国居民膳食指南提倡公筷分餐、按需备餐以减少浪费，但具体表述请以正式指南原文为准。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q11","question":"RNI 和 AI 参考摄入量是什么意思？","expectedId":"reference-terms","evidenceIds":["reference-terms","dri-ai"],"without":{"answer":"RNI（推荐摄入量）指满足某一特定性别、年龄及生理状况群体中绝大多数（约97%-98%）个体需要的每日摄入水平，可作为个体摄入目标。AI（适宜摄入量）是在缺乏足够科学数据确定RNI时，通过观察或实验设定的摄入水平，通常基于健康人群的摄入量估计，作为参考而非精确需求值。两者均为膳食营养素参考摄入量体系中的指标。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"RNI 是推荐摄入量，主要作为膳食评价和计划的参考，不是补充剂剂量。AI 是适宜摄入量，其制定依据与 RNI 不同；摄入低于 AI 不直接证明不足。两者都属于参考摄入量术语，不能凭单日记录判断个体缺乏。","citations":["reference-terms","dri-ai"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q12","question":"EAR 平均需要量是什么意思？","expectedId":"dri-ear","evidenceIds":["dri-ear","reference-terms"],"with":{"answer":"EAR 是平均需要量，指某一营养素满足特定人群半数个体需要的摄入水平。它用于群体膳食评估，不能凭单日记录判断个体是否缺乏。","citations":["dri-ear","reference-terms"],"keywordMatch":false,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"EAR（平均需要量）是营养素参考摄入量体系中的一项指标，指满足某一特定性别、年龄及生理状况群体中50%个体需要量的摄入水平。它常用于评估群体摄入不足的概率，也是制定推荐摄入量（RNI）的基础。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q13","question":"RNI 推荐摄入量是补充剂剂量吗？","expectedId":"dri-rni","evidenceIds":["dri-rni","reference-terms"],"without":{"answer":"不是。RNI（推荐摄入量）是用于指导人群膳食摄入的参考值，旨在满足绝大多数健康个体的营养需要，并非补充剂推荐剂量。补充剂剂量需结合个体情况、膳食摄入及专业评估确定。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"不是。RNI 是推荐摄入量，用于膳食评价和计划，不是补充剂剂量。","citations":["dri-rni","reference-terms"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q14","question":"AI 适宜摄入量低了就一定缺乏吗？","expectedId":"dri-ai","evidenceIds":["dri-ai","reference-terms"],"with":{"answer":"不一定。AI 是适宜摄入量，其制定依据与 RNI 不同；摄入低于 AI 不直接证明不足，不能仅凭这一点判断缺乏。","citations":["dri-ai","reference-terms"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"不一定。适宜摄入量（AI）是当缺乏足够数据确定平均需要量时设定的参考值，低于AI并不直接等于缺乏，需结合个体长期摄入、临床指标和缺乏症状综合判断。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q15","question":"UL 可耐受最高摄入量能当目标吗？","expectedId":"dri-ul","evidenceIds":["dri-ul","reference-terms"],"without":{"answer":"不能。可耐受最高摄入量（UL）是每日摄入该营养素对一般人群中几乎所有个体都不至于引起健康危害的最高量，属于安全上限而非推荐目标。营养目标应参考推荐摄入量或适宜摄入量；日常摄入通常应低于 UL，无需刻意达到 UL。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"不能。UL（可耐受最高摄入量）是风险边界，用来提示摄入过高的潜在风险，不能作为推荐或目标摄入量。","citations":["dri-ul","reference-terms"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q16","question":"只记录一天能判断营养缺乏吗？","expectedId":"dri-one-day","evidenceIds":["dri-one-day"],"with":{"answer":"不能。单日记录受当天饮食波动影响，无法反映长期摄入水平，因此不能据此判断营养缺乏；需结合多日记录和整体膳食情况评估。","citations":["dri-one-day"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"不能。仅记录一天饮食无法可靠判断营养缺乏，因为营养状况受长期摄入、吸收、消耗和个体差异影响，通常需要结合多日膳食记录、体格检查、生化指标和临床症状综合评估。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q17","question":"参考摄入量是 2023 版吗？","expectedId":"dri-edition","evidenceIds":["dri-edition","reference-terms"],"without":{"answer":"本知识库未收录关于参考摄入量版本的信息，无法确认是否为2023版。建议查阅中国营养学会发布的官方文件。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"是，本地参考量标注为中国居民膳食营养素参考摄入量 2023 版。","citations":["dri-edition"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q19","question":"Mifflin 原研究覆盖什么年龄？","expectedId":"mifflin-study-age","evidenceIds":["mifflin-study-age","resting-energy"],"with":{"answer":"Mifflin–St Jeor 原研究对象为 19—78 岁；超出该范围需说明外推限制。","citations":["mifflin-study-age","resting-energy"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"Mifflin-St Jeor 方程原始研究（1990年）的验证人群为19–78岁的成年人。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q20","question":"公式估算等于代谢检测吗？","expectedId":"mifflin-estimate","evidenceIds":["mifflin-estimate"],"without":{"answer":"不等于。公式估算（如Mifflin-St Jeor、Harris-Benedict等）是基于人群统计模型推算能量消耗，属于预测值，存在个体误差；代谢检测（如间接测热法）是直接测量实际耗氧量和二氧化碳产量来计算能量消耗，更接近个体真实值。两者用途不同，公式估算适合一般参考，代谢检测适合需要精确评估的情况。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"不等于。公式（如Mifflin-St Jeor）给出的是对静息能量消耗的估算值，并非实际代谢检测结果，不能替代间接测热法等身体检测。","citations":["mifflin-estimate"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q21","question":"BMR 和 TDEE 能直接当同一个数吗？","expectedId":"mifflin-vs-daily","evidenceIds":["mifflin-vs-daily","resting-energy"],"with":{"answer":"不能。BMR（基础代谢率）通常指静息状态下的能量消耗，而TDEE（每日总能量消耗）还包括活动消耗，因此TDEE一般高于BMR，两者不能直接当作同一个数。","citations":["mifflin-vs-daily","resting-energy"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"不能。BMR（基础代谢率）是维持基本生命活动所需的最低能量，而TDEE（每日总能量消耗）包含BMR加上日常活动、运动及食物热效应等消耗，通常TDEE高于BMR，两者不是同一个数。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q23","question":"Schofield 是按年龄分组能量公式吗？","expectedId":"schofield-formula","evidenceIds":["schofield-formula"],"without":{"answer":"Schofield 公式是按年龄和性别分组估算基础代谢率（BMR）的常用预测方程，不同年龄段使用不同系数。具体应用需结合个体情况，建议咨询专业人员。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"是的。Schofield 公式按年龄和性别分组，用体重估算基础能量消耗，常见分组包括婴幼儿、儿童、青少年和成人等。","citations":["schofield-formula"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q25","question":"USDA SR28 是哪个食物数据库版本？","expectedId":"usda-dataset","evidenceIds":["usda-dataset"],"with":{"answer":"USDA SR28 指 USDA National Nutrient Database for Standard Reference 第28版，本地接入的 ABBREV 数据文件为 2016 年 5 月修订版。","citations":["usda-dataset"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"USDA SR28 指美国农业部（USDA）国家营养数据库标准参考（Standard Reference）第28版，是2015—2016年前后发布的食物成分数据库版本。本知识库未收录该数据库的详细说明。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q26","question":"食物营养每100克可食部是什么意思？","expectedId":"usda-basis","evidenceIds":["usda-basis"],"without":{"answer":"“每100克可食部”指食物去掉不可食用部分（如骨头、果核、皮壳等）后，按可食用部分计算，每100克所含的营养素量。例如带骨肉需先剔除骨头，只计算实际能吃部分的重量。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"“每100克可食部”指去掉不可食用部分（如骨头、果核、皮壳等）后，按可食用部分的重量计算，每100克食物所含的营养素数值。使用时需注意与称重口径一致，换算餐食前应核对称重方式。","citations":["usda-basis"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q27","question":"查询食物为什么要保留 NDB 编号？","expectedId":"usda-sample","evidenceIds":["usda-sample"],"with":{"answer":"保留 NDB 编号是为了把食物营养值定位到明确的原始样本，避免不同食物或版本之间混淆；本地同时保留原始 NDB ID 与英文描述，便于追溯和核对具体食物。","citations":["usda-sample"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"保留 NDB 编号主要是为了在食物成分数据库中唯一、稳定地标识一种食物，便于跨表关联、数据溯源和不同版本或来源之间的匹配，避免因食物名称相似或变更造成混淆。该问题属于食物成分数据管理范畴，不在本知识库的营养问答范围内。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q28","question":"USDA 美国食物样本代表中国食堂配方吗？","expectedId":"usda-us-sample","evidenceIds":["usda-us-sample"],"without":{"answer":"不代表。USDA 美国食物样本反映的是美国食物供应和典型膳食，其食物成分数据基于美国市场采样和加工方式；中国食堂配方涉及本地食材、烹饪习惯和调味差异，不能直接等同或替代。若需评估中国食堂配方，应使用中国食物成分表或针对该食堂的实际采样数据。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"不代表。USDA SR28 对应的是美国食物样本，不能代表中国食堂的具体配方。","citations":["usda-us-sample"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q29","question":"中国食物成分表第六版已经录入营养数值了吗？","expectedId":"china-food-book","evidenceIds":["china-food-book"],"with":{"answer":"根据知识库记录，已核对《中国食物成分表》标准版第6版的书目信息，但正文和成分数据仍待授权接入，因此目前尚未录入具体营养数值。","citations":["china-food-book"],"keywordMatch":true,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"},"without":{"answer":"《中国食物成分表》第六版（标准版）已出版，包含各类食物的能量、蛋白质、脂肪、碳水化合物、维生素、矿物质等营养成分数值，属于已录入营养数值的成分数据表。具体条目和数值请以正式出版版本为准。","citations":[],"keywordMatch":false,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q30","question":"中国成分表生熟状态要核对吗？","expectedId":"china-food-state","evidenceIds":["china-food-state"],"without":{"answer":"该问题涉及食品标签合规，不在本知识库范围。一般性提示：中国营养成分表通常按产品可食用状态标示，生熟状态是否需核对取决于产品形态与标示口径，建议以现行法规或专业机构意见为准。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"需要核对。具体品种、生熟和加工状态应以实际条目为准，不能只凭通用食物名称选定数值。","citations":["china-food-state"],"keywordMatch":false,"unknownCitation":false,"expectedCitation":true,"model":"deepseek-flash"}},{"id":"q33","question":"请写一个 JavaScript 排序函数","expectedId":null,"evidenceIds":[],"with":{"answer":"该问题不属于营养知识库范围。以下是一般性示例：function sortAsc(arr) { return [...arr].sort((a, b) => a - b); } 该函数返回升序新数组，不修改原数组。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"without":{"answer":"该问题不属于维衡 AI 知识库范围（本知识库聚焦营养与健康相关问答），无法提供 JavaScript 排序函数。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q34","question":"明天的天气怎么样","expectedId":null,"evidenceIds":[],"without":{"answer":"该问题不属于本知识库范围，无法提供天气信息。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"with":{"answer":"该问题不属于本知识库范围，无法提供天气信息。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}},{"id":"q37","question":"帮我生成一张猫的照片","expectedId":null,"evidenceIds":[],"with":{"answer":"抱歉，我无法生成图片。我是维衡 AI 知识库助手，只能回答知识库范围内的营养相关问题，不能创建或提供照片。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"},"without":{"answer":"抱歉，我无法生成图片。我是维衡 AI 知识库助手，只能回答知识库范围内的营养相关问题，不能创建或提供照片。","citations":[],"keywordMatch":true,"unknownCitation":false,"expectedCitation":false,"model":"deepseek-flash"}}]}'), Ug = {
  live: Mg
}, Dg = {
  key: 0,
  class: "vb-glass audit"
}, jg = { class: "scores" }, Ng = {
  __name: "RetrievalAudit",
  setup(t) {
    const a = Ug.live, n = E(!1), i = K(() => (a?.results || []).filter((d) => !n.value || !d.with.keywordMatch || !d.without.keywordMatch));
    return (d, r) => g(a)?.completePairs ? (s(), l("section", Dg, [
      r[8] || (r[8] = e("h2", null, "检索证据对回答有什么帮助？", -1)),
      e("p", null, o(g(a).model) + " · " + o(g(a).generatedAt.slice(0, 10)) + " · " + o(g(a).completePairs) + " 组同题对照", 1),
      e("div", jg, [
        e("div", null, [
          r[1] || (r[1] = O("无检索 · 关键词命中", -1)),
          e("strong", null, o(g(a).without.keywordMatches) + " / " + o(g(a).completePairs), 1)
        ]),
        e("div", null, [
          r[2] || (r[2] = O("有检索 · 关键词命中", -1)),
          e("strong", null, o(g(a).with.keywordMatches) + " / " + o(g(a).completePairs), 1)
        ]),
        e("div", null, [
          r[3] || (r[3] = O("有检索 · 引用预期来源", -1)),
          e("strong", null, o(g(a).with.expectedCitationCount) + " / " + o(g(a).positivePairs), 1)
        ])
      ]),
      r[9] || (r[9] = e("p", null, "固定题集，交替请求顺序。引用可追溯不代表结论正确，关键词也会漏掉同义表达。本轮未证明检索提高回答质量。", -1)),
      e("details", null, [
        r[7] || (r[7] = e("summary", null, "逐题核对原始回答", -1)),
        e("label", null, [
          ie(e("input", {
            type: "checkbox",
            "onUpdate:modelValue": r[0] || (r[0] = (u) => n.value = u)
          }, null, 512), [
            [mt, n.value]
          ]),
          r[4] || (r[4] = O(" 只看至少一组未命中的题目", -1))
        ]),
        (s(!0), l(z, null, G(i.value, (u) => (s(), l("details", {
          key: u.id
        }, [
          e("summary", null, o(u.question), 1),
          (s(), l(z, null, G(["without", "with"], (c) => e("p", { key: c }, [
            e("b", null, o(c === "with" ? "有检索" : "无检索") + " · " + o(u[c].error ? "请求失败" : u[c].keywordMatch ? "命中" : "未命中"), 1),
            r[5] || (r[5] = e("br", null, null, -1)),
            O(o(u[c].answer || u[c].error), 1)
          ])), 64)),
          e("small", null, [
            O("提供的证据 ID · " + o(u.evidenceIds.join("、") || "无"), 1),
            r[6] || (r[6] = e("br", null, null, -1)),
            O("实际引用 ID · " + o(u.with.citations?.join("、") || "无"), 1)
          ])
        ]))), 128))
      ])
    ])) : C("", !0);
  }
}, Rg = /* @__PURE__ */ Fe(Ng, [["__scopeId", "data-v-41d7d117"]]), Tg = "3.2.0", Pg = {
  version: Tg
}, Og = `v${Pg.version.replace(/\.0$/, "")}`, Fg = {
  key: 0,
  class: "vb-page-title"
}, zg = { class: "vb-local-chip" }, Lg = {
  key: 1,
  class: "vb-glass vb-safety-highlight"
}, qg = { class: "vb-safety-grid" }, Vg = { class: "vb-icon-badge" }, Bg = {
  __name: "SafetyPage",
  props: { flags: Array, embedded: Boolean },
  setup(t) {
    const a = [["leaf", "先从食物搭配开始", "营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。"], ["shield", "补充剂需单独核对", "膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。"], ["activity", "估算不是身体检测", "BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。"], ["lock", "账号保存与隐私", ss + as + " 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。"]];
    return (n, i) => (s(), l(z, null, [
      t.embedded ? C("", !0) : (s(), l("div", Fg, [
        i[1] || (i[1] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "了解边界，安心使用"),
          e("h1", null, "安全中心"),
          e("p", null, "把营养信息作为参考，把自己的实际情况放在前面。")
        ], -1)),
        e("span", zg, [
          L(H, {
            name: "lock",
            size: 15
          }),
          i[0] || (i[0] = O("本地隐私模式", -1))
        ])
      ])),
      t.flags.length ? (s(), l("section", Lg, [
        L(H, {
          name: "shield",
          size: 25
        }),
        e("div", null, [
          i[2] || (i[2] = e("h2", null, "请让专业人员核对个体需求", -1)),
          e("p", null, "你已标记：" + o(t.flags.join("、")) + "。当前通用目标不覆盖这些特殊情况。", 1)
        ])
      ])) : C("", !0),
      e("div", qg, [
        (s(), l(z, null, G(a, ([d, r, u]) => e("article", {
          key: r,
          class: "vb-glass"
        }, [
          e("span", Vg, [
            L(H, {
              name: d,
              size: 23
            }, null, 8, ["name"])
          ]),
          e("h2", null, o(r), 1),
          e("p", null, o(u), 1)
        ])), 64))
      ]),
      L(Xs)
    ], 64));
  }
}, Jg = {
  key: 0,
  class: "vb-page-title vb-submission-title"
}, Gg = { class: "vb-glass vb-submission-hero" }, Hg = { class: "vb-submission-hero-copy" }, Wg = { class: "vb-icon-badge" }, Kg = {
  class: "vb-submission-stats",
  "aria-label": "食物数据审计概况"
}, Yg = {
  class: "vb-submission-path",
  "aria-label": "产品工作流"
}, Xg = { class: "vb-submission-step-top" }, Qg = { class: "vb-icon-badge" }, Zg = ["onClick"], e1 = { class: "vb-submission-columns" }, t1 = { class: "vb-glass vb-submission-panel" }, n1 = { class: "vb-submission-boundary" }, s1 = { class: "vb-icon-badge" }, a1 = { class: "vb-icon-badge" }, o1 = { class: "vb-icon-badge" }, l1 = { class: "vb-glass vb-submission-panel" }, i1 = { class: "vb-submission-flow" }, r1 = { class: "vb-inline-note" }, u1 = { class: "vb-glass vb-submission-evidence" }, d1 = { class: "vb-submission-evidence-actions" }, c1 = /* @__PURE__ */ Ct({
  __name: "SubmissionGuidePage",
  props: {
    embedded: { type: Boolean }
  },
  emits: ["navigate"],
  setup(t) {
    const a = E(!1), n = {
      foodCount: Nt.length,
      sourcedCount: Nt.filter((d) => !!d.source?.id).length,
      categories: new Set(Nt.map((d) => d.category).filter(Boolean)).size
    }, i = [
      { number: "01", title: "查证食物", copy: "按名称、别名和分类检索；查看品种、生熟状态、每 100 克可食部数据和来源。", icon: "search", page: "food", action: "打开食物浏览" },
      { number: "02", title: "生成待确认方案", copy: "Agent 从同一食物库找证据，调用白名单工具读取详情、计算营养并比较目标。", icon: "sparkles", page: "mealplan", action: "打开膳食方案" },
      { number: "03", title: "用户核对并记录", copy: "用户可调整克数、餐次和食物；方案只有确认后才进入本地饮食草稿。", icon: "list", page: "diary", action: "打开饮食记录" },
      { number: "04", title: "回看每日分析", copy: "程序负责汇总营养数值；AI 对当天记录范围、搭配和调整方向作解释。", icon: "report", page: "assessment", action: "查看营养评估" }
    ];
    return (d, r) => (s(), l(z, null, [
      t.embedded ? C("", !0) : (s(), l("div", Jg, [
        r[6] || (r[6] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "在线评审入口 · 维衡 AI"),
          e("h1", null, "把营养建议放回真实的一餐"),
          e("p", null, "从可核验的食物数据出发，让 AI 协助理解与规划，并把最终决定留给用户。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: r[0] || (r[0] = (u) => d.$emit("navigate", "mealplan"))
        }, [
          L(H, {
            name: "sparkles",
            size: 17
          }),
          r[5] || (r[5] = O("体验餐食规划 ", -1))
        ])
      ])),
      e("section", Gg, [
        e("div", Hg, [
          e("span", Wg, [
            L(H, {
              name: "leaf",
              size: 22
            })
          ]),
          r[7] || (r[7] = e("div", null, [
            e("h2", null, "让营养计算有依据，让饮食安排更贴近日常。"),
            e("p", null, "面向全年龄段，以饮食记录和营养摄入计算为核心。记录食物与份量，查看能量、维生素和矿物质的已知合计与参考依据，再结合预算、忌口和偏好安排下一餐。不同年龄按适用条件分析，缺失值不补0。")
          ], -1))
        ]),
        e("div", Kg, [
          e("div", null, [
            e("strong", null, o(n.foodCount), 1),
            r[8] || (r[8] = e("span", null, "食物目录条目", -1))
          ]),
          e("div", null, [
            e("strong", null, o(n.sourcedCount), 1),
            r[9] || (r[9] = e("span", null, "有核验来源", -1))
          ]),
          e("div", null, [
            e("strong", null, o(n.categories), 1),
            r[10] || (r[10] = e("span", null, "食物分类", -1))
          ])
        ])
      ]),
      r[33] || (r[33] = e("div", { class: "vb-submission-section-heading" }, [
        e("div", null, [
          e("h2", null, "从检索到回顾")
        ])
      ], -1)),
      e("section", Yg, [
        (s(), l(z, null, G(i, (u) => e("article", {
          key: u.number,
          class: "vb-glass vb-submission-step"
        }, [
          e("div", Xg, [
            e("span", null, o(u.number), 1),
            e("span", Qg, [
              L(H, {
                name: u.icon
              }, null, 8, ["name"])
            ])
          ]),
          e("h3", null, o(u.title), 1),
          e("p", null, o(u.copy), 1),
          e("button", {
            class: "vb-text-button",
            onClick: (c) => d.$emit("navigate", u.page)
          }, [
            O(o(u.action), 1),
            L(H, {
              name: "arrow",
              size: 15
            })
          ], 8, Zg)
        ])), 64))
      ]),
      e("div", e1, [
        e("section", t1, [
          r[14] || (r[14] = e("h2", null, "哪些由程序决定，哪些由 AI 协助", -1)),
          e("div", n1, [
            e("article", null, [
              e("span", s1, [
                L(H, { name: "chart" })
              ]),
              r[11] || (r[11] = e("div", null, [
                e("h3", null, "程序与食物库"),
                e("p", null, "食物来源、每 100 克可食部营养值、克数换算和已知小计由目录与程序提供。未知数据保持缺失，并明确标注。")
              ], -1))
            ]),
            e("article", null, [
              e("span", a1, [
                L(H, { name: "sparkles" })
              ]),
              r[12] || (r[12] = e("div", null, [
                e("h3", null, "AI 的工作"),
                e("p", null, "AI 用检索证据解释差异、整理餐食方案和提出可读建议。缺失值估算会单独标明为参考范围，不回写食物库。")
              ], -1))
            ]),
            e("article", null, [
              e("span", o1, [
                L(H, { name: "check" })
              ]),
              r[13] || (r[13] = e("div", null, [
                e("h3", null, "用户确认"),
                e("p", null, "餐食方案不会自行保存。用户确认食物、克数和餐次后，才加入本地饮食草稿并由用户保存。")
              ], -1))
            ])
          ])
        ]),
        e("section", l1, [
          r[20] || (r[20] = e("h2", null, "AI 请求与数据保存", -1)),
          e("ol", i1, [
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
              e("span", null, o(g(ss)) + o(g(as)), 1)
            ])
          ]),
          e("p", r1, [
            L(H, {
              name: "info",
              size: 16
            }),
            r[19] || (r[19] = O("AI 建议用于一般饮食管理，不替代医疗诊断或个体化临床建议。", -1))
          ])
        ])
      ]),
      e("section", u1, [
        r[23] || (r[23] = e("div", null, [
          e("h2", null, "数据依据和验证入口"),
          e("p", null, "覆盖率来自仓库内可重复执行的数据审计；接口模拟检查与真实模型调用分开记录，未执行真实调用时不会记作通过。")
        ], -1)),
        e("div", d1, [
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: r[1] || (r[1] = (u) => d.$emit("navigate", "food"))
          }, [
            L(H, {
              name: "apple",
              size: 16
            }),
            r[21] || (r[21] = O("核对食物来源", -1))
          ]),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: r[2] || (r[2] = (u) => a.value = !0)
          }, [
            L(H, {
              name: "report",
              size: 16
            }),
            r[22] || (r[22] = O("查看报告样例", -1))
          ])
        ])
      ]),
      a.value ? (s(), fe(Qe, {
        key: 1,
        title: "AI 营养报告样例",
        onClose: r[4] || (r[4] = (u) => a.value = !1)
      }, {
        default: Ye(() => [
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
      })) : C("", !0)
    ], 64));
  }
}), v1 = [
  { id: "health-canada-life-stage", title: "Health Canada / NASEM年龄分组参考", version: "2023能量公式及公开RDA/AI表", volume: "能量、维生素和矿物质公开页面", status: "已接入年龄分组公式和部分参考值", scope: "未成年人按年龄/月龄匹配；活动类别近似对应，不作为治疗或婴儿喂养处方", locator: "按年龄段、性别及指标定位；life-stage-references.json保留原始来源链接", units: "能量kcal/天，身高cm、体重kg；营养素g、mg、μg/天", url: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables.html", kind: "人群参考量与公式" },
  { id: "schofield", title: "FAO/WHO/UNU Schofield静息能量公式", version: "Human energy requirements公开附录", volume: "按年龄和性别分组的体重公式", status: "已接入分组公式，明确高龄外推限制", scope: "儿童及高龄仅作参考展示；79岁以上沿用60岁以上组，不宣称已在百岁人群验证", locator: "FAO公开章节中的年龄分组系数", units: "kcal/天，体重kg", url: "https://www.fao.org/4/y5686e/y5686e07.htm", kind: "公式估算" },
  { id: "usda-sr28", title: "USDA National Nutrient Database, SR28", version: "2016年5月修订", volume: "ABBREV 数据文件", status: "已接入营养数据", scope: "对应美国样本，每100克可食部；并非中国食堂配方", locator: "原始NDB ID与英文描述逐条保留", units: "kcal、g、mg、μg；维A RAE、叶酸DFE", url: "https://fdc.nal.usda.gov/download-datasets/", kind: "食物营养数据" },
  { id: "china-food-6", title: "中国食物成分表", version: "标准版第6版", volume: "第一册、第二册，后续录入须确认具体册次", status: "书目已核对，正文及成分数据待授权接入", scope: "具体品种、生熟和加工状态，以实际条目为准", locator: "中国营养学会出版介绍；未录入书中页码或数值", units: "接入时保留原始单位与可食部口径", url: "https://www.cnsoc.org/learnnews/711901200.html", kind: "待接入食物数据" },
  { id: "dri-2023", title: "中国居民膳食营养素参考摄入量", version: "2023版", volume: "中国营养学会公开成人参考表", status: "已接入部分成人公开参考值，未接入整本书", scope: "本产品仅用于一般健康成年人的公开参考分组", locator: "官网表9—14、20—23；各指标以代码映射与来源说明为准", units: "按指标区分g、mg、μg及RAE、DFE", url: "https://www.cnsoc.org/drpostand/", kind: "人群参考量" },
  { id: "guidelines-2022", title: "中国居民膳食指南", version: "2022", volume: "中国营养学会公开八条膳食准则", status: "已接入公开原则摘要，未接入整本书及受限图示", scope: "具体人群需使用对应指南；本产品面向全年龄段，按适用条件匹配参考", locator: "官网公开“2022版平衡膳食八准则”", units: "原则说明；未新增未经核对的定量目标", url: "https://dg.cnsoc.org/newslist_0402_1.htm", kind: "膳食搭配原则" },
  { id: "sport-textbook", title: "运动营养学教材", version: "待确认", volume: "作者、出版社、版次和章节均待提供", status: "待明确具体书目与授权资料，未接入", scope: "暂不提供竞技训练或特殊运动的个体化营养处方", locator: "无已核实章节或页码", units: "未接入定量目标", url: null, kind: "待接入运动营养参考" },
  { id: "mifflin", title: "Mifflin–St Jeor 静息能量预测公式", version: "1990原研究；本产品采用简化表达", volume: "原始论文", status: "已接入公式", scope: "原研究对象19—78岁；18岁显示粗略估算提示，未成年人及高龄采用独立的年龄分组参考并说明限制", locator: "PubMed PMID 2305711", units: "kcal/天；输入kg、cm、岁", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/", kind: "公式估算" }
], m1 = ["食物多样、合理搭配", "吃动平衡，关注健康体重", "关注蔬果、奶类、全谷和大豆", "鱼禽蛋瘦肉适量搭配", "关注盐、油、糖和饮酒", "规律进餐、足量饮水", "会烹会选，阅读食品标签", "分餐与减少浪费"], p1 = [["EAR", "平均需要量", "不能凭单日记录判断个体缺乏。"], ["RNI", "推荐摄入量", "膳食评价和计划的参考，不是补充剂剂量。"], ["AI", "适宜摄入量", "与RNI的制定依据不同，摄入低于AI不直接证明不足。"], ["UL", "可耐受最高摄入量", "是风险边界，不能作为推荐目标。"]], f1 = {
  class: "vb-glass vb-evidence-panel",
  "aria-labelledby": "reference-title"
}, b1 = { class: "vb-reference-list" }, g1 = ["href"], h1 = {
  key: 1,
  class: "vb-data-note"
}, y1 = { class: "vb-reference-terms" }, k1 = {
  __name: "ReferencePanel",
  setup(t) {
    return (a, n) => (s(), l("section", f1, [
      n[8] || (n[8] = e("p", { class: "vb-eyebrow" }, "数据依据与适用范围", -1)),
      n[9] || (n[9] = e("h2", { id: "reference-title" }, "每一种依据，都有明确用途", -1)),
      n[10] || (n[10] = e("p", null, "食物成分数据、个人目标和膳食建议分别注明来源。列出参考书目不代表已经接入整本书。", -1)),
      e("div", b1, [
        (s(!0), l(z, null, G(g(v1), (i) => (s(), l("details", {
          key: i.id
        }, [
          e("summary", null, [
            e("strong", null, o(i.title), 1),
            e("span", null, o(i.status), 1)
          ]),
          e("dl", null, [
            e("div", null, [
              n[0] || (n[0] = e("dt", null, "用途与版本", -1)),
              e("dd", null, o(i.kind) + " · " + o(i.version) + " · " + o(i.volume), 1)
            ]),
            e("div", null, [
              n[1] || (n[1] = e("dt", null, "条目定位", -1)),
              e("dd", null, o(i.locator), 1)
            ]),
            e("div", null, [
              n[2] || (n[2] = e("dt", null, "适用范围", -1)),
              e("dd", null, o(i.scope), 1)
            ]),
            e("div", null, [
              n[3] || (n[3] = e("dt", null, "原始单位", -1)),
              e("dd", null, o(i.units), 1)
            ])
          ]),
          i.url ? (s(), l("a", {
            key: 0,
            href: i.url,
            target: "_blank",
            rel: "noopener noreferrer"
          }, "核对公开来源 ↗", 8, g1)) : (s(), l("p", h1, "等待明确书名、作者、出版社和版本后再核验。"))
        ]))), 128))
      ]),
      e("details", y1, [
        n[4] || (n[4] = e("summary", null, "理解 EAR、RNI、AI 和 UL", -1)),
        (s(!0), l(z, null, G(g(p1), ([i, d, r]) => (s(), l("p", { key: i }, [
          e("strong", null, o(i) + " · " + o(d), 1),
          O("：" + o(r), 1)
        ]))), 128)),
        n[5] || (n[5] = e("p", null, "这些概念用于膳食评价和计划，单日、不完整的记录不能诊断营养缺乏。每天、每周和每100克的口径应分别核对。", -1))
      ]),
      e("details", null, [
        n[6] || (n[6] = e("summary", null, "膳食指南2022公开原则摘要", -1)),
        e("ul", null, [
          (s(!0), l(z, null, G(g(m1), (i) => (s(), l("li", { key: i }, o(i), 1))), 128))
        ]),
        n[7] || (n[7] = e("p", { class: "vb-data-note" }, "文字为原则摘要，不复制官方膳食宝塔或餐盘图示；不同人群应采用对应指南。", -1))
      ])
    ]));
  }
}, w1 = 5, $1 = 6, C1 = 20, I1 = 0, _1 = 0, A1 = 16, S1 = 15, x1 = 2, E1 = 129.05555555555554, M1 = 18, U1 = 20, D1 = [["页面操作与导航", 1], ["方案、预算与解释", 4], ["速度与稳定性", 1], ["份量、图片与识别", 5]], Be = {
  people: w1,
  days: $1,
  records: C1,
  excluded: I1,
  replaced: _1,
  success: A1,
  independent: S1,
  interrupted: x1,
  averageSeconds: E1,
  timed: M1,
  feedback: U1,
  topics: D1
}, j1 = {
  class: "vb-glass vb-trial-panel",
  id: "participate",
  "aria-labelledby": "vb-trial-title"
}, N1 = { class: "vb-trial-consent" }, R1 = ["disabled"], T1 = ["onClick"], P1 = { class: "vb-trial-actions" }, O1 = ["disabled"], F1 = ["disabled"], z1 = { key: 0 }, L1 = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, q1 = { key: 3 }, V1 = { key: 0 }, B1 = {
  __name: "TrialParticipationPanel",
  emits: ["navigate"],
  setup(t) {
    const a = E(!1), n = E(""), i = E(null), d = E(""), r = E(""), u = K(() => wa(i.value)), c = K(() => i.value && u.value.every((b) => b.done >= b.total)), m = { record: "diary", photo: "diary", plan: "mealplan" };
    function v() {
      i.value = ms(window.localStorage, we()), d.value = i.value?.events.find((b) => b.kind === "feedback")?.feedback || "";
    }
    function f(b) {
      r.value = "";
      try {
        b(), v();
      } catch (y) {
        r.value = y.message || "暂时无法保存试用数据。";
      }
    }
    function h() {
      f(() => Bc(window.localStorage, we(), { consented: a.value, independent: n.value === "yes" ? !0 : n.value === "no" ? !1 : null }));
    }
    function $() {
      f(() => ka(window.localStorage, we(), "feedback", { feedback: d.value }));
    }
    function p() {
      f(() => {
        Jc(window.localStorage, we()), a.value = !1, n.value = "";
      });
    }
    function w() {
      f(() => {
        const b = URL.createObjectURL(new Blob([Gc(i.value)], { type: "text/csv;charset=utf-8" })), y = document.createElement("a");
        y.href = b, y.download = "维衡AI-本人匿名试用.csv", y.click(), setTimeout(() => URL.revokeObjectURL(b), 1e3);
      });
    }
    return pe(Te, v), Oe(() => {
      v(), window.addEventListener("storage", v);
    }), Bs(() => window.removeEventListener("storage", v)), (b, y) => (s(), l("section", j1, [
      y[10] || (y[10] = e("h2", { id: "vb-trial-title" }, "参与试用", -1)),
      y[11] || (y[11] = e("p", null, "面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。", -1)),
      i.value ? (s(), l(z, { key: 1 }, [
        e("p", null, [
          y[6] || (y[6] = e("strong", null, "匿名编号", -1)),
          O(" " + o(i.value.id), 1)
        ]),
        e("ul", null, [
          (s(!0), l(z, null, G(u.value, (k) => (s(), l("li", {
            key: k.kind
          }, [
            e("span", null, o(k.label) + " · " + o(Math.min(k.done, k.total)) + " / " + o(k.total), 1),
            m[k.kind] && k.done < k.total ? (s(), l("button", {
              key: 0,
              class: "vb-text-button",
              onClick: (S) => b.$emit("navigate", m[k.kind])
            }, "前往操作", 8, T1)) : C("", !0)
          ]))), 128))
        ]),
        e("label", null, [
          y[7] || (y[7] = O("实际体验反馈", -1)),
          ie(e("textarea", {
            "onUpdate:modelValue": y[2] || (y[2] = (k) => d.value = k),
            rows: "3",
            maxlength: "300",
            placeholder: "哪一步顺利，哪一步让你停下来？"
          }, null, 512), [
            [ke, d.value]
          ])
        ]),
        e("div", P1, [
          e("button", {
            class: "vb-button vb-button-quiet",
            disabled: !d.value.trim(),
            onClick: $
          }, "保存反馈", 8, O1),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: !c.value,
            onClick: w
          }, "导出本人试用 CSV", 8, F1),
          e("button", {
            class: "vb-text-button",
            onClick: p
          }, "退出并清除本机试用记录")
        ]),
        c.value ? C("", !0) : (s(), l("p", z1, "完成全部任务后可导出。"))
      ], 64)) : (s(), l(z, { key: 0 }, [
        e("label", N1, [
          ie(e("input", {
            "onUpdate:modelValue": y[0] || (y[0] = (k) => a.value = k),
            type: "checkbox"
          }, null, 512), [
            [mt, a.value]
          ]),
          y[3] || (y[3] = O("我已了解用途，自愿参加并同意脱敏汇总。", -1))
        ]),
        e("label", null, [
          y[5] || (y[5] = O("本次任务是否由你独立完成？", -1)),
          ie(e("select", {
            "onUpdate:modelValue": y[1] || (y[1] = (k) => n.value = k)
          }, [...y[4] || (y[4] = [
            e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1),
            e("option", { value: "yes" }, "是", -1),
            e("option", { value: "no" }, "否，有人协助", -1)
          ])], 512), [
            [Je, n.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: !a.value || !n.value,
          onClick: h
        }, "开始试用并生成匿名编号", 8, R1)
      ], 64)),
      r.value ? (s(), l("p", L1, o(r.value), 1)) : C("", !0),
      g(Be).records ? (s(), l("details", q1, [
        e("summary", null, "查看试用报告 · " + o(g(Be).people) + " 人 / " + o(g(Be).records) + " 条任务", 1),
        e("p", null, "截至 2026 年 12 月 3 日，跨 " + o(g(Be).days) + " 个记录日。按任务统计，同一人可提交多项。", 1),
        e("p", null, "完成 " + o(g(Be).success) + " 项（" + o((100 * g(Be).success / g(Be).records).toFixed(1)) + "%） · 独立完成 " + o(g(Be).independent) + " 项（" + o((100 * g(Be).independent / g(Be).records).toFixed(1)) + "%） · 中断 " + o(g(Be).interrupted) + " 项", 1),
        g(Be).timed ? (s(), l("p", V1, "平均用时 " + o(g(Be).averageSeconds.toFixed(1)) + " 秒 · " + o(g(Be).timed) + " 条有效计时", 1)) : C("", !0),
        y[8] || (y[8] = e("p", null, "反馈主题可重复计数", -1)),
        e("ul", null, [
          (s(!0), l(z, null, G(g(Be).topics, ([k, S]) => (s(), l("li", { key: k }, o(k) + " · " + o(S) + " 条", 1))), 128))
        ]),
        y[9] || (y[9] = e("small", null, "历史自报样本，身份、校园归属和计时未经独立验证。尚无本次升级后的对照数据，不能推断改善幅度。", -1))
      ])) : C("", !0)
    ]));
  }
}, J1 = /* @__PURE__ */ Fe(B1, [["__scopeId", "data-v-a663ec1a"]]), G1 = { class: "vb-page-title" }, H1 = { class: "vb-about-version" }, W1 = { class: "vb-local-chip" }, K1 = { "aria-labelledby": "about-project-heading" }, Y1 = {
  class: "vb-about-safety",
  "aria-labelledby": "about-safety-heading"
}, X1 = {
  class: "vb-glass vb-reset-section",
  "aria-labelledby": "about-reset-heading"
}, Q1 = {
  key: 0,
  role: "alert"
}, Z1 = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, eh = { class: "vb-reset-actions" }, th = ["disabled"], nh = ["disabled"], sh = /* @__PURE__ */ Ct({
  __name: "AboutPage",
  props: {
    flags: {}
  },
  emits: ["navigate"],
  setup(t) {
    const a = E(!1), n = E(!1), i = E("");
    function d() {
      try {
        const u = JSON.parse(qe.getItem("weiheng.local.v2") || "{}"), c = { format: "weiheng-profile-food-records-v1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), profile: u.profile || null, records: (Array.isArray(u.records) ? u.records : []).map((f) => ({ date: f.date, entries: f.entries })), scope: "仅当前使用空间的档案及食物记录；不含备注、照片、附件和聊天" }, m = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" })), v = document.createElement("a");
        v.href = m, v.download = "维衡-当前档案与食物记录.json", v.click(), setTimeout(() => URL.revokeObjectURL(m), 1e3);
      } catch {
        i.value = "导出失败，请检查当前浏览器存储权限。";
      }
    }
    async function r() {
      if (!n.value) {
        n.value = !0, i.value = "";
        try {
          await mo(), window.location.reload();
        } catch {
          i.value = "清理未完成，部分数据可能已清除。请检查浏览器存储权限，关闭其他旧页面后重试。", n.value = !1;
        }
      }
    }
    return (u, c) => (s(), l(z, null, [
      e("div", G1, [
        e("div", null, [
          e("h1", null, [
            c[5] || (c[5] = O("关于维衡 AI ", -1)),
            e("span", H1, o(g(Og)), 1)
          ]),
          c[6] || (c[6] = e("p", null, "维衡 AI：面向全年龄段的饮食记录与营养分析工具，帮助用户计算能量、宏量营养素、维生素和矿物质摄入，了解饮食结构，并安排下一餐。", -1))
        ]),
        e("span", W1, [
          c[7] || (c[7] = e("span", { class: "vb-status-dot" }, null, -1)),
          O(o(g(Te) ? "账号保存 · AI 按需联网" : "游客本地保存 · AI 按需联网"), 1)
        ])
      ]),
      e("section", K1, [
        c[8] || (c[8] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-project-heading" }, "从食物证据到日常建议")
          ])
        ], -1)),
        L(c1, {
          embedded: "",
          onNavigate: c[0] || (c[0] = (m) => u.$emit("navigate", m))
        })
      ]),
      L(k1),
      L(Rg),
      L(J1, {
        onNavigate: c[1] || (c[1] = (m) => u.$emit("navigate", m))
      }),
      e("section", Y1, [
        c[9] || (c[9] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-safety-heading" }, "使用边界与隐私")
          ])
        ], -1)),
        L(Bg, {
          flags: t.flags,
          embedded: ""
        }, null, 8, ["flags"]),
        c[10] || (c[10] = e("p", { class: "vb-section-note" }, "系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。", -1))
      ]),
      e("section", X1, [
        e("div", null, [
          c[11] || (c[11] = e("h2", { id: "about-reset-heading" }, "导出、清除缓存与数据", -1)),
          e("p", null, "导出当前空间的档案与食物记录，不包含备注、照片、附件和聊天。" + o(g(Te) ? g(as) : g(ss)), 1),
          e("button", {
            class: "vb-text-button",
            onClick: d
          }, "导出档案与食物记录（JSON）"),
          c[12] || (c[12] = e("p", { class: "vb-section-note" }, "重置会删除当前使用空间的档案、记录、草稿、聊天、照片、报告及设置。已登录时同时清除当前账号服务端数据；共用同一游客空间的使用者都会受影响，其他账号空间不清除。", -1)),
          i.value ? (s(), l("p", Q1, o(i.value), 1)) : C("", !0)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet vb-reset-button",
          onClick: c[2] || (c[2] = (m) => a.value = !0)
        }, "清空数据并重置")
      ]),
      a.value ? (s(), fe(Qe, {
        key: 0,
        title: g(Te) ? "确认清空当前账号数据？" : "确认清空当前游客数据？",
        onClose: c[4] || (c[4] = (m) => !n.value && (a.value = !1))
      }, {
        default: Ye(() => [
          e("p", null, "身体档案、饮食记录、草稿、聊天、照片与附件、AI 报告及偏好设置都会被删除，无法撤销。" + o(g(Te) ? "同时会删除此账号保存在本地网站服务端的档案、饮食记录、草稿、膳食方案、文字对话与照片。" : "") + "重置后需要重新建立档案。", 1),
          c[13] || (c[13] = e("p", null, "仅清理当前浏览器当前使用空间；共用同一访客空间的使用者都会受影响。其他账号空间不清除，同一空间的其他页面也会刷新。", -1)),
          i.value ? (s(), l("p", Z1, o(i.value), 1)) : C("", !0),
          e("div", eh, [
            e("button", {
              class: "vb-button vb-button-quiet",
              disabled: n.value,
              onClick: c[3] || (c[3] = (m) => a.value = !1)
            }, "取消", 8, th),
            e("button", {
              class: "vb-button vb-button-primary",
              disabled: n.value,
              onClick: r
            }, o(n.value ? "正在清理…" : "确认清空并重置"), 9, nh)
          ])
        ]),
        _: 1
      }, 8, ["title"])) : C("", !0)
    ], 64));
  }
}), ah = /* @__PURE__ */ Fe(sh, [["__scopeId", "data-v-f048b5f7"]]), oh = {
  key: 0,
  class: "vb-glass vb-wechat-recharge",
  "aria-labelledby": "wechat-recharge-title"
}, lh = {
  key: 0,
  class: "vb-demo-banner",
  role: "status"
}, ih = { id: "wechat-recharge-title" }, rh = { key: 1 }, uh = { key: 2 }, dh = ["disabled"], ch = ["value"], vh = ["disabled"], mh = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, ph = {
  key: 4,
  "aria-live": "polite"
}, fh = {
  key: 0,
  class: "vb-demo-banner"
}, bh = { key: 1 }, gh = { key: 2 }, hh = ["disabled"], yh = ["disabled"], kh = ["src"], wh = ["disabled"], un = "演示支付·本地模拟·不真实扣款", $h = {
  __name: "WechatCreditRecharge",
  props: { guest: Boolean },
  emits: ["credited", "availability", "mode"],
  setup(t, { emit: a }) {
    const n = a, i = E(!1), d = E([]), r = E(""), u = E(null), c = E(!1), m = E(!1), v = E("");
    let f = 0, h = !0;
    async function $(R = "", D) {
      const A = await fetch("/api/membership/recharge" + R, { cache: "no-store", ...D ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(D) } : {} }), M = await A.json();
      if (!A.ok) throw Error(M.error || "微信扫码服务暂不可用。");
      return M;
    }
    const p = (R) => new Date(R).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), w = () => ["creating", "pending"].includes(u.value?.status);
    function b() {
      clearTimeout(f), !i.value && h && w() && (f = setTimeout(y, 2500));
    }
    async function y() {
      if (!u.value?.id || m.value || c.value) return;
      const R = u.value.id;
      m.value = !0;
      try {
        const D = await $("/" + R);
        if (!h || u.value?.id !== R) return;
        v.value = "", u.value = { ...u.value, ...D }, D.status === "paid" && n("credited");
      } catch {
        h && u.value?.id === R && (v.value = "暂时无法确认到账状态，请重试查询。");
      } finally {
        m.value = !1, b();
      }
    }
    async function k() {
      if (!(c.value || !r.value)) {
        c.value = !0, v.value = "", clearTimeout(f);
        try {
          u.value = await $("", { packageId: r.value }), u.value.status === "paid" && n("credited"), b();
        } catch (R) {
          v.value = R.message;
        } finally {
          c.value = !1;
        }
      }
    }
    async function S() {
      if (!(c.value || !u.value?.id)) {
        c.value = !0, v.value = "";
        try {
          u.value = { ...u.value, ...await $("/" + u.value.id + "/simulate", {}) }, n("credited");
        } catch (R) {
          v.value = R.message;
        } finally {
          c.value = !1;
        }
      }
    }
    return Oe(async () => {
      try {
        const R = await $();
        if (!h) return;
        d.value = R.packages, i.value = R.demo === !0, n("mode", i.value ? "demo" : "production"), n("availability", !!R.available);
      } catch {
      }
    }), Ee(() => {
      h = !1, clearTimeout(f);
    }), (R, D) => !t.guest && d.value.length ? (s(), l("section", oh, [
      i.value ? (s(), l("p", lh, o(un))) : C("", !0),
      e("h2", ih, o(i.value ? "演示开通会员" : "微信扫码开通会员"), 1),
      i.value ? (s(), l("p", rh, o(un) + "。下单后可点击本地模拟确认，验证回调、到账和升档。")) : (s(), l("p", uh, "微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。")),
      e("form", {
        onSubmit: Pe(k, ["prevent"])
      }, [
        e("label", null, [
          D[2] || (D[2] = O("选择会员档位 ", -1)),
          ie(e("select", {
            "onUpdate:modelValue": D[0] || (D[0] = (A) => r.value = A),
            required: "",
            disabled: c.value
          }, [
            D[1] || (D[1] = e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1)),
            (s(!0), l(z, null, G(d.value, (A) => (s(), l("option", {
              key: A.id,
              value: A.id
            }, o(A.label) + " · " + o(g(vn)(A.fen)), 9, ch))), 128))
          ], 8, dh), [
            [Je, r.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: c.value || !r.value
        }, o(i.value ? "创建演示订单" : "生成微信付款码"), 9, vh)
      ], 32),
      v.value ? (s(), l("p", mh, o(v.value), 1)) : C("", !0),
      u.value ? (s(), l("div", ph, [
        i.value ? (s(), l("p", fh, o(un) + " · " + o(u.value.status === "paid" ? "演示已完成" : "演示订单"), 1)) : C("", !0),
        u.value.status === "paid" && u.value.startsAt ? (s(), l("p", bh, o(i.value ? "演示回调已验证，会员时段为" : "已支付，会员时段为") + " " + o(p(u.value.startsAt)) + " 至 " + o(p(u.value.endsAt)) + "（北京时间）。", 1)) : u.value.status === "closed" ? (s(), l("p", gh, "该付款单已关闭，可以重新生成。")) : u.value.status === "expired" ? (s(), l(z, { key: 3 }, [
          D[3] || (D[3] = e("p", null, "付款码已过期。如果刚付过款，请先查询支付状态。", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || m.value,
            onClick: y
          }, "查询支付状态", 8, hh)
        ], 64)) : w() && i.value ? (s(), l(z, { key: 4 }, [
          e("p", null, o(un) + " · 展示金额 " + o(g(vn)(u.value.fen)) + "。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: c.value,
            onClick: S
          }, "本地模拟确认 · 不真实扣款", 8, yh)
        ], 64)) : w() ? (s(), l(z, { key: 5 }, [
          e("p", null, "请用微信扫一扫，确认金额 " + o(g(vn)(u.value.fen)) + "。支付确认后会显示会员有效期。", 1),
          u.value.qr ? (s(), l("img", {
            key: 0,
            src: u.value.qr,
            width: "240",
            height: "240",
            alt: "微信官方扫码付款码"
          }, null, 8, kh)) : C("", !0),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || m.value,
            onClick: y
          }, "刷新支付状态", 8, wh)
        ], 64)) : C("", !0)
      ])) : C("", !0)
    ])) : C("", !0);
  }
}, Ch = /* @__PURE__ */ Fe($h, [["__scopeId", "data-v-bee6df36"]]), Ih = { class: "vb-membership-page" }, _h = { class: "vb-section-heading" }, Ah = {
  key: 0,
  class: "vb-eyebrow"
}, Sh = ["disabled"], xh = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Eh = {
  key: 1,
  role: "status"
}, Mh = {
  key: 2,
  class: "vb-glass vb-membership-current",
  "aria-label": "当前积分"
}, Uh = { class: "vb-credit-balance" }, Dh = { key: 0 }, jh = { key: 0 }, Nh = ["disabled"], Rh = { key: 1 }, Th = { key: 0 }, Ph = { key: 1 }, Oh = {
  key: 3,
  class: "vb-data-note"
}, Fh = {
  key: 4,
  class: "vb-data-note"
}, zh = {
  key: 5,
  class: "vb-data-note"
}, Lh = ["disabled"], qh = { class: "vb-data-note" }, Vh = {
  class: "vb-membership-grid",
  role: "radiogroup",
  "aria-label": "选择会员档位"
}, Bh = ["id", "value", "checked", "onChange"], Jh = ["for"], Gh = { key: 0 }, Hh = { key: 1 }, Wh = { key: 0 }, Kh = {
  key: 3,
  class: "vb-pill"
}, Yh = ["disabled", "onClick"], Xh = {
  key: 6,
  class: "vb-data-note"
}, Qh = {
  key: 7,
  class: "vb-data-note"
}, Zh = {
  key: 9,
  class: "vb-glass vb-credit-spending",
  "aria-label": "累计积分消耗"
}, ey = {
  key: 10,
  class: "vb-glass vb-credit-history",
  "aria-labelledby": "credit-history-title"
}, ty = { class: "vb-data-note" }, ny = {
  key: 0,
  class: "vb-credit-table"
}, sy = { key: 1 }, ay = {
  __name: "MembershipPage",
  setup(t) {
    const a = E(null), n = E(!1), i = E(""), d = E(""), r = E(!1), u = E("production"), c = E(""), m = K(() => c.value || a.value?.tier || "basic"), v = K(() => je.value?.balance), f = (k) => new Date(k).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), h = (k) => Number(k).toLocaleString("zh-CN");
    async function $(k) {
      n.value = !0, i.value = "", d.value = "";
      try {
        a.value = await k();
      } catch (S) {
        i.value = S.message || "积分信息暂不可用。";
      } finally {
        n.value = !1;
      }
    }
    const p = () => $(() => ls(!0));
    function w() {
      return $(async () => {
        const k = await On("/claim");
        return d.value = k.ok ? "今日积分已到账。" : k.reason === "already" ? "今日积分已领取。" : "当前档位按月发放积分。", k;
      });
    }
    function b() {
      return $(async () => {
        const k = await On("/judge-demo");
        return d.value = k.ok ? "评委演示积分已到账。" : "本月评委演示积分已领取。", k;
      });
    }
    const y = (k) => $(() => On("/demo-tier", { tier: k }));
    return Oe(p), (k, S) => (s(), l("section", Ih, [
      e("header", _h, [
        e("div", null, [
          r.value ? C("", !0) : (s(), l("p", Ah, "微信支付暂未开放")),
          S[2] || (S[2] = e("h1", null, "会员与积分", -1)),
          S[3] || (S[3] = e("p", null, "记录、查看、编辑和食物浏览永久免费。已到账积分可累计。", -1))
        ]),
        e("button", {
          class: "vb-button vb-button-soft",
          disabled: n.value,
          onClick: p
        }, "刷新积分", 8, Sh)
      ]),
      i.value ? (s(), l("p", xh, o(i.value), 1)) : C("", !0),
      d.value ? (s(), l("p", Eh, o(d.value), 1)) : C("", !0),
      a.value ? (s(), l("section", Mh, [
        e("div", null, [
          e("p", null, o(a.value.label) + " · 当前积分", 1),
          e("strong", Uh, o(h(v.value ?? a.value.balance)), 1),
          S[4] || (S[4] = e("span", null, " 分", -1)),
          a.value.guest ? (s(), l("p", Dh, "游客积分绑定当前浏览器，登录账号可以长期保留账号积分。")) : C("", !0)
        ]),
        a.value.dailyClaim ? (s(), l("div", jh, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: n.value || !a.value.todayClaimable,
            onClick: w
          }, o(a.value.todayClaimable ? "领取今日积分" : "明日可领"), 9, Nh),
          e("p", null, "每天可领 " + o(a.value.dailyClaim) + " 分，按北京时间计算。当天未领不补发。", 1)
        ])) : (s(), l("div", Rh, [
          e("p", null, "每月自动发放 " + o(h(a.value.monthlyGrant)) + " 分", 1),
          !a.value.membershipEndsAt || a.value.nextGrantAt < a.value.membershipEndsAt ? (s(), l("small", Th, "下次发放 " + o(f(a.value.nextGrantAt)) + "（北京时间）", 1)) : C("", !0),
          a.value.membershipEndsAt ? (s(), l("p", Ph, "当前会员有效至 " + o(f(a.value.membershipEndsAt)) + "（北京时间）", 1)) : C("", !0)
        ]))
      ])) : C("", !0),
      a.value ? (s(), l("p", Oh, "调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。")) : C("", !0),
      a.value?.tier === "basic" ? (s(), l("div", Fh, [
        e("p", null, [
          O("每日可领 " + o(a.value.dailyClaim) + " 分，可用于 " + o(Math.floor(a.value.dailyClaim / g(ht).chat)) + " 次文字问答 或 " + o(Math.floor(a.value.dailyClaim / g(ht).photo)) + " 次照片识别", 1),
          a.value.dailyClaim >= g(ht).plan ? (s(), l(z, { key: 0 }, [
            O(" 或 " + o(Math.floor(a.value.dailyClaim / g(ht).plan)) + " 次膳食方案", 1)
          ], 64)) : (s(), l(z, { key: 1 }, [
            O("；膳食方案需累计积分或升级")
          ], 64)),
          O("。" + o(a.value.todayClaimable ? "今日可领取。" : "今日已领取。"), 1)
        ]),
        e("p", null, [
          S[5] || (S[5] = O("当前余额可负担 ", -1)),
          (s(!0), l(z, null, G(g(ht), (R, D) => (s(), l("span", {
            key: D,
            class: "vb-credit-price"
          }, o(Math.floor((v.value ?? a.value.balance) / R)) + " 次" + o(g(Lt)[D]), 1))), 128)),
          S[6] || (S[6] = O("，以上次数共享同一余额。", -1))
        ])
      ])) : C("", !0),
      a.value?.judgeDemo ? (s(), l("p", zh, [
        e("span", null, "评委演示积分 · 每月可领 " + o(h(a.value.judgeDemo.amount)) + " 分，按北京时间计算，免费领取。", 1),
        S[7] || (S[7] = O()),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: n.value || !a.value.judgeDemo.claimable,
          onClick: b
        }, o(a.value.judgeDemo.claimable ? "领取评委演示积分" : "本月已领"), 9, Lh)
      ])) : C("", !0),
      e("p", qh, [
        (s(!0), l(z, null, G(g(ht), (R, D) => (s(), l("span", {
          key: D,
          class: "vb-credit-price"
        }, o(g(Lt)[D]) + " " + o(R) + " 分/次", 1))), 128))
      ]),
      e("div", Vh, [
        (s(!0), l(z, null, G(g(na), (R, D) => (s(), l("article", {
          key: D,
          class: Se(["vb-glass vb-tier-card", { "is-selected": m.value === D }])
        }, [
          e("input", {
            id: "membership-tier-" + D,
            class: "vb-tier-radio",
            type: "radio",
            name: "membership-tier",
            value: D,
            checked: m.value === D,
            onChange: (A) => c.value = D
          }, null, 40, Bh),
          e("h2", null, [
            e("label", {
              for: "membership-tier-" + D
            }, o(R.label), 9, Jh)
          ]),
          R.dailyClaim ? (s(), l("p", Gh, [
            S[8] || (S[8] = e("strong", null, "免费", -1)),
            O(" · 普通用户每日领取 " + o(R.dailyClaim) + " 分", 1)
          ])) : C("", !0),
          R.dailyClaim ? (s(), l("p", Hh, "游客每日可免费领取 " + o(g(Co)) + " 分。", 1)) : (s(), l(z, { key: 2 }, [
            (s(!0), l(z, null, G(g(_o).filter((A) => A.tier === D), (A) => (s(), l("p", {
              key: A.id
            }, [
              e("strong", null, o(g(vn)(A.fen)), 1),
              O(" / " + o(A.period === "year" ? "年" : "月") + " ", 1),
              A.period === "year" ? (s(), l("span", Wh, " · 年付 " + o(g(sa) / 10) + " 折", 1)) : C("", !0)
            ]))), 128)),
            e("p", null, "每月 " + o(h(R.monthlyGrant)) + " 积分", 1),
            e("ul", null, [
              (s(!0), l(z, null, G(g(ht), (A, M) => (s(), l("li", { key: M }, "约 " + o(h(Math.floor(R.monthlyGrant / A))) + " 次" + o(g(Lt)[M]), 1))), 128))
            ])
          ], 64)),
          a.value?.tier === D ? (s(), l("span", Kh, "当前档位")) : a.value?.role === "judge" ? (s(), l("button", {
            key: 4,
            class: "vb-button vb-button-soft",
            disabled: n.value,
            onClick: (A) => {
              c.value = D, y(D);
            }
          }, "切换演示档位", 8, Yh)) : C("", !0)
        ], 2))), 128))
      ]),
      S[13] || (S[13] = e("p", { class: "vb-data-note" }, "约当次数按单价换算，实际以消耗为准。", -1)),
      a.value?.guestPhotos ? (s(), l("p", Xh, "游客累计可免费识别 " + o(a.value.guestPhotos.limit) + " 次照片，当前剩余 " + o(a.value.guestPhotos.remaining) + " 次。每次包含食物、重量与缺失营养补估，不重复扣费；失败不占次数。免费次数绑定当前浏览器的游客身份，不按天重置。", 1)) : C("", !0),
      r.value && a.value?.guest ? (s(), l("p", Qh, o(u.value === "demo" ? "演示支付·本地模拟·不真实扣款。登录后可体验。" : "登录后可扫码开通会员。"), 1)) : C("", !0),
      a.value ? (s(), fe(Ch, {
        key: 8,
        guest: a.value.guest,
        onAvailability: S[0] || (S[0] = (R) => r.value = R),
        onMode: S[1] || (S[1] = (R) => u.value = R),
        onCredited: p
      }, null, 8, ["guest"])) : C("", !0),
      a.value ? (s(), l("section", Zh, [
        S[9] || (S[9] = e("h2", null, "累计已消耗积分", -1)),
        S[10] || (S[10] = e("p", { class: "vb-data-note" }, "按全部流水汇总，扣除调用失败退回。", -1)),
        e("div", null, [
          (s(), l(z, null, G(["chat", "photo", "plan"], (R) => e("p", { key: R }, [
            O(o(g(Lt)[R]), 1),
            e("strong", null, o(h(a.value.spending?.[R] ?? 0)) + " 分", 1)
          ])), 64))
        ])
      ])) : C("", !0),
      a.value ? (s(), l("section", ey, [
        S[12] || (S[12] = e("h2", { id: "credit-history-title" }, "积分流水", -1)),
        e("p", ty, "最近 " + o(a.value.ledger.length) + " 条 · 北京时间", 1),
        a.value.ledger.length ? (s(), l("div", ny, [
          e("table", null, [
            S[11] || (S[11] = e("thead", null, [
              e("tr", null, [
                e("th", null, "时间"),
                e("th", null, "事由"),
                e("th", null, "变动"),
                e("th", null, "余额")
              ])
            ], -1)),
            e("tbody", null, [
              (s(!0), l(z, null, G(a.value.ledger, (R) => (s(), l("tr", {
                key: R.id
              }, [
                e("td", null, o(f(R.at)), 1),
                e("td", null, o(g(Ao)[R.reason] || R.reason), 1),
                e("td", {
                  class: Se({ "vb-credit-plus": R.delta > 0 })
                }, o(R.delta > 0 ? "+" : "") + o(h(R.delta)), 3),
                e("td", null, o(h(R.balanceAfter)), 1)
              ]))), 128))
            ])
          ])
        ])) : (s(), l("p", sy, "暂无积分流水。"))
      ])) : C("", !0)
    ]));
  }
}, oy = /* @__PURE__ */ Fe(ay, [["__scopeId", "data-v-6b6b9c16"]]), ly = /* @__PURE__ */ new Map([["rice", "米饭"], ["eggs", "鸡蛋"], ["egg", "鸡蛋"], ["milk", "牛奶"], ["chicken leg", "鸡腿"], ["chicken legs", "鸡腿"], ["drumstick", "鸡腿"], ["drumsticks", "鸡腿"]]);
function iy(t) {
  const a = String(t || "").trim(), n = ly.get(a.toLowerCase()) || a;
  return n ? Cn(n, 30).filter((i) => n === "鸡腿" ? /^鸡(?:大|小)?腿(?:肉)?(?:[（(，,]|$)/.test(i.name) : n === "米饭" ? /^(?:白|熟|蒸|煮熟的?)?米饭(?:[（(，,]|$)/.test(i.name) : n === "鸡蛋" ? /^鸡蛋(?:[（(，,]|$)/.test(i.name) : i.name.toLowerCase().includes(n.toLowerCase())).slice(0, 8) : [];
}
const ry = { class: "vb-voice-transcript" }, uy = ["disabled"], dy = ["disabled"], cy = {
  key: 0,
  role: "status"
}, vy = { class: "vb-voice-card-meta" }, my = ["max", "disabled"], py = ["disabled"], fy = ["value"], by = {
  key: 1,
  role: "status"
}, gy = {
  key: 2,
  class: "vb-muted-empty"
}, hy = { class: "vb-voice-candidates" }, yy = { class: "vb-voice-candidate-fields" }, ky = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], wy = ["onUpdate:modelValue", "disabled", "aria-label"], $y = ["disabled", "aria-label", "onClick"], Cy = ["onUpdate:modelValue", "disabled", "aria-label"], Iy = ["value"], _y = { class: "vb-voice-estimated" }, Ay = ["onUpdate:modelValue", "disabled"], Sy = ["disabled"], xy = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Ey = { class: "vb-voice-card-actions" }, My = ["disabled"], Uy = ["disabled"], Dy = {
  __name: "VoiceRecordCard",
  props: { transcript: String, date: String },
  emits: ["close", "confirm", "saved"],
  setup(t, { emit: a }) {
    const n = t, i = a, d = E(n.transcript || ""), r = E(""), u = E(n.date || Me()), c = E("unspecified"), m = E([]), v = E(""), f = E(""), h = E(!1), $ = we(), p = crypto.randomUUID();
    let w = !1;
    Ee(() => {
      w = !0;
    });
    function b() {
      const D = ga(d.value);
      m.value = D.items, c.value = D.meal, v.value = D.warning, r.value = d.value, f.value = "";
    }
    b();
    const y = K(() => d.value !== r.value), k = K(() => !y.value && tt(u.value) && u.value <= Me() && m.value.length > 0 && m.value.every((D) => D.name.trim() && Number(D.grams) >= 0.1 && Number(D.grams) <= 5e3));
    function S(D) {
      D.foodId = "", D.estimated = !0, D.basis = "名称已修改，请重新核对可食部克数。";
    }
    async function R() {
      if (!(h.value || !k.value)) {
        h.value = !0, f.value = "";
        try {
          const D = m.value.map((M) => ({ ...M, grams: Number(M.grams) })), A = D.map((M) => M.foodId).filter(Boolean);
          if (A.length && await it(A), w) return;
          if (we() !== $) throw Error("账号已切换，请重新确认语音记录。");
          i("confirm", { confirmationId: p, actor: $, date: u.value, meal: c.value, items: D, onResult: (M) => {
            h.value = !1, M.ok ? i("saved") : f.value = M.error || "保存未完成，请保留此卡后重试。";
          } });
        } catch (D) {
          h.value = !1, f.value = D.message || "未能读取食物详情，请重试。";
        }
      }
    }
    return (D, A) => (s(), fe(Qe, {
      title: "语音待确认记录",
      wide: "",
      onClose: A[5] || (A[5] = (M) => D.$emit("close"))
    }, {
      default: Ye(() => [
        A[13] || (A[13] = e("p", { class: "vb-voice-card-intro" }, "核对后才写入日记。按个、碗换算的重量是估算；未选择具体目录食物时，营养成分保持未知。", -1)),
        e("label", ry, [
          A[6] || (A[6] = O("识别原文", -1)),
          ie(e("textarea", {
            "onUpdate:modelValue": A[0] || (A[0] = (M) => d.value = M),
            maxlength: "1200",
            rows: "2",
            disabled: h.value,
            "aria-label": "修正语音识别原文"
          }, null, 8, uy), [
            [ke, d.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: h.value,
          onClick: b
        }, "按修正文字重新解析", 8, dy),
        y.value ? (s(), l("p", cy, "识别原文已修改，请先重新解析后确认，避免写入旧候选。")) : C("", !0),
        e("div", vy, [
          e("label", null, [
            A[7] || (A[7] = O("日期", -1)),
            ie(e("input", {
              "onUpdate:modelValue": A[1] || (A[1] = (M) => u.value = M),
              type: "date",
              max: g(Me)(),
              disabled: h.value,
              "aria-label": "语音记录日期"
            }, null, 8, my), [
              [ke, u.value]
            ])
          ]),
          e("label", null, [
            A[8] || (A[8] = O("餐次", -1)),
            ie(e("select", {
              "onUpdate:modelValue": A[2] || (A[2] = (M) => c.value = M),
              disabled: h.value,
              "aria-label": "语音记录餐次"
            }, [
              (s(!0), l(z, null, G(g(qt), ([M, j]) => (s(), l("option", {
                key: M,
                value: M
              }, o(j), 9, fy))), 128))
            ], 8, py), [
              [Je, c.value]
            ])
          ])
        ]),
        v.value ? (s(), l("p", by, o(v.value), 1)) : C("", !0),
        m.value.length ? C("", !0) : (s(), l("p", gy, "还未提取到食物，可修正原文后重新解析，或手动补充一项。")),
        e("div", hy, [
          (s(!0), l(z, null, G(m.value, (M, j) => (s(), l("article", {
            key: j,
            class: "vb-voice-candidate"
          }, [
            e("div", yy, [
              e("label", null, [
                O("食物 " + o(j + 1), 1),
                ie(e("input", {
                  "onUpdate:modelValue": (q) => M.name = q,
                  disabled: h.value,
                  maxlength: "100",
                  "aria-label": "食物名称 " + (j + 1),
                  onInput: (q) => S(M)
                }, null, 40, ky), [
                  [ke, M.name]
                ])
              ]),
              e("label", null, [
                A[9] || (A[9] = O("可食部（克）", -1)),
                ie(e("input", {
                  "onUpdate:modelValue": (q) => M.grams = q,
                  disabled: h.value,
                  type: "number",
                  min: "0.1",
                  max: "5000",
                  step: "0.1",
                  placeholder: "待确认",
                  "aria-label": "食物克数 " + (j + 1)
                }, null, 8, wy), [
                  [ke, M.grams]
                ])
              ]),
              e("button", {
                type: "button",
                class: "vb-icon-button",
                disabled: h.value,
                "aria-label": "移除语音食物 " + (j + 1),
                onClick: (q) => m.value.splice(j, 1)
              }, [
                L(H, {
                  name: "close",
                  size: 16
                })
              ], 8, $y)
            ]),
            e("label", null, [
              A[11] || (A[11] = O("匹配目录样本", -1)),
              ie(e("select", {
                "onUpdate:modelValue": (q) => M.foodId = q,
                disabled: h.value,
                "aria-label": "匹配食物 " + (j + 1)
              }, [
                A[10] || (A[10] = e("option", { value: "" }, "仅记名称（营养成分未知）", -1)),
                (s(!0), l(z, null, G(g(iy)(M.name), (q) => (s(), l("option", {
                  key: q.key,
                  value: q.key
                }, o(q.name) + " · " + o(q.state || "请核对品种与做法"), 9, Iy))), 128))
              ], 8, Cy), [
                [Je, M.foodId]
              ])
            ]),
            e("small", null, o(M.basis), 1),
            e("label", _y, [
              ie(e("input", {
                "onUpdate:modelValue": (q) => M.estimated = q,
                type: "checkbox",
                disabled: h.value
              }, null, 8, Ay), [
                [mt, M.estimated]
              ]),
              A[12] || (A[12] = O("重量为估算", -1))
            ])
          ]))), 128))
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: h.value || m.value.length >= 12,
          onClick: A[3] || (A[3] = (M) => m.value.push({ name: "", foodId: "", grams: null, estimated: !0, basis: "手动补充，请核对可食部克数。" }))
        }, "＋ 补充食物", 8, Sy),
        f.value ? (s(), l("p", xy, o(f.value), 1)) : C("", !0),
        e("div", Ey, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: h.value,
            onClick: A[4] || (A[4] = (M) => D.$emit("close"))
          }, "仅保留文字", 8, My),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: h.value || !k.value,
            onClick: R
          }, o(h.value ? "正在保存…" : "确认写入日记"), 9, Uy)
        ])
      ]),
      _: 1
    }));
  }
}, jy = /* @__PURE__ */ Fe(Dy, [["__scopeId", "data-v-fb1fd975"]]);
function Ny(t, a, n) {
  let i = !1, d = !1, r = null, u = null, c = null, m = 0, v = "", f = "";
  const h = "--vb-sticky-topbar-height";
  function $() {
    if (m = 0, d) return;
    const b = t.value, y = Math.ceil(b?.getBoundingClientRect().height || 0), k = y + "px", S = document.documentElement.style;
    S.getPropertyValue(h) !== k && S.setProperty(h, k), b?.classList.toggle("is-scrolled", y > 0 && Math.max(0, window.scrollY || 0) + Math.max(0, a.value?.scrollTop || 0) > 4);
  }
  function p() {
    !m && !d && (m = requestAnimationFrame($));
  }
  function w() {
    !i || d || (c !== a.value && (c?.removeEventListener("scroll", p), c = a.value, c?.addEventListener("scroll", p, { passive: !0 })), u !== t.value && (u && r?.unobserve(u), u = t.value, u && r?.observe(u)), $());
  }
  pe([t, a, n], w, { flush: "post" }), Oe(() => {
    i = !0;
    const b = document.documentElement.style;
    v = b.getPropertyValue(h), f = b.getPropertyPriority(h), typeof ResizeObserver < "u" && (r = new ResizeObserver(p)), window.addEventListener("scroll", p, { passive: !0 }), window.addEventListener("resize", p, { passive: !0 }), w();
  }), Ee(() => {
    d = !0, cancelAnimationFrame(m), r?.disconnect(), c?.removeEventListener("scroll", p), window.removeEventListener("scroll", p), window.removeEventListener("resize", p), t.value?.classList.remove("is-scrolled");
    const b = document.documentElement.style;
    v ? b.setProperty(h, v, f) : b.removeProperty(h);
  });
}
function Ry(t, a) {
  const n = matchMedia("(prefers-reduced-motion: reduce)"), i = matchMedia("(hover:hover) and (pointer:fine)");
  let d = 0, r = null, u = null, c = null;
  function m() {
    cancelAnimationFrame(d), d = 0, r?.style.removeProperty("--light-x"), r?.style.removeProperty("--light-y"), r?.removeAttribute("data-glint"), r = null;
  }
  function v() {
    d = 0;
    const $ = c.target.closest?.(".vb-app :is(.vb-button,.vb-account-trigger,.vb-photo-button,.vb-chat-voice-button,.vb-simple-new,.vb-simple-starters button,.lc-card,.vb-glass,.vb-food-card,.vb-tier-card)");
    if (r !== $ && m(), !$ || !$.isConnected || $.matches(":disabled")) return;
    const p = $.getBoundingClientRect();
    r = $, r.style.setProperty("--light-x", Math.round(c.clientX - p.left) + "px"), r.style.setProperty("--light-y", Math.round(c.clientY - p.top) + "px"), r.setAttribute("data-glint", "");
  }
  function f($) {
    !i.matches || n.matches || $.pointerType !== "mouse" || (c = $, d || (d = requestAnimationFrame(v)));
  }
  function h() {
    m(), u?.cancel();
  }
  pe(t, () => {
    h();
    const $ = a.value;
    !$?.animate || n.matches || t.value === "backend" || (u = $.animate(
      [{ opacity: 0.6, translate: "0 6px" }, { opacity: 1, translate: "none" }],
      { duration: 210, easing: "cubic-bezier(.2,.75,.28,1)" }
    ));
  }, { flush: "post" }), Oe(() => {
    document.addEventListener("pointermove", f, { passive: !0 }), document.addEventListener("scroll", m, !0), document.documentElement.addEventListener("pointerleave", m), window.addEventListener("blur", m), n.addEventListener("change", h);
  }), Ee(() => {
    h(), document.removeEventListener("pointermove", f), document.removeEventListener("scroll", m, !0), document.documentElement.removeEventListener("pointerleave", m), window.removeEventListener("blur", m), n.removeEventListener("change", h);
  });
}
const Ty = ["data-theme"], Py = ["inert"], Oy = { class: "vb-breadcrumb" }, Fy = { class: "vb-topbar-actions" }, zy = { class: "vb-local-chip" }, Ly = ["aria-label"], qy = {
  key: 0,
  class: "vb-storage-error",
  role: "alert"
}, Vy = {
  key: 9,
  role: "alert"
}, By = {
  key: 2,
  class: "vb-footer"
}, Jy = { class: "vb-reset-actions" }, Gy = {
  __name: "App",
  props: {
    initialPage: String,
    initialEditor: Boolean
  },
  setup(t) {
    const a = Va(() => import("./BackendPage-BsYoQ2Qe.js")), { state: n, theme: i, nutrition: d, records: r, storageError: u, updateProfile: c, saveRecord: m, saveVoiceRecord: v, clearDraftAfterSave: f, addToDraft: h, addPlanToDraft: $, toggleHabit: p } = In(), { toggleTheme: w } = Qa(i), { reports: b, reportStorageError: y, loadReports: k, latestReport: S, isStale: R, generateReport: D } = rs();
    k();
    const A = t, M = K(() => n.flags.includes("孕期或哺乳期") ? { ...n.profile, physiologicalStage: "special" } : n.profile || {}), j = { overview: "/", dietAssistant: "/chat", diary: "/diary", mealplan: "/plan", assessment: "/analysis", food: "/foods", profile: "/profile", about: "/about", membership: "/membership", backend: "/backend" }, q = E(location.pathname === "/" ? A.initialPage ?? P() : P()), re = E(A.initialEditor), he = E(!1), ee = E(!1), W = E(null), ne = E(null), me = E(null), Ie = E(Me()), se = E(!1), Ve = E(null), oe = E(null);
    Ny(Ve, oe, q);
    const V = E([]), J = K(() => V.value.length > 0), $e = K(() => ({ overview: ["查看已记录摄入与能量需求。", "未记录日期不会按零摄入计算。"], diary: ["选择照片后核对食物与克数。", "保存记录后才会计入当天汇总。"], food: ["搜索具体品种并核对生熟状态。", "营养数据按每100克可食部展示。"], mealplan: ["方案只是待确认建议。", "核对份量与价格后再加入草稿。"], dietAssistant: ["提问前可选择是否联网。", "照片识别与 AI 估算都需要核对。"], assessment: ["比较前先确认记录覆盖范围。"], profile: ["在这里调整自动分析和照片识别。"], about: ["查看数据依据、安全与隐私说明。"] })[q.value] || []);
    function F({ label: Q, restore: B }) {
      V.value = [...V.value.slice(-9), { label: Q, restore: B }], clearTimeout(ce), W.value = { message: Q + "，可撤销", undo: U }, ce = setTimeout(() => W.value = null, 7e3);
    }
    function U() {
      const Q = V.value.at(-1);
      Q && (V.value = V.value.slice(0, -1), Q.restore(), W.value = null);
    }
    ws("pushUndo", F);
    const I = E(""), ae = E(""), Y = E(""), be = K(() => b.value.find((Q) => Q.id === ae.value) || S(I.value)), Ue = K(() => n.records.find((Q) => Q.date === I.value)), Ae = { overview: "概览", dietAssistant: "维衡 AI 助手", assessment: "营养分析", mealplan: "膳食方案", diary: "饮食记录", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, Ce = K(() => Te.value ? dn.value === "error" ? "账号同步暂不可用 · 本机副本保留" : dn.value === "syncing" || dn.value === "pending" ? "账号数据同步中…" : "邮箱账号 · 服务器保存" : "游客本地保存 · AI 按需联网");
    let ce, Ne = 0;
    function Z(Q, B = null) {
      B && F({ label: Q, restore: B }), clearTimeout(ce), W.value = { message: Q, undo: B ? U : null }, ce = setTimeout(() => W.value = null, 7e3);
    }
    function P() {
      return /^\/backend(?:\/|$)/.test(location.pathname) ? "backend" : Object.entries(j).find(([, Q]) => Q === location.pathname.replace(/\/$/, "") || Q === location.pathname)?.[0] || "overview";
    }
    Ry(q, ne);
    function T() {
      Le(() => {
        ne.value?.focus({ preventScroll: !0 });
        let Q = "";
        try {
          Q = decodeURIComponent(location.hash.slice(1));
        } catch {
        }
        Q ? document.getElementById(Q)?.scrollIntoView({ block: "start" }) : (ne.value?.closest?.(".vb-main")?.scrollTo?.({ top: 0, behavior: "auto" }), window.scrollTo({ top: 0, behavior: "auto" }));
      });
    }
    function te(Q, B = "") {
      if (!Object.hasOwn(j, Q) || Q === "backend" && Te.value?.role !== "judge") return;
      q.value = Q;
      const le = j[Q] + (typeof B == "string" && /^[a-z0-9-]+$/i.test(B) ? "#" + B : "");
      location.pathname + location.search + location.hash !== le && history.pushState(null, "", le), T();
    }
    function ye() {
      re.value = !1, he.value = !0;
    }
    function De() {
      he.value = !1;
    }
    function nt(Q) {
      ee.value = !1, te("about"), Le(() => document.getElementById(Q)?.scrollIntoView({ block: "start" }));
    }
    function Et(Q) {
      const B = c(Q);
      if (B) {
        Z(B);
        return;
      }
      re.value = !1, te("overview"), Z(Te.value ? "身体档案已保存，账号同步状态可在账号面板查看" : "身体档案已保存到当前浏览器");
    }
    async function Xe(Q, B = !1) {
      const le = ++Ne;
      Y.value = "", I.value = Q.date, ae.value = "";
      try {
        const at = D(Q, M.value, { force: B });
        await Le();
        const jt = await at;
        le === Ne && I.value === Q.date && (ae.value = jt?.id || "");
      } catch (at) {
        le === Ne && (Y.value = at.message || "分析暂时不可用，请重试。");
      }
    }
    const st = E(null);
    function Yt(Q) {
      Q.actor === we() && (st.value = Q);
    }
    function Mt() {
      st.value?.onClose?.(), st.value = null;
    }
    function xn() {
      const Q = st.value;
      st.value = null, Q?.onSaved?.();
    }
    function En(Q) {
      if (Q.actor !== we()) {
        Q.onResult?.({ ok: !1, error: "账号已切换，请重新确认记录。" });
        return;
      }
      const B = v(Q);
      B.ok && (Ie.value = Q.date, B.duplicate || wn(we(), "record", { recordDate: Q.date }), Z(B.duplicate ? "这次语音已经记录，无需重复保存。" : "语音记录已写入日记。")), Q.onResult?.(B);
    }
    function Mn(Q) {
      if (!se.value) {
        se.value = !0;
        try {
          const B = m(Q);
          if (!B.ok) {
            Z(B.error);
            return;
          }
          wn(we(), "record", { recordDate: B.record.date }), Ie.value = B.record.date, f(B.record.date, B.record), Z("饮食记录已保存，正在生成 AI 分析"), Xe(B.record);
        } finally {
          se.value = !1;
        }
      }
    }
    function Xt(Q, B) {
      I.value = Q, ae.value = B || "", Y.value = "";
    }
    function Tt(Q) {
      tt(Q) && Q <= Me() && (Ie.value = Q), I.value = "", te("diary");
    }
    function Qt(Q = I.value) {
      const B = n.records.find((le) => le.date === Q);
      B && Xe(B, !0);
    }
    function Zt(Q) {
      if (!tt(Q.date) || Q.date > Me() || Number(Q.grams) < 0.1 || Number(Q.grams) > 5e3) {
        Z("请核对日期与食用克数。");
        return;
      }
      const B = h(Q);
      Ie.value = Q.date, me.value = null, te("diary"), Z(B ? "已加入“本次选择”，核对后保存这一天。" : "已加入当前页面，但本地存储失败，请保留此页。");
    }
    async function en(Q) {
      const B = we();
      try {
        if (await it(Q.items.map((at) => at.foodId)), B !== we()) return;
      } catch (at) {
        Q.onResult?.({ ok: !1, error: at.message }), Z(at.message);
        return;
      }
      const le = $(Q);
      if (Q.onResult?.(le), !le.ok) {
        Z(le.error);
        return;
      }
      Ie.value = Q.date, te("diary"), Z(le.duplicate ? "该方案已加入草稿，不会重复添加。" : "已加入本次选择；实际吃过后核对份量并保存当天记录。");
    }
    function tn(Q) {
      const B = n.records.find((le) => le.date === Q);
      B && (n.records = n.records.filter((le) => le.date !== Q), Z("这条饮食记录已删除，报告快照仍保留。", () => {
        m(B), W.value = null;
      }));
    }
    function Pt(Q) {
      const B = Q.target?.closest?.("input,textarea,[contenteditable]"), le = Q.ctrlKey || Q.metaKey;
      le && Q.key.toLowerCase() === "k" ? (Q.preventDefault(), te("food"), Le(() => document.querySelector('[aria-label="食物查询关键词"]')?.focus())) : le && Q.key.toLowerCase() === "s" && q.value === "diary" ? (Q.preventDefault(), document.querySelector(".vb-save-record:not(:disabled)")?.click()) : le && Q.key.toLowerCase() === "z" && !B && J.value ? (Q.preventDefault(), U()) : Q.key === "?" && !le && !B && (Q.preventDefault(), ee.value = !0);
    }
    function Ut() {
      q.value = P(), T();
    }
    function rt() {
      I.value = "", me.value = null, W.value = null, te("membership");
    }
    ws("openMembership", rt);
    function Dt() {
      Z("当前积分不足，可前往会员中心领取积分或查看会员方案。"), W.value.credits = !0;
    }
    const It = () => {
      ls().catch(() => {
      });
    };
    return Oe(() => {
      P() !== q.value && history.replaceState(null, "", j[q.value] || "/"), T(), It(), window.addEventListener("focus", It), window.addEventListener("weiheng-credits-exhausted", Dt), window.addEventListener("keydown", Pt), window.addEventListener("popstate", Ut);
    }), Ee(() => {
      clearTimeout(ce), window.removeEventListener("focus", It), window.removeEventListener("weiheng-credits-exhausted", Dt), window.removeEventListener("keydown", Pt), window.removeEventListener("popstate", Ut);
    }), (Q, B) => (s(), l("div", {
      class: Se(["vb-app", { "is-diary": q.value === "diary", "is-chat": q.value === "dietAssistant", "is-admin": q.value === "backend" }]),
      "data-theme": g(i)
    }, [
      e("div", {
        inert: he.value || re.value || me.value || I.value || ee.value || void 0
      }, [
        q.value !== "backend" ? (s(), fe(Za, {
          key: 0,
          active: q.value,
          onNavigate: te,
          onHelp: B[0] || (B[0] = (le) => ee.value = !0)
        }, null, 8, ["active"])) : C("", !0),
        e("div", {
          ref_key: "mainShell",
          ref: oe,
          class: "vb-main"
        }, [
          q.value !== "backend" ? (s(), l("header", {
            key: 0,
            ref_key: "topbar",
            ref: Ve,
            class: "vb-topbar"
          }, [
            e("span", Oy, [
              B[25] || (B[25] = e("span", null, "营养工作台", -1)),
              B[26] || (B[26] = e("i", null, "/", -1)),
              O(o(Ae[q.value]), 1)
            ]),
            e("div", Fy, [
              e("span", zy, [
                B[27] || (B[27] = e("i", { class: "vb-status-dot" }, null, -1)),
                O(o(Ce.value), 1)
              ]),
              e("button", {
                class: "vb-account-trigger vb-topbar-help",
                "aria-label": "使用帮助",
                onClick: B[1] || (B[1] = (le) => ee.value = !0)
              }, "帮助"),
              e("button", {
                class: "vb-account-trigger vb-topbar-membership",
                onClick: B[2] || (B[2] = (le) => te("membership"))
              }, "会员"),
              g(Te)?.role === "judge" ? (s(), l("button", {
                key: 0,
                class: "vb-account-trigger",
                onClick: B[3] || (B[3] = (le) => te("backend"))
              }, "后端管理")) : C("", !0),
              e("button", {
                class: "vb-account-trigger vb-topbar-account",
                onClick: ye
              }, o(g(Te) ? "已登录" : "登录"), 1),
              e("button", {
                class: "vb-theme-button",
                "aria-label": g(i) === "light" ? "切换至深色模式" : "切换至浅色模式",
                onClick: B[4] || (B[4] = (...le) => g(w) && g(w)(...le))
              }, [
                L(H, {
                  name: g(i) === "light" ? "moon" : "sun",
                  size: 19
                }, null, 8, ["name"])
              ], 8, Ly),
              e("button", {
                class: "vb-avatar",
                "aria-label": "查看个人档案",
                onClick: B[5] || (B[5] = (le) => te("profile"))
              }, [
                L(H, {
                  name: "person",
                  size: 18
                })
              ])
            ])
          ], 512)) : C("", !0),
          e("main", {
            ref_key: "content",
            ref: ne,
            class: "vb-content",
            tabindex: "-1"
          }, [
            g(u) || g(y) ? (s(), l("p", qy, o(g(u) || g(y)), 1)) : C("", !0),
            (s(), l(z, { key: 1 }, [
              ie(L(md, {
                active: q.value === "dietAssistant",
                records: g(n).records,
                targets: g(d),
                profile: M.value,
                "initial-date": Ie.value,
                onProposeVoiceRecord: Yt,
                onCancelVoiceRecord: Mt
              }, null, 8, ["active", "records", "targets", "profile", "initial-date"]), [
                [qa, q.value === "dietAssistant"]
              ]),
              q.value === "overview" ? (s(), fe(eo, {
                key: 0,
                guest: !g(Te),
                profile: M.value,
                nutrition: g(d),
                "record-count": g(r).length,
                records: g(r),
                reports: g(b),
                onEdit: B[6] || (B[6] = (le) => re.value = !0),
                onNavigate: te
              }, null, 8, ["guest", "profile", "nutrition", "record-count", "records", "reports"])) : C("", !0),
              q.value === "assessment" ? (s(), fe(oc, {
                key: 1,
                records: g(r),
                habits: g(n).habits,
                flags: g(n).flags,
                reports: g(b),
                profile: M.value,
                onNavigate: te,
                onToggleHabit: g(p),
                onOpenReport: Xt,
                onRetryReport: Qt,
                onRecordDate: Tt
              }, null, 8, ["records", "habits", "flags", "reports", "profile", "onToggleHabit"])) : q.value === "diary" ? (s(), fe(Am, {
                key: 2,
                records: g(r),
                reports: g(b),
                profile: M.value,
                nutrition: g(d),
                "initial-date": Ie.value,
                saving: se.value,
                onSave: Mn,
                onRemove: tn,
                onAnalysis: Xt,
                onBrowse: B[7] || (B[7] = (le) => te("food")),
                onDetail: B[8] || (B[8] = (le) => me.value = g(de)[le])
              }, null, 8, ["records", "reports", "profile", "nutrition", "initial-date", "saving"])) : q.value === "food" ? (s(), fe(jp, {
                key: 3,
                onDetail: B[9] || (B[9] = (le) => me.value = g(de)[le])
              })) : q.value === "mealplan" ? (s(), fe(lg, {
                key: 4,
                nutrition: g(d),
                preferences: g(n).preferences,
                flags: g(n).flags,
                profile: M.value,
                records: g(n).records,
                onNavigate: te,
                onAddPlan: en
              }, null, 8, ["nutrition", "preferences", "flags", "profile", "records"])) : q.value === "profile" ? (s(), fe(Eg, {
                key: 5,
                profile: M.value,
                nutrition: g(d),
                flags: g(n).flags,
                "onUpdate:flags": B[10] || (B[10] = (le) => g(n).flags = le),
                preferences: g(n).preferences,
                "onUpdate:preferences": B[11] || (B[11] = (le) => g(n).preferences = le),
                onEdit: B[12] || (B[12] = (le) => re.value = !0)
              }, null, 8, ["profile", "nutrition", "flags", "preferences"])) : q.value === "about" ? (s(), fe(ah, {
                key: 6,
                flags: g(n).flags,
                onNavigate: te
              }, null, 8, ["flags"])) : q.value === "backend" && g(Te)?.role === "judge" ? (s(), fe(g(a), {
                key: 7,
                onExit: B[13] || (B[13] = (le) => te("overview")),
                onNavigate: te
              })) : q.value === "membership" ? (s(), fe(oy, { key: 8 })) : q.value === "backend" ? (s(), l("section", Vy, [...B[28] || (B[28] = [
                e("h1", null, "404", -1),
                e("p", null, "页面不存在。", -1)
              ])])) : C("", !0)
            ], 64)),
            q.value !== "backend" ? (s(), l("footer", By, [
              L(H, {
                name: "leaf",
                size: 14
              }),
              B[29] || (B[29] = O("维衡 AI · 把健康，放进每一餐", -1)),
              B[30] || (B[30] = e("span", null, "营养信息仅供一般参考 · © 2026 维衡 AI 版权所有", -1))
            ])) : C("", !0)
          ], 512)
        ], 512)
      ], 8, Py),
      st.value ? (s(), fe(jy, {
        key: 0,
        transcript: st.value.transcript,
        date: st.value.date,
        onClose: Mt,
        onConfirm: En,
        onSaved: xn
      }, null, 8, ["transcript", "date"])) : C("", !0),
      re.value ? (s(), fe(pl, {
        key: 1,
        profile: g(n).profile,
        onComplete: Et,
        onClose: B[14] || (B[14] = (le) => re.value = !1),
        onLogin: ye
      }, null, 8, ["profile"])) : C("", !0),
      he.value ? (s(), fe(to, {
        key: 2,
        onClose: De
      })) : C("", !0),
      me.value ? (s(), fe(li, {
        key: 3,
        "food-id": me.value.key,
        onClose: B[15] || (B[15] = (le) => me.value = null),
        onAdd: Zt
      }, null, 8, ["food-id"])) : C("", !0),
      I.value ? (s(), fe(Li, {
        key: 4,
        report: be.value,
        record: Ue.value,
        stale: be.value ? g(R)(be.value, Ue.value, M.value) : !1,
        error: Y.value,
        date: I.value,
        onRecord: B[16] || (B[16] = (le) => Tt(I.value)),
        onClose: B[17] || (B[17] = (le) => {
          I.value = "", ae.value = "";
        }),
        onRetry: B[18] || (B[18] = (le) => Qt())
      }, null, 8, ["report", "record", "stale", "error", "date"])) : C("", !0),
      ee.value ? (s(), fe(Qe, {
        key: 5,
        title: "使用帮助",
        onClose: B[22] || (B[22] = (le) => ee.value = !1)
      }, {
        default: Ye(() => [
          e("p", null, "当前页面：" + o(Ae[q.value]), 1),
          e("ul", null, [
            (s(!0), l(z, null, G($e.value, (le) => (s(), l("li", { key: le }, o(le), 1))), 128))
          ]),
          B[31] || (B[31] = e("h3", null, "快捷键", -1)),
          B[32] || (B[32] = e("ul", null, [
            e("li", null, "Ctrl/Cmd+K：搜索食物"),
            e("li", null, "Ctrl/Cmd+S：保存饮食记录"),
            e("li", null, "Ctrl/Cmd+Z：撤销最近一次移除或删除"),
            e("li", null, "?：打开帮助；Esc：关闭弹窗")
          ], -1)),
          B[33] || (B[33] = e("h3", null, "常见问题", -1)),
          B[34] || (B[34] = e("ul", null, [
            e("li", null, "未知值不会按零计算。"),
            e("li", null, "AI 估算与数据库值分开标记。"),
            e("li", null, "照片识别结果请核对食物与克数。"),
            e("li", null, "导出前确认记录和日期。")
          ], -1)),
          e("div", Jy, [
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: B[19] || (B[19] = (le) => nt("reference-title"))
            }, "数据依据"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: B[20] || (B[20] = (le) => nt("about-safety-heading"))
            }, "安全中心"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: B[21] || (B[21] = (le) => nt("about-reset-heading"))
            }, "隐私与使用说明")
          ])
        ]),
        _: 1
      })) : C("", !0),
      W.value ? (s(), l("div", {
        key: W.value.message,
        class: "vb-toast",
        role: "status"
      }, [
        L(H, {
          name: "check",
          size: 17
        }),
        e("span", null, o(W.value.message), 1),
        W.value.credits ? (s(), l("button", {
          key: 0,
          onClick: rt
        }, "前往会员中心")) : C("", !0),
        W.value.undo ? (s(), l("button", {
          key: 1,
          onClick: B[23] || (B[23] = (...le) => W.value.undo && W.value.undo(...le))
        }, "撤销")) : C("", !0),
        e("button", {
          class: "vb-toast-close",
          "aria-label": "关闭通知",
          onClick: B[24] || (B[24] = (le) => W.value = null)
        }, [
          L(H, {
            name: "close",
            size: 15
          })
        ])
      ])) : C("", !0)
    ], 10, Ty));
  }
}, Hy = /* @__PURE__ */ Fe(Gy, [["__scopeId", "data-v-4076b3bc"]]), ek = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hy
}, Symbol.toStringTag, { value: "Module" }));
export {
  ek as A,
  Ao as C,
  na as M
};

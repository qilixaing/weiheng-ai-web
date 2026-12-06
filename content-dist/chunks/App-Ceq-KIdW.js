import { r as U, a as Y, b as Mt, w as be, o as a, d as o, e, F as V, f as W, n as Is, g as $e, h as Ge, i as F, j as w, k as dt, t as l, l as ce, m as oe, v as he, p as T, u as b, q as ze, s as Ye, x as Me, y as tt, z as vt, A as Mn, B as je, C as gt, D as ca, E as os, G as Es, H as va, I as ma, J as gn, K as pa, L as ba, M as ls } from "./vue-runtime-BsJZZWx1.js";
import { v as We, t as Ee, F as de, c as Ft, r as yt, m as xs, n as fa, a as xn, b as zt, A as zn, d as Us, e as Xe, f as js, g as sn, M as nt, h as Fn, i as an, j as Ln, _ as J, p as ga, s as Ds, k as Tt, l as is, N as ha, o as rt, q as st, L as Rs, u as ya, w as Je, C as hn, G as Ns, x as Un, y as cn, z as ka, B as yn, P as kn, R as wa, D as wn, E as $a, H as rs, I as St, J as Ht, K as Ts, O as Vn, Q as Bn, S as _a, T as Ca, U as Sa, V as Aa } from "./useThemeTransition-r0HNvqo6.js";
import { a as Ve, t as Ps, b as Ia, c as ke, s as Ea, d as Re, e as xa, f as Ua, g as ja, h as Qt } from "./main-DCThiSUC.js";
import { i as ht, l as Da, a as jn, b as Ra, c as Na, r as Ta } from "./localDatabase-BpmEVAB1.js";
import { _ as qn, a as Pa } from "./IntakeAnalysis-CAJDEfbU.js";
import { deleteAccountImage as Oa, fetchAccountImage as Ma, uploadAccountImage as za } from "./accountMedia-Cp1MRWy5.js";
function Fa(t, s) {
  if (!s || !We(s.date) || s.date > Ee() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(s.meal) || !Array.isArray(s.items) || !s.items.length || s.items.length > 12 || !/^[a-f0-9-]{36}$/i.test(s.confirmationId || "")) throw Error("请核对语音记录的日期、餐次和食物。");
  if (t && t.date !== s.date) throw Error("记录日期已变化，请重新确认。");
  const n = s.items.map((i, u) => {
    const c = i.foodId && Object.hasOwn(de, i.foodId) ? de[i.foodId] : null, f = Number(i.grams), v = String(c?.name || i.name || "").trim();
    if (i.foodId && !c || !v || v.length > 100 || !Number.isFinite(f) || f < 0.1 || f > 5e3) throw Error("请为每项食物填写 0.1～5000 克，并确认具体食物。");
    return { id: "voice-" + s.confirmationId + "-" + u, foodId: c?.key || null, name: v, grams: f, meal: s.meal, source: "voice", estimated: !!i.estimated, referenceConfirmed: !0, ...c ? { nutritionSnapshot: Ft(c) } : {} };
  }), r = yt(t), d = n.filter((i) => r.some((u) => u.id === i.id));
  if (d.length === n.length) return { record: t, entries: [], duplicate: !0 };
  if (d.length) throw Error("这次语音已有部分记录，请打开日记核对，避免重复添加。");
  if (r.length + n.length > 300) throw Error("当天食物已达到 300 项，请核对后再添加。");
  return { record: xs({ ...t, date: s.date, entries: [...r, ...n] }, t), entries: n, duplicate: !1 };
}
function La(t, s, n) {
  if (t)
    if (Array.isArray(t.savedEntries)) t.savedEntries = yt(s);
    else for (const r of n) t.entries.some((d) => d.id === r.id) || t.entries.push(r);
}
function Va(t, s) {
  if (!s || !We(s.date) || s.date > Ee() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(s.meal) || !Array.isArray(s.items) || !s.items.length || s.items.length > 8) throw new Error("请核对方案日期、餐次和食物列表。");
  const n = String(s.confirmationId || "").slice(0, 100);
  if (!n) throw new Error("方案缺少确认编号，请重新生成。");
  if (t.appliedBatches?.includes(n)) return { draft: t, duplicate: !0 };
  const r = s.items.map((d) => {
    const i = de[d.foodId], u = Number(d.grams);
    if (!i || !Number.isFinite(u) || u < 0.1 || u > 5e3) throw new Error("方案含无效食物或克数，未加入记录。");
    return { id: n + ":" + i.key, foodId: i.key, name: i.name, grams: u, meal: s.meal, group: i.group, source: "catalogue", estimated: !0, referenceConfirmed: !0, nutritionSnapshot: Ft(i) };
  });
  if (new Set(r.map((d) => d.foodId)).size !== r.length) throw new Error("方案含重复食物，未加入记录。");
  return { draft: { ...t, entries: [...t.entries || [], ...r], appliedBatches: [...t.appliedBatches || [], n] }, duplicate: !1 };
}
const on = "weiheng.local.v2", Os = "weiheng.theme.v1", bt = (t) => t == null || typeof t == "string" && t.trim() === "" ? void 0 : Number.isFinite(Number(t)) ? Number(t) : void 0;
function us(t) {
  if (!t) return null;
  const s = ["male", "男", "男性"].includes(t.sex || t.gender) ? "male" : ["female", "女", "女性"].includes(t.sex || t.gender) ? "female" : "", n = (
    /** @type {Record<string,string>} */
    { low: "sedentary", high: "heavy", active: "heavy" }
  ), r = zn.some((i) => i.key === t.activity) ? t.activity : n[String(t.activity)] || "";
  if (zt({ ...t, sex: s, activity: r })) return null;
  const d = { ...t, sex: s, age: bt(t.age), height: bt(t.height), weight: bt(t.weight), activity: r };
  return zt(d) ? null : { ...d, sex: (
    /** @type {'male'|'female'} */
    s
  ), activity: String(r) };
}
function Ms() {
  const t = { profile: null, records: [], drafts: {}, plans: [], habits: {}, flags: [], preferences: "" };
  try {
    const s = JSON.parse(Ve.getItem(on) || "null");
    if (s && typeof s == "object") {
      for (const d of [...Array.isArray(s.records) ? s.records : [], ...Object.values(s.drafts || {})]) for (const i of Array.isArray(d?.entries) ? d.entries : []) i.foodId === "cabbage" && i.name === "白菜" && (i.referenceConfirmed = !1);
      return { ...t, ...s, drafts: s.drafts && typeof s.drafts == "object" ? s.drafts : {}, profile: us(s.profile), records: Array.isArray(s.records) ? s.records : [] };
    }
    const n = JSON.parse(Ve.getItem("vitabalance.v1") || Ve.getItem("vitabalance.guest.v1") || "null"), r = [["medication", "正在使用药物"], ["condition", "有需要管理的健康状况"], ["special", "孕期或哺乳期"], ["supplements", "正在使用营养补充剂"]];
    return n ? { ...t, profile: us(n.profile), records: Array.isArray(n.records) ? n.records : [], plans: Array.isArray(n.plans) ? n.plans : [], flags: r.filter(([d]) => n.profile?.[d]).map(([, d]) => d), preferences: [n.profile?.avoid, n.profile?.allergies ? "需要核对的过敏或不耐受项：" + n.profile.allergies : ""].filter(Boolean).join("；") } : t;
  } catch {
    return t;
  }
}
const we = Mt(Ms()), ft = U("");
let Dn = !1;
typeof window < "u" && window.addEventListener("weiheng-account-synced", () => {
  Dn = !0;
  try {
    Object.assign(we, Ms());
  } finally {
    Dn = !1;
  }
});
const Ba = (() => {
  try {
    return Ve.getItem(Os);
  } catch {
    return null;
  }
})(), zs = U(Ba === "dark" ? "dark" : "light"), Zt = Y(() => Us(we.flags.includes("孕期或哺乳期") ? null : we.profile));
be(we, () => {
  if (!(ht() || Dn))
    try {
      Ve.setItem(on, JSON.stringify({ ...we, calculated: Zt.value })), ft.value = "";
    } catch {
      ft.value = "浏览器未能保存，请检查本地存储空间或隐私设置。";
    }
}, { deep: !0, flush: "sync" });
be(zs, (t) => {
  if (!ht())
    try {
      Ve.setItem(Os, t);
    } catch {
      ft.value = "主题偏好暂时无法保存。";
    }
});
function Gn() {
  const t = Y(() => [...we.records].sort((v, m) => m.date.localeCompare(v.date)));
  function s(v) {
    const m = zt(v);
    return m || (we.profile = { ...we.profile, sex: v.sex || "", ageMonths: bt(v.ageMonths), physiologicalStage: v.physiologicalStage || "general", age: bt(v.age), height: bt(v.height), weight: bt(v.weight), activity: v.activity, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, "");
  }
  function n(v) {
    if (ht()) return { ok: !1, error: "正在重置本地数据，已停止保存。" };
    if (!We(v.date)) return { ok: !1, error: "请选择有效日期。" };
    const m = we.records.find((g) => g.date === v.date), C = Array.isArray(v.entries) ? xs(v, m) : (
      /** @type {DailyRecord} */
      { ...v, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
    );
    if (m && xn(m) === xn(C) && JSON.stringify(m.photoReportIds || []) === JSON.stringify(C.photoReportIds || [])) return { ok: !0, record: m, unchanged: !0 };
    const h = [...we.records.filter((g) => g.date !== C.date), C];
    try {
      Ve.setItem(on, JSON.stringify({ ...we, records: h, calculated: Zt.value }));
    } catch {
      return ft.value = "保存未完成：浏览器本地空间不足或禁止存储。请保留此页，调整后重试。", { ok: !1, error: ft.value };
    }
    return we.records = h, { ok: !0, record: C };
  }
  function r(v) {
    if (ht()) return { ok: !1, error: "正在重置数据，暂停保存。" };
    try {
      const m = we.records.find((g) => g.date === v.date), C = Fa(m, v);
      if (C.duplicate) return { ok: !0, duplicate: !0, record: m };
      const h = n(C.record);
      return h.ok ? (La(we.drafts[v.date], h.record, C.entries), { ...h, duplicate: !1 }) : h;
    } catch (m) {
      return { ok: !1, error: m.message || "语音记录保存失败，请保留当前卡片。" };
    }
  }
  function d(v, m) {
    const C = i(v);
    C && (C.savedEntries = JSON.parse(JSON.stringify(Array.isArray(m?.entries) ? m.entries : [])), C.entries = [], C.photoId = null, C.recognition = null, C.appliedBatches = [], C.photoReportIds = [...m?.photoReportIds || []]);
  }
  function i(v) {
    if (!We(v)) return null;
    if (!we.drafts[v]) {
      const m = we.records.find((C) => C.date === v);
      we.drafts[v] = { date: v, entries: yt(m), notes: m?.notes || "", photoId: m?.photoId || null, recognition: null, appliedBatches: [], photoReportIds: [...m?.photoReportIds || []] };
    }
    return we.drafts[v];
  }
  function u(v) {
    const m = i(v.date);
    if (!m) return !1;
    const C = de[v.foodId || ""];
    return m.entries.push({ id: crypto.randomUUID(), foodId: v.foodId || null, name: C?.name || v.name || "", grams: Number(v.grams), meal: v.meal || "unspecified", group: v.group, source: v.source || "catalogue", estimated: !!v.estimated, referenceConfirmed: !0, nutritionSnapshot: fa(v.nutritionSnapshot, C?.key) || Ft(C) }), !ft.value;
  }
  function c(v, m) {
    const C = new Set(we.habits[v] || []);
    C.has(m) ? C.delete(m) : C.add(m), we.habits[v] = [...C];
  }
  function f(v) {
    if (ht()) return { ok: !1, error: "正在重置数据，暂停添加。" };
    try {
      const m = we.drafts[v.date] || { date: v.date, entries: yt(we.records.find((g) => g.date === v.date)), appliedBatches: [] }, C = Va(m, v);
      if (C.duplicate) return { ok: !0, duplicate: !0 };
      const h = { ...we.drafts, [v.date]: C.draft };
      return Ve.setItem(on, JSON.stringify({ ...we, drafts: h, calculated: Zt.value })), we.drafts = h, { ok: !0, duplicate: !1 };
    } catch (m) {
      return { ok: !1, error: m.message || "方案保存失败，请保留当前页。" };
    }
  }
  return { state: we, theme: zs, nutrition: Zt, records: t, storageError: ft, updateProfile: s, saveRecord: n, saveVoiceRecord: r, clearDraftAfterSave: d, ensureDraft: i, addToDraft: u, addPlanToDraft: f, toggleHabit: c };
}
const it = Object.freeze({ chat: 10, photo: 30, plan: 50 }), qa = 200, Ga = 30, Fs = Object.freeze({
  basic: Object.freeze({ label: "基础版", monthlyGrant: 0, dailyClaim: qa, monthlyFen: 0 }),
  standard: Object.freeze({ label: "标准版", monthlyGrant: 3e3, dailyClaim: 0, monthlyFen: 1500 }),
  premium: Object.freeze({ label: "高级版", monthlyGrant: 1e4, dailyClaim: 0, monthlyFen: 2e3 })
}), Nt = Object.freeze({ chat: "文字问答", photo: "照片识别", plan: "膳食方案" }), Ls = 80, Ja = [
  { id: "month", label: "月会员", months: 1, pricePercent: 100 },
  { id: "year", label: "年会员", months: 12, pricePercent: Ls }
], Ha = Object.freeze(Object.entries(Fs).flatMap(([t, s]) => s.monthlyFen ? Ja.map((n) => Object.freeze({
  id: t + "-" + n.id,
  tier: t,
  period: n.id,
  months: n.months,
  label: s.label + n.label,
  fen: Math.round(s.monthlyFen * n.months * n.pricePercent / 100)
})) : [])), en = (t) => "¥" + (t / 100).toLocaleString("zh-CN", { maximumFractionDigits: 2 }), Wa = Object.freeze({ ...Nt, daily_claim: "每日领取", monthly_grant: "月度发放", refund: "失败退回", judge_demo: "评委演示积分", tier_demo: "演示切档", demo_topup: "演示充值", wechat_topup: "微信充值" }), Ue = U(
  /** @type {CreditSnapshot|null} */
  null
);
let jt, Pt = 0;
async function Vs(t = "", s) {
  const n = await fetch("/api/membership" + t, { cache: "no-store", ...s ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) } : {} }), r = await n.json();
  if (!n.ok) throw Error(r.error || "积分信息暂不可用。");
  return r;
}
async function Jn(t = !1) {
  if (!t && jt) return jt;
  const s = Pt, n = Vs(t ? "?history=1" : "").then((r) => (s === Pt && (Ue.value = r), s === Pt ? r : Ue.value || r));
  t || (jt = n);
  try {
    return await n;
  } finally {
    jt === n && (jt = void 0);
  }
}
async function $n(t, s = {}) {
  const n = await Vs(t, s);
  return Pt++, Ue.value = n, n;
}
function qe(t) {
  return Ue.value !== null && Ue.value.balance < Rn(t);
}
function Rn(t) {
  return t === "photo" && Ue.value?.guest && Number(Ue.value.guestPhotos?.remaining) > 0 ? 0 : it[t];
}
function Ka(t) {
  t.code === "CREDITS_EXHAUSTED" && (Ue.value && typeof t.balance == "number" && (Pt++, Ue.value = { ...Ue.value, balance: t.balance, todayClaimable: t.claimable ?? Ue.value.todayClaimable }), typeof window < "u" && window.dispatchEvent(new Event("weiheng-credits-exhausted")));
}
function Nn(t) {
  typeof window > "u" || (t && Ka(t), Jn().catch(() => {
  }));
}
async function ut(t, s) {
  const n = t === "recognize" ? 15e4 : 9e4;
  let r;
  try {
    r = await fetch("/api/ai/" + t, { method: s === void 0 ? "GET" : "POST", headers: s === void 0 ? {} : { "Content-Type": "application/json" }, body: s === void 0 ? void 0 : JSON.stringify(s), signal: Ps(n) });
  } catch (i) {
    throw new Error(i?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  let d;
  try {
    d = await r.json();
  } catch {
    throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
  }
  if (s !== void 0 && t !== "meal-recalculate" && Nn(d), !r.ok) {
    const i = new Error(d.error || "AI 服务暂时不可用。");
    throw i.code = d.code, i;
  }
  return d;
}
async function Bs(t, s, n, r) {
  const d = Ps(t === "chat" ? 4e5 : 9e4), i = r ? Ia([r, d]) : d;
  let u;
  try {
    u = await fetch("/api/ai/" + t, { method: "POST", headers: { "Content-Type": "application/json", Accept: "text/event-stream" }, body: JSON.stringify({ .../** @type {Record<string, unknown>} */
    s, stream: !0 }), signal: i });
  } catch (g) {
    throw new Error(g?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  if (!u.ok) {
    let g;
    try {
      g = await u.json();
    } catch {
      throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
    }
    Nn(g);
    const y = new Error(g.error || "AI 服务暂时不可用。");
    throw y.code = g.code, y;
  }
  if (!u.body) throw new Error("浏览器没有提供流式读取能力，请更新浏览器后重试。");
  const c = u.body.getReader(), f = new TextDecoder();
  let v = "", m = !1, C = null;
  const h = (g) => {
    const y = g.split(/\r?\n/).filter((_) => _.startsWith("data:")).map((_) => _.slice(5).trimStart()).join(`
`);
    if (!y) return;
    let p;
    try {
      p = JSON.parse(y);
    } catch {
      throw new Error("AI 流式响应格式异常，请重试。");
    }
    if (p?.type === "error") {
      const _ = new Error(p.message || "AI 暂时无法回复，请重试。");
      throw _.code = p.code, _;
    }
    if (p?.type === "progress" && p.step) {
      n(p);
      return;
    }
    if (p?.type === "status" && typeof p.message == "string") {
      n(p);
      return;
    }
    if (p?.type === "delta" && typeof p.text == "string") {
      n(p);
      return;
    }
    p?.type === "done" && typeof p.model == "string" && (C = p, m = !0, n(p));
  };
  try {
    for (; !m; ) {
      const { value: g, done: y } = await c.read();
      if (y) break;
      v += f.decode(g, { stream: !0 });
      let p;
      for (; (p = v.search(/\r?\n\r?\n/)) >= 0; ) {
        const _ = v.slice(p).match(/^\r?\n\r?\n/)[0];
        if (h(v.slice(0, p)), v = v.slice(p + _.length), m) break;
      }
    }
    if (v += f.decode(), v.trim() && !m && h(v), !m || !C) throw new Error("AI 流式连接提前结束，请重试。");
    return C;
  } finally {
    c.releaseLock(), Nn();
  }
}
async function Ya(t, s) {
  const n = await Bs("meal-plan", t, (r) => {
    r.type === "progress" && s(r.step);
  });
  if (!n.result || !["ready", "needs_evidence"].includes(n.result.status)) throw new Error("方案响应不完整，请保留输入并重试。");
  return n.result;
}
const ct = U([]), ln = U(""), _n = /* @__PURE__ */ new Map();
let Cn;
function Hn(t) {
  return t instanceof Error ? t.message : "报告暂时无法保存，请检查浏览器存储权限。";
}
function Xa(t) {
  return t.filter((s) => {
    const n = s.referenceConfirmed === !1 ? void 0 : de[s.foodId || ""];
    return nt.some((r) => {
      const d = Fn(s, n, r.id);
      return typeof d.value != "number" && !d.range;
    });
  });
}
function ds(t) {
  ct.value = [t, ...ct.value.filter((s) => s.id !== t.id)].sort((s, n) => n.requestedAt.localeCompare(s.requestedAt));
}
async function tn(t) {
  try {
    await jn("reports", t), ln.value = "", ds(t);
  } catch (s) {
    throw ln.value = Hn(s), ds({ ...t, persistenceFailed: !0 }), s;
  }
}
function qs() {
  return Cn || (Cn = (async () => {
    try {
      ct.value = (await Da("reports")).sort((t, s) => s.requestedAt.localeCompare(t.requestedAt));
      for (const t of [...ct.value])
        t.status === "pending" && await tn({
          ...t,
          status: "interrupted",
          error: "上次分析在完成前中断，请重试。"
        });
    } catch (t) {
      ln.value = Hn(t);
    }
  })()), Cn;
}
function Qa(t) {
  return ct.value.find((s) => s.date === t);
}
function Za(t, s, n) {
  return !s || t.dataVersion !== js(s, n);
}
async function eo(t, s, { force: n = !1 } = {}) {
  const r = ke();
  if (await Xe(yt(t).filter((h) => h.foodId && !h.nutritionSnapshot).map((h) => String(h.foodId))), ke() !== r || (await qs(), ke() !== r)) return;
  const d = js(t, s), i = `${r}:${t.date}:${d}`, u = _n.get(i);
  if (u) return u;
  const c = ct.value.find(
    (h) => h.date === t.date && h.dataVersion === d && h.status === "complete" && !h.persistenceFailed
  );
  if (c && !n) return c;
  const f = {
    sex: s?.sex,
    age: s?.age,
    height: s?.height,
    weight: s?.weight,
    activity: s?.activity,
    ageMonths: s?.ageMonths,
    physiologicalStage: s?.physiologicalStage
  }, v = yt(t), m = {
    id: crypto.randomUUID(),
    date: t.date,
    recordVersion: xn(t),
    dataVersion: d,
    requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
    generatedAt: null,
    status: "pending",
    snapshot: {
      entries: v,
      intake: sn(v),
      profile: f
    },
    result: null,
    error: ""
  }, C = (async () => {
    await tn(m);
    try {
      const h = await ut("analyze-day", {
        date: t.date,
        entries: v,
        profile: f,
        requestId: m.id,
        ...t.photoReportIds?.length ? { photoReportIds: t.photoReportIds } : {}
      });
      if (ke() !== r) return;
      const g = Xa(v);
      if (g.length) {
        const _ = h.calculation?.estimation, k = _?.foods || [];
        if (!(_?.status === "complete" && _.missingFoodCount === g.length && k.length === g.length && g.every((N) => {
          const M = k.find((B) => B.entryId === String(v.indexOf(N))), q = N.referenceConfirmed === !1 ? void 0 : de[N.foodId || ""], H = nt.filter((B) => {
            const P = Fn(N, q, B.id);
            return typeof P.value != "number" && !P.range;
          }).map((B) => B.id);
          return !!(M && H.every((B) => {
            const P = M.values[B], ue = nt.find((ye) => ye.id === B);
            return P && ue && an(P, ue.unit) !== null;
          }));
        })))
          throw new Error("AI 服务端没有返回完整的缺失营养估算。请停止并重新启动当前 Node 服务后重试；当天饮食记录已经保存。");
      }
      const y = Ln(v, h.calculation?.estimation?.foods || [], { model: h.model, generatedAt: h.generatedAt }), p = sn(y);
      await tn({
        ...m,
        snapshot: { ...m.snapshot, entries: y, intake: p },
        status: "complete",
        generatedAt: h.generatedAt,
        model: h.model,
        result: h.analysis,
        calculation: h.calculation ? { ...h.calculation, intake: p } : h.calculation
      });
    } catch (h) {
      if (ke() !== r) return;
      await tn({ ...m, status: "failed", error: Hn(h) });
    }
    return ct.value.find((h) => h.id === m.id);
  })();
  _n.set(i, C);
  try {
    return await C;
  } finally {
    _n.delete(i);
  }
}
function Wn() {
  return {
    reports: ct,
    reportStorageError: ln,
    loadReports: qs,
    latestReport: Qa,
    isStale: Za,
    generateReport: eo
  };
}
const to = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"], no = {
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
    const n = t, r = s, d = U(null), i = U(!1), u = Y(() => (n.max - n.min) * 0.16), c = Y(() => {
      const _ = Number(n.modelValue);
      return String(n.modelValue).trim() && Number.isFinite(_) ? Math.min(n.max, Math.max(n.min, _)) : n.fallback;
    }), f = Y(() => {
      const _ = (c.value - n.min) / u.value, k = _ - Math.round(_);
      return Array.from({ length: 31 }, (E, N) => ({
        key: N,
        major: N % 5 === 0,
        left: `${50 + (N - 15 - k) / 30 * 100}%`
      }));
    });
    let v = null;
    function m(_) {
      const k = Math.round((_ - n.min) / n.step), E = n.step < 1 ? 1 : 0;
      return Number(Math.min(n.max, Math.max(n.min, n.min + k * n.step)).toFixed(E));
    }
    function C(_) {
      r("update:modelValue", m(_));
    }
    function h(_) {
      _.pointerType === "mouse" && _.button !== 0 || (_.preventDefault(), d.value.setPointerCapture(_.pointerId), i.value = !0, v = { x: _.clientX, value: c.value });
    }
    function g(_) {
      if (!v || !i.value) return;
      const k = d.value.getBoundingClientRect().width || 1;
      C(v.value + (_.clientX - v.x) / k * u.value);
    }
    function y() {
      i.value = !1, v = null;
    }
    function p(_) {
      const k = {
        ArrowRight: n.step,
        ArrowUp: n.step,
        ArrowLeft: -n.step,
        ArrowDown: -n.step,
        PageUp: n.step * 10,
        PageDown: -n.step * 10
      };
      _.key === "Home" ? (_.preventDefault(), C(n.min)) : _.key === "End" ? (_.preventDefault(), C(n.max)) : k[_.key] && (_.preventDefault(), C(c.value + k[_.key]));
    }
    return (_, k) => (a(), o("div", {
      ref_key: "ruler",
      ref: d,
      class: $e(["vb-ruler", { "is-dragging": i.value }]),
      role: "slider",
      tabindex: "0",
      "aria-label": `${t.label}刻度`,
      "aria-valuemin": t.min,
      "aria-valuemax": t.max,
      "aria-valuenow": c.value,
      "aria-valuetext": `${c.value} ${t.unit}`,
      "aria-orientation": "horizontal",
      onPointerdown: h,
      onPointermove: g,
      onPointerup: y,
      onPointercancel: y,
      onLostpointercapture: y,
      onKeydown: p
    }, [
      k[0] || (k[0] = e("span", { class: "vb-ruler-line" }, null, -1)),
      (a(!0), o(V, null, W(f.value, (E) => (a(), o("i", {
        key: E.key,
        class: $e({ major: E.major }),
        style: Is({ left: E.left })
      }, null, 6))), 128)),
      k[1] || (k[1] = e("span", { class: "vb-ruler-indicator" }, null, -1))
    ], 42, to));
  }
}, so = { class: "vb-dialog-overlay" }, ao = { class: "vb-wizard-top" }, oo = { class: "vb-icon-badge" }, lo = ["aria-valuenow", "aria-label"], io = { class: "vb-wizard-copy" }, ro = { class: "vb-small-label" }, uo = { id: "vb-wizard-title" }, co = { id: "vb-step-hint" }, vo = {
  key: 0,
  class: "vb-sex-field"
}, mo = { class: "vb-sr-only" }, po = ["aria-pressed", "onClick"], bo = { class: "vb-person-symbol" }, fo = { class: "vb-choice-check" }, go = {
  key: 1,
  class: "vb-number-step"
}, ho = { for: "vb-step-number" }, yo = { class: "vb-number-control" }, ko = ["inputmode", "min", "max", "step", "placeholder", "aria-invalid", "aria-describedby"], wo = {
  key: 0,
  class: "vb-field"
}, $o = { class: "vb-input-range" }, _o = {
  key: 2,
  class: "vb-activity-field"
}, Co = { class: "vb-sr-only" }, So = ["aria-pressed", "onClick"], Ao = { class: "vb-activity-icon" }, Io = { class: "vb-radio-mark" }, Eo = { key: 0 }, xo = {
  key: 3,
  class: "vb-field"
}, Uo = {
  key: 4,
  class: "vb-skip-row"
}, jo = {
  id: "vb-step-error",
  class: "vb-field-error",
  "aria-live": "polite"
}, Do = { class: "vb-wizard-actions" }, Ro = ["disabled"], No = {
  class: "vb-button vb-button-primary",
  type: "submit"
}, To = { class: "vb-wizard-account-login" }, Po = { class: "vb-wizard-privacy" }, Oo = {
  __name: "ProfileWizard",
  props: { profile: { type: Object, default: null } },
  emits: ["complete", "close", "login"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = Mt(n.profile ? { ...n.profile } : { sex: "", age: "", height: "", weight: "", activity: "", physiologicalStage: "general" }), i = U(0), u = U(""), c = U(null), f = [
      { key: "sex", title: "先认识一下你", question: "你的生理性别是？", hint: "用于选择代谢公式与膳食参考值的分组；不方便填写可以跳过。" },
      { key: "age", title: "处于哪个人生阶段？", question: "你的年龄", unit: "岁", placeholder: "26", min: 0, max: 120, hint: "支持 0–120 岁，按年龄阶段展示参考数据。0 岁可补充月龄。" },
      { key: "height", title: "从身体的尺度开始", question: "你的身高", unit: "cm", placeholder: "170", min: 100, max: 250, hint: "脱鞋后的身高，精确到 0.1 cm 即可。" },
      { key: "weight", title: "记录现在的自己", question: "你目前的体重", unit: "kg", placeholder: "65", min: 25, max: 300, hint: "使用近期测量值，不需要填写目标体重。" },
      { key: "activity", title: "最后，看看日常节奏", question: "你的每日活动水平", hint: "综合工作、走动与运动选择最接近的一项。" }
    ], v = Y(() => {
      const _ = f[i.value], k = ga(d.age)[_.key];
      return k ? { ..._, min: k[0], max: k[1] } : _;
    });
    function m() {
      if (i.value === 0 || i.value === 4 || !String(d[v.value.key] ?? "").trim()) return "";
      const _ = Number(d[v.value.key]);
      return !Number.isFinite(_) || _ < v.value.min || _ > v.value.max || i.value === 1 && !Number.isInteger(_) ? `请输入 ${v.value.min}–${v.value.max} ${v.value.unit}${i.value === 1 ? "的整数年龄" : "范围内的数值"}` : "";
    }
    function C(_) {
      d.sex = _, u.value = "";
    }
    function h() {
      d[v.value.key] = "", u.value = "", i.value < 4 && i.value++;
    }
    function g() {
      if (u.value = m(), !u.value) {
        if (i.value < 4) {
          i.value++;
          return;
        }
        u.value = zt(d), u.value || r("complete", { ...d });
      }
    }
    function y() {
      Ye(() => c.value?.querySelector(".vb-step-input, .vb-choice-button, .vb-activity-choice")?.focus());
    }
    be(i, () => {
      u.value = "", y();
    }), Ge(y);
    function p(_) {
      if (_.key === "Escape" && n.profile) {
        r("close");
        return;
      }
      if (_.key !== "Tab") return;
      const k = [...c.value.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")], E = k[0], N = k.at(-1);
      _.shiftKey && document.activeElement === E ? (_.preventDefault(), N.focus()) : !_.shiftKey && document.activeElement === N && (_.preventDefault(), E.focus());
    }
    return (_, k) => (a(), o("div", so, [
      e("section", {
        ref_key: "dialog",
        ref: c,
        class: "vb-wizard",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "vb-wizard-title",
        "aria-describedby": "vb-step-hint",
        onKeydown: p
      }, [
        e("div", ao, [
          e("span", oo, [
            F(J, { name: "leaf" })
          ]),
          k[10] || (k[10] = e("span", null, "建立你的营养档案", -1)),
          t.profile ? (a(), o("button", {
            key: 0,
            class: "vb-icon-button",
            "aria-label": "关闭档案编辑",
            onClick: k[0] || (k[0] = (E) => _.$emit("close"))
          }, [
            F(J, { name: "close" })
          ])) : w("", !0)
        ]),
        e("div", {
          class: "vb-wizard-progress",
          role: "progressbar",
          "aria-valuenow": i.value + 1,
          "aria-valuemin": "1",
          "aria-valuemax": "5",
          "aria-label": `档案设置，第 ${i.value + 1} 步，共 5 步`
        }, [
          (a(), o(V, null, W(5, (E) => e("span", {
            key: E,
            class: $e({ filled: E <= i.value + 1 })
          }, null, 2)), 64))
        ], 8, lo),
        e("form", {
          onSubmit: dt(g, ["prevent"])
        }, [
          e("div", io, [
            e("span", ro, "第 " + l(i.value + 1) + " 步 / 共 5 步", 1),
            e("h2", uo, l(v.value.title), 1),
            e("p", co, l(v.value.hint), 1)
          ]),
          i.value === 0 ? (a(), o("fieldset", vo, [
            e("legend", mo, l(v.value.question), 1),
            (a(), o(V, null, W([["male", "男性"], ["female", "女性"]], ([E, N]) => e("button", {
              key: E,
              type: "button",
              class: $e(["vb-choice-button", { selected: d.sex === E }]),
              "aria-pressed": d.sex === E,
              onClick: (M) => C(E)
            }, [
              e("span", bo, l(E === "male" ? "♂" : "♀"), 1),
              e("strong", null, l(N), 1),
              e("span", fo, [
                d.sex === E ? (a(), ce(J, {
                  key: 0,
                  name: "check",
                  size: 14
                })) : w("", !0)
              ])
            ], 10, po)), 64))
          ])) : i.value < 4 ? (a(), o("div", go, [
            e("label", ho, l(v.value.question), 1),
            e("div", yo, [
              oe((a(), o("input", {
                id: "vb-step-number",
                key: v.value.key,
                "onUpdate:modelValue": k[1] || (k[1] = (E) => d[v.value.key] = E),
                class: "vb-step-input",
                type: "number",
                inputmode: i.value === 1 ? "numeric" : "decimal",
                min: v.value.min,
                max: v.value.max,
                step: i.value === 1 ? 1 : 0.1,
                placeholder: v.value.placeholder,
                "aria-invalid": !!u.value,
                "aria-describedby": u.value ? "vb-step-error" : "vb-step-hint",
                onInput: k[2] || (k[2] = (E) => u.value = "")
              }, null, 40, ko)), [
                [he, d[v.value.key]]
              ]),
              e("span", null, l(v.value.unit), 1)
            ]),
            F(no, {
              modelValue: d[v.value.key],
              "onUpdate:modelValue": [
                k[3] || (k[3] = (E) => d[v.value.key] = E),
                k[4] || (k[4] = (E) => u.value = "")
              ],
              min: v.value.min,
              max: v.value.max,
              step: i.value === 1 ? 1 : 0.1,
              fallback: Number(v.value.placeholder),
              label: v.value.question,
              unit: v.value.unit
            }, null, 8, ["modelValue", "min", "max", "step", "fallback", "label", "unit"]),
            i.value === 1 && String(d.age) === "0" ? (a(), o("label", wo, [
              k[11] || (k[11] = T("月龄（可选，0–11个月）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": k[5] || (k[5] = (E) => d.ageMonths = E),
                type: "number",
                min: "0",
                max: "11",
                step: "1",
                placeholder: "未填时暂不匹配婴儿参考值"
              }, null, 512), [
                [he, d.ageMonths]
              ])
            ])) : w("", !0),
            e("p", $o, l(v.value.min) + "–" + l(v.value.max) + " " + l(v.value.unit) + " · 可拖动刻度调节", 1)
          ])) : (a(), o("fieldset", _o, [
            e("legend", Co, l(v.value.question), 1),
            (a(!0), o(V, null, W(b(zn), (E) => (a(), o("button", {
              key: E.key,
              type: "button",
              class: $e(["vb-activity-choice", { selected: d.activity === E.key }]),
              "aria-pressed": d.activity === E.key,
              onClick: (N) => d.activity = E.key
            }, [
              e("span", Ao, [
                F(J, {
                  name: E.icon
                }, null, 8, ["name"])
              ]),
              e("span", null, [
                e("strong", null, l(E.label), 1),
                e("small", null, l(E.detail), 1)
              ]),
              e("span", Io, [
                d.activity === E.key ? (a(), o("i", Eo)) : w("", !0)
              ])
            ], 10, So))), 128))
          ])),
          i.value === 4 ? (a(), o("label", xo, [
            k[13] || (k[13] = T("生理阶段（可选）", -1)),
            oe(e("select", {
              "onUpdate:modelValue": k[6] || (k[6] = (E) => d.physiologicalStage = E)
            }, [...k[12] || (k[12] = [
              e("option", { value: "general" }, "一般情况", -1),
              e("option", { value: "pregnant" }, "孕期", -1),
              e("option", { value: "lactating" }, "哺乳期", -1),
              e("option", { value: "special" }, "其他需专业评估的情况", -1)
            ])], 512), [
              [ze, d.physiologicalStage]
            ]),
            k[14] || (k[14] = e("small", null, "特殊阶段暂停通用营养目标；记录和查询仍可使用。", -1))
          ])) : w("", !0),
          i.value < 4 ? (a(), o("div", Uo, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: h
            }, "跳过此项")
          ])) : w("", !0),
          e("p", jo, l(u.value), 1),
          e("div", Do, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: i.value === 0 && !t.profile,
              onClick: k[7] || (k[7] = (E) => i.value > 0 ? i.value-- : _.$emit("close"))
            }, [
              F(J, {
                name: "back",
                size: 17
              }),
              T(l(i.value === 0 && t.profile ? "取消" : "上一步"), 1)
            ], 8, Ro),
            e("button", No, [
              T(l(i.value === 4 ? "保存我的身体档案" : "下一步"), 1),
              F(J, {
                name: "arrow",
                size: 17
              })
            ])
          ])
        ], 32),
        e("button", {
          type: "button",
          class: "vb-button vb-button-quiet vb-skip-all",
          onClick: k[8] || (k[8] = (E) => r("complete", { sex: "", age: "", height: "", weight: "", activity: "" }))
        }, "跳过整个档案，先体验网站"),
        e("p", To, [
          k[15] || (k[15] = T("已有邮箱账号？ ", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: k[9] || (k[9] = (E) => r("login"))
          }, "登录")
        ]),
        e("p", Po, [
          F(J, {
            name: "lock",
            size: 13
          }),
          k[16] || (k[16] = T("游客档案保存在本机；登录后可同步档案与饮食记录", -1))
        ])
      ], 544)
    ]));
  }
}, vn = (t) => String(t?.name || "").split(" · ")[0].replace(/（[^）]*）/g, "").trim();
function Kn(t) {
  if (t?.__summary) return t.state || "";
  if (!t?.expanded) return t?.state || "";
  const s = String(t.source?.description || ""), n = [];
  return /\bRAW\b/.test(s) ? n.push("生") : /\bRSTD\b|ROASTED/.test(s) ? n.push("烤熟") : /\bBKD\b/.test(s) ? n.push("烘焙") : /FRIED/.test(s) ? n.push("煎炸") : /\bCKD\b|COOKED|\bBLD\b/.test(s) && n.push("熟"), /\bDRY MIX\b/.test(s) ? n.push("干混合料") : /\bDRIED\b|\bDRY\b/.test(s) && n.push("干制"), /\bCND\b/.test(s) && n.push("罐装"), /\bFRZ\b|FROZEN/.test(s) && n.push("冷冻"), /WO\/?\s*SALT|WITHOUT SALT/.test(s) ? n.push("无盐") : /\bW\/SALT\b|\bSALTED\b/.test(s) && n.push("加盐"), n.length ? n.join(" · ") : "具体品种与配方见数据来源";
}
const Gs = [
  { name: "豆腐", match: /豆腐|tofu/i, items: [["usda-16427", "普通豆腐 · 硫酸钙凝固"], ["sr28-16126", "硬豆腐 · 硫酸钙与卤水凝固"], ["sr28-16127", "嫩豆腐 · 硫酸钙与卤水凝固"], ["sr28-16159", "特硬豆腐 · 卤水凝固"], ["sr28-16129", "油炸豆腐"]] },
  { name: "西兰花", match: /西兰花|broccoli/i, items: [["broccoli", "西兰花 · 生"], ["sr28-11091", "西兰花 · 水煮沥干，无盐"]] },
  { name: "胡萝卜", match: /胡萝卜|carrot/i, items: [["carrot", "胡萝卜 · 生"], ["sr28-11125", "胡萝卜 · 水煮沥干，无盐"]] },
  { name: "菠菜", match: /菠菜|spinach/i, items: [["spinach", "菠菜 · 生"], ["sr28-11458", "菠菜 · 水煮沥干，无盐"]] },
  { name: "番茄", match: /番茄|西红柿|tomato/i, items: [["tomato", "红番茄 · 生"], ["sr28-11530", "红番茄 · 熟"]] }
];
function Mo(t) {
  return (Gs.find((n) => n.items.some(([r]) => r === t?.key) || [n.name, ...n.name === "番茄" ? ["西红柿"] : []].includes(t?.name))?.items || []).filter(([n]) => de[n]?.source).map(([n, r]) => ({ id: n, label: r }));
}
const zo = Object.fromEntries(Gs.flatMap((t) => t.items)), Js = (t) => zo[t] || "";
function Fo(t) {
  return t?.image ? Promise.resolve({
    ...t.imageCredit,
    image: t.image,
    subject: t.name,
    imageCredit: t.imageCredit,
    imageLabel: "食物照片",
    imageNote: t.imageNote
  }) : Promise.resolve(null);
}
function Hs(t) {
  const s = U(null), n = U(!1), r = U(!1);
  let d = 0;
  async function i(u = !1) {
    const c = b(typeof t == "function" ? t() : t), f = ++d;
    if (s.value = null, r.value = !1, n.value = !!c && !c.image, !c) {
      n.value = !1;
      return;
    }
    try {
      s.value = await Fo(c, { force: u }), r.value = !s.value;
    } catch {
      r.value = !0;
    } finally {
      f === d && (n.value = !1);
    }
  }
  return be(() => {
    const u = b(typeof t == "function" ? t() : t);
    return [u?.key, u?.image];
  }, () => i(), { immediate: !0 }), { photo: s, loading: n, failed: r, retry: () => i(!0) };
}
function kt(t) {
  const s = typeof t == "string" ? t.trim() : "";
  return !s || /deepseek/i.test(s) ? "维衡 AI" : s;
}
const Lo = {
  class: "vb-food-estimate vb-glass",
  "aria-live": "polite"
}, Vo = { key: 0 }, Bo = { key: 1 }, qo = {
  key: 2,
  role: "status"
}, Go = { key: 3 }, Jo = { class: "vb-portion-macros" }, Ho = { key: 0 }, Wo = {
  key: 4,
  class: "vb-feature-error",
  role: "alert"
}, Ko = { class: "vb-estimate-adjust" }, Yo = { class: "vb-field" }, Xo = ["disabled"], Qo = {
  __name: "FoodNutritionEstimate",
  props: { food: Object },
  emits: ["resolved"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = U(!1), i = U(""), u = U(null), c = U("");
    let f = 0;
    function v(g) {
      try {
        const p = JSON.parse(Ve.getItem("weiheng.food-estimate." + g?.key) || "null");
        if (p?.estimate)
          return u.value = { ...p, cached: !0 }, c.value = p.recipe || "", r("resolved", u.value), !0;
      } catch {
      }
      const y = Ds.estimates?.[g?.key];
      return y ? (u.value = { foodId: g.key, status: "complete", basisGrams: 100, valueType: "ai-estimate", cached: !0, model: y.model, generatedAt: y.generatedAt, estimate: { entryId: g.key, name: g.name, grams: 100, values: y.values, assumption: y.assumption } }, r("resolved", u.value), !0) : !1;
    }
    async function m() {
      const g = ++f, y = n.food?.key;
      d.value = !0, i.value = "", u.value = null, r("resolved", null);
      try {
        const p = await ut("food-estimate", { foodId: y, recipe: c.value.trim() });
        if (g !== f) return;
        u.value = p;
        try {
          Ve.setItem("weiheng.food-estimate." + y, JSON.stringify({ ...p, recipe: c.value }));
        } catch {
          i.value = "估算已返回，但本机缓存保存失败。";
        }
        r("resolved", p);
      } catch (p) {
        g === f && (i.value = p.message);
      } finally {
        g === f && (d.value = !1);
      }
    }
    be(() => n.food?.key, () => {
      f++, c.value = "", i.value = "", d.value = !1, u.value = null, n.food && v(n.food);
    }, { immediate: !0 }), Me(() => {
      f++;
    });
    const C = (g, y) => an(g, y), h = () => Object.values(u.value?.estimate?.values || {}).some((g) => g && typeof g.value != "number" && typeof g.low == "number" && typeof g.high == "number");
    return (g, y) => (a(), o("section", Lo, [
      e("h3", null, l(u.value ? "AI 估算参考" : "AI 营养估算"), 1),
      u.value?.estimate ? (a(), o("p", Vo, [...y[1] || (y[1] = [
        e("strong", null, "每100克可食部 · AI单值参考，不是数据库值", -1)
      ])])) : (a(), o("p", Bo, "只估算缺失的热量、蛋白质、碳水和脂肪；数据库已有的营养数值保持原样。")),
      d.value ? (a(), o("p", qo, "正在估算…")) : w("", !0),
      u.value?.estimate ? (a(), o("div", Go, [
        e("div", Jo, [
          (a(!0), o(V, null, W(b(nt).filter((p) => C(u.value.estimate.values[p.id], p.unit) !== null), (p) => (a(), o("div", {
            key: p.id
          }, [
            e("span", null, l(p.name), 1),
            e("strong", null, [
              T(l(C(u.value.estimate.values[p.id], p.unit)) + " ", 1),
              e("small", null, l(p.unit), 1)
            ])
          ]))), 128))
        ]),
        e("p", null, l(h() ? "旧估算范围按上下限中点换为单值参考；" : "") + l(u.value.estimate.assumption), 1),
        u.value.cached ? (a(), o("small", Ho, "已保存的预估 · " + l(b(kt)(u.value.model || u.value.requestedModel)) + " · " + l(u.value.generatedAt) + " · 基准100克；不在查询时重新调用AI。", 1)) : w("", !0),
        y[2] || (y[2] = e("small", null, "按常见品种与做法给出单一参考值。实际配方、用油和份量会造成误差；维生素和矿物质仍显示未知。", -1))
      ])) : w("", !0),
      i.value ? (a(), o("p", Wo, l(i.value), 1)) : w("", !0),
      e("details", Ko, [
        e("summary", null, l(u.value ? "按实际做法调整估算" : "补充实际做法（可选）"), 1),
        e("label", Yo, [
          y[3] || (y[3] = T("原料与做法", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": y[0] || (y[0] = (p) => c.value = p),
            maxlength: "800",
            rows: "2",
            placeholder: "例如：番茄、鸡蛋，用少量油炒；或注明酱料、糖、奶油等"
          }, null, 512), [
            [he, c.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: d.value,
          onClick: m
        }, l(d.value ? "估算中…" : i.value ? "重试估算" : u.value ? "按补充内容重新估算" : "生成估算"), 9, Xo)
      ])
    ]));
  }
};
function Zo(t) {
  const s = String(t?.name || ""), n = String(t?.state || ""), r = (d, i) => ({ label: `${d} · 估算${i}克`, grams: i });
  return /米饭/.test(s) && !/生|干/.test(n) ? [r("小碗", 100), r("中碗", 150), r("大碗", 200)] : /鸡蛋/.test(s) && !/粉|液|鸭|鹅/.test(s) ? [r("1个去壳", 50)] : /香蕉/.test(s) ? [r("1根去皮", 100)] : /苹果/.test(s) ? [r("小个去核", 150), r("中个去核", 200)] : /牛奶|酸奶/.test(s) && !/粉|干酪|奶油/.test(s) ? [r("小杯（按重量）", 200), r("一份（按重量）", 250)] : [];
}
const el = {
  key: 0,
  class: "vb-portion-presets"
}, tl = ["onClick"], Ws = {
  __name: "PortionPicker",
  props: { food: Object },
  emits: ["choose"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = Y(() => Zo(n.food));
    return (i, u) => d.value.length ? (a(), o("div", el, [
      u[0] || (u[0] = e("span", null, "份量参考", -1)),
      (a(!0), o(V, null, W(d.value, (c) => (a(), o("button", {
        key: c.label,
        class: "vb-button vb-button-quiet",
        type: "button",
        onClick: (f) => r("choose", c.grams)
      }, l(c.label), 9, tl))), 128)),
      u[1] || (u[1] = e("small", null, "界面估重示例，非标准量具；请按实际大小修改克数。杯按重量估计，不将毫升直接换算为克。", -1))
    ])) : w("", !0);
  }
}, nl = ["src", "alt", "loading"], sl = {
  key: 1,
  class: "vb-food-photo-placeholder"
}, Yn = /* @__PURE__ */ Object.assign({ inheritAttrs: !0 }, {
  __name: "FoodImage",
  props: { food: Object, photo: Object, loading: Boolean, failed: Boolean, label: { type: Boolean, default: !0 }, lazy: { type: Boolean, default: !0 } },
  emits: ["image-error"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = U(!1);
    return be(() => n.photo?.image, () => d.value = !1), (i, u) => (a(), o("div", {
      class: $e(["vb-food-visual", { "is-unavailable": !t.photo?.image || d.value, "is-loading": t.loading }])
    }, [
      t.photo?.image && !d.value ? (a(), o("img", {
        key: 0,
        src: t.photo.image,
        alt: t.food?.imageAlt || t.food?.name,
        loading: t.lazy ? "lazy" : "eager",
        decoding: "async",
        onError: u[0] || (u[0] = (c) => {
          d.value = !0, r("image-error");
        })
      }, null, 40, nl)) : (a(), o("div", sl, [
        F(J, {
          name: "bowl",
          size: 35
        }),
        e("strong", null, l(b(Js)(t.food?.key) || String(t.food?.name || "").split(" · ")[0]), 1),
        e("small", null, l(t.loading ? "正在加载照片…" : "该营养样本暂无单独照片"), 1)
      ])),
      t.label && t.photo?.image && !d.value ? (a(), o("span", {
        key: 2,
        class: $e({ "is-generated": t.photo.imageCredit?.generated, "is-online": t.photo.onlineCandidate })
      }, l(t.photo.imageLabel || "食物照片"), 3)) : w("", !0)
    ], 2));
  }
}), al = { class: "vb-food-detail-top" }, ol = { class: "vb-eyebrow" }, ll = { class: "vb-food-state" }, il = { class: "vb-pill" }, rl = {
  key: 0,
  class: "vb-field"
}, ul = ["value"], dl = ["value"], cl = {
  key: 0,
  class: "vb-intake-more"
}, vl = {
  key: 1,
  class: "vb-feature-error"
}, ml = { class: "vb-portion-controls" }, pl = ["max"], bl = ["value"], fl = { class: "vb-portion-macros" }, gl = { key: 0 }, hl = { key: 0 }, yl = ["disabled"], kl = { class: "vb-food-all-nutrients" }, wl = { class: "vb-nutrient-table" }, $l = { class: "vb-nutrient-table-head" }, _l = { key: 0 }, Cl = ["href"], Sl = { key: 1 }, Al = { key: 2 }, Il = ["href"], El = ["href"], xl = {
  __name: "FoodDetailModal",
  props: { foodId: String },
  emits: ["close", "add"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = U(n.foodId), i = U(100), u = U(Ee()), c = U("unspecified"), f = U(null);
    be(() => n.foodId, (H) => {
      d.value = H;
    }), be(d, () => {
      f.value = null;
    });
    const v = Y(() => de[d.value]), m = U("");
    async function C() {
      const H = d.value;
      m.value = "";
      try {
        await Xe(H);
      } catch (B) {
        d.value === H && (m.value = B.message);
      }
    }
    be(d, C, { immediate: !0 });
    const h = Y(() => Mo(de[n.foodId])), g = Y(() => nt.some((H) => typeof v.value?.nutrients?.[H.id] != "number")), y = Y(() => v.value?.__summary ? null : Ft(v.value, g.value ? f.value : null)), p = Y(() => sn([{ foodId: v.value.key, grams: Number(i.value), nutritionSnapshot: y.value }]).totals), _ = Y(() => !v.value?.__summary && Number(i.value) >= 0.1 && Number(i.value) <= 5e3 && u.value && u.value <= Ee()), { photo: k, loading: E, failed: N } = Hs(() => v.value), M = Y(() => v.value?.imageCredit || k.value?.imageCredit || k.value);
    function q() {
      _.value && r("add", { foodId: v.value.key, grams: Number(i.value), date: u.value, meal: c.value, nutritionSnapshot: y.value });
    }
    return (H, B) => v.value ? (a(), ce(st, {
      key: 0,
      title: "食物详情",
      wide: "",
      onClose: B[6] || (B[6] = (P) => H.$emit("close"))
    }, {
      default: tt(() => [
        e("div", al, [
          e("figure", null, [
            F(Yn, {
              food: v.value,
              photo: b(k),
              loading: b(E),
              failed: b(N),
              label: !1,
              lazy: !1,
              class: "vb-food-detail-image"
            }, null, 8, ["food", "photo", "loading", "failed"])
          ]),
          e("div", null, [
            e("p", ol, l(v.value.categoryName), 1),
            e("h1", null, l(b(Js)(v.value.key) || b(vn)(v.value)), 1),
            e("p", ll, l(b(Kn)(v.value)), 1),
            e("span", il, l(v.value.source ? "数据库" : f.value ? "AI估算" : "数据不完整"), 1),
            h.value.length ? (a(), o("label", rl, [
              B[7] || (B[7] = T("选择营养样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": B[0] || (B[0] = (P) => d.value = P),
                "aria-label": "选择营养样本"
              }, [
                h.value.some((P) => P.id === n.foodId) ? w("", !0) : (a(), o("option", {
                  key: 0,
                  value: n.foodId
                }, "当前食物 · " + l(b(de)[n.foodId]?.source ? "数据库" : "通用估算"), 9, ul)),
                (a(!0), o(V, null, W(h.value, (P) => (a(), o("option", {
                  key: P.id,
                  value: P.id
                }, l(P.label), 9, dl))), 128))
              ], 512), [
                [ze, d.value]
              ]),
              B[8] || (B[8] = e("small", null, "按实际品种和做法选择，不同样本分别计算。", -1))
            ])) : w("", !0)
          ])
        ]),
        g.value && !v.value.__summary ? (a(), o("details", cl, [
          B[9] || (B[9] = e("summary", null, "查看估算依据与调整", -1)),
          F(Qo, {
            food: v.value,
            onResolved: B[1] || (B[1] = (P) => f.value = P)
          }, null, 8, ["food"])
        ])) : w("", !0),
        m.value ? (a(), o("p", vl, [
          T(l(m.value) + " ", 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: C
          }, "重试")
        ])) : w("", !0),
        e("form", {
          class: "vb-food-portion-form",
          onSubmit: dt(q, ["prevent"])
        }, [
          F(Ws, {
            food: v.value,
            onChoose: B[2] || (B[2] = (P) => i.value = P)
          }, null, 8, ["food"]),
          e("div", ml, [
            e("label", null, [
              B[10] || (B[10] = T("可食部重量", -1)),
              oe(e("input", {
                "onUpdate:modelValue": B[3] || (B[3] = (P) => i.value = P),
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                "aria-label": "实际食用克数"
              }, null, 512), [
                [he, i.value]
              ]),
              B[11] || (B[11] = e("small", null, "克", -1))
            ]),
            e("label", null, [
              B[12] || (B[12] = T("记录日期", -1)),
              oe(e("input", {
                "onUpdate:modelValue": B[4] || (B[4] = (P) => u.value = P),
                type: "date",
                max: b(Ee)(),
                required: ""
              }, null, 8, pl), [
                [he, u.value]
              ])
            ]),
            e("label", null, [
              B[13] || (B[13] = T("餐次", -1)),
              oe(e("select", {
                "onUpdate:modelValue": B[5] || (B[5] = (P) => c.value = P)
              }, [
                (a(!0), o(V, null, W(b(Tt), ([P, ue]) => (a(), o("option", {
                  key: P,
                  value: P
                }, l(ue), 9, bl))), 128))
              ], 512), [
                [ze, c.value]
              ])
            ])
          ]),
          e("div", fl, [
            (a(!0), o(V, null, W(b(nt), (P) => (a(), o("div", {
              key: P.id
            }, [
              e("span", null, l(P.id === "carbs" ? "碳水" : P.name), 1),
              e("strong", null, [
                T(l(b(is)(p.value[P.id])) + " ", 1),
                p.value[P.id].value != null || p.value[P.id].range ? (a(), o("small", gl, l(P.unit), 1)) : w("", !0)
              ]),
              p.value[P.id].range ? (a(), o("small", hl, "AI估算")) : w("", !0)
            ]))), 128))
          ]),
          e("button", {
            class: "vb-button vb-button-primary",
            type: "submit",
            disabled: !_.value
          }, [
            F(J, {
              name: "plus",
              size: 16
            }),
            B[14] || (B[14] = T("添加记录", -1))
          ], 8, yl),
          B[15] || (B[15] = e("small", { class: "vb-data-note" }, "加入本次选择，实际吃过后保存当天记录。", -1))
        ], 32),
        e("details", kl, [
          B[20] || (B[20] = e("summary", null, "查看完整营养与依据", -1)),
          B[21] || (B[21] = e("p", null, "每100克可食部；未知值不按0计算。AI单值为参考估算，不是实测值；旧估算范围按上下限中点换算。", -1)),
          e("div", wl, [
            e("div", $l, [
              B[16] || (B[16] = e("span", null, "营养指标", -1)),
              B[17] || (B[17] = e("span", null, "每100克数据库值", -1)),
              e("span", null, "本份 " + l(i.value) + " 克", 1)
            ]),
            (a(!0), o(V, null, W(b(ha), (P) => (a(), o("div", {
              key: P.id
            }, [
              e("span", null, l(P.name), 1),
              e("span", null, l(b(rt)(v.value.nutrients[P.id])) + " " + l(v.value.nutrients[P.id] != null ? P.unit : ""), 1),
              e("span", null, l(b(is)(p.value[P.id])) + " " + l(p.value[P.id].value != null || p.value[P.id].range ? P.unit : "") + l(p.value[P.id].range ? " · AI估算" : ""), 1)
            ]))), 128))
          ]),
          e("p", null, "完整样本：" + l(v.value.name), 1),
          v.value.source ? (a(), o("p", _l, [
            e("a", {
              href: v.value.source.url,
              target: "_blank",
              rel: "noopener"
            }, l(v.value.source.name), 9, Cl),
            T(" · " + l(v.value.source.id) + " · " + l(v.value.source.license), 1),
            B[18] || (B[18] = e("br", null, null, -1)),
            T(l(v.value.source.description), 1)
          ])) : (a(), o("p", Sl, "当前食物无可靠配方成分表；仅显示已保存的AI宏量营养估算，其余未知。")),
          B[22] || (B[22] = e("p", null, "碳水为差减法，维A采用RAE，叶酸采用DFE；不同口径不直接换算。", -1)),
          M.value ? (a(), o("p", Al, [
            B[19] || (B[19] = T("图片：", -1)),
            e("a", {
              href: M.value.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, l(M.value.title), 9, Il),
            T(" / " + l(M.value.author) + " · ", 1),
            e("a", {
              href: M.value.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, l(M.value.license), 9, El),
            T(" · " + l(M.value.modifications), 1)
          ])) : w("", !0)
        ])
      ]),
      _: 1
    })) : w("", !0);
  }
}, Ul = { class: "vb-report-heading" }, jl = { class: "vb-small-label" }, Dl = { class: "vb-pill" }, Rl = {
  key: 0,
  class: "vb-data-note"
}, Nl = { key: 1 }, Tl = ["disabled"], Pl = {
  key: 2,
  class: "vb-inline-warning"
}, Ol = {
  key: 3,
  class: "vb-inline-warning"
}, Ml = { key: 4 }, zl = {
  key: 5,
  class: "vb-ai-progress vb-report-progress",
  role: "status"
}, Fl = {
  key: 6,
  class: "vb-report-error",
  role: "alert"
}, Ll = ["disabled"], Vl = {
  key: 7,
  class: "vb-feature-error"
}, Bl = {
  key: 0,
  class: "vb-report-estimation",
  "aria-live": "polite"
}, ql = { class: "vb-report-estimation-heading" }, Gl = { class: "vb-pill" }, Jl = {
  key: 0,
  class: "vb-report-estimation-list"
}, Hl = { class: "vb-report-estimation-values" }, Wl = {
  key: 1,
  class: "vb-intake-more"
}, Kl = { class: "vb-report-comparison" }, Yl = { key: 0 }, Xl = { key: 1 }, Ql = { key: 2 }, Zl = { key: 3 }, ei = { key: 4 }, ti = { key: 5 }, ni = { key: 6 }, si = { key: 7 }, ai = {
  key: 9,
  class: "vb-report-content"
}, oi = { class: "vb-report-summary" }, li = { class: "vb-inline-warning" }, ii = {
  key: 10,
  class: "vb-intake-more"
}, ri = { class: "vb-report-meta" }, ui = { key: 0 }, di = {
  __name: "AiReportModal",
  props: { report: Object, record: Object, stale: Boolean, error: String, date: String },
  emits: ["close", "retry", "record"],
  setup(t) {
    const s = t, n = Y(() => s.report?.calculation?.targets || Us(s.report?.snapshot?.profile)), r = Y(() => {
      const h = s.report?.snapshot, g = s.report?.calculation?.estimation?.foods || [];
      if (!h || !g.length) return h?.intake;
      const y = Ln(h.entries || [], g, { model: s.report?.model, generatedAt: s.report?.generatedAt });
      return sn(y);
    }), d = [
      ["overview", "摄入概况"],
      ["targetComparison", "与目标的关系"],
      ["foodMix", "食物搭配"],
      ["attention", "值得关注"],
      ["suggestions", "下一餐可以这样调整"]
    ], i = (h) => h ? new Date(h).toLocaleString("zh-CN", { hour12: !1 }) : "", u = Y(() => (s.report?.snapshot?.entries || []).flatMap((h) => {
      const g = h.referenceConfirmed === !1 ? null : de[h.foodId], y = nt.filter((p) => {
        const _ = Fn(h, g, p.id);
        return typeof _.value != "number" && !_.range;
      }).map((p) => p.id);
      return y.length ? [{ name: h.name, grams: h.grams, missing: y }] : [];
    })), c = Y(() => s.report?.calculation?.estimation?.missingFoodCount ?? u.value.length), f = Y(() => s.report?.calculation?.estimation?.foods || []), v = (h) => (h > 0 ? "+" : h < 0 ? "−" : "") + rt(Math.abs(h)), m = (h) => v(ya(h)), C = (h) => `${Object.values(h?.values || {}).some((y) => y && typeof y.value != "number" && typeof y.low == "number" && typeof y.high == "number") ? "旧估算范围按上下限中点换为单值参考；" : ""}${h?.assumption || ""}`;
    return (h, g) => (a(), ce(st, {
      title: "AI 营养分析",
      wide: "",
      onClose: g[5] || (g[5] = (y) => h.$emit("close"))
    }, {
      default: tt(() => [
        e("div", Ul, [
          e("div", null, [
            e("span", jl, l(t.report?.date || t.record?.date || t.date), 1),
            g[6] || (g[6] = e("h3", null, "读懂这一天的饮食", -1))
          ]),
          e("span", Dl, l(t.report?.status === "complete" ? "分析完成" : t.report?.status === "pending" ? "分析中" : ["failed", "interrupted"].includes(t.report?.status) || t.error ? "未完成" : t.record ? "尚未生成" : "无饮食记录"), 1)
        ]),
        t.record ? (a(), o("p", Rl, "饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。")) : w("", !0),
        t.record && !t.report && !t.error ? (a(), o("section", Nl, [
          g[7] || (g[7] = e("p", null, "分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: g[0] || (g[0] = (y) => h.$emit("retry"))
          }, "开始AI分析", 8, Tl)
        ])) : w("", !0),
        t.stale && t.record && t.report?.status === "complete" ? (a(), o("p", Pl, [
          g[8] || (g[8] = T("记录已更新，当前结果对应旧记录。", -1)),
          t.report?.status !== "pending" ? (a(), o("button", {
            key: 0,
            class: "vb-text-button",
            onClick: g[1] || (g[1] = (y) => h.$emit("retry"))
          }, "重新分析")) : w("", !0)
        ])) : w("", !0),
        !t.record && t.report ? (a(), o("p", Ol, "当前没有对应的饮食记录，仍可查看已保存的报告快照。")) : t.record ? w("", !0) : (a(), o("section", Ml, [
          g[9] || (g[9] = e("h3", null, "所选日期还没有饮食记录", -1)),
          g[10] || (g[10] = e("p", null, "先保存一餐，再生成这一天的报告。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: g[2] || (g[2] = (y) => h.$emit("record"))
          }, "去记录饮食")
        ])),
        t.report?.status === "pending" ? (a(), o("div", zl, [
          g[12] || (g[12] = e("span", { class: "vb-loading-ring" }, null, -1)),
          e("div", null, [
            g[11] || (g[11] = e("strong", null, "正在分析饮食搭配与营养目标…", -1)),
            e("small", null, l(c.value ? "同时自动估算 " + c.value + " 项食物的缺失指标。" : "程序已计算营养汇总，维衡 AI 正在生成解释与建议。"), 1)
          ])
        ])) : w("", !0),
        t.error || ["failed", "interrupted"].includes(t.report?.status) ? (a(), o("div", Fl, [
          e("h3", null, l(t.report?.status === "interrupted" ? "AI 分析已中断" : "AI 分析生成失败"), 1),
          e("p", null, l(t.error || t.report.error), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: g[3] || (g[3] = (y) => h.$emit("retry"))
          }, "重新分析", 8, Ll)
        ])) : w("", !0),
        t.report?.persistenceFailed ? (a(), o("p", Vl, "报告暂时未写入浏览器数据库，请保留此页并检查存储权限。")) : w("", !0),
        t.report?.snapshot ? (a(), o(V, { key: 8 }, [
          g[16] || (g[16] = e("h3", { class: "vb-report-section-title" }, "今日摄入汇总", -1)),
          F(qn, {
            summary: r.value || t.report.snapshot.intake,
            targets: n.value,
            estimating: t.report.status === "pending",
            details: ""
          }, null, 8, ["summary", "targets", "estimating"]),
          c.value ? (a(), o("section", Bl, [
            e("div", ql, [
              e("div", null, [
                e("h3", null, l(c.value === 1 ? "有 1 项食物缺少部分营养数据" : `有多项食物缺少部分营养数据（${c.value} 项）`), 1),
                g[13] || (g[13] = e("p", null, "缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。", -1))
              ]),
              e("span", Gl, l(t.report?.status === "pending" ? "正在估算" : "AI 参考估算"), 1)
            ]),
            g[14] || (g[14] = e("p", { class: "vb-data-note" }, "缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。", -1)),
            f.value.length ? (a(), o("ul", Jl, [
              (a(!0), o(V, null, W(f.value, (y) => (a(), o("li", {
                key: y.entryId
              }, [
                e("div", null, [
                  e("strong", null, l(y.name) + " · " + l(b(rt)(y.grams)) + " 克", 1),
                  e("small", null, l(C(y)), 1)
                ]),
                e("div", Hl, [
                  (a(!0), o(V, null, W(b(nt).filter((p) => b(an)(y.values[p.id], p.unit) !== null), (p) => (a(), o("span", {
                    key: p.id
                  }, l(p.id === "carbs" ? "碳水" : p.name) + " " + l(b(rt)(b(an)(y.values[p.id], p.unit))) + " " + l(p.unit), 1))), 128))
                ])
              ]))), 128))
            ])) : w("", !0)
          ])) : w("", !0),
          t.report.calculation?.comparison ? (a(), o("details", Wl, [
            g[15] || (g[15] = e("summary", null, "查看与需求参考的比较", -1)),
            e("div", Kl, [
              (a(!0), o(V, null, W(t.report.calculation.comparison, (y) => (a(), o("div", {
                key: y.id
              }, [
                e("span", null, l(y.id === "carbs" ? "碳水" : y.name), 1),
                y.estimatedRange?.delta ? (a(), o("strong", Yl, " AI 估算参考差值：" + l(m(y.estimatedRange.delta)) + " " + l(y.unit), 1)) : y.delta !== null ? (a(), o("strong", Xl, l(y.delta > 0 ? "+" : "") + l(b(rt)(y.delta)) + " " + l(y.unit), 1)) : (a(), o("strong", Ql, l(y.estimatedRange || y.complete && y.target === null ? "缺少个人目标，无法计算差值" : "AI 估算尚未完成"), 1)),
                y.estimatedRange?.delta ? (a(), o("small", Zl, "按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。")) : y.estimatedRange && !y.estimatedRange.delta ? (a(), o("small", ei, "含AI单值估算，暂无适用个人目标。")) : y.delta !== null ? (a(), o("small", ti, "记录合计减去全天目标，记录未必覆盖全天。")) : y.complete && y.target === null ? (a(), o("small", ni, "请完善个人营养档案后再查看与目标的差值。")) : (a(), o("small", si, "数据不完整，暂不比较。"))
              ]))), 128))
            ])
          ])) : w("", !0)
        ], 64)) : w("", !0),
        t.report?.result ? (a(), o("div", ai, [
          g[17] || (g[17] = e("span", { class: "vb-small-label" }, "AI 解释与建议", -1)),
          e("p", oi, l(t.report.result.summary), 1),
          (a(), o(V, null, W(d, ([y, p]) => e("section", { key: y }, [
            t.report.result[y]?.length ? (a(), o(V, { key: 0 }, [
              e("h3", null, l(p), 1),
              e("ul", null, [
                (a(!0), o(V, null, W(t.report.result[y], (_, k) => (a(), o("li", { key: k }, l(_), 1))), 128))
              ])
            ], 64)) : w("", !0)
          ])), 64)),
          e("p", li, "分析范围：" + l(t.report.result.scope || "仅针对已记录的食物，不能代替身体检测或专业诊疗。"), 1)
        ])) : w("", !0),
        t.report ? (a(), o("details", ii, [
          g[18] || (g[18] = e("summary", null, "查看分析信息", -1)),
          e("div", ri, [
            e("span", null, "生成时间：" + l(i(t.report.generatedAt) || "尚未生成"), 1),
            t.report.model ? (a(), o("span", ui, "由 " + l(b(kt)(t.report.model)) + " 生成", 1)) : w("", !0),
            e("span", null, "数据版本：" + l(t.report.dataVersion), 1),
            e("span", null, "食物库：" + l(t.report.snapshot?.intake?.dataVersion), 1),
            e("small", null, l(b(Rs)), 1)
          ])
        ])) : w("", !0),
        t.report?.status === "complete" && t.record ? (a(), o("button", {
          key: 11,
          type: "button",
          class: "vb-button vb-button-quiet",
          onClick: g[4] || (g[4] = (y) => h.$emit("retry"))
        }, l(t.stale ? "用最新记录重新分析" : "重新分析这一天"), 1)) : w("", !0)
      ]),
      _: 1
    }));
  }
};
let et;
function ci(t, s = 600) {
  const n = String(t || "").replace(/```[\s\S]*?```/g, "").replace(/!?\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/<[^>]*>/g, "").replace(/\[\d+\]/g, "").replace(/^[\s#>*|\-]+/gm, "").replace(/[*_`|]/g, "").replace(/\s+/g, " ").trim();
  if (n.length <= s) return n;
  const r = n.slice(0, s), d = Math.max(r.lastIndexOf("。"), r.lastIndexOf("；"), r.lastIndexOf(". "));
  return (d > s / 2 ? r.slice(0, d + 1) : r) + "。摘要播报结束，完整内容请查看页面。";
}
function vi({ host: t = globalThis, onState: s = () => {
} } = {}) {
  let n = null, r = !1;
  const d = () => !!t.speechSynthesis && typeof t.SpeechSynthesisUtterance == "function";
  function i() {
    const f = n;
    n = null, f && (f.onend = f.onerror = null, et === c && (t.speechSynthesis.cancel(), et = null), s({ speaking: !1, error: "" }));
  }
  function u(f) {
    if (r) return !1;
    if (!d())
      return s({ speaking: !1, error: "当前浏览器不支持语音播报，请阅读文字摘要。" }), !1;
    const v = ci(f);
    if (!v) return !1;
    et?.stop();
    try {
      const m = new t.SpeechSynthesisUtterance(v);
      n = m, et = c, m.lang = "zh-CN", m.rate = 1;
      const C = t.speechSynthesis.getVoices();
      return m.voice = C.find((h) => /^zh[-_]CN$/i.test(h.lang) && h.localService) || C.find((h) => /^zh/i.test(h.lang) && h.localService) || C.find((h) => /^zh/i.test(h.lang)) || null, m.onend = () => {
        n === m && (n = null, et === c && (et = null), s({ speaking: !1, error: "" }));
      }, m.onerror = () => {
        n === m && (n = null, et === c && (et = null), s({ speaking: !1, error: "浏览器未能完成播报，可以重试或阅读文字摘要。" }));
      }, s({ speaking: !0, error: "" }), t.speechSynthesis.speak(m), !0;
    } catch {
      return i(), s({ speaking: !1, error: "语音播报暂时不可用，请阅读文字摘要。" }), !1;
    }
  }
  const c = { speak: u, stop: i, supported: d, dispose() {
    i(), r = !0;
  } };
  return c;
}
function cs() {
  et?.stop();
}
const mi = { class: "vb-speech-playback" }, pi = ["aria-pressed", "disabled"], bi = {
  key: 0,
  role: "status"
}, fi = {
  __name: "SpeechPlayback",
  props: { text: String, active: { type: Boolean, default: !0 }, label: { type: String, default: "播报摘要" } },
  setup(t) {
    const s = t, n = U({ speaking: !1, error: "" }), r = vi({ host: window, onState: (u) => {
      n.value = u;
    } });
    function d() {
      n.value.speaking ? r.stop() : r.speak(s.text);
    }
    function i() {
      document.hidden && r.stop();
    }
    return be([() => s.text, () => s.active], () => r.stop()), Ge(() => document.addEventListener("visibilitychange", i)), Me(() => {
      r.dispose(), document.removeEventListener("visibilitychange", i);
    }), (u, c) => (a(), o("div", mi, [
      e("button", {
        type: "button",
        class: "vb-text-button",
        "aria-pressed": n.value.speaking,
        disabled: !t.active || !t.text?.trim(),
        title: "由浏览器语音服务播报摘要，可随时停止",
        onClick: d
      }, [
        F(J, {
          name: n.value.speaking ? "stop" : "speaker",
          size: 16
        }, null, 8, ["name"]),
        T(l(n.value.speaking ? "停止播报" : t.label), 1)
      ], 8, pi),
      n.value.error ? (a(), o("small", bi, l(n.value.error), 1)) : w("", !0)
    ]));
  }
}, Ks = /* @__PURE__ */ Je(fi, [["__scopeId", "data-v-6ba794f5"]]), gi = { key: 0 }, hi = { key: 1 }, yi = {
  key: 2,
  role: "status"
}, ki = /* @__PURE__ */ vt({
  __name: "CreditCostHint",
  props: {
    kind: {}
  },
  setup(t) {
    const s = t, n = Mn("openMembership"), r = Y(() => qe(s.kind)), d = Y(() => Ue.value?.balance === 0);
    return (i, u) => (a(), o("span", {
      class: $e(["vb-credit-hint", { "is-credit-short": r.value || d.value }])
    }, [
      t.kind === "photo" && b(Ue)?.guest && b(Ue).guestPhotos ? (a(), o("span", gi, "游客免费识别剩余 " + l(b(Ue).guestPhotos.remaining) + " / " + l(b(Ue).guestPhotos.limit) + " 次 · 本次消耗 " + l(b(Rn)(t.kind)) + " 分", 1)) : (a(), o("span", hi, "当前积分 " + l(b(Ue)?.balance ?? "—") + " · 本次消耗 " + l(b(Rn)(t.kind)), 1)),
      r.value || d.value ? (a(), o("span", yi, l(d.value ? "当前暂无积分。" : "当前积分不足以完成本次操作。") + l(b(Ue)?.todayClaimable ? "可领取今日免费积分。" : "可查看会员方案。"), 1)) : w("", !0),
      (r.value || d.value) && b(n) ? (a(), o("button", {
        key: 3,
        class: "vb-text-button",
        type: "button",
        onClick: u[0] || (u[0] = //@ts-ignore
        (...c) => b(n) && b(n)(...c))
      }, "前往会员中心")) : w("", !0)
    ], 2));
  }
}), Xn = /* @__PURE__ */ Je(ki, [["__scopeId", "data-v-06f41179"]]);
function wi(t, s) {
  const n = t.reduce((c, f) => c + f.length, 0), r = new ArrayBuffer(44 + n * 2), d = new DataView(r), i = (c, f) => {
    for (let v = 0; v < f.length; v++) d.setUint8(c + v, f.charCodeAt(v));
  };
  i(0, "RIFF"), d.setUint32(4, 36 + n * 2, !0), i(8, "WAVE"), i(12, "fmt "), d.setUint32(16, 16, !0), d.setUint16(20, 1, !0), d.setUint16(22, 1, !0), d.setUint32(24, s, !0), d.setUint32(28, s * 2, !0), d.setUint16(32, 2, !0), d.setUint16(34, 16, !0), i(36, "data"), d.setUint32(40, n * 2, !0);
  let u = 44;
  for (const c of t) for (const f of c) {
    const v = Math.max(-1, Math.min(1, f));
    d.setInt16(u, Math.round(v * (v < 0 ? 32768 : 32767)), !0), u += 2;
  }
  return r;
}
class $i {
  constructor(s = globalThis) {
    this.host = s, this.closed = !1, this.ending = !1, this.chunks = [], this.samples = 0;
  }
  async start() {
    const s = this.host, n = s.AudioContext || s.webkitAudioContext;
    if (!n || !s.AudioWorkletNode || !s.navigator?.mediaDevices?.getUserMedia) {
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
      const r = await s.navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: !0, noiseSuppression: !0 }, video: !1 });
      if (this.closed) {
        r.getTracks().forEach((d) => d.stop());
        return;
      }
      if (this.stream = r, await this.context.audioWorklet.addModule("/assets/speech/capture-worklet.js"), this.closed) return;
      this.source = this.context.createMediaStreamSource(r), this.node = new s.AudioWorkletNode(this.context, "vb-speech-capture"), this.node.port.onmessage = ({ data: d }) => {
        if (this.closed) return;
        if (d.flushed) {
          this.ending && this.transcribe();
          return;
        }
        const i = Math.floor(this.context.sampleRate * 60.1) - this.samples;
        if (i > 0) {
          const u = d.length > i ? d.slice(0, i) : d;
          this.chunks.push(u), this.samples += u.length;
        }
        this.samples >= this.context.sampleRate * 60 && !this.ending && this.onlimit?.();
      }, this.source.connect(this.node), this.node.connect(this.context.destination), this.onstart?.();
    } catch (r) {
      this.closed || this.onerror?.({ error: r?.name === "NotAllowedError" ? "not-allowed" : r?.name === "NotFoundError" ? "audio-capture" : "recognition-failed" });
    }
  }
  stop() {
    this.closed || this.ending || (this.ending = !0, this.releaseMicrophone(), this.node ? this.node.port.postMessage("flush") : this.end());
  }
  releaseMicrophone() {
    this.stream?.getTracks().forEach((s) => s.stop()), this.source?.disconnect(), this.node?.disconnect();
  }
  async transcribe() {
    if (!(this.uploading || this.closed)) {
      this.uploading = !0, this.ontranscribing?.();
      try {
        const s = wi(this.chunks, this.context.sampleRate);
        this.chunks = [], this.request = new this.host.AbortController();
        const n = await this.host.fetch("/api/speech/transcribe", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "audio/wav" }, body: s, signal: this.request.signal });
        if (this.closed) return;
        const r = await n.json().catch(() => ({}));
        if (!n.ok) {
          this.onerror?.({ error: "service-error", message: r.error || "语音服务暂时不可用，请稍后重试。" });
          return;
        }
        const d = String(r.text || "").trim();
        d && this.onresult?.({ results: [Object.assign([{ transcript: d }], { isFinal: !0 })] }), this.end();
      } catch {
        this.closed || this.onerror?.({ error: "network" });
      }
    }
  }
  end() {
    if (this.closed) return;
    const s = this.onend;
    this.abort(), s?.();
  }
  abort() {
    this.closed || (this.closed = !0, this.chunks = [], this.releaseMicrophone(), this.node && (this.node.port.onmessage = null), this.request?.abort(), this.context?.close().catch(() => {
    }));
  }
}
function _i({ host: t = globalThis, engineFactory: s = () => new $i(t), onState: n = () => {
}, onTranscript: r = () => {
} } = {}) {
  let d = null, i, u = !1, c = !1, f = { phase: "idle", interim: "", message: "", error: !1 };
  const v = t.setTimeout?.bind(t) || setTimeout, m = t.clearTimeout?.bind(t) || clearTimeout, C = (k) => {
    f = { ...f, ...k }, n({ ...f });
  };
  function h() {
    i !== void 0 && m(i), i = void 0;
    const k = d;
    return d = null, k && (k.onstart = k.onresult = k.onerror = k.onend = k.ontranscribing = k.onpermission = k.onlimit = null), k;
  }
  function g(k, E = !1, N = !1) {
    const M = h();
    if (N) try {
      M?.abort();
    } catch {
    }
    C({ phase: "idle", interim: "", message: k, error: E });
  }
  function y() {
    g("", !1, !0);
  }
  function p() {
    if (u || d) return !1;
    if (t.isSecureContext === !1)
      return C({ message: "请通过 HTTPS 网站或本机 localhost 使用语音输入。", error: !0 }), !1;
    let k;
    try {
      k = s();
    } catch {
      return C({ message: "语音识别暂时不可用，请使用文字输入。", error: !0 }), !1;
    }
    d = k, c = !1;
    const E = /* @__PURE__ */ new Set(), N = () => !u && d === k;
    k.onpermission = () => {
      N() && C({ message: "请允许浏览器使用麦克风，说完后点击停止。" });
    }, k.ontranscribing = () => {
      N() && C({ phase: "stopping", message: "正在上传录音并识别…" });
    }, k.onlimit = () => {
      N() && _();
    }, k.onstart = () => {
      N() && (i !== void 0 && m(i), C({ phase: "listening", message: "正在聆听，再次点击可停止。", error: !1 }), i = v(() => {
        N() && _();
      }, 6e4));
    }, k.onresult = (M) => {
      if (!N()) return;
      const q = [], H = [];
      for (let B = 0; B < M.results.length; B++) {
        const P = M.results[B], ue = String(P?.[0]?.transcript || "");
        P?.isFinal ? E.has(B) || (E.add(B), ue.trim() && q.push(ue)) : H.push(ue);
      }
      q.length && (c = !0, r(q.join("").trim())), N() && C({ interim: H.join("").slice(0, 240) });
    }, k.onerror = (M) => {
      if (!N()) return;
      g({
        unsupported: "当前浏览器不支持录音，请升级浏览器，或使用输入法的语音功能。",
        network: "录音上传或识别连接失败，请检查网络后重试。已输入的文字会保留。",
        "recognition-failed": "本次语音识别中断，请重试。已识别的文字会保留。",
        "not-allowed": "未获得麦克风权限，请在浏览器的网站设置中允许麦克风后重试。",
        "audio-capture": "未检测到可用麦克风，请检查设备连接与权限。",
        aborted: "语音输入已停止。"
      }[M.error] || (M.error === "service-error" ? String(M.message || "语音服务暂时不可用。").slice(0, 100) : "语音识别失败，请重试或使用文字输入。"), M.error !== "aborted", !0);
    }, k.onend = () => {
      N() && g(c ? "语音已转成文字，请核对后发送。" : "没有识别到文字，可以再次点击语音输入。");
    }, C({ phase: "starting", interim: "", message: "正在准备中文语音识别，请稍候…", error: !1 });
    try {
      return k.start(), N() && f.phase === "starting" && (i = v(() => {
        N() && g("麦克风准备超时，请检查权限后重试。", !0, !0);
      }, 3e4)), !0;
    } catch {
      return N() && g("无法开启麦克风，请检查浏览器权限后重试。", !0, !0), !1;
    }
  }
  function _() {
    if (!d || f.phase === "stopping") return;
    const k = d;
    i !== void 0 && m(i), C({ phase: "stopping", message: "正在完成识别…" });
    try {
      k.stop(), d === k && (i = v(() => {
        d === k && g("语音识别等待超时，请重试。已输入的文字会保留。", !0, !0);
      }, 45e3));
    } catch {
      g("语音输入已停止。", !1, !0);
    }
  }
  return { start: p, stop: _, cancel: y, dispose() {
    y(), u = !0;
  } };
}
function Ci(t, s, n = 1200) {
  const r = String(s || "").trim(), d = String(t || ""), i = d + (d && r && !/\s$/.test(d) ? " " : "") + r;
  return { text: i.slice(0, n), truncated: i.length > n };
}
function Tn(t) {
  const s = String(t || "");
  return /^(?:好的[，,\s]*)?pdf(?:格式)?[。.!！]?$/i.test(s.trim()) ? "pdf" : /^(?:好的[，,\s]*)?(?:word|docx)(?:格式)?[。.!！]?$/i.test(s.trim()) ? "docx" : !/(生成|导出|下载|保存|制作|整理|做成|转换|转成|给我|发我|用|格式|create|generate|export|download|save|make|convert)/i.test(s) || /^(什么是|如何|怎么|为什么|what\b|how\b|why\b)/i.test(s.trim()) ? null : [["pdf", /pdf/i], ["docx", /word|docx|\.doc\b/i], ["png", /png|长图|图片文档|图片格式|(?:导出|保存).{0,8}图片/i]].map(([r, d]) => ({ format: r, index: s.search(d) })).filter((r) => r.index >= 0).sort((r, d) => r.index - d.index)[0]?.format || null;
}
function Si(t) {
  const s = String(t || "").trim(), n = /^\s*#{1,6}\s+\S/m.exec(s);
  if (!n || !n.index) return s;
  const r = s.slice(0, n.index), d = r.split(`
`).map((c) => c.trim()).filter((c) => c && !/^[-*_]{3,}$/.test(c)), i = /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i, u = /(身高|体重|年龄|孕期|哺乳|过敏|疾病|营养|能量|热量|kcal|蛋白|用药)/i;
  return i.test(r) && d.every((c) => /(PDF|Word|文件|附件|导出|下载|复制|格式)/i.test(c) && !u.test(c)) ? s.slice(n.index).trim() : s;
}
function Sn(t) {
  const s = String(t || "").trim();
  return s.length < 400 && !/^\s*(?:#{1,6}\s|\|)/m.test(s) && /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i.test(s);
}
function Ai(t) {
  try {
    const s = new URL(t.trim());
    return ["https:", "http:"].includes(s.protocol) ? s.href : null;
  } catch {
    return null;
  }
}
function Dt(t) {
  const s = [], n = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let r = 0, d;
  for (; d = n.exec(t); ) {
    if (d.index > r && s.push(t.slice(r, d.index)), d[1] !== void 0) {
      const i = Ai(d[2]);
      s.push(i ? je("a", { href: i, target: "_blank", rel: "noopener noreferrer" }, d[1]) : d[0]);
    } else d[3] !== void 0 ? s.push(je("strong", null, d[3])) : s.push(je("code", null, d[4]));
    r = n.lastIndex;
  }
  return r < t.length && s.push(t.slice(r)), s;
}
function vs(t) {
  return t.trim().replace(/^\||\|$/g, "").split("|").map((s) => s.trim());
}
function ms(t) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(t);
}
function Ii(t) {
  const s = String(t || "").replace(/\r\n?/g, `
`).split(`
`), n = [];
  for (let r = 0; r < s.length; ) {
    const d = s[r];
    if (!d.trim()) {
      r++;
      continue;
    }
    const i = d.match(/^\s*(```|~~~)([^`]*)$/);
    if (i) {
      const v = [], m = i[2].trim().replace(/[^a-z0-9_-]/gi, "").slice(0, 30);
      for (r++; r < s.length && !s[r].trimStart().startsWith(i[1]); ) v.push(s[r++]);
      r < s.length && r++, n.push(je("pre", null, je("code", { class: m ? `language-${m}` : void 0 }, v.join(`
`))));
      continue;
    }
    const u = d.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
    if (u) {
      n.push(je(`h${u[1].length}`, null, Dt(u[2]))), r++;
      continue;
    }
    if (r + 1 < s.length && d.includes("|") && ms(s[r + 1])) {
      const v = vs(d), m = [];
      for (r += 2; r < s.length && s[r].trim() && s[r].includes("|"); ) m.push(vs(s[r++]));
      n.push(je("div", { class: "vb-markdown-table-wrap" }, je("table", null, [
        je("thead", null, je("tr", null, v.map((C) => je("th", null, Dt(C))))),
        je("tbody", null, m.map((C) => je("tr", null, v.map((h, g) => je("td", null, Dt(C[g] || ""))))))
      ])));
      continue;
    }
    const c = d.match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
    if (c) {
      const v = !!c[2], m = [];
      for (; r < s.length; ) {
        const C = s[r].match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
        if (!C || !!C[2] !== v) break;
        m.push(je("li", null, Dt(C[3]))), r++;
      }
      n.push(je(v ? "ol" : "ul", null, m));
      continue;
    }
    const f = [d];
    for (r++; r < s.length && s[r].trim() && !/^\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|```|~~~)/.test(s[r]) && !(r + 1 < s.length && s[r].includes("|") && ms(s[r + 1])); ) f.push(s[r++]);
    n.push(je("p", null, Dt(f.join(`
`))));
  }
  return n;
}
const nn = vt({
  name: "SafeMarkdown",
  props: { content: { type: String, default: "" } },
  setup(t) {
    return () => je("div", { class: "vb-safe-markdown" }, Ii(t.content));
  }
}), Ei = ["aria-busy"], xi = {
  class: "vb-chat-export-options",
  "aria-label": "下载计划"
}, Ui = ["href", "download", "title"], ji = ["disabled", "onClick"], Di = {
  key: 0,
  role: "status"
}, Ri = {
  key: 1,
  role: "alert"
}, Ni = { key: 2 }, Ti = {
  __name: "ChatMessageExport",
  props: { content: { type: String, required: !0 }, question: { type: String, default: "" }, auto: Boolean },
  emits: ["retry"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = U({}), i = U(""), u = U(""), c = U("");
    let f = 0, v = !1, m = !1;
    const C = Y(() => Tn(n.question)), h = Y(() => i.value || C.value || "pdf"), g = Y(() => ({ pdf: "PDF", docx: "Word", png: "图片" })[h.value]), y = Y(() => d.value[h.value]), p = Y(() => Si(n.content));
    function _() {
      for (const N of Object.values(d.value)) setTimeout(() => URL.revokeObjectURL(N.url), 3e4);
      d.value = {};
    }
    async function k(N = h.value) {
      if (u.value || d.value[N]) {
        d.value[N] && (i.value = N);
        return;
      }
      const M = f, q = p.value, H = n.question;
      i.value = N, u.value = N, c.value = "";
      try {
        if (C.value && Sn(q)) throw new Error("尚未生成文档正文，请重新生成。");
        const { createChatExport: B, preparedChatDownload: P } = await import("./chatExport-BCM5BWUu.js");
        if (M !== f) return;
        const ue = await B(N, q, { question: H });
        if (M !== f) return;
        d.value = { ...d.value, [N]: P(ue) };
      } catch (B) {
        M === f && (c.value = B instanceof Error ? B.message : "文件生成失败，请重试。");
      } finally {
        M === f && (u.value = "");
      }
    }
    function E() {
      !v || !n.auto || !C.value || m || u.value || d.value[C.value] || c.value || (m = !0, requestAnimationFrame(() => setTimeout(() => {
        m = !1, v && n.auto && C.value && k(C.value);
      }, 0)));
    }
    return be(() => [n.content, n.question], () => {
      f++, _(), i.value = "", u.value = "", c.value = "", E();
    }), be(() => n.auto, E), Ge(() => {
      v = !0, E();
    }), Me(() => {
      v = !1, f++, _();
    }), (N, M) => C.value ? (a(), o("div", {
      key: 0,
      class: "vb-chat-document",
      "aria-label": "计划正文与下载",
      "aria-busy": !!u.value
    }, [
      F(b(nn), {
        class: "vb-chat-document-body",
        content: p.value
      }, null, 8, ["content"]),
      e("div", xi, [
        (a(), o(V, null, W([["pdf", "PDF"], ["docx", "Word"], ["png", "长图"]], ([q, H]) => (a(), o(V, { key: q }, [
          d.value[q] ? (a(), o("a", {
            key: 0,
            href: d.value[q].url,
            download: d.value[q].filename,
            title: d.value[q].filename
          }, l(q === "png" ? "保存长图" : "下载 " + H), 9, Ui)) : (a(), o("button", {
            key: 1,
            type: "button",
            disabled: !!u.value,
            onClick: (B) => k(q)
          }, l(u.value === q ? "正在生成…" : "生成 " + H), 9, ji))
        ], 64))), 64))
      ]),
      y.value ? (a(), o("small", Di, l(g.value) + " 文件已生成", 1)) : w("", !0),
      c.value ? (a(), o("div", Ri, [
        e("p", null, l(c.value), 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: M[0] || (M[0] = (q) => b(Sn)(p.value) ? r("retry") : k())
        }, l(b(Sn)(p.value) ? "重新生成正文" : "重试生成文件"), 1)
      ])) : w("", !0),
      y.value?.pageCount ? (a(), o("small", Ni, "内容较长，" + l(y.value.pageCount) + " 张图片已打包为 ZIP。", 1)) : w("", !0)
    ], 8, Ei)) : w("", !0);
  }
}, Pi = /* @__PURE__ */ Je(Ti, [["__scopeId", "data-v-3fcab6f8"]]);
function Oi({ viewport: t, isActive: s = () => !0, onChange: n = () => {
}, threshold: r = 64 }) {
  let d = !0;
  const i = () => s() && t() && t().clientHeight > 0, u = (m) => Math.max(0, m.scrollHeight - m.clientHeight - m.scrollTop);
  function c() {
    const m = t();
    n(!!(i() && u(m) > r));
  }
  function f(m = !1) {
    if (m && (d = !0), !i()) {
      n(!1);
      return;
    }
    const C = t();
    d && (C.scrollTop = Math.max(0, C.scrollHeight - C.clientHeight)), c();
  }
  function v() {
    i() && (d = u(t()) <= r, c());
  }
  return { layout: f, onScroll: v, jump: () => f(!0) };
}
function Mi({ viewport: t, content: s, active: n, thread: r, messages: d }) {
  const i = U(!1), u = Oi({ viewport: () => t.value, isActive: () => n.value, onChange: (p) => i.value = p });
  let c = !1, f = !1, v = !1, m, C;
  function h(p = !1) {
    v = v || p, !(!c || f) && (f = !0, Ye(() => {
      if (!c) {
        f = !1;
        return;
      }
      m = requestAnimationFrame(() => {
        if (m = void 0, f = !1, !c) return;
        const _ = v;
        v = !1, u.layout(_);
      });
    }));
  }
  function g() {
    C?.disconnect(), t.value && C?.observe(t.value), s.value && C?.observe(s.value), h();
  }
  const y = () => h();
  return be(d, () => h(), { deep: !0, flush: "post" }), be([r, n], () => h(!0), { flush: "post" }), be([t, s], g, { flush: "post" }), Ge(() => {
    c = !0, typeof ResizeObserver < "u" && (C = new ResizeObserver(y)), g(), window.addEventListener("resize", y), h(!0);
  }), Me(() => {
    c = !1, C?.disconnect(), m !== void 0 && cancelAnimationFrame(m), window.removeEventListener("resize", y);
  }), { showJump: i, onScroll: u.onScroll, onContentLoad: y, jumpToLatest: () => h(!0) };
}
function zi({ root: t, header: s, composer: n, onResize: r = () => {
} }) {
  let d, i, u = !1, c = -1, f = -1;
  function v() {
    if (i = void 0, !u || !t.value) return;
    const h = Math.ceil(s.value?.getBoundingClientRect().height || 0), g = Math.ceil(n.value?.getBoundingClientRect().height || 0);
    !h || !g || h === c && g === f || (c = h, f = g, t.value.style.setProperty("--vb-chat-header-height", h + "px"), t.value.style.setProperty("--vb-chat-composer-height", g + "px"), r());
  }
  function m() {
    u && i === void 0 && (i = requestAnimationFrame(v));
  }
  function C() {
    d?.disconnect();
    for (const h of [s.value, n.value]) h && d?.observe(h);
    m();
  }
  be([t, s, n], C, { flush: "post" }), Ge(() => {
    u = !0, typeof ResizeObserver < "u" && (d = new ResizeObserver(m)), C(), window.addEventListener("resize", m, { passive: !0 });
  }), Me(() => {
    u = !1, d?.disconnect(), window.removeEventListener("resize", m), i !== void 0 && cancelAnimationFrame(i);
  });
}
function Fi(t, s, n) {
  return t.push({ id: s, role: "assistant", content: "", status: "sending", createdAt: n }), t[t.length - 1];
}
function ps(t, s = {}, n = []) {
  const r = new Set(n), d = {};
  for (const i of new Set((t.threads || []).map((u) => u.date))) {
    const u = (t.threads || []).filter((m) => m.date === i).sort((m, C) => String(C.createdAt || "").localeCompare(String(m.createdAt || ""))), c = u.find((m) => m.id === s[i]), f = u.find((m) => m.id === t.activeByDate?.[i]), v = c && (c.messages?.length || r.has(c.id)) ? c : f?.messages?.length ? f : u.find((m) => m.messages?.length) || c || f || u[0];
    v && (d[i] = v.id);
  }
  return d;
}
const Li = 24e3, bs = 220;
function Vi(t, s) {
  const n = Date.parse(t || s || "");
  return Number.isFinite(n) ? n : 0;
}
function fs(t) {
  const s = String(t || "").trim();
  return s.length > bs ? `${s.slice(0, bs)}…` : s;
}
function Bi(t, s, n = !0) {
  if (!n || !Array.isArray(t)) return "";
  const r = [];
  for (const u of t) {
    if (!u || u.id === s || !Array.isArray(u.messages)) continue;
    const c = u.messages;
    for (let f = 0; f < c.length - 1; f++) {
      const v = c[f], m = c[f + 1];
      if (v?.role !== "user" || m?.role !== "assistant" || v.status !== "complete" || m.status !== "complete" || v.attachments?.length || m.attachments?.length) continue;
      const C = fs(v.content), h = fs(m.content);
      !C || !h || (r.push({
        date: typeof u.date == "string" ? u.date : "",
        time: Vi(v.createdAt, u.createdAt),
        user: C,
        assistant: h
      }), f++);
    }
  }
  const d = r.sort((u, c) => u.time - c.time).slice(-50);
  let i = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  for (; i.length > Li && d.length; )
    d.shift(), i = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  return i;
}
function qi(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || zt(t)) return null;
  const s = (i) => i == null || i === "" ? void 0 : Number(i), n = s(t.age), r = s(t.height), d = s(t.weight);
  return {
    sex: t.sex || "",
    ...n !== void 0 ? { age: n } : {},
    ...r !== void 0 ? { height: r } : {},
    ...d !== void 0 ? { weight: d } : {},
    activity: t.activity,
    ...s(t.ageMonths) !== void 0 ? { ageMonths: s(t.ageMonths) } : {},
    ...t.physiologicalStage ? { physiologicalStage: t.physiologicalStage } : {}
  };
}
const Gi = 3, Ji = 24e3, gs = 6e4, Hi = 8e5, Wi = 6, Ki = ".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt,.md,.csv,.json,.log";
function Ys(t) {
  const s = String(t.name || "").split(".").pop().toLowerCase(), n = ["jpg", "jpeg", "png", "webp"].includes(s) ? "image" : ["pdf", "docx", "txt", "md", "csv", "json", "log"].includes(s) ? "document" : null;
  if (!n) throw new Error("支持 JPG、PNG、WebP、PDF、DOCX、TXT、MD、CSV 和 JSON 文件。");
  if (!t.size) throw new Error("这个文件是空的，请重新选择。");
  if (t.size > (n === "image" ? 8 : 10) * 1024 * 1024)
    throw new Error(n === "image" ? "单张照片不能超过 8 MB。" : "单个文件不能超过 10 MB。");
  return n;
}
function Yi(t) {
  const s = String(t).replace(/\u0000/g, "").trim();
  if (!s) throw new Error("没有读取到文字。扫描版 PDF 请改为上传页面截图。");
  if (s.length > Ji) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
  return s;
}
let Rt;
function Xi() {
  return Rt || (Rt = new Promise((t, s) => {
    if (!globalThis.indexedDB) {
      s(new Error("浏览器无法保存聊天附件，请检查隐私设置。"));
      return;
    }
    const n = indexedDB.open(Ea("weiheng.chat-attachments.v1"), 1);
    n.onupgradeneeded = () => n.result.createObjectStore("attachments", { keyPath: "id" }), n.onsuccess = () => {
      const r = n.result;
      r.onversionchange = () => {
        r.close(), Rt = void 0;
      }, t(r);
    }, n.onerror = n.onblocked = () => s(new Error("无法打开聊天附件存储，请检查浏览器隐私设置。"));
  }).catch((t) => {
    throw Rt = void 0, t;
  })), Rt;
}
async function rn(t, s) {
  const n = await Xi();
  if (t === "readwrite" && ht()) throw new Error("正在重置本地数据，已停止保存附件。");
  return new Promise((r, d) => {
    const i = n.transaction("attachments", t), u = s(i.objectStore("attachments"));
    i.oncomplete = () => r(u.result), i.onerror = i.onabort = () => d(new Error("聊天附件保存失败，可能本地存储空间不足。"));
  });
}
const Qi = (t) => rn("readwrite", (s) => s.put(t));
async function An(t) {
  const s = await rn("readonly", (r) => r.get(t));
  if (s) return s;
  const n = await Ma("chat-image", t);
  if (n)
    return await rn("readwrite", (r) => r.put(n)), n;
}
async function Wt(t) {
  const s = await rn("readwrite", (n) => n.delete(t));
  return await Oa("chat-image", t), s;
}
function Zi(t) {
  return new Promise((s, n) => {
    const r = new FileReader();
    r.onload = () => s(String(r.result)), r.onerror = () => n(new Error("照片读取失败，请重新选择。")), r.readAsDataURL(t);
  });
}
async function er(t) {
  const s = await createImageBitmap(t).catch(() => {
    throw new Error("照片无法读取，请换用 JPG、PNG 或 WebP。");
  });
  try {
    if (s.width * s.height > 4e7) throw new Error("照片分辨率过大，请缩小后上传。");
    const n = document.createElement("canvas"), r = Math.min(1, 1600 / Math.max(s.width, s.height));
    n.width = Math.max(1, Math.round(s.width * r)), n.height = Math.max(1, Math.round(s.height * r));
    const d = n.getContext("2d");
    if (!d) throw new Error("浏览器暂不支持照片处理。");
    d.fillStyle = "#fff", d.fillRect(0, 0, n.width, n.height), d.drawImage(s, 0, 0, n.width, n.height);
    for (const i of [0.85, 0.68, 0.5]) {
      const u = await new Promise((f, v) => n.toBlob((m) => m ? f(m) : v(new Error("照片压缩失败。")), "image/jpeg", i)), c = await Zi(u);
      if (c.length <= Hi) return c;
    }
    throw new Error("照片压缩后仍然过大，请裁剪后重试。");
  } finally {
    s.close();
  }
}
async function tr(t) {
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
    const r = await n.promise;
    if (r.numPages > 40) throw new Error("PDF 超过 40 页，请截取需要讨论的页面后上传。");
    const d = [];
    for (let i = 1; i <= r.numPages; i++) {
      const u = await r.getPage(i), c = await u.getTextContent();
      if (d.push(c.items.map((f) => "str" in f ? f.str + (f.hasEOL ? `
` : " ") : "").join("")), d.join(`
`).length > 24e3) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
      u.cleanup();
    }
    return d.join(`

`);
  } catch (r) {
    throw r instanceof Error && r.name === "PasswordException" ? new Error("PDF 已加密，请解锁后再上传。") : r;
  } finally {
    await n.destroy();
  }
}
async function nr(t) {
  const { unzipSync: s, strFromU8: n } = await import("./browser-CJhYS1h6.js"), r = s(new Uint8Array(await t.arrayBuffer()), {
    filter: (i) => i.name === "word/document.xml" && i.originalSize <= 4 * 1024 * 1024
  });
  if (!r["word/document.xml"]) throw new Error("Word 文件无效或内容过大，请另存为 DOCX 或 TXT 后重试。");
  const d = new DOMParser().parseFromString(n(r["word/document.xml"]), "application/xml");
  if (d.querySelector("parsererror")) throw new Error("Word 文件内容无法读取。");
  return Array.from(d.getElementsByTagNameNS("*", "p")).map((i) => Array.from(i.getElementsByTagNameNS("*", "*")).map((u) => u.localName === "t" ? u.textContent || "" : u.localName === "tab" ? "	" : u.localName === "br" ? `
` : "").join("")).join(`
`);
}
async function sr(t, s) {
  const n = Ys(t), r = { id: s, kind: n, name: t.name.slice(0, 180), size: t.size, mimeType: t.type };
  if (n === "image") return { ...r, mimeType: "image/jpeg", dataUrl: await er(t) };
  const d = t.name.split(".").pop()?.toLowerCase();
  let i;
  try {
    if (d === "pdf") i = await tr(t);
    else if (d === "docx") i = await nr(t);
    else {
      const u = new Uint8Array(await t.arrayBuffer());
      i = new TextDecoder().decode(u), i.includes("�") && (i = new TextDecoder("gb18030").decode(u));
    }
  } catch (u) {
    throw new Error(u instanceof Error && /[\u4e00-\u9fff]/.test(u.message) ? u.message : "文件无法读取，请确认文件完整，或另存为 TXT 后重试。");
  }
  return { ...r, text: Yi(i) };
}
const ar = { class: "vb-simple-actions" }, or = { class: "vb-simple-date" }, lr = ["max", "disabled"], ir = { class: "vb-simple-options" }, rr = { "aria-label": "对话选项" }, ur = { class: "vb-simple-options-panel" }, dr = {
  key: 0,
  class: "vb-simple-history"
}, cr = ["value", "disabled"], vr = ["value"], mr = ["value"], pr = { class: "vb-memory-toggle" }, br = ["disabled"], fr = { class: "vb-simple-starters" }, gr = ["onClick"], hr = { class: "vb-simple-context" }, yr = {
  key: 0,
  class: "vb-simple-avatar",
  "aria-label": "维衡 AI"
}, kr = { class: "vb-simple-message-body" }, wr = {
  key: 0,
  class: "vb-chat-sent-attachments"
}, $r = ["aria-label", "onClick"], _r = ["src", "alt"], Cr = {
  key: 1,
  class: "vb-simple-loading"
}, Sr = {
  key: 2,
  class: "vb-simple-text"
}, Ar = {
  class: "vb-simple-error",
  role: "alert"
}, Ir = ["disabled", "onClick"], Er = {
  key: 4,
  class: "vb-simple-text"
}, xr = {
  key: 7,
  class: "vb-chat-search-status",
  role: "status"
}, Ur = {
  key: 8,
  class: "vb-chat-search-warning"
}, jr = {
  key: 9,
  class: "vb-chat-sources"
}, Dr = ["href"], Rr = {
  key: 10,
  class: "vb-chat-sources"
}, Nr = ["href"], Tr = { key: 0 }, Pr = {
  key: 12,
  class: "vb-simple-message-meta"
}, Or = { class: "vb-simple-composer-inner" }, Mr = {
  key: 0,
  class: "vb-simple-tools"
}, zr = { class: "vb-simple-quick" }, Fr = { class: "vb-simple-quick-panel" }, Lr = ["onClick"], Vr = {
  key: 0,
  class: "vb-simple-status",
  role: "status"
}, Br = ["accept"], qr = {
  key: 0,
  class: "vb-chat-draft-attachments",
  "aria-label": "待发送附件"
}, Gr = ["disabled", "aria-label", "onClick"], Jr = ["src", "alt"], Hr = {
  key: 0,
  role: "status"
}, Wr = {
  key: 1,
  role: "alert"
}, Kr = { key: 2 }, Yr = ["aria-label", "onClick"], Xr = { class: "vb-simple-editor-bottom" }, Qr = { class: "vb-chat-input-tools" }, Zr = {
  class: "vb-chat-search-toggle",
  title: "开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。"
}, eu = { class: "vb-chat-send-actions" }, tu = ["disabled"], nu = ["aria-label", "aria-pressed", "disabled"], su = ["disabled"], au = ["role"], ou = {
  key: 2,
  class: "vb-simple-notice",
  role: "alert"
}, lu = ["role"], iu = { class: "vb-simple-footnote" }, ru = { class: "vb-simple-privacy" }, uu = { class: "vb-reset-actions" }, du = ["src", "alt"], cu = {
  key: 1,
  class: "vb-chat-text-preview"
}, vu = { class: "vb-data-note" }, hs = "weiheng.ai-diet-chat.v1", mu = /* @__PURE__ */ vt({
  __name: "AiDietAssistantPage",
  props: {
    active: { type: Boolean, default: !0 },
    records: { default: () => [] },
    targets: { default: null },
    profile: { default: null },
    initialDate: { default: "" }
  },
  emits: ["propose-voice-record", "cancel-voice-record"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = [
      "分析今天已记录的营养摄入，并说明数据完整性。",
      "查看已记录食物的维生素和矿物质摄入情况，缺失数据请说明。",
      "解释我的营养参考值及其适用范围。",
      "根据饮食记录安排下一餐，先询问必要的就餐条件。"
    ];
    function i() {
      return typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    function u(R) {
      return Array.isArray(R) ? R.flatMap((x) => {
        if (!x || typeof x != "object") return [];
        const A = x;
        try {
          const X = new URL(String(A.url || ""));
          return ["https:", "http:"].includes(X.protocol) ? [{
            title: typeof A.title == "string" ? A.title.slice(0, 180) : "网页来源",
            url: X.href,
            siteName: typeof A.siteName == "string" ? A.siteName.slice(0, 100) : void 0,
            date: typeof A.date == "string" ? A.date.slice(0, 40) : void 0
          }] : [];
        } catch {
          return [];
        }
      }).slice(0, 5) : [];
    }
    function c(R) {
      return Array.isArray(R) ? R.flatMap((x) => {
        if (!x || typeof x != "object") return [];
        const A = x;
        try {
          const X = new URL(String(A.url || ""));
          return X.protocol !== "https:" || typeof A.id != "string" || typeof A.title != "string" ? [] : [{
            id: A.id.slice(0, 80),
            title: A.title.slice(0, 180),
            sourceTitle: typeof A.sourceTitle == "string" ? A.sourceTitle.slice(0, 180) : void 0,
            version: typeof A.version == "string" ? A.version.slice(0, 100) : "",
            url: X.href,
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
    function f() {
      try {
        const R = JSON.parse(Ve.getItem(hs) || "null");
        if (!R || typeof R != "object") return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1 };
        const x = R, A = Array.isArray(x.threads) ? x.threads.flatMap((ie) => {
          if (!ie || typeof ie != "object") return [];
          const te = ie;
          return typeof te.id != "string" || !We(te.date) || !Array.isArray(te.messages) ? [] : [{
            id: te.id,
            date: te.date,
            createdAt: typeof te.createdAt == "string" ? te.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
            messages: te.messages.filter((me) => !!(me && typeof me == "object" && ["user", "assistant"].includes(me.role) && typeof me.content == "string")).map((me) => ({
              ...me,
              status: me.status === "sending" ? "failed" : me.status,
              error: me.status === "sending" ? "页面刷新时请求中断。点击重试可继续这条问题。" : me.error,
              webSearch: typeof me.webSearch == "boolean" ? me.webSearch : void 0,
              webSearchStatus: typeof me.webSearchStatus == "string" ? me.webSearchStatus.slice(0, 80) : void 0,
              webSearchWarning: typeof me.webSearchWarning == "string" ? me.webSearchWarning.slice(0, 160) : void 0,
              webSources: u(me.webSources),
              localSources: c(me.localSources)
            }))
          }];
        }) : [], X = x.activeByDate && typeof x.activeByDate == "object" ? Object.fromEntries(Object.entries(x.activeByDate).filter(([ie, te]) => We(ie) && typeof te == "string")) : {};
        return { threads: A.slice(-60), activeByDate: X, memoryEnabled: x.memoryEnabled !== !1, webSearchEnabled: x.webSearchEnabled === !0 };
      } catch {
        return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1 };
      }
    }
    const v = f(), m = U(v.threads), C = U(ps(v, v.activeByDate)), h = /* @__PURE__ */ new Set(), g = U(v.memoryEnabled), y = U(v.webSearchEnabled), p = U(Ee());
    be(() => n.initialDate, (R) => {
      R && We(R) && R <= Ee() && (p.value = R);
    });
    const _ = U(""), k = U(null), E = U([]), N = U({}), M = U(null), q = Y(() => E.value.some((R) => R.status === "ready"));
    let H = 0;
    const B = U(""), P = U(""), ue = U(!1), ye = U(null), _e = U(null), Q = U(null), Ne = U(null), ve = U(null), fe = Y(() => m.value.some((R) => R.messages.some((x) => x.status === "sending"))), Ae = Y(() => n.records.find((R) => R.date === p.value)), Te = Y(() => Ae.value?.entries || []), se = Y(() => ({
      energy: typeof n.targets?.tdee == "number" ? n.targets.tdee : null,
      protein: n.targets?.macros?.find((R) => R.id === "protein")?.grams ?? null,
      carbs: n.targets?.macros?.find((R) => R.id === "carbs")?.grams ?? null,
      fat: n.targets?.macros?.find((R) => R.id === "fat")?.grams ?? null
    })), I = Y(() => m.value.find((R) => R.id === C.value[p.value])), $ = Y(() => I.value?.messages || []), { showJump: S, onScroll: z, onContentLoad: O, jumpToLatest: ee } = Mi({ viewport: Ne, content: ve, active: Y(() => n.active), thread: Y(() => I.value?.id), messages: $ });
    zi({ root: ye, header: _e, composer: Q, onResize: O });
    const le = Y(() => m.value.filter((R) => R.messages.length).sort((R, x) => x.createdAt.localeCompare(R.createdAt)));
    function re(R) {
      const x = R.target.value, A = m.value.find((X) => X.id === x);
      A && (p.value = A.date, C.value[A.date] = A.id);
    }
    function ge(R) {
      const x = $.value, A = x.findIndex((X) => X.id === R);
      return x.slice(0, A).reverse().find((X) => X.role === "user")?.content || "";
    }
    function pe(R) {
      const { id: x, kind: A, name: X, size: ie, mimeType: te } = R;
      return { id: x, kind: A, name: X, size: ie, mimeType: te };
    }
    function G(R) {
      return R >= 1024 * 1024 ? `${(R / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(R / 1024))} KB`;
    }
    async function j(R) {
      const x = H;
      P.value = "";
      for (const A of R) {
        if (x !== H) break;
        if (E.value.length >= Gi) {
          P.value = "每条消息最多添加 3 个附件。";
          break;
        }
        let X;
        try {
          X = Ys(A);
        } catch (te) {
          P.value = te instanceof Error ? te.message : "这个文件暂不支持。";
          continue;
        }
        const ie = i();
        E.value.push({ id: ie, kind: X, name: A.name.slice(0, 180), size: A.size, mimeType: A.type, status: "reading" });
        try {
          const te = await sr(A, ie);
          if (!E.value.some((De) => De.id === ie)) continue;
          if (E.value.reduce((De, Oe) => De + (Oe.value?.text?.length || 0), te.text?.length || 0) > gs) throw new Error("本条消息的附件文字总量不能超过 60,000 字。");
          await Qi(te);
          const Ce = E.value.find((De) => De.id === ie);
          if (!Ce) {
            await Wt(ie);
            continue;
          }
          N.value[ie] = te, Ce.value = te, Ce.status = "ready";
        } catch (te) {
          const me = E.value.find((Ce) => Ce.id === ie);
          me && (me.status = "failed", me.error = te instanceof Error ? te.message : "附件读取失败，请重新选择。");
        }
      }
    }
    function D(R) {
      const x = R.target, A = Array.from(x.files || []);
      x.value = "", j(A);
    }
    function Z(R) {
      const x = Array.from(R.clipboardData?.files || []).filter((A) => A.type.startsWith("image/"));
      x.length && (R.preventDefault(), j(x));
    }
    function ae(R) {
      R.dataTransfer?.types.includes("Files") && R.preventDefault();
    }
    function Se(R) {
      const x = Array.from(R.dataTransfer?.files || []);
      x.length && (R.preventDefault(), j(x));
    }
    function wt(R) {
      E.value = E.value.filter((x) => x.id !== R), delete N.value[R], Wt(R).catch(() => {
        P.value = "本地附件未能移除，请检查存储设置。";
      });
    }
    function Ie() {
      const R = E.value.flatMap((A) => A.status === "ready" && A.value ? [A.value] : []), x = new Set(R.map((A) => A.id));
      return E.value = E.value.filter((A) => !x.has(A.id)), R;
    }
    async function At(R) {
      try {
        const x = N.value[R.id] || await An(R.id);
        if (!x) throw new Error("附件已不在本地存储中，请重新添加。");
        M.value = x;
      } catch (x) {
        P.value = x instanceof Error ? x.message : "无法预览附件。";
      }
    }
    const Lt = U(0), $t = () => {
      Lt.value++;
    };
    window.addEventListener("weiheng-media-synced", $t), Me(() => window.removeEventListener("weiheng-media-synced", $t)), be(() => [$.value.flatMap((R) => R.attachments || []).map((R) => R.id).join(","), Lt.value], async () => {
      for (const R of $.value.flatMap((x) => x.attachments || []))
        if (!N.value[R.id])
          try {
            const x = await An(R.id);
            x && (N.value[R.id] = x);
          } catch {
          }
    }, { immediate: !0 });
    function Vt(R) {
      const x = { id: i(), date: R, createdAt: (/* @__PURE__ */ new Date()).toISOString(), messages: [] };
      if (m.value.push(x), m.value.length > 60) {
        const A = m.value.splice(0, m.value.length - 60);
        It(A.flatMap((X) => X.messages));
      }
      return C.value[R] = x.id, x;
    }
    function It(R) {
      for (const x of R.flatMap((A) => A.attachments || []))
        delete N.value[x.id], Wt(x.id).catch(() => {
          B.value = "部分旧附件未能清理，请检查浏览器存储设置。";
        });
    }
    function Pe(R) {
      const x = C.value[R];
      if (x && m.value.some((X) => X.id === x)) return;
      const A = m.value.filter((X) => X.date === R).sort((X, ie) => ie.createdAt.localeCompare(X.createdAt))[0];
      A ? C.value[R] = A.id : Vt(R);
    }
    Pe(p.value), be(p, (R) => {
      if (!We(R) || R > Ee()) {
        p.value = Ee();
        return;
      }
      Pe(R), P.value = "";
    });
    let Et = !1, _t = !1;
    function xt() {
      if (fe.value) {
        _t = !0;
        return;
      }
      _t = !1, Et = !0;
      const R = f();
      m.value = R.threads, C.value = ps(R, C.value, [...h]), g.value = R.memoryEnabled, y.value = R.webSearchEnabled, Pe(p.value), Ye(() => {
        Et = !1;
      });
    }
    window.addEventListener("weiheng-chat-synced", xt), Me(() => window.removeEventListener("weiheng-chat-synced", xt));
    let at;
    function Qe() {
      if (at && clearTimeout(at), at = void 0, !ht())
        try {
          Ve.setItem(hs, JSON.stringify({ threads: m.value, activeByDate: C.value, memoryEnabled: g.value, webSearchEnabled: y.value })), B.value = "";
        } catch {
          B.value = "浏览器未能保存对话记录；请检查本地存储空间或隐私设置。";
        }
    }
    function Bt() {
      Et || (at && clearTimeout(at), at = setTimeout(Qe, 160));
    }
    be([m, C, g, y], Bt, { deep: !0 });
    function mt() {
      Qe();
    }
    typeof window < "u" && (window.addEventListener("pagehide", mt), window.addEventListener("weiheng-chat-flush", mt)), Me(() => {
      Qe(), typeof window < "u" && (window.removeEventListener("pagehide", mt), window.removeEventListener("weiheng-chat-flush", mt));
    });
    let Be;
    function pn() {
      const R = Be;
      R && (Be = void 0, R.controller.abort(), R.assistantMessage.status === "sending" && (R.assistantMessage.status = "failed", R.assistantMessage.error = "这条回复已被新消息打断。你可以继续聊天，也可以重试这条问题。"), Qe());
    }
    function bn(R) {
      const x = new Date(R);
      return Number.isNaN(x.getTime()) ? "新对话" : x.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    }
    function fn(R) {
      const x = new Date(R);
      return Number.isNaN(x.getTime()) ? "" : x.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    }
    function qt() {
      return Te.value.map((R) => ({
        foodId: R.foodId,
        name: R.name,
        grams: R.grams,
        meal: R.meal,
        referenceConfirmed: R.referenceConfirmed,
        source: R.source,
        nutritionSnapshot: R.nutritionSnapshot
      }));
    }
    async function Gt(R, x) {
      const A = R.slice(0, x).filter((Ce) => Ce.status === "complete"), X = [];
      for (const { role: Ce, content: De, attachments: Oe } of A) {
        const Ze = { role: Ce, content: De.slice(0, 1200), attachments: Oe };
        Ce === "user" ? X.at(-1)?.role === "user" ? X[X.length - 1] = Ze : X.push(Ze) : X.at(-1)?.role === "user" && X.push(Ze);
      }
      for (; X[0]?.role !== "user"; ) X.shift();
      const ie = X.slice(-11);
      for (; ie.reduce((Ce, De) => Ce + De.content.length, 0) > 9e3; ) ie.splice(0, 2);
      let te = 0, me = 0;
      for (let Ce = ie.length - 1; Ce >= 0; Ce--) {
        const De = ie[Ce], Oe = [];
        let Ze = !1;
        for (const Jt of De.attachments || []) {
          const lt = N.value[Jt.id] || await An(Jt.id);
          if (!lt) {
            if (Ce === ie.length - 1) throw new Error("找不到这条问题的本地附件，请重新添加后发送。");
            Ze = !0;
            continue;
          }
          if (te + (lt.text?.length || 0) > gs || lt.kind === "image" && me >= Wi) {
            Ze = !0;
            continue;
          }
          te += lt.text?.length || 0, lt.kind === "image" && me++, Oe.push(lt);
        }
        De.attachments = Oe.length ? Oe : void 0, Ze && (De.content = De.content.slice(0, 1100) + `
（这条较早消息的附件未带入本次请求，请勿推测其内容。）`);
      }
      return ie;
    }
    async function Ut(R, x, A = []) {
      if (qe("chat")) return !1;
      const X = R.trim() || (A.length ? "请帮我分析这些附件。" : "");
      if (!X || X.length > 1200) return !1;
      pn(), Pe(p.value);
      const ie = I.value;
      if (!ie) return !1;
      let te, me, Ce = y.value;
      if (x) {
        me = ie.messages.findIndex((Ke) => Ke.id === x && Ke.role === "assistant");
        const He = ie.messages[me - 1];
        if (me < 1 || He?.role !== "user")
          return P.value = "找不到这条问题对应的对话，请开始新对话后重试。", !1;
        Ce = He.webSearch !== !1, te = ie.messages[me], te.status = "sending", te.error = void 0, te.content = "", te.webSearchWarning = void 0, te.webSources = void 0, te.localSources = void 0, te.webSearchStatus = Ce ? "正在联网搜索…" : "正在回复…";
      } else {
        for (const He of A)
          He.kind === "image" && za("chat-image", He).catch(() => {
          });
        ie.messages.push({ id: i(), role: "user", content: X, attachments: A.length ? A.map(pe) : void 0, webSearch: Ce, status: "complete", createdAt: (/* @__PURE__ */ new Date()).toISOString() }), te = Fi(ie.messages, i(), (/* @__PURE__ */ new Date()).toISOString()), te.webSearchStatus = Ce ? "正在联网搜索…" : "正在回复…", ie.messages.length > 120 && It(ie.messages.splice(0, ie.messages.length - 120)), me = ie.messages.length - 1;
      }
      ee(), Qe(), P.value = "";
      const De = new AbortController(), Oe = { controller: De, assistantMessage: te };
      Be = Oe;
      const Ze = p.value, Jt = qt(), lt = se.value, ua = qi(n.profile), da = Bi(m.value, ie.id, g.value);
      try {
        const He = await Gt(ie.messages, me);
        if (Be !== Oe) return !1;
        if (He.at(-1)?.role !== "user") throw new Error("对话状态不完整，请点击重试或开始新对话。");
        const Ke = await Bs("chat", {
          date: Ze,
          messages: He,
          entries: Jt,
          targets: lt,
          profile: ua,
          memory: da,
          webSearch: Ce
        }, (Le) => {
          Be === Oe && (Le.type === "status" ? te.webSearchStatus = Le.message : Le.type === "delta" ? te.content += Le.text : Le.type === "done" && (typeof Le.content == "string" && (te.content = Le.content), te.model = Le.model, te.context = Le.contextSummary, te.createdAt = Le.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), te.webSources = u(Le.webSources), te.localSources = c(Le.localSources), te.webSearchWarning = Le.webSearchWarning, te.webSearchStatus = ""));
        }, De.signal);
        if (Be !== Oe) return !1;
        if (!te.content.trim() || typeof Ke.model != "string")
          throw new Error("AI 返回的数据格式不正确，请重试。");
        return te.model = Ke.model, te.context = Ke.contextSummary, te.createdAt = Ke.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), te.webSources = u(Ke.webSources), te.localSources = c(Ke.localSources), te.webSearchWarning = Ke.webSearchWarning, te.webSearchStatus = "", te.status = "complete", Qe(), ja(), !0;
      } catch (He) {
        return Be !== Oe || (te.status = "failed", te.error = He instanceof Error ? He.message : "AI 暂时无法回复，请重试。", te.webSearchStatus = "", Qe()), !1;
      } finally {
        Be === Oe && (Be = void 0), _t && !fe.value && xt();
      }
    }
    const pt = U(""), Ct = U(""), K = U("");
    function L() {
      !n.active || Fe.value || !_.value.trim() || (Ct.value = "", K.value = _.value, pt.value = _.value, r("propose-voice-record", { transcript: _.value, date: p.value, actor: ke(), onSaved: ne, onClose: () => {
        pt.value = "";
      } }));
    }
    function ne() {
      _.value === K.value && (_.value = Ct.value), pt.value = "", xe.value.message = "语音食物已保存，可在饮食记录中查看。", P.value = "已确认写入饮食日记。";
    }
    const xe = U({ phase: "idle", interim: "", message: "", error: !1 }), Fe = Y(() => xe.value.phase !== "idle"), ot = _i({ host: window, onState: (R) => {
      xe.value = R;
    }, onTranscript: (R) => {
      if (!n.active) return;
      const x = Ci(_.value, R);
      _.value = x.text, x.truncated && (ot.cancel(), P.value = "输入已达到 1200 字上限，请编辑后发送。");
    } });
    function aa() {
      n.active && fetch("/api/speech/status", { credentials: "same-origin" }).catch(() => {
      });
    }
    be(() => n.active, aa, { immediate: !0 });
    function oa() {
      Fe.value ? ot.stop() : (cs(), ot.start());
    }
    function ts() {
      document.hidden && ot.cancel();
    }
    be([() => n.active, () => I.value?.id, p, ke], () => {
      ot.cancel(), pt.value = "", r("cancel-voice-record"), cs();
    }), Ge(() => {
      document.addEventListener("visibilitychange", ts), window.addEventListener("pagehide", ot.cancel);
    }), Me(() => {
      ot.dispose(), document.removeEventListener("visibilitychange", ts), window.removeEventListener("pagehide", ot.cancel);
    });
    function ns() {
      if (Fe.value || qe("chat")) return;
      const R = _.value.trim();
      if (!R && !q.value || R.length > 1200) return;
      const x = Ie();
      _.value = "", Ut(R, void 0, x);
    }
    function ss(R) {
      _.value = R, Ye(() => document.getElementById("vb-diet-chat-input")?.focus());
    }
    function la(R) {
      R.key === "Enter" && !R.shiftKey && !R.isComposing && (R.preventDefault(), ns());
    }
    function as(R) {
      const x = $.value.findIndex((X) => X.id === R), A = $.value[x - 1];
      x > 0 && A?.role === "user" && Ut(A.content, R);
    }
    function ia() {
      H++, h.add(Vt(p.value).id);
      for (const R of E.value) wt(R.id);
      P.value = "";
    }
    function ra() {
      ue.value = !1;
      const R = m.value.flatMap((x) => x.messages.flatMap((A) => A.attachments || []));
      for (const x of R)
        delete N.value[x.id], Wt(x.id).catch(() => {
          B.value = "部分本地附件未能清除，请检查浏览器存储设置。";
        });
      Ua(), m.value = [], C.value = {}, B.value = "", Pe(p.value), P.value = "当前空间的聊天记录已清除。";
    }
    return (R, x) => (a(), o("section", {
      ref_key: "chatRoot",
      ref: ye,
      class: "vb-chat-page vb-simple-chat",
      "aria-label": "维衡 AI 助手对话"
    }, [
      e("header", {
        ref_key: "chatHeader",
        ref: _e,
        class: "vb-simple-header"
      }, [
        x[19] || (x[19] = e("div", { class: "vb-simple-title" }, [
          e("h1", null, "维衡 AI 助手"),
          e("p", null, "聊聊想法；开启记忆后，也能延续之前的对话。")
        ], -1)),
        e("div", ar, [
          e("label", or, [
            F(J, {
              name: "calendar",
              size: 16
            }),
            x[13] || (x[13] = e("span", { class: "vb-sr-only" }, "选择饮食日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": x[0] || (x[0] = (A) => p.value = A),
              type: "date",
              max: b(Ee)(),
              disabled: fe.value,
              "aria-label": "选择饮食日期"
            }, null, 8, lr), [
              [he, p.value]
            ])
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-new",
            onClick: ia
          }, [
            F(J, {
              name: "plus",
              size: 16
            }),
            x[14] || (x[14] = T("新对话", -1))
          ]),
          e("details", ir, [
            e("summary", rr, [
              x[15] || (x[15] = T("更多", -1)),
              F(J, {
                name: "chevron",
                size: 14
              })
            ]),
            e("div", ur, [
              le.value.length ? (a(), o("label", dr, [
                x[16] || (x[16] = T(" 历史对话 ", -1)),
                e("select", {
                  value: I.value?.id,
                  disabled: fe.value,
                  "aria-label": "切换历史对话",
                  onChange: re
                }, [
                  $.value.length ? w("", !0) : (a(), o("option", {
                    key: 0,
                    value: I.value?.id
                  }, "当前新对话", 8, vr)),
                  (a(!0), o(V, null, W(le.value, (A) => (a(), o("option", {
                    key: A.id,
                    value: A.id
                  }, l(A.date) + " · " + l(bn(A.createdAt)) + " · " + l(A.messages.length) + " 条消息", 9, mr))), 128))
                ], 40, cr)
              ])) : w("", !0),
              e("label", pr, [
                oe(e("input", {
                  "onUpdate:modelValue": x[1] || (x[1] = (A) => g.value = A),
                  type: "checkbox"
                }, null, 512), [
                  [gt, g.value]
                ]),
                x[17] || (x[17] = e("span", null, [
                  e("strong", null, "跨对话记忆"),
                  e("small", null, "开启后，新对话会参考近期完整文字交流（不含附件），并随提问发送给 AI。")
                ], -1))
              ]),
              x[18] || (x[18] = e("p", null, "游客对话保存在当前浏览器，登录后文字对话按账号同步。测试账号为多人共用，其他使用者也能看到该账号的聊天；个人聊天请使用自己的账号。", -1)),
              e("button", {
                type: "button",
                disabled: fe.value,
                onClick: x[2] || (x[2] = (A) => ue.value = !0)
              }, "清除本地记录", 8, br)
            ])
          ])
        ])
      ], 512),
      e("div", {
        ref_key: "conversation",
        ref: Ne,
        class: $e(["vb-simple-scroll", { "is-empty": !$.value.length }]),
        onScrollPassive: x[3] || (x[3] = //@ts-ignore
        (...A) => b(z) && b(z)(...A)),
        onLoadCapture: x[4] || (x[4] = //@ts-ignore
        (...A) => b(O) && b(O)(...A)),
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text"
      }, [
        $.value.length ? (a(), o("div", {
          key: 1,
          ref_key: "conversationContent",
          ref: ve,
          class: "vb-simple-thread"
        }, [
          (a(!0), o(V, null, W($.value, (A) => (a(), o("article", {
            key: A.id,
            class: $e(["vb-simple-message", [`is-${A.role}`, `is-${A.status}`]])
          }, [
            A.role === "assistant" ? (a(), o("span", yr, [
              F(J, {
                name: "sparkles",
                size: 18
              })
            ])) : w("", !0),
            e("div", kr, [
              A.attachments?.length ? (a(), o("div", wr, [
                (a(!0), o(V, null, W(A.attachments, (X) => (a(), o("button", {
                  key: X.id,
                  type: "button",
                  class: "vb-chat-file",
                  "aria-label": "查看附件：" + X.name,
                  onClick: (ie) => At(X)
                }, [
                  X.kind === "image" && N.value[X.id]?.dataUrl ? (a(), o("img", {
                    key: 0,
                    src: N.value[X.id].dataUrl,
                    alt: X.name
                  }, null, 8, _r)) : (a(), ce(J, {
                    key: 1,
                    name: X.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, l(X.name), 1),
                    e("small", null, l(X.kind === "image" ? "照片" : "文件文字") + " · " + l(G(X.size)), 1)
                  ])
                ], 8, $r))), 128))
              ])) : w("", !0),
              A.status === "sending" && !A.content ? (a(), o("div", Cr, [
                x[22] || (x[22] = e("span", { class: "vb-loading-ring" }, null, -1)),
                e("span", null, l(A.webSearchStatus || "正在回复…"), 1)
              ])) : A.status === "sending" ? (a(), o("div", Sr, [
                F(b(nn), {
                  content: A.content
                }, null, 8, ["content"]),
                x[23] || (x[23] = e("span", {
                  class: "vb-chat-stream-cursor",
                  "aria-label": "正在生成"
                }, "▍", -1))
              ])) : A.status === "failed" ? (a(), o(V, { key: 3 }, [
                A.content ? (a(), ce(b(nn), {
                  key: 0,
                  class: "vb-simple-text",
                  content: A.content
                }, null, 8, ["content"])) : w("", !0),
                e("p", Ar, l(A.error || "AI 回复失败。"), 1),
                e("button", {
                  class: "vb-text-button vb-simple-retry",
                  type: "button",
                  disabled: b(qe)("chat"),
                  onClick: (X) => as(A.id)
                }, [
                  F(J, {
                    name: "activity",
                    size: 14
                  }),
                  x[24] || (x[24] = T("重试这条问题", -1))
                ], 8, Ir)
              ], 64)) : A.role !== "assistant" ? (a(), o("p", Er, l(A.content), 1)) : b(Tn)(ge(A.id)) ? w("", !0) : (a(), ce(b(nn), {
                key: 5,
                class: "vb-simple-text",
                content: A.content
              }, null, 8, ["content"])),
              A.role === "assistant" && A.status === "complete" && A.content.trim() && b(Tn)(ge(A.id)) ? (a(), ce(Pi, {
                key: 6,
                content: A.content,
                question: ge(A.id),
                auto: $.value.at(-1)?.id === A.id,
                onRetry: (X) => as(A.id)
              }, null, 8, ["content", "question", "auto", "onRetry"])) : w("", !0),
              A.status === "sending" && A.content && A.webSearchStatus ? (a(), o("small", xr, l(A.webSearchStatus), 1)) : w("", !0),
              A.role === "assistant" && A.status === "complete" && A.webSearchWarning ? (a(), o("p", Ur, l(A.webSearchWarning), 1)) : w("", !0),
              A.role === "assistant" && A.status === "complete" && A.localSources?.length ? (a(), o("details", jr, [
                e("summary", null, "本地参考依据 · " + l(A.localSources.length), 1),
                e("ol", null, [
                  (a(!0), o(V, null, W(A.localSources, (X, ie) => (a(), o("li", {
                    key: X.id
                  }, [
                    e("a", {
                      href: X.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + l(ie + 1) + "]", 1),
                      T(" " + l(X.sourceTitle || X.title), 1)
                    ], 8, Dr),
                    e("small", null, l(X.version) + " · " + l(X.kind) + " · " + l(X.title) + "：" + l(X.summary), 1)
                  ]))), 128))
                ])
              ])) : w("", !0),
              A.role === "assistant" && A.status === "complete" && A.webSources?.length ? (a(), o("details", Rr, [
                e("summary", null, "联网来源 · " + l(A.webSources.length), 1),
                e("ol", null, [
                  (a(!0), o(V, null, W(A.webSources, (X, ie) => (a(), o("li", {
                    key: X.url
                  }, [
                    e("a", {
                      href: X.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + l(ie + 1) + "]", 1),
                      T(" " + l(X.title), 1)
                    ], 8, Nr),
                    X.siteName || X.date ? (a(), o("small", Tr, l([X.siteName, X.date].filter(Boolean).join(" · ")), 1)) : w("", !0)
                  ]))), 128))
                ])
              ])) : w("", !0),
              A.role === "assistant" && A.status === "complete" && A.content.trim() ? (a(), ce(Ks, {
                key: 11,
                text: A.content,
                active: t.active
              }, null, 8, ["text", "active"])) : w("", !0),
              A.status === "complete" ? (a(), o("small", Pr, [
                T(l(fn(A.createdAt)), 1),
                A.role === "assistant" ? (a(), o(V, { key: 0 }, [
                  T(" · " + l(b(kt)(A.model)), 1)
                ], 64)) : w("", !0)
              ])) : w("", !0)
            ])
          ], 2))), 128))
        ], 512)) : (a(), o("div", {
          key: 0,
          ref_key: "conversationContent",
          ref: ve,
          class: "vb-simple-welcome"
        }, [
          x[20] || (x[20] = e("h2", null, "今天想聊些什么？", -1)),
          x[21] || (x[21] = e("p", null, "从一个问题开始，或试试下面的提问。", -1)),
          e("div", fr, [
            (a(), o(V, null, W(d, (A) => e("button", {
              key: A,
              type: "button",
              onClick: (X) => ss(A)
            }, [
              e("span", null, l(A), 1),
              F(J, {
                name: "arrow",
                size: 16
              })
            ], 8, gr)), 64))
          ]),
          e("small", hr, "饮食参考日期：" + l(p.value), 1)
        ], 512))
      ], 34),
      e("footer", {
        ref_key: "chatComposer",
        ref: Q,
        class: "vb-simple-composer"
      }, [
        b(S) ? (a(), o("button", {
          key: 0,
          type: "button",
          class: "vb-chat-jump-bottom",
          "aria-label": "回到最新消息",
          title: "一键到底",
          onClick: x[5] || (x[5] = //@ts-ignore
          (...A) => b(ee) && b(ee)(...A))
        }, [
          F(J, {
            name: "arrow",
            size: 20
          })
        ])) : w("", !0),
        e("div", Or, [
          $.value.length ? (a(), o("div", Mr, [
            e("details", zr, [
              e("summary", null, [
                x[25] || (x[25] = T("快捷提问", -1)),
                F(J, {
                  name: "chevron",
                  size: 12
                })
              ]),
              e("div", Fr, [
                (a(), o(V, null, W(d, (A) => e("button", {
                  key: A,
                  type: "button",
                  onClick: (X) => ss(A)
                }, [
                  T(l(A), 1),
                  F(J, {
                    name: "arrow",
                    size: 14
                  })
                ], 8, Lr)), 64))
              ])
            ]),
            fe.value ? (a(), o("span", Vr, "正在回复，发送新消息可打断")) : w("", !0)
          ])) : w("", !0),
          e("div", {
            class: "vb-simple-editor",
            onDragover: ae,
            onDrop: Se
          }, [
            e("input", {
              ref_key: "fileInput",
              ref: k,
              class: "vb-chat-file-input",
              type: "file",
              multiple: "",
              accept: b(Ki),
              "aria-label": "选择照片或文件",
              onChange: D
            }, null, 40, Br),
            E.value.length ? (a(), o("div", qr, [
              (a(!0), o(V, null, W(E.value, (A) => (a(), o("div", {
                key: A.id,
                class: $e(["vb-chat-file", { "is-failed": A.status === "failed" }])
              }, [
                e("button", {
                  type: "button",
                  class: "vb-chat-file-preview",
                  disabled: A.status !== "ready",
                  "aria-label": "预览附件：" + A.name,
                  onClick: (X) => At(A)
                }, [
                  A.value?.dataUrl ? (a(), o("img", {
                    key: 0,
                    src: A.value.dataUrl,
                    alt: A.name
                  }, null, 8, Jr)) : (a(), ce(J, {
                    key: 1,
                    name: A.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, l(A.name), 1),
                    A.status === "reading" ? (a(), o("small", Hr, "正在读取…")) : A.status === "failed" ? (a(), o("small", Wr, l(A.error), 1)) : (a(), o("small", Kr, l(G(A.size)) + " · 待发送", 1))
                  ])
                ], 8, Gr),
                e("button", {
                  type: "button",
                  class: "vb-chat-file-remove",
                  "aria-label": "移除附件：" + A.name,
                  onClick: (X) => wt(A.id)
                }, [
                  F(J, {
                    name: "close",
                    size: 13
                  })
                ], 8, Yr)
              ], 2))), 128))
            ])) : w("", !0),
            x[30] || (x[30] = e("label", {
              class: "vb-sr-only",
              for: "vb-diet-chat-input"
            }, "输入你想聊的内容", -1)),
            oe(e("textarea", {
              id: "vb-diet-chat-input",
              "onUpdate:modelValue": x[6] || (x[6] = (A) => _.value = A),
              rows: "2",
              maxlength: "1200",
              placeholder: "问一个问题，或添加照片、文件…",
              onKeydown: la,
              onPaste: Z
            }, null, 544), [
              [he, _.value]
            ]),
            e("div", Xr, [
              e("div", Qr, [
                e("button", {
                  type: "button",
                  class: "vb-chat-attach-button",
                  "aria-label": "添加照片或文件",
                  title: "添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB",
                  onClick: x[7] || (x[7] = (A) => k.value?.click())
                }, [
                  F(J, {
                    name: "paperclip",
                    size: 18
                  }),
                  x[26] || (x[26] = e("span", null, "附件", -1))
                ]),
                e("label", Zr, [
                  oe(e("input", {
                    "onUpdate:modelValue": x[8] || (x[8] = (A) => y.value = A),
                    type: "checkbox",
                    "aria-label": "联网搜索"
                  }, null, 512), [
                    [gt, y.value]
                  ]),
                  x[27] || (x[27] = e("span", null, "联网搜索", -1))
                ]),
                F(Xn, { kind: "chat" }),
                x[28] || (x[28] = e("span", null, "Enter 发送 · Shift+Enter 换行", -1))
              ]),
              e("div", eu, [
                _.value.trim() ? (a(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-chat-voice-button vb-voice-record-open",
                  "aria-label": "识别食物",
                  disabled: Fe.value,
                  title: "从输入框文字识别食物，核对后再写入日记",
                  onClick: L
                }, [
                  F(J, {
                    name: "bowl",
                    size: 18
                  }),
                  x[29] || (x[29] = e("span", null, "识别食物", -1))
                ], 8, tu)) : w("", !0),
                e("button", {
                  type: "button",
                  class: $e(["vb-chat-voice-button", { "is-listening": Fe.value }]),
                  "aria-label": Fe.value ? "停止语音输入" : "语音输入",
                  "aria-pressed": Fe.value,
                  "aria-describedby": "vb-voice-help",
                  disabled: xe.value.phase === "stopping" || !Fe.value && _.value.length >= 1200,
                  title: "云端中英语音识别：支持英文和数字，停止录音后转写，核对并点击发送",
                  onClick: oa
                }, [
                  F(J, {
                    name: Fe.value ? "stop" : "microphone",
                    size: 18
                  }, null, 8, ["name"]),
                  e("span", null, l(Fe.value ? "停止" : "语音"), 1)
                ], 10, nu),
                e("button", {
                  type: "button",
                  class: "vb-button vb-button-primary vb-simple-send",
                  disabled: Fe.value || b(qe)("chat") || !_.value.trim() && !q.value,
                  onClick: x[9] || (x[9] = (A) => ns())
                }, [
                  F(J, {
                    name: "arrow",
                    size: 16
                  }),
                  T(l(fe.value ? "打断并发送" : "发送"), 1)
                ], 8, su)
              ])
            ])
          ], 32),
          x[33] || (x[33] = e("p", {
            id: "vb-voice-help",
            class: "vb-voice-help"
          }, "停止后上传录音至本站服务器识别，不保存录音；文字核对后可点击“识别食物”，确认后才写入日记。", -1)),
          xe.value.message || xe.value.interim ? (a(), o("p", {
            key: 1,
            class: $e(["vb-voice-status", { "is-error": xe.value.error }]),
            role: xe.value.error ? "alert" : "status",
            "aria-live": "polite"
          }, l(xe.value.interim || xe.value.message), 11, au)) : w("", !0),
          b(Re) && b(xa) === "error" ? (a(), o("p", ou, "聊天同步暂时失败，本机记录已保留，将自动重试。")) : w("", !0),
          B.value || P.value ? (a(), o("p", {
            key: 3,
            class: "vb-simple-notice",
            role: B.value ? "alert" : "status"
          }, l(B.value || P.value), 9, lu)) : w("", !0),
          e("div", iu, [
            e("details", ru, [
              e("summary", null, [
                F(J, {
                  name: "lock",
                  size: 12
                }),
                x[31] || (x[31] = T("隐私与使用说明", -1))
              ]),
              x[32] || (x[32] = e("div", { class: "vb-simple-privacy-panel" }, [
                e("p", null, "附件支持 JPG、PNG、WebP、PDF、DOCX 和常见文本文件，每条消息最多 3 个。照片每张最多 8 MB，文件每个最多 10 MB、24,000 字；PDF 最多 40 页，仅提取可读文字，扫描件请改发截图。"),
                e("p", null, "发送前，附件只在当前浏览器读取。点击发送后，压缩照片、提取的文件文字和问题会发送给维衡 AI。登录后，已发送的聊天照片和文字对话按账号同步，聊天文件文字附件留在原浏览器。"),
                e("p", null, "点击发送时，会携带你当前浏览器中最新保存的身体档案（性别、年龄、身高、体重、活动水平），以及所选日期的食物名称、克数、餐次、程序计算的营养汇总与每日目标，供 维衡 AI 回答相关问题。修改档案后，下次提问会使用新数据；未填写的档案不会被猜测或补全。饮食记录中的照片、备注、健康标记和偏好备注不会自动发送。"),
                e("p", null, "开启“联网搜索”后，仅把本条问题文字（最多 128 字）发送给网页搜索接口；身体档案、饮食记录、附件和跨对话记忆不会发送给搜索接口。联网检索由 DeepSeek Search & Fetch 提供，可能产生搜索 API 费用。"),
                e("p", null, "跨对话记忆开启时，发送新问题会额外携带最多最近 50 轮完整的纯文字对话作为背景（不含附件）。为控制请求长度，每条记忆最多保留 220 字。可在“更多”中关闭；多人共用此浏览器时建议关闭。当前问题和最新身体档案优先于旧对话。"),
                e("p", null, "饮食相关回复仅供一般参考；引用营养数据时会区分程序计算值与未知项，不把缺失数据当作 0。")
              ], -1))
            ]),
            e("span", null, l(_.value.length ? `${_.value.length}/1200` : "AI 内容仅供参考"), 1)
          ])
        ])
      ], 512),
      ue.value ? (a(), ce(st, {
        key: 0,
        title: "确认清空 AI 对话？",
        onClose: x[11] || (x[11] = (A) => ue.value = !1)
      }, {
        default: tt(() => [
          x[34] || (x[34] = e("p", null, "将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。", -1)),
          e("div", uu, [
            e("button", {
              class: "vb-button vb-button-quiet",
              onClick: x[10] || (x[10] = (A) => ue.value = !1)
            }, "取消"),
            e("button", {
              class: "vb-button vb-button-primary",
              onClick: ra
            }, "确认清空")
          ])
        ]),
        _: 1
      })) : w("", !0),
      M.value ? (a(), ce(st, {
        key: 1,
        title: M.value.name,
        wide: "",
        onClose: x[12] || (x[12] = (A) => M.value = null)
      }, {
        default: tt(() => [
          M.value.kind === "image" ? (a(), o("img", {
            key: 0,
            class: "vb-chat-image-preview",
            src: M.value.dataUrl,
            alt: M.value.name
          }, null, 8, du)) : (a(), o("pre", cu, l(M.value.text), 1)),
          e("p", vu, l(M.value.kind === "image" ? "照片将压缩后发送。" : "这里只展示提取的文件文字。"), 1)
        ]),
        _: 1
      }, 8, ["title"])) : w("", !0)
    ], 512));
  }
}), pu = /* @__PURE__ */ Je(mu, [["__scopeId", "data-v-7979e8f0"]]), bu = {
  key: 0,
  class: "vb-page-title"
}, fu = {
  key: 1,
  class: "vb-date-tabs",
  "aria-label": "选择评估日期"
}, gu = ["aria-pressed", "onClick"], hu = { class: "vb-glass vb-review-hero" }, yu = { class: "vb-icon-badge vb-large-badge" }, ku = { class: "vb-small-label" }, wu = { class: "vb-coverage-score" }, $u = { class: "vb-assessment-grid" }, _u = { class: "vb-glass vb-coverage-card" }, Cu = { class: "vb-section-heading" }, Su = { class: "vb-coverage-list" }, Au = { class: "vb-food-category-icon" }, Iu = { class: "vb-coverage-name" }, Eu = { key: 0 }, xu = {
  class: "vb-coverage-track",
  "aria-hidden": "true"
}, Uu = { class: "vb-inline-note" }, ju = { class: "vb-glass vb-suggestion-card" }, Du = ["checked", "onChange"], Ru = {
  key: 3,
  class: "vb-glass vb-empty-review"
}, Nu = { class: "vb-empty-icon" }, Tu = { class: "vb-glass vb-supplement-card" }, Pu = { class: "vb-icon-badge" }, Ou = {
  __name: "AssessmentPage",
  props: /* @__PURE__ */ os({ records: Array, habits: Object, flags: Array, embedded: Boolean }, {
    date: { type: String },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ os(["navigate", "toggle-habit"], ["update:date"]),
  setup(t) {
    const s = t, n = ca(t, "date"), r = U(s.records[0]?.date || ""), d = Y({
      get: () => n.value ?? r.value,
      set: (g) => {
        n.value === void 0 ? r.value = g : n.value = g;
      }
    });
    be(() => s.records, (g) => {
      g.some((y) => y.date === r.value) || (r.value = g[0]?.date || "");
    });
    const i = Y(() => s.records.find((g) => g.date === d.value)), u = (g) => Number(i.value?.foods?.[g]) || 0, c = Y(() => hn.filter((g) => u(g.key) <= 0)), f = Y(() => hn.length - c.value.length), v = Y(() => Math.max(1, ...Un.map((g) => u(g.key)))), m = {
      vegetables: ["下一餐，多一种蔬菜", "按季节与口味，换一种颜色或种类。"],
      fruit: ["给日常留一份水果", "方便的时候，选择一种完整水果。"],
      staples: ["把主食也记下来", "完整记录，才能更清楚地回顾一天。"],
      wholegrains: ["让主食多一点变化", "试着用全谷物或杂豆替换部分精制主食。"],
      dairy: ["补充适合自己的奶类选择", "可选择奶类，或核对强化配方的替代品。"],
      protein: ["正餐配一种蛋白质食物", "肉、蛋、奶或豆制品可以按偏好轮换。"],
      fish: ["在后续餐次换一种搭配", "条件允许时，将鱼或水产加入食物轮换。"]
    }, C = Y(() => (c.value.length ? c.value.slice(0, 3) : [{ key: "variety" }, { key: "record" }]).map((g) => ({ key: g.key, title: m[g.key]?.[0] || (g.key === "variety" ? "继续保持食物多样性" : "记下今天的新搭配"), detail: m[g.key]?.[1] || "按自己的作息与口味，维持可持续的小习惯。" }))), h = (g) => (s.habits[d.value] || []).includes(g);
    return (g, y) => (a(), o(V, null, [
      t.embedded ? w("", !0) : (a(), o("div", bu, [
        y[4] || (y[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "从记录中，了解自己的日常"),
          e("h1", null, "AI 营养评估"),
          e("p", null, "看见食物搭配，找到下一餐可以尝试的小调整。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: y[0] || (y[0] = (p) => g.$emit("navigate", "diary"))
        }, [
          F(J, {
            name: "plus",
            size: 17
          }),
          y[3] || (y[3] = T("添加饮食记录", -1))
        ])
      ])),
      t.records.length > 1 ? (a(), o("div", fu, [
        (a(!0), o(V, null, W(t.records.slice(0, 7), (p) => (a(), o("button", {
          key: p.date,
          class: $e({ selected: d.value === p.date }),
          "aria-pressed": d.value === p.date,
          onClick: (_) => d.value = p.date
        }, l(p.date), 11, gu))), 128))
      ])) : w("", !0),
      i.value ? (a(), o(V, { key: 2 }, [
        e("section", hu, [
          e("span", yu, [
            F(J, {
              name: "leaf",
              size: 25
            })
          ]),
          e("div", null, [
            e("span", ku, l(i.value.date) + " · 饮食回顾", 1),
            e("h2", null, l(c.value.length ? "这些类别，这次还没有记到" : "这次记录覆盖了多类食物"), 1),
            e("p", null, l(c.value.length ? c.value.map((p) => p.name).join("、") : "保持多样性，也继续留意食物的份量与搭配。"), 1)
          ]),
          e("div", wu, [
            e("strong", null, [
              T(l(f.value), 1),
              e("small", null, " / " + l(b(hn).length), 1)
            ]),
            y[5] || (y[5] = e("span", null, "主要类别已记录", -1))
          ])
        ]),
        e("div", $u, [
          e("section", _u, [
            e("div", Cu, [
              y[6] || (y[6] = e("div", null, [
                e("h2", null, "食物类别覆盖"),
                e("p", null, "按这一日保存的食用克数汇总")
              ], -1)),
              F(J, { name: "chart" })
            ]),
            e("div", Su, [
              (a(!0), o(V, null, W(b(Un), (p) => (a(), o("div", {
                key: p.key,
                class: "vb-coverage-row"
              }, [
                e("span", Au, [
                  F(J, {
                    name: b(Ns)[p.key],
                    size: 17
                  }, null, 8, ["name"])
                ]),
                e("span", Iu, [
                  T(l(p.name), 1),
                  p.key === "snacks" ? (a(), o("small", Eu, "可选记录")) : w("", !0)
                ]),
                e("span", xu, [
                  e("i", {
                    style: Is({ width: u(p.key) / v.value * 100 + "%" })
                  }, null, 4)
                ]),
                e("span", {
                  class: $e(["vb-coverage-value", { "is-missing": !u(p.key) }])
                }, l(u(p.key) ? `${Math.round(u(p.key) * 10) / 10} g` : "未记录"), 3)
              ]))), 128))
            ]),
            e("p", Uu, [
              F(J, {
                name: "info",
                size: 15
              }),
              y[7] || (y[7] = T("未记录不等于没吃，也不能据此判断营养缺乏。", -1))
            ])
          ]),
          e("section", ju, [
            y[8] || (y[8] = e("div", { class: "vb-section-heading" }, [
              e("div", null, [
                e("h2", null, "下一餐，做一点小调整"),
                e("p", null, "选一件适合自己的事就好")
              ]),
              e("span", { class: "vb-pill" }, "可选建议")
            ], -1)),
            (a(!0), o(V, null, W(C.value, (p) => (a(), o("label", {
              key: p.key,
              class: $e(["vb-check-row", { done: h(p.key) }])
            }, [
              e("input", {
                type: "checkbox",
                checked: h(p.key),
                onChange: (_) => g.$emit("toggle-habit", d.value, p.key)
              }, null, 40, Du),
              e("span", null, [
                e("strong", null, l(p.title), 1),
                e("small", null, l(p.detail), 1)
              ])
            ], 2))), 128)),
            y[9] || (y[9] = e("p", { class: "vb-section-note" }, "勾选仅记录行动，不会改变上面的食物统计。", -1))
          ])
        ])
      ], 64)) : (a(), o("section", Ru, [
        e("span", Nu, [
          F(J, {
            name: "bowl",
            size: 36
          })
        ]),
        e("h2", null, l(d.value ? "所选日期还没有饮食记录" : "先从记录一天饮食开始"), 1),
        y[11] || (y[11] = e("p", null, "保存这一天的饮食后，可以在这里回顾食物类别和搭配。", -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: y[1] || (y[1] = (p) => g.$emit("navigate", "diary"))
        }, [
          y[10] || (y[10] = T("去记录饮食", -1)),
          F(J, {
            name: "arrow",
            size: 17
          })
        ])
      ])),
      e("section", Tu, [
        e("span", Pu, [
          F(J, {
            name: "shield",
            size: 23
          })
        ]),
        e("div", null, [
          y[12] || (y[12] = e("span", { class: "vb-small-label" }, "补充剂安全提示", -1)),
          e("h2", null, l(t.flags.length ? "你标记了需要谨慎核对的情况" : "先看饮食，再考虑补充剂"), 1),
          e("p", null, l(t.flags.length ? "用药、特殊生理阶段或健康状况可能影响适用性，请让医生或药师核对。" : "饮食记录不能判断身体是否缺乏营养素，也不会自动生成补充剂剂量。"), 1)
        ]),
        e("button", {
          class: "vb-text-button",
          onClick: y[2] || (y[2] = (p) => g.$emit("navigate", "about"))
        }, [
          y[13] || (y[13] = T("查看注意事项", -1)),
          F(J, {
            name: "arrow",
            size: 17
          })
        ])
      ])
    ], 64));
  }
}, Mu = {
  key: 0,
  class: "vb-page-title"
}, zu = { class: "vb-date-input" }, Fu = { class: "vb-data-note vb-report-privacy" }, Lu = {
  key: 1,
  class: "vb-report-filter"
}, Vu = {
  key: 2,
  class: "vb-report-list"
}, Bu = { class: "vb-report-card-top" }, qu = { class: "vb-icon-badge" }, Gu = {
  key: 0,
  class: "vb-feature-error"
}, Ju = {
  key: 1,
  class: "vb-inline-warning"
}, Hu = { class: "vb-report-card-actions" }, Wu = ["onClick"], Ku = ["disabled", "onClick"], Yu = {
  key: 3,
  class: "vb-glass vb-report-empty"
}, Xu = { class: "vb-icon-badge" }, Qu = /* @__PURE__ */ vt({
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
    const n = t, r = s, d = U(""), i = Y(() => n.selectedDate ?? d.value), { isStale: u } = Wn(), c = Y(() => n.reports.filter((C) => !i.value || C.date === i.value)), f = Y(() => n.records.find((C) => !i.value || C.date === i.value));
    function v(C) {
      return n.records.find((h) => h.date === C.date);
    }
    function m(C) {
      return C.status === "complete" && u(C, v(C), n.profile) ? "需更新" : {
        pending: "正在分析",
        complete: "已完成",
        failed: "分析失败",
        interrupted: "已中断"
      }[C.status];
    }
    return (C, h) => (a(), o(V, null, [
      t.embedded ? w("", !0) : (a(), o("div", Mu, [
        h[4] || (h[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "让每一次记录都有回顾"),
          e("h1", null, "AI 营养报告"),
          e("p", null, "按日期查看饮食分析，记录改变后可随时更新。")
        ], -1)),
        e("label", zu, [
          F(J, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": h[0] || (h[0] = (g) => d.value = g),
            type: "date",
            "aria-label": "按饮食日期筛选报告"
          }, null, 512), [
            [he, d.value]
          ])
        ])
      ])),
      e("p", Fu, l(b(Rs)) + "生成分析时，已确认的食物、克数与基础营养档案会经网站服务端发送给维衡 AI；照片和备注不随每日分析发送。", 1),
      !t.embedded && i.value ? (a(), o("div", Lu, [
        e("span", null, l(c.value.length) + " 份报告", 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: h[1] || (h[1] = (g) => d.value = "")
        }, "清除日期筛选")
      ])) : w("", !0),
      c.value.length ? (a(), o("div", Vu, [
        (a(!0), o(V, null, W(c.value, (g) => (a(), o("article", {
          key: g.id,
          class: "vb-glass vb-report-card"
        }, [
          e("div", Bu, [
            e("span", qu, [
              F(J, { name: "report" })
            ]),
            e("div", null, [
              e("h2", null, l(g.date), 1),
              e("small", null, "发起时间 · " + l(new Date(g.requestedAt).toLocaleString("zh-CN", { hour12: !1 })), 1)
            ]),
            e("span", {
              class: $e(["vb-pill", { "needs-update": m(g) === "需更新" }])
            }, l(m(g)), 3)
          ]),
          e("p", null, l(g.result?.summary || g.error || "AI 正在根据记录生成分析，可以稍后回来查看。"), 1),
          v(g) ? m(g) === "需更新" ? (a(), o("small", Ju, "记录或个人目标已变化，此报告使用的是旧版本。")) : w("", !0) : (a(), o("small", Gu, "对应记录已删除，保留报告快照。")),
          e("div", Hu, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (y) => r("open", g.date, g.id)
            }, [
              h[5] || (h[5] = T("打开报告", -1)),
              F(J, {
                name: "arrow",
                size: 15
              })
            ], 8, Wu),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: g.status === "pending" || !v(g),
              onClick: (y) => r("retry", g.date)
            }, l(["failed", "interrupted"].includes(g.status) ? "重试分析" : "重新分析"), 9, Ku)
          ])
        ]))), 128))
      ])) : (a(), o("section", Yu, [
        e("span", Xu, [
          F(J, {
            name: "report",
            size: 25
          })
        ]),
        f.value ? (a(), o(V, { key: 0 }, [
          h[7] || (h[7] = e("h2", null, "有饮食记录，尚无 AI 报告", -1)),
          e("p", null, l(f.value.date) + " 的饮食已经保存，可以手动生成分析。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: h[2] || (h[2] = (g) => r("open", f.value.date, ""))
          }, [
            h[6] || (h[6] = T("前往生成报告", -1)),
            F(J, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64)) : (a(), o(V, { key: 1 }, [
          e("h2", null, l(i.value ? "所选日期还没有饮食记录" : "从记录第一餐开始"), 1),
          h[9] || (h[9] = e("p", null, "先保存饮食记录，再按需生成 AI 分析。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: h[3] || (h[3] = (g) => i.value ? r("record", i.value) : r("navigate", "diary"))
          }, [
            h[8] || (h[8] = T("去记录饮食", -1)),
            F(J, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64))
      ]))
    ], 64));
  }
}), Zu = { class: "vb-page-title" }, ed = {
  class: "vb-assessment-block",
  "aria-labelledby": "diet-assessment-heading"
}, td = { class: "vb-section-heading vb-integrated-heading" }, nd = { class: "vb-subtle-label" }, sd = {
  class: "vb-assessment-block vb-assessment-reports",
  "aria-labelledby": "ai-report-heading"
}, ad = { class: "vb-section-heading vb-integrated-heading" }, od = { class: "vb-subtle-label" }, ld = /* @__PURE__ */ vt({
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
    const n = s, r = U(Ee());
    function d(i, u) {
      n("openReport", i, u);
    }
    return (i, u) => (a(), o(V, null, [
      e("div", Zu, [
        u[10] || (u[10] = e("div", null, [
          e("h1", null, "营养摄入分析"),
          e("p", null, "摄入汇总、饮食结构和 AI 报告使用下方所选的同一饮食日期。未记录不计为 0。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: u[0] || (u[0] = (c) => n("recordDate", r.value))
        }, [
          F(J, {
            name: "plus",
            size: 17
          }),
          u[9] || (u[9] = T("添加饮食记录 ", -1))
        ])
      ]),
      F(Pa, {
        date: r.value,
        "onUpdate:date": u[1] || (u[1] = (c) => r.value = c),
        records: t.records,
        reports: t.reports,
        profile: t.profile || void 0,
        onNavigate: u[2] || (u[2] = (c) => n("navigate", c))
      }, null, 8, ["date", "records", "reports", "profile"]),
      e("section", ed, [
        e("div", td, [
          u[11] || (u[11] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "饮食结构回顾"),
            e("h2", { id: "diet-assessment-heading" }, "食物类别评估")
          ], -1)),
          e("span", nd, l(r.value) + " · 按已保存记录统计", 1)
        ]),
        F(Ou, {
          records: t.records,
          habits: t.habits,
          flags: t.flags,
          date: r.value,
          "onUpdate:date": u[3] || (u[3] = (c) => r.value = c),
          embedded: "",
          onNavigate: u[4] || (u[4] = (c) => c === "diary" ? n("recordDate", r.value) : n("navigate", c)),
          onToggleHabit: u[5] || (u[5] = (c, f) => n("toggleHabit", c, f))
        }, null, 8, ["records", "habits", "flags", "date"])
      ]),
      e("section", sd, [
        e("div", ad, [
          u[12] || (u[12] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "每日 AI 分析"),
            e("h2", { id: "ai-report-heading" }, "AI 营养报告")
          ], -1)),
          e("span", od, "饮食日期 " + l(r.value), 1)
        ]),
        F(Qu, {
          reports: t.reports,
          records: t.records,
          profile: t.profile,
          "selected-date": r.value,
          embedded: "",
          onOpen: d,
          onRetry: u[6] || (u[6] = (c) => n("retryReport", c)),
          onRecord: u[7] || (u[7] = (c) => n("recordDate", c)),
          onNavigate: u[8] || (u[8] = (c) => n("navigate", c))
        }, null, 8, ["reports", "records", "profile", "selected-date"])
      ])
    ], 64));
  }
}), id = ["energy", "protein", "carbs", "fat"], un = (t) => JSON.stringify([t.name?.trim(), Number(t.grams), t.reviewReason === "state_mismatch" ? null : t.foodId || null]);
function Pn(t) {
  const s = t.map((n) => {
    const r = n.reviewReason === "state_mismatch" ? null : n.foodId || null;
    return { ...n, foodId: r, referenceConfirmed: !0, nutritionSnapshot: Ft(de[r]) };
  });
  return Ln(s, t.flatMap((n, r) => n.aiEstimate?.basis === un(n) ? [{ ...n.aiEstimate, entryId: String(r) }] : []));
}
function Qn(t) {
  return Pn(t).map((s, n) => ({ entry: s, index: n })).filter(({ entry: s }) => id.some((n) => s.nutritionSnapshot?.values?.[n] == null && !s.nutritionSnapshot?.ranges?.[n]));
}
function Xs(t, s, n) {
  if (!Array.isArray(n.estimates) || n.estimates.length !== s.length) throw Error("AI 补估结果不完整，请重试。");
  const r = /* @__PURE__ */ new Set(), d = t.map((i) => ({ ...i }));
  for (const i of n.estimates) {
    const u = Number(i.entryId), c = s[u];
    if (!Number.isInteger(u) || !c || r.has(u)) throw Error("AI 补估条目不匹配，请重试。");
    r.add(u), d[c.index].aiEstimate = { ...i, model: n.model, generatedAt: n.generatedAt, entryId: String(c.index), basis: un(t[c.index]) };
  }
  if (Qn(d).length) throw Error("AI 补估结果不完整，请重试。");
  return d;
}
const Kt = /* @__PURE__ */ new Map();
function rd(t) {
  return t.reviewReason === "state_mismatch" || !t.foodId;
}
function ud(t) {
  return !!t.name?.trim() && (t.identityDecision === "selected" && !!t.foodId || t.identityDecision === "manual" && !t.foodId || t.identityDecision === "accepted" && !rd(t));
}
function On(t) {
  return Array.isArray(t) && t.length > 0 && t.every((s) => typeof s.name == "string" && s.name.trim().length > 0 && s.name.length <= 100 && s.grams !== null && s.grams !== "" && Number.isFinite(Number(s.grams)) && Number(s.grams) >= 0.1 && Number(s.grams) <= 5e3);
}
function dd(t) {
  return On(t) ? t.map((s) => {
    const n = s.reviewReason === "state_mismatch" ? null : s.foodId || null;
    return { ...s, foodId: n, name: s.name.trim(), grams: Number(s.grams), identityDecision: n ? "selected" : "manual" };
  }) : null;
}
function cd(t) {
  return Array.isArray(t) && t.length > 0 && t.every((s) => ud(s) && s.grams !== null && s.grams !== "" && Number.isFinite(Number(s.grams)) && Number(s.grams) >= 0.1 && Number(s.grams) <= 5e3);
}
const vd = { class: "vb-photo-picker" }, md = {
  key: 0,
  class: "vb-photo-preview"
}, pd = ["src"], bd = { class: "vb-photo-actions" }, fd = ["disabled"], gd = ["disabled"], hd = {
  key: 1,
  class: "vb-photo-hint",
  role: "status"
}, yd = {
  key: 2,
  class: "vb-photo-error",
  role: "alert"
}, kd = ["src"], wd = {
  __name: "DiaryPhotoPicker",
  props: { modelValue: { type: Object, default: null } },
  emits: ["update:modelValue", "selected"],
  setup(t, { emit: s }) {
    const n = s, r = U(!1), d = U(null), i = U(null), u = U(""), c = U(!1);
    function f(y) {
      return new Promise((p, _) => {
        const k = URL.createObjectURL(y), E = new Image();
        E.onload = () => p({ image: E, url: k }), E.onerror = () => {
          URL.revokeObjectURL(k), _(new Error("这张图片无法预览，请尝试 JPG、PNG 或 WebP 图片。"));
        }, E.src = k;
      });
    }
    function v(y, p) {
      return new Promise((_, k) => y.toBlob((E) => E ? _(E) : k(new Error("图片处理失败，请重新选择。")), "image/jpeg", p));
    }
    function m(y) {
      return new Promise((p, _) => {
        const k = new FileReader();
        k.onload = () => p(k.result), k.onerror = () => _(new Error("图片读取失败，请重新选择。")), k.readAsDataURL(y);
      });
    }
    async function C(y) {
      let p;
      try {
        const _ = await createImageBitmap(y);
        p = { image: _, width: _.width, height: _.height, cleanup: () => _.close() };
      } catch {
        const _ = await f(y);
        p = { image: _.image, width: _.image.naturalWidth, height: _.image.naturalHeight, cleanup: () => URL.revokeObjectURL(_.url) };
      }
      try {
        const _ = Math.min(1, 1200 / Math.max(p.width, p.height)), k = document.createElement("canvas");
        k.width = Math.max(1, Math.round(p.width * _)), k.height = Math.max(1, Math.round(p.height * _));
        const E = k.getContext("2d");
        if (!E) throw new Error("浏览器暂不支持图片预览。");
        E.drawImage(p.image, 0, 0, k.width, k.height);
        let N = await v(k, 0.76);
        if (N.size > 32e4 && (N = await v(k, 0.58)), N.size > 32e4) {
          const M = document.createElement("canvas");
          M.width = Math.round(k.width * 0.75), M.height = Math.round(k.height * 0.75), M.getContext("2d")?.drawImage(k, 0, 0, M.width, M.height), N = await v(M, 0.58);
        }
        return await m(N);
      } finally {
        p.cleanup();
      }
    }
    async function h(y, p) {
      const _ = y.target, k = _.files?.[0];
      if (_.value = "", !!k) {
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
          const E = await C(k), N = { name: k.name.slice(0, 100), dataUrl: E, source: p, mime: "image/jpeg" };
          n("update:modelValue", N), n("selected", N);
        } catch (E) {
          u.value = E instanceof Error ? E.message : "无法处理这张图片，请重新选择。";
        } finally {
          c.value = !1;
        }
      }
    }
    function g() {
      u.value = "", n("update:modelValue", null);
    }
    return (y, p) => (a(), o("div", vd, [
      e("input", {
        ref_key: "cameraInput",
        ref: d,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        capture: "environment",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: p[0] || (p[0] = (_) => h(_, "拍照"))
      }, null, 544),
      e("input", {
        ref_key: "localInput",
        ref: i,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: p[1] || (p[1] = (_) => h(_, "本地图片"))
      }, null, 544),
      t.modelValue ? (a(), o("div", md, [
        e("button", {
          type: "button",
          class: "vb-photo-zoom",
          "aria-label": "查看照片大图",
          onClick: p[2] || (p[2] = (_) => r.value = !0)
        }, [
          e("img", {
            src: t.modelValue.dataUrl,
            alt: "本次饮食照片预览"
          }, null, 8, pd)
        ]),
        e("span", null, [
          e("strong", null, l(t.modelValue.name), 1),
          e("small", null, l(t.modelValue.source) + " · 点击图片查看大图", 1)
        ]),
        e("button", {
          type: "button",
          class: "vb-icon-button",
          "aria-label": "移除照片",
          onClick: g
        }, [
          F(J, {
            name: "close",
            size: 15
          })
        ])
      ])) : w("", !0),
      e("div", bd, [
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: p[3] || (p[3] = (_) => d.value?.click())
        }, [
          F(J, {
            name: "camera",
            size: 17
          }),
          p[6] || (p[6] = T("拍照", -1))
        ], 8, fd),
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: p[4] || (p[4] = (_) => i.value?.click())
        }, [
          F(J, {
            name: "upload",
            size: 17
          }),
          T(l(t.modelValue ? "更换照片" : "本地选择"), 1)
        ], 8, gd)
      ]),
      c.value ? (a(), o("p", hd, "正在准备图片…")) : u.value ? (a(), o("p", yd, l(u.value), 1)) : w("", !0),
      r.value && t.modelValue ? (a(), ce(st, {
        key: 3,
        title: "饮食照片预览",
        wide: "",
        onClose: p[5] || (p[5] = (_) => r.value = !1)
      }, {
        default: tt(() => [
          e("img", {
            class: "vb-photo-large",
            src: t.modelValue.dataUrl,
            alt: "饮食照片大图"
          }, null, 8, kd)
        ]),
        _: 1
      })) : w("", !0)
    ]));
  }
}, mn = "weiheng.trial.local.v1:", Qs = 1, Zn = { record: "保存一天饮食记录", photo: "使用照片识别", plan: "使用膳食方案", feedback: "提交一条体验反馈" }, Zs = { record: 3, photo: 1, plan: 1, feedback: 1 }, $d = ["匿名参与者编号", "任务编号", "任务说明", "实际参与时间", "设备及网络", "是否独立完成", "结果成功失败中断", "实际用时秒未测留空", "协助情况", "操作体验1至5", "解释清晰度1至5", "问题与建议", "是否同意用于脱敏汇总"], ys = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10), _d = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().replace("Z", "+08:00"), Cd = (t) => '"' + String(t ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replaceAll('"', '""') + '"';
function es(t, s) {
  try {
    const n = JSON.parse(t.getItem(mn + s) || "null");
    return n?.version === Qs && typeof n.id == "string" && Array.isArray(n.events) ? n : null;
  } catch {
    return null;
  }
}
function Sd(t, s, { consented: n, independent: r }, d = (/* @__PURE__ */ new Date()).toISOString()) {
  if (n !== !0) throw Error("请先阅读并勾选自愿参与和同意脱敏汇总。");
  if (typeof r != "boolean") throw Error("请选择是否独立完成任务。");
  const i = es(t, s);
  if (i) return i;
  const u = { version: Qs, id: "T-" + crypto.randomUUID(), startedAt: d, independent: r, events: [] };
  return t.setItem(mn + s, JSON.stringify(u)), u;
}
function Ad(t, s) {
  t.removeItem(mn + s);
}
function ea(t, s, n, { recordDate: r, feedback: d, now: i = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!Object.hasOwn(Zn, n)) return null;
  const u = es(t, s);
  if (!u) return null;
  const c = u.events.filter((v) => v.kind === n);
  if (n === "record" && (!/^\d{4}-\d{2}-\d{2}$/.test(r || "") || r < ys(u.startedAt) || r > ys(i) || c.some((v) => v.recordDate === r)) || n !== "feedback" && c.length >= Zs[n]) return u;
  const f = n === "feedback" ? String(d ?? "").trim().slice(0, 300) : "";
  if (n === "feedback" && !f) throw Error("请填写实际体验反馈。");
  return n === "feedback" && (u.events = u.events.filter((v) => v.kind !== n)), u.events.push({ kind: n, at: i, ...n === "record" ? { recordDate: r } : {}, ...f ? { feedback: f } : {} }), t.setItem(mn + s, JSON.stringify(u)), u;
}
function dn(t, s, n) {
  if (!(typeof window > "u"))
    try {
      ea(window.localStorage, t, s, n);
    } catch {
    }
}
function ta(t) {
  return Object.entries(Zn).map(([s, n]) => ({ kind: s, label: n, total: Zs[s], done: t?.events.filter((r) => r.kind === s).length || 0 }));
}
function Id(t) {
  if (!t || !ta(t).every((n) => n.done >= n.total)) throw Error("请完成任务清单后再导出。");
  const s = t.events.map((n) => [
    t.id,
    n.kind === "record" ? "record-" + n.recordDate : n.kind,
    Zn[n.kind],
    _d(n.at),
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
  return "\uFEFF" + [$d, ...s].map((n) => n.map(Cd).join(",")).join(`\r
`) + `\r
`;
}
const Ed = { class: "vb-glass vb-photo-card" }, xd = { class: "vb-aside-heading" }, Ud = { class: "vb-photo-badge" }, jd = { class: "vb-photo-disclosure" }, Dd = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Rd = {
  key: 1,
  class: "vb-ai-progress",
  role: "status"
}, Nd = {
  key: 2,
  class: "vb-recognition-failed"
}, Td = {
  class: "vb-feature-error",
  role: "alert"
}, Pd = ["disabled"], Od = ["disabled"], Md = {
  key: 4,
  class: "vb-recognition-results"
}, zd = {
  key: 0,
  class: "vb-recognition-meta"
}, Fd = { key: 0 }, Ld = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, Vd = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, Bd = { class: "vb-recognized-list" }, qd = ["aria-label", "onClick"], Gd = {
  key: 0,
  class: "vb-recognition-matches"
}, Jd = ["onClick"], Hd = {
  key: 1,
  class: "vb-photo-choose"
}, Wd = ["value", "onInput"], Kd = { class: "vb-recognition-matches" }, Yd = ["onClick"], Xd = ["onClick"], Qd = { class: "vb-recognition-name" }, Zd = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], ec = { class: "vb-recognition-weight" }, tc = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], nc = { key: 2 }, sc = { key: 3 }, ac = {
  key: 4,
  class: "vb-data-note"
}, oc = {
  key: 3,
  class: "vb-data-note"
}, lc = { class: "vb-recognition-actions" }, ic = ["disabled"], rc = ["disabled"], uc = {
  __name: "PhotoRecognitionPanel",
  props: { draft: Object, legacyPhoto: Object, confirming: Boolean },
  emits: ["confirm"],
  setup(t, { emit: s }) {
    const n = t, r = s, { state: d } = Gn(), i = U(null), u = U(""), c = /* @__PURE__ */ new Map(), f = U(0), v = () => {
      i.value || f.value++;
    }, m = U(Date.now());
    let C;
    Ge(() => {
      window.addEventListener("weiheng-media-synced", v), C = setInterval(() => {
        m.value = Date.now();
      }, 1e4);
    }), Es(() => {
      window.removeEventListener("weiheng-media-synced", v), clearInterval(C);
    });
    const h = Y(() => n.draft.recognition), g = Y(() => Re.value && i.value && m.value - Date.parse(h.value?.startedAt || "") >= 12e4), y = Y(() => {
      const S = h.value?.generatedAt;
      if (!S) return "";
      const z = new Date(S);
      return Number.isNaN(z.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(z);
    }), p = Y(() => !n.confirming && h.value?.estimationStatus !== "pending" && !h.value?.confirmed && On(h.value?.items)), _ = U({}), k = U({}), E = (S) => !!k.value[S.id], N = (S) => _.value[S.id] ?? S.name ?? "";
    function M(S, z) {
      _.value[S.id] = z;
    }
    function q(S) {
      const z = (S.candidates || []).map((O) => de[O.foodId]).filter(Boolean);
      return _.value[S.id] === void 0 && z.length ? z : cn(N(S), 5);
    }
    be(() => [n.draft.date, n.draft.photoId, f.value], async ([S, z], O, ee) => {
      let le = !1;
      ee(() => {
        le = !0;
      }), u.value = "", z !== O?.[1] && (i.value = null, _.value = {}, k.value = {});
      try {
        if (z) {
          const re = await Ra("photos", z);
          if (le || n.draft.date !== S || n.draft.photoId !== z) return;
          i.value = re || null, re?.dataUrl && !n.draft.recognition ? ye(re) : re?.dataUrl && n.draft.recognition?.status === "complete" && !n.draft.recognition.confirmed && !["complete", "failed"].includes(n.draft.recognition.estimationStatus) && _e(), !Re.value && n.draft.recognition?.status === "pending" && n.draft.recognition.photoId === z && (re?.dataUrl ? ye(re, { resume: !0 }) : n.draft.recognition = { ...n.draft.recognition, status: "failed", error: "照片文件已不可用，请重新选择照片。" });
        } else if (n.legacyPhoto?.dataUrl && !Array.isArray(n.draft.savedEntries)) {
          const re = { ...n.legacyPhoto, id: crypto.randomUUID(), date: S };
          await jn("photos", re), !le && n.draft.date === S && (n.draft.photoId = re.id, i.value = re);
        }
      } catch (re) {
        le || (u.value = re.message, i.value = n.legacyPhoto || null);
      }
    }, { immediate: !0 });
    function H(S) {
      i.value = S, S || B();
    }
    async function B() {
      const S = n.draft.photoId;
      if (n.draft.photoId = null, n.draft.recognition = null, S && !d.records.some((z) => z.photoId === S) && !Object.values(d.drafts).some((z) => z.photoId === S)) try {
        await Na("photos", S);
      } catch (z) {
        u.value = z.message;
      }
    }
    async function P(S) {
      const z = n.draft.date, O = crypto.randomUUID();
      u.value = "";
      try {
        const ee = { ...S, id: O, date: z, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (await jn("photos", ee), n.draft.date !== z) return;
        i.value = ee, n.draft.photoId = O, n.draft.recognition = null, await ye(ee);
      } catch (ee) {
        u.value = ee.message;
      }
    }
    async function ue(S, z) {
      try {
        return await ut("recognize", { image: S, requestId: z, includeNutrition: !0 });
      } catch (O) {
        if (["CREDITS_EXHAUSTED", "NOT_CONFIGURED", "INVALID_CONFIG", "INVALID_IMAGE", "AUTH_FAILED", "INSUFFICIENT_BALANCE", "RATE_LIMITED", "MODEL_REQUEST"].includes(O?.code) || O?.message?.includes("超时")) throw O;
        return await new Promise((ee) => setTimeout(ee, 700)), ut("recognize", { image: S, requestId: z, includeNutrition: !0 });
      }
    }
    async function ye(S = i.value, { resume: z = !1 } = {}) {
      if (qe("photo") || !S?.dataUrl) return;
      const O = ke(), ee = n.draft, le = ee.photoId, re = ee.recognition?.status === "pending" && ee.recognition.photoId === le ? ee.recognition : null;
      if (re && !z) return;
      const ge = z && re?.requestId ? re.requestId : crypto.randomUUID();
      !z || !re ? ee.recognition = { requestId: ge, photoId: le, status: "pending", startedAt: (/* @__PURE__ */ new Date()).toISOString(), items: [], error: "", confirmed: !1 } : Re.value && (ee.recognition = { ...re, startedAt: (/* @__PURE__ */ new Date()).toISOString() });
      try {
        const pe = le || ge;
        let G = c.get(pe);
        G || (G = ue(S.dataUrl, pe), c.set(pe, G), G.finally(() => {
          c.get(pe) === G && c.delete(pe);
        }).catch(() => {
        }));
        const j = await G, D = d.drafts[ee.date];
        if (!D || D.photoId !== le || D.recognition?.requestId !== ge || D.recognition.status !== "pending") return;
        D.recognition = { ...j, requestId: ge, photoId: le, status: "complete", error: "", confirmed: !1 }, O === ke() && j.items?.length && (dn(O, "photo"), await _e());
      } catch (pe) {
        const G = d.drafts[ee.date];
        G && G.photoId === le && G.recognition?.requestId === ge && G.recognition.status === "pending" && (G.recognition = { ...G.recognition, status: "failed", error: pe.message });
      }
    }
    async function _e() {
      const S = ke(), z = n.draft, O = z.recognition;
      if (!O || O.status !== "complete" || O.confirmed || !On(O.items)) return;
      const ee = JSON.stringify(O.items.map(un)), le = JSON.stringify([S, z.photoId, O.requestId, ee]), re = () => S === ke() && z === d.drafts[z.date] && z.recognition === O && JSON.stringify(O.items.map(un)) === ee;
      O.estimationStatus = "pending", O.estimationError = "";
      try {
        if (await Xe(O.items.map((j) => j.reviewReason === "state_mismatch" ? null : j.foodId)), !re()) return;
        const ge = Qn(O.items);
        if (!ge.length) {
          O.estimationStatus = "complete";
          return;
        }
        let pe = Kt.get(le);
        pe || (pe = ut("photo-food-estimate", { items: ge.map(({ entry: j }) => ({ name: j.name, grams: Number(j.grams) })) }), Kt.set(le, pe), pe.finally(() => {
          Kt.get(le) === pe && Kt.delete(le);
        }).catch(() => {
        }));
        const G = await pe;
        re() && (O.items = Xs(O.items, ge, G), O.estimationStatus = "complete");
      } catch (ge) {
        re() && (O.estimationStatus = "failed", O.estimationError = ge.message);
      } finally {
        O.estimationStatus === "pending" && (O.estimationStatus = "idle");
      }
    }
    function Q(S) {
      k.value[S.id] = !0, S.identityDecision = null, S.aiEstimate = null;
    }
    function Ne(S) {
      S.foodId = null, S.aiEstimate = null, S.identityDecision = null, S.userCorrected = !0;
    }
    function ve(S, z) {
      S.foodId = z.key, S.name = z.name, S.aiEstimate = null, S.userCorrected = !0, S.identityDecision = "selected", delete k.value[S.id];
    }
    function fe(S) {
      const z = N(S).trim();
      z && (S.name = z, S.foodId = null, S.aiEstimate = null, S.userCorrected = !0, S.identityDecision = "manual", delete k.value[S.id]);
    }
    function Ae(S) {
      S.weightCorrected = !0, S.aiEstimate = null;
    }
    function Te(S) {
      const z = de[S.foodId], O = Number(S.grams);
      if (!z || !Number.isFinite(O) || O <= 0) return "";
      const ee = ka(z, O), le = ee.energy;
      return typeof le == "number" ? `目录实测样本换算：${le.toLocaleString("zh-CN", { maximumFractionDigits: 2 })} kcal` : "目录热量未知";
    }
    function se() {
      n.draft.recognition = { ...n.draft.recognition, status: "complete", recognitionId: n.draft.recognition?.recognitionId || crypto.randomUUID(), items: n.draft.recognition?.items || [], confirmed: !1, error: "", note: n.draft.recognition?.note || "手动补充，请核对名称与份量。" }, n.draft.recognition.items.push({ id: crypto.randomUUID(), name: "", foodId: null, grams: null, uncertainty: "手动补充，请填写实际可食部重量。" });
    }
    function I(S = !0) {
      if (!p.value) return;
      const z = dd(h.value.items);
      z && (h.value.items = z, r("confirm", { estimateMissing: S, batchId: h.value.recognitionId, items: z.map((O) => ({ ...O, estimated: !0, source: "photo" })) }));
    }
    function $(S) {
      const z = S.aiEstimate?.values;
      if (!z) return "";
      const O = (ee) => Number(z[ee]?.value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
      return `AI 估算本份：${O("energy")} kcal · 蛋白质 ${O("protein")} g · 碳水 ${O("carbs")} g · 脂肪 ${O("fat")} g`;
    }
    return (S, z) => (a(), o("section", Ed, [
      e("div", xd, [
        z[5] || (z[5] = e("div", null, [
          e("h2", null, "这一餐的照片"),
          e("p", null, "拍一餐，核对后再记入。")
        ], -1)),
        e("span", Ud, [
          F(J, {
            name: "camera",
            size: 16
          })
        ])
      ]),
      e("p", jd, "选择照片后自动识别食物、估算重量，并补估缺失营养。压缩照片会经后端发送给维衡 AI。" + l(b(Re) ? "最新一张饮食照片与草稿识别结果按账号同步。" : "照片与识别结果保存在当前浏览器。"), 1),
      F(Xn, { kind: "photo" }),
      z[14] || (z[14] = e("small", { class: "vb-data-note" }, "一次识别包含食物、重量、营养补估及保存后的首次 AI 营养报告，只计费一次；报告失败可重试，不重复扣分。游客免费次数按当前浏览器累计。", -1)),
      F(wd, {
        "model-value": i.value,
        "onUpdate:modelValue": H,
        onSelected: P
      }, null, 8, ["model-value"]),
      u.value ? (a(), o("p", Dd, l(u.value), 1)) : w("", !0),
      h.value?.status === "pending" ? (a(), o("div", Rd, [
        z[8] || (z[8] = e("span", { class: "vb-loading-ring" }, null, -1)),
        e("div", null, [
          z[6] || (z[6] = e("strong", null, "正在识别这一餐…", -1)),
          z[7] || (z[7] = e("small", null, "识别食物与份量，结果需要你核对。", -1)),
          g.value ? (a(), o("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            onClick: z[0] || (z[0] = (O) => ye(i.value, { resume: !0 }))
          }, "等待过久，重新识别")) : w("", !0)
        ])
      ])) : w("", !0),
      h.value?.status === "failed" ? (a(), o("div", Nd, [
        e("p", Td, l(h.value.error), 1),
        e("div", null, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: z[1] || (z[1] = (O) => ye()),
            disabled: b(qe)("photo")
          }, "重新识别", 8, Pd),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: se
          }, "手动录入")
        ])
      ])) : w("", !0),
      i.value && !h.value ? (a(), o("button", {
        key: 3,
        type: "button",
        class: "vb-button vb-button-quiet",
        onClick: z[2] || (z[2] = (O) => ye()),
        disabled: b(qe)("photo")
      }, "开始 AI 识别", 8, Od)) : w("", !0),
      h.value?.status === "complete" ? (a(), o("div", Md, [
        z[13] || (z[13] = e("p", { class: "vb-data-note" }, "食物与重量由 AI 估算，可直接修改，核对后确认加入。照片估重仅供参考。", -1)),
        h.value.model ? (a(), o("small", zd, [
          T("由 " + l(b(kt)(h.value.model)) + " 识别", 1),
          y.value ? (a(), o("span", Fd, " · " + l(y.value), 1)) : w("", !0)
        ])) : w("", !0),
        h.value.estimationStatus === "pending" ? (a(), o("p", Ld, "正在自动补估缺失营养…")) : w("", !0),
        h.value.estimationStatus === "failed" ? (a(), o("p", Vd, [
          T("补估未完成：" + l(h.value.estimationError), 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: _e
          }, "重试补估")
        ])) : w("", !0),
        e("div", Bd, [
          (a(!0), o(V, null, W(h.value.items, (O, ee) => (a(), o("div", {
            key: O.id,
            class: "vb-recognized-item"
          }, [
            e("div", null, [
              e("strong", null, l(O.name || "待填写食物"), 1),
              !h.value.confirmed && !t.confirming ? (a(), o("button", {
                key: 0,
                type: "button",
                class: "vb-icon-button",
                "aria-label": "删除识别项" + (ee + 1),
                onClick: (le) => h.value.items.splice(ee, 1)
              }, [
                F(J, {
                  name: "close",
                  size: 14
                })
              ], 8, qd)) : w("", !0)
            ]),
            !h.value.confirmed && !t.confirming ? (a(), o("div", Gd, [
              E(O) ? w("", !0) : (a(), o("button", {
                key: 0,
                type: "button",
                onClick: (le) => Q(O)
              }, "不对？改选食物", 8, Jd))
            ])) : w("", !0),
            !h.value.confirmed && !t.confirming && E(O) ? (a(), o("div", Hd, [
              e("label", null, [
                z[9] || (z[9] = T("搜索实际食物", -1)),
                e("input", {
                  value: N(O),
                  maxlength: "100",
                  placeholder: "搜索食物名称",
                  onInput: (le) => M(O, le.target.value)
                }, null, 40, Wd)
              ]),
              e("div", Kd, [
                (a(!0), o(V, null, W(q(O), (le) => (a(), o("button", {
                  key: le.key,
                  type: "button",
                  onClick: (re) => ve(O, le)
                }, l(le.name), 9, Yd))), 128)),
                N(O).trim() ? (a(), o("button", {
                  key: 0,
                  type: "button",
                  onClick: (le) => fe(O)
                }, "使用此名称，不绑定目录", 8, Xd)) : w("", !0)
              ])
            ])) : w("", !0),
            e("label", Qd, [
              z[10] || (z[10] = T("食物名称", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (le) => O.name = le,
                maxlength: "100",
                disabled: h.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ee + 1) + "名称",
                onInput: (le) => Ne(O)
              }, null, 40, Zd), [
                [he, O.name]
              ])
            ]),
            e("label", ec, [
              z[11] || (z[11] = T("可食部", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (le) => O.grams = le,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                disabled: h.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ee + 1) + "克数",
                placeholder: "核对克数",
                onInput: (le) => Ae(O)
              }, null, 40, tc), [
                [he, O.grams]
              ]),
              z[12] || (z[12] = T("克", -1))
            ]),
            h.value.confirmed && O.foodId ? (a(), o("small", nc, l(b(de)[O.foodId]?.source ? "目录实测 · " + Te(O) : "目录缺失营养值"), 1)) : h.value.confirmed ? (a(), o("small", sc, l(O.aiEstimate ? "AI 估算补缺 · " + $(O) : "未匹配目录；可保留未知或使用 AI 补估"), 1)) : w("", !0),
            h.value.confirmed ? w("", !0) : (a(), o("small", ac, l(O.uncertainty || "AI 估重，请按实际份量核对。"), 1))
          ]))), 128))
        ]),
        h.value.items.length ? w("", !0) : (a(), o("p", oc, "没有识别到可靠的食物项目。可更换照片、重试或手动添加。")),
        e("div", lc, [
          !h.value.confirmed && !t.confirming ? (a(), o("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            disabled: b(qe)("photo"),
            onClick: z[3] || (z[3] = (O) => ye())
          }, "重新识别食物与重量", 8, ic)) : w("", !0),
          !h.value.confirmed && !t.confirming ? (a(), o("button", {
            key: 1,
            type: "button",
            class: "vb-text-button",
            onClick: se
          }, "＋补充遗漏食物")) : w("", !0),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !p.value,
            onClick: z[4] || (z[4] = (O) => I())
          }, l(h.value.confirmed ? "已加入本次选择" : h.value.estimationStatus === "pending" ? "正在补估…" : t.confirming ? "正在加入…" : "确认并加入记录"), 9, rc)
        ])
      ])) : w("", !0)
    ]));
  }
}, dc = /* @__PURE__ */ Je(uc, [["__scopeId", "data-v-a3b45b6b"]]), cc = { class: "vb-diary-page" }, vc = { class: "vb-page-title" }, mc = { class: "vb-date-input" }, pc = ["max"], bc = {
  key: 0,
  class: "vb-diary-grid"
}, fc = {
  class: "vb-diary-aside",
  "aria-label": "记录摘要和最近记录"
}, gc = ["disabled"], hc = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, yc = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"], kc = { class: "vb-section-heading" }, wc = { class: "vb-pill" }, $c = {
  key: 0,
  class: "vb-selected-list"
}, _c = {
  key: 1,
  class: "vb-muted-empty"
}, Cc = { class: "vb-section-heading" }, Sc = {
  key: 0,
  class: "vb-history-list"
}, Ac = ["aria-label", "onClick"], Ic = ["onClick"], Ec = ["aria-label", "onClick"], xc = {
  key: 1,
  class: "vb-muted-empty"
}, Uc = { class: "vb-section-heading" }, jc = { class: "vb-diary-search-row" }, Dc = { class: "vb-search-field" }, Rc = { class: "vb-meal-select" }, Nc = ["value"], Tc = {
  key: 0,
  class: "vb-search-results"
}, Pc = ["onClick"], Oc = {
  key: 0,
  class: "vb-search-empty"
}, Mc = { class: "vb-diary-entry-heading" }, zc = {
  key: 1,
  class: "vb-diary-entries"
}, Fc = { class: "vb-diary-entry-title" }, Lc = ["onClick"], Vc = ["value", "onInput", "aria-label"], Bc = ["aria-label", "onClick"], qc = { class: "vb-data-note" }, Gc = {
  key: 0,
  class: "vb-pill"
}, Jc = { class: "vb-entry-controls" }, Hc = ["onUpdate:modelValue", "aria-label"], Wc = { class: "vb-entry-meal" }, Kc = ["onUpdate:modelValue"], Yc = ["value"], Xc = {
  key: 0,
  class: "vb-inline-warning"
}, Qc = ["onClick"], Zc = {
  key: 2,
  class: "vb-muted-empty"
}, ev = ["onToggle"], tv = { key: 0 }, nv = ["onClick"], sv = ["onClick"], av = { class: "vb-field vb-notes-field" }, ov = { class: "vb-intake-more" }, lv = { key: 0 }, iv = {
  __name: "DiaryPage",
  props: { records: Array, reports: { type: Array, default: () => [] }, profile: Object, nutrition: Object, initialDate: String, saving: Boolean },
  emits: ["save", "remove", "analysis", "browse", "detail"],
  setup(t, { emit: s }) {
    const n = t, r = Mn("pushUndo", () => {
    }), d = s, { state: i, ensureDraft: u, addToDraft: c } = Gn(), { isStale: f } = Wn(), v = Mt({}), m = Mt({});
    function C(I = /* @__PURE__ */ new Date()) {
      const $ = I.getHours() * 60 + I.getMinutes();
      return $ >= 300 && $ < 600 ? "breakfast" : $ >= 600 && $ <= 840 ? "lunch" : $ >= 960 && $ <= 1260 ? "dinner" : "snack";
    }
    const h = U(n.initialDate || Ee()), g = U(""), y = U(C()), p = U("selected"), _ = U(null), k = U("");
    be(() => n.initialDate, (I) => {
      I && (h.value = I);
    }), be(h, (I) => {
      u(I), k.value = "", g.value = "";
    }, { immediate: !0 });
    const E = Y(() => i.drafts[h.value]), N = Y(() => yn(E.value?.entries)), M = Y(() => cn(g.value, 8)), q = Y(() => n.records.find((I) => I.date === h.value)), H = Y(() => N.value.length > 0 || !!(q.value && !Array.isArray(E.value?.savedEntries))), B = (I) => n.reports.find(($) => $.date === I), P = /* @__PURE__ */ new Set(), ue = U(!1);
    async function ye(I) {
      const $ = h.value, S = ke(), z = y.value, O = $ + ":" + I.key;
      if (!P.has(O)) {
        P.add(O);
        try {
          if (await Xe(I.key), h.value !== $ || ke() !== S) return;
          c({ date: $, foodId: I.key, grams: I.grams || 100, meal: z }), g.value = "", p.value = "selected";
        } catch (ee) {
          k.value = ee.message;
        } finally {
          P.delete(O);
        }
      }
    }
    function _e() {
      E.value.entries.push({ id: crypto.randomUUID(), foodId: null, name: g.value.trim(), grams: 100, meal: y.value, group: "unclassified", source: "manual", referenceConfirmed: !0 }), g.value = "";
    }
    function Q(I) {
      const $ = E.value, [S] = $.entries.splice(I, 1);
      S && r({ label: "移除草稿食物", restore: () => $.entries.splice(I, 0, S) });
    }
    function Ne(I, $) {
      const S = $.target.value;
      S.trim() !== I.name.trim() && delete I.nutritionSnapshot, I.name = S;
    }
    async function ve({ batchId: I, estimateMissing: $ = !1 }) {
      const S = h.value, z = ke(), O = E.value, ee = O.photoId, le = O.recognition?.requestId;
      if (ue.value || O.appliedBatches.includes(I)) return;
      const re = O.recognition;
      if (re?.status !== "complete" || re.recognitionId !== I || !cd(re.items)) {
        k.value = "请先逐项确认食物身份和克数。";
        return;
      }
      const ge = re.items.map((pe) => ({ ...pe }));
      ue.value = !0, k.value = "";
      try {
        await Xe(ge.map((Z) => Z.foodId));
        let pe = ge, G = yn(Pn(pe).map((Z) => ({ ...Z, id: crypto.randomUUID(), meal: y.value, source: "photo", estimated: !0 })));
        if (G.length !== ge.length) throw new Error("请核对每项食物名称与克数。");
        const j = Qn(pe);
        let D = [];
        if (j.length && $) {
          const Z = await ut("photo-food-estimate", { items: j.map(({ entry: ae }) => ({ name: ae.name, grams: ae.grams })) });
          if (!Array.isArray(Z.estimates) || Z.estimates.length !== j.length) throw new Error("AI 估算结果不完整，请重试。");
          pe = Xs(pe, j, Z), D = pe.flatMap((ae) => ae.aiEstimate ? [ae.aiEstimate] : []), G = yn(Pn(pe).map((ae, Se) => ({ ...ae, id: G[Se].id, meal: y.value, source: "photo", estimated: !0 })));
        }
        if (h.value !== S || ke() !== z || E.value !== O || O.photoId !== ee || O.recognition?.requestId !== le || O.appliedBatches.includes(I)) return;
        for (const Z of D) O.recognition.items[Number(Z.entryId)].aiEstimate = Z;
        O.entries.push(...G), O.appliedBatches.push(I), O.recognition.confirmed = !0, p.value = "selected", re.photoReportId && (O.photoReportIds = [.../* @__PURE__ */ new Set([...O.photoReportIds || [], re.photoReportId])].slice(-16));
      } catch (pe) {
        k.value = `未收录食物的 AI 营养估算失败：${pe.message}。请核对食物后重试，尚未加入记录。`;
      } finally {
        ue.value = !1;
      }
    }
    function fe() {
      if (n.saving || !H.value) return;
      if (k.value = "", N.value.length !== E.value.entries.length) {
        k.value = "请填写每项食物名称，并将克数设为 0.1–5000 克；不需要的项目可删除。";
        return;
      }
      const I = JSON.parse(JSON.stringify(E.value));
      Array.isArray(I.savedEntries) && (I.entries = [...I.savedEntries, ...I.entries], delete I.savedEntries), d("save", I);
    }
    function Ae(I) {
      p.value = I, matchMedia("(max-width:950px)").matches && Ye(() => _.value?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
    function Te(I) {
      const $ = ["ArrowRight", "ArrowDown", "End"].includes(I.key) ? "history" : ["ArrowLeft", "ArrowUp", "Home"].includes(I.key) ? "selected" : null;
      $ && (I.preventDefault(), Ae($), Ye(() => document.getElementById("vb-tab-" + $)?.focus()));
    }
    function se(I) {
      const $ = B(I.date);
      return $ ? $.status === "complete" && f($, I, n.profile) ? "报告需更新" : $.status === "pending" ? "分析中" : $.status === "complete" ? "查看 AI 报告" : "重试 AI 分析" : "生成 AI 报告";
    }
    return (I, $) => (a(), o("div", cc, [
      e("div", vc, [
        $[8] || ($[8] = e("div", null, [
          e("h1", null, "饮食记录"),
          e("p", null, "填写可食部克数，核对食物，再保存这一天。")
        ], -1)),
        e("label", mc, [
          F(J, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": $[0] || ($[0] = (S) => h.value = S),
            type: "date",
            max: b(Ee)(),
            "aria-label": "饮食记录日期"
          }, null, 8, pc), [
            [he, h.value]
          ])
        ])
      ]),
      E.value ? (a(), o("div", bc, [
        e("aside", fc, [
          (a(), ce(dc, {
            key: h.value,
            draft: E.value,
            "legacy-photo": q.value?.photo,
            confirming: ue.value,
            onConfirm: ve
          }, null, 8, ["draft", "legacy-photo", "confirming"])),
          e("div", {
            class: $e(["vb-diary-actions", { "has-analysis": q.value }])
          }, [
            e("button", {
              type: "submit",
              form: "vb-diary-form",
              class: "vb-button vb-button-primary vb-save-record",
              disabled: t.saving || !H.value
            }, [
              T(l(t.saving ? "正在保存…" : "保存记录"), 1),
              F(J, {
                name: "arrow",
                size: 17
              })
            ], 8, gc),
            q.value ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "vb-button vb-button-soft",
              onClick: $[1] || ($[1] = (S) => I.$emit("analysis", h.value))
            }, l(se(q.value)), 1)) : w("", !0),
            k.value ? (a(), o("p", hc, l(k.value), 1)) : w("", !0)
          ], 2),
          e("div", {
            class: "vb-diary-tabs",
            role: "tablist",
            "aria-label": "饮食记录摘要",
            onKeydown: Te
          }, [
            (a(!0), o(V, null, W([["selected", "本次选择", N.value.length], ["history", "最近记录", t.records.length]], ([S, z, O]) => (a(), o("button", {
              id: "vb-tab-" + S,
              key: S,
              type: "button",
              role: "tab",
              "aria-selected": p.value === S,
              "aria-controls": "vb-panel-" + S,
              tabindex: p.value === S ? 0 : -1,
              class: $e({ selected: p.value === S }),
              onClick: (ee) => Ae(S)
            }, [
              T(l(z), 1),
              e("span", null, l(O), 1)
            ], 10, yc))), 128))
          ], 32),
          p.value === "selected" ? (a(), o("section", {
            key: 0,
            id: "vb-panel-selected",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-selected-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-selected",
            tabindex: "0"
          }, [
            e("div", kc, [
              e("div", null, [
                $[9] || ($[9] = e("h2", null, "本次选择", -1)),
                e("p", null, l(h.value), 1)
              ]),
              e("span", wc, l(N.value.length) + " 项", 1)
            ]),
            F(qn, {
              entries: N.value,
              compact: ""
            }, null, 8, ["entries"]),
            N.value.length ? (a(), o("div", $c, [
              (a(!0), o(V, null, W(N.value, (S) => (a(), o("div", {
                key: S.id
              }, [
                e("span", null, [
                  T(l(S.name), 1),
                  e("small", null, l(b(Tt).find(([z]) => z === S.meal)?.[1]) + l(S.estimated ? " · 估重" : ""), 1)
                ]),
                e("strong", null, [
                  T(l(S.grams), 1),
                  $[10] || ($[10] = e("small", null, " g", -1))
                ])
              ]))), 128))
            ])) : (a(), o("p", _c, "选择食物后，会在这里汇总。"))
          ], 512)) : (a(), o("section", {
            key: 1,
            id: "vb-panel-history",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-history-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-history",
            tabindex: "0"
          }, [
            e("div", Cc, [
              $[11] || ($[11] = e("div", null, [
                e("h2", null, "最近记录"),
                e("p", null, "打开记录或查看历史分析")
              ], -1)),
              F(J, {
                name: "calendar",
                size: 18
              })
            ]),
            t.records.length ? (a(), o("div", Sc, [
              (a(!0), o(V, null, W(t.records.slice(0, 12), (S) => (a(), o("div", {
                key: S.date,
                class: "vb-history-item vb-history-with-ai"
              }, [
                e("button", {
                  type: "button",
                  "aria-label": `打开 ${S.date} 的饮食记录`,
                  onClick: (z) => h.value = S.date
                }, [
                  $[12] || ($[12] = e("span", { class: "vb-status-dot" }, null, -1)),
                  e("span", null, [
                    e("strong", null, l(S.date), 1),
                    e("small", null, l(Object.values(S.foods || {}).filter((z) => Number(z) > 0).length) + " 类食物", 1)
                  ])
                ], 8, Ac),
                e("button", {
                  type: "button",
                  class: "vb-history-analysis",
                  onClick: (z) => I.$emit("analysis", S.date)
                }, l(se(S)), 9, Ic),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "删除" + S.date + "的记录",
                  onClick: (z) => I.$emit("remove", S.date)
                }, [
                  F(J, {
                    name: "close",
                    size: 14
                  })
                ], 8, Ec)
              ]))), 128))
            ])) : (a(), o("p", xc, "你的第一天记录，从今天开始。"))
          ], 512))
        ]),
        e("form", {
          id: "vb-diary-form",
          class: "vb-glass vb-diary-form",
          onSubmit: dt(fe, ["prevent"])
        }, [
          e("div", Uc, [
            $[13] || ($[13] = e("div", null, [
              e("h2", null, "这一天，吃了什么？"),
              e("p", null, "条目会保留在本地草稿，保存后进入最近记录。")
            ], -1)),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: $[2] || ($[2] = (S) => I.$emit("browse"))
            }, "食物浏览 →")
          ]),
          e("div", jc, [
            e("label", Dc, [
              F(J, {
                name: "search",
                size: 18
              }),
              oe(e("input", {
                "onUpdate:modelValue": $[3] || ($[3] = (S) => g.value = S),
                type: "search",
                "aria-label": "搜索记录食物",
                placeholder: "搜索同一食物库，如香蕉、西红柿",
                onKeydown: $[4] || ($[4] = va(dt((S) => M.value[0] && ye(M.value[0]), ["prevent"]), ["enter"]))
              }, null, 544), [
                [he, g.value]
              ])
            ]),
            e("label", Rc, [
              $[14] || ($[14] = e("span", null, "添加到", -1)),
              oe(e("select", {
                "onUpdate:modelValue": $[5] || ($[5] = (S) => y.value = S),
                "aria-label": "添加食物的餐次"
              }, [
                (a(!0), o(V, null, W(b(Tt), ([S, z]) => (a(), o("option", {
                  key: S,
                  value: S
                }, l(z), 9, Nc))), 128))
              ], 512), [
                [ze, y.value]
              ])
            ])
          ]),
          g.value.trim() ? (a(), o("div", Tc, [
            (a(!0), o(V, null, W(M.value, (S) => (a(), o("button", {
              key: S.key,
              type: "button",
              class: "vb-search-result",
              onClick: (z) => ye(S)
            }, [
              e("span", null, [
                e("strong", null, l(S.name), 1),
                e("small", null, l(S.state) + " · " + l(S.source ? "数据库样本" : "暂无成分数据"), 1)
              ]),
              F(J, {
                name: "plus",
                size: 17
              })
            ], 8, Pc))), 128)),
            M.value.length ? w("", !0) : (a(), o("p", Oc, "没有匹配项，可以手动录入；缺失营养数据不会当作 0。")),
            e("button", {
              class: "vb-add-custom-button",
              type: "button",
              onClick: _e
            }, [
              T("手动添加“" + l(g.value) + "”", 1),
              F(J, {
                name: "plus",
                size: 16
              })
            ])
          ])) : w("", !0),
          e("div", Mc, [
            e("h3", null, [
              $[15] || ($[15] = T("已选食物 ", -1)),
              e("small", null, l(E.value.entries.length) + " 项", 1)
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: _e
            }, "＋手动添加")
          ]),
          E.value.entries.length ? (a(), o("div", zc, [
            (a(!0), o(V, null, W(E.value.entries, (S, z) => (a(), o("article", {
              key: S.id,
              class: "vb-diary-entry"
            }, [
              e("div", Fc, [
                S.foodId ? (a(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-entry-name",
                  onClick: (O) => I.$emit("detail", S.foodId)
                }, [
                  T(l(b(vn)(b(de)[S.foodId]) || S.name), 1),
                  F(J, {
                    name: "chevron",
                    size: 13
                  })
                ], 8, Lc)) : (a(), o("input", {
                  key: 1,
                  value: S.name,
                  onInput: (O) => Ne(S, O),
                  "aria-label": "手动食物" + (z + 1) + "名称",
                  placeholder: "填写食物名称",
                  maxlength: "100",
                  required: ""
                }, null, 40, Vc)),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "移除食物" + (z + 1),
                  onClick: (O) => Q(z)
                }, [
                  F(J, {
                    name: "close",
                    size: 15
                  })
                ], 8, Bc)
              ]),
              e("p", qc, [
                T(l(S.foodId ? b(de)[S.foodId]?.state : S.nutritionSnapshot?.dataType === "ai-estimate" ? "未匹配食物目录" : "未匹配食物目录，尚无成分值") + l(S.estimated ? " · 份量为估算" : ""), 1),
                S.nutritionSnapshot?.dataType === "ai-estimate" ? (a(), o("span", Gc, "含AI估算")) : w("", !0)
              ]),
              F(Ws, {
                food: b(de)[S.foodId],
                onChoose: (O) => {
                  S.grams = O, S.estimated = !0;
                }
              }, null, 8, ["food", "onChoose"]),
              e("div", Jc, [
                e("label", null, [
                  $[16] || ($[16] = T("可食部重量", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (O) => S.grams = O,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    required: "",
                    "aria-label": (b(de)[S.foodId]?.name || S.name || "食物") + "克数"
                  }, null, 8, Hc), [
                    [he, S.grams]
                  ]),
                  $[17] || ($[17] = e("small", null, "克", -1))
                ]),
                e("label", Wc, [
                  $[18] || ($[18] = e("span", null, "餐次", -1)),
                  oe(e("select", {
                    "onUpdate:modelValue": (O) => S.meal = O
                  }, [
                    (a(!0), o(V, null, W(b(Tt), ([O, ee]) => (a(), o("option", {
                      key: O,
                      value: O
                    }, l(ee), 9, Yc))), 128))
                  ], 8, Kc), [
                    [ze, S.meal]
                  ])
                ])
              ]),
              S.referenceConfirmed === !1 ? (a(), o("p", Xc, [
                $[19] || ($[19] = T("这是历史记录，具体数据库样本尚未确认，不计入营养小计。", -1)),
                b(de)[S.foodId]?.source ? (a(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  onClick: (O) => S.referenceConfirmed = !0
                }, "核对后使用此参考样本", 8, Qc)) : (a(), o("button", {
                  key: 1,
                  type: "button",
                  class: "vb-text-button",
                  onClick: $[6] || ($[6] = (O) => I.$emit("browse"))
                }, "查找具体食物"))
              ])) : w("", !0)
            ]))), 128))
          ])) : (a(), o("p", Zc, "从搜索或下方类别中选择食物，也可以拍照后确认添加。")),
          (a(!0), o(V, null, W(b(Un), (S) => (a(), o("details", {
            key: S.key,
            class: "vb-diary-food-group",
            onToggle: (z) => v[S.key] = z.target.open
          }, [
            e("summary", null, [
              F(J, {
                name: b(Ns)[S.key],
                size: 18
              }, null, 8, ["name"]),
              T(l(S.name), 1),
              e("small", null, l(S.items.length) + " 个条目", 1),
              F(J, {
                name: "chevron",
                size: 14
              })
            ]),
            v[S.key] ? (a(), o("div", tv, [
              (a(!0), o(V, null, W(S.items.slice(0, m[S.key] || 24), ([z, O]) => (a(), o("button", {
                key: z,
                type: "button",
                onClick: (ee) => ye(b(de)[z])
              }, l(O) + " ＋", 9, nv))), 128)),
              S.items.length > (m[S.key] || 24) ? (a(), o("button", {
                key: 0,
                type: "button",
                onClick: (z) => m[S.key] = (m[S.key] || 24) + 24
              }, "再显示24项", 8, sv)) : w("", !0)
            ])) : w("", !0)
          ], 40, ev))), 128)),
          e("label", av, [
            $[20] || ($[20] = T("补充备注 ", -1)),
            $[21] || ($[21] = e("span", null, "可选，不发送给 AI", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": $[7] || ($[7] = (S) => E.value.notes = S),
              rows: "3",
              maxlength: "240",
              placeholder: "记录做法、口味或当天的感受…"
            }, null, 512), [
              [he, E.value.notes]
            ])
          ]),
          e("details", ov, [
            $[22] || ($[22] = e("summary", null, "查看记录依据", -1)),
            $[23] || ($[23] = e("p", null, "保存所选样本或AI估算快照，未知值不补0。旧记录未保存快照时仍依据原目录计算。", -1)),
            (a(!0), o(V, null, W(N.value, (S) => (a(), o("p", {
              key: S.id
            }, [
              T(l(S.name) + "：" + l(S.nutritionSnapshot?.source?.name || b(kt)(S.nutritionSnapshot?.estimate?.model) || "原目录数据"), 1),
              S.nutritionSnapshot?.estimate ? (a(), o("span", lv, " · " + l(S.nutritionSnapshot.estimate.assumption), 1)) : w("", !0)
            ]))), 128))
          ])
        ], 32)
      ])) : w("", !0)
    ]));
  }
}, rv = { class: "vb-food-card vb-glass" }, uv = ["aria-label"], dv = { class: "vb-food-card-copy" }, cv = { class: "vb-small-label" }, vv = { key: 0 }, mv = { key: 0 }, pv = {
  key: 1,
  class: "vb-food-composition-note"
}, bv = { class: "vb-food-card-bottom" }, fv = ["aria-pressed"], ks = {
  __name: "FoodCard",
  props: { food: Object, compared: Boolean },
  emits: ["detail", "compare"],
  setup(t) {
    const s = t;
    be(() => s.food.key, (i) => {
      Xe(i).catch(() => {
      });
    }, { immediate: !0 });
    const { photo: n, loading: r, failed: d } = Hs(() => s.food);
    return (i, u) => (a(), o("article", rv, [
      e("button", {
        type: "button",
        class: "vb-food-card-open",
        "aria-label": "查看" + t.food.name + "详情",
        onClick: u[0] || (u[0] = (c) => i.$emit("detail", t.food.key))
      }, [
        F(Yn, {
          food: t.food,
          photo: b(n),
          loading: b(r),
          failed: b(d),
          class: "vb-food-card-image",
          label: !1
        }, null, 8, ["food", "photo", "loading", "failed"]),
        e("div", dv, [
          e("span", cv, l(t.food.categoryName), 1),
          e("h3", null, l(b(vn)(t.food)), 1),
          e("p", null, l(b(Kn)(t.food)), 1),
          t.food.source ? (a(), o("dl", vv, [
            (a(!0), o(V, null, W(b(nt), (c) => (a(), o("div", {
              key: c.id
            }, [
              e("dt", null, l(c.id === "carbs" ? "碳水" : c.name), 1),
              e("dd", null, [
                T(l(b(rt)(t.food.nutrients[c.id])), 1),
                t.food.nutrients[c.id] != null ? (a(), o("small", mv, l(c.unit), 1)) : w("", !0)
              ])
            ]))), 128))
          ])) : (a(), o("p", pv, [
            u[3] || (u[3] = T("按实际配方记录份量", -1)),
            u[4] || (u[4] = e("br", null, null, -1)),
            T(l(b(Ds).estimates?.[t.food.key] ? "已保存AI单值估算 · 查看假设" : "营养数据暂缺 · 可记录份量"), 1)
          ]))
        ])
      ], 8, uv),
      e("div", bv, [
        e("span", null, l(t.food.source ? "每 100 克可食部" : "按实际食用份量记录"), 1),
        t.food.source ? (a(), o("button", {
          key: 1,
          type: "button",
          "aria-pressed": t.compared,
          class: $e({ selected: t.compared }),
          onClick: u[2] || (u[2] = (c) => i.$emit("compare", t.food.key))
        }, [
          F(J, {
            name: t.compared ? "check" : "plus",
            size: 13
          }, null, 8, ["name"]),
          T(l(t.compared ? "已选对比" : "加入对比"), 1)
        ], 10, fv)) : (a(), o("button", {
          key: 0,
          type: "button",
          onClick: u[1] || (u[1] = (c) => i.$emit("detail", t.food.key))
        }, "查看与记录 →"))
      ])
    ]));
  }
}, gv = /* @__PURE__ */ JSON.parse(`[{"key":"01","category":"谷类","filename":"category-01.jpg","title":"Whole wheat grain flour being scooped.jpg","author":"Margaret Hoogstrate","sourceUrl":"https://commons.wikimedia.org/wiki/File:Whole_wheat_grain_flour_being_scooped.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"Whole wheat flour being scooped. Because the whole grain is used, darker colored flakes of bran are visible in the flour. Deutsch: Vollkornweizenmehl wird geschöpft. Da das ganze Korn verwendet wird, sind dunkler gefärbte Kleieschüppchen im Mehl sichtbar. Dieses Mehl wurde in einer Mühle in Schiedam in den Niederlanden gemahlen. Es werden keine Konservierungs- oder Zusatzstoffe verwendet. This flo","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Whole_wheat_grain_flour_being_scooped.jpg/960px-Whole_wheat_grain_flour_being_scooped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"02","category":"薯类","filename":"category-02.jpg","title":"Potato (3780830486).jpg","author":"ben dalton from leeds, uk","sourceUrl":"https://commons.wikimedia.org/wiki/File:Potato_(3780830486).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"these are all experiments with a curved paper background and white bin-liner to diffuse natural light from a window. more to come :) &lt;a href=\\"https://creativecommons.org/publicdomain/zero/1.0/\\" rel=\\"noreferrer nofollow\\"&gt;CC0&lt;/a&gt; To the extent possible under law, &lt;a href=\\"http://bendalton.noii.net/\\" rel=\\"noreferrer nofollow\\"&gt;Ben Dalton&lt;/a&gt; has waived all copyright and related or neighbouring rights to this photo. You can link back to this page if you would like to credit Ben for taking the photo, but you don't have to. However, if you would like to embed the copy of this photo that is hosted on Flickr in outside web sites, you must follow &lt;a href=\\"https://www.flickr.com/guidelines.gne\\"&gt;Flickr's hosting guidelines&lt;/a&gt;.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Potato_%283780830486%29.jpg/1280px-Potato_%283780830486%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"03","category":"豆类","filename":"category-03.jpg","title":"Cooked soybeans on plate.jpg","author":"rawpixel","sourceUrl":"https://commons.wikimedia.org/wiki/File:Cooked_soybeans_on_plate.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Cooked soybeans on plate","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cooked_soybeans_on_plate.jpg/960px-Cooked_soybeans_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"04","category":"蔬菜","filename":"category-04.jpg","title":"Basket with vegetables 2017 G1.jpg","author":"George Chernilevsky","sourceUrl":"https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Basket with vegetables. Cucumbers, vegetable marrows and bush pumpkins. Ukraine, Vinnytsia Oblast, Vinnytsia Raion.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Basket_with_vegetables_2017_G1.jpg/960px-Basket_with_vegetables_2017_G1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"05","category":"菌藻","filename":"category-05.jpg","title":"Lentinula edodes 20101113 a.jpg","author":"Batholith (talk)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lentinula_edodes_20101113_a.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Shiitake. Binomial name: Lentinula edodes","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lentinula_edodes_20101113_a.jpg/960px-Lentinula_edodes_20101113_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"06","category":"水果","filename":"category-06.jpg","title":"Assortment of fruit.jpg","author":"Daniel Sone (Photographer)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Assortment_of_fruit.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Title Assortment of Fruit Description An assortment of fruits, including, strawberries, blueberries, pineapple, raspberries, blackberries, grapes and cantaloupe. Topics/Categories Food and Drink Type Color, Photo Source National Cancer Institute","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Assortment_of_fruit.jpg/960px-Assortment_of_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"07","category":"坚果种子","filename":"category-07.jpg","title":"Mixed Nuts (Alabama Extension).jpg","author":"Alabama Extension","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"ACES | Janet Guynn","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mixed_Nuts_%28Alabama_Extension%29.jpg/960px-Mixed_Nuts_%28Alabama_Extension%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"08","category":"畜肉","filename":"category-08.jpg","title":"Raw beef steak, 2011.jpg","author":"Jellaluna","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_beef_steak,_2011.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Rohes Rindersteak.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Raw_beef_steak%2C_2011.jpg/960px-Raw_beef_steak%2C_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"09","category":"禽肉","filename":"category-09.jpg","title":"Raw chicken thighs.jpg","author":"gran","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"פרגיות עוף","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"10","category":"乳类","filename":"category-10.jpg","title":"Milk 2.jpg","author":"Daria-Yakovleva","sourceUrl":"https://commons.wikimedia.org/wiki/File:Milk_2.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"picture of milk in jug and glasses","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Milk_2.jpg/1280px-Milk_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"11","category":"蛋类","filename":"category-11.jpg","title":"6-Pack-Chicken-Eggs.jpg","author":"Evan-Amos","sourceUrl":"https://commons.wikimedia.org/wiki/File:6-Pack-Chicken-Eggs.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A six pack of organic chicken eggs, from a New York CSA. Included is a mix of white and brown eggs in a standard egg crate.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/960px-6-Pack-Chicken-Eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"12","category":"水产","filename":"category-12.jpg","title":"Raw salmon fillets.jpg","author":"FULVIO_TOGNON","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_salmon_fillets.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Raw salmon fillets","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Raw_salmon_fillets.jpg/1280px-Raw_salmon_fillets.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"13","category":"婴幼儿食品","filename":"category-13.jpg","title":"Starting solids - homemade baby food in a bowl.jpg","author":"MAKY.OREL","sourceUrl":"https://commons.wikimedia.org/wiki/File:Starting_solids_-_homemade_baby_food_in_a_bowl.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Homemade baby food, combination of potato puree mixed with mashed salmon and boiled soft pieces of vegetable (parsley) in a plastic bowl with a spoon","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Starting_solids_-_homemade_baby_food_in_a_bowl.jpg/960px-Starting_solids_-_homemade_baby_food_in_a_bowl.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"14","category":"小吃甜饼","filename":"category-14.jpg","title":"Koekjestrommel open.jpg","author":"Pudding4brains","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koekjestrommel_open.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Biscuits Location: Netherlands Keywords: --- nl: Koekjes in koekjestrommel Locatie: Nederland Trefwoorden:","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/8/8c/Koekjestrommel_open.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"},{"key":"15","category":"速食","filename":"category-15.jpg","title":"Lobster instant noodle.jpg","author":"Ruocaled","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lobster_instant_noodle.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"a bowl of instant noodles with lobster.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/960px-Lobster_instant_noodle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"16","category":"无酒精饮料","filename":"category-16.jpg","title":"Orange juice 1 edit1.jpg","author":"Agency of the United States Department of Agriculture Edited Version by: Arad","sourceUrl":"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A glass of Orange juice.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"17","category":"含酒精饮料","filename":"category-17.jpg","title":"Wine being poured into a glass.jpg","author":"Fabio Ingrosso","sourceUrl":"https://commons.wikimedia.org/wiki/File:Wine_being_poured_into_a_glass.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"A red wine being poured into a wine glass to serve","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"18","category":"糖蜂蜜蜜饯","filename":"category-18.jpg","title":"Dipper stick and honey in a jar.jpg","author":"Shixart1985","sourceUrl":"https://commons.wikimedia.org/wiki/File:Dipper_stick_and_honey_in_a_jar.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Dipper stick and honey in a jar","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dipper_stick_and_honey_in_a_jar.jpg/960px-Dipper_stick_and_honey_in_a_jar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"19","category":"油脂","filename":"category-19.jpg","title":"Bottle of olive oil.jpg","author":"margenauer from Pixabay","sourceUrl":"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"A glass bottle of olive oil","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Bottle_of_olive_oil.jpg/960px-Bottle_of_olive_oil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"20","category":"调味","filename":"category-20.jpg","title":"Spices (5466679811).jpg","author":"Jules Morgan from Montreal, Canada","sourceUrl":"https://commons.wikimedia.org/wiki/File:Spices_(5466679811).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"spices","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/e/ed/Spices_%285466679811%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"}]`), hv = { class: "vb-food-hub" }, yv = { class: "vb-page-title" }, kv = ["aria-expanded"], wv = { class: "vb-glass vb-food-search-hero" }, $v = { class: "vb-icon-badge" }, _v = { class: "vb-food-search-input" }, Cv = {
  key: 1,
  class: "vb-food-suggestions"
}, Sv = ["onClick"], Av = { class: "vb-recommended" }, Iv = ["onClick"], Ev = {
  key: 0,
  class: "vb-glass vb-food-ask"
}, xv = { class: "vb-section-heading" }, Uv = {
  key: 0,
  class: "vb-comparison-chips"
}, jv = ["onClick"], Dv = { class: "vb-field" }, Rv = { class: "vb-ask-bottom" }, Nv = ["disabled"], Tv = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Pv = {
  key: 2,
  class: "vb-ai-answer"
}, Ov = {
  key: 0,
  class: "vb-data-note"
}, Mv = { class: "vb-answer-foods" }, zv = ["onClick"], Fv = { class: "vb-data-note" }, Lv = { class: "vb-data-note" }, Vv = {
  key: 1,
  class: "vb-compare-bar"
}, Bv = ["onClick"], qv = {
  key: 2,
  class: "vb-data-note",
  role: "status"
}, Gv = { class: "vb-food-results-grid" }, Jv = { class: "vb-section-heading vb-category-heading" }, Hv = { class: "vb-food-category-grid" }, Wv = ["onClick"], Kv = ["src", "alt"], Yv = { class: "vb-food-results-top" }, Xv = { class: "vb-food-filter" }, Qv = { key: 0 }, Zv = ["onClick"], em = { key: 1 }, tm = ["value"], nm = { class: "vb-food-results-grid" }, sm = {
  key: 0,
  class: "vb-glass vb-food-empty"
}, am = {
  key: 1,
  class: "vb-food-pagination",
  "aria-label": "食物列表分页"
}, om = ["disabled"], lm = ["disabled"], im = {
  key: 5,
  class: "vb-food-source-note vb-reference-samples"
}, rm = { class: "vb-reference-sample-list" }, um = ["onClick"], dm = { key: 0 }, cm = { class: "vb-food-source-note" }, vm = ["href"], mm = ["href"], pm = {
  __name: "FoodBrowserPage",
  emits: ["detail"],
  setup(t) {
    const s = U(""), n = U(""), r = U(""), d = U(""), i = U("relevance"), u = U(1), c = U(!1), f = U([]), v = U(""), m = U(!1), C = U(""), h = U(!1), g = U(null), y = U(""), p = kn, _ = new Set(kn.map((se) => se.key)), k = new Set(wa.map((se) => se.key)), E = Y(() => n.value ? wn(n.value).map((se) => se.food).filter((se) => k.has(se.key) && !_.has(se.key)) : []);
    function N(se, I = St.length) {
      return wn(se).map(($) => $.food).filter(($) => _.has($.key)).slice(0, I);
    }
    const M = Y(() => s.value.trim() ? N(s.value, St.length).slice(0, 5) : []), q = (se) => p.filter((I) => I.category === se).length, H = kn.length, B = [...new Map(["白菜", "西兰花", "西红柿", "胡萝卜", "苹果", "香蕉", "蓝莓", "米饭", "牛奶", "鸡蛋", "豆腐", "鸡胸肉"].map((se) => {
      const I = wn(se).map(($) => $.food).filter(($) => _.has($.key));
      return I.find(($) => $.source) || I[0];
    }).filter(Boolean).map((se) => [se.key, se])).values()], P = Y(() => {
      let se = n.value ? N(n.value) : [...p].sort((I, $) => +!I.source - +!$.source);
      return r.value && (se = se.filter((I) => I.category === r.value)), se;
    }), ue = Y(() => [...new Set(P.value.map((se) => se.subcategory))]), ye = Y(() => {
      let se = P.value.filter((I) => !d.value || I.subcategory === d.value);
      if (i.value !== "relevance") {
        const [I, $] = i.value.split(":");
        se = [...se].sort((S, z) => {
          if (I === "name") return S.name.localeCompare(z.name, "zh");
          const O = S.nutrients[I], ee = z.nutrients[I];
          return O == null || ee == null ? +(O == null) - +(ee == null) : ($ === "asc" ? 1 : -1) * (O - ee);
        });
      }
      return se;
    }), _e = Y(() => Math.max(1, Math.ceil(ye.value.length / 12))), Q = Y(() => ye.value.slice((u.value - 1) * 12, u.value * 12));
    be([d, i], () => u.value = 1);
    function Ne(se = s.value) {
      s.value = se.trim(), n.value = s.value, r.value = "", d.value = "", u.value = 1, c.value = !1;
    }
    function ve(se) {
      r.value = se, n.value = "", s.value = "", d.value = "", u.value = 1, i.value = "relevance";
    }
    function fe() {
      r.value = "", n.value = "", s.value = "", d.value = "", u.value = 1;
    }
    function Ae(se) {
      v.value = "", f.value.includes(se) ? f.value = f.value.filter((I) => I !== se) : f.value.length < 2 ? f.value.push(se) : v.value = "每次选择两种食物进行比较。";
    }
    async function Te() {
      if (!(h.value || !C.value.trim())) {
        h.value = !0, y.value = "", g.value = null;
        try {
          g.value = await ut("ask", { question: C.value.trim(), foodIds: f.value });
        } catch (se) {
          y.value = se.message;
        } finally {
          h.value = !1;
        }
      }
    }
    return (se, I) => (a(), o("div", hv, [
      e("div", yv, [
        e("div", null, [
          I[14] || (I[14] = e("h1", null, "食物浏览与查询", -1)),
          e("p", null, l(b(H).toLocaleString()) + " 项有照片的食材与菜式，按名称搜索，打开卡片查看营养与来源。", 1)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet",
          "aria-expanded": m.value,
          onClick: I[0] || (I[0] = ($) => m.value = !m.value)
        }, [
          F(J, {
            name: "sparkles",
            size: 17
          }),
          I[15] || (I[15] = T("问 AI", -1))
        ], 8, kv)
      ]),
      e("section", wv, [
        e("span", $v, [
          F(J, {
            name: "search",
            size: 23
          })
        ]),
        I[18] || (I[18] = e("div", null, [
          e("h2", null, "今天想了解哪一种食物？")
        ], -1)),
        e("form", {
          class: "vb-food-search-form",
          onSubmit: I[3] || (I[3] = dt(($) => Ne(), ["prevent"]))
        }, [
          e("div", _v, [
            F(J, {
              name: "search",
              size: 19
            }),
            oe(e("input", {
              "onUpdate:modelValue": I[1] || (I[1] = ($) => s.value = $),
              type: "search",
              placeholder: "试试香蕉、西红柿、鸡胸肉…",
              "aria-label": "食物查询关键词",
              autocomplete: "off",
              onFocus: I[2] || (I[2] = ($) => c.value = !0)
            }, null, 544), [
              [he, s.value]
            ]),
            s.value ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "vb-icon-button",
              "aria-label": "清空食物查询",
              onClick: fe
            }, [
              F(J, {
                name: "close",
                size: 15
              })
            ])) : w("", !0),
            c.value && M.value.length ? (a(), o("div", Cv, [
              (a(!0), o(V, null, W(M.value, ($) => (a(), o("button", {
                key: $.key,
                type: "button",
                onClick: (S) => Ne($.name)
              }, [
                T(l($.name), 1),
                e("small", null, l($.state), 1)
              ], 8, Sv))), 128))
            ])) : w("", !0)
          ]),
          I[16] || (I[16] = e("button", {
            class: "vb-button vb-button-primary",
            type: "submit"
          }, "搜索", -1))
        ], 32),
        e("div", Av, [
          I[17] || (I[17] = e("span", null, "推荐搜索", -1)),
          (a(), o(V, null, W(["香蕉", "白菜", "燕麦", "鸡胸肉", "鸡蛋"], ($) => e("button", {
            key: $,
            type: "button",
            onClick: (S) => Ne($)
          }, l($), 9, Iv)), 64))
        ])
      ]),
      m.value ? (a(), o("section", Ev, [
        e("div", xv, [
          I[19] || (I[19] = e("div", null, [
            e("span", { class: "vb-small-label" }, "以数据库为依据"),
            e("h2", null, "问问 AI，读懂食物数据")
          ], -1)),
          F(J, { name: "sparkles" })
        ]),
        I[23] || (I[23] = e("p", { class: "vb-data-note" }, "问题与相关数据库条目会发送给维衡 AI。数值来自食物库，AI 负责解释。", -1)),
        f.value.length ? (a(), o("div", Uv, [
          (a(!0), o(V, null, W(f.value, ($) => (a(), o("button", {
            key: $,
            type: "button",
            onClick: (S) => Ae($)
          }, l(b(de)[$].name) + " ×", 9, jv))), 128))
        ])) : w("", !0),
        e("form", {
          onSubmit: dt(Te, ["prevent"])
        }, [
          e("label", Dv, [
            I[20] || (I[20] = T("你的问题", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": I[4] || (I[4] = ($) => C.value = $),
              maxlength: "600",
              rows: "2",
              placeholder: "100 克香蕉大约有多少热量？或先选两种食物，问问蛋白质的区别。"
            }, null, 512), [
              [he, C.value]
            ])
          ]),
          e("div", Rv, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: I[5] || (I[5] = ($) => C.value = f.value.length === 2 ? "这两种食物的蛋白质有什么区别？" : "100 克香蕉大约有多少热量？")
            }, "填入示例问题"),
            e("button", {
              type: "submit",
              class: "vb-button vb-button-primary",
              disabled: h.value || !C.value.trim()
            }, l(h.value ? "正在查询与分析…" : "发送问题"), 9, Nv)
          ])
        ], 32),
        y.value ? (a(), o("p", Tv, l(y.value), 1)) : w("", !0),
        g.value ? (a(), o("div", Pv, [
          I[21] || (I[21] = e("h3", null, "数据库数值", -1)),
          g.value.database.length ? w("", !0) : (a(), o("p", Ov, "没有匹配的数据库条目，暂无精确营养数值。")),
          e("div", Mv, [
            (a(!0), o(V, null, W(g.value.database, ($) => (a(), o("button", {
              key: $.id,
              type: "button",
              onClick: (S) => se.$emit("detail", $.id)
            }, [
              e("strong", null, l($.name) + " →", 1),
              e("span", null, l($.grams) + " 克可食部 · 热量 " + l(b(rt)($.portion.energy)) + l($.portion.energy != null ? " kcal" : "") + " · 蛋白质 " + l(b(rt)($.portion.protein)) + l($.portion.protein != null ? " g" : ""), 1),
              e("small", null, l($.source?.name || "原有目录，暂无成分数据"), 1)
            ], 8, zv))), 128))
          ]),
          I[22] || (I[22] = e("h3", null, "AI 解释", -1)),
          e("p", null, l(g.value.answer.summary), 1),
          e("p", null, l(g.value.answer.explanation), 1),
          e("p", Fv, l(g.value.answer.limitations), 1),
          e("small", Lv, l(b(kt)(g.value.model)) + " · " + l(new Date(g.value.generatedAt).toLocaleString()), 1)
        ])) : w("", !0)
      ])) : w("", !0),
      f.value.length ? (a(), o("div", Vv, [
        e("span", null, "已选 " + l(f.value.length) + " 种食物", 1),
        (a(!0), o(V, null, W(f.value, ($) => (a(), o("button", {
          key: $,
          onClick: (S) => Ae($)
        }, l(b(de)[$].name) + " ×", 9, Bv))), 128)),
        e("button", {
          class: "vb-text-button",
          onClick: I[6] || (I[6] = ($) => {
            m.value = !0, C.value = "这两种食物的蛋白质有什么区别？";
          })
        }, "问 AI 比较 →")
      ])) : w("", !0),
      v.value ? (a(), o("p", qv, l(v.value), 1)) : w("", !0),
      !r.value && !n.value ? (a(), o(V, { key: 3 }, [
        I[25] || (I[25] = e("div", { class: "vb-section-heading" }, [
          e("div", null, [
            e("h2", null, "常见食物")
          ])
        ], -1)),
        e("div", Gv, [
          (a(), o(V, null, W(B, ($) => F(ks, {
            key: $.key,
            food: $,
            compared: f.value.includes($.key),
            onDetail: I[7] || (I[7] = (S) => se.$emit("detail", S)),
            onCompare: Ae
          }, null, 8, ["food", "compared"])), 64))
        ]),
        e("div", Jv, [
          e("div", null, [
            I[24] || (I[24] = e("h2", null, "按类别探索", -1)),
            e("p", null, l(b(p).length.toLocaleString()) + " 项食材与菜式，每项都有直接展示的真实照片。", 1)
          ])
        ]),
        e("div", Hv, [
          (a(!0), o(V, null, W(b($a).filter(($) => q($.id) > 0), ($) => (a(), o("button", {
            key: $.id,
            type: "button",
            class: "vb-food-category-card",
            onClick: (S) => ve($.id)
          }, [
            e("img", {
              src: $.image,
              alt: $.name + "分类示意图",
              loading: "lazy"
            }, null, 8, Kv),
            e("span", null, [
              e("small", null, l(q($.id).toLocaleString()) + " 种食物", 1),
              e("strong", null, l($.name), 1),
              e("em", null, [
                T(l($.description) + " ", 1),
                F(J, {
                  name: "arrow",
                  size: 16
                })
              ])
            ])
          ], 8, Wv))), 128))
        ]),
        I[26] || (I[26] = e("p", { class: "vb-photo-library-note" }, "照片已随网站保存。图片作者与许可可以在详情中查看；有可靠成分样本的食物显示营养值，其余保持未知。", -1))
      ], 64)) : (a(), o(V, { key: 4 }, [
        e("div", Yv, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: fe
          }, [
            F(J, {
              name: "back",
              size: 15
            }),
            I[27] || (I[27] = T("分类总览", -1))
          ]),
          e("h2", null, l(r.value ? b(rs)[r.value].name : "“" + n.value + "”的食物照片与营养资料"), 1),
          e("span", null, l(ye.value.length.toLocaleString()) + " 个结果 · 每 100 克可食部", 1)
        ]),
        e("div", Xv, [
          ue.value.length <= 10 ? (a(), o("div", Qv, [
            e("button", {
              class: $e({ selected: !d.value }),
              onClick: I[8] || (I[8] = ($) => d.value = "")
            }, "全部", 2),
            (a(!0), o(V, null, W(ue.value, ($) => (a(), o("button", {
              key: $,
              class: $e({ selected: d.value === $ }),
              onClick: (S) => d.value = $
            }, l($), 11, Zv))), 128))
          ])) : (a(), o("label", em, [
            I[29] || (I[29] = T("筛选", -1)),
            oe(e("select", {
              "onUpdate:modelValue": I[9] || (I[9] = ($) => d.value = $),
              "aria-label": "食物类型筛选"
            }, [
              I[28] || (I[28] = e("option", { value: "" }, "全部类型", -1)),
              (a(!0), o(V, null, W(ue.value, ($) => (a(), o("option", {
                key: $,
                value: $
              }, l($), 9, tm))), 128))
            ], 512), [
              [ze, d.value]
            ])
          ])),
          e("label", null, [
            I[31] || (I[31] = T("排序", -1)),
            oe(e("select", {
              "onUpdate:modelValue": I[10] || (I[10] = ($) => i.value = $),
              "aria-label": "食物营养指标排序"
            }, [...I[30] || (I[30] = [
              ma('<option value="relevance">默认顺序</option><option value="energy:asc">热量从低到高</option><option value="energy:desc">热量从高到低</option><option value="protein:desc">蛋白质从高到低</option><option value="fiber:desc">膳食纤维从高到低</option><option value="name:asc">名称</option>', 6)
            ])], 512), [
              [ze, i.value]
            ])
          ])
        ]),
        e("div", nm, [
          (a(!0), o(V, null, W(Q.value, ($) => (a(), ce(ks, {
            key: $.key,
            food: $,
            compared: f.value.includes($.key),
            onDetail: I[11] || (I[11] = (S) => se.$emit("detail", S)),
            onCompare: Ae
          }, null, 8, ["food", "compared"]))), 128))
        ]),
        ye.value.length ? w("", !0) : (a(), o("div", sm, [
          F(J, {
            name: "search",
            size: 34
          }),
          I[32] || (I[32] = e("h2", null, "没有找到匹配的食物", -1)),
          I[33] || (I[33] = e("p", null, "试试常见中文名、英文原名或类别名称。", -1)),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: fe
          }, "返回食物总览")
        ])),
        _e.value > 1 ? (a(), o("nav", am, [
          e("button", {
            disabled: u.value === 1,
            onClick: I[12] || (I[12] = ($) => u.value--)
          }, "上一页", 8, om),
          e("span", null, "第 " + l(u.value) + " / " + l(_e.value) + " 页", 1),
          e("button", {
            disabled: u.value === _e.value,
            onClick: I[13] || (I[13] = ($) => u.value++)
          }, "下一页", 8, lm)
        ])) : w("", !0)
      ], 64)),
      n.value && E.value.length ? (a(), o("details", im, [
        e("summary", null, "其他营养数据样本 · " + l(E.value.length.toLocaleString()) + " 条", 1),
        I[34] || (I[34] = e("p", null, "细分品种、品牌和加工状态的原始成分样本仍保留。请按你实际食用的食物选择；这些数据样本可能没有单独配图。", -1)),
        e("div", rm, [
          (a(!0), o(V, null, W(E.value.slice(0, 80), ($) => (a(), o("button", {
            key: $.key,
            type: "button",
            onClick: (S) => se.$emit("detail", $.key)
          }, [
            e("strong", null, l($.name), 1),
            e("span", null, l($.source?.name || "食物记录目录") + " · 查看数据 →", 1)
          ], 8, um))), 128))
        ]),
        E.value.length > 80 ? (a(), o("p", dm, "当前显示前80条，请增加名称或加工状态关键词缩小范围。")) : w("", !0)
      ])) : w("", !0),
      e("details", cm, [
        I[35] || (I[35] = e("summary", null, "数据口径与图片署名", -1)),
        I[36] || (I[36] = e("p", null, "营养数据来自 USDA SR28（2016 年 5 月修订，公有领域），展示的是对应品种、生熟和加工状态的数据库样本。原目录中没有准确对应的数据保持缺失，不能视为 0。旧记录需确认具体参考条目后参与营养计算。分类结构参考 HowToEat。食物卡片直接使用固定保存的真实照片，不在用户浏览时自动选择搜索引擎结果。照片与名称关联依据来自具体图片说明、百科食物条目或逐项绑定；作者、来源和许可保留在详情中。食材参考照片不证明营养样本具体品牌或品种；扩展样本保留完整英文描述，中文为食材类别提示；校园混合菜尚无配方时保持营养未知。", -1)),
        I[37] || (I[37] = e("p", null, "碳水采用差减法，含膳食纤维；维 A 为 μg RAE，叶酸为 μg DFE。配方、产地和做法会造成差异。婴幼儿食品类仅为成分查询，不提供婴幼儿膳食推荐。", -1)),
        I[38] || (I[38] = e("p", null, "每项食物照片的作者、原图链接和许可均在食物详情中显示。", -1)),
        I[39] || (I[39] = e("p", null, "分类总览图片：", -1)),
        e("ul", null, [
          (a(!0), o(V, null, W(b(gv), ($) => (a(), o("li", {
            key: $.key
          }, [
            T(l(b(rs)[$.key]?.name) + "：", 1),
            e("a", {
              href: $.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, l($.title), 9, vm),
            T(" · " + l($.author) + " · ", 1),
            e("a", {
              href: $.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, l($.license), 9, mm),
            T(" · " + l($.modifications), 1)
          ]))), 128))
        ])
      ])
    ]));
  }
};
function bm(t) {
  return t instanceof Error ? t.message : "Agent 暂时无法完成，请稍后重试。";
}
function fm() {
  const t = U(""), s = U((/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE")), n = U("lunch"), r = U(null), d = U(""), i = U(!1), u = U([]);
  async function c(v, m, C = {}) {
    if (i.value) return;
    d.value = "", r.value = null, i.value = !0, u.value = [];
    const h = v ? {
      sex: v.sex,
      age: v.age,
      height: v.height,
      weight: v.weight,
      activity: v.activity,
      ageMonths: v.ageMonths,
      physiologicalStage: v.physiologicalStage
    } : null;
    try {
      r.value = await Ya({
        goal: t.value.slice(0, 500),
        date: s.value,
        meal: n.value,
        profile: h,
        conditions: C.conditions,
        recordContext: C.recordContext,
        ...m ? {
          personalization: {
            preferences: m.preferences?.slice(0, 200),
            safetyFlags: m.safetyFlags?.slice(0, 4)
          }
        } : {}
      }, (g) => u.value.push(g));
    } catch (g) {
      d.value = bm(g);
    } finally {
      i.value = !1;
    }
  }
  function f() {
    r.value = null, d.value = "", u.value = [];
  }
  return { goal: t, date: s, meal: n, response: r, error: d, busy: i, progress: u, run: c, clear: f };
}
const gm = [
  ["花生", "peanut", "peanuts", "groundnut"],
  ["奶", "牛奶", "乳", "乳制品", "奶制品", "dairy", "milk", "cheese", "yogurt", "yoghurt", "cream", "butter"],
  ["蛋", "鸡蛋", "egg", "eggs"],
  ["海鲜", "seafood", "鱼虾蟹贝", "鱼", "虾", "蟹", "贝", "fish", "shrimp", "prawn", "crab", "clam", "oyster", "salmon", "tuna", "cod", "squid", "mussel"],
  ["肉类", "肉", "牛肉", "猪肉", "鸡肉", "羊肉", "禽", "beef", "pork", "chicken", "lamb", "turkey", "duck", "meat"],
  ["香菜", "coriander", "cilantro"],
  ["大豆", "豆制品", "soy", "tofu"],
  ["小麦", "wheat"],
  ["坚果", "nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"]
], In = (t, s = 300) => typeof t == "string" ? t.trim().slice(0, s) : "";
function En(t = {}) {
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("就餐条件格式不正确。");
  const s = t.budget === null || t.budget === void 0 || t.budget === "" ? null : Number(t.budget);
  if (s !== null && (!Number.isFinite(s) || s <= 0 || s > 1e3)) throw new Error("预算需为0以上、1000元以内。");
  const n = (Array.isArray(t.avoids) ? t.avoids.join("、") : In(t.avoids)).split(/[,，、;；\n]+/).map((i) => i.trim().replace(/^(不吃|不要|回避|避免|忌口[:：]?)/, "").trim()).filter(Boolean);
  if (n.length > 12 || n.some((i) => i.length > 30)) throw new Error("回避项最多12项，每项不超过30字。");
  const r = t.availableFoods ?? [];
  if (!Array.isArray(r) || r.length > 12) throw new Error("可选食物最多12项。");
  const d = r.map((i) => {
    const u = de[i?.foodId], c = Number(i?.grams), f = i?.price === null || i?.price === void 0 || i?.price === "" ? null : Number(i.price);
    if (!u || !Number.isFinite(c) || c < 0.1 || c > 5e3 || f !== null && (!Number.isFinite(f) || f < 0 || f > 1e3)) throw new Error("请核对可选食物、份量和价格。");
    return { foodId: u.key, name: u.name, grams: c, price: f };
  });
  if (new Set(d.map((i) => i.foodId)).size !== d.length) throw new Error("可选食物不能重复，请修改已有条目的份量。");
  return { budget: s, avoids: [...new Set(n)], preferences: In(t.preferences, 200), exercise: In(t.exercise, 200), availableFoods: d, onlyAvailable: d.length > 0 && t.onlyAvailable !== !1 };
}
function na(t, s = []) {
  const n = [t?.name, t?.source?.description, ...t?.aliases || []].join(" ").toLowerCase(), r = Ht(n);
  return s.filter((d) => {
    const i = /* @__PURE__ */ new Set([d]);
    for (const u of gm) if (u.some((c) => Ht(c) === Ht(d))) for (const c of u) i.add(c);
    return [...i].some((u) => /^[a-z ]+$/i.test(u) ? new RegExp("\\b" + u.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b", "i").test(n) : r.includes(Ht(u)));
  });
}
function ws(t, s) {
  return !!t && !["13", "17"].includes(t.category) && !na(t, s.avoids).length && (!s.onlyAvailable || s.availableFoods.some((n) => n.foodId === t.key));
}
const hm = {
  class: "vb-glass vb-agent-card",
  "aria-labelledby": "meal-agent-title"
}, ym = { class: "vb-agent-heading" }, km = { class: "vb-icon-badge" }, wm = { class: "vb-campus-fields" }, $m = ["max", "disabled"], _m = ["disabled"], Cm = ["value"], Sm = ["disabled"], Am = ["disabled"], Im = { class: "vb-analysis-tabs" }, Em = ["disabled"], xm = ["disabled", "onClick"], Um = { class: "vb-more-conditions" }, jm = { class: "vb-agent-goal" }, Dm = ["disabled"], Rm = { class: "vb-campus-fields" }, Nm = ["disabled"], Tm = ["disabled"], Pm = { class: "vb-campus-candidates" }, Om = { class: "vb-candidate-search" }, Mm = ["disabled"], zm = ["disabled"], Fm = ["value"], Lm = ["disabled"], Vm = { class: "vb-candidate-list" }, Bm = ["onUpdate:modelValue", "disabled"], qm = ["onUpdate:modelValue", "disabled"], Gm = ["disabled", "onClick"], Jm = {
  key: 0,
  class: "vb-agent-context-optin"
}, Hm = ["disabled"], Wm = { class: "vb-agent-context-optin" }, Km = ["disabled"], Ym = { class: "vb-agent-context-optin" }, Xm = ["disabled"], Qm = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, Zm = { class: "vb-agent-submit-row" }, ep = ["disabled"], tp = {
  key: 0,
  class: "vb-loading-ring"
}, np = {
  key: 0,
  class: "vb-agent-progress",
  role: "status",
  "aria-live": "polite"
}, sp = { key: 0 }, ap = {
  key: 1,
  class: "vb-agent-error",
  role: "alert"
}, op = ["disabled"], lp = {
  key: 2,
  class: "vb-agent-error",
  role: "status"
}, ip = { key: 0 }, rp = ["disabled", "onClick"], up = {
  key: 3,
  class: "vb-agent-plan"
}, dp = {
  key: 0,
  class: "vb-data-note"
}, cp = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, vp = {
  key: 2,
  class: "vb-agent-decision",
  "aria-label": "Agent 决策依据"
}, mp = { class: "vb-agent-decision-grid" }, pp = { key: 0 }, bp = { key: 1 }, fp = { class: "vb-agent-plan-heading" }, gp = { class: "vb-eyebrow" }, hp = { key: 3 }, yp = { class: "vb-data-note" }, kp = { key: 0 }, wp = { key: 1 }, $p = { class: "vb-agent-items" }, _p = { class: "vb-agent-item-title" }, Cp = ["onClick"], Sp = ["onClick"], Ap = {
  key: 0,
  class: "vb-candidate-search"
}, Ip = ["value"], Ep = ["disabled", "onClick"], xp = { key: 0 }, Up = { class: "vb-agent-grams" }, jp = ["value", "onInput"], Dp = { class: "vb-data-note" }, Rp = { class: "vb-agent-evidence" }, Np = { class: "vb-agent-source" }, Tp = ["href"], Pp = { key: 1 }, Op = { key: 0 }, Mp = {
  key: 6,
  class: "vb-agent-decision"
}, zp = {
  key: 7,
  class: "vb-agent-notes"
}, Fp = {
  key: 8,
  class: "vb-agent-notes is-caution"
}, Lp = { class: "vb-agent-trace" }, Vp = { class: "vb-agent-confirm" }, Bp = ["disabled"], qp = {
  __name: "MealPlanningAgent",
  props: { profile: Object, nutrition: Object, preferences: String, flags: Array, records: Array },
  emits: ["confirm"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = Mn("pushUndo", () => {
    }), { goal: i, date: u, meal: c, response: f, error: v, busy: m, progress: C, run: h, clear: g } = fm();
    i.value = "结合我的就餐条件，安排一份食物多样、方便选择的下一餐";
    const y = Mt({ budget: "", avoids: "", preferences: n.preferences || "", exercise: "", availableFoods: [], onlyAvailable: !0 }), p = U(-1), _ = U(""), k = U(!1), E = U(!1), N = U(!0), M = U(!1), q = U(""), H = U(""), B = U(""), P = U(""), ue = [["breakfast", "早餐"], ["lunch", "午餐"], ["dinner", "晚餐"], ["snack", "加餐"]], ye = Y(() => B.value.trim() ? cn(B.value, 8) : []), _e = Y(() => yt((n.records || []).find((G) => G.date === u.value))), Q = Y(() => f.value?.status === "ready" ? f.value : null), Ne = Y(() => (Q.value?.plan.items || []).map((G, j) => ({ id: "agent-" + j, foodId: G.foodId, name: G.name, grams: G.grams, meal: G.meal, group: de[G.foodId]?.group || "snacks", source: "catalogue", estimated: !0, referenceConfirmed: !0 }))), ve = Y(() => Q.value?.cost || null), fe = U(!1);
    let Ae = null, Te = 0;
    Me(() => {
      clearTimeout(Ae), Te++;
    });
    const se = Y(() => !Q.value || fe.value || Q.value.validation?.valid === !1 || !Q.value.confirmationId || !Q.value.plan.items.length || ve.value?.status === "over_budget");
    be([i, u, c, y, N, M, () => n.profile, () => n.records], () => {
      !m.value && f.value && g(), k.value = !1;
    }, { deep: !0 }), be(() => n.preferences, (G) => y.preferences = G || "");
    function I() {
      const G = de[P.value];
      if (q.value = "", !!G) {
        if (y.availableFoods.some((j) => j.foodId === G.key)) {
          q.value = "该食物已在备选中，请直接修改份量。";
          return;
        }
        if (y.availableFoods.length >= 12) {
          q.value = "最多加入12项备选食物。";
          return;
        }
        y.availableFoods.push({ foodId: G.key, name: G.name, grams: 100, price: "" }), P.value = "", B.value = "";
      }
    }
    async function $(G = null) {
      if (qe("plan")) return;
      q.value = "", k.value = !1, E.value = !1;
      let j;
      try {
        await Xe(y.availableFoods.map((Se) => Se.foodId));
        const Z = { ...y, availableFoods: y.availableFoods.map((Se) => ({ ...Se })) };
        G?.id === "expand_foods" && (Z.onlyAvailable = !1), G?.id === "review_avoids" && (Z.avoids = ""), G?.id === "review_budget" && (Z.budget = ""), H.value = G?.id ? `本次仅按“${G.label}”重解；原条件未改动。` : "", j = En(Z);
        const ae = j.availableFoods.find((Se) => na(de[Se.foodId], j.avoids).length);
        if (ae && j.onlyAvailable) throw Error("备选食物“" + ae.name + "”命中回避项，请先移除或修改条件。");
      } catch (Z) {
        q.value = Z.message;
        return;
      }
      const D = ke();
      await h(n.profile, M.value ? { safetyFlags: (n.flags || []).filter((Z) => ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"].includes(Z)) } : void 0, { conditions: j, ...N.value ? { recordContext: { date: u.value, entries: _e.value.map((Z) => ({ foodId: Z.foodId, name: Z.name, grams: Z.grams, meal: Z.meal, referenceConfirmed: Z.referenceConfirmed })) } } : {} }), D === ke() && f.value?.status === "ready" && dn(D, "plan");
    }
    function S() {
      se.value || k.value || (k.value = !0, r("confirm", { confirmationId: Q.value.confirmationId, date: Q.value.date, meal: Q.value.meal, items: Q.value.plan.items, onResult: (G) => {
        k.value = G.ok, G.ok || (q.value = G.error || "加入草稿失败，请重试。");
      } }));
    }
    function z() {
      const G = Q.value;
      if (!G) return;
      E.value = !0, fe.value = !0, G.confirmationId = null, G.validation = { ...G.validation, valid: !1 }, G.cost = null, G.intake = null, G.comparison = [];
      for (const D of G.plan.items) D.portion = { energy: null, protein: null, carbs: null, fat: null };
      const j = ++Te;
      clearTimeout(Ae), Ae = setTimeout(async () => {
        if (!G.plan.items.length) {
          fe.value = !1, q.value = "方案至少需要一项食物。";
          return;
        }
        try {
          const D = await ut("meal-recalculate", { items: G.plan.items.map((Z) => ({ foodId: Z.foodId, grams: Z.grams })), conditions: G.conditions, profile: n.profile });
          if (j !== Te || Q.value !== G) return;
          G.validation = D.validation, G.cost = D.cost, G.intake = D.intake || null, G.comparison = D.comparison || [], G.confirmationId = D.confirmationId;
          for (const Z of G.plan.items) {
            const ae = D.items?.find((Se) => Se.foodId === Z.foodId);
            ae && Object.assign(Z, ae);
          }
          q.value = D.status === "invalid" ? D.validation.errors.join("；") : "";
        } catch (D) {
          j === Te && (q.value = D.message || "方案重新计算失败，请重试。");
        } finally {
          j === Te && (fe.value = !1);
        }
      }, 350);
    }
    function O(G, j) {
      !Q.value || k.value || (Q.value.plan.items[G].grams = Number(j), z());
    }
    function ee(G) {
      const j = Q.value;
      if (!j || k.value) return;
      const [D] = j.plan.items.splice(G, 1);
      D && (z(), d({ label: "移除方案食物", restore: () => {
        Q.value === j && (j.plan.items.splice(G, 0, D), z());
      } }));
    }
    const le = Y(() => {
      let G;
      try {
        G = En(y);
      } catch {
        return [];
      }
      return (G.availableFoods.length && G.onlyAvailable ? G.availableFoods.map((D) => de[D.foodId]) : St).filter((D) => D && !D.__summary && D.source && ws(D, G) && !Q.value?.plan.items.some((Z) => Z.foodId === D.key)).slice(0, 60);
    });
    async function re(G) {
      const j = _.value, D = Q.value, Z = de[j];
      if (!D || !Z || !le.value.some((Se) => Se.key === j)) return;
      try {
        if (await Xe([j]), Q.value !== D || !ws(Z, En(y))) return;
      } catch (Se) {
        q.value = Se.message || "食物详情读取失败，请重试。";
        return;
      }
      const ae = D.plan.items[G];
      ae && (D.plan.items[G] = { ...ae, foodId: Z.key, name: Z.name, portion: { energy: null, protein: null, carbs: null, fat: null }, reason: "用户从符合当前回避条件的目录中替换；份量沿用，请核对。", sourceName: Z.source?.name || "", source: Z.source?.id || "", missing: ["energy", "protein", "carbs", "fat"].filter((Se) => typeof Z.nutrients?.[Se] != "number") }, z(), p.value = -1, _.value = "");
    }
    const ge = (G) => typeof G == "number" && Number.isFinite(G) ? G.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) : "暂无数据", pe = Y(() => {
      const G = Q.value;
      return G ? [G.plan.title, E.value ? "当前调整后的食物与份量" : G.plan.summary, ...(G.plan.cautions || []).slice(0, 2).map((j) => "需要核对：" + j), ...(G.plan.items || []).map((j) => j.name + " " + j.grams + "克")].join("。") : "";
    });
    return (G, j) => (a(), o("section", hm, [
      e("header", ym, [
        e("span", km, [
          F(J, {
            name: "sparkles",
            size: 21
          })
        ]),
        j[15] || (j[15] = e("div", null, [
          e("h2", { id: "meal-agent-title" }, "安排我的下一餐"),
          e("p", null, "说清预算和回避项，结合你的备选食物检索与计算。方案先核对，实际吃过后再记录。")
        ], -1))
      ]),
      e("form", {
        class: "vb-agent-form",
        onSubmit: dt($, ["prevent"])
      }, [
        e("div", wm, [
          e("label", null, [
            j[16] || (j[16] = T("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": j[0] || (j[0] = (D) => gn(u) ? u.value = D : null),
              type: "date",
              max: b(Ee)(),
              disabled: b(m)
            }, null, 8, $m), [
              [he, b(u)]
            ])
          ]),
          e("label", null, [
            j[17] || (j[17] = T("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": j[1] || (j[1] = (D) => gn(c) ? c.value = D : null),
              disabled: b(m)
            }, [
              (a(), o(V, null, W(ue, ([D, Z]) => e("option", {
                key: D,
                value: D
              }, l(Z), 9, Cm)), 64))
            ], 8, _m), [
              [ze, b(c)]
            ])
          ]),
          e("label", null, [
            j[18] || (j[18] = T("预算（元，可选）", -1)),
            oe(e("input", {
              "onUpdate:modelValue": j[2] || (j[2] = (D) => y.budget = D),
              type: "number",
              min: "0.01",
              max: "1000",
              step: "0.01",
              placeholder: "例如20",
              disabled: b(m)
            }, null, 8, Sm), [
              [he, y.budget]
            ])
          ]),
          e("label", null, [
            j[19] || (j[19] = T("不吃的食物", -1)),
            oe(e("input", {
              "onUpdate:modelValue": j[3] || (j[3] = (D) => y.avoids = D),
              maxlength: "300",
              placeholder: "例如花生、香菜，用逗号分开",
              disabled: b(m)
            }, null, 8, Am), [
              [he, y.avoids]
            ])
          ])
        ]),
        e("div", Im, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: b(m),
            onClick: j[4] || (j[4] = (D) => y.budget = "15")
          }, "预算15元", 8, Em),
          (a(), o(V, null, W(["清淡", "素食偏好"], (D) => e("button", {
            key: D,
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: b(m),
            onClick: (Z) => y.preferences = D
          }, l(D), 9, xm)), 64)),
          e("span", null, "已选偏好：" + l(y.preferences || "未设置"), 1)
        ]),
        e("details", Um, [
          j[29] || (j[29] = e("summary", null, "更多条件 · 目标、口味、运动与备选食物", -1)),
          e("label", jm, [
            j[20] || (j[20] = e("span", null, "这餐想怎么安排？", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": j[5] || (j[5] = (D) => gn(i) ? i.value = D : null),
              rows: "2",
              maxlength: "500",
              disabled: b(m),
              placeholder: "例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐"
            }, null, 8, Dm), [
              [he, b(i)]
            ])
          ]),
          e("div", Rm, [
            e("label", null, [
              j[21] || (j[21] = T("口味与饮食偏好", -1)),
              oe(e("input", {
                "onUpdate:modelValue": j[6] || (j[6] = (D) => y.preferences = D),
                maxlength: "200",
                placeholder: "例如清淡、喜欢家常菜",
                disabled: b(m)
              }, null, 8, Nm), [
                [he, y.preferences]
              ])
            ]),
            e("label", null, [
              j[22] || (j[22] = T("运动情况（可选）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": j[7] || (j[7] = (D) => y.exercise = D),
                maxlength: "200",
                placeholder: "例如今天散步；仅作背景，不自动开运动营养处方",
                disabled: b(m)
              }, null, 8, Tm), [
                [he, y.exercise]
              ])
            ])
          ]),
          e("details", Pm, [
            j[27] || (j[27] = e("summary", null, "我能买到的食物与价格（可选）", -1)),
            j[28] || (j[28] = e("p", null, "从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。", -1)),
            e("div", Om, [
              oe(e("input", {
                "onUpdate:modelValue": j[8] || (j[8] = (D) => B.value = D),
                "aria-label": "搜索备选食物",
                placeholder: "搜索米饭、鸡肉、豆腐…",
                disabled: b(m),
                onInput: j[9] || (j[9] = (D) => P.value = "")
              }, null, 40, Mm), [
                [he, B.value]
              ]),
              oe(e("select", {
                "onUpdate:modelValue": j[10] || (j[10] = (D) => P.value = D),
                "aria-label": "选择具体食物",
                disabled: b(m) || !ye.value.length
              }, [
                j[23] || (j[23] = e("option", {
                  value: "",
                  disabled: ""
                }, "选择具体品种与状态", -1)),
                (a(!0), o(V, null, W(ye.value, (D) => (a(), o("option", {
                  key: D.key,
                  value: D.key
                }, l(D.name), 9, Fm))), 128))
              ], 8, zm), [
                [ze, P.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: b(m) || !P.value,
                onClick: I
              }, "加入备选", 8, Lm)
            ]),
            e("div", Vm, [
              (a(!0), o(V, null, W(y.availableFoods, (D, Z) => (a(), o("article", {
                key: D.foodId
              }, [
                e("strong", null, l(D.name), 1),
                e("label", null, [
                  j[24] || (j[24] = T("这份可食部（克）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ae) => D.grams = ae,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    disabled: b(m)
                  }, null, 8, Bm), [
                    [
                      he,
                      D.grams,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("label", null, [
                  j[25] || (j[25] = T("这份已知价格（元）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ae) => D.price = ae,
                    type: "number",
                    min: "0",
                    max: "1000",
                    step: "0.01",
                    placeholder: "未知则留空",
                    disabled: b(m)
                  }, null, 8, qm), [
                    [he, D.price]
                  ])
                ]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  disabled: b(m),
                  onClick: (ae) => y.availableFoods.splice(Z, 1)
                }, "移除", 8, Gm)
              ]))), 128))
            ]),
            y.availableFoods.length ? (a(), o("label", Jm, [
              oe(e("input", {
                "onUpdate:modelValue": j[11] || (j[11] = (D) => y.onlyAvailable = D),
                type: "checkbox",
                disabled: b(m)
              }, null, 8, Hm), [
                [gt, y.onlyAvailable]
              ]),
              j[26] || (j[26] = e("span", null, "仅从这些备选食物中规划", -1))
            ])) : w("", !0)
          ])
        ]),
        e("label", Wm, [
          oe(e("input", {
            "onUpdate:modelValue": j[12] || (j[12] = (D) => N.value = D),
            type: "checkbox",
            disabled: b(m)
          }, null, 8, Km), [
            [gt, N.value]
          ]),
          e("span", null, [
            T("使用所选日期的 " + l(_e.value.length) + " 项已记录食物", 1),
            j[30] || (j[30] = e("small", null, "只发送食物、克数和餐次；备注、照片与聊天不随本次请求发送。", -1))
          ])
        ]),
        e("label", Ym, [
          oe(e("input", {
            "onUpdate:modelValue": j[13] || (j[13] = (D) => M.value = D),
            type: "checkbox",
            disabled: b(m)
          }, null, 8, Xm), [
            [gt, M.value]
          ]),
          j[31] || (j[31] = e("span", null, [
            T("本次附带我已选择的安全提醒"),
            e("small", null, "用于提示核对，不生成疾病或特殊生理人群的营养处方。")
          ], -1))
        ]),
        j[32] || (j[32] = e("p", { class: "vb-data-note" }, "点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。", -1)),
        q.value ? (a(), o("p", Qm, l(q.value), 1)) : w("", !0),
        e("div", Zm, [
          F(Xn, { kind: "plan" }),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: b(m) || !b(i).trim() || b(qe)("plan")
          }, [
            b(m) ? (a(), o("span", tp)) : (a(), ce(J, {
              key: 1,
              name: "sparkles",
              size: 16
            })),
            T(l(b(m) ? "正在等待真实检索与计算…" : Q.value ? "按当前条件重新规划" : "生成待确认方案"), 1)
          ], 8, ep)
        ])
      ], 32),
      b(m) || b(C).length ? (a(), o("div", np, [
        e("div", null, [
          e("strong", null, l(b(m) ? "正在执行；仅展示已完成步骤" : "本次实际执行记录"), 1),
          b(m) ? (a(), o("p", sp, "模型响应需要一些时间，完成的工具步骤会陆续显示。")) : w("", !0),
          e("ol", null, [
            (a(!0), o(V, null, W(b(C), (D, Z) => (a(), o("li", { key: Z }, [
              e("strong", null, l(D.label), 1),
              T(" · " + l(D.resultSummary), 1)
            ]))), 128))
          ])
        ])
      ])) : w("", !0),
      b(v) ? (a(), o("div", ap, [
        j[33] || (j[33] = e("strong", null, "没有生成可确认方案", -1)),
        e("p", null, l(b(v)), 1),
        e("button", {
          class: "vb-button vb-button-quiet",
          disabled: b(m) || b(qe)("plan"),
          onClick: $
        }, "保留条件并重试", 8, op)
      ])) : w("", !0),
      b(f)?.status === "needs_evidence" ? (a(), o("div", lp, [
        e("p", null, l(b(f).message) + " 可展开“我能买到的食物”换一种具体食材。", 1),
        b(f).diagnostic?.conflicts?.length ? (a(), o("p", ip, "当前约束：" + l(b(f).diagnostic.conflicts.join("；")), 1)) : w("", !0),
        (a(!0), o(V, null, W(b(f).diagnostic?.suggestions || [], (D) => (a(), o("div", {
          key: D.id
        }, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: b(m) || !D.canFindCandidate,
            onClick: (Z) => $(D)
          }, l(D.label) + "后重解", 9, rp),
          e("small", null, l(D.canFindCandidate ? "有目录候选，完整方案仍需重新校验" : "仍无目录候选"), 1)
        ]))), 128))
      ])) : w("", !0),
      Q.value ? (a(), o("section", up, [
        H.value ? (a(), o("p", dp, l(H.value), 1)) : w("", !0),
        E.value ? (a(), o("p", cp, l(fe.value ? "服务端正在按当前份量重新计算；确认暂不可用。" : "修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。") + l(k.value ? "这批方案已加入草稿，请在饮食记录中继续修改。" : ""), 1)) : w("", !0),
        !E.value && Q.value.validation ? (a(), o("section", vp, [
          j[36] || (j[36] = e("h3", null, "Agent 决策卡", -1)),
          e("p", null, l(Q.value.nutritionGap?.basis || "本次未提供可用的成人目标"), 1),
          e("div", mp, [
            e("div", null, [
              j[34] || (j[34] = e("strong", null, "全天剩余", -1)),
              Q.value.nutritionGap?.gapAvailable ? (a(), o("ul", pp, [
                (a(!0), o(V, null, W(Q.value.nutritionGap.metrics, (D) => (a(), o("li", {
                  key: D.id
                }, l(D.name) + "：" + l(D.remaining === null ? "未知" : ge(D.remaining) + " " + D.unit), 1))), 128))
              ])) : (a(), o("p", bp, l(Q.value.nutritionGap?.reason), 1))
            ]),
            e("div", null, [
              j[35] || (j[35] = e("strong", null, "工具与校验", -1)),
              e("p", null, "已完成 " + l(Q.value.trace.filter((D) => D.tool !== "read_context").length) + " 步工具与校验 · 修复 " + l(Q.value.validation.repairCount) + " 轮", 1),
              e("ul", null, [
                (a(!0), o(V, null, W(Q.value.validation.checks, (D) => (a(), o("li", {
                  key: D.id
                }, l(D.label) + "：" + l(D.status === "pass" ? "通过" : D.status === "warn" ? "需核对" : "未通过") + " · " + l(D.detail), 1))), 128))
              ])
            ])
          ])
        ])) : w("", !0),
        e("div", fp, [
          e("div", null, [
            e("p", gp, "待确认 · " + l(Q.value.date) + " · " + l(ue.find((D) => D[0] === Q.value.meal)?.[1]), 1),
            e("h3", null, l(Q.value.plan.title), 1)
          ]),
          j[37] || (j[37] = e("span", { class: "vb-pill" }, "确认后只加入草稿", -1))
        ]),
        E.value ? w("", !0) : (a(), o("p", hp, l(Q.value.plan.summary), 1)),
        F(Ks, {
          text: pe.value,
          label: "播报方案摘要"
        }, null, 8, ["text"]),
        e("p", yp, "本次使用 " + l(Q.value.contextSummary.itemCount) + " 项已记录食物；" + l(Q.value.contextSummary.targetsAvailable ? "已结合档案估算目标" : "档案不完整或不适用成人目标，本次不比较成人配额") + "。记录不保证涵盖全天。", 1),
        ve.value ? (a(), o("div", {
          key: 4,
          class: $e(["vb-campus-cost", { "is-caution": ve.value.status === "over_budget" }])
        }, [
          e("h4", null, l(ve.value.complete ? "按录入价格估算：约 ¥" + ge(ve.value.total) : "价格待确认"), 1),
          ve.value.budget !== null ? (a(), o("p", kp, "本餐预算 ¥" + l(ve.value.budget) + " · " + l(ve.value.status === "within_budget" ? "按已录入价格估算在预算内" : ve.value.status === "over_budget" ? "当前份量估算超预算，请调整后再确认" : "价格不完整，暂不能判断是否符合预算"), 1)) : w("", !0),
          ve.value.complete ? w("", !0) : (a(), o("p", wp, "已知价格小计约 ¥" + l(ge(ve.value.knownSubtotal)) + "，其余食物未计价。", 1)),
          e("small", null, l(ve.value.basis) + "。" + l(ve.value.availability) + "。", 1)
        ], 2)) : w("", !0),
        e("div", $p, [
          (a(!0), o(V, null, W(Q.value.plan.items, (D, Z) => (a(), o("article", {
            key: D.foodId,
            class: "vb-agent-item"
          }, [
            e("div", _p, [
              e("div", null, [
                F(Yn, {
                  food: b(de)[D.foodId],
                  class: "vb-plan-photo",
                  label: !1
                }, null, 8, ["food"]),
                e("h4", null, l(b(vn)(b(de)[D.foodId])), 1),
                e("small", null, l(b(Kn)(b(de)[D.foodId])), 1),
                e("p", null, l(D.reason), 1)
              ]),
              e("button", {
                type: "button",
                class: "vb-text-button",
                onClick: (ae) => ee(Z)
              }, "移除", 8, Cp)
            ]),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (ae) => {
                p.value = Z, _.value = "";
              }
            }, "换一道", 8, Sp),
            p.value === Z ? (a(), o("div", Ap, [
              oe(e("select", {
                "onUpdate:modelValue": j[14] || (j[14] = (ae) => _.value = ae),
                "aria-label": "替换食物"
              }, [
                j[38] || (j[38] = e("option", { value: "" }, "选择符合当前回避条件的食物", -1)),
                (a(!0), o(V, null, W(le.value, (ae) => (a(), o("option", {
                  key: ae.key,
                  value: ae.key
                }, l(ae.name), 9, Ip))), 128))
              ], 512), [
                [ze, _.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: !_.value,
                onClick: (ae) => re(Z)
              }, "确认替换", 8, Ep),
              le.value.length ? w("", !0) : (a(), o("p", xp, "暂无符合条件的替换项，请修改备选食物后重新规划。"))
            ])) : w("", !0),
            e("label", Up, [
              j[39] || (j[39] = T("可食部估算克数", -1)),
              e("input", {
                value: D.grams,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                onInput: (ae) => O(Z, ae.target.value)
              }, null, 40, jp),
              j[40] || (j[40] = T("克", -1))
            ]),
            e("p", Dp, "本项费用：" + l(ve.value?.breakdown[Z]?.cost == null ? "价格未知" : "约 ¥" + ge(ve.value.breakdown[Z].cost)), 1),
            e("div", Rp, [
              (a(), o(V, null, W([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (ae) => e("small", {
                key: ae.id
              }, l(ae.name) + " " + l(ge(D.portion[ae.id])) + l(D.portion[ae.id] !== null ? " " + ae.unit : ""), 1)), 64))
            ]),
            e("details", Np, [
              j[42] || (j[42] = e("summary", null, "查看这份食物的依据", -1)),
              e("p", null, "状态：" + l(b(de)[D.foodId]?.state), 1),
              e("p", null, [
                j[41] || (j[41] = T("来源：", -1)),
                b(de)[D.foodId]?.source ? (a(), o("a", {
                  key: 0,
                  href: b(de)[D.foodId].source.url,
                  target: "_blank",
                  rel: "noopener"
                }, l(D.sourceName) + " · " + l(D.source), 9, Tp)) : (a(), o("span", Pp, "暂无可核验成分数据"))
              ]),
              e("p", null, l(b(de)[D.foodId]?.source?.description), 1),
              j[43] || (j[43] = e("p", null, "每100克可食部 × 当前克数 ÷ 100。克数是规划估算，营养数据不是身体检测结果。", -1)),
              D.missing.length ? (a(), o("p", Op, "缺失指标：" + l(D.missing.join("、")), 1)) : w("", !0)
            ])
          ]))), 128))
        ]),
        E.value ? Q.value.intake && !fe.value ? (a(), o("div", Mp, [
          j[44] || (j[44] = e("strong", null, "服务端重算小计", -1)),
          (a(), o(V, null, W([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水化合物", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (D) => e("p", {
            key: D.id
          }, l(D.name) + "：" + l(ge(Q.value.intake.totals[D.id]?.value)) + " " + l(D.unit) + l(Q.value.intake.totals[D.id]?.complete ? "" : " · 数据不完整"), 1)), 64))
        ])) : w("", !0) : (a(), ce(qn, {
          key: 5,
          entries: Ne.value,
          targets: t.nutrition || {},
          compact: "",
          details: ""
        }, null, 8, ["entries", "targets"])),
        j[49] || (j[49] = e("p", { class: "vb-data-note" }, "原始工具记录对应生成时的方案；编辑后以服务端重算为准。本餐占每日目标的比例不能证明全天达标。", -1)),
        !E.value && Q.value.plan.suggestions.length ? (a(), o("div", zp, [
          j[45] || (j[45] = e("h4", null, "执行建议", -1)),
          e("ul", null, [
            (a(!0), o(V, null, W(Q.value.plan.suggestions, (D) => (a(), o("li", { key: D }, l(D), 1))), 128))
          ])
        ])) : w("", !0),
        !E.value && Q.value.plan.cautions.length ? (a(), o("div", Fp, [
          j[46] || (j[46] = e("h4", null, "需要核对", -1)),
          e("ul", null, [
            (a(!0), o(V, null, W(Q.value.plan.cautions, (D) => (a(), o("li", { key: D }, l(D), 1))), 128))
          ])
        ])) : w("", !0),
        e("details", Lp, [
          j[47] || (j[47] = e("summary", null, "原始工具调用与版本", -1)),
          e("ol", null, [
            (a(!0), o(V, null, W(Q.value.trace, (D, Z) => (a(), o("li", { key: Z }, [
              e("strong", null, l(D.label), 1),
              T(" · " + l(D.inputSummary) + " · " + l(D.resultSummary), 1)
            ]))), 128))
          ]),
          e("small", null, l(b(kt)(Q.value.model)) + " · " + l(Q.value.dataVersion) + " · " + l(new Date(Q.value.generatedAt).toLocaleString("zh-CN")), 1)
        ]),
        F(Ts),
        e("div", Vp, [
          j[48] || (j[48] = e("p", null, "仅在确认后加入“本次选择”。实际吃过后，在饮食记录中核对并保存当天记录。", -1)),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: k.value || se.value,
            onClick: S
          }, l(k.value ? "已加入草稿" : "确认并加入饮食草稿"), 9, Bp)
        ])
      ])) : w("", !0)
    ]));
  }
}, Gp = /* @__PURE__ */ Je(qp, [["__scopeId", "data-v-d1598ef3"]]), Jp = { class: "vb-page-title" }, Hp = {
  key: 0,
  class: "vb-glass vb-plan-context"
}, Wp = { class: "vb-glass vb-record-prompt" }, Kp = /* @__PURE__ */ vt({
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
    return (s, n) => (a(), o(V, null, [
      e("div", Jp, [
        n[4] || (n[4] = e("div", null, [
          e("h1", null, "膳食方案"),
          e("p", null, "结合身体档案、饮食记录与就餐条件，安排更适合自己的下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-soft",
          onClick: n[0] || (n[0] = (r) => s.$emit("navigate", "profile"))
        }, "调整档案与饮食偏好")
      ]),
      t.nutrition ? w("", !0) : (a(), o("section", Hp, [...n[5] || (n[5] = [
        e("div", null, [
          e("h2", null, "可以先选餐，再逐步完善档案"),
          e("p", null, "身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。")
        ], -1)
      ])])),
      F(Gp, {
        profile: t.profile || void 0,
        nutrition: t.nutrition || void 0,
        preferences: t.preferences,
        flags: t.flags,
        records: t.records,
        onConfirm: n[1] || (n[1] = (r) => s.$emit("add-plan", r))
      }, null, 8, ["profile", "nutrition", "preferences", "flags", "records"]),
      e("section", Wp, [
        n[6] || (n[6] = e("div", null, [
          e("h3", null, "从下一餐，回到真实记录"),
          e("p", null, "方案不代表已经吃过；食物、配料、价格与实际份量需要你核对。")
        ], -1)),
        e("button", {
          class: "vb-text-button",
          onClick: n[2] || (n[2] = (r) => s.$emit("navigate", "diary"))
        }, "去记录实际饮食 →"),
        e("button", {
          class: "vb-text-button",
          onClick: n[3] || (n[3] = (r) => s.$emit("navigate", "about"))
        }, "查看参考资料 →")
      ])
    ], 64));
  }
}), Yp = { class: "vb-page-title" }, Xp = { class: "vb-glass vb-profile-details" }, Qp = { class: "vb-section-heading" }, Zp = { class: "vb-pill" }, eb = { key: 0 }, tb = { key: 1 }, nb = { class: "vb-profile-settings" }, sb = { class: "vb-glass" }, ab = { class: "vb-section-heading" }, ob = { class: "vb-field" }, lb = ["value"], ib = { class: "vb-glass" }, rb = { class: "vb-section-heading" }, ub = ["checked", "onChange"], db = {
  __name: "ProfilePage",
  props: { profile: Object, nutrition: Object, flags: Array, preferences: String },
  emits: ["edit", "update:flags", "update:preferences"],
  setup(t, { emit: s }) {
    const n = t, r = Y(() => zn.find((c) => c.key === n.profile.activity)), d = s, i = ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"];
    function u(c, f, v) {
      d("update:flags", f ? [...v, c] : v.filter((m) => m !== c));
    }
    return (c, f) => (a(), o(V, null, [
      e("div", Yp, [
        f[3] || (f[3] = e("div", null, [
          e("h1", null, "个人档案"),
          e("p", null, "身体档案支持整体跳过。主页支持0—120岁年龄段参考卡片；婴幼儿、青少年和高龄采用对应分组并注明范围，资料缺失时保持未知。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: f[0] || (f[0] = (v) => c.$emit("edit"))
        }, [
          F(J, {
            name: "edit",
            size: 17
          }),
          f[2] || (f[2] = T("修改基础档案", -1))
        ])
      ]),
      e("section", Xp, [
        e("div", Qp, [
          f[4] || (f[4] = e("h2", null, "基础信息", -1)),
          e("span", Zp, l(b(Re) ? b(Qt) === "synced" ? "账号已同步" : "本机保存 · 账号同步状态见账号面板" : "游客本地保存"), 1)
        ]),
        e("dl", null, [
          e("div", null, [
            f[5] || (f[5] = e("dt", null, "生理性别", -1)),
            e("dd", null, l(t.profile.sex === "male" ? "男性" : t.profile.sex === "female" ? "女性" : "未填写"), 1)
          ]),
          e("div", null, [
            f[6] || (f[6] = e("dt", null, "年龄", -1)),
            e("dd", null, l(t.profile.age == null || t.profile.age === "" ? "未填写" : `${t.profile.age} 岁`), 1)
          ]),
          t.profile.age === 0 ? (a(), o("div", eb, [
            f[7] || (f[7] = e("dt", null, "月龄", -1)),
            e("dd", null, l(t.profile.ageMonths == null || t.profile.ageMonths === "" ? "未填写" : t.profile.ageMonths + " 个月"), 1)
          ])) : w("", !0),
          t.profile.physiologicalStage && t.profile.physiologicalStage !== "general" ? (a(), o("div", tb, [
            f[8] || (f[8] = e("dt", null, "生理阶段", -1)),
            e("dd", null, l({ pregnant: "孕期", lactating: "哺乳期", special: "需专业评估" }[t.profile.physiologicalStage]), 1)
          ])) : w("", !0),
          e("div", null, [
            f[9] || (f[9] = e("dt", null, "身高", -1)),
            e("dd", null, l(t.profile.height == null || t.profile.height === "" ? "未填写" : `${t.profile.height} cm`), 1)
          ]),
          e("div", null, [
            f[10] || (f[10] = e("dt", null, "体重", -1)),
            e("dd", null, l(t.profile.weight == null || t.profile.weight === "" ? "未填写" : `${t.profile.weight} kg`), 1)
          ]),
          e("div", null, [
            f[11] || (f[11] = e("dt", null, "每日活动", -1)),
            e("dd", null, l(r.value?.label || "未填写"), 1)
          ]),
          e("div", null, [
            f[12] || (f[12] = e("dt", null, "活动系数", -1)),
            e("dd", null, l(r.value ? "× " + r.value.factor : "未填写"), 1)
          ])
        ])
      ]),
      e("div", nb, [
        e("section", sb, [
          e("div", ab, [
            f[13] || (f[13] = e("div", null, [
              e("h2", null, "饮食偏好"),
              e("p", null, "记下喜欢、回避或需要核对的食物")
            ], -1)),
            F(J, { name: "bowl" })
          ]),
          e("label", ob, [
            f[14] || (f[14] = e("span", { class: "vb-sr-only" }, "饮食偏好备注", -1)),
            e("textarea", {
              value: t.preferences,
              rows: "5",
              maxlength: "200",
              placeholder: "如：偏爱家常菜，不喜欢香菜…",
              onInput: f[1] || (f[1] = (v) => c.$emit("update:preferences", v.target.value))
            }, null, 40, lb)
          ]),
          f[15] || (f[15] = e("p", { class: "vb-section-note" }, "用于饮食备忘和下一餐默认偏好；显式忌口请在规划中单独填写，不能自动验证过敏原。", -1))
        ]),
        e("section", ib, [
          e("div", rb, [
            f[16] || (f[16] = e("div", null, [
              e("h2", null, "需要谨慎核对的情况"),
              e("p", null, "可选，用于显示相应安全提醒")
            ], -1)),
            F(J, { name: "shield" })
          ]),
          (a(), o(V, null, W(i, (v) => e("label", {
            key: v,
            class: "vb-check-row"
          }, [
            e("input", {
              type: "checkbox",
              checked: t.flags.includes(v),
              onChange: (m) => u(v, m.target.checked, t.flags)
            }, null, 40, ub),
            e("span", null, l(v), 1)
          ])), 64)),
          f[17] || (f[17] = e("p", { class: "vb-section-note" }, "勾选孕期或哺乳期后暂停通用目标，需匹配专门参考；其他标记用于提醒核对，不自动调整处方。", -1)),
          f[18] || (f[18] = e("p", { class: "vb-section-note" }, "保存饮食记录后自动生成 AI 分析；调用按会员页积分规则计费。", -1)),
          f[19] || (f[19] = e("p", { class: "vb-section-note" }, "选择照片后自动识别食物并估算重量，核对后确认加入记录。", -1))
        ])
      ])
    ], 64));
  }
}, cb = "3.2.0", vb = {
  version: cb
}, mb = `v${vb.version.replace(/\.0$/, "")}`, pb = {
  key: 0,
  class: "vb-page-title"
}, bb = { class: "vb-local-chip" }, fb = {
  key: 1,
  class: "vb-glass vb-safety-highlight"
}, gb = { class: "vb-safety-grid" }, hb = { class: "vb-icon-badge" }, yb = {
  __name: "SafetyPage",
  props: { flags: Array, embedded: Boolean },
  setup(t) {
    const s = [["leaf", "先从食物搭配开始", "营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。"], ["shield", "补充剂需单独核对", "膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。"], ["activity", "估算不是身体检测", "BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。"], ["lock", "账号保存与隐私", Vn + Bn + " 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。"]];
    return (n, r) => (a(), o(V, null, [
      t.embedded ? w("", !0) : (a(), o("div", pb, [
        r[1] || (r[1] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "了解边界，安心使用"),
          e("h1", null, "安全中心"),
          e("p", null, "把营养信息作为参考，把自己的实际情况放在前面。")
        ], -1)),
        e("span", bb, [
          F(J, {
            name: "lock",
            size: 15
          }),
          r[0] || (r[0] = T("本地隐私模式", -1))
        ])
      ])),
      t.flags.length ? (a(), o("section", fb, [
        F(J, {
          name: "shield",
          size: 25
        }),
        e("div", null, [
          r[2] || (r[2] = e("h2", null, "请让专业人员核对个体需求", -1)),
          e("p", null, "你已标记：" + l(t.flags.join("、")) + "。当前通用目标不覆盖这些特殊情况。", 1)
        ])
      ])) : w("", !0),
      e("div", gb, [
        (a(), o(V, null, W(s, ([d, i, u]) => e("article", {
          key: i,
          class: "vb-glass"
        }, [
          e("span", hb, [
            F(J, {
              name: d,
              size: 23
            }, null, 8, ["name"])
          ]),
          e("h2", null, l(i), 1),
          e("p", null, l(u), 1)
        ])), 64))
      ]),
      F(Ts)
    ], 64));
  }
}, kb = {
  key: 0,
  class: "vb-page-title vb-submission-title"
}, wb = { class: "vb-glass vb-submission-hero" }, $b = { class: "vb-submission-hero-copy" }, _b = { class: "vb-icon-badge" }, Cb = {
  class: "vb-submission-stats",
  "aria-label": "食物数据审计概况"
}, Sb = {
  class: "vb-submission-path",
  "aria-label": "产品工作流"
}, Ab = { class: "vb-submission-step-top" }, Ib = { class: "vb-icon-badge" }, Eb = ["onClick"], xb = { class: "vb-submission-columns" }, Ub = { class: "vb-glass vb-submission-panel" }, jb = { class: "vb-submission-boundary" }, Db = { class: "vb-icon-badge" }, Rb = { class: "vb-icon-badge" }, Nb = { class: "vb-icon-badge" }, Tb = { class: "vb-glass vb-submission-panel" }, Pb = { class: "vb-submission-flow" }, Ob = { class: "vb-inline-note" }, Mb = { class: "vb-glass vb-submission-evidence" }, zb = { class: "vb-submission-evidence-actions" }, Fb = /* @__PURE__ */ vt({
  __name: "SubmissionGuidePage",
  props: {
    embedded: { type: Boolean }
  },
  emits: ["navigate"],
  setup(t) {
    const s = U(!1), n = {
      foodCount: St.length,
      sourcedCount: St.filter((d) => !!d.source?.id).length,
      categories: new Set(St.map((d) => d.category).filter(Boolean)).size
    }, r = [
      { number: "01", title: "查证食物", copy: "按名称、别名和分类检索；查看品种、生熟状态、每 100 克可食部数据和来源。", icon: "search", page: "food", action: "打开食物浏览" },
      { number: "02", title: "生成待确认方案", copy: "Agent 从同一食物库找证据，调用白名单工具读取详情、计算营养并比较目标。", icon: "sparkles", page: "mealplan", action: "打开膳食方案" },
      { number: "03", title: "用户核对并记录", copy: "用户可调整克数、餐次和食物；方案只有确认后才进入本地饮食草稿。", icon: "list", page: "diary", action: "打开饮食记录" },
      { number: "04", title: "回看每日分析", copy: "程序负责汇总营养数值；AI 对当天记录范围、搭配和调整方向作解释。", icon: "report", page: "assessment", action: "查看营养评估" }
    ];
    return (d, i) => (a(), o(V, null, [
      t.embedded ? w("", !0) : (a(), o("div", kb, [
        i[6] || (i[6] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "在线评审入口 · 维衡 AI"),
          e("h1", null, "把营养建议放回真实的一餐"),
          e("p", null, "从可核验的食物数据出发，让 AI 协助理解与规划，并把最终决定留给用户。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: i[0] || (i[0] = (u) => d.$emit("navigate", "mealplan"))
        }, [
          F(J, {
            name: "sparkles",
            size: 17
          }),
          i[5] || (i[5] = T("体验餐食规划 ", -1))
        ])
      ])),
      e("section", wb, [
        e("div", $b, [
          e("span", _b, [
            F(J, {
              name: "leaf",
              size: 22
            })
          ]),
          i[7] || (i[7] = e("div", null, [
            e("h2", null, "让营养计算有依据，让饮食安排更贴近日常。"),
            e("p", null, "面向全年龄段，以饮食记录和营养摄入计算为核心。记录食物与份量，查看能量、维生素和矿物质的已知合计与参考依据，再结合预算、忌口和偏好安排下一餐。不同年龄按适用条件分析，缺失值不补0。")
          ], -1))
        ]),
        e("div", Cb, [
          e("div", null, [
            e("strong", null, l(n.foodCount), 1),
            i[8] || (i[8] = e("span", null, "食物目录条目", -1))
          ]),
          e("div", null, [
            e("strong", null, l(n.sourcedCount), 1),
            i[9] || (i[9] = e("span", null, "有核验来源", -1))
          ]),
          e("div", null, [
            e("strong", null, l(n.categories), 1),
            i[10] || (i[10] = e("span", null, "食物分类", -1))
          ])
        ])
      ]),
      i[33] || (i[33] = e("div", { class: "vb-submission-section-heading" }, [
        e("div", null, [
          e("h2", null, "从检索到回顾")
        ])
      ], -1)),
      e("section", Sb, [
        (a(), o(V, null, W(r, (u) => e("article", {
          key: u.number,
          class: "vb-glass vb-submission-step"
        }, [
          e("div", Ab, [
            e("span", null, l(u.number), 1),
            e("span", Ib, [
              F(J, {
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
            T(l(u.action), 1),
            F(J, {
              name: "arrow",
              size: 15
            })
          ], 8, Eb)
        ])), 64))
      ]),
      e("div", xb, [
        e("section", Ub, [
          i[14] || (i[14] = e("h2", null, "哪些由程序决定，哪些由 AI 协助", -1)),
          e("div", jb, [
            e("article", null, [
              e("span", Db, [
                F(J, { name: "chart" })
              ]),
              i[11] || (i[11] = e("div", null, [
                e("h3", null, "程序与食物库"),
                e("p", null, "食物来源、每 100 克可食部营养值、克数换算和已知小计由目录与程序提供。未知数据保持缺失，并明确标注。")
              ], -1))
            ]),
            e("article", null, [
              e("span", Rb, [
                F(J, { name: "sparkles" })
              ]),
              i[12] || (i[12] = e("div", null, [
                e("h3", null, "AI 的工作"),
                e("p", null, "AI 用检索证据解释差异、整理餐食方案和提出可读建议。缺失值估算会单独标明为参考范围，不回写食物库。")
              ], -1))
            ]),
            e("article", null, [
              e("span", Nb, [
                F(J, { name: "check" })
              ]),
              i[13] || (i[13] = e("div", null, [
                e("h3", null, "用户确认"),
                e("p", null, "餐食方案不会自行保存。用户确认食物、克数和餐次后，才加入本地饮食草稿并由用户保存。")
              ], -1))
            ])
          ])
        ]),
        e("section", Tb, [
          i[20] || (i[20] = e("h2", null, "AI 请求与数据保存", -1)),
          e("ol", Pb, [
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
              e("span", null, l(b(Vn)) + l(b(Bn)), 1)
            ])
          ]),
          e("p", Ob, [
            F(J, {
              name: "info",
              size: 16
            }),
            i[19] || (i[19] = T("AI 建议用于一般饮食管理，不替代医疗诊断或个体化临床建议。", -1))
          ])
        ])
      ]),
      e("section", Mb, [
        i[23] || (i[23] = e("div", null, [
          e("h2", null, "数据依据和验证入口"),
          e("p", null, "覆盖率来自仓库内可重复执行的数据审计；接口模拟检查与真实模型调用分开记录，未执行真实调用时不会记作通过。")
        ], -1)),
        e("div", zb, [
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[1] || (i[1] = (u) => d.$emit("navigate", "food"))
          }, [
            F(J, {
              name: "apple",
              size: 16
            }),
            i[21] || (i[21] = T("核对食物来源", -1))
          ]),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[2] || (i[2] = (u) => s.value = !0)
          }, [
            F(J, {
              name: "report",
              size: 16
            }),
            i[22] || (i[22] = T("查看报告样例", -1))
          ])
        ])
      ]),
      s.value ? (a(), ce(st, {
        key: 1,
        title: "AI 营养报告样例",
        onClose: i[4] || (i[4] = (u) => s.value = !1)
      }, {
        default: tt(() => [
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
            onClick: i[3] || (i[3] = (u) => s.value = !1)
          }, "关闭样例")
        ]),
        _: 1
      })) : w("", !0)
    ], 64));
  }
}), Lb = [
  { id: "health-canada-life-stage", title: "Health Canada / NASEM年龄分组参考", version: "2023能量公式及公开RDA/AI表", volume: "能量、维生素和矿物质公开页面", status: "已接入年龄分组公式和部分参考值", scope: "未成年人按年龄/月龄匹配；活动类别近似对应，不作为治疗或婴儿喂养处方", locator: "按年龄段、性别及指标定位；life-stage-references.json保留原始来源链接", units: "能量kcal/天，身高cm、体重kg；营养素g、mg、μg/天", url: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables.html", kind: "人群参考量与公式" },
  { id: "schofield", title: "FAO/WHO/UNU Schofield静息能量公式", version: "Human energy requirements公开附录", volume: "按年龄和性别分组的体重公式", status: "已接入分组公式，明确高龄外推限制", scope: "儿童及高龄仅作参考展示；79岁以上沿用60岁以上组，不宣称已在百岁人群验证", locator: "FAO公开章节中的年龄分组系数", units: "kcal/天，体重kg", url: "https://www.fao.org/4/y5686e/y5686e07.htm", kind: "公式估算" },
  { id: "usda-sr28", title: "USDA National Nutrient Database, SR28", version: "2016年5月修订", volume: "ABBREV 数据文件", status: "已接入营养数据", scope: "对应美国样本，每100克可食部；并非中国食堂配方", locator: "原始NDB ID与英文描述逐条保留", units: "kcal、g、mg、μg；维A RAE、叶酸DFE", url: "https://fdc.nal.usda.gov/download-datasets/", kind: "食物营养数据" },
  { id: "china-food-6", title: "中国食物成分表", version: "标准版第6版", volume: "第一册、第二册，后续录入须确认具体册次", status: "书目已核对，正文及成分数据待授权接入", scope: "具体品种、生熟和加工状态，以实际条目为准", locator: "中国营养学会出版介绍；未录入书中页码或数值", units: "接入时保留原始单位与可食部口径", url: "https://www.cnsoc.org/learnnews/711901200.html", kind: "待接入食物数据" },
  { id: "dri-2023", title: "中国居民膳食营养素参考摄入量", version: "2023版", volume: "中国营养学会公开成人参考表", status: "已接入部分成人公开参考值，未接入整本书", scope: "本产品仅用于一般健康成年人的公开参考分组", locator: "官网表9—14、20—23；各指标以代码映射与来源说明为准", units: "按指标区分g、mg、μg及RAE、DFE", url: "https://www.cnsoc.org/drpostand/", kind: "人群参考量" },
  { id: "guidelines-2022", title: "中国居民膳食指南", version: "2022", volume: "中国营养学会公开八条膳食准则", status: "已接入公开原则摘要，未接入整本书及受限图示", scope: "具体人群需使用对应指南；本产品面向全年龄段，按适用条件匹配参考", locator: "官网公开“2022版平衡膳食八准则”", units: "原则说明；未新增未经核对的定量目标", url: "https://dg.cnsoc.org/newslist_0402_1.htm", kind: "膳食搭配原则" },
  { id: "sport-textbook", title: "运动营养学教材", version: "待确认", volume: "作者、出版社、版次和章节均待提供", status: "待明确具体书目与授权资料，未接入", scope: "暂不提供竞技训练或特殊运动的个体化营养处方", locator: "无已核实章节或页码", units: "未接入定量目标", url: null, kind: "待接入运动营养参考" },
  { id: "mifflin", title: "Mifflin–St Jeor 静息能量预测公式", version: "1990原研究；本产品采用简化表达", volume: "原始论文", status: "已接入公式", scope: "原研究对象19—78岁；18岁显示粗略估算提示，未成年人及高龄采用独立的年龄分组参考并说明限制", locator: "PubMed PMID 2305711", units: "kcal/天；输入kg、cm、岁", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/", kind: "公式估算" }
], Vb = ["食物多样、合理搭配", "吃动平衡，关注健康体重", "关注蔬果、奶类、全谷和大豆", "鱼禽蛋瘦肉适量搭配", "关注盐、油、糖和饮酒", "规律进餐、足量饮水", "会烹会选，阅读食品标签", "分餐与减少浪费"], Bb = [["EAR", "平均需要量", "不能凭单日记录判断个体缺乏。"], ["RNI", "推荐摄入量", "膳食评价和计划的参考，不是补充剂剂量。"], ["AI", "适宜摄入量", "与RNI的制定依据不同，摄入低于AI不直接证明不足。"], ["UL", "可耐受最高摄入量", "是风险边界，不能作为推荐目标。"]], qb = {
  class: "vb-glass vb-evidence-panel",
  "aria-labelledby": "reference-title"
}, Gb = { class: "vb-reference-list" }, Jb = ["href"], Hb = {
  key: 1,
  class: "vb-data-note"
}, Wb = { class: "vb-reference-terms" }, Kb = {
  __name: "ReferencePanel",
  setup(t) {
    return (s, n) => (a(), o("section", qb, [
      n[8] || (n[8] = e("p", { class: "vb-eyebrow" }, "数据依据与适用范围", -1)),
      n[9] || (n[9] = e("h2", { id: "reference-title" }, "每一种依据，都有明确用途", -1)),
      n[10] || (n[10] = e("p", null, "食物成分数据、个人目标和膳食建议分别注明来源。列出参考书目不代表已经接入整本书。", -1)),
      e("div", Gb, [
        (a(!0), o(V, null, W(b(Lb), (r) => (a(), o("details", {
          key: r.id
        }, [
          e("summary", null, [
            e("strong", null, l(r.title), 1),
            e("span", null, l(r.status), 1)
          ]),
          e("dl", null, [
            e("div", null, [
              n[0] || (n[0] = e("dt", null, "用途与版本", -1)),
              e("dd", null, l(r.kind) + " · " + l(r.version) + " · " + l(r.volume), 1)
            ]),
            e("div", null, [
              n[1] || (n[1] = e("dt", null, "条目定位", -1)),
              e("dd", null, l(r.locator), 1)
            ]),
            e("div", null, [
              n[2] || (n[2] = e("dt", null, "适用范围", -1)),
              e("dd", null, l(r.scope), 1)
            ]),
            e("div", null, [
              n[3] || (n[3] = e("dt", null, "原始单位", -1)),
              e("dd", null, l(r.units), 1)
            ])
          ]),
          r.url ? (a(), o("a", {
            key: 0,
            href: r.url,
            target: "_blank",
            rel: "noopener noreferrer"
          }, "核对公开来源 ↗", 8, Jb)) : (a(), o("p", Hb, "等待明确书名、作者、出版社和版本后再核验。"))
        ]))), 128))
      ]),
      e("details", Wb, [
        n[4] || (n[4] = e("summary", null, "理解 EAR、RNI、AI 和 UL", -1)),
        (a(!0), o(V, null, W(b(Bb), ([r, d, i]) => (a(), o("p", { key: r }, [
          e("strong", null, l(r) + " · " + l(d), 1),
          T("：" + l(i), 1)
        ]))), 128)),
        n[5] || (n[5] = e("p", null, "这些概念用于膳食评价和计划，单日、不完整的记录不能诊断营养缺乏。每天、每周和每100克的口径应分别核对。", -1))
      ]),
      e("details", null, [
        n[6] || (n[6] = e("summary", null, "膳食指南2022公开原则摘要", -1)),
        e("ul", null, [
          (a(!0), o(V, null, W(b(Vb), (r) => (a(), o("li", { key: r }, l(r), 1))), 128))
        ]),
        n[7] || (n[7] = e("p", { class: "vb-data-note" }, "文字为原则摘要，不复制官方膳食宝塔或餐盘图示；不同人群应采用对应指南。", -1))
      ])
    ]));
  }
}, Yb = {
  class: "vb-glass vb-trial-panel",
  id: "participate",
  "aria-labelledby": "vb-trial-title"
}, Xb = { class: "vb-trial-consent" }, Qb = ["disabled"], Zb = ["onClick"], ef = { class: "vb-trial-actions" }, tf = ["disabled"], nf = ["disabled"], sf = { key: 0 }, af = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, of = {
  __name: "TrialParticipationPanel",
  emits: ["navigate"],
  setup(t) {
    const s = U(!1), n = U(""), r = U(null), d = U(""), i = U(""), u = Y(() => ta(r.value)), c = Y(() => r.value && u.value.every((p) => p.done >= p.total)), f = { record: "diary", photo: "diary", plan: "mealplan" };
    function v() {
      r.value = es(window.localStorage, ke()), d.value = r.value?.events.find((p) => p.kind === "feedback")?.feedback || "";
    }
    function m(p) {
      i.value = "";
      try {
        p(), v();
      } catch (_) {
        i.value = _.message || "暂时无法保存试用数据。";
      }
    }
    function C() {
      m(() => Sd(window.localStorage, ke(), { consented: s.value, independent: n.value === "yes" ? !0 : n.value === "no" ? !1 : null }));
    }
    function h() {
      m(() => ea(window.localStorage, ke(), "feedback", { feedback: d.value }));
    }
    function g() {
      m(() => {
        Ad(window.localStorage, ke()), s.value = !1, n.value = "";
      });
    }
    function y() {
      m(() => {
        const p = URL.createObjectURL(new Blob([Id(r.value)], { type: "text/csv;charset=utf-8" })), _ = document.createElement("a");
        _.href = p, _.download = "维衡AI-本人匿名试用.csv", _.click(), setTimeout(() => URL.revokeObjectURL(p), 1e3);
      });
    }
    return be(Re, v), Ge(() => {
      v(), window.addEventListener("storage", v);
    }), Es(() => window.removeEventListener("storage", v)), (p, _) => (a(), o("section", Yb, [
      _[8] || (_[8] = e("h2", { id: "vb-trial-title" }, "参与试用", -1)),
      _[9] || (_[9] = e("p", null, "面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。", -1)),
      r.value ? (a(), o(V, { key: 1 }, [
        e("p", null, [
          _[6] || (_[6] = e("strong", null, "匿名编号", -1)),
          T(" " + l(r.value.id), 1)
        ]),
        e("ul", null, [
          (a(!0), o(V, null, W(u.value, (k) => (a(), o("li", {
            key: k.kind
          }, [
            e("span", null, l(k.label) + " · " + l(Math.min(k.done, k.total)) + " / " + l(k.total), 1),
            f[k.kind] && k.done < k.total ? (a(), o("button", {
              key: 0,
              class: "vb-text-button",
              onClick: (E) => p.$emit("navigate", f[k.kind])
            }, "前往操作", 8, Zb)) : w("", !0)
          ]))), 128))
        ]),
        e("label", null, [
          _[7] || (_[7] = T("实际体验反馈", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": _[2] || (_[2] = (k) => d.value = k),
            rows: "3",
            maxlength: "300",
            placeholder: "哪一步顺利，哪一步让你停下来？"
          }, null, 512), [
            [he, d.value]
          ])
        ]),
        e("div", ef, [
          e("button", {
            class: "vb-button vb-button-quiet",
            disabled: !d.value.trim(),
            onClick: h
          }, "保存反馈", 8, tf),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: !c.value,
            onClick: y
          }, "导出本人试用 CSV", 8, nf),
          e("button", {
            class: "vb-text-button",
            onClick: g
          }, "退出并清除本机试用记录")
        ]),
        c.value ? w("", !0) : (a(), o("p", sf, "完成全部任务后可导出。"))
      ], 64)) : (a(), o(V, { key: 0 }, [
        e("label", Xb, [
          oe(e("input", {
            "onUpdate:modelValue": _[0] || (_[0] = (k) => s.value = k),
            type: "checkbox"
          }, null, 512), [
            [gt, s.value]
          ]),
          _[3] || (_[3] = T("我已了解用途，自愿参加并同意脱敏汇总。", -1))
        ]),
        e("label", null, [
          _[5] || (_[5] = T("本次任务是否由你独立完成？", -1)),
          oe(e("select", {
            "onUpdate:modelValue": _[1] || (_[1] = (k) => n.value = k)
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
          onClick: C
        }, "开始试用并生成匿名编号", 8, Qb)
      ], 64)),
      i.value ? (a(), o("p", af, l(i.value), 1)) : w("", !0)
    ]));
  }
}, lf = /* @__PURE__ */ Je(of, [["__scopeId", "data-v-068d40f8"]]), rf = { class: "vb-page-title" }, uf = { class: "vb-about-version" }, df = { class: "vb-local-chip" }, cf = { "aria-labelledby": "about-project-heading" }, vf = {
  class: "vb-about-safety",
  "aria-labelledby": "about-safety-heading"
}, mf = {
  class: "vb-glass vb-reset-section",
  "aria-labelledby": "about-reset-heading"
}, pf = {
  key: 0,
  role: "alert"
}, bf = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, ff = { class: "vb-reset-actions" }, gf = ["disabled"], hf = ["disabled"], yf = /* @__PURE__ */ vt({
  __name: "AboutPage",
  props: {
    flags: {}
  },
  emits: ["navigate"],
  setup(t) {
    const s = U(!1), n = U(!1), r = U("");
    function d() {
      try {
        const u = JSON.parse(Ve.getItem("weiheng.local.v2") || "{}"), c = { format: "weiheng-profile-food-records-v1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), profile: u.profile || null, records: (Array.isArray(u.records) ? u.records : []).map((m) => ({ date: m.date, entries: m.entries })), scope: "仅当前使用空间的档案及食物记录；不含备注、照片、附件和聊天" }, f = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" })), v = document.createElement("a");
        v.href = f, v.download = "维衡-当前档案与食物记录.json", v.click(), setTimeout(() => URL.revokeObjectURL(f), 1e3);
      } catch {
        r.value = "导出失败，请检查当前浏览器存储权限。";
      }
    }
    async function i() {
      if (!n.value) {
        n.value = !0, r.value = "";
        try {
          await Ta(), window.location.reload();
        } catch {
          r.value = "清理未完成，部分数据可能已清除。请检查浏览器存储权限，关闭其他旧页面后重试。", n.value = !1;
        }
      }
    }
    return (u, c) => (a(), o(V, null, [
      e("div", rf, [
        e("div", null, [
          e("h1", null, [
            c[5] || (c[5] = T("关于维衡 AI ", -1)),
            e("span", uf, l(b(mb)), 1)
          ]),
          c[6] || (c[6] = e("p", null, "维衡 AI：面向全年龄段的饮食记录与营养分析工具，帮助用户计算能量、宏量营养素、维生素和矿物质摄入，了解饮食结构，并安排下一餐。", -1))
        ]),
        e("span", df, [
          c[7] || (c[7] = e("span", { class: "vb-status-dot" }, null, -1)),
          T(l(b(Re) ? "账号保存 · AI 按需联网" : "游客本地保存 · AI 按需联网"), 1)
        ])
      ]),
      e("section", cf, [
        c[8] || (c[8] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-project-heading" }, "从食物证据到日常建议")
          ])
        ], -1)),
        F(Fb, {
          embedded: "",
          onNavigate: c[0] || (c[0] = (f) => u.$emit("navigate", f))
        })
      ]),
      F(Kb),
      F(lf, {
        onNavigate: c[1] || (c[1] = (f) => u.$emit("navigate", f))
      }),
      e("section", vf, [
        c[9] || (c[9] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-safety-heading" }, "使用边界与隐私")
          ])
        ], -1)),
        F(yb, {
          flags: t.flags,
          embedded: ""
        }, null, 8, ["flags"]),
        c[10] || (c[10] = e("p", { class: "vb-section-note" }, "系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。", -1))
      ]),
      e("section", mf, [
        e("div", null, [
          c[11] || (c[11] = e("h2", { id: "about-reset-heading" }, "导出、清除缓存与数据", -1)),
          e("p", null, "导出当前空间的档案与食物记录，不包含备注、照片、附件和聊天。" + l(b(Re) ? b(Bn) : b(Vn)), 1),
          e("button", {
            class: "vb-text-button",
            onClick: d
          }, "导出档案与食物记录（JSON）"),
          c[12] || (c[12] = e("p", { class: "vb-section-note" }, "重置会删除当前使用空间的档案、记录、草稿、聊天、照片、报告及设置。已登录时同时清除当前账号服务端数据；共用同一游客空间的使用者都会受影响，其他账号空间不清除。", -1)),
          r.value ? (a(), o("p", pf, l(r.value), 1)) : w("", !0)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet vb-reset-button",
          onClick: c[2] || (c[2] = (f) => s.value = !0)
        }, "清空数据并重置")
      ]),
      s.value ? (a(), ce(st, {
        key: 0,
        title: b(Re) ? "确认清空当前账号数据？" : "确认清空当前游客数据？",
        onClose: c[4] || (c[4] = (f) => !n.value && (s.value = !1))
      }, {
        default: tt(() => [
          e("p", null, "身体档案、饮食记录、草稿、聊天、照片与附件、AI 报告及偏好设置都会被删除，无法撤销。" + l(b(Re) ? "同时会删除此账号保存在本地网站服务端的档案、饮食记录、草稿、膳食方案、文字对话与照片。" : "") + "重置后需要重新建立档案。", 1),
          c[13] || (c[13] = e("p", null, "仅清理当前浏览器当前使用空间；共用同一访客空间的使用者都会受影响。其他账号空间不清除，同一空间的其他页面也会刷新。", -1)),
          r.value ? (a(), o("p", bf, l(r.value), 1)) : w("", !0),
          e("div", ff, [
            e("button", {
              class: "vb-button vb-button-quiet",
              disabled: n.value,
              onClick: c[3] || (c[3] = (f) => s.value = !1)
            }, "取消", 8, gf),
            e("button", {
              class: "vb-button vb-button-primary",
              disabled: n.value,
              onClick: i
            }, l(n.value ? "正在清理…" : "确认清空并重置"), 9, hf)
          ])
        ]),
        _: 1
      }, 8, ["title"])) : w("", !0)
    ], 64));
  }
}), kf = /* @__PURE__ */ Je(yf, [["__scopeId", "data-v-f289e376"]]), wf = {
  key: 0,
  class: "vb-glass vb-wechat-recharge",
  "aria-labelledby": "wechat-recharge-title"
}, $f = {
  key: 0,
  class: "vb-demo-banner",
  role: "status"
}, _f = { id: "wechat-recharge-title" }, Cf = { key: 1 }, Sf = { key: 2 }, Af = ["disabled"], If = ["value"], Ef = ["disabled"], xf = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Uf = {
  key: 4,
  "aria-live": "polite"
}, jf = {
  key: 0,
  class: "vb-demo-banner"
}, Df = { key: 1 }, Rf = { key: 2 }, Nf = ["disabled"], Tf = ["disabled"], Pf = ["src"], Of = ["disabled"], Yt = "演示支付·本地模拟·不真实扣款", Mf = {
  __name: "WechatCreditRecharge",
  props: { guest: Boolean },
  emits: ["credited", "availability", "mode"],
  setup(t, { emit: s }) {
    const n = s, r = U(!1), d = U([]), i = U(""), u = U(null), c = U(!1), f = U(!1), v = U("");
    let m = 0, C = !0;
    async function h(N = "", M) {
      const q = await fetch("/api/membership/recharge" + N, { cache: "no-store", ...M ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(M) } : {} }), H = await q.json();
      if (!q.ok) throw Error(H.error || "微信扫码服务暂不可用。");
      return H;
    }
    const g = (N) => new Date(N).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), y = () => ["creating", "pending"].includes(u.value?.status);
    function p() {
      clearTimeout(m), !r.value && C && y() && (m = setTimeout(_, 2500));
    }
    async function _() {
      if (!u.value?.id || f.value || c.value) return;
      const N = u.value.id;
      f.value = !0;
      try {
        const M = await h("/" + N);
        if (!C || u.value?.id !== N) return;
        v.value = "", u.value = { ...u.value, ...M }, M.status === "paid" && n("credited");
      } catch {
        C && u.value?.id === N && (v.value = "暂时无法确认到账状态，请重试查询。");
      } finally {
        f.value = !1, p();
      }
    }
    async function k() {
      if (!(c.value || !i.value)) {
        c.value = !0, v.value = "", clearTimeout(m);
        try {
          u.value = await h("", { packageId: i.value }), u.value.status === "paid" && n("credited"), p();
        } catch (N) {
          v.value = N.message;
        } finally {
          c.value = !1;
        }
      }
    }
    async function E() {
      if (!(c.value || !u.value?.id)) {
        c.value = !0, v.value = "";
        try {
          u.value = { ...u.value, ...await h("/" + u.value.id + "/simulate", {}) }, n("credited");
        } catch (N) {
          v.value = N.message;
        } finally {
          c.value = !1;
        }
      }
    }
    return Ge(async () => {
      try {
        const N = await h();
        if (!C) return;
        d.value = N.packages, r.value = N.demo === !0, n("mode", r.value ? "demo" : "production"), n("availability", !!N.available);
      } catch {
      }
    }), Me(() => {
      C = !1, clearTimeout(m);
    }), (N, M) => !t.guest && d.value.length ? (a(), o("section", wf, [
      r.value ? (a(), o("p", $f, l(Yt))) : w("", !0),
      e("h2", _f, l(r.value ? "演示开通会员" : "微信扫码开通会员"), 1),
      r.value ? (a(), o("p", Cf, l(Yt) + "。下单后可点击本地模拟确认，验证回调、到账和升档。")) : (a(), o("p", Sf, "微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。")),
      e("form", {
        onSubmit: dt(k, ["prevent"])
      }, [
        e("label", null, [
          M[2] || (M[2] = T("选择会员档位 ", -1)),
          oe(e("select", {
            "onUpdate:modelValue": M[0] || (M[0] = (q) => i.value = q),
            required: "",
            disabled: c.value
          }, [
            M[1] || (M[1] = e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1)),
            (a(!0), o(V, null, W(d.value, (q) => (a(), o("option", {
              key: q.id,
              value: q.id
            }, l(q.label) + " · " + l(b(en)(q.fen)), 9, If))), 128))
          ], 8, Af), [
            [ze, i.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: c.value || !i.value
        }, l(r.value ? "创建演示订单" : "生成微信付款码"), 9, Ef)
      ], 32),
      v.value ? (a(), o("p", xf, l(v.value), 1)) : w("", !0),
      u.value ? (a(), o("div", Uf, [
        r.value ? (a(), o("p", jf, l(Yt) + " · " + l(u.value.status === "paid" ? "演示已完成" : "演示订单"), 1)) : w("", !0),
        u.value.status === "paid" && u.value.startsAt ? (a(), o("p", Df, l(r.value ? "演示回调已验证，会员时段为" : "已支付，会员时段为") + " " + l(g(u.value.startsAt)) + " 至 " + l(g(u.value.endsAt)) + "（北京时间）。", 1)) : u.value.status === "closed" ? (a(), o("p", Rf, "该付款单已关闭，可以重新生成。")) : u.value.status === "expired" ? (a(), o(V, { key: 3 }, [
          M[3] || (M[3] = e("p", null, "付款码已过期。如果刚付过款，请先查询支付状态。", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || f.value,
            onClick: _
          }, "查询支付状态", 8, Nf)
        ], 64)) : y() && r.value ? (a(), o(V, { key: 4 }, [
          e("p", null, l(Yt) + " · 展示金额 " + l(b(en)(u.value.fen)) + "。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: c.value,
            onClick: E
          }, "本地模拟确认 · 不真实扣款", 8, Tf)
        ], 64)) : y() ? (a(), o(V, { key: 5 }, [
          e("p", null, "请用微信扫一扫，确认金额 " + l(b(en)(u.value.fen)) + "。支付确认后会显示会员有效期。", 1),
          u.value.qr ? (a(), o("img", {
            key: 0,
            src: u.value.qr,
            width: "240",
            height: "240",
            alt: "微信官方扫码付款码"
          }, null, 8, Pf)) : w("", !0),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || f.value,
            onClick: _
          }, "刷新支付状态", 8, Of)
        ], 64)) : w("", !0)
      ])) : w("", !0)
    ])) : w("", !0);
  }
}, zf = /* @__PURE__ */ Je(Mf, [["__scopeId", "data-v-bee6df36"]]), Ff = { class: "vb-membership-page" }, Lf = { class: "vb-section-heading" }, Vf = {
  key: 0,
  class: "vb-eyebrow"
}, Bf = ["disabled"], qf = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Gf = {
  key: 1,
  role: "status"
}, Jf = {
  key: 2,
  class: "vb-glass vb-membership-current",
  "aria-label": "当前积分"
}, Hf = { class: "vb-credit-balance" }, Wf = { key: 0 }, Kf = { key: 0 }, Yf = ["disabled"], Xf = { key: 1 }, Qf = { key: 0 }, Zf = { key: 1 }, eg = {
  key: 3,
  class: "vb-data-note"
}, tg = {
  key: 4,
  class: "vb-data-note"
}, ng = {
  key: 5,
  class: "vb-data-note"
}, sg = ["disabled"], ag = { class: "vb-data-note" }, og = {
  class: "vb-membership-grid",
  role: "radiogroup",
  "aria-label": "选择会员档位"
}, lg = ["id", "value", "checked", "onChange"], ig = ["for"], rg = { key: 0 }, ug = { key: 1 }, dg = { key: 0 }, cg = {
  key: 3,
  class: "vb-pill"
}, vg = ["disabled", "onClick"], mg = {
  key: 6,
  class: "vb-data-note"
}, pg = {
  key: 7,
  class: "vb-data-note"
}, bg = {
  key: 9,
  class: "vb-glass vb-credit-spending",
  "aria-label": "累计积分消耗"
}, fg = {
  key: 10,
  class: "vb-glass vb-credit-history",
  "aria-labelledby": "credit-history-title"
}, gg = { class: "vb-data-note" }, hg = {
  key: 0,
  class: "vb-credit-table"
}, yg = { key: 1 }, kg = {
  __name: "MembershipPage",
  setup(t) {
    const s = U(null), n = U(!1), r = U(""), d = U(""), i = U(!1), u = U("production"), c = U(""), f = Y(() => c.value || s.value?.tier || "basic"), v = Y(() => Ue.value?.balance), m = (k) => new Date(k).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), C = (k) => Number(k).toLocaleString("zh-CN");
    async function h(k) {
      n.value = !0, r.value = "", d.value = "";
      try {
        s.value = await k();
      } catch (E) {
        r.value = E.message || "积分信息暂不可用。";
      } finally {
        n.value = !1;
      }
    }
    const g = () => h(() => Jn(!0));
    function y() {
      return h(async () => {
        const k = await $n("/claim");
        return d.value = k.ok ? "今日积分已到账。" : k.reason === "already" ? "今日积分已领取。" : "当前档位按月发放积分。", k;
      });
    }
    function p() {
      return h(async () => {
        const k = await $n("/judge-demo");
        return d.value = k.ok ? "评委演示积分已到账。" : "本月评委演示积分已领取。", k;
      });
    }
    const _ = (k) => h(() => $n("/demo-tier", { tier: k }));
    return Ge(g), (k, E) => (a(), o("section", Ff, [
      e("header", Lf, [
        e("div", null, [
          i.value ? w("", !0) : (a(), o("p", Vf, "微信支付暂未开放")),
          E[2] || (E[2] = e("h1", null, "会员与积分", -1)),
          E[3] || (E[3] = e("p", null, "记录、查看、编辑和食物浏览永久免费。已到账积分可累计。", -1))
        ]),
        e("button", {
          class: "vb-button vb-button-soft",
          disabled: n.value,
          onClick: g
        }, "刷新积分", 8, Bf)
      ]),
      r.value ? (a(), o("p", qf, l(r.value), 1)) : w("", !0),
      d.value ? (a(), o("p", Gf, l(d.value), 1)) : w("", !0),
      s.value ? (a(), o("section", Jf, [
        e("div", null, [
          e("p", null, l(s.value.label) + " · 当前积分", 1),
          e("strong", Hf, l(C(v.value ?? s.value.balance)), 1),
          E[4] || (E[4] = e("span", null, " 分", -1)),
          s.value.guest ? (a(), o("p", Wf, "游客积分绑定当前浏览器，登录账号可以长期保留账号积分。")) : w("", !0)
        ]),
        s.value.dailyClaim ? (a(), o("div", Kf, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: n.value || !s.value.todayClaimable,
            onClick: y
          }, l(s.value.todayClaimable ? "领取今日积分" : "明日可领"), 9, Yf),
          e("p", null, "每天可领 " + l(s.value.dailyClaim) + " 分，按北京时间计算。当天未领不补发。", 1)
        ])) : (a(), o("div", Xf, [
          e("p", null, "每月自动发放 " + l(C(s.value.monthlyGrant)) + " 分", 1),
          !s.value.membershipEndsAt || s.value.nextGrantAt < s.value.membershipEndsAt ? (a(), o("small", Qf, "下次发放 " + l(m(s.value.nextGrantAt)) + "（北京时间）", 1)) : w("", !0),
          s.value.membershipEndsAt ? (a(), o("p", Zf, "当前会员有效至 " + l(m(s.value.membershipEndsAt)) + "（北京时间）", 1)) : w("", !0)
        ]))
      ])) : w("", !0),
      s.value ? (a(), o("p", eg, "调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。")) : w("", !0),
      s.value?.tier === "basic" ? (a(), o("div", tg, [
        e("p", null, [
          T("每日可领 " + l(s.value.dailyClaim) + " 分，可用于 " + l(Math.floor(s.value.dailyClaim / b(it).chat)) + " 次文字问答 或 " + l(Math.floor(s.value.dailyClaim / b(it).photo)) + " 次照片识别", 1),
          s.value.dailyClaim >= b(it).plan ? (a(), o(V, { key: 0 }, [
            T(" 或 " + l(Math.floor(s.value.dailyClaim / b(it).plan)) + " 次膳食方案", 1)
          ], 64)) : (a(), o(V, { key: 1 }, [
            T("；膳食方案需累计积分或升级")
          ], 64)),
          T("。" + l(s.value.todayClaimable ? "今日可领取。" : "今日已领取。"), 1)
        ]),
        e("p", null, [
          E[5] || (E[5] = T("当前余额可负担 ", -1)),
          (a(!0), o(V, null, W(b(it), (N, M) => (a(), o("span", {
            key: M,
            class: "vb-credit-price"
          }, l(Math.floor((v.value ?? s.value.balance) / N)) + " 次" + l(b(Nt)[M]), 1))), 128)),
          E[6] || (E[6] = T("，以上次数共享同一余额。", -1))
        ])
      ])) : w("", !0),
      s.value?.judgeDemo ? (a(), o("p", ng, [
        e("span", null, "评委演示积分 · 每月可领 " + l(C(s.value.judgeDemo.amount)) + " 分，按北京时间计算，免费领取。", 1),
        E[7] || (E[7] = T()),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: n.value || !s.value.judgeDemo.claimable,
          onClick: p
        }, l(s.value.judgeDemo.claimable ? "领取评委演示积分" : "本月已领"), 9, sg)
      ])) : w("", !0),
      e("p", ag, [
        (a(!0), o(V, null, W(b(it), (N, M) => (a(), o("span", {
          key: M,
          class: "vb-credit-price"
        }, l(b(Nt)[M]) + " " + l(N) + " 分/次", 1))), 128))
      ]),
      e("div", og, [
        (a(!0), o(V, null, W(b(Fs), (N, M) => (a(), o("article", {
          key: M,
          class: $e(["vb-glass vb-tier-card", { "is-selected": f.value === M }])
        }, [
          e("input", {
            id: "membership-tier-" + M,
            class: "vb-tier-radio",
            type: "radio",
            name: "membership-tier",
            value: M,
            checked: f.value === M,
            onChange: (q) => c.value = M
          }, null, 40, lg),
          e("h2", null, [
            e("label", {
              for: "membership-tier-" + M
            }, l(N.label), 9, ig)
          ]),
          N.dailyClaim ? (a(), o("p", rg, [
            E[8] || (E[8] = e("strong", null, "免费", -1)),
            T(" · 普通用户每日领取 " + l(N.dailyClaim) + " 分", 1)
          ])) : w("", !0),
          N.dailyClaim ? (a(), o("p", ug, "游客每日可免费领取 " + l(b(Ga)) + " 分。", 1)) : (a(), o(V, { key: 2 }, [
            (a(!0), o(V, null, W(b(Ha).filter((q) => q.tier === M), (q) => (a(), o("p", {
              key: q.id
            }, [
              e("strong", null, l(b(en)(q.fen)), 1),
              T(" / " + l(q.period === "year" ? "年" : "月") + " ", 1),
              q.period === "year" ? (a(), o("span", dg, " · 年付 " + l(b(Ls) / 10) + " 折", 1)) : w("", !0)
            ]))), 128)),
            e("p", null, "每月 " + l(C(N.monthlyGrant)) + " 积分", 1),
            e("ul", null, [
              (a(!0), o(V, null, W(b(it), (q, H) => (a(), o("li", { key: H }, "约 " + l(C(Math.floor(N.monthlyGrant / q))) + " 次" + l(b(Nt)[H]), 1))), 128))
            ])
          ], 64)),
          s.value?.tier === M ? (a(), o("span", cg, "当前档位")) : s.value?.role === "judge" ? (a(), o("button", {
            key: 4,
            class: "vb-button vb-button-soft",
            disabled: n.value,
            onClick: (q) => {
              c.value = M, _(M);
            }
          }, "切换演示档位", 8, vg)) : w("", !0)
        ], 2))), 128))
      ]),
      E[13] || (E[13] = e("p", { class: "vb-data-note" }, "约当次数按单价换算，实际以消耗为准。", -1)),
      s.value?.guestPhotos ? (a(), o("p", mg, "游客累计可免费识别 " + l(s.value.guestPhotos.limit) + " 次照片，当前剩余 " + l(s.value.guestPhotos.remaining) + " 次。每次包含食物、重量与缺失营养补估，不重复扣费；失败不占次数。免费次数绑定当前浏览器的游客身份，不按天重置。", 1)) : w("", !0),
      i.value && s.value?.guest ? (a(), o("p", pg, l(u.value === "demo" ? "演示支付·本地模拟·不真实扣款。登录后可体验。" : "登录后可扫码开通会员。"), 1)) : w("", !0),
      s.value ? (a(), ce(zf, {
        key: 8,
        guest: s.value.guest,
        onAvailability: E[0] || (E[0] = (N) => i.value = N),
        onMode: E[1] || (E[1] = (N) => u.value = N),
        onCredited: g
      }, null, 8, ["guest"])) : w("", !0),
      s.value ? (a(), o("section", bg, [
        E[9] || (E[9] = e("h2", null, "累计已消耗积分", -1)),
        E[10] || (E[10] = e("p", { class: "vb-data-note" }, "按全部流水汇总，扣除调用失败退回。", -1)),
        e("div", null, [
          (a(), o(V, null, W(["chat", "photo", "plan"], (N) => e("p", { key: N }, [
            T(l(b(Nt)[N]), 1),
            e("strong", null, l(C(s.value.spending?.[N] ?? 0)) + " 分", 1)
          ])), 64))
        ])
      ])) : w("", !0),
      s.value ? (a(), o("section", fg, [
        E[12] || (E[12] = e("h2", { id: "credit-history-title" }, "积分流水", -1)),
        e("p", gg, "最近 " + l(s.value.ledger.length) + " 条 · 北京时间", 1),
        s.value.ledger.length ? (a(), o("div", hg, [
          e("table", null, [
            E[11] || (E[11] = e("thead", null, [
              e("tr", null, [
                e("th", null, "时间"),
                e("th", null, "事由"),
                e("th", null, "变动"),
                e("th", null, "余额")
              ])
            ], -1)),
            e("tbody", null, [
              (a(!0), o(V, null, W(s.value.ledger, (N) => (a(), o("tr", {
                key: N.id
              }, [
                e("td", null, l(m(N.at)), 1),
                e("td", null, l(b(Wa)[N.reason] || N.reason), 1),
                e("td", {
                  class: $e({ "vb-credit-plus": N.delta > 0 })
                }, l(N.delta > 0 ? "+" : "") + l(C(N.delta)), 3),
                e("td", null, l(C(N.balanceAfter)), 1)
              ]))), 128))
            ])
          ])
        ])) : (a(), o("p", yg, "暂无积分流水。"))
      ])) : w("", !0)
    ]));
  }
}, wg = /* @__PURE__ */ Je(kg, [["__scopeId", "data-v-6b6b9c16"]]), $s = "(?:\\d+(?:\\.\\d+)?|[零〇一二两三四五六七八九十百千点半]+|one|two|three|four|five|six|seven|eight|nine|ten|half)", _s = "(?:公斤|千克|kg\\b|grams?\\b|克|g\\b|斤|两|毫升|ml\\b|碗|杯|个|只|根|片|份|块)", Cs = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5 }, Ot = { 克: 1, g: 1, gram: 1, grams: 1, 公斤: 1e3, 千克: 1e3, kg: 1e3, 斤: 500, 两: 50 };
function sa(t) {
  if (/^[\d.]+$/.test(t)) return Number(t);
  if (Cs[t.toLowerCase()]) return Cs[t.toLowerCase()];
  if (t === "半") return 0.5;
  const s = { 零: 0, "〇": 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  if (/^[零〇一二两三四五六七八九]+$/.test(t)) return Number([...t].map((d) => s[d]).join(""));
  if (/[百千][一二两三四五六七八九]$/.test(t)) return NaN;
  if (t.includes("点")) {
    const [d, i] = t.split("点");
    return sa(d) + +("0." + [...i].map((u) => s[u]).join(""));
  }
  let n = 0, r = 0;
  for (const d of t)
    if (d in s) r = s[d];
    else if ({ 十: 10, 百: 100, 千: 1e3 }[d])
      n += (r || 1) * { 十: 10, 百: 100, 千: 1e3 }[d], r = 0;
    else return NaN;
  return n + r;
}
function $g(t) {
  return t.replace(/^(?:帮我记录|记录一下|记录|我|今天|昨天|早上|中午|晚上|早餐|早饭|午餐|午饭|晚餐|晚饭|加餐|吃了|吃过|吃|喝了|喝|还有|再加|加了|了|和|的|是|I\s+ate|I\s+had|of)\s*/gi, "").trim().replace(/[。.!！?？]+$/, "").trim();
}
const Ss = "hello|hi|hey|你好|您好|哈喽|哈啰|哈罗|嗨|嘿|大家好|早上好|晚上好|谢谢|thank\\s+you|thanks", _g = new RegExp("^(?:(?:" + Ss + ")(?=$|[\\s,，、。.!！:：;；]|" + Ss + "|我|今天|记录|帮我|吃|喝)[\\s,，、。.!！:：;；]*)+", "i");
function Cg(t) {
  const s = t.replace(_g, "");
  return s !== t && (!s || /^(?:我|今天|昨天|早上|中午|晚上|早餐|午餐|晚餐|记录|帮我|吃|喝|I\s+(?:ate|had|drank)\b)/i.test(s)) ? s : t;
}
const Xt = (t) => {
  let s;
  t = t.trim();
  do
    s = t, t = $g(Cg(t));
  while (s !== t);
  return t.replace(/(?:吃了|吃过|喝了|喝过)$/, "").replace(/\s*(?:谢谢|麻烦了|就这些|就是这些|thanks|thank you)[。.!！]*$/i, "").trim();
};
function As(t, s, n) {
  if (n in Ot) return { grams: s * Ot[n], estimated: !1, basis: `录音重量：${s}${n}` };
  if (/毫升|ml/.test(n)) return { grams: null, estimated: !0, basis: `录音为 ${s}${n}，请核对并填写重量；不把体积直接当作克数。` };
  let r = null;
  return /^(?:(?:白|熟|蒸|煮熟的?)?米饭|(?:cooked )?rice)$/i.test(t) && n === "碗" ? r = 150 : /^(?:(?:烤|卤|炸|煮)?鸡(?:大|小)?腿|chicken\s+(?:legs?|drumsticks?)|drumsticks?)$/i.test(t) && /个|只/.test(n) ? r = 100 : /^(?:鸡蛋|水煮蛋|水煮鸡蛋|煮鸡蛋|煎鸡蛋|eggs?)$/i.test(t) && /个|只/.test(n) ? r = 50 : /^(?:香蕉|bananas?)$/i.test(t) && /根|个/.test(n) ? r = 100 : /^(?:牛奶|milk)$/i.test(t) && n === "杯" && (r = 200), { grams: r === null ? null : Math.round(s * r * 10) / 10, estimated: !0, basis: r === null ? `录音份量：${s}${n}，请补充可食部克数。` : `份量估算：${s}${n} × ${r} 克可食部；大小、生熟和骨皮需核对。` };
}
function Sg(t) {
  const s = String(t || "").trim().slice(0, 1200), n = [], r = [], d = /早餐|早饭|早上/.test(s) ? "breakfast" : /午饭|午餐|中午/.test(s) ? "lunch" : /晚饭|晚餐|晚上/.test(s) ? "dinner" : "unspecified";
  if (/[?？]|多少|怎么|如何|够不够|(?:不要|别|不)记录|删除|修改|改成|明天|计划|安排|准备|\b(?:what|how|tomorrow)\b/i.test(s)) return { items: [], meal: d, warning: "" };
  /昨天|前天/.test(s) && r.push("原文提到过去日期，请核对卡片日期。");
  const i = s.replace(new RegExp("(" + $s + ")\\s+(?=(?:eggs?|bananas?|chicken\\s+(?:legs?|drumsticks?))\\b)", "gi"), "$1个");
  let u = !1;
  for (let c of i.split(/[,，、;；\n]|还有|以及|和|然后|\s+and\s+/i)) {
    const f = /记录|吃|喝|\bI\s+(?:ate|had|drank)\b/i.test(c);
    if (/(?:没|没有|未|还没|不)(?:吃|喝)|不要|别吃|别喝/i.test(c)) {
      r.push("未加入否定或未食用的描述。");
      continue;
    }
    if (new RegExp("(?:[-−]\\s*\\d+(?:\\.\\d+)?|负[零一二两三四五六七八九十百千点\\d]+)\\s*" + _s, "i").test(c)) {
      r.push("未采用负数份量，请核对原文。");
      continue;
    }
    const v = c.match(/吃了|吃过|喝了|喝过|I\s+ate|I\s+had|I\s+drank/i);
    if (v) {
      const p = Xt(c.slice(0, v.index));
      c = (p && !/跑|步|运动|训练|饭后|之后|以后|刚才|刚刚/.test(p) ? p : "") + c.slice(v.index + v[0].length);
    }
    if (/跑|步行|走路|训练|运动/.test(c) && /公里|千米|分钟|小时/.test(c)) continue;
    const m = [...c.matchAll(new RegExp("(" + $s + ")\\s*(" + _s + ")(半)?", "gi"))].filter((p) => !p.index || !/[a-z0-9]/i.test(c[p.index - 1]));
    if (!m.length) {
      const p = Xt(c);
      p && (f || u) && p.length < 60 && (n.push({ name: p, foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), u = !0);
      continue;
    }
    const C = n.length;
    let h = !1, g = null, y = !1;
    m.forEach((p, _) => {
      const k = Xt(c.slice(_ ? m[_ - 1].index + m[_ - 1][0].length : 0, p.index)), E = Xt(c.slice(p.index + p[0].length, m[_ + 1]?.index ?? c.length)), N = (_ === 0 || h) && !!k, M = N ? k : E, q = p[2].toLowerCase(), H = sa(p[1].toLowerCase()) + (p[3] ? 0.5 : 0);
      if (g && !E && Number.isFinite(H) && (y && q in Ot && (!k || k === g.name) || g.grams === null && k.endsWith(g.name))) {
        Object.assign(g, As(g.name, H, q)), y = !(q in Ot);
        return;
      }
      if (h = N, !M || M.length > 80 || /[?？]/.test(M) || Number.isFinite(H) && H <= 0) return;
      const B = M.match(/^(米饭|白米饭)(清炒西兰花|西兰花|红烧排骨|鸡腿|鸡蛋)$/);
      n.push({ name: B ? B[1] : M, foodId: "", ...Number.isFinite(H) ? As(B ? B[1] : M, H, q) : { grams: null, estimated: !0, basis: `数量“${p[1]}”含义不明确，请核对克数。` } }), B && n.push({ name: B[2], foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), g = n.at(-1), y = !(q in Ot);
    }), n.length > C && (u = !0);
  }
  return n.length > 12 && r.push("最多展示 12 项，请分次确认剩余食物。"), { items: n.slice(0, 12), meal: d, warning: [...new Set(r)].join(" ") };
}
const Ag = /* @__PURE__ */ new Map([["rice", "米饭"], ["eggs", "鸡蛋"], ["egg", "鸡蛋"], ["milk", "牛奶"], ["chicken leg", "鸡腿"], ["chicken legs", "鸡腿"], ["drumstick", "鸡腿"], ["drumsticks", "鸡腿"]]);
function Ig(t) {
  const s = String(t || "").trim(), n = Ag.get(s.toLowerCase()) || s;
  return n ? cn(n, 30).filter((r) => n === "鸡腿" ? /^鸡(?:大|小)?腿(?:肉)?(?:[（(，,]|$)/.test(r.name) : n === "米饭" ? /^(?:白|熟|蒸|煮熟的?)?米饭(?:[（(，,]|$)/.test(r.name) : n === "鸡蛋" ? /^鸡蛋(?:[（(，,]|$)/.test(r.name) : r.name.toLowerCase().includes(n.toLowerCase())).slice(0, 8) : [];
}
const Eg = { class: "vb-voice-transcript" }, xg = ["disabled"], Ug = ["disabled"], jg = {
  key: 0,
  role: "status"
}, Dg = { class: "vb-voice-card-meta" }, Rg = ["max", "disabled"], Ng = ["disabled"], Tg = ["value"], Pg = {
  key: 1,
  role: "status"
}, Og = {
  key: 2,
  class: "vb-muted-empty"
}, Mg = { class: "vb-voice-candidates" }, zg = { class: "vb-voice-candidate-fields" }, Fg = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], Lg = ["onUpdate:modelValue", "disabled", "aria-label"], Vg = ["disabled", "aria-label", "onClick"], Bg = ["onUpdate:modelValue", "disabled", "aria-label"], qg = ["value"], Gg = { class: "vb-voice-estimated" }, Jg = ["onUpdate:modelValue", "disabled"], Hg = ["disabled"], Wg = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Kg = { class: "vb-voice-card-actions" }, Yg = ["disabled"], Xg = ["disabled"], Qg = {
  __name: "VoiceRecordCard",
  props: { transcript: String, date: String },
  emits: ["close", "confirm", "saved"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = U(n.transcript || ""), i = U(""), u = U(n.date || Ee()), c = U("unspecified"), f = U([]), v = U(""), m = U(""), C = U(!1), h = ke(), g = crypto.randomUUID();
    let y = !1;
    Me(() => {
      y = !0;
    });
    function p() {
      const M = Sg(d.value);
      f.value = M.items, c.value = M.meal, v.value = M.warning, i.value = d.value, m.value = "";
    }
    p();
    const _ = Y(() => d.value !== i.value), k = Y(() => !_.value && We(u.value) && u.value <= Ee() && f.value.length > 0 && f.value.every((M) => M.name.trim() && Number(M.grams) >= 0.1 && Number(M.grams) <= 5e3));
    function E(M) {
      M.foodId = "", M.estimated = !0, M.basis = "名称已修改，请重新核对可食部克数。";
    }
    async function N() {
      if (!(C.value || !k.value)) {
        C.value = !0, m.value = "";
        try {
          const M = f.value.map((H) => ({ ...H, grams: Number(H.grams) })), q = M.map((H) => H.foodId).filter(Boolean);
          if (q.length && await Xe(q), y) return;
          if (ke() !== h) throw Error("账号已切换，请重新确认语音记录。");
          r("confirm", { confirmationId: g, actor: h, date: u.value, meal: c.value, items: M, onResult: (H) => {
            C.value = !1, H.ok ? r("saved") : m.value = H.error || "保存未完成，请保留此卡后重试。";
          } });
        } catch (M) {
          C.value = !1, m.value = M.message || "未能读取食物详情，请重试。";
        }
      }
    }
    return (M, q) => (a(), ce(st, {
      title: "语音待确认记录",
      wide: "",
      onClose: q[5] || (q[5] = (H) => M.$emit("close"))
    }, {
      default: tt(() => [
        q[13] || (q[13] = e("p", { class: "vb-voice-card-intro" }, "核对后才写入日记。按个、碗换算的重量是估算；未选择具体目录食物时，营养成分保持未知。", -1)),
        e("label", Eg, [
          q[6] || (q[6] = T("识别原文", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": q[0] || (q[0] = (H) => d.value = H),
            maxlength: "1200",
            rows: "2",
            disabled: C.value,
            "aria-label": "修正语音识别原文"
          }, null, 8, xg), [
            [he, d.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: C.value,
          onClick: p
        }, "按修正文字重新解析", 8, Ug),
        _.value ? (a(), o("p", jg, "识别原文已修改，请先重新解析后确认，避免写入旧候选。")) : w("", !0),
        e("div", Dg, [
          e("label", null, [
            q[7] || (q[7] = T("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": q[1] || (q[1] = (H) => u.value = H),
              type: "date",
              max: b(Ee)(),
              disabled: C.value,
              "aria-label": "语音记录日期"
            }, null, 8, Rg), [
              [he, u.value]
            ])
          ]),
          e("label", null, [
            q[8] || (q[8] = T("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": q[2] || (q[2] = (H) => c.value = H),
              disabled: C.value,
              "aria-label": "语音记录餐次"
            }, [
              (a(!0), o(V, null, W(b(Tt), ([H, B]) => (a(), o("option", {
                key: H,
                value: H
              }, l(B), 9, Tg))), 128))
            ], 8, Ng), [
              [ze, c.value]
            ])
          ])
        ]),
        v.value ? (a(), o("p", Pg, l(v.value), 1)) : w("", !0),
        f.value.length ? w("", !0) : (a(), o("p", Og, "还未提取到食物，可修正原文后重新解析，或手动补充一项。")),
        e("div", Mg, [
          (a(!0), o(V, null, W(f.value, (H, B) => (a(), o("article", {
            key: B,
            class: "vb-voice-candidate"
          }, [
            e("div", zg, [
              e("label", null, [
                T("食物 " + l(B + 1), 1),
                oe(e("input", {
                  "onUpdate:modelValue": (P) => H.name = P,
                  disabled: C.value,
                  maxlength: "100",
                  "aria-label": "食物名称 " + (B + 1),
                  onInput: (P) => E(H)
                }, null, 40, Fg), [
                  [he, H.name]
                ])
              ]),
              e("label", null, [
                q[9] || (q[9] = T("可食部（克）", -1)),
                oe(e("input", {
                  "onUpdate:modelValue": (P) => H.grams = P,
                  disabled: C.value,
                  type: "number",
                  min: "0.1",
                  max: "5000",
                  step: "0.1",
                  placeholder: "待确认",
                  "aria-label": "食物克数 " + (B + 1)
                }, null, 8, Lg), [
                  [he, H.grams]
                ])
              ]),
              e("button", {
                type: "button",
                class: "vb-icon-button",
                disabled: C.value,
                "aria-label": "移除语音食物 " + (B + 1),
                onClick: (P) => f.value.splice(B, 1)
              }, [
                F(J, {
                  name: "close",
                  size: 16
                })
              ], 8, Vg)
            ]),
            e("label", null, [
              q[11] || (q[11] = T("匹配目录样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": (P) => H.foodId = P,
                disabled: C.value,
                "aria-label": "匹配食物 " + (B + 1)
              }, [
                q[10] || (q[10] = e("option", { value: "" }, "仅记名称（营养成分未知）", -1)),
                (a(!0), o(V, null, W(b(Ig)(H.name), (P) => (a(), o("option", {
                  key: P.key,
                  value: P.key
                }, l(P.name) + " · " + l(P.state || "请核对品种与做法"), 9, qg))), 128))
              ], 8, Bg), [
                [ze, H.foodId]
              ])
            ]),
            e("small", null, l(H.basis), 1),
            e("label", Gg, [
              oe(e("input", {
                "onUpdate:modelValue": (P) => H.estimated = P,
                type: "checkbox",
                disabled: C.value
              }, null, 8, Jg), [
                [gt, H.estimated]
              ]),
              q[12] || (q[12] = T("重量为估算", -1))
            ])
          ]))), 128))
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: C.value || f.value.length >= 12,
          onClick: q[3] || (q[3] = (H) => f.value.push({ name: "", foodId: "", grams: null, estimated: !0, basis: "手动补充，请核对可食部克数。" }))
        }, "＋ 补充食物", 8, Hg),
        m.value ? (a(), o("p", Wg, l(m.value), 1)) : w("", !0),
        e("div", Kg, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: C.value,
            onClick: q[4] || (q[4] = (H) => M.$emit("close"))
          }, "仅保留文字", 8, Yg),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: C.value || !k.value,
            onClick: N
          }, l(C.value ? "正在保存…" : "确认写入日记"), 9, Xg)
        ])
      ]),
      _: 1
    }));
  }
}, Zg = /* @__PURE__ */ Je(Qg, [["__scopeId", "data-v-fb1fd975"]]);
function e1(t, s, n) {
  let r = !1, d = !1, i = null, u = null, c = null, f = 0, v = "", m = "";
  const C = "--vb-sticky-topbar-height";
  function h() {
    if (f = 0, d) return;
    const p = t.value, _ = Math.ceil(p?.getBoundingClientRect().height || 0), k = _ + "px", E = document.documentElement.style;
    E.getPropertyValue(C) !== k && E.setProperty(C, k), p?.classList.toggle("is-scrolled", _ > 0 && Math.max(0, window.scrollY || 0) + Math.max(0, s.value?.scrollTop || 0) > 4);
  }
  function g() {
    !f && !d && (f = requestAnimationFrame(h));
  }
  function y() {
    !r || d || (c !== s.value && (c?.removeEventListener("scroll", g), c = s.value, c?.addEventListener("scroll", g, { passive: !0 })), u !== t.value && (u && i?.unobserve(u), u = t.value, u && i?.observe(u)), h());
  }
  be([t, s, n], y, { flush: "post" }), Ge(() => {
    r = !0;
    const p = document.documentElement.style;
    v = p.getPropertyValue(C), m = p.getPropertyPriority(C), typeof ResizeObserver < "u" && (i = new ResizeObserver(g)), window.addEventListener("scroll", g, { passive: !0 }), window.addEventListener("resize", g, { passive: !0 }), y();
  }), Me(() => {
    d = !0, cancelAnimationFrame(f), i?.disconnect(), c?.removeEventListener("scroll", g), window.removeEventListener("scroll", g), window.removeEventListener("resize", g), t.value?.classList.remove("is-scrolled");
    const p = document.documentElement.style;
    v ? p.setProperty(C, v, m) : p.removeProperty(C);
  });
}
const t1 = ["data-theme"], n1 = ["inert"], s1 = { class: "vb-breadcrumb" }, a1 = { class: "vb-topbar-actions" }, o1 = { class: "vb-local-chip" }, l1 = ["aria-label"], i1 = {
  key: 0,
  class: "vb-storage-error",
  role: "alert"
}, r1 = {
  key: 9,
  role: "alert"
}, u1 = {
  key: 2,
  class: "vb-footer"
}, d1 = { class: "vb-reset-actions" }, c1 = {
  key: 6,
  class: "vb-toast",
  role: "status"
}, v1 = {
  __name: "App",
  props: {
    initialPage: String,
    initialEditor: Boolean
  },
  setup(t) {
    const s = ba(() => import("./BackendPage-CRu-rNCR.js")), { state: n, theme: r, nutrition: d, records: i, storageError: u, updateProfile: c, saveRecord: f, saveVoiceRecord: v, clearDraftAfterSave: m, addToDraft: C, addPlanToDraft: h, toggleHabit: g } = Gn(), { toggleTheme: y } = _a(r), { reports: p, reportStorageError: _, loadReports: k, latestReport: E, isStale: N, generateReport: M } = Wn();
    k();
    const q = t, H = Y(() => n.flags.includes("孕期或哺乳期") ? { ...n.profile, physiologicalStage: "special" } : n.profile || {}), B = { overview: "/", dietAssistant: "/chat", diary: "/diary", mealplan: "/plan", assessment: "/analysis", food: "/foods", profile: "/profile", about: "/about", membership: "/membership", backend: "/backend" }, P = U(location.pathname === "/" ? q.initialPage ?? Se() : Se()), ue = U(q.initialEditor), ye = U(!1), _e = U(!1), Q = U(null), Ne = U(null), ve = U(null), fe = U(Ee()), Ae = U(!1), Te = U(null), se = U(null);
    e1(Te, se, P);
    const I = U([]), $ = Y(() => I.value.length > 0), S = Y(() => ({ overview: ["查看已记录摄入与能量需求。", "未记录日期不会按零摄入计算。"], diary: ["选择照片后核对食物与克数。", "保存记录后才会计入当天汇总。"], food: ["搜索具体品种并核对生熟状态。", "营养数据按每100克可食部展示。"], mealplan: ["方案只是待确认建议。", "核对份量与价格后再加入草稿。"], dietAssistant: ["提问前可选择是否联网。", "照片识别与 AI 估算都需要核对。"], assessment: ["比较前先确认记录覆盖范围。"], profile: ["在这里调整自动分析和照片识别。"], about: ["查看数据依据、安全与隐私说明。"] })[P.value] || []);
    function z({ label: K, restore: L }) {
      I.value = [...I.value.slice(-9), { label: K, restore: L }], clearTimeout(D), Q.value = { message: K + "，可撤销", undo: O }, D = setTimeout(() => Q.value = null, 7e3);
    }
    function O() {
      const K = I.value.at(-1);
      K && (I.value = I.value.slice(0, -1), K.restore(), Q.value = null);
    }
    ls("pushUndo", z);
    const ee = U(""), le = U(""), re = U(""), ge = Y(() => p.value.find((K) => K.id === le.value) || E(ee.value)), pe = Y(() => n.records.find((K) => K.date === ee.value)), G = { overview: "概览", dietAssistant: "维衡 AI 助手", assessment: "营养分析", mealplan: "膳食方案", diary: "饮食记录", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, j = Y(() => Re.value ? Qt.value === "error" ? "账号同步暂不可用 · 本机副本保留" : Qt.value === "syncing" || Qt.value === "pending" ? "账号数据同步中…" : "邮箱账号 · 服务器保存" : "游客本地保存 · AI 按需联网");
    let D, Z = 0;
    function ae(K, L = null) {
      L && z({ label: K, restore: L }), clearTimeout(D), Q.value = { message: K, undo: L ? O : null }, D = setTimeout(() => Q.value = null, 7e3);
    }
    function Se() {
      return /^\/backend(?:\/|$)/.test(location.pathname) ? "backend" : Object.entries(B).find(([, K]) => K === location.pathname.replace(/\/$/, "") || K === location.pathname)?.[0] || "overview";
    }
    function wt() {
      Ye(() => {
        Ne.value?.focus({ preventScroll: !0 });
        let K = "";
        try {
          K = decodeURIComponent(location.hash.slice(1));
        } catch {
        }
        K ? document.getElementById(K)?.scrollIntoView({ block: "start" }) : (Ne.value?.closest?.(".vb-main")?.scrollTo?.({ top: 0, behavior: "auto" }), window.scrollTo({ top: 0, behavior: "auto" }));
      });
    }
    function Ie(K, L = "") {
      if (!Object.hasOwn(B, K) || K === "backend" && Re.value?.role !== "judge") return;
      P.value = K;
      const ne = B[K] + (typeof L == "string" && /^[a-z0-9-]+$/i.test(L) ? "#" + L : "");
      location.pathname + location.search + location.hash !== ne && history.pushState(null, "", ne), wt();
    }
    function At() {
      ue.value = !1, ye.value = !0;
    }
    function Lt() {
      ye.value = !1;
    }
    function $t(K) {
      _e.value = !1, Ie("about"), Ye(() => document.getElementById(K)?.scrollIntoView({ block: "start" }));
    }
    function Vt(K) {
      const L = c(K);
      if (L) {
        ae(L);
        return;
      }
      ue.value = !1, Ie("overview"), ae(Re.value ? "身体档案已保存，账号同步状态可在账号面板查看" : "身体档案已保存到当前浏览器");
    }
    async function It(K, L = !1) {
      const ne = ++Z;
      re.value = "", ee.value = K.date, le.value = "";
      try {
        const xe = M(K, H.value, { force: L });
        await Ye();
        const Fe = await xe;
        ne === Z && ee.value === K.date && (le.value = Fe?.id || "");
      } catch (xe) {
        ne === Z && (re.value = xe.message || "分析暂时不可用，请重试。");
      }
    }
    const Pe = U(null);
    function Et(K) {
      K.actor === ke() && (Pe.value = K);
    }
    function _t() {
      Pe.value?.onClose?.(), Pe.value = null;
    }
    function xt() {
      const K = Pe.value;
      Pe.value = null, K?.onSaved?.();
    }
    function at(K) {
      if (K.actor !== ke()) {
        K.onResult?.({ ok: !1, error: "账号已切换，请重新确认记录。" });
        return;
      }
      const L = v(K);
      L.ok && (fe.value = K.date, L.duplicate || dn(ke(), "record", { recordDate: K.date }), ae(L.duplicate ? "这次语音已经记录，无需重复保存。" : "语音记录已写入日记。")), K.onResult?.(L);
    }
    function Qe(K) {
      if (!Ae.value) {
        Ae.value = !0;
        try {
          const L = f(K);
          if (!L.ok) {
            ae(L.error);
            return;
          }
          dn(ke(), "record", { recordDate: L.record.date }), fe.value = L.record.date, m(L.record.date, L.record), ae("饮食记录已保存，正在生成 AI 分析"), It(L.record);
        } finally {
          Ae.value = !1;
        }
      }
    }
    function Bt(K, L) {
      ee.value = K, le.value = L || "", re.value = "";
    }
    function mt(K) {
      We(K) && K <= Ee() && (fe.value = K), ee.value = "", Ie("diary");
    }
    function Be(K = ee.value) {
      const L = n.records.find((ne) => ne.date === K);
      L && It(L, !0);
    }
    function pn(K) {
      if (!We(K.date) || K.date > Ee() || Number(K.grams) < 0.1 || Number(K.grams) > 5e3) {
        ae("请核对日期与食用克数。");
        return;
      }
      const L = C(K);
      fe.value = K.date, ve.value = null, Ie("diary"), ae(L ? "已加入“本次选择”，核对后保存这一天。" : "已加入当前页面，但本地存储失败，请保留此页。");
    }
    async function bn(K) {
      const L = ke();
      try {
        if (await Xe(K.items.map((xe) => xe.foodId)), L !== ke()) return;
      } catch (xe) {
        K.onResult?.({ ok: !1, error: xe.message }), ae(xe.message);
        return;
      }
      const ne = h(K);
      if (K.onResult?.(ne), !ne.ok) {
        ae(ne.error);
        return;
      }
      fe.value = K.date, Ie("diary"), ae(ne.duplicate ? "该方案已加入草稿，不会重复添加。" : "已加入本次选择；实际吃过后核对份量并保存当天记录。");
    }
    function fn(K) {
      const L = n.records.find((ne) => ne.date === K);
      L && (n.records = n.records.filter((ne) => ne.date !== K), ae("这条饮食记录已删除，报告快照仍保留。", () => {
        f(L), Q.value = null;
      }));
    }
    function qt(K) {
      const L = K.target?.closest?.("input,textarea,[contenteditable]"), ne = K.ctrlKey || K.metaKey;
      ne && K.key.toLowerCase() === "k" ? (K.preventDefault(), Ie("food"), Ye(() => document.querySelector('[aria-label="食物查询关键词"]')?.focus())) : ne && K.key.toLowerCase() === "s" && P.value === "diary" ? (K.preventDefault(), document.querySelector(".vb-save-record:not(:disabled)")?.click()) : ne && K.key.toLowerCase() === "z" && !L && $.value ? (K.preventDefault(), O()) : K.key === "?" && !ne && !L && (K.preventDefault(), _e.value = !0);
    }
    function Gt() {
      P.value = Se(), wt();
    }
    function Ut() {
      ee.value = "", ve.value = null, Q.value = null, Ie("membership");
    }
    ls("openMembership", Ut);
    function pt() {
      ae("当前积分不足，可前往会员中心领取积分或查看会员方案。"), Q.value.credits = !0;
    }
    const Ct = () => {
      Jn().catch(() => {
      });
    };
    return Ge(() => {
      Se() !== P.value && history.replaceState(null, "", B[P.value] || "/"), wt(), Ct(), window.addEventListener("focus", Ct), window.addEventListener("weiheng-credits-exhausted", pt), window.addEventListener("keydown", qt), window.addEventListener("popstate", Gt);
    }), Me(() => {
      clearTimeout(D), window.removeEventListener("focus", Ct), window.removeEventListener("weiheng-credits-exhausted", pt), window.removeEventListener("keydown", qt), window.removeEventListener("popstate", Gt);
    }), (K, L) => (a(), o("div", {
      class: $e(["vb-app", { "is-diary": P.value === "diary", "is-chat": P.value === "dietAssistant", "is-admin": P.value === "backend" }]),
      "data-theme": b(r)
    }, [
      e("div", {
        inert: ye.value || ue.value || ve.value || ee.value || _e.value || void 0
      }, [
        P.value !== "backend" ? (a(), ce(Ca, {
          key: 0,
          active: P.value,
          onNavigate: Ie,
          onHelp: L[0] || (L[0] = (ne) => _e.value = !0)
        }, null, 8, ["active"])) : w("", !0),
        e("div", {
          ref_key: "mainShell",
          ref: se,
          class: "vb-main"
        }, [
          P.value !== "backend" ? (a(), o("header", {
            key: 0,
            ref_key: "topbar",
            ref: Te,
            class: "vb-topbar"
          }, [
            e("span", s1, [
              L[25] || (L[25] = e("span", null, "营养工作台", -1)),
              L[26] || (L[26] = e("i", null, "/", -1)),
              T(l(G[P.value]), 1)
            ]),
            e("div", a1, [
              e("span", o1, [
                L[27] || (L[27] = e("i", { class: "vb-status-dot" }, null, -1)),
                T(l(j.value), 1)
              ]),
              e("button", {
                class: "vb-account-trigger vb-topbar-help",
                "aria-label": "使用帮助",
                onClick: L[1] || (L[1] = (ne) => _e.value = !0)
              }, "帮助"),
              e("button", {
                class: "vb-account-trigger vb-topbar-membership",
                onClick: L[2] || (L[2] = (ne) => Ie("membership"))
              }, "会员"),
              b(Re)?.role === "judge" ? (a(), o("button", {
                key: 0,
                class: "vb-account-trigger",
                onClick: L[3] || (L[3] = (ne) => Ie("backend"))
              }, "后端管理")) : w("", !0),
              e("button", {
                class: "vb-account-trigger vb-topbar-account",
                onClick: At
              }, l(b(Re) ? "账号" : "登录"), 1),
              e("button", {
                class: "vb-theme-button",
                "aria-label": b(r) === "light" ? "切换至深色模式" : "切换至浅色模式",
                onClick: L[4] || (L[4] = (...ne) => b(y) && b(y)(...ne))
              }, [
                F(J, {
                  name: b(r) === "light" ? "moon" : "sun",
                  size: 19
                }, null, 8, ["name"])
              ], 8, l1),
              e("button", {
                class: "vb-avatar",
                "aria-label": "查看个人档案",
                onClick: L[5] || (L[5] = (ne) => Ie("profile"))
              }, [
                F(J, {
                  name: "person",
                  size: 18
                })
              ])
            ])
          ], 512)) : w("", !0),
          e("main", {
            ref_key: "content",
            ref: Ne,
            class: "vb-content",
            tabindex: "-1"
          }, [
            b(u) || b(_) ? (a(), o("p", i1, l(b(u) || b(_)), 1)) : w("", !0),
            (a(), o(V, { key: 1 }, [
              oe(F(pu, {
                active: P.value === "dietAssistant",
                records: b(n).records,
                targets: b(d),
                profile: H.value,
                "initial-date": fe.value,
                onProposeVoiceRecord: Et,
                onCancelVoiceRecord: _t
              }, null, 8, ["active", "records", "targets", "profile", "initial-date"]), [
                [pa, P.value === "dietAssistant"]
              ]),
              P.value === "overview" ? (a(), ce(Sa, {
                key: 0,
                profile: H.value,
                nutrition: b(d),
                "record-count": b(i).length,
                records: b(i),
                reports: b(p),
                onEdit: L[6] || (L[6] = (ne) => ue.value = !0),
                onNavigate: Ie
              }, null, 8, ["profile", "nutrition", "record-count", "records", "reports"])) : w("", !0),
              P.value === "assessment" ? (a(), ce(ld, {
                key: 1,
                records: b(i),
                habits: b(n).habits,
                flags: b(n).flags,
                reports: b(p),
                profile: H.value,
                onNavigate: Ie,
                onToggleHabit: b(g),
                onOpenReport: Bt,
                onRetryReport: Be,
                onRecordDate: mt
              }, null, 8, ["records", "habits", "flags", "reports", "profile", "onToggleHabit"])) : P.value === "diary" ? (a(), ce(iv, {
                key: 2,
                records: b(i),
                reports: b(p),
                profile: H.value,
                nutrition: b(d),
                "initial-date": fe.value,
                saving: Ae.value,
                onSave: Qe,
                onRemove: fn,
                onAnalysis: Bt,
                onBrowse: L[7] || (L[7] = (ne) => Ie("food")),
                onDetail: L[8] || (L[8] = (ne) => ve.value = b(de)[ne])
              }, null, 8, ["records", "reports", "profile", "nutrition", "initial-date", "saving"])) : P.value === "food" ? (a(), ce(pm, {
                key: 3,
                onDetail: L[9] || (L[9] = (ne) => ve.value = b(de)[ne])
              })) : P.value === "mealplan" ? (a(), ce(Kp, {
                key: 4,
                nutrition: b(d),
                preferences: b(n).preferences,
                flags: b(n).flags,
                profile: H.value,
                records: b(n).records,
                onNavigate: Ie,
                onAddPlan: bn
              }, null, 8, ["nutrition", "preferences", "flags", "profile", "records"])) : P.value === "profile" ? (a(), ce(db, {
                key: 5,
                profile: H.value,
                nutrition: b(d),
                flags: b(n).flags,
                "onUpdate:flags": L[10] || (L[10] = (ne) => b(n).flags = ne),
                preferences: b(n).preferences,
                "onUpdate:preferences": L[11] || (L[11] = (ne) => b(n).preferences = ne),
                onEdit: L[12] || (L[12] = (ne) => ue.value = !0)
              }, null, 8, ["profile", "nutrition", "flags", "preferences"])) : P.value === "about" ? (a(), ce(kf, {
                key: 6,
                flags: b(n).flags,
                onNavigate: Ie
              }, null, 8, ["flags"])) : P.value === "backend" && b(Re)?.role === "judge" ? (a(), ce(b(s), {
                key: 7,
                onExit: L[13] || (L[13] = (ne) => Ie("overview")),
                onNavigate: Ie
              })) : P.value === "membership" ? (a(), ce(wg, { key: 8 })) : P.value === "backend" ? (a(), o("section", r1, [...L[28] || (L[28] = [
                e("h1", null, "404", -1),
                e("p", null, "页面不存在。", -1)
              ])])) : w("", !0)
            ], 64)),
            P.value !== "backend" ? (a(), o("footer", u1, [
              F(J, {
                name: "leaf",
                size: 14
              }),
              L[29] || (L[29] = T("维衡 AI · 把健康，放进每一餐", -1)),
              L[30] || (L[30] = e("span", null, "营养信息仅供一般参考 · © 2026 维衡 AI 版权所有", -1))
            ])) : w("", !0)
          ], 512)
        ], 512)
      ], 8, n1),
      Pe.value ? (a(), ce(Zg, {
        key: 0,
        transcript: Pe.value.transcript,
        date: Pe.value.date,
        onClose: _t,
        onConfirm: at,
        onSaved: xt
      }, null, 8, ["transcript", "date"])) : w("", !0),
      ue.value ? (a(), ce(Oo, {
        key: 1,
        profile: b(n).profile,
        onComplete: Vt,
        onClose: L[14] || (L[14] = (ne) => ue.value = !1),
        onLogin: At
      }, null, 8, ["profile"])) : w("", !0),
      ye.value ? (a(), ce(Aa, {
        key: 2,
        onClose: Lt
      })) : w("", !0),
      ve.value ? (a(), ce(xl, {
        key: 3,
        "food-id": ve.value.key,
        onClose: L[15] || (L[15] = (ne) => ve.value = null),
        onAdd: pn
      }, null, 8, ["food-id"])) : w("", !0),
      ee.value ? (a(), ce(di, {
        key: 4,
        report: ge.value,
        record: pe.value,
        stale: ge.value ? b(N)(ge.value, pe.value, H.value) : !1,
        error: re.value,
        date: ee.value,
        onRecord: L[16] || (L[16] = (ne) => mt(ee.value)),
        onClose: L[17] || (L[17] = (ne) => {
          ee.value = "", le.value = "";
        }),
        onRetry: L[18] || (L[18] = (ne) => Be())
      }, null, 8, ["report", "record", "stale", "error", "date"])) : w("", !0),
      _e.value ? (a(), ce(st, {
        key: 5,
        title: "使用帮助",
        onClose: L[22] || (L[22] = (ne) => _e.value = !1)
      }, {
        default: tt(() => [
          e("p", null, "当前页面：" + l(G[P.value]), 1),
          e("ul", null, [
            (a(!0), o(V, null, W(S.value, (ne) => (a(), o("li", { key: ne }, l(ne), 1))), 128))
          ]),
          L[31] || (L[31] = e("h3", null, "快捷键", -1)),
          L[32] || (L[32] = e("ul", null, [
            e("li", null, "Ctrl/Cmd+K：搜索食物"),
            e("li", null, "Ctrl/Cmd+S：保存饮食记录"),
            e("li", null, "Ctrl/Cmd+Z：撤销最近一次移除或删除"),
            e("li", null, "?：打开帮助；Esc：关闭弹窗")
          ], -1)),
          L[33] || (L[33] = e("h3", null, "常见问题", -1)),
          L[34] || (L[34] = e("ul", null, [
            e("li", null, "未知值不会按零计算。"),
            e("li", null, "AI 估算与数据库值分开标记。"),
            e("li", null, "照片识别结果请核对食物与克数。"),
            e("li", null, "导出前确认记录和日期。")
          ], -1)),
          e("div", d1, [
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: L[19] || (L[19] = (ne) => $t("reference-title"))
            }, "数据依据"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: L[20] || (L[20] = (ne) => $t("about-safety-heading"))
            }, "安全中心"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: L[21] || (L[21] = (ne) => $t("about-reset-heading"))
            }, "隐私与使用说明")
          ])
        ]),
        _: 1
      })) : w("", !0),
      Q.value ? (a(), o("div", c1, [
        F(J, {
          name: "check",
          size: 17
        }),
        e("span", null, l(Q.value.message), 1),
        Q.value.credits ? (a(), o("button", {
          key: 0,
          onClick: Ut
        }, "前往会员中心")) : w("", !0),
        Q.value.undo ? (a(), o("button", {
          key: 1,
          onClick: L[23] || (L[23] = (...ne) => Q.value.undo && Q.value.undo(...ne))
        }, "撤销")) : w("", !0),
        e("button", {
          class: "vb-toast-close",
          "aria-label": "关闭通知",
          onClick: L[24] || (L[24] = (ne) => Q.value = null)
        }, [
          F(J, {
            name: "close",
            size: 15
          })
        ])
      ])) : w("", !0)
    ], 10, t1));
  }
}, m1 = /* @__PURE__ */ Je(v1, [["__scopeId", "data-v-9345622f"]]), k1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: m1
}, Symbol.toStringTag, { value: "Module" }));
export {
  k1 as A,
  Wa as C,
  Fs as M
};

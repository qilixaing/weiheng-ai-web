import { r as x, a as Z, b as Ot, w as me, o as a, d as l, e, F as B, f as Y, n as bn, g as $e, h as Me, i as F, j as $, k as ze, t as o, l as de, m as oe, v as ge, p as M, u as b, q as Le, s as Oe, x as Pe, y as Be, z as on, T as Ps, A as pt, B as qn, C as Re, D as ht, E as Ia, G as Ea, H as ps, I as Ms, J as xa, K as Cn, L as Ua, M as ja, N as bs } from "./vue-runtime-CpDxI7PM.js";
import { v as Xe, t as xe, F as ve, c as Ft, r as kt, m as Os, n as Da, a as Tn, b as zt, A as Gn, d as zs, e as tt, f as Fs, g as rn, M as ot, h as Jn, i as un, j as Hn, _ as J, p as Ra, s as Ls, k as Tt, l as fs, N as Na, o as ct, q as We, L as Vs, u as Ta, w as Ge, C as _n, G as Bs, x as Pn, y as fn, z as Pa, B as Ma, D as An, P as Sn, R as Oa, E as In, H as za, I as gs, J as It, K as Yt, O as qs, Q as Wn, S as Kn, T as Fa, U as La, V as Va, W as Ba } from "./useThemeTransition-Dj1bBCei.js";
import { a as qe, t as Gs, b as qa, c as ke, s as Ga, d as Ne, e as Ja, f as Ha, g as Wa, h as Ka, i as Ya, j as tn } from "./main-CT84bJZQ.js";
import { i as yt, l as Xa, a as Mn, b as Qa, c as Za, r as el } from "./localDatabase-Dz1moykX.js";
import { _ as Yn, a as tl } from "./IntakeAnalysis-BpWaKQQs.js";
import { deleteAccountImage as nl, fetchAccountImage as sl, uploadAccountImage as al } from "./accountMedia-BiIkdY3_.js";
function ll(t, s) {
  if (!s || !Xe(s.date) || s.date > xe() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(s.meal) || !Array.isArray(s.items) || !s.items.length || s.items.length > 12 || !/^[a-f0-9-]{36}$/i.test(s.confirmationId || "")) throw Error("请核对语音记录的日期、餐次和食物。");
  if (t && t.date !== s.date) throw Error("记录日期已变化，请重新确认。");
  const n = s.items.map((r, u) => {
    const c = r.foodId && Object.hasOwn(ve, r.foodId) ? ve[r.foodId] : null, m = Number(r.grams), v = String(c?.name || r.name || "").trim();
    if (r.foodId && !c || !v || v.length > 100 || !Number.isFinite(m) || m < 0.1 || m > 5e3) throw Error("请为每项食物填写 0.1～5000 克，并确认具体食物。");
    return { id: "voice-" + s.confirmationId + "-" + u, foodId: c?.key || null, name: v, grams: m, meal: s.meal, source: "voice", estimated: !!r.estimated, referenceConfirmed: !0, ...c ? { nutritionSnapshot: Ft(c) } : {} };
  }), i = kt(t), d = n.filter((r) => i.some((u) => u.id === r.id));
  if (d.length === n.length) return { record: t, entries: [], duplicate: !0 };
  if (d.length) throw Error("这次语音已有部分记录，请打开日记核对，避免重复添加。");
  if (i.length + n.length > 300) throw Error("当天食物已达到 300 项，请核对后再添加。");
  return { record: Os({ ...t, date: s.date, entries: [...i, ...n] }, t), entries: n, duplicate: !1 };
}
function ol(t, s, n) {
  if (t)
    if (Array.isArray(t.savedEntries)) t.savedEntries = kt(s);
    else for (const i of n) t.entries.some((d) => d.id === i.id) || t.entries.push(i);
}
function il(t, s) {
  if (!s || !Xe(s.date) || s.date > xe() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(s.meal) || !Array.isArray(s.items) || !s.items.length || s.items.length > 8) throw new Error("请核对方案日期、餐次和食物列表。");
  const n = String(s.confirmationId || "").slice(0, 100);
  if (!n) throw new Error("方案缺少确认编号，请重新生成。");
  if (t.appliedBatches?.includes(n)) return { draft: t, duplicate: !0 };
  const i = s.items.map((d) => {
    const r = ve[d.foodId], u = Number(d.grams);
    if (!r || !Number.isFinite(u) || u < 0.1 || u > 5e3) throw new Error("方案含无效食物或克数，未加入记录。");
    return { id: n + ":" + r.key, foodId: r.key, name: r.name, grams: u, meal: s.meal, group: r.group, source: "catalogue", estimated: !0, referenceConfirmed: !0, nutritionSnapshot: Ft(r) };
  });
  if (new Set(i.map((d) => d.foodId)).size !== i.length) throw new Error("方案含重复食物，未加入记录。");
  return { draft: { ...t, entries: [...t.entries || [], ...i], appliedBatches: [...t.appliedBatches || [], n] }, duplicate: !1 };
}
const dn = "weiheng.local.v2", Js = "weiheng.theme.v1", ft = (t) => t == null || typeof t == "string" && t.trim() === "" ? void 0 : Number.isFinite(Number(t)) ? Number(t) : void 0;
function hs(t) {
  if (!t) return null;
  const s = ["male", "男", "男性"].includes(t.sex || t.gender) ? "male" : ["female", "女", "女性"].includes(t.sex || t.gender) ? "female" : "", n = (
    /** @type {Record<string,string>} */
    { low: "sedentary", high: "heavy", active: "heavy" }
  ), i = Gn.some((r) => r.key === t.activity) ? t.activity : n[String(t.activity)] || "";
  if (zt({ ...t, sex: s, activity: i })) return null;
  const d = { ...t, sex: s, age: ft(t.age), height: ft(t.height), weight: ft(t.weight), activity: i };
  return zt(d) ? null : { ...d, sex: (
    /** @type {'male'|'female'} */
    s
  ), activity: String(i) };
}
function Hs() {
  const t = { profile: null, records: [], drafts: {}, plans: [], habits: {}, flags: [], preferences: "" };
  try {
    const s = JSON.parse(qe.getItem(dn) || "null");
    if (s && typeof s == "object") {
      for (const d of [...Array.isArray(s.records) ? s.records : [], ...Object.values(s.drafts || {})]) for (const r of Array.isArray(d?.entries) ? d.entries : []) r.foodId === "cabbage" && r.name === "白菜" && (r.referenceConfirmed = !1);
      return { ...t, ...s, drafts: s.drafts && typeof s.drafts == "object" ? s.drafts : {}, profile: hs(s.profile), records: Array.isArray(s.records) ? s.records : [] };
    }
    const n = JSON.parse(qe.getItem("vitabalance.v1") || qe.getItem("vitabalance.guest.v1") || "null"), i = [["medication", "正在使用药物"], ["condition", "有需要管理的健康状况"], ["special", "孕期或哺乳期"], ["supplements", "正在使用营养补充剂"]];
    return n ? { ...t, profile: hs(n.profile), records: Array.isArray(n.records) ? n.records : [], plans: Array.isArray(n.plans) ? n.plans : [], flags: i.filter(([d]) => n.profile?.[d]).map(([, d]) => d), preferences: [n.profile?.avoid, n.profile?.allergies ? "需要核对的过敏或不耐受项：" + n.profile.allergies : ""].filter(Boolean).join("；") } : t;
  } catch {
    return t;
  }
}
const Ce = Ot(Hs()), gt = x("");
let On = !1;
typeof window < "u" && window.addEventListener("weiheng-account-synced", () => {
  On = !0;
  try {
    Object.assign(Ce, Hs());
  } finally {
    On = !1;
  }
});
const rl = (() => {
  try {
    return qe.getItem(Js);
  } catch {
    return null;
  }
})(), Ws = x(rl === "dark" ? "dark" : "light"), nn = Z(() => zs(Ce.flags.includes("孕期或哺乳期") ? null : Ce.profile));
me(Ce, () => {
  if (!(yt() || On))
    try {
      qe.setItem(dn, JSON.stringify({ ...Ce, calculated: nn.value })), gt.value = "";
    } catch {
      gt.value = "浏览器未能保存，请检查本地存储空间或隐私设置。";
    }
}, { deep: !0, flush: "sync" });
me(Ws, (t) => {
  if (!yt())
    try {
      qe.setItem(Js, t);
    } catch {
      gt.value = "主题偏好暂时无法保存。";
    }
});
function Xn() {
  const t = Z(() => [...Ce.records].sort((v, h) => h.date.localeCompare(v.date)));
  function s(v) {
    const h = zt(v);
    return h || (Ce.profile = { ...Ce.profile, sex: v.sex || "", ageMonths: ft(v.ageMonths), physiologicalStage: v.physiologicalStage || "general", age: ft(v.age), height: ft(v.height), weight: ft(v.weight), activity: v.activity, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, "");
  }
  function n(v) {
    if (yt()) return { ok: !1, error: "正在重置本地数据，已停止保存。" };
    if (!Xe(v.date)) return { ok: !1, error: "请选择有效日期。" };
    const h = Ce.records.find((p) => p.date === v.date), w = Array.isArray(v.entries) ? Os(v, h) : (
      /** @type {DailyRecord} */
      { ...v, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
    );
    if (h && Tn(h) === Tn(w) && JSON.stringify(h.photoReportIds || []) === JSON.stringify(w.photoReportIds || [])) return { ok: !0, record: h, unchanged: !0 };
    const f = [...Ce.records.filter((p) => p.date !== w.date), w];
    try {
      qe.setItem(dn, JSON.stringify({ ...Ce, records: f, calculated: nn.value }));
    } catch {
      return gt.value = "保存未完成：浏览器本地空间不足或禁止存储。请保留此页，调整后重试。", { ok: !1, error: gt.value };
    }
    return Ce.records = f, { ok: !0, record: w };
  }
  function i(v) {
    if (yt()) return { ok: !1, error: "正在重置数据，暂停保存。" };
    try {
      const h = Ce.records.find((p) => p.date === v.date), w = ll(h, v);
      if (w.duplicate) return { ok: !0, duplicate: !0, record: h };
      const f = n(w.record);
      return f.ok ? (ol(Ce.drafts[v.date], f.record, w.entries), { ...f, duplicate: !1 }) : f;
    } catch (h) {
      return { ok: !1, error: h.message || "语音记录保存失败，请保留当前卡片。" };
    }
  }
  function d(v, h) {
    const w = r(v);
    w && (w.savedEntries = JSON.parse(JSON.stringify(Array.isArray(h?.entries) ? h.entries : [])), w.entries = [], w.photoId = null, w.recognition = null, w.appliedBatches = [], w.photoReportIds = [...h?.photoReportIds || []]);
  }
  function r(v) {
    if (!Xe(v)) return null;
    if (!Ce.drafts[v]) {
      const h = Ce.records.find((w) => w.date === v);
      Ce.drafts[v] = { date: v, entries: kt(h), notes: h?.notes || "", photoId: h?.photoId || null, recognition: null, appliedBatches: [], photoReportIds: [...h?.photoReportIds || []] };
    }
    return Ce.drafts[v];
  }
  function u(v) {
    const h = r(v.date);
    if (!h) return !1;
    const w = ve[v.foodId || ""];
    return h.entries.push({ id: crypto.randomUUID(), foodId: v.foodId || null, name: w?.name || v.name || "", grams: Number(v.grams), meal: v.meal || "unspecified", group: v.group, source: v.source || "catalogue", estimated: !!v.estimated, referenceConfirmed: !0, nutritionSnapshot: Da(v.nutritionSnapshot, w?.key) || Ft(w) }), !gt.value;
  }
  function c(v, h) {
    const w = new Set(Ce.habits[v] || []);
    w.has(h) ? w.delete(h) : w.add(h), Ce.habits[v] = [...w];
  }
  function m(v) {
    if (yt()) return { ok: !1, error: "正在重置数据，暂停添加。" };
    try {
      const h = Ce.drafts[v.date] || { date: v.date, entries: kt(Ce.records.find((p) => p.date === v.date)), appliedBatches: [] }, w = il(h, v);
      if (w.duplicate) return { ok: !0, duplicate: !0 };
      const f = { ...Ce.drafts, [v.date]: w.draft };
      return qe.setItem(dn, JSON.stringify({ ...Ce, drafts: f, calculated: nn.value })), Ce.drafts = f, { ok: !0, duplicate: !1 };
    } catch (h) {
      return { ok: !1, error: h.message || "方案保存失败，请保留当前页。" };
    }
  }
  return { state: Ce, theme: Ws, nutrition: nn, records: t, storageError: gt, updateProfile: s, saveRecord: n, saveVoiceRecord: i, clearDraftAfterSave: d, ensureDraft: r, addToDraft: u, addPlanToDraft: m, toggleHabit: c };
}
const dt = Object.freeze({ chat: 10, photo: 30, plan: 50 }), ul = 200, dl = 30, Ks = Object.freeze({
  basic: Object.freeze({ label: "基础版", monthlyGrant: 0, dailyClaim: ul, monthlyFen: 0 }),
  standard: Object.freeze({ label: "标准版", monthlyGrant: 3e3, dailyClaim: 0, monthlyFen: 1500 }),
  premium: Object.freeze({ label: "高级版", monthlyGrant: 1e4, dailyClaim: 0, monthlyFen: 2e3 })
}), Nt = Object.freeze({ chat: "文字问答", photo: "照片识别", plan: "膳食方案" }), Ys = 80, cl = [
  { id: "month", label: "月会员", months: 1, pricePercent: 100 },
  { id: "year", label: "年会员", months: 12, pricePercent: Ys }
], vl = Object.freeze(Object.entries(Ks).flatMap(([t, s]) => s.monthlyFen ? cl.map((n) => Object.freeze({
  id: t + "-" + n.id,
  tier: t,
  period: n.id,
  months: n.months,
  label: s.label + n.label,
  fen: Math.round(s.monthlyFen * n.months * n.pricePercent / 100)
})) : [])), sn = (t) => "¥" + (t / 100).toLocaleString("zh-CN", { maximumFractionDigits: 2 }), ml = Object.freeze({ ...Nt, daily_claim: "每日领取", monthly_grant: "月度发放", refund: "失败退回", judge_demo: "评委演示积分", tier_demo: "演示切档", demo_topup: "演示充值", wechat_topup: "微信充值" }), je = x(
  /** @type {CreditSnapshot|null} */
  null
);
let jt, Pt = 0;
async function Xs(t = "", s) {
  const n = await fetch("/api/membership" + t, { cache: "no-store", ...s ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) } : {} }), i = await n.json();
  if (!n.ok) throw Error(i.error || "积分信息暂不可用。");
  return i;
}
async function Qn(t = !1) {
  if (!t && jt) return jt;
  const s = Pt, n = Xs(t ? "?history=1" : "").then((i) => (s === Pt && (je.value = i), s === Pt ? i : je.value || i));
  t || (jt = n);
  try {
    return await n;
  } finally {
    jt === n && (jt = void 0);
  }
}
async function En(t, s = {}) {
  const n = await Xs(t, s);
  return Pt++, je.value = n, n;
}
function He(t) {
  return je.value !== null && je.value.balance < zn(t);
}
function zn(t) {
  return t === "photo" && je.value?.guest && Number(je.value.guestPhotos?.remaining) > 0 ? 0 : dt[t];
}
function pl(t) {
  t.code === "CREDITS_EXHAUSTED" && (je.value && typeof t.balance == "number" && (Pt++, je.value = { ...je.value, balance: t.balance, todayClaimable: t.claimable ?? je.value.todayClaimable }), typeof window < "u" && window.dispatchEvent(new Event("weiheng-credits-exhausted")));
}
function Fn(t) {
  typeof window > "u" || (t && pl(t), Qn().catch(() => {
  }));
}
async function vt(t, s) {
  const n = t === "recognize" ? 15e4 : 9e4;
  let i;
  try {
    i = await fetch("/api/ai/" + t, { method: s === void 0 ? "GET" : "POST", headers: s === void 0 ? {} : { "Content-Type": "application/json" }, body: s === void 0 ? void 0 : JSON.stringify(s), signal: Gs(n) });
  } catch (r) {
    throw new Error(r?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  let d;
  try {
    d = await i.json();
  } catch {
    throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
  }
  if (s !== void 0 && t !== "meal-recalculate" && Fn(d), !i.ok) {
    const r = new Error(d.error || "AI 服务暂时不可用。");
    throw r.code = d.code, r;
  }
  return d;
}
async function Qs(t, s, n, i) {
  const d = Gs(t === "chat" ? 4e5 : 9e4), r = i ? qa([i, d]) : d;
  let u;
  try {
    u = await fetch("/api/ai/" + t, { method: "POST", headers: { "Content-Type": "application/json", Accept: "text/event-stream" }, body: JSON.stringify({ .../** @type {Record<string, unknown>} */
    s, stream: !0 }), signal: r });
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
    Fn(p);
    const k = new Error(p.error || "AI 服务暂时不可用。");
    throw k.code = p.code, k;
  }
  if (!u.body) throw new Error("浏览器没有提供流式读取能力，请更新浏览器后重试。");
  const c = u.body.getReader(), m = new TextDecoder();
  let v = "", h = !1, w = null;
  const f = (p) => {
    const k = p.split(/\r?\n/).filter((_) => _.startsWith("data:")).map((_) => _.slice(5).trimStart()).join(`
`);
    if (!k) return;
    let g;
    try {
      g = JSON.parse(k);
    } catch {
      throw new Error("AI 流式响应格式异常，请重试。");
    }
    if (g?.type === "error") {
      const _ = new Error(g.message || "AI 暂时无法回复，请重试。");
      throw _.code = g.code, _;
    }
    if (g?.type === "progress" && g.step) {
      n(g);
      return;
    }
    if (g?.type === "status" && typeof g.message == "string") {
      n(g);
      return;
    }
    if (g?.type === "delta" && typeof g.text == "string") {
      n(g);
      return;
    }
    g?.type === "done" && typeof g.model == "string" && (w = g, h = !0, n(g));
  };
  try {
    for (; !h; ) {
      const { value: p, done: k } = await c.read();
      if (k) break;
      v += m.decode(p, { stream: !0 });
      let g;
      for (; (g = v.search(/\r?\n\r?\n/)) >= 0; ) {
        const _ = v.slice(g).match(/^\r?\n\r?\n/)[0];
        if (f(v.slice(0, g)), v = v.slice(g + _.length), h) break;
      }
    }
    if (v += m.decode(), v.trim() && !h && f(v), !h || !w) throw new Error("AI 流式连接提前结束，请重试。");
    return w;
  } finally {
    c.releaseLock(), Fn();
  }
}
async function bl(t, s) {
  const n = await Qs("meal-plan", t, (i) => {
    i.type === "progress" && s(i.step);
  });
  if (!n.result || !["ready", "needs_evidence"].includes(n.result.status)) throw new Error("方案响应不完整，请保留输入并重试。");
  return n.result;
}
const mt = x([]), cn = x(""), xn = /* @__PURE__ */ new Map();
let Un;
function Zn(t) {
  return t instanceof Error ? t.message : "报告暂时无法保存，请检查浏览器存储权限。";
}
function fl(t) {
  return t.filter((s) => {
    const n = s.referenceConfirmed === !1 ? void 0 : ve[s.foodId || ""];
    return ot.some((i) => {
      const d = Jn(s, n, i.id);
      return typeof d.value != "number" && !d.range;
    });
  });
}
function ys(t) {
  mt.value = [t, ...mt.value.filter((s) => s.id !== t.id)].sort((s, n) => n.requestedAt.localeCompare(s.requestedAt));
}
async function an(t) {
  try {
    await Mn("reports", t), cn.value = "", ys(t);
  } catch (s) {
    throw cn.value = Zn(s), ys({ ...t, persistenceFailed: !0 }), s;
  }
}
function Zs() {
  return Un || (Un = (async () => {
    try {
      mt.value = (await Xa("reports")).sort((t, s) => s.requestedAt.localeCompare(t.requestedAt));
      for (const t of [...mt.value])
        t.status === "pending" && await an({
          ...t,
          status: "interrupted",
          error: "上次分析在完成前中断，请重试。"
        });
    } catch (t) {
      cn.value = Zn(t);
    }
  })()), Un;
}
function gl(t) {
  return mt.value.find((s) => s.date === t);
}
function hl(t, s, n) {
  return !s || t.dataVersion !== Fs(s, n);
}
async function yl(t, s, { force: n = !1 } = {}) {
  const i = ke();
  if (await tt(kt(t).filter((f) => f.foodId && !f.nutritionSnapshot).map((f) => String(f.foodId))), ke() !== i || (await Zs(), ke() !== i)) return;
  const d = Fs(t, s), r = `${i}:${t.date}:${d}`, u = xn.get(r);
  if (u) return u;
  const c = mt.value.find(
    (f) => f.date === t.date && f.dataVersion === d && f.status === "complete" && !f.persistenceFailed
  );
  if (c && !n) return c;
  const m = {
    sex: s?.sex,
    age: s?.age,
    height: s?.height,
    weight: s?.weight,
    activity: s?.activity,
    ageMonths: s?.ageMonths,
    physiologicalStage: s?.physiologicalStage
  }, v = kt(t), h = {
    id: crypto.randomUUID(),
    date: t.date,
    recordVersion: Tn(t),
    dataVersion: d,
    requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
    generatedAt: null,
    status: "pending",
    snapshot: {
      entries: v,
      intake: rn(v),
      profile: m
    },
    result: null,
    error: ""
  }, w = (async () => {
    await an(h);
    try {
      const f = await vt("analyze-day", {
        date: t.date,
        entries: v,
        profile: m,
        requestId: h.id,
        ...t.photoReportIds?.length ? { photoReportIds: t.photoReportIds } : {}
      });
      if (ke() !== i) return;
      const p = fl(v);
      if (p.length) {
        const _ = f.calculation?.estimation, y = _?.foods || [];
        if (!(_?.status === "complete" && _.missingFoodCount === p.length && y.length === p.length && p.every((L) => {
          const D = y.find((O) => O.entryId === String(v.indexOf(L))), E = L.referenceConfirmed === !1 ? void 0 : ve[L.foodId || ""], P = ot.filter((O) => {
            const z = Jn(L, E, O.id);
            return typeof z.value != "number" && !z.range;
          }).map((O) => O.id);
          return !!(D && P.every((O) => {
            const z = D.values[O], pe = ot.find((we) => we.id === O);
            return z && pe && un(z, pe.unit) !== null;
          }));
        })))
          throw new Error("AI 服务端没有返回完整的缺失营养估算。请停止并重新启动当前 Node 服务后重试；当天饮食记录已经保存。");
      }
      const k = Hn(v, f.calculation?.estimation?.foods || [], { model: f.model, generatedAt: f.generatedAt }), g = rn(k);
      await an({
        ...h,
        snapshot: { ...h.snapshot, entries: k, intake: g },
        status: "complete",
        generatedAt: f.generatedAt,
        model: f.model,
        result: f.analysis,
        calculation: f.calculation ? { ...f.calculation, intake: g } : f.calculation
      });
    } catch (f) {
      if (ke() !== i) return;
      await an({ ...h, status: "failed", error: Zn(f) });
    }
    return mt.value.find((f) => f.id === h.id);
  })();
  xn.set(r, w);
  try {
    return await w;
  } finally {
    xn.delete(r);
  }
}
function es() {
  return {
    reports: mt,
    reportStorageError: cn,
    loadReports: Zs,
    latestReport: gl,
    isStale: hl,
    generateReport: yl
  };
}
const kl = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"], wl = {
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
    const n = t, i = s, d = x(null), r = x(!1), u = Z(() => (n.max - n.min) * 0.16), c = Z(() => {
      const _ = Number(n.modelValue);
      return String(n.modelValue).trim() && Number.isFinite(_) ? Math.min(n.max, Math.max(n.min, _)) : n.fallback;
    }), m = Z(() => {
      const _ = (c.value - n.min) / u.value, y = _ - Math.round(_);
      return Array.from({ length: 31 }, (j, L) => ({
        key: L,
        major: L % 5 === 0,
        left: `${50 + (L - 15 - y) / 30 * 100}%`
      }));
    });
    let v = null;
    function h(_) {
      const y = Math.round((_ - n.min) / n.step), j = n.step < 1 ? 1 : 0;
      return Number(Math.min(n.max, Math.max(n.min, n.min + y * n.step)).toFixed(j));
    }
    function w(_) {
      i("update:modelValue", h(_));
    }
    function f(_) {
      _.pointerType === "mouse" && _.button !== 0 || (_.preventDefault(), d.value.setPointerCapture(_.pointerId), r.value = !0, v = { x: _.clientX, value: c.value });
    }
    function p(_) {
      if (!v || !r.value) return;
      const y = d.value.getBoundingClientRect().width || 1;
      w(v.value + (_.clientX - v.x) / y * u.value);
    }
    function k() {
      r.value = !1, v = null;
    }
    function g(_) {
      const y = {
        ArrowRight: n.step,
        ArrowUp: n.step,
        ArrowLeft: -n.step,
        ArrowDown: -n.step,
        PageUp: n.step * 10,
        PageDown: -n.step * 10
      };
      _.key === "Home" ? (_.preventDefault(), w(n.min)) : _.key === "End" ? (_.preventDefault(), w(n.max)) : y[_.key] && (_.preventDefault(), w(c.value + y[_.key]));
    }
    return (_, y) => (a(), l("div", {
      ref_key: "ruler",
      ref: d,
      class: $e(["vb-ruler", { "is-dragging": r.value }]),
      role: "slider",
      tabindex: "0",
      "aria-label": `${t.label}刻度`,
      "aria-valuemin": t.min,
      "aria-valuemax": t.max,
      "aria-valuenow": c.value,
      "aria-valuetext": `${c.value} ${t.unit}`,
      "aria-orientation": "horizontal",
      onPointerdown: f,
      onPointermove: p,
      onPointerup: k,
      onPointercancel: k,
      onLostpointercapture: k,
      onKeydown: g
    }, [
      y[0] || (y[0] = e("span", { class: "vb-ruler-line" }, null, -1)),
      (a(!0), l(B, null, Y(m.value, (j) => (a(), l("i", {
        key: j.key,
        class: $e({ major: j.major }),
        style: bn({ left: j.left })
      }, null, 6))), 128)),
      y[1] || (y[1] = e("span", { class: "vb-ruler-indicator" }, null, -1))
    ], 42, kl));
  }
}, $l = { class: "vb-dialog-overlay" }, Cl = { class: "vb-wizard-top" }, _l = { class: "vb-icon-badge" }, Al = ["aria-valuenow", "aria-label"], Sl = { class: "vb-wizard-copy" }, Il = { class: "vb-small-label" }, El = { id: "vb-wizard-title" }, xl = { id: "vb-step-hint" }, Ul = {
  key: 0,
  class: "vb-sex-field"
}, jl = { class: "vb-sr-only" }, Dl = ["aria-pressed", "onClick"], Rl = { class: "vb-person-symbol" }, Nl = { class: "vb-choice-check" }, Tl = {
  key: 1,
  class: "vb-number-step"
}, Pl = { for: "vb-step-number" }, Ml = { class: "vb-number-control" }, Ol = ["inputmode", "min", "max", "step", "placeholder", "aria-invalid", "aria-describedby"], zl = {
  key: 0,
  class: "vb-field"
}, Fl = { class: "vb-input-range" }, Ll = {
  key: 2,
  class: "vb-activity-field"
}, Vl = { class: "vb-sr-only" }, Bl = ["aria-pressed", "onClick"], ql = { class: "vb-activity-icon" }, Gl = { class: "vb-radio-mark" }, Jl = { key: 0 }, Hl = {
  key: 3,
  class: "vb-field"
}, Wl = {
  key: 4,
  class: "vb-skip-row"
}, Kl = {
  id: "vb-step-error",
  class: "vb-field-error",
  "aria-live": "polite"
}, Yl = { class: "vb-wizard-actions" }, Xl = ["disabled"], Ql = {
  class: "vb-button vb-button-primary",
  type: "submit"
}, Zl = { class: "vb-wizard-account-login" }, eo = { class: "vb-wizard-privacy" }, to = {
  __name: "ProfileWizard",
  props: { profile: { type: Object, default: null } },
  emits: ["complete", "close", "login"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = Ot(n.profile ? { ...n.profile } : { sex: "", age: "", height: "", weight: "", activity: "", physiologicalStage: "general" }), r = x(0), u = x(""), c = x(null), m = [
      { key: "sex", title: "先认识一下你", question: "你的生理性别是？", hint: "用于选择代谢公式与膳食参考值的分组；不方便填写可以跳过。" },
      { key: "age", title: "处于哪个人生阶段？", question: "你的年龄", unit: "岁", placeholder: "26", min: 0, max: 120, hint: "支持 0–120 岁，按年龄阶段展示参考数据。0 岁可补充月龄。" },
      { key: "height", title: "从身体的尺度开始", question: "你的身高", unit: "cm", placeholder: "170", min: 100, max: 250, hint: "脱鞋后的身高，精确到 0.1 cm 即可。" },
      { key: "weight", title: "记录现在的自己", question: "你目前的体重", unit: "kg", placeholder: "65", min: 25, max: 300, hint: "使用近期测量值，不需要填写目标体重。" },
      { key: "activity", title: "最后，看看日常节奏", question: "你的每日活动水平", hint: "综合工作、走动与运动选择最接近的一项。" }
    ], v = Z(() => {
      const _ = m[r.value], y = Ra(d.age)[_.key];
      return y ? { ..._, min: y[0], max: y[1] } : _;
    });
    function h() {
      if (r.value === 0 || r.value === 4 || !String(d[v.value.key] ?? "").trim()) return "";
      const _ = Number(d[v.value.key]);
      return !Number.isFinite(_) || _ < v.value.min || _ > v.value.max || r.value === 1 && !Number.isInteger(_) ? `请输入 ${v.value.min}–${v.value.max} ${v.value.unit}${r.value === 1 ? "的整数年龄" : "范围内的数值"}` : "";
    }
    function w(_) {
      d.sex = _, u.value = "";
    }
    function f() {
      d[v.value.key] = "", u.value = "", r.value < 4 && r.value++;
    }
    function p() {
      if (u.value = h(), !u.value) {
        if (r.value < 4) {
          r.value++;
          return;
        }
        u.value = zt(d), u.value || i("complete", { ...d });
      }
    }
    function k() {
      Oe(() => c.value?.querySelector(".vb-step-input, .vb-choice-button, .vb-activity-choice")?.focus());
    }
    me(r, () => {
      u.value = "", k();
    }), Me(k);
    function g(_) {
      if (_.key === "Escape" && n.profile) {
        i("close");
        return;
      }
      if (_.key !== "Tab") return;
      const y = [...c.value.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")], j = y[0], L = y.at(-1);
      _.shiftKey && document.activeElement === j ? (_.preventDefault(), L.focus()) : !_.shiftKey && document.activeElement === L && (_.preventDefault(), j.focus());
    }
    return (_, y) => (a(), l("div", $l, [
      e("section", {
        ref_key: "dialog",
        ref: c,
        class: "vb-wizard",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "vb-wizard-title",
        "aria-describedby": "vb-step-hint",
        onKeydown: g
      }, [
        e("div", Cl, [
          e("span", _l, [
            F(J, { name: "leaf" })
          ]),
          y[10] || (y[10] = e("span", null, "建立你的营养档案", -1)),
          t.profile ? (a(), l("button", {
            key: 0,
            class: "vb-icon-button",
            "aria-label": "关闭档案编辑",
            onClick: y[0] || (y[0] = (j) => _.$emit("close"))
          }, [
            F(J, { name: "close" })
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
          (a(), l(B, null, Y(5, (j) => e("span", {
            key: j,
            class: $e({ filled: j <= r.value + 1 })
          }, null, 2)), 64))
        ], 8, Al),
        e("form", {
          onSubmit: ze(p, ["prevent"])
        }, [
          e("div", Sl, [
            e("span", Il, "第 " + o(r.value + 1) + " 步 / 共 5 步", 1),
            e("h2", El, o(v.value.title), 1),
            e("p", xl, o(v.value.hint), 1)
          ]),
          r.value === 0 ? (a(), l("fieldset", Ul, [
            e("legend", jl, o(v.value.question), 1),
            (a(), l(B, null, Y([["male", "男性"], ["female", "女性"]], ([j, L]) => e("button", {
              key: j,
              type: "button",
              class: $e(["vb-choice-button", { selected: d.sex === j }]),
              "aria-pressed": d.sex === j,
              onClick: (D) => w(j)
            }, [
              e("span", Rl, o(j === "male" ? "♂" : "♀"), 1),
              e("strong", null, o(L), 1),
              e("span", Nl, [
                d.sex === j ? (a(), de(J, {
                  key: 0,
                  name: "check",
                  size: 14
                })) : $("", !0)
              ])
            ], 10, Dl)), 64))
          ])) : r.value < 4 ? (a(), l("div", Tl, [
            e("label", Pl, o(v.value.question), 1),
            e("div", Ml, [
              oe((a(), l("input", {
                id: "vb-step-number",
                key: v.value.key,
                "onUpdate:modelValue": y[1] || (y[1] = (j) => d[v.value.key] = j),
                class: "vb-step-input",
                type: "number",
                inputmode: r.value === 1 ? "numeric" : "decimal",
                min: v.value.min,
                max: v.value.max,
                step: r.value === 1 ? 1 : 0.1,
                placeholder: v.value.placeholder,
                "aria-invalid": !!u.value,
                "aria-describedby": u.value ? "vb-step-error" : "vb-step-hint",
                onInput: y[2] || (y[2] = (j) => u.value = "")
              }, null, 40, Ol)), [
                [ge, d[v.value.key]]
              ]),
              e("span", null, o(v.value.unit), 1)
            ]),
            F(wl, {
              modelValue: d[v.value.key],
              "onUpdate:modelValue": [
                y[3] || (y[3] = (j) => d[v.value.key] = j),
                y[4] || (y[4] = (j) => u.value = "")
              ],
              min: v.value.min,
              max: v.value.max,
              step: r.value === 1 ? 1 : 0.1,
              fallback: Number(v.value.placeholder),
              label: v.value.question,
              unit: v.value.unit
            }, null, 8, ["modelValue", "min", "max", "step", "fallback", "label", "unit"]),
            r.value === 1 && String(d.age) === "0" ? (a(), l("label", zl, [
              y[11] || (y[11] = M("月龄（可选，0–11个月）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": y[5] || (y[5] = (j) => d.ageMonths = j),
                type: "number",
                min: "0",
                max: "11",
                step: "1",
                placeholder: "未填时暂不匹配婴儿参考值"
              }, null, 512), [
                [ge, d.ageMonths]
              ])
            ])) : $("", !0),
            e("p", Fl, o(v.value.min) + "–" + o(v.value.max) + " " + o(v.value.unit) + " · 可拖动刻度调节", 1)
          ])) : (a(), l("fieldset", Ll, [
            e("legend", Vl, o(v.value.question), 1),
            (a(!0), l(B, null, Y(b(Gn), (j) => (a(), l("button", {
              key: j.key,
              type: "button",
              class: $e(["vb-activity-choice", { selected: d.activity === j.key }]),
              "aria-pressed": d.activity === j.key,
              onClick: (L) => d.activity = j.key
            }, [
              e("span", ql, [
                F(J, {
                  name: j.icon
                }, null, 8, ["name"])
              ]),
              e("span", null, [
                e("strong", null, o(j.label), 1),
                e("small", null, o(j.detail), 1)
              ]),
              e("span", Gl, [
                d.activity === j.key ? (a(), l("i", Jl)) : $("", !0)
              ])
            ], 10, Bl))), 128))
          ])),
          r.value === 4 ? (a(), l("label", Hl, [
            y[13] || (y[13] = M("生理阶段（可选）", -1)),
            oe(e("select", {
              "onUpdate:modelValue": y[6] || (y[6] = (j) => d.physiologicalStage = j)
            }, [...y[12] || (y[12] = [
              e("option", { value: "general" }, "一般情况", -1),
              e("option", { value: "pregnant" }, "孕期", -1),
              e("option", { value: "lactating" }, "哺乳期", -1),
              e("option", { value: "special" }, "其他需专业评估的情况", -1)
            ])], 512), [
              [Le, d.physiologicalStage]
            ]),
            y[14] || (y[14] = e("small", null, "特殊阶段暂停通用营养目标；记录和查询仍可使用。", -1))
          ])) : $("", !0),
          r.value < 4 ? (a(), l("div", Wl, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: f
            }, "跳过此项")
          ])) : $("", !0),
          e("p", Kl, o(u.value), 1),
          e("div", Yl, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: r.value === 0 && !t.profile,
              onClick: y[7] || (y[7] = (j) => r.value > 0 ? r.value-- : _.$emit("close"))
            }, [
              F(J, {
                name: "back",
                size: 17
              }),
              M(o(r.value === 0 && t.profile ? "取消" : "上一步"), 1)
            ], 8, Xl),
            e("button", Ql, [
              M(o(r.value === 4 ? "保存我的身体档案" : "下一步"), 1),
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
          onClick: y[8] || (y[8] = (j) => i("complete", { sex: "", age: "", height: "", weight: "", activity: "" }))
        }, "跳过整个档案，先体验网站"),
        e("p", Zl, [
          y[15] || (y[15] = M("已有邮箱账号？ ", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: y[9] || (y[9] = (j) => i("login"))
          }, "登录")
        ]),
        e("p", eo, [
          F(J, {
            name: "lock",
            size: 13
          }),
          y[16] || (y[16] = M("游客档案保存在本机；登录后可同步档案与饮食记录", -1))
        ])
      ], 544)
    ]));
  }
}, gn = (t) => String(t?.name || "").split(" · ")[0].replace(/（[^）]*）/g, "").trim();
function ts(t) {
  if (t?.__summary) return t.state || "";
  if (!t?.expanded) return t?.state || "";
  const s = String(t.source?.description || ""), n = [];
  return /\bRAW\b/.test(s) ? n.push("生") : /\bRSTD\b|ROASTED/.test(s) ? n.push("烤熟") : /\bBKD\b/.test(s) ? n.push("烘焙") : /FRIED/.test(s) ? n.push("煎炸") : /\bCKD\b|COOKED|\bBLD\b/.test(s) && n.push("熟"), /\bDRY MIX\b/.test(s) ? n.push("干混合料") : /\bDRIED\b|\bDRY\b/.test(s) && n.push("干制"), /\bCND\b/.test(s) && n.push("罐装"), /\bFRZ\b|FROZEN/.test(s) && n.push("冷冻"), /WO\/?\s*SALT|WITHOUT SALT/.test(s) ? n.push("无盐") : /\bW\/SALT\b|\bSALTED\b/.test(s) && n.push("加盐"), n.length ? n.join(" · ") : "具体品种与配方见数据来源";
}
const ea = [
  { name: "豆腐", match: /豆腐|tofu/i, items: [["usda-16427", "普通豆腐 · 硫酸钙凝固"], ["sr28-16126", "硬豆腐 · 硫酸钙与卤水凝固"], ["sr28-16127", "嫩豆腐 · 硫酸钙与卤水凝固"], ["sr28-16159", "特硬豆腐 · 卤水凝固"], ["sr28-16129", "油炸豆腐"]] },
  { name: "西兰花", match: /西兰花|broccoli/i, items: [["broccoli", "西兰花 · 生"], ["sr28-11091", "西兰花 · 水煮沥干，无盐"]] },
  { name: "胡萝卜", match: /胡萝卜|carrot/i, items: [["carrot", "胡萝卜 · 生"], ["sr28-11125", "胡萝卜 · 水煮沥干，无盐"]] },
  { name: "菠菜", match: /菠菜|spinach/i, items: [["spinach", "菠菜 · 生"], ["sr28-11458", "菠菜 · 水煮沥干，无盐"]] },
  { name: "番茄", match: /番茄|西红柿|tomato/i, items: [["tomato", "红番茄 · 生"], ["sr28-11530", "红番茄 · 熟"]] }
];
function no(t) {
  return (ea.find((n) => n.items.some(([i]) => i === t?.key) || [n.name, ...n.name === "番茄" ? ["西红柿"] : []].includes(t?.name))?.items || []).filter(([n]) => ve[n]?.source).map(([n, i]) => ({ id: n, label: i }));
}
const so = Object.fromEntries(ea.flatMap((t) => t.items)), ta = (t) => so[t] || "";
function ao(t) {
  return t?.image ? Promise.resolve({
    ...t.imageCredit,
    image: t.image,
    subject: t.name,
    imageCredit: t.imageCredit,
    imageLabel: "食物照片",
    imageNote: t.imageNote
  }) : Promise.resolve(null);
}
function na(t) {
  const s = x(null), n = x(!1), i = x(!1);
  let d = 0;
  async function r(u = !1) {
    const c = b(typeof t == "function" ? t() : t), m = ++d;
    if (s.value = null, i.value = !1, n.value = !!c && !c.image, !c) {
      n.value = !1;
      return;
    }
    try {
      s.value = await ao(c, { force: u }), i.value = !s.value;
    } catch {
      i.value = !0;
    } finally {
      m === d && (n.value = !1);
    }
  }
  return me(() => {
    const u = b(typeof t == "function" ? t() : t);
    return [u?.key, u?.image];
  }, () => r(), { immediate: !0 }), { photo: s, loading: n, failed: i, retry: () => r(!0) };
}
function wt(t) {
  const s = typeof t == "string" ? t.trim() : "";
  return !s || /deepseek/i.test(s) ? "维衡 AI" : s;
}
const lo = {
  class: "vb-food-estimate vb-glass",
  "aria-live": "polite"
}, oo = { key: 0 }, io = { key: 1 }, ro = {
  key: 2,
  role: "status"
}, uo = { key: 3 }, co = { class: "vb-portion-macros" }, vo = { key: 0 }, mo = {
  key: 4,
  class: "vb-feature-error",
  role: "alert"
}, po = { class: "vb-estimate-adjust" }, bo = { class: "vb-field" }, fo = ["disabled"], go = {
  __name: "FoodNutritionEstimate",
  props: { food: Object },
  emits: ["resolved"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = x(!1), r = x(""), u = x(null), c = x("");
    let m = 0;
    function v(p) {
      try {
        const g = JSON.parse(qe.getItem("weiheng.food-estimate." + p?.key) || "null");
        if (g?.estimate)
          return u.value = { ...g, cached: !0 }, c.value = g.recipe || "", i("resolved", u.value), !0;
      } catch {
      }
      const k = Ls.estimates?.[p?.key];
      return k ? (u.value = { foodId: p.key, status: "complete", basisGrams: 100, valueType: "ai-estimate", cached: !0, model: k.model, generatedAt: k.generatedAt, estimate: { entryId: p.key, name: p.name, grams: 100, values: k.values, assumption: k.assumption } }, i("resolved", u.value), !0) : !1;
    }
    async function h() {
      const p = ++m, k = n.food?.key;
      d.value = !0, r.value = "", u.value = null, i("resolved", null);
      try {
        const g = await vt("food-estimate", { foodId: k, recipe: c.value.trim() });
        if (p !== m) return;
        u.value = g;
        try {
          qe.setItem("weiheng.food-estimate." + k, JSON.stringify({ ...g, recipe: c.value }));
        } catch {
          r.value = "估算已返回，但本机缓存保存失败。";
        }
        i("resolved", g);
      } catch (g) {
        p === m && (r.value = g.message);
      } finally {
        p === m && (d.value = !1);
      }
    }
    me(() => n.food?.key, () => {
      m++, c.value = "", r.value = "", d.value = !1, u.value = null, n.food && v(n.food);
    }, { immediate: !0 }), Pe(() => {
      m++;
    });
    const w = (p, k) => un(p, k), f = () => Object.values(u.value?.estimate?.values || {}).some((p) => p && typeof p.value != "number" && typeof p.low == "number" && typeof p.high == "number");
    return (p, k) => (a(), l("section", lo, [
      e("h3", null, o(u.value ? "AI 估算参考" : "AI 营养估算"), 1),
      u.value?.estimate ? (a(), l("p", oo, [...k[1] || (k[1] = [
        e("strong", null, "每100克可食部 · AI单值参考，不是数据库值", -1)
      ])])) : (a(), l("p", io, "只估算缺失的热量、蛋白质、碳水和脂肪；数据库已有的营养数值保持原样。")),
      d.value ? (a(), l("p", ro, "正在估算…")) : $("", !0),
      u.value?.estimate ? (a(), l("div", uo, [
        e("div", co, [
          (a(!0), l(B, null, Y(b(ot).filter((g) => w(u.value.estimate.values[g.id], g.unit) !== null), (g) => (a(), l("div", {
            key: g.id
          }, [
            e("span", null, o(g.name), 1),
            e("strong", null, [
              M(o(w(u.value.estimate.values[g.id], g.unit)) + " ", 1),
              e("small", null, o(g.unit), 1)
            ])
          ]))), 128))
        ]),
        e("p", null, o(f() ? "旧估算范围按上下限中点换为单值参考；" : "") + o(u.value.estimate.assumption), 1),
        u.value.cached ? (a(), l("small", vo, "已保存的预估 · " + o(b(wt)(u.value.model || u.value.requestedModel)) + " · " + o(u.value.generatedAt) + " · 基准100克；不在查询时重新调用AI。", 1)) : $("", !0),
        k[2] || (k[2] = e("small", null, "按常见品种与做法给出单一参考值。实际配方、用油和份量会造成误差；维生素和矿物质仍显示未知。", -1))
      ])) : $("", !0),
      r.value ? (a(), l("p", mo, o(r.value), 1)) : $("", !0),
      e("details", po, [
        e("summary", null, o(u.value ? "按实际做法调整估算" : "补充实际做法（可选）"), 1),
        e("label", bo, [
          k[3] || (k[3] = M("原料与做法", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": k[0] || (k[0] = (g) => c.value = g),
            maxlength: "800",
            rows: "2",
            placeholder: "例如：番茄、鸡蛋，用少量油炒；或注明酱料、糖、奶油等"
          }, null, 512), [
            [ge, c.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: d.value,
          onClick: h
        }, o(d.value ? "估算中…" : r.value ? "重试估算" : u.value ? "按补充内容重新估算" : "生成估算"), 9, fo)
      ])
    ]));
  }
};
function ho(t) {
  const s = String(t?.name || ""), n = String(t?.state || ""), i = (d, r) => ({ label: `${d} · 估算${r}克`, grams: r });
  return /米饭/.test(s) && !/生|干/.test(n) ? [i("小碗", 100), i("中碗", 150), i("大碗", 200)] : /鸡蛋/.test(s) && !/粉|液|鸭|鹅/.test(s) ? [i("1个去壳", 50)] : /香蕉/.test(s) ? [i("1根去皮", 100)] : /苹果/.test(s) ? [i("小个去核", 150), i("中个去核", 200)] : /牛奶|酸奶/.test(s) && !/粉|干酪|奶油/.test(s) ? [i("小杯（按重量）", 200), i("一份（按重量）", 250)] : [];
}
const yo = {
  key: 0,
  class: "vb-portion-presets"
}, ko = ["onClick"], sa = {
  __name: "PortionPicker",
  props: { food: Object },
  emits: ["choose"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = Z(() => ho(n.food));
    return (r, u) => d.value.length ? (a(), l("div", yo, [
      u[0] || (u[0] = e("span", null, "份量参考", -1)),
      (a(!0), l(B, null, Y(d.value, (c) => (a(), l("button", {
        key: c.label,
        class: "vb-button vb-button-quiet",
        type: "button",
        onClick: (m) => i("choose", c.grams)
      }, o(c.label), 9, ko))), 128)),
      u[1] || (u[1] = e("small", null, "界面估重示例，非标准量具；请按实际大小修改克数。杯按重量估计，不将毫升直接换算为克。", -1))
    ])) : $("", !0);
  }
}, wo = ["src", "alt", "loading"], $o = {
  key: 1,
  class: "vb-food-photo-placeholder"
}, ns = /* @__PURE__ */ Object.assign({ inheritAttrs: !0 }, {
  __name: "FoodImage",
  props: { food: Object, photo: Object, loading: Boolean, failed: Boolean, label: { type: Boolean, default: !0 }, lazy: { type: Boolean, default: !0 } },
  emits: ["image-error"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = x(!1);
    return me(() => n.photo?.image, () => d.value = !1), (r, u) => (a(), l("div", {
      class: $e(["vb-food-visual", { "is-unavailable": !t.photo?.image || d.value, "is-loading": t.loading }])
    }, [
      t.photo?.image && !d.value ? (a(), l("img", {
        key: 0,
        src: t.photo.image,
        alt: t.food?.imageAlt || t.food?.name,
        loading: t.lazy ? "lazy" : "eager",
        decoding: "async",
        onError: u[0] || (u[0] = (c) => {
          d.value = !0, i("image-error");
        })
      }, null, 40, wo)) : (a(), l("div", $o, [
        F(J, {
          name: "bowl",
          size: 35
        }),
        e("strong", null, o(b(ta)(t.food?.key) || String(t.food?.name || "").split(" · ")[0]), 1),
        e("small", null, o(t.loading ? "正在加载照片…" : "该营养样本暂无单独照片"), 1)
      ])),
      t.label && t.photo?.image && !d.value ? (a(), l("span", {
        key: 2,
        class: $e({ "is-generated": t.photo.imageCredit?.generated, "is-online": t.photo.onlineCandidate })
      }, o(t.photo.imageLabel || "食物照片"), 3)) : $("", !0)
    ], 2));
  }
}), Co = { class: "vb-food-detail-top" }, _o = { class: "vb-eyebrow" }, Ao = { class: "vb-food-state" }, So = { class: "vb-pill" }, Io = {
  key: 0,
  class: "vb-field"
}, Eo = ["value"], xo = ["value"], Uo = {
  key: 0,
  class: "vb-intake-more"
}, jo = {
  key: 1,
  class: "vb-feature-error"
}, Do = { class: "vb-portion-controls" }, Ro = ["max"], No = ["value"], To = { class: "vb-portion-macros" }, Po = { key: 0 }, Mo = { key: 0 }, Oo = ["disabled"], zo = { class: "vb-food-all-nutrients" }, Fo = { class: "vb-nutrient-table" }, Lo = { class: "vb-nutrient-table-head" }, Vo = { key: 0 }, Bo = ["href"], qo = { key: 1 }, Go = { key: 2 }, Jo = ["href"], Ho = ["href"], Wo = {
  __name: "FoodDetailModal",
  props: { foodId: String },
  emits: ["close", "add"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = x(n.foodId), r = x(100), u = x(xe()), c = x("unspecified"), m = x(null);
    me(() => n.foodId, (P) => {
      d.value = P;
    }), me(d, () => {
      m.value = null;
    });
    const v = Z(() => ve[d.value]), h = x("");
    async function w() {
      const P = d.value;
      h.value = "";
      try {
        await tt(P);
      } catch (O) {
        d.value === P && (h.value = O.message);
      }
    }
    me(d, w, { immediate: !0 });
    const f = Z(() => no(ve[n.foodId])), p = Z(() => ot.some((P) => typeof v.value?.nutrients?.[P.id] != "number")), k = Z(() => v.value?.__summary ? null : Ft(v.value, p.value ? m.value : null)), g = Z(() => rn([{ foodId: v.value.key, grams: Number(r.value), nutritionSnapshot: k.value }]).totals), _ = Z(() => !v.value?.__summary && Number(r.value) >= 0.1 && Number(r.value) <= 5e3 && u.value && u.value <= xe()), { photo: y, loading: j, failed: L } = na(() => v.value), D = Z(() => v.value?.imageCredit || y.value?.imageCredit || y.value);
    function E() {
      _.value && i("add", { foodId: v.value.key, grams: Number(r.value), date: u.value, meal: c.value, nutritionSnapshot: k.value });
    }
    return (P, O) => v.value ? (a(), de(We, {
      key: 0,
      title: "食物详情",
      wide: "",
      onClose: O[6] || (O[6] = (z) => P.$emit("close"))
    }, {
      default: Be(() => [
        e("div", Co, [
          e("figure", null, [
            F(ns, {
              food: v.value,
              photo: b(y),
              loading: b(j),
              failed: b(L),
              label: !1,
              lazy: !1,
              class: "vb-food-detail-image"
            }, null, 8, ["food", "photo", "loading", "failed"])
          ]),
          e("div", null, [
            e("p", _o, o(v.value.categoryName), 1),
            e("h1", null, o(b(ta)(v.value.key) || b(gn)(v.value)), 1),
            e("p", Ao, o(b(ts)(v.value)), 1),
            e("span", So, o(v.value.source ? "数据库" : m.value ? "AI估算" : "数据不完整"), 1),
            f.value.length ? (a(), l("label", Io, [
              O[7] || (O[7] = M("选择营养样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": O[0] || (O[0] = (z) => d.value = z),
                "aria-label": "选择营养样本"
              }, [
                f.value.some((z) => z.id === n.foodId) ? $("", !0) : (a(), l("option", {
                  key: 0,
                  value: n.foodId
                }, "当前食物 · " + o(b(ve)[n.foodId]?.source ? "数据库" : "通用估算"), 9, Eo)),
                (a(!0), l(B, null, Y(f.value, (z) => (a(), l("option", {
                  key: z.id,
                  value: z.id
                }, o(z.label), 9, xo))), 128))
              ], 512), [
                [Le, d.value]
              ]),
              O[8] || (O[8] = e("small", null, "按实际品种和做法选择，不同样本分别计算。", -1))
            ])) : $("", !0)
          ])
        ]),
        p.value && !v.value.__summary ? (a(), l("details", Uo, [
          O[9] || (O[9] = e("summary", null, "查看估算依据与调整", -1)),
          F(go, {
            food: v.value,
            onResolved: O[1] || (O[1] = (z) => m.value = z)
          }, null, 8, ["food"])
        ])) : $("", !0),
        h.value ? (a(), l("p", jo, [
          M(o(h.value) + " ", 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: w
          }, "重试")
        ])) : $("", !0),
        e("form", {
          class: "vb-food-portion-form",
          onSubmit: ze(E, ["prevent"])
        }, [
          F(sa, {
            food: v.value,
            onChoose: O[2] || (O[2] = (z) => r.value = z)
          }, null, 8, ["food"]),
          e("div", Do, [
            e("label", null, [
              O[10] || (O[10] = M("可食部重量", -1)),
              oe(e("input", {
                "onUpdate:modelValue": O[3] || (O[3] = (z) => r.value = z),
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                "aria-label": "实际食用克数"
              }, null, 512), [
                [ge, r.value]
              ]),
              O[11] || (O[11] = e("small", null, "克", -1))
            ]),
            e("label", null, [
              O[12] || (O[12] = M("记录日期", -1)),
              oe(e("input", {
                "onUpdate:modelValue": O[4] || (O[4] = (z) => u.value = z),
                type: "date",
                max: b(xe)(),
                required: ""
              }, null, 8, Ro), [
                [ge, u.value]
              ])
            ]),
            e("label", null, [
              O[13] || (O[13] = M("餐次", -1)),
              oe(e("select", {
                "onUpdate:modelValue": O[5] || (O[5] = (z) => c.value = z)
              }, [
                (a(!0), l(B, null, Y(b(Tt), ([z, pe]) => (a(), l("option", {
                  key: z,
                  value: z
                }, o(pe), 9, No))), 128))
              ], 512), [
                [Le, c.value]
              ])
            ])
          ]),
          e("div", To, [
            (a(!0), l(B, null, Y(b(ot), (z) => (a(), l("div", {
              key: z.id
            }, [
              e("span", null, o(z.id === "carbs" ? "碳水" : z.name), 1),
              e("strong", null, [
                M(o(b(fs)(g.value[z.id])) + " ", 1),
                g.value[z.id].value != null || g.value[z.id].range ? (a(), l("small", Po, o(z.unit), 1)) : $("", !0)
              ]),
              g.value[z.id].range ? (a(), l("small", Mo, "AI估算")) : $("", !0)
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
            O[14] || (O[14] = M("添加记录", -1))
          ], 8, Oo),
          O[15] || (O[15] = e("small", { class: "vb-data-note" }, "加入本次选择，实际吃过后保存当天记录。", -1))
        ], 32),
        e("details", zo, [
          O[20] || (O[20] = e("summary", null, "查看完整营养与依据", -1)),
          O[21] || (O[21] = e("p", null, "每100克可食部；未知值不按0计算。AI单值为参考估算，不是实测值；旧估算范围按上下限中点换算。", -1)),
          e("div", Fo, [
            e("div", Lo, [
              O[16] || (O[16] = e("span", null, "营养指标", -1)),
              O[17] || (O[17] = e("span", null, "每100克数据库值", -1)),
              e("span", null, "本份 " + o(r.value) + " 克", 1)
            ]),
            (a(!0), l(B, null, Y(b(Na), (z) => (a(), l("div", {
              key: z.id
            }, [
              e("span", null, o(z.name), 1),
              e("span", null, o(b(ct)(v.value.nutrients[z.id])) + " " + o(v.value.nutrients[z.id] != null ? z.unit : ""), 1),
              e("span", null, o(b(fs)(g.value[z.id])) + " " + o(g.value[z.id].value != null || g.value[z.id].range ? z.unit : "") + o(g.value[z.id].range ? " · AI估算" : ""), 1)
            ]))), 128))
          ]),
          e("p", null, "完整样本：" + o(v.value.name), 1),
          v.value.source ? (a(), l("p", Vo, [
            e("a", {
              href: v.value.source.url,
              target: "_blank",
              rel: "noopener"
            }, o(v.value.source.name), 9, Bo),
            M(" · " + o(v.value.source.id) + " · " + o(v.value.source.license), 1),
            O[18] || (O[18] = e("br", null, null, -1)),
            M(o(v.value.source.description), 1)
          ])) : (a(), l("p", qo, "当前食物无可靠配方成分表；仅显示已保存的AI宏量营养估算，其余未知。")),
          O[22] || (O[22] = e("p", null, "碳水为差减法，维A采用RAE，叶酸采用DFE；不同口径不直接换算。", -1)),
          D.value ? (a(), l("p", Go, [
            O[19] || (O[19] = M("图片：", -1)),
            e("a", {
              href: D.value.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, o(D.value.title), 9, Jo),
            M(" / " + o(D.value.author) + " · ", 1),
            e("a", {
              href: D.value.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, o(D.value.license), 9, Ho),
            M(" · " + o(D.value.modifications), 1)
          ])) : $("", !0)
        ])
      ]),
      _: 1
    })) : $("", !0);
  }
}, Ko = { class: "vb-report-heading" }, Yo = { class: "vb-small-label" }, Xo = { class: "vb-pill" }, Qo = {
  key: 0,
  class: "vb-data-note"
}, Zo = { key: 1 }, ei = ["disabled"], ti = {
  key: 2,
  class: "vb-inline-warning"
}, ni = {
  key: 3,
  class: "vb-inline-warning"
}, si = { key: 4 }, ai = {
  key: 5,
  class: "vb-ai-progress vb-report-progress",
  role: "status"
}, li = {
  key: 6,
  class: "vb-report-error",
  role: "alert"
}, oi = ["disabled"], ii = {
  key: 7,
  class: "vb-feature-error"
}, ri = {
  key: 0,
  class: "vb-report-estimation",
  "aria-live": "polite"
}, ui = { class: "vb-report-estimation-heading" }, di = { class: "vb-pill" }, ci = {
  key: 0,
  class: "vb-report-estimation-list"
}, vi = { class: "vb-report-estimation-values" }, mi = {
  key: 1,
  class: "vb-intake-more"
}, pi = { class: "vb-report-comparison" }, bi = { key: 0 }, fi = { key: 1 }, gi = { key: 2 }, hi = { key: 3 }, yi = { key: 4 }, ki = { key: 5 }, wi = { key: 6 }, $i = { key: 7 }, Ci = {
  key: 9,
  class: "vb-report-content"
}, _i = { class: "vb-report-summary" }, Ai = { class: "vb-inline-warning" }, Si = {
  key: 10,
  class: "vb-intake-more"
}, Ii = { class: "vb-report-meta" }, Ei = { key: 0 }, xi = {
  __name: "AiReportModal",
  props: { report: Object, record: Object, stale: Boolean, error: String, date: String },
  emits: ["close", "retry", "record"],
  setup(t) {
    const s = t, n = Z(() => s.report?.calculation?.targets || zs(s.report?.snapshot?.profile)), i = Z(() => {
      const f = s.report?.snapshot, p = s.report?.calculation?.estimation?.foods || [];
      if (!f || !p.length) return f?.intake;
      const k = Hn(f.entries || [], p, { model: s.report?.model, generatedAt: s.report?.generatedAt });
      return rn(k);
    }), d = [
      ["overview", "摄入概况"],
      ["targetComparison", "与目标的关系"],
      ["foodMix", "食物搭配"],
      ["attention", "值得关注"],
      ["suggestions", "下一餐可以这样调整"]
    ], r = (f) => f ? new Date(f).toLocaleString("zh-CN", { hour12: !1 }) : "", u = Z(() => (s.report?.snapshot?.entries || []).flatMap((f) => {
      const p = f.referenceConfirmed === !1 ? null : ve[f.foodId], k = ot.filter((g) => {
        const _ = Jn(f, p, g.id);
        return typeof _.value != "number" && !_.range;
      }).map((g) => g.id);
      return k.length ? [{ name: f.name, grams: f.grams, missing: k }] : [];
    })), c = Z(() => s.report?.calculation?.estimation?.missingFoodCount ?? u.value.length), m = Z(() => s.report?.calculation?.estimation?.foods || []), v = (f) => (f > 0 ? "+" : f < 0 ? "−" : "") + ct(Math.abs(f)), h = (f) => v(Ta(f)), w = (f) => `${Object.values(f?.values || {}).some((k) => k && typeof k.value != "number" && typeof k.low == "number" && typeof k.high == "number") ? "旧估算范围按上下限中点换为单值参考；" : ""}${f?.assumption || ""}`;
    return (f, p) => (a(), de(We, {
      title: "AI 营养分析",
      wide: "",
      onClose: p[5] || (p[5] = (k) => f.$emit("close"))
    }, {
      default: Be(() => [
        e("div", Ko, [
          e("div", null, [
            e("span", Yo, o(t.report?.date || t.record?.date || t.date), 1),
            p[6] || (p[6] = e("h3", null, "读懂这一天的饮食", -1))
          ]),
          e("span", Xo, o(t.report?.status === "complete" ? "分析完成" : t.report?.status === "pending" ? "分析中" : ["failed", "interrupted"].includes(t.report?.status) || t.error ? "未完成" : t.record ? "尚未生成" : "无饮食记录"), 1)
        ]),
        t.record ? (a(), l("p", Qo, "饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。")) : $("", !0),
        t.record && !t.report && !t.error ? (a(), l("section", Zo, [
          p[7] || (p[7] = e("p", null, "分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: p[0] || (p[0] = (k) => f.$emit("retry"))
          }, "开始AI分析", 8, ei)
        ])) : $("", !0),
        t.stale && t.record && t.report?.status === "complete" ? (a(), l("p", ti, [
          p[8] || (p[8] = M("记录已更新，当前结果对应旧记录。", -1)),
          t.report?.status !== "pending" ? (a(), l("button", {
            key: 0,
            class: "vb-text-button",
            onClick: p[1] || (p[1] = (k) => f.$emit("retry"))
          }, "重新分析")) : $("", !0)
        ])) : $("", !0),
        !t.record && t.report ? (a(), l("p", ni, "当前没有对应的饮食记录，仍可查看已保存的报告快照。")) : t.record ? $("", !0) : (a(), l("section", si, [
          p[9] || (p[9] = e("h3", null, "所选日期还没有饮食记录", -1)),
          p[10] || (p[10] = e("p", null, "先保存一餐，再生成这一天的报告。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: p[2] || (p[2] = (k) => f.$emit("record"))
          }, "去记录饮食")
        ])),
        t.report?.status === "pending" ? (a(), l("div", ai, [
          p[12] || (p[12] = e("span", { class: "vb-loading-ring" }, null, -1)),
          e("div", null, [
            p[11] || (p[11] = e("strong", null, "正在分析饮食搭配与营养目标…", -1)),
            e("small", null, o(c.value ? "同时自动估算 " + c.value + " 项食物的缺失指标。" : "程序已计算营养汇总，维衡 AI 正在生成解释与建议。"), 1)
          ])
        ])) : $("", !0),
        t.error || ["failed", "interrupted"].includes(t.report?.status) ? (a(), l("div", li, [
          e("h3", null, o(t.report?.status === "interrupted" ? "AI 分析已中断" : "AI 分析生成失败"), 1),
          e("p", null, o(t.error || t.report.error), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: p[3] || (p[3] = (k) => f.$emit("retry"))
          }, "重新分析", 8, oi)
        ])) : $("", !0),
        t.report?.persistenceFailed ? (a(), l("p", ii, "报告暂时未写入浏览器数据库，请保留此页并检查存储权限。")) : $("", !0),
        t.report?.snapshot ? (a(), l(B, { key: 8 }, [
          p[16] || (p[16] = e("h3", { class: "vb-report-section-title" }, "今日摄入汇总", -1)),
          F(Yn, {
            summary: i.value || t.report.snapshot.intake,
            targets: n.value,
            estimating: t.report.status === "pending",
            details: ""
          }, null, 8, ["summary", "targets", "estimating"]),
          c.value ? (a(), l("section", ri, [
            e("div", ui, [
              e("div", null, [
                e("h3", null, o(c.value === 1 ? "有 1 项食物缺少部分营养数据" : `有多项食物缺少部分营养数据（${c.value} 项）`), 1),
                p[13] || (p[13] = e("p", null, "缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。", -1))
              ]),
              e("span", di, o(t.report?.status === "pending" ? "正在估算" : "AI 参考估算"), 1)
            ]),
            p[14] || (p[14] = e("p", { class: "vb-data-note" }, "缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。", -1)),
            m.value.length ? (a(), l("ul", ci, [
              (a(!0), l(B, null, Y(m.value, (k) => (a(), l("li", {
                key: k.entryId
              }, [
                e("div", null, [
                  e("strong", null, o(k.name) + " · " + o(b(ct)(k.grams)) + " 克", 1),
                  e("small", null, o(w(k)), 1)
                ]),
                e("div", vi, [
                  (a(!0), l(B, null, Y(b(ot).filter((g) => b(un)(k.values[g.id], g.unit) !== null), (g) => (a(), l("span", {
                    key: g.id
                  }, o(g.id === "carbs" ? "碳水" : g.name) + " " + o(b(ct)(b(un)(k.values[g.id], g.unit))) + " " + o(g.unit), 1))), 128))
                ])
              ]))), 128))
            ])) : $("", !0)
          ])) : $("", !0),
          t.report.calculation?.comparison ? (a(), l("details", mi, [
            p[15] || (p[15] = e("summary", null, "查看与需求参考的比较", -1)),
            e("div", pi, [
              (a(!0), l(B, null, Y(t.report.calculation.comparison, (k) => (a(), l("div", {
                key: k.id
              }, [
                e("span", null, o(k.id === "carbs" ? "碳水" : k.name), 1),
                k.estimatedRange?.delta ? (a(), l("strong", bi, " AI 估算参考差值：" + o(h(k.estimatedRange.delta)) + " " + o(k.unit), 1)) : k.delta !== null ? (a(), l("strong", fi, o(k.delta > 0 ? "+" : "") + o(b(ct)(k.delta)) + " " + o(k.unit), 1)) : (a(), l("strong", gi, o(k.estimatedRange || k.complete && k.target === null ? "缺少个人目标，无法计算差值" : "AI 估算尚未完成"), 1)),
                k.estimatedRange?.delta ? (a(), l("small", hi, "按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。")) : k.estimatedRange && !k.estimatedRange.delta ? (a(), l("small", yi, "含AI单值估算，暂无适用个人目标。")) : k.delta !== null ? (a(), l("small", ki, "记录合计减去全天目标，记录未必覆盖全天。")) : k.complete && k.target === null ? (a(), l("small", wi, "请完善个人营养档案后再查看与目标的差值。")) : (a(), l("small", $i, "数据不完整，暂不比较。"))
              ]))), 128))
            ])
          ])) : $("", !0)
        ], 64)) : $("", !0),
        t.report?.result ? (a(), l("div", Ci, [
          p[17] || (p[17] = e("span", { class: "vb-small-label" }, "AI 解释与建议", -1)),
          e("p", _i, o(t.report.result.summary), 1),
          (a(), l(B, null, Y(d, ([k, g]) => e("section", { key: k }, [
            t.report.result[k]?.length ? (a(), l(B, { key: 0 }, [
              e("h3", null, o(g), 1),
              e("ul", null, [
                (a(!0), l(B, null, Y(t.report.result[k], (_, y) => (a(), l("li", { key: y }, o(_), 1))), 128))
              ])
            ], 64)) : $("", !0)
          ])), 64)),
          e("p", Ai, "分析范围：" + o(t.report.result.scope || "仅针对已记录的食物，不能代替身体检测或专业诊疗。"), 1)
        ])) : $("", !0),
        t.report ? (a(), l("details", Si, [
          p[18] || (p[18] = e("summary", null, "查看分析信息", -1)),
          e("div", Ii, [
            e("span", null, "生成时间：" + o(r(t.report.generatedAt) || "尚未生成"), 1),
            t.report.model ? (a(), l("span", Ei, "由 " + o(b(wt)(t.report.model)) + " 生成", 1)) : $("", !0),
            e("span", null, "数据版本：" + o(t.report.dataVersion), 1),
            e("span", null, "食物库：" + o(t.report.snapshot?.intake?.dataVersion), 1),
            e("small", null, o(b(Vs)), 1)
          ])
        ])) : $("", !0),
        t.report?.status === "complete" && t.record ? (a(), l("button", {
          key: 11,
          type: "button",
          class: "vb-button vb-button-quiet",
          onClick: p[4] || (p[4] = (k) => f.$emit("retry"))
        }, o(t.stale ? "用最新记录重新分析" : "重新分析这一天"), 1)) : $("", !0)
      ]),
      _: 1
    }));
  }
};
function Ui(t, s = 60) {
  return Array.isArray(t) ? t.flatMap((n) => {
    if (!n || typeof n.id != "string" || !Array.isArray(n.messages)) return [];
    const i = n.messages.find((m) => m?.role === "user" && (m.content?.trim() || m.attachments?.length));
    if (!i) return [];
    const d = String(i.content || "").replace(/\s+/g, " ").trim(), r = typeof n.title == "string" && n.title.trim() || d || i.attachments?.[0]?.name || "附件对话", u = [n.createdAt, ...n.messages.map((m) => m?.createdAt)].map((m) => Date.parse(m)).filter(Number.isFinite), c = u.length ? new Date(Math.max(...u)).toISOString() : "";
    return [{ id: n.id, title: r.slice(0, 80), pinned: n.pinned === !0, updatedAt: c, date: n.date }];
  }).sort((n, i) => Number(i.pinned) - Number(n.pinned) || i.updatedAt.localeCompare(n.updatedAt) || n.id.localeCompare(i.id)).slice(0, s) : [];
}
function ji(t, s = /* @__PURE__ */ new Date()) {
  const n = new Date(t);
  if (!t || Number.isNaN(n.getTime())) return "较早对话";
  const i = (u) => new Date(u.getFullYear(), u.getMonth(), u.getDate()).getTime(), d = Math.round((i(s) - i(n)) / 864e5), r = n.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: !1 });
  return d === 0 ? "今天 " + r : d === 1 ? "昨天 " + r : n.toLocaleDateString("zh-CN", { ...n.getFullYear() !== s.getFullYear() ? { year: "numeric" } : {}, month: "numeric", day: "numeric" });
}
const Di = { key: 0 }, Ri = {
  key: 0,
  class: "vb-recent-chat-list"
}, Ni = ["aria-current", "aria-label", "disabled", "onClick", "onContextmenu", "onKeydown"], Ti = { class: "vb-recent-chat-title" }, Pi = ["datetime"], Mi = {
  key: 0,
  "aria-hidden": "true"
}, Oi = ["aria-label", "disabled", "onClick"], zi = {
  key: 1,
  class: "vb-recent-chat-empty"
}, Fi = { class: "vb-reset-actions" }, Li = ["disabled"], Vi = { class: "vb-recent-delete-title" }, Bi = { class: "vb-reset-actions" }, qi = ["disabled"], Gi = {
  __name: "RecentConversations",
  props: { items: { type: Array, default: () => [] }, activeId: String, busy: Boolean },
  emits: ["select", "action"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = x(null), r = x(null), u = x(null), c = x(null), m = x(null), v = x(""), h = x(null);
    let w = null;
    function f(D = !1) {
      d.value = null, D && w?.focus({ preventScroll: !0 });
    }
    async function p(D, E) {
      if (n.busy) return;
      w = D.currentTarget;
      const P = w.getBoundingClientRect(), O = D.type === "keydown" || D.type === "click" && D.detail === 0;
      d.value = { item: E, x: Math.max(10, Math.min(O ? P.left : D.clientX, innerWidth - 202)), y: Math.max(10, Math.min(O ? P.bottom : D.clientY, innerHeight - 190)) }, await Oe(), r.value?.querySelector("button")?.focus();
    }
    function k(D) {
      d.value && !r.value?.contains(D.target) && f();
    }
    function g() {
      f();
    }
    function _(D) {
      if (D.key === "Escape") {
        D.preventDefault(), f(!0);
        return;
      }
      if (D.key === "Tab") {
        f();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(D.key)) return;
      D.preventDefault();
      const P = [...r.value.querySelectorAll("button")], O = P.indexOf(document.activeElement);
      P[D.key === "Home" ? 0 : D.key === "End" ? P.length - 1 : (O + (D.key === "ArrowDown" ? 1 : -1) + P.length) % P.length]?.focus();
    }
    async function y(D) {
      const E = d.value?.item;
      f(), E && (D === "rename" ? (v.value = E.title, c.value = E, await Oe(), await Oe(), h.value?.focus(), h.value?.select()) : D === "delete" ? m.value = E : (i("action", { id: E.id, action: D }), w?.focus({ preventScroll: !0 })));
    }
    function j() {
      const D = v.value.trim();
      !D || !c.value || (i("action", { id: c.value.id, action: "rename", title: D }), c.value = null);
    }
    function L() {
      m.value && (i("action", { id: m.value.id, action: "delete" }), m.value = null);
    }
    return me(() => n.items.map((D) => D.id).join("|"), () => {
      d.value && !n.items.some((D) => D.id === d.value.item.id) && f(), c.value && !n.items.some((D) => D.id === c.value.id) && (c.value = null), m.value && !n.items.some((D) => D.id === m.value.id) && (m.value = null);
    }), me([c, m], ([D, E], [P, O]) => {
      !D && !E && (P || O) && Oe(() => {
        w?.isConnected ? w.focus({ preventScroll: !0 }) : u.value?.querySelector("button")?.focus({ preventScroll: !0 });
      });
    }), Me(() => {
      document.addEventListener("pointerdown", k), window.addEventListener("resize", g), document.addEventListener("scroll", g, !0);
    }), Pe(() => {
      document.removeEventListener("pointerdown", k), window.removeEventListener("resize", g), document.removeEventListener("scroll", g, !0);
    }), (D, E) => (a(), l(B, null, [
      e("section", {
        ref_key: "listPanel",
        ref: u,
        class: "vb-recent-chats",
        "aria-label": "最近对话"
      }, [
        e("header", null, [
          e("h2", null, [
            F(J, {
              name: "list",
              size: 15
            }),
            E[10] || (E[10] = M("最近对话", -1))
          ]),
          t.items.length ? (a(), l("span", Di, o(t.items.length), 1)) : $("", !0)
        ]),
        t.items.length ? (a(), l("ol", Ri, [
          (a(!0), l(B, null, Y(t.items, (P) => (a(), l("li", {
            key: P.id
          }, [
            e("button", {
              type: "button",
              class: $e({ "is-current": P.id === t.activeId }),
              "aria-current": P.id === t.activeId ? "true" : void 0,
              "aria-label": "继续对话：" + P.title,
              "aria-haspopup": "menu",
              disabled: t.busy,
              onClick: (O) => D.$emit("select", P.id),
              onContextmenu: ze((O) => p(O, P), ["prevent"]),
              onKeydown: [
                on(ze((O) => p(O, P), ["shift", "prevent"]), ["f10"]),
                on(ze((O) => p(O, P), ["prevent"]), ["contextmenu"])
              ]
            }, [
              e("span", Ti, [
                P.pinned ? (a(), de(J, {
                  key: 0,
                  name: "pin",
                  size: 12
                })) : $("", !0),
                M(o(P.title), 1)
              ]),
              e("time", {
                datetime: P.updatedAt || void 0
              }, o(b(ji)(P.updatedAt)), 9, Pi),
              P.id === t.activeId ? (a(), l("i", Mi)) : $("", !0)
            ], 42, Ni),
            e("button", {
              type: "button",
              class: "vb-recent-more",
              "aria-label": "对话操作：" + P.title,
              "aria-haspopup": "menu",
              disabled: t.busy,
              onClick: ze((O) => p(O, P), ["stop"])
            }, [...E[11] || (E[11] = [
              e("span", { "aria-hidden": "true" }, "···", -1)
            ])], 8, Oi)
          ]))), 128))
        ])) : (a(), l("p", zi, "开始聊天后，对话会显示在这里。"))
      ], 512),
      d.value || c.value || m.value ? (a(), de(Ps, {
        key: 0,
        to: ".vb-app"
      }, [
        d.value ? (a(), l("div", {
          key: 0,
          ref_key: "menuPanel",
          ref: r,
          class: "vb-recent-menu",
          role: "menu",
          "aria-label": "对话操作",
          style: bn({ left: d.value.x + "px", top: d.value.y + "px" }),
          onKeydown: _,
          onContextmenu: E[4] || (E[4] = ze(() => {
          }, ["prevent"]))
        }, [
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: E[0] || (E[0] = (P) => y("rename"))
          }, [
            F(J, {
              name: "edit",
              size: 16
            }),
            E[12] || (E[12] = M("重命名", -1))
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: E[1] || (E[1] = (P) => y("pin"))
          }, [
            F(J, {
              name: "pin",
              size: 16
            }),
            M(o(d.value.item.pinned ? "取消置顶" : "置顶"), 1)
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            onClick: E[2] || (E[2] = (P) => y("copy"))
          }, [
            F(J, {
              name: "copy",
              size: 16
            }),
            E[13] || (E[13] = M("复制对话", -1))
          ]),
          e("button", {
            role: "menuitem",
            type: "button",
            class: "is-danger",
            onClick: E[3] || (E[3] = (P) => y("delete"))
          }, [
            F(J, {
              name: "trash",
              size: 16
            }),
            E[14] || (E[14] = M("删除", -1))
          ])
        ], 36)) : $("", !0),
        c.value ? (a(), de(We, {
          key: 1,
          title: "重命名对话",
          onClose: E[7] || (E[7] = (P) => c.value = null)
        }, {
          default: Be(() => [
            e("form", {
              class: "vb-recent-rename",
              onSubmit: ze(j, ["prevent"])
            }, [
              E[15] || (E[15] = e("label", { for: "recent-conversation-name" }, "对话名称", -1)),
              oe(e("input", {
                id: "recent-conversation-name",
                ref_key: "renameInput",
                ref: h,
                "onUpdate:modelValue": E[5] || (E[5] = (P) => v.value = P),
                maxlength: "80",
                autocomplete: "off"
              }, null, 512), [
                [ge, v.value]
              ]),
              e("div", Fi, [
                e("button", {
                  type: "button",
                  class: "vb-button vb-button-quiet",
                  onClick: E[6] || (E[6] = (P) => c.value = null)
                }, "取消"),
                e("button", {
                  type: "submit",
                  class: "vb-button vb-button-primary",
                  disabled: !v.value.trim() || t.busy
                }, "保存", 8, Li)
              ])
            ], 32)
          ]),
          _: 1
        })) : $("", !0),
        m.value ? (a(), de(We, {
          key: 2,
          title: "删除这段对话？",
          onClose: E[9] || (E[9] = (P) => m.value = null)
        }, {
          default: Be(() => [
            e("p", Vi, o(m.value.title), 1),
            E[16] || (E[16] = e("p", null, "删除后无法恢复；登录账号的对话会同步删除，饮食记录不受影响。", -1)),
            e("div", Bi, [
              e("button", {
                type: "button",
                class: "vb-button vb-button-quiet",
                onClick: E[8] || (E[8] = (P) => m.value = null)
              }, "取消"),
              e("button", {
                type: "button",
                class: "vb-button vb-button-primary",
                disabled: t.busy,
                onClick: L
              }, "删除对话", 8, qi)
            ])
          ]),
          _: 1
        })) : $("", !0)
      ])) : $("", !0)
    ], 64));
  }
}, Ji = /* @__PURE__ */ Ge(Gi, [["__scopeId", "data-v-1a331c4e"]]);
let lt;
function Hi(t, s = 600) {
  const n = String(t || "").replace(/```[\s\S]*?```/g, "").replace(/!?\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/<[^>]*>/g, "").replace(/\[\d+\]/g, "").replace(/^[\s#>*|\-]+/gm, "").replace(/[*_`|]/g, "").replace(/\s+/g, " ").trim();
  if (n.length <= s) return n;
  const i = n.slice(0, s), d = Math.max(i.lastIndexOf("。"), i.lastIndexOf("；"), i.lastIndexOf(". "));
  return (d > s / 2 ? i.slice(0, d + 1) : i) + "。摘要播报结束，完整内容请查看页面。";
}
function Wi({ host: t = globalThis, onState: s = () => {
} } = {}) {
  let n = null, i = !1;
  const d = () => !!t.speechSynthesis && typeof t.SpeechSynthesisUtterance == "function";
  function r() {
    const m = n;
    n = null, m && (m.onend = m.onerror = null, lt === c && (t.speechSynthesis.cancel(), lt = null), s({ speaking: !1, error: "" }));
  }
  function u(m) {
    if (i) return !1;
    if (!d())
      return s({ speaking: !1, error: "当前浏览器不支持语音播报，请阅读文字摘要。" }), !1;
    const v = Hi(m);
    if (!v) return !1;
    lt?.stop();
    try {
      const h = new t.SpeechSynthesisUtterance(v);
      n = h, lt = c, h.lang = "zh-CN", h.rate = 1;
      const w = t.speechSynthesis.getVoices();
      return h.voice = w.find((f) => /^zh[-_]CN$/i.test(f.lang) && f.localService) || w.find((f) => /^zh/i.test(f.lang) && f.localService) || w.find((f) => /^zh/i.test(f.lang)) || null, h.onend = () => {
        n === h && (n = null, lt === c && (lt = null), s({ speaking: !1, error: "" }));
      }, h.onerror = () => {
        n === h && (n = null, lt === c && (lt = null), s({ speaking: !1, error: "浏览器未能完成播报，可以重试或阅读文字摘要。" }));
      }, s({ speaking: !0, error: "" }), t.speechSynthesis.speak(h), !0;
    } catch {
      return r(), s({ speaking: !1, error: "语音播报暂时不可用，请阅读文字摘要。" }), !1;
    }
  }
  const c = { speak: u, stop: r, supported: d, dispose() {
    r(), i = !0;
  } };
  return c;
}
function ks() {
  lt?.stop();
}
const Ki = { class: "vb-speech-playback" }, Yi = ["aria-pressed", "disabled"], Xi = {
  key: 0,
  role: "status"
}, Qi = {
  __name: "SpeechPlayback",
  props: { text: String, active: { type: Boolean, default: !0 }, label: { type: String, default: "播报摘要" } },
  setup(t) {
    const s = t, n = x({ speaking: !1, error: "" }), i = Wi({ host: window, onState: (u) => {
      n.value = u;
    } });
    function d() {
      n.value.speaking ? i.stop() : i.speak(s.text);
    }
    function r() {
      document.hidden && i.stop();
    }
    return me([() => s.text, () => s.active], () => i.stop()), Me(() => document.addEventListener("visibilitychange", r)), Pe(() => {
      i.dispose(), document.removeEventListener("visibilitychange", r);
    }), (u, c) => (a(), l("div", Ki, [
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
        M(o(n.value.speaking ? "停止播报" : t.label), 1)
      ], 8, Yi),
      n.value.error ? (a(), l("small", Xi, o(n.value.error), 1)) : $("", !0)
    ]));
  }
}, aa = /* @__PURE__ */ Ge(Qi, [["__scopeId", "data-v-6ba794f5"]]), Zi = { key: 0 }, er = { key: 1 }, tr = {
  key: 2,
  role: "status"
}, nr = /* @__PURE__ */ pt({
  __name: "CreditCostHint",
  props: {
    kind: {}
  },
  setup(t) {
    const s = t, n = qn("openMembership"), i = Z(() => He(s.kind)), d = Z(() => je.value?.balance === 0);
    return (r, u) => (a(), l("span", {
      class: $e(["vb-credit-hint", { "is-credit-short": i.value || d.value }])
    }, [
      t.kind === "photo" && b(je)?.guest && b(je).guestPhotos ? (a(), l("span", Zi, "游客免费识别剩余 " + o(b(je).guestPhotos.remaining) + " / " + o(b(je).guestPhotos.limit) + " 次 · 本次消耗 " + o(b(zn)(t.kind)) + " 分", 1)) : (a(), l("span", er, "当前积分 " + o(b(je)?.balance ?? "—") + " · 本次消耗 " + o(b(zn)(t.kind)), 1)),
      i.value || d.value ? (a(), l("span", tr, o(d.value ? "当前暂无积分。" : "当前积分不足以完成本次操作。") + o(b(je)?.todayClaimable ? "可领取今日免费积分。" : "可查看会员方案。"), 1)) : $("", !0),
      (i.value || d.value) && b(n) ? (a(), l("button", {
        key: 3,
        class: "vb-text-button",
        type: "button",
        onClick: u[0] || (u[0] = //@ts-ignore
        (...c) => b(n) && b(n)(...c))
      }, "前往会员中心")) : $("", !0)
    ], 2));
  }
}), ss = /* @__PURE__ */ Ge(nr, [["__scopeId", "data-v-06f41179"]]);
function sr(t, s) {
  const n = t.reduce((c, m) => c + m.length, 0), i = new ArrayBuffer(44 + n * 2), d = new DataView(i), r = (c, m) => {
    for (let v = 0; v < m.length; v++) d.setUint8(c + v, m.charCodeAt(v));
  };
  r(0, "RIFF"), d.setUint32(4, 36 + n * 2, !0), r(8, "WAVE"), r(12, "fmt "), d.setUint32(16, 16, !0), d.setUint16(20, 1, !0), d.setUint16(22, 1, !0), d.setUint32(24, s, !0), d.setUint32(28, s * 2, !0), d.setUint16(32, 2, !0), d.setUint16(34, 16, !0), r(36, "data"), d.setUint32(40, n * 2, !0);
  let u = 44;
  for (const c of t) for (const m of c) {
    const v = Math.max(-1, Math.min(1, m));
    d.setInt16(u, Math.round(v * (v < 0 ? 32768 : 32767)), !0), u += 2;
  }
  return i;
}
class ar {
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
      const i = await s.navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: !0, noiseSuppression: !0 }, video: !1 });
      if (this.closed) {
        i.getTracks().forEach((d) => d.stop());
        return;
      }
      if (this.stream = i, await this.context.audioWorklet.addModule("/assets/speech/capture-worklet.js"), this.closed) return;
      this.source = this.context.createMediaStreamSource(i), this.node = new s.AudioWorkletNode(this.context, "vb-speech-capture"), this.node.port.onmessage = ({ data: d }) => {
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
    this.stream?.getTracks().forEach((s) => s.stop()), this.source?.disconnect(), this.node?.disconnect();
  }
  async transcribe() {
    if (!(this.uploading || this.closed)) {
      this.uploading = !0, this.ontranscribing?.();
      try {
        const s = sr(this.chunks, this.context.sampleRate);
        this.chunks = [], this.request = new this.host.AbortController();
        const n = await this.host.fetch("/api/speech/transcribe", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "audio/wav" }, body: s, signal: this.request.signal });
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
    const s = this.onend;
    this.abort(), s?.();
  }
  abort() {
    this.closed || (this.closed = !0, this.chunks = [], this.releaseMicrophone(), this.node && (this.node.port.onmessage = null), this.request?.abort(), this.context?.close().catch(() => {
    }));
  }
}
function lr({ host: t = globalThis, engineFactory: s = () => new ar(t), onState: n = () => {
}, onTranscript: i = () => {
} } = {}) {
  let d = null, r, u = !1, c = !1, m = { phase: "idle", interim: "", message: "", error: !1 };
  const v = t.setTimeout?.bind(t) || setTimeout, h = t.clearTimeout?.bind(t) || clearTimeout, w = (y) => {
    m = { ...m, ...y }, n({ ...m });
  };
  function f() {
    r !== void 0 && h(r), r = void 0;
    const y = d;
    return d = null, y && (y.onstart = y.onresult = y.onerror = y.onend = y.ontranscribing = y.onpermission = y.onlimit = null), y;
  }
  function p(y, j = !1, L = !1) {
    const D = f();
    if (L) try {
      D?.abort();
    } catch {
    }
    w({ phase: "idle", interim: "", message: y, error: j });
  }
  function k() {
    p("", !1, !0);
  }
  function g() {
    if (u || d) return !1;
    if (t.isSecureContext === !1)
      return w({ message: "请通过 HTTPS 网站或本机 localhost 使用语音输入。", error: !0 }), !1;
    let y;
    try {
      y = s();
    } catch {
      return w({ message: "语音识别暂时不可用，请使用文字输入。", error: !0 }), !1;
    }
    d = y, c = !1;
    const j = /* @__PURE__ */ new Set(), L = () => !u && d === y;
    y.onpermission = () => {
      L() && w({ message: "请允许浏览器使用麦克风，说完后点击停止。" });
    }, y.ontranscribing = () => {
      L() && w({ phase: "stopping", message: "正在上传录音并识别…" });
    }, y.onlimit = () => {
      L() && _();
    }, y.onstart = () => {
      L() && (r !== void 0 && h(r), w({ phase: "listening", message: "正在聆听，再次点击可停止。", error: !1 }), r = v(() => {
        L() && _();
      }, 6e4));
    }, y.onresult = (D) => {
      if (!L()) return;
      const E = [], P = [];
      for (let O = 0; O < D.results.length; O++) {
        const z = D.results[O], pe = String(z?.[0]?.transcript || "");
        z?.isFinal ? j.has(O) || (j.add(O), pe.trim() && E.push(pe)) : P.push(pe);
      }
      E.length && (c = !0, i(E.join("").trim())), L() && w({ interim: P.join("").slice(0, 240) });
    }, y.onerror = (D) => {
      if (!L()) return;
      p({
        unsupported: "当前浏览器不支持录音，请升级浏览器，或使用输入法的语音功能。",
        network: "录音上传或识别连接失败，请检查网络后重试。已输入的文字会保留。",
        "recognition-failed": "本次语音识别中断，请重试。已识别的文字会保留。",
        "not-allowed": "未获得麦克风权限，请在浏览器的网站设置中允许麦克风后重试。",
        "audio-capture": "未检测到可用麦克风，请检查设备连接与权限。",
        aborted: "语音输入已停止。"
      }[D.error] || (D.error === "service-error" ? String(D.message || "语音服务暂时不可用。").slice(0, 100) : "语音识别失败，请重试或使用文字输入。"), D.error !== "aborted", !0);
    }, y.onend = () => {
      L() && p(c ? "语音已转成文字，请核对后发送。" : "没有识别到文字，可以再次点击语音输入。");
    }, w({ phase: "starting", interim: "", message: "正在准备中文语音识别，请稍候…", error: !1 });
    try {
      return y.start(), L() && m.phase === "starting" && (r = v(() => {
        L() && p("麦克风准备超时，请检查权限后重试。", !0, !0);
      }, 3e4)), !0;
    } catch {
      return L() && p("无法开启麦克风，请检查浏览器权限后重试。", !0, !0), !1;
    }
  }
  function _() {
    if (!d || m.phase === "stopping") return;
    const y = d;
    r !== void 0 && h(r), w({ phase: "stopping", message: "正在完成识别…" });
    try {
      y.stop(), d === y && (r = v(() => {
        d === y && p("语音识别等待超时，请重试。已输入的文字会保留。", !0, !0);
      }, 45e3));
    } catch {
      p("语音输入已停止。", !1, !0);
    }
  }
  return { start: g, stop: _, cancel: k, dispose() {
    k(), u = !0;
  } };
}
function or(t, s, n = 1200) {
  const i = String(s || "").trim(), d = String(t || ""), r = d + (d && i && !/\s$/.test(d) ? " " : "") + i;
  return { text: r.slice(0, n), truncated: r.length > n };
}
function Ln(t) {
  const s = String(t || "");
  return /^(?:好的[，,\s]*)?pdf(?:格式)?[。.!！]?$/i.test(s.trim()) ? "pdf" : /^(?:好的[，,\s]*)?(?:word|docx)(?:格式)?[。.!！]?$/i.test(s.trim()) ? "docx" : !/(生成|导出|下载|保存|制作|整理|做成|转换|转成|给我|发我|用|格式|create|generate|export|download|save|make|convert)/i.test(s) || /^(什么是|如何|怎么|为什么|what\b|how\b|why\b)/i.test(s.trim()) ? null : [["pdf", /pdf/i], ["docx", /word|docx|\.doc\b/i], ["png", /png|长图|图片文档|图片格式|(?:导出|保存).{0,8}图片/i]].map(([i, d]) => ({ format: i, index: s.search(d) })).filter((i) => i.index >= 0).sort((i, d) => i.index - d.index)[0]?.format || null;
}
function ir(t) {
  const s = String(t || "").trim(), n = /^\s*#{1,6}\s+\S/m.exec(s);
  if (!n || !n.index) return s;
  const i = s.slice(0, n.index), d = i.split(`
`).map((c) => c.trim()).filter((c) => c && !/^[-*_]{3,}$/.test(c)), r = /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i, u = /(身高|体重|年龄|孕期|哺乳|过敏|疾病|营养|能量|热量|kcal|蛋白|用药)/i;
  return r.test(i) && d.every((c) => /(PDF|Word|文件|附件|导出|下载|复制|格式)/i.test(c) && !u.test(c)) ? s.slice(n.index).trim() : s;
}
function jn(t) {
  const s = String(t || "").trim();
  return s.length < 400 && !/^\s*(?:#{1,6}\s|\|)/m.test(s) && /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i.test(s);
}
function rr(t) {
  try {
    const s = new URL(t.trim());
    return ["https:", "http:"].includes(s.protocol) ? s.href : null;
  } catch {
    return null;
  }
}
function Dt(t) {
  const s = [], n = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let i = 0, d;
  for (; d = n.exec(t); ) {
    if (d.index > i && s.push(t.slice(i, d.index)), d[1] !== void 0) {
      const r = rr(d[2]);
      s.push(r ? Re("a", { href: r, target: "_blank", rel: "noopener noreferrer" }, d[1]) : d[0]);
    } else d[3] !== void 0 ? s.push(Re("strong", null, d[3])) : s.push(Re("code", null, d[4]));
    i = n.lastIndex;
  }
  return i < t.length && s.push(t.slice(i)), s;
}
function ws(t) {
  return t.trim().replace(/^\||\|$/g, "").split("|").map((s) => s.trim());
}
function $s(t) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(t);
}
function ur(t) {
  const s = String(t || "").replace(/\r\n?/g, `
`).split(`
`), n = [];
  for (let i = 0; i < s.length; ) {
    const d = s[i];
    if (!d.trim()) {
      i++;
      continue;
    }
    const r = d.match(/^\s*(```|~~~)([^`]*)$/);
    if (r) {
      const v = [], h = r[2].trim().replace(/[^a-z0-9_-]/gi, "").slice(0, 30);
      for (i++; i < s.length && !s[i].trimStart().startsWith(r[1]); ) v.push(s[i++]);
      i < s.length && i++, n.push(Re("pre", null, Re("code", { class: h ? `language-${h}` : void 0 }, v.join(`
`))));
      continue;
    }
    const u = d.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
    if (u) {
      n.push(Re(`h${u[1].length}`, null, Dt(u[2]))), i++;
      continue;
    }
    if (i + 1 < s.length && d.includes("|") && $s(s[i + 1])) {
      const v = ws(d), h = [];
      for (i += 2; i < s.length && s[i].trim() && s[i].includes("|"); ) h.push(ws(s[i++]));
      n.push(Re("div", { class: "vb-markdown-table-wrap" }, Re("table", null, [
        Re("thead", null, Re("tr", null, v.map((w) => Re("th", null, Dt(w))))),
        Re("tbody", null, h.map((w) => Re("tr", null, v.map((f, p) => Re("td", null, Dt(w[p] || ""))))))
      ])));
      continue;
    }
    const c = d.match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
    if (c) {
      const v = !!c[2], h = [];
      for (; i < s.length; ) {
        const w = s[i].match(/^\s{0,3}(?:([-*+])|(\d+)\.)\s+(.+)$/);
        if (!w || !!w[2] !== v) break;
        h.push(Re("li", null, Dt(w[3]))), i++;
      }
      n.push(Re(v ? "ol" : "ul", null, h));
      continue;
    }
    const m = [d];
    for (i++; i < s.length && s[i].trim() && !/^\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|```|~~~)/.test(s[i]) && !(i + 1 < s.length && s[i].includes("|") && $s(s[i + 1])); ) m.push(s[i++]);
    n.push(Re("p", null, Dt(m.join(`
`))));
  }
  return n;
}
const ln = pt({
  name: "SafeMarkdown",
  props: { content: { type: String, default: "" } },
  setup(t) {
    return () => Re("div", { class: "vb-safe-markdown" }, ur(t.content));
  }
}), dr = ["aria-busy"], cr = {
  class: "vb-chat-export-options",
  "aria-label": "下载计划"
}, vr = ["href", "download", "title"], mr = ["disabled", "onClick"], pr = {
  key: 0,
  role: "status"
}, br = {
  key: 1,
  role: "alert"
}, fr = { key: 2 }, gr = {
  __name: "ChatMessageExport",
  props: { content: { type: String, required: !0 }, question: { type: String, default: "" }, auto: Boolean },
  emits: ["retry"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = x({}), r = x(""), u = x(""), c = x("");
    let m = 0, v = !1, h = !1;
    const w = Z(() => Ln(n.question)), f = Z(() => r.value || w.value || "pdf"), p = Z(() => ({ pdf: "PDF", docx: "Word", png: "图片" })[f.value]), k = Z(() => d.value[f.value]), g = Z(() => ir(n.content));
    function _() {
      for (const L of Object.values(d.value)) setTimeout(() => URL.revokeObjectURL(L.url), 3e4);
      d.value = {};
    }
    async function y(L = f.value) {
      if (u.value || d.value[L]) {
        d.value[L] && (r.value = L);
        return;
      }
      const D = m, E = g.value, P = n.question;
      r.value = L, u.value = L, c.value = "";
      try {
        if (w.value && jn(E)) throw new Error("尚未生成文档正文，请重新生成。");
        const { createChatExport: O, preparedChatDownload: z } = await import("./chatExport-BCM5BWUu.js");
        if (D !== m) return;
        const pe = await O(L, E, { question: P });
        if (D !== m) return;
        d.value = { ...d.value, [L]: z(pe) };
      } catch (O) {
        D === m && (c.value = O instanceof Error ? O.message : "文件生成失败，请重试。");
      } finally {
        D === m && (u.value = "");
      }
    }
    function j() {
      !v || !n.auto || !w.value || h || u.value || d.value[w.value] || c.value || (h = !0, requestAnimationFrame(() => setTimeout(() => {
        h = !1, v && n.auto && w.value && y(w.value);
      }, 0)));
    }
    return me(() => [n.content, n.question], () => {
      m++, _(), r.value = "", u.value = "", c.value = "", j();
    }), me(() => n.auto, j), Me(() => {
      v = !0, j();
    }), Pe(() => {
      v = !1, m++, _();
    }), (L, D) => w.value ? (a(), l("div", {
      key: 0,
      class: "vb-chat-document",
      "aria-label": "计划正文与下载",
      "aria-busy": !!u.value
    }, [
      F(b(ln), {
        class: "vb-chat-document-body",
        content: g.value
      }, null, 8, ["content"]),
      e("div", cr, [
        (a(), l(B, null, Y([["pdf", "PDF"], ["docx", "Word"], ["png", "长图"]], ([E, P]) => (a(), l(B, { key: E }, [
          d.value[E] ? (a(), l("a", {
            key: 0,
            href: d.value[E].url,
            download: d.value[E].filename,
            title: d.value[E].filename
          }, o(E === "png" ? "保存长图" : "下载 " + P), 9, vr)) : (a(), l("button", {
            key: 1,
            type: "button",
            disabled: !!u.value,
            onClick: (O) => y(E)
          }, o(u.value === E ? "正在生成…" : "生成 " + P), 9, mr))
        ], 64))), 64))
      ]),
      k.value ? (a(), l("small", pr, o(p.value) + " 文件已生成", 1)) : $("", !0),
      c.value ? (a(), l("div", br, [
        e("p", null, o(c.value), 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: D[0] || (D[0] = (E) => b(jn)(g.value) ? i("retry") : y())
        }, o(b(jn)(g.value) ? "重新生成正文" : "重试生成文件"), 1)
      ])) : $("", !0),
      k.value?.pageCount ? (a(), l("small", fr, "内容较长，" + o(k.value.pageCount) + " 张图片已打包为 ZIP。", 1)) : $("", !0)
    ], 8, dr)) : $("", !0);
  }
}, hr = /* @__PURE__ */ Ge(gr, [["__scopeId", "data-v-3fcab6f8"]]);
function yr({ viewport: t, isActive: s = () => !0, onChange: n = () => {
}, threshold: i = 64 }) {
  let d = !0;
  const r = () => s() && t() && t().clientHeight > 0, u = (h) => Math.max(0, h.scrollHeight - h.clientHeight - h.scrollTop);
  function c() {
    const h = t();
    n(!!(r() && u(h) > i));
  }
  function m(h = !1) {
    if (h && (d = !0), !r()) {
      n(!1);
      return;
    }
    const w = t();
    d && (w.scrollTop = Math.max(0, w.scrollHeight - w.clientHeight)), c();
  }
  function v() {
    r() && (d = u(t()) <= i, c());
  }
  return { layout: m, onScroll: v, jump: () => m(!0) };
}
function kr({ viewport: t, content: s, active: n, thread: i, messages: d }) {
  const r = x(!1), u = yr({ viewport: () => t.value, isActive: () => n.value, onChange: (g) => r.value = g });
  let c = !1, m = !1, v = !1, h, w;
  function f(g = !1) {
    v = v || g, !(!c || m) && (m = !0, Oe(() => {
      if (!c) {
        m = !1;
        return;
      }
      h = requestAnimationFrame(() => {
        if (h = void 0, m = !1, !c) return;
        const _ = v;
        v = !1, u.layout(_);
      });
    }));
  }
  function p() {
    w?.disconnect(), t.value && w?.observe(t.value), s.value && w?.observe(s.value), f();
  }
  const k = () => f();
  return me(d, () => f(), { deep: !0, flush: "post" }), me([i, n], () => f(!0), { flush: "post" }), me([t, s], p, { flush: "post" }), Me(() => {
    c = !0, typeof ResizeObserver < "u" && (w = new ResizeObserver(k)), p(), window.addEventListener("resize", k), f(!0);
  }), Pe(() => {
    c = !1, w?.disconnect(), h !== void 0 && cancelAnimationFrame(h), window.removeEventListener("resize", k);
  }), { showJump: r, onScroll: u.onScroll, onContentLoad: k, jumpToLatest: () => f(!0) };
}
function wr({ root: t, header: s, composer: n, onResize: i = () => {
} }) {
  let d, r, u = !1, c = -1, m = -1;
  function v() {
    if (r = void 0, !u || !t.value) return;
    const f = Math.ceil(s.value?.getBoundingClientRect().height || 0), p = Math.ceil(n.value?.getBoundingClientRect().height || 0);
    !f || !p || f === c && p === m || (c = f, m = p, t.value.style.setProperty("--vb-chat-header-height", f + "px"), t.value.style.setProperty("--vb-chat-composer-height", p + "px"), i());
  }
  function h() {
    u && r === void 0 && (r = requestAnimationFrame(v));
  }
  function w() {
    d?.disconnect();
    for (const f of [s.value, n.value]) f && d?.observe(f);
    h();
  }
  me([t, s, n], w, { flush: "post" }), Me(() => {
    u = !0, typeof ResizeObserver < "u" && (d = new ResizeObserver(h)), w(), window.addEventListener("resize", h, { passive: !0 });
  }), Pe(() => {
    u = !1, d?.disconnect(), window.removeEventListener("resize", h), r !== void 0 && cancelAnimationFrame(r);
  });
}
function $r(t, s, n) {
  return t.push({ id: s, role: "assistant", content: "", status: "sending", createdAt: n }), t[t.length - 1];
}
function Cs(t, s = {}, n = []) {
  const i = new Set(n), d = {};
  for (const r of new Set((t.threads || []).map((u) => u.date))) {
    const u = (t.threads || []).filter((h) => h.date === r).sort((h, w) => String(w.createdAt || "").localeCompare(String(h.createdAt || ""))), c = u.find((h) => h.id === s[r]), m = u.find((h) => h.id === t.activeByDate?.[r]), v = c && (c.messages?.length || i.has(c.id)) ? c : m?.messages?.length ? m : u.find((h) => h.messages?.length) || c || m || u[0];
    v && (d[r] = v.id);
  }
  return d;
}
const Cr = 24e3, _s = 220;
function _r(t, s) {
  const n = Date.parse(t || s || "");
  return Number.isFinite(n) ? n : 0;
}
function As(t) {
  const s = String(t || "").trim();
  return s.length > _s ? `${s.slice(0, _s)}…` : s;
}
function Ar(t, s, n = !0) {
  if (!n || !Array.isArray(t)) return "";
  const i = [];
  for (const u of t) {
    if (!u || u.id === s || !Array.isArray(u.messages)) continue;
    const c = u.messages;
    for (let m = 0; m < c.length - 1; m++) {
      const v = c[m], h = c[m + 1];
      if (v?.role !== "user" || h?.role !== "assistant" || v.status !== "complete" || h.status !== "complete" || v.attachments?.length || h.attachments?.length) continue;
      const w = As(v.content), f = As(h.content);
      !w || !f || (i.push({
        date: typeof u.date == "string" ? u.date : "",
        time: _r(v.createdAt, u.createdAt),
        user: w,
        assistant: f
      }), m++);
    }
  }
  const d = i.sort((u, c) => u.time - c.time).slice(-50);
  let r = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  for (; r.length > Cr && d.length; )
    d.shift(), r = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  return r;
}
function Sr(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || zt(t)) return null;
  const s = (r) => r == null || r === "" ? void 0 : Number(r), n = s(t.age), i = s(t.height), d = s(t.weight);
  return {
    sex: t.sex || "",
    ...n !== void 0 ? { age: n } : {},
    ...i !== void 0 ? { height: i } : {},
    ...d !== void 0 ? { weight: d } : {},
    activity: t.activity,
    ...s(t.ageMonths) !== void 0 ? { ageMonths: s(t.ageMonths) } : {},
    ...t.physiologicalStage ? { physiologicalStage: t.physiologicalStage } : {}
  };
}
const Ir = 3, Er = 24e3, Ss = 6e4, xr = 8e5, Ur = 6, jr = ".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt,.md,.csv,.json,.log";
function la(t) {
  const s = String(t.name || "").split(".").pop().toLowerCase(), n = ["jpg", "jpeg", "png", "webp"].includes(s) ? "image" : ["pdf", "docx", "txt", "md", "csv", "json", "log"].includes(s) ? "document" : null;
  if (!n) throw new Error("支持 JPG、PNG、WebP、PDF、DOCX、TXT、MD、CSV 和 JSON 文件。");
  if (!t.size) throw new Error("这个文件是空的，请重新选择。");
  if (t.size > (n === "image" ? 8 : 10) * 1024 * 1024)
    throw new Error(n === "image" ? "单张照片不能超过 8 MB。" : "单个文件不能超过 10 MB。");
  return n;
}
function Dr(t) {
  const s = String(t).replace(/\u0000/g, "").trim();
  if (!s) throw new Error("没有读取到文字。扫描版 PDF 请改为上传页面截图。");
  if (s.length > Er) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
  return s;
}
let Rt;
function Rr() {
  return Rt || (Rt = new Promise((t, s) => {
    if (!globalThis.indexedDB) {
      s(new Error("浏览器无法保存聊天附件，请检查隐私设置。"));
      return;
    }
    const n = indexedDB.open(Ga("weiheng.chat-attachments.v1"), 1);
    n.onupgradeneeded = () => n.result.createObjectStore("attachments", { keyPath: "id" }), n.onsuccess = () => {
      const i = n.result;
      i.onversionchange = () => {
        i.close(), Rt = void 0;
      }, t(i);
    }, n.onerror = n.onblocked = () => s(new Error("无法打开聊天附件存储，请检查浏览器隐私设置。"));
  }).catch((t) => {
    throw Rt = void 0, t;
  })), Rt;
}
async function vn(t, s) {
  const n = await Rr();
  if (t === "readwrite" && yt()) throw new Error("正在重置本地数据，已停止保存附件。");
  return new Promise((i, d) => {
    const r = n.transaction("attachments", t), u = s(r.objectStore("attachments"));
    r.oncomplete = () => i(u.result), r.onerror = r.onabort = () => d(new Error("聊天附件保存失败，可能本地存储空间不足。"));
  });
}
const Nr = (t) => vn("readwrite", (s) => s.put(t));
async function Dn(t) {
  const s = await vn("readonly", (i) => i.get(t));
  if (s) return s;
  const n = await sl("chat-image", t);
  if (n)
    return await vn("readwrite", (i) => i.put(n)), n;
}
async function Xt(t) {
  const s = await vn("readwrite", (n) => n.delete(t));
  return await nl("chat-image", t), s;
}
function Tr(t) {
  return new Promise((s, n) => {
    const i = new FileReader();
    i.onload = () => s(String(i.result)), i.onerror = () => n(new Error("照片读取失败，请重新选择。")), i.readAsDataURL(t);
  });
}
async function Pr(t) {
  const s = await createImageBitmap(t).catch(() => {
    throw new Error("照片无法读取，请换用 JPG、PNG 或 WebP。");
  });
  try {
    if (s.width * s.height > 4e7) throw new Error("照片分辨率过大，请缩小后上传。");
    const n = document.createElement("canvas"), i = Math.min(1, 1600 / Math.max(s.width, s.height));
    n.width = Math.max(1, Math.round(s.width * i)), n.height = Math.max(1, Math.round(s.height * i));
    const d = n.getContext("2d");
    if (!d) throw new Error("浏览器暂不支持照片处理。");
    d.fillStyle = "#fff", d.fillRect(0, 0, n.width, n.height), d.drawImage(s, 0, 0, n.width, n.height);
    for (const r of [0.85, 0.68, 0.5]) {
      const u = await new Promise((m, v) => n.toBlob((h) => h ? m(h) : v(new Error("照片压缩失败。")), "image/jpeg", r)), c = await Tr(u);
      if (c.length <= xr) return c;
    }
    throw new Error("照片压缩后仍然过大，请裁剪后重试。");
  } finally {
    s.close();
  }
}
async function Mr(t) {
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
async function Or(t) {
  const { unzipSync: s, strFromU8: n } = await import("./browser-CJhYS1h6.js"), i = s(new Uint8Array(await t.arrayBuffer()), {
    filter: (r) => r.name === "word/document.xml" && r.originalSize <= 4 * 1024 * 1024
  });
  if (!i["word/document.xml"]) throw new Error("Word 文件无效或内容过大，请另存为 DOCX 或 TXT 后重试。");
  const d = new DOMParser().parseFromString(n(i["word/document.xml"]), "application/xml");
  if (d.querySelector("parsererror")) throw new Error("Word 文件内容无法读取。");
  return Array.from(d.getElementsByTagNameNS("*", "p")).map((r) => Array.from(r.getElementsByTagNameNS("*", "*")).map((u) => u.localName === "t" ? u.textContent || "" : u.localName === "tab" ? "	" : u.localName === "br" ? `
` : "").join("")).join(`
`);
}
async function zr(t, s) {
  const n = la(t), i = { id: s, kind: n, name: t.name.slice(0, 180), size: t.size, mimeType: t.type };
  if (n === "image") return { ...i, mimeType: "image/jpeg", dataUrl: await Pr(t) };
  const d = t.name.split(".").pop()?.toLowerCase();
  let r;
  try {
    if (d === "pdf") r = await Mr(t);
    else if (d === "docx") r = await Or(t);
    else {
      const u = new Uint8Array(await t.arrayBuffer());
      r = new TextDecoder().decode(u), r.includes("�") && (r = new TextDecoder("gb18030").decode(u));
    }
  } catch (u) {
    throw new Error(u instanceof Error && /[\u4e00-\u9fff]/.test(u.message) ? u.message : "文件无法读取，请确认文件完整，或另存为 TXT 后重试。");
  }
  return { ...i, text: Dr(r) };
}
const Fr = { class: "vb-simple-actions" }, Lr = { class: "vb-simple-date" }, Vr = ["max", "disabled"], Br = ["aria-expanded"], qr = { "aria-label": "对话选项" }, Gr = { class: "vb-simple-options-panel" }, Jr = {
  key: 0,
  class: "vb-simple-history"
}, Hr = ["value", "disabled"], Wr = ["value"], Kr = ["value"], Yr = { class: "vb-memory-toggle" }, Xr = ["disabled"], Qr = { class: "vb-chat-history-dialog-body" }, Zr = { class: "vb-simple-starters" }, eu = ["onClick"], tu = { class: "vb-simple-context" }, nu = {
  key: 0,
  class: "vb-simple-avatar",
  "aria-label": "维衡 AI"
}, su = { class: "vb-simple-message-body" }, au = {
  key: 0,
  class: "vb-chat-sent-attachments"
}, lu = ["aria-label", "onClick"], ou = ["src", "alt"], iu = {
  key: 1,
  class: "vb-simple-loading"
}, ru = {
  key: 2,
  class: "vb-simple-text"
}, uu = {
  class: "vb-simple-error",
  role: "alert"
}, du = ["disabled", "onClick"], cu = {
  key: 4,
  class: "vb-simple-text"
}, vu = {
  key: 7,
  class: "vb-chat-search-status",
  role: "status"
}, mu = {
  key: 8,
  class: "vb-chat-search-warning"
}, pu = {
  key: 9,
  class: "vb-chat-sources"
}, bu = ["href"], fu = {
  key: 10,
  class: "vb-chat-sources"
}, gu = ["href"], hu = { key: 0 }, yu = {
  key: 12,
  class: "vb-simple-message-meta"
}, ku = { class: "vb-simple-composer-inner" }, wu = ["accept"], $u = {
  key: 0,
  class: "vb-chat-draft-attachments",
  "aria-label": "待发送附件"
}, Cu = ["disabled", "aria-label", "onClick"], _u = ["src", "alt"], Au = {
  key: 0,
  role: "status"
}, Su = {
  key: 1,
  role: "alert"
}, Iu = { key: 2 }, Eu = ["aria-label", "onClick"], xu = { class: "vb-simple-editor-bottom" }, Uu = { class: "vb-chat-input-tools" }, ju = {
  class: "vb-chat-search-toggle",
  title: "开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。"
}, Du = { class: "vb-chat-send-actions" }, Ru = ["disabled"], Nu = ["aria-label", "aria-pressed", "disabled"], Tu = ["aria-label", "disabled"], Pu = ["role"], Mu = {
  key: 1,
  class: "vb-simple-notice",
  role: "alert"
}, Ou = ["role"], zu = { class: "vb-simple-footnote" }, Fu = {
  key: 0,
  class: "vb-simple-quick"
}, Lu = { class: "vb-simple-quick-panel" }, Vu = ["onClick"], Bu = { class: "vb-simple-privacy" }, qu = {
  key: 1,
  class: "vb-simple-status",
  role: "status"
}, Gu = { class: "vb-chat-footnote-end" }, Ju = { class: "vb-reset-actions" }, Hu = ["src", "alt"], Wu = {
  key: 1,
  class: "vb-chat-text-preview"
}, Ku = { class: "vb-data-note" }, Is = "weiheng.ai-diet-chat.v1", Yu = /* @__PURE__ */ pt({
  __name: "AiDietAssistantPage",
  props: {
    active: { type: Boolean, default: !0 },
    records: { default: () => [] },
    targets: { default: null },
    profile: { default: null },
    initialDate: { default: "" }
  },
  emits: ["propose-voice-record", "cancel-voice-record"],
  setup(t, { expose: s, emit: n }) {
    const i = t, d = n, r = [
      "分析今天已记录的营养摄入，并说明数据完整性。",
      "查看已记录食物的维生素和矿物质摄入情况，缺失数据请说明。",
      "解释我的营养参考值及其适用范围。",
      "根据饮食记录安排下一餐，先询问必要的就餐条件。"
    ];
    function u() {
      return typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    function c(U) {
      return Array.isArray(U) ? U.flatMap((A) => {
        if (!A || typeof A != "object") return [];
        const C = A;
        try {
          const Q = new URL(String(C.url || ""));
          return ["https:", "http:"].includes(Q.protocol) ? [{
            title: typeof C.title == "string" ? C.title.slice(0, 180) : "网页来源",
            url: Q.href,
            siteName: typeof C.siteName == "string" ? C.siteName.slice(0, 100) : void 0,
            date: typeof C.date == "string" ? C.date.slice(0, 40) : void 0
          }] : [];
        } catch {
          return [];
        }
      }).slice(0, 5) : [];
    }
    function m(U) {
      return Array.isArray(U) ? U.flatMap((A) => {
        if (!A || typeof A != "object") return [];
        const C = A;
        try {
          const Q = new URL(String(C.url || ""));
          return Q.protocol !== "https:" || typeof C.id != "string" || typeof C.title != "string" ? [] : [{
            id: C.id.slice(0, 80),
            title: C.title.slice(0, 180),
            sourceTitle: typeof C.sourceTitle == "string" ? C.sourceTitle.slice(0, 180) : void 0,
            version: typeof C.version == "string" ? C.version.slice(0, 100) : "",
            url: Q.href,
            summary: typeof C.summary == "string" ? C.summary.slice(0, 1200) : "",
            kind: typeof C.kind == "string" ? C.kind.slice(0, 40) : "本地整理摘要",
            matchedTerms: Array.isArray(C.matchedTerms) ? C.matchedTerms.filter((re) => typeof re == "string").slice(0, 8) : [],
            rank: typeof C.rank == "number" ? C.rank : void 0
          }];
        } catch {
          return [];
        }
      }).slice(0, 3) : [];
    }
    function v() {
      try {
        const U = JSON.parse(qe.getItem(Is) || "null");
        if (!U || typeof U != "object") return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1, deleted: {} };
        const A = U, C = Array.isArray(A.threads) ? A.threads.flatMap((ae) => {
          if (!ae || typeof ae != "object") return [];
          const ye = ae;
          return typeof ye.id != "string" || !Xe(ye.date) || !Array.isArray(ye.messages) ? [] : [{
            ...Ha(ye),
            id: ye.id,
            date: ye.date,
            createdAt: typeof ye.createdAt == "string" ? ye.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
            messages: ye.messages.filter((ue) => !!(ue && typeof ue == "object" && ["user", "assistant"].includes(ue.role) && typeof ue.content == "string")).map((ue) => ({
              ...ue,
              status: ue.status === "sending" ? "failed" : ue.status,
              error: ue.status === "sending" ? "页面刷新时请求中断。点击重试可继续这条问题。" : ue.error,
              webSearch: typeof ue.webSearch == "boolean" ? ue.webSearch : void 0,
              webSearchStatus: typeof ue.webSearchStatus == "string" ? ue.webSearchStatus.slice(0, 80) : void 0,
              webSearchWarning: typeof ue.webSearchWarning == "string" ? ue.webSearchWarning.slice(0, 160) : void 0,
              webSources: c(ue.webSources),
              localSources: m(ue.localSources)
            }))
          }];
        }) : [], Q = A.activeByDate && typeof A.activeByDate == "object" ? Object.fromEntries(Object.entries(A.activeByDate).filter(([ae, ye]) => Xe(ae) && typeof ye == "string")) : {}, re = A.deleted && typeof A.deleted == "object" ? Object.fromEntries(Object.entries(A.deleted).filter(([ae, ye]) => ae.length <= 120 && Number.isFinite(ye) && Number(ye) > 0)) : {};
        return { deleted: re, threads: C.filter((ae) => !re[ae.id]).slice(-60), activeByDate: Q, memoryEnabled: A.memoryEnabled !== !1, webSearchEnabled: A.webSearchEnabled === !0 };
      } catch {
        return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1, deleted: {} };
      }
    }
    const h = v(), w = x(h.threads), f = x(h.deleted), p = x(Cs(h, h.activeByDate)), k = /* @__PURE__ */ new Set(), g = x(h.memoryEnabled), _ = x(h.webSearchEnabled), y = x(xe());
    me(() => i.initialDate, (U) => {
      U && Xe(U) && U <= xe() && (y.value = U);
    });
    const j = x(""), L = x(null);
    function D() {
      const U = L.value;
      U && (U.style.height = "auto", U.style.height = Math.min(U.scrollHeight, 120) + "px");
    }
    me(j, () => {
      Oe(D);
    }, { flush: "post" }), Me(() => {
      D(), window.addEventListener("resize", D);
    }), Pe(() => window.removeEventListener("resize", D));
    const E = x(null), P = x([]), O = x({}), z = x(null), pe = Z(() => P.value.some((U) => U.status === "ready"));
    let we = 0;
    const fe = x(""), K = x(""), Ie = x(!1), ce = x(!1), _e = x(!1);
    Me(() => {
      _e.value = !0;
    });
    const Ee = x({}), Ue = x(null);
    function le() {
      if (!ce.value || !H.value || !T.value || !I.value) return;
      const U = H.value.getBoundingClientRect(), A = T.value.getBoundingClientRect(), C = I.value.getBoundingClientRect();
      Ee.value = { "--vb-history-left": Math.round(U.left + 12) + "px", "--vb-history-top": Math.round(A.bottom + 12) + "px", "--vb-history-bottom": Math.max(12, Math.round(innerHeight - C.top + 12)) + "px" };
    }
    function q() {
      Ue.value && (Ue.value.open = !1), ce.value = !ce.value;
    }
    me(ce, (U) => {
      U && Oe(le);
    }), Me(() => window.addEventListener("resize", le)), Pe(() => window.removeEventListener("resize", le)), me(() => i.active, (U) => {
      U || (ce.value = !1);
    });
    function G(U) {
      it(U), ce.value = !1;
    }
    const H = x(null), T = x(null), I = x(null), N = x(null), te = x(null), ee = Z(() => w.value.some((U) => U.messages.some((A) => A.status === "sending"))), be = Z(() => i.records.find((U) => U.date === y.value)), Se = Z(() => be.value?.entries || []), W = Z(() => ({
      energy: typeof i.targets?.tdee == "number" ? i.targets.tdee : null,
      protein: i.targets?.macros?.find((U) => U.id === "protein")?.grams ?? null,
      carbs: i.targets?.macros?.find((U) => U.id === "carbs")?.grams ?? null,
      fat: i.targets?.macros?.find((U) => U.id === "fat")?.grams ?? null
    })), R = Z(() => w.value.find((U) => U.id === p.value[y.value])), S = Z(() => R.value?.messages || []), { showJump: se, onScroll: ie, onContentLoad: Ae, jumpToLatest: De } = kr({ viewport: N, content: te, active: Z(() => i.active), thread: Z(() => R.value?.id), messages: S });
    wr({ root: H, header: T, composer: I, onResize: Ae });
    const he = Z(() => w.value.filter((U) => U.messages.length).sort((U, A) => A.createdAt.localeCompare(U.createdAt)));
    function it(U) {
      if (!i.active || ee.value) return;
      const A = w.value.find((C) => C.id === U);
      A && (y.value = A.date, p.value[A.date] = A.id);
    }
    function yn(U) {
      it(U.target.value);
    }
    const Et = Z(() => Ui(w.value));
    async function Lt(U) {
      if (!i.active || ee.value) return;
      const A = w.value.find((C) => C.id === U.id);
      if (A) {
        if (U.action === "rename") {
          const C = U.title?.trim().slice(0, 80);
          if (!C) return;
          A.title = C, A.titleUpdatedAt = Date.now();
        } else if (U.action === "pin")
          A.pinned = !A.pinned, A.pinUpdatedAt = Date.now();
        else if (U.action === "copy") {
          try {
            await navigator.clipboard.writeText(Wa(A)), K.value = "对话文字已复制。";
          } catch {
            K.value = "暂时无法访问剪贴板，可在回复下方使用导出。";
          }
          return;
        } else if (U.action === "delete") {
          f.value[A.id] = Date.now(), w.value = w.value.filter((Q) => Q.id !== A.id);
          const C = new Set(w.value.flatMap((Q) => Q.messages.flatMap((re) => re.attachments || [])).map((Q) => Q.id));
          _t(A.messages.map((Q) => ({ ...Q, attachments: Q.attachments?.filter((re) => !C.has(re.id)) })));
          for (const [Q, re] of Object.entries(p.value)) re === A.id && delete p.value[Q];
          k.delete(A.id), nt(y.value), K.value = "这段对话已删除。";
        } else return;
        ne();
      }
    }
    s({ openRecentThread: it, manageRecentThread: Lt });
    function $t(U) {
      const A = S.value, C = A.findIndex((Q) => Q.id === U);
      return A.slice(0, C).reverse().find((Q) => Q.role === "user")?.content || "";
    }
    function Qe(U) {
      const { id: A, kind: C, name: Q, size: re, mimeType: ae } = U;
      return { id: A, kind: C, name: Q, size: re, mimeType: ae };
    }
    function Vt(U) {
      return U >= 1024 * 1024 ? `${(U / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(U / 1024))} KB`;
    }
    async function Ct(U) {
      const A = we;
      K.value = "";
      for (const C of U) {
        if (A !== we) break;
        if (P.value.length >= Ir) {
          K.value = "每条消息最多添加 3 个附件。";
          break;
        }
        let Q;
        try {
          Q = la(C);
        } catch (ae) {
          K.value = ae instanceof Error ? ae.message : "这个文件暂不支持。";
          continue;
        }
        const re = u();
        P.value.push({ id: re, kind: Q, name: C.name.slice(0, 180), size: C.size, mimeType: C.type, status: "reading" });
        try {
          const ae = await zr(C, re);
          if (!P.value.some((Te) => Te.id === re)) continue;
          if (P.value.reduce((Te, Fe) => Te + (Fe.value?.text?.length || 0), ae.text?.length || 0) > Ss) throw new Error("本条消息的附件文字总量不能超过 60,000 字。");
          await Nr(ae);
          const ue = P.value.find((Te) => Te.id === re);
          if (!ue) {
            await Xt(re);
            continue;
          }
          O.value[re] = ae, ue.value = ae, ue.status = "ready";
        } catch (ae) {
          const ye = P.value.find((ue) => ue.id === re);
          ye && (ye.status = "failed", ye.error = ae instanceof Error ? ae.message : "附件读取失败，请重新选择。");
        }
      }
    }
    function kn(U) {
      const A = U.target, C = Array.from(A.files || []);
      A.value = "", Ct(C);
    }
    function wn(U) {
      const A = Array.from(U.clipboardData?.files || []).filter((C) => C.type.startsWith("image/"));
      A.length && (U.preventDefault(), Ct(A));
    }
    function $n(U) {
      U.dataTransfer?.types.includes("Files") && U.preventDefault();
    }
    function Bt(U) {
      const A = Array.from(U.dataTransfer?.files || []);
      A.length && (U.preventDefault(), Ct(A));
    }
    function xt(U) {
      P.value = P.value.filter((A) => A.id !== U), delete O.value[U], Xt(U).catch(() => {
        K.value = "本地附件未能移除，请检查存储设置。";
      });
    }
    function qt() {
      const U = P.value.flatMap((C) => C.status === "ready" && C.value ? [C.value] : []), A = new Set(U.map((C) => C.id));
      return P.value = P.value.filter((C) => !A.has(C.id)), U;
    }
    async function Gt(U) {
      try {
        const A = O.value[U.id] || await Dn(U.id);
        if (!A) throw new Error("附件已不在本地存储中，请重新添加。");
        z.value = A;
      } catch (A) {
        K.value = A instanceof Error ? A.message : "无法预览附件。";
      }
    }
    const Jt = x(0), Ht = () => {
      Jt.value++;
    };
    window.addEventListener("weiheng-media-synced", Ht), Pe(() => window.removeEventListener("weiheng-media-synced", Ht)), me(() => [S.value.flatMap((U) => U.attachments || []).map((U) => U.id).join(","), Jt.value], async () => {
      for (const U of S.value.flatMap((A) => A.attachments || []))
        if (!O.value[U.id])
          try {
            const A = await Dn(U.id);
            A && (O.value[U.id] = A);
          } catch {
          }
    }, { immediate: !0 });
    function Ut(U) {
      const A = { id: u(), date: U, createdAt: (/* @__PURE__ */ new Date()).toISOString(), messages: [] };
      if (w.value.push(A), w.value.length > 60) {
        const C = w.value.splice(0, w.value.length - 60);
        _t(C.flatMap((Q) => Q.messages));
      }
      return p.value[U] = A.id, A;
    }
    function _t(U) {
      for (const A of U.flatMap((C) => C.attachments || []))
        delete O.value[A.id], Xt(A.id).catch(() => {
          fe.value = "部分旧附件未能清理，请检查浏览器存储设置。";
        });
    }
    function nt(U) {
      const A = p.value[U];
      if (A && w.value.some((Q) => Q.id === A)) return;
      const C = w.value.filter((Q) => Q.date === U).sort((Q, re) => re.createdAt.localeCompare(Q.createdAt))[0];
      C ? p.value[U] = C.id : Ut(U);
    }
    nt(y.value), me(y, (U) => {
      if (!Xe(U) || U > xe()) {
        y.value = xe();
        return;
      }
      nt(U), K.value = "";
    });
    let At = !1, bt = !1;
    function X() {
      if (ee.value) {
        bt = !0;
        return;
      }
      bt = !1, At = !0;
      const U = v();
      w.value = U.threads, f.value = U.deleted, p.value = Cs(U, p.value, [...k]), g.value = U.memoryEnabled, _.value = U.webSearchEnabled, nt(y.value), Oe(() => {
        At = !1;
      });
    }
    window.addEventListener("weiheng-chat-synced", X), Pe(() => window.removeEventListener("weiheng-chat-synced", X));
    let V;
    function ne() {
      if (V && clearTimeout(V), V = void 0, !yt())
        try {
          qe.setItem(Is, JSON.stringify({ deleted: f.value, threads: w.value, activeByDate: p.value, memoryEnabled: g.value, webSearchEnabled: _.value })), fe.value = "";
        } catch {
          fe.value = "浏览器未能保存对话记录；请检查本地存储空间或隐私设置。";
        }
    }
    function Ze() {
      At || (V && clearTimeout(V), V = setTimeout(ne, 160));
    }
    me([w, f, p, g, _], Ze, { deep: !0 });
    function St() {
      ne();
    }
    typeof window < "u" && (window.addEventListener("pagehide", St), window.addEventListener("weiheng-chat-flush", St)), Pe(() => {
      ne(), typeof window < "u" && (window.removeEventListener("pagehide", St), window.removeEventListener("weiheng-chat-flush", St));
    });
    let st;
    function ma() {
      const U = st;
      U && (st = void 0, U.controller.abort(), U.assistantMessage.status === "sending" && (U.assistantMessage.status = "failed", U.assistantMessage.error = "这条回复已被新消息打断。你可以继续聊天，也可以重试这条问题。"), ne());
    }
    function pa(U) {
      const A = new Date(U);
      return Number.isNaN(A.getTime()) ? "新对话" : A.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    }
    function ba(U) {
      const A = new Date(U);
      return Number.isNaN(A.getTime()) ? "" : A.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    }
    function fa() {
      return Se.value.map((U) => ({
        foodId: U.foodId,
        name: U.name,
        grams: U.grams,
        meal: U.meal,
        referenceConfirmed: U.referenceConfirmed,
        source: U.source,
        nutritionSnapshot: U.nutritionSnapshot
      }));
    }
    async function ga(U, A) {
      const C = U.slice(0, A).filter((ue) => ue.status === "complete"), Q = [];
      for (const { role: ue, content: Te, attachments: Fe } of C) {
        const at = { role: ue, content: Te.slice(0, 1200), attachments: Fe };
        ue === "user" ? Q.at(-1)?.role === "user" ? Q[Q.length - 1] = at : Q.push(at) : Q.at(-1)?.role === "user" && Q.push(at);
      }
      for (; Q[0]?.role !== "user"; ) Q.shift();
      const re = Q.slice(-11);
      for (; re.reduce((ue, Te) => ue + Te.content.length, 0) > 9e3; ) re.splice(0, 2);
      let ae = 0, ye = 0;
      for (let ue = re.length - 1; ue >= 0; ue--) {
        const Te = re[ue], Fe = [];
        let at = !1;
        for (const Kt of Te.attachments || []) {
          const ut = O.value[Kt.id] || await Dn(Kt.id);
          if (!ut) {
            if (ue === re.length - 1) throw new Error("找不到这条问题的本地附件，请重新添加后发送。");
            at = !0;
            continue;
          }
          if (ae + (ut.text?.length || 0) > Ss || ut.kind === "image" && ye >= Ur) {
            at = !0;
            continue;
          }
          ae += ut.text?.length || 0, ut.kind === "image" && ye++, Fe.push(ut);
        }
        Te.attachments = Fe.length ? Fe : void 0, at && (Te.content = Te.content.slice(0, 1100) + `
（这条较早消息的附件未带入本次请求，请勿推测其内容。）`);
      }
      return re;
    }
    async function is(U, A, C = []) {
      if (He("chat")) return !1;
      const Q = U.trim() || (C.length ? "请帮我分析这些附件。" : "");
      if (!Q || Q.length > 1200) return !1;
      ma(), nt(y.value);
      const re = R.value;
      if (!re) return !1;
      let ae, ye, ue = _.value;
      if (A) {
        ye = re.messages.findIndex((et) => et.id === A && et.role === "assistant");
        const Ye = re.messages[ye - 1];
        if (ye < 1 || Ye?.role !== "user")
          return K.value = "找不到这条问题对应的对话，请开始新对话后重试。", !1;
        ue = Ye.webSearch !== !1, ae = re.messages[ye], ae.status = "sending", ae.error = void 0, ae.content = "", ae.webSearchWarning = void 0, ae.webSources = void 0, ae.localSources = void 0, ae.webSearchStatus = ue ? "正在联网搜索…" : "正在回复…";
      } else {
        for (const Ye of C)
          Ye.kind === "image" && al("chat-image", Ye).catch(() => {
          });
        re.messages.push({ id: u(), role: "user", content: Q, attachments: C.length ? C.map(Qe) : void 0, webSearch: ue, status: "complete", createdAt: (/* @__PURE__ */ new Date()).toISOString() }), ae = $r(re.messages, u(), (/* @__PURE__ */ new Date()).toISOString()), ae.webSearchStatus = ue ? "正在联网搜索…" : "正在回复…", re.messages.length > 120 && _t(re.messages.splice(0, re.messages.length - 120)), ye = re.messages.length - 1;
      }
      De(), ne(), K.value = "";
      const Te = new AbortController(), Fe = { controller: Te, assistantMessage: ae };
      st = Fe;
      const at = y.value, Kt = fa(), ut = W.value, Aa = Sr(i.profile), Sa = Ar(w.value, re.id, g.value);
      try {
        const Ye = await ga(re.messages, ye);
        if (st !== Fe) return !1;
        if (Ye.at(-1)?.role !== "user") throw new Error("对话状态不完整，请点击重试或开始新对话。");
        const et = await Qs("chat", {
          date: at,
          messages: Ye,
          entries: Kt,
          targets: ut,
          profile: Aa,
          memory: Sa,
          webSearch: ue
        }, (Ve) => {
          st === Fe && (Ve.type === "status" ? ae.webSearchStatus = Ve.message : Ve.type === "delta" ? ae.content += Ve.text : Ve.type === "done" && (typeof Ve.content == "string" && (ae.content = Ve.content), ae.model = Ve.model, ae.context = Ve.contextSummary, ae.createdAt = Ve.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ae.webSources = c(Ve.webSources), ae.localSources = m(Ve.localSources), ae.webSearchWarning = Ve.webSearchWarning, ae.webSearchStatus = ""));
        }, Te.signal);
        if (st !== Fe) return !1;
        if (!ae.content.trim() || typeof et.model != "string")
          throw new Error("AI 返回的数据格式不正确，请重试。");
        return ae.model = et.model, ae.context = et.contextSummary, ae.createdAt = et.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), ae.webSources = c(et.webSources), ae.localSources = m(et.localSources), ae.webSearchWarning = et.webSearchWarning, ae.webSearchStatus = "", ae.status = "complete", ne(), Ya(), !0;
      } catch (Ye) {
        return st !== Fe || (ae.status = "failed", ae.error = Ye instanceof Error ? Ye.message : "AI 暂时无法回复，请重试。", ae.webSearchStatus = "", ne()), !1;
      } finally {
        st === Fe && (st = void 0), bt && !ee.value && X();
      }
    }
    const Wt = x(""), rs = x(""), us = x("");
    function ha() {
      !i.active || Je.value || !j.value.trim() || (rs.value = "", us.value = j.value, Wt.value = j.value, d("propose-voice-record", { transcript: j.value, date: y.value, actor: ke(), onSaved: ya, onClose: () => {
        Wt.value = "";
      } }));
    }
    function ya() {
      j.value === us.value && (j.value = rs.value), Wt.value = "", Ke.value.message = "语音食物已保存，可在饮食记录中查看。", K.value = "已确认写入饮食日记。";
    }
    const Ke = x({ phase: "idle", interim: "", message: "", error: !1 }), Je = Z(() => Ke.value.phase !== "idle"), rt = lr({ host: window, onState: (U) => {
      Ke.value = U;
    }, onTranscript: (U) => {
      if (!i.active) return;
      const A = or(j.value, U);
      j.value = A.text, A.truncated && (rt.cancel(), K.value = "输入已达到 1200 字上限，请编辑后发送。");
    } });
    function ka() {
      i.active && fetch("/api/speech/status", { credentials: "same-origin" }).catch(() => {
      });
    }
    me(() => i.active, ka, { immediate: !0 });
    function wa() {
      Je.value ? rt.stop() : (ks(), rt.start());
    }
    function ds() {
      document.hidden && rt.cancel();
    }
    me([() => i.active, () => R.value?.id, y, ke], () => {
      rt.cancel(), Wt.value = "", d("cancel-voice-record"), ks();
    }), Me(() => {
      document.addEventListener("visibilitychange", ds), window.addEventListener("pagehide", rt.cancel);
    }), Pe(() => {
      rt.dispose(), document.removeEventListener("visibilitychange", ds), window.removeEventListener("pagehide", rt.cancel);
    });
    function cs() {
      if (Je.value || He("chat")) return;
      const U = j.value.trim();
      if (!U && !pe.value || U.length > 1200) return;
      const A = qt();
      j.value = "", is(U, void 0, A);
    }
    function vs(U) {
      j.value = U, Oe(() => document.getElementById("vb-diet-chat-input")?.focus());
    }
    function $a(U) {
      U.key === "Enter" && !U.shiftKey && !U.isComposing && (U.preventDefault(), cs());
    }
    function ms(U) {
      const A = S.value.findIndex((Q) => Q.id === U), C = S.value[A - 1];
      A > 0 && C?.role === "user" && is(C.content, U);
    }
    function Ca() {
      we++, k.add(Ut(y.value).id);
      for (const U of P.value) xt(U.id);
      K.value = "";
    }
    function _a() {
      Ie.value = !1;
      const U = w.value.flatMap((A) => A.messages.flatMap((C) => C.attachments || []));
      for (const A of U)
        delete O.value[A.id], Xt(A.id).catch(() => {
          fe.value = "部分本地附件未能清除，请检查浏览器存储设置。";
        });
      Ka(), w.value = [], p.value = {}, fe.value = "", nt(y.value), K.value = "当前空间的聊天记录已清除。";
    }
    return (U, A) => (a(), l("section", {
      ref_key: "chatRoot",
      ref: H,
      class: "vb-chat-page vb-simple-chat",
      "aria-label": "维衡 AI 助手对话"
    }, [
      e("header", {
        ref_key: "chatHeader",
        ref: T,
        class: "vb-simple-header"
      }, [
        A[21] || (A[21] = e("div", { class: "vb-simple-title" }, [
          e("h1", null, "维衡 AI 助手"),
          e("p", null, "聊聊想法；开启记忆后，也能延续之前的对话。")
        ], -1)),
        e("div", Fr, [
          e("label", Lr, [
            F(J, {
              name: "calendar",
              size: 16
            }),
            A[15] || (A[15] = e("span", { class: "vb-sr-only" }, "选择饮食日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": A[0] || (A[0] = (C) => y.value = C),
              type: "date",
              max: b(xe)(),
              disabled: ee.value,
              "aria-label": "选择饮食日期"
            }, null, 8, Vr), [
              [ge, y.value]
            ])
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-new",
            onClick: Ca
          }, [
            F(J, {
              name: "plus",
              size: 16
            }),
            A[16] || (A[16] = M("新对话", -1))
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-history-button",
            "aria-label": "历史对话",
            "aria-haspopup": "dialog",
            "aria-expanded": ce.value,
            title: "历史对话",
            onClick: q
          }, [
            F(J, {
              name: "list",
              size: 18
            })
          ], 8, Br),
          e("details", {
            ref_key: "chatOptions",
            ref: Ue,
            class: "vb-simple-options",
            onKeydown: A[3] || (A[3] = on(ze((C) => Ue.value?.removeAttribute("open"), ["prevent"]), ["esc"]))
          }, [
            e("summary", qr, [
              A[17] || (A[17] = M("更多", -1)),
              F(J, {
                name: "chevron",
                size: 14
              })
            ]),
            e("div", Gr, [
              he.value.length ? (a(), l("label", Jr, [
                A[18] || (A[18] = M(" 历史对话 ", -1)),
                e("select", {
                  value: R.value?.id,
                  disabled: ee.value,
                  "aria-label": "切换历史对话",
                  onChange: yn
                }, [
                  S.value.length ? $("", !0) : (a(), l("option", {
                    key: 0,
                    value: R.value?.id
                  }, "当前新对话", 8, Wr)),
                  (a(!0), l(B, null, Y(he.value, (C) => (a(), l("option", {
                    key: C.id,
                    value: C.id
                  }, o(C.date) + " · " + o(pa(C.createdAt)) + " · " + o(C.messages.length) + " 条消息", 9, Kr))), 128))
                ], 40, Hr)
              ])) : $("", !0),
              e("label", Yr, [
                oe(e("input", {
                  "onUpdate:modelValue": A[1] || (A[1] = (C) => g.value = C),
                  type: "checkbox"
                }, null, 512), [
                  [ht, g.value]
                ]),
                A[19] || (A[19] = e("span", null, [
                  e("strong", null, "跨对话记忆"),
                  e("small", null, "开启后，新对话会参考近期完整文字交流（不含附件），并随提问发送给 AI。")
                ], -1))
              ]),
              A[20] || (A[20] = e("p", null, "游客对话保存在当前浏览器，登录后文字对话按账号同步。测试账号为多人共用，其他使用者也能看到该账号的聊天；个人聊天请使用自己的账号。", -1)),
              e("button", {
                type: "button",
                disabled: ee.value,
                onClick: A[2] || (A[2] = (C) => Ie.value = !0)
              }, "清除本地记录", 8, Xr)
            ])
          ], 544)
        ])
      ], 512),
      _e.value ? (a(), de(Ps, {
        key: 0,
        to: ".vb-app"
      }, [
        F(Ia, { name: "vb-history-reveal" }, {
          default: Be(() => [
            t.active && ce.value ? (a(), de(We, {
              key: 0,
              title: "历史对话",
              class: "vb-chat-history-modal",
              style: bn(Ee.value),
              onClose: A[4] || (A[4] = (C) => ce.value = !1)
            }, {
              default: Be(() => [
                e("div", Qr, [
                  F(Ji, {
                    items: Et.value,
                    "active-id": R.value?.id,
                    busy: ee.value,
                    onSelect: G,
                    onAction: Lt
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
        ref: N,
        class: $e(["vb-simple-scroll", { "is-empty": !S.value.length }]),
        onScrollPassive: A[5] || (A[5] = //@ts-ignore
        (...C) => b(ie) && b(ie)(...C)),
        onLoadCapture: A[6] || (A[6] = //@ts-ignore
        (...C) => b(Ae) && b(Ae)(...C)),
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text"
      }, [
        S.value.length ? (a(), l("div", {
          key: 1,
          ref_key: "conversationContent",
          ref: te,
          class: "vb-simple-thread"
        }, [
          (a(!0), l(B, null, Y(S.value, (C) => (a(), l("article", {
            key: C.id,
            class: $e(["vb-simple-message", [`is-${C.role}`, `is-${C.status}`]])
          }, [
            C.role === "assistant" ? (a(), l("span", nu, [
              F(J, {
                name: "sparkles",
                size: 18
              })
            ])) : $("", !0),
            e("div", su, [
              C.attachments?.length ? (a(), l("div", au, [
                (a(!0), l(B, null, Y(C.attachments, (Q) => (a(), l("button", {
                  key: Q.id,
                  type: "button",
                  class: "vb-chat-file",
                  "aria-label": "查看附件：" + Q.name,
                  onClick: (re) => Gt(Q)
                }, [
                  Q.kind === "image" && O.value[Q.id]?.dataUrl ? (a(), l("img", {
                    key: 0,
                    src: O.value[Q.id].dataUrl,
                    alt: Q.name
                  }, null, 8, ou)) : (a(), de(J, {
                    key: 1,
                    name: Q.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, o(Q.name), 1),
                    e("small", null, o(Q.kind === "image" ? "照片" : "文件文字") + " · " + o(Vt(Q.size)), 1)
                  ])
                ], 8, lu))), 128))
              ])) : $("", !0),
              C.status === "sending" && !C.content ? (a(), l("div", iu, [
                A[24] || (A[24] = e("span", { class: "vb-loading-ring" }, null, -1)),
                e("span", null, o(C.webSearchStatus || "正在回复…"), 1)
              ])) : C.status === "sending" ? (a(), l("div", ru, [
                F(b(ln), {
                  content: C.content
                }, null, 8, ["content"]),
                A[25] || (A[25] = e("span", {
                  class: "vb-chat-stream-cursor",
                  "aria-label": "正在生成"
                }, "▍", -1))
              ])) : C.status === "failed" ? (a(), l(B, { key: 3 }, [
                C.content ? (a(), de(b(ln), {
                  key: 0,
                  class: "vb-simple-text",
                  content: C.content
                }, null, 8, ["content"])) : $("", !0),
                e("p", uu, o(C.error || "AI 回复失败。"), 1),
                e("button", {
                  class: "vb-text-button vb-simple-retry",
                  type: "button",
                  disabled: b(He)("chat"),
                  onClick: (Q) => ms(C.id)
                }, [
                  F(J, {
                    name: "activity",
                    size: 14
                  }),
                  A[26] || (A[26] = M("重试这条问题", -1))
                ], 8, du)
              ], 64)) : C.role !== "assistant" ? (a(), l("p", cu, o(C.content), 1)) : b(Ln)($t(C.id)) ? $("", !0) : (a(), de(b(ln), {
                key: 5,
                class: "vb-simple-text",
                content: C.content
              }, null, 8, ["content"])),
              C.role === "assistant" && C.status === "complete" && C.content.trim() && b(Ln)($t(C.id)) ? (a(), de(hr, {
                key: 6,
                content: C.content,
                question: $t(C.id),
                auto: S.value.at(-1)?.id === C.id,
                onRetry: (Q) => ms(C.id)
              }, null, 8, ["content", "question", "auto", "onRetry"])) : $("", !0),
              C.status === "sending" && C.content && C.webSearchStatus ? (a(), l("small", vu, o(C.webSearchStatus), 1)) : $("", !0),
              C.role === "assistant" && C.status === "complete" && C.webSearchWarning ? (a(), l("p", mu, o(C.webSearchWarning), 1)) : $("", !0),
              C.role === "assistant" && C.status === "complete" && C.localSources?.length ? (a(), l("details", pu, [
                e("summary", null, "本地参考依据 · " + o(C.localSources.length), 1),
                e("ol", null, [
                  (a(!0), l(B, null, Y(C.localSources, (Q, re) => (a(), l("li", {
                    key: Q.id
                  }, [
                    e("a", {
                      href: Q.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + o(re + 1) + "]", 1),
                      M(" " + o(Q.sourceTitle || Q.title), 1)
                    ], 8, bu),
                    e("small", null, o(Q.version) + " · " + o(Q.kind) + " · " + o(Q.title) + "：" + o(Q.summary), 1)
                  ]))), 128))
                ])
              ])) : $("", !0),
              C.role === "assistant" && C.status === "complete" && C.webSources?.length ? (a(), l("details", fu, [
                e("summary", null, "联网来源 · " + o(C.webSources.length), 1),
                e("ol", null, [
                  (a(!0), l(B, null, Y(C.webSources, (Q, re) => (a(), l("li", {
                    key: Q.url
                  }, [
                    e("a", {
                      href: Q.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + o(re + 1) + "]", 1),
                      M(" " + o(Q.title), 1)
                    ], 8, gu),
                    Q.siteName || Q.date ? (a(), l("small", hu, o([Q.siteName, Q.date].filter(Boolean).join(" · ")), 1)) : $("", !0)
                  ]))), 128))
                ])
              ])) : $("", !0),
              C.role === "assistant" && C.status === "complete" && C.content.trim() ? (a(), de(aa, {
                key: 11,
                text: C.content,
                active: t.active
              }, null, 8, ["text", "active"])) : $("", !0),
              C.status === "complete" ? (a(), l("small", yu, [
                M(o(ba(C.createdAt)), 1),
                C.role === "assistant" ? (a(), l(B, { key: 0 }, [
                  M(" · " + o(b(wt)(C.model)), 1)
                ], 64)) : $("", !0)
              ])) : $("", !0)
            ])
          ], 2))), 128))
        ], 512)) : (a(), l("div", {
          key: 0,
          ref_key: "conversationContent",
          ref: te,
          class: "vb-simple-welcome"
        }, [
          A[22] || (A[22] = e("h2", null, "今天想聊些什么？", -1)),
          A[23] || (A[23] = e("p", null, "从一个问题开始，或试试下面的提问。", -1)),
          e("div", Zr, [
            (a(), l(B, null, Y(r, (C) => e("button", {
              key: C,
              type: "button",
              onClick: (Q) => vs(C)
            }, [
              e("span", null, o(C), 1),
              F(J, {
                name: "arrow",
                size: 16
              })
            ], 8, eu)), 64))
          ]),
          e("small", tu, "饮食参考日期：" + o(y.value), 1)
        ], 512))
      ], 34),
      e("footer", {
        ref_key: "chatComposer",
        ref: I,
        class: "vb-simple-composer"
      }, [
        b(se) ? (a(), l("button", {
          key: 0,
          type: "button",
          class: "vb-chat-jump-bottom",
          "aria-label": "回到最新消息",
          title: "一键到底",
          onClick: A[7] || (A[7] = //@ts-ignore
          (...C) => b(De) && b(De)(...C))
        }, [
          F(J, {
            name: "arrow",
            size: 20
          })
        ])) : $("", !0),
        e("div", ku, [
          e("div", {
            class: "vb-simple-editor",
            onDragover: $n,
            onDrop: Bt
          }, [
            e("input", {
              ref_key: "fileInput",
              ref: E,
              class: "vb-chat-file-input",
              type: "file",
              multiple: "",
              accept: b(jr),
              "aria-label": "选择照片或文件",
              onChange: kn
            }, null, 40, wu),
            P.value.length ? (a(), l("div", $u, [
              (a(!0), l(B, null, Y(P.value, (C) => (a(), l("div", {
                key: C.id,
                class: $e(["vb-chat-file", { "is-failed": C.status === "failed" }])
              }, [
                e("button", {
                  type: "button",
                  class: "vb-chat-file-preview",
                  disabled: C.status !== "ready",
                  "aria-label": "预览附件：" + C.name,
                  onClick: (Q) => Gt(C)
                }, [
                  C.value?.dataUrl ? (a(), l("img", {
                    key: 0,
                    src: C.value.dataUrl,
                    alt: C.name
                  }, null, 8, _u)) : (a(), de(J, {
                    key: 1,
                    name: C.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, o(C.name), 1),
                    C.status === "reading" ? (a(), l("small", Au, "正在读取…")) : C.status === "failed" ? (a(), l("small", Su, o(C.error), 1)) : (a(), l("small", Iu, o(Vt(C.size)) + " · 待发送", 1))
                  ])
                ], 8, Cu),
                e("button", {
                  type: "button",
                  class: "vb-chat-file-remove",
                  "aria-label": "移除附件：" + C.name,
                  onClick: (Q) => xt(C.id)
                }, [
                  F(J, {
                    name: "close",
                    size: 13
                  })
                ], 8, Eu)
              ], 2))), 128))
            ])) : $("", !0),
            A[30] || (A[30] = e("label", {
              class: "vb-sr-only",
              for: "vb-diet-chat-input"
            }, "输入你想聊的内容", -1)),
            oe(e("textarea", {
              ref_key: "draftInput",
              ref: L,
              id: "vb-diet-chat-input",
              "onUpdate:modelValue": A[8] || (A[8] = (C) => j.value = C),
              rows: "1",
              maxlength: "1200",
              placeholder: "问一个问题，或添加照片、文件…",
              onKeydown: $a,
              onPaste: wn
            }, null, 544), [
              [ge, j.value]
            ]),
            e("div", xu, [
              e("div", Uu, [
                e("button", {
                  type: "button",
                  class: "vb-chat-attach-button",
                  "aria-label": "添加照片或文件",
                  title: "添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB",
                  onClick: A[9] || (A[9] = (C) => E.value?.click())
                }, [
                  F(J, {
                    name: "paperclip",
                    size: 18
                  }),
                  A[27] || (A[27] = e("span", null, "附件", -1))
                ]),
                e("label", ju, [
                  oe(e("input", {
                    "onUpdate:modelValue": A[10] || (A[10] = (C) => _.value = C),
                    type: "checkbox",
                    "aria-label": "联网搜索"
                  }, null, 512), [
                    [ht, _.value]
                  ]),
                  A[28] || (A[28] = e("span", null, "联网搜索", -1))
                ])
              ]),
              F(ss, {
                kind: "chat",
                class: "vb-chat-credit"
              }),
              e("div", Du, [
                j.value.trim() ? (a(), l("button", {
                  key: 0,
                  type: "button",
                  class: "vb-chat-voice-button vb-voice-record-open",
                  "aria-label": "识别食物",
                  disabled: Je.value,
                  title: "从输入框文字识别食物，核对后再写入日记",
                  onClick: ha
                }, [
                  F(J, {
                    name: "bowl",
                    size: 18
                  }),
                  A[29] || (A[29] = e("span", null, "识别食物", -1))
                ], 8, Ru)) : $("", !0),
                e("button", {
                  type: "button",
                  class: $e(["vb-chat-voice-button", { "is-listening": Je.value }]),
                  "aria-label": Je.value ? "停止语音输入" : "语音输入",
                  "aria-pressed": Je.value,
                  "aria-describedby": "vb-voice-help",
                  disabled: Ke.value.phase === "stopping" || !Je.value && j.value.length >= 1200,
                  title: "云端中英语音识别：支持英文和数字，停止录音后转写，核对并点击发送",
                  onClick: wa
                }, [
                  F(J, {
                    name: Je.value ? "stop" : "microphone",
                    size: 18
                  }, null, 8, ["name"]),
                  e("span", null, o(Je.value ? "停止" : "语音"), 1)
                ], 10, Nu),
                e("button", {
                  type: "button",
                  class: "vb-button vb-button-primary vb-simple-send",
                  "aria-label": ee.value ? "打断并发送" : "发送",
                  disabled: Je.value || b(He)("chat") || !j.value.trim() && !pe.value,
                  onClick: A[11] || (A[11] = (C) => cs())
                }, [
                  F(J, {
                    name: "arrow",
                    size: 16
                  }),
                  e("span", null, o(ee.value ? "打断并发送" : "发送"), 1)
                ], 8, Tu)
              ])
            ])
          ], 32),
          A[35] || (A[35] = e("p", {
            id: "vb-voice-help",
            class: "vb-sr-only"
          }, "停止后上传录音至本站服务器识别，不保存录音；文字核对后可点击“识别食物”，确认后才写入日记。", -1)),
          Ke.value.interim || Ke.value.message && (Ke.value.error || Je.value) ? (a(), l("p", {
            key: 0,
            class: $e(["vb-voice-status", { "is-error": Ke.value.error }]),
            role: Ke.value.error ? "alert" : "status",
            "aria-live": "polite"
          }, o(Ke.value.interim || Ke.value.message), 11, Pu)) : $("", !0),
          b(Ne) && b(Ja) === "error" ? (a(), l("p", Mu, "聊天同步暂时失败，本机记录已保留，将自动重试。")) : $("", !0),
          fe.value || K.value ? (a(), l("p", {
            key: 2,
            class: "vb-simple-notice",
            role: fe.value ? "alert" : "status"
          }, o(fe.value || K.value), 9, Ou)) : $("", !0),
          e("div", zu, [
            S.value.length ? (a(), l("details", Fu, [
              e("summary", null, [
                A[31] || (A[31] = M("快捷提问", -1)),
                F(J, {
                  name: "chevron",
                  size: 12
                })
              ]),
              e("div", Lu, [
                (a(), l(B, null, Y(r, (C) => e("button", {
                  key: C,
                  type: "button",
                  onClick: (Q) => vs(C)
                }, [
                  M(o(C), 1),
                  F(J, {
                    name: "arrow",
                    size: 14
                  })
                ], 8, Vu)), 64))
              ])
            ])) : $("", !0),
            e("details", Bu, [
              e("summary", null, [
                F(J, {
                  name: "lock",
                  size: 12
                }),
                A[32] || (A[32] = M("隐私与使用说明", -1))
              ]),
              A[33] || (A[33] = e("div", { class: "vb-simple-privacy-panel" }, [
                e("p", null, "语音在停止录音后上传至本站服务器识别，不保存录音。文字核对后可点击“识别食物”，确认后才写入日记。"),
                e("p", null, "附件支持 JPG、PNG、WebP、PDF、DOCX 和常见文本文件，每条消息最多 3 个。照片每张最多 8 MB，文件每个最多 10 MB、24,000 字；PDF 最多 40 页，仅提取可读文字，扫描件请改发截图。"),
                e("p", null, "发送前，附件只在当前浏览器读取。点击发送后，压缩照片、提取的文件文字和问题会发送给维衡 AI。登录后，已发送的聊天照片和文字对话按账号同步，聊天文件文字附件留在原浏览器。"),
                e("p", null, "点击发送时，会携带你当前浏览器中最新保存的身体档案（性别、年龄、身高、体重、活动水平），以及所选日期的食物名称、克数、餐次、程序计算的营养汇总与每日目标，供 维衡 AI 回答相关问题。修改档案后，下次提问会使用新数据；未填写的档案不会被猜测或补全。饮食记录中的照片、备注、健康标记和偏好备注不会自动发送。"),
                e("p", null, "开启“联网搜索”后，仅把本条问题文字（最多 128 字）发送给网页搜索接口；身体档案、饮食记录、附件和跨对话记忆不会发送给搜索接口。联网检索由 DeepSeek Search & Fetch 提供，可能产生搜索 API 费用。"),
                e("p", null, "跨对话记忆开启时，发送新问题会额外携带最多最近 50 轮完整的纯文字对话作为背景（不含附件）。为控制请求长度，每条记忆最多保留 220 字。可在“更多”中关闭；多人共用此浏览器时建议关闭。当前问题和最新身体档案优先于旧对话。"),
                e("p", null, "饮食相关回复仅供一般参考；引用营养数据时会区分程序计算值与未知项，不把缺失数据当作 0。")
              ], -1))
            ]),
            ee.value ? (a(), l("span", qu, "正在回复，发送新消息可打断")) : $("", !0),
            e("span", Gu, [
              A[34] || (A[34] = e("span", { class: "vb-chat-keyboard-hint" }, "Enter 发送 · Shift+Enter 换行", -1)),
              M(o(j.value.length ? `${j.value.length}/1200` : "AI 内容仅供参考"), 1)
            ])
          ])
        ])
      ], 512),
      Ie.value ? (a(), de(We, {
        key: 1,
        title: "确认清空 AI 对话？",
        onClose: A[13] || (A[13] = (C) => Ie.value = !1)
      }, {
        default: Be(() => [
          A[36] || (A[36] = e("p", null, "将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。", -1)),
          e("div", Ju, [
            e("button", {
              class: "vb-button vb-button-quiet",
              onClick: A[12] || (A[12] = (C) => Ie.value = !1)
            }, "取消"),
            e("button", {
              class: "vb-button vb-button-primary",
              onClick: _a
            }, "确认清空")
          ])
        ]),
        _: 1
      })) : $("", !0),
      z.value ? (a(), de(We, {
        key: 2,
        title: z.value.name,
        wide: "",
        onClose: A[14] || (A[14] = (C) => z.value = null)
      }, {
        default: Be(() => [
          z.value.kind === "image" ? (a(), l("img", {
            key: 0,
            class: "vb-chat-image-preview",
            src: z.value.dataUrl,
            alt: z.value.name
          }, null, 8, Hu)) : (a(), l("pre", Wu, o(z.value.text), 1)),
          e("p", Ku, o(z.value.kind === "image" ? "照片将压缩后发送。" : "这里只展示提取的文件文字。"), 1)
        ]),
        _: 1
      }, 8, ["title"])) : $("", !0)
    ], 512));
  }
}), Xu = /* @__PURE__ */ Ge(Yu, [["__scopeId", "data-v-bb355b91"]]), Qu = {
  key: 0,
  class: "vb-page-title"
}, Zu = {
  key: 1,
  class: "vb-date-tabs",
  "aria-label": "选择评估日期"
}, ed = ["aria-pressed", "onClick"], td = { class: "vb-glass vb-review-hero" }, nd = { class: "vb-icon-badge vb-large-badge" }, sd = { class: "vb-small-label" }, ad = { class: "vb-coverage-score" }, ld = { class: "vb-assessment-grid" }, od = { class: "vb-glass vb-coverage-card" }, id = { class: "vb-section-heading" }, rd = { class: "vb-coverage-list" }, ud = { class: "vb-food-category-icon" }, dd = { class: "vb-coverage-name" }, cd = { key: 0 }, vd = {
  class: "vb-coverage-track",
  "aria-hidden": "true"
}, md = { class: "vb-inline-note" }, pd = { class: "vb-glass vb-suggestion-card" }, bd = ["checked", "onChange"], fd = {
  key: 3,
  class: "vb-glass vb-empty-review"
}, gd = { class: "vb-empty-icon" }, hd = { class: "vb-glass vb-supplement-card" }, yd = { class: "vb-icon-badge" }, kd = {
  __name: "AssessmentPage",
  props: /* @__PURE__ */ ps({ records: Array, habits: Object, flags: Array, embedded: Boolean }, {
    date: { type: String },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ ps(["navigate", "toggle-habit"], ["update:date"]),
  setup(t) {
    const s = t, n = Ea(t, "date"), i = x(s.records[0]?.date || ""), d = Z({
      get: () => n.value ?? i.value,
      set: (p) => {
        n.value === void 0 ? i.value = p : n.value = p;
      }
    });
    me(() => s.records, (p) => {
      p.some((k) => k.date === i.value) || (i.value = p[0]?.date || "");
    });
    const r = Z(() => s.records.find((p) => p.date === d.value)), u = (p) => Number(r.value?.foods?.[p]) || 0, c = Z(() => _n.filter((p) => u(p.key) <= 0)), m = Z(() => _n.length - c.value.length), v = Z(() => Math.max(1, ...Pn.map((p) => u(p.key)))), h = {
      vegetables: ["下一餐，多一种蔬菜", "按季节与口味，换一种颜色或种类。"],
      fruit: ["给日常留一份水果", "方便的时候，选择一种完整水果。"],
      staples: ["把主食也记下来", "完整记录，才能更清楚地回顾一天。"],
      wholegrains: ["让主食多一点变化", "试着用全谷物或杂豆替换部分精制主食。"],
      dairy: ["补充适合自己的奶类选择", "可选择奶类，或核对强化配方的替代品。"],
      protein: ["正餐配一种蛋白质食物", "肉、蛋、奶或豆制品可以按偏好轮换。"],
      fish: ["在后续餐次换一种搭配", "条件允许时，将鱼或水产加入食物轮换。"]
    }, w = Z(() => (c.value.length ? c.value.slice(0, 3) : [{ key: "variety" }, { key: "record" }]).map((p) => ({ key: p.key, title: h[p.key]?.[0] || (p.key === "variety" ? "继续保持食物多样性" : "记下今天的新搭配"), detail: h[p.key]?.[1] || "按自己的作息与口味，维持可持续的小习惯。" }))), f = (p) => (s.habits[d.value] || []).includes(p);
    return (p, k) => (a(), l(B, null, [
      t.embedded ? $("", !0) : (a(), l("div", Qu, [
        k[4] || (k[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "从记录中，了解自己的日常"),
          e("h1", null, "AI 营养评估"),
          e("p", null, "看见食物搭配，找到下一餐可以尝试的小调整。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: k[0] || (k[0] = (g) => p.$emit("navigate", "diary"))
        }, [
          F(J, {
            name: "plus",
            size: 17
          }),
          k[3] || (k[3] = M("添加饮食记录", -1))
        ])
      ])),
      t.records.length > 1 ? (a(), l("div", Zu, [
        (a(!0), l(B, null, Y(t.records.slice(0, 7), (g) => (a(), l("button", {
          key: g.date,
          class: $e({ selected: d.value === g.date }),
          "aria-pressed": d.value === g.date,
          onClick: (_) => d.value = g.date
        }, o(g.date), 11, ed))), 128))
      ])) : $("", !0),
      r.value ? (a(), l(B, { key: 2 }, [
        e("section", td, [
          e("span", nd, [
            F(J, {
              name: "leaf",
              size: 25
            })
          ]),
          e("div", null, [
            e("span", sd, o(r.value.date) + " · 饮食回顾", 1),
            e("h2", null, o(c.value.length ? "这些类别，这次还没有记到" : "这次记录覆盖了多类食物"), 1),
            e("p", null, o(c.value.length ? c.value.map((g) => g.name).join("、") : "保持多样性，也继续留意食物的份量与搭配。"), 1)
          ]),
          e("div", ad, [
            e("strong", null, [
              M(o(m.value), 1),
              e("small", null, " / " + o(b(_n).length), 1)
            ]),
            k[5] || (k[5] = e("span", null, "主要类别已记录", -1))
          ])
        ]),
        e("div", ld, [
          e("section", od, [
            e("div", id, [
              k[6] || (k[6] = e("div", null, [
                e("h2", null, "食物类别覆盖"),
                e("p", null, "按这一日保存的食用克数汇总")
              ], -1)),
              F(J, { name: "chart" })
            ]),
            e("div", rd, [
              (a(!0), l(B, null, Y(b(Pn), (g) => (a(), l("div", {
                key: g.key,
                class: "vb-coverage-row"
              }, [
                e("span", ud, [
                  F(J, {
                    name: b(Bs)[g.key],
                    size: 17
                  }, null, 8, ["name"])
                ]),
                e("span", dd, [
                  M(o(g.name), 1),
                  g.key === "snacks" ? (a(), l("small", cd, "可选记录")) : $("", !0)
                ]),
                e("span", vd, [
                  e("i", {
                    style: bn({ width: u(g.key) / v.value * 100 + "%" })
                  }, null, 4)
                ]),
                e("span", {
                  class: $e(["vb-coverage-value", { "is-missing": !u(g.key) }])
                }, o(u(g.key) ? `${Math.round(u(g.key) * 10) / 10} g` : "未记录"), 3)
              ]))), 128))
            ]),
            e("p", md, [
              F(J, {
                name: "info",
                size: 15
              }),
              k[7] || (k[7] = M("未记录不等于没吃，也不能据此判断营养缺乏。", -1))
            ])
          ]),
          e("section", pd, [
            k[8] || (k[8] = e("div", { class: "vb-section-heading" }, [
              e("div", null, [
                e("h2", null, "下一餐，做一点小调整"),
                e("p", null, "选一件适合自己的事就好")
              ]),
              e("span", { class: "vb-pill" }, "可选建议")
            ], -1)),
            (a(!0), l(B, null, Y(w.value, (g) => (a(), l("label", {
              key: g.key,
              class: $e(["vb-check-row", { done: f(g.key) }])
            }, [
              e("input", {
                type: "checkbox",
                checked: f(g.key),
                onChange: (_) => p.$emit("toggle-habit", d.value, g.key)
              }, null, 40, bd),
              e("span", null, [
                e("strong", null, o(g.title), 1),
                e("small", null, o(g.detail), 1)
              ])
            ], 2))), 128)),
            k[9] || (k[9] = e("p", { class: "vb-section-note" }, "勾选仅记录行动，不会改变上面的食物统计。", -1))
          ])
        ])
      ], 64)) : (a(), l("section", fd, [
        e("span", gd, [
          F(J, {
            name: "bowl",
            size: 36
          })
        ]),
        e("h2", null, o(d.value ? "所选日期还没有饮食记录" : "先从记录一天饮食开始"), 1),
        k[11] || (k[11] = e("p", null, "保存这一天的饮食后，可以在这里回顾食物类别和搭配。", -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: k[1] || (k[1] = (g) => p.$emit("navigate", "diary"))
        }, [
          k[10] || (k[10] = M("去记录饮食", -1)),
          F(J, {
            name: "arrow",
            size: 17
          })
        ])
      ])),
      e("section", hd, [
        e("span", yd, [
          F(J, {
            name: "shield",
            size: 23
          })
        ]),
        e("div", null, [
          k[12] || (k[12] = e("span", { class: "vb-small-label" }, "补充剂安全提示", -1)),
          e("h2", null, o(t.flags.length ? "你标记了需要谨慎核对的情况" : "先看饮食，再考虑补充剂"), 1),
          e("p", null, o(t.flags.length ? "用药、特殊生理阶段或健康状况可能影响适用性，请让医生或药师核对。" : "饮食记录不能判断身体是否缺乏营养素，也不会自动生成补充剂剂量。"), 1)
        ]),
        e("button", {
          class: "vb-text-button",
          onClick: k[2] || (k[2] = (g) => p.$emit("navigate", "about"))
        }, [
          k[13] || (k[13] = M("查看注意事项", -1)),
          F(J, {
            name: "arrow",
            size: 17
          })
        ])
      ])
    ], 64));
  }
}, wd = {
  key: 0,
  class: "vb-page-title"
}, $d = { class: "vb-date-input" }, Cd = { class: "vb-data-note vb-report-privacy" }, _d = {
  key: 1,
  class: "vb-report-filter"
}, Ad = {
  key: 2,
  class: "vb-report-list"
}, Sd = { class: "vb-report-card-top" }, Id = { class: "vb-icon-badge" }, Ed = {
  key: 0,
  class: "vb-feature-error"
}, xd = {
  key: 1,
  class: "vb-inline-warning"
}, Ud = { class: "vb-report-card-actions" }, jd = ["onClick"], Dd = ["disabled", "onClick"], Rd = {
  key: 3,
  class: "vb-glass vb-report-empty"
}, Nd = { class: "vb-icon-badge" }, Td = /* @__PURE__ */ pt({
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
    const n = t, i = s, d = x(""), r = Z(() => n.selectedDate ?? d.value), { isStale: u } = es(), c = Z(() => n.reports.filter((w) => !r.value || w.date === r.value)), m = Z(() => n.records.find((w) => !r.value || w.date === r.value));
    function v(w) {
      return n.records.find((f) => f.date === w.date);
    }
    function h(w) {
      return w.status === "complete" && u(w, v(w), n.profile) ? "需更新" : {
        pending: "正在分析",
        complete: "已完成",
        failed: "分析失败",
        interrupted: "已中断"
      }[w.status];
    }
    return (w, f) => (a(), l(B, null, [
      t.embedded ? $("", !0) : (a(), l("div", wd, [
        f[4] || (f[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "让每一次记录都有回顾"),
          e("h1", null, "AI 营养报告"),
          e("p", null, "按日期查看饮食分析，记录改变后可随时更新。")
        ], -1)),
        e("label", $d, [
          F(J, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": f[0] || (f[0] = (p) => d.value = p),
            type: "date",
            "aria-label": "按饮食日期筛选报告"
          }, null, 512), [
            [ge, d.value]
          ])
        ])
      ])),
      e("p", Cd, o(b(Vs)) + "生成分析时，已确认的食物、克数与基础营养档案会经网站服务端发送给维衡 AI；照片和备注不随每日分析发送。", 1),
      !t.embedded && r.value ? (a(), l("div", _d, [
        e("span", null, o(c.value.length) + " 份报告", 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: f[1] || (f[1] = (p) => d.value = "")
        }, "清除日期筛选")
      ])) : $("", !0),
      c.value.length ? (a(), l("div", Ad, [
        (a(!0), l(B, null, Y(c.value, (p) => (a(), l("article", {
          key: p.id,
          class: "vb-glass vb-report-card"
        }, [
          e("div", Sd, [
            e("span", Id, [
              F(J, { name: "report" })
            ]),
            e("div", null, [
              e("h2", null, o(p.date), 1),
              e("small", null, "发起时间 · " + o(new Date(p.requestedAt).toLocaleString("zh-CN", { hour12: !1 })), 1)
            ]),
            e("span", {
              class: $e(["vb-pill", { "needs-update": h(p) === "需更新" }])
            }, o(h(p)), 3)
          ]),
          e("p", null, o(p.result?.summary || p.error || "AI 正在根据记录生成分析，可以稍后回来查看。"), 1),
          v(p) ? h(p) === "需更新" ? (a(), l("small", xd, "记录或个人目标已变化，此报告使用的是旧版本。")) : $("", !0) : (a(), l("small", Ed, "对应记录已删除，保留报告快照。")),
          e("div", Ud, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (k) => i("open", p.date, p.id)
            }, [
              f[5] || (f[5] = M("打开报告", -1)),
              F(J, {
                name: "arrow",
                size: 15
              })
            ], 8, jd),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: p.status === "pending" || !v(p),
              onClick: (k) => i("retry", p.date)
            }, o(["failed", "interrupted"].includes(p.status) ? "重试分析" : "重新分析"), 9, Dd)
          ])
        ]))), 128))
      ])) : (a(), l("section", Rd, [
        e("span", Nd, [
          F(J, {
            name: "report",
            size: 25
          })
        ]),
        m.value ? (a(), l(B, { key: 0 }, [
          f[7] || (f[7] = e("h2", null, "有饮食记录，尚无 AI 报告", -1)),
          e("p", null, o(m.value.date) + " 的饮食已经保存，可以手动生成分析。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: f[2] || (f[2] = (p) => i("open", m.value.date, ""))
          }, [
            f[6] || (f[6] = M("前往生成报告", -1)),
            F(J, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64)) : (a(), l(B, { key: 1 }, [
          e("h2", null, o(r.value ? "所选日期还没有饮食记录" : "从记录第一餐开始"), 1),
          f[9] || (f[9] = e("p", null, "先保存饮食记录，再按需生成 AI 分析。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: f[3] || (f[3] = (p) => r.value ? i("record", r.value) : i("navigate", "diary"))
          }, [
            f[8] || (f[8] = M("去记录饮食", -1)),
            F(J, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64))
      ]))
    ], 64));
  }
}), Pd = { class: "vb-page-title" }, Md = {
  class: "vb-assessment-block",
  "aria-labelledby": "diet-assessment-heading"
}, Od = { class: "vb-section-heading vb-integrated-heading" }, zd = { class: "vb-subtle-label" }, Fd = {
  class: "vb-assessment-block vb-assessment-reports",
  "aria-labelledby": "ai-report-heading"
}, Ld = { class: "vb-section-heading vb-integrated-heading" }, Vd = { class: "vb-subtle-label" }, Bd = /* @__PURE__ */ pt({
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
    const n = s, i = x(xe());
    function d(r, u) {
      n("openReport", r, u);
    }
    return (r, u) => (a(), l(B, null, [
      e("div", Pd, [
        u[10] || (u[10] = e("div", null, [
          e("h1", null, "营养摄入分析"),
          e("p", null, "摄入汇总、饮食结构和 AI 报告使用下方所选的同一饮食日期。未记录不计为 0。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: u[0] || (u[0] = (c) => n("recordDate", i.value))
        }, [
          F(J, {
            name: "plus",
            size: 17
          }),
          u[9] || (u[9] = M("添加饮食记录 ", -1))
        ])
      ]),
      F(tl, {
        date: i.value,
        "onUpdate:date": u[1] || (u[1] = (c) => i.value = c),
        records: t.records,
        reports: t.reports,
        profile: t.profile || void 0,
        onNavigate: u[2] || (u[2] = (c) => n("navigate", c))
      }, null, 8, ["date", "records", "reports", "profile"]),
      e("section", Md, [
        e("div", Od, [
          u[11] || (u[11] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "饮食结构回顾"),
            e("h2", { id: "diet-assessment-heading" }, "食物类别评估")
          ], -1)),
          e("span", zd, o(i.value) + " · 按已保存记录统计", 1)
        ]),
        F(kd, {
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
      e("section", Fd, [
        e("div", Ld, [
          u[12] || (u[12] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "每日 AI 分析"),
            e("h2", { id: "ai-report-heading" }, "AI 营养报告")
          ], -1)),
          e("span", Vd, "饮食日期 " + o(i.value), 1)
        ]),
        F(Td, {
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
}), qd = ["energy", "protein", "carbs", "fat"], mn = (t) => JSON.stringify([t.name?.trim(), Number(t.grams), t.reviewReason === "state_mismatch" ? null : t.foodId || null]);
function Vn(t) {
  const s = t.map((n) => {
    const i = n.reviewReason === "state_mismatch" ? null : n.foodId || null;
    return { ...n, foodId: i, referenceConfirmed: !0, nutritionSnapshot: Ft(ve[i]) };
  });
  return Hn(s, t.flatMap((n, i) => n.aiEstimate?.basis === mn(n) ? [{ ...n.aiEstimate, entryId: String(i) }] : []));
}
function as(t) {
  return Vn(t).map((s, n) => ({ entry: s, index: n })).filter(({ entry: s }) => qd.some((n) => s.nutritionSnapshot?.values?.[n] == null && !s.nutritionSnapshot?.ranges?.[n]));
}
function oa(t, s, n) {
  if (!Array.isArray(n.estimates) || n.estimates.length !== s.length) throw Error("AI 补估结果不完整，请重试。");
  const i = /* @__PURE__ */ new Set(), d = t.map((r) => ({ ...r }));
  for (const r of n.estimates) {
    const u = Number(r.entryId), c = s[u];
    if (!Number.isInteger(u) || !c || i.has(u)) throw Error("AI 补估条目不匹配，请重试。");
    i.add(u), d[c.index].aiEstimate = { ...r, model: n.model, generatedAt: n.generatedAt, entryId: String(c.index), basis: mn(t[c.index]) };
  }
  if (as(d).length) throw Error("AI 补估结果不完整，请重试。");
  return d;
}
const Qt = /* @__PURE__ */ new Map();
function Gd(t) {
  return t.reviewReason === "state_mismatch" || !t.foodId;
}
function Jd(t) {
  return !!t.name?.trim() && (t.identityDecision === "selected" && !!t.foodId || t.identityDecision === "manual" && !t.foodId || t.identityDecision === "accepted" && !Gd(t));
}
function Bn(t) {
  return Array.isArray(t) && t.length > 0 && t.every((s) => typeof s.name == "string" && s.name.trim().length > 0 && s.name.length <= 100 && s.grams !== null && s.grams !== "" && Number.isFinite(Number(s.grams)) && Number(s.grams) >= 0.1 && Number(s.grams) <= 5e3);
}
function Hd(t) {
  return Bn(t) ? t.map((s) => {
    const n = s.reviewReason === "state_mismatch" ? null : s.foodId || null;
    return { ...s, foodId: n, name: s.name.trim(), grams: Number(s.grams), identityDecision: n ? "selected" : "manual" };
  }) : null;
}
function Wd(t) {
  return Array.isArray(t) && t.length > 0 && t.every((s) => Jd(s) && s.grams !== null && s.grams !== "" && Number.isFinite(Number(s.grams)) && Number(s.grams) >= 0.1 && Number(s.grams) <= 5e3);
}
const Kd = { class: "vb-photo-picker" }, Yd = {
  key: 0,
  class: "vb-photo-preview"
}, Xd = ["src"], Qd = { class: "vb-photo-actions" }, Zd = ["disabled"], ec = ["disabled"], tc = {
  key: 1,
  class: "vb-photo-hint",
  role: "status"
}, nc = {
  key: 2,
  class: "vb-photo-error",
  role: "alert"
}, sc = ["src"], ac = {
  __name: "DiaryPhotoPicker",
  props: { modelValue: { type: Object, default: null } },
  emits: ["update:modelValue", "selected"],
  setup(t, { emit: s }) {
    const n = s, i = x(!1), d = x(null), r = x(null), u = x(""), c = x(!1);
    function m(k) {
      return new Promise((g, _) => {
        const y = URL.createObjectURL(k), j = new Image();
        j.onload = () => g({ image: j, url: y }), j.onerror = () => {
          URL.revokeObjectURL(y), _(new Error("这张图片无法预览，请尝试 JPG、PNG 或 WebP 图片。"));
        }, j.src = y;
      });
    }
    function v(k, g) {
      return new Promise((_, y) => k.toBlob((j) => j ? _(j) : y(new Error("图片处理失败，请重新选择。")), "image/jpeg", g));
    }
    function h(k) {
      return new Promise((g, _) => {
        const y = new FileReader();
        y.onload = () => g(y.result), y.onerror = () => _(new Error("图片读取失败，请重新选择。")), y.readAsDataURL(k);
      });
    }
    async function w(k) {
      let g;
      try {
        const _ = await createImageBitmap(k);
        g = { image: _, width: _.width, height: _.height, cleanup: () => _.close() };
      } catch {
        const _ = await m(k);
        g = { image: _.image, width: _.image.naturalWidth, height: _.image.naturalHeight, cleanup: () => URL.revokeObjectURL(_.url) };
      }
      try {
        const _ = Math.min(1, 1200 / Math.max(g.width, g.height)), y = document.createElement("canvas");
        y.width = Math.max(1, Math.round(g.width * _)), y.height = Math.max(1, Math.round(g.height * _));
        const j = y.getContext("2d");
        if (!j) throw new Error("浏览器暂不支持图片预览。");
        j.drawImage(g.image, 0, 0, y.width, y.height);
        let L = await v(y, 0.76);
        if (L.size > 32e4 && (L = await v(y, 0.58)), L.size > 32e4) {
          const D = document.createElement("canvas");
          D.width = Math.round(y.width * 0.75), D.height = Math.round(y.height * 0.75), D.getContext("2d")?.drawImage(y, 0, 0, D.width, D.height), L = await v(D, 0.58);
        }
        return await h(L);
      } finally {
        g.cleanup();
      }
    }
    async function f(k, g) {
      const _ = k.target, y = _.files?.[0];
      if (_.value = "", !!y) {
        if (u.value = "", !y.type.startsWith("image/") || y.type === "image/svg+xml") {
          u.value = "请选择 JPG、PNG 或其他常见照片格式。";
          return;
        }
        if (y.size > 12 * 1024 * 1024) {
          u.value = "图片需小于 12 MB，请先选择较小的图片。";
          return;
        }
        c.value = !0;
        try {
          const j = await w(y), L = { name: y.name.slice(0, 100), dataUrl: j, source: g, mime: "image/jpeg" };
          n("update:modelValue", L), n("selected", L);
        } catch (j) {
          u.value = j instanceof Error ? j.message : "无法处理这张图片，请重新选择。";
        } finally {
          c.value = !1;
        }
      }
    }
    function p() {
      u.value = "", n("update:modelValue", null);
    }
    return (k, g) => (a(), l("div", Kd, [
      e("input", {
        ref_key: "cameraInput",
        ref: d,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        capture: "environment",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: g[0] || (g[0] = (_) => f(_, "拍照"))
      }, null, 544),
      e("input", {
        ref_key: "localInput",
        ref: r,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: g[1] || (g[1] = (_) => f(_, "本地图片"))
      }, null, 544),
      t.modelValue ? (a(), l("div", Yd, [
        e("button", {
          type: "button",
          class: "vb-photo-zoom",
          "aria-label": "查看照片大图",
          onClick: g[2] || (g[2] = (_) => i.value = !0)
        }, [
          e("img", {
            src: t.modelValue.dataUrl,
            alt: "本次饮食照片预览"
          }, null, 8, Xd)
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
          F(J, {
            name: "close",
            size: 15
          })
        ])
      ])) : $("", !0),
      e("div", Qd, [
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: g[3] || (g[3] = (_) => d.value?.click())
        }, [
          F(J, {
            name: "camera",
            size: 17
          }),
          g[6] || (g[6] = M("拍照", -1))
        ], 8, Zd),
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: g[4] || (g[4] = (_) => r.value?.click())
        }, [
          F(J, {
            name: "upload",
            size: 17
          }),
          M(o(t.modelValue ? "更换照片" : "本地选择"), 1)
        ], 8, ec)
      ]),
      c.value ? (a(), l("p", tc, "正在准备图片…")) : u.value ? (a(), l("p", nc, o(u.value), 1)) : $("", !0),
      i.value && t.modelValue ? (a(), de(We, {
        key: 3,
        title: "饮食照片预览",
        wide: "",
        onClose: g[5] || (g[5] = (_) => i.value = !1)
      }, {
        default: Be(() => [
          e("img", {
            class: "vb-photo-large",
            src: t.modelValue.dataUrl,
            alt: "饮食照片大图"
          }, null, 8, sc)
        ]),
        _: 1
      })) : $("", !0)
    ]));
  }
}, hn = "weiheng.trial.local.v1:", ia = 1, ls = { record: "保存一天饮食记录", photo: "使用照片识别", plan: "使用膳食方案", feedback: "提交一条体验反馈" }, ra = { record: 3, photo: 1, plan: 1, feedback: 1 }, lc = ["匿名参与者编号", "任务编号", "任务说明", "实际参与时间", "设备及网络", "是否独立完成", "结果成功失败中断", "实际用时秒未测留空", "协助情况", "操作体验1至5", "解释清晰度1至5", "问题与建议", "是否同意用于脱敏汇总"], Es = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10), oc = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().replace("Z", "+08:00"), ic = (t) => '"' + String(t ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replaceAll('"', '""') + '"';
function os(t, s) {
  try {
    const n = JSON.parse(t.getItem(hn + s) || "null");
    return n?.version === ia && typeof n.id == "string" && Array.isArray(n.events) ? n : null;
  } catch {
    return null;
  }
}
function rc(t, s, { consented: n, independent: i }, d = (/* @__PURE__ */ new Date()).toISOString()) {
  if (n !== !0) throw Error("请先阅读并勾选自愿参与和同意脱敏汇总。");
  if (typeof i != "boolean") throw Error("请选择是否独立完成任务。");
  const r = os(t, s);
  if (r) return r;
  const u = { version: ia, id: "T-" + crypto.randomUUID(), startedAt: d, independent: i, events: [] };
  return t.setItem(hn + s, JSON.stringify(u)), u;
}
function uc(t, s) {
  t.removeItem(hn + s);
}
function ua(t, s, n, { recordDate: i, feedback: d, now: r = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!Object.hasOwn(ls, n)) return null;
  const u = os(t, s);
  if (!u) return null;
  const c = u.events.filter((v) => v.kind === n);
  if (n === "record" && (!/^\d{4}-\d{2}-\d{2}$/.test(i || "") || i < Es(u.startedAt) || i > Es(r) || c.some((v) => v.recordDate === i)) || n !== "feedback" && c.length >= ra[n]) return u;
  const m = n === "feedback" ? String(d ?? "").trim().slice(0, 300) : "";
  if (n === "feedback" && !m) throw Error("请填写实际体验反馈。");
  return n === "feedback" && (u.events = u.events.filter((v) => v.kind !== n)), u.events.push({ kind: n, at: r, ...n === "record" ? { recordDate: i } : {}, ...m ? { feedback: m } : {} }), t.setItem(hn + s, JSON.stringify(u)), u;
}
function pn(t, s, n) {
  if (!(typeof window > "u"))
    try {
      ua(window.localStorage, t, s, n);
    } catch {
    }
}
function da(t) {
  return Object.entries(ls).map(([s, n]) => ({ kind: s, label: n, total: ra[s], done: t?.events.filter((i) => i.kind === s).length || 0 }));
}
function dc(t) {
  if (!t || !da(t).every((n) => n.done >= n.total)) throw Error("请完成任务清单后再导出。");
  const s = t.events.map((n) => [
    t.id,
    n.kind === "record" ? "record-" + n.recordDate : n.kind,
    ls[n.kind],
    oc(n.at),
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
  return "\uFEFF" + [lc, ...s].map((n) => n.map(ic).join(",")).join(`\r
`) + `\r
`;
}
const cc = { class: "vb-glass vb-photo-card" }, vc = { class: "vb-aside-heading" }, mc = { class: "vb-photo-badge" }, pc = { class: "vb-photo-disclosure" }, bc = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, fc = {
  key: 1,
  class: "vb-ai-progress",
  role: "status"
}, gc = {
  key: 2,
  class: "vb-recognition-failed"
}, hc = {
  class: "vb-feature-error",
  role: "alert"
}, yc = ["disabled"], kc = ["disabled"], wc = {
  key: 4,
  class: "vb-recognition-results"
}, $c = {
  key: 0,
  class: "vb-recognition-meta"
}, Cc = { key: 0 }, _c = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, Ac = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, Sc = { class: "vb-recognized-list" }, Ic = ["aria-label", "onClick"], Ec = {
  key: 0,
  class: "vb-recognition-matches"
}, xc = ["onClick"], Uc = {
  key: 1,
  class: "vb-photo-choose"
}, jc = ["value", "onInput"], Dc = { class: "vb-recognition-matches" }, Rc = ["onClick"], Nc = ["onClick"], Tc = { class: "vb-recognition-name" }, Pc = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], Mc = { class: "vb-recognition-weight" }, Oc = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], zc = { key: 2 }, Fc = { key: 3 }, Lc = {
  key: 4,
  class: "vb-data-note"
}, Vc = {
  key: 3,
  class: "vb-data-note"
}, Bc = { class: "vb-recognition-actions" }, qc = ["disabled"], Gc = ["disabled"], Jc = {
  __name: "PhotoRecognitionPanel",
  props: { draft: Object, legacyPhoto: Object, confirming: Boolean },
  emits: ["confirm"],
  setup(t, { emit: s }) {
    const n = t, i = s, { state: d } = Xn(), r = x(null), u = x(""), c = /* @__PURE__ */ new Map(), m = x(0), v = () => {
      r.value || m.value++;
    }, h = x(Date.now());
    let w;
    Me(() => {
      window.addEventListener("weiheng-media-synced", v), w = setInterval(() => {
        h.value = Date.now();
      }, 1e4);
    }), Ms(() => {
      window.removeEventListener("weiheng-media-synced", v), clearInterval(w);
    });
    const f = Z(() => n.draft.recognition), p = Z(() => Ne.value && r.value && h.value - Date.parse(f.value?.startedAt || "") >= 12e4), k = Z(() => {
      const H = f.value?.generatedAt;
      if (!H) return "";
      const T = new Date(H);
      return Number.isNaN(T.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(T);
    }), g = Z(() => !n.confirming && f.value?.estimationStatus !== "pending" && !f.value?.confirmed && Bn(f.value?.items)), _ = x({}), y = x({}), j = (H) => !!y.value[H.id], L = (H) => _.value[H.id] ?? H.name ?? "";
    function D(H, T) {
      _.value[H.id] = T;
    }
    function E(H) {
      const T = (H.candidates || []).map((I) => ve[I.foodId]).filter(Boolean);
      return _.value[H.id] === void 0 && T.length ? T : fn(L(H), 5);
    }
    me(() => [n.draft.date, n.draft.photoId, m.value], async ([H, T], I, N) => {
      let te = !1;
      N(() => {
        te = !0;
      }), u.value = "", T !== I?.[1] && (r.value = null, _.value = {}, y.value = {});
      try {
        if (T) {
          const ee = await Qa("photos", T);
          if (te || n.draft.date !== H || n.draft.photoId !== T) return;
          r.value = ee || null, ee?.dataUrl && !n.draft.recognition ? we(ee) : ee?.dataUrl && n.draft.recognition?.status === "complete" && !n.draft.recognition.confirmed && !["complete", "failed"].includes(n.draft.recognition.estimationStatus) && fe(), !Ne.value && n.draft.recognition?.status === "pending" && n.draft.recognition.photoId === T && (ee?.dataUrl ? we(ee, { resume: !0 }) : n.draft.recognition = { ...n.draft.recognition, status: "failed", error: "照片文件已不可用，请重新选择照片。" });
        } else if (n.legacyPhoto?.dataUrl && !Array.isArray(n.draft.savedEntries)) {
          const ee = { ...n.legacyPhoto, id: crypto.randomUUID(), date: H };
          await Mn("photos", ee), !te && n.draft.date === H && (n.draft.photoId = ee.id, r.value = ee);
        }
      } catch (ee) {
        te || (u.value = ee.message, r.value = n.legacyPhoto || null);
      }
    }, { immediate: !0 });
    function P(H) {
      r.value = H, H || O();
    }
    async function O() {
      const H = n.draft.photoId;
      if (n.draft.photoId = null, n.draft.recognition = null, H && !d.records.some((T) => T.photoId === H) && !Object.values(d.drafts).some((T) => T.photoId === H)) try {
        await Za("photos", H);
      } catch (T) {
        u.value = T.message;
      }
    }
    async function z(H) {
      const T = n.draft.date, I = crypto.randomUUID();
      u.value = "";
      try {
        const N = { ...H, id: I, date: T, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (await Mn("photos", N), n.draft.date !== T) return;
        r.value = N, n.draft.photoId = I, n.draft.recognition = null, await we(N);
      } catch (N) {
        u.value = N.message;
      }
    }
    async function pe(H, T) {
      try {
        return await vt("recognize", { image: H, requestId: T, includeNutrition: !0 });
      } catch (I) {
        if (["CREDITS_EXHAUSTED", "NOT_CONFIGURED", "INVALID_CONFIG", "INVALID_IMAGE", "AUTH_FAILED", "INSUFFICIENT_BALANCE", "RATE_LIMITED", "MODEL_REQUEST"].includes(I?.code) || I?.message?.includes("超时")) throw I;
        return await new Promise((N) => setTimeout(N, 700)), vt("recognize", { image: H, requestId: T, includeNutrition: !0 });
      }
    }
    async function we(H = r.value, { resume: T = !1 } = {}) {
      if (He("photo") || !H?.dataUrl) return;
      const I = ke(), N = n.draft, te = N.photoId, ee = N.recognition?.status === "pending" && N.recognition.photoId === te ? N.recognition : null;
      if (ee && !T) return;
      const be = T && ee?.requestId ? ee.requestId : crypto.randomUUID();
      !T || !ee ? N.recognition = { requestId: be, photoId: te, status: "pending", startedAt: (/* @__PURE__ */ new Date()).toISOString(), items: [], error: "", confirmed: !1 } : Ne.value && (N.recognition = { ...ee, startedAt: (/* @__PURE__ */ new Date()).toISOString() });
      try {
        const Se = te || be;
        let W = c.get(Se);
        W || (W = pe(H.dataUrl, Se), c.set(Se, W), W.finally(() => {
          c.get(Se) === W && c.delete(Se);
        }).catch(() => {
        }));
        const R = await W, S = d.drafts[N.date];
        if (!S || S.photoId !== te || S.recognition?.requestId !== be || S.recognition.status !== "pending") return;
        S.recognition = { ...R, requestId: be, photoId: te, status: "complete", error: "", confirmed: !1 }, I === ke() && R.items?.length && (pn(I, "photo"), await fe());
      } catch (Se) {
        const W = d.drafts[N.date];
        W && W.photoId === te && W.recognition?.requestId === be && W.recognition.status === "pending" && (W.recognition = { ...W.recognition, status: "failed", error: Se.message });
      }
    }
    async function fe() {
      const H = ke(), T = n.draft, I = T.recognition;
      if (!I || I.status !== "complete" || I.confirmed || !Bn(I.items)) return;
      const N = JSON.stringify(I.items.map(mn)), te = JSON.stringify([H, T.photoId, I.requestId, N]), ee = () => H === ke() && T === d.drafts[T.date] && T.recognition === I && JSON.stringify(I.items.map(mn)) === N;
      I.estimationStatus = "pending", I.estimationError = "";
      try {
        if (await tt(I.items.map((R) => R.reviewReason === "state_mismatch" ? null : R.foodId)), !ee()) return;
        const be = as(I.items);
        if (!be.length) {
          I.estimationStatus = "complete";
          return;
        }
        let Se = Qt.get(te);
        Se || (Se = vt("photo-food-estimate", { items: be.map(({ entry: R }) => ({ name: R.name, grams: Number(R.grams) })) }), Qt.set(te, Se), Se.finally(() => {
          Qt.get(te) === Se && Qt.delete(te);
        }).catch(() => {
        }));
        const W = await Se;
        ee() && (I.items = oa(I.items, be, W), I.estimationStatus = "complete");
      } catch (be) {
        ee() && (I.estimationStatus = "failed", I.estimationError = be.message);
      } finally {
        I.estimationStatus === "pending" && (I.estimationStatus = "idle");
      }
    }
    function K(H) {
      y.value[H.id] = !0, H.identityDecision = null, H.aiEstimate = null;
    }
    function Ie(H) {
      H.foodId = null, H.aiEstimate = null, H.identityDecision = null, H.userCorrected = !0;
    }
    function ce(H, T) {
      H.foodId = T.key, H.name = T.name, H.aiEstimate = null, H.userCorrected = !0, H.identityDecision = "selected", delete y.value[H.id];
    }
    function _e(H) {
      const T = L(H).trim();
      T && (H.name = T, H.foodId = null, H.aiEstimate = null, H.userCorrected = !0, H.identityDecision = "manual", delete y.value[H.id]);
    }
    function Ee(H) {
      H.weightCorrected = !0, H.aiEstimate = null;
    }
    function Ue(H) {
      const T = ve[H.foodId], I = Number(H.grams);
      if (!T || !Number.isFinite(I) || I <= 0) return "";
      const N = Pa(T, I), te = N.energy;
      return typeof te == "number" ? `目录实测样本换算：${te.toLocaleString("zh-CN", { maximumFractionDigits: 2 })} kcal` : "目录热量未知";
    }
    function le() {
      n.draft.recognition = { ...n.draft.recognition, status: "complete", recognitionId: n.draft.recognition?.recognitionId || crypto.randomUUID(), items: n.draft.recognition?.items || [], confirmed: !1, error: "", note: n.draft.recognition?.note || "手动补充，请核对名称与份量。" }, n.draft.recognition.items.push({ id: crypto.randomUUID(), name: "", foodId: null, grams: null, uncertainty: "手动补充，请填写实际可食部重量。" });
    }
    function q(H = !0) {
      if (!g.value) return;
      const T = Hd(f.value.items);
      T && (f.value.items = T, i("confirm", { estimateMissing: H, batchId: f.value.recognitionId, items: T.map((I) => ({ ...I, estimated: !0, source: "photo" })) }));
    }
    function G(H) {
      const T = H.aiEstimate?.values;
      if (!T) return "";
      const I = (N) => Number(T[N]?.value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
      return `AI 估算本份：${I("energy")} kcal · 蛋白质 ${I("protein")} g · 碳水 ${I("carbs")} g · 脂肪 ${I("fat")} g`;
    }
    return (H, T) => (a(), l("section", cc, [
      e("div", vc, [
        T[5] || (T[5] = e("div", null, [
          e("h2", null, "这一餐的照片"),
          e("p", null, "拍一餐，核对后再记入。")
        ], -1)),
        e("span", mc, [
          F(J, {
            name: "camera",
            size: 16
          })
        ])
      ]),
      e("p", pc, "选择照片后自动识别食物、估算重量，并补估缺失营养。压缩照片会经后端发送给维衡 AI。" + o(b(Ne) ? "最新一张饮食照片与草稿识别结果按账号同步。" : "照片与识别结果保存在当前浏览器。"), 1),
      F(ss, { kind: "photo" }),
      T[14] || (T[14] = e("small", { class: "vb-data-note" }, "一次识别包含食物、重量、营养补估及保存后的首次 AI 营养报告，只计费一次；报告失败可重试，不重复扣分。游客免费次数按当前浏览器累计。", -1)),
      F(ac, {
        "model-value": r.value,
        "onUpdate:modelValue": P,
        onSelected: z
      }, null, 8, ["model-value"]),
      u.value ? (a(), l("p", bc, o(u.value), 1)) : $("", !0),
      f.value?.status === "pending" ? (a(), l("div", fc, [
        T[8] || (T[8] = e("span", { class: "vb-loading-ring" }, null, -1)),
        e("div", null, [
          T[6] || (T[6] = e("strong", null, "正在识别这一餐…", -1)),
          T[7] || (T[7] = e("small", null, "识别食物与份量，结果需要你核对。", -1)),
          p.value ? (a(), l("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            onClick: T[0] || (T[0] = (I) => we(r.value, { resume: !0 }))
          }, "等待过久，重新识别")) : $("", !0)
        ])
      ])) : $("", !0),
      f.value?.status === "failed" ? (a(), l("div", gc, [
        e("p", hc, o(f.value.error), 1),
        e("div", null, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: T[1] || (T[1] = (I) => we()),
            disabled: b(He)("photo")
          }, "重新识别", 8, yc),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: le
          }, "手动录入")
        ])
      ])) : $("", !0),
      r.value && !f.value ? (a(), l("button", {
        key: 3,
        type: "button",
        class: "vb-button vb-button-quiet",
        onClick: T[2] || (T[2] = (I) => we()),
        disabled: b(He)("photo")
      }, "开始 AI 识别", 8, kc)) : $("", !0),
      f.value?.status === "complete" ? (a(), l("div", wc, [
        T[13] || (T[13] = e("p", { class: "vb-data-note" }, "食物与重量由 AI 估算，可直接修改，核对后确认加入。照片估重仅供参考。", -1)),
        f.value.model ? (a(), l("small", $c, [
          M("由 " + o(b(wt)(f.value.model)) + " 识别", 1),
          k.value ? (a(), l("span", Cc, " · " + o(k.value), 1)) : $("", !0)
        ])) : $("", !0),
        f.value.estimationStatus === "pending" ? (a(), l("p", _c, "正在自动补估缺失营养…")) : $("", !0),
        f.value.estimationStatus === "failed" ? (a(), l("p", Ac, [
          M("补估未完成：" + o(f.value.estimationError), 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: fe
          }, "重试补估")
        ])) : $("", !0),
        e("div", Sc, [
          (a(!0), l(B, null, Y(f.value.items, (I, N) => (a(), l("div", {
            key: I.id,
            class: "vb-recognized-item"
          }, [
            e("div", null, [
              e("strong", null, o(I.name || "待填写食物"), 1),
              !f.value.confirmed && !t.confirming ? (a(), l("button", {
                key: 0,
                type: "button",
                class: "vb-icon-button",
                "aria-label": "删除识别项" + (N + 1),
                onClick: (te) => f.value.items.splice(N, 1)
              }, [
                F(J, {
                  name: "close",
                  size: 14
                })
              ], 8, Ic)) : $("", !0)
            ]),
            !f.value.confirmed && !t.confirming ? (a(), l("div", Ec, [
              j(I) ? $("", !0) : (a(), l("button", {
                key: 0,
                type: "button",
                onClick: (te) => K(I)
              }, "不对？改选食物", 8, xc))
            ])) : $("", !0),
            !f.value.confirmed && !t.confirming && j(I) ? (a(), l("div", Uc, [
              e("label", null, [
                T[9] || (T[9] = M("搜索实际食物", -1)),
                e("input", {
                  value: L(I),
                  maxlength: "100",
                  placeholder: "搜索食物名称",
                  onInput: (te) => D(I, te.target.value)
                }, null, 40, jc)
              ]),
              e("div", Dc, [
                (a(!0), l(B, null, Y(E(I), (te) => (a(), l("button", {
                  key: te.key,
                  type: "button",
                  onClick: (ee) => ce(I, te)
                }, o(te.name), 9, Rc))), 128)),
                L(I).trim() ? (a(), l("button", {
                  key: 0,
                  type: "button",
                  onClick: (te) => _e(I)
                }, "使用此名称，不绑定目录", 8, Nc)) : $("", !0)
              ])
            ])) : $("", !0),
            e("label", Tc, [
              T[10] || (T[10] = M("食物名称", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (te) => I.name = te,
                maxlength: "100",
                disabled: f.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (N + 1) + "名称",
                onInput: (te) => Ie(I)
              }, null, 40, Pc), [
                [ge, I.name]
              ])
            ]),
            e("label", Mc, [
              T[11] || (T[11] = M("可食部", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (te) => I.grams = te,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                disabled: f.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (N + 1) + "克数",
                placeholder: "核对克数",
                onInput: (te) => Ee(I)
              }, null, 40, Oc), [
                [ge, I.grams]
              ]),
              T[12] || (T[12] = M("克", -1))
            ]),
            f.value.confirmed && I.foodId ? (a(), l("small", zc, o(b(ve)[I.foodId]?.source ? "目录实测 · " + Ue(I) : "目录缺失营养值"), 1)) : f.value.confirmed ? (a(), l("small", Fc, o(I.aiEstimate ? "AI 估算补缺 · " + G(I) : "未匹配目录；可保留未知或使用 AI 补估"), 1)) : $("", !0),
            f.value.confirmed ? $("", !0) : (a(), l("small", Lc, o(I.uncertainty || "AI 估重，请按实际份量核对。"), 1))
          ]))), 128))
        ]),
        f.value.items.length ? $("", !0) : (a(), l("p", Vc, "没有识别到可靠的食物项目。可更换照片、重试或手动添加。")),
        e("div", Bc, [
          !f.value.confirmed && !t.confirming ? (a(), l("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            disabled: b(He)("photo"),
            onClick: T[3] || (T[3] = (I) => we())
          }, "重新识别食物与重量", 8, qc)) : $("", !0),
          !f.value.confirmed && !t.confirming ? (a(), l("button", {
            key: 1,
            type: "button",
            class: "vb-text-button",
            onClick: le
          }, "＋补充遗漏食物")) : $("", !0),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !g.value,
            onClick: T[4] || (T[4] = (I) => q())
          }, o(f.value.confirmed ? "已加入本次选择" : f.value.estimationStatus === "pending" ? "正在补估…" : t.confirming ? "正在加入…" : "确认并加入记录"), 9, Gc)
        ])
      ])) : $("", !0)
    ]));
  }
}, Hc = /* @__PURE__ */ Ge(Jc, [["__scopeId", "data-v-a3b45b6b"]]), Wc = { class: "vb-diary-page" }, Kc = { class: "vb-page-title" }, Yc = { class: "vb-date-input" }, Xc = ["max"], Qc = {
  key: 0,
  class: "vb-diary-grid"
}, Zc = {
  class: "vb-diary-aside",
  "aria-label": "记录摘要和最近记录"
}, ev = ["disabled"], tv = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, nv = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"], sv = { class: "vb-section-heading" }, av = { class: "vb-pill" }, lv = {
  key: 0,
  class: "vb-selected-list"
}, ov = {
  key: 1,
  class: "vb-muted-empty"
}, iv = { class: "vb-section-heading" }, rv = {
  key: 0,
  class: "vb-history-list"
}, uv = ["aria-label", "onClick"], dv = ["onClick"], cv = ["aria-label", "onClick"], vv = {
  key: 1,
  class: "vb-muted-empty"
}, mv = { class: "vb-section-heading" }, pv = { class: "vb-diary-search-row" }, bv = { class: "vb-search-field" }, fv = { class: "vb-meal-select" }, gv = ["value"], hv = {
  key: 0,
  class: "vb-search-results"
}, yv = ["onClick"], kv = {
  key: 0,
  class: "vb-search-empty"
}, wv = { class: "vb-diary-entry-heading" }, $v = {
  key: 1,
  class: "vb-diary-entries"
}, Cv = { class: "vb-diary-entry-title" }, _v = ["onClick"], Av = ["value", "onInput", "aria-label"], Sv = ["aria-label", "onClick"], Iv = { class: "vb-data-note" }, Ev = {
  key: 0,
  class: "vb-pill"
}, xv = { class: "vb-entry-controls" }, Uv = ["onUpdate:modelValue", "aria-label"], jv = { class: "vb-entry-meal" }, Dv = ["onUpdate:modelValue"], Rv = ["value"], Nv = {
  key: 0,
  class: "vb-inline-warning"
}, Tv = ["onClick"], Pv = {
  key: 2,
  class: "vb-muted-empty"
}, Mv = ["onToggle"], Ov = { key: 0 }, zv = ["onClick"], Fv = ["onClick"], Lv = { class: "vb-field vb-notes-field" }, Vv = { class: "vb-intake-more" }, Bv = { key: 0 }, qv = {
  __name: "DiaryPage",
  props: { records: Array, reports: { type: Array, default: () => [] }, profile: Object, nutrition: Object, initialDate: String, saving: Boolean },
  emits: ["save", "remove", "analysis", "browse", "detail"],
  setup(t, { emit: s }) {
    const n = t, i = qn("pushUndo", () => {
    }), d = s, { state: r, ensureDraft: u, addToDraft: c } = Xn(), { isStale: m } = es(), v = Ot({}), h = Ot({});
    function w(T = /* @__PURE__ */ new Date()) {
      const I = T.getHours() * 60 + T.getMinutes();
      return I >= 300 && I < 600 ? "breakfast" : I >= 600 && I <= 840 ? "lunch" : I >= 960 && I <= 1260 ? "dinner" : "snack";
    }
    const f = x(n.initialDate || xe()), p = x(""), k = x(w()), g = x("selected"), _ = x(null), y = x(""), { navRoot: j, highlight: L, liquidReady: D } = Ma(g, { media: "(min-width:0px)", selector: "button.selected", axis: "x" });
    me(() => n.initialDate, (T) => {
      T && (f.value = T);
    }), me(f, (T) => {
      u(T), y.value = "", p.value = "";
    }, { immediate: !0 });
    const E = Z(() => r.drafts[f.value]), P = Z(() => An(E.value?.entries)), O = Z(() => fn(p.value, 8)), z = Z(() => n.records.find((T) => T.date === f.value)), pe = Z(() => P.value.length > 0 || !!(z.value && !Array.isArray(E.value?.savedEntries))), we = (T) => n.reports.find((I) => I.date === T), fe = /* @__PURE__ */ new Set(), K = x(!1);
    async function Ie(T) {
      const I = f.value, N = ke(), te = k.value, ee = I + ":" + T.key;
      if (!fe.has(ee)) {
        fe.add(ee);
        try {
          if (await tt(T.key), f.value !== I || ke() !== N) return;
          c({ date: I, foodId: T.key, grams: T.grams || 100, meal: te }), p.value = "", g.value = "selected";
        } catch (be) {
          y.value = be.message;
        } finally {
          fe.delete(ee);
        }
      }
    }
    function ce() {
      E.value.entries.push({ id: crypto.randomUUID(), foodId: null, name: p.value.trim(), grams: 100, meal: k.value, group: "unclassified", source: "manual", referenceConfirmed: !0 }), p.value = "";
    }
    function _e(T) {
      const I = E.value, [N] = I.entries.splice(T, 1);
      N && i({ label: "移除草稿食物", restore: () => I.entries.splice(T, 0, N) });
    }
    function Ee(T, I) {
      const N = I.target.value;
      N.trim() !== T.name.trim() && delete T.nutritionSnapshot, T.name = N;
    }
    async function Ue({ batchId: T, estimateMissing: I = !1 }) {
      const N = f.value, te = ke(), ee = E.value, be = ee.photoId, Se = ee.recognition?.requestId;
      if (K.value || ee.appliedBatches.includes(T)) return;
      const W = ee.recognition;
      if (W?.status !== "complete" || W.recognitionId !== T || !Wd(W.items)) {
        y.value = "请先逐项确认食物身份和克数。";
        return;
      }
      const R = W.items.map((S) => ({ ...S }));
      K.value = !0, y.value = "";
      try {
        await tt(R.map((De) => De.foodId));
        let S = R, se = An(Vn(S).map((De) => ({ ...De, id: crypto.randomUUID(), meal: k.value, source: "photo", estimated: !0 })));
        if (se.length !== R.length) throw new Error("请核对每项食物名称与克数。");
        const ie = as(S);
        let Ae = [];
        if (ie.length && I) {
          const De = await vt("photo-food-estimate", { items: ie.map(({ entry: he }) => ({ name: he.name, grams: he.grams })) });
          if (!Array.isArray(De.estimates) || De.estimates.length !== ie.length) throw new Error("AI 估算结果不完整，请重试。");
          S = oa(S, ie, De), Ae = S.flatMap((he) => he.aiEstimate ? [he.aiEstimate] : []), se = An(Vn(S).map((he, it) => ({ ...he, id: se[it].id, meal: k.value, source: "photo", estimated: !0 })));
        }
        if (f.value !== N || ke() !== te || E.value !== ee || ee.photoId !== be || ee.recognition?.requestId !== Se || ee.appliedBatches.includes(T)) return;
        for (const De of Ae) ee.recognition.items[Number(De.entryId)].aiEstimate = De;
        ee.entries.push(...se), ee.appliedBatches.push(T), ee.recognition.confirmed = !0, g.value = "selected", W.photoReportId && (ee.photoReportIds = [.../* @__PURE__ */ new Set([...ee.photoReportIds || [], W.photoReportId])].slice(-16));
      } catch (S) {
        y.value = `未收录食物的 AI 营养估算失败：${S.message}。请核对食物后重试，尚未加入记录。`;
      } finally {
        K.value = !1;
      }
    }
    function le() {
      if (n.saving || !pe.value) return;
      if (y.value = "", P.value.length !== E.value.entries.length) {
        y.value = "请填写每项食物名称，并将克数设为 0.1–5000 克；不需要的项目可删除。";
        return;
      }
      const T = JSON.parse(JSON.stringify(E.value));
      Array.isArray(T.savedEntries) && (T.entries = [...T.savedEntries, ...T.entries], delete T.savedEntries), d("save", T);
    }
    function q(T) {
      g.value = T, matchMedia("(max-width:950px)").matches && Oe(() => _.value?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
    function G(T) {
      const I = ["ArrowRight", "ArrowDown", "End"].includes(T.key) ? "history" : ["ArrowLeft", "ArrowUp", "Home"].includes(T.key) ? "selected" : null;
      I && (T.preventDefault(), q(I), Oe(() => document.getElementById("vb-tab-" + I)?.focus()));
    }
    function H(T) {
      const I = we(T.date);
      return I ? I.status === "complete" && m(I, T, n.profile) ? "报告需更新" : I.status === "pending" ? "分析中" : I.status === "complete" ? "查看 AI 报告" : "重试 AI 分析" : "生成 AI 报告";
    }
    return (T, I) => (a(), l("div", Wc, [
      e("div", Kc, [
        I[8] || (I[8] = e("div", null, [
          e("h1", null, "饮食记录"),
          e("p", null, "填写可食部克数，核对食物，再保存这一天。")
        ], -1)),
        e("label", Yc, [
          F(J, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": I[0] || (I[0] = (N) => f.value = N),
            type: "date",
            max: b(xe)(),
            "aria-label": "饮食记录日期"
          }, null, 8, Xc), [
            [ge, f.value]
          ])
        ])
      ]),
      E.value ? (a(), l("div", Qc, [
        e("aside", Zc, [
          (a(), de(Hc, {
            key: f.value,
            draft: E.value,
            "legacy-photo": z.value?.photo,
            confirming: K.value,
            onConfirm: Ue
          }, null, 8, ["draft", "legacy-photo", "confirming"])),
          e("div", {
            class: $e(["vb-diary-actions", { "has-analysis": z.value }])
          }, [
            e("button", {
              type: "submit",
              form: "vb-diary-form",
              class: "vb-button vb-button-primary vb-save-record",
              disabled: t.saving || !pe.value
            }, [
              M(o(t.saving ? "正在保存…" : "保存记录"), 1),
              F(J, {
                name: "arrow",
                size: 17
              })
            ], 8, ev),
            z.value ? (a(), l("button", {
              key: 0,
              type: "button",
              class: "vb-button vb-button-soft",
              onClick: I[1] || (I[1] = (N) => T.$emit("analysis", f.value))
            }, o(H(z.value)), 1)) : $("", !0),
            y.value ? (a(), l("p", tv, o(y.value), 1)) : $("", !0)
          ], 2),
          e("div", {
            ref_key: "summaryTabs",
            ref: j,
            class: $e(["vb-diary-tabs", { "has-liquid-highlight": b(D) }]),
            role: "tablist",
            "aria-label": "饮食记录摘要",
            onKeydown: G
          }, [
            e("span", {
              ref_key: "summaryLens",
              ref: L,
              class: "vb-segment-liquid",
              "aria-hidden": "true"
            }, null, 512),
            (a(!0), l(B, null, Y([["selected", "本次选择", P.value.length], ["history", "最近记录", t.records.length]], ([N, te, ee]) => (a(), l("button", {
              id: "vb-tab-" + N,
              key: N,
              type: "button",
              role: "tab",
              "aria-selected": g.value === N,
              "aria-controls": "vb-panel-" + N,
              tabindex: g.value === N ? 0 : -1,
              class: $e({ selected: g.value === N }),
              onClick: (be) => q(N)
            }, [
              M(o(te), 1),
              e("span", null, o(ee), 1)
            ], 10, nv))), 128))
          ], 34),
          g.value === "selected" ? (a(), l("section", {
            key: 0,
            id: "vb-panel-selected",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-selected-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-selected",
            tabindex: "0"
          }, [
            e("div", sv, [
              e("div", null, [
                I[9] || (I[9] = e("h2", null, "本次选择", -1)),
                e("p", null, o(f.value), 1)
              ]),
              e("span", av, o(P.value.length) + " 项", 1)
            ]),
            F(Yn, {
              entries: P.value,
              compact: ""
            }, null, 8, ["entries"]),
            P.value.length ? (a(), l("div", lv, [
              (a(!0), l(B, null, Y(P.value, (N) => (a(), l("div", {
                key: N.id
              }, [
                e("span", null, [
                  M(o(N.name), 1),
                  e("small", null, o(b(Tt).find(([te]) => te === N.meal)?.[1]) + o(N.estimated ? " · 估重" : ""), 1)
                ]),
                e("strong", null, [
                  M(o(N.grams), 1),
                  I[10] || (I[10] = e("small", null, " g", -1))
                ])
              ]))), 128))
            ])) : (a(), l("p", ov, "选择食物后，会在这里汇总。"))
          ], 512)) : (a(), l("section", {
            key: 1,
            id: "vb-panel-history",
            ref_key: "asidePanel",
            ref: _,
            class: "vb-glass vb-aside-panel vb-history-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-history",
            tabindex: "0"
          }, [
            e("div", iv, [
              I[11] || (I[11] = e("div", null, [
                e("h2", null, "最近记录"),
                e("p", null, "打开记录或查看历史分析")
              ], -1)),
              F(J, {
                name: "calendar",
                size: 18
              })
            ]),
            t.records.length ? (a(), l("div", rv, [
              (a(!0), l(B, null, Y(t.records.slice(0, 12), (N) => (a(), l("div", {
                key: N.date,
                class: "vb-history-item vb-history-with-ai"
              }, [
                e("button", {
                  type: "button",
                  "aria-label": `打开 ${N.date} 的饮食记录`,
                  onClick: (te) => f.value = N.date
                }, [
                  I[12] || (I[12] = e("span", { class: "vb-status-dot" }, null, -1)),
                  e("span", null, [
                    e("strong", null, o(N.date), 1),
                    e("small", null, o(Object.values(N.foods || {}).filter((te) => Number(te) > 0).length) + " 类食物", 1)
                  ])
                ], 8, uv),
                e("button", {
                  type: "button",
                  class: "vb-history-analysis",
                  onClick: (te) => T.$emit("analysis", N.date)
                }, o(H(N)), 9, dv),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "删除" + N.date + "的记录",
                  onClick: (te) => T.$emit("remove", N.date)
                }, [
                  F(J, {
                    name: "close",
                    size: 14
                  })
                ], 8, cv)
              ]))), 128))
            ])) : (a(), l("p", vv, "你的第一天记录，从今天开始。"))
          ], 512))
        ]),
        e("form", {
          id: "vb-diary-form",
          class: "vb-glass vb-diary-form",
          onSubmit: ze(le, ["prevent"])
        }, [
          e("div", mv, [
            I[13] || (I[13] = e("div", null, [
              e("h2", null, "这一天，吃了什么？"),
              e("p", null, "条目会保留在本地草稿，保存后进入最近记录。")
            ], -1)),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: I[2] || (I[2] = (N) => T.$emit("browse"))
            }, "食物浏览 →")
          ]),
          e("div", pv, [
            e("label", bv, [
              F(J, {
                name: "search",
                size: 18
              }),
              oe(e("input", {
                "onUpdate:modelValue": I[3] || (I[3] = (N) => p.value = N),
                type: "search",
                "aria-label": "搜索记录食物",
                placeholder: "搜索同一食物库，如香蕉、西红柿",
                onKeydown: I[4] || (I[4] = on(ze((N) => O.value[0] && Ie(O.value[0]), ["prevent"]), ["enter"]))
              }, null, 544), [
                [ge, p.value]
              ])
            ]),
            e("label", fv, [
              I[14] || (I[14] = e("span", null, "添加到", -1)),
              oe(e("select", {
                "onUpdate:modelValue": I[5] || (I[5] = (N) => k.value = N),
                "aria-label": "添加食物的餐次"
              }, [
                (a(!0), l(B, null, Y(b(Tt), ([N, te]) => (a(), l("option", {
                  key: N,
                  value: N
                }, o(te), 9, gv))), 128))
              ], 512), [
                [Le, k.value]
              ])
            ])
          ]),
          p.value.trim() ? (a(), l("div", hv, [
            (a(!0), l(B, null, Y(O.value, (N) => (a(), l("button", {
              key: N.key,
              type: "button",
              class: "vb-search-result",
              onClick: (te) => Ie(N)
            }, [
              e("span", null, [
                e("strong", null, o(N.name), 1),
                e("small", null, o(N.state) + " · " + o(N.source ? "数据库样本" : "暂无成分数据"), 1)
              ]),
              F(J, {
                name: "plus",
                size: 17
              })
            ], 8, yv))), 128)),
            O.value.length ? $("", !0) : (a(), l("p", kv, "没有匹配项，可以手动录入；缺失营养数据不会当作 0。")),
            e("button", {
              class: "vb-add-custom-button",
              type: "button",
              onClick: ce
            }, [
              M("手动添加“" + o(p.value) + "”", 1),
              F(J, {
                name: "plus",
                size: 16
              })
            ])
          ])) : $("", !0),
          e("div", wv, [
            e("h3", null, [
              I[15] || (I[15] = M("已选食物 ", -1)),
              e("small", null, o(E.value.entries.length) + " 项", 1)
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: ce
            }, "＋手动添加")
          ]),
          E.value.entries.length ? (a(), l("div", $v, [
            (a(!0), l(B, null, Y(E.value.entries, (N, te) => (a(), l("article", {
              key: N.id,
              class: "vb-diary-entry"
            }, [
              e("div", Cv, [
                N.foodId ? (a(), l("button", {
                  key: 0,
                  type: "button",
                  class: "vb-entry-name",
                  onClick: (ee) => T.$emit("detail", N.foodId)
                }, [
                  M(o(b(gn)(b(ve)[N.foodId]) || N.name), 1),
                  F(J, {
                    name: "chevron",
                    size: 13
                  })
                ], 8, _v)) : (a(), l("input", {
                  key: 1,
                  value: N.name,
                  onInput: (ee) => Ee(N, ee),
                  "aria-label": "手动食物" + (te + 1) + "名称",
                  placeholder: "填写食物名称",
                  maxlength: "100",
                  required: ""
                }, null, 40, Av)),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "移除食物" + (te + 1),
                  onClick: (ee) => _e(te)
                }, [
                  F(J, {
                    name: "close",
                    size: 15
                  })
                ], 8, Sv)
              ]),
              e("p", Iv, [
                M(o(N.foodId ? b(ve)[N.foodId]?.state : N.nutritionSnapshot?.dataType === "ai-estimate" ? "未匹配食物目录" : "未匹配食物目录，尚无成分值") + o(N.estimated ? " · 份量为估算" : ""), 1),
                N.nutritionSnapshot?.dataType === "ai-estimate" ? (a(), l("span", Ev, "含AI估算")) : $("", !0)
              ]),
              F(sa, {
                food: b(ve)[N.foodId],
                onChoose: (ee) => {
                  N.grams = ee, N.estimated = !0;
                }
              }, null, 8, ["food", "onChoose"]),
              e("div", xv, [
                e("label", null, [
                  I[16] || (I[16] = M("可食部重量", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ee) => N.grams = ee,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    required: "",
                    "aria-label": (b(ve)[N.foodId]?.name || N.name || "食物") + "克数"
                  }, null, 8, Uv), [
                    [ge, N.grams]
                  ]),
                  I[17] || (I[17] = e("small", null, "克", -1))
                ]),
                e("label", jv, [
                  I[18] || (I[18] = e("span", null, "餐次", -1)),
                  oe(e("select", {
                    "onUpdate:modelValue": (ee) => N.meal = ee
                  }, [
                    (a(!0), l(B, null, Y(b(Tt), ([ee, be]) => (a(), l("option", {
                      key: ee,
                      value: ee
                    }, o(be), 9, Rv))), 128))
                  ], 8, Dv), [
                    [Le, N.meal]
                  ])
                ])
              ]),
              N.referenceConfirmed === !1 ? (a(), l("p", Nv, [
                I[19] || (I[19] = M("这是历史记录，具体数据库样本尚未确认，不计入营养小计。", -1)),
                b(ve)[N.foodId]?.source ? (a(), l("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  onClick: (ee) => N.referenceConfirmed = !0
                }, "核对后使用此参考样本", 8, Tv)) : (a(), l("button", {
                  key: 1,
                  type: "button",
                  class: "vb-text-button",
                  onClick: I[6] || (I[6] = (ee) => T.$emit("browse"))
                }, "查找具体食物"))
              ])) : $("", !0)
            ]))), 128))
          ])) : (a(), l("p", Pv, "从搜索或下方类别中选择食物，也可以拍照后确认添加。")),
          (a(!0), l(B, null, Y(b(Pn), (N) => (a(), l("details", {
            key: N.key,
            class: "vb-diary-food-group",
            onToggle: (te) => v[N.key] = te.target.open
          }, [
            e("summary", null, [
              F(J, {
                name: b(Bs)[N.key],
                size: 18
              }, null, 8, ["name"]),
              M(o(N.name), 1),
              e("small", null, o(N.items.length) + " 个条目", 1),
              F(J, {
                name: "chevron",
                size: 14
              })
            ]),
            v[N.key] ? (a(), l("div", Ov, [
              (a(!0), l(B, null, Y(N.items.slice(0, h[N.key] || 24), ([te, ee]) => (a(), l("button", {
                key: te,
                type: "button",
                onClick: (be) => Ie(b(ve)[te])
              }, o(ee) + " ＋", 9, zv))), 128)),
              N.items.length > (h[N.key] || 24) ? (a(), l("button", {
                key: 0,
                type: "button",
                onClick: (te) => h[N.key] = (h[N.key] || 24) + 24
              }, "再显示24项", 8, Fv)) : $("", !0)
            ])) : $("", !0)
          ], 40, Mv))), 128)),
          e("label", Lv, [
            I[20] || (I[20] = M("补充备注 ", -1)),
            I[21] || (I[21] = e("span", null, "可选，不发送给 AI", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": I[7] || (I[7] = (N) => E.value.notes = N),
              rows: "3",
              maxlength: "240",
              placeholder: "记录做法、口味或当天的感受…"
            }, null, 512), [
              [ge, E.value.notes]
            ])
          ]),
          e("details", Vv, [
            I[22] || (I[22] = e("summary", null, "查看记录依据", -1)),
            I[23] || (I[23] = e("p", null, "保存所选样本或AI估算快照，未知值不补0。旧记录未保存快照时仍依据原目录计算。", -1)),
            (a(!0), l(B, null, Y(P.value, (N) => (a(), l("p", {
              key: N.id
            }, [
              M(o(N.name) + "：" + o(N.nutritionSnapshot?.source?.name || b(wt)(N.nutritionSnapshot?.estimate?.model) || "原目录数据"), 1),
              N.nutritionSnapshot?.estimate ? (a(), l("span", Bv, " · " + o(N.nutritionSnapshot.estimate.assumption), 1)) : $("", !0)
            ]))), 128))
          ])
        ], 32)
      ])) : $("", !0)
    ]));
  }
}, Gv = { class: "vb-food-card vb-glass" }, Jv = ["aria-label"], Hv = { class: "vb-food-card-copy" }, Wv = { class: "vb-small-label" }, Kv = { key: 0 }, Yv = { key: 0 }, Xv = {
  key: 1,
  class: "vb-food-composition-note"
}, Qv = { class: "vb-food-card-bottom" }, Zv = ["aria-pressed"], xs = {
  __name: "FoodCard",
  props: { food: Object, compared: Boolean },
  emits: ["detail", "compare"],
  setup(t) {
    const s = t;
    me(() => s.food.key, (r) => {
      tt(r).catch(() => {
      });
    }, { immediate: !0 });
    const { photo: n, loading: i, failed: d } = na(() => s.food);
    return (r, u) => (a(), l("article", Gv, [
      e("button", {
        type: "button",
        class: "vb-food-card-open",
        "aria-label": "查看" + t.food.name + "详情",
        onClick: u[0] || (u[0] = (c) => r.$emit("detail", t.food.key))
      }, [
        F(ns, {
          food: t.food,
          photo: b(n),
          loading: b(i),
          failed: b(d),
          class: "vb-food-card-image",
          label: !1
        }, null, 8, ["food", "photo", "loading", "failed"]),
        e("div", Hv, [
          e("span", Wv, o(t.food.categoryName), 1),
          e("h3", null, o(b(gn)(t.food)), 1),
          e("p", null, o(b(ts)(t.food)), 1),
          t.food.source ? (a(), l("dl", Kv, [
            (a(!0), l(B, null, Y(b(ot), (c) => (a(), l("div", {
              key: c.id
            }, [
              e("dt", null, o(c.id === "carbs" ? "碳水" : c.name), 1),
              e("dd", null, [
                M(o(b(ct)(t.food.nutrients[c.id])), 1),
                t.food.nutrients[c.id] != null ? (a(), l("small", Yv, o(c.unit), 1)) : $("", !0)
              ])
            ]))), 128))
          ])) : (a(), l("p", Xv, [
            u[3] || (u[3] = M("按实际配方记录份量", -1)),
            u[4] || (u[4] = e("br", null, null, -1)),
            M(o(b(Ls).estimates?.[t.food.key] ? "已保存AI单值估算 · 查看假设" : "营养数据暂缺 · 可记录份量"), 1)
          ]))
        ])
      ], 8, Jv),
      e("div", Qv, [
        e("span", null, o(t.food.source ? "每 100 克可食部" : "按实际食用份量记录"), 1),
        t.food.source ? (a(), l("button", {
          key: 1,
          type: "button",
          "aria-pressed": t.compared,
          class: $e({ selected: t.compared }),
          onClick: u[2] || (u[2] = (c) => r.$emit("compare", t.food.key))
        }, [
          F(J, {
            name: t.compared ? "check" : "plus",
            size: 13
          }, null, 8, ["name"]),
          M(o(t.compared ? "已选对比" : "加入对比"), 1)
        ], 10, Zv)) : (a(), l("button", {
          key: 0,
          type: "button",
          onClick: u[1] || (u[1] = (c) => r.$emit("detail", t.food.key))
        }, "查看与记录 →"))
      ])
    ]));
  }
}, em = /* @__PURE__ */ JSON.parse(`[{"key":"01","category":"谷类","filename":"category-01.jpg","title":"Whole wheat grain flour being scooped.jpg","author":"Margaret Hoogstrate","sourceUrl":"https://commons.wikimedia.org/wiki/File:Whole_wheat_grain_flour_being_scooped.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"Whole wheat flour being scooped. Because the whole grain is used, darker colored flakes of bran are visible in the flour. Deutsch: Vollkornweizenmehl wird geschöpft. Da das ganze Korn verwendet wird, sind dunkler gefärbte Kleieschüppchen im Mehl sichtbar. Dieses Mehl wurde in einer Mühle in Schiedam in den Niederlanden gemahlen. Es werden keine Konservierungs- oder Zusatzstoffe verwendet. This flo","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Whole_wheat_grain_flour_being_scooped.jpg/960px-Whole_wheat_grain_flour_being_scooped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"02","category":"薯类","filename":"category-02.jpg","title":"Potato (3780830486).jpg","author":"ben dalton from leeds, uk","sourceUrl":"https://commons.wikimedia.org/wiki/File:Potato_(3780830486).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"these are all experiments with a curved paper background and white bin-liner to diffuse natural light from a window. more to come :) &lt;a href=\\"https://creativecommons.org/publicdomain/zero/1.0/\\" rel=\\"noreferrer nofollow\\"&gt;CC0&lt;/a&gt; To the extent possible under law, &lt;a href=\\"http://bendalton.noii.net/\\" rel=\\"noreferrer nofollow\\"&gt;Ben Dalton&lt;/a&gt; has waived all copyright and related or neighbouring rights to this photo. You can link back to this page if you would like to credit Ben for taking the photo, but you don't have to. However, if you would like to embed the copy of this photo that is hosted on Flickr in outside web sites, you must follow &lt;a href=\\"https://www.flickr.com/guidelines.gne\\"&gt;Flickr's hosting guidelines&lt;/a&gt;.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Potato_%283780830486%29.jpg/1280px-Potato_%283780830486%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"03","category":"豆类","filename":"category-03.jpg","title":"Cooked soybeans on plate.jpg","author":"rawpixel","sourceUrl":"https://commons.wikimedia.org/wiki/File:Cooked_soybeans_on_plate.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Cooked soybeans on plate","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cooked_soybeans_on_plate.jpg/960px-Cooked_soybeans_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"04","category":"蔬菜","filename":"category-04.jpg","title":"Basket with vegetables 2017 G1.jpg","author":"George Chernilevsky","sourceUrl":"https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Basket with vegetables. Cucumbers, vegetable marrows and bush pumpkins. Ukraine, Vinnytsia Oblast, Vinnytsia Raion.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Basket_with_vegetables_2017_G1.jpg/960px-Basket_with_vegetables_2017_G1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"05","category":"菌藻","filename":"category-05.jpg","title":"Lentinula edodes 20101113 a.jpg","author":"Batholith (talk)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lentinula_edodes_20101113_a.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Shiitake. Binomial name: Lentinula edodes","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lentinula_edodes_20101113_a.jpg/960px-Lentinula_edodes_20101113_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"06","category":"水果","filename":"category-06.jpg","title":"Assortment of fruit.jpg","author":"Daniel Sone (Photographer)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Assortment_of_fruit.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Title Assortment of Fruit Description An assortment of fruits, including, strawberries, blueberries, pineapple, raspberries, blackberries, grapes and cantaloupe. Topics/Categories Food and Drink Type Color, Photo Source National Cancer Institute","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Assortment_of_fruit.jpg/960px-Assortment_of_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"07","category":"坚果种子","filename":"category-07.jpg","title":"Mixed Nuts (Alabama Extension).jpg","author":"Alabama Extension","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"ACES | Janet Guynn","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mixed_Nuts_%28Alabama_Extension%29.jpg/960px-Mixed_Nuts_%28Alabama_Extension%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"08","category":"畜肉","filename":"category-08.jpg","title":"Raw beef steak, 2011.jpg","author":"Jellaluna","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_beef_steak,_2011.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Rohes Rindersteak.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Raw_beef_steak%2C_2011.jpg/960px-Raw_beef_steak%2C_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"09","category":"禽肉","filename":"category-09.jpg","title":"Raw chicken thighs.jpg","author":"gran","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"פרגיות עוף","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"10","category":"乳类","filename":"category-10.jpg","title":"Milk 2.jpg","author":"Daria-Yakovleva","sourceUrl":"https://commons.wikimedia.org/wiki/File:Milk_2.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"picture of milk in jug and glasses","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Milk_2.jpg/1280px-Milk_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"11","category":"蛋类","filename":"category-11.jpg","title":"6-Pack-Chicken-Eggs.jpg","author":"Evan-Amos","sourceUrl":"https://commons.wikimedia.org/wiki/File:6-Pack-Chicken-Eggs.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A six pack of organic chicken eggs, from a New York CSA. Included is a mix of white and brown eggs in a standard egg crate.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/960px-6-Pack-Chicken-Eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"12","category":"水产","filename":"category-12.jpg","title":"Raw salmon fillets.jpg","author":"FULVIO_TOGNON","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_salmon_fillets.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Raw salmon fillets","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Raw_salmon_fillets.jpg/1280px-Raw_salmon_fillets.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"13","category":"婴幼儿食品","filename":"category-13.jpg","title":"Starting solids - homemade baby food in a bowl.jpg","author":"MAKY.OREL","sourceUrl":"https://commons.wikimedia.org/wiki/File:Starting_solids_-_homemade_baby_food_in_a_bowl.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Homemade baby food, combination of potato puree mixed with mashed salmon and boiled soft pieces of vegetable (parsley) in a plastic bowl with a spoon","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Starting_solids_-_homemade_baby_food_in_a_bowl.jpg/960px-Starting_solids_-_homemade_baby_food_in_a_bowl.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"14","category":"小吃甜饼","filename":"category-14.jpg","title":"Koekjestrommel open.jpg","author":"Pudding4brains","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koekjestrommel_open.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Biscuits Location: Netherlands Keywords: --- nl: Koekjes in koekjestrommel Locatie: Nederland Trefwoorden:","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/8/8c/Koekjestrommel_open.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"},{"key":"15","category":"速食","filename":"category-15.jpg","title":"Lobster instant noodle.jpg","author":"Ruocaled","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lobster_instant_noodle.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"a bowl of instant noodles with lobster.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/960px-Lobster_instant_noodle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"16","category":"无酒精饮料","filename":"category-16.jpg","title":"Orange juice 1 edit1.jpg","author":"Agency of the United States Department of Agriculture Edited Version by: Arad","sourceUrl":"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A glass of Orange juice.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"17","category":"含酒精饮料","filename":"category-17.jpg","title":"Wine being poured into a glass.jpg","author":"Fabio Ingrosso","sourceUrl":"https://commons.wikimedia.org/wiki/File:Wine_being_poured_into_a_glass.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"A red wine being poured into a wine glass to serve","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"18","category":"糖蜂蜜蜜饯","filename":"category-18.jpg","title":"Dipper stick and honey in a jar.jpg","author":"Shixart1985","sourceUrl":"https://commons.wikimedia.org/wiki/File:Dipper_stick_and_honey_in_a_jar.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Dipper stick and honey in a jar","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dipper_stick_and_honey_in_a_jar.jpg/960px-Dipper_stick_and_honey_in_a_jar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"19","category":"油脂","filename":"category-19.jpg","title":"Bottle of olive oil.jpg","author":"margenauer from Pixabay","sourceUrl":"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"A glass bottle of olive oil","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Bottle_of_olive_oil.jpg/960px-Bottle_of_olive_oil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"20","category":"调味","filename":"category-20.jpg","title":"Spices (5466679811).jpg","author":"Jules Morgan from Montreal, Canada","sourceUrl":"https://commons.wikimedia.org/wiki/File:Spices_(5466679811).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"spices","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/e/ed/Spices_%285466679811%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"}]`), tm = { class: "vb-food-hub" }, nm = { class: "vb-page-title" }, sm = ["aria-expanded"], am = { class: "vb-glass vb-food-search-hero" }, lm = { class: "vb-icon-badge" }, om = { class: "vb-food-search-input" }, im = {
  key: 1,
  class: "vb-food-suggestions"
}, rm = ["onClick"], um = { class: "vb-recommended" }, dm = ["onClick"], cm = {
  key: 0,
  class: "vb-glass vb-food-ask"
}, vm = { class: "vb-section-heading" }, mm = {
  key: 0,
  class: "vb-comparison-chips"
}, pm = ["onClick"], bm = { class: "vb-field" }, fm = { class: "vb-ask-bottom" }, gm = ["disabled"], hm = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, ym = {
  key: 2,
  class: "vb-ai-answer"
}, km = {
  key: 0,
  class: "vb-data-note"
}, wm = { class: "vb-answer-foods" }, $m = ["onClick"], Cm = { class: "vb-data-note" }, _m = { class: "vb-data-note" }, Am = {
  key: 1,
  class: "vb-compare-bar"
}, Sm = ["onClick"], Im = {
  key: 2,
  class: "vb-data-note",
  role: "status"
}, Em = { class: "vb-food-results-grid" }, xm = { class: "vb-section-heading vb-category-heading" }, Um = { class: "vb-food-category-grid" }, jm = ["onClick"], Dm = ["src", "alt"], Rm = { class: "vb-food-results-top" }, Nm = { class: "vb-food-filter" }, Tm = { key: 0 }, Pm = ["onClick"], Mm = { key: 1 }, Om = ["value"], zm = { class: "vb-food-results-grid" }, Fm = {
  key: 0,
  class: "vb-glass vb-food-empty"
}, Lm = {
  key: 1,
  class: "vb-food-pagination",
  "aria-label": "食物列表分页"
}, Vm = ["disabled"], Bm = ["disabled"], qm = {
  key: 5,
  class: "vb-food-source-note vb-reference-samples"
}, Gm = { class: "vb-reference-sample-list" }, Jm = ["onClick"], Hm = { key: 0 }, Wm = { class: "vb-food-source-note" }, Km = ["href"], Ym = ["href"], Xm = {
  __name: "FoodBrowserPage",
  emits: ["detail"],
  setup(t) {
    const s = x(""), n = x(""), i = x(""), d = x(""), r = x("relevance"), u = x(1), c = x(!1), m = x([]), v = x(""), h = x(!1), w = x(""), f = x(!1), p = x(null), k = x(""), g = Sn, _ = new Set(Sn.map((le) => le.key)), y = new Set(Oa.map((le) => le.key)), j = Z(() => n.value ? In(n.value).map((le) => le.food).filter((le) => y.has(le.key) && !_.has(le.key)) : []);
    function L(le, q = It.length) {
      return In(le).map((G) => G.food).filter((G) => _.has(G.key)).slice(0, q);
    }
    const D = Z(() => s.value.trim() ? L(s.value, It.length).slice(0, 5) : []), E = (le) => g.filter((q) => q.category === le).length, P = Sn.length, O = [...new Map(["白菜", "西兰花", "西红柿", "胡萝卜", "苹果", "香蕉", "蓝莓", "米饭", "牛奶", "鸡蛋", "豆腐", "鸡胸肉"].map((le) => {
      const q = In(le).map((G) => G.food).filter((G) => _.has(G.key));
      return q.find((G) => G.source) || q[0];
    }).filter(Boolean).map((le) => [le.key, le])).values()], z = Z(() => {
      let le = n.value ? L(n.value) : [...g].sort((q, G) => +!q.source - +!G.source);
      return i.value && (le = le.filter((q) => q.category === i.value)), le;
    }), pe = Z(() => [...new Set(z.value.map((le) => le.subcategory))]), we = Z(() => {
      let le = z.value.filter((q) => !d.value || q.subcategory === d.value);
      if (r.value !== "relevance") {
        const [q, G] = r.value.split(":");
        le = [...le].sort((H, T) => {
          if (q === "name") return H.name.localeCompare(T.name, "zh");
          const I = H.nutrients[q], N = T.nutrients[q];
          return I == null || N == null ? +(I == null) - +(N == null) : (G === "asc" ? 1 : -1) * (I - N);
        });
      }
      return le;
    }), fe = Z(() => Math.max(1, Math.ceil(we.value.length / 12))), K = Z(() => we.value.slice((u.value - 1) * 12, u.value * 12));
    me([d, r], () => u.value = 1);
    function Ie(le = s.value) {
      s.value = le.trim(), n.value = s.value, i.value = "", d.value = "", u.value = 1, c.value = !1;
    }
    function ce(le) {
      i.value = le, n.value = "", s.value = "", d.value = "", u.value = 1, r.value = "relevance";
    }
    function _e() {
      i.value = "", n.value = "", s.value = "", d.value = "", u.value = 1;
    }
    function Ee(le) {
      v.value = "", m.value.includes(le) ? m.value = m.value.filter((q) => q !== le) : m.value.length < 2 ? m.value.push(le) : v.value = "每次选择两种食物进行比较。";
    }
    async function Ue() {
      if (!(f.value || !w.value.trim())) {
        f.value = !0, k.value = "", p.value = null;
        try {
          p.value = await vt("ask", { question: w.value.trim(), foodIds: m.value });
        } catch (le) {
          k.value = le.message;
        } finally {
          f.value = !1;
        }
      }
    }
    return (le, q) => (a(), l("div", tm, [
      e("div", nm, [
        e("div", null, [
          q[14] || (q[14] = e("h1", null, "食物浏览与查询", -1)),
          e("p", null, o(b(P).toLocaleString()) + " 项有照片的食材与菜式，按名称搜索，打开卡片查看营养与来源。", 1)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet",
          "aria-expanded": h.value,
          onClick: q[0] || (q[0] = (G) => h.value = !h.value)
        }, [
          F(J, {
            name: "sparkles",
            size: 17
          }),
          q[15] || (q[15] = M("问 AI", -1))
        ], 8, sm)
      ]),
      e("section", am, [
        e("span", lm, [
          F(J, {
            name: "search",
            size: 23
          })
        ]),
        q[18] || (q[18] = e("div", null, [
          e("h2", null, "今天想了解哪一种食物？")
        ], -1)),
        e("form", {
          class: "vb-food-search-form",
          onSubmit: q[3] || (q[3] = ze((G) => Ie(), ["prevent"]))
        }, [
          e("div", om, [
            F(J, {
              name: "search",
              size: 19
            }),
            oe(e("input", {
              "onUpdate:modelValue": q[1] || (q[1] = (G) => s.value = G),
              type: "search",
              placeholder: "试试香蕉、西红柿、鸡胸肉…",
              "aria-label": "食物查询关键词",
              autocomplete: "off",
              onFocus: q[2] || (q[2] = (G) => c.value = !0)
            }, null, 544), [
              [ge, s.value]
            ]),
            s.value ? (a(), l("button", {
              key: 0,
              type: "button",
              class: "vb-icon-button",
              "aria-label": "清空食物查询",
              onClick: _e
            }, [
              F(J, {
                name: "close",
                size: 15
              })
            ])) : $("", !0),
            c.value && D.value.length ? (a(), l("div", im, [
              (a(!0), l(B, null, Y(D.value, (G) => (a(), l("button", {
                key: G.key,
                type: "button",
                onClick: (H) => Ie(G.name)
              }, [
                M(o(G.name), 1),
                e("small", null, o(G.state), 1)
              ], 8, rm))), 128))
            ])) : $("", !0)
          ]),
          q[16] || (q[16] = e("button", {
            class: "vb-button vb-button-primary",
            type: "submit"
          }, "搜索", -1))
        ], 32),
        e("div", um, [
          q[17] || (q[17] = e("span", null, "推荐搜索", -1)),
          (a(), l(B, null, Y(["香蕉", "白菜", "燕麦", "鸡胸肉", "鸡蛋"], (G) => e("button", {
            key: G,
            type: "button",
            onClick: (H) => Ie(G)
          }, o(G), 9, dm)), 64))
        ])
      ]),
      h.value ? (a(), l("section", cm, [
        e("div", vm, [
          q[19] || (q[19] = e("div", null, [
            e("span", { class: "vb-small-label" }, "以数据库为依据"),
            e("h2", null, "问问 AI，读懂食物数据")
          ], -1)),
          F(J, { name: "sparkles" })
        ]),
        q[23] || (q[23] = e("p", { class: "vb-data-note" }, "问题与相关数据库条目会发送给维衡 AI。数值来自食物库，AI 负责解释。", -1)),
        m.value.length ? (a(), l("div", mm, [
          (a(!0), l(B, null, Y(m.value, (G) => (a(), l("button", {
            key: G,
            type: "button",
            onClick: (H) => Ee(G)
          }, o(b(ve)[G].name) + " ×", 9, pm))), 128))
        ])) : $("", !0),
        e("form", {
          onSubmit: ze(Ue, ["prevent"])
        }, [
          e("label", bm, [
            q[20] || (q[20] = M("你的问题", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": q[4] || (q[4] = (G) => w.value = G),
              maxlength: "600",
              rows: "2",
              placeholder: "100 克香蕉大约有多少热量？或先选两种食物，问问蛋白质的区别。"
            }, null, 512), [
              [ge, w.value]
            ])
          ]),
          e("div", fm, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: q[5] || (q[5] = (G) => w.value = m.value.length === 2 ? "这两种食物的蛋白质有什么区别？" : "100 克香蕉大约有多少热量？")
            }, "填入示例问题"),
            e("button", {
              type: "submit",
              class: "vb-button vb-button-primary",
              disabled: f.value || !w.value.trim()
            }, o(f.value ? "正在查询与分析…" : "发送问题"), 9, gm)
          ])
        ], 32),
        k.value ? (a(), l("p", hm, o(k.value), 1)) : $("", !0),
        p.value ? (a(), l("div", ym, [
          q[21] || (q[21] = e("h3", null, "数据库数值", -1)),
          p.value.database.length ? $("", !0) : (a(), l("p", km, "没有匹配的数据库条目，暂无精确营养数值。")),
          e("div", wm, [
            (a(!0), l(B, null, Y(p.value.database, (G) => (a(), l("button", {
              key: G.id,
              type: "button",
              onClick: (H) => le.$emit("detail", G.id)
            }, [
              e("strong", null, o(G.name) + " →", 1),
              e("span", null, o(G.grams) + " 克可食部 · 热量 " + o(b(ct)(G.portion.energy)) + o(G.portion.energy != null ? " kcal" : "") + " · 蛋白质 " + o(b(ct)(G.portion.protein)) + o(G.portion.protein != null ? " g" : ""), 1),
              e("small", null, o(G.source?.name || "原有目录，暂无成分数据"), 1)
            ], 8, $m))), 128))
          ]),
          q[22] || (q[22] = e("h3", null, "AI 解释", -1)),
          e("p", null, o(p.value.answer.summary), 1),
          e("p", null, o(p.value.answer.explanation), 1),
          e("p", Cm, o(p.value.answer.limitations), 1),
          e("small", _m, o(b(wt)(p.value.model)) + " · " + o(new Date(p.value.generatedAt).toLocaleString()), 1)
        ])) : $("", !0)
      ])) : $("", !0),
      m.value.length ? (a(), l("div", Am, [
        e("span", null, "已选 " + o(m.value.length) + " 种食物", 1),
        (a(!0), l(B, null, Y(m.value, (G) => (a(), l("button", {
          key: G,
          onClick: (H) => Ee(G)
        }, o(b(ve)[G].name) + " ×", 9, Sm))), 128)),
        e("button", {
          class: "vb-text-button",
          onClick: q[6] || (q[6] = (G) => {
            h.value = !0, w.value = "这两种食物的蛋白质有什么区别？";
          })
        }, "问 AI 比较 →")
      ])) : $("", !0),
      v.value ? (a(), l("p", Im, o(v.value), 1)) : $("", !0),
      !i.value && !n.value ? (a(), l(B, { key: 3 }, [
        q[25] || (q[25] = e("div", { class: "vb-section-heading" }, [
          e("div", null, [
            e("h2", null, "常见食物")
          ])
        ], -1)),
        e("div", Em, [
          (a(), l(B, null, Y(O, (G) => F(xs, {
            key: G.key,
            food: G,
            compared: m.value.includes(G.key),
            onDetail: q[7] || (q[7] = (H) => le.$emit("detail", H)),
            onCompare: Ee
          }, null, 8, ["food", "compared"])), 64))
        ]),
        e("div", xm, [
          e("div", null, [
            q[24] || (q[24] = e("h2", null, "按类别探索", -1)),
            e("p", null, o(b(g).length.toLocaleString()) + " 项食材与菜式，每项都有直接展示的真实照片。", 1)
          ])
        ]),
        e("div", Um, [
          (a(!0), l(B, null, Y(b(za).filter((G) => E(G.id) > 0), (G) => (a(), l("button", {
            key: G.id,
            type: "button",
            class: "vb-food-category-card",
            onClick: (H) => ce(G.id)
          }, [
            e("img", {
              src: G.image,
              alt: G.name + "分类示意图",
              loading: "lazy"
            }, null, 8, Dm),
            e("span", null, [
              e("small", null, o(E(G.id).toLocaleString()) + " 种食物", 1),
              e("strong", null, o(G.name), 1),
              e("em", null, [
                M(o(G.description) + " ", 1),
                F(J, {
                  name: "arrow",
                  size: 16
                })
              ])
            ])
          ], 8, jm))), 128))
        ]),
        q[26] || (q[26] = e("p", { class: "vb-photo-library-note" }, "照片已随网站保存。图片作者与许可可以在详情中查看；有可靠成分样本的食物显示营养值，其余保持未知。", -1))
      ], 64)) : (a(), l(B, { key: 4 }, [
        e("div", Rm, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: _e
          }, [
            F(J, {
              name: "back",
              size: 15
            }),
            q[27] || (q[27] = M("分类总览", -1))
          ]),
          e("h2", null, o(i.value ? b(gs)[i.value].name : "“" + n.value + "”的食物照片与营养资料"), 1),
          e("span", null, o(we.value.length.toLocaleString()) + " 个结果 · 每 100 克可食部", 1)
        ]),
        e("div", Nm, [
          pe.value.length <= 10 ? (a(), l("div", Tm, [
            e("button", {
              class: $e({ selected: !d.value }),
              onClick: q[8] || (q[8] = (G) => d.value = "")
            }, "全部", 2),
            (a(!0), l(B, null, Y(pe.value, (G) => (a(), l("button", {
              key: G,
              class: $e({ selected: d.value === G }),
              onClick: (H) => d.value = G
            }, o(G), 11, Pm))), 128))
          ])) : (a(), l("label", Mm, [
            q[29] || (q[29] = M("筛选", -1)),
            oe(e("select", {
              "onUpdate:modelValue": q[9] || (q[9] = (G) => d.value = G),
              "aria-label": "食物类型筛选"
            }, [
              q[28] || (q[28] = e("option", { value: "" }, "全部类型", -1)),
              (a(!0), l(B, null, Y(pe.value, (G) => (a(), l("option", {
                key: G,
                value: G
              }, o(G), 9, Om))), 128))
            ], 512), [
              [Le, d.value]
            ])
          ])),
          e("label", null, [
            q[31] || (q[31] = M("排序", -1)),
            oe(e("select", {
              "onUpdate:modelValue": q[10] || (q[10] = (G) => r.value = G),
              "aria-label": "食物营养指标排序"
            }, [...q[30] || (q[30] = [
              xa('<option value="relevance">默认顺序</option><option value="energy:asc">热量从低到高</option><option value="energy:desc">热量从高到低</option><option value="protein:desc">蛋白质从高到低</option><option value="fiber:desc">膳食纤维从高到低</option><option value="name:asc">名称</option>', 6)
            ])], 512), [
              [Le, r.value]
            ])
          ])
        ]),
        e("div", zm, [
          (a(!0), l(B, null, Y(K.value, (G) => (a(), de(xs, {
            key: G.key,
            food: G,
            compared: m.value.includes(G.key),
            onDetail: q[11] || (q[11] = (H) => le.$emit("detail", H)),
            onCompare: Ee
          }, null, 8, ["food", "compared"]))), 128))
        ]),
        we.value.length ? $("", !0) : (a(), l("div", Fm, [
          F(J, {
            name: "search",
            size: 34
          }),
          q[32] || (q[32] = e("h2", null, "没有找到匹配的食物", -1)),
          q[33] || (q[33] = e("p", null, "试试常见中文名、英文原名或类别名称。", -1)),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: _e
          }, "返回食物总览")
        ])),
        fe.value > 1 ? (a(), l("nav", Lm, [
          e("button", {
            disabled: u.value === 1,
            onClick: q[12] || (q[12] = (G) => u.value--)
          }, "上一页", 8, Vm),
          e("span", null, "第 " + o(u.value) + " / " + o(fe.value) + " 页", 1),
          e("button", {
            disabled: u.value === fe.value,
            onClick: q[13] || (q[13] = (G) => u.value++)
          }, "下一页", 8, Bm)
        ])) : $("", !0)
      ], 64)),
      n.value && j.value.length ? (a(), l("details", qm, [
        e("summary", null, "其他营养数据样本 · " + o(j.value.length.toLocaleString()) + " 条", 1),
        q[34] || (q[34] = e("p", null, "细分品种、品牌和加工状态的原始成分样本仍保留。请按你实际食用的食物选择；这些数据样本可能没有单独配图。", -1)),
        e("div", Gm, [
          (a(!0), l(B, null, Y(j.value.slice(0, 80), (G) => (a(), l("button", {
            key: G.key,
            type: "button",
            onClick: (H) => le.$emit("detail", G.key)
          }, [
            e("strong", null, o(G.name), 1),
            e("span", null, o(G.source?.name || "食物记录目录") + " · 查看数据 →", 1)
          ], 8, Jm))), 128))
        ]),
        j.value.length > 80 ? (a(), l("p", Hm, "当前显示前80条，请增加名称或加工状态关键词缩小范围。")) : $("", !0)
      ])) : $("", !0),
      e("details", Wm, [
        q[35] || (q[35] = e("summary", null, "数据口径与图片署名", -1)),
        q[36] || (q[36] = e("p", null, "营养数据来自 USDA SR28（2016 年 5 月修订，公有领域），展示的是对应品种、生熟和加工状态的数据库样本。原目录中没有准确对应的数据保持缺失，不能视为 0。旧记录需确认具体参考条目后参与营养计算。分类结构参考 HowToEat。食物卡片直接使用固定保存的真实照片，不在用户浏览时自动选择搜索引擎结果。照片与名称关联依据来自具体图片说明、百科食物条目或逐项绑定；作者、来源和许可保留在详情中。食材参考照片不证明营养样本具体品牌或品种；扩展样本保留完整英文描述，中文为食材类别提示；校园混合菜尚无配方时保持营养未知。", -1)),
        q[37] || (q[37] = e("p", null, "碳水采用差减法，含膳食纤维；维 A 为 μg RAE，叶酸为 μg DFE。配方、产地和做法会造成差异。婴幼儿食品类仅为成分查询，不提供婴幼儿膳食推荐。", -1)),
        q[38] || (q[38] = e("p", null, "每项食物照片的作者、原图链接和许可均在食物详情中显示。", -1)),
        q[39] || (q[39] = e("p", null, "分类总览图片：", -1)),
        e("ul", null, [
          (a(!0), l(B, null, Y(b(em), (G) => (a(), l("li", {
            key: G.key
          }, [
            M(o(b(gs)[G.key]?.name) + "：", 1),
            e("a", {
              href: G.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, o(G.title), 9, Km),
            M(" · " + o(G.author) + " · ", 1),
            e("a", {
              href: G.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, o(G.license), 9, Ym),
            M(" · " + o(G.modifications), 1)
          ]))), 128))
        ])
      ])
    ]));
  }
};
function Qm(t) {
  return t instanceof Error ? t.message : "Agent 暂时无法完成，请稍后重试。";
}
function Zm() {
  const t = x(""), s = x((/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE")), n = x("lunch"), i = x(null), d = x(""), r = x(!1), u = x([]);
  async function c(v, h, w = {}) {
    if (r.value) return;
    d.value = "", i.value = null, r.value = !0, u.value = [];
    const f = v ? {
      sex: v.sex,
      age: v.age,
      height: v.height,
      weight: v.weight,
      activity: v.activity,
      ageMonths: v.ageMonths,
      physiologicalStage: v.physiologicalStage
    } : null;
    try {
      i.value = await bl({
        goal: t.value.slice(0, 500),
        date: s.value,
        meal: n.value,
        profile: f,
        conditions: w.conditions,
        recordContext: w.recordContext,
        ...h ? {
          personalization: {
            preferences: h.preferences?.slice(0, 200),
            safetyFlags: h.safetyFlags?.slice(0, 4)
          }
        } : {}
      }, (p) => u.value.push(p));
    } catch (p) {
      d.value = Qm(p);
    } finally {
      r.value = !1;
    }
  }
  function m() {
    i.value = null, d.value = "", u.value = [];
  }
  return { goal: t, date: s, meal: n, response: i, error: d, busy: r, progress: u, run: c, clear: m };
}
const ep = [
  ["花生", "peanut", "peanuts", "groundnut"],
  ["奶", "牛奶", "乳", "乳制品", "奶制品", "dairy", "milk", "cheese", "yogurt", "yoghurt", "cream", "butter"],
  ["蛋", "鸡蛋", "egg", "eggs"],
  ["海鲜", "seafood", "鱼虾蟹贝", "鱼", "虾", "蟹", "贝", "fish", "shrimp", "prawn", "crab", "clam", "oyster", "salmon", "tuna", "cod", "squid", "mussel"],
  ["肉类", "肉", "牛肉", "猪肉", "鸡肉", "羊肉", "禽", "beef", "pork", "chicken", "lamb", "turkey", "duck", "meat"],
  ["香菜", "coriander", "cilantro"],
  ["大豆", "豆制品", "soy", "tofu"],
  ["小麦", "wheat"],
  ["坚果", "nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"]
], Rn = (t, s = 300) => typeof t == "string" ? t.trim().slice(0, s) : "";
function Nn(t = {}) {
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("就餐条件格式不正确。");
  const s = t.budget === null || t.budget === void 0 || t.budget === "" ? null : Number(t.budget);
  if (s !== null && (!Number.isFinite(s) || s <= 0 || s > 1e3)) throw new Error("预算需为0以上、1000元以内。");
  const n = (Array.isArray(t.avoids) ? t.avoids.join("、") : Rn(t.avoids)).split(/[,，、;；\n]+/).map((r) => r.trim().replace(/^(不吃|不要|回避|避免|忌口[:：]?)/, "").trim()).filter(Boolean);
  if (n.length > 12 || n.some((r) => r.length > 30)) throw new Error("回避项最多12项，每项不超过30字。");
  const i = t.availableFoods ?? [];
  if (!Array.isArray(i) || i.length > 12) throw new Error("可选食物最多12项。");
  const d = i.map((r) => {
    const u = ve[r?.foodId], c = Number(r?.grams), m = r?.price === null || r?.price === void 0 || r?.price === "" ? null : Number(r.price);
    if (!u || !Number.isFinite(c) || c < 0.1 || c > 5e3 || m !== null && (!Number.isFinite(m) || m < 0 || m > 1e3)) throw new Error("请核对可选食物、份量和价格。");
    return { foodId: u.key, name: u.name, grams: c, price: m };
  });
  if (new Set(d.map((r) => r.foodId)).size !== d.length) throw new Error("可选食物不能重复，请修改已有条目的份量。");
  return { budget: s, avoids: [...new Set(n)], preferences: Rn(t.preferences, 200), exercise: Rn(t.exercise, 200), availableFoods: d, onlyAvailable: d.length > 0 && t.onlyAvailable !== !1 };
}
function ca(t, s = []) {
  const n = [t?.name, t?.source?.description, ...t?.aliases || []].join(" ").toLowerCase(), i = Yt(n);
  return s.filter((d) => {
    const r = /* @__PURE__ */ new Set([d]);
    for (const u of ep) if (u.some((c) => Yt(c) === Yt(d))) for (const c of u) r.add(c);
    return [...r].some((u) => /^[a-z ]+$/i.test(u) ? new RegExp("\\b" + u.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b", "i").test(n) : i.includes(Yt(u)));
  });
}
function Us(t, s) {
  return !!t && !["13", "17"].includes(t.category) && !ca(t, s.avoids).length && (!s.onlyAvailable || s.availableFoods.some((n) => n.foodId === t.key));
}
const tp = {
  class: "vb-glass vb-agent-card",
  "aria-labelledby": "meal-agent-title"
}, np = { class: "vb-agent-heading" }, sp = { class: "vb-icon-badge" }, ap = { class: "vb-campus-fields" }, lp = ["max", "disabled"], op = ["disabled"], ip = ["value"], rp = ["disabled"], up = ["disabled"], dp = { class: "vb-analysis-tabs" }, cp = ["disabled"], vp = ["disabled", "onClick"], mp = { class: "vb-more-conditions" }, pp = { class: "vb-agent-goal" }, bp = ["disabled"], fp = { class: "vb-campus-fields" }, gp = ["disabled"], hp = ["disabled"], yp = { class: "vb-campus-candidates" }, kp = { class: "vb-candidate-search" }, wp = ["disabled"], $p = ["disabled"], Cp = ["value"], _p = ["disabled"], Ap = { class: "vb-candidate-list" }, Sp = ["onUpdate:modelValue", "disabled"], Ip = ["onUpdate:modelValue", "disabled"], Ep = ["disabled", "onClick"], xp = {
  key: 0,
  class: "vb-agent-context-optin"
}, Up = ["disabled"], jp = { class: "vb-agent-context-optin" }, Dp = ["disabled"], Rp = { class: "vb-agent-context-optin" }, Np = ["disabled"], Tp = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, Pp = { class: "vb-agent-submit-row" }, Mp = ["disabled"], Op = {
  key: 0,
  class: "vb-loading-ring"
}, zp = {
  key: 0,
  class: "vb-agent-progress",
  role: "status",
  "aria-live": "polite"
}, Fp = { key: 0 }, Lp = {
  key: 1,
  class: "vb-agent-error",
  role: "alert"
}, Vp = ["disabled"], Bp = {
  key: 2,
  class: "vb-agent-error",
  role: "status"
}, qp = { key: 0 }, Gp = ["disabled", "onClick"], Jp = {
  key: 3,
  class: "vb-agent-plan"
}, Hp = {
  key: 0,
  class: "vb-data-note"
}, Wp = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, Kp = {
  key: 2,
  class: "vb-agent-decision",
  "aria-label": "Agent 决策依据"
}, Yp = { class: "vb-agent-decision-grid" }, Xp = { key: 0 }, Qp = { key: 1 }, Zp = { class: "vb-agent-plan-heading" }, eb = { class: "vb-eyebrow" }, tb = { key: 3 }, nb = { class: "vb-data-note" }, sb = { key: 0 }, ab = { key: 1 }, lb = { class: "vb-agent-items" }, ob = { class: "vb-agent-item-title" }, ib = ["onClick"], rb = ["onClick"], ub = {
  key: 0,
  class: "vb-candidate-search"
}, db = ["value"], cb = ["disabled", "onClick"], vb = { key: 0 }, mb = { class: "vb-agent-grams" }, pb = ["value", "onInput"], bb = { class: "vb-data-note" }, fb = { class: "vb-agent-evidence" }, gb = { class: "vb-agent-source" }, hb = ["href"], yb = { key: 1 }, kb = { key: 0 }, wb = {
  key: 6,
  class: "vb-agent-decision"
}, $b = {
  key: 7,
  class: "vb-agent-notes"
}, Cb = {
  key: 8,
  class: "vb-agent-notes is-caution"
}, _b = { class: "vb-agent-trace" }, Ab = { class: "vb-agent-confirm" }, Sb = ["disabled"], Ib = {
  __name: "MealPlanningAgent",
  props: { profile: Object, nutrition: Object, preferences: String, flags: Array, records: Array },
  emits: ["confirm"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = qn("pushUndo", () => {
    }), { goal: r, date: u, meal: c, response: m, error: v, busy: h, progress: w, run: f, clear: p } = Zm();
    r.value = "结合我的就餐条件，安排一份食物多样、方便选择的下一餐";
    const k = Ot({ budget: "", avoids: "", preferences: n.preferences || "", exercise: "", availableFoods: [], onlyAvailable: !0 }), g = x(-1), _ = x(""), y = x(!1), j = x(!1), L = x(!0), D = x(!1), E = x(""), P = x(""), O = x(""), z = x(""), pe = [["breakfast", "早餐"], ["lunch", "午餐"], ["dinner", "晚餐"], ["snack", "加餐"]], we = Z(() => O.value.trim() ? fn(O.value, 8) : []), fe = Z(() => kt((n.records || []).find((W) => W.date === u.value))), K = Z(() => m.value?.status === "ready" ? m.value : null), Ie = Z(() => (K.value?.plan.items || []).map((W, R) => ({ id: "agent-" + R, foodId: W.foodId, name: W.name, grams: W.grams, meal: W.meal, group: ve[W.foodId]?.group || "snacks", source: "catalogue", estimated: !0, referenceConfirmed: !0 }))), ce = Z(() => K.value?.cost || null), _e = x(!1);
    let Ee = null, Ue = 0;
    Pe(() => {
      clearTimeout(Ee), Ue++;
    });
    const le = Z(() => !K.value || _e.value || K.value.validation?.valid === !1 || !K.value.confirmationId || !K.value.plan.items.length || ce.value?.status === "over_budget");
    me([r, u, c, k, L, D, () => n.profile, () => n.records], () => {
      !h.value && m.value && p(), y.value = !1;
    }, { deep: !0 }), me(() => n.preferences, (W) => k.preferences = W || "");
    function q() {
      const W = ve[z.value];
      if (E.value = "", !!W) {
        if (k.availableFoods.some((R) => R.foodId === W.key)) {
          E.value = "该食物已在备选中，请直接修改份量。";
          return;
        }
        if (k.availableFoods.length >= 12) {
          E.value = "最多加入12项备选食物。";
          return;
        }
        k.availableFoods.push({ foodId: W.key, name: W.name, grams: 100, price: "" }), z.value = "", O.value = "";
      }
    }
    async function G(W = null) {
      if (He("plan")) return;
      E.value = "", y.value = !1, j.value = !1;
      let R;
      try {
        await tt(k.availableFoods.map((Ae) => Ae.foodId));
        const se = { ...k, availableFoods: k.availableFoods.map((Ae) => ({ ...Ae })) };
        W?.id === "expand_foods" && (se.onlyAvailable = !1), W?.id === "review_avoids" && (se.avoids = ""), W?.id === "review_budget" && (se.budget = ""), P.value = W?.id ? `本次仅按“${W.label}”重解；原条件未改动。` : "", R = Nn(se);
        const ie = R.availableFoods.find((Ae) => ca(ve[Ae.foodId], R.avoids).length);
        if (ie && R.onlyAvailable) throw Error("备选食物“" + ie.name + "”命中回避项，请先移除或修改条件。");
      } catch (se) {
        E.value = se.message;
        return;
      }
      const S = ke();
      await f(n.profile, D.value ? { safetyFlags: (n.flags || []).filter((se) => ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"].includes(se)) } : void 0, { conditions: R, ...L.value ? { recordContext: { date: u.value, entries: fe.value.map((se) => ({ foodId: se.foodId, name: se.name, grams: se.grams, meal: se.meal, referenceConfirmed: se.referenceConfirmed })) } } : {} }), S === ke() && m.value?.status === "ready" && pn(S, "plan");
    }
    function H() {
      le.value || y.value || (y.value = !0, i("confirm", { confirmationId: K.value.confirmationId, date: K.value.date, meal: K.value.meal, items: K.value.plan.items, onResult: (W) => {
        y.value = W.ok, W.ok || (E.value = W.error || "加入草稿失败，请重试。");
      } }));
    }
    function T() {
      const W = K.value;
      if (!W) return;
      j.value = !0, _e.value = !0, W.confirmationId = null, W.validation = { ...W.validation, valid: !1 }, W.cost = null, W.intake = null, W.comparison = [];
      for (const S of W.plan.items) S.portion = { energy: null, protein: null, carbs: null, fat: null };
      const R = ++Ue;
      clearTimeout(Ee), Ee = setTimeout(async () => {
        if (!W.plan.items.length) {
          _e.value = !1, E.value = "方案至少需要一项食物。";
          return;
        }
        try {
          const S = await vt("meal-recalculate", { items: W.plan.items.map((se) => ({ foodId: se.foodId, grams: se.grams })), conditions: W.conditions, profile: n.profile });
          if (R !== Ue || K.value !== W) return;
          W.validation = S.validation, W.cost = S.cost, W.intake = S.intake || null, W.comparison = S.comparison || [], W.confirmationId = S.confirmationId;
          for (const se of W.plan.items) {
            const ie = S.items?.find((Ae) => Ae.foodId === se.foodId);
            ie && Object.assign(se, ie);
          }
          E.value = S.status === "invalid" ? S.validation.errors.join("；") : "";
        } catch (S) {
          R === Ue && (E.value = S.message || "方案重新计算失败，请重试。");
        } finally {
          R === Ue && (_e.value = !1);
        }
      }, 350);
    }
    function I(W, R) {
      !K.value || y.value || (K.value.plan.items[W].grams = Number(R), T());
    }
    function N(W) {
      const R = K.value;
      if (!R || y.value) return;
      const [S] = R.plan.items.splice(W, 1);
      S && (T(), d({ label: "移除方案食物", restore: () => {
        K.value === R && (R.plan.items.splice(W, 0, S), T());
      } }));
    }
    const te = Z(() => {
      let W;
      try {
        W = Nn(k);
      } catch {
        return [];
      }
      return (W.availableFoods.length && W.onlyAvailable ? W.availableFoods.map((S) => ve[S.foodId]) : It).filter((S) => S && !S.__summary && S.source && Us(S, W) && !K.value?.plan.items.some((se) => se.foodId === S.key)).slice(0, 60);
    });
    async function ee(W) {
      const R = _.value, S = K.value, se = ve[R];
      if (!S || !se || !te.value.some((Ae) => Ae.key === R)) return;
      try {
        if (await tt([R]), K.value !== S || !Us(se, Nn(k))) return;
      } catch (Ae) {
        E.value = Ae.message || "食物详情读取失败，请重试。";
        return;
      }
      const ie = S.plan.items[W];
      ie && (S.plan.items[W] = { ...ie, foodId: se.key, name: se.name, portion: { energy: null, protein: null, carbs: null, fat: null }, reason: "用户从符合当前回避条件的目录中替换；份量沿用，请核对。", sourceName: se.source?.name || "", source: se.source?.id || "", missing: ["energy", "protein", "carbs", "fat"].filter((Ae) => typeof se.nutrients?.[Ae] != "number") }, T(), g.value = -1, _.value = "");
    }
    const be = (W) => typeof W == "number" && Number.isFinite(W) ? W.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) : "暂无数据", Se = Z(() => {
      const W = K.value;
      return W ? [W.plan.title, j.value ? "当前调整后的食物与份量" : W.plan.summary, ...(W.plan.cautions || []).slice(0, 2).map((R) => "需要核对：" + R), ...(W.plan.items || []).map((R) => R.name + " " + R.grams + "克")].join("。") : "";
    });
    return (W, R) => (a(), l("section", tp, [
      e("header", np, [
        e("span", sp, [
          F(J, {
            name: "sparkles",
            size: 21
          })
        ]),
        R[15] || (R[15] = e("div", null, [
          e("h2", { id: "meal-agent-title" }, "安排我的下一餐"),
          e("p", null, "说清预算和回避项，结合你的备选食物检索与计算。方案先核对，实际吃过后再记录。")
        ], -1))
      ]),
      e("form", {
        class: "vb-agent-form",
        onSubmit: ze(G, ["prevent"])
      }, [
        e("div", ap, [
          e("label", null, [
            R[16] || (R[16] = M("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": R[0] || (R[0] = (S) => Cn(u) ? u.value = S : null),
              type: "date",
              max: b(xe)(),
              disabled: b(h)
            }, null, 8, lp), [
              [ge, b(u)]
            ])
          ]),
          e("label", null, [
            R[17] || (R[17] = M("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": R[1] || (R[1] = (S) => Cn(c) ? c.value = S : null),
              disabled: b(h)
            }, [
              (a(), l(B, null, Y(pe, ([S, se]) => e("option", {
                key: S,
                value: S
              }, o(se), 9, ip)), 64))
            ], 8, op), [
              [Le, b(c)]
            ])
          ]),
          e("label", null, [
            R[18] || (R[18] = M("预算（元，可选）", -1)),
            oe(e("input", {
              "onUpdate:modelValue": R[2] || (R[2] = (S) => k.budget = S),
              type: "number",
              min: "0.01",
              max: "1000",
              step: "0.01",
              placeholder: "例如20",
              disabled: b(h)
            }, null, 8, rp), [
              [ge, k.budget]
            ])
          ]),
          e("label", null, [
            R[19] || (R[19] = M("不吃的食物", -1)),
            oe(e("input", {
              "onUpdate:modelValue": R[3] || (R[3] = (S) => k.avoids = S),
              maxlength: "300",
              placeholder: "例如花生、香菜，用逗号分开",
              disabled: b(h)
            }, null, 8, up), [
              [ge, k.avoids]
            ])
          ])
        ]),
        e("div", dp, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: b(h),
            onClick: R[4] || (R[4] = (S) => k.budget = "15")
          }, "预算15元", 8, cp),
          (a(), l(B, null, Y(["清淡", "素食偏好"], (S) => e("button", {
            key: S,
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: b(h),
            onClick: (se) => k.preferences = S
          }, o(S), 9, vp)), 64)),
          e("span", null, "已选偏好：" + o(k.preferences || "未设置"), 1)
        ]),
        e("details", mp, [
          R[29] || (R[29] = e("summary", null, "更多条件 · 目标、口味、运动与备选食物", -1)),
          e("label", pp, [
            R[20] || (R[20] = e("span", null, "这餐想怎么安排？", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": R[5] || (R[5] = (S) => Cn(r) ? r.value = S : null),
              rows: "2",
              maxlength: "500",
              disabled: b(h),
              placeholder: "例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐"
            }, null, 8, bp), [
              [ge, b(r)]
            ])
          ]),
          e("div", fp, [
            e("label", null, [
              R[21] || (R[21] = M("口味与饮食偏好", -1)),
              oe(e("input", {
                "onUpdate:modelValue": R[6] || (R[6] = (S) => k.preferences = S),
                maxlength: "200",
                placeholder: "例如清淡、喜欢家常菜",
                disabled: b(h)
              }, null, 8, gp), [
                [ge, k.preferences]
              ])
            ]),
            e("label", null, [
              R[22] || (R[22] = M("运动情况（可选）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": R[7] || (R[7] = (S) => k.exercise = S),
                maxlength: "200",
                placeholder: "例如今天散步；仅作背景，不自动开运动营养处方",
                disabled: b(h)
              }, null, 8, hp), [
                [ge, k.exercise]
              ])
            ])
          ]),
          e("details", yp, [
            R[27] || (R[27] = e("summary", null, "我能买到的食物与价格（可选）", -1)),
            R[28] || (R[28] = e("p", null, "从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。", -1)),
            e("div", kp, [
              oe(e("input", {
                "onUpdate:modelValue": R[8] || (R[8] = (S) => O.value = S),
                "aria-label": "搜索备选食物",
                placeholder: "搜索米饭、鸡肉、豆腐…",
                disabled: b(h),
                onInput: R[9] || (R[9] = (S) => z.value = "")
              }, null, 40, wp), [
                [ge, O.value]
              ]),
              oe(e("select", {
                "onUpdate:modelValue": R[10] || (R[10] = (S) => z.value = S),
                "aria-label": "选择具体食物",
                disabled: b(h) || !we.value.length
              }, [
                R[23] || (R[23] = e("option", {
                  value: "",
                  disabled: ""
                }, "选择具体品种与状态", -1)),
                (a(!0), l(B, null, Y(we.value, (S) => (a(), l("option", {
                  key: S.key,
                  value: S.key
                }, o(S.name), 9, Cp))), 128))
              ], 8, $p), [
                [Le, z.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: b(h) || !z.value,
                onClick: q
              }, "加入备选", 8, _p)
            ]),
            e("div", Ap, [
              (a(!0), l(B, null, Y(k.availableFoods, (S, se) => (a(), l("article", {
                key: S.foodId
              }, [
                e("strong", null, o(S.name), 1),
                e("label", null, [
                  R[24] || (R[24] = M("这份可食部（克）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ie) => S.grams = ie,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    disabled: b(h)
                  }, null, 8, Sp), [
                    [
                      ge,
                      S.grams,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("label", null, [
                  R[25] || (R[25] = M("这份已知价格（元）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ie) => S.price = ie,
                    type: "number",
                    min: "0",
                    max: "1000",
                    step: "0.01",
                    placeholder: "未知则留空",
                    disabled: b(h)
                  }, null, 8, Ip), [
                    [ge, S.price]
                  ])
                ]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  disabled: b(h),
                  onClick: (ie) => k.availableFoods.splice(se, 1)
                }, "移除", 8, Ep)
              ]))), 128))
            ]),
            k.availableFoods.length ? (a(), l("label", xp, [
              oe(e("input", {
                "onUpdate:modelValue": R[11] || (R[11] = (S) => k.onlyAvailable = S),
                type: "checkbox",
                disabled: b(h)
              }, null, 8, Up), [
                [ht, k.onlyAvailable]
              ]),
              R[26] || (R[26] = e("span", null, "仅从这些备选食物中规划", -1))
            ])) : $("", !0)
          ])
        ]),
        e("label", jp, [
          oe(e("input", {
            "onUpdate:modelValue": R[12] || (R[12] = (S) => L.value = S),
            type: "checkbox",
            disabled: b(h)
          }, null, 8, Dp), [
            [ht, L.value]
          ]),
          e("span", null, [
            M("使用所选日期的 " + o(fe.value.length) + " 项已记录食物", 1),
            R[30] || (R[30] = e("small", null, "只发送食物、克数和餐次；备注、照片与聊天不随本次请求发送。", -1))
          ])
        ]),
        e("label", Rp, [
          oe(e("input", {
            "onUpdate:modelValue": R[13] || (R[13] = (S) => D.value = S),
            type: "checkbox",
            disabled: b(h)
          }, null, 8, Np), [
            [ht, D.value]
          ]),
          R[31] || (R[31] = e("span", null, [
            M("本次附带我已选择的安全提醒"),
            e("small", null, "用于提示核对，不生成疾病或特殊生理人群的营养处方。")
          ], -1))
        ]),
        R[32] || (R[32] = e("p", { class: "vb-data-note" }, "点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。", -1)),
        E.value ? (a(), l("p", Tp, o(E.value), 1)) : $("", !0),
        e("div", Pp, [
          F(ss, { kind: "plan" }),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: b(h) || !b(r).trim() || b(He)("plan")
          }, [
            b(h) ? (a(), l("span", Op)) : (a(), de(J, {
              key: 1,
              name: "sparkles",
              size: 16
            })),
            M(o(b(h) ? "正在等待真实检索与计算…" : K.value ? "按当前条件重新规划" : "生成待确认方案"), 1)
          ], 8, Mp)
        ])
      ], 32),
      b(h) || b(w).length ? (a(), l("div", zp, [
        e("div", null, [
          e("strong", null, o(b(h) ? "正在执行；仅展示已完成步骤" : "本次实际执行记录"), 1),
          b(h) ? (a(), l("p", Fp, "模型响应需要一些时间，完成的工具步骤会陆续显示。")) : $("", !0),
          e("ol", null, [
            (a(!0), l(B, null, Y(b(w), (S, se) => (a(), l("li", { key: se }, [
              e("strong", null, o(S.label), 1),
              M(" · " + o(S.resultSummary), 1)
            ]))), 128))
          ])
        ])
      ])) : $("", !0),
      b(v) ? (a(), l("div", Lp, [
        R[33] || (R[33] = e("strong", null, "没有生成可确认方案", -1)),
        e("p", null, o(b(v)), 1),
        e("button", {
          class: "vb-button vb-button-quiet",
          disabled: b(h) || b(He)("plan"),
          onClick: G
        }, "保留条件并重试", 8, Vp)
      ])) : $("", !0),
      b(m)?.status === "needs_evidence" ? (a(), l("div", Bp, [
        e("p", null, o(b(m).message) + " 可展开“我能买到的食物”换一种具体食材。", 1),
        b(m).diagnostic?.conflicts?.length ? (a(), l("p", qp, "当前约束：" + o(b(m).diagnostic.conflicts.join("；")), 1)) : $("", !0),
        (a(!0), l(B, null, Y(b(m).diagnostic?.suggestions || [], (S) => (a(), l("div", {
          key: S.id
        }, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: b(h) || !S.canFindCandidate,
            onClick: (se) => G(S)
          }, o(S.label) + "后重解", 9, Gp),
          e("small", null, o(S.canFindCandidate ? "有目录候选，完整方案仍需重新校验" : "仍无目录候选"), 1)
        ]))), 128))
      ])) : $("", !0),
      K.value ? (a(), l("section", Jp, [
        P.value ? (a(), l("p", Hp, o(P.value), 1)) : $("", !0),
        j.value ? (a(), l("p", Wp, o(_e.value ? "服务端正在按当前份量重新计算；确认暂不可用。" : "修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。") + o(y.value ? "这批方案已加入草稿，请在饮食记录中继续修改。" : ""), 1)) : $("", !0),
        !j.value && K.value.validation ? (a(), l("section", Kp, [
          R[36] || (R[36] = e("h3", null, "Agent 决策卡", -1)),
          e("p", null, o(K.value.nutritionGap?.basis || "本次未提供可用的成人目标"), 1),
          e("div", Yp, [
            e("div", null, [
              R[34] || (R[34] = e("strong", null, "全天剩余", -1)),
              K.value.nutritionGap?.gapAvailable ? (a(), l("ul", Xp, [
                (a(!0), l(B, null, Y(K.value.nutritionGap.metrics, (S) => (a(), l("li", {
                  key: S.id
                }, o(S.name) + "：" + o(S.remaining === null ? "未知" : be(S.remaining) + " " + S.unit), 1))), 128))
              ])) : (a(), l("p", Qp, o(K.value.nutritionGap?.reason), 1))
            ]),
            e("div", null, [
              R[35] || (R[35] = e("strong", null, "工具与校验", -1)),
              e("p", null, "已完成 " + o(K.value.trace.filter((S) => S.tool !== "read_context").length) + " 步工具与校验 · 修复 " + o(K.value.validation.repairCount) + " 轮", 1),
              e("ul", null, [
                (a(!0), l(B, null, Y(K.value.validation.checks, (S) => (a(), l("li", {
                  key: S.id
                }, o(S.label) + "：" + o(S.status === "pass" ? "通过" : S.status === "warn" ? "需核对" : "未通过") + " · " + o(S.detail), 1))), 128))
              ])
            ])
          ])
        ])) : $("", !0),
        e("div", Zp, [
          e("div", null, [
            e("p", eb, "待确认 · " + o(K.value.date) + " · " + o(pe.find((S) => S[0] === K.value.meal)?.[1]), 1),
            e("h3", null, o(K.value.plan.title), 1)
          ]),
          R[37] || (R[37] = e("span", { class: "vb-pill" }, "确认后只加入草稿", -1))
        ]),
        j.value ? $("", !0) : (a(), l("p", tb, o(K.value.plan.summary), 1)),
        F(aa, {
          text: Se.value,
          label: "播报方案摘要"
        }, null, 8, ["text"]),
        e("p", nb, "本次使用 " + o(K.value.contextSummary.itemCount) + " 项已记录食物；" + o(K.value.contextSummary.targetsAvailable ? "已结合档案估算目标" : "档案不完整或不适用成人目标，本次不比较成人配额") + "。记录不保证涵盖全天。", 1),
        ce.value ? (a(), l("div", {
          key: 4,
          class: $e(["vb-campus-cost", { "is-caution": ce.value.status === "over_budget" }])
        }, [
          e("h4", null, o(ce.value.complete ? "按录入价格估算：约 ¥" + be(ce.value.total) : "价格待确认"), 1),
          ce.value.budget !== null ? (a(), l("p", sb, "本餐预算 ¥" + o(ce.value.budget) + " · " + o(ce.value.status === "within_budget" ? "按已录入价格估算在预算内" : ce.value.status === "over_budget" ? "当前份量估算超预算，请调整后再确认" : "价格不完整，暂不能判断是否符合预算"), 1)) : $("", !0),
          ce.value.complete ? $("", !0) : (a(), l("p", ab, "已知价格小计约 ¥" + o(be(ce.value.knownSubtotal)) + "，其余食物未计价。", 1)),
          e("small", null, o(ce.value.basis) + "。" + o(ce.value.availability) + "。", 1)
        ], 2)) : $("", !0),
        e("div", lb, [
          (a(!0), l(B, null, Y(K.value.plan.items, (S, se) => (a(), l("article", {
            key: S.foodId,
            class: "vb-agent-item"
          }, [
            e("div", ob, [
              e("div", null, [
                F(ns, {
                  food: b(ve)[S.foodId],
                  class: "vb-plan-photo",
                  label: !1
                }, null, 8, ["food"]),
                e("h4", null, o(b(gn)(b(ve)[S.foodId])), 1),
                e("small", null, o(b(ts)(b(ve)[S.foodId])), 1),
                e("p", null, o(S.reason), 1)
              ]),
              e("button", {
                type: "button",
                class: "vb-text-button",
                onClick: (ie) => N(se)
              }, "移除", 8, ib)
            ]),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (ie) => {
                g.value = se, _.value = "";
              }
            }, "换一道", 8, rb),
            g.value === se ? (a(), l("div", ub, [
              oe(e("select", {
                "onUpdate:modelValue": R[14] || (R[14] = (ie) => _.value = ie),
                "aria-label": "替换食物"
              }, [
                R[38] || (R[38] = e("option", { value: "" }, "选择符合当前回避条件的食物", -1)),
                (a(!0), l(B, null, Y(te.value, (ie) => (a(), l("option", {
                  key: ie.key,
                  value: ie.key
                }, o(ie.name), 9, db))), 128))
              ], 512), [
                [Le, _.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: !_.value,
                onClick: (ie) => ee(se)
              }, "确认替换", 8, cb),
              te.value.length ? $("", !0) : (a(), l("p", vb, "暂无符合条件的替换项，请修改备选食物后重新规划。"))
            ])) : $("", !0),
            e("label", mb, [
              R[39] || (R[39] = M("可食部估算克数", -1)),
              e("input", {
                value: S.grams,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                onInput: (ie) => I(se, ie.target.value)
              }, null, 40, pb),
              R[40] || (R[40] = M("克", -1))
            ]),
            e("p", bb, "本项费用：" + o(ce.value?.breakdown[se]?.cost == null ? "价格未知" : "约 ¥" + be(ce.value.breakdown[se].cost)), 1),
            e("div", fb, [
              (a(), l(B, null, Y([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (ie) => e("small", {
                key: ie.id
              }, o(ie.name) + " " + o(be(S.portion[ie.id])) + o(S.portion[ie.id] !== null ? " " + ie.unit : ""), 1)), 64))
            ]),
            e("details", gb, [
              R[42] || (R[42] = e("summary", null, "查看这份食物的依据", -1)),
              e("p", null, "状态：" + o(b(ve)[S.foodId]?.state), 1),
              e("p", null, [
                R[41] || (R[41] = M("来源：", -1)),
                b(ve)[S.foodId]?.source ? (a(), l("a", {
                  key: 0,
                  href: b(ve)[S.foodId].source.url,
                  target: "_blank",
                  rel: "noopener"
                }, o(S.sourceName) + " · " + o(S.source), 9, hb)) : (a(), l("span", yb, "暂无可核验成分数据"))
              ]),
              e("p", null, o(b(ve)[S.foodId]?.source?.description), 1),
              R[43] || (R[43] = e("p", null, "每100克可食部 × 当前克数 ÷ 100。克数是规划估算，营养数据不是身体检测结果。", -1)),
              S.missing.length ? (a(), l("p", kb, "缺失指标：" + o(S.missing.join("、")), 1)) : $("", !0)
            ])
          ]))), 128))
        ]),
        j.value ? K.value.intake && !_e.value ? (a(), l("div", wb, [
          R[44] || (R[44] = e("strong", null, "服务端重算小计", -1)),
          (a(), l(B, null, Y([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水化合物", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (S) => e("p", {
            key: S.id
          }, o(S.name) + "：" + o(be(K.value.intake.totals[S.id]?.value)) + " " + o(S.unit) + o(K.value.intake.totals[S.id]?.complete ? "" : " · 数据不完整"), 1)), 64))
        ])) : $("", !0) : (a(), de(Yn, {
          key: 5,
          entries: Ie.value,
          targets: t.nutrition || {},
          compact: "",
          details: ""
        }, null, 8, ["entries", "targets"])),
        R[49] || (R[49] = e("p", { class: "vb-data-note" }, "原始工具记录对应生成时的方案；编辑后以服务端重算为准。本餐占每日目标的比例不能证明全天达标。", -1)),
        !j.value && K.value.plan.suggestions.length ? (a(), l("div", $b, [
          R[45] || (R[45] = e("h4", null, "执行建议", -1)),
          e("ul", null, [
            (a(!0), l(B, null, Y(K.value.plan.suggestions, (S) => (a(), l("li", { key: S }, o(S), 1))), 128))
          ])
        ])) : $("", !0),
        !j.value && K.value.plan.cautions.length ? (a(), l("div", Cb, [
          R[46] || (R[46] = e("h4", null, "需要核对", -1)),
          e("ul", null, [
            (a(!0), l(B, null, Y(K.value.plan.cautions, (S) => (a(), l("li", { key: S }, o(S), 1))), 128))
          ])
        ])) : $("", !0),
        e("details", _b, [
          R[47] || (R[47] = e("summary", null, "原始工具调用与版本", -1)),
          e("ol", null, [
            (a(!0), l(B, null, Y(K.value.trace, (S, se) => (a(), l("li", { key: se }, [
              e("strong", null, o(S.label), 1),
              M(" · " + o(S.inputSummary) + " · " + o(S.resultSummary), 1)
            ]))), 128))
          ]),
          e("small", null, o(b(wt)(K.value.model)) + " · " + o(K.value.dataVersion) + " · " + o(new Date(K.value.generatedAt).toLocaleString("zh-CN")), 1)
        ]),
        F(qs),
        e("div", Ab, [
          R[48] || (R[48] = e("p", null, "仅在确认后加入“本次选择”。实际吃过后，在饮食记录中核对并保存当天记录。", -1)),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: y.value || le.value,
            onClick: H
          }, o(y.value ? "已加入草稿" : "确认并加入饮食草稿"), 9, Sb)
        ])
      ])) : $("", !0)
    ]));
  }
}, Eb = /* @__PURE__ */ Ge(Ib, [["__scopeId", "data-v-d1598ef3"]]), xb = { class: "vb-page-title" }, Ub = {
  key: 0,
  class: "vb-glass vb-plan-context"
}, jb = { class: "vb-glass vb-record-prompt" }, Db = /* @__PURE__ */ pt({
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
    return (s, n) => (a(), l(B, null, [
      e("div", xb, [
        n[4] || (n[4] = e("div", null, [
          e("h1", null, "膳食方案"),
          e("p", null, "结合身体档案、饮食记录与就餐条件，安排更适合自己的下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-soft",
          onClick: n[0] || (n[0] = (i) => s.$emit("navigate", "profile"))
        }, "调整档案与饮食偏好")
      ]),
      t.nutrition ? $("", !0) : (a(), l("section", Ub, [...n[5] || (n[5] = [
        e("div", null, [
          e("h2", null, "可以先选餐，再逐步完善档案"),
          e("p", null, "身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。")
        ], -1)
      ])])),
      F(Eb, {
        profile: t.profile || void 0,
        nutrition: t.nutrition || void 0,
        preferences: t.preferences,
        flags: t.flags,
        records: t.records,
        onConfirm: n[1] || (n[1] = (i) => s.$emit("add-plan", i))
      }, null, 8, ["profile", "nutrition", "preferences", "flags", "records"]),
      e("section", jb, [
        n[6] || (n[6] = e("div", null, [
          e("h3", null, "从下一餐，回到真实记录"),
          e("p", null, "方案不代表已经吃过；食物、配料、价格与实际份量需要你核对。")
        ], -1)),
        e("button", {
          class: "vb-text-button",
          onClick: n[2] || (n[2] = (i) => s.$emit("navigate", "diary"))
        }, "去记录实际饮食 →"),
        e("button", {
          class: "vb-text-button",
          onClick: n[3] || (n[3] = (i) => s.$emit("navigate", "about"))
        }, "查看参考资料 →")
      ])
    ], 64));
  }
}), Rb = { class: "vb-page-title" }, Nb = { class: "vb-glass vb-profile-details" }, Tb = { class: "vb-section-heading" }, Pb = { class: "vb-pill" }, Mb = { key: 0 }, Ob = { key: 1 }, zb = { class: "vb-profile-settings" }, Fb = { class: "vb-glass" }, Lb = { class: "vb-section-heading" }, Vb = { class: "vb-field" }, Bb = ["value"], qb = { class: "vb-glass" }, Gb = { class: "vb-section-heading" }, Jb = ["checked", "onChange"], Hb = {
  __name: "ProfilePage",
  props: { profile: Object, nutrition: Object, flags: Array, preferences: String },
  emits: ["edit", "update:flags", "update:preferences"],
  setup(t, { emit: s }) {
    const n = t, i = Z(() => Gn.find((c) => c.key === n.profile.activity)), d = s, r = ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"];
    function u(c, m, v) {
      d("update:flags", m ? [...v, c] : v.filter((h) => h !== c));
    }
    return (c, m) => (a(), l(B, null, [
      e("div", Rb, [
        m[3] || (m[3] = e("div", null, [
          e("h1", null, "个人档案"),
          e("p", null, "身体档案支持整体跳过。主页支持0—120岁年龄段参考卡片；婴幼儿、青少年和高龄采用对应分组并注明范围，资料缺失时保持未知。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: m[0] || (m[0] = (v) => c.$emit("edit"))
        }, [
          F(J, {
            name: "edit",
            size: 17
          }),
          m[2] || (m[2] = M("修改基础档案", -1))
        ])
      ]),
      e("section", Nb, [
        e("div", Tb, [
          m[4] || (m[4] = e("h2", null, "基础信息", -1)),
          e("span", Pb, o(b(Ne) ? b(tn) === "synced" ? "账号已同步" : "本机保存 · 账号同步状态见账号面板" : "游客本地保存"), 1)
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
          t.profile.age === 0 ? (a(), l("div", Mb, [
            m[7] || (m[7] = e("dt", null, "月龄", -1)),
            e("dd", null, o(t.profile.ageMonths == null || t.profile.ageMonths === "" ? "未填写" : t.profile.ageMonths + " 个月"), 1)
          ])) : $("", !0),
          t.profile.physiologicalStage && t.profile.physiologicalStage !== "general" ? (a(), l("div", Ob, [
            m[8] || (m[8] = e("dt", null, "生理阶段", -1)),
            e("dd", null, o({ pregnant: "孕期", lactating: "哺乳期", special: "需专业评估" }[t.profile.physiologicalStage]), 1)
          ])) : $("", !0),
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
      e("div", zb, [
        e("section", Fb, [
          e("div", Lb, [
            m[13] || (m[13] = e("div", null, [
              e("h2", null, "饮食偏好"),
              e("p", null, "记下喜欢、回避或需要核对的食物")
            ], -1)),
            F(J, { name: "bowl" })
          ]),
          e("label", Vb, [
            m[14] || (m[14] = e("span", { class: "vb-sr-only" }, "饮食偏好备注", -1)),
            e("textarea", {
              value: t.preferences,
              rows: "5",
              maxlength: "200",
              placeholder: "如：偏爱家常菜，不喜欢香菜…",
              onInput: m[1] || (m[1] = (v) => c.$emit("update:preferences", v.target.value))
            }, null, 40, Bb)
          ]),
          m[15] || (m[15] = e("p", { class: "vb-section-note" }, "用于饮食备忘和下一餐默认偏好；显式忌口请在规划中单独填写，不能自动验证过敏原。", -1))
        ]),
        e("section", qb, [
          e("div", Gb, [
            m[16] || (m[16] = e("div", null, [
              e("h2", null, "需要谨慎核对的情况"),
              e("p", null, "可选，用于显示相应安全提醒")
            ], -1)),
            F(J, { name: "shield" })
          ]),
          (a(), l(B, null, Y(r, (v) => e("label", {
            key: v,
            class: "vb-check-row"
          }, [
            e("input", {
              type: "checkbox",
              checked: t.flags.includes(v),
              onChange: (h) => u(v, h.target.checked, t.flags)
            }, null, 40, Jb),
            e("span", null, o(v), 1)
          ])), 64)),
          m[17] || (m[17] = e("p", { class: "vb-section-note" }, "勾选孕期或哺乳期后暂停通用目标，需匹配专门参考；其他标记用于提醒核对，不自动调整处方。", -1)),
          m[18] || (m[18] = e("p", { class: "vb-section-note" }, "保存饮食记录后自动生成 AI 分析；调用按会员页积分规则计费。", -1)),
          m[19] || (m[19] = e("p", { class: "vb-section-note" }, "选择照片后自动识别食物并估算重量，核对后确认加入记录。", -1))
        ])
      ])
    ], 64));
  }
}, Wb = "3.2.0", Kb = {
  version: Wb
}, Yb = `v${Kb.version.replace(/\.0$/, "")}`, Xb = {
  key: 0,
  class: "vb-page-title"
}, Qb = { class: "vb-local-chip" }, Zb = {
  key: 1,
  class: "vb-glass vb-safety-highlight"
}, ef = { class: "vb-safety-grid" }, tf = { class: "vb-icon-badge" }, nf = {
  __name: "SafetyPage",
  props: { flags: Array, embedded: Boolean },
  setup(t) {
    const s = [["leaf", "先从食物搭配开始", "营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。"], ["shield", "补充剂需单独核对", "膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。"], ["activity", "估算不是身体检测", "BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。"], ["lock", "账号保存与隐私", Wn + Kn + " 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。"]];
    return (n, i) => (a(), l(B, null, [
      t.embedded ? $("", !0) : (a(), l("div", Xb, [
        i[1] || (i[1] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "了解边界，安心使用"),
          e("h1", null, "安全中心"),
          e("p", null, "把营养信息作为参考，把自己的实际情况放在前面。")
        ], -1)),
        e("span", Qb, [
          F(J, {
            name: "lock",
            size: 15
          }),
          i[0] || (i[0] = M("本地隐私模式", -1))
        ])
      ])),
      t.flags.length ? (a(), l("section", Zb, [
        F(J, {
          name: "shield",
          size: 25
        }),
        e("div", null, [
          i[2] || (i[2] = e("h2", null, "请让专业人员核对个体需求", -1)),
          e("p", null, "你已标记：" + o(t.flags.join("、")) + "。当前通用目标不覆盖这些特殊情况。", 1)
        ])
      ])) : $("", !0),
      e("div", ef, [
        (a(), l(B, null, Y(s, ([d, r, u]) => e("article", {
          key: r,
          class: "vb-glass"
        }, [
          e("span", tf, [
            F(J, {
              name: d,
              size: 23
            }, null, 8, ["name"])
          ]),
          e("h2", null, o(r), 1),
          e("p", null, o(u), 1)
        ])), 64))
      ]),
      F(qs)
    ], 64));
  }
}, sf = {
  key: 0,
  class: "vb-page-title vb-submission-title"
}, af = { class: "vb-glass vb-submission-hero" }, lf = { class: "vb-submission-hero-copy" }, of = { class: "vb-icon-badge" }, rf = {
  class: "vb-submission-stats",
  "aria-label": "食物数据审计概况"
}, uf = {
  class: "vb-submission-path",
  "aria-label": "产品工作流"
}, df = { class: "vb-submission-step-top" }, cf = { class: "vb-icon-badge" }, vf = ["onClick"], mf = { class: "vb-submission-columns" }, pf = { class: "vb-glass vb-submission-panel" }, bf = { class: "vb-submission-boundary" }, ff = { class: "vb-icon-badge" }, gf = { class: "vb-icon-badge" }, hf = { class: "vb-icon-badge" }, yf = { class: "vb-glass vb-submission-panel" }, kf = { class: "vb-submission-flow" }, wf = { class: "vb-inline-note" }, $f = { class: "vb-glass vb-submission-evidence" }, Cf = { class: "vb-submission-evidence-actions" }, _f = /* @__PURE__ */ pt({
  __name: "SubmissionGuidePage",
  props: {
    embedded: { type: Boolean }
  },
  emits: ["navigate"],
  setup(t) {
    const s = x(!1), n = {
      foodCount: It.length,
      sourcedCount: It.filter((d) => !!d.source?.id).length,
      categories: new Set(It.map((d) => d.category).filter(Boolean)).size
    }, i = [
      { number: "01", title: "查证食物", copy: "按名称、别名和分类检索；查看品种、生熟状态、每 100 克可食部数据和来源。", icon: "search", page: "food", action: "打开食物浏览" },
      { number: "02", title: "生成待确认方案", copy: "Agent 从同一食物库找证据，调用白名单工具读取详情、计算营养并比较目标。", icon: "sparkles", page: "mealplan", action: "打开膳食方案" },
      { number: "03", title: "用户核对并记录", copy: "用户可调整克数、餐次和食物；方案只有确认后才进入本地饮食草稿。", icon: "list", page: "diary", action: "打开饮食记录" },
      { number: "04", title: "回看每日分析", copy: "程序负责汇总营养数值；AI 对当天记录范围、搭配和调整方向作解释。", icon: "report", page: "assessment", action: "查看营养评估" }
    ];
    return (d, r) => (a(), l(B, null, [
      t.embedded ? $("", !0) : (a(), l("div", sf, [
        r[6] || (r[6] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "在线评审入口 · 维衡 AI"),
          e("h1", null, "把营养建议放回真实的一餐"),
          e("p", null, "从可核验的食物数据出发，让 AI 协助理解与规划，并把最终决定留给用户。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: r[0] || (r[0] = (u) => d.$emit("navigate", "mealplan"))
        }, [
          F(J, {
            name: "sparkles",
            size: 17
          }),
          r[5] || (r[5] = M("体验餐食规划 ", -1))
        ])
      ])),
      e("section", af, [
        e("div", lf, [
          e("span", of, [
            F(J, {
              name: "leaf",
              size: 22
            })
          ]),
          r[7] || (r[7] = e("div", null, [
            e("h2", null, "让营养计算有依据，让饮食安排更贴近日常。"),
            e("p", null, "面向全年龄段，以饮食记录和营养摄入计算为核心。记录食物与份量，查看能量、维生素和矿物质的已知合计与参考依据，再结合预算、忌口和偏好安排下一餐。不同年龄按适用条件分析，缺失值不补0。")
          ], -1))
        ]),
        e("div", rf, [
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
      e("section", uf, [
        (a(), l(B, null, Y(i, (u) => e("article", {
          key: u.number,
          class: "vb-glass vb-submission-step"
        }, [
          e("div", df, [
            e("span", null, o(u.number), 1),
            e("span", cf, [
              F(J, {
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
            M(o(u.action), 1),
            F(J, {
              name: "arrow",
              size: 15
            })
          ], 8, vf)
        ])), 64))
      ]),
      e("div", mf, [
        e("section", pf, [
          r[14] || (r[14] = e("h2", null, "哪些由程序决定，哪些由 AI 协助", -1)),
          e("div", bf, [
            e("article", null, [
              e("span", ff, [
                F(J, { name: "chart" })
              ]),
              r[11] || (r[11] = e("div", null, [
                e("h3", null, "程序与食物库"),
                e("p", null, "食物来源、每 100 克可食部营养值、克数换算和已知小计由目录与程序提供。未知数据保持缺失，并明确标注。")
              ], -1))
            ]),
            e("article", null, [
              e("span", gf, [
                F(J, { name: "sparkles" })
              ]),
              r[12] || (r[12] = e("div", null, [
                e("h3", null, "AI 的工作"),
                e("p", null, "AI 用检索证据解释差异、整理餐食方案和提出可读建议。缺失值估算会单独标明为参考范围，不回写食物库。")
              ], -1))
            ]),
            e("article", null, [
              e("span", hf, [
                F(J, { name: "check" })
              ]),
              r[13] || (r[13] = e("div", null, [
                e("h3", null, "用户确认"),
                e("p", null, "餐食方案不会自行保存。用户确认食物、克数和餐次后，才加入本地饮食草稿并由用户保存。")
              ], -1))
            ])
          ])
        ]),
        e("section", yf, [
          r[20] || (r[20] = e("h2", null, "AI 请求与数据保存", -1)),
          e("ol", kf, [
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
              e("span", null, o(b(Wn)) + o(b(Kn)), 1)
            ])
          ]),
          e("p", wf, [
            F(J, {
              name: "info",
              size: 16
            }),
            r[19] || (r[19] = M("AI 建议用于一般饮食管理，不替代医疗诊断或个体化临床建议。", -1))
          ])
        ])
      ]),
      e("section", $f, [
        r[23] || (r[23] = e("div", null, [
          e("h2", null, "数据依据和验证入口"),
          e("p", null, "覆盖率来自仓库内可重复执行的数据审计；接口模拟检查与真实模型调用分开记录，未执行真实调用时不会记作通过。")
        ], -1)),
        e("div", Cf, [
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: r[1] || (r[1] = (u) => d.$emit("navigate", "food"))
          }, [
            F(J, {
              name: "apple",
              size: 16
            }),
            r[21] || (r[21] = M("核对食物来源", -1))
          ]),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: r[2] || (r[2] = (u) => s.value = !0)
          }, [
            F(J, {
              name: "report",
              size: 16
            }),
            r[22] || (r[22] = M("查看报告样例", -1))
          ])
        ])
      ]),
      s.value ? (a(), de(We, {
        key: 1,
        title: "AI 营养报告样例",
        onClose: r[4] || (r[4] = (u) => s.value = !1)
      }, {
        default: Be(() => [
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
            onClick: r[3] || (r[3] = (u) => s.value = !1)
          }, "关闭样例")
        ]),
        _: 1
      })) : $("", !0)
    ], 64));
  }
}), Af = [
  { id: "health-canada-life-stage", title: "Health Canada / NASEM年龄分组参考", version: "2023能量公式及公开RDA/AI表", volume: "能量、维生素和矿物质公开页面", status: "已接入年龄分组公式和部分参考值", scope: "未成年人按年龄/月龄匹配；活动类别近似对应，不作为治疗或婴儿喂养处方", locator: "按年龄段、性别及指标定位；life-stage-references.json保留原始来源链接", units: "能量kcal/天，身高cm、体重kg；营养素g、mg、μg/天", url: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables.html", kind: "人群参考量与公式" },
  { id: "schofield", title: "FAO/WHO/UNU Schofield静息能量公式", version: "Human energy requirements公开附录", volume: "按年龄和性别分组的体重公式", status: "已接入分组公式，明确高龄外推限制", scope: "儿童及高龄仅作参考展示；79岁以上沿用60岁以上组，不宣称已在百岁人群验证", locator: "FAO公开章节中的年龄分组系数", units: "kcal/天，体重kg", url: "https://www.fao.org/4/y5686e/y5686e07.htm", kind: "公式估算" },
  { id: "usda-sr28", title: "USDA National Nutrient Database, SR28", version: "2016年5月修订", volume: "ABBREV 数据文件", status: "已接入营养数据", scope: "对应美国样本，每100克可食部；并非中国食堂配方", locator: "原始NDB ID与英文描述逐条保留", units: "kcal、g、mg、μg；维A RAE、叶酸DFE", url: "https://fdc.nal.usda.gov/download-datasets/", kind: "食物营养数据" },
  { id: "china-food-6", title: "中国食物成分表", version: "标准版第6版", volume: "第一册、第二册，后续录入须确认具体册次", status: "书目已核对，正文及成分数据待授权接入", scope: "具体品种、生熟和加工状态，以实际条目为准", locator: "中国营养学会出版介绍；未录入书中页码或数值", units: "接入时保留原始单位与可食部口径", url: "https://www.cnsoc.org/learnnews/711901200.html", kind: "待接入食物数据" },
  { id: "dri-2023", title: "中国居民膳食营养素参考摄入量", version: "2023版", volume: "中国营养学会公开成人参考表", status: "已接入部分成人公开参考值，未接入整本书", scope: "本产品仅用于一般健康成年人的公开参考分组", locator: "官网表9—14、20—23；各指标以代码映射与来源说明为准", units: "按指标区分g、mg、μg及RAE、DFE", url: "https://www.cnsoc.org/drpostand/", kind: "人群参考量" },
  { id: "guidelines-2022", title: "中国居民膳食指南", version: "2022", volume: "中国营养学会公开八条膳食准则", status: "已接入公开原则摘要，未接入整本书及受限图示", scope: "具体人群需使用对应指南；本产品面向全年龄段，按适用条件匹配参考", locator: "官网公开“2022版平衡膳食八准则”", units: "原则说明；未新增未经核对的定量目标", url: "https://dg.cnsoc.org/newslist_0402_1.htm", kind: "膳食搭配原则" },
  { id: "sport-textbook", title: "运动营养学教材", version: "待确认", volume: "作者、出版社、版次和章节均待提供", status: "待明确具体书目与授权资料，未接入", scope: "暂不提供竞技训练或特殊运动的个体化营养处方", locator: "无已核实章节或页码", units: "未接入定量目标", url: null, kind: "待接入运动营养参考" },
  { id: "mifflin", title: "Mifflin–St Jeor 静息能量预测公式", version: "1990原研究；本产品采用简化表达", volume: "原始论文", status: "已接入公式", scope: "原研究对象19—78岁；18岁显示粗略估算提示，未成年人及高龄采用独立的年龄分组参考并说明限制", locator: "PubMed PMID 2305711", units: "kcal/天；输入kg、cm、岁", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/", kind: "公式估算" }
], Sf = ["食物多样、合理搭配", "吃动平衡，关注健康体重", "关注蔬果、奶类、全谷和大豆", "鱼禽蛋瘦肉适量搭配", "关注盐、油、糖和饮酒", "规律进餐、足量饮水", "会烹会选，阅读食品标签", "分餐与减少浪费"], If = [["EAR", "平均需要量", "不能凭单日记录判断个体缺乏。"], ["RNI", "推荐摄入量", "膳食评价和计划的参考，不是补充剂剂量。"], ["AI", "适宜摄入量", "与RNI的制定依据不同，摄入低于AI不直接证明不足。"], ["UL", "可耐受最高摄入量", "是风险边界，不能作为推荐目标。"]], Ef = {
  class: "vb-glass vb-evidence-panel",
  "aria-labelledby": "reference-title"
}, xf = { class: "vb-reference-list" }, Uf = ["href"], jf = {
  key: 1,
  class: "vb-data-note"
}, Df = { class: "vb-reference-terms" }, Rf = {
  __name: "ReferencePanel",
  setup(t) {
    return (s, n) => (a(), l("section", Ef, [
      n[8] || (n[8] = e("p", { class: "vb-eyebrow" }, "数据依据与适用范围", -1)),
      n[9] || (n[9] = e("h2", { id: "reference-title" }, "每一种依据，都有明确用途", -1)),
      n[10] || (n[10] = e("p", null, "食物成分数据、个人目标和膳食建议分别注明来源。列出参考书目不代表已经接入整本书。", -1)),
      e("div", xf, [
        (a(!0), l(B, null, Y(b(Af), (i) => (a(), l("details", {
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
          i.url ? (a(), l("a", {
            key: 0,
            href: i.url,
            target: "_blank",
            rel: "noopener noreferrer"
          }, "核对公开来源 ↗", 8, Uf)) : (a(), l("p", jf, "等待明确书名、作者、出版社和版本后再核验。"))
        ]))), 128))
      ]),
      e("details", Df, [
        n[4] || (n[4] = e("summary", null, "理解 EAR、RNI、AI 和 UL", -1)),
        (a(!0), l(B, null, Y(b(If), ([i, d, r]) => (a(), l("p", { key: i }, [
          e("strong", null, o(i) + " · " + o(d), 1),
          M("：" + o(r), 1)
        ]))), 128)),
        n[5] || (n[5] = e("p", null, "这些概念用于膳食评价和计划，单日、不完整的记录不能诊断营养缺乏。每天、每周和每100克的口径应分别核对。", -1))
      ]),
      e("details", null, [
        n[6] || (n[6] = e("summary", null, "膳食指南2022公开原则摘要", -1)),
        e("ul", null, [
          (a(!0), l(B, null, Y(b(Sf), (i) => (a(), l("li", { key: i }, o(i), 1))), 128))
        ]),
        n[7] || (n[7] = e("p", { class: "vb-data-note" }, "文字为原则摘要，不复制官方膳食宝塔或餐盘图示；不同人群应采用对应指南。", -1))
      ])
    ]));
  }
}, Nf = {
  class: "vb-glass vb-trial-panel",
  id: "participate",
  "aria-labelledby": "vb-trial-title"
}, Tf = { class: "vb-trial-consent" }, Pf = ["disabled"], Mf = ["onClick"], Of = { class: "vb-trial-actions" }, zf = ["disabled"], Ff = ["disabled"], Lf = { key: 0 }, Vf = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, Bf = {
  __name: "TrialParticipationPanel",
  emits: ["navigate"],
  setup(t) {
    const s = x(!1), n = x(""), i = x(null), d = x(""), r = x(""), u = Z(() => da(i.value)), c = Z(() => i.value && u.value.every((g) => g.done >= g.total)), m = { record: "diary", photo: "diary", plan: "mealplan" };
    function v() {
      i.value = os(window.localStorage, ke()), d.value = i.value?.events.find((g) => g.kind === "feedback")?.feedback || "";
    }
    function h(g) {
      r.value = "";
      try {
        g(), v();
      } catch (_) {
        r.value = _.message || "暂时无法保存试用数据。";
      }
    }
    function w() {
      h(() => rc(window.localStorage, ke(), { consented: s.value, independent: n.value === "yes" ? !0 : n.value === "no" ? !1 : null }));
    }
    function f() {
      h(() => ua(window.localStorage, ke(), "feedback", { feedback: d.value }));
    }
    function p() {
      h(() => {
        uc(window.localStorage, ke()), s.value = !1, n.value = "";
      });
    }
    function k() {
      h(() => {
        const g = URL.createObjectURL(new Blob([dc(i.value)], { type: "text/csv;charset=utf-8" })), _ = document.createElement("a");
        _.href = g, _.download = "维衡AI-本人匿名试用.csv", _.click(), setTimeout(() => URL.revokeObjectURL(g), 1e3);
      });
    }
    return me(Ne, v), Me(() => {
      v(), window.addEventListener("storage", v);
    }), Ms(() => window.removeEventListener("storage", v)), (g, _) => (a(), l("section", Nf, [
      _[8] || (_[8] = e("h2", { id: "vb-trial-title" }, "参与试用", -1)),
      _[9] || (_[9] = e("p", null, "面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。", -1)),
      i.value ? (a(), l(B, { key: 1 }, [
        e("p", null, [
          _[6] || (_[6] = e("strong", null, "匿名编号", -1)),
          M(" " + o(i.value.id), 1)
        ]),
        e("ul", null, [
          (a(!0), l(B, null, Y(u.value, (y) => (a(), l("li", {
            key: y.kind
          }, [
            e("span", null, o(y.label) + " · " + o(Math.min(y.done, y.total)) + " / " + o(y.total), 1),
            m[y.kind] && y.done < y.total ? (a(), l("button", {
              key: 0,
              class: "vb-text-button",
              onClick: (j) => g.$emit("navigate", m[y.kind])
            }, "前往操作", 8, Mf)) : $("", !0)
          ]))), 128))
        ]),
        e("label", null, [
          _[7] || (_[7] = M("实际体验反馈", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": _[2] || (_[2] = (y) => d.value = y),
            rows: "3",
            maxlength: "300",
            placeholder: "哪一步顺利，哪一步让你停下来？"
          }, null, 512), [
            [ge, d.value]
          ])
        ]),
        e("div", Of, [
          e("button", {
            class: "vb-button vb-button-quiet",
            disabled: !d.value.trim(),
            onClick: f
          }, "保存反馈", 8, zf),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: !c.value,
            onClick: k
          }, "导出本人试用 CSV", 8, Ff),
          e("button", {
            class: "vb-text-button",
            onClick: p
          }, "退出并清除本机试用记录")
        ]),
        c.value ? $("", !0) : (a(), l("p", Lf, "完成全部任务后可导出。"))
      ], 64)) : (a(), l(B, { key: 0 }, [
        e("label", Tf, [
          oe(e("input", {
            "onUpdate:modelValue": _[0] || (_[0] = (y) => s.value = y),
            type: "checkbox"
          }, null, 512), [
            [ht, s.value]
          ]),
          _[3] || (_[3] = M("我已了解用途，自愿参加并同意脱敏汇总。", -1))
        ]),
        e("label", null, [
          _[5] || (_[5] = M("本次任务是否由你独立完成？", -1)),
          oe(e("select", {
            "onUpdate:modelValue": _[1] || (_[1] = (y) => n.value = y)
          }, [..._[4] || (_[4] = [
            e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1),
            e("option", { value: "yes" }, "是", -1),
            e("option", { value: "no" }, "否，有人协助", -1)
          ])], 512), [
            [Le, n.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: !s.value || !n.value,
          onClick: w
        }, "开始试用并生成匿名编号", 8, Pf)
      ], 64)),
      r.value ? (a(), l("p", Vf, o(r.value), 1)) : $("", !0)
    ]));
  }
}, qf = /* @__PURE__ */ Ge(Bf, [["__scopeId", "data-v-068d40f8"]]), Gf = { class: "vb-page-title" }, Jf = { class: "vb-about-version" }, Hf = { class: "vb-local-chip" }, Wf = { "aria-labelledby": "about-project-heading" }, Kf = {
  class: "vb-about-safety",
  "aria-labelledby": "about-safety-heading"
}, Yf = {
  class: "vb-glass vb-reset-section",
  "aria-labelledby": "about-reset-heading"
}, Xf = {
  key: 0,
  role: "alert"
}, Qf = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, Zf = { class: "vb-reset-actions" }, eg = ["disabled"], tg = ["disabled"], ng = /* @__PURE__ */ pt({
  __name: "AboutPage",
  props: {
    flags: {}
  },
  emits: ["navigate"],
  setup(t) {
    const s = x(!1), n = x(!1), i = x("");
    function d() {
      try {
        const u = JSON.parse(qe.getItem("weiheng.local.v2") || "{}"), c = { format: "weiheng-profile-food-records-v1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), profile: u.profile || null, records: (Array.isArray(u.records) ? u.records : []).map((h) => ({ date: h.date, entries: h.entries })), scope: "仅当前使用空间的档案及食物记录；不含备注、照片、附件和聊天" }, m = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" })), v = document.createElement("a");
        v.href = m, v.download = "维衡-当前档案与食物记录.json", v.click(), setTimeout(() => URL.revokeObjectURL(m), 1e3);
      } catch {
        i.value = "导出失败，请检查当前浏览器存储权限。";
      }
    }
    async function r() {
      if (!n.value) {
        n.value = !0, i.value = "";
        try {
          await el(), window.location.reload();
        } catch {
          i.value = "清理未完成，部分数据可能已清除。请检查浏览器存储权限，关闭其他旧页面后重试。", n.value = !1;
        }
      }
    }
    return (u, c) => (a(), l(B, null, [
      e("div", Gf, [
        e("div", null, [
          e("h1", null, [
            c[5] || (c[5] = M("关于维衡 AI ", -1)),
            e("span", Jf, o(b(Yb)), 1)
          ]),
          c[6] || (c[6] = e("p", null, "维衡 AI：面向全年龄段的饮食记录与营养分析工具，帮助用户计算能量、宏量营养素、维生素和矿物质摄入，了解饮食结构，并安排下一餐。", -1))
        ]),
        e("span", Hf, [
          c[7] || (c[7] = e("span", { class: "vb-status-dot" }, null, -1)),
          M(o(b(Ne) ? "账号保存 · AI 按需联网" : "游客本地保存 · AI 按需联网"), 1)
        ])
      ]),
      e("section", Wf, [
        c[8] || (c[8] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-project-heading" }, "从食物证据到日常建议")
          ])
        ], -1)),
        F(_f, {
          embedded: "",
          onNavigate: c[0] || (c[0] = (m) => u.$emit("navigate", m))
        })
      ]),
      F(Rf),
      F(qf, {
        onNavigate: c[1] || (c[1] = (m) => u.$emit("navigate", m))
      }),
      e("section", Kf, [
        c[9] || (c[9] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-safety-heading" }, "使用边界与隐私")
          ])
        ], -1)),
        F(nf, {
          flags: t.flags,
          embedded: ""
        }, null, 8, ["flags"]),
        c[10] || (c[10] = e("p", { class: "vb-section-note" }, "系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。", -1))
      ]),
      e("section", Yf, [
        e("div", null, [
          c[11] || (c[11] = e("h2", { id: "about-reset-heading" }, "导出、清除缓存与数据", -1)),
          e("p", null, "导出当前空间的档案与食物记录，不包含备注、照片、附件和聊天。" + o(b(Ne) ? b(Kn) : b(Wn)), 1),
          e("button", {
            class: "vb-text-button",
            onClick: d
          }, "导出档案与食物记录（JSON）"),
          c[12] || (c[12] = e("p", { class: "vb-section-note" }, "重置会删除当前使用空间的档案、记录、草稿、聊天、照片、报告及设置。已登录时同时清除当前账号服务端数据；共用同一游客空间的使用者都会受影响，其他账号空间不清除。", -1)),
          i.value ? (a(), l("p", Xf, o(i.value), 1)) : $("", !0)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet vb-reset-button",
          onClick: c[2] || (c[2] = (m) => s.value = !0)
        }, "清空数据并重置")
      ]),
      s.value ? (a(), de(We, {
        key: 0,
        title: b(Ne) ? "确认清空当前账号数据？" : "确认清空当前游客数据？",
        onClose: c[4] || (c[4] = (m) => !n.value && (s.value = !1))
      }, {
        default: Be(() => [
          e("p", null, "身体档案、饮食记录、草稿、聊天、照片与附件、AI 报告及偏好设置都会被删除，无法撤销。" + o(b(Ne) ? "同时会删除此账号保存在本地网站服务端的档案、饮食记录、草稿、膳食方案、文字对话与照片。" : "") + "重置后需要重新建立档案。", 1),
          c[13] || (c[13] = e("p", null, "仅清理当前浏览器当前使用空间；共用同一访客空间的使用者都会受影响。其他账号空间不清除，同一空间的其他页面也会刷新。", -1)),
          i.value ? (a(), l("p", Qf, o(i.value), 1)) : $("", !0),
          e("div", Zf, [
            e("button", {
              class: "vb-button vb-button-quiet",
              disabled: n.value,
              onClick: c[3] || (c[3] = (m) => s.value = !1)
            }, "取消", 8, eg),
            e("button", {
              class: "vb-button vb-button-primary",
              disabled: n.value,
              onClick: r
            }, o(n.value ? "正在清理…" : "确认清空并重置"), 9, tg)
          ])
        ]),
        _: 1
      }, 8, ["title"])) : $("", !0)
    ], 64));
  }
}), sg = /* @__PURE__ */ Ge(ng, [["__scopeId", "data-v-f289e376"]]), ag = {
  key: 0,
  class: "vb-glass vb-wechat-recharge",
  "aria-labelledby": "wechat-recharge-title"
}, lg = {
  key: 0,
  class: "vb-demo-banner",
  role: "status"
}, og = { id: "wechat-recharge-title" }, ig = { key: 1 }, rg = { key: 2 }, ug = ["disabled"], dg = ["value"], cg = ["disabled"], vg = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, mg = {
  key: 4,
  "aria-live": "polite"
}, pg = {
  key: 0,
  class: "vb-demo-banner"
}, bg = { key: 1 }, fg = { key: 2 }, gg = ["disabled"], hg = ["disabled"], yg = ["src"], kg = ["disabled"], Zt = "演示支付·本地模拟·不真实扣款", wg = {
  __name: "WechatCreditRecharge",
  props: { guest: Boolean },
  emits: ["credited", "availability", "mode"],
  setup(t, { emit: s }) {
    const n = s, i = x(!1), d = x([]), r = x(""), u = x(null), c = x(!1), m = x(!1), v = x("");
    let h = 0, w = !0;
    async function f(L = "", D) {
      const E = await fetch("/api/membership/recharge" + L, { cache: "no-store", ...D ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(D) } : {} }), P = await E.json();
      if (!E.ok) throw Error(P.error || "微信扫码服务暂不可用。");
      return P;
    }
    const p = (L) => new Date(L).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), k = () => ["creating", "pending"].includes(u.value?.status);
    function g() {
      clearTimeout(h), !i.value && w && k() && (h = setTimeout(_, 2500));
    }
    async function _() {
      if (!u.value?.id || m.value || c.value) return;
      const L = u.value.id;
      m.value = !0;
      try {
        const D = await f("/" + L);
        if (!w || u.value?.id !== L) return;
        v.value = "", u.value = { ...u.value, ...D }, D.status === "paid" && n("credited");
      } catch {
        w && u.value?.id === L && (v.value = "暂时无法确认到账状态，请重试查询。");
      } finally {
        m.value = !1, g();
      }
    }
    async function y() {
      if (!(c.value || !r.value)) {
        c.value = !0, v.value = "", clearTimeout(h);
        try {
          u.value = await f("", { packageId: r.value }), u.value.status === "paid" && n("credited"), g();
        } catch (L) {
          v.value = L.message;
        } finally {
          c.value = !1;
        }
      }
    }
    async function j() {
      if (!(c.value || !u.value?.id)) {
        c.value = !0, v.value = "";
        try {
          u.value = { ...u.value, ...await f("/" + u.value.id + "/simulate", {}) }, n("credited");
        } catch (L) {
          v.value = L.message;
        } finally {
          c.value = !1;
        }
      }
    }
    return Me(async () => {
      try {
        const L = await f();
        if (!w) return;
        d.value = L.packages, i.value = L.demo === !0, n("mode", i.value ? "demo" : "production"), n("availability", !!L.available);
      } catch {
      }
    }), Pe(() => {
      w = !1, clearTimeout(h);
    }), (L, D) => !t.guest && d.value.length ? (a(), l("section", ag, [
      i.value ? (a(), l("p", lg, o(Zt))) : $("", !0),
      e("h2", og, o(i.value ? "演示开通会员" : "微信扫码开通会员"), 1),
      i.value ? (a(), l("p", ig, o(Zt) + "。下单后可点击本地模拟确认，验证回调、到账和升档。")) : (a(), l("p", rg, "微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。")),
      e("form", {
        onSubmit: ze(y, ["prevent"])
      }, [
        e("label", null, [
          D[2] || (D[2] = M("选择会员档位 ", -1)),
          oe(e("select", {
            "onUpdate:modelValue": D[0] || (D[0] = (E) => r.value = E),
            required: "",
            disabled: c.value
          }, [
            D[1] || (D[1] = e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1)),
            (a(!0), l(B, null, Y(d.value, (E) => (a(), l("option", {
              key: E.id,
              value: E.id
            }, o(E.label) + " · " + o(b(sn)(E.fen)), 9, dg))), 128))
          ], 8, ug), [
            [Le, r.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: c.value || !r.value
        }, o(i.value ? "创建演示订单" : "生成微信付款码"), 9, cg)
      ], 32),
      v.value ? (a(), l("p", vg, o(v.value), 1)) : $("", !0),
      u.value ? (a(), l("div", mg, [
        i.value ? (a(), l("p", pg, o(Zt) + " · " + o(u.value.status === "paid" ? "演示已完成" : "演示订单"), 1)) : $("", !0),
        u.value.status === "paid" && u.value.startsAt ? (a(), l("p", bg, o(i.value ? "演示回调已验证，会员时段为" : "已支付，会员时段为") + " " + o(p(u.value.startsAt)) + " 至 " + o(p(u.value.endsAt)) + "（北京时间）。", 1)) : u.value.status === "closed" ? (a(), l("p", fg, "该付款单已关闭，可以重新生成。")) : u.value.status === "expired" ? (a(), l(B, { key: 3 }, [
          D[3] || (D[3] = e("p", null, "付款码已过期。如果刚付过款，请先查询支付状态。", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || m.value,
            onClick: _
          }, "查询支付状态", 8, gg)
        ], 64)) : k() && i.value ? (a(), l(B, { key: 4 }, [
          e("p", null, o(Zt) + " · 展示金额 " + o(b(sn)(u.value.fen)) + "。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: c.value,
            onClick: j
          }, "本地模拟确认 · 不真实扣款", 8, hg)
        ], 64)) : k() ? (a(), l(B, { key: 5 }, [
          e("p", null, "请用微信扫一扫，确认金额 " + o(b(sn)(u.value.fen)) + "。支付确认后会显示会员有效期。", 1),
          u.value.qr ? (a(), l("img", {
            key: 0,
            src: u.value.qr,
            width: "240",
            height: "240",
            alt: "微信官方扫码付款码"
          }, null, 8, yg)) : $("", !0),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || m.value,
            onClick: _
          }, "刷新支付状态", 8, kg)
        ], 64)) : $("", !0)
      ])) : $("", !0)
    ])) : $("", !0);
  }
}, $g = /* @__PURE__ */ Ge(wg, [["__scopeId", "data-v-bee6df36"]]), Cg = { class: "vb-membership-page" }, _g = { class: "vb-section-heading" }, Ag = {
  key: 0,
  class: "vb-eyebrow"
}, Sg = ["disabled"], Ig = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Eg = {
  key: 1,
  role: "status"
}, xg = {
  key: 2,
  class: "vb-glass vb-membership-current",
  "aria-label": "当前积分"
}, Ug = { class: "vb-credit-balance" }, jg = { key: 0 }, Dg = { key: 0 }, Rg = ["disabled"], Ng = { key: 1 }, Tg = { key: 0 }, Pg = { key: 1 }, Mg = {
  key: 3,
  class: "vb-data-note"
}, Og = {
  key: 4,
  class: "vb-data-note"
}, zg = {
  key: 5,
  class: "vb-data-note"
}, Fg = ["disabled"], Lg = { class: "vb-data-note" }, Vg = {
  class: "vb-membership-grid",
  role: "radiogroup",
  "aria-label": "选择会员档位"
}, Bg = ["id", "value", "checked", "onChange"], qg = ["for"], Gg = { key: 0 }, Jg = { key: 1 }, Hg = { key: 0 }, Wg = {
  key: 3,
  class: "vb-pill"
}, Kg = ["disabled", "onClick"], Yg = {
  key: 6,
  class: "vb-data-note"
}, Xg = {
  key: 7,
  class: "vb-data-note"
}, Qg = {
  key: 9,
  class: "vb-glass vb-credit-spending",
  "aria-label": "累计积分消耗"
}, Zg = {
  key: 10,
  class: "vb-glass vb-credit-history",
  "aria-labelledby": "credit-history-title"
}, e1 = { class: "vb-data-note" }, t1 = {
  key: 0,
  class: "vb-credit-table"
}, n1 = { key: 1 }, s1 = {
  __name: "MembershipPage",
  setup(t) {
    const s = x(null), n = x(!1), i = x(""), d = x(""), r = x(!1), u = x("production"), c = x(""), m = Z(() => c.value || s.value?.tier || "basic"), v = Z(() => je.value?.balance), h = (y) => new Date(y).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), w = (y) => Number(y).toLocaleString("zh-CN");
    async function f(y) {
      n.value = !0, i.value = "", d.value = "";
      try {
        s.value = await y();
      } catch (j) {
        i.value = j.message || "积分信息暂不可用。";
      } finally {
        n.value = !1;
      }
    }
    const p = () => f(() => Qn(!0));
    function k() {
      return f(async () => {
        const y = await En("/claim");
        return d.value = y.ok ? "今日积分已到账。" : y.reason === "already" ? "今日积分已领取。" : "当前档位按月发放积分。", y;
      });
    }
    function g() {
      return f(async () => {
        const y = await En("/judge-demo");
        return d.value = y.ok ? "评委演示积分已到账。" : "本月评委演示积分已领取。", y;
      });
    }
    const _ = (y) => f(() => En("/demo-tier", { tier: y }));
    return Me(p), (y, j) => (a(), l("section", Cg, [
      e("header", _g, [
        e("div", null, [
          r.value ? $("", !0) : (a(), l("p", Ag, "微信支付暂未开放")),
          j[2] || (j[2] = e("h1", null, "会员与积分", -1)),
          j[3] || (j[3] = e("p", null, "记录、查看、编辑和食物浏览永久免费。已到账积分可累计。", -1))
        ]),
        e("button", {
          class: "vb-button vb-button-soft",
          disabled: n.value,
          onClick: p
        }, "刷新积分", 8, Sg)
      ]),
      i.value ? (a(), l("p", Ig, o(i.value), 1)) : $("", !0),
      d.value ? (a(), l("p", Eg, o(d.value), 1)) : $("", !0),
      s.value ? (a(), l("section", xg, [
        e("div", null, [
          e("p", null, o(s.value.label) + " · 当前积分", 1),
          e("strong", Ug, o(w(v.value ?? s.value.balance)), 1),
          j[4] || (j[4] = e("span", null, " 分", -1)),
          s.value.guest ? (a(), l("p", jg, "游客积分绑定当前浏览器，登录账号可以长期保留账号积分。")) : $("", !0)
        ]),
        s.value.dailyClaim ? (a(), l("div", Dg, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: n.value || !s.value.todayClaimable,
            onClick: k
          }, o(s.value.todayClaimable ? "领取今日积分" : "明日可领"), 9, Rg),
          e("p", null, "每天可领 " + o(s.value.dailyClaim) + " 分，按北京时间计算。当天未领不补发。", 1)
        ])) : (a(), l("div", Ng, [
          e("p", null, "每月自动发放 " + o(w(s.value.monthlyGrant)) + " 分", 1),
          !s.value.membershipEndsAt || s.value.nextGrantAt < s.value.membershipEndsAt ? (a(), l("small", Tg, "下次发放 " + o(h(s.value.nextGrantAt)) + "（北京时间）", 1)) : $("", !0),
          s.value.membershipEndsAt ? (a(), l("p", Pg, "当前会员有效至 " + o(h(s.value.membershipEndsAt)) + "（北京时间）", 1)) : $("", !0)
        ]))
      ])) : $("", !0),
      s.value ? (a(), l("p", Mg, "调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。")) : $("", !0),
      s.value?.tier === "basic" ? (a(), l("div", Og, [
        e("p", null, [
          M("每日可领 " + o(s.value.dailyClaim) + " 分，可用于 " + o(Math.floor(s.value.dailyClaim / b(dt).chat)) + " 次文字问答 或 " + o(Math.floor(s.value.dailyClaim / b(dt).photo)) + " 次照片识别", 1),
          s.value.dailyClaim >= b(dt).plan ? (a(), l(B, { key: 0 }, [
            M(" 或 " + o(Math.floor(s.value.dailyClaim / b(dt).plan)) + " 次膳食方案", 1)
          ], 64)) : (a(), l(B, { key: 1 }, [
            M("；膳食方案需累计积分或升级")
          ], 64)),
          M("。" + o(s.value.todayClaimable ? "今日可领取。" : "今日已领取。"), 1)
        ]),
        e("p", null, [
          j[5] || (j[5] = M("当前余额可负担 ", -1)),
          (a(!0), l(B, null, Y(b(dt), (L, D) => (a(), l("span", {
            key: D,
            class: "vb-credit-price"
          }, o(Math.floor((v.value ?? s.value.balance) / L)) + " 次" + o(b(Nt)[D]), 1))), 128)),
          j[6] || (j[6] = M("，以上次数共享同一余额。", -1))
        ])
      ])) : $("", !0),
      s.value?.judgeDemo ? (a(), l("p", zg, [
        e("span", null, "评委演示积分 · 每月可领 " + o(w(s.value.judgeDemo.amount)) + " 分，按北京时间计算，免费领取。", 1),
        j[7] || (j[7] = M()),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: n.value || !s.value.judgeDemo.claimable,
          onClick: g
        }, o(s.value.judgeDemo.claimable ? "领取评委演示积分" : "本月已领"), 9, Fg)
      ])) : $("", !0),
      e("p", Lg, [
        (a(!0), l(B, null, Y(b(dt), (L, D) => (a(), l("span", {
          key: D,
          class: "vb-credit-price"
        }, o(b(Nt)[D]) + " " + o(L) + " 分/次", 1))), 128))
      ]),
      e("div", Vg, [
        (a(!0), l(B, null, Y(b(Ks), (L, D) => (a(), l("article", {
          key: D,
          class: $e(["vb-glass vb-tier-card", { "is-selected": m.value === D }])
        }, [
          e("input", {
            id: "membership-tier-" + D,
            class: "vb-tier-radio",
            type: "radio",
            name: "membership-tier",
            value: D,
            checked: m.value === D,
            onChange: (E) => c.value = D
          }, null, 40, Bg),
          e("h2", null, [
            e("label", {
              for: "membership-tier-" + D
            }, o(L.label), 9, qg)
          ]),
          L.dailyClaim ? (a(), l("p", Gg, [
            j[8] || (j[8] = e("strong", null, "免费", -1)),
            M(" · 普通用户每日领取 " + o(L.dailyClaim) + " 分", 1)
          ])) : $("", !0),
          L.dailyClaim ? (a(), l("p", Jg, "游客每日可免费领取 " + o(b(dl)) + " 分。", 1)) : (a(), l(B, { key: 2 }, [
            (a(!0), l(B, null, Y(b(vl).filter((E) => E.tier === D), (E) => (a(), l("p", {
              key: E.id
            }, [
              e("strong", null, o(b(sn)(E.fen)), 1),
              M(" / " + o(E.period === "year" ? "年" : "月") + " ", 1),
              E.period === "year" ? (a(), l("span", Hg, " · 年付 " + o(b(Ys) / 10) + " 折", 1)) : $("", !0)
            ]))), 128)),
            e("p", null, "每月 " + o(w(L.monthlyGrant)) + " 积分", 1),
            e("ul", null, [
              (a(!0), l(B, null, Y(b(dt), (E, P) => (a(), l("li", { key: P }, "约 " + o(w(Math.floor(L.monthlyGrant / E))) + " 次" + o(b(Nt)[P]), 1))), 128))
            ])
          ], 64)),
          s.value?.tier === D ? (a(), l("span", Wg, "当前档位")) : s.value?.role === "judge" ? (a(), l("button", {
            key: 4,
            class: "vb-button vb-button-soft",
            disabled: n.value,
            onClick: (E) => {
              c.value = D, _(D);
            }
          }, "切换演示档位", 8, Kg)) : $("", !0)
        ], 2))), 128))
      ]),
      j[13] || (j[13] = e("p", { class: "vb-data-note" }, "约当次数按单价换算，实际以消耗为准。", -1)),
      s.value?.guestPhotos ? (a(), l("p", Yg, "游客累计可免费识别 " + o(s.value.guestPhotos.limit) + " 次照片，当前剩余 " + o(s.value.guestPhotos.remaining) + " 次。每次包含食物、重量与缺失营养补估，不重复扣费；失败不占次数。免费次数绑定当前浏览器的游客身份，不按天重置。", 1)) : $("", !0),
      r.value && s.value?.guest ? (a(), l("p", Xg, o(u.value === "demo" ? "演示支付·本地模拟·不真实扣款。登录后可体验。" : "登录后可扫码开通会员。"), 1)) : $("", !0),
      s.value ? (a(), de($g, {
        key: 8,
        guest: s.value.guest,
        onAvailability: j[0] || (j[0] = (L) => r.value = L),
        onMode: j[1] || (j[1] = (L) => u.value = L),
        onCredited: p
      }, null, 8, ["guest"])) : $("", !0),
      s.value ? (a(), l("section", Qg, [
        j[9] || (j[9] = e("h2", null, "累计已消耗积分", -1)),
        j[10] || (j[10] = e("p", { class: "vb-data-note" }, "按全部流水汇总，扣除调用失败退回。", -1)),
        e("div", null, [
          (a(), l(B, null, Y(["chat", "photo", "plan"], (L) => e("p", { key: L }, [
            M(o(b(Nt)[L]), 1),
            e("strong", null, o(w(s.value.spending?.[L] ?? 0)) + " 分", 1)
          ])), 64))
        ])
      ])) : $("", !0),
      s.value ? (a(), l("section", Zg, [
        j[12] || (j[12] = e("h2", { id: "credit-history-title" }, "积分流水", -1)),
        e("p", e1, "最近 " + o(s.value.ledger.length) + " 条 · 北京时间", 1),
        s.value.ledger.length ? (a(), l("div", t1, [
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
              (a(!0), l(B, null, Y(s.value.ledger, (L) => (a(), l("tr", {
                key: L.id
              }, [
                e("td", null, o(h(L.at)), 1),
                e("td", null, o(b(ml)[L.reason] || L.reason), 1),
                e("td", {
                  class: $e({ "vb-credit-plus": L.delta > 0 })
                }, o(L.delta > 0 ? "+" : "") + o(w(L.delta)), 3),
                e("td", null, o(w(L.balanceAfter)), 1)
              ]))), 128))
            ])
          ])
        ])) : (a(), l("p", n1, "暂无积分流水。"))
      ])) : $("", !0)
    ]));
  }
}, a1 = /* @__PURE__ */ Ge(s1, [["__scopeId", "data-v-6b6b9c16"]]), js = "(?:\\d+(?:\\.\\d+)?|[零〇一二两三四五六七八九十百千点半]+|one|two|three|four|five|six|seven|eight|nine|ten|half)", Ds = "(?:公斤|千克|kg\\b|grams?\\b|克|g\\b|斤|两|毫升|ml\\b|碗|杯|个|只|根|片|份|块)", Rs = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5 }, Mt = { 克: 1, g: 1, gram: 1, grams: 1, 公斤: 1e3, 千克: 1e3, kg: 1e3, 斤: 500, 两: 50 };
function va(t) {
  if (/^[\d.]+$/.test(t)) return Number(t);
  if (Rs[t.toLowerCase()]) return Rs[t.toLowerCase()];
  if (t === "半") return 0.5;
  const s = { 零: 0, "〇": 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  if (/^[零〇一二两三四五六七八九]+$/.test(t)) return Number([...t].map((d) => s[d]).join(""));
  if (/[百千][一二两三四五六七八九]$/.test(t)) return NaN;
  if (t.includes("点")) {
    const [d, r] = t.split("点");
    return va(d) + +("0." + [...r].map((u) => s[u]).join(""));
  }
  let n = 0, i = 0;
  for (const d of t)
    if (d in s) i = s[d];
    else if ({ 十: 10, 百: 100, 千: 1e3 }[d])
      n += (i || 1) * { 十: 10, 百: 100, 千: 1e3 }[d], i = 0;
    else return NaN;
  return n + i;
}
function l1(t) {
  return t.replace(/^(?:帮我记录|记录一下|记录|我|今天|昨天|早上|中午|晚上|早餐|早饭|午餐|午饭|晚餐|晚饭|加餐|吃了|吃过|吃|喝了|喝|还有|再加|加了|了|和|的|是|I\s+ate|I\s+had|of)\s*/gi, "").trim().replace(/[。.!！?？]+$/, "").trim();
}
const Ns = "hello|hi|hey|你好|您好|哈喽|哈啰|哈罗|嗨|嘿|大家好|早上好|晚上好|谢谢|thank\\s+you|thanks", o1 = new RegExp("^(?:(?:" + Ns + ")(?=$|[\\s,，、。.!！:：;；]|" + Ns + "|我|今天|记录|帮我|吃|喝)[\\s,，、。.!！:：;；]*)+", "i");
function i1(t) {
  const s = t.replace(o1, "");
  return s !== t && (!s || /^(?:我|今天|昨天|早上|中午|晚上|早餐|午餐|晚餐|记录|帮我|吃|喝|I\s+(?:ate|had|drank)\b)/i.test(s)) ? s : t;
}
const en = (t) => {
  let s;
  t = t.trim();
  do
    s = t, t = l1(i1(t));
  while (s !== t);
  return t.replace(/(?:吃了|吃过|喝了|喝过)$/, "").replace(/\s*(?:谢谢|麻烦了|就这些|就是这些|thanks|thank you)[。.!！]*$/i, "").trim();
};
function Ts(t, s, n) {
  if (n in Mt) return { grams: s * Mt[n], estimated: !1, basis: `录音重量：${s}${n}` };
  if (/毫升|ml/.test(n)) return { grams: null, estimated: !0, basis: `录音为 ${s}${n}，请核对并填写重量；不把体积直接当作克数。` };
  let i = null;
  return /^(?:(?:白|熟|蒸|煮熟的?)?米饭|(?:cooked )?rice)$/i.test(t) && n === "碗" ? i = 150 : /^(?:(?:烤|卤|炸|煮)?鸡(?:大|小)?腿|chicken\s+(?:legs?|drumsticks?)|drumsticks?)$/i.test(t) && /个|只/.test(n) ? i = 100 : /^(?:鸡蛋|水煮蛋|水煮鸡蛋|煮鸡蛋|煎鸡蛋|eggs?)$/i.test(t) && /个|只/.test(n) ? i = 50 : /^(?:香蕉|bananas?)$/i.test(t) && /根|个/.test(n) ? i = 100 : /^(?:牛奶|milk)$/i.test(t) && n === "杯" && (i = 200), { grams: i === null ? null : Math.round(s * i * 10) / 10, estimated: !0, basis: i === null ? `录音份量：${s}${n}，请补充可食部克数。` : `份量估算：${s}${n} × ${i} 克可食部；大小、生熟和骨皮需核对。` };
}
function r1(t) {
  const s = String(t || "").trim().slice(0, 1200), n = [], i = [], d = /早餐|早饭|早上/.test(s) ? "breakfast" : /午饭|午餐|中午/.test(s) ? "lunch" : /晚饭|晚餐|晚上/.test(s) ? "dinner" : "unspecified";
  if (/[?？]|多少|怎么|如何|够不够|(?:不要|别|不)记录|删除|修改|改成|明天|计划|安排|准备|\b(?:what|how|tomorrow)\b/i.test(s)) return { items: [], meal: d, warning: "" };
  /昨天|前天/.test(s) && i.push("原文提到过去日期，请核对卡片日期。");
  const r = s.replace(new RegExp("(" + js + ")\\s+(?=(?:eggs?|bananas?|chicken\\s+(?:legs?|drumsticks?))\\b)", "gi"), "$1个");
  let u = !1;
  for (let c of r.split(/[,，、;；\n]|还有|以及|和|然后|\s+and\s+/i)) {
    const m = /记录|吃|喝|\bI\s+(?:ate|had|drank)\b/i.test(c);
    if (/(?:没|没有|未|还没|不)(?:吃|喝)|不要|别吃|别喝/i.test(c)) {
      i.push("未加入否定或未食用的描述。");
      continue;
    }
    if (new RegExp("(?:[-−]\\s*\\d+(?:\\.\\d+)?|负[零一二两三四五六七八九十百千点\\d]+)\\s*" + Ds, "i").test(c)) {
      i.push("未采用负数份量，请核对原文。");
      continue;
    }
    const v = c.match(/吃了|吃过|喝了|喝过|I\s+ate|I\s+had|I\s+drank/i);
    if (v) {
      const g = en(c.slice(0, v.index));
      c = (g && !/跑|步|运动|训练|饭后|之后|以后|刚才|刚刚/.test(g) ? g : "") + c.slice(v.index + v[0].length);
    }
    if (/跑|步行|走路|训练|运动/.test(c) && /公里|千米|分钟|小时/.test(c)) continue;
    const h = [...c.matchAll(new RegExp("(" + js + ")\\s*(" + Ds + ")(半)?", "gi"))].filter((g) => !g.index || !/[a-z0-9]/i.test(c[g.index - 1]));
    if (!h.length) {
      const g = en(c);
      g && (m || u) && g.length < 60 && (n.push({ name: g, foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), u = !0);
      continue;
    }
    const w = n.length;
    let f = !1, p = null, k = !1;
    h.forEach((g, _) => {
      const y = en(c.slice(_ ? h[_ - 1].index + h[_ - 1][0].length : 0, g.index)), j = en(c.slice(g.index + g[0].length, h[_ + 1]?.index ?? c.length)), L = (_ === 0 || f) && !!y, D = L ? y : j, E = g[2].toLowerCase(), P = va(g[1].toLowerCase()) + (g[3] ? 0.5 : 0);
      if (p && !j && Number.isFinite(P) && (k && E in Mt && (!y || y === p.name) || p.grams === null && y.endsWith(p.name))) {
        Object.assign(p, Ts(p.name, P, E)), k = !(E in Mt);
        return;
      }
      if (f = L, !D || D.length > 80 || /[?？]/.test(D) || Number.isFinite(P) && P <= 0) return;
      const O = D.match(/^(米饭|白米饭)(清炒西兰花|西兰花|红烧排骨|鸡腿|鸡蛋)$/);
      n.push({ name: O ? O[1] : D, foodId: "", ...Number.isFinite(P) ? Ts(O ? O[1] : D, P, E) : { grams: null, estimated: !0, basis: `数量“${g[1]}”含义不明确，请核对克数。` } }), O && n.push({ name: O[2], foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), p = n.at(-1), k = !(E in Mt);
    }), n.length > w && (u = !0);
  }
  return n.length > 12 && i.push("最多展示 12 项，请分次确认剩余食物。"), { items: n.slice(0, 12), meal: d, warning: [...new Set(i)].join(" ") };
}
const u1 = /* @__PURE__ */ new Map([["rice", "米饭"], ["eggs", "鸡蛋"], ["egg", "鸡蛋"], ["milk", "牛奶"], ["chicken leg", "鸡腿"], ["chicken legs", "鸡腿"], ["drumstick", "鸡腿"], ["drumsticks", "鸡腿"]]);
function d1(t) {
  const s = String(t || "").trim(), n = u1.get(s.toLowerCase()) || s;
  return n ? fn(n, 30).filter((i) => n === "鸡腿" ? /^鸡(?:大|小)?腿(?:肉)?(?:[（(，,]|$)/.test(i.name) : n === "米饭" ? /^(?:白|熟|蒸|煮熟的?)?米饭(?:[（(，,]|$)/.test(i.name) : n === "鸡蛋" ? /^鸡蛋(?:[（(，,]|$)/.test(i.name) : i.name.toLowerCase().includes(n.toLowerCase())).slice(0, 8) : [];
}
const c1 = { class: "vb-voice-transcript" }, v1 = ["disabled"], m1 = ["disabled"], p1 = {
  key: 0,
  role: "status"
}, b1 = { class: "vb-voice-card-meta" }, f1 = ["max", "disabled"], g1 = ["disabled"], h1 = ["value"], y1 = {
  key: 1,
  role: "status"
}, k1 = {
  key: 2,
  class: "vb-muted-empty"
}, w1 = { class: "vb-voice-candidates" }, $1 = { class: "vb-voice-candidate-fields" }, C1 = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], _1 = ["onUpdate:modelValue", "disabled", "aria-label"], A1 = ["disabled", "aria-label", "onClick"], S1 = ["onUpdate:modelValue", "disabled", "aria-label"], I1 = ["value"], E1 = { class: "vb-voice-estimated" }, x1 = ["onUpdate:modelValue", "disabled"], U1 = ["disabled"], j1 = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, D1 = { class: "vb-voice-card-actions" }, R1 = ["disabled"], N1 = ["disabled"], T1 = {
  __name: "VoiceRecordCard",
  props: { transcript: String, date: String },
  emits: ["close", "confirm", "saved"],
  setup(t, { emit: s }) {
    const n = t, i = s, d = x(n.transcript || ""), r = x(""), u = x(n.date || xe()), c = x("unspecified"), m = x([]), v = x(""), h = x(""), w = x(!1), f = ke(), p = crypto.randomUUID();
    let k = !1;
    Pe(() => {
      k = !0;
    });
    function g() {
      const D = r1(d.value);
      m.value = D.items, c.value = D.meal, v.value = D.warning, r.value = d.value, h.value = "";
    }
    g();
    const _ = Z(() => d.value !== r.value), y = Z(() => !_.value && Xe(u.value) && u.value <= xe() && m.value.length > 0 && m.value.every((D) => D.name.trim() && Number(D.grams) >= 0.1 && Number(D.grams) <= 5e3));
    function j(D) {
      D.foodId = "", D.estimated = !0, D.basis = "名称已修改，请重新核对可食部克数。";
    }
    async function L() {
      if (!(w.value || !y.value)) {
        w.value = !0, h.value = "";
        try {
          const D = m.value.map((P) => ({ ...P, grams: Number(P.grams) })), E = D.map((P) => P.foodId).filter(Boolean);
          if (E.length && await tt(E), k) return;
          if (ke() !== f) throw Error("账号已切换，请重新确认语音记录。");
          i("confirm", { confirmationId: p, actor: f, date: u.value, meal: c.value, items: D, onResult: (P) => {
            w.value = !1, P.ok ? i("saved") : h.value = P.error || "保存未完成，请保留此卡后重试。";
          } });
        } catch (D) {
          w.value = !1, h.value = D.message || "未能读取食物详情，请重试。";
        }
      }
    }
    return (D, E) => (a(), de(We, {
      title: "语音待确认记录",
      wide: "",
      onClose: E[5] || (E[5] = (P) => D.$emit("close"))
    }, {
      default: Be(() => [
        E[13] || (E[13] = e("p", { class: "vb-voice-card-intro" }, "核对后才写入日记。按个、碗换算的重量是估算；未选择具体目录食物时，营养成分保持未知。", -1)),
        e("label", c1, [
          E[6] || (E[6] = M("识别原文", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": E[0] || (E[0] = (P) => d.value = P),
            maxlength: "1200",
            rows: "2",
            disabled: w.value,
            "aria-label": "修正语音识别原文"
          }, null, 8, v1), [
            [ge, d.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: w.value,
          onClick: g
        }, "按修正文字重新解析", 8, m1),
        _.value ? (a(), l("p", p1, "识别原文已修改，请先重新解析后确认，避免写入旧候选。")) : $("", !0),
        e("div", b1, [
          e("label", null, [
            E[7] || (E[7] = M("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[1] || (E[1] = (P) => u.value = P),
              type: "date",
              max: b(xe)(),
              disabled: w.value,
              "aria-label": "语音记录日期"
            }, null, 8, f1), [
              [ge, u.value]
            ])
          ]),
          e("label", null, [
            E[8] || (E[8] = M("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": E[2] || (E[2] = (P) => c.value = P),
              disabled: w.value,
              "aria-label": "语音记录餐次"
            }, [
              (a(!0), l(B, null, Y(b(Tt), ([P, O]) => (a(), l("option", {
                key: P,
                value: P
              }, o(O), 9, h1))), 128))
            ], 8, g1), [
              [Le, c.value]
            ])
          ])
        ]),
        v.value ? (a(), l("p", y1, o(v.value), 1)) : $("", !0),
        m.value.length ? $("", !0) : (a(), l("p", k1, "还未提取到食物，可修正原文后重新解析，或手动补充一项。")),
        e("div", w1, [
          (a(!0), l(B, null, Y(m.value, (P, O) => (a(), l("article", {
            key: O,
            class: "vb-voice-candidate"
          }, [
            e("div", $1, [
              e("label", null, [
                M("食物 " + o(O + 1), 1),
                oe(e("input", {
                  "onUpdate:modelValue": (z) => P.name = z,
                  disabled: w.value,
                  maxlength: "100",
                  "aria-label": "食物名称 " + (O + 1),
                  onInput: (z) => j(P)
                }, null, 40, C1), [
                  [ge, P.name]
                ])
              ]),
              e("label", null, [
                E[9] || (E[9] = M("可食部（克）", -1)),
                oe(e("input", {
                  "onUpdate:modelValue": (z) => P.grams = z,
                  disabled: w.value,
                  type: "number",
                  min: "0.1",
                  max: "5000",
                  step: "0.1",
                  placeholder: "待确认",
                  "aria-label": "食物克数 " + (O + 1)
                }, null, 8, _1), [
                  [ge, P.grams]
                ])
              ]),
              e("button", {
                type: "button",
                class: "vb-icon-button",
                disabled: w.value,
                "aria-label": "移除语音食物 " + (O + 1),
                onClick: (z) => m.value.splice(O, 1)
              }, [
                F(J, {
                  name: "close",
                  size: 16
                })
              ], 8, A1)
            ]),
            e("label", null, [
              E[11] || (E[11] = M("匹配目录样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": (z) => P.foodId = z,
                disabled: w.value,
                "aria-label": "匹配食物 " + (O + 1)
              }, [
                E[10] || (E[10] = e("option", { value: "" }, "仅记名称（营养成分未知）", -1)),
                (a(!0), l(B, null, Y(b(d1)(P.name), (z) => (a(), l("option", {
                  key: z.key,
                  value: z.key
                }, o(z.name) + " · " + o(z.state || "请核对品种与做法"), 9, I1))), 128))
              ], 8, S1), [
                [Le, P.foodId]
              ])
            ]),
            e("small", null, o(P.basis), 1),
            e("label", E1, [
              oe(e("input", {
                "onUpdate:modelValue": (z) => P.estimated = z,
                type: "checkbox",
                disabled: w.value
              }, null, 8, x1), [
                [ht, P.estimated]
              ]),
              E[12] || (E[12] = M("重量为估算", -1))
            ])
          ]))), 128))
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: w.value || m.value.length >= 12,
          onClick: E[3] || (E[3] = (P) => m.value.push({ name: "", foodId: "", grams: null, estimated: !0, basis: "手动补充，请核对可食部克数。" }))
        }, "＋ 补充食物", 8, U1),
        h.value ? (a(), l("p", j1, o(h.value), 1)) : $("", !0),
        e("div", D1, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: w.value,
            onClick: E[4] || (E[4] = (P) => D.$emit("close"))
          }, "仅保留文字", 8, R1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: w.value || !y.value,
            onClick: L
          }, o(w.value ? "正在保存…" : "确认写入日记"), 9, N1)
        ])
      ]),
      _: 1
    }));
  }
}, P1 = /* @__PURE__ */ Ge(T1, [["__scopeId", "data-v-fb1fd975"]]);
function M1(t, s, n) {
  let i = !1, d = !1, r = null, u = null, c = null, m = 0, v = "", h = "";
  const w = "--vb-sticky-topbar-height";
  function f() {
    if (m = 0, d) return;
    const g = t.value, _ = Math.ceil(g?.getBoundingClientRect().height || 0), y = _ + "px", j = document.documentElement.style;
    j.getPropertyValue(w) !== y && j.setProperty(w, y), g?.classList.toggle("is-scrolled", _ > 0 && Math.max(0, window.scrollY || 0) + Math.max(0, s.value?.scrollTop || 0) > 4);
  }
  function p() {
    !m && !d && (m = requestAnimationFrame(f));
  }
  function k() {
    !i || d || (c !== s.value && (c?.removeEventListener("scroll", p), c = s.value, c?.addEventListener("scroll", p, { passive: !0 })), u !== t.value && (u && r?.unobserve(u), u = t.value, u && r?.observe(u)), f());
  }
  me([t, s, n], k, { flush: "post" }), Me(() => {
    i = !0;
    const g = document.documentElement.style;
    v = g.getPropertyValue(w), h = g.getPropertyPriority(w), typeof ResizeObserver < "u" && (r = new ResizeObserver(p)), window.addEventListener("scroll", p, { passive: !0 }), window.addEventListener("resize", p, { passive: !0 }), k();
  }), Pe(() => {
    d = !0, cancelAnimationFrame(m), r?.disconnect(), c?.removeEventListener("scroll", p), window.removeEventListener("scroll", p), window.removeEventListener("resize", p), t.value?.classList.remove("is-scrolled");
    const g = document.documentElement.style;
    v ? g.setProperty(w, v, h) : g.removeProperty(w);
  });
}
const O1 = ["data-theme"], z1 = ["inert"], F1 = { class: "vb-breadcrumb" }, L1 = { class: "vb-topbar-actions" }, V1 = { class: "vb-local-chip" }, B1 = ["aria-label"], q1 = {
  key: 0,
  class: "vb-storage-error",
  role: "alert"
}, G1 = {
  key: 9,
  role: "alert"
}, J1 = {
  key: 2,
  class: "vb-footer"
}, H1 = { class: "vb-reset-actions" }, W1 = {
  key: 6,
  class: "vb-toast",
  role: "status"
}, K1 = {
  __name: "App",
  props: {
    initialPage: String,
    initialEditor: Boolean
  },
  setup(t) {
    const s = ja(() => import("./BackendPage-WkcsSqA0.js")), { state: n, theme: i, nutrition: d, records: r, storageError: u, updateProfile: c, saveRecord: m, saveVoiceRecord: v, clearDraftAfterSave: h, addToDraft: w, addPlanToDraft: f, toggleHabit: p } = Xn(), { toggleTheme: k } = Fa(i), { reports: g, reportStorageError: _, loadReports: y, latestReport: j, isStale: L, generateReport: D } = es();
    y();
    const E = t, P = Z(() => n.flags.includes("孕期或哺乳期") ? { ...n.profile, physiologicalStage: "special" } : n.profile || {}), O = { overview: "/", dietAssistant: "/chat", diary: "/diary", mealplan: "/plan", assessment: "/analysis", food: "/foods", profile: "/profile", about: "/about", membership: "/membership", backend: "/backend" }, z = x(location.pathname === "/" ? E.initialPage ?? Ae() : Ae()), pe = x(E.initialEditor), we = x(!1), fe = x(!1), K = x(null), Ie = x(null), ce = x(null), _e = x(xe()), Ee = x(!1), Ue = x(null), le = x(null);
    M1(Ue, le, z);
    const q = x([]), G = Z(() => q.value.length > 0), H = Z(() => ({ overview: ["查看已记录摄入与能量需求。", "未记录日期不会按零摄入计算。"], diary: ["选择照片后核对食物与克数。", "保存记录后才会计入当天汇总。"], food: ["搜索具体品种并核对生熟状态。", "营养数据按每100克可食部展示。"], mealplan: ["方案只是待确认建议。", "核对份量与价格后再加入草稿。"], dietAssistant: ["提问前可选择是否联网。", "照片识别与 AI 估算都需要核对。"], assessment: ["比较前先确认记录覆盖范围。"], profile: ["在这里调整自动分析和照片识别。"], about: ["查看数据依据、安全与隐私说明。"] })[z.value] || []);
    function T({ label: X, restore: V }) {
      q.value = [...q.value.slice(-9), { label: X, restore: V }], clearTimeout(S), K.value = { message: X + "，可撤销", undo: I }, S = setTimeout(() => K.value = null, 7e3);
    }
    function I() {
      const X = q.value.at(-1);
      X && (q.value = q.value.slice(0, -1), X.restore(), K.value = null);
    }
    bs("pushUndo", T);
    const N = x(""), te = x(""), ee = x(""), be = Z(() => g.value.find((X) => X.id === te.value) || j(N.value)), Se = Z(() => n.records.find((X) => X.date === N.value)), W = { overview: "概览", dietAssistant: "维衡 AI 助手", assessment: "营养分析", mealplan: "膳食方案", diary: "饮食记录", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, R = Z(() => Ne.value ? tn.value === "error" ? "账号同步暂不可用 · 本机副本保留" : tn.value === "syncing" || tn.value === "pending" ? "账号数据同步中…" : "邮箱账号 · 服务器保存" : "游客本地保存 · AI 按需联网");
    let S, se = 0;
    function ie(X, V = null) {
      V && T({ label: X, restore: V }), clearTimeout(S), K.value = { message: X, undo: V ? I : null }, S = setTimeout(() => K.value = null, 7e3);
    }
    function Ae() {
      return /^\/backend(?:\/|$)/.test(location.pathname) ? "backend" : Object.entries(O).find(([, X]) => X === location.pathname.replace(/\/$/, "") || X === location.pathname)?.[0] || "overview";
    }
    function De() {
      Oe(() => {
        Ie.value?.focus({ preventScroll: !0 });
        let X = "";
        try {
          X = decodeURIComponent(location.hash.slice(1));
        } catch {
        }
        X ? document.getElementById(X)?.scrollIntoView({ block: "start" }) : (Ie.value?.closest?.(".vb-main")?.scrollTo?.({ top: 0, behavior: "auto" }), window.scrollTo({ top: 0, behavior: "auto" }));
      });
    }
    function he(X, V = "") {
      if (!Object.hasOwn(O, X) || X === "backend" && Ne.value?.role !== "judge") return;
      z.value = X;
      const ne = O[X] + (typeof V == "string" && /^[a-z0-9-]+$/i.test(V) ? "#" + V : "");
      location.pathname + location.search + location.hash !== ne && history.pushState(null, "", ne), De();
    }
    function it() {
      pe.value = !1, we.value = !0;
    }
    function yn() {
      we.value = !1;
    }
    function Et(X) {
      fe.value = !1, he("about"), Oe(() => document.getElementById(X)?.scrollIntoView({ block: "start" }));
    }
    function Lt(X) {
      const V = c(X);
      if (V) {
        ie(V);
        return;
      }
      pe.value = !1, he("overview"), ie(Ne.value ? "身体档案已保存，账号同步状态可在账号面板查看" : "身体档案已保存到当前浏览器");
    }
    async function $t(X, V = !1) {
      const ne = ++se;
      ee.value = "", N.value = X.date, te.value = "";
      try {
        const Ze = D(X, P.value, { force: V });
        await Oe();
        const St = await Ze;
        ne === se && N.value === X.date && (te.value = St?.id || "");
      } catch (Ze) {
        ne === se && (ee.value = Ze.message || "分析暂时不可用，请重试。");
      }
    }
    const Qe = x(null);
    function Vt(X) {
      X.actor === ke() && (Qe.value = X);
    }
    function Ct() {
      Qe.value?.onClose?.(), Qe.value = null;
    }
    function kn() {
      const X = Qe.value;
      Qe.value = null, X?.onSaved?.();
    }
    function wn(X) {
      if (X.actor !== ke()) {
        X.onResult?.({ ok: !1, error: "账号已切换，请重新确认记录。" });
        return;
      }
      const V = v(X);
      V.ok && (_e.value = X.date, V.duplicate || pn(ke(), "record", { recordDate: X.date }), ie(V.duplicate ? "这次语音已经记录，无需重复保存。" : "语音记录已写入日记。")), X.onResult?.(V);
    }
    function $n(X) {
      if (!Ee.value) {
        Ee.value = !0;
        try {
          const V = m(X);
          if (!V.ok) {
            ie(V.error);
            return;
          }
          pn(ke(), "record", { recordDate: V.record.date }), _e.value = V.record.date, h(V.record.date, V.record), ie("饮食记录已保存，正在生成 AI 分析"), $t(V.record);
        } finally {
          Ee.value = !1;
        }
      }
    }
    function Bt(X, V) {
      N.value = X, te.value = V || "", ee.value = "";
    }
    function xt(X) {
      Xe(X) && X <= xe() && (_e.value = X), N.value = "", he("diary");
    }
    function qt(X = N.value) {
      const V = n.records.find((ne) => ne.date === X);
      V && $t(V, !0);
    }
    function Gt(X) {
      if (!Xe(X.date) || X.date > xe() || Number(X.grams) < 0.1 || Number(X.grams) > 5e3) {
        ie("请核对日期与食用克数。");
        return;
      }
      const V = w(X);
      _e.value = X.date, ce.value = null, he("diary"), ie(V ? "已加入“本次选择”，核对后保存这一天。" : "已加入当前页面，但本地存储失败，请保留此页。");
    }
    async function Jt(X) {
      const V = ke();
      try {
        if (await tt(X.items.map((Ze) => Ze.foodId)), V !== ke()) return;
      } catch (Ze) {
        X.onResult?.({ ok: !1, error: Ze.message }), ie(Ze.message);
        return;
      }
      const ne = f(X);
      if (X.onResult?.(ne), !ne.ok) {
        ie(ne.error);
        return;
      }
      _e.value = X.date, he("diary"), ie(ne.duplicate ? "该方案已加入草稿，不会重复添加。" : "已加入本次选择；实际吃过后核对份量并保存当天记录。");
    }
    function Ht(X) {
      const V = n.records.find((ne) => ne.date === X);
      V && (n.records = n.records.filter((ne) => ne.date !== X), ie("这条饮食记录已删除，报告快照仍保留。", () => {
        m(V), K.value = null;
      }));
    }
    function Ut(X) {
      const V = X.target?.closest?.("input,textarea,[contenteditable]"), ne = X.ctrlKey || X.metaKey;
      ne && X.key.toLowerCase() === "k" ? (X.preventDefault(), he("food"), Oe(() => document.querySelector('[aria-label="食物查询关键词"]')?.focus())) : ne && X.key.toLowerCase() === "s" && z.value === "diary" ? (X.preventDefault(), document.querySelector(".vb-save-record:not(:disabled)")?.click()) : ne && X.key.toLowerCase() === "z" && !V && G.value ? (X.preventDefault(), I()) : X.key === "?" && !ne && !V && (X.preventDefault(), fe.value = !0);
    }
    function _t() {
      z.value = Ae(), De();
    }
    function nt() {
      N.value = "", ce.value = null, K.value = null, he("membership");
    }
    bs("openMembership", nt);
    function At() {
      ie("当前积分不足，可前往会员中心领取积分或查看会员方案。"), K.value.credits = !0;
    }
    const bt = () => {
      Qn().catch(() => {
      });
    };
    return Me(() => {
      Ae() !== z.value && history.replaceState(null, "", O[z.value] || "/"), De(), bt(), window.addEventListener("focus", bt), window.addEventListener("weiheng-credits-exhausted", At), window.addEventListener("keydown", Ut), window.addEventListener("popstate", _t);
    }), Pe(() => {
      clearTimeout(S), window.removeEventListener("focus", bt), window.removeEventListener("weiheng-credits-exhausted", At), window.removeEventListener("keydown", Ut), window.removeEventListener("popstate", _t);
    }), (X, V) => (a(), l("div", {
      class: $e(["vb-app", { "is-diary": z.value === "diary", "is-chat": z.value === "dietAssistant", "is-admin": z.value === "backend" }]),
      "data-theme": b(i)
    }, [
      e("div", {
        inert: we.value || pe.value || ce.value || N.value || fe.value || void 0
      }, [
        z.value !== "backend" ? (a(), de(La, {
          key: 0,
          active: z.value,
          onNavigate: he,
          onHelp: V[0] || (V[0] = (ne) => fe.value = !0)
        }, null, 8, ["active"])) : $("", !0),
        e("div", {
          ref_key: "mainShell",
          ref: le,
          class: "vb-main"
        }, [
          z.value !== "backend" ? (a(), l("header", {
            key: 0,
            ref_key: "topbar",
            ref: Ue,
            class: "vb-topbar"
          }, [
            e("span", F1, [
              V[25] || (V[25] = e("span", null, "营养工作台", -1)),
              V[26] || (V[26] = e("i", null, "/", -1)),
              M(o(W[z.value]), 1)
            ]),
            e("div", L1, [
              e("span", V1, [
                V[27] || (V[27] = e("i", { class: "vb-status-dot" }, null, -1)),
                M(o(R.value), 1)
              ]),
              e("button", {
                class: "vb-account-trigger vb-topbar-help",
                "aria-label": "使用帮助",
                onClick: V[1] || (V[1] = (ne) => fe.value = !0)
              }, "帮助"),
              e("button", {
                class: "vb-account-trigger vb-topbar-membership",
                onClick: V[2] || (V[2] = (ne) => he("membership"))
              }, "会员"),
              b(Ne)?.role === "judge" ? (a(), l("button", {
                key: 0,
                class: "vb-account-trigger",
                onClick: V[3] || (V[3] = (ne) => he("backend"))
              }, "后端管理")) : $("", !0),
              e("button", {
                class: "vb-account-trigger vb-topbar-account",
                onClick: it
              }, o(b(Ne) ? "账号" : "登录"), 1),
              e("button", {
                class: "vb-theme-button",
                "aria-label": b(i) === "light" ? "切换至深色模式" : "切换至浅色模式",
                onClick: V[4] || (V[4] = (...ne) => b(k) && b(k)(...ne))
              }, [
                F(J, {
                  name: b(i) === "light" ? "moon" : "sun",
                  size: 19
                }, null, 8, ["name"])
              ], 8, B1),
              e("button", {
                class: "vb-avatar",
                "aria-label": "查看个人档案",
                onClick: V[5] || (V[5] = (ne) => he("profile"))
              }, [
                F(J, {
                  name: "person",
                  size: 18
                })
              ])
            ])
          ], 512)) : $("", !0),
          e("main", {
            ref_key: "content",
            ref: Ie,
            class: "vb-content",
            tabindex: "-1"
          }, [
            b(u) || b(_) ? (a(), l("p", q1, o(b(u) || b(_)), 1)) : $("", !0),
            (a(), l(B, { key: 1 }, [
              oe(F(Xu, {
                active: z.value === "dietAssistant",
                records: b(n).records,
                targets: b(d),
                profile: P.value,
                "initial-date": _e.value,
                onProposeVoiceRecord: Vt,
                onCancelVoiceRecord: Ct
              }, null, 8, ["active", "records", "targets", "profile", "initial-date"]), [
                [Ua, z.value === "dietAssistant"]
              ]),
              z.value === "overview" ? (a(), de(Va, {
                key: 0,
                guest: !b(Ne),
                profile: P.value,
                nutrition: b(d),
                "record-count": b(r).length,
                records: b(r),
                reports: b(g),
                onEdit: V[6] || (V[6] = (ne) => pe.value = !0),
                onNavigate: he
              }, null, 8, ["guest", "profile", "nutrition", "record-count", "records", "reports"])) : $("", !0),
              z.value === "assessment" ? (a(), de(Bd, {
                key: 1,
                records: b(r),
                habits: b(n).habits,
                flags: b(n).flags,
                reports: b(g),
                profile: P.value,
                onNavigate: he,
                onToggleHabit: b(p),
                onOpenReport: Bt,
                onRetryReport: qt,
                onRecordDate: xt
              }, null, 8, ["records", "habits", "flags", "reports", "profile", "onToggleHabit"])) : z.value === "diary" ? (a(), de(qv, {
                key: 2,
                records: b(r),
                reports: b(g),
                profile: P.value,
                nutrition: b(d),
                "initial-date": _e.value,
                saving: Ee.value,
                onSave: $n,
                onRemove: Ht,
                onAnalysis: Bt,
                onBrowse: V[7] || (V[7] = (ne) => he("food")),
                onDetail: V[8] || (V[8] = (ne) => ce.value = b(ve)[ne])
              }, null, 8, ["records", "reports", "profile", "nutrition", "initial-date", "saving"])) : z.value === "food" ? (a(), de(Xm, {
                key: 3,
                onDetail: V[9] || (V[9] = (ne) => ce.value = b(ve)[ne])
              })) : z.value === "mealplan" ? (a(), de(Db, {
                key: 4,
                nutrition: b(d),
                preferences: b(n).preferences,
                flags: b(n).flags,
                profile: P.value,
                records: b(n).records,
                onNavigate: he,
                onAddPlan: Jt
              }, null, 8, ["nutrition", "preferences", "flags", "profile", "records"])) : z.value === "profile" ? (a(), de(Hb, {
                key: 5,
                profile: P.value,
                nutrition: b(d),
                flags: b(n).flags,
                "onUpdate:flags": V[10] || (V[10] = (ne) => b(n).flags = ne),
                preferences: b(n).preferences,
                "onUpdate:preferences": V[11] || (V[11] = (ne) => b(n).preferences = ne),
                onEdit: V[12] || (V[12] = (ne) => pe.value = !0)
              }, null, 8, ["profile", "nutrition", "flags", "preferences"])) : z.value === "about" ? (a(), de(sg, {
                key: 6,
                flags: b(n).flags,
                onNavigate: he
              }, null, 8, ["flags"])) : z.value === "backend" && b(Ne)?.role === "judge" ? (a(), de(b(s), {
                key: 7,
                onExit: V[13] || (V[13] = (ne) => he("overview")),
                onNavigate: he
              })) : z.value === "membership" ? (a(), de(a1, { key: 8 })) : z.value === "backend" ? (a(), l("section", G1, [...V[28] || (V[28] = [
                e("h1", null, "404", -1),
                e("p", null, "页面不存在。", -1)
              ])])) : $("", !0)
            ], 64)),
            z.value !== "backend" ? (a(), l("footer", J1, [
              F(J, {
                name: "leaf",
                size: 14
              }),
              V[29] || (V[29] = M("维衡 AI · 把健康，放进每一餐", -1)),
              V[30] || (V[30] = e("span", null, "营养信息仅供一般参考 · © 2026 维衡 AI 版权所有", -1))
            ])) : $("", !0)
          ], 512)
        ], 512)
      ], 8, z1),
      Qe.value ? (a(), de(P1, {
        key: 0,
        transcript: Qe.value.transcript,
        date: Qe.value.date,
        onClose: Ct,
        onConfirm: wn,
        onSaved: kn
      }, null, 8, ["transcript", "date"])) : $("", !0),
      pe.value ? (a(), de(to, {
        key: 1,
        profile: b(n).profile,
        onComplete: Lt,
        onClose: V[14] || (V[14] = (ne) => pe.value = !1),
        onLogin: it
      }, null, 8, ["profile"])) : $("", !0),
      we.value ? (a(), de(Ba, {
        key: 2,
        onClose: yn
      })) : $("", !0),
      ce.value ? (a(), de(Wo, {
        key: 3,
        "food-id": ce.value.key,
        onClose: V[15] || (V[15] = (ne) => ce.value = null),
        onAdd: Gt
      }, null, 8, ["food-id"])) : $("", !0),
      N.value ? (a(), de(xi, {
        key: 4,
        report: be.value,
        record: Se.value,
        stale: be.value ? b(L)(be.value, Se.value, P.value) : !1,
        error: ee.value,
        date: N.value,
        onRecord: V[16] || (V[16] = (ne) => xt(N.value)),
        onClose: V[17] || (V[17] = (ne) => {
          N.value = "", te.value = "";
        }),
        onRetry: V[18] || (V[18] = (ne) => qt())
      }, null, 8, ["report", "record", "stale", "error", "date"])) : $("", !0),
      fe.value ? (a(), de(We, {
        key: 5,
        title: "使用帮助",
        onClose: V[22] || (V[22] = (ne) => fe.value = !1)
      }, {
        default: Be(() => [
          e("p", null, "当前页面：" + o(W[z.value]), 1),
          e("ul", null, [
            (a(!0), l(B, null, Y(H.value, (ne) => (a(), l("li", { key: ne }, o(ne), 1))), 128))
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
          e("div", H1, [
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: V[19] || (V[19] = (ne) => Et("reference-title"))
            }, "数据依据"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: V[20] || (V[20] = (ne) => Et("about-safety-heading"))
            }, "安全中心"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: V[21] || (V[21] = (ne) => Et("about-reset-heading"))
            }, "隐私与使用说明")
          ])
        ]),
        _: 1
      })) : $("", !0),
      K.value ? (a(), l("div", W1, [
        F(J, {
          name: "check",
          size: 17
        }),
        e("span", null, o(K.value.message), 1),
        K.value.credits ? (a(), l("button", {
          key: 0,
          onClick: nt
        }, "前往会员中心")) : $("", !0),
        K.value.undo ? (a(), l("button", {
          key: 1,
          onClick: V[23] || (V[23] = (...ne) => K.value.undo && K.value.undo(...ne))
        }, "撤销")) : $("", !0),
        e("button", {
          class: "vb-toast-close",
          "aria-label": "关闭通知",
          onClick: V[24] || (V[24] = (ne) => K.value = null)
        }, [
          F(J, {
            name: "close",
            size: 15
          })
        ])
      ])) : $("", !0)
    ], 10, O1));
  }
}, Y1 = /* @__PURE__ */ Ge(K1, [["__scopeId", "data-v-e626bdfb"]]), sh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Y1
}, Symbol.toStringTag, { value: "Module" }));
export {
  sh as A,
  ml as C,
  Ks as M
};

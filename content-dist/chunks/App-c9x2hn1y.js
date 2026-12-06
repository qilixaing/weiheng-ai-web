import { r as x, a as Y, b as Mt, w as be, o as a, d as o, e, F as B, f as K, n as xs, g as $e, h as Fe, i as V, j as w, k as vt, t as l, l as ve, m as oe, v as ge, p as T, u as b, q as Oe, s as We, x as Te, y as st, z as pt, A as Fn, B as je, C as gt, D as ma, E as is, G as Us, H as pa, I as ba, J as yn, K as fa, L as ga, M as rs } from "./vue-runtime-BsJZZWx1.js";
import { v as Ke, t as xe, F as ce, c as Ft, r as yt, m as js, n as ha, a as jn, b as zt, A as Ln, d as Ds, e as Ze, f as Rs, g as on, M as at, h as Vn, i as ln, j as Bn, _ as H, p as ya, s as Ns, k as Tt, l as us, N as ka, o as dt, q as ot, L as Ts, u as wa, w as Be, C as kn, G as Ps, x as Dn, y as mn, z as $a, B as wn, P as $n, R as _a, D as _n, E as Ca, H as ds, I as Ct, J as Kt, K as Os, O as qn, Q as Gn, S as Sa, T as Aa, U as Ia, V as Ea } from "./useThemeTransition-DdkH2ukb.js";
import { a as ze, t as Ms, b as xa, c as ye, s as Ua, d as Re, e as ja, f as Da, g as Ra, h as en } from "./main-d4bFoPJO.js";
import { i as ht, l as Na, a as Rn, b as Ta, c as Pa, r as Oa } from "./localDatabase-DSOFZF0C.js";
import { _ as Jn, a as Ma } from "./IntakeAnalysis-DV0cUuuV.js";
import { deleteAccountImage as za, fetchAccountImage as Fa, uploadAccountImage as La } from "./accountMedia-B2YcQeRJ.js";
function Va(t, s) {
  if (!s || !Ke(s.date) || s.date > xe() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(s.meal) || !Array.isArray(s.items) || !s.items.length || s.items.length > 12 || !/^[a-f0-9-]{36}$/i.test(s.confirmationId || "")) throw Error("请核对语音记录的日期、餐次和食物。");
  if (t && t.date !== s.date) throw Error("记录日期已变化，请重新确认。");
  const n = s.items.map((i, u) => {
    const c = i.foodId && Object.hasOwn(ce, i.foodId) ? ce[i.foodId] : null, f = Number(i.grams), v = String(c?.name || i.name || "").trim();
    if (i.foodId && !c || !v || v.length > 100 || !Number.isFinite(f) || f < 0.1 || f > 5e3) throw Error("请为每项食物填写 0.1～5000 克，并确认具体食物。");
    return { id: "voice-" + s.confirmationId + "-" + u, foodId: c?.key || null, name: v, grams: f, meal: s.meal, source: "voice", estimated: !!i.estimated, referenceConfirmed: !0, ...c ? { nutritionSnapshot: Ft(c) } : {} };
  }), r = yt(t), d = n.filter((i) => r.some((u) => u.id === i.id));
  if (d.length === n.length) return { record: t, entries: [], duplicate: !0 };
  if (d.length) throw Error("这次语音已有部分记录，请打开日记核对，避免重复添加。");
  if (r.length + n.length > 300) throw Error("当天食物已达到 300 项，请核对后再添加。");
  return { record: js({ ...t, date: s.date, entries: [...r, ...n] }, t), entries: n, duplicate: !1 };
}
function Ba(t, s, n) {
  if (t)
    if (Array.isArray(t.savedEntries)) t.savedEntries = yt(s);
    else for (const r of n) t.entries.some((d) => d.id === r.id) || t.entries.push(r);
}
function qa(t, s) {
  if (!s || !Ke(s.date) || s.date > xe() || !["breakfast", "lunch", "dinner", "snack", "unspecified"].includes(s.meal) || !Array.isArray(s.items) || !s.items.length || s.items.length > 8) throw new Error("请核对方案日期、餐次和食物列表。");
  const n = String(s.confirmationId || "").slice(0, 100);
  if (!n) throw new Error("方案缺少确认编号，请重新生成。");
  if (t.appliedBatches?.includes(n)) return { draft: t, duplicate: !0 };
  const r = s.items.map((d) => {
    const i = ce[d.foodId], u = Number(d.grams);
    if (!i || !Number.isFinite(u) || u < 0.1 || u > 5e3) throw new Error("方案含无效食物或克数，未加入记录。");
    return { id: n + ":" + i.key, foodId: i.key, name: i.name, grams: u, meal: s.meal, group: i.group, source: "catalogue", estimated: !0, referenceConfirmed: !0, nutritionSnapshot: Ft(i) };
  });
  if (new Set(r.map((d) => d.foodId)).size !== r.length) throw new Error("方案含重复食物，未加入记录。");
  return { draft: { ...t, entries: [...t.entries || [], ...r], appliedBatches: [...t.appliedBatches || [], n] }, duplicate: !1 };
}
const rn = "weiheng.local.v2", zs = "weiheng.theme.v1", bt = (t) => t == null || typeof t == "string" && t.trim() === "" ? void 0 : Number.isFinite(Number(t)) ? Number(t) : void 0;
function cs(t) {
  if (!t) return null;
  const s = ["male", "男", "男性"].includes(t.sex || t.gender) ? "male" : ["female", "女", "女性"].includes(t.sex || t.gender) ? "female" : "", n = (
    /** @type {Record<string,string>} */
    { low: "sedentary", high: "heavy", active: "heavy" }
  ), r = Ln.some((i) => i.key === t.activity) ? t.activity : n[String(t.activity)] || "";
  if (zt({ ...t, sex: s, activity: r })) return null;
  const d = { ...t, sex: s, age: bt(t.age), height: bt(t.height), weight: bt(t.weight), activity: r };
  return zt(d) ? null : { ...d, sex: (
    /** @type {'male'|'female'} */
    s
  ), activity: String(r) };
}
function Fs() {
  const t = { profile: null, records: [], drafts: {}, plans: [], habits: {}, flags: [], preferences: "" };
  try {
    const s = JSON.parse(ze.getItem(rn) || "null");
    if (s && typeof s == "object") {
      for (const d of [...Array.isArray(s.records) ? s.records : [], ...Object.values(s.drafts || {})]) for (const i of Array.isArray(d?.entries) ? d.entries : []) i.foodId === "cabbage" && i.name === "白菜" && (i.referenceConfirmed = !1);
      return { ...t, ...s, drafts: s.drafts && typeof s.drafts == "object" ? s.drafts : {}, profile: cs(s.profile), records: Array.isArray(s.records) ? s.records : [] };
    }
    const n = JSON.parse(ze.getItem("vitabalance.v1") || ze.getItem("vitabalance.guest.v1") || "null"), r = [["medication", "正在使用药物"], ["condition", "有需要管理的健康状况"], ["special", "孕期或哺乳期"], ["supplements", "正在使用营养补充剂"]];
    return n ? { ...t, profile: cs(n.profile), records: Array.isArray(n.records) ? n.records : [], plans: Array.isArray(n.plans) ? n.plans : [], flags: r.filter(([d]) => n.profile?.[d]).map(([, d]) => d), preferences: [n.profile?.avoid, n.profile?.allergies ? "需要核对的过敏或不耐受项：" + n.profile.allergies : ""].filter(Boolean).join("；") } : t;
  } catch {
    return t;
  }
}
const we = Mt(Fs()), ft = x("");
let Nn = !1;
typeof window < "u" && window.addEventListener("weiheng-account-synced", () => {
  Nn = !0;
  try {
    Object.assign(we, Fs());
  } finally {
    Nn = !1;
  }
});
const Ga = (() => {
  try {
    return ze.getItem(zs);
  } catch {
    return null;
  }
})(), Ls = x(Ga === "dark" ? "dark" : "light"), tn = Y(() => Ds(we.flags.includes("孕期或哺乳期") ? null : we.profile));
be(we, () => {
  if (!(ht() || Nn))
    try {
      ze.setItem(rn, JSON.stringify({ ...we, calculated: tn.value })), ft.value = "";
    } catch {
      ft.value = "浏览器未能保存，请检查本地存储空间或隐私设置。";
    }
}, { deep: !0, flush: "sync" });
be(Ls, (t) => {
  if (!ht())
    try {
      ze.setItem(zs, t);
    } catch {
      ft.value = "主题偏好暂时无法保存。";
    }
});
function Hn() {
  const t = Y(() => [...we.records].sort((v, m) => m.date.localeCompare(v.date)));
  function s(v) {
    const m = zt(v);
    return m || (we.profile = { ...we.profile, sex: v.sex || "", ageMonths: bt(v.ageMonths), physiologicalStage: v.physiologicalStage || "general", age: bt(v.age), height: bt(v.height), weight: bt(v.weight), activity: v.activity, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, "");
  }
  function n(v) {
    if (ht()) return { ok: !1, error: "正在重置本地数据，已停止保存。" };
    if (!Ke(v.date)) return { ok: !1, error: "请选择有效日期。" };
    const m = we.records.find((g) => g.date === v.date), C = Array.isArray(v.entries) ? js(v, m) : (
      /** @type {DailyRecord} */
      { ...v, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
    );
    if (m && jn(m) === jn(C) && JSON.stringify(m.photoReportIds || []) === JSON.stringify(C.photoReportIds || [])) return { ok: !0, record: m, unchanged: !0 };
    const h = [...we.records.filter((g) => g.date !== C.date), C];
    try {
      ze.setItem(rn, JSON.stringify({ ...we, records: h, calculated: tn.value }));
    } catch {
      return ft.value = "保存未完成：浏览器本地空间不足或禁止存储。请保留此页，调整后重试。", { ok: !1, error: ft.value };
    }
    return we.records = h, { ok: !0, record: C };
  }
  function r(v) {
    if (ht()) return { ok: !1, error: "正在重置数据，暂停保存。" };
    try {
      const m = we.records.find((g) => g.date === v.date), C = Va(m, v);
      if (C.duplicate) return { ok: !0, duplicate: !0, record: m };
      const h = n(C.record);
      return h.ok ? (Ba(we.drafts[v.date], h.record, C.entries), { ...h, duplicate: !1 }) : h;
    } catch (m) {
      return { ok: !1, error: m.message || "语音记录保存失败，请保留当前卡片。" };
    }
  }
  function d(v, m) {
    const C = i(v);
    C && (C.savedEntries = JSON.parse(JSON.stringify(Array.isArray(m?.entries) ? m.entries : [])), C.entries = [], C.photoId = null, C.recognition = null, C.appliedBatches = [], C.photoReportIds = [...m?.photoReportIds || []]);
  }
  function i(v) {
    if (!Ke(v)) return null;
    if (!we.drafts[v]) {
      const m = we.records.find((C) => C.date === v);
      we.drafts[v] = { date: v, entries: yt(m), notes: m?.notes || "", photoId: m?.photoId || null, recognition: null, appliedBatches: [], photoReportIds: [...m?.photoReportIds || []] };
    }
    return we.drafts[v];
  }
  function u(v) {
    const m = i(v.date);
    if (!m) return !1;
    const C = ce[v.foodId || ""];
    return m.entries.push({ id: crypto.randomUUID(), foodId: v.foodId || null, name: C?.name || v.name || "", grams: Number(v.grams), meal: v.meal || "unspecified", group: v.group, source: v.source || "catalogue", estimated: !!v.estimated, referenceConfirmed: !0, nutritionSnapshot: ha(v.nutritionSnapshot, C?.key) || Ft(C) }), !ft.value;
  }
  function c(v, m) {
    const C = new Set(we.habits[v] || []);
    C.has(m) ? C.delete(m) : C.add(m), we.habits[v] = [...C];
  }
  function f(v) {
    if (ht()) return { ok: !1, error: "正在重置数据，暂停添加。" };
    try {
      const m = we.drafts[v.date] || { date: v.date, entries: yt(we.records.find((g) => g.date === v.date)), appliedBatches: [] }, C = qa(m, v);
      if (C.duplicate) return { ok: !0, duplicate: !0 };
      const h = { ...we.drafts, [v.date]: C.draft };
      return ze.setItem(rn, JSON.stringify({ ...we, drafts: h, calculated: tn.value })), we.drafts = h, { ok: !0, duplicate: !1 };
    } catch (m) {
      return { ok: !1, error: m.message || "方案保存失败，请保留当前页。" };
    }
  }
  return { state: we, theme: Ls, nutrition: tn, records: t, storageError: ft, updateProfile: s, saveRecord: n, saveVoiceRecord: r, clearDraftAfterSave: d, ensureDraft: i, addToDraft: u, addPlanToDraft: f, toggleHabit: c };
}
const ut = Object.freeze({ chat: 10, photo: 30, plan: 50 }), Ja = 200, Ha = 30, Vs = Object.freeze({
  basic: Object.freeze({ label: "基础版", monthlyGrant: 0, dailyClaim: Ja, monthlyFen: 0 }),
  standard: Object.freeze({ label: "标准版", monthlyGrant: 3e3, dailyClaim: 0, monthlyFen: 1500 }),
  premium: Object.freeze({ label: "高级版", monthlyGrant: 1e4, dailyClaim: 0, monthlyFen: 2e3 })
}), Nt = Object.freeze({ chat: "文字问答", photo: "照片识别", plan: "膳食方案" }), Bs = 80, Wa = [
  { id: "month", label: "月会员", months: 1, pricePercent: 100 },
  { id: "year", label: "年会员", months: 12, pricePercent: Bs }
], Ka = Object.freeze(Object.entries(Vs).flatMap(([t, s]) => s.monthlyFen ? Wa.map((n) => Object.freeze({
  id: t + "-" + n.id,
  tier: t,
  period: n.id,
  months: n.months,
  label: s.label + n.label,
  fen: Math.round(s.monthlyFen * n.months * n.pricePercent / 100)
})) : [])), nn = (t) => "¥" + (t / 100).toLocaleString("zh-CN", { maximumFractionDigits: 2 }), Ya = Object.freeze({ ...Nt, daily_claim: "每日领取", monthly_grant: "月度发放", refund: "失败退回", judge_demo: "评委演示积分", tier_demo: "演示切档", demo_topup: "演示充值", wechat_topup: "微信充值" }), Ue = x(
  /** @type {CreditSnapshot|null} */
  null
);
let jt, Pt = 0;
async function qs(t = "", s) {
  const n = await fetch("/api/membership" + t, { cache: "no-store", ...s ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) } : {} }), r = await n.json();
  if (!n.ok) throw Error(r.error || "积分信息暂不可用。");
  return r;
}
async function Wn(t = !1) {
  if (!t && jt) return jt;
  const s = Pt, n = qs(t ? "?history=1" : "").then((r) => (s === Pt && (Ue.value = r), s === Pt ? r : Ue.value || r));
  t || (jt = n);
  try {
    return await n;
  } finally {
    jt === n && (jt = void 0);
  }
}
async function Cn(t, s = {}) {
  const n = await qs(t, s);
  return Pt++, Ue.value = n, n;
}
function Ve(t) {
  return Ue.value !== null && Ue.value.balance < Tn(t);
}
function Tn(t) {
  return t === "photo" && Ue.value?.guest && Number(Ue.value.guestPhotos?.remaining) > 0 ? 0 : ut[t];
}
function Xa(t) {
  t.code === "CREDITS_EXHAUSTED" && (Ue.value && typeof t.balance == "number" && (Pt++, Ue.value = { ...Ue.value, balance: t.balance, todayClaimable: t.claimable ?? Ue.value.todayClaimable }), typeof window < "u" && window.dispatchEvent(new Event("weiheng-credits-exhausted")));
}
function Pn(t) {
  typeof window > "u" || (t && Xa(t), Wn().catch(() => {
  }));
}
async function ct(t, s) {
  const n = t === "recognize" ? 15e4 : 9e4;
  let r;
  try {
    r = await fetch("/api/ai/" + t, { method: s === void 0 ? "GET" : "POST", headers: s === void 0 ? {} : { "Content-Type": "application/json" }, body: s === void 0 ? void 0 : JSON.stringify(s), signal: Ms(n) });
  } catch (i) {
    throw new Error(i?.name === "TimeoutError" ? "AI 请求等待超时，可以重试；已保存的记录不受影响。" : "无法连接 AI 服务，请检查后端是否启动及网络连接。");
  }
  let d;
  try {
    d = await r.json();
  } catch {
    throw new Error("后端没有返回有效数据，请使用 npm start 或启动带代理的开发服务。");
  }
  if (s !== void 0 && t !== "meal-recalculate" && Pn(d), !r.ok) {
    const i = new Error(d.error || "AI 服务暂时不可用。");
    throw i.code = d.code, i;
  }
  return d;
}
async function Gs(t, s, n, r) {
  const d = Ms(t === "chat" ? 4e5 : 9e4), i = r ? xa([r, d]) : d;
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
    Pn(g);
    const y = new Error(g.error || "AI 服务暂时不可用。");
    throw y.code = g.code, y;
  }
  if (!u.body) throw new Error("浏览器没有提供流式读取能力，请更新浏览器后重试。");
  const c = u.body.getReader(), f = new TextDecoder();
  let v = "", m = !1, C = null;
  const h = (g) => {
    const y = g.split(/\r?\n/).filter(($) => $.startsWith("data:")).map(($) => $.slice(5).trimStart()).join(`
`);
    if (!y) return;
    let p;
    try {
      p = JSON.parse(y);
    } catch {
      throw new Error("AI 流式响应格式异常，请重试。");
    }
    if (p?.type === "error") {
      const $ = new Error(p.message || "AI 暂时无法回复，请重试。");
      throw $.code = p.code, $;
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
        const $ = v.slice(p).match(/^\r?\n\r?\n/)[0];
        if (h(v.slice(0, p)), v = v.slice(p + $.length), m) break;
      }
    }
    if (v += f.decode(), v.trim() && !m && h(v), !m || !C) throw new Error("AI 流式连接提前结束，请重试。");
    return C;
  } finally {
    c.releaseLock(), Pn();
  }
}
async function Qa(t, s) {
  const n = await Gs("meal-plan", t, (r) => {
    r.type === "progress" && s(r.step);
  });
  if (!n.result || !["ready", "needs_evidence"].includes(n.result.status)) throw new Error("方案响应不完整，请保留输入并重试。");
  return n.result;
}
const mt = x([]), un = x(""), Sn = /* @__PURE__ */ new Map();
let An;
function Kn(t) {
  return t instanceof Error ? t.message : "报告暂时无法保存，请检查浏览器存储权限。";
}
function Za(t) {
  return t.filter((s) => {
    const n = s.referenceConfirmed === !1 ? void 0 : ce[s.foodId || ""];
    return at.some((r) => {
      const d = Vn(s, n, r.id);
      return typeof d.value != "number" && !d.range;
    });
  });
}
function vs(t) {
  mt.value = [t, ...mt.value.filter((s) => s.id !== t.id)].sort((s, n) => n.requestedAt.localeCompare(s.requestedAt));
}
async function sn(t) {
  try {
    await Rn("reports", t), un.value = "", vs(t);
  } catch (s) {
    throw un.value = Kn(s), vs({ ...t, persistenceFailed: !0 }), s;
  }
}
function Js() {
  return An || (An = (async () => {
    try {
      mt.value = (await Na("reports")).sort((t, s) => s.requestedAt.localeCompare(t.requestedAt));
      for (const t of [...mt.value])
        t.status === "pending" && await sn({
          ...t,
          status: "interrupted",
          error: "上次分析在完成前中断，请重试。"
        });
    } catch (t) {
      un.value = Kn(t);
    }
  })()), An;
}
function eo(t) {
  return mt.value.find((s) => s.date === t);
}
function to(t, s, n) {
  return !s || t.dataVersion !== Rs(s, n);
}
async function no(t, s, { force: n = !1 } = {}) {
  const r = ye();
  if (await Ze(yt(t).filter((h) => h.foodId && !h.nutritionSnapshot).map((h) => String(h.foodId))), ye() !== r || (await Js(), ye() !== r)) return;
  const d = Rs(t, s), i = `${r}:${t.date}:${d}`, u = Sn.get(i);
  if (u) return u;
  const c = mt.value.find(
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
    recordVersion: jn(t),
    dataVersion: d,
    requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
    generatedAt: null,
    status: "pending",
    snapshot: {
      entries: v,
      intake: on(v),
      profile: f
    },
    result: null,
    error: ""
  }, C = (async () => {
    await sn(m);
    try {
      const h = await ct("analyze-day", {
        date: t.date,
        entries: v,
        profile: f,
        requestId: m.id,
        ...t.photoReportIds?.length ? { photoReportIds: t.photoReportIds } : {}
      });
      if (ye() !== r) return;
      const g = Za(v);
      if (g.length) {
        const $ = h.calculation?.estimation, k = $?.foods || [];
        if (!($?.status === "complete" && $.missingFoodCount === g.length && k.length === g.length && g.every((O) => {
          const P = k.find((q) => q.entryId === String(v.indexOf(O))), z = O.referenceConfirmed === !1 ? void 0 : ce[O.foodId || ""], J = at.filter((q) => {
            const F = Vn(O, z, q.id);
            return typeof F.value != "number" && !F.range;
          }).map((q) => q.id);
          return !!(P && J.every((q) => {
            const F = P.values[q], re = at.find((ue) => ue.id === q);
            return F && re && ln(F, re.unit) !== null;
          }));
        })))
          throw new Error("AI 服务端没有返回完整的缺失营养估算。请停止并重新启动当前 Node 服务后重试；当天饮食记录已经保存。");
      }
      const y = Bn(v, h.calculation?.estimation?.foods || [], { model: h.model, generatedAt: h.generatedAt }), p = on(y);
      await sn({
        ...m,
        snapshot: { ...m.snapshot, entries: y, intake: p },
        status: "complete",
        generatedAt: h.generatedAt,
        model: h.model,
        result: h.analysis,
        calculation: h.calculation ? { ...h.calculation, intake: p } : h.calculation
      });
    } catch (h) {
      if (ye() !== r) return;
      await sn({ ...m, status: "failed", error: Kn(h) });
    }
    return mt.value.find((h) => h.id === m.id);
  })();
  Sn.set(i, C);
  try {
    return await C;
  } finally {
    Sn.delete(i);
  }
}
function Yn() {
  return {
    reports: mt,
    reportStorageError: un,
    loadReports: Js,
    latestReport: eo,
    isStale: to,
    generateReport: no
  };
}
const so = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"], ao = {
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
    const n = t, r = s, d = x(null), i = x(!1), u = Y(() => (n.max - n.min) * 0.16), c = Y(() => {
      const $ = Number(n.modelValue);
      return String(n.modelValue).trim() && Number.isFinite($) ? Math.min(n.max, Math.max(n.min, $)) : n.fallback;
    }), f = Y(() => {
      const $ = (c.value - n.min) / u.value, k = $ - Math.round($);
      return Array.from({ length: 31 }, (U, O) => ({
        key: O,
        major: O % 5 === 0,
        left: `${50 + (O - 15 - k) / 30 * 100}%`
      }));
    });
    let v = null;
    function m($) {
      const k = Math.round(($ - n.min) / n.step), U = n.step < 1 ? 1 : 0;
      return Number(Math.min(n.max, Math.max(n.min, n.min + k * n.step)).toFixed(U));
    }
    function C($) {
      r("update:modelValue", m($));
    }
    function h($) {
      $.pointerType === "mouse" && $.button !== 0 || ($.preventDefault(), d.value.setPointerCapture($.pointerId), i.value = !0, v = { x: $.clientX, value: c.value });
    }
    function g($) {
      if (!v || !i.value) return;
      const k = d.value.getBoundingClientRect().width || 1;
      C(v.value + ($.clientX - v.x) / k * u.value);
    }
    function y() {
      i.value = !1, v = null;
    }
    function p($) {
      const k = {
        ArrowRight: n.step,
        ArrowUp: n.step,
        ArrowLeft: -n.step,
        ArrowDown: -n.step,
        PageUp: n.step * 10,
        PageDown: -n.step * 10
      };
      $.key === "Home" ? ($.preventDefault(), C(n.min)) : $.key === "End" ? ($.preventDefault(), C(n.max)) : k[$.key] && ($.preventDefault(), C(c.value + k[$.key]));
    }
    return ($, k) => (a(), o("div", {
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
      (a(!0), o(B, null, K(f.value, (U) => (a(), o("i", {
        key: U.key,
        class: $e({ major: U.major }),
        style: xs({ left: U.left })
      }, null, 6))), 128)),
      k[1] || (k[1] = e("span", { class: "vb-ruler-indicator" }, null, -1))
    ], 42, so));
  }
}, oo = { class: "vb-dialog-overlay" }, lo = { class: "vb-wizard-top" }, io = { class: "vb-icon-badge" }, ro = ["aria-valuenow", "aria-label"], uo = { class: "vb-wizard-copy" }, co = { class: "vb-small-label" }, vo = { id: "vb-wizard-title" }, mo = { id: "vb-step-hint" }, po = {
  key: 0,
  class: "vb-sex-field"
}, bo = { class: "vb-sr-only" }, fo = ["aria-pressed", "onClick"], go = { class: "vb-person-symbol" }, ho = { class: "vb-choice-check" }, yo = {
  key: 1,
  class: "vb-number-step"
}, ko = { for: "vb-step-number" }, wo = { class: "vb-number-control" }, $o = ["inputmode", "min", "max", "step", "placeholder", "aria-invalid", "aria-describedby"], _o = {
  key: 0,
  class: "vb-field"
}, Co = { class: "vb-input-range" }, So = {
  key: 2,
  class: "vb-activity-field"
}, Ao = { class: "vb-sr-only" }, Io = ["aria-pressed", "onClick"], Eo = { class: "vb-activity-icon" }, xo = { class: "vb-radio-mark" }, Uo = { key: 0 }, jo = {
  key: 3,
  class: "vb-field"
}, Do = {
  key: 4,
  class: "vb-skip-row"
}, Ro = {
  id: "vb-step-error",
  class: "vb-field-error",
  "aria-live": "polite"
}, No = { class: "vb-wizard-actions" }, To = ["disabled"], Po = {
  class: "vb-button vb-button-primary",
  type: "submit"
}, Oo = { class: "vb-wizard-account-login" }, Mo = { class: "vb-wizard-privacy" }, zo = {
  __name: "ProfileWizard",
  props: { profile: { type: Object, default: null } },
  emits: ["complete", "close", "login"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = Mt(n.profile ? { ...n.profile } : { sex: "", age: "", height: "", weight: "", activity: "", physiologicalStage: "general" }), i = x(0), u = x(""), c = x(null), f = [
      { key: "sex", title: "先认识一下你", question: "你的生理性别是？", hint: "用于选择代谢公式与膳食参考值的分组；不方便填写可以跳过。" },
      { key: "age", title: "处于哪个人生阶段？", question: "你的年龄", unit: "岁", placeholder: "26", min: 0, max: 120, hint: "支持 0–120 岁，按年龄阶段展示参考数据。0 岁可补充月龄。" },
      { key: "height", title: "从身体的尺度开始", question: "你的身高", unit: "cm", placeholder: "170", min: 100, max: 250, hint: "脱鞋后的身高，精确到 0.1 cm 即可。" },
      { key: "weight", title: "记录现在的自己", question: "你目前的体重", unit: "kg", placeholder: "65", min: 25, max: 300, hint: "使用近期测量值，不需要填写目标体重。" },
      { key: "activity", title: "最后，看看日常节奏", question: "你的每日活动水平", hint: "综合工作、走动与运动选择最接近的一项。" }
    ], v = Y(() => {
      const $ = f[i.value], k = ya(d.age)[$.key];
      return k ? { ...$, min: k[0], max: k[1] } : $;
    });
    function m() {
      if (i.value === 0 || i.value === 4 || !String(d[v.value.key] ?? "").trim()) return "";
      const $ = Number(d[v.value.key]);
      return !Number.isFinite($) || $ < v.value.min || $ > v.value.max || i.value === 1 && !Number.isInteger($) ? `请输入 ${v.value.min}–${v.value.max} ${v.value.unit}${i.value === 1 ? "的整数年龄" : "范围内的数值"}` : "";
    }
    function C($) {
      d.sex = $, u.value = "";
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
      We(() => c.value?.querySelector(".vb-step-input, .vb-choice-button, .vb-activity-choice")?.focus());
    }
    be(i, () => {
      u.value = "", y();
    }), Fe(y);
    function p($) {
      if ($.key === "Escape" && n.profile) {
        r("close");
        return;
      }
      if ($.key !== "Tab") return;
      const k = [...c.value.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")], U = k[0], O = k.at(-1);
      $.shiftKey && document.activeElement === U ? ($.preventDefault(), O.focus()) : !$.shiftKey && document.activeElement === O && ($.preventDefault(), U.focus());
    }
    return ($, k) => (a(), o("div", oo, [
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
        e("div", lo, [
          e("span", io, [
            V(H, { name: "leaf" })
          ]),
          k[10] || (k[10] = e("span", null, "建立你的营养档案", -1)),
          t.profile ? (a(), o("button", {
            key: 0,
            class: "vb-icon-button",
            "aria-label": "关闭档案编辑",
            onClick: k[0] || (k[0] = (U) => $.$emit("close"))
          }, [
            V(H, { name: "close" })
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
          (a(), o(B, null, K(5, (U) => e("span", {
            key: U,
            class: $e({ filled: U <= i.value + 1 })
          }, null, 2)), 64))
        ], 8, ro),
        e("form", {
          onSubmit: vt(g, ["prevent"])
        }, [
          e("div", uo, [
            e("span", co, "第 " + l(i.value + 1) + " 步 / 共 5 步", 1),
            e("h2", vo, l(v.value.title), 1),
            e("p", mo, l(v.value.hint), 1)
          ]),
          i.value === 0 ? (a(), o("fieldset", po, [
            e("legend", bo, l(v.value.question), 1),
            (a(), o(B, null, K([["male", "男性"], ["female", "女性"]], ([U, O]) => e("button", {
              key: U,
              type: "button",
              class: $e(["vb-choice-button", { selected: d.sex === U }]),
              "aria-pressed": d.sex === U,
              onClick: (P) => C(U)
            }, [
              e("span", go, l(U === "male" ? "♂" : "♀"), 1),
              e("strong", null, l(O), 1),
              e("span", ho, [
                d.sex === U ? (a(), ve(H, {
                  key: 0,
                  name: "check",
                  size: 14
                })) : w("", !0)
              ])
            ], 10, fo)), 64))
          ])) : i.value < 4 ? (a(), o("div", yo, [
            e("label", ko, l(v.value.question), 1),
            e("div", wo, [
              oe((a(), o("input", {
                id: "vb-step-number",
                key: v.value.key,
                "onUpdate:modelValue": k[1] || (k[1] = (U) => d[v.value.key] = U),
                class: "vb-step-input",
                type: "number",
                inputmode: i.value === 1 ? "numeric" : "decimal",
                min: v.value.min,
                max: v.value.max,
                step: i.value === 1 ? 1 : 0.1,
                placeholder: v.value.placeholder,
                "aria-invalid": !!u.value,
                "aria-describedby": u.value ? "vb-step-error" : "vb-step-hint",
                onInput: k[2] || (k[2] = (U) => u.value = "")
              }, null, 40, $o)), [
                [ge, d[v.value.key]]
              ]),
              e("span", null, l(v.value.unit), 1)
            ]),
            V(ao, {
              modelValue: d[v.value.key],
              "onUpdate:modelValue": [
                k[3] || (k[3] = (U) => d[v.value.key] = U),
                k[4] || (k[4] = (U) => u.value = "")
              ],
              min: v.value.min,
              max: v.value.max,
              step: i.value === 1 ? 1 : 0.1,
              fallback: Number(v.value.placeholder),
              label: v.value.question,
              unit: v.value.unit
            }, null, 8, ["modelValue", "min", "max", "step", "fallback", "label", "unit"]),
            i.value === 1 && String(d.age) === "0" ? (a(), o("label", _o, [
              k[11] || (k[11] = T("月龄（可选，0–11个月）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": k[5] || (k[5] = (U) => d.ageMonths = U),
                type: "number",
                min: "0",
                max: "11",
                step: "1",
                placeholder: "未填时暂不匹配婴儿参考值"
              }, null, 512), [
                [ge, d.ageMonths]
              ])
            ])) : w("", !0),
            e("p", Co, l(v.value.min) + "–" + l(v.value.max) + " " + l(v.value.unit) + " · 可拖动刻度调节", 1)
          ])) : (a(), o("fieldset", So, [
            e("legend", Ao, l(v.value.question), 1),
            (a(!0), o(B, null, K(b(Ln), (U) => (a(), o("button", {
              key: U.key,
              type: "button",
              class: $e(["vb-activity-choice", { selected: d.activity === U.key }]),
              "aria-pressed": d.activity === U.key,
              onClick: (O) => d.activity = U.key
            }, [
              e("span", Eo, [
                V(H, {
                  name: U.icon
                }, null, 8, ["name"])
              ]),
              e("span", null, [
                e("strong", null, l(U.label), 1),
                e("small", null, l(U.detail), 1)
              ]),
              e("span", xo, [
                d.activity === U.key ? (a(), o("i", Uo)) : w("", !0)
              ])
            ], 10, Io))), 128))
          ])),
          i.value === 4 ? (a(), o("label", jo, [
            k[13] || (k[13] = T("生理阶段（可选）", -1)),
            oe(e("select", {
              "onUpdate:modelValue": k[6] || (k[6] = (U) => d.physiologicalStage = U)
            }, [...k[12] || (k[12] = [
              e("option", { value: "general" }, "一般情况", -1),
              e("option", { value: "pregnant" }, "孕期", -1),
              e("option", { value: "lactating" }, "哺乳期", -1),
              e("option", { value: "special" }, "其他需专业评估的情况", -1)
            ])], 512), [
              [Oe, d.physiologicalStage]
            ]),
            k[14] || (k[14] = e("small", null, "特殊阶段暂停通用营养目标；记录和查询仍可使用。", -1))
          ])) : w("", !0),
          i.value < 4 ? (a(), o("div", Do, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: h
            }, "跳过此项")
          ])) : w("", !0),
          e("p", Ro, l(u.value), 1),
          e("div", No, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              disabled: i.value === 0 && !t.profile,
              onClick: k[7] || (k[7] = (U) => i.value > 0 ? i.value-- : $.$emit("close"))
            }, [
              V(H, {
                name: "back",
                size: 17
              }),
              T(l(i.value === 0 && t.profile ? "取消" : "上一步"), 1)
            ], 8, To),
            e("button", Po, [
              T(l(i.value === 4 ? "保存我的身体档案" : "下一步"), 1),
              V(H, {
                name: "arrow",
                size: 17
              })
            ])
          ])
        ], 32),
        e("button", {
          type: "button",
          class: "vb-button vb-button-quiet vb-skip-all",
          onClick: k[8] || (k[8] = (U) => r("complete", { sex: "", age: "", height: "", weight: "", activity: "" }))
        }, "跳过整个档案，先体验网站"),
        e("p", Oo, [
          k[15] || (k[15] = T("已有邮箱账号？ ", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: k[9] || (k[9] = (U) => r("login"))
          }, "登录")
        ]),
        e("p", Mo, [
          V(H, {
            name: "lock",
            size: 13
          }),
          k[16] || (k[16] = T("游客档案保存在本机；登录后可同步档案与饮食记录", -1))
        ])
      ], 544)
    ]));
  }
}, pn = (t) => String(t?.name || "").split(" · ")[0].replace(/（[^）]*）/g, "").trim();
function Xn(t) {
  if (t?.__summary) return t.state || "";
  if (!t?.expanded) return t?.state || "";
  const s = String(t.source?.description || ""), n = [];
  return /\bRAW\b/.test(s) ? n.push("生") : /\bRSTD\b|ROASTED/.test(s) ? n.push("烤熟") : /\bBKD\b/.test(s) ? n.push("烘焙") : /FRIED/.test(s) ? n.push("煎炸") : /\bCKD\b|COOKED|\bBLD\b/.test(s) && n.push("熟"), /\bDRY MIX\b/.test(s) ? n.push("干混合料") : /\bDRIED\b|\bDRY\b/.test(s) && n.push("干制"), /\bCND\b/.test(s) && n.push("罐装"), /\bFRZ\b|FROZEN/.test(s) && n.push("冷冻"), /WO\/?\s*SALT|WITHOUT SALT/.test(s) ? n.push("无盐") : /\bW\/SALT\b|\bSALTED\b/.test(s) && n.push("加盐"), n.length ? n.join(" · ") : "具体品种与配方见数据来源";
}
const Hs = [
  { name: "豆腐", match: /豆腐|tofu/i, items: [["usda-16427", "普通豆腐 · 硫酸钙凝固"], ["sr28-16126", "硬豆腐 · 硫酸钙与卤水凝固"], ["sr28-16127", "嫩豆腐 · 硫酸钙与卤水凝固"], ["sr28-16159", "特硬豆腐 · 卤水凝固"], ["sr28-16129", "油炸豆腐"]] },
  { name: "西兰花", match: /西兰花|broccoli/i, items: [["broccoli", "西兰花 · 生"], ["sr28-11091", "西兰花 · 水煮沥干，无盐"]] },
  { name: "胡萝卜", match: /胡萝卜|carrot/i, items: [["carrot", "胡萝卜 · 生"], ["sr28-11125", "胡萝卜 · 水煮沥干，无盐"]] },
  { name: "菠菜", match: /菠菜|spinach/i, items: [["spinach", "菠菜 · 生"], ["sr28-11458", "菠菜 · 水煮沥干，无盐"]] },
  { name: "番茄", match: /番茄|西红柿|tomato/i, items: [["tomato", "红番茄 · 生"], ["sr28-11530", "红番茄 · 熟"]] }
];
function Fo(t) {
  return (Hs.find((n) => n.items.some(([r]) => r === t?.key) || [n.name, ...n.name === "番茄" ? ["西红柿"] : []].includes(t?.name))?.items || []).filter(([n]) => ce[n]?.source).map(([n, r]) => ({ id: n, label: r }));
}
const Lo = Object.fromEntries(Hs.flatMap((t) => t.items)), Ws = (t) => Lo[t] || "";
function Vo(t) {
  return t?.image ? Promise.resolve({
    ...t.imageCredit,
    image: t.image,
    subject: t.name,
    imageCredit: t.imageCredit,
    imageLabel: "食物照片",
    imageNote: t.imageNote
  }) : Promise.resolve(null);
}
function Ks(t) {
  const s = x(null), n = x(!1), r = x(!1);
  let d = 0;
  async function i(u = !1) {
    const c = b(typeof t == "function" ? t() : t), f = ++d;
    if (s.value = null, r.value = !1, n.value = !!c && !c.image, !c) {
      n.value = !1;
      return;
    }
    try {
      s.value = await Vo(c, { force: u }), r.value = !s.value;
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
const Bo = {
  class: "vb-food-estimate vb-glass",
  "aria-live": "polite"
}, qo = { key: 0 }, Go = { key: 1 }, Jo = {
  key: 2,
  role: "status"
}, Ho = { key: 3 }, Wo = { class: "vb-portion-macros" }, Ko = { key: 0 }, Yo = {
  key: 4,
  class: "vb-feature-error",
  role: "alert"
}, Xo = { class: "vb-estimate-adjust" }, Qo = { class: "vb-field" }, Zo = ["disabled"], el = {
  __name: "FoodNutritionEstimate",
  props: { food: Object },
  emits: ["resolved"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = x(!1), i = x(""), u = x(null), c = x("");
    let f = 0;
    function v(g) {
      try {
        const p = JSON.parse(ze.getItem("weiheng.food-estimate." + g?.key) || "null");
        if (p?.estimate)
          return u.value = { ...p, cached: !0 }, c.value = p.recipe || "", r("resolved", u.value), !0;
      } catch {
      }
      const y = Ns.estimates?.[g?.key];
      return y ? (u.value = { foodId: g.key, status: "complete", basisGrams: 100, valueType: "ai-estimate", cached: !0, model: y.model, generatedAt: y.generatedAt, estimate: { entryId: g.key, name: g.name, grams: 100, values: y.values, assumption: y.assumption } }, r("resolved", u.value), !0) : !1;
    }
    async function m() {
      const g = ++f, y = n.food?.key;
      d.value = !0, i.value = "", u.value = null, r("resolved", null);
      try {
        const p = await ct("food-estimate", { foodId: y, recipe: c.value.trim() });
        if (g !== f) return;
        u.value = p;
        try {
          ze.setItem("weiheng.food-estimate." + y, JSON.stringify({ ...p, recipe: c.value }));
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
    }, { immediate: !0 }), Te(() => {
      f++;
    });
    const C = (g, y) => ln(g, y), h = () => Object.values(u.value?.estimate?.values || {}).some((g) => g && typeof g.value != "number" && typeof g.low == "number" && typeof g.high == "number");
    return (g, y) => (a(), o("section", Bo, [
      e("h3", null, l(u.value ? "AI 估算参考" : "AI 营养估算"), 1),
      u.value?.estimate ? (a(), o("p", qo, [...y[1] || (y[1] = [
        e("strong", null, "每100克可食部 · AI单值参考，不是数据库值", -1)
      ])])) : (a(), o("p", Go, "只估算缺失的热量、蛋白质、碳水和脂肪；数据库已有的营养数值保持原样。")),
      d.value ? (a(), o("p", Jo, "正在估算…")) : w("", !0),
      u.value?.estimate ? (a(), o("div", Ho, [
        e("div", Wo, [
          (a(!0), o(B, null, K(b(at).filter((p) => C(u.value.estimate.values[p.id], p.unit) !== null), (p) => (a(), o("div", {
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
        u.value.cached ? (a(), o("small", Ko, "已保存的预估 · " + l(b(kt)(u.value.model || u.value.requestedModel)) + " · " + l(u.value.generatedAt) + " · 基准100克；不在查询时重新调用AI。", 1)) : w("", !0),
        y[2] || (y[2] = e("small", null, "按常见品种与做法给出单一参考值。实际配方、用油和份量会造成误差；维生素和矿物质仍显示未知。", -1))
      ])) : w("", !0),
      i.value ? (a(), o("p", Yo, l(i.value), 1)) : w("", !0),
      e("details", Xo, [
        e("summary", null, l(u.value ? "按实际做法调整估算" : "补充实际做法（可选）"), 1),
        e("label", Qo, [
          y[3] || (y[3] = T("原料与做法", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": y[0] || (y[0] = (p) => c.value = p),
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
          onClick: m
        }, l(d.value ? "估算中…" : i.value ? "重试估算" : u.value ? "按补充内容重新估算" : "生成估算"), 9, Zo)
      ])
    ]));
  }
};
function tl(t) {
  const s = String(t?.name || ""), n = String(t?.state || ""), r = (d, i) => ({ label: `${d} · 估算${i}克`, grams: i });
  return /米饭/.test(s) && !/生|干/.test(n) ? [r("小碗", 100), r("中碗", 150), r("大碗", 200)] : /鸡蛋/.test(s) && !/粉|液|鸭|鹅/.test(s) ? [r("1个去壳", 50)] : /香蕉/.test(s) ? [r("1根去皮", 100)] : /苹果/.test(s) ? [r("小个去核", 150), r("中个去核", 200)] : /牛奶|酸奶/.test(s) && !/粉|干酪|奶油/.test(s) ? [r("小杯（按重量）", 200), r("一份（按重量）", 250)] : [];
}
const nl = {
  key: 0,
  class: "vb-portion-presets"
}, sl = ["onClick"], Ys = {
  __name: "PortionPicker",
  props: { food: Object },
  emits: ["choose"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = Y(() => tl(n.food));
    return (i, u) => d.value.length ? (a(), o("div", nl, [
      u[0] || (u[0] = e("span", null, "份量参考", -1)),
      (a(!0), o(B, null, K(d.value, (c) => (a(), o("button", {
        key: c.label,
        class: "vb-button vb-button-quiet",
        type: "button",
        onClick: (f) => r("choose", c.grams)
      }, l(c.label), 9, sl))), 128)),
      u[1] || (u[1] = e("small", null, "界面估重示例，非标准量具；请按实际大小修改克数。杯按重量估计，不将毫升直接换算为克。", -1))
    ])) : w("", !0);
  }
}, al = ["src", "alt", "loading"], ol = {
  key: 1,
  class: "vb-food-photo-placeholder"
}, Qn = /* @__PURE__ */ Object.assign({ inheritAttrs: !0 }, {
  __name: "FoodImage",
  props: { food: Object, photo: Object, loading: Boolean, failed: Boolean, label: { type: Boolean, default: !0 }, lazy: { type: Boolean, default: !0 } },
  emits: ["image-error"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = x(!1);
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
      }, null, 40, al)) : (a(), o("div", ol, [
        V(H, {
          name: "bowl",
          size: 35
        }),
        e("strong", null, l(b(Ws)(t.food?.key) || String(t.food?.name || "").split(" · ")[0]), 1),
        e("small", null, l(t.loading ? "正在加载照片…" : "该营养样本暂无单独照片"), 1)
      ])),
      t.label && t.photo?.image && !d.value ? (a(), o("span", {
        key: 2,
        class: $e({ "is-generated": t.photo.imageCredit?.generated, "is-online": t.photo.onlineCandidate })
      }, l(t.photo.imageLabel || "食物照片"), 3)) : w("", !0)
    ], 2));
  }
}), ll = { class: "vb-food-detail-top" }, il = { class: "vb-eyebrow" }, rl = { class: "vb-food-state" }, ul = { class: "vb-pill" }, dl = {
  key: 0,
  class: "vb-field"
}, cl = ["value"], vl = ["value"], ml = {
  key: 0,
  class: "vb-intake-more"
}, pl = {
  key: 1,
  class: "vb-feature-error"
}, bl = { class: "vb-portion-controls" }, fl = ["max"], gl = ["value"], hl = { class: "vb-portion-macros" }, yl = { key: 0 }, kl = { key: 0 }, wl = ["disabled"], $l = { class: "vb-food-all-nutrients" }, _l = { class: "vb-nutrient-table" }, Cl = { class: "vb-nutrient-table-head" }, Sl = { key: 0 }, Al = ["href"], Il = { key: 1 }, El = { key: 2 }, xl = ["href"], Ul = ["href"], jl = {
  __name: "FoodDetailModal",
  props: { foodId: String },
  emits: ["close", "add"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = x(n.foodId), i = x(100), u = x(xe()), c = x("unspecified"), f = x(null);
    be(() => n.foodId, (J) => {
      d.value = J;
    }), be(d, () => {
      f.value = null;
    });
    const v = Y(() => ce[d.value]), m = x("");
    async function C() {
      const J = d.value;
      m.value = "";
      try {
        await Ze(J);
      } catch (q) {
        d.value === J && (m.value = q.message);
      }
    }
    be(d, C, { immediate: !0 });
    const h = Y(() => Fo(ce[n.foodId])), g = Y(() => at.some((J) => typeof v.value?.nutrients?.[J.id] != "number")), y = Y(() => v.value?.__summary ? null : Ft(v.value, g.value ? f.value : null)), p = Y(() => on([{ foodId: v.value.key, grams: Number(i.value), nutritionSnapshot: y.value }]).totals), $ = Y(() => !v.value?.__summary && Number(i.value) >= 0.1 && Number(i.value) <= 5e3 && u.value && u.value <= xe()), { photo: k, loading: U, failed: O } = Ks(() => v.value), P = Y(() => v.value?.imageCredit || k.value?.imageCredit || k.value);
    function z() {
      $.value && r("add", { foodId: v.value.key, grams: Number(i.value), date: u.value, meal: c.value, nutritionSnapshot: y.value });
    }
    return (J, q) => v.value ? (a(), ve(ot, {
      key: 0,
      title: "食物详情",
      wide: "",
      onClose: q[6] || (q[6] = (F) => J.$emit("close"))
    }, {
      default: st(() => [
        e("div", ll, [
          e("figure", null, [
            V(Qn, {
              food: v.value,
              photo: b(k),
              loading: b(U),
              failed: b(O),
              label: !1,
              lazy: !1,
              class: "vb-food-detail-image"
            }, null, 8, ["food", "photo", "loading", "failed"])
          ]),
          e("div", null, [
            e("p", il, l(v.value.categoryName), 1),
            e("h1", null, l(b(Ws)(v.value.key) || b(pn)(v.value)), 1),
            e("p", rl, l(b(Xn)(v.value)), 1),
            e("span", ul, l(v.value.source ? "数据库" : f.value ? "AI估算" : "数据不完整"), 1),
            h.value.length ? (a(), o("label", dl, [
              q[7] || (q[7] = T("选择营养样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": q[0] || (q[0] = (F) => d.value = F),
                "aria-label": "选择营养样本"
              }, [
                h.value.some((F) => F.id === n.foodId) ? w("", !0) : (a(), o("option", {
                  key: 0,
                  value: n.foodId
                }, "当前食物 · " + l(b(ce)[n.foodId]?.source ? "数据库" : "通用估算"), 9, cl)),
                (a(!0), o(B, null, K(h.value, (F) => (a(), o("option", {
                  key: F.id,
                  value: F.id
                }, l(F.label), 9, vl))), 128))
              ], 512), [
                [Oe, d.value]
              ]),
              q[8] || (q[8] = e("small", null, "按实际品种和做法选择，不同样本分别计算。", -1))
            ])) : w("", !0)
          ])
        ]),
        g.value && !v.value.__summary ? (a(), o("details", ml, [
          q[9] || (q[9] = e("summary", null, "查看估算依据与调整", -1)),
          V(el, {
            food: v.value,
            onResolved: q[1] || (q[1] = (F) => f.value = F)
          }, null, 8, ["food"])
        ])) : w("", !0),
        m.value ? (a(), o("p", pl, [
          T(l(m.value) + " ", 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: C
          }, "重试")
        ])) : w("", !0),
        e("form", {
          class: "vb-food-portion-form",
          onSubmit: vt(z, ["prevent"])
        }, [
          V(Ys, {
            food: v.value,
            onChoose: q[2] || (q[2] = (F) => i.value = F)
          }, null, 8, ["food"]),
          e("div", bl, [
            e("label", null, [
              q[10] || (q[10] = T("可食部重量", -1)),
              oe(e("input", {
                "onUpdate:modelValue": q[3] || (q[3] = (F) => i.value = F),
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                "aria-label": "实际食用克数"
              }, null, 512), [
                [ge, i.value]
              ]),
              q[11] || (q[11] = e("small", null, "克", -1))
            ]),
            e("label", null, [
              q[12] || (q[12] = T("记录日期", -1)),
              oe(e("input", {
                "onUpdate:modelValue": q[4] || (q[4] = (F) => u.value = F),
                type: "date",
                max: b(xe)(),
                required: ""
              }, null, 8, fl), [
                [ge, u.value]
              ])
            ]),
            e("label", null, [
              q[13] || (q[13] = T("餐次", -1)),
              oe(e("select", {
                "onUpdate:modelValue": q[5] || (q[5] = (F) => c.value = F)
              }, [
                (a(!0), o(B, null, K(b(Tt), ([F, re]) => (a(), o("option", {
                  key: F,
                  value: F
                }, l(re), 9, gl))), 128))
              ], 512), [
                [Oe, c.value]
              ])
            ])
          ]),
          e("div", hl, [
            (a(!0), o(B, null, K(b(at), (F) => (a(), o("div", {
              key: F.id
            }, [
              e("span", null, l(F.id === "carbs" ? "碳水" : F.name), 1),
              e("strong", null, [
                T(l(b(us)(p.value[F.id])) + " ", 1),
                p.value[F.id].value != null || p.value[F.id].range ? (a(), o("small", yl, l(F.unit), 1)) : w("", !0)
              ]),
              p.value[F.id].range ? (a(), o("small", kl, "AI估算")) : w("", !0)
            ]))), 128))
          ]),
          e("button", {
            class: "vb-button vb-button-primary",
            type: "submit",
            disabled: !$.value
          }, [
            V(H, {
              name: "plus",
              size: 16
            }),
            q[14] || (q[14] = T("添加记录", -1))
          ], 8, wl),
          q[15] || (q[15] = e("small", { class: "vb-data-note" }, "加入本次选择，实际吃过后保存当天记录。", -1))
        ], 32),
        e("details", $l, [
          q[20] || (q[20] = e("summary", null, "查看完整营养与依据", -1)),
          q[21] || (q[21] = e("p", null, "每100克可食部；未知值不按0计算。AI单值为参考估算，不是实测值；旧估算范围按上下限中点换算。", -1)),
          e("div", _l, [
            e("div", Cl, [
              q[16] || (q[16] = e("span", null, "营养指标", -1)),
              q[17] || (q[17] = e("span", null, "每100克数据库值", -1)),
              e("span", null, "本份 " + l(i.value) + " 克", 1)
            ]),
            (a(!0), o(B, null, K(b(ka), (F) => (a(), o("div", {
              key: F.id
            }, [
              e("span", null, l(F.name), 1),
              e("span", null, l(b(dt)(v.value.nutrients[F.id])) + " " + l(v.value.nutrients[F.id] != null ? F.unit : ""), 1),
              e("span", null, l(b(us)(p.value[F.id])) + " " + l(p.value[F.id].value != null || p.value[F.id].range ? F.unit : "") + l(p.value[F.id].range ? " · AI估算" : ""), 1)
            ]))), 128))
          ]),
          e("p", null, "完整样本：" + l(v.value.name), 1),
          v.value.source ? (a(), o("p", Sl, [
            e("a", {
              href: v.value.source.url,
              target: "_blank",
              rel: "noopener"
            }, l(v.value.source.name), 9, Al),
            T(" · " + l(v.value.source.id) + " · " + l(v.value.source.license), 1),
            q[18] || (q[18] = e("br", null, null, -1)),
            T(l(v.value.source.description), 1)
          ])) : (a(), o("p", Il, "当前食物无可靠配方成分表；仅显示已保存的AI宏量营养估算，其余未知。")),
          q[22] || (q[22] = e("p", null, "碳水为差减法，维A采用RAE，叶酸采用DFE；不同口径不直接换算。", -1)),
          P.value ? (a(), o("p", El, [
            q[19] || (q[19] = T("图片：", -1)),
            e("a", {
              href: P.value.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, l(P.value.title), 9, xl),
            T(" / " + l(P.value.author) + " · ", 1),
            e("a", {
              href: P.value.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, l(P.value.license), 9, Ul),
            T(" · " + l(P.value.modifications), 1)
          ])) : w("", !0)
        ])
      ]),
      _: 1
    })) : w("", !0);
  }
}, Dl = { class: "vb-report-heading" }, Rl = { class: "vb-small-label" }, Nl = { class: "vb-pill" }, Tl = {
  key: 0,
  class: "vb-data-note"
}, Pl = { key: 1 }, Ol = ["disabled"], Ml = {
  key: 2,
  class: "vb-inline-warning"
}, zl = {
  key: 3,
  class: "vb-inline-warning"
}, Fl = { key: 4 }, Ll = {
  key: 5,
  class: "vb-ai-progress vb-report-progress",
  role: "status"
}, Vl = {
  key: 6,
  class: "vb-report-error",
  role: "alert"
}, Bl = ["disabled"], ql = {
  key: 7,
  class: "vb-feature-error"
}, Gl = {
  key: 0,
  class: "vb-report-estimation",
  "aria-live": "polite"
}, Jl = { class: "vb-report-estimation-heading" }, Hl = { class: "vb-pill" }, Wl = {
  key: 0,
  class: "vb-report-estimation-list"
}, Kl = { class: "vb-report-estimation-values" }, Yl = {
  key: 1,
  class: "vb-intake-more"
}, Xl = { class: "vb-report-comparison" }, Ql = { key: 0 }, Zl = { key: 1 }, ei = { key: 2 }, ti = { key: 3 }, ni = { key: 4 }, si = { key: 5 }, ai = { key: 6 }, oi = { key: 7 }, li = {
  key: 9,
  class: "vb-report-content"
}, ii = { class: "vb-report-summary" }, ri = { class: "vb-inline-warning" }, ui = {
  key: 10,
  class: "vb-intake-more"
}, di = { class: "vb-report-meta" }, ci = { key: 0 }, vi = {
  __name: "AiReportModal",
  props: { report: Object, record: Object, stale: Boolean, error: String, date: String },
  emits: ["close", "retry", "record"],
  setup(t) {
    const s = t, n = Y(() => s.report?.calculation?.targets || Ds(s.report?.snapshot?.profile)), r = Y(() => {
      const h = s.report?.snapshot, g = s.report?.calculation?.estimation?.foods || [];
      if (!h || !g.length) return h?.intake;
      const y = Bn(h.entries || [], g, { model: s.report?.model, generatedAt: s.report?.generatedAt });
      return on(y);
    }), d = [
      ["overview", "摄入概况"],
      ["targetComparison", "与目标的关系"],
      ["foodMix", "食物搭配"],
      ["attention", "值得关注"],
      ["suggestions", "下一餐可以这样调整"]
    ], i = (h) => h ? new Date(h).toLocaleString("zh-CN", { hour12: !1 }) : "", u = Y(() => (s.report?.snapshot?.entries || []).flatMap((h) => {
      const g = h.referenceConfirmed === !1 ? null : ce[h.foodId], y = at.filter((p) => {
        const $ = Vn(h, g, p.id);
        return typeof $.value != "number" && !$.range;
      }).map((p) => p.id);
      return y.length ? [{ name: h.name, grams: h.grams, missing: y }] : [];
    })), c = Y(() => s.report?.calculation?.estimation?.missingFoodCount ?? u.value.length), f = Y(() => s.report?.calculation?.estimation?.foods || []), v = (h) => (h > 0 ? "+" : h < 0 ? "−" : "") + dt(Math.abs(h)), m = (h) => v(wa(h)), C = (h) => `${Object.values(h?.values || {}).some((y) => y && typeof y.value != "number" && typeof y.low == "number" && typeof y.high == "number") ? "旧估算范围按上下限中点换为单值参考；" : ""}${h?.assumption || ""}`;
    return (h, g) => (a(), ve(ot, {
      title: "AI 营养分析",
      wide: "",
      onClose: g[5] || (g[5] = (y) => h.$emit("close"))
    }, {
      default: st(() => [
        e("div", Dl, [
          e("div", null, [
            e("span", Rl, l(t.report?.date || t.record?.date || t.date), 1),
            g[6] || (g[6] = e("h3", null, "读懂这一天的饮食", -1))
          ]),
          e("span", Nl, l(t.report?.status === "complete" ? "分析完成" : t.report?.status === "pending" ? "分析中" : ["failed", "interrupted"].includes(t.report?.status) || t.error ? "未完成" : t.record ? "尚未生成" : "无饮食记录"), 1)
        ]),
        t.record ? (a(), o("p", Tl, "饮食记录已保存，保存后自动生成 AI 分析；失败时可在这里重试。")) : w("", !0),
        t.record && !t.report && !t.error ? (a(), o("section", Pl, [
          g[7] || (g[7] = e("p", null, "分析时向维衡 AI发送当天食物、份量、营养汇总和必要的身体档案，不发送备注和照片。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: g[0] || (g[0] = (y) => h.$emit("retry"))
          }, "开始AI分析", 8, Ol)
        ])) : w("", !0),
        t.stale && t.record && t.report?.status === "complete" ? (a(), o("p", Ml, [
          g[8] || (g[8] = T("记录已更新，当前结果对应旧记录。", -1)),
          t.report?.status !== "pending" ? (a(), o("button", {
            key: 0,
            class: "vb-text-button",
            onClick: g[1] || (g[1] = (y) => h.$emit("retry"))
          }, "重新分析")) : w("", !0)
        ])) : w("", !0),
        !t.record && t.report ? (a(), o("p", zl, "当前没有对应的饮食记录，仍可查看已保存的报告快照。")) : t.record ? w("", !0) : (a(), o("section", Fl, [
          g[9] || (g[9] = e("h3", null, "所选日期还没有饮食记录", -1)),
          g[10] || (g[10] = e("p", null, "先保存一餐，再生成这一天的报告。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: g[2] || (g[2] = (y) => h.$emit("record"))
          }, "去记录饮食")
        ])),
        t.report?.status === "pending" ? (a(), o("div", Ll, [
          g[12] || (g[12] = e("span", { class: "vb-loading-ring" }, null, -1)),
          e("div", null, [
            g[11] || (g[11] = e("strong", null, "正在分析饮食搭配与营养目标…", -1)),
            e("small", null, l(c.value ? "同时自动估算 " + c.value + " 项食物的缺失指标。" : "程序已计算营养汇总，维衡 AI 正在生成解释与建议。"), 1)
          ])
        ])) : w("", !0),
        t.error || ["failed", "interrupted"].includes(t.report?.status) ? (a(), o("div", Vl, [
          e("h3", null, l(t.report?.status === "interrupted" ? "AI 分析已中断" : "AI 分析生成失败"), 1),
          e("p", null, l(t.error || t.report.error), 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: !t.record,
            onClick: g[3] || (g[3] = (y) => h.$emit("retry"))
          }, "重新分析", 8, Bl)
        ])) : w("", !0),
        t.report?.persistenceFailed ? (a(), o("p", ql, "报告暂时未写入浏览器数据库，请保留此页并检查存储权限。")) : w("", !0),
        t.report?.snapshot ? (a(), o(B, { key: 8 }, [
          g[16] || (g[16] = e("h3", { class: "vb-report-section-title" }, "今日摄入汇总", -1)),
          V(Jn, {
            summary: r.value || t.report.snapshot.intake,
            targets: n.value,
            estimating: t.report.status === "pending",
            details: ""
          }, null, 8, ["summary", "targets", "estimating"]),
          c.value ? (a(), o("section", Gl, [
            e("div", Jl, [
              e("div", null, [
                e("h3", null, l(c.value === 1 ? "有 1 项食物缺少部分营养数据" : `有多项食物缺少部分营养数据（${c.value} 项）`), 1),
                g[13] || (g[13] = e("p", null, "缺少数据库数据的食物会按识别名称和确认克数估算，并计入上方合计；维生素和矿物质仍以可靠数据为准。", -1))
              ]),
              e("span", Hl, l(t.report?.status === "pending" ? "正在估算" : "AI 参考估算"), 1)
            ]),
            g[14] || (g[14] = e("p", { class: "vb-data-note" }, "缺失数据按常见品种与做法给出AI单值参考，不是数据库值或检测结果；旧估算范围按上下限中点换算。", -1)),
            f.value.length ? (a(), o("ul", Wl, [
              (a(!0), o(B, null, K(f.value, (y) => (a(), o("li", {
                key: y.entryId
              }, [
                e("div", null, [
                  e("strong", null, l(y.name) + " · " + l(b(dt)(y.grams)) + " 克", 1),
                  e("small", null, l(C(y)), 1)
                ]),
                e("div", Kl, [
                  (a(!0), o(B, null, K(b(at).filter((p) => b(ln)(y.values[p.id], p.unit) !== null), (p) => (a(), o("span", {
                    key: p.id
                  }, l(p.id === "carbs" ? "碳水" : p.name) + " " + l(b(dt)(b(ln)(y.values[p.id], p.unit))) + " " + l(p.unit), 1))), 128))
                ])
              ]))), 128))
            ])) : w("", !0)
          ])) : w("", !0),
          t.report.calculation?.comparison ? (a(), o("details", Yl, [
            g[15] || (g[15] = e("summary", null, "查看与需求参考的比较", -1)),
            e("div", Xl, [
              (a(!0), o(B, null, K(t.report.calculation.comparison, (y) => (a(), o("div", {
                key: y.id
              }, [
                e("span", null, l(y.id === "carbs" ? "碳水" : y.name), 1),
                y.estimatedRange?.delta ? (a(), o("strong", Ql, " AI 估算参考差值：" + l(m(y.estimatedRange.delta)) + " " + l(y.unit), 1)) : y.delta !== null ? (a(), o("strong", Zl, l(y.delta > 0 ? "+" : "") + l(b(dt)(y.delta)) + " " + l(y.unit), 1)) : (a(), o("strong", ei, l(y.estimatedRange || y.complete && y.target === null ? "缺少个人目标，无法计算差值" : "AI 估算尚未完成"), 1)),
                y.estimatedRange?.delta ? (a(), o("small", ti, "按数据库已知值与 AI 单值估算计算；旧范围按中点换算。记录未必覆盖全天，不代表达标或不足。")) : y.estimatedRange && !y.estimatedRange.delta ? (a(), o("small", ni, "含AI单值估算，暂无适用个人目标。")) : y.delta !== null ? (a(), o("small", si, "记录合计减去全天目标，记录未必覆盖全天。")) : y.complete && y.target === null ? (a(), o("small", ai, "请完善个人营养档案后再查看与目标的差值。")) : (a(), o("small", oi, "数据不完整，暂不比较。"))
              ]))), 128))
            ])
          ])) : w("", !0)
        ], 64)) : w("", !0),
        t.report?.result ? (a(), o("div", li, [
          g[17] || (g[17] = e("span", { class: "vb-small-label" }, "AI 解释与建议", -1)),
          e("p", ii, l(t.report.result.summary), 1),
          (a(), o(B, null, K(d, ([y, p]) => e("section", { key: y }, [
            t.report.result[y]?.length ? (a(), o(B, { key: 0 }, [
              e("h3", null, l(p), 1),
              e("ul", null, [
                (a(!0), o(B, null, K(t.report.result[y], ($, k) => (a(), o("li", { key: k }, l($), 1))), 128))
              ])
            ], 64)) : w("", !0)
          ])), 64)),
          e("p", ri, "分析范围：" + l(t.report.result.scope || "仅针对已记录的食物，不能代替身体检测或专业诊疗。"), 1)
        ])) : w("", !0),
        t.report ? (a(), o("details", ui, [
          g[18] || (g[18] = e("summary", null, "查看分析信息", -1)),
          e("div", di, [
            e("span", null, "生成时间：" + l(i(t.report.generatedAt) || "尚未生成"), 1),
            t.report.model ? (a(), o("span", ci, "由 " + l(b(kt)(t.report.model)) + " 生成", 1)) : w("", !0),
            e("span", null, "数据版本：" + l(t.report.dataVersion), 1),
            e("span", null, "食物库：" + l(t.report.snapshot?.intake?.dataVersion), 1),
            e("small", null, l(b(Ts)), 1)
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
let nt;
function mi(t, s = 600) {
  const n = String(t || "").replace(/```[\s\S]*?```/g, "").replace(/!?\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/<[^>]*>/g, "").replace(/\[\d+\]/g, "").replace(/^[\s#>*|\-]+/gm, "").replace(/[*_`|]/g, "").replace(/\s+/g, " ").trim();
  if (n.length <= s) return n;
  const r = n.slice(0, s), d = Math.max(r.lastIndexOf("。"), r.lastIndexOf("；"), r.lastIndexOf(". "));
  return (d > s / 2 ? r.slice(0, d + 1) : r) + "。摘要播报结束，完整内容请查看页面。";
}
function pi({ host: t = globalThis, onState: s = () => {
} } = {}) {
  let n = null, r = !1;
  const d = () => !!t.speechSynthesis && typeof t.SpeechSynthesisUtterance == "function";
  function i() {
    const f = n;
    n = null, f && (f.onend = f.onerror = null, nt === c && (t.speechSynthesis.cancel(), nt = null), s({ speaking: !1, error: "" }));
  }
  function u(f) {
    if (r) return !1;
    if (!d())
      return s({ speaking: !1, error: "当前浏览器不支持语音播报，请阅读文字摘要。" }), !1;
    const v = mi(f);
    if (!v) return !1;
    nt?.stop();
    try {
      const m = new t.SpeechSynthesisUtterance(v);
      n = m, nt = c, m.lang = "zh-CN", m.rate = 1;
      const C = t.speechSynthesis.getVoices();
      return m.voice = C.find((h) => /^zh[-_]CN$/i.test(h.lang) && h.localService) || C.find((h) => /^zh/i.test(h.lang) && h.localService) || C.find((h) => /^zh/i.test(h.lang)) || null, m.onend = () => {
        n === m && (n = null, nt === c && (nt = null), s({ speaking: !1, error: "" }));
      }, m.onerror = () => {
        n === m && (n = null, nt === c && (nt = null), s({ speaking: !1, error: "浏览器未能完成播报，可以重试或阅读文字摘要。" }));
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
function ms() {
  nt?.stop();
}
const bi = { class: "vb-speech-playback" }, fi = ["aria-pressed", "disabled"], gi = {
  key: 0,
  role: "status"
}, hi = {
  __name: "SpeechPlayback",
  props: { text: String, active: { type: Boolean, default: !0 }, label: { type: String, default: "播报摘要" } },
  setup(t) {
    const s = t, n = x({ speaking: !1, error: "" }), r = pi({ host: window, onState: (u) => {
      n.value = u;
    } });
    function d() {
      n.value.speaking ? r.stop() : r.speak(s.text);
    }
    function i() {
      document.hidden && r.stop();
    }
    return be([() => s.text, () => s.active], () => r.stop()), Fe(() => document.addEventListener("visibilitychange", i)), Te(() => {
      r.dispose(), document.removeEventListener("visibilitychange", i);
    }), (u, c) => (a(), o("div", bi, [
      e("button", {
        type: "button",
        class: "vb-text-button",
        "aria-pressed": n.value.speaking,
        disabled: !t.active || !t.text?.trim(),
        title: "由浏览器语音服务播报摘要，可随时停止",
        onClick: d
      }, [
        V(H, {
          name: n.value.speaking ? "stop" : "speaker",
          size: 16
        }, null, 8, ["name"]),
        T(l(n.value.speaking ? "停止播报" : t.label), 1)
      ], 8, fi),
      n.value.error ? (a(), o("small", gi, l(n.value.error), 1)) : w("", !0)
    ]));
  }
}, Xs = /* @__PURE__ */ Be(hi, [["__scopeId", "data-v-6ba794f5"]]), yi = { key: 0 }, ki = { key: 1 }, wi = {
  key: 2,
  role: "status"
}, $i = /* @__PURE__ */ pt({
  __name: "CreditCostHint",
  props: {
    kind: {}
  },
  setup(t) {
    const s = t, n = Fn("openMembership"), r = Y(() => Ve(s.kind)), d = Y(() => Ue.value?.balance === 0);
    return (i, u) => (a(), o("span", {
      class: $e(["vb-credit-hint", { "is-credit-short": r.value || d.value }])
    }, [
      t.kind === "photo" && b(Ue)?.guest && b(Ue).guestPhotos ? (a(), o("span", yi, "游客免费识别剩余 " + l(b(Ue).guestPhotos.remaining) + " / " + l(b(Ue).guestPhotos.limit) + " 次 · 本次消耗 " + l(b(Tn)(t.kind)) + " 分", 1)) : (a(), o("span", ki, "当前积分 " + l(b(Ue)?.balance ?? "—") + " · 本次消耗 " + l(b(Tn)(t.kind)), 1)),
      r.value || d.value ? (a(), o("span", wi, l(d.value ? "当前暂无积分。" : "当前积分不足以完成本次操作。") + l(b(Ue)?.todayClaimable ? "可领取今日免费积分。" : "可查看会员方案。"), 1)) : w("", !0),
      (r.value || d.value) && b(n) ? (a(), o("button", {
        key: 3,
        class: "vb-text-button",
        type: "button",
        onClick: u[0] || (u[0] = //@ts-ignore
        (...c) => b(n) && b(n)(...c))
      }, "前往会员中心")) : w("", !0)
    ], 2));
  }
}), Zn = /* @__PURE__ */ Be($i, [["__scopeId", "data-v-06f41179"]]);
function _i(t, s) {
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
class Ci {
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
        const s = _i(this.chunks, this.context.sampleRate);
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
function Si({ host: t = globalThis, engineFactory: s = () => new Ci(t), onState: n = () => {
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
  function g(k, U = !1, O = !1) {
    const P = h();
    if (O) try {
      P?.abort();
    } catch {
    }
    C({ phase: "idle", interim: "", message: k, error: U });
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
    const U = /* @__PURE__ */ new Set(), O = () => !u && d === k;
    k.onpermission = () => {
      O() && C({ message: "请允许浏览器使用麦克风，说完后点击停止。" });
    }, k.ontranscribing = () => {
      O() && C({ phase: "stopping", message: "正在上传录音并识别…" });
    }, k.onlimit = () => {
      O() && $();
    }, k.onstart = () => {
      O() && (i !== void 0 && m(i), C({ phase: "listening", message: "正在聆听，再次点击可停止。", error: !1 }), i = v(() => {
        O() && $();
      }, 6e4));
    }, k.onresult = (P) => {
      if (!O()) return;
      const z = [], J = [];
      for (let q = 0; q < P.results.length; q++) {
        const F = P.results[q], re = String(F?.[0]?.transcript || "");
        F?.isFinal ? U.has(q) || (U.add(q), re.trim() && z.push(re)) : J.push(re);
      }
      z.length && (c = !0, r(z.join("").trim())), O() && C({ interim: J.join("").slice(0, 240) });
    }, k.onerror = (P) => {
      if (!O()) return;
      g({
        unsupported: "当前浏览器不支持录音，请升级浏览器，或使用输入法的语音功能。",
        network: "录音上传或识别连接失败，请检查网络后重试。已输入的文字会保留。",
        "recognition-failed": "本次语音识别中断，请重试。已识别的文字会保留。",
        "not-allowed": "未获得麦克风权限，请在浏览器的网站设置中允许麦克风后重试。",
        "audio-capture": "未检测到可用麦克风，请检查设备连接与权限。",
        aborted: "语音输入已停止。"
      }[P.error] || (P.error === "service-error" ? String(P.message || "语音服务暂时不可用。").slice(0, 100) : "语音识别失败，请重试或使用文字输入。"), P.error !== "aborted", !0);
    }, k.onend = () => {
      O() && g(c ? "语音已转成文字，请核对后发送。" : "没有识别到文字，可以再次点击语音输入。");
    }, C({ phase: "starting", interim: "", message: "正在准备中文语音识别，请稍候…", error: !1 });
    try {
      return k.start(), O() && f.phase === "starting" && (i = v(() => {
        O() && g("麦克风准备超时，请检查权限后重试。", !0, !0);
      }, 3e4)), !0;
    } catch {
      return O() && g("无法开启麦克风，请检查浏览器权限后重试。", !0, !0), !1;
    }
  }
  function $() {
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
  return { start: p, stop: $, cancel: y, dispose() {
    y(), u = !0;
  } };
}
function Ai(t, s, n = 1200) {
  const r = String(s || "").trim(), d = String(t || ""), i = d + (d && r && !/\s$/.test(d) ? " " : "") + r;
  return { text: i.slice(0, n), truncated: i.length > n };
}
function On(t) {
  const s = String(t || "");
  return /^(?:好的[，,\s]*)?pdf(?:格式)?[。.!！]?$/i.test(s.trim()) ? "pdf" : /^(?:好的[，,\s]*)?(?:word|docx)(?:格式)?[。.!！]?$/i.test(s.trim()) ? "docx" : !/(生成|导出|下载|保存|制作|整理|做成|转换|转成|给我|发我|用|格式|create|generate|export|download|save|make|convert)/i.test(s) || /^(什么是|如何|怎么|为什么|what\b|how\b|why\b)/i.test(s.trim()) ? null : [["pdf", /pdf/i], ["docx", /word|docx|\.doc\b/i], ["png", /png|长图|图片文档|图片格式|(?:导出|保存).{0,8}图片/i]].map(([r, d]) => ({ format: r, index: s.search(d) })).filter((r) => r.index >= 0).sort((r, d) => r.index - d.index)[0]?.format || null;
}
function Ii(t) {
  const s = String(t || "").trim(), n = /^\s*#{1,6}\s+\S/m.exec(s);
  if (!n || !n.index) return s;
  const r = s.slice(0, n.index), d = r.split(`
`).map((c) => c.trim()).filter((c) => c && !/^[-*_]{3,}$/.test(c)), i = /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i, u = /(身高|体重|年龄|孕期|哺乳|过敏|疾病|营养|能量|热量|kcal|蛋白|用药)/i;
  return i.test(r) && d.every((c) => /(PDF|Word|文件|附件|导出|下载|复制|格式)/i.test(c) && !u.test(c)) ? s.slice(n.index).trim() : s;
}
function In(t) {
  const s = String(t || "").trim();
  return s.length < 400 && !/^\s*(?:#{1,6}\s|\|)/m.test(s) && /(?:无法|不能|没法|不支持).{0,35}(?:PDF|Word|文件|附件)/i.test(s);
}
function Ei(t) {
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
      const i = Ei(d[2]);
      s.push(i ? je("a", { href: i, target: "_blank", rel: "noopener noreferrer" }, d[1]) : d[0]);
    } else d[3] !== void 0 ? s.push(je("strong", null, d[3])) : s.push(je("code", null, d[4]));
    r = n.lastIndex;
  }
  return r < t.length && s.push(t.slice(r)), s;
}
function ps(t) {
  return t.trim().replace(/^\||\|$/g, "").split("|").map((s) => s.trim());
}
function bs(t) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(t);
}
function xi(t) {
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
    if (r + 1 < s.length && d.includes("|") && bs(s[r + 1])) {
      const v = ps(d), m = [];
      for (r += 2; r < s.length && s[r].trim() && s[r].includes("|"); ) m.push(ps(s[r++]));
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
    for (r++; r < s.length && s[r].trim() && !/^\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|```|~~~)/.test(s[r]) && !(r + 1 < s.length && s[r].includes("|") && bs(s[r + 1])); ) f.push(s[r++]);
    n.push(je("p", null, Dt(f.join(`
`))));
  }
  return n;
}
const an = pt({
  name: "SafeMarkdown",
  props: { content: { type: String, default: "" } },
  setup(t) {
    return () => je("div", { class: "vb-safe-markdown" }, xi(t.content));
  }
}), Ui = ["aria-busy"], ji = {
  class: "vb-chat-export-options",
  "aria-label": "下载计划"
}, Di = ["href", "download", "title"], Ri = ["disabled", "onClick"], Ni = {
  key: 0,
  role: "status"
}, Ti = {
  key: 1,
  role: "alert"
}, Pi = { key: 2 }, Oi = {
  __name: "ChatMessageExport",
  props: { content: { type: String, required: !0 }, question: { type: String, default: "" }, auto: Boolean },
  emits: ["retry"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = x({}), i = x(""), u = x(""), c = x("");
    let f = 0, v = !1, m = !1;
    const C = Y(() => On(n.question)), h = Y(() => i.value || C.value || "pdf"), g = Y(() => ({ pdf: "PDF", docx: "Word", png: "图片" })[h.value]), y = Y(() => d.value[h.value]), p = Y(() => Ii(n.content));
    function $() {
      for (const O of Object.values(d.value)) setTimeout(() => URL.revokeObjectURL(O.url), 3e4);
      d.value = {};
    }
    async function k(O = h.value) {
      if (u.value || d.value[O]) {
        d.value[O] && (i.value = O);
        return;
      }
      const P = f, z = p.value, J = n.question;
      i.value = O, u.value = O, c.value = "";
      try {
        if (C.value && In(z)) throw new Error("尚未生成文档正文，请重新生成。");
        const { createChatExport: q, preparedChatDownload: F } = await import("./chatExport-BCM5BWUu.js");
        if (P !== f) return;
        const re = await q(O, z, { question: J });
        if (P !== f) return;
        d.value = { ...d.value, [O]: F(re) };
      } catch (q) {
        P === f && (c.value = q instanceof Error ? q.message : "文件生成失败，请重试。");
      } finally {
        P === f && (u.value = "");
      }
    }
    function U() {
      !v || !n.auto || !C.value || m || u.value || d.value[C.value] || c.value || (m = !0, requestAnimationFrame(() => setTimeout(() => {
        m = !1, v && n.auto && C.value && k(C.value);
      }, 0)));
    }
    return be(() => [n.content, n.question], () => {
      f++, $(), i.value = "", u.value = "", c.value = "", U();
    }), be(() => n.auto, U), Fe(() => {
      v = !0, U();
    }), Te(() => {
      v = !1, f++, $();
    }), (O, P) => C.value ? (a(), o("div", {
      key: 0,
      class: "vb-chat-document",
      "aria-label": "计划正文与下载",
      "aria-busy": !!u.value
    }, [
      V(b(an), {
        class: "vb-chat-document-body",
        content: p.value
      }, null, 8, ["content"]),
      e("div", ji, [
        (a(), o(B, null, K([["pdf", "PDF"], ["docx", "Word"], ["png", "长图"]], ([z, J]) => (a(), o(B, { key: z }, [
          d.value[z] ? (a(), o("a", {
            key: 0,
            href: d.value[z].url,
            download: d.value[z].filename,
            title: d.value[z].filename
          }, l(z === "png" ? "保存长图" : "下载 " + J), 9, Di)) : (a(), o("button", {
            key: 1,
            type: "button",
            disabled: !!u.value,
            onClick: (q) => k(z)
          }, l(u.value === z ? "正在生成…" : "生成 " + J), 9, Ri))
        ], 64))), 64))
      ]),
      y.value ? (a(), o("small", Ni, l(g.value) + " 文件已生成", 1)) : w("", !0),
      c.value ? (a(), o("div", Ti, [
        e("p", null, l(c.value), 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: P[0] || (P[0] = (z) => b(In)(p.value) ? r("retry") : k())
        }, l(b(In)(p.value) ? "重新生成正文" : "重试生成文件"), 1)
      ])) : w("", !0),
      y.value?.pageCount ? (a(), o("small", Pi, "内容较长，" + l(y.value.pageCount) + " 张图片已打包为 ZIP。", 1)) : w("", !0)
    ], 8, Ui)) : w("", !0);
  }
}, Mi = /* @__PURE__ */ Be(Oi, [["__scopeId", "data-v-3fcab6f8"]]);
function zi({ viewport: t, isActive: s = () => !0, onChange: n = () => {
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
function Fi({ viewport: t, content: s, active: n, thread: r, messages: d }) {
  const i = x(!1), u = zi({ viewport: () => t.value, isActive: () => n.value, onChange: (p) => i.value = p });
  let c = !1, f = !1, v = !1, m, C;
  function h(p = !1) {
    v = v || p, !(!c || f) && (f = !0, We(() => {
      if (!c) {
        f = !1;
        return;
      }
      m = requestAnimationFrame(() => {
        if (m = void 0, f = !1, !c) return;
        const $ = v;
        v = !1, u.layout($);
      });
    }));
  }
  function g() {
    C?.disconnect(), t.value && C?.observe(t.value), s.value && C?.observe(s.value), h();
  }
  const y = () => h();
  return be(d, () => h(), { deep: !0, flush: "post" }), be([r, n], () => h(!0), { flush: "post" }), be([t, s], g, { flush: "post" }), Fe(() => {
    c = !0, typeof ResizeObserver < "u" && (C = new ResizeObserver(y)), g(), window.addEventListener("resize", y), h(!0);
  }), Te(() => {
    c = !1, C?.disconnect(), m !== void 0 && cancelAnimationFrame(m), window.removeEventListener("resize", y);
  }), { showJump: i, onScroll: u.onScroll, onContentLoad: y, jumpToLatest: () => h(!0) };
}
function Li({ root: t, header: s, composer: n, onResize: r = () => {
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
  be([t, s, n], C, { flush: "post" }), Fe(() => {
    u = !0, typeof ResizeObserver < "u" && (d = new ResizeObserver(m)), C(), window.addEventListener("resize", m, { passive: !0 });
  }), Te(() => {
    u = !1, d?.disconnect(), window.removeEventListener("resize", m), i !== void 0 && cancelAnimationFrame(i);
  });
}
function Vi(t, s, n) {
  return t.push({ id: s, role: "assistant", content: "", status: "sending", createdAt: n }), t[t.length - 1];
}
function fs(t, s = {}, n = []) {
  const r = new Set(n), d = {};
  for (const i of new Set((t.threads || []).map((u) => u.date))) {
    const u = (t.threads || []).filter((m) => m.date === i).sort((m, C) => String(C.createdAt || "").localeCompare(String(m.createdAt || ""))), c = u.find((m) => m.id === s[i]), f = u.find((m) => m.id === t.activeByDate?.[i]), v = c && (c.messages?.length || r.has(c.id)) ? c : f?.messages?.length ? f : u.find((m) => m.messages?.length) || c || f || u[0];
    v && (d[i] = v.id);
  }
  return d;
}
const Bi = 24e3, gs = 220;
function qi(t, s) {
  const n = Date.parse(t || s || "");
  return Number.isFinite(n) ? n : 0;
}
function hs(t) {
  const s = String(t || "").trim();
  return s.length > gs ? `${s.slice(0, gs)}…` : s;
}
function Gi(t, s, n = !0) {
  if (!n || !Array.isArray(t)) return "";
  const r = [];
  for (const u of t) {
    if (!u || u.id === s || !Array.isArray(u.messages)) continue;
    const c = u.messages;
    for (let f = 0; f < c.length - 1; f++) {
      const v = c[f], m = c[f + 1];
      if (v?.role !== "user" || m?.role !== "assistant" || v.status !== "complete" || m.status !== "complete" || v.attachments?.length || m.attachments?.length) continue;
      const C = hs(v.content), h = hs(m.content);
      !C || !h || (r.push({
        date: typeof u.date == "string" ? u.date : "",
        time: qi(v.createdAt, u.createdAt),
        user: C,
        assistant: h
      }), f++);
    }
  }
  const d = r.sort((u, c) => u.time - c.time).slice(-50);
  let i = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  for (; i.length > Bi && d.length; )
    d.shift(), i = d.map((u) => `${u.date ? `日期 ${u.date}：` : ""}用户：${u.user}
助手：${u.assistant}`).join(`

`);
  return i;
}
function Ji(t) {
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
const Hi = 3, Wi = 24e3, ys = 6e4, Ki = 8e5, Yi = 6, Xi = ".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt,.md,.csv,.json,.log";
function Qs(t) {
  const s = String(t.name || "").split(".").pop().toLowerCase(), n = ["jpg", "jpeg", "png", "webp"].includes(s) ? "image" : ["pdf", "docx", "txt", "md", "csv", "json", "log"].includes(s) ? "document" : null;
  if (!n) throw new Error("支持 JPG、PNG、WebP、PDF、DOCX、TXT、MD、CSV 和 JSON 文件。");
  if (!t.size) throw new Error("这个文件是空的，请重新选择。");
  if (t.size > (n === "image" ? 8 : 10) * 1024 * 1024)
    throw new Error(n === "image" ? "单张照片不能超过 8 MB。" : "单个文件不能超过 10 MB。");
  return n;
}
function Qi(t) {
  const s = String(t).replace(/\u0000/g, "").trim();
  if (!s) throw new Error("没有读取到文字。扫描版 PDF 请改为上传页面截图。");
  if (s.length > Wi) throw new Error("文件文字超过 24,000 字，请截取需要讨论的部分后上传。");
  return s;
}
let Rt;
function Zi() {
  return Rt || (Rt = new Promise((t, s) => {
    if (!globalThis.indexedDB) {
      s(new Error("浏览器无法保存聊天附件，请检查隐私设置。"));
      return;
    }
    const n = indexedDB.open(Ua("weiheng.chat-attachments.v1"), 1);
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
async function dn(t, s) {
  const n = await Zi();
  if (t === "readwrite" && ht()) throw new Error("正在重置本地数据，已停止保存附件。");
  return new Promise((r, d) => {
    const i = n.transaction("attachments", t), u = s(i.objectStore("attachments"));
    i.oncomplete = () => r(u.result), i.onerror = i.onabort = () => d(new Error("聊天附件保存失败，可能本地存储空间不足。"));
  });
}
const er = (t) => dn("readwrite", (s) => s.put(t));
async function En(t) {
  const s = await dn("readonly", (r) => r.get(t));
  if (s) return s;
  const n = await Fa("chat-image", t);
  if (n)
    return await dn("readwrite", (r) => r.put(n)), n;
}
async function Yt(t) {
  const s = await dn("readwrite", (n) => n.delete(t));
  return await za("chat-image", t), s;
}
function tr(t) {
  return new Promise((s, n) => {
    const r = new FileReader();
    r.onload = () => s(String(r.result)), r.onerror = () => n(new Error("照片读取失败，请重新选择。")), r.readAsDataURL(t);
  });
}
async function nr(t) {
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
      const u = await new Promise((f, v) => n.toBlob((m) => m ? f(m) : v(new Error("照片压缩失败。")), "image/jpeg", i)), c = await tr(u);
      if (c.length <= Ki) return c;
    }
    throw new Error("照片压缩后仍然过大，请裁剪后重试。");
  } finally {
    s.close();
  }
}
async function sr(t) {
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
async function ar(t) {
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
async function or(t, s) {
  const n = Qs(t), r = { id: s, kind: n, name: t.name.slice(0, 180), size: t.size, mimeType: t.type };
  if (n === "image") return { ...r, mimeType: "image/jpeg", dataUrl: await nr(t) };
  const d = t.name.split(".").pop()?.toLowerCase();
  let i;
  try {
    if (d === "pdf") i = await sr(t);
    else if (d === "docx") i = await ar(t);
    else {
      const u = new Uint8Array(await t.arrayBuffer());
      i = new TextDecoder().decode(u), i.includes("�") && (i = new TextDecoder("gb18030").decode(u));
    }
  } catch (u) {
    throw new Error(u instanceof Error && /[\u4e00-\u9fff]/.test(u.message) ? u.message : "文件无法读取，请确认文件完整，或另存为 TXT 后重试。");
  }
  return { ...r, text: Qi(i) };
}
const lr = { class: "vb-simple-actions" }, ir = { class: "vb-simple-date" }, rr = ["max", "disabled"], ur = { class: "vb-simple-options" }, dr = { "aria-label": "对话选项" }, cr = { class: "vb-simple-options-panel" }, vr = {
  key: 0,
  class: "vb-simple-history"
}, mr = ["value", "disabled"], pr = ["value"], br = ["value"], fr = { class: "vb-memory-toggle" }, gr = ["disabled"], hr = { class: "vb-simple-starters" }, yr = ["onClick"], kr = { class: "vb-simple-context" }, wr = {
  key: 0,
  class: "vb-simple-avatar",
  "aria-label": "维衡 AI"
}, $r = { class: "vb-simple-message-body" }, _r = {
  key: 0,
  class: "vb-chat-sent-attachments"
}, Cr = ["aria-label", "onClick"], Sr = ["src", "alt"], Ar = {
  key: 1,
  class: "vb-simple-loading"
}, Ir = {
  key: 2,
  class: "vb-simple-text"
}, Er = {
  class: "vb-simple-error",
  role: "alert"
}, xr = ["disabled", "onClick"], Ur = {
  key: 4,
  class: "vb-simple-text"
}, jr = {
  key: 7,
  class: "vb-chat-search-status",
  role: "status"
}, Dr = {
  key: 8,
  class: "vb-chat-search-warning"
}, Rr = {
  key: 9,
  class: "vb-chat-sources"
}, Nr = ["href"], Tr = {
  key: 10,
  class: "vb-chat-sources"
}, Pr = ["href"], Or = { key: 0 }, Mr = {
  key: 12,
  class: "vb-simple-message-meta"
}, zr = { class: "vb-simple-composer-inner" }, Fr = ["accept"], Lr = {
  key: 0,
  class: "vb-chat-draft-attachments",
  "aria-label": "待发送附件"
}, Vr = ["disabled", "aria-label", "onClick"], Br = ["src", "alt"], qr = {
  key: 0,
  role: "status"
}, Gr = {
  key: 1,
  role: "alert"
}, Jr = { key: 2 }, Hr = ["aria-label", "onClick"], Wr = { class: "vb-simple-editor-bottom" }, Kr = { class: "vb-chat-input-tools" }, Yr = {
  class: "vb-chat-search-toggle",
  title: "开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。"
}, Xr = { class: "vb-chat-send-actions" }, Qr = ["disabled"], Zr = ["aria-label", "aria-pressed", "disabled"], eu = ["aria-label", "disabled"], tu = ["role"], nu = {
  key: 1,
  class: "vb-simple-notice",
  role: "alert"
}, su = ["role"], au = { class: "vb-simple-footnote" }, ou = {
  key: 0,
  class: "vb-simple-quick"
}, lu = { class: "vb-simple-quick-panel" }, iu = ["onClick"], ru = { class: "vb-simple-privacy" }, uu = {
  key: 1,
  class: "vb-simple-status",
  role: "status"
}, du = { class: "vb-chat-footnote-end" }, cu = { class: "vb-reset-actions" }, vu = ["src", "alt"], mu = {
  key: 1,
  class: "vb-chat-text-preview"
}, pu = { class: "vb-data-note" }, ks = "weiheng.ai-diet-chat.v1", bu = /* @__PURE__ */ pt({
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
      return Array.isArray(R) ? R.flatMap((E) => {
        if (!E || typeof E != "object") return [];
        const A = E;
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
      return Array.isArray(R) ? R.flatMap((E) => {
        if (!E || typeof E != "object") return [];
        const A = E;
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
        const R = JSON.parse(ze.getItem(ks) || "null");
        if (!R || typeof R != "object") return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1 };
        const E = R, A = Array.isArray(E.threads) ? E.threads.flatMap((ie) => {
          if (!ie || typeof ie != "object") return [];
          const te = ie;
          return typeof te.id != "string" || !Ke(te.date) || !Array.isArray(te.messages) ? [] : [{
            id: te.id,
            date: te.date,
            createdAt: typeof te.createdAt == "string" ? te.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
            messages: te.messages.filter((pe) => !!(pe && typeof pe == "object" && ["user", "assistant"].includes(pe.role) && typeof pe.content == "string")).map((pe) => ({
              ...pe,
              status: pe.status === "sending" ? "failed" : pe.status,
              error: pe.status === "sending" ? "页面刷新时请求中断。点击重试可继续这条问题。" : pe.error,
              webSearch: typeof pe.webSearch == "boolean" ? pe.webSearch : void 0,
              webSearchStatus: typeof pe.webSearchStatus == "string" ? pe.webSearchStatus.slice(0, 80) : void 0,
              webSearchWarning: typeof pe.webSearchWarning == "string" ? pe.webSearchWarning.slice(0, 160) : void 0,
              webSources: u(pe.webSources),
              localSources: c(pe.localSources)
            }))
          }];
        }) : [], X = E.activeByDate && typeof E.activeByDate == "object" ? Object.fromEntries(Object.entries(E.activeByDate).filter(([ie, te]) => Ke(ie) && typeof te == "string")) : {};
        return { threads: A.slice(-60), activeByDate: X, memoryEnabled: E.memoryEnabled !== !1, webSearchEnabled: E.webSearchEnabled === !0 };
      } catch {
        return { threads: [], activeByDate: {}, memoryEnabled: !0, webSearchEnabled: !1 };
      }
    }
    const v = f(), m = x(v.threads), C = x(fs(v, v.activeByDate)), h = /* @__PURE__ */ new Set(), g = x(v.memoryEnabled), y = x(v.webSearchEnabled), p = x(xe());
    be(() => n.initialDate, (R) => {
      R && Ke(R) && R <= xe() && (p.value = R);
    });
    const $ = x(""), k = x(null);
    function U() {
      const R = k.value;
      R && (R.style.height = "auto", R.style.height = Math.min(R.scrollHeight, 120) + "px");
    }
    be($, () => {
      We(U);
    }, { flush: "post" }), Fe(() => {
      U(), window.addEventListener("resize", U);
    }), Te(() => window.removeEventListener("resize", U));
    const O = x(null), P = x([]), z = x({}), J = x(null), q = Y(() => P.value.some((R) => R.status === "ready"));
    let F = 0;
    const re = x(""), ue = x(""), ke = x(!1), Q = x(null), Ne = x(null), me = x(null), _e = x(null), Ae = x(null), Ce = Y(() => m.value.some((R) => R.messages.some((E) => E.status === "sending"))), se = Y(() => n.records.find((R) => R.date === p.value)), I = Y(() => se.value?.entries || []), S = Y(() => ({
      energy: typeof n.targets?.tdee == "number" ? n.targets.tdee : null,
      protein: n.targets?.macros?.find((R) => R.id === "protein")?.grams ?? null,
      carbs: n.targets?.macros?.find((R) => R.id === "carbs")?.grams ?? null,
      fat: n.targets?.macros?.find((R) => R.id === "fat")?.grams ?? null
    })), _ = Y(() => m.value.find((R) => R.id === C.value[p.value])), N = Y(() => _.value?.messages || []), { showJump: M, onScroll: ee, onContentLoad: le, jumpToLatest: de } = Fi({ viewport: _e, content: Ae, active: Y(() => n.active), thread: Y(() => _.value?.id), messages: N });
    Li({ root: Q, header: Ne, composer: me, onResize: le });
    const he = Y(() => m.value.filter((R) => R.messages.length).sort((R, E) => E.createdAt.localeCompare(R.createdAt)));
    function fe(R) {
      const E = R.target.value, A = m.value.find((X) => X.id === E);
      A && (p.value = A.date, C.value[A.date] = A.id);
    }
    function G(R) {
      const E = N.value, A = E.findIndex((X) => X.id === R);
      return E.slice(0, A).reverse().find((X) => X.role === "user")?.content || "";
    }
    function D(R) {
      const { id: E, kind: A, name: X, size: ie, mimeType: te } = R;
      return { id: E, kind: A, name: X, size: ie, mimeType: te };
    }
    function j(R) {
      return R >= 1024 * 1024 ? `${(R / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(R / 1024))} KB`;
    }
    async function Z(R) {
      const E = F;
      ue.value = "";
      for (const A of R) {
        if (E !== F) break;
        if (P.value.length >= Hi) {
          ue.value = "每条消息最多添加 3 个附件。";
          break;
        }
        let X;
        try {
          X = Qs(A);
        } catch (te) {
          ue.value = te instanceof Error ? te.message : "这个文件暂不支持。";
          continue;
        }
        const ie = i();
        P.value.push({ id: ie, kind: X, name: A.name.slice(0, 180), size: A.size, mimeType: A.type, status: "reading" });
        try {
          const te = await or(A, ie);
          if (!P.value.some((De) => De.id === ie)) continue;
          if (P.value.reduce((De, Pe) => De + (Pe.value?.text?.length || 0), te.text?.length || 0) > ys) throw new Error("本条消息的附件文字总量不能超过 60,000 字。");
          await er(te);
          const Se = P.value.find((De) => De.id === ie);
          if (!Se) {
            await Yt(ie);
            continue;
          }
          z.value[ie] = te, Se.value = te, Se.status = "ready";
        } catch (te) {
          const pe = P.value.find((Se) => Se.id === ie);
          pe && (pe.status = "failed", pe.error = te instanceof Error ? te.message : "附件读取失败，请重新选择。");
        }
      }
    }
    function ae(R) {
      const E = R.target, A = Array.from(E.files || []);
      E.value = "", Z(A);
    }
    function Ie(R) {
      const E = Array.from(R.clipboardData?.files || []).filter((A) => A.type.startsWith("image/"));
      E.length && (R.preventDefault(), Z(E));
    }
    function St(R) {
      R.dataTransfer?.types.includes("Files") && R.preventDefault();
    }
    function Ee(R) {
      const E = Array.from(R.dataTransfer?.files || []);
      E.length && (R.preventDefault(), Z(E));
    }
    function At(R) {
      P.value = P.value.filter((E) => E.id !== R), delete z.value[R], Yt(R).catch(() => {
        ue.value = "本地附件未能移除，请检查存储设置。";
      });
    }
    function fn() {
      const R = P.value.flatMap((A) => A.status === "ready" && A.value ? [A.value] : []), E = new Set(R.map((A) => A.id));
      return P.value = P.value.filter((A) => !E.has(A.id)), R;
    }
    async function wt(R) {
      try {
        const E = z.value[R.id] || await En(R.id);
        if (!E) throw new Error("附件已不在本地存储中，请重新添加。");
        J.value = E;
      } catch (E) {
        ue.value = E instanceof Error ? E.message : "无法预览附件。";
      }
    }
    const Lt = x(0), It = () => {
      Lt.value++;
    };
    window.addEventListener("weiheng-media-synced", It), Te(() => window.removeEventListener("weiheng-media-synced", It)), be(() => [N.value.flatMap((R) => R.attachments || []).map((R) => R.id).join(","), Lt.value], async () => {
      for (const R of N.value.flatMap((E) => E.attachments || []))
        if (!z.value[R.id])
          try {
            const E = await En(R.id);
            E && (z.value[R.id] = E);
          } catch {
          }
    }, { immediate: !0 });
    function qe(R) {
      const E = { id: i(), date: R, createdAt: (/* @__PURE__ */ new Date()).toISOString(), messages: [] };
      if (m.value.push(E), m.value.length > 60) {
        const A = m.value.splice(0, m.value.length - 60);
        Vt(A.flatMap((X) => X.messages));
      }
      return C.value[R] = E.id, E;
    }
    function Vt(R) {
      for (const E of R.flatMap((A) => A.attachments || []))
        delete z.value[E.id], Yt(E.id).catch(() => {
          re.value = "部分旧附件未能清理，请检查浏览器存储设置。";
        });
    }
    function lt(R) {
      const E = C.value[R];
      if (E && m.value.some((X) => X.id === E)) return;
      const A = m.value.filter((X) => X.date === R).sort((X, ie) => ie.createdAt.localeCompare(X.createdAt))[0];
      A ? C.value[R] = A.id : qe(R);
    }
    lt(p.value), be(p, (R) => {
      if (!Ke(R) || R > xe()) {
        p.value = xe();
        return;
      }
      lt(R), ue.value = "";
    });
    let Et = !1, xt = !1;
    function Ut() {
      if (Ce.value) {
        xt = !0;
        return;
      }
      xt = !1, Et = !0;
      const R = f();
      m.value = R.threads, C.value = fs(R, C.value, [...h]), g.value = R.memoryEnabled, y.value = R.webSearchEnabled, lt(p.value), We(() => {
        Et = !1;
      });
    }
    window.addEventListener("weiheng-chat-synced", Ut), Te(() => window.removeEventListener("weiheng-chat-synced", Ut));
    let et;
    function Ye() {
      if (et && clearTimeout(et), et = void 0, !ht())
        try {
          ze.setItem(ks, JSON.stringify({ threads: m.value, activeByDate: C.value, memoryEnabled: g.value, webSearchEnabled: y.value })), re.value = "";
        } catch {
          re.value = "浏览器未能保存对话记录；请检查本地存储空间或隐私设置。";
        }
    }
    function Bt() {
      Et || (et && clearTimeout(et), et = setTimeout(Ye, 160));
    }
    be([m, C, g, y], Bt, { deep: !0 });
    function $t() {
      Ye();
    }
    typeof window < "u" && (window.addEventListener("pagehide", $t), window.addEventListener("weiheng-chat-flush", $t)), Te(() => {
      Ye(), typeof window < "u" && (window.removeEventListener("pagehide", $t), window.removeEventListener("weiheng-chat-flush", $t));
    });
    let Ge;
    function gn() {
      const R = Ge;
      R && (Ge = void 0, R.controller.abort(), R.assistantMessage.status === "sending" && (R.assistantMessage.status = "failed", R.assistantMessage.error = "这条回复已被新消息打断。你可以继续聊天，也可以重试这条问题。"), Ye());
    }
    function qt(R) {
      const E = new Date(R);
      return Number.isNaN(E.getTime()) ? "新对话" : E.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    }
    function Gt(R) {
      const E = new Date(R);
      return Number.isNaN(E.getTime()) ? "" : E.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    }
    function Jt() {
      return I.value.map((R) => ({
        foodId: R.foodId,
        name: R.name,
        grams: R.grams,
        meal: R.meal,
        referenceConfirmed: R.referenceConfirmed,
        source: R.source,
        nutritionSnapshot: R.nutritionSnapshot
      }));
    }
    async function Ht(R, E) {
      const A = R.slice(0, E).filter((Se) => Se.status === "complete"), X = [];
      for (const { role: Se, content: De, attachments: Pe } of A) {
        const tt = { role: Se, content: De.slice(0, 1200), attachments: Pe };
        Se === "user" ? X.at(-1)?.role === "user" ? X[X.length - 1] = tt : X.push(tt) : X.at(-1)?.role === "user" && X.push(tt);
      }
      for (; X[0]?.role !== "user"; ) X.shift();
      const ie = X.slice(-11);
      for (; ie.reduce((Se, De) => Se + De.content.length, 0) > 9e3; ) ie.splice(0, 2);
      let te = 0, pe = 0;
      for (let Se = ie.length - 1; Se >= 0; Se--) {
        const De = ie[Se], Pe = [];
        let tt = !1;
        for (const Wt of De.attachments || []) {
          const rt = z.value[Wt.id] || await En(Wt.id);
          if (!rt) {
            if (Se === ie.length - 1) throw new Error("找不到这条问题的本地附件，请重新添加后发送。");
            tt = !0;
            continue;
          }
          if (te + (rt.text?.length || 0) > ys || rt.kind === "image" && pe >= Yi) {
            tt = !0;
            continue;
          }
          te += rt.text?.length || 0, rt.kind === "image" && pe++, Pe.push(rt);
        }
        De.attachments = Pe.length ? Pe : void 0, tt && (De.content = De.content.slice(0, 1100) + `
（这条较早消息的附件未带入本次请求，请勿推测其内容。）`);
      }
      return ie;
    }
    async function _t(R, E, A = []) {
      if (Ve("chat")) return !1;
      const X = R.trim() || (A.length ? "请帮我分析这些附件。" : "");
      if (!X || X.length > 1200) return !1;
      gn(), lt(p.value);
      const ie = _.value;
      if (!ie) return !1;
      let te, pe, Se = y.value;
      if (E) {
        pe = ie.messages.findIndex((Qe) => Qe.id === E && Qe.role === "assistant");
        const He = ie.messages[pe - 1];
        if (pe < 1 || He?.role !== "user")
          return ue.value = "找不到这条问题对应的对话，请开始新对话后重试。", !1;
        Se = He.webSearch !== !1, te = ie.messages[pe], te.status = "sending", te.error = void 0, te.content = "", te.webSearchWarning = void 0, te.webSources = void 0, te.localSources = void 0, te.webSearchStatus = Se ? "正在联网搜索…" : "正在回复…";
      } else {
        for (const He of A)
          He.kind === "image" && La("chat-image", He).catch(() => {
          });
        ie.messages.push({ id: i(), role: "user", content: X, attachments: A.length ? A.map(D) : void 0, webSearch: Se, status: "complete", createdAt: (/* @__PURE__ */ new Date()).toISOString() }), te = Vi(ie.messages, i(), (/* @__PURE__ */ new Date()).toISOString()), te.webSearchStatus = Se ? "正在联网搜索…" : "正在回复…", ie.messages.length > 120 && Vt(ie.messages.splice(0, ie.messages.length - 120)), pe = ie.messages.length - 1;
      }
      de(), Ye(), ue.value = "";
      const De = new AbortController(), Pe = { controller: De, assistantMessage: te };
      Ge = Pe;
      const tt = p.value, Wt = Jt(), rt = S.value, ca = Ji(n.profile), va = Gi(m.value, ie.id, g.value);
      try {
        const He = await Ht(ie.messages, pe);
        if (Ge !== Pe) return !1;
        if (He.at(-1)?.role !== "user") throw new Error("对话状态不完整，请点击重试或开始新对话。");
        const Qe = await Gs("chat", {
          date: tt,
          messages: He,
          entries: Wt,
          targets: rt,
          profile: ca,
          memory: va,
          webSearch: Se
        }, (Me) => {
          Ge === Pe && (Me.type === "status" ? te.webSearchStatus = Me.message : Me.type === "delta" ? te.content += Me.text : Me.type === "done" && (typeof Me.content == "string" && (te.content = Me.content), te.model = Me.model, te.context = Me.contextSummary, te.createdAt = Me.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), te.webSources = u(Me.webSources), te.localSources = c(Me.localSources), te.webSearchWarning = Me.webSearchWarning, te.webSearchStatus = ""));
        }, De.signal);
        if (Ge !== Pe) return !1;
        if (!te.content.trim() || typeof Qe.model != "string")
          throw new Error("AI 返回的数据格式不正确，请重试。");
        return te.model = Qe.model, te.context = Qe.contextSummary, te.createdAt = Qe.generatedAt || (/* @__PURE__ */ new Date()).toISOString(), te.webSources = u(Qe.webSources), te.localSources = c(Qe.localSources), te.webSearchWarning = Qe.webSearchWarning, te.webSearchStatus = "", te.status = "complete", Ye(), Ra(), !0;
      } catch (He) {
        return Ge !== Pe || (te.status = "failed", te.error = He instanceof Error ? He.message : "AI 暂时无法回复，请重试。", te.webSearchStatus = "", Ye()), !1;
      } finally {
        Ge === Pe && (Ge = void 0), xt && !Ce.value && Ut();
      }
    }
    const W = x(""), L = x(""), ne = x("");
    function Xe() {
      !n.active || Le.value || !$.value.trim() || (L.value = "", ne.value = $.value, W.value = $.value, r("propose-voice-record", { transcript: $.value, date: p.value, actor: ye(), onSaved: hn, onClose: () => {
        W.value = "";
      } }));
    }
    function hn() {
      $.value === ne.value && ($.value = L.value), W.value = "", Je.value.message = "语音食物已保存，可在饮食记录中查看。", ue.value = "已确认写入饮食日记。";
    }
    const Je = x({ phase: "idle", interim: "", message: "", error: !1 }), Le = Y(() => Je.value.phase !== "idle"), it = Si({ host: window, onState: (R) => {
      Je.value = R;
    }, onTranscript: (R) => {
      if (!n.active) return;
      const E = Ai($.value, R);
      $.value = E.text, E.truncated && (it.cancel(), ue.value = "输入已达到 1200 字上限，请编辑后发送。");
    } });
    function la() {
      n.active && fetch("/api/speech/status", { credentials: "same-origin" }).catch(() => {
      });
    }
    be(() => n.active, la, { immediate: !0 });
    function ia() {
      Le.value ? it.stop() : (ms(), it.start());
    }
    function ss() {
      document.hidden && it.cancel();
    }
    be([() => n.active, () => _.value?.id, p, ye], () => {
      it.cancel(), W.value = "", r("cancel-voice-record"), ms();
    }), Fe(() => {
      document.addEventListener("visibilitychange", ss), window.addEventListener("pagehide", it.cancel);
    }), Te(() => {
      it.dispose(), document.removeEventListener("visibilitychange", ss), window.removeEventListener("pagehide", it.cancel);
    });
    function as() {
      if (Le.value || Ve("chat")) return;
      const R = $.value.trim();
      if (!R && !q.value || R.length > 1200) return;
      const E = fn();
      $.value = "", _t(R, void 0, E);
    }
    function os(R) {
      $.value = R, We(() => document.getElementById("vb-diet-chat-input")?.focus());
    }
    function ra(R) {
      R.key === "Enter" && !R.shiftKey && !R.isComposing && (R.preventDefault(), as());
    }
    function ls(R) {
      const E = N.value.findIndex((X) => X.id === R), A = N.value[E - 1];
      E > 0 && A?.role === "user" && _t(A.content, R);
    }
    function ua() {
      F++, h.add(qe(p.value).id);
      for (const R of P.value) At(R.id);
      ue.value = "";
    }
    function da() {
      ke.value = !1;
      const R = m.value.flatMap((E) => E.messages.flatMap((A) => A.attachments || []));
      for (const E of R)
        delete z.value[E.id], Yt(E.id).catch(() => {
          re.value = "部分本地附件未能清除，请检查浏览器存储设置。";
        });
      Da(), m.value = [], C.value = {}, re.value = "", lt(p.value), ue.value = "当前空间的聊天记录已清除。";
    }
    return (R, E) => (a(), o("section", {
      ref_key: "chatRoot",
      ref: Q,
      class: "vb-chat-page vb-simple-chat",
      "aria-label": "维衡 AI 助手对话"
    }, [
      e("header", {
        ref_key: "chatHeader",
        ref: Ne,
        class: "vb-simple-header"
      }, [
        E[19] || (E[19] = e("div", { class: "vb-simple-title" }, [
          e("h1", null, "维衡 AI 助手"),
          e("p", null, "聊聊想法；开启记忆后，也能延续之前的对话。")
        ], -1)),
        e("div", lr, [
          e("label", ir, [
            V(H, {
              name: "calendar",
              size: 16
            }),
            E[13] || (E[13] = e("span", { class: "vb-sr-only" }, "选择饮食日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": E[0] || (E[0] = (A) => p.value = A),
              type: "date",
              max: b(xe)(),
              disabled: Ce.value,
              "aria-label": "选择饮食日期"
            }, null, 8, rr), [
              [ge, p.value]
            ])
          ]),
          e("button", {
            type: "button",
            class: "vb-simple-new",
            onClick: ua
          }, [
            V(H, {
              name: "plus",
              size: 16
            }),
            E[14] || (E[14] = T("新对话", -1))
          ]),
          e("details", ur, [
            e("summary", dr, [
              E[15] || (E[15] = T("更多", -1)),
              V(H, {
                name: "chevron",
                size: 14
              })
            ]),
            e("div", cr, [
              he.value.length ? (a(), o("label", vr, [
                E[16] || (E[16] = T(" 历史对话 ", -1)),
                e("select", {
                  value: _.value?.id,
                  disabled: Ce.value,
                  "aria-label": "切换历史对话",
                  onChange: fe
                }, [
                  N.value.length ? w("", !0) : (a(), o("option", {
                    key: 0,
                    value: _.value?.id
                  }, "当前新对话", 8, pr)),
                  (a(!0), o(B, null, K(he.value, (A) => (a(), o("option", {
                    key: A.id,
                    value: A.id
                  }, l(A.date) + " · " + l(qt(A.createdAt)) + " · " + l(A.messages.length) + " 条消息", 9, br))), 128))
                ], 40, mr)
              ])) : w("", !0),
              e("label", fr, [
                oe(e("input", {
                  "onUpdate:modelValue": E[1] || (E[1] = (A) => g.value = A),
                  type: "checkbox"
                }, null, 512), [
                  [gt, g.value]
                ]),
                E[17] || (E[17] = e("span", null, [
                  e("strong", null, "跨对话记忆"),
                  e("small", null, "开启后，新对话会参考近期完整文字交流（不含附件），并随提问发送给 AI。")
                ], -1))
              ]),
              E[18] || (E[18] = e("p", null, "游客对话保存在当前浏览器，登录后文字对话按账号同步。测试账号为多人共用，其他使用者也能看到该账号的聊天；个人聊天请使用自己的账号。", -1)),
              e("button", {
                type: "button",
                disabled: Ce.value,
                onClick: E[2] || (E[2] = (A) => ke.value = !0)
              }, "清除本地记录", 8, gr)
            ])
          ])
        ])
      ], 512),
      e("div", {
        ref_key: "conversation",
        ref: _e,
        class: $e(["vb-simple-scroll", { "is-empty": !N.value.length }]),
        onScrollPassive: E[3] || (E[3] = //@ts-ignore
        (...A) => b(ee) && b(ee)(...A)),
        onLoadCapture: E[4] || (E[4] = //@ts-ignore
        (...A) => b(le) && b(le)(...A)),
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text"
      }, [
        N.value.length ? (a(), o("div", {
          key: 1,
          ref_key: "conversationContent",
          ref: Ae,
          class: "vb-simple-thread"
        }, [
          (a(!0), o(B, null, K(N.value, (A) => (a(), o("article", {
            key: A.id,
            class: $e(["vb-simple-message", [`is-${A.role}`, `is-${A.status}`]])
          }, [
            A.role === "assistant" ? (a(), o("span", wr, [
              V(H, {
                name: "sparkles",
                size: 18
              })
            ])) : w("", !0),
            e("div", $r, [
              A.attachments?.length ? (a(), o("div", _r, [
                (a(!0), o(B, null, K(A.attachments, (X) => (a(), o("button", {
                  key: X.id,
                  type: "button",
                  class: "vb-chat-file",
                  "aria-label": "查看附件：" + X.name,
                  onClick: (ie) => wt(X)
                }, [
                  X.kind === "image" && z.value[X.id]?.dataUrl ? (a(), o("img", {
                    key: 0,
                    src: z.value[X.id].dataUrl,
                    alt: X.name
                  }, null, 8, Sr)) : (a(), ve(H, {
                    key: 1,
                    name: X.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, l(X.name), 1),
                    e("small", null, l(X.kind === "image" ? "照片" : "文件文字") + " · " + l(j(X.size)), 1)
                  ])
                ], 8, Cr))), 128))
              ])) : w("", !0),
              A.status === "sending" && !A.content ? (a(), o("div", Ar, [
                E[22] || (E[22] = e("span", { class: "vb-loading-ring" }, null, -1)),
                e("span", null, l(A.webSearchStatus || "正在回复…"), 1)
              ])) : A.status === "sending" ? (a(), o("div", Ir, [
                V(b(an), {
                  content: A.content
                }, null, 8, ["content"]),
                E[23] || (E[23] = e("span", {
                  class: "vb-chat-stream-cursor",
                  "aria-label": "正在生成"
                }, "▍", -1))
              ])) : A.status === "failed" ? (a(), o(B, { key: 3 }, [
                A.content ? (a(), ve(b(an), {
                  key: 0,
                  class: "vb-simple-text",
                  content: A.content
                }, null, 8, ["content"])) : w("", !0),
                e("p", Er, l(A.error || "AI 回复失败。"), 1),
                e("button", {
                  class: "vb-text-button vb-simple-retry",
                  type: "button",
                  disabled: b(Ve)("chat"),
                  onClick: (X) => ls(A.id)
                }, [
                  V(H, {
                    name: "activity",
                    size: 14
                  }),
                  E[24] || (E[24] = T("重试这条问题", -1))
                ], 8, xr)
              ], 64)) : A.role !== "assistant" ? (a(), o("p", Ur, l(A.content), 1)) : b(On)(G(A.id)) ? w("", !0) : (a(), ve(b(an), {
                key: 5,
                class: "vb-simple-text",
                content: A.content
              }, null, 8, ["content"])),
              A.role === "assistant" && A.status === "complete" && A.content.trim() && b(On)(G(A.id)) ? (a(), ve(Mi, {
                key: 6,
                content: A.content,
                question: G(A.id),
                auto: N.value.at(-1)?.id === A.id,
                onRetry: (X) => ls(A.id)
              }, null, 8, ["content", "question", "auto", "onRetry"])) : w("", !0),
              A.status === "sending" && A.content && A.webSearchStatus ? (a(), o("small", jr, l(A.webSearchStatus), 1)) : w("", !0),
              A.role === "assistant" && A.status === "complete" && A.webSearchWarning ? (a(), o("p", Dr, l(A.webSearchWarning), 1)) : w("", !0),
              A.role === "assistant" && A.status === "complete" && A.localSources?.length ? (a(), o("details", Rr, [
                e("summary", null, "本地参考依据 · " + l(A.localSources.length), 1),
                e("ol", null, [
                  (a(!0), o(B, null, K(A.localSources, (X, ie) => (a(), o("li", {
                    key: X.id
                  }, [
                    e("a", {
                      href: X.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + l(ie + 1) + "]", 1),
                      T(" " + l(X.sourceTitle || X.title), 1)
                    ], 8, Nr),
                    e("small", null, l(X.version) + " · " + l(X.kind) + " · " + l(X.title) + "：" + l(X.summary), 1)
                  ]))), 128))
                ])
              ])) : w("", !0),
              A.role === "assistant" && A.status === "complete" && A.webSources?.length ? (a(), o("details", Tr, [
                e("summary", null, "联网来源 · " + l(A.webSources.length), 1),
                e("ol", null, [
                  (a(!0), o(B, null, K(A.webSources, (X, ie) => (a(), o("li", {
                    key: X.url
                  }, [
                    e("a", {
                      href: X.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      e("span", null, "[" + l(ie + 1) + "]", 1),
                      T(" " + l(X.title), 1)
                    ], 8, Pr),
                    X.siteName || X.date ? (a(), o("small", Or, l([X.siteName, X.date].filter(Boolean).join(" · ")), 1)) : w("", !0)
                  ]))), 128))
                ])
              ])) : w("", !0),
              A.role === "assistant" && A.status === "complete" && A.content.trim() ? (a(), ve(Xs, {
                key: 11,
                text: A.content,
                active: t.active
              }, null, 8, ["text", "active"])) : w("", !0),
              A.status === "complete" ? (a(), o("small", Mr, [
                T(l(Gt(A.createdAt)), 1),
                A.role === "assistant" ? (a(), o(B, { key: 0 }, [
                  T(" · " + l(b(kt)(A.model)), 1)
                ], 64)) : w("", !0)
              ])) : w("", !0)
            ])
          ], 2))), 128))
        ], 512)) : (a(), o("div", {
          key: 0,
          ref_key: "conversationContent",
          ref: Ae,
          class: "vb-simple-welcome"
        }, [
          E[20] || (E[20] = e("h2", null, "今天想聊些什么？", -1)),
          E[21] || (E[21] = e("p", null, "从一个问题开始，或试试下面的提问。", -1)),
          e("div", hr, [
            (a(), o(B, null, K(d, (A) => e("button", {
              key: A,
              type: "button",
              onClick: (X) => os(A)
            }, [
              e("span", null, l(A), 1),
              V(H, {
                name: "arrow",
                size: 16
              })
            ], 8, yr)), 64))
          ]),
          e("small", kr, "饮食参考日期：" + l(p.value), 1)
        ], 512))
      ], 34),
      e("footer", {
        ref_key: "chatComposer",
        ref: me,
        class: "vb-simple-composer"
      }, [
        b(M) ? (a(), o("button", {
          key: 0,
          type: "button",
          class: "vb-chat-jump-bottom",
          "aria-label": "回到最新消息",
          title: "一键到底",
          onClick: E[5] || (E[5] = //@ts-ignore
          (...A) => b(de) && b(de)(...A))
        }, [
          V(H, {
            name: "arrow",
            size: 20
          })
        ])) : w("", !0),
        e("div", zr, [
          e("div", {
            class: "vb-simple-editor",
            onDragover: St,
            onDrop: Ee
          }, [
            e("input", {
              ref_key: "fileInput",
              ref: O,
              class: "vb-chat-file-input",
              type: "file",
              multiple: "",
              accept: b(Xi),
              "aria-label": "选择照片或文件",
              onChange: ae
            }, null, 40, Fr),
            P.value.length ? (a(), o("div", Lr, [
              (a(!0), o(B, null, K(P.value, (A) => (a(), o("div", {
                key: A.id,
                class: $e(["vb-chat-file", { "is-failed": A.status === "failed" }])
              }, [
                e("button", {
                  type: "button",
                  class: "vb-chat-file-preview",
                  disabled: A.status !== "ready",
                  "aria-label": "预览附件：" + A.name,
                  onClick: (X) => wt(A)
                }, [
                  A.value?.dataUrl ? (a(), o("img", {
                    key: 0,
                    src: A.value.dataUrl,
                    alt: A.name
                  }, null, 8, Br)) : (a(), ve(H, {
                    key: 1,
                    name: A.kind === "image" ? "image" : "report",
                    size: 22
                  }, null, 8, ["name"])),
                  e("span", null, [
                    e("strong", null, l(A.name), 1),
                    A.status === "reading" ? (a(), o("small", qr, "正在读取…")) : A.status === "failed" ? (a(), o("small", Gr, l(A.error), 1)) : (a(), o("small", Jr, l(j(A.size)) + " · 待发送", 1))
                  ])
                ], 8, Vr),
                e("button", {
                  type: "button",
                  class: "vb-chat-file-remove",
                  "aria-label": "移除附件：" + A.name,
                  onClick: (X) => At(A.id)
                }, [
                  V(H, {
                    name: "close",
                    size: 13
                  })
                ], 8, Hr)
              ], 2))), 128))
            ])) : w("", !0),
            E[28] || (E[28] = e("label", {
              class: "vb-sr-only",
              for: "vb-diet-chat-input"
            }, "输入你想聊的内容", -1)),
            oe(e("textarea", {
              ref_key: "draftInput",
              ref: k,
              id: "vb-diet-chat-input",
              "onUpdate:modelValue": E[6] || (E[6] = (A) => $.value = A),
              rows: "1",
              maxlength: "1200",
              placeholder: "问一个问题，或添加照片、文件…",
              onKeydown: ra,
              onPaste: Ie
            }, null, 544), [
              [ge, $.value]
            ]),
            e("div", Wr, [
              e("div", Kr, [
                e("button", {
                  type: "button",
                  class: "vb-chat-attach-button",
                  "aria-label": "添加照片或文件",
                  title: "添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB",
                  onClick: E[7] || (E[7] = (A) => O.value?.click())
                }, [
                  V(H, {
                    name: "paperclip",
                    size: 18
                  }),
                  E[25] || (E[25] = e("span", null, "附件", -1))
                ]),
                e("label", Yr, [
                  oe(e("input", {
                    "onUpdate:modelValue": E[8] || (E[8] = (A) => y.value = A),
                    type: "checkbox",
                    "aria-label": "联网搜索"
                  }, null, 512), [
                    [gt, y.value]
                  ]),
                  E[26] || (E[26] = e("span", null, "联网搜索", -1))
                ])
              ]),
              V(Zn, {
                kind: "chat",
                class: "vb-chat-credit"
              }),
              e("div", Xr, [
                $.value.trim() ? (a(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-chat-voice-button vb-voice-record-open",
                  "aria-label": "识别食物",
                  disabled: Le.value,
                  title: "从输入框文字识别食物，核对后再写入日记",
                  onClick: Xe
                }, [
                  V(H, {
                    name: "bowl",
                    size: 18
                  }),
                  E[27] || (E[27] = e("span", null, "识别食物", -1))
                ], 8, Qr)) : w("", !0),
                e("button", {
                  type: "button",
                  class: $e(["vb-chat-voice-button", { "is-listening": Le.value }]),
                  "aria-label": Le.value ? "停止语音输入" : "语音输入",
                  "aria-pressed": Le.value,
                  "aria-describedby": "vb-voice-help",
                  disabled: Je.value.phase === "stopping" || !Le.value && $.value.length >= 1200,
                  title: "云端中英语音识别：支持英文和数字，停止录音后转写，核对并点击发送",
                  onClick: ia
                }, [
                  V(H, {
                    name: Le.value ? "stop" : "microphone",
                    size: 18
                  }, null, 8, ["name"]),
                  e("span", null, l(Le.value ? "停止" : "语音"), 1)
                ], 10, Zr),
                e("button", {
                  type: "button",
                  class: "vb-button vb-button-primary vb-simple-send",
                  "aria-label": Ce.value ? "打断并发送" : "发送",
                  disabled: Le.value || b(Ve)("chat") || !$.value.trim() && !q.value,
                  onClick: E[9] || (E[9] = (A) => as())
                }, [
                  V(H, {
                    name: "arrow",
                    size: 16
                  }),
                  e("span", null, l(Ce.value ? "打断并发送" : "发送"), 1)
                ], 8, eu)
              ])
            ])
          ], 32),
          E[33] || (E[33] = e("p", {
            id: "vb-voice-help",
            class: "vb-sr-only"
          }, "停止后上传录音至本站服务器识别，不保存录音；文字核对后可点击“识别食物”，确认后才写入日记。", -1)),
          Je.value.interim || Je.value.message && (Je.value.error || Le.value) ? (a(), o("p", {
            key: 0,
            class: $e(["vb-voice-status", { "is-error": Je.value.error }]),
            role: Je.value.error ? "alert" : "status",
            "aria-live": "polite"
          }, l(Je.value.interim || Je.value.message), 11, tu)) : w("", !0),
          b(Re) && b(ja) === "error" ? (a(), o("p", nu, "聊天同步暂时失败，本机记录已保留，将自动重试。")) : w("", !0),
          re.value || ue.value ? (a(), o("p", {
            key: 2,
            class: "vb-simple-notice",
            role: re.value ? "alert" : "status"
          }, l(re.value || ue.value), 9, su)) : w("", !0),
          e("div", au, [
            N.value.length ? (a(), o("details", ou, [
              e("summary", null, [
                E[29] || (E[29] = T("快捷提问", -1)),
                V(H, {
                  name: "chevron",
                  size: 12
                })
              ]),
              e("div", lu, [
                (a(), o(B, null, K(d, (A) => e("button", {
                  key: A,
                  type: "button",
                  onClick: (X) => os(A)
                }, [
                  T(l(A), 1),
                  V(H, {
                    name: "arrow",
                    size: 14
                  })
                ], 8, iu)), 64))
              ])
            ])) : w("", !0),
            e("details", ru, [
              e("summary", null, [
                V(H, {
                  name: "lock",
                  size: 12
                }),
                E[30] || (E[30] = T("隐私与使用说明", -1))
              ]),
              E[31] || (E[31] = e("div", { class: "vb-simple-privacy-panel" }, [
                e("p", null, "语音在停止录音后上传至本站服务器识别，不保存录音。文字核对后可点击“识别食物”，确认后才写入日记。"),
                e("p", null, "附件支持 JPG、PNG、WebP、PDF、DOCX 和常见文本文件，每条消息最多 3 个。照片每张最多 8 MB，文件每个最多 10 MB、24,000 字；PDF 最多 40 页，仅提取可读文字，扫描件请改发截图。"),
                e("p", null, "发送前，附件只在当前浏览器读取。点击发送后，压缩照片、提取的文件文字和问题会发送给维衡 AI。登录后，已发送的聊天照片和文字对话按账号同步，聊天文件文字附件留在原浏览器。"),
                e("p", null, "点击发送时，会携带你当前浏览器中最新保存的身体档案（性别、年龄、身高、体重、活动水平），以及所选日期的食物名称、克数、餐次、程序计算的营养汇总与每日目标，供 维衡 AI 回答相关问题。修改档案后，下次提问会使用新数据；未填写的档案不会被猜测或补全。饮食记录中的照片、备注、健康标记和偏好备注不会自动发送。"),
                e("p", null, "开启“联网搜索”后，仅把本条问题文字（最多 128 字）发送给网页搜索接口；身体档案、饮食记录、附件和跨对话记忆不会发送给搜索接口。联网检索由 DeepSeek Search & Fetch 提供，可能产生搜索 API 费用。"),
                e("p", null, "跨对话记忆开启时，发送新问题会额外携带最多最近 50 轮完整的纯文字对话作为背景（不含附件）。为控制请求长度，每条记忆最多保留 220 字。可在“更多”中关闭；多人共用此浏览器时建议关闭。当前问题和最新身体档案优先于旧对话。"),
                e("p", null, "饮食相关回复仅供一般参考；引用营养数据时会区分程序计算值与未知项，不把缺失数据当作 0。")
              ], -1))
            ]),
            Ce.value ? (a(), o("span", uu, "正在回复，发送新消息可打断")) : w("", !0),
            e("span", du, [
              E[32] || (E[32] = e("span", { class: "vb-chat-keyboard-hint" }, "Enter 发送 · Shift+Enter 换行", -1)),
              T(l($.value.length ? `${$.value.length}/1200` : "AI 内容仅供参考"), 1)
            ])
          ])
        ])
      ], 512),
      ke.value ? (a(), ve(ot, {
        key: 0,
        title: "确认清空 AI 对话？",
        onClose: E[11] || (E[11] = (A) => ke.value = !1)
      }, {
        default: st(() => [
          E[34] || (E[34] = e("p", null, "将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。", -1)),
          e("div", cu, [
            e("button", {
              class: "vb-button vb-button-quiet",
              onClick: E[10] || (E[10] = (A) => ke.value = !1)
            }, "取消"),
            e("button", {
              class: "vb-button vb-button-primary",
              onClick: da
            }, "确认清空")
          ])
        ]),
        _: 1
      })) : w("", !0),
      J.value ? (a(), ve(ot, {
        key: 1,
        title: J.value.name,
        wide: "",
        onClose: E[12] || (E[12] = (A) => J.value = null)
      }, {
        default: st(() => [
          J.value.kind === "image" ? (a(), o("img", {
            key: 0,
            class: "vb-chat-image-preview",
            src: J.value.dataUrl,
            alt: J.value.name
          }, null, 8, vu)) : (a(), o("pre", mu, l(J.value.text), 1)),
          e("p", pu, l(J.value.kind === "image" ? "照片将压缩后发送。" : "这里只展示提取的文件文字。"), 1)
        ]),
        _: 1
      }, 8, ["title"])) : w("", !0)
    ], 512));
  }
}), fu = /* @__PURE__ */ Be(bu, [["__scopeId", "data-v-121e742c"]]), gu = {
  key: 0,
  class: "vb-page-title"
}, hu = {
  key: 1,
  class: "vb-date-tabs",
  "aria-label": "选择评估日期"
}, yu = ["aria-pressed", "onClick"], ku = { class: "vb-glass vb-review-hero" }, wu = { class: "vb-icon-badge vb-large-badge" }, $u = { class: "vb-small-label" }, _u = { class: "vb-coverage-score" }, Cu = { class: "vb-assessment-grid" }, Su = { class: "vb-glass vb-coverage-card" }, Au = { class: "vb-section-heading" }, Iu = { class: "vb-coverage-list" }, Eu = { class: "vb-food-category-icon" }, xu = { class: "vb-coverage-name" }, Uu = { key: 0 }, ju = {
  class: "vb-coverage-track",
  "aria-hidden": "true"
}, Du = { class: "vb-inline-note" }, Ru = { class: "vb-glass vb-suggestion-card" }, Nu = ["checked", "onChange"], Tu = {
  key: 3,
  class: "vb-glass vb-empty-review"
}, Pu = { class: "vb-empty-icon" }, Ou = { class: "vb-glass vb-supplement-card" }, Mu = { class: "vb-icon-badge" }, zu = {
  __name: "AssessmentPage",
  props: /* @__PURE__ */ is({ records: Array, habits: Object, flags: Array, embedded: Boolean }, {
    date: { type: String },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ is(["navigate", "toggle-habit"], ["update:date"]),
  setup(t) {
    const s = t, n = ma(t, "date"), r = x(s.records[0]?.date || ""), d = Y({
      get: () => n.value ?? r.value,
      set: (g) => {
        n.value === void 0 ? r.value = g : n.value = g;
      }
    });
    be(() => s.records, (g) => {
      g.some((y) => y.date === r.value) || (r.value = g[0]?.date || "");
    });
    const i = Y(() => s.records.find((g) => g.date === d.value)), u = (g) => Number(i.value?.foods?.[g]) || 0, c = Y(() => kn.filter((g) => u(g.key) <= 0)), f = Y(() => kn.length - c.value.length), v = Y(() => Math.max(1, ...Dn.map((g) => u(g.key)))), m = {
      vegetables: ["下一餐，多一种蔬菜", "按季节与口味，换一种颜色或种类。"],
      fruit: ["给日常留一份水果", "方便的时候，选择一种完整水果。"],
      staples: ["把主食也记下来", "完整记录，才能更清楚地回顾一天。"],
      wholegrains: ["让主食多一点变化", "试着用全谷物或杂豆替换部分精制主食。"],
      dairy: ["补充适合自己的奶类选择", "可选择奶类，或核对强化配方的替代品。"],
      protein: ["正餐配一种蛋白质食物", "肉、蛋、奶或豆制品可以按偏好轮换。"],
      fish: ["在后续餐次换一种搭配", "条件允许时，将鱼或水产加入食物轮换。"]
    }, C = Y(() => (c.value.length ? c.value.slice(0, 3) : [{ key: "variety" }, { key: "record" }]).map((g) => ({ key: g.key, title: m[g.key]?.[0] || (g.key === "variety" ? "继续保持食物多样性" : "记下今天的新搭配"), detail: m[g.key]?.[1] || "按自己的作息与口味，维持可持续的小习惯。" }))), h = (g) => (s.habits[d.value] || []).includes(g);
    return (g, y) => (a(), o(B, null, [
      t.embedded ? w("", !0) : (a(), o("div", gu, [
        y[4] || (y[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "从记录中，了解自己的日常"),
          e("h1", null, "AI 营养评估"),
          e("p", null, "看见食物搭配，找到下一餐可以尝试的小调整。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: y[0] || (y[0] = (p) => g.$emit("navigate", "diary"))
        }, [
          V(H, {
            name: "plus",
            size: 17
          }),
          y[3] || (y[3] = T("添加饮食记录", -1))
        ])
      ])),
      t.records.length > 1 ? (a(), o("div", hu, [
        (a(!0), o(B, null, K(t.records.slice(0, 7), (p) => (a(), o("button", {
          key: p.date,
          class: $e({ selected: d.value === p.date }),
          "aria-pressed": d.value === p.date,
          onClick: ($) => d.value = p.date
        }, l(p.date), 11, yu))), 128))
      ])) : w("", !0),
      i.value ? (a(), o(B, { key: 2 }, [
        e("section", ku, [
          e("span", wu, [
            V(H, {
              name: "leaf",
              size: 25
            })
          ]),
          e("div", null, [
            e("span", $u, l(i.value.date) + " · 饮食回顾", 1),
            e("h2", null, l(c.value.length ? "这些类别，这次还没有记到" : "这次记录覆盖了多类食物"), 1),
            e("p", null, l(c.value.length ? c.value.map((p) => p.name).join("、") : "保持多样性，也继续留意食物的份量与搭配。"), 1)
          ]),
          e("div", _u, [
            e("strong", null, [
              T(l(f.value), 1),
              e("small", null, " / " + l(b(kn).length), 1)
            ]),
            y[5] || (y[5] = e("span", null, "主要类别已记录", -1))
          ])
        ]),
        e("div", Cu, [
          e("section", Su, [
            e("div", Au, [
              y[6] || (y[6] = e("div", null, [
                e("h2", null, "食物类别覆盖"),
                e("p", null, "按这一日保存的食用克数汇总")
              ], -1)),
              V(H, { name: "chart" })
            ]),
            e("div", Iu, [
              (a(!0), o(B, null, K(b(Dn), (p) => (a(), o("div", {
                key: p.key,
                class: "vb-coverage-row"
              }, [
                e("span", Eu, [
                  V(H, {
                    name: b(Ps)[p.key],
                    size: 17
                  }, null, 8, ["name"])
                ]),
                e("span", xu, [
                  T(l(p.name), 1),
                  p.key === "snacks" ? (a(), o("small", Uu, "可选记录")) : w("", !0)
                ]),
                e("span", ju, [
                  e("i", {
                    style: xs({ width: u(p.key) / v.value * 100 + "%" })
                  }, null, 4)
                ]),
                e("span", {
                  class: $e(["vb-coverage-value", { "is-missing": !u(p.key) }])
                }, l(u(p.key) ? `${Math.round(u(p.key) * 10) / 10} g` : "未记录"), 3)
              ]))), 128))
            ]),
            e("p", Du, [
              V(H, {
                name: "info",
                size: 15
              }),
              y[7] || (y[7] = T("未记录不等于没吃，也不能据此判断营养缺乏。", -1))
            ])
          ]),
          e("section", Ru, [
            y[8] || (y[8] = e("div", { class: "vb-section-heading" }, [
              e("div", null, [
                e("h2", null, "下一餐，做一点小调整"),
                e("p", null, "选一件适合自己的事就好")
              ]),
              e("span", { class: "vb-pill" }, "可选建议")
            ], -1)),
            (a(!0), o(B, null, K(C.value, (p) => (a(), o("label", {
              key: p.key,
              class: $e(["vb-check-row", { done: h(p.key) }])
            }, [
              e("input", {
                type: "checkbox",
                checked: h(p.key),
                onChange: ($) => g.$emit("toggle-habit", d.value, p.key)
              }, null, 40, Nu),
              e("span", null, [
                e("strong", null, l(p.title), 1),
                e("small", null, l(p.detail), 1)
              ])
            ], 2))), 128)),
            y[9] || (y[9] = e("p", { class: "vb-section-note" }, "勾选仅记录行动，不会改变上面的食物统计。", -1))
          ])
        ])
      ], 64)) : (a(), o("section", Tu, [
        e("span", Pu, [
          V(H, {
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
          V(H, {
            name: "arrow",
            size: 17
          })
        ])
      ])),
      e("section", Ou, [
        e("span", Mu, [
          V(H, {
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
          V(H, {
            name: "arrow",
            size: 17
          })
        ])
      ])
    ], 64));
  }
}, Fu = {
  key: 0,
  class: "vb-page-title"
}, Lu = { class: "vb-date-input" }, Vu = { class: "vb-data-note vb-report-privacy" }, Bu = {
  key: 1,
  class: "vb-report-filter"
}, qu = {
  key: 2,
  class: "vb-report-list"
}, Gu = { class: "vb-report-card-top" }, Ju = { class: "vb-icon-badge" }, Hu = {
  key: 0,
  class: "vb-feature-error"
}, Wu = {
  key: 1,
  class: "vb-inline-warning"
}, Ku = { class: "vb-report-card-actions" }, Yu = ["onClick"], Xu = ["disabled", "onClick"], Qu = {
  key: 3,
  class: "vb-glass vb-report-empty"
}, Zu = { class: "vb-icon-badge" }, ed = /* @__PURE__ */ pt({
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
    const n = t, r = s, d = x(""), i = Y(() => n.selectedDate ?? d.value), { isStale: u } = Yn(), c = Y(() => n.reports.filter((C) => !i.value || C.date === i.value)), f = Y(() => n.records.find((C) => !i.value || C.date === i.value));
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
    return (C, h) => (a(), o(B, null, [
      t.embedded ? w("", !0) : (a(), o("div", Fu, [
        h[4] || (h[4] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "让每一次记录都有回顾"),
          e("h1", null, "AI 营养报告"),
          e("p", null, "按日期查看饮食分析，记录改变后可随时更新。")
        ], -1)),
        e("label", Lu, [
          V(H, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": h[0] || (h[0] = (g) => d.value = g),
            type: "date",
            "aria-label": "按饮食日期筛选报告"
          }, null, 512), [
            [ge, d.value]
          ])
        ])
      ])),
      e("p", Vu, l(b(Ts)) + "生成分析时，已确认的食物、克数与基础营养档案会经网站服务端发送给维衡 AI；照片和备注不随每日分析发送。", 1),
      !t.embedded && i.value ? (a(), o("div", Bu, [
        e("span", null, l(c.value.length) + " 份报告", 1),
        e("button", {
          type: "button",
          class: "vb-text-button",
          onClick: h[1] || (h[1] = (g) => d.value = "")
        }, "清除日期筛选")
      ])) : w("", !0),
      c.value.length ? (a(), o("div", qu, [
        (a(!0), o(B, null, K(c.value, (g) => (a(), o("article", {
          key: g.id,
          class: "vb-glass vb-report-card"
        }, [
          e("div", Gu, [
            e("span", Ju, [
              V(H, { name: "report" })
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
          v(g) ? m(g) === "需更新" ? (a(), o("small", Wu, "记录或个人目标已变化，此报告使用的是旧版本。")) : w("", !0) : (a(), o("small", Hu, "对应记录已删除，保留报告快照。")),
          e("div", Ku, [
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (y) => r("open", g.date, g.id)
            }, [
              h[5] || (h[5] = T("打开报告", -1)),
              V(H, {
                name: "arrow",
                size: 15
              })
            ], 8, Yu),
            e("button", {
              type: "button",
              class: "vb-text-button",
              disabled: g.status === "pending" || !v(g),
              onClick: (y) => r("retry", g.date)
            }, l(["failed", "interrupted"].includes(g.status) ? "重试分析" : "重新分析"), 9, Xu)
          ])
        ]))), 128))
      ])) : (a(), o("section", Qu, [
        e("span", Zu, [
          V(H, {
            name: "report",
            size: 25
          })
        ]),
        f.value ? (a(), o(B, { key: 0 }, [
          h[7] || (h[7] = e("h2", null, "有饮食记录，尚无 AI 报告", -1)),
          e("p", null, l(f.value.date) + " 的饮食已经保存，可以手动生成分析。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: h[2] || (h[2] = (g) => r("open", f.value.date, ""))
          }, [
            h[6] || (h[6] = T("前往生成报告", -1)),
            V(H, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64)) : (a(), o(B, { key: 1 }, [
          e("h2", null, l(i.value ? "所选日期还没有饮食记录" : "从记录第一餐开始"), 1),
          h[9] || (h[9] = e("p", null, "先保存饮食记录，再按需生成 AI 分析。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            onClick: h[3] || (h[3] = (g) => i.value ? r("record", i.value) : r("navigate", "diary"))
          }, [
            h[8] || (h[8] = T("去记录饮食", -1)),
            V(H, {
              name: "arrow",
              size: 17
            })
          ])
        ], 64))
      ]))
    ], 64));
  }
}), td = { class: "vb-page-title" }, nd = {
  class: "vb-assessment-block",
  "aria-labelledby": "diet-assessment-heading"
}, sd = { class: "vb-section-heading vb-integrated-heading" }, ad = { class: "vb-subtle-label" }, od = {
  class: "vb-assessment-block vb-assessment-reports",
  "aria-labelledby": "ai-report-heading"
}, ld = { class: "vb-section-heading vb-integrated-heading" }, id = { class: "vb-subtle-label" }, rd = /* @__PURE__ */ pt({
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
    const n = s, r = x(xe());
    function d(i, u) {
      n("openReport", i, u);
    }
    return (i, u) => (a(), o(B, null, [
      e("div", td, [
        u[10] || (u[10] = e("div", null, [
          e("h1", null, "营养摄入分析"),
          e("p", null, "摄入汇总、饮食结构和 AI 报告使用下方所选的同一饮食日期。未记录不计为 0。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: u[0] || (u[0] = (c) => n("recordDate", r.value))
        }, [
          V(H, {
            name: "plus",
            size: 17
          }),
          u[9] || (u[9] = T("添加饮食记录 ", -1))
        ])
      ]),
      V(Ma, {
        date: r.value,
        "onUpdate:date": u[1] || (u[1] = (c) => r.value = c),
        records: t.records,
        reports: t.reports,
        profile: t.profile || void 0,
        onNavigate: u[2] || (u[2] = (c) => n("navigate", c))
      }, null, 8, ["date", "records", "reports", "profile"]),
      e("section", nd, [
        e("div", sd, [
          u[11] || (u[11] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "饮食结构回顾"),
            e("h2", { id: "diet-assessment-heading" }, "食物类别评估")
          ], -1)),
          e("span", ad, l(r.value) + " · 按已保存记录统计", 1)
        ]),
        V(zu, {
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
      e("section", od, [
        e("div", ld, [
          u[12] || (u[12] = e("div", null, [
            e("p", { class: "vb-eyebrow" }, "每日 AI 分析"),
            e("h2", { id: "ai-report-heading" }, "AI 营养报告")
          ], -1)),
          e("span", id, "饮食日期 " + l(r.value), 1)
        ]),
        V(ed, {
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
}), ud = ["energy", "protein", "carbs", "fat"], cn = (t) => JSON.stringify([t.name?.trim(), Number(t.grams), t.reviewReason === "state_mismatch" ? null : t.foodId || null]);
function Mn(t) {
  const s = t.map((n) => {
    const r = n.reviewReason === "state_mismatch" ? null : n.foodId || null;
    return { ...n, foodId: r, referenceConfirmed: !0, nutritionSnapshot: Ft(ce[r]) };
  });
  return Bn(s, t.flatMap((n, r) => n.aiEstimate?.basis === cn(n) ? [{ ...n.aiEstimate, entryId: String(r) }] : []));
}
function es(t) {
  return Mn(t).map((s, n) => ({ entry: s, index: n })).filter(({ entry: s }) => ud.some((n) => s.nutritionSnapshot?.values?.[n] == null && !s.nutritionSnapshot?.ranges?.[n]));
}
function Zs(t, s, n) {
  if (!Array.isArray(n.estimates) || n.estimates.length !== s.length) throw Error("AI 补估结果不完整，请重试。");
  const r = /* @__PURE__ */ new Set(), d = t.map((i) => ({ ...i }));
  for (const i of n.estimates) {
    const u = Number(i.entryId), c = s[u];
    if (!Number.isInteger(u) || !c || r.has(u)) throw Error("AI 补估条目不匹配，请重试。");
    r.add(u), d[c.index].aiEstimate = { ...i, model: n.model, generatedAt: n.generatedAt, entryId: String(c.index), basis: cn(t[c.index]) };
  }
  if (es(d).length) throw Error("AI 补估结果不完整，请重试。");
  return d;
}
const Xt = /* @__PURE__ */ new Map();
function dd(t) {
  return t.reviewReason === "state_mismatch" || !t.foodId;
}
function cd(t) {
  return !!t.name?.trim() && (t.identityDecision === "selected" && !!t.foodId || t.identityDecision === "manual" && !t.foodId || t.identityDecision === "accepted" && !dd(t));
}
function zn(t) {
  return Array.isArray(t) && t.length > 0 && t.every((s) => typeof s.name == "string" && s.name.trim().length > 0 && s.name.length <= 100 && s.grams !== null && s.grams !== "" && Number.isFinite(Number(s.grams)) && Number(s.grams) >= 0.1 && Number(s.grams) <= 5e3);
}
function vd(t) {
  return zn(t) ? t.map((s) => {
    const n = s.reviewReason === "state_mismatch" ? null : s.foodId || null;
    return { ...s, foodId: n, name: s.name.trim(), grams: Number(s.grams), identityDecision: n ? "selected" : "manual" };
  }) : null;
}
function md(t) {
  return Array.isArray(t) && t.length > 0 && t.every((s) => cd(s) && s.grams !== null && s.grams !== "" && Number.isFinite(Number(s.grams)) && Number(s.grams) >= 0.1 && Number(s.grams) <= 5e3);
}
const pd = { class: "vb-photo-picker" }, bd = {
  key: 0,
  class: "vb-photo-preview"
}, fd = ["src"], gd = { class: "vb-photo-actions" }, hd = ["disabled"], yd = ["disabled"], kd = {
  key: 1,
  class: "vb-photo-hint",
  role: "status"
}, wd = {
  key: 2,
  class: "vb-photo-error",
  role: "alert"
}, $d = ["src"], _d = {
  __name: "DiaryPhotoPicker",
  props: { modelValue: { type: Object, default: null } },
  emits: ["update:modelValue", "selected"],
  setup(t, { emit: s }) {
    const n = s, r = x(!1), d = x(null), i = x(null), u = x(""), c = x(!1);
    function f(y) {
      return new Promise((p, $) => {
        const k = URL.createObjectURL(y), U = new Image();
        U.onload = () => p({ image: U, url: k }), U.onerror = () => {
          URL.revokeObjectURL(k), $(new Error("这张图片无法预览，请尝试 JPG、PNG 或 WebP 图片。"));
        }, U.src = k;
      });
    }
    function v(y, p) {
      return new Promise(($, k) => y.toBlob((U) => U ? $(U) : k(new Error("图片处理失败，请重新选择。")), "image/jpeg", p));
    }
    function m(y) {
      return new Promise((p, $) => {
        const k = new FileReader();
        k.onload = () => p(k.result), k.onerror = () => $(new Error("图片读取失败，请重新选择。")), k.readAsDataURL(y);
      });
    }
    async function C(y) {
      let p;
      try {
        const $ = await createImageBitmap(y);
        p = { image: $, width: $.width, height: $.height, cleanup: () => $.close() };
      } catch {
        const $ = await f(y);
        p = { image: $.image, width: $.image.naturalWidth, height: $.image.naturalHeight, cleanup: () => URL.revokeObjectURL($.url) };
      }
      try {
        const $ = Math.min(1, 1200 / Math.max(p.width, p.height)), k = document.createElement("canvas");
        k.width = Math.max(1, Math.round(p.width * $)), k.height = Math.max(1, Math.round(p.height * $));
        const U = k.getContext("2d");
        if (!U) throw new Error("浏览器暂不支持图片预览。");
        U.drawImage(p.image, 0, 0, k.width, k.height);
        let O = await v(k, 0.76);
        if (O.size > 32e4 && (O = await v(k, 0.58)), O.size > 32e4) {
          const P = document.createElement("canvas");
          P.width = Math.round(k.width * 0.75), P.height = Math.round(k.height * 0.75), P.getContext("2d")?.drawImage(k, 0, 0, P.width, P.height), O = await v(P, 0.58);
        }
        return await m(O);
      } finally {
        p.cleanup();
      }
    }
    async function h(y, p) {
      const $ = y.target, k = $.files?.[0];
      if ($.value = "", !!k) {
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
          const U = await C(k), O = { name: k.name.slice(0, 100), dataUrl: U, source: p, mime: "image/jpeg" };
          n("update:modelValue", O), n("selected", O);
        } catch (U) {
          u.value = U instanceof Error ? U.message : "无法处理这张图片，请重新选择。";
        } finally {
          c.value = !1;
        }
      }
    }
    function g() {
      u.value = "", n("update:modelValue", null);
    }
    return (y, p) => (a(), o("div", pd, [
      e("input", {
        ref_key: "cameraInput",
        ref: d,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        capture: "environment",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: p[0] || (p[0] = ($) => h($, "拍照"))
      }, null, 544),
      e("input", {
        ref_key: "localInput",
        ref: i,
        class: "vb-sr-only",
        type: "file",
        accept: "image/*",
        "aria-hidden": "true",
        tabindex: "-1",
        onChange: p[1] || (p[1] = ($) => h($, "本地图片"))
      }, null, 544),
      t.modelValue ? (a(), o("div", bd, [
        e("button", {
          type: "button",
          class: "vb-photo-zoom",
          "aria-label": "查看照片大图",
          onClick: p[2] || (p[2] = ($) => r.value = !0)
        }, [
          e("img", {
            src: t.modelValue.dataUrl,
            alt: "本次饮食照片预览"
          }, null, 8, fd)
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
          V(H, {
            name: "close",
            size: 15
          })
        ])
      ])) : w("", !0),
      e("div", gd, [
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: p[3] || (p[3] = ($) => d.value?.click())
        }, [
          V(H, {
            name: "camera",
            size: 17
          }),
          p[6] || (p[6] = T("拍照", -1))
        ], 8, hd),
        e("button", {
          type: "button",
          class: "vb-photo-button",
          disabled: c.value,
          onClick: p[4] || (p[4] = ($) => i.value?.click())
        }, [
          V(H, {
            name: "upload",
            size: 17
          }),
          T(l(t.modelValue ? "更换照片" : "本地选择"), 1)
        ], 8, yd)
      ]),
      c.value ? (a(), o("p", kd, "正在准备图片…")) : u.value ? (a(), o("p", wd, l(u.value), 1)) : w("", !0),
      r.value && t.modelValue ? (a(), ve(ot, {
        key: 3,
        title: "饮食照片预览",
        wide: "",
        onClose: p[5] || (p[5] = ($) => r.value = !1)
      }, {
        default: st(() => [
          e("img", {
            class: "vb-photo-large",
            src: t.modelValue.dataUrl,
            alt: "饮食照片大图"
          }, null, 8, $d)
        ]),
        _: 1
      })) : w("", !0)
    ]));
  }
}, bn = "weiheng.trial.local.v1:", ea = 1, ts = { record: "保存一天饮食记录", photo: "使用照片识别", plan: "使用膳食方案", feedback: "提交一条体验反馈" }, ta = { record: 3, photo: 1, plan: 1, feedback: 1 }, Cd = ["匿名参与者编号", "任务编号", "任务说明", "实际参与时间", "设备及网络", "是否独立完成", "结果成功失败中断", "实际用时秒未测留空", "协助情况", "操作体验1至5", "解释清晰度1至5", "问题与建议", "是否同意用于脱敏汇总"], ws = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10), Sd = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().replace("Z", "+08:00"), Ad = (t) => '"' + String(t ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replaceAll('"', '""') + '"';
function ns(t, s) {
  try {
    const n = JSON.parse(t.getItem(bn + s) || "null");
    return n?.version === ea && typeof n.id == "string" && Array.isArray(n.events) ? n : null;
  } catch {
    return null;
  }
}
function Id(t, s, { consented: n, independent: r }, d = (/* @__PURE__ */ new Date()).toISOString()) {
  if (n !== !0) throw Error("请先阅读并勾选自愿参与和同意脱敏汇总。");
  if (typeof r != "boolean") throw Error("请选择是否独立完成任务。");
  const i = ns(t, s);
  if (i) return i;
  const u = { version: ea, id: "T-" + crypto.randomUUID(), startedAt: d, independent: r, events: [] };
  return t.setItem(bn + s, JSON.stringify(u)), u;
}
function Ed(t, s) {
  t.removeItem(bn + s);
}
function na(t, s, n, { recordDate: r, feedback: d, now: i = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!Object.hasOwn(ts, n)) return null;
  const u = ns(t, s);
  if (!u) return null;
  const c = u.events.filter((v) => v.kind === n);
  if (n === "record" && (!/^\d{4}-\d{2}-\d{2}$/.test(r || "") || r < ws(u.startedAt) || r > ws(i) || c.some((v) => v.recordDate === r)) || n !== "feedback" && c.length >= ta[n]) return u;
  const f = n === "feedback" ? String(d ?? "").trim().slice(0, 300) : "";
  if (n === "feedback" && !f) throw Error("请填写实际体验反馈。");
  return n === "feedback" && (u.events = u.events.filter((v) => v.kind !== n)), u.events.push({ kind: n, at: i, ...n === "record" ? { recordDate: r } : {}, ...f ? { feedback: f } : {} }), t.setItem(bn + s, JSON.stringify(u)), u;
}
function vn(t, s, n) {
  if (!(typeof window > "u"))
    try {
      na(window.localStorage, t, s, n);
    } catch {
    }
}
function sa(t) {
  return Object.entries(ts).map(([s, n]) => ({ kind: s, label: n, total: ta[s], done: t?.events.filter((r) => r.kind === s).length || 0 }));
}
function xd(t) {
  if (!t || !sa(t).every((n) => n.done >= n.total)) throw Error("请完成任务清单后再导出。");
  const s = t.events.map((n) => [
    t.id,
    n.kind === "record" ? "record-" + n.recordDate : n.kind,
    ts[n.kind],
    Sd(n.at),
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
  return "\uFEFF" + [Cd, ...s].map((n) => n.map(Ad).join(",")).join(`\r
`) + `\r
`;
}
const Ud = { class: "vb-glass vb-photo-card" }, jd = { class: "vb-aside-heading" }, Dd = { class: "vb-photo-badge" }, Rd = { class: "vb-photo-disclosure" }, Nd = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Td = {
  key: 1,
  class: "vb-ai-progress",
  role: "status"
}, Pd = {
  key: 2,
  class: "vb-recognition-failed"
}, Od = {
  class: "vb-feature-error",
  role: "alert"
}, Md = ["disabled"], zd = ["disabled"], Fd = {
  key: 4,
  class: "vb-recognition-results"
}, Ld = {
  key: 0,
  class: "vb-recognition-meta"
}, Vd = { key: 0 }, Bd = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, qd = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, Gd = { class: "vb-recognized-list" }, Jd = ["aria-label", "onClick"], Hd = {
  key: 0,
  class: "vb-recognition-matches"
}, Wd = ["onClick"], Kd = {
  key: 1,
  class: "vb-photo-choose"
}, Yd = ["value", "onInput"], Xd = { class: "vb-recognition-matches" }, Qd = ["onClick"], Zd = ["onClick"], ec = { class: "vb-recognition-name" }, tc = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], nc = { class: "vb-recognition-weight" }, sc = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], ac = { key: 2 }, oc = { key: 3 }, lc = {
  key: 4,
  class: "vb-data-note"
}, ic = {
  key: 3,
  class: "vb-data-note"
}, rc = { class: "vb-recognition-actions" }, uc = ["disabled"], dc = ["disabled"], cc = {
  __name: "PhotoRecognitionPanel",
  props: { draft: Object, legacyPhoto: Object, confirming: Boolean },
  emits: ["confirm"],
  setup(t, { emit: s }) {
    const n = t, r = s, { state: d } = Hn(), i = x(null), u = x(""), c = /* @__PURE__ */ new Map(), f = x(0), v = () => {
      i.value || f.value++;
    }, m = x(Date.now());
    let C;
    Fe(() => {
      window.addEventListener("weiheng-media-synced", v), C = setInterval(() => {
        m.value = Date.now();
      }, 1e4);
    }), Us(() => {
      window.removeEventListener("weiheng-media-synced", v), clearInterval(C);
    });
    const h = Y(() => n.draft.recognition), g = Y(() => Re.value && i.value && m.value - Date.parse(h.value?.startedAt || "") >= 12e4), y = Y(() => {
      const _ = h.value?.generatedAt;
      if (!_) return "";
      const N = new Date(_);
      return Number.isNaN(N.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(N);
    }), p = Y(() => !n.confirming && h.value?.estimationStatus !== "pending" && !h.value?.confirmed && zn(h.value?.items)), $ = x({}), k = x({}), U = (_) => !!k.value[_.id], O = (_) => $.value[_.id] ?? _.name ?? "";
    function P(_, N) {
      $.value[_.id] = N;
    }
    function z(_) {
      const N = (_.candidates || []).map((M) => ce[M.foodId]).filter(Boolean);
      return $.value[_.id] === void 0 && N.length ? N : mn(O(_), 5);
    }
    be(() => [n.draft.date, n.draft.photoId, f.value], async ([_, N], M, ee) => {
      let le = !1;
      ee(() => {
        le = !0;
      }), u.value = "", N !== M?.[1] && (i.value = null, $.value = {}, k.value = {});
      try {
        if (N) {
          const de = await Ta("photos", N);
          if (le || n.draft.date !== _ || n.draft.photoId !== N) return;
          i.value = de || null, de?.dataUrl && !n.draft.recognition ? ue(de) : de?.dataUrl && n.draft.recognition?.status === "complete" && !n.draft.recognition.confirmed && !["complete", "failed"].includes(n.draft.recognition.estimationStatus) && ke(), !Re.value && n.draft.recognition?.status === "pending" && n.draft.recognition.photoId === N && (de?.dataUrl ? ue(de, { resume: !0 }) : n.draft.recognition = { ...n.draft.recognition, status: "failed", error: "照片文件已不可用，请重新选择照片。" });
        } else if (n.legacyPhoto?.dataUrl && !Array.isArray(n.draft.savedEntries)) {
          const de = { ...n.legacyPhoto, id: crypto.randomUUID(), date: _ };
          await Rn("photos", de), !le && n.draft.date === _ && (n.draft.photoId = de.id, i.value = de);
        }
      } catch (de) {
        le || (u.value = de.message, i.value = n.legacyPhoto || null);
      }
    }, { immediate: !0 });
    function J(_) {
      i.value = _, _ || q();
    }
    async function q() {
      const _ = n.draft.photoId;
      if (n.draft.photoId = null, n.draft.recognition = null, _ && !d.records.some((N) => N.photoId === _) && !Object.values(d.drafts).some((N) => N.photoId === _)) try {
        await Pa("photos", _);
      } catch (N) {
        u.value = N.message;
      }
    }
    async function F(_) {
      const N = n.draft.date, M = crypto.randomUUID();
      u.value = "";
      try {
        const ee = { ..._, id: M, date: N, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (await Rn("photos", ee), n.draft.date !== N) return;
        i.value = ee, n.draft.photoId = M, n.draft.recognition = null, await ue(ee);
      } catch (ee) {
        u.value = ee.message;
      }
    }
    async function re(_, N) {
      try {
        return await ct("recognize", { image: _, requestId: N, includeNutrition: !0 });
      } catch (M) {
        if (["CREDITS_EXHAUSTED", "NOT_CONFIGURED", "INVALID_CONFIG", "INVALID_IMAGE", "AUTH_FAILED", "INSUFFICIENT_BALANCE", "RATE_LIMITED", "MODEL_REQUEST"].includes(M?.code) || M?.message?.includes("超时")) throw M;
        return await new Promise((ee) => setTimeout(ee, 700)), ct("recognize", { image: _, requestId: N, includeNutrition: !0 });
      }
    }
    async function ue(_ = i.value, { resume: N = !1 } = {}) {
      if (Ve("photo") || !_?.dataUrl) return;
      const M = ye(), ee = n.draft, le = ee.photoId, de = ee.recognition?.status === "pending" && ee.recognition.photoId === le ? ee.recognition : null;
      if (de && !N) return;
      const he = N && de?.requestId ? de.requestId : crypto.randomUUID();
      !N || !de ? ee.recognition = { requestId: he, photoId: le, status: "pending", startedAt: (/* @__PURE__ */ new Date()).toISOString(), items: [], error: "", confirmed: !1 } : Re.value && (ee.recognition = { ...de, startedAt: (/* @__PURE__ */ new Date()).toISOString() });
      try {
        const fe = le || he;
        let G = c.get(fe);
        G || (G = re(_.dataUrl, fe), c.set(fe, G), G.finally(() => {
          c.get(fe) === G && c.delete(fe);
        }).catch(() => {
        }));
        const D = await G, j = d.drafts[ee.date];
        if (!j || j.photoId !== le || j.recognition?.requestId !== he || j.recognition.status !== "pending") return;
        j.recognition = { ...D, requestId: he, photoId: le, status: "complete", error: "", confirmed: !1 }, M === ye() && D.items?.length && (vn(M, "photo"), await ke());
      } catch (fe) {
        const G = d.drafts[ee.date];
        G && G.photoId === le && G.recognition?.requestId === he && G.recognition.status === "pending" && (G.recognition = { ...G.recognition, status: "failed", error: fe.message });
      }
    }
    async function ke() {
      const _ = ye(), N = n.draft, M = N.recognition;
      if (!M || M.status !== "complete" || M.confirmed || !zn(M.items)) return;
      const ee = JSON.stringify(M.items.map(cn)), le = JSON.stringify([_, N.photoId, M.requestId, ee]), de = () => _ === ye() && N === d.drafts[N.date] && N.recognition === M && JSON.stringify(M.items.map(cn)) === ee;
      M.estimationStatus = "pending", M.estimationError = "";
      try {
        if (await Ze(M.items.map((D) => D.reviewReason === "state_mismatch" ? null : D.foodId)), !de()) return;
        const he = es(M.items);
        if (!he.length) {
          M.estimationStatus = "complete";
          return;
        }
        let fe = Xt.get(le);
        fe || (fe = ct("photo-food-estimate", { items: he.map(({ entry: D }) => ({ name: D.name, grams: Number(D.grams) })) }), Xt.set(le, fe), fe.finally(() => {
          Xt.get(le) === fe && Xt.delete(le);
        }).catch(() => {
        }));
        const G = await fe;
        de() && (M.items = Zs(M.items, he, G), M.estimationStatus = "complete");
      } catch (he) {
        de() && (M.estimationStatus = "failed", M.estimationError = he.message);
      } finally {
        M.estimationStatus === "pending" && (M.estimationStatus = "idle");
      }
    }
    function Q(_) {
      k.value[_.id] = !0, _.identityDecision = null, _.aiEstimate = null;
    }
    function Ne(_) {
      _.foodId = null, _.aiEstimate = null, _.identityDecision = null, _.userCorrected = !0;
    }
    function me(_, N) {
      _.foodId = N.key, _.name = N.name, _.aiEstimate = null, _.userCorrected = !0, _.identityDecision = "selected", delete k.value[_.id];
    }
    function _e(_) {
      const N = O(_).trim();
      N && (_.name = N, _.foodId = null, _.aiEstimate = null, _.userCorrected = !0, _.identityDecision = "manual", delete k.value[_.id]);
    }
    function Ae(_) {
      _.weightCorrected = !0, _.aiEstimate = null;
    }
    function Ce(_) {
      const N = ce[_.foodId], M = Number(_.grams);
      if (!N || !Number.isFinite(M) || M <= 0) return "";
      const ee = $a(N, M), le = ee.energy;
      return typeof le == "number" ? `目录实测样本换算：${le.toLocaleString("zh-CN", { maximumFractionDigits: 2 })} kcal` : "目录热量未知";
    }
    function se() {
      n.draft.recognition = { ...n.draft.recognition, status: "complete", recognitionId: n.draft.recognition?.recognitionId || crypto.randomUUID(), items: n.draft.recognition?.items || [], confirmed: !1, error: "", note: n.draft.recognition?.note || "手动补充，请核对名称与份量。" }, n.draft.recognition.items.push({ id: crypto.randomUUID(), name: "", foodId: null, grams: null, uncertainty: "手动补充，请填写实际可食部重量。" });
    }
    function I(_ = !0) {
      if (!p.value) return;
      const N = vd(h.value.items);
      N && (h.value.items = N, r("confirm", { estimateMissing: _, batchId: h.value.recognitionId, items: N.map((M) => ({ ...M, estimated: !0, source: "photo" })) }));
    }
    function S(_) {
      const N = _.aiEstimate?.values;
      if (!N) return "";
      const M = (ee) => Number(N[ee]?.value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
      return `AI 估算本份：${M("energy")} kcal · 蛋白质 ${M("protein")} g · 碳水 ${M("carbs")} g · 脂肪 ${M("fat")} g`;
    }
    return (_, N) => (a(), o("section", Ud, [
      e("div", jd, [
        N[5] || (N[5] = e("div", null, [
          e("h2", null, "这一餐的照片"),
          e("p", null, "拍一餐，核对后再记入。")
        ], -1)),
        e("span", Dd, [
          V(H, {
            name: "camera",
            size: 16
          })
        ])
      ]),
      e("p", Rd, "选择照片后自动识别食物、估算重量，并补估缺失营养。压缩照片会经后端发送给维衡 AI。" + l(b(Re) ? "最新一张饮食照片与草稿识别结果按账号同步。" : "照片与识别结果保存在当前浏览器。"), 1),
      V(Zn, { kind: "photo" }),
      N[14] || (N[14] = e("small", { class: "vb-data-note" }, "一次识别包含食物、重量、营养补估及保存后的首次 AI 营养报告，只计费一次；报告失败可重试，不重复扣分。游客免费次数按当前浏览器累计。", -1)),
      V(_d, {
        "model-value": i.value,
        "onUpdate:modelValue": J,
        onSelected: F
      }, null, 8, ["model-value"]),
      u.value ? (a(), o("p", Nd, l(u.value), 1)) : w("", !0),
      h.value?.status === "pending" ? (a(), o("div", Td, [
        N[8] || (N[8] = e("span", { class: "vb-loading-ring" }, null, -1)),
        e("div", null, [
          N[6] || (N[6] = e("strong", null, "正在识别这一餐…", -1)),
          N[7] || (N[7] = e("small", null, "识别食物与份量，结果需要你核对。", -1)),
          g.value ? (a(), o("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            onClick: N[0] || (N[0] = (M) => ue(i.value, { resume: !0 }))
          }, "等待过久，重新识别")) : w("", !0)
        ])
      ])) : w("", !0),
      h.value?.status === "failed" ? (a(), o("div", Pd, [
        e("p", Od, l(h.value.error), 1),
        e("div", null, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: N[1] || (N[1] = (M) => ue()),
            disabled: b(Ve)("photo")
          }, "重新识别", 8, Md),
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
        onClick: N[2] || (N[2] = (M) => ue()),
        disabled: b(Ve)("photo")
      }, "开始 AI 识别", 8, zd)) : w("", !0),
      h.value?.status === "complete" ? (a(), o("div", Fd, [
        N[13] || (N[13] = e("p", { class: "vb-data-note" }, "食物与重量由 AI 估算，可直接修改，核对后确认加入。照片估重仅供参考。", -1)),
        h.value.model ? (a(), o("small", Ld, [
          T("由 " + l(b(kt)(h.value.model)) + " 识别", 1),
          y.value ? (a(), o("span", Vd, " · " + l(y.value), 1)) : w("", !0)
        ])) : w("", !0),
        h.value.estimationStatus === "pending" ? (a(), o("p", Bd, "正在自动补估缺失营养…")) : w("", !0),
        h.value.estimationStatus === "failed" ? (a(), o("p", qd, [
          T("补估未完成：" + l(h.value.estimationError), 1),
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: ke
          }, "重试补估")
        ])) : w("", !0),
        e("div", Gd, [
          (a(!0), o(B, null, K(h.value.items, (M, ee) => (a(), o("div", {
            key: M.id,
            class: "vb-recognized-item"
          }, [
            e("div", null, [
              e("strong", null, l(M.name || "待填写食物"), 1),
              !h.value.confirmed && !t.confirming ? (a(), o("button", {
                key: 0,
                type: "button",
                class: "vb-icon-button",
                "aria-label": "删除识别项" + (ee + 1),
                onClick: (le) => h.value.items.splice(ee, 1)
              }, [
                V(H, {
                  name: "close",
                  size: 14
                })
              ], 8, Jd)) : w("", !0)
            ]),
            !h.value.confirmed && !t.confirming ? (a(), o("div", Hd, [
              U(M) ? w("", !0) : (a(), o("button", {
                key: 0,
                type: "button",
                onClick: (le) => Q(M)
              }, "不对？改选食物", 8, Wd))
            ])) : w("", !0),
            !h.value.confirmed && !t.confirming && U(M) ? (a(), o("div", Kd, [
              e("label", null, [
                N[9] || (N[9] = T("搜索实际食物", -1)),
                e("input", {
                  value: O(M),
                  maxlength: "100",
                  placeholder: "搜索食物名称",
                  onInput: (le) => P(M, le.target.value)
                }, null, 40, Yd)
              ]),
              e("div", Xd, [
                (a(!0), o(B, null, K(z(M), (le) => (a(), o("button", {
                  key: le.key,
                  type: "button",
                  onClick: (de) => me(M, le)
                }, l(le.name), 9, Qd))), 128)),
                O(M).trim() ? (a(), o("button", {
                  key: 0,
                  type: "button",
                  onClick: (le) => _e(M)
                }, "使用此名称，不绑定目录", 8, Zd)) : w("", !0)
              ])
            ])) : w("", !0),
            e("label", ec, [
              N[10] || (N[10] = T("食物名称", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (le) => M.name = le,
                maxlength: "100",
                disabled: h.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ee + 1) + "名称",
                onInput: (le) => Ne(M)
              }, null, 40, tc), [
                [ge, M.name]
              ])
            ]),
            e("label", nc, [
              N[11] || (N[11] = T("可食部", -1)),
              oe(e("input", {
                "onUpdate:modelValue": (le) => M.grams = le,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                disabled: h.value.confirmed || t.confirming,
                "aria-label": "识别食物" + (ee + 1) + "克数",
                placeholder: "核对克数",
                onInput: (le) => Ae(M)
              }, null, 40, sc), [
                [ge, M.grams]
              ]),
              N[12] || (N[12] = T("克", -1))
            ]),
            h.value.confirmed && M.foodId ? (a(), o("small", ac, l(b(ce)[M.foodId]?.source ? "目录实测 · " + Ce(M) : "目录缺失营养值"), 1)) : h.value.confirmed ? (a(), o("small", oc, l(M.aiEstimate ? "AI 估算补缺 · " + S(M) : "未匹配目录；可保留未知或使用 AI 补估"), 1)) : w("", !0),
            h.value.confirmed ? w("", !0) : (a(), o("small", lc, l(M.uncertainty || "AI 估重，请按实际份量核对。"), 1))
          ]))), 128))
        ]),
        h.value.items.length ? w("", !0) : (a(), o("p", ic, "没有识别到可靠的食物项目。可更换照片、重试或手动添加。")),
        e("div", rc, [
          !h.value.confirmed && !t.confirming ? (a(), o("button", {
            key: 0,
            type: "button",
            class: "vb-text-button",
            disabled: b(Ve)("photo"),
            onClick: N[3] || (N[3] = (M) => ue())
          }, "重新识别食物与重量", 8, uc)) : w("", !0),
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
            onClick: N[4] || (N[4] = (M) => I())
          }, l(h.value.confirmed ? "已加入本次选择" : h.value.estimationStatus === "pending" ? "正在补估…" : t.confirming ? "正在加入…" : "确认并加入记录"), 9, dc)
        ])
      ])) : w("", !0)
    ]));
  }
}, vc = /* @__PURE__ */ Be(cc, [["__scopeId", "data-v-a3b45b6b"]]), mc = { class: "vb-diary-page" }, pc = { class: "vb-page-title" }, bc = { class: "vb-date-input" }, fc = ["max"], gc = {
  key: 0,
  class: "vb-diary-grid"
}, hc = {
  class: "vb-diary-aside",
  "aria-label": "记录摘要和最近记录"
}, yc = ["disabled"], kc = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, wc = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"], $c = { class: "vb-section-heading" }, _c = { class: "vb-pill" }, Cc = {
  key: 0,
  class: "vb-selected-list"
}, Sc = {
  key: 1,
  class: "vb-muted-empty"
}, Ac = { class: "vb-section-heading" }, Ic = {
  key: 0,
  class: "vb-history-list"
}, Ec = ["aria-label", "onClick"], xc = ["onClick"], Uc = ["aria-label", "onClick"], jc = {
  key: 1,
  class: "vb-muted-empty"
}, Dc = { class: "vb-section-heading" }, Rc = { class: "vb-diary-search-row" }, Nc = { class: "vb-search-field" }, Tc = { class: "vb-meal-select" }, Pc = ["value"], Oc = {
  key: 0,
  class: "vb-search-results"
}, Mc = ["onClick"], zc = {
  key: 0,
  class: "vb-search-empty"
}, Fc = { class: "vb-diary-entry-heading" }, Lc = {
  key: 1,
  class: "vb-diary-entries"
}, Vc = { class: "vb-diary-entry-title" }, Bc = ["onClick"], qc = ["value", "onInput", "aria-label"], Gc = ["aria-label", "onClick"], Jc = { class: "vb-data-note" }, Hc = {
  key: 0,
  class: "vb-pill"
}, Wc = { class: "vb-entry-controls" }, Kc = ["onUpdate:modelValue", "aria-label"], Yc = { class: "vb-entry-meal" }, Xc = ["onUpdate:modelValue"], Qc = ["value"], Zc = {
  key: 0,
  class: "vb-inline-warning"
}, ev = ["onClick"], tv = {
  key: 2,
  class: "vb-muted-empty"
}, nv = ["onToggle"], sv = { key: 0 }, av = ["onClick"], ov = ["onClick"], lv = { class: "vb-field vb-notes-field" }, iv = { class: "vb-intake-more" }, rv = { key: 0 }, uv = {
  __name: "DiaryPage",
  props: { records: Array, reports: { type: Array, default: () => [] }, profile: Object, nutrition: Object, initialDate: String, saving: Boolean },
  emits: ["save", "remove", "analysis", "browse", "detail"],
  setup(t, { emit: s }) {
    const n = t, r = Fn("pushUndo", () => {
    }), d = s, { state: i, ensureDraft: u, addToDraft: c } = Hn(), { isStale: f } = Yn(), v = Mt({}), m = Mt({});
    function C(I = /* @__PURE__ */ new Date()) {
      const S = I.getHours() * 60 + I.getMinutes();
      return S >= 300 && S < 600 ? "breakfast" : S >= 600 && S <= 840 ? "lunch" : S >= 960 && S <= 1260 ? "dinner" : "snack";
    }
    const h = x(n.initialDate || xe()), g = x(""), y = x(C()), p = x("selected"), $ = x(null), k = x("");
    be(() => n.initialDate, (I) => {
      I && (h.value = I);
    }), be(h, (I) => {
      u(I), k.value = "", g.value = "";
    }, { immediate: !0 });
    const U = Y(() => i.drafts[h.value]), O = Y(() => wn(U.value?.entries)), P = Y(() => mn(g.value, 8)), z = Y(() => n.records.find((I) => I.date === h.value)), J = Y(() => O.value.length > 0 || !!(z.value && !Array.isArray(U.value?.savedEntries))), q = (I) => n.reports.find((S) => S.date === I), F = /* @__PURE__ */ new Set(), re = x(!1);
    async function ue(I) {
      const S = h.value, _ = ye(), N = y.value, M = S + ":" + I.key;
      if (!F.has(M)) {
        F.add(M);
        try {
          if (await Ze(I.key), h.value !== S || ye() !== _) return;
          c({ date: S, foodId: I.key, grams: I.grams || 100, meal: N }), g.value = "", p.value = "selected";
        } catch (ee) {
          k.value = ee.message;
        } finally {
          F.delete(M);
        }
      }
    }
    function ke() {
      U.value.entries.push({ id: crypto.randomUUID(), foodId: null, name: g.value.trim(), grams: 100, meal: y.value, group: "unclassified", source: "manual", referenceConfirmed: !0 }), g.value = "";
    }
    function Q(I) {
      const S = U.value, [_] = S.entries.splice(I, 1);
      _ && r({ label: "移除草稿食物", restore: () => S.entries.splice(I, 0, _) });
    }
    function Ne(I, S) {
      const _ = S.target.value;
      _.trim() !== I.name.trim() && delete I.nutritionSnapshot, I.name = _;
    }
    async function me({ batchId: I, estimateMissing: S = !1 }) {
      const _ = h.value, N = ye(), M = U.value, ee = M.photoId, le = M.recognition?.requestId;
      if (re.value || M.appliedBatches.includes(I)) return;
      const de = M.recognition;
      if (de?.status !== "complete" || de.recognitionId !== I || !md(de.items)) {
        k.value = "请先逐项确认食物身份和克数。";
        return;
      }
      const he = de.items.map((fe) => ({ ...fe }));
      re.value = !0, k.value = "";
      try {
        await Ze(he.map((Z) => Z.foodId));
        let fe = he, G = wn(Mn(fe).map((Z) => ({ ...Z, id: crypto.randomUUID(), meal: y.value, source: "photo", estimated: !0 })));
        if (G.length !== he.length) throw new Error("请核对每项食物名称与克数。");
        const D = es(fe);
        let j = [];
        if (D.length && S) {
          const Z = await ct("photo-food-estimate", { items: D.map(({ entry: ae }) => ({ name: ae.name, grams: ae.grams })) });
          if (!Array.isArray(Z.estimates) || Z.estimates.length !== D.length) throw new Error("AI 估算结果不完整，请重试。");
          fe = Zs(fe, D, Z), j = fe.flatMap((ae) => ae.aiEstimate ? [ae.aiEstimate] : []), G = wn(Mn(fe).map((ae, Ie) => ({ ...ae, id: G[Ie].id, meal: y.value, source: "photo", estimated: !0 })));
        }
        if (h.value !== _ || ye() !== N || U.value !== M || M.photoId !== ee || M.recognition?.requestId !== le || M.appliedBatches.includes(I)) return;
        for (const Z of j) M.recognition.items[Number(Z.entryId)].aiEstimate = Z;
        M.entries.push(...G), M.appliedBatches.push(I), M.recognition.confirmed = !0, p.value = "selected", de.photoReportId && (M.photoReportIds = [.../* @__PURE__ */ new Set([...M.photoReportIds || [], de.photoReportId])].slice(-16));
      } catch (fe) {
        k.value = `未收录食物的 AI 营养估算失败：${fe.message}。请核对食物后重试，尚未加入记录。`;
      } finally {
        re.value = !1;
      }
    }
    function _e() {
      if (n.saving || !J.value) return;
      if (k.value = "", O.value.length !== U.value.entries.length) {
        k.value = "请填写每项食物名称，并将克数设为 0.1–5000 克；不需要的项目可删除。";
        return;
      }
      const I = JSON.parse(JSON.stringify(U.value));
      Array.isArray(I.savedEntries) && (I.entries = [...I.savedEntries, ...I.entries], delete I.savedEntries), d("save", I);
    }
    function Ae(I) {
      p.value = I, matchMedia("(max-width:950px)").matches && We(() => $.value?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
    function Ce(I) {
      const S = ["ArrowRight", "ArrowDown", "End"].includes(I.key) ? "history" : ["ArrowLeft", "ArrowUp", "Home"].includes(I.key) ? "selected" : null;
      S && (I.preventDefault(), Ae(S), We(() => document.getElementById("vb-tab-" + S)?.focus()));
    }
    function se(I) {
      const S = q(I.date);
      return S ? S.status === "complete" && f(S, I, n.profile) ? "报告需更新" : S.status === "pending" ? "分析中" : S.status === "complete" ? "查看 AI 报告" : "重试 AI 分析" : "生成 AI 报告";
    }
    return (I, S) => (a(), o("div", mc, [
      e("div", pc, [
        S[8] || (S[8] = e("div", null, [
          e("h1", null, "饮食记录"),
          e("p", null, "填写可食部克数，核对食物，再保存这一天。")
        ], -1)),
        e("label", bc, [
          V(H, {
            name: "calendar",
            size: 18
          }),
          oe(e("input", {
            "onUpdate:modelValue": S[0] || (S[0] = (_) => h.value = _),
            type: "date",
            max: b(xe)(),
            "aria-label": "饮食记录日期"
          }, null, 8, fc), [
            [ge, h.value]
          ])
        ])
      ]),
      U.value ? (a(), o("div", gc, [
        e("aside", hc, [
          (a(), ve(vc, {
            key: h.value,
            draft: U.value,
            "legacy-photo": z.value?.photo,
            confirming: re.value,
            onConfirm: me
          }, null, 8, ["draft", "legacy-photo", "confirming"])),
          e("div", {
            class: $e(["vb-diary-actions", { "has-analysis": z.value }])
          }, [
            e("button", {
              type: "submit",
              form: "vb-diary-form",
              class: "vb-button vb-button-primary vb-save-record",
              disabled: t.saving || !J.value
            }, [
              T(l(t.saving ? "正在保存…" : "保存记录"), 1),
              V(H, {
                name: "arrow",
                size: 17
              })
            ], 8, yc),
            z.value ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "vb-button vb-button-soft",
              onClick: S[1] || (S[1] = (_) => I.$emit("analysis", h.value))
            }, l(se(z.value)), 1)) : w("", !0),
            k.value ? (a(), o("p", kc, l(k.value), 1)) : w("", !0)
          ], 2),
          e("div", {
            class: "vb-diary-tabs",
            role: "tablist",
            "aria-label": "饮食记录摘要",
            onKeydown: Ce
          }, [
            (a(!0), o(B, null, K([["selected", "本次选择", O.value.length], ["history", "最近记录", t.records.length]], ([_, N, M]) => (a(), o("button", {
              id: "vb-tab-" + _,
              key: _,
              type: "button",
              role: "tab",
              "aria-selected": p.value === _,
              "aria-controls": "vb-panel-" + _,
              tabindex: p.value === _ ? 0 : -1,
              class: $e({ selected: p.value === _ }),
              onClick: (ee) => Ae(_)
            }, [
              T(l(N), 1),
              e("span", null, l(M), 1)
            ], 10, wc))), 128))
          ], 32),
          p.value === "selected" ? (a(), o("section", {
            key: 0,
            id: "vb-panel-selected",
            ref_key: "asidePanel",
            ref: $,
            class: "vb-glass vb-aside-panel vb-selected-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-selected",
            tabindex: "0"
          }, [
            e("div", $c, [
              e("div", null, [
                S[9] || (S[9] = e("h2", null, "本次选择", -1)),
                e("p", null, l(h.value), 1)
              ]),
              e("span", _c, l(O.value.length) + " 项", 1)
            ]),
            V(Jn, {
              entries: O.value,
              compact: ""
            }, null, 8, ["entries"]),
            O.value.length ? (a(), o("div", Cc, [
              (a(!0), o(B, null, K(O.value, (_) => (a(), o("div", {
                key: _.id
              }, [
                e("span", null, [
                  T(l(_.name), 1),
                  e("small", null, l(b(Tt).find(([N]) => N === _.meal)?.[1]) + l(_.estimated ? " · 估重" : ""), 1)
                ]),
                e("strong", null, [
                  T(l(_.grams), 1),
                  S[10] || (S[10] = e("small", null, " g", -1))
                ])
              ]))), 128))
            ])) : (a(), o("p", Sc, "选择食物后，会在这里汇总。"))
          ], 512)) : (a(), o("section", {
            key: 1,
            id: "vb-panel-history",
            ref_key: "asidePanel",
            ref: $,
            class: "vb-glass vb-aside-panel vb-history-panel",
            role: "tabpanel",
            "aria-labelledby": "vb-tab-history",
            tabindex: "0"
          }, [
            e("div", Ac, [
              S[11] || (S[11] = e("div", null, [
                e("h2", null, "最近记录"),
                e("p", null, "打开记录或查看历史分析")
              ], -1)),
              V(H, {
                name: "calendar",
                size: 18
              })
            ]),
            t.records.length ? (a(), o("div", Ic, [
              (a(!0), o(B, null, K(t.records.slice(0, 12), (_) => (a(), o("div", {
                key: _.date,
                class: "vb-history-item vb-history-with-ai"
              }, [
                e("button", {
                  type: "button",
                  "aria-label": `打开 ${_.date} 的饮食记录`,
                  onClick: (N) => h.value = _.date
                }, [
                  S[12] || (S[12] = e("span", { class: "vb-status-dot" }, null, -1)),
                  e("span", null, [
                    e("strong", null, l(_.date), 1),
                    e("small", null, l(Object.values(_.foods || {}).filter((N) => Number(N) > 0).length) + " 类食物", 1)
                  ])
                ], 8, Ec),
                e("button", {
                  type: "button",
                  class: "vb-history-analysis",
                  onClick: (N) => I.$emit("analysis", _.date)
                }, l(se(_)), 9, xc),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "删除" + _.date + "的记录",
                  onClick: (N) => I.$emit("remove", _.date)
                }, [
                  V(H, {
                    name: "close",
                    size: 14
                  })
                ], 8, Uc)
              ]))), 128))
            ])) : (a(), o("p", jc, "你的第一天记录，从今天开始。"))
          ], 512))
        ]),
        e("form", {
          id: "vb-diary-form",
          class: "vb-glass vb-diary-form",
          onSubmit: vt(_e, ["prevent"])
        }, [
          e("div", Dc, [
            S[13] || (S[13] = e("div", null, [
              e("h2", null, "这一天，吃了什么？"),
              e("p", null, "条目会保留在本地草稿，保存后进入最近记录。")
            ], -1)),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: S[2] || (S[2] = (_) => I.$emit("browse"))
            }, "食物浏览 →")
          ]),
          e("div", Rc, [
            e("label", Nc, [
              V(H, {
                name: "search",
                size: 18
              }),
              oe(e("input", {
                "onUpdate:modelValue": S[3] || (S[3] = (_) => g.value = _),
                type: "search",
                "aria-label": "搜索记录食物",
                placeholder: "搜索同一食物库，如香蕉、西红柿",
                onKeydown: S[4] || (S[4] = pa(vt((_) => P.value[0] && ue(P.value[0]), ["prevent"]), ["enter"]))
              }, null, 544), [
                [ge, g.value]
              ])
            ]),
            e("label", Tc, [
              S[14] || (S[14] = e("span", null, "添加到", -1)),
              oe(e("select", {
                "onUpdate:modelValue": S[5] || (S[5] = (_) => y.value = _),
                "aria-label": "添加食物的餐次"
              }, [
                (a(!0), o(B, null, K(b(Tt), ([_, N]) => (a(), o("option", {
                  key: _,
                  value: _
                }, l(N), 9, Pc))), 128))
              ], 512), [
                [Oe, y.value]
              ])
            ])
          ]),
          g.value.trim() ? (a(), o("div", Oc, [
            (a(!0), o(B, null, K(P.value, (_) => (a(), o("button", {
              key: _.key,
              type: "button",
              class: "vb-search-result",
              onClick: (N) => ue(_)
            }, [
              e("span", null, [
                e("strong", null, l(_.name), 1),
                e("small", null, l(_.state) + " · " + l(_.source ? "数据库样本" : "暂无成分数据"), 1)
              ]),
              V(H, {
                name: "plus",
                size: 17
              })
            ], 8, Mc))), 128)),
            P.value.length ? w("", !0) : (a(), o("p", zc, "没有匹配项，可以手动录入；缺失营养数据不会当作 0。")),
            e("button", {
              class: "vb-add-custom-button",
              type: "button",
              onClick: ke
            }, [
              T("手动添加“" + l(g.value) + "”", 1),
              V(H, {
                name: "plus",
                size: 16
              })
            ])
          ])) : w("", !0),
          e("div", Fc, [
            e("h3", null, [
              S[15] || (S[15] = T("已选食物 ", -1)),
              e("small", null, l(U.value.entries.length) + " 项", 1)
            ]),
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: ke
            }, "＋手动添加")
          ]),
          U.value.entries.length ? (a(), o("div", Lc, [
            (a(!0), o(B, null, K(U.value.entries, (_, N) => (a(), o("article", {
              key: _.id,
              class: "vb-diary-entry"
            }, [
              e("div", Vc, [
                _.foodId ? (a(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-entry-name",
                  onClick: (M) => I.$emit("detail", _.foodId)
                }, [
                  T(l(b(pn)(b(ce)[_.foodId]) || _.name), 1),
                  V(H, {
                    name: "chevron",
                    size: 13
                  })
                ], 8, Bc)) : (a(), o("input", {
                  key: 1,
                  value: _.name,
                  onInput: (M) => Ne(_, M),
                  "aria-label": "手动食物" + (N + 1) + "名称",
                  placeholder: "填写食物名称",
                  maxlength: "100",
                  required: ""
                }, null, 40, qc)),
                e("button", {
                  type: "button",
                  class: "vb-icon-button",
                  "aria-label": "移除食物" + (N + 1),
                  onClick: (M) => Q(N)
                }, [
                  V(H, {
                    name: "close",
                    size: 15
                  })
                ], 8, Gc)
              ]),
              e("p", Jc, [
                T(l(_.foodId ? b(ce)[_.foodId]?.state : _.nutritionSnapshot?.dataType === "ai-estimate" ? "未匹配食物目录" : "未匹配食物目录，尚无成分值") + l(_.estimated ? " · 份量为估算" : ""), 1),
                _.nutritionSnapshot?.dataType === "ai-estimate" ? (a(), o("span", Hc, "含AI估算")) : w("", !0)
              ]),
              V(Ys, {
                food: b(ce)[_.foodId],
                onChoose: (M) => {
                  _.grams = M, _.estimated = !0;
                }
              }, null, 8, ["food", "onChoose"]),
              e("div", Wc, [
                e("label", null, [
                  S[16] || (S[16] = T("可食部重量", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (M) => _.grams = M,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    required: "",
                    "aria-label": (b(ce)[_.foodId]?.name || _.name || "食物") + "克数"
                  }, null, 8, Kc), [
                    [ge, _.grams]
                  ]),
                  S[17] || (S[17] = e("small", null, "克", -1))
                ]),
                e("label", Yc, [
                  S[18] || (S[18] = e("span", null, "餐次", -1)),
                  oe(e("select", {
                    "onUpdate:modelValue": (M) => _.meal = M
                  }, [
                    (a(!0), o(B, null, K(b(Tt), ([M, ee]) => (a(), o("option", {
                      key: M,
                      value: M
                    }, l(ee), 9, Qc))), 128))
                  ], 8, Xc), [
                    [Oe, _.meal]
                  ])
                ])
              ]),
              _.referenceConfirmed === !1 ? (a(), o("p", Zc, [
                S[19] || (S[19] = T("这是历史记录，具体数据库样本尚未确认，不计入营养小计。", -1)),
                b(ce)[_.foodId]?.source ? (a(), o("button", {
                  key: 0,
                  type: "button",
                  class: "vb-text-button",
                  onClick: (M) => _.referenceConfirmed = !0
                }, "核对后使用此参考样本", 8, ev)) : (a(), o("button", {
                  key: 1,
                  type: "button",
                  class: "vb-text-button",
                  onClick: S[6] || (S[6] = (M) => I.$emit("browse"))
                }, "查找具体食物"))
              ])) : w("", !0)
            ]))), 128))
          ])) : (a(), o("p", tv, "从搜索或下方类别中选择食物，也可以拍照后确认添加。")),
          (a(!0), o(B, null, K(b(Dn), (_) => (a(), o("details", {
            key: _.key,
            class: "vb-diary-food-group",
            onToggle: (N) => v[_.key] = N.target.open
          }, [
            e("summary", null, [
              V(H, {
                name: b(Ps)[_.key],
                size: 18
              }, null, 8, ["name"]),
              T(l(_.name), 1),
              e("small", null, l(_.items.length) + " 个条目", 1),
              V(H, {
                name: "chevron",
                size: 14
              })
            ]),
            v[_.key] ? (a(), o("div", sv, [
              (a(!0), o(B, null, K(_.items.slice(0, m[_.key] || 24), ([N, M]) => (a(), o("button", {
                key: N,
                type: "button",
                onClick: (ee) => ue(b(ce)[N])
              }, l(M) + " ＋", 9, av))), 128)),
              _.items.length > (m[_.key] || 24) ? (a(), o("button", {
                key: 0,
                type: "button",
                onClick: (N) => m[_.key] = (m[_.key] || 24) + 24
              }, "再显示24项", 8, ov)) : w("", !0)
            ])) : w("", !0)
          ], 40, nv))), 128)),
          e("label", lv, [
            S[20] || (S[20] = T("补充备注 ", -1)),
            S[21] || (S[21] = e("span", null, "可选，不发送给 AI", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": S[7] || (S[7] = (_) => U.value.notes = _),
              rows: "3",
              maxlength: "240",
              placeholder: "记录做法、口味或当天的感受…"
            }, null, 512), [
              [ge, U.value.notes]
            ])
          ]),
          e("details", iv, [
            S[22] || (S[22] = e("summary", null, "查看记录依据", -1)),
            S[23] || (S[23] = e("p", null, "保存所选样本或AI估算快照，未知值不补0。旧记录未保存快照时仍依据原目录计算。", -1)),
            (a(!0), o(B, null, K(O.value, (_) => (a(), o("p", {
              key: _.id
            }, [
              T(l(_.name) + "：" + l(_.nutritionSnapshot?.source?.name || b(kt)(_.nutritionSnapshot?.estimate?.model) || "原目录数据"), 1),
              _.nutritionSnapshot?.estimate ? (a(), o("span", rv, " · " + l(_.nutritionSnapshot.estimate.assumption), 1)) : w("", !0)
            ]))), 128))
          ])
        ], 32)
      ])) : w("", !0)
    ]));
  }
}, dv = { class: "vb-food-card vb-glass" }, cv = ["aria-label"], vv = { class: "vb-food-card-copy" }, mv = { class: "vb-small-label" }, pv = { key: 0 }, bv = { key: 0 }, fv = {
  key: 1,
  class: "vb-food-composition-note"
}, gv = { class: "vb-food-card-bottom" }, hv = ["aria-pressed"], $s = {
  __name: "FoodCard",
  props: { food: Object, compared: Boolean },
  emits: ["detail", "compare"],
  setup(t) {
    const s = t;
    be(() => s.food.key, (i) => {
      Ze(i).catch(() => {
      });
    }, { immediate: !0 });
    const { photo: n, loading: r, failed: d } = Ks(() => s.food);
    return (i, u) => (a(), o("article", dv, [
      e("button", {
        type: "button",
        class: "vb-food-card-open",
        "aria-label": "查看" + t.food.name + "详情",
        onClick: u[0] || (u[0] = (c) => i.$emit("detail", t.food.key))
      }, [
        V(Qn, {
          food: t.food,
          photo: b(n),
          loading: b(r),
          failed: b(d),
          class: "vb-food-card-image",
          label: !1
        }, null, 8, ["food", "photo", "loading", "failed"]),
        e("div", vv, [
          e("span", mv, l(t.food.categoryName), 1),
          e("h3", null, l(b(pn)(t.food)), 1),
          e("p", null, l(b(Xn)(t.food)), 1),
          t.food.source ? (a(), o("dl", pv, [
            (a(!0), o(B, null, K(b(at), (c) => (a(), o("div", {
              key: c.id
            }, [
              e("dt", null, l(c.id === "carbs" ? "碳水" : c.name), 1),
              e("dd", null, [
                T(l(b(dt)(t.food.nutrients[c.id])), 1),
                t.food.nutrients[c.id] != null ? (a(), o("small", bv, l(c.unit), 1)) : w("", !0)
              ])
            ]))), 128))
          ])) : (a(), o("p", fv, [
            u[3] || (u[3] = T("按实际配方记录份量", -1)),
            u[4] || (u[4] = e("br", null, null, -1)),
            T(l(b(Ns).estimates?.[t.food.key] ? "已保存AI单值估算 · 查看假设" : "营养数据暂缺 · 可记录份量"), 1)
          ]))
        ])
      ], 8, cv),
      e("div", gv, [
        e("span", null, l(t.food.source ? "每 100 克可食部" : "按实际食用份量记录"), 1),
        t.food.source ? (a(), o("button", {
          key: 1,
          type: "button",
          "aria-pressed": t.compared,
          class: $e({ selected: t.compared }),
          onClick: u[2] || (u[2] = (c) => i.$emit("compare", t.food.key))
        }, [
          V(H, {
            name: t.compared ? "check" : "plus",
            size: 13
          }, null, 8, ["name"]),
          T(l(t.compared ? "已选对比" : "加入对比"), 1)
        ], 10, hv)) : (a(), o("button", {
          key: 0,
          type: "button",
          onClick: u[1] || (u[1] = (c) => i.$emit("detail", t.food.key))
        }, "查看与记录 →"))
      ])
    ]));
  }
}, yv = /* @__PURE__ */ JSON.parse(`[{"key":"01","category":"谷类","filename":"category-01.jpg","title":"Whole wheat grain flour being scooped.jpg","author":"Margaret Hoogstrate","sourceUrl":"https://commons.wikimedia.org/wiki/File:Whole_wheat_grain_flour_being_scooped.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"Whole wheat flour being scooped. Because the whole grain is used, darker colored flakes of bran are visible in the flour. Deutsch: Vollkornweizenmehl wird geschöpft. Da das ganze Korn verwendet wird, sind dunkler gefärbte Kleieschüppchen im Mehl sichtbar. Dieses Mehl wurde in einer Mühle in Schiedam in den Niederlanden gemahlen. Es werden keine Konservierungs- oder Zusatzstoffe verwendet. This flo","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Whole_wheat_grain_flour_being_scooped.jpg/960px-Whole_wheat_grain_flour_being_scooped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"02","category":"薯类","filename":"category-02.jpg","title":"Potato (3780830486).jpg","author":"ben dalton from leeds, uk","sourceUrl":"https://commons.wikimedia.org/wiki/File:Potato_(3780830486).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"these are all experiments with a curved paper background and white bin-liner to diffuse natural light from a window. more to come :) &lt;a href=\\"https://creativecommons.org/publicdomain/zero/1.0/\\" rel=\\"noreferrer nofollow\\"&gt;CC0&lt;/a&gt; To the extent possible under law, &lt;a href=\\"http://bendalton.noii.net/\\" rel=\\"noreferrer nofollow\\"&gt;Ben Dalton&lt;/a&gt; has waived all copyright and related or neighbouring rights to this photo. You can link back to this page if you would like to credit Ben for taking the photo, but you don't have to. However, if you would like to embed the copy of this photo that is hosted on Flickr in outside web sites, you must follow &lt;a href=\\"https://www.flickr.com/guidelines.gne\\"&gt;Flickr's hosting guidelines&lt;/a&gt;.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Potato_%283780830486%29.jpg/1280px-Potato_%283780830486%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"03","category":"豆类","filename":"category-03.jpg","title":"Cooked soybeans on plate.jpg","author":"rawpixel","sourceUrl":"https://commons.wikimedia.org/wiki/File:Cooked_soybeans_on_plate.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Cooked soybeans on plate","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Cooked_soybeans_on_plate.jpg/960px-Cooked_soybeans_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"04","category":"蔬菜","filename":"category-04.jpg","title":"Basket with vegetables 2017 G1.jpg","author":"George Chernilevsky","sourceUrl":"https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Basket with vegetables. Cucumbers, vegetable marrows and bush pumpkins. Ukraine, Vinnytsia Oblast, Vinnytsia Raion.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Basket_with_vegetables_2017_G1.jpg/960px-Basket_with_vegetables_2017_G1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"05","category":"菌藻","filename":"category-05.jpg","title":"Lentinula edodes 20101113 a.jpg","author":"Batholith (talk)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lentinula_edodes_20101113_a.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Shiitake. Binomial name: Lentinula edodes","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lentinula_edodes_20101113_a.jpg/960px-Lentinula_edodes_20101113_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"06","category":"水果","filename":"category-06.jpg","title":"Assortment of fruit.jpg","author":"Daniel Sone (Photographer)","sourceUrl":"https://commons.wikimedia.org/wiki/File:Assortment_of_fruit.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Title Assortment of Fruit Description An assortment of fruits, including, strawberries, blueberries, pineapple, raspberries, blackberries, grapes and cantaloupe. Topics/Categories Food and Drink Type Color, Photo Source National Cancer Institute","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Assortment_of_fruit.jpg/960px-Assortment_of_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"07","category":"坚果种子","filename":"category-07.jpg","title":"Mixed Nuts (Alabama Extension).jpg","author":"Alabama Extension","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"ACES | Janet Guynn","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mixed_Nuts_%28Alabama_Extension%29.jpg/960px-Mixed_Nuts_%28Alabama_Extension%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"08","category":"畜肉","filename":"category-08.jpg","title":"Raw beef steak, 2011.jpg","author":"Jellaluna","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_beef_steak,_2011.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Rohes Rindersteak.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Raw_beef_steak%2C_2011.jpg/960px-Raw_beef_steak%2C_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"09","category":"禽肉","filename":"category-09.jpg","title":"Raw chicken thighs.jpg","author":"gran","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","description":"פרגיות עוף","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"10","category":"乳类","filename":"category-10.jpg","title":"Milk 2.jpg","author":"Daria-Yakovleva","sourceUrl":"https://commons.wikimedia.org/wiki/File:Milk_2.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"picture of milk in jug and glasses","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Milk_2.jpg/1280px-Milk_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"11","category":"蛋类","filename":"category-11.jpg","title":"6-Pack-Chicken-Eggs.jpg","author":"Evan-Amos","sourceUrl":"https://commons.wikimedia.org/wiki/File:6-Pack-Chicken-Eggs.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A six pack of organic chicken eggs, from a New York CSA. Included is a mix of white and brown eggs in a standard egg crate.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/960px-6-Pack-Chicken-Eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"12","category":"水产","filename":"category-12.jpg","title":"Raw salmon fillets.jpg","author":"FULVIO_TOGNON","sourceUrl":"https://commons.wikimedia.org/wiki/File:Raw_salmon_fillets.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Raw salmon fillets","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Raw_salmon_fillets.jpg/1280px-Raw_salmon_fillets.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"13","category":"婴幼儿食品","filename":"category-13.jpg","title":"Starting solids - homemade baby food in a bowl.jpg","author":"MAKY.OREL","sourceUrl":"https://commons.wikimedia.org/wiki/File:Starting_solids_-_homemade_baby_food_in_a_bowl.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"Homemade baby food, combination of potato puree mixed with mashed salmon and boiled soft pieces of vegetable (parsley) in a plastic bowl with a spoon","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Starting_solids_-_homemade_baby_food_in_a_bowl.jpg/960px-Starting_solids_-_homemade_baby_food_in_a_bowl.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"14","category":"小吃甜饼","filename":"category-14.jpg","title":"Koekjestrommel open.jpg","author":"Pudding4brains","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koekjestrommel_open.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"Biscuits Location: Netherlands Keywords: --- nl: Koekjes in koekjestrommel Locatie: Nederland Trefwoorden:","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/8/8c/Koekjestrommel_open.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"},{"key":"15","category":"速食","filename":"category-15.jpg","title":"Lobster instant noodle.jpg","author":"Ruocaled","sourceUrl":"https://commons.wikimedia.org/wiki/File:Lobster_instant_noodle.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"a bowl of instant noodles with lobster.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/960px-Lobster_instant_noodle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"16","category":"无酒精饮料","filename":"category-16.jpg","title":"Orange juice 1 edit1.jpg","author":"Agency of the United States Department of Agriculture Edited Version by: Arad","sourceUrl":"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/Commons:Public_domain","description":"A glass of Orange juice.","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"17","category":"含酒精饮料","filename":"category-17.jpg","title":"Wine being poured into a glass.jpg","author":"Fabio Ingrosso","sourceUrl":"https://commons.wikimedia.org/wiki/File:Wine_being_poured_into_a_glass.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"A red wine being poured into a wine glass to serve","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"18","category":"糖蜂蜜蜜饯","filename":"category-18.jpg","title":"Dipper stick and honey in a jar.jpg","author":"Shixart1985","sourceUrl":"https://commons.wikimedia.org/wiki/File:Dipper_stick_and_honey_in_a_jar.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"Dipper stick and honey in a jar","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dipper_stick_and_honey_in_a_jar.jpg/960px-Dipper_stick_and_honey_in_a_jar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"19","category":"油脂","filename":"category-19.jpg","title":"Bottle of olive oil.jpg","author":"margenauer from Pixabay","sourceUrl":"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","description":"A glass bottle of olive oil","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Bottle_of_olive_oil.jpg/960px-Bottle_of_olive_oil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","retrievedAt":"2026-10-30"},{"key":"20","category":"调味","filename":"category-20.jpg","title":"Spices (5466679811).jpg","author":"Jules Morgan from Montreal, Canada","sourceUrl":"https://commons.wikimedia.org/wiki/File:Spices_(5466679811).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","description":"spices","imageUse":"分类示意图；不能视为某个具体品种的照片","modifications":"按卡片比例裁剪、缩小并压缩为 JPEG","downloadUrl":"https://upload.wikimedia.org/wikipedia/commons/e/ed/Spices_%285466679811%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","retrievedAt":"2026-10-30"}]`), kv = { class: "vb-food-hub" }, wv = { class: "vb-page-title" }, $v = ["aria-expanded"], _v = { class: "vb-glass vb-food-search-hero" }, Cv = { class: "vb-icon-badge" }, Sv = { class: "vb-food-search-input" }, Av = {
  key: 1,
  class: "vb-food-suggestions"
}, Iv = ["onClick"], Ev = { class: "vb-recommended" }, xv = ["onClick"], Uv = {
  key: 0,
  class: "vb-glass vb-food-ask"
}, jv = { class: "vb-section-heading" }, Dv = {
  key: 0,
  class: "vb-comparison-chips"
}, Rv = ["onClick"], Nv = { class: "vb-field" }, Tv = { class: "vb-ask-bottom" }, Pv = ["disabled"], Ov = {
  key: 1,
  class: "vb-feature-error",
  role: "alert"
}, Mv = {
  key: 2,
  class: "vb-ai-answer"
}, zv = {
  key: 0,
  class: "vb-data-note"
}, Fv = { class: "vb-answer-foods" }, Lv = ["onClick"], Vv = { class: "vb-data-note" }, Bv = { class: "vb-data-note" }, qv = {
  key: 1,
  class: "vb-compare-bar"
}, Gv = ["onClick"], Jv = {
  key: 2,
  class: "vb-data-note",
  role: "status"
}, Hv = { class: "vb-food-results-grid" }, Wv = { class: "vb-section-heading vb-category-heading" }, Kv = { class: "vb-food-category-grid" }, Yv = ["onClick"], Xv = ["src", "alt"], Qv = { class: "vb-food-results-top" }, Zv = { class: "vb-food-filter" }, em = { key: 0 }, tm = ["onClick"], nm = { key: 1 }, sm = ["value"], am = { class: "vb-food-results-grid" }, om = {
  key: 0,
  class: "vb-glass vb-food-empty"
}, lm = {
  key: 1,
  class: "vb-food-pagination",
  "aria-label": "食物列表分页"
}, im = ["disabled"], rm = ["disabled"], um = {
  key: 5,
  class: "vb-food-source-note vb-reference-samples"
}, dm = { class: "vb-reference-sample-list" }, cm = ["onClick"], vm = { key: 0 }, mm = { class: "vb-food-source-note" }, pm = ["href"], bm = ["href"], fm = {
  __name: "FoodBrowserPage",
  emits: ["detail"],
  setup(t) {
    const s = x(""), n = x(""), r = x(""), d = x(""), i = x("relevance"), u = x(1), c = x(!1), f = x([]), v = x(""), m = x(!1), C = x(""), h = x(!1), g = x(null), y = x(""), p = $n, $ = new Set($n.map((se) => se.key)), k = new Set(_a.map((se) => se.key)), U = Y(() => n.value ? _n(n.value).map((se) => se.food).filter((se) => k.has(se.key) && !$.has(se.key)) : []);
    function O(se, I = Ct.length) {
      return _n(se).map((S) => S.food).filter((S) => $.has(S.key)).slice(0, I);
    }
    const P = Y(() => s.value.trim() ? O(s.value, Ct.length).slice(0, 5) : []), z = (se) => p.filter((I) => I.category === se).length, J = $n.length, q = [...new Map(["白菜", "西兰花", "西红柿", "胡萝卜", "苹果", "香蕉", "蓝莓", "米饭", "牛奶", "鸡蛋", "豆腐", "鸡胸肉"].map((se) => {
      const I = _n(se).map((S) => S.food).filter((S) => $.has(S.key));
      return I.find((S) => S.source) || I[0];
    }).filter(Boolean).map((se) => [se.key, se])).values()], F = Y(() => {
      let se = n.value ? O(n.value) : [...p].sort((I, S) => +!I.source - +!S.source);
      return r.value && (se = se.filter((I) => I.category === r.value)), se;
    }), re = Y(() => [...new Set(F.value.map((se) => se.subcategory))]), ue = Y(() => {
      let se = F.value.filter((I) => !d.value || I.subcategory === d.value);
      if (i.value !== "relevance") {
        const [I, S] = i.value.split(":");
        se = [...se].sort((_, N) => {
          if (I === "name") return _.name.localeCompare(N.name, "zh");
          const M = _.nutrients[I], ee = N.nutrients[I];
          return M == null || ee == null ? +(M == null) - +(ee == null) : (S === "asc" ? 1 : -1) * (M - ee);
        });
      }
      return se;
    }), ke = Y(() => Math.max(1, Math.ceil(ue.value.length / 12))), Q = Y(() => ue.value.slice((u.value - 1) * 12, u.value * 12));
    be([d, i], () => u.value = 1);
    function Ne(se = s.value) {
      s.value = se.trim(), n.value = s.value, r.value = "", d.value = "", u.value = 1, c.value = !1;
    }
    function me(se) {
      r.value = se, n.value = "", s.value = "", d.value = "", u.value = 1, i.value = "relevance";
    }
    function _e() {
      r.value = "", n.value = "", s.value = "", d.value = "", u.value = 1;
    }
    function Ae(se) {
      v.value = "", f.value.includes(se) ? f.value = f.value.filter((I) => I !== se) : f.value.length < 2 ? f.value.push(se) : v.value = "每次选择两种食物进行比较。";
    }
    async function Ce() {
      if (!(h.value || !C.value.trim())) {
        h.value = !0, y.value = "", g.value = null;
        try {
          g.value = await ct("ask", { question: C.value.trim(), foodIds: f.value });
        } catch (se) {
          y.value = se.message;
        } finally {
          h.value = !1;
        }
      }
    }
    return (se, I) => (a(), o("div", kv, [
      e("div", wv, [
        e("div", null, [
          I[14] || (I[14] = e("h1", null, "食物浏览与查询", -1)),
          e("p", null, l(b(J).toLocaleString()) + " 项有照片的食材与菜式，按名称搜索，打开卡片查看营养与来源。", 1)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet",
          "aria-expanded": m.value,
          onClick: I[0] || (I[0] = (S) => m.value = !m.value)
        }, [
          V(H, {
            name: "sparkles",
            size: 17
          }),
          I[15] || (I[15] = T("问 AI", -1))
        ], 8, $v)
      ]),
      e("section", _v, [
        e("span", Cv, [
          V(H, {
            name: "search",
            size: 23
          })
        ]),
        I[18] || (I[18] = e("div", null, [
          e("h2", null, "今天想了解哪一种食物？")
        ], -1)),
        e("form", {
          class: "vb-food-search-form",
          onSubmit: I[3] || (I[3] = vt((S) => Ne(), ["prevent"]))
        }, [
          e("div", Sv, [
            V(H, {
              name: "search",
              size: 19
            }),
            oe(e("input", {
              "onUpdate:modelValue": I[1] || (I[1] = (S) => s.value = S),
              type: "search",
              placeholder: "试试香蕉、西红柿、鸡胸肉…",
              "aria-label": "食物查询关键词",
              autocomplete: "off",
              onFocus: I[2] || (I[2] = (S) => c.value = !0)
            }, null, 544), [
              [ge, s.value]
            ]),
            s.value ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "vb-icon-button",
              "aria-label": "清空食物查询",
              onClick: _e
            }, [
              V(H, {
                name: "close",
                size: 15
              })
            ])) : w("", !0),
            c.value && P.value.length ? (a(), o("div", Av, [
              (a(!0), o(B, null, K(P.value, (S) => (a(), o("button", {
                key: S.key,
                type: "button",
                onClick: (_) => Ne(S.name)
              }, [
                T(l(S.name), 1),
                e("small", null, l(S.state), 1)
              ], 8, Iv))), 128))
            ])) : w("", !0)
          ]),
          I[16] || (I[16] = e("button", {
            class: "vb-button vb-button-primary",
            type: "submit"
          }, "搜索", -1))
        ], 32),
        e("div", Ev, [
          I[17] || (I[17] = e("span", null, "推荐搜索", -1)),
          (a(), o(B, null, K(["香蕉", "白菜", "燕麦", "鸡胸肉", "鸡蛋"], (S) => e("button", {
            key: S,
            type: "button",
            onClick: (_) => Ne(S)
          }, l(S), 9, xv)), 64))
        ])
      ]),
      m.value ? (a(), o("section", Uv, [
        e("div", jv, [
          I[19] || (I[19] = e("div", null, [
            e("span", { class: "vb-small-label" }, "以数据库为依据"),
            e("h2", null, "问问 AI，读懂食物数据")
          ], -1)),
          V(H, { name: "sparkles" })
        ]),
        I[23] || (I[23] = e("p", { class: "vb-data-note" }, "问题与相关数据库条目会发送给维衡 AI。数值来自食物库，AI 负责解释。", -1)),
        f.value.length ? (a(), o("div", Dv, [
          (a(!0), o(B, null, K(f.value, (S) => (a(), o("button", {
            key: S,
            type: "button",
            onClick: (_) => Ae(S)
          }, l(b(ce)[S].name) + " ×", 9, Rv))), 128))
        ])) : w("", !0),
        e("form", {
          onSubmit: vt(Ce, ["prevent"])
        }, [
          e("label", Nv, [
            I[20] || (I[20] = T("你的问题", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": I[4] || (I[4] = (S) => C.value = S),
              maxlength: "600",
              rows: "2",
              placeholder: "100 克香蕉大约有多少热量？或先选两种食物，问问蛋白质的区别。"
            }, null, 512), [
              [ge, C.value]
            ])
          ]),
          e("div", Tv, [
            e("button", {
              type: "button",
              class: "vb-text-button",
              onClick: I[5] || (I[5] = (S) => C.value = f.value.length === 2 ? "这两种食物的蛋白质有什么区别？" : "100 克香蕉大约有多少热量？")
            }, "填入示例问题"),
            e("button", {
              type: "submit",
              class: "vb-button vb-button-primary",
              disabled: h.value || !C.value.trim()
            }, l(h.value ? "正在查询与分析…" : "发送问题"), 9, Pv)
          ])
        ], 32),
        y.value ? (a(), o("p", Ov, l(y.value), 1)) : w("", !0),
        g.value ? (a(), o("div", Mv, [
          I[21] || (I[21] = e("h3", null, "数据库数值", -1)),
          g.value.database.length ? w("", !0) : (a(), o("p", zv, "没有匹配的数据库条目，暂无精确营养数值。")),
          e("div", Fv, [
            (a(!0), o(B, null, K(g.value.database, (S) => (a(), o("button", {
              key: S.id,
              type: "button",
              onClick: (_) => se.$emit("detail", S.id)
            }, [
              e("strong", null, l(S.name) + " →", 1),
              e("span", null, l(S.grams) + " 克可食部 · 热量 " + l(b(dt)(S.portion.energy)) + l(S.portion.energy != null ? " kcal" : "") + " · 蛋白质 " + l(b(dt)(S.portion.protein)) + l(S.portion.protein != null ? " g" : ""), 1),
              e("small", null, l(S.source?.name || "原有目录，暂无成分数据"), 1)
            ], 8, Lv))), 128))
          ]),
          I[22] || (I[22] = e("h3", null, "AI 解释", -1)),
          e("p", null, l(g.value.answer.summary), 1),
          e("p", null, l(g.value.answer.explanation), 1),
          e("p", Vv, l(g.value.answer.limitations), 1),
          e("small", Bv, l(b(kt)(g.value.model)) + " · " + l(new Date(g.value.generatedAt).toLocaleString()), 1)
        ])) : w("", !0)
      ])) : w("", !0),
      f.value.length ? (a(), o("div", qv, [
        e("span", null, "已选 " + l(f.value.length) + " 种食物", 1),
        (a(!0), o(B, null, K(f.value, (S) => (a(), o("button", {
          key: S,
          onClick: (_) => Ae(S)
        }, l(b(ce)[S].name) + " ×", 9, Gv))), 128)),
        e("button", {
          class: "vb-text-button",
          onClick: I[6] || (I[6] = (S) => {
            m.value = !0, C.value = "这两种食物的蛋白质有什么区别？";
          })
        }, "问 AI 比较 →")
      ])) : w("", !0),
      v.value ? (a(), o("p", Jv, l(v.value), 1)) : w("", !0),
      !r.value && !n.value ? (a(), o(B, { key: 3 }, [
        I[25] || (I[25] = e("div", { class: "vb-section-heading" }, [
          e("div", null, [
            e("h2", null, "常见食物")
          ])
        ], -1)),
        e("div", Hv, [
          (a(), o(B, null, K(q, (S) => V($s, {
            key: S.key,
            food: S,
            compared: f.value.includes(S.key),
            onDetail: I[7] || (I[7] = (_) => se.$emit("detail", _)),
            onCompare: Ae
          }, null, 8, ["food", "compared"])), 64))
        ]),
        e("div", Wv, [
          e("div", null, [
            I[24] || (I[24] = e("h2", null, "按类别探索", -1)),
            e("p", null, l(b(p).length.toLocaleString()) + " 项食材与菜式，每项都有直接展示的真实照片。", 1)
          ])
        ]),
        e("div", Kv, [
          (a(!0), o(B, null, K(b(Ca).filter((S) => z(S.id) > 0), (S) => (a(), o("button", {
            key: S.id,
            type: "button",
            class: "vb-food-category-card",
            onClick: (_) => me(S.id)
          }, [
            e("img", {
              src: S.image,
              alt: S.name + "分类示意图",
              loading: "lazy"
            }, null, 8, Xv),
            e("span", null, [
              e("small", null, l(z(S.id).toLocaleString()) + " 种食物", 1),
              e("strong", null, l(S.name), 1),
              e("em", null, [
                T(l(S.description) + " ", 1),
                V(H, {
                  name: "arrow",
                  size: 16
                })
              ])
            ])
          ], 8, Yv))), 128))
        ]),
        I[26] || (I[26] = e("p", { class: "vb-photo-library-note" }, "照片已随网站保存。图片作者与许可可以在详情中查看；有可靠成分样本的食物显示营养值，其余保持未知。", -1))
      ], 64)) : (a(), o(B, { key: 4 }, [
        e("div", Qv, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            onClick: _e
          }, [
            V(H, {
              name: "back",
              size: 15
            }),
            I[27] || (I[27] = T("分类总览", -1))
          ]),
          e("h2", null, l(r.value ? b(ds)[r.value].name : "“" + n.value + "”的食物照片与营养资料"), 1),
          e("span", null, l(ue.value.length.toLocaleString()) + " 个结果 · 每 100 克可食部", 1)
        ]),
        e("div", Zv, [
          re.value.length <= 10 ? (a(), o("div", em, [
            e("button", {
              class: $e({ selected: !d.value }),
              onClick: I[8] || (I[8] = (S) => d.value = "")
            }, "全部", 2),
            (a(!0), o(B, null, K(re.value, (S) => (a(), o("button", {
              key: S,
              class: $e({ selected: d.value === S }),
              onClick: (_) => d.value = S
            }, l(S), 11, tm))), 128))
          ])) : (a(), o("label", nm, [
            I[29] || (I[29] = T("筛选", -1)),
            oe(e("select", {
              "onUpdate:modelValue": I[9] || (I[9] = (S) => d.value = S),
              "aria-label": "食物类型筛选"
            }, [
              I[28] || (I[28] = e("option", { value: "" }, "全部类型", -1)),
              (a(!0), o(B, null, K(re.value, (S) => (a(), o("option", {
                key: S,
                value: S
              }, l(S), 9, sm))), 128))
            ], 512), [
              [Oe, d.value]
            ])
          ])),
          e("label", null, [
            I[31] || (I[31] = T("排序", -1)),
            oe(e("select", {
              "onUpdate:modelValue": I[10] || (I[10] = (S) => i.value = S),
              "aria-label": "食物营养指标排序"
            }, [...I[30] || (I[30] = [
              ba('<option value="relevance">默认顺序</option><option value="energy:asc">热量从低到高</option><option value="energy:desc">热量从高到低</option><option value="protein:desc">蛋白质从高到低</option><option value="fiber:desc">膳食纤维从高到低</option><option value="name:asc">名称</option>', 6)
            ])], 512), [
              [Oe, i.value]
            ])
          ])
        ]),
        e("div", am, [
          (a(!0), o(B, null, K(Q.value, (S) => (a(), ve($s, {
            key: S.key,
            food: S,
            compared: f.value.includes(S.key),
            onDetail: I[11] || (I[11] = (_) => se.$emit("detail", _)),
            onCompare: Ae
          }, null, 8, ["food", "compared"]))), 128))
        ]),
        ue.value.length ? w("", !0) : (a(), o("div", om, [
          V(H, {
            name: "search",
            size: 34
          }),
          I[32] || (I[32] = e("h2", null, "没有找到匹配的食物", -1)),
          I[33] || (I[33] = e("p", null, "试试常见中文名、英文原名或类别名称。", -1)),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: _e
          }, "返回食物总览")
        ])),
        ke.value > 1 ? (a(), o("nav", lm, [
          e("button", {
            disabled: u.value === 1,
            onClick: I[12] || (I[12] = (S) => u.value--)
          }, "上一页", 8, im),
          e("span", null, "第 " + l(u.value) + " / " + l(ke.value) + " 页", 1),
          e("button", {
            disabled: u.value === ke.value,
            onClick: I[13] || (I[13] = (S) => u.value++)
          }, "下一页", 8, rm)
        ])) : w("", !0)
      ], 64)),
      n.value && U.value.length ? (a(), o("details", um, [
        e("summary", null, "其他营养数据样本 · " + l(U.value.length.toLocaleString()) + " 条", 1),
        I[34] || (I[34] = e("p", null, "细分品种、品牌和加工状态的原始成分样本仍保留。请按你实际食用的食物选择；这些数据样本可能没有单独配图。", -1)),
        e("div", dm, [
          (a(!0), o(B, null, K(U.value.slice(0, 80), (S) => (a(), o("button", {
            key: S.key,
            type: "button",
            onClick: (_) => se.$emit("detail", S.key)
          }, [
            e("strong", null, l(S.name), 1),
            e("span", null, l(S.source?.name || "食物记录目录") + " · 查看数据 →", 1)
          ], 8, cm))), 128))
        ]),
        U.value.length > 80 ? (a(), o("p", vm, "当前显示前80条，请增加名称或加工状态关键词缩小范围。")) : w("", !0)
      ])) : w("", !0),
      e("details", mm, [
        I[35] || (I[35] = e("summary", null, "数据口径与图片署名", -1)),
        I[36] || (I[36] = e("p", null, "营养数据来自 USDA SR28（2016 年 5 月修订，公有领域），展示的是对应品种、生熟和加工状态的数据库样本。原目录中没有准确对应的数据保持缺失，不能视为 0。旧记录需确认具体参考条目后参与营养计算。分类结构参考 HowToEat。食物卡片直接使用固定保存的真实照片，不在用户浏览时自动选择搜索引擎结果。照片与名称关联依据来自具体图片说明、百科食物条目或逐项绑定；作者、来源和许可保留在详情中。食材参考照片不证明营养样本具体品牌或品种；扩展样本保留完整英文描述，中文为食材类别提示；校园混合菜尚无配方时保持营养未知。", -1)),
        I[37] || (I[37] = e("p", null, "碳水采用差减法，含膳食纤维；维 A 为 μg RAE，叶酸为 μg DFE。配方、产地和做法会造成差异。婴幼儿食品类仅为成分查询，不提供婴幼儿膳食推荐。", -1)),
        I[38] || (I[38] = e("p", null, "每项食物照片的作者、原图链接和许可均在食物详情中显示。", -1)),
        I[39] || (I[39] = e("p", null, "分类总览图片：", -1)),
        e("ul", null, [
          (a(!0), o(B, null, K(b(yv), (S) => (a(), o("li", {
            key: S.key
          }, [
            T(l(b(ds)[S.key]?.name) + "：", 1),
            e("a", {
              href: S.sourceUrl,
              target: "_blank",
              rel: "noopener"
            }, l(S.title), 9, pm),
            T(" · " + l(S.author) + " · ", 1),
            e("a", {
              href: S.licenseUrl,
              target: "_blank",
              rel: "noopener"
            }, l(S.license), 9, bm),
            T(" · " + l(S.modifications), 1)
          ]))), 128))
        ])
      ])
    ]));
  }
};
function gm(t) {
  return t instanceof Error ? t.message : "Agent 暂时无法完成，请稍后重试。";
}
function hm() {
  const t = x(""), s = x((/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE")), n = x("lunch"), r = x(null), d = x(""), i = x(!1), u = x([]);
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
      r.value = await Qa({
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
      d.value = gm(g);
    } finally {
      i.value = !1;
    }
  }
  function f() {
    r.value = null, d.value = "", u.value = [];
  }
  return { goal: t, date: s, meal: n, response: r, error: d, busy: i, progress: u, run: c, clear: f };
}
const ym = [
  ["花生", "peanut", "peanuts", "groundnut"],
  ["奶", "牛奶", "乳", "乳制品", "奶制品", "dairy", "milk", "cheese", "yogurt", "yoghurt", "cream", "butter"],
  ["蛋", "鸡蛋", "egg", "eggs"],
  ["海鲜", "seafood", "鱼虾蟹贝", "鱼", "虾", "蟹", "贝", "fish", "shrimp", "prawn", "crab", "clam", "oyster", "salmon", "tuna", "cod", "squid", "mussel"],
  ["肉类", "肉", "牛肉", "猪肉", "鸡肉", "羊肉", "禽", "beef", "pork", "chicken", "lamb", "turkey", "duck", "meat"],
  ["香菜", "coriander", "cilantro"],
  ["大豆", "豆制品", "soy", "tofu"],
  ["小麦", "wheat"],
  ["坚果", "nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"]
], xn = (t, s = 300) => typeof t == "string" ? t.trim().slice(0, s) : "";
function Un(t = {}) {
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("就餐条件格式不正确。");
  const s = t.budget === null || t.budget === void 0 || t.budget === "" ? null : Number(t.budget);
  if (s !== null && (!Number.isFinite(s) || s <= 0 || s > 1e3)) throw new Error("预算需为0以上、1000元以内。");
  const n = (Array.isArray(t.avoids) ? t.avoids.join("、") : xn(t.avoids)).split(/[,，、;；\n]+/).map((i) => i.trim().replace(/^(不吃|不要|回避|避免|忌口[:：]?)/, "").trim()).filter(Boolean);
  if (n.length > 12 || n.some((i) => i.length > 30)) throw new Error("回避项最多12项，每项不超过30字。");
  const r = t.availableFoods ?? [];
  if (!Array.isArray(r) || r.length > 12) throw new Error("可选食物最多12项。");
  const d = r.map((i) => {
    const u = ce[i?.foodId], c = Number(i?.grams), f = i?.price === null || i?.price === void 0 || i?.price === "" ? null : Number(i.price);
    if (!u || !Number.isFinite(c) || c < 0.1 || c > 5e3 || f !== null && (!Number.isFinite(f) || f < 0 || f > 1e3)) throw new Error("请核对可选食物、份量和价格。");
    return { foodId: u.key, name: u.name, grams: c, price: f };
  });
  if (new Set(d.map((i) => i.foodId)).size !== d.length) throw new Error("可选食物不能重复，请修改已有条目的份量。");
  return { budget: s, avoids: [...new Set(n)], preferences: xn(t.preferences, 200), exercise: xn(t.exercise, 200), availableFoods: d, onlyAvailable: d.length > 0 && t.onlyAvailable !== !1 };
}
function aa(t, s = []) {
  const n = [t?.name, t?.source?.description, ...t?.aliases || []].join(" ").toLowerCase(), r = Kt(n);
  return s.filter((d) => {
    const i = /* @__PURE__ */ new Set([d]);
    for (const u of ym) if (u.some((c) => Kt(c) === Kt(d))) for (const c of u) i.add(c);
    return [...i].some((u) => /^[a-z ]+$/i.test(u) ? new RegExp("\\b" + u.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b", "i").test(n) : r.includes(Kt(u)));
  });
}
function _s(t, s) {
  return !!t && !["13", "17"].includes(t.category) && !aa(t, s.avoids).length && (!s.onlyAvailable || s.availableFoods.some((n) => n.foodId === t.key));
}
const km = {
  class: "vb-glass vb-agent-card",
  "aria-labelledby": "meal-agent-title"
}, wm = { class: "vb-agent-heading" }, $m = { class: "vb-icon-badge" }, _m = { class: "vb-campus-fields" }, Cm = ["max", "disabled"], Sm = ["disabled"], Am = ["value"], Im = ["disabled"], Em = ["disabled"], xm = { class: "vb-analysis-tabs" }, Um = ["disabled"], jm = ["disabled", "onClick"], Dm = { class: "vb-more-conditions" }, Rm = { class: "vb-agent-goal" }, Nm = ["disabled"], Tm = { class: "vb-campus-fields" }, Pm = ["disabled"], Om = ["disabled"], Mm = { class: "vb-campus-candidates" }, zm = { class: "vb-candidate-search" }, Fm = ["disabled"], Lm = ["disabled"], Vm = ["value"], Bm = ["disabled"], qm = { class: "vb-candidate-list" }, Gm = ["onUpdate:modelValue", "disabled"], Jm = ["onUpdate:modelValue", "disabled"], Hm = ["disabled", "onClick"], Wm = {
  key: 0,
  class: "vb-agent-context-optin"
}, Km = ["disabled"], Ym = { class: "vb-agent-context-optin" }, Xm = ["disabled"], Qm = { class: "vb-agent-context-optin" }, Zm = ["disabled"], ep = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, tp = { class: "vb-agent-submit-row" }, np = ["disabled"], sp = {
  key: 0,
  class: "vb-loading-ring"
}, ap = {
  key: 0,
  class: "vb-agent-progress",
  role: "status",
  "aria-live": "polite"
}, op = { key: 0 }, lp = {
  key: 1,
  class: "vb-agent-error",
  role: "alert"
}, ip = ["disabled"], rp = {
  key: 2,
  class: "vb-agent-error",
  role: "status"
}, up = { key: 0 }, dp = ["disabled", "onClick"], cp = {
  key: 3,
  class: "vb-agent-plan"
}, vp = {
  key: 0,
  class: "vb-data-note"
}, mp = {
  key: 1,
  class: "vb-data-note",
  role: "status"
}, pp = {
  key: 2,
  class: "vb-agent-decision",
  "aria-label": "Agent 决策依据"
}, bp = { class: "vb-agent-decision-grid" }, fp = { key: 0 }, gp = { key: 1 }, hp = { class: "vb-agent-plan-heading" }, yp = { class: "vb-eyebrow" }, kp = { key: 3 }, wp = { class: "vb-data-note" }, $p = { key: 0 }, _p = { key: 1 }, Cp = { class: "vb-agent-items" }, Sp = { class: "vb-agent-item-title" }, Ap = ["onClick"], Ip = ["onClick"], Ep = {
  key: 0,
  class: "vb-candidate-search"
}, xp = ["value"], Up = ["disabled", "onClick"], jp = { key: 0 }, Dp = { class: "vb-agent-grams" }, Rp = ["value", "onInput"], Np = { class: "vb-data-note" }, Tp = { class: "vb-agent-evidence" }, Pp = { class: "vb-agent-source" }, Op = ["href"], Mp = { key: 1 }, zp = { key: 0 }, Fp = {
  key: 6,
  class: "vb-agent-decision"
}, Lp = {
  key: 7,
  class: "vb-agent-notes"
}, Vp = {
  key: 8,
  class: "vb-agent-notes is-caution"
}, Bp = { class: "vb-agent-trace" }, qp = { class: "vb-agent-confirm" }, Gp = ["disabled"], Jp = {
  __name: "MealPlanningAgent",
  props: { profile: Object, nutrition: Object, preferences: String, flags: Array, records: Array },
  emits: ["confirm"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = Fn("pushUndo", () => {
    }), { goal: i, date: u, meal: c, response: f, error: v, busy: m, progress: C, run: h, clear: g } = hm();
    i.value = "结合我的就餐条件，安排一份食物多样、方便选择的下一餐";
    const y = Mt({ budget: "", avoids: "", preferences: n.preferences || "", exercise: "", availableFoods: [], onlyAvailable: !0 }), p = x(-1), $ = x(""), k = x(!1), U = x(!1), O = x(!0), P = x(!1), z = x(""), J = x(""), q = x(""), F = x(""), re = [["breakfast", "早餐"], ["lunch", "午餐"], ["dinner", "晚餐"], ["snack", "加餐"]], ue = Y(() => q.value.trim() ? mn(q.value, 8) : []), ke = Y(() => yt((n.records || []).find((G) => G.date === u.value))), Q = Y(() => f.value?.status === "ready" ? f.value : null), Ne = Y(() => (Q.value?.plan.items || []).map((G, D) => ({ id: "agent-" + D, foodId: G.foodId, name: G.name, grams: G.grams, meal: G.meal, group: ce[G.foodId]?.group || "snacks", source: "catalogue", estimated: !0, referenceConfirmed: !0 }))), me = Y(() => Q.value?.cost || null), _e = x(!1);
    let Ae = null, Ce = 0;
    Te(() => {
      clearTimeout(Ae), Ce++;
    });
    const se = Y(() => !Q.value || _e.value || Q.value.validation?.valid === !1 || !Q.value.confirmationId || !Q.value.plan.items.length || me.value?.status === "over_budget");
    be([i, u, c, y, O, P, () => n.profile, () => n.records], () => {
      !m.value && f.value && g(), k.value = !1;
    }, { deep: !0 }), be(() => n.preferences, (G) => y.preferences = G || "");
    function I() {
      const G = ce[F.value];
      if (z.value = "", !!G) {
        if (y.availableFoods.some((D) => D.foodId === G.key)) {
          z.value = "该食物已在备选中，请直接修改份量。";
          return;
        }
        if (y.availableFoods.length >= 12) {
          z.value = "最多加入12项备选食物。";
          return;
        }
        y.availableFoods.push({ foodId: G.key, name: G.name, grams: 100, price: "" }), F.value = "", q.value = "";
      }
    }
    async function S(G = null) {
      if (Ve("plan")) return;
      z.value = "", k.value = !1, U.value = !1;
      let D;
      try {
        await Ze(y.availableFoods.map((Ie) => Ie.foodId));
        const Z = { ...y, availableFoods: y.availableFoods.map((Ie) => ({ ...Ie })) };
        G?.id === "expand_foods" && (Z.onlyAvailable = !1), G?.id === "review_avoids" && (Z.avoids = ""), G?.id === "review_budget" && (Z.budget = ""), J.value = G?.id ? `本次仅按“${G.label}”重解；原条件未改动。` : "", D = Un(Z);
        const ae = D.availableFoods.find((Ie) => aa(ce[Ie.foodId], D.avoids).length);
        if (ae && D.onlyAvailable) throw Error("备选食物“" + ae.name + "”命中回避项，请先移除或修改条件。");
      } catch (Z) {
        z.value = Z.message;
        return;
      }
      const j = ye();
      await h(n.profile, P.value ? { safetyFlags: (n.flags || []).filter((Z) => ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"].includes(Z)) } : void 0, { conditions: D, ...O.value ? { recordContext: { date: u.value, entries: ke.value.map((Z) => ({ foodId: Z.foodId, name: Z.name, grams: Z.grams, meal: Z.meal, referenceConfirmed: Z.referenceConfirmed })) } } : {} }), j === ye() && f.value?.status === "ready" && vn(j, "plan");
    }
    function _() {
      se.value || k.value || (k.value = !0, r("confirm", { confirmationId: Q.value.confirmationId, date: Q.value.date, meal: Q.value.meal, items: Q.value.plan.items, onResult: (G) => {
        k.value = G.ok, G.ok || (z.value = G.error || "加入草稿失败，请重试。");
      } }));
    }
    function N() {
      const G = Q.value;
      if (!G) return;
      U.value = !0, _e.value = !0, G.confirmationId = null, G.validation = { ...G.validation, valid: !1 }, G.cost = null, G.intake = null, G.comparison = [];
      for (const j of G.plan.items) j.portion = { energy: null, protein: null, carbs: null, fat: null };
      const D = ++Ce;
      clearTimeout(Ae), Ae = setTimeout(async () => {
        if (!G.plan.items.length) {
          _e.value = !1, z.value = "方案至少需要一项食物。";
          return;
        }
        try {
          const j = await ct("meal-recalculate", { items: G.plan.items.map((Z) => ({ foodId: Z.foodId, grams: Z.grams })), conditions: G.conditions, profile: n.profile });
          if (D !== Ce || Q.value !== G) return;
          G.validation = j.validation, G.cost = j.cost, G.intake = j.intake || null, G.comparison = j.comparison || [], G.confirmationId = j.confirmationId;
          for (const Z of G.plan.items) {
            const ae = j.items?.find((Ie) => Ie.foodId === Z.foodId);
            ae && Object.assign(Z, ae);
          }
          z.value = j.status === "invalid" ? j.validation.errors.join("；") : "";
        } catch (j) {
          D === Ce && (z.value = j.message || "方案重新计算失败，请重试。");
        } finally {
          D === Ce && (_e.value = !1);
        }
      }, 350);
    }
    function M(G, D) {
      !Q.value || k.value || (Q.value.plan.items[G].grams = Number(D), N());
    }
    function ee(G) {
      const D = Q.value;
      if (!D || k.value) return;
      const [j] = D.plan.items.splice(G, 1);
      j && (N(), d({ label: "移除方案食物", restore: () => {
        Q.value === D && (D.plan.items.splice(G, 0, j), N());
      } }));
    }
    const le = Y(() => {
      let G;
      try {
        G = Un(y);
      } catch {
        return [];
      }
      return (G.availableFoods.length && G.onlyAvailable ? G.availableFoods.map((j) => ce[j.foodId]) : Ct).filter((j) => j && !j.__summary && j.source && _s(j, G) && !Q.value?.plan.items.some((Z) => Z.foodId === j.key)).slice(0, 60);
    });
    async function de(G) {
      const D = $.value, j = Q.value, Z = ce[D];
      if (!j || !Z || !le.value.some((Ie) => Ie.key === D)) return;
      try {
        if (await Ze([D]), Q.value !== j || !_s(Z, Un(y))) return;
      } catch (Ie) {
        z.value = Ie.message || "食物详情读取失败，请重试。";
        return;
      }
      const ae = j.plan.items[G];
      ae && (j.plan.items[G] = { ...ae, foodId: Z.key, name: Z.name, portion: { energy: null, protein: null, carbs: null, fat: null }, reason: "用户从符合当前回避条件的目录中替换；份量沿用，请核对。", sourceName: Z.source?.name || "", source: Z.source?.id || "", missing: ["energy", "protein", "carbs", "fat"].filter((Ie) => typeof Z.nutrients?.[Ie] != "number") }, N(), p.value = -1, $.value = "");
    }
    const he = (G) => typeof G == "number" && Number.isFinite(G) ? G.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) : "暂无数据", fe = Y(() => {
      const G = Q.value;
      return G ? [G.plan.title, U.value ? "当前调整后的食物与份量" : G.plan.summary, ...(G.plan.cautions || []).slice(0, 2).map((D) => "需要核对：" + D), ...(G.plan.items || []).map((D) => D.name + " " + D.grams + "克")].join("。") : "";
    });
    return (G, D) => (a(), o("section", km, [
      e("header", wm, [
        e("span", $m, [
          V(H, {
            name: "sparkles",
            size: 21
          })
        ]),
        D[15] || (D[15] = e("div", null, [
          e("h2", { id: "meal-agent-title" }, "安排我的下一餐"),
          e("p", null, "说清预算和回避项，结合你的备选食物检索与计算。方案先核对，实际吃过后再记录。")
        ], -1))
      ]),
      e("form", {
        class: "vb-agent-form",
        onSubmit: vt(S, ["prevent"])
      }, [
        e("div", _m, [
          e("label", null, [
            D[16] || (D[16] = T("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": D[0] || (D[0] = (j) => yn(u) ? u.value = j : null),
              type: "date",
              max: b(xe)(),
              disabled: b(m)
            }, null, 8, Cm), [
              [ge, b(u)]
            ])
          ]),
          e("label", null, [
            D[17] || (D[17] = T("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": D[1] || (D[1] = (j) => yn(c) ? c.value = j : null),
              disabled: b(m)
            }, [
              (a(), o(B, null, K(re, ([j, Z]) => e("option", {
                key: j,
                value: j
              }, l(Z), 9, Am)), 64))
            ], 8, Sm), [
              [Oe, b(c)]
            ])
          ]),
          e("label", null, [
            D[18] || (D[18] = T("预算（元，可选）", -1)),
            oe(e("input", {
              "onUpdate:modelValue": D[2] || (D[2] = (j) => y.budget = j),
              type: "number",
              min: "0.01",
              max: "1000",
              step: "0.01",
              placeholder: "例如20",
              disabled: b(m)
            }, null, 8, Im), [
              [ge, y.budget]
            ])
          ]),
          e("label", null, [
            D[19] || (D[19] = T("不吃的食物", -1)),
            oe(e("input", {
              "onUpdate:modelValue": D[3] || (D[3] = (j) => y.avoids = j),
              maxlength: "300",
              placeholder: "例如花生、香菜，用逗号分开",
              disabled: b(m)
            }, null, 8, Em), [
              [ge, y.avoids]
            ])
          ])
        ]),
        e("div", xm, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: b(m),
            onClick: D[4] || (D[4] = (j) => y.budget = "15")
          }, "预算15元", 8, Um),
          (a(), o(B, null, K(["清淡", "素食偏好"], (j) => e("button", {
            key: j,
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: b(m),
            onClick: (Z) => y.preferences = j
          }, l(j), 9, jm)), 64)),
          e("span", null, "已选偏好：" + l(y.preferences || "未设置"), 1)
        ]),
        e("details", Dm, [
          D[29] || (D[29] = e("summary", null, "更多条件 · 目标、口味、运动与备选食物", -1)),
          e("label", Rm, [
            D[20] || (D[20] = e("span", null, "这餐想怎么安排？", -1)),
            oe(e("textarea", {
              "onUpdate:modelValue": D[5] || (D[5] = (j) => yn(i) ? i.value = j : null),
              rows: "2",
              maxlength: "500",
              disabled: b(m),
              placeholder: "例如：这餐想吃清淡一些，选一份有主食、蔬菜和蛋白质食物的晚餐"
            }, null, 8, Nm), [
              [ge, b(i)]
            ])
          ]),
          e("div", Tm, [
            e("label", null, [
              D[21] || (D[21] = T("口味与饮食偏好", -1)),
              oe(e("input", {
                "onUpdate:modelValue": D[6] || (D[6] = (j) => y.preferences = j),
                maxlength: "200",
                placeholder: "例如清淡、喜欢家常菜",
                disabled: b(m)
              }, null, 8, Pm), [
                [ge, y.preferences]
              ])
            ]),
            e("label", null, [
              D[22] || (D[22] = T("运动情况（可选）", -1)),
              oe(e("input", {
                "onUpdate:modelValue": D[7] || (D[7] = (j) => y.exercise = j),
                maxlength: "200",
                placeholder: "例如今天散步；仅作背景，不自动开运动营养处方",
                disabled: b(m)
              }, null, 8, Om), [
                [ge, y.exercise]
              ])
            ])
          ]),
          e("details", Mm, [
            D[27] || (D[27] = e("summary", null, "我能买到的食物与价格（可选）", -1)),
            D[28] || (D[28] = e("p", null, "从目录选具体食物并核对生熟。复杂菜式的配料、份量和是否有售仍需自行确认；没有准确样本可在饮食记录中手动记账。", -1)),
            e("div", zm, [
              oe(e("input", {
                "onUpdate:modelValue": D[8] || (D[8] = (j) => q.value = j),
                "aria-label": "搜索备选食物",
                placeholder: "搜索米饭、鸡肉、豆腐…",
                disabled: b(m),
                onInput: D[9] || (D[9] = (j) => F.value = "")
              }, null, 40, Fm), [
                [ge, q.value]
              ]),
              oe(e("select", {
                "onUpdate:modelValue": D[10] || (D[10] = (j) => F.value = j),
                "aria-label": "选择具体食物",
                disabled: b(m) || !ue.value.length
              }, [
                D[23] || (D[23] = e("option", {
                  value: "",
                  disabled: ""
                }, "选择具体品种与状态", -1)),
                (a(!0), o(B, null, K(ue.value, (j) => (a(), o("option", {
                  key: j.key,
                  value: j.key
                }, l(j.name), 9, Vm))), 128))
              ], 8, Lm), [
                [Oe, F.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: b(m) || !F.value,
                onClick: I
              }, "加入备选", 8, Bm)
            ]),
            e("div", qm, [
              (a(!0), o(B, null, K(y.availableFoods, (j, Z) => (a(), o("article", {
                key: j.foodId
              }, [
                e("strong", null, l(j.name), 1),
                e("label", null, [
                  D[24] || (D[24] = T("这份可食部（克）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ae) => j.grams = ae,
                    type: "number",
                    min: "0.1",
                    max: "5000",
                    step: "0.1",
                    disabled: b(m)
                  }, null, 8, Gm), [
                    [
                      ge,
                      j.grams,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("label", null, [
                  D[25] || (D[25] = T("这份已知价格（元）", -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": (ae) => j.price = ae,
                    type: "number",
                    min: "0",
                    max: "1000",
                    step: "0.01",
                    placeholder: "未知则留空",
                    disabled: b(m)
                  }, null, 8, Jm), [
                    [ge, j.price]
                  ])
                ]),
                e("button", {
                  type: "button",
                  class: "vb-text-button",
                  disabled: b(m),
                  onClick: (ae) => y.availableFoods.splice(Z, 1)
                }, "移除", 8, Hm)
              ]))), 128))
            ]),
            y.availableFoods.length ? (a(), o("label", Wm, [
              oe(e("input", {
                "onUpdate:modelValue": D[11] || (D[11] = (j) => y.onlyAvailable = j),
                type: "checkbox",
                disabled: b(m)
              }, null, 8, Km), [
                [gt, y.onlyAvailable]
              ]),
              D[26] || (D[26] = e("span", null, "仅从这些备选食物中规划", -1))
            ])) : w("", !0)
          ])
        ]),
        e("label", Ym, [
          oe(e("input", {
            "onUpdate:modelValue": D[12] || (D[12] = (j) => O.value = j),
            type: "checkbox",
            disabled: b(m)
          }, null, 8, Xm), [
            [gt, O.value]
          ]),
          e("span", null, [
            T("使用所选日期的 " + l(ke.value.length) + " 项已记录食物", 1),
            D[30] || (D[30] = e("small", null, "只发送食物、克数和餐次；备注、照片与聊天不随本次请求发送。", -1))
          ])
        ]),
        e("label", Qm, [
          oe(e("input", {
            "onUpdate:modelValue": D[13] || (D[13] = (j) => P.value = j),
            type: "checkbox",
            disabled: b(m)
          }, null, 8, Zm), [
            [gt, P.value]
          ]),
          D[31] || (D[31] = e("span", null, [
            T("本次附带我已选择的安全提醒"),
            e("small", null, "用于提示核对，不生成疾病或特殊生理人群的营养处方。")
          ], -1))
        ]),
        D[32] || (D[32] = e("p", { class: "vb-data-note" }, "点击生成会把本次条件、基础身体档案和勾选的相关记录发送给维衡 AI。显式回避项会过滤目录，但本地库没有完整配料与交叉污染资料，不能保证过敏安全。", -1)),
        z.value ? (a(), o("p", ep, l(z.value), 1)) : w("", !0),
        e("div", tp, [
          V(Zn, { kind: "plan" }),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: b(m) || !b(i).trim() || b(Ve)("plan")
          }, [
            b(m) ? (a(), o("span", sp)) : (a(), ve(H, {
              key: 1,
              name: "sparkles",
              size: 16
            })),
            T(l(b(m) ? "正在等待真实检索与计算…" : Q.value ? "按当前条件重新规划" : "生成待确认方案"), 1)
          ], 8, np)
        ])
      ], 32),
      b(m) || b(C).length ? (a(), o("div", ap, [
        e("div", null, [
          e("strong", null, l(b(m) ? "正在执行；仅展示已完成步骤" : "本次实际执行记录"), 1),
          b(m) ? (a(), o("p", op, "模型响应需要一些时间，完成的工具步骤会陆续显示。")) : w("", !0),
          e("ol", null, [
            (a(!0), o(B, null, K(b(C), (j, Z) => (a(), o("li", { key: Z }, [
              e("strong", null, l(j.label), 1),
              T(" · " + l(j.resultSummary), 1)
            ]))), 128))
          ])
        ])
      ])) : w("", !0),
      b(v) ? (a(), o("div", lp, [
        D[33] || (D[33] = e("strong", null, "没有生成可确认方案", -1)),
        e("p", null, l(b(v)), 1),
        e("button", {
          class: "vb-button vb-button-quiet",
          disabled: b(m) || b(Ve)("plan"),
          onClick: S
        }, "保留条件并重试", 8, ip)
      ])) : w("", !0),
      b(f)?.status === "needs_evidence" ? (a(), o("div", rp, [
        e("p", null, l(b(f).message) + " 可展开“我能买到的食物”换一种具体食材。", 1),
        b(f).diagnostic?.conflicts?.length ? (a(), o("p", up, "当前约束：" + l(b(f).diagnostic.conflicts.join("；")), 1)) : w("", !0),
        (a(!0), o(B, null, K(b(f).diagnostic?.suggestions || [], (j) => (a(), o("div", {
          key: j.id
        }, [
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: b(m) || !j.canFindCandidate,
            onClick: (Z) => S(j)
          }, l(j.label) + "后重解", 9, dp),
          e("small", null, l(j.canFindCandidate ? "有目录候选，完整方案仍需重新校验" : "仍无目录候选"), 1)
        ]))), 128))
      ])) : w("", !0),
      Q.value ? (a(), o("section", cp, [
        J.value ? (a(), o("p", vp, l(J.value), 1)) : w("", !0),
        U.value ? (a(), o("p", mp, l(_e.value ? "服务端正在按当前份量重新计算；确认暂不可用。" : "修改后的营养、目标比较与费用已由服务端重新计算；原文字建议已失效。") + l(k.value ? "这批方案已加入草稿，请在饮食记录中继续修改。" : ""), 1)) : w("", !0),
        !U.value && Q.value.validation ? (a(), o("section", pp, [
          D[36] || (D[36] = e("h3", null, "Agent 决策卡", -1)),
          e("p", null, l(Q.value.nutritionGap?.basis || "本次未提供可用的成人目标"), 1),
          e("div", bp, [
            e("div", null, [
              D[34] || (D[34] = e("strong", null, "全天剩余", -1)),
              Q.value.nutritionGap?.gapAvailable ? (a(), o("ul", fp, [
                (a(!0), o(B, null, K(Q.value.nutritionGap.metrics, (j) => (a(), o("li", {
                  key: j.id
                }, l(j.name) + "：" + l(j.remaining === null ? "未知" : he(j.remaining) + " " + j.unit), 1))), 128))
              ])) : (a(), o("p", gp, l(Q.value.nutritionGap?.reason), 1))
            ]),
            e("div", null, [
              D[35] || (D[35] = e("strong", null, "工具与校验", -1)),
              e("p", null, "已完成 " + l(Q.value.trace.filter((j) => j.tool !== "read_context").length) + " 步工具与校验 · 修复 " + l(Q.value.validation.repairCount) + " 轮", 1),
              e("ul", null, [
                (a(!0), o(B, null, K(Q.value.validation.checks, (j) => (a(), o("li", {
                  key: j.id
                }, l(j.label) + "：" + l(j.status === "pass" ? "通过" : j.status === "warn" ? "需核对" : "未通过") + " · " + l(j.detail), 1))), 128))
              ])
            ])
          ])
        ])) : w("", !0),
        e("div", hp, [
          e("div", null, [
            e("p", yp, "待确认 · " + l(Q.value.date) + " · " + l(re.find((j) => j[0] === Q.value.meal)?.[1]), 1),
            e("h3", null, l(Q.value.plan.title), 1)
          ]),
          D[37] || (D[37] = e("span", { class: "vb-pill" }, "确认后只加入草稿", -1))
        ]),
        U.value ? w("", !0) : (a(), o("p", kp, l(Q.value.plan.summary), 1)),
        V(Xs, {
          text: fe.value,
          label: "播报方案摘要"
        }, null, 8, ["text"]),
        e("p", wp, "本次使用 " + l(Q.value.contextSummary.itemCount) + " 项已记录食物；" + l(Q.value.contextSummary.targetsAvailable ? "已结合档案估算目标" : "档案不完整或不适用成人目标，本次不比较成人配额") + "。记录不保证涵盖全天。", 1),
        me.value ? (a(), o("div", {
          key: 4,
          class: $e(["vb-campus-cost", { "is-caution": me.value.status === "over_budget" }])
        }, [
          e("h4", null, l(me.value.complete ? "按录入价格估算：约 ¥" + he(me.value.total) : "价格待确认"), 1),
          me.value.budget !== null ? (a(), o("p", $p, "本餐预算 ¥" + l(me.value.budget) + " · " + l(me.value.status === "within_budget" ? "按已录入价格估算在预算内" : me.value.status === "over_budget" ? "当前份量估算超预算，请调整后再确认" : "价格不完整，暂不能判断是否符合预算"), 1)) : w("", !0),
          me.value.complete ? w("", !0) : (a(), o("p", _p, "已知价格小计约 ¥" + l(he(me.value.knownSubtotal)) + "，其余食物未计价。", 1)),
          e("small", null, l(me.value.basis) + "。" + l(me.value.availability) + "。", 1)
        ], 2)) : w("", !0),
        e("div", Cp, [
          (a(!0), o(B, null, K(Q.value.plan.items, (j, Z) => (a(), o("article", {
            key: j.foodId,
            class: "vb-agent-item"
          }, [
            e("div", Sp, [
              e("div", null, [
                V(Qn, {
                  food: b(ce)[j.foodId],
                  class: "vb-plan-photo",
                  label: !1
                }, null, 8, ["food"]),
                e("h4", null, l(b(pn)(b(ce)[j.foodId])), 1),
                e("small", null, l(b(Xn)(b(ce)[j.foodId])), 1),
                e("p", null, l(j.reason), 1)
              ]),
              e("button", {
                type: "button",
                class: "vb-text-button",
                onClick: (ae) => ee(Z)
              }, "移除", 8, Ap)
            ]),
            e("button", {
              type: "button",
              class: "vb-button vb-button-quiet",
              onClick: (ae) => {
                p.value = Z, $.value = "";
              }
            }, "换一道", 8, Ip),
            p.value === Z ? (a(), o("div", Ep, [
              oe(e("select", {
                "onUpdate:modelValue": D[14] || (D[14] = (ae) => $.value = ae),
                "aria-label": "替换食物"
              }, [
                D[38] || (D[38] = e("option", { value: "" }, "选择符合当前回避条件的食物", -1)),
                (a(!0), o(B, null, K(le.value, (ae) => (a(), o("option", {
                  key: ae.key,
                  value: ae.key
                }, l(ae.name), 9, xp))), 128))
              ], 512), [
                [Oe, $.value]
              ]),
              e("button", {
                type: "button",
                class: "vb-button vb-button-soft",
                disabled: !$.value,
                onClick: (ae) => de(Z)
              }, "确认替换", 8, Up),
              le.value.length ? w("", !0) : (a(), o("p", jp, "暂无符合条件的替换项，请修改备选食物后重新规划。"))
            ])) : w("", !0),
            e("label", Dp, [
              D[39] || (D[39] = T("可食部估算克数", -1)),
              e("input", {
                value: j.grams,
                type: "number",
                min: "0.1",
                max: "5000",
                step: "0.1",
                onInput: (ae) => M(Z, ae.target.value)
              }, null, 40, Rp),
              D[40] || (D[40] = T("克", -1))
            ]),
            e("p", Np, "本项费用：" + l(me.value?.breakdown[Z]?.cost == null ? "价格未知" : "约 ¥" + he(me.value.breakdown[Z].cost)), 1),
            e("div", Tp, [
              (a(), o(B, null, K([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (ae) => e("small", {
                key: ae.id
              }, l(ae.name) + " " + l(he(j.portion[ae.id])) + l(j.portion[ae.id] !== null ? " " + ae.unit : ""), 1)), 64))
            ]),
            e("details", Pp, [
              D[42] || (D[42] = e("summary", null, "查看这份食物的依据", -1)),
              e("p", null, "状态：" + l(b(ce)[j.foodId]?.state), 1),
              e("p", null, [
                D[41] || (D[41] = T("来源：", -1)),
                b(ce)[j.foodId]?.source ? (a(), o("a", {
                  key: 0,
                  href: b(ce)[j.foodId].source.url,
                  target: "_blank",
                  rel: "noopener"
                }, l(j.sourceName) + " · " + l(j.source), 9, Op)) : (a(), o("span", Mp, "暂无可核验成分数据"))
              ]),
              e("p", null, l(b(ce)[j.foodId]?.source?.description), 1),
              D[43] || (D[43] = e("p", null, "每100克可食部 × 当前克数 ÷ 100。克数是规划估算，营养数据不是身体检测结果。", -1)),
              j.missing.length ? (a(), o("p", zp, "缺失指标：" + l(j.missing.join("、")), 1)) : w("", !0)
            ])
          ]))), 128))
        ]),
        U.value ? Q.value.intake && !_e.value ? (a(), o("div", Fp, [
          D[44] || (D[44] = e("strong", null, "服务端重算小计", -1)),
          (a(), o(B, null, K([{ id: "energy", name: "热量", unit: "kcal" }, { id: "protein", name: "蛋白质", unit: "g" }, { id: "carbs", name: "碳水化合物", unit: "g" }, { id: "fat", name: "脂肪", unit: "g" }], (j) => e("p", {
            key: j.id
          }, l(j.name) + "：" + l(he(Q.value.intake.totals[j.id]?.value)) + " " + l(j.unit) + l(Q.value.intake.totals[j.id]?.complete ? "" : " · 数据不完整"), 1)), 64))
        ])) : w("", !0) : (a(), ve(Jn, {
          key: 5,
          entries: Ne.value,
          targets: t.nutrition || {},
          compact: "",
          details: ""
        }, null, 8, ["entries", "targets"])),
        D[49] || (D[49] = e("p", { class: "vb-data-note" }, "原始工具记录对应生成时的方案；编辑后以服务端重算为准。本餐占每日目标的比例不能证明全天达标。", -1)),
        !U.value && Q.value.plan.suggestions.length ? (a(), o("div", Lp, [
          D[45] || (D[45] = e("h4", null, "执行建议", -1)),
          e("ul", null, [
            (a(!0), o(B, null, K(Q.value.plan.suggestions, (j) => (a(), o("li", { key: j }, l(j), 1))), 128))
          ])
        ])) : w("", !0),
        !U.value && Q.value.plan.cautions.length ? (a(), o("div", Vp, [
          D[46] || (D[46] = e("h4", null, "需要核对", -1)),
          e("ul", null, [
            (a(!0), o(B, null, K(Q.value.plan.cautions, (j) => (a(), o("li", { key: j }, l(j), 1))), 128))
          ])
        ])) : w("", !0),
        e("details", Bp, [
          D[47] || (D[47] = e("summary", null, "原始工具调用与版本", -1)),
          e("ol", null, [
            (a(!0), o(B, null, K(Q.value.trace, (j, Z) => (a(), o("li", { key: Z }, [
              e("strong", null, l(j.label), 1),
              T(" · " + l(j.inputSummary) + " · " + l(j.resultSummary), 1)
            ]))), 128))
          ]),
          e("small", null, l(b(kt)(Q.value.model)) + " · " + l(Q.value.dataVersion) + " · " + l(new Date(Q.value.generatedAt).toLocaleString("zh-CN")), 1)
        ]),
        V(Os),
        e("div", qp, [
          D[48] || (D[48] = e("p", null, "仅在确认后加入“本次选择”。实际吃过后，在饮食记录中核对并保存当天记录。", -1)),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: k.value || se.value,
            onClick: _
          }, l(k.value ? "已加入草稿" : "确认并加入饮食草稿"), 9, Gp)
        ])
      ])) : w("", !0)
    ]));
  }
}, Hp = /* @__PURE__ */ Be(Jp, [["__scopeId", "data-v-d1598ef3"]]), Wp = { class: "vb-page-title" }, Kp = {
  key: 0,
  class: "vb-glass vb-plan-context"
}, Yp = { class: "vb-glass vb-record-prompt" }, Xp = /* @__PURE__ */ pt({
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
    return (s, n) => (a(), o(B, null, [
      e("div", Wp, [
        n[4] || (n[4] = e("div", null, [
          e("h1", null, "膳食方案"),
          e("p", null, "结合身体档案、饮食记录与就餐条件，安排更适合自己的下一餐。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-soft",
          onClick: n[0] || (n[0] = (r) => s.$emit("navigate", "profile"))
        }, "调整档案与饮食偏好")
      ]),
      t.nutrition ? w("", !0) : (a(), o("section", Kp, [...n[5] || (n[5] = [
        e("div", null, [
          e("h2", null, "可以先选餐，再逐步完善档案"),
          e("p", null, "身体档案缺失、未满18岁或不适用成人公式时，本次不生成成人营养配额。仍可检索食物、核对营养成分和记录饮食。")
        ], -1)
      ])])),
      V(Hp, {
        profile: t.profile || void 0,
        nutrition: t.nutrition || void 0,
        preferences: t.preferences,
        flags: t.flags,
        records: t.records,
        onConfirm: n[1] || (n[1] = (r) => s.$emit("add-plan", r))
      }, null, 8, ["profile", "nutrition", "preferences", "flags", "records"]),
      e("section", Yp, [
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
}), Qp = { class: "vb-page-title" }, Zp = { class: "vb-glass vb-profile-details" }, eb = { class: "vb-section-heading" }, tb = { class: "vb-pill" }, nb = { key: 0 }, sb = { key: 1 }, ab = { class: "vb-profile-settings" }, ob = { class: "vb-glass" }, lb = { class: "vb-section-heading" }, ib = { class: "vb-field" }, rb = ["value"], ub = { class: "vb-glass" }, db = { class: "vb-section-heading" }, cb = ["checked", "onChange"], vb = {
  __name: "ProfilePage",
  props: { profile: Object, nutrition: Object, flags: Array, preferences: String },
  emits: ["edit", "update:flags", "update:preferences"],
  setup(t, { emit: s }) {
    const n = t, r = Y(() => Ln.find((c) => c.key === n.profile.activity)), d = s, i = ["正在使用药物", "孕期或哺乳期", "有需要管理的健康状况", "正在使用营养补充剂"];
    function u(c, f, v) {
      d("update:flags", f ? [...v, c] : v.filter((m) => m !== c));
    }
    return (c, f) => (a(), o(B, null, [
      e("div", Qp, [
        f[3] || (f[3] = e("div", null, [
          e("h1", null, "个人档案"),
          e("p", null, "身体档案支持整体跳过。主页支持0—120岁年龄段参考卡片；婴幼儿、青少年和高龄采用对应分组并注明范围，资料缺失时保持未知。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: f[0] || (f[0] = (v) => c.$emit("edit"))
        }, [
          V(H, {
            name: "edit",
            size: 17
          }),
          f[2] || (f[2] = T("修改基础档案", -1))
        ])
      ]),
      e("section", Zp, [
        e("div", eb, [
          f[4] || (f[4] = e("h2", null, "基础信息", -1)),
          e("span", tb, l(b(Re) ? b(en) === "synced" ? "账号已同步" : "本机保存 · 账号同步状态见账号面板" : "游客本地保存"), 1)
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
          t.profile.age === 0 ? (a(), o("div", nb, [
            f[7] || (f[7] = e("dt", null, "月龄", -1)),
            e("dd", null, l(t.profile.ageMonths == null || t.profile.ageMonths === "" ? "未填写" : t.profile.ageMonths + " 个月"), 1)
          ])) : w("", !0),
          t.profile.physiologicalStage && t.profile.physiologicalStage !== "general" ? (a(), o("div", sb, [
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
      e("div", ab, [
        e("section", ob, [
          e("div", lb, [
            f[13] || (f[13] = e("div", null, [
              e("h2", null, "饮食偏好"),
              e("p", null, "记下喜欢、回避或需要核对的食物")
            ], -1)),
            V(H, { name: "bowl" })
          ]),
          e("label", ib, [
            f[14] || (f[14] = e("span", { class: "vb-sr-only" }, "饮食偏好备注", -1)),
            e("textarea", {
              value: t.preferences,
              rows: "5",
              maxlength: "200",
              placeholder: "如：偏爱家常菜，不喜欢香菜…",
              onInput: f[1] || (f[1] = (v) => c.$emit("update:preferences", v.target.value))
            }, null, 40, rb)
          ]),
          f[15] || (f[15] = e("p", { class: "vb-section-note" }, "用于饮食备忘和下一餐默认偏好；显式忌口请在规划中单独填写，不能自动验证过敏原。", -1))
        ]),
        e("section", ub, [
          e("div", db, [
            f[16] || (f[16] = e("div", null, [
              e("h2", null, "需要谨慎核对的情况"),
              e("p", null, "可选，用于显示相应安全提醒")
            ], -1)),
            V(H, { name: "shield" })
          ]),
          (a(), o(B, null, K(i, (v) => e("label", {
            key: v,
            class: "vb-check-row"
          }, [
            e("input", {
              type: "checkbox",
              checked: t.flags.includes(v),
              onChange: (m) => u(v, m.target.checked, t.flags)
            }, null, 40, cb),
            e("span", null, l(v), 1)
          ])), 64)),
          f[17] || (f[17] = e("p", { class: "vb-section-note" }, "勾选孕期或哺乳期后暂停通用目标，需匹配专门参考；其他标记用于提醒核对，不自动调整处方。", -1)),
          f[18] || (f[18] = e("p", { class: "vb-section-note" }, "保存饮食记录后自动生成 AI 分析；调用按会员页积分规则计费。", -1)),
          f[19] || (f[19] = e("p", { class: "vb-section-note" }, "选择照片后自动识别食物并估算重量，核对后确认加入记录。", -1))
        ])
      ])
    ], 64));
  }
}, mb = "3.2.0", pb = {
  version: mb
}, bb = `v${pb.version.replace(/\.0$/, "")}`, fb = {
  key: 0,
  class: "vb-page-title"
}, gb = { class: "vb-local-chip" }, hb = {
  key: 1,
  class: "vb-glass vb-safety-highlight"
}, yb = { class: "vb-safety-grid" }, kb = { class: "vb-icon-badge" }, wb = {
  __name: "SafetyPage",
  props: { flags: Array, embedded: Boolean },
  setup(t) {
    const s = [["leaf", "先从食物搭配开始", "营养参考值用于规划日常饮食。单日没有记录某类食物，不能推断长期摄入不足。"], ["shield", "补充剂需单独核对", "膳食 RNI / AI 不等于补充剂剂量；多种产品可能含有重复成分。用药或特殊健康情况，请咨询医生或药师。"], ["activity", "估算不是身体检测", "BMR 与 TDEE 由公式估算，会受活动、体成分与个体差异影响。主页按0—120岁年龄阶段展示公式估算或参考范围；婴幼儿需要月龄，高龄值为分组外推。儿童参考值不作为成人减重或自动配餐目标。它们不能替代个体化营养评估。"], ["lock", "账号保存与隐私", qn + Gn + " 使用 AI 功能时会发送对应任务所需的信息。清理站点数据前，请确认需要保存的本地数据。"]];
    return (n, r) => (a(), o(B, null, [
      t.embedded ? w("", !0) : (a(), o("div", fb, [
        r[1] || (r[1] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "了解边界，安心使用"),
          e("h1", null, "安全中心"),
          e("p", null, "把营养信息作为参考，把自己的实际情况放在前面。")
        ], -1)),
        e("span", gb, [
          V(H, {
            name: "lock",
            size: 15
          }),
          r[0] || (r[0] = T("本地隐私模式", -1))
        ])
      ])),
      t.flags.length ? (a(), o("section", hb, [
        V(H, {
          name: "shield",
          size: 25
        }),
        e("div", null, [
          r[2] || (r[2] = e("h2", null, "请让专业人员核对个体需求", -1)),
          e("p", null, "你已标记：" + l(t.flags.join("、")) + "。当前通用目标不覆盖这些特殊情况。", 1)
        ])
      ])) : w("", !0),
      e("div", yb, [
        (a(), o(B, null, K(s, ([d, i, u]) => e("article", {
          key: i,
          class: "vb-glass"
        }, [
          e("span", kb, [
            V(H, {
              name: d,
              size: 23
            }, null, 8, ["name"])
          ]),
          e("h2", null, l(i), 1),
          e("p", null, l(u), 1)
        ])), 64))
      ]),
      V(Os)
    ], 64));
  }
}, $b = {
  key: 0,
  class: "vb-page-title vb-submission-title"
}, _b = { class: "vb-glass vb-submission-hero" }, Cb = { class: "vb-submission-hero-copy" }, Sb = { class: "vb-icon-badge" }, Ab = {
  class: "vb-submission-stats",
  "aria-label": "食物数据审计概况"
}, Ib = {
  class: "vb-submission-path",
  "aria-label": "产品工作流"
}, Eb = { class: "vb-submission-step-top" }, xb = { class: "vb-icon-badge" }, Ub = ["onClick"], jb = { class: "vb-submission-columns" }, Db = { class: "vb-glass vb-submission-panel" }, Rb = { class: "vb-submission-boundary" }, Nb = { class: "vb-icon-badge" }, Tb = { class: "vb-icon-badge" }, Pb = { class: "vb-icon-badge" }, Ob = { class: "vb-glass vb-submission-panel" }, Mb = { class: "vb-submission-flow" }, zb = { class: "vb-inline-note" }, Fb = { class: "vb-glass vb-submission-evidence" }, Lb = { class: "vb-submission-evidence-actions" }, Vb = /* @__PURE__ */ pt({
  __name: "SubmissionGuidePage",
  props: {
    embedded: { type: Boolean }
  },
  emits: ["navigate"],
  setup(t) {
    const s = x(!1), n = {
      foodCount: Ct.length,
      sourcedCount: Ct.filter((d) => !!d.source?.id).length,
      categories: new Set(Ct.map((d) => d.category).filter(Boolean)).size
    }, r = [
      { number: "01", title: "查证食物", copy: "按名称、别名和分类检索；查看品种、生熟状态、每 100 克可食部数据和来源。", icon: "search", page: "food", action: "打开食物浏览" },
      { number: "02", title: "生成待确认方案", copy: "Agent 从同一食物库找证据，调用白名单工具读取详情、计算营养并比较目标。", icon: "sparkles", page: "mealplan", action: "打开膳食方案" },
      { number: "03", title: "用户核对并记录", copy: "用户可调整克数、餐次和食物；方案只有确认后才进入本地饮食草稿。", icon: "list", page: "diary", action: "打开饮食记录" },
      { number: "04", title: "回看每日分析", copy: "程序负责汇总营养数值；AI 对当天记录范围、搭配和调整方向作解释。", icon: "report", page: "assessment", action: "查看营养评估" }
    ];
    return (d, i) => (a(), o(B, null, [
      t.embedded ? w("", !0) : (a(), o("div", $b, [
        i[6] || (i[6] = e("div", null, [
          e("p", { class: "vb-eyebrow" }, "在线评审入口 · 维衡 AI"),
          e("h1", null, "把营养建议放回真实的一餐"),
          e("p", null, "从可核验的食物数据出发，让 AI 协助理解与规划，并把最终决定留给用户。")
        ], -1)),
        e("button", {
          class: "vb-button vb-button-primary",
          onClick: i[0] || (i[0] = (u) => d.$emit("navigate", "mealplan"))
        }, [
          V(H, {
            name: "sparkles",
            size: 17
          }),
          i[5] || (i[5] = T("体验餐食规划 ", -1))
        ])
      ])),
      e("section", _b, [
        e("div", Cb, [
          e("span", Sb, [
            V(H, {
              name: "leaf",
              size: 22
            })
          ]),
          i[7] || (i[7] = e("div", null, [
            e("h2", null, "让营养计算有依据，让饮食安排更贴近日常。"),
            e("p", null, "面向全年龄段，以饮食记录和营养摄入计算为核心。记录食物与份量，查看能量、维生素和矿物质的已知合计与参考依据，再结合预算、忌口和偏好安排下一餐。不同年龄按适用条件分析，缺失值不补0。")
          ], -1))
        ]),
        e("div", Ab, [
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
      e("section", Ib, [
        (a(), o(B, null, K(r, (u) => e("article", {
          key: u.number,
          class: "vb-glass vb-submission-step"
        }, [
          e("div", Eb, [
            e("span", null, l(u.number), 1),
            e("span", xb, [
              V(H, {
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
            V(H, {
              name: "arrow",
              size: 15
            })
          ], 8, Ub)
        ])), 64))
      ]),
      e("div", jb, [
        e("section", Db, [
          i[14] || (i[14] = e("h2", null, "哪些由程序决定，哪些由 AI 协助", -1)),
          e("div", Rb, [
            e("article", null, [
              e("span", Nb, [
                V(H, { name: "chart" })
              ]),
              i[11] || (i[11] = e("div", null, [
                e("h3", null, "程序与食物库"),
                e("p", null, "食物来源、每 100 克可食部营养值、克数换算和已知小计由目录与程序提供。未知数据保持缺失，并明确标注。")
              ], -1))
            ]),
            e("article", null, [
              e("span", Tb, [
                V(H, { name: "sparkles" })
              ]),
              i[12] || (i[12] = e("div", null, [
                e("h3", null, "AI 的工作"),
                e("p", null, "AI 用检索证据解释差异、整理餐食方案和提出可读建议。缺失值估算会单独标明为参考范围，不回写食物库。")
              ], -1))
            ]),
            e("article", null, [
              e("span", Pb, [
                V(H, { name: "check" })
              ]),
              i[13] || (i[13] = e("div", null, [
                e("h3", null, "用户确认"),
                e("p", null, "餐食方案不会自行保存。用户确认食物、克数和餐次后，才加入本地饮食草稿并由用户保存。")
              ], -1))
            ])
          ])
        ]),
        e("section", Ob, [
          i[20] || (i[20] = e("h2", null, "AI 请求与数据保存", -1)),
          e("ol", Mb, [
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
              e("span", null, l(b(qn)) + l(b(Gn)), 1)
            ])
          ]),
          e("p", zb, [
            V(H, {
              name: "info",
              size: 16
            }),
            i[19] || (i[19] = T("AI 建议用于一般饮食管理，不替代医疗诊断或个体化临床建议。", -1))
          ])
        ])
      ]),
      e("section", Fb, [
        i[23] || (i[23] = e("div", null, [
          e("h2", null, "数据依据和验证入口"),
          e("p", null, "覆盖率来自仓库内可重复执行的数据审计；接口模拟检查与真实模型调用分开记录，未执行真实调用时不会记作通过。")
        ], -1)),
        e("div", Lb, [
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[1] || (i[1] = (u) => d.$emit("navigate", "food"))
          }, [
            V(H, {
              name: "apple",
              size: 16
            }),
            i[21] || (i[21] = T("核对食物来源", -1))
          ]),
          e("button", {
            class: "vb-button vb-button-quiet",
            onClick: i[2] || (i[2] = (u) => s.value = !0)
          }, [
            V(H, {
              name: "report",
              size: 16
            }),
            i[22] || (i[22] = T("查看报告样例", -1))
          ])
        ])
      ]),
      s.value ? (a(), ve(ot, {
        key: 1,
        title: "AI 营养报告样例",
        onClose: i[4] || (i[4] = (u) => s.value = !1)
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
            onClick: i[3] || (i[3] = (u) => s.value = !1)
          }, "关闭样例")
        ]),
        _: 1
      })) : w("", !0)
    ], 64));
  }
}), Bb = [
  { id: "health-canada-life-stage", title: "Health Canada / NASEM年龄分组参考", version: "2023能量公式及公开RDA/AI表", volume: "能量、维生素和矿物质公开页面", status: "已接入年龄分组公式和部分参考值", scope: "未成年人按年龄/月龄匹配；活动类别近似对应，不作为治疗或婴儿喂养处方", locator: "按年龄段、性别及指标定位；life-stage-references.json保留原始来源链接", units: "能量kcal/天，身高cm、体重kg；营养素g、mg、μg/天", url: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables.html", kind: "人群参考量与公式" },
  { id: "schofield", title: "FAO/WHO/UNU Schofield静息能量公式", version: "Human energy requirements公开附录", volume: "按年龄和性别分组的体重公式", status: "已接入分组公式，明确高龄外推限制", scope: "儿童及高龄仅作参考展示；79岁以上沿用60岁以上组，不宣称已在百岁人群验证", locator: "FAO公开章节中的年龄分组系数", units: "kcal/天，体重kg", url: "https://www.fao.org/4/y5686e/y5686e07.htm", kind: "公式估算" },
  { id: "usda-sr28", title: "USDA National Nutrient Database, SR28", version: "2016年5月修订", volume: "ABBREV 数据文件", status: "已接入营养数据", scope: "对应美国样本，每100克可食部；并非中国食堂配方", locator: "原始NDB ID与英文描述逐条保留", units: "kcal、g、mg、μg；维A RAE、叶酸DFE", url: "https://fdc.nal.usda.gov/download-datasets/", kind: "食物营养数据" },
  { id: "china-food-6", title: "中国食物成分表", version: "标准版第6版", volume: "第一册、第二册，后续录入须确认具体册次", status: "书目已核对，正文及成分数据待授权接入", scope: "具体品种、生熟和加工状态，以实际条目为准", locator: "中国营养学会出版介绍；未录入书中页码或数值", units: "接入时保留原始单位与可食部口径", url: "https://www.cnsoc.org/learnnews/711901200.html", kind: "待接入食物数据" },
  { id: "dri-2023", title: "中国居民膳食营养素参考摄入量", version: "2023版", volume: "中国营养学会公开成人参考表", status: "已接入部分成人公开参考值，未接入整本书", scope: "本产品仅用于一般健康成年人的公开参考分组", locator: "官网表9—14、20—23；各指标以代码映射与来源说明为准", units: "按指标区分g、mg、μg及RAE、DFE", url: "https://www.cnsoc.org/drpostand/", kind: "人群参考量" },
  { id: "guidelines-2022", title: "中国居民膳食指南", version: "2022", volume: "中国营养学会公开八条膳食准则", status: "已接入公开原则摘要，未接入整本书及受限图示", scope: "具体人群需使用对应指南；本产品面向全年龄段，按适用条件匹配参考", locator: "官网公开“2022版平衡膳食八准则”", units: "原则说明；未新增未经核对的定量目标", url: "https://dg.cnsoc.org/newslist_0402_1.htm", kind: "膳食搭配原则" },
  { id: "sport-textbook", title: "运动营养学教材", version: "待确认", volume: "作者、出版社、版次和章节均待提供", status: "待明确具体书目与授权资料，未接入", scope: "暂不提供竞技训练或特殊运动的个体化营养处方", locator: "无已核实章节或页码", units: "未接入定量目标", url: null, kind: "待接入运动营养参考" },
  { id: "mifflin", title: "Mifflin–St Jeor 静息能量预测公式", version: "1990原研究；本产品采用简化表达", volume: "原始论文", status: "已接入公式", scope: "原研究对象19—78岁；18岁显示粗略估算提示，未成年人及高龄采用独立的年龄分组参考并说明限制", locator: "PubMed PMID 2305711", units: "kcal/天；输入kg、cm、岁", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/", kind: "公式估算" }
], qb = ["食物多样、合理搭配", "吃动平衡，关注健康体重", "关注蔬果、奶类、全谷和大豆", "鱼禽蛋瘦肉适量搭配", "关注盐、油、糖和饮酒", "规律进餐、足量饮水", "会烹会选，阅读食品标签", "分餐与减少浪费"], Gb = [["EAR", "平均需要量", "不能凭单日记录判断个体缺乏。"], ["RNI", "推荐摄入量", "膳食评价和计划的参考，不是补充剂剂量。"], ["AI", "适宜摄入量", "与RNI的制定依据不同，摄入低于AI不直接证明不足。"], ["UL", "可耐受最高摄入量", "是风险边界，不能作为推荐目标。"]], Jb = {
  class: "vb-glass vb-evidence-panel",
  "aria-labelledby": "reference-title"
}, Hb = { class: "vb-reference-list" }, Wb = ["href"], Kb = {
  key: 1,
  class: "vb-data-note"
}, Yb = { class: "vb-reference-terms" }, Xb = {
  __name: "ReferencePanel",
  setup(t) {
    return (s, n) => (a(), o("section", Jb, [
      n[8] || (n[8] = e("p", { class: "vb-eyebrow" }, "数据依据与适用范围", -1)),
      n[9] || (n[9] = e("h2", { id: "reference-title" }, "每一种依据，都有明确用途", -1)),
      n[10] || (n[10] = e("p", null, "食物成分数据、个人目标和膳食建议分别注明来源。列出参考书目不代表已经接入整本书。", -1)),
      e("div", Hb, [
        (a(!0), o(B, null, K(b(Bb), (r) => (a(), o("details", {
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
          }, "核对公开来源 ↗", 8, Wb)) : (a(), o("p", Kb, "等待明确书名、作者、出版社和版本后再核验。"))
        ]))), 128))
      ]),
      e("details", Yb, [
        n[4] || (n[4] = e("summary", null, "理解 EAR、RNI、AI 和 UL", -1)),
        (a(!0), o(B, null, K(b(Gb), ([r, d, i]) => (a(), o("p", { key: r }, [
          e("strong", null, l(r) + " · " + l(d), 1),
          T("：" + l(i), 1)
        ]))), 128)),
        n[5] || (n[5] = e("p", null, "这些概念用于膳食评价和计划，单日、不完整的记录不能诊断营养缺乏。每天、每周和每100克的口径应分别核对。", -1))
      ]),
      e("details", null, [
        n[6] || (n[6] = e("summary", null, "膳食指南2022公开原则摘要", -1)),
        e("ul", null, [
          (a(!0), o(B, null, K(b(qb), (r) => (a(), o("li", { key: r }, l(r), 1))), 128))
        ]),
        n[7] || (n[7] = e("p", { class: "vb-data-note" }, "文字为原则摘要，不复制官方膳食宝塔或餐盘图示；不同人群应采用对应指南。", -1))
      ])
    ]));
  }
}, Qb = {
  class: "vb-glass vb-trial-panel",
  id: "participate",
  "aria-labelledby": "vb-trial-title"
}, Zb = { class: "vb-trial-consent" }, ef = ["disabled"], tf = ["onClick"], nf = { class: "vb-trial-actions" }, sf = ["disabled"], af = ["disabled"], of = { key: 0 }, lf = {
  key: 2,
  class: "vb-feature-error",
  role: "alert"
}, rf = {
  __name: "TrialParticipationPanel",
  emits: ["navigate"],
  setup(t) {
    const s = x(!1), n = x(""), r = x(null), d = x(""), i = x(""), u = Y(() => sa(r.value)), c = Y(() => r.value && u.value.every((p) => p.done >= p.total)), f = { record: "diary", photo: "diary", plan: "mealplan" };
    function v() {
      r.value = ns(window.localStorage, ye()), d.value = r.value?.events.find((p) => p.kind === "feedback")?.feedback || "";
    }
    function m(p) {
      i.value = "";
      try {
        p(), v();
      } catch ($) {
        i.value = $.message || "暂时无法保存试用数据。";
      }
    }
    function C() {
      m(() => Id(window.localStorage, ye(), { consented: s.value, independent: n.value === "yes" ? !0 : n.value === "no" ? !1 : null }));
    }
    function h() {
      m(() => na(window.localStorage, ye(), "feedback", { feedback: d.value }));
    }
    function g() {
      m(() => {
        Ed(window.localStorage, ye()), s.value = !1, n.value = "";
      });
    }
    function y() {
      m(() => {
        const p = URL.createObjectURL(new Blob([xd(r.value)], { type: "text/csv;charset=utf-8" })), $ = document.createElement("a");
        $.href = p, $.download = "维衡AI-本人匿名试用.csv", $.click(), setTimeout(() => URL.revokeObjectURL(p), 1e3);
      });
    }
    return be(Re, v), Fe(() => {
      v(), window.addEventListener("storage", v);
    }), Us(() => window.removeEventListener("storage", v)), (p, $) => (a(), o("section", Qb, [
      $[8] || ($[8] = e("h2", { id: "vb-trial-title" }, "参与试用", -1)),
      $[9] || ($[9] = e("p", null, "面向自愿参与的成年人。任务完成时间、匿名编号和反馈保存在本浏览器。导出的 CSV 由你自行发给项目负责人，里面不包含食物明细、照片、档案或账号。反馈请勿填写姓名、联系方式或健康信息。", -1)),
      r.value ? (a(), o(B, { key: 1 }, [
        e("p", null, [
          $[6] || ($[6] = e("strong", null, "匿名编号", -1)),
          T(" " + l(r.value.id), 1)
        ]),
        e("ul", null, [
          (a(!0), o(B, null, K(u.value, (k) => (a(), o("li", {
            key: k.kind
          }, [
            e("span", null, l(k.label) + " · " + l(Math.min(k.done, k.total)) + " / " + l(k.total), 1),
            f[k.kind] && k.done < k.total ? (a(), o("button", {
              key: 0,
              class: "vb-text-button",
              onClick: (U) => p.$emit("navigate", f[k.kind])
            }, "前往操作", 8, tf)) : w("", !0)
          ]))), 128))
        ]),
        e("label", null, [
          $[7] || ($[7] = T("实际体验反馈", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": $[2] || ($[2] = (k) => d.value = k),
            rows: "3",
            maxlength: "300",
            placeholder: "哪一步顺利，哪一步让你停下来？"
          }, null, 512), [
            [ge, d.value]
          ])
        ]),
        e("div", nf, [
          e("button", {
            class: "vb-button vb-button-quiet",
            disabled: !d.value.trim(),
            onClick: h
          }, "保存反馈", 8, sf),
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: !c.value,
            onClick: y
          }, "导出本人试用 CSV", 8, af),
          e("button", {
            class: "vb-text-button",
            onClick: g
          }, "退出并清除本机试用记录")
        ]),
        c.value ? w("", !0) : (a(), o("p", of, "完成全部任务后可导出。"))
      ], 64)) : (a(), o(B, { key: 0 }, [
        e("label", Zb, [
          oe(e("input", {
            "onUpdate:modelValue": $[0] || ($[0] = (k) => s.value = k),
            type: "checkbox"
          }, null, 512), [
            [gt, s.value]
          ]),
          $[3] || ($[3] = T("我已了解用途，自愿参加并同意脱敏汇总。", -1))
        ]),
        e("label", null, [
          $[5] || ($[5] = T("本次任务是否由你独立完成？", -1)),
          oe(e("select", {
            "onUpdate:modelValue": $[1] || ($[1] = (k) => n.value = k)
          }, [...$[4] || ($[4] = [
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
          disabled: !s.value || !n.value,
          onClick: C
        }, "开始试用并生成匿名编号", 8, ef)
      ], 64)),
      i.value ? (a(), o("p", lf, l(i.value), 1)) : w("", !0)
    ]));
  }
}, uf = /* @__PURE__ */ Be(rf, [["__scopeId", "data-v-068d40f8"]]), df = { class: "vb-page-title" }, cf = { class: "vb-about-version" }, vf = { class: "vb-local-chip" }, mf = { "aria-labelledby": "about-project-heading" }, pf = {
  class: "vb-about-safety",
  "aria-labelledby": "about-safety-heading"
}, bf = {
  class: "vb-glass vb-reset-section",
  "aria-labelledby": "about-reset-heading"
}, ff = {
  key: 0,
  role: "alert"
}, gf = {
  key: 0,
  class: "vb-field-error",
  role: "alert"
}, hf = { class: "vb-reset-actions" }, yf = ["disabled"], kf = ["disabled"], wf = /* @__PURE__ */ pt({
  __name: "AboutPage",
  props: {
    flags: {}
  },
  emits: ["navigate"],
  setup(t) {
    const s = x(!1), n = x(!1), r = x("");
    function d() {
      try {
        const u = JSON.parse(ze.getItem("weiheng.local.v2") || "{}"), c = { format: "weiheng-profile-food-records-v1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), profile: u.profile || null, records: (Array.isArray(u.records) ? u.records : []).map((m) => ({ date: m.date, entries: m.entries })), scope: "仅当前使用空间的档案及食物记录；不含备注、照片、附件和聊天" }, f = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" })), v = document.createElement("a");
        v.href = f, v.download = "维衡-当前档案与食物记录.json", v.click(), setTimeout(() => URL.revokeObjectURL(f), 1e3);
      } catch {
        r.value = "导出失败，请检查当前浏览器存储权限。";
      }
    }
    async function i() {
      if (!n.value) {
        n.value = !0, r.value = "";
        try {
          await Oa(), window.location.reload();
        } catch {
          r.value = "清理未完成，部分数据可能已清除。请检查浏览器存储权限，关闭其他旧页面后重试。", n.value = !1;
        }
      }
    }
    return (u, c) => (a(), o(B, null, [
      e("div", df, [
        e("div", null, [
          e("h1", null, [
            c[5] || (c[5] = T("关于维衡 AI ", -1)),
            e("span", cf, l(b(bb)), 1)
          ]),
          c[6] || (c[6] = e("p", null, "维衡 AI：面向全年龄段的饮食记录与营养分析工具，帮助用户计算能量、宏量营养素、维生素和矿物质摄入，了解饮食结构，并安排下一餐。", -1))
        ]),
        e("span", vf, [
          c[7] || (c[7] = e("span", { class: "vb-status-dot" }, null, -1)),
          T(l(b(Re) ? "账号保存 · AI 按需联网" : "游客本地保存 · AI 按需联网"), 1)
        ])
      ]),
      e("section", mf, [
        c[8] || (c[8] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-project-heading" }, "从食物证据到日常建议")
          ])
        ], -1)),
        V(Vb, {
          embedded: "",
          onNavigate: c[0] || (c[0] = (f) => u.$emit("navigate", f))
        })
      ]),
      V(Xb),
      V(uf, {
        onNavigate: c[1] || (c[1] = (f) => u.$emit("navigate", f))
      }),
      e("section", pf, [
        c[9] || (c[9] = e("div", { class: "vb-submission-section-heading vb-about-section-heading" }, [
          e("div", null, [
            e("h2", { id: "about-safety-heading" }, "使用边界与隐私")
          ])
        ], -1)),
        V(wb, {
          flags: t.flags,
          embedded: ""
        }, null, 8, ["flags"]),
        c[10] || (c[10] = e("p", { class: "vb-section-note" }, "系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。", -1))
      ]),
      e("section", bf, [
        e("div", null, [
          c[11] || (c[11] = e("h2", { id: "about-reset-heading" }, "导出、清除缓存与数据", -1)),
          e("p", null, "导出当前空间的档案与食物记录，不包含备注、照片、附件和聊天。" + l(b(Re) ? b(Gn) : b(qn)), 1),
          e("button", {
            class: "vb-text-button",
            onClick: d
          }, "导出档案与食物记录（JSON）"),
          c[12] || (c[12] = e("p", { class: "vb-section-note" }, "重置会删除当前使用空间的档案、记录、草稿、聊天、照片、报告及设置。已登录时同时清除当前账号服务端数据；共用同一游客空间的使用者都会受影响，其他账号空间不清除。", -1)),
          r.value ? (a(), o("p", ff, l(r.value), 1)) : w("", !0)
        ]),
        e("button", {
          class: "vb-button vb-button-quiet vb-reset-button",
          onClick: c[2] || (c[2] = (f) => s.value = !0)
        }, "清空数据并重置")
      ]),
      s.value ? (a(), ve(ot, {
        key: 0,
        title: b(Re) ? "确认清空当前账号数据？" : "确认清空当前游客数据？",
        onClose: c[4] || (c[4] = (f) => !n.value && (s.value = !1))
      }, {
        default: st(() => [
          e("p", null, "身体档案、饮食记录、草稿、聊天、照片与附件、AI 报告及偏好设置都会被删除，无法撤销。" + l(b(Re) ? "同时会删除此账号保存在本地网站服务端的档案、饮食记录、草稿、膳食方案、文字对话与照片。" : "") + "重置后需要重新建立档案。", 1),
          c[13] || (c[13] = e("p", null, "仅清理当前浏览器当前使用空间；共用同一访客空间的使用者都会受影响。其他账号空间不清除，同一空间的其他页面也会刷新。", -1)),
          r.value ? (a(), o("p", gf, l(r.value), 1)) : w("", !0),
          e("div", hf, [
            e("button", {
              class: "vb-button vb-button-quiet",
              disabled: n.value,
              onClick: c[3] || (c[3] = (f) => s.value = !1)
            }, "取消", 8, yf),
            e("button", {
              class: "vb-button vb-button-primary",
              disabled: n.value,
              onClick: i
            }, l(n.value ? "正在清理…" : "确认清空并重置"), 9, kf)
          ])
        ]),
        _: 1
      }, 8, ["title"])) : w("", !0)
    ], 64));
  }
}), $f = /* @__PURE__ */ Be(wf, [["__scopeId", "data-v-f289e376"]]), _f = {
  key: 0,
  class: "vb-glass vb-wechat-recharge",
  "aria-labelledby": "wechat-recharge-title"
}, Cf = {
  key: 0,
  class: "vb-demo-banner",
  role: "status"
}, Sf = { id: "wechat-recharge-title" }, Af = { key: 1 }, If = { key: 2 }, Ef = ["disabled"], xf = ["value"], Uf = ["disabled"], jf = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Df = {
  key: 4,
  "aria-live": "polite"
}, Rf = {
  key: 0,
  class: "vb-demo-banner"
}, Nf = { key: 1 }, Tf = { key: 2 }, Pf = ["disabled"], Of = ["disabled"], Mf = ["src"], zf = ["disabled"], Qt = "演示支付·本地模拟·不真实扣款", Ff = {
  __name: "WechatCreditRecharge",
  props: { guest: Boolean },
  emits: ["credited", "availability", "mode"],
  setup(t, { emit: s }) {
    const n = s, r = x(!1), d = x([]), i = x(""), u = x(null), c = x(!1), f = x(!1), v = x("");
    let m = 0, C = !0;
    async function h(O = "", P) {
      const z = await fetch("/api/membership/recharge" + O, { cache: "no-store", ...P ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(P) } : {} }), J = await z.json();
      if (!z.ok) throw Error(J.error || "微信扫码服务暂不可用。");
      return J;
    }
    const g = (O) => new Date(O).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), y = () => ["creating", "pending"].includes(u.value?.status);
    function p() {
      clearTimeout(m), !r.value && C && y() && (m = setTimeout($, 2500));
    }
    async function $() {
      if (!u.value?.id || f.value || c.value) return;
      const O = u.value.id;
      f.value = !0;
      try {
        const P = await h("/" + O);
        if (!C || u.value?.id !== O) return;
        v.value = "", u.value = { ...u.value, ...P }, P.status === "paid" && n("credited");
      } catch {
        C && u.value?.id === O && (v.value = "暂时无法确认到账状态，请重试查询。");
      } finally {
        f.value = !1, p();
      }
    }
    async function k() {
      if (!(c.value || !i.value)) {
        c.value = !0, v.value = "", clearTimeout(m);
        try {
          u.value = await h("", { packageId: i.value }), u.value.status === "paid" && n("credited"), p();
        } catch (O) {
          v.value = O.message;
        } finally {
          c.value = !1;
        }
      }
    }
    async function U() {
      if (!(c.value || !u.value?.id)) {
        c.value = !0, v.value = "";
        try {
          u.value = { ...u.value, ...await h("/" + u.value.id + "/simulate", {}) }, n("credited");
        } catch (O) {
          v.value = O.message;
        } finally {
          c.value = !1;
        }
      }
    }
    return Fe(async () => {
      try {
        const O = await h();
        if (!C) return;
        d.value = O.packages, r.value = O.demo === !0, n("mode", r.value ? "demo" : "production"), n("availability", !!O.available);
      } catch {
      }
    }), Te(() => {
      C = !1, clearTimeout(m);
    }), (O, P) => !t.guest && d.value.length ? (a(), o("section", _f, [
      r.value ? (a(), o("p", Cf, l(Qt))) : w("", !0),
      e("h2", Sf, l(r.value ? "演示开通会员" : "微信扫码开通会员"), 1),
      r.value ? (a(), o("p", Af, l(Qt) + "。下单后可点击本地模拟确认，验证回调、到账和升档。")) : (a(), o("p", If, "微信确认支付后，系统会自动开通会员。已有付费会员时，新购买时段从现有时段结束后开始。")),
      e("form", {
        onSubmit: vt(k, ["prevent"])
      }, [
        e("label", null, [
          P[2] || (P[2] = T("选择会员档位 ", -1)),
          oe(e("select", {
            "onUpdate:modelValue": P[0] || (P[0] = (z) => i.value = z),
            required: "",
            disabled: c.value
          }, [
            P[1] || (P[1] = e("option", {
              value: "",
              disabled: ""
            }, "请选择", -1)),
            (a(!0), o(B, null, K(d.value, (z) => (a(), o("option", {
              key: z.id,
              value: z.id
            }, l(z.label) + " · " + l(b(nn)(z.fen)), 9, xf))), 128))
          ], 8, Ef), [
            [Oe, i.value]
          ])
        ]),
        e("button", {
          class: "vb-button vb-button-primary",
          disabled: c.value || !i.value
        }, l(r.value ? "创建演示订单" : "生成微信付款码"), 9, Uf)
      ], 32),
      v.value ? (a(), o("p", jf, l(v.value), 1)) : w("", !0),
      u.value ? (a(), o("div", Df, [
        r.value ? (a(), o("p", Rf, l(Qt) + " · " + l(u.value.status === "paid" ? "演示已完成" : "演示订单"), 1)) : w("", !0),
        u.value.status === "paid" && u.value.startsAt ? (a(), o("p", Nf, l(r.value ? "演示回调已验证，会员时段为" : "已支付，会员时段为") + " " + l(g(u.value.startsAt)) + " 至 " + l(g(u.value.endsAt)) + "（北京时间）。", 1)) : u.value.status === "closed" ? (a(), o("p", Tf, "该付款单已关闭，可以重新生成。")) : u.value.status === "expired" ? (a(), o(B, { key: 3 }, [
          P[3] || (P[3] = e("p", null, "付款码已过期。如果刚付过款，请先查询支付状态。", -1)),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || f.value,
            onClick: $
          }, "查询支付状态", 8, Pf)
        ], 64)) : y() && r.value ? (a(), o(B, { key: 4 }, [
          e("p", null, l(Qt) + " · 展示金额 " + l(b(nn)(u.value.fen)) + "。", 1),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: c.value,
            onClick: U
          }, "本地模拟确认 · 不真实扣款", 8, Of)
        ], 64)) : y() ? (a(), o(B, { key: 5 }, [
          e("p", null, "请用微信扫一扫，确认金额 " + l(b(nn)(u.value.fen)) + "。支付确认后会显示会员有效期。", 1),
          u.value.qr ? (a(), o("img", {
            key: 0,
            src: u.value.qr,
            width: "240",
            height: "240",
            alt: "微信官方扫码付款码"
          }, null, 8, Mf)) : w("", !0),
          e("button", {
            type: "button",
            class: "vb-text-button",
            disabled: c.value || f.value,
            onClick: $
          }, "刷新支付状态", 8, zf)
        ], 64)) : w("", !0)
      ])) : w("", !0)
    ])) : w("", !0);
  }
}, Lf = /* @__PURE__ */ Be(Ff, [["__scopeId", "data-v-bee6df36"]]), Vf = { class: "vb-membership-page" }, Bf = { class: "vb-section-heading" }, qf = {
  key: 0,
  class: "vb-eyebrow"
}, Gf = ["disabled"], Jf = {
  key: 0,
  class: "vb-feature-error",
  role: "alert"
}, Hf = {
  key: 1,
  role: "status"
}, Wf = {
  key: 2,
  class: "vb-glass vb-membership-current",
  "aria-label": "当前积分"
}, Kf = { class: "vb-credit-balance" }, Yf = { key: 0 }, Xf = { key: 0 }, Qf = ["disabled"], Zf = { key: 1 }, eg = { key: 0 }, tg = { key: 1 }, ng = {
  key: 3,
  class: "vb-data-note"
}, sg = {
  key: 4,
  class: "vb-data-note"
}, ag = {
  key: 5,
  class: "vb-data-note"
}, og = ["disabled"], lg = { class: "vb-data-note" }, ig = {
  class: "vb-membership-grid",
  role: "radiogroup",
  "aria-label": "选择会员档位"
}, rg = ["id", "value", "checked", "onChange"], ug = ["for"], dg = { key: 0 }, cg = { key: 1 }, vg = { key: 0 }, mg = {
  key: 3,
  class: "vb-pill"
}, pg = ["disabled", "onClick"], bg = {
  key: 6,
  class: "vb-data-note"
}, fg = {
  key: 7,
  class: "vb-data-note"
}, gg = {
  key: 9,
  class: "vb-glass vb-credit-spending",
  "aria-label": "累计积分消耗"
}, hg = {
  key: 10,
  class: "vb-glass vb-credit-history",
  "aria-labelledby": "credit-history-title"
}, yg = { class: "vb-data-note" }, kg = {
  key: 0,
  class: "vb-credit-table"
}, wg = { key: 1 }, $g = {
  __name: "MembershipPage",
  setup(t) {
    const s = x(null), n = x(!1), r = x(""), d = x(""), i = x(!1), u = x("production"), c = x(""), f = Y(() => c.value || s.value?.tier || "basic"), v = Y(() => Ue.value?.balance), m = (k) => new Date(k).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }), C = (k) => Number(k).toLocaleString("zh-CN");
    async function h(k) {
      n.value = !0, r.value = "", d.value = "";
      try {
        s.value = await k();
      } catch (U) {
        r.value = U.message || "积分信息暂不可用。";
      } finally {
        n.value = !1;
      }
    }
    const g = () => h(() => Wn(!0));
    function y() {
      return h(async () => {
        const k = await Cn("/claim");
        return d.value = k.ok ? "今日积分已到账。" : k.reason === "already" ? "今日积分已领取。" : "当前档位按月发放积分。", k;
      });
    }
    function p() {
      return h(async () => {
        const k = await Cn("/judge-demo");
        return d.value = k.ok ? "评委演示积分已到账。" : "本月评委演示积分已领取。", k;
      });
    }
    const $ = (k) => h(() => Cn("/demo-tier", { tier: k }));
    return Fe(g), (k, U) => (a(), o("section", Vf, [
      e("header", Bf, [
        e("div", null, [
          i.value ? w("", !0) : (a(), o("p", qf, "微信支付暂未开放")),
          U[2] || (U[2] = e("h1", null, "会员与积分", -1)),
          U[3] || (U[3] = e("p", null, "记录、查看、编辑和食物浏览永久免费。已到账积分可累计。", -1))
        ]),
        e("button", {
          class: "vb-button vb-button-soft",
          disabled: n.value,
          onClick: g
        }, "刷新积分", 8, Gf)
      ]),
      r.value ? (a(), o("p", Jf, l(r.value), 1)) : w("", !0),
      d.value ? (a(), o("p", Hf, l(d.value), 1)) : w("", !0),
      s.value ? (a(), o("section", Wf, [
        e("div", null, [
          e("p", null, l(s.value.label) + " · 当前积分", 1),
          e("strong", Kf, l(C(v.value ?? s.value.balance)), 1),
          U[4] || (U[4] = e("span", null, " 分", -1)),
          s.value.guest ? (a(), o("p", Yf, "游客积分绑定当前浏览器，登录账号可以长期保留账号积分。")) : w("", !0)
        ]),
        s.value.dailyClaim ? (a(), o("div", Xf, [
          e("button", {
            class: "vb-button vb-button-primary",
            disabled: n.value || !s.value.todayClaimable,
            onClick: y
          }, l(s.value.todayClaimable ? "领取今日积分" : "明日可领"), 9, Qf),
          e("p", null, "每天可领 " + l(s.value.dailyClaim) + " 分，按北京时间计算。当天未领不补发。", 1)
        ])) : (a(), o("div", Zf, [
          e("p", null, "每月自动发放 " + l(C(s.value.monthlyGrant)) + " 分", 1),
          !s.value.membershipEndsAt || s.value.nextGrantAt < s.value.membershipEndsAt ? (a(), o("small", eg, "下次发放 " + l(m(s.value.nextGrantAt)) + "（北京时间）", 1)) : w("", !0),
          s.value.membershipEndsAt ? (a(), o("p", tg, "当前会员有效至 " + l(m(s.value.membershipEndsAt)) + "（北京时间）", 1)) : w("", !0)
        ]))
      ])) : w("", !0),
      s.value ? (a(), o("p", ng, "调用失败自动退回积分；已到账积分可累计。标准版与高级版按北京时间自然月，在首次访问或 AI 请求时发放；每月每档一次，会员到期后暂停发放。")) : w("", !0),
      s.value?.tier === "basic" ? (a(), o("div", sg, [
        e("p", null, [
          T("每日可领 " + l(s.value.dailyClaim) + " 分，可用于 " + l(Math.floor(s.value.dailyClaim / b(ut).chat)) + " 次文字问答 或 " + l(Math.floor(s.value.dailyClaim / b(ut).photo)) + " 次照片识别", 1),
          s.value.dailyClaim >= b(ut).plan ? (a(), o(B, { key: 0 }, [
            T(" 或 " + l(Math.floor(s.value.dailyClaim / b(ut).plan)) + " 次膳食方案", 1)
          ], 64)) : (a(), o(B, { key: 1 }, [
            T("；膳食方案需累计积分或升级")
          ], 64)),
          T("。" + l(s.value.todayClaimable ? "今日可领取。" : "今日已领取。"), 1)
        ]),
        e("p", null, [
          U[5] || (U[5] = T("当前余额可负担 ", -1)),
          (a(!0), o(B, null, K(b(ut), (O, P) => (a(), o("span", {
            key: P,
            class: "vb-credit-price"
          }, l(Math.floor((v.value ?? s.value.balance) / O)) + " 次" + l(b(Nt)[P]), 1))), 128)),
          U[6] || (U[6] = T("，以上次数共享同一余额。", -1))
        ])
      ])) : w("", !0),
      s.value?.judgeDemo ? (a(), o("p", ag, [
        e("span", null, "评委演示积分 · 每月可领 " + l(C(s.value.judgeDemo.amount)) + " 分，按北京时间计算，免费领取。", 1),
        U[7] || (U[7] = T()),
        e("button", {
          type: "button",
          class: "vb-button vb-button-soft",
          disabled: n.value || !s.value.judgeDemo.claimable,
          onClick: p
        }, l(s.value.judgeDemo.claimable ? "领取评委演示积分" : "本月已领"), 9, og)
      ])) : w("", !0),
      e("p", lg, [
        (a(!0), o(B, null, K(b(ut), (O, P) => (a(), o("span", {
          key: P,
          class: "vb-credit-price"
        }, l(b(Nt)[P]) + " " + l(O) + " 分/次", 1))), 128))
      ]),
      e("div", ig, [
        (a(!0), o(B, null, K(b(Vs), (O, P) => (a(), o("article", {
          key: P,
          class: $e(["vb-glass vb-tier-card", { "is-selected": f.value === P }])
        }, [
          e("input", {
            id: "membership-tier-" + P,
            class: "vb-tier-radio",
            type: "radio",
            name: "membership-tier",
            value: P,
            checked: f.value === P,
            onChange: (z) => c.value = P
          }, null, 40, rg),
          e("h2", null, [
            e("label", {
              for: "membership-tier-" + P
            }, l(O.label), 9, ug)
          ]),
          O.dailyClaim ? (a(), o("p", dg, [
            U[8] || (U[8] = e("strong", null, "免费", -1)),
            T(" · 普通用户每日领取 " + l(O.dailyClaim) + " 分", 1)
          ])) : w("", !0),
          O.dailyClaim ? (a(), o("p", cg, "游客每日可免费领取 " + l(b(Ha)) + " 分。", 1)) : (a(), o(B, { key: 2 }, [
            (a(!0), o(B, null, K(b(Ka).filter((z) => z.tier === P), (z) => (a(), o("p", {
              key: z.id
            }, [
              e("strong", null, l(b(nn)(z.fen)), 1),
              T(" / " + l(z.period === "year" ? "年" : "月") + " ", 1),
              z.period === "year" ? (a(), o("span", vg, " · 年付 " + l(b(Bs) / 10) + " 折", 1)) : w("", !0)
            ]))), 128)),
            e("p", null, "每月 " + l(C(O.monthlyGrant)) + " 积分", 1),
            e("ul", null, [
              (a(!0), o(B, null, K(b(ut), (z, J) => (a(), o("li", { key: J }, "约 " + l(C(Math.floor(O.monthlyGrant / z))) + " 次" + l(b(Nt)[J]), 1))), 128))
            ])
          ], 64)),
          s.value?.tier === P ? (a(), o("span", mg, "当前档位")) : s.value?.role === "judge" ? (a(), o("button", {
            key: 4,
            class: "vb-button vb-button-soft",
            disabled: n.value,
            onClick: (z) => {
              c.value = P, $(P);
            }
          }, "切换演示档位", 8, pg)) : w("", !0)
        ], 2))), 128))
      ]),
      U[13] || (U[13] = e("p", { class: "vb-data-note" }, "约当次数按单价换算，实际以消耗为准。", -1)),
      s.value?.guestPhotos ? (a(), o("p", bg, "游客累计可免费识别 " + l(s.value.guestPhotos.limit) + " 次照片，当前剩余 " + l(s.value.guestPhotos.remaining) + " 次。每次包含食物、重量与缺失营养补估，不重复扣费；失败不占次数。免费次数绑定当前浏览器的游客身份，不按天重置。", 1)) : w("", !0),
      i.value && s.value?.guest ? (a(), o("p", fg, l(u.value === "demo" ? "演示支付·本地模拟·不真实扣款。登录后可体验。" : "登录后可扫码开通会员。"), 1)) : w("", !0),
      s.value ? (a(), ve(Lf, {
        key: 8,
        guest: s.value.guest,
        onAvailability: U[0] || (U[0] = (O) => i.value = O),
        onMode: U[1] || (U[1] = (O) => u.value = O),
        onCredited: g
      }, null, 8, ["guest"])) : w("", !0),
      s.value ? (a(), o("section", gg, [
        U[9] || (U[9] = e("h2", null, "累计已消耗积分", -1)),
        U[10] || (U[10] = e("p", { class: "vb-data-note" }, "按全部流水汇总，扣除调用失败退回。", -1)),
        e("div", null, [
          (a(), o(B, null, K(["chat", "photo", "plan"], (O) => e("p", { key: O }, [
            T(l(b(Nt)[O]), 1),
            e("strong", null, l(C(s.value.spending?.[O] ?? 0)) + " 分", 1)
          ])), 64))
        ])
      ])) : w("", !0),
      s.value ? (a(), o("section", hg, [
        U[12] || (U[12] = e("h2", { id: "credit-history-title" }, "积分流水", -1)),
        e("p", yg, "最近 " + l(s.value.ledger.length) + " 条 · 北京时间", 1),
        s.value.ledger.length ? (a(), o("div", kg, [
          e("table", null, [
            U[11] || (U[11] = e("thead", null, [
              e("tr", null, [
                e("th", null, "时间"),
                e("th", null, "事由"),
                e("th", null, "变动"),
                e("th", null, "余额")
              ])
            ], -1)),
            e("tbody", null, [
              (a(!0), o(B, null, K(s.value.ledger, (O) => (a(), o("tr", {
                key: O.id
              }, [
                e("td", null, l(m(O.at)), 1),
                e("td", null, l(b(Ya)[O.reason] || O.reason), 1),
                e("td", {
                  class: $e({ "vb-credit-plus": O.delta > 0 })
                }, l(O.delta > 0 ? "+" : "") + l(C(O.delta)), 3),
                e("td", null, l(C(O.balanceAfter)), 1)
              ]))), 128))
            ])
          ])
        ])) : (a(), o("p", wg, "暂无积分流水。"))
      ])) : w("", !0)
    ]));
  }
}, _g = /* @__PURE__ */ Be($g, [["__scopeId", "data-v-6b6b9c16"]]), Cs = "(?:\\d+(?:\\.\\d+)?|[零〇一二两三四五六七八九十百千点半]+|one|two|three|four|five|six|seven|eight|nine|ten|half)", Ss = "(?:公斤|千克|kg\\b|grams?\\b|克|g\\b|斤|两|毫升|ml\\b|碗|杯|个|只|根|片|份|块)", As = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5 }, Ot = { 克: 1, g: 1, gram: 1, grams: 1, 公斤: 1e3, 千克: 1e3, kg: 1e3, 斤: 500, 两: 50 };
function oa(t) {
  if (/^[\d.]+$/.test(t)) return Number(t);
  if (As[t.toLowerCase()]) return As[t.toLowerCase()];
  if (t === "半") return 0.5;
  const s = { 零: 0, "〇": 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  if (/^[零〇一二两三四五六七八九]+$/.test(t)) return Number([...t].map((d) => s[d]).join(""));
  if (/[百千][一二两三四五六七八九]$/.test(t)) return NaN;
  if (t.includes("点")) {
    const [d, i] = t.split("点");
    return oa(d) + +("0." + [...i].map((u) => s[u]).join(""));
  }
  let n = 0, r = 0;
  for (const d of t)
    if (d in s) r = s[d];
    else if ({ 十: 10, 百: 100, 千: 1e3 }[d])
      n += (r || 1) * { 十: 10, 百: 100, 千: 1e3 }[d], r = 0;
    else return NaN;
  return n + r;
}
function Cg(t) {
  return t.replace(/^(?:帮我记录|记录一下|记录|我|今天|昨天|早上|中午|晚上|早餐|早饭|午餐|午饭|晚餐|晚饭|加餐|吃了|吃过|吃|喝了|喝|还有|再加|加了|了|和|的|是|I\s+ate|I\s+had|of)\s*/gi, "").trim().replace(/[。.!！?？]+$/, "").trim();
}
const Is = "hello|hi|hey|你好|您好|哈喽|哈啰|哈罗|嗨|嘿|大家好|早上好|晚上好|谢谢|thank\\s+you|thanks", Sg = new RegExp("^(?:(?:" + Is + ")(?=$|[\\s,，、。.!！:：;；]|" + Is + "|我|今天|记录|帮我|吃|喝)[\\s,，、。.!！:：;；]*)+", "i");
function Ag(t) {
  const s = t.replace(Sg, "");
  return s !== t && (!s || /^(?:我|今天|昨天|早上|中午|晚上|早餐|午餐|晚餐|记录|帮我|吃|喝|I\s+(?:ate|had|drank)\b)/i.test(s)) ? s : t;
}
const Zt = (t) => {
  let s;
  t = t.trim();
  do
    s = t, t = Cg(Ag(t));
  while (s !== t);
  return t.replace(/(?:吃了|吃过|喝了|喝过)$/, "").replace(/\s*(?:谢谢|麻烦了|就这些|就是这些|thanks|thank you)[。.!！]*$/i, "").trim();
};
function Es(t, s, n) {
  if (n in Ot) return { grams: s * Ot[n], estimated: !1, basis: `录音重量：${s}${n}` };
  if (/毫升|ml/.test(n)) return { grams: null, estimated: !0, basis: `录音为 ${s}${n}，请核对并填写重量；不把体积直接当作克数。` };
  let r = null;
  return /^(?:(?:白|熟|蒸|煮熟的?)?米饭|(?:cooked )?rice)$/i.test(t) && n === "碗" ? r = 150 : /^(?:(?:烤|卤|炸|煮)?鸡(?:大|小)?腿|chicken\s+(?:legs?|drumsticks?)|drumsticks?)$/i.test(t) && /个|只/.test(n) ? r = 100 : /^(?:鸡蛋|水煮蛋|水煮鸡蛋|煮鸡蛋|煎鸡蛋|eggs?)$/i.test(t) && /个|只/.test(n) ? r = 50 : /^(?:香蕉|bananas?)$/i.test(t) && /根|个/.test(n) ? r = 100 : /^(?:牛奶|milk)$/i.test(t) && n === "杯" && (r = 200), { grams: r === null ? null : Math.round(s * r * 10) / 10, estimated: !0, basis: r === null ? `录音份量：${s}${n}，请补充可食部克数。` : `份量估算：${s}${n} × ${r} 克可食部；大小、生熟和骨皮需核对。` };
}
function Ig(t) {
  const s = String(t || "").trim().slice(0, 1200), n = [], r = [], d = /早餐|早饭|早上/.test(s) ? "breakfast" : /午饭|午餐|中午/.test(s) ? "lunch" : /晚饭|晚餐|晚上/.test(s) ? "dinner" : "unspecified";
  if (/[?？]|多少|怎么|如何|够不够|(?:不要|别|不)记录|删除|修改|改成|明天|计划|安排|准备|\b(?:what|how|tomorrow)\b/i.test(s)) return { items: [], meal: d, warning: "" };
  /昨天|前天/.test(s) && r.push("原文提到过去日期，请核对卡片日期。");
  const i = s.replace(new RegExp("(" + Cs + ")\\s+(?=(?:eggs?|bananas?|chicken\\s+(?:legs?|drumsticks?))\\b)", "gi"), "$1个");
  let u = !1;
  for (let c of i.split(/[,，、;；\n]|还有|以及|和|然后|\s+and\s+/i)) {
    const f = /记录|吃|喝|\bI\s+(?:ate|had|drank)\b/i.test(c);
    if (/(?:没|没有|未|还没|不)(?:吃|喝)|不要|别吃|别喝/i.test(c)) {
      r.push("未加入否定或未食用的描述。");
      continue;
    }
    if (new RegExp("(?:[-−]\\s*\\d+(?:\\.\\d+)?|负[零一二两三四五六七八九十百千点\\d]+)\\s*" + Ss, "i").test(c)) {
      r.push("未采用负数份量，请核对原文。");
      continue;
    }
    const v = c.match(/吃了|吃过|喝了|喝过|I\s+ate|I\s+had|I\s+drank/i);
    if (v) {
      const p = Zt(c.slice(0, v.index));
      c = (p && !/跑|步|运动|训练|饭后|之后|以后|刚才|刚刚/.test(p) ? p : "") + c.slice(v.index + v[0].length);
    }
    if (/跑|步行|走路|训练|运动/.test(c) && /公里|千米|分钟|小时/.test(c)) continue;
    const m = [...c.matchAll(new RegExp("(" + Cs + ")\\s*(" + Ss + ")(半)?", "gi"))].filter((p) => !p.index || !/[a-z0-9]/i.test(c[p.index - 1]));
    if (!m.length) {
      const p = Zt(c);
      p && (f || u) && p.length < 60 && (n.push({ name: p, foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), u = !0);
      continue;
    }
    const C = n.length;
    let h = !1, g = null, y = !1;
    m.forEach((p, $) => {
      const k = Zt(c.slice($ ? m[$ - 1].index + m[$ - 1][0].length : 0, p.index)), U = Zt(c.slice(p.index + p[0].length, m[$ + 1]?.index ?? c.length)), O = ($ === 0 || h) && !!k, P = O ? k : U, z = p[2].toLowerCase(), J = oa(p[1].toLowerCase()) + (p[3] ? 0.5 : 0);
      if (g && !U && Number.isFinite(J) && (y && z in Ot && (!k || k === g.name) || g.grams === null && k.endsWith(g.name))) {
        Object.assign(g, Es(g.name, J, z)), y = !(z in Ot);
        return;
      }
      if (h = O, !P || P.length > 80 || /[?？]/.test(P) || Number.isFinite(J) && J <= 0) return;
      const q = P.match(/^(米饭|白米饭)(清炒西兰花|西兰花|红烧排骨|鸡腿|鸡蛋)$/);
      n.push({ name: q ? q[1] : P, foodId: "", ...Number.isFinite(J) ? Es(q ? q[1] : P, J, z) : { grams: null, estimated: !0, basis: `数量“${p[1]}”含义不明确，请核对克数。` } }), q && n.push({ name: q[2], foodId: "", grams: null, estimated: !0, basis: "录音没有明确重量，请补充可食部克数。" }), g = n.at(-1), y = !(z in Ot);
    }), n.length > C && (u = !0);
  }
  return n.length > 12 && r.push("最多展示 12 项，请分次确认剩余食物。"), { items: n.slice(0, 12), meal: d, warning: [...new Set(r)].join(" ") };
}
const Eg = /* @__PURE__ */ new Map([["rice", "米饭"], ["eggs", "鸡蛋"], ["egg", "鸡蛋"], ["milk", "牛奶"], ["chicken leg", "鸡腿"], ["chicken legs", "鸡腿"], ["drumstick", "鸡腿"], ["drumsticks", "鸡腿"]]);
function xg(t) {
  const s = String(t || "").trim(), n = Eg.get(s.toLowerCase()) || s;
  return n ? mn(n, 30).filter((r) => n === "鸡腿" ? /^鸡(?:大|小)?腿(?:肉)?(?:[（(，,]|$)/.test(r.name) : n === "米饭" ? /^(?:白|熟|蒸|煮熟的?)?米饭(?:[（(，,]|$)/.test(r.name) : n === "鸡蛋" ? /^鸡蛋(?:[（(，,]|$)/.test(r.name) : r.name.toLowerCase().includes(n.toLowerCase())).slice(0, 8) : [];
}
const Ug = { class: "vb-voice-transcript" }, jg = ["disabled"], Dg = ["disabled"], Rg = {
  key: 0,
  role: "status"
}, Ng = { class: "vb-voice-card-meta" }, Tg = ["max", "disabled"], Pg = ["disabled"], Og = ["value"], Mg = {
  key: 1,
  role: "status"
}, zg = {
  key: 2,
  class: "vb-muted-empty"
}, Fg = { class: "vb-voice-candidates" }, Lg = { class: "vb-voice-candidate-fields" }, Vg = ["onUpdate:modelValue", "disabled", "aria-label", "onInput"], Bg = ["onUpdate:modelValue", "disabled", "aria-label"], qg = ["disabled", "aria-label", "onClick"], Gg = ["onUpdate:modelValue", "disabled", "aria-label"], Jg = ["value"], Hg = { class: "vb-voice-estimated" }, Wg = ["onUpdate:modelValue", "disabled"], Kg = ["disabled"], Yg = {
  key: 3,
  class: "vb-feature-error",
  role: "alert"
}, Xg = { class: "vb-voice-card-actions" }, Qg = ["disabled"], Zg = ["disabled"], e1 = {
  __name: "VoiceRecordCard",
  props: { transcript: String, date: String },
  emits: ["close", "confirm", "saved"],
  setup(t, { emit: s }) {
    const n = t, r = s, d = x(n.transcript || ""), i = x(""), u = x(n.date || xe()), c = x("unspecified"), f = x([]), v = x(""), m = x(""), C = x(!1), h = ye(), g = crypto.randomUUID();
    let y = !1;
    Te(() => {
      y = !0;
    });
    function p() {
      const P = Ig(d.value);
      f.value = P.items, c.value = P.meal, v.value = P.warning, i.value = d.value, m.value = "";
    }
    p();
    const $ = Y(() => d.value !== i.value), k = Y(() => !$.value && Ke(u.value) && u.value <= xe() && f.value.length > 0 && f.value.every((P) => P.name.trim() && Number(P.grams) >= 0.1 && Number(P.grams) <= 5e3));
    function U(P) {
      P.foodId = "", P.estimated = !0, P.basis = "名称已修改，请重新核对可食部克数。";
    }
    async function O() {
      if (!(C.value || !k.value)) {
        C.value = !0, m.value = "";
        try {
          const P = f.value.map((J) => ({ ...J, grams: Number(J.grams) })), z = P.map((J) => J.foodId).filter(Boolean);
          if (z.length && await Ze(z), y) return;
          if (ye() !== h) throw Error("账号已切换，请重新确认语音记录。");
          r("confirm", { confirmationId: g, actor: h, date: u.value, meal: c.value, items: P, onResult: (J) => {
            C.value = !1, J.ok ? r("saved") : m.value = J.error || "保存未完成，请保留此卡后重试。";
          } });
        } catch (P) {
          C.value = !1, m.value = P.message || "未能读取食物详情，请重试。";
        }
      }
    }
    return (P, z) => (a(), ve(ot, {
      title: "语音待确认记录",
      wide: "",
      onClose: z[5] || (z[5] = (J) => P.$emit("close"))
    }, {
      default: st(() => [
        z[13] || (z[13] = e("p", { class: "vb-voice-card-intro" }, "核对后才写入日记。按个、碗换算的重量是估算；未选择具体目录食物时，营养成分保持未知。", -1)),
        e("label", Ug, [
          z[6] || (z[6] = T("识别原文", -1)),
          oe(e("textarea", {
            "onUpdate:modelValue": z[0] || (z[0] = (J) => d.value = J),
            maxlength: "1200",
            rows: "2",
            disabled: C.value,
            "aria-label": "修正语音识别原文"
          }, null, 8, jg), [
            [ge, d.value]
          ])
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: C.value,
          onClick: p
        }, "按修正文字重新解析", 8, Dg),
        $.value ? (a(), o("p", Rg, "识别原文已修改，请先重新解析后确认，避免写入旧候选。")) : w("", !0),
        e("div", Ng, [
          e("label", null, [
            z[7] || (z[7] = T("日期", -1)),
            oe(e("input", {
              "onUpdate:modelValue": z[1] || (z[1] = (J) => u.value = J),
              type: "date",
              max: b(xe)(),
              disabled: C.value,
              "aria-label": "语音记录日期"
            }, null, 8, Tg), [
              [ge, u.value]
            ])
          ]),
          e("label", null, [
            z[8] || (z[8] = T("餐次", -1)),
            oe(e("select", {
              "onUpdate:modelValue": z[2] || (z[2] = (J) => c.value = J),
              disabled: C.value,
              "aria-label": "语音记录餐次"
            }, [
              (a(!0), o(B, null, K(b(Tt), ([J, q]) => (a(), o("option", {
                key: J,
                value: J
              }, l(q), 9, Og))), 128))
            ], 8, Pg), [
              [Oe, c.value]
            ])
          ])
        ]),
        v.value ? (a(), o("p", Mg, l(v.value), 1)) : w("", !0),
        f.value.length ? w("", !0) : (a(), o("p", zg, "还未提取到食物，可修正原文后重新解析，或手动补充一项。")),
        e("div", Fg, [
          (a(!0), o(B, null, K(f.value, (J, q) => (a(), o("article", {
            key: q,
            class: "vb-voice-candidate"
          }, [
            e("div", Lg, [
              e("label", null, [
                T("食物 " + l(q + 1), 1),
                oe(e("input", {
                  "onUpdate:modelValue": (F) => J.name = F,
                  disabled: C.value,
                  maxlength: "100",
                  "aria-label": "食物名称 " + (q + 1),
                  onInput: (F) => U(J)
                }, null, 40, Vg), [
                  [ge, J.name]
                ])
              ]),
              e("label", null, [
                z[9] || (z[9] = T("可食部（克）", -1)),
                oe(e("input", {
                  "onUpdate:modelValue": (F) => J.grams = F,
                  disabled: C.value,
                  type: "number",
                  min: "0.1",
                  max: "5000",
                  step: "0.1",
                  placeholder: "待确认",
                  "aria-label": "食物克数 " + (q + 1)
                }, null, 8, Bg), [
                  [ge, J.grams]
                ])
              ]),
              e("button", {
                type: "button",
                class: "vb-icon-button",
                disabled: C.value,
                "aria-label": "移除语音食物 " + (q + 1),
                onClick: (F) => f.value.splice(q, 1)
              }, [
                V(H, {
                  name: "close",
                  size: 16
                })
              ], 8, qg)
            ]),
            e("label", null, [
              z[11] || (z[11] = T("匹配目录样本", -1)),
              oe(e("select", {
                "onUpdate:modelValue": (F) => J.foodId = F,
                disabled: C.value,
                "aria-label": "匹配食物 " + (q + 1)
              }, [
                z[10] || (z[10] = e("option", { value: "" }, "仅记名称（营养成分未知）", -1)),
                (a(!0), o(B, null, K(b(xg)(J.name), (F) => (a(), o("option", {
                  key: F.key,
                  value: F.key
                }, l(F.name) + " · " + l(F.state || "请核对品种与做法"), 9, Jg))), 128))
              ], 8, Gg), [
                [Oe, J.foodId]
              ])
            ]),
            e("small", null, l(J.basis), 1),
            e("label", Hg, [
              oe(e("input", {
                "onUpdate:modelValue": (F) => J.estimated = F,
                type: "checkbox",
                disabled: C.value
              }, null, 8, Wg), [
                [gt, J.estimated]
              ]),
              z[12] || (z[12] = T("重量为估算", -1))
            ])
          ]))), 128))
        ]),
        e("button", {
          type: "button",
          class: "vb-text-button",
          disabled: C.value || f.value.length >= 12,
          onClick: z[3] || (z[3] = (J) => f.value.push({ name: "", foodId: "", grams: null, estimated: !0, basis: "手动补充，请核对可食部克数。" }))
        }, "＋ 补充食物", 8, Kg),
        m.value ? (a(), o("p", Yg, l(m.value), 1)) : w("", !0),
        e("div", Xg, [
          e("button", {
            type: "button",
            class: "vb-button vb-button-quiet",
            disabled: C.value,
            onClick: z[4] || (z[4] = (J) => P.$emit("close"))
          }, "仅保留文字", 8, Qg),
          e("button", {
            type: "button",
            class: "vb-button vb-button-primary",
            disabled: C.value || !k.value,
            onClick: O
          }, l(C.value ? "正在保存…" : "确认写入日记"), 9, Zg)
        ])
      ]),
      _: 1
    }));
  }
}, t1 = /* @__PURE__ */ Be(e1, [["__scopeId", "data-v-fb1fd975"]]);
function n1(t, s, n) {
  let r = !1, d = !1, i = null, u = null, c = null, f = 0, v = "", m = "";
  const C = "--vb-sticky-topbar-height";
  function h() {
    if (f = 0, d) return;
    const p = t.value, $ = Math.ceil(p?.getBoundingClientRect().height || 0), k = $ + "px", U = document.documentElement.style;
    U.getPropertyValue(C) !== k && U.setProperty(C, k), p?.classList.toggle("is-scrolled", $ > 0 && Math.max(0, window.scrollY || 0) + Math.max(0, s.value?.scrollTop || 0) > 4);
  }
  function g() {
    !f && !d && (f = requestAnimationFrame(h));
  }
  function y() {
    !r || d || (c !== s.value && (c?.removeEventListener("scroll", g), c = s.value, c?.addEventListener("scroll", g, { passive: !0 })), u !== t.value && (u && i?.unobserve(u), u = t.value, u && i?.observe(u)), h());
  }
  be([t, s, n], y, { flush: "post" }), Fe(() => {
    r = !0;
    const p = document.documentElement.style;
    v = p.getPropertyValue(C), m = p.getPropertyPriority(C), typeof ResizeObserver < "u" && (i = new ResizeObserver(g)), window.addEventListener("scroll", g, { passive: !0 }), window.addEventListener("resize", g, { passive: !0 }), y();
  }), Te(() => {
    d = !0, cancelAnimationFrame(f), i?.disconnect(), c?.removeEventListener("scroll", g), window.removeEventListener("scroll", g), window.removeEventListener("resize", g), t.value?.classList.remove("is-scrolled");
    const p = document.documentElement.style;
    v ? p.setProperty(C, v, m) : p.removeProperty(C);
  });
}
const s1 = ["data-theme"], a1 = ["inert"], o1 = { class: "vb-breadcrumb" }, l1 = { class: "vb-topbar-actions" }, i1 = { class: "vb-local-chip" }, r1 = ["aria-label"], u1 = {
  key: 0,
  class: "vb-storage-error",
  role: "alert"
}, d1 = {
  key: 9,
  role: "alert"
}, c1 = {
  key: 2,
  class: "vb-footer"
}, v1 = { class: "vb-reset-actions" }, m1 = {
  key: 6,
  class: "vb-toast",
  role: "status"
}, p1 = {
  __name: "App",
  props: {
    initialPage: String,
    initialEditor: Boolean
  },
  setup(t) {
    const s = ga(() => import("./BackendPage-D4bgpFPa.js")), { state: n, theme: r, nutrition: d, records: i, storageError: u, updateProfile: c, saveRecord: f, saveVoiceRecord: v, clearDraftAfterSave: m, addToDraft: C, addPlanToDraft: h, toggleHabit: g } = Hn(), { toggleTheme: y } = Sa(r), { reports: p, reportStorageError: $, loadReports: k, latestReport: U, isStale: O, generateReport: P } = Yn();
    k();
    const z = t, J = Y(() => n.flags.includes("孕期或哺乳期") ? { ...n.profile, physiologicalStage: "special" } : n.profile || {}), q = { overview: "/", dietAssistant: "/chat", diary: "/diary", mealplan: "/plan", assessment: "/analysis", food: "/foods", profile: "/profile", about: "/about", membership: "/membership", backend: "/backend" }, F = x(location.pathname === "/" ? z.initialPage ?? Ie() : Ie()), re = x(z.initialEditor), ue = x(!1), ke = x(!1), Q = x(null), Ne = x(null), me = x(null), _e = x(xe()), Ae = x(!1), Ce = x(null), se = x(null);
    n1(Ce, se, F);
    const I = x([]), S = Y(() => I.value.length > 0), _ = Y(() => ({ overview: ["查看已记录摄入与能量需求。", "未记录日期不会按零摄入计算。"], diary: ["选择照片后核对食物与克数。", "保存记录后才会计入当天汇总。"], food: ["搜索具体品种并核对生熟状态。", "营养数据按每100克可食部展示。"], mealplan: ["方案只是待确认建议。", "核对份量与价格后再加入草稿。"], dietAssistant: ["提问前可选择是否联网。", "照片识别与 AI 估算都需要核对。"], assessment: ["比较前先确认记录覆盖范围。"], profile: ["在这里调整自动分析和照片识别。"], about: ["查看数据依据、安全与隐私说明。"] })[F.value] || []);
    function N({ label: W, restore: L }) {
      I.value = [...I.value.slice(-9), { label: W, restore: L }], clearTimeout(j), Q.value = { message: W + "，可撤销", undo: M }, j = setTimeout(() => Q.value = null, 7e3);
    }
    function M() {
      const W = I.value.at(-1);
      W && (I.value = I.value.slice(0, -1), W.restore(), Q.value = null);
    }
    rs("pushUndo", N);
    const ee = x(""), le = x(""), de = x(""), he = Y(() => p.value.find((W) => W.id === le.value) || U(ee.value)), fe = Y(() => n.records.find((W) => W.date === ee.value)), G = { overview: "概览", dietAssistant: "维衡 AI 助手", assessment: "营养分析", mealplan: "膳食方案", diary: "饮食记录", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, D = Y(() => Re.value ? en.value === "error" ? "账号同步暂不可用 · 本机副本保留" : en.value === "syncing" || en.value === "pending" ? "账号数据同步中…" : "邮箱账号 · 服务器保存" : "游客本地保存 · AI 按需联网");
    let j, Z = 0;
    function ae(W, L = null) {
      L && N({ label: W, restore: L }), clearTimeout(j), Q.value = { message: W, undo: L ? M : null }, j = setTimeout(() => Q.value = null, 7e3);
    }
    function Ie() {
      return /^\/backend(?:\/|$)/.test(location.pathname) ? "backend" : Object.entries(q).find(([, W]) => W === location.pathname.replace(/\/$/, "") || W === location.pathname)?.[0] || "overview";
    }
    function St() {
      We(() => {
        Ne.value?.focus({ preventScroll: !0 });
        let W = "";
        try {
          W = decodeURIComponent(location.hash.slice(1));
        } catch {
        }
        W ? document.getElementById(W)?.scrollIntoView({ block: "start" }) : (Ne.value?.closest?.(".vb-main")?.scrollTo?.({ top: 0, behavior: "auto" }), window.scrollTo({ top: 0, behavior: "auto" }));
      });
    }
    function Ee(W, L = "") {
      if (!Object.hasOwn(q, W) || W === "backend" && Re.value?.role !== "judge") return;
      F.value = W;
      const ne = q[W] + (typeof L == "string" && /^[a-z0-9-]+$/i.test(L) ? "#" + L : "");
      location.pathname + location.search + location.hash !== ne && history.pushState(null, "", ne), St();
    }
    function At() {
      re.value = !1, ue.value = !0;
    }
    function fn() {
      ue.value = !1;
    }
    function wt(W) {
      ke.value = !1, Ee("about"), We(() => document.getElementById(W)?.scrollIntoView({ block: "start" }));
    }
    function Lt(W) {
      const L = c(W);
      if (L) {
        ae(L);
        return;
      }
      re.value = !1, Ee("overview"), ae(Re.value ? "身体档案已保存，账号同步状态可在账号面板查看" : "身体档案已保存到当前浏览器");
    }
    async function It(W, L = !1) {
      const ne = ++Z;
      de.value = "", ee.value = W.date, le.value = "";
      try {
        const Xe = P(W, J.value, { force: L });
        await We();
        const hn = await Xe;
        ne === Z && ee.value === W.date && (le.value = hn?.id || "");
      } catch (Xe) {
        ne === Z && (de.value = Xe.message || "分析暂时不可用，请重试。");
      }
    }
    const qe = x(null);
    function Vt(W) {
      W.actor === ye() && (qe.value = W);
    }
    function lt() {
      qe.value?.onClose?.(), qe.value = null;
    }
    function Et() {
      const W = qe.value;
      qe.value = null, W?.onSaved?.();
    }
    function xt(W) {
      if (W.actor !== ye()) {
        W.onResult?.({ ok: !1, error: "账号已切换，请重新确认记录。" });
        return;
      }
      const L = v(W);
      L.ok && (_e.value = W.date, L.duplicate || vn(ye(), "record", { recordDate: W.date }), ae(L.duplicate ? "这次语音已经记录，无需重复保存。" : "语音记录已写入日记。")), W.onResult?.(L);
    }
    function Ut(W) {
      if (!Ae.value) {
        Ae.value = !0;
        try {
          const L = f(W);
          if (!L.ok) {
            ae(L.error);
            return;
          }
          vn(ye(), "record", { recordDate: L.record.date }), _e.value = L.record.date, m(L.record.date, L.record), ae("饮食记录已保存，正在生成 AI 分析"), It(L.record);
        } finally {
          Ae.value = !1;
        }
      }
    }
    function et(W, L) {
      ee.value = W, le.value = L || "", de.value = "";
    }
    function Ye(W) {
      Ke(W) && W <= xe() && (_e.value = W), ee.value = "", Ee("diary");
    }
    function Bt(W = ee.value) {
      const L = n.records.find((ne) => ne.date === W);
      L && It(L, !0);
    }
    function $t(W) {
      if (!Ke(W.date) || W.date > xe() || Number(W.grams) < 0.1 || Number(W.grams) > 5e3) {
        ae("请核对日期与食用克数。");
        return;
      }
      const L = C(W);
      _e.value = W.date, me.value = null, Ee("diary"), ae(L ? "已加入“本次选择”，核对后保存这一天。" : "已加入当前页面，但本地存储失败，请保留此页。");
    }
    async function Ge(W) {
      const L = ye();
      try {
        if (await Ze(W.items.map((Xe) => Xe.foodId)), L !== ye()) return;
      } catch (Xe) {
        W.onResult?.({ ok: !1, error: Xe.message }), ae(Xe.message);
        return;
      }
      const ne = h(W);
      if (W.onResult?.(ne), !ne.ok) {
        ae(ne.error);
        return;
      }
      _e.value = W.date, Ee("diary"), ae(ne.duplicate ? "该方案已加入草稿，不会重复添加。" : "已加入本次选择；实际吃过后核对份量并保存当天记录。");
    }
    function gn(W) {
      const L = n.records.find((ne) => ne.date === W);
      L && (n.records = n.records.filter((ne) => ne.date !== W), ae("这条饮食记录已删除，报告快照仍保留。", () => {
        f(L), Q.value = null;
      }));
    }
    function qt(W) {
      const L = W.target?.closest?.("input,textarea,[contenteditable]"), ne = W.ctrlKey || W.metaKey;
      ne && W.key.toLowerCase() === "k" ? (W.preventDefault(), Ee("food"), We(() => document.querySelector('[aria-label="食物查询关键词"]')?.focus())) : ne && W.key.toLowerCase() === "s" && F.value === "diary" ? (W.preventDefault(), document.querySelector(".vb-save-record:not(:disabled)")?.click()) : ne && W.key.toLowerCase() === "z" && !L && S.value ? (W.preventDefault(), M()) : W.key === "?" && !ne && !L && (W.preventDefault(), ke.value = !0);
    }
    function Gt() {
      F.value = Ie(), St();
    }
    function Jt() {
      ee.value = "", me.value = null, Q.value = null, Ee("membership");
    }
    rs("openMembership", Jt);
    function Ht() {
      ae("当前积分不足，可前往会员中心领取积分或查看会员方案。"), Q.value.credits = !0;
    }
    const _t = () => {
      Wn().catch(() => {
      });
    };
    return Fe(() => {
      Ie() !== F.value && history.replaceState(null, "", q[F.value] || "/"), St(), _t(), window.addEventListener("focus", _t), window.addEventListener("weiheng-credits-exhausted", Ht), window.addEventListener("keydown", qt), window.addEventListener("popstate", Gt);
    }), Te(() => {
      clearTimeout(j), window.removeEventListener("focus", _t), window.removeEventListener("weiheng-credits-exhausted", Ht), window.removeEventListener("keydown", qt), window.removeEventListener("popstate", Gt);
    }), (W, L) => (a(), o("div", {
      class: $e(["vb-app", { "is-diary": F.value === "diary", "is-chat": F.value === "dietAssistant", "is-admin": F.value === "backend" }]),
      "data-theme": b(r)
    }, [
      e("div", {
        inert: ue.value || re.value || me.value || ee.value || ke.value || void 0
      }, [
        F.value !== "backend" ? (a(), ve(Aa, {
          key: 0,
          active: F.value,
          onNavigate: Ee,
          onHelp: L[0] || (L[0] = (ne) => ke.value = !0)
        }, null, 8, ["active"])) : w("", !0),
        e("div", {
          ref_key: "mainShell",
          ref: se,
          class: "vb-main"
        }, [
          F.value !== "backend" ? (a(), o("header", {
            key: 0,
            ref_key: "topbar",
            ref: Ce,
            class: "vb-topbar"
          }, [
            e("span", o1, [
              L[25] || (L[25] = e("span", null, "营养工作台", -1)),
              L[26] || (L[26] = e("i", null, "/", -1)),
              T(l(G[F.value]), 1)
            ]),
            e("div", l1, [
              e("span", i1, [
                L[27] || (L[27] = e("i", { class: "vb-status-dot" }, null, -1)),
                T(l(D.value), 1)
              ]),
              e("button", {
                class: "vb-account-trigger vb-topbar-help",
                "aria-label": "使用帮助",
                onClick: L[1] || (L[1] = (ne) => ke.value = !0)
              }, "帮助"),
              e("button", {
                class: "vb-account-trigger vb-topbar-membership",
                onClick: L[2] || (L[2] = (ne) => Ee("membership"))
              }, "会员"),
              b(Re)?.role === "judge" ? (a(), o("button", {
                key: 0,
                class: "vb-account-trigger",
                onClick: L[3] || (L[3] = (ne) => Ee("backend"))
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
                V(H, {
                  name: b(r) === "light" ? "moon" : "sun",
                  size: 19
                }, null, 8, ["name"])
              ], 8, r1),
              e("button", {
                class: "vb-avatar",
                "aria-label": "查看个人档案",
                onClick: L[5] || (L[5] = (ne) => Ee("profile"))
              }, [
                V(H, {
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
            b(u) || b($) ? (a(), o("p", u1, l(b(u) || b($)), 1)) : w("", !0),
            (a(), o(B, { key: 1 }, [
              oe(V(fu, {
                active: F.value === "dietAssistant",
                records: b(n).records,
                targets: b(d),
                profile: J.value,
                "initial-date": _e.value,
                onProposeVoiceRecord: Vt,
                onCancelVoiceRecord: lt
              }, null, 8, ["active", "records", "targets", "profile", "initial-date"]), [
                [fa, F.value === "dietAssistant"]
              ]),
              F.value === "overview" ? (a(), ve(Ia, {
                key: 0,
                profile: J.value,
                nutrition: b(d),
                "record-count": b(i).length,
                records: b(i),
                reports: b(p),
                onEdit: L[6] || (L[6] = (ne) => re.value = !0),
                onNavigate: Ee
              }, null, 8, ["profile", "nutrition", "record-count", "records", "reports"])) : w("", !0),
              F.value === "assessment" ? (a(), ve(rd, {
                key: 1,
                records: b(i),
                habits: b(n).habits,
                flags: b(n).flags,
                reports: b(p),
                profile: J.value,
                onNavigate: Ee,
                onToggleHabit: b(g),
                onOpenReport: et,
                onRetryReport: Bt,
                onRecordDate: Ye
              }, null, 8, ["records", "habits", "flags", "reports", "profile", "onToggleHabit"])) : F.value === "diary" ? (a(), ve(uv, {
                key: 2,
                records: b(i),
                reports: b(p),
                profile: J.value,
                nutrition: b(d),
                "initial-date": _e.value,
                saving: Ae.value,
                onSave: Ut,
                onRemove: gn,
                onAnalysis: et,
                onBrowse: L[7] || (L[7] = (ne) => Ee("food")),
                onDetail: L[8] || (L[8] = (ne) => me.value = b(ce)[ne])
              }, null, 8, ["records", "reports", "profile", "nutrition", "initial-date", "saving"])) : F.value === "food" ? (a(), ve(fm, {
                key: 3,
                onDetail: L[9] || (L[9] = (ne) => me.value = b(ce)[ne])
              })) : F.value === "mealplan" ? (a(), ve(Xp, {
                key: 4,
                nutrition: b(d),
                preferences: b(n).preferences,
                flags: b(n).flags,
                profile: J.value,
                records: b(n).records,
                onNavigate: Ee,
                onAddPlan: Ge
              }, null, 8, ["nutrition", "preferences", "flags", "profile", "records"])) : F.value === "profile" ? (a(), ve(vb, {
                key: 5,
                profile: J.value,
                nutrition: b(d),
                flags: b(n).flags,
                "onUpdate:flags": L[10] || (L[10] = (ne) => b(n).flags = ne),
                preferences: b(n).preferences,
                "onUpdate:preferences": L[11] || (L[11] = (ne) => b(n).preferences = ne),
                onEdit: L[12] || (L[12] = (ne) => re.value = !0)
              }, null, 8, ["profile", "nutrition", "flags", "preferences"])) : F.value === "about" ? (a(), ve($f, {
                key: 6,
                flags: b(n).flags,
                onNavigate: Ee
              }, null, 8, ["flags"])) : F.value === "backend" && b(Re)?.role === "judge" ? (a(), ve(b(s), {
                key: 7,
                onExit: L[13] || (L[13] = (ne) => Ee("overview")),
                onNavigate: Ee
              })) : F.value === "membership" ? (a(), ve(_g, { key: 8 })) : F.value === "backend" ? (a(), o("section", d1, [...L[28] || (L[28] = [
                e("h1", null, "404", -1),
                e("p", null, "页面不存在。", -1)
              ])])) : w("", !0)
            ], 64)),
            F.value !== "backend" ? (a(), o("footer", c1, [
              V(H, {
                name: "leaf",
                size: 14
              }),
              L[29] || (L[29] = T("维衡 AI · 把健康，放进每一餐", -1)),
              L[30] || (L[30] = e("span", null, "营养信息仅供一般参考 · © 2026 维衡 AI 版权所有", -1))
            ])) : w("", !0)
          ], 512)
        ], 512)
      ], 8, a1),
      qe.value ? (a(), ve(t1, {
        key: 0,
        transcript: qe.value.transcript,
        date: qe.value.date,
        onClose: lt,
        onConfirm: xt,
        onSaved: Et
      }, null, 8, ["transcript", "date"])) : w("", !0),
      re.value ? (a(), ve(zo, {
        key: 1,
        profile: b(n).profile,
        onComplete: Lt,
        onClose: L[14] || (L[14] = (ne) => re.value = !1),
        onLogin: At
      }, null, 8, ["profile"])) : w("", !0),
      ue.value ? (a(), ve(Ea, {
        key: 2,
        onClose: fn
      })) : w("", !0),
      me.value ? (a(), ve(jl, {
        key: 3,
        "food-id": me.value.key,
        onClose: L[15] || (L[15] = (ne) => me.value = null),
        onAdd: $t
      }, null, 8, ["food-id"])) : w("", !0),
      ee.value ? (a(), ve(vi, {
        key: 4,
        report: he.value,
        record: fe.value,
        stale: he.value ? b(O)(he.value, fe.value, J.value) : !1,
        error: de.value,
        date: ee.value,
        onRecord: L[16] || (L[16] = (ne) => Ye(ee.value)),
        onClose: L[17] || (L[17] = (ne) => {
          ee.value = "", le.value = "";
        }),
        onRetry: L[18] || (L[18] = (ne) => Bt())
      }, null, 8, ["report", "record", "stale", "error", "date"])) : w("", !0),
      ke.value ? (a(), ve(ot, {
        key: 5,
        title: "使用帮助",
        onClose: L[22] || (L[22] = (ne) => ke.value = !1)
      }, {
        default: st(() => [
          e("p", null, "当前页面：" + l(G[F.value]), 1),
          e("ul", null, [
            (a(!0), o(B, null, K(_.value, (ne) => (a(), o("li", { key: ne }, l(ne), 1))), 128))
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
          e("div", v1, [
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: L[19] || (L[19] = (ne) => wt("reference-title"))
            }, "数据依据"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: L[20] || (L[20] = (ne) => wt("about-safety-heading"))
            }, "安全中心"),
            e("button", {
              class: "vb-button vb-button-soft",
              onClick: L[21] || (L[21] = (ne) => wt("about-reset-heading"))
            }, "隐私与使用说明")
          ])
        ]),
        _: 1
      })) : w("", !0),
      Q.value ? (a(), o("div", m1, [
        V(H, {
          name: "check",
          size: 17
        }),
        e("span", null, l(Q.value.message), 1),
        Q.value.credits ? (a(), o("button", {
          key: 0,
          onClick: Jt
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
          V(H, {
            name: "close",
            size: 15
          })
        ])
      ])) : w("", !0)
    ], 10, s1));
  }
}, b1 = /* @__PURE__ */ Be(p1, [["__scopeId", "data-v-9345622f"]]), $1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: b1
}, Symbol.toStringTag, { value: "Module" }));
export {
  $1 as A,
  Ya as C,
  Vs as M
};

import { S as q, T as F, _ as S, U as H, V as J } from "./useThemeTransition-VDB6Plsr.js";
import { a as h, d as P, i as L } from "./main-CLA5nSjI.js";
import { w as M, h as Z, x as G, o as d, l as C, N as K, d as N, i as y, e as t, p as w, t as m, u as T, j, r as n, O as Q, P as W, a as X } from "./vue-runtime-BsJZZWx1.js";
async function Y() {
  try {
    const k = await fetch("/content-dist/app-preload.json", { cache: "no-cache" });
    if (!k.ok) return;
    const i = await k.json();
    if (!Array.isArray(i)) return;
    const l = new Set([...document.querySelectorAll('link[rel="modulepreload"]')].map((o) => o.getAttribute("href")));
    for (const o of i) {
      if (typeof o != "string" || !/^\/content-dist\/chunks\/[A-Za-z0-9_-]+\.js$/.test(o) || l.has(o)) continue;
      const r = document.createElement("link");
      r.rel = "modulepreload", r.href = o, document.head.append(r), l.add(o);
    }
  } catch {
  }
}
const ee = ["data-theme"], te = { class: "vb-main" }, ae = { class: "vb-topbar" }, se = { class: "vb-breadcrumb" }, ne = { class: "vb-topbar-actions" }, oe = { class: "vb-local-chip" }, le = ["aria-label"], ie = { class: "vb-content" }, re = {
  key: 0,
  class: "vb-inline-note",
  role: "status"
}, ue = {
  key: 2,
  class: "vb-glass vb-plan-context",
  "aria-busy": "true"
}, ce = { role: "status" }, ve = { class: "vb-footer" }, be = {
  __name: "HomeEntry",
  setup(k) {
    const i = W(null), l = n(!1), o = n({}), r = n(0), u = n(/^\/backend(?:\/|$)/.test(window.location.pathname) ? "backend" : /^\/membership\/?$/.test(window.location.pathname) ? "membership" : "overview"), $ = n(!1), p = n(!1), c = n("light"), _ = { overview: "概览", dietAssistant: "维衡 AI 助手", diary: "饮食记录", mealplan: "膳食方案", assessment: "营养分析", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, v = n(""), A = n(!1), x = n(!1), E = n(!1), { toggleTheme: O } = q(c);
    M(c, (a) => {
      if (l.value)
        try {
          h.setItem("weiheng.theme.v1", a);
        } catch {
        }
    });
    const z = X(() => l.value ? P.value ? "账号数据同步" : "游客本地保存 · AI 按需联网" : "正在连接账号");
    let g = !1, f = 0;
    function B() {
      try {
        const a = JSON.parse(h.getItem("weiheng.local.v2") || h.getItem("vitabalance.v1") || h.getItem("vitabalance.guest.v1") || "{}"), e = a.profile || {}, s = e.sex || e.gender;
        o.value = {
          ...e,
          sex: ["male", "男", "男性"].includes(s) ? "male" : ["female", "女", "女性"].includes(s) ? "female" : "",
          activity: { low: "sedentary", high: "heavy", active: "heavy" }[e.activity] || e.activity,
          ...(a.flags || []).includes("孕期或哺乳期") ? { physiologicalStage: "special" } : {}
        }, r.value = Array.isArray(a.records) ? a.records.length : 0, c.value = h.getItem("weiheng.theme.v1") === "dark" ? "dark" : "light";
      } catch {
        v.value = "本机档案暂时无法读取，已有数据会保留。";
      }
    }
    async function V(a, e) {
      let s;
      try {
        return await Promise.race([a, new Promise((de, D) => {
          s = setTimeout(() => D(new Error("timeout")), e);
        })]);
      } finally {
        clearTimeout(s);
      }
    }
    async function b() {
      if (A.value || i.value) return;
      A.value = !0, v.value = "";
      const a = ++f;
      try {
        if (!l.value) {
          if (await L(), g) return;
          l.value = !0, B(), E.value && (p.value = !0);
        }
        const e = await V(import("./App-BiJSv_68.js").then((s) => s.A), 3e4);
        !g && a === f && (i.value = Q(e.default));
      } catch {
        !g && a === f && (v.value = l.value ? "部分功能暂未载入，首页仍可查看。" : "账号连接暂未完成，首页仍可查看，已有数据会保留。");
      } finally {
        a === f && (A.value = !1);
      }
    }
    function I(a) {
      Object.hasOwn(_, a) && (u.value = a, x.value = a !== "overview", b(), window.scrollTo({ top: 0, behavior: "auto" }));
    }
    function R() {
      $.value = !0, x.value = !0, b();
    }
    function U() {
      l.value ? p.value = !0 : (E.value = !0, x.value = !0, b());
    }
    return Z(() => {
      Y(), b();
    }), G(() => {
      g = !0, f++;
    }), (a, e) => i.value && !p.value ? (d(), C(K(i.value), {
      key: 0,
      "initial-page": u.value,
      "initial-editor": $.value
    }, null, 8, ["initial-page", "initial-editor"])) : (d(), N("div", {
      key: 1,
      class: "vb-app",
      "data-theme": c.value
    }, [
      y(F, {
        active: u.value,
        onNavigate: I
      }, null, 8, ["active"]),
      t("div", te, [
        t("header", ae, [
          t("span", se, [
            e[3] || (e[3] = t("span", null, "营养工作台", -1)),
            e[4] || (e[4] = t("i", null, "/", -1)),
            w(m(_[u.value]), 1)
          ]),
          t("div", ne, [
            t("span", oe, [
              e[5] || (e[5] = t("i", { class: "vb-status-dot" }, null, -1)),
              w(m(z.value), 1)
            ]),
            t("button", {
              class: "vb-account-trigger vb-topbar-account",
              onClick: U
            }, m(T(P) ? "账号" : "登录"), 1),
            t("button", {
              class: "vb-theme-button",
              "aria-label": c.value === "light" ? "切换至深色模式" : "切换至浅色模式",
              onClick: e[0] || (e[0] = (...s) => T(O) && T(O)(...s))
            }, [
              y(S, {
                name: c.value === "light" ? "moon" : "sun",
                size: 19
              }, null, 8, ["name"])
            ], 8, le),
            t("button", {
              class: "vb-avatar",
              "aria-label": "查看个人档案",
              onClick: e[1] || (e[1] = (s) => I("profile"))
            }, [
              y(S, {
                name: "person",
                size: 18
              })
            ])
          ])
        ]),
        t("main", ie, [
          v.value ? (d(), N("p", re, [
            w(m(v.value), 1),
            t("button", {
              class: "vb-text-button",
              onClick: b
            }, "重试")
          ])) : j("", !0),
          u.value === "overview" ? (d(), C(H, {
            key: 1,
            profile: o.value,
            records: [],
            "record-count": r.value,
            "defer-intake": "",
            onNavigate: I,
            onEdit: R
          }, null, 8, ["profile", "record-count"])) : (d(), N("section", ue, [
            t("div", null, [
              t("h1", null, m(_[u.value]), 1),
              t("p", ce, m(v.value ? "请重试加载此页面。" : "正在载入…"), 1)
            ])
          ])),
          t("footer", ve, [
            y(S, {
              name: "leaf",
              size: 14
            }),
            e[6] || (e[6] = w("维衡 AI · 把健康，放进每一餐", -1)),
            e[7] || (e[7] = t("span", null, "营养信息仅供一般参考 · © 2026 维衡 AI 版权所有", -1))
          ])
        ])
      ]),
      p.value ? (d(), C(J, {
        key: 0,
        onClose: e[2] || (e[2] = (s) => p.value = !1)
      })) : j("", !0)
    ], 8, ee));
  }
};
export {
  be as default
};

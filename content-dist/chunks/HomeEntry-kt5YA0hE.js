import { U as q, V as F, _ as S, W as H, X as J } from "./useThemeTransition-yYeCoE14.js";
import { a as h, d as z, k as L } from "./main-B296ojj3.js";
import { w as M, h as Q, x as W, o as r, l as N, P as X, d as y, i as w, e as a, p as k, t as m, j as T, u as $, r as s, Q as Z, R as G, a as K } from "./vue-runtime-CH3j657A.js";
async function Y() {
  try {
    const _ = await fetch("/content-dist/app-preload.json", { cache: "no-cache" });
    if (!_.ok) return;
    const i = await _.json();
    if (!Array.isArray(i)) return;
    const n = new Set([...document.querySelectorAll('link[rel="modulepreload"]')].map((l) => l.getAttribute("href")));
    for (const l of i) {
      if (typeof l != "string" || !/^\/content-dist\/chunks\/[A-Za-z0-9_-]+\.js$/.test(l) || n.has(l)) continue;
      const u = document.createElement("link");
      u.rel = "modulepreload", u.href = l, document.head.append(u), n.add(l);
    }
  } catch {
  }
}
const ee = ["data-theme"], te = { class: "vb-main" }, ae = { class: "vb-topbar" }, oe = { class: "vb-breadcrumb" }, se = { class: "vb-topbar-actions" }, ne = {
  key: 0,
  class: "vb-local-chip"
}, le = ["aria-label"], ie = { class: "vb-content" }, re = {
  key: 0,
  class: "vb-inline-note",
  role: "status"
}, ue = {
  key: 2,
  class: "vb-glass vb-plan-context",
  "aria-busy": "true"
}, ce = { role: "status" }, ve = { class: "vb-footer" }, be = {
  __name: "HomeEntry",
  setup(_) {
    const i = G(null), n = s(!1), l = s({}), u = s(0), c = s(/^\/backend(?:\/|$)/.test(window.location.pathname) ? "backend" : /^\/membership\/?$/.test(window.location.pathname) ? "membership" : "overview"), E = s(!1), p = s(!1), v = s("light"), A = { overview: "概览", dietAssistant: "维衡 AI 助手", diary: "饮食记录", mealplan: "膳食方案", assessment: "营养分析", food: "食物浏览", profile: "个人档案", about: "关于", backend: "后端管理", membership: "会员" }, d = s(""), x = s(!1), I = s(!1), P = s(!1), { toggleTheme: j } = q(v);
    M(v, (t) => {
      if (n.value)
        try {
          h.setItem("weiheng.theme.v1", t);
        } catch {
        }
    });
    const B = K(() => n.value ? z.value ? "账号数据同步" : "游客本地保存 · AI 按需联网" : "正在连接账号");
    let g = !1, f = 0;
    function O() {
      try {
        const t = JSON.parse(h.getItem("weiheng.local.v2") || h.getItem("vitabalance.v1") || h.getItem("vitabalance.guest.v1") || "{}"), e = t.profile || {}, o = e.sex || e.gender;
        l.value = {
          ...e,
          sex: ["male", "男", "男性"].includes(o) ? "male" : ["female", "女", "女性"].includes(o) ? "female" : "",
          activity: { low: "sedentary", high: "heavy", active: "heavy" }[e.activity] || e.activity,
          ...(t.flags || []).includes("孕期或哺乳期") ? { physiologicalStage: "special" } : {}
        }, u.value = Array.isArray(t.records) ? t.records.length : 0, v.value = h.getItem("weiheng.theme.v1") === "dark" ? "dark" : "light";
      } catch {
        d.value = "本机档案暂时无法读取，已有数据会保留。";
      }
    }
    async function V(t, e) {
      let o;
      try {
        return await Promise.race([t, new Promise((de, U) => {
          o = setTimeout(() => U(new Error("timeout")), e);
        })]);
      } finally {
        clearTimeout(o);
      }
    }
    async function b() {
      if (x.value || i.value) return;
      x.value = !0, d.value = "";
      const t = ++f;
      try {
        if (!n.value) {
          if (await L(), g) return;
          n.value = !0, O(), P.value && (p.value = !0);
        }
        const e = await V(import("./App-Bxx18E_4.js").then((o) => o.A), 3e4);
        !g && t === f && (i.value = Z(e.default));
      } catch {
        !g && t === f && (d.value = n.value ? "部分功能暂未载入，首页仍可查看。" : "账号连接暂未完成，首页仍可查看，已有数据会保留。");
      } finally {
        t === f && (x.value = !1);
      }
    }
    function C(t) {
      Object.hasOwn(A, t) && (c.value = t, I.value = t !== "overview", b(), window.scrollTo({ top: 0, behavior: "auto" }));
    }
    function R() {
      E.value = !0, I.value = !0, b();
    }
    function D() {
      n.value ? p.value = !0 : (P.value = !0, I.value = !0, b());
    }
    return Q(() => {
      Y(), b();
    }), W(() => {
      g = !0, f++;
    }), (t, e) => i.value && !p.value ? (r(), N(X(i.value), {
      key: 0,
      "initial-page": c.value,
      "initial-editor": E.value
    }, null, 8, ["initial-page", "initial-editor"])) : (r(), y("div", {
      key: 1,
      class: "vb-app",
      "data-theme": v.value
    }, [
      w(F, {
        active: c.value,
        onNavigate: C
      }, null, 8, ["active"]),
      a("div", te, [
        a("header", ae, [
          a("span", oe, [
            e[3] || (e[3] = a("span", null, "营养工作台", -1)),
            e[4] || (e[4] = a("i", null, "/", -1)),
            k(m(A[c.value]), 1)
          ]),
          a("div", se, [
            n.value ? T("", !0) : (r(), y("span", ne, [
              e[5] || (e[5] = a("i", { class: "vb-status-dot" }, null, -1)),
              k(m(B.value), 1)
            ])),
            a("button", {
              class: "vb-account-trigger vb-topbar-account",
              onClick: D
            }, m($(z) ? "账号" : "登录"), 1),
            a("button", {
              class: "vb-theme-button",
              "aria-label": v.value === "light" ? "切换至深色模式" : "切换至浅色模式",
              onClick: e[0] || (e[0] = (...o) => $(j) && $(j)(...o))
            }, [
              w(S, {
                name: v.value === "light" ? "moon" : "sun",
                size: 19
              }, null, 8, ["name"])
            ], 8, le),
            a("button", {
              class: "vb-avatar",
              "aria-label": "查看个人档案",
              onClick: e[1] || (e[1] = (o) => C("profile"))
            }, [
              w(S, {
                name: "person",
                size: 18
              })
            ])
          ])
        ]),
        a("main", ie, [
          d.value ? (r(), y("p", re, [
            k(m(d.value), 1),
            a("button", {
              class: "vb-text-button",
              onClick: b
            }, "重试")
          ])) : T("", !0),
          c.value === "overview" ? (r(), N(H, {
            key: 1,
            profile: l.value,
            records: [],
            "record-count": u.value,
            "defer-intake": "",
            onNavigate: C,
            onEdit: R
          }, null, 8, ["profile", "record-count"])) : (r(), y("section", ue, [
            a("div", null, [
              a("h1", null, m(A[c.value]), 1),
              a("p", ce, m(d.value ? "请重试加载此页面。" : "正在载入…"), 1)
            ])
          ])),
          a("footer", ve, [
            w(S, {
              name: "leaf",
              size: 14
            }),
            e[6] || (e[6] = k("维衡 AI · 个人营养管理", -1)),
            e[7] || (e[7] = a("span", null, "© 2026 维衡 AI 版权所有", -1))
          ])
        ])
      ]),
      p.value ? (r(), N(J, {
        key: 0,
        onClose: e[2] || (e[2] = (o) => p.value = !1)
      })) : T("", !0)
    ], 8, ee));
  }
};
export {
  be as default
};

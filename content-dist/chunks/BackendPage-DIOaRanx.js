import { B as dt, o as n, d as s, R as Pe, e as l, F as d, f as k, t as a, u as h, j as r, p as c, w as xe, h as vt, x as ct, m as U, v as Ae, q as Z, n as Le, l as z, y as v, i as D, k as pt, g as mt, J as Ne, r as m, a as L, N as bt } from "./vue-runtime-DKvuWrwv.js";
import { w as Fe } from "./useThemeTransition-Bwof6bv5.js";
import { C as Ve, M as kt } from "./App-D6acUBbU.js";
const yt = {
  key: 0,
  class: "admin-empty"
}, gt = {
  key: 1,
  class: "admin-table-scroll",
  tabindex: "0",
  "aria-label": "数据表格"
}, ft = {
  __name: "AdminTable",
  props: { columns: { type: Array, required: !0 }, rows: { type: Array, default: () => [] }, empty: { type: String, default: "当前没有匹配记录。" } },
  setup(P) {
    const j = dt("adminClearFilters", null);
    return (J, V) => P.rows.length ? (n(), s("div", gt, [
      l("table", null, [
        l("thead", null, [
          l("tr", null, [
            (n(!0), s(d, null, k(P.columns, (R) => (n(), s("th", {
              key: R.key,
              scope: "col"
            }, a(R.label), 1))), 128))
          ])
        ]),
        l("tbody", null, [
          (n(!0), s(d, null, k(P.rows, (R, y) => (n(), s("tr", {
            key: R.id ?? y
          }, [
            (n(!0), s(d, null, k(P.columns, (C) => (n(), s("td", {
              key: C.key
            }, [
              Pe(J.$slots, C.key, { row: R }, () => [
                c(a(R[C.key] ?? "—"), 1)
              ], !0)
            ]))), 128))
          ]))), 128))
        ])
      ])
    ])) : (n(), s("div", yt, [
      Pe(J.$slots, "empty", {}, () => [
        l("span", null, a(P.empty), 1),
        h(j) ? (n(), s("button", {
          key: 0,
          type: "button",
          onClick: V[0] || (V[0] = (R) => h(j)())
        }, "清除筛选并刷新")) : r("", !0)
      ], !0)
    ]));
  }
}, I = /* @__PURE__ */ Fe(ft, [["__scopeId", "data-v-a6aadf76"]]);
async function N(P, j = {}, { method: J = "GET", body: V, signal: R } = {}) {
  const y = new URLSearchParams();
  for (const [b, g] of Object.entries(j)) g !== "" && g != null && y.set(b, String(g));
  const C = await fetch("/api/admin/" + P + (y.size ? "?" + y : ""), {
    method: J,
    cache: "no-store",
    signal: R,
    ...V ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(V) } : {}
  });
  if (C.headers.get("content-type")?.includes("application/zip") && C.ok) return C.blob();
  const T = await C.json();
  if (!C.ok) throw new Error(T.error || "后台请求失败。");
  return T;
}
const Ct = { class: "admin-shell" }, ht = {
  class: "admin-nav",
  "aria-label": "后台导航"
}, At = ["aria-current", "onClick"], $t = { class: "admin-content" }, wt = { class: "admin-crumb" }, _t = { class: "admin-heading" }, St = ["disabled"], It = {
  key: 0,
  role: "alert",
  class: "admin-error"
}, Tt = {
  key: 1,
  role: "status"
}, Rt = {
  key: 2,
  class: "admin-filters"
}, Et = ["value"], Mt = {
  key: 0,
  class: "admin-panel",
  "aria-label": "质量卡"
}, qt = { class: "admin-metrics" }, jt = { class: "admin-metrics" }, Ot = { key: 0 }, Ut = { class: "admin-panel" }, Pt = { class: "admin-trend-scroll" }, xt = { class: "admin-trend" }, Lt = ["aria-label", "title"], Nt = { class: "admin-bars" }, Vt = { class: "admin-panel" }, Bt = { class: "admin-kv" }, Ft = ["aria-label", "value", "disabled", "onChange"], zt = ["value"], Dt = { class: "admin-filters" }, Jt = ["onClick"], Gt = ["disabled", "onClick"], Ht = { class: "admin-filters" }, Zt = { key: 0 }, Kt = {
  class: "admin-tabs",
  "aria-label": "用户详情"
}, Qt = ["aria-pressed", "onClick"], Wt = {
  key: 0,
  class: "admin-kv"
}, Xt = {
  key: 1,
  class: "admin-filters"
}, Yt = { key: 2 }, el = { key: 3 }, tl = { key: 0 }, ll = { key: 0 }, al = {
  key: 1,
  class: "admin-kv"
}, nl = { key: 2 }, sl = {
  key: 0,
  class: "admin-filters"
}, ul = {
  key: 0,
  class: "admin-filters"
}, ol = { class: "admin-photos" }, il = ["onClick"], rl = ["src"], dl = {
  class: "admin-tabs",
  "aria-label": "运行记录"
}, vl = ["aria-pressed"], cl = ["aria-pressed"], pl = {
  key: 0,
  class: "admin-metrics"
}, ml = ["onClick"], bl = {
  class: "admin-tabs",
  "aria-label": "评估中心"
}, kl = ["aria-pressed"], yl = ["aria-pressed"], gl = ["aria-pressed"], fl = { class: "admin-filters" }, Cl = ["disabled"], hl = { key: 0 }, Al = {
  key: 1,
  class: "admin-panel"
}, $l = { key: 0 }, wl = {
  key: 2,
  class: "admin-metrics"
}, _l = { key: 0 }, Sl = {
  key: 1,
  class: "admin-kv"
}, Il = {
  key: 0,
  class: "admin-filters"
}, Tl = ["onSubmit"], Rl = { class: "admin-filters" }, El = ["required", "placeholder", "value", "onInput"], Ml = ["type", "required", "value", "onInput"], ql = ["disabled"], jl = {
  key: 1,
  class: "admin-json"
}, Ol = {
  class: "admin-tabs",
  "aria-label": "会员积分管理"
}, Ul = ["aria-pressed"], Pl = ["aria-pressed"], xl = { class: "admin-metrics" }, Ll = ["onClick"], Nl = {
  class: "admin-tabs",
  "aria-label": "内容数据"
}, Vl = ["aria-pressed"], Bl = ["aria-pressed"], Fl = { class: "admin-filters" }, zl = ["value"], Dl = ["onClick"], Jl = {
  key: 0,
  class: "admin-filters"
}, Gl = ["href"], Hl = { class: "admin-panel" }, Zl = { class: "admin-kv" }, Kl = { class: "admin-panel" }, Ql = { class: "admin-heading" }, Wl = ["disabled"], Xl = { key: 0 }, Yl = { role: "status" }, ea = ["disabled"], ta = {
  key: 12,
  class: "admin-pagination"
}, la = ["disabled"], aa = ["disabled"], na = {
  key: 13,
  class: "admin-panel",
  "aria-label": "详细内容"
}, sa = { class: "admin-heading" }, ua = { key: 0 }, oa = {
  key: 1,
  role: "alert",
  class: "admin-error"
}, ia = ["alt", "src"], ra = {
  key: 0,
  class: "admin-json"
}, da = {
  key: 1,
  class: "admin-filters"
}, va = {
  key: 3,
  class: "admin-json"
}, Be = 20, ca = {
  __name: "BackendPage",
  emits: ["exit", "navigate"],
  setup(P) {
    const j = { overview: "仪表盘", users: "用户管理", agent: "AI 运行监控", rag: "评估中心", membership: "会员与积分", foods: "内容数据", audit: "审计日志", system: "系统" }, J = { profile: "档案", records: "饮食记录", chats: "对话", photos: "照片", usage: "积分与审计" }, V = () => new URLSearchParams(location.search).get("section"), R = () => /^\/backend\/users\/([a-z0-9-]+)\/?$/i.exec(location.pathname)?.[1] || "", y = m("overview"), C = m(""), T = m("profile"), b = m(""), g = m(1), B = m(""), K = m(""), Q = m(""), W = m(""), G = m(""), X = m(""), Y = m(""), ee = m(""), u = m(null), M = m(null), _ = m(""), H = m(!1), f = m(!1), A = m(null), te = m(""), ve = m(!1), ce = m([]), ue = m({}), F = m(null), le = m(null), $ = L(() => u.value?.items || []), $e = L(() => Math.max(1, Math.ceil((u.value?.total || 0) / Be))), ae = L(() => C.value ? `users/${C.value}/${T.value}` : b.value || y.value), pe = L(() => y.value === "users" && !C.value), w = (i) => i ? new Date(i).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }) : "—", we = (i) => i >= 1048576 ? `${(i / 1048576).toFixed(2)} MB` : `${(i / 1024).toFixed(1)} KB`, ne = (i, t) => t ? `${(i / t * 100).toFixed(1)}%` : "—", _e = (i) => i == null ? "未生成" : ne(i, 1), me = (i) => JSON.stringify(i, null, 2), ze = L(() => me(F.value).split(/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|[-]?\b\d+(?:\.\d+)?\b)/g).map((i, t) => {
      const e = t % 2 === 0 ? "plain" : i.startsWith('"') ? "string" : "scalar";
      return { part: i, kind: e };
    })), S = (...i) => i.map(([t, e]) => ({ key: t, label: e })), De = S(["email", "邮箱"], ["role", "角色"], ["tier", "档位"], ["createdAt", "注册时间"], ["lastActiveAt", "最近活跃"], ["records", "记录"], ["chats", "对话"], ["controls", "操作"]), Se = S(["at", "时间"], ["actorEmail", "操作者"], ["action", "动作"], ["targetEmail", "对象"], ["detail", "明细"]), Je = S(["at", "时间"], ["userId", "账号 ID"], ["steps", "步骤"], ["repairs", "修复"], ["durationMs", "耗时"], ["success", "结果"], ["failureCode", "失败码"], ["controls", "明细"]), Ge = S(["at", "时间"], ["userId", "账号 ID"], ["kind", "请求"], ["model", "模型"], ["durationMs", "耗时（毫秒）"], ["success", "结果"]), He = S(["date", "日期"], ["entries", "食物及克数"], ["updatedAt", "记录时间"], ["notes", "备注"]), Ze = S(["id", "食物 ID"], ["name", "名称"], ["groupName", "分类"], ["source", "来源"], ["controls", "明细"]), Ke = S(["name", "数据文件"], ["bytes", "大小"]), Qe = S(["id", "编号"], ["question", "问题"], ["expectedId", "预期证据"], ["returned", "检索结果"], ["rank", "命中位次"], ["negativeRejected", "拒检"]), We = S(["id", "编号"], ["question", "问题"], ["expectedId", "预期证据"], ["baseline", "字面检索"], ["rag", "RAG"]), Xe = S(["email", "账号"], ["tier", "档位"], ["balance", "积分余额"], ["controls", "操作"]), Ie = S(["at", "时间"], ["email", "账号"], ["reason", "事由"], ["delta", "积分变动"], ["balanceAfter", "变动后余额"]), Te = { evidenceCount: "证据条数", questionCount: "题目数", positiveCount: "正样本", negativeCount: "负样本", hitAt1: "Hit@1", hitAt3: "Hit@3", mrr: "MRR", citationCompleteness: "引用完整率", negativeRejectionRate: "负样本拒检率", baseline: "字面检索", rag: "RAG" }, Re = { judge: "评委", user: "用户" }, Ye = { breakfast: "早餐", lunch: "午餐", dinner: "晚餐", snack: "加餐", unspecified: "未分类" }, et = { photo: "照片识别", catalogue: "目录", manual: "手动录入", ai: "AI 估算", agent: "膳食助手" }, tt = { sex: "性别", age: "年龄", ageMonths: "月龄", height: "身高（厘米）", weight: "体重（千克）", activity: "活动水平", physiologicalStage: "生理阶段", updatedAt: "更新时间" }, se = { "user-view-detail": "打开用户详情", "user-view-profile": "查看档案", "user-view-records": "查看饮食记录", "user-view-chats": "查看对话", "user-view-photos": "查看照片", "user-view-usage": "查看额度与审计", "user-tier": "调整档位", "user-tier-demo": "演示切档", "user-disable": "禁用账号", "user-enable": "启用账号", "evaluation-run": "开始评估", "evaluation-complete": "评估完成", "evaluation-failed": "评估失败", "mcp-call": "调用 MCP", "mcp-readonly-check": "查看 MCP", "backup-export": "导出备份" };
    se["user-view-usage"] = "查看积分与审计", se["user-view-credits"] = "查看积分流水", se["credit-monthly-grant"] = "自动发放月度积分";
    const be = L(() => u.value?.tiers && u.value?.distribution ? u.value.tiers : kt), ke = (i) => be.value[i]?.label || i;
    let ye, oe, ie, ge;
    function fe() {
      B.value = "", K.value = "", Q.value = "", W.value = "", G.value = "", X.value = "", Y.value = "", ee.value = "", g.value = 1;
    }
    function Ce() {
      fe(), x();
    }
    bt("adminClearFilters", Ce);
    function re() {
      const i = V();
      C.value = R(), y.value = C.value ? "users" : Object.hasOwn(j, i) ? i : "overview", T.value = "profile", b.value = "", M.value = null, A.value = null, fe();
    }
    function O(i, t = "") {
      const e = t ? `/backend/users/${encodeURIComponent(t)}` : i === "overview" ? "/backend" : `/backend?section=${i}`;
      location.pathname + location.search !== e && history.pushState(null, "", e), re();
    }
    function Ee(i) {
      g.value = 1, A.value = null, T.value = i;
    }
    function q(i) {
      fe(), A.value = null, b.value = i;
    }
    function de(i, t = "") {
      O(i), t && q(t);
    }
    async function x() {
      ye?.abort();
      const i = new AbortController();
      ye = i;
      const t = C.value;
      H.value = !0, _.value = "", u.value = null;
      try {
        const e = await N(ae.value, { page: g.value, pageSize: Be, q: B.value, tier: K.value, role: Q.value, status: W.value, action: G.value, month: X.value, group: Y.value, direction: ee.value }, { signal: i.signal });
        if (i.signal.aborted) return;
        if (u.value = e, t && !M.value) {
          const o = await N("users/" + t, {}, { signal: i.signal });
          i.signal.aborted || (M.value = o.user);
        }
        ae.value === "mcp" && (ce.value = e.listed || []), e.state?.status === "running" && lt();
      } catch (e) {
        i.signal.aborted || (_.value = e.message);
      } finally {
        i.signal.aborted || (H.value = !1);
      }
    }
    function lt() {
      clearTimeout(ie), ie = setTimeout(x, 1200);
    }
    xe([ae, g, K, Q, W, G, X, Y, ee], () => {
      clearTimeout(ie), x();
    }), xe(B, () => {
      g.value = 1, clearTimeout(ge), ge = setTimeout(x, 220);
    }), vt(() => {
      re(), ae.value === "overview" && x(), window.addEventListener("popstate", re);
    }), ct(() => {
      window.removeEventListener("popstate", re), ye?.abort(), oe?.abort(), clearTimeout(ie), clearTimeout(ge);
    });
    async function he(i, t, e = {}) {
      oe?.abort();
      const o = new AbortController();
      oe = o, A.value = { title: t, value: null }, te.value = "", ve.value = !0;
      try {
        const p = await N(i, e, { signal: o.signal });
        o.signal.aborted || (A.value = { title: t, value: p });
      } catch (p) {
        o.signal.aborted || (te.value = p.message);
      } finally {
        o.signal.aborted || (ve.value = !1);
      }
    }
    function Me() {
      oe?.abort(), A.value = null, te.value = "";
    }
    function qe(i) {
      return `users/${C.value}/photos/${encodeURIComponent(i.id)}`;
    }
    function at(i) {
      return "/api/admin/" + qe(i) + "?kind=" + i.kind + "&image=1";
    }
    async function je(i, t, e) {
      if (!f.value && !(t === "disabled" && !window.confirm(e ? "禁用这个账号？账号会失去登录与同步权限。" : "重新启用这个账号？"))) {
        f.value = !0, _.value = "";
        try {
          const o = await N(`users/${i.id}/${t}`, {}, { method: "POST", body: { [t]: e } });
          M.value?.id === i.id && (M.value = o.user), await x();
        } catch (o) {
          _.value = o.message;
        } finally {
          f.value = !1;
        }
      }
    }
    async function nt(i) {
      if (!f.value) {
        f.value = !0, _.value = "";
        try {
          await N("evaluate/" + i, {}, { method: "POST" }), await x();
        } catch (t) {
          _.value = t.message;
        } finally {
          f.value = !1;
        }
      }
    }
    async function st(i) {
      if (!f.value) {
        f.value = !0, _.value = "", F.value = null;
        try {
          const t = {};
          for (const [o, p] of Object.entries(i.inputSchema.properties)) {
            const E = (ue.value[i.name]?.[o] || "").trim();
            E && (t[o] = p.type === "string" ? E : JSON.parse(E));
          }
          F.value = await N("mcp/call", { name: i.name, args: JSON.stringify(t) });
          const e = F.value?.content?.[0]?.text;
          !F.value.isError && e && (F.value = JSON.parse(e));
        } catch (t) {
          _.value = t.message;
        } finally {
          f.value = !1;
        }
      }
    }
    function Oe(i, t, e) {
      (ue.value[i] ??= {})[t] = e;
    }
    async function ut() {
      if (!(f.value || !window.confirm("下载包含账号和业务数据的备份？请妥善保管。"))) {
        f.value = !0, _.value = "";
        try {
          const i = await N("system/backup"), t = URL.createObjectURL(i), e = document.createElement("a");
          e.href = t, e.download = "weiheng-data.zip", e.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
        } catch (i) {
          _.value = i.message;
        } finally {
          f.value = !1;
        }
      }
    }
    async function ot() {
      if (!f.value) {
        f.value = !0, _.value = "", le.value = null;
        try {
          le.value = await N("selfcheck");
        } catch (i) {
          _.value = i.message;
        } finally {
          f.value = !1;
        }
      }
    }
    const it = S(["users", "总用户"], ["newToday", "今日新增"], ["workspaces", "工作区"], ["chats", "对话线程"], ["photos", "账号照片"], ["aiToday", "今日 AI 请求"]), Ue = L(() => Math.max(1, ...(u.value?.trend || []).flatMap((i) => [i.registrations, i.aiCalls]))), rt = L(() => Object.entries(u.value?.tiers || {}).map(([i, t]) => ({ id: i, ...t, total: u.value?.distribution?.[i] ?? 0 })));
    return (i, t) => (n(), s("section", Ct, [
      l("aside", ht, [
        t[39] || (t[39] = l("strong", null, "维衡 AI · 后端管理", -1)),
        l("nav", null, [
          (n(), s(d, null, k(j, (e, o) => l("button", {
            key: o,
            type: "button",
            "aria-current": y.value === o ? "page" : void 0,
            onClick: (p) => O(o)
          }, a(e), 9, At)), 64))
        ]),
        l("button", {
          type: "button",
          onClick: t[0] || (t[0] = (e) => i.$emit("exit"))
        }, "返回营养工作台")
      ]),
      l("div", $t, [
        l("div", wt, [
          c("后端管理 / " + a(j[y.value]), 1),
          C.value ? (n(), s(d, { key: 0 }, [
            c(" / 用户详情")
          ], 64)) : r("", !0)
        ]),
        l("header", _t, [
          l("h1", null, a(C.value ? M.value?.email || "用户详情" : j[y.value]), 1),
          l("button", {
            type: "button",
            disabled: H.value,
            onClick: x
          }, "刷新", 8, St)
        ]),
        _.value ? (n(), s("p", It, a(_.value), 1)) : r("", !0),
        H.value ? (n(), s("p", Tt, "正在读取…")) : r("", !0),
        pe.value || y.value === "membership" ? (n(), s("div", Rt, [
          U(l("input", {
            "onUpdate:modelValue": t[1] || (t[1] = (e) => B.value = e),
            placeholder: "按邮箱搜索",
            "aria-label": "按邮箱搜索"
          }, null, 512), [
            [Ae, B.value]
          ]),
          U(l("select", {
            "onUpdate:modelValue": t[2] || (t[2] = (e) => K.value = e),
            "aria-label": "会员档位",
            onChange: t[3] || (t[3] = (e) => g.value = 1)
          }, [
            t[40] || (t[40] = l("option", { value: "" }, "所有档位", -1)),
            (n(!0), s(d, null, k(be.value, (e, o) => (n(), s("option", {
              key: o,
              value: o
            }, a(e.label), 9, Et))), 128))
          ], 544), [
            [Z, K.value]
          ]),
          pe.value ? U((n(), s("select", {
            key: 0,
            "onUpdate:modelValue": t[4] || (t[4] = (e) => Q.value = e),
            "aria-label": "账号角色",
            onChange: t[5] || (t[5] = (e) => g.value = 1)
          }, [...t[41] || (t[41] = [
            l("option", { value: "" }, "所有角色", -1),
            l("option", { value: "user" }, "用户", -1),
            l("option", { value: "judge" }, "评委", -1)
          ])], 544)), [
            [Z, Q.value]
          ]) : r("", !0)
        ])) : r("", !0),
        y.value === "overview" && u.value ? (n(), s(d, { key: 3 }, [
          u.value.quality ? (n(), s("section", Mt, [
            t[46] || (t[46] = l("h2", null, "质量卡", -1)),
            l("div", qt, [
              l("div", null, [
                t[42] || (t[42] = l("small", null, "RAG Hit@1 / 负样本拒检率", -1)),
                l("strong", null, a(u.value.quality.rag ? _e(u.value.quality.rag.hitAt1) + " / " + _e(u.value.quality.rag.negativeRejectionRate) : "未生成"), 1),
                l("button", {
                  onClick: t[6] || (t[6] = (e) => de("rag"))
                }, "查看 RAG 报告")
              ]),
              l("div", null, [
                t[43] || (t[43] = l("small", null, "Agent 成功率 / 修复率", -1)),
                l("strong", null, a(u.value.quality.agent.total ? ne(u.value.quality.agent.successes, u.value.quality.agent.total) + " / " + ne(u.value.quality.agent.repaired, u.value.quality.agent.total) : "未生成"), 1),
                l("button", {
                  onClick: t[7] || (t[7] = (e) => de("agent"))
                }, "查看运行监控")
              ]),
              l("div", null, [
                t[44] || (t[44] = l("small", null, "同题 A/B 对照", -1)),
                l("p", null, a(u.value.quality.ab || "未生成"), 1),
                l("button", {
                  onClick: t[8] || (t[8] = (e) => de("rag", "ab"))
                }, "查看对照实验")
              ]),
              l("div", null, [
                t[45] || (t[45] = l("small", null, "知识库证据条数", -1)),
                l("strong", null, a(u.value.quality.evidenceCount), 1),
                l("button", {
                  onClick: t[9] || (t[9] = (e) => de("foods", "evidence"))
                }, "查看证据库")
              ])
            ])
          ])) : r("", !0),
          l("div", jt, [
            (n(!0), s(d, null, k(h(it), (e) => (n(), s("div", {
              key: e.key
            }, [
              l("small", null, a(e.label), 1),
              l("strong", null, a(u.value[e.key]), 1)
            ]))), 128)),
            u.value.photoEvidence ? (n(), s("div", Ot, [
              t[47] || (t[47] = l("small", null, "实测证据照片（有候选 / 已试跑）", -1)),
              l("strong", null, a(u.value.photoEvidence.recognized) + " / " + a(u.value.photoEvidence.attempted), 1),
              t[48] || (t[48] = l("a", { href: "/docs/PHOTO_EVALUATION.md" }, "查看照片实测", -1))
            ])) : r("", !0)
          ]),
          l("section", Ut, [
            t[49] || (t[49] = l("h2", null, "近 14 日趋势 · 北京时间", -1)),
            l("div", Pt, [
              l("div", xt, [
                (n(!0), s(d, null, k(u.value.trend, (e) => (n(), s("div", {
                  key: e.date,
                  "aria-label": `${e.date} 注册 ${e.registrations}，AI 请求 ${e.aiCalls}`,
                  title: `注册 ${e.registrations} · AI 请求 ${e.aiCalls}`
                }, [
                  l("div", Nt, [
                    l("i", {
                      style: Le({ height: e.registrations / Ue.value * 100 + "%" })
                    }, null, 4),
                    l("i", {
                      style: Le({ height: e.aiCalls / Ue.value * 100 + "%" })
                    }, null, 4)
                  ]),
                  l("small", null, a(e.date.slice(5)), 1)
                ], 8, Lt))), 128))
              ])
            ]),
            t[50] || (t[50] = l("p", { class: "admin-legend" }, [
              l("span", null, "注册数"),
              l("span", null, "AI 请求数")
            ], -1))
          ]),
          l("section", Vt, [
            t[58] || (t[58] = l("h2", null, "系统状态", -1)),
            l("dl", Bt, [
              t[51] || (t[51] = l("dt", null, "模型配置", -1)),
              l("dd", null, a(u.value.status.configured ? "已配置" : "未配置"), 1),
              t[52] || (t[52] = l("dt", null, "文字 / 视觉模型", -1)),
              l("dd", null, a(u.value.status.textModel) + " / " + a(u.value.status.visionModel), 1),
              t[53] || (t[53] = l("dt", null, "目录版本", -1)),
              l("dd", null, a(u.value.status.dataVersion), 1),
              t[54] || (t[54] = l("dt", null, "本地证据", -1)),
              l("dd", null, a(u.value.status.evidenceCount) + " 条", 1),
              t[55] || (t[55] = l("dt", null, "MCP", -1)),
              l("dd", null, a(u.value.status.mcp ? "可用" : "不可用"), 1),
              t[56] || (t[56] = l("dt", null, "数据文件总大小", -1)),
              l("dd", null, a(we(u.value.files.reduce((e, o) => e + o.bytes, 0))), 1),
              t[57] || (t[57] = l("dt", null, "会员分布", -1)),
              l("dd", null, a(Object.entries(u.value.tiers).map(([e, o]) => ke(e) + " " + o + " 人").join(" · ")), 1)
            ])
          ])
        ], 64)) : r("", !0),
        pe.value && u.value ? (n(), z(I, {
          key: 4,
          columns: h(De),
          rows: $.value
        }, {
          role: v(({ row: e }) => [
            c(a(Re[e.role] || e.role), 1)
          ]),
          tier: v(({ row: e }) => [
            l("select", {
              "aria-label": "调整 " + e.email + " 的档位",
              value: e.tier,
              disabled: f.value,
              onChange: (o) => je(e, "tier", o.target.value)
            }, [
              (n(!0), s(d, null, k(be.value, (o, p) => (n(), s("option", {
                key: p,
                value: p
              }, a(o.label), 9, zt))), 128))
            ], 40, Ft)
          ]),
          createdAt: v(({ row: e }) => [
            c(a(w(e.createdAt)), 1)
          ]),
          lastActiveAt: v(({ row: e }) => [
            c(a(w(e.lastActiveAt)), 1)
          ]),
          controls: v(({ row: e }) => [
            l("div", Dt, [
              l("button", {
                type: "button",
                onClick: (o) => O("users", e.id)
              }, "查看详情", 8, Jt),
              l("button", {
                type: "button",
                disabled: f.value,
                onClick: (o) => je(e, "disabled", !e.disabled)
              }, a(e.disabled ? "启用" : "禁用"), 9, Gt)
            ])
          ]),
          _: 1
        }, 8, ["columns", "rows"])) : r("", !0),
        C.value ? (n(), s(d, { key: 5 }, [
          l("div", Ht, [
            l("button", {
              type: "button",
              onClick: t[10] || (t[10] = (e) => O("users"))
            }, "返回用户列表"),
            M.value ? (n(), s("span", Zt, a(Re[M.value.role]) + " · " + a(ke(M.value.tier)) + " · " + a(M.value.disabled ? "已禁用" : "已启用"), 1)) : r("", !0)
          ]),
          l("nav", Kt, [
            (n(), s(d, null, k(J, (e, o) => l("button", {
              key: o,
              "aria-pressed": T.value === o,
              onClick: (p) => Ee(o)
            }, a(e), 9, Qt)), 64))
          ]),
          T.value === "profile" && u.value ? (n(), s(d, { key: 0 }, [
            u.value.profile ? (n(), s("dl", Wt, [
              (n(!0), s(d, null, k(u.value.profile, (e, o) => (n(), s(d, { key: o }, [
                l("dt", null, a(tt[o] || o), 1),
                l("dd", null, a(e ?? "—"), 1)
              ], 64))), 128))
            ])) : (n(), s("div", Xt, [
              t[59] || (t[59] = l("p", null, "该账号还未同步档案，可切换账号查看。", -1)),
              l("button", {
                onClick: t[11] || (t[11] = (e) => O("users"))
              }, "返回用户列表")
            ])),
            u.value.preferences ? (n(), s("p", Yt, "偏好：" + a(u.value.preferences), 1)) : r("", !0),
            u.value.flags.length ? (n(), s("p", el, "备注标记：" + a(u.value.flags.join("、")), 1)) : r("", !0)
          ], 64)) : r("", !0),
          T.value === "records" ? (n(), s(d, { key: 1 }, [
            l("label", null, [
              t[60] || (t[60] = c("按月筛选 ", -1)),
              U(l("input", {
                "onUpdate:modelValue": t[12] || (t[12] = (e) => X.value = e),
                type: "month",
                onChange: t[13] || (t[13] = (e) => g.value = 1)
              }, null, 544), [
                [Ae, X.value]
              ])
            ]),
            u.value ? (n(), z(I, {
              key: 0,
              columns: h(He),
              rows: $.value
            }, {
              entries: v(({ row: e }) => [
                e.entries?.length ? (n(), s("ul", tl, [
                  (n(!0), s(d, null, k(e.entries, (o, p) => (n(), s("li", {
                    key: o.id || p
                  }, [
                    c(a(o.name || o.foodId) + " · " + a(o.grams) + " 克 · " + a(Ye[o.meal] || o.meal || "未分类") + " · " + a(et[o.source] || o.source || "未标明来源") + " ", 1),
                    o.updatedAt || o.createdAt ? (n(), s("small", ll, " · " + a(w(o.updatedAt || o.createdAt)), 1)) : r("", !0)
                  ]))), 128))
                ])) : e.foods ? (n(), s("dl", al, [
                  (n(!0), s(d, null, k(e.foods, (o, p) => (n(), s(d, { key: p }, [
                    l("dt", null, a(p), 1),
                    l("dd", null, a(o) + " 克", 1)
                  ], 64))), 128))
                ])) : (n(), s("span", nl, "—"))
              ]),
              updatedAt: v(({ row: e }) => [
                c(a(w(e.updatedAt || e.savedAt || e.createdAt)), 1)
              ]),
              _: 1
            }, 8, ["columns", "rows"])) : r("", !0)
          ], 64)) : r("", !0),
          T.value === "chats" && u.value ? (n(), s(d, { key: 2 }, [
            $.value.length ? r("", !0) : (n(), s("div", sl, [
              t[61] || (t[61] = l("p", null, "该账号还未同步对话，可切换账号查看。", -1)),
              l("button", {
                onClick: t[14] || (t[14] = (e) => O("users"))
              }, "返回用户列表")
            ])),
            (n(!0), s(d, null, k($.value, (e) => (n(), s("details", {
              key: e.id,
              class: "admin-panel"
            }, [
              l("summary", null, a(w(e.createdAt)) + " · " + a(e.messages?.length || 0) + " 条消息", 1),
              (n(!0), s(d, null, k(e.messages, (o) => (n(), s("div", {
                key: o.id,
                class: "admin-message"
              }, [
                l("small", null, a(o.role === "user" ? "用户" : "维衡 AI") + " · " + a(w(o.createdAt)), 1),
                l("p", null, a(o.content), 1)
              ]))), 128))
            ]))), 128))
          ], 64)) : r("", !0),
          T.value === "photos" && u.value ? (n(), s(d, { key: 3 }, [
            $.value.length ? r("", !0) : (n(), s("div", ul, [...t[62] || (t[62] = [
              l("p", null, "该用户尚未同步照片。可查看项目实测样本。", -1),
              l("a", { href: "/docs/PHOTO_EVALUATION.md" }, "查看照片实测", -1)
            ])])),
            l("div", ol, [
              (n(!0), s(d, null, k($.value, (e) => (n(), s("button", {
                key: e.kind + e.id,
                onClick: (o) => he(qe(e), e.name || "照片", { kind: e.kind })
              }, [
                l("img", {
                  src: at(e),
                  alt: "",
                  loading: "lazy"
                }, null, 8, rl),
                l("span", null, a(e.name || "照片"), 1),
                l("small", null, a(e.date || w(e.createdAt)), 1)
              ], 8, il))), 128))
            ])
          ], 64)) : r("", !0),
          T.value === "usage" && u.value ? (n(), s(d, { key: 4 }, [
            l("p", null, [
              t[63] || (t[63] = c("当前余额 ", -1)),
              l("strong", null, a(u.value.credits.balance) + " 分", 1)
            ]),
            t[64] || (t[64] = l("h2", null, "最近积分流水", -1)),
            D(I, {
              columns: h(Ie).filter((e) => e.key !== "email"),
              rows: u.value.credits.ledger
            }, {
              at: v(({ row: e }) => [
                c(a(w(e.at)), 1)
              ]),
              reason: v(({ row: e }) => [
                c(a(h(Ve)[e.reason] || e.reason), 1)
              ]),
              delta: v(({ row: e }) => [
                c(a(e.delta > 0 ? "+" : "") + a(e.delta), 1)
              ]),
              _: 1
            }, 8, ["columns", "rows"]),
            t[65] || (t[65] = l("h2", null, "账号审计", -1)),
            D(I, {
              columns: h(Se),
              rows: $.value
            }, {
              at: v(({ row: e }) => [
                c(a(w(e.at)), 1)
              ]),
              action: v(({ row: e }) => [
                c(a(se[e.action] || e.action), 1)
              ]),
              actorEmail: v(({ row: e }) => [
                c(a(e.actorEmail || e.actorId), 1)
              ]),
              _: 1
            }, 8, ["columns", "rows"])
          ], 64)) : r("", !0)
        ], 64)) : r("", !0),
        y.value === "agent" ? (n(), s(d, { key: 6 }, [
          l("nav", dl, [
            l("button", {
              "aria-pressed": !b.value,
              onClick: t[15] || (t[15] = (e) => q(""))
            }, "Agent 运行", 8, vl),
            l("button", {
              "aria-pressed": b.value === "ai-usage",
              onClick: t[16] || (t[16] = (e) => q("ai-usage"))
            }, "AI 请求", 8, cl)
          ]),
          b.value ? u.value ? (n(), z(I, {
            key: 1,
            columns: h(Ge),
            rows: $.value
          }, {
            at: v(({ row: e }) => [
              c(a(w(e.at)), 1)
            ]),
            success: v(({ row: e }) => [
              c(a(e.success ? "成功" : "失败"), 1)
            ]),
            _: 1
          }, 8, ["columns", "rows"])) : r("", !0) : (n(), s(d, { key: 0 }, [
            u.value?.stats ? (n(), s("div", pl, [
              l("div", null, [
                t[66] || (t[66] = l("small", null, "总运行", -1)),
                l("strong", null, a(u.value.stats.total), 1)
              ]),
              l("div", null, [
                t[67] || (t[67] = l("small", null, "成功率", -1)),
                l("strong", null, a(ne(u.value.stats.successes, u.value.stats.total)), 1)
              ]),
              l("div", null, [
                t[68] || (t[68] = l("small", null, "平均耗时", -1)),
                l("strong", null, a(u.value.stats.averageMs == null ? "—" : Math.round(u.value.stats.averageMs) + " ms"), 1)
              ]),
              l("div", null, [
                t[69] || (t[69] = l("small", null, "修复触发率", -1)),
                l("strong", null, a(ne(u.value.stats.repaired, u.value.stats.total)), 1)
              ])
            ])) : r("", !0),
            U(l("select", {
              "onUpdate:modelValue": t[17] || (t[17] = (e) => W.value = e),
              "aria-label": "运行结果筛选",
              onChange: t[18] || (t[18] = (e) => g.value = 1)
            }, [...t[70] || (t[70] = [
              l("option", { value: "" }, "全部结果", -1),
              l("option", { value: "success" }, "成功", -1),
              l("option", { value: "failure" }, "失败", -1),
              l("option", { value: "repaired" }, "有修复", -1)
            ])], 544), [
              [Z, W.value]
            ]),
            u.value ? (n(), z(I, {
              key: 1,
              columns: h(Je),
              rows: $.value
            }, {
              empty: v(() => [
                l("span", null, a(u.value.stats?.total ? "当前筛选没有匹配的 Agent 运行。" : "还没有 Agent 运行。"), 1),
                u.value.stats?.total ? (n(), s("button", {
                  key: 0,
                  onClick: Ce
                }, "清除筛选并刷新")) : (n(), s("button", {
                  key: 1,
                  onClick: t[19] || (t[19] = (e) => i.$emit("navigate", "mealplan"))
                }, "去膳食方案生成"))
              ]),
              at: v(({ row: e }) => [
                c(a(w(e.at)), 1)
              ]),
              durationMs: v(({ row: e }) => [
                c(a(e.durationMs) + " ms", 1)
              ]),
              success: v(({ row: e }) => [
                c(a(e.success ? "成功" : "失败"), 1)
              ]),
              controls: v(({ row: e }) => [
                l("button", {
                  onClick: (o) => he("agent/" + e.id, "Agent 运行明细")
                }, "查看", 8, ml)
              ]),
              _: 1
            }, 8, ["columns", "rows"])) : r("", !0)
          ], 64))
        ], 64)) : r("", !0),
        y.value === "rag" ? (n(), s(d, { key: 7 }, [
          l("nav", bl, [
            l("button", {
              "aria-pressed": !b.value,
              onClick: t[20] || (t[20] = (e) => q(""))
            }, "RAG 报告", 8, kl),
            l("button", {
              "aria-pressed": b.value === "ab",
              onClick: t[21] || (t[21] = (e) => q("ab"))
            }, "对照实验", 8, yl),
            l("button", {
              "aria-pressed": b.value === "mcp",
              onClick: t[22] || (t[22] = (e) => q("mcp"))
            }, "MCP 实测", 8, gl)
          ]),
          u.value && b.value !== "mcp" ? (n(), s(d, { key: 0 }, [
            l("div", fl, [
              l("button", {
                disabled: f.value || u.value.state?.status === "running",
                onClick: t[23] || (t[23] = (e) => nt(ae.value))
              }, "立即运行", 8, Cl),
              l("span", null, a(u.value.state?.status === "running" ? "正在生成…" : u.value.state?.status === "failed" ? "上次运行失败" : u.value.available ? w(u.value.generatedAt) : "未生成"), 1)
            ]),
            u.value.kind ? (n(), s("p", hl, a(u.value.kind), 1)) : r("", !0),
            b.value === "ab" && u.value.available ? (n(), s("section", Al, [
              t[71] || (t[71] = l("h2", null, "有无检索证据 · 同题实测", -1)),
              l("p", null, a(u.value.conclusion || "未生成真实模型对照"), 1),
              u.value.live?.completePairs ? (n(), s("p", $l, "模型 " + a(u.value.live.model) + " · 完整配对 " + a(u.value.live.completePairs) + " / " + a(u.value.live.plannedPairs) + " · " + a(w(u.value.live.generatedAt)), 1)) : r("", !0),
              t[72] || (t[72] = l("a", { href: "/docs/AB_EVALUATION.md" }, "查看完整对照报告", -1))
            ])) : r("", !0),
            u.value.metrics ? (n(), s("div", wl, [
              (n(!0), s(d, null, k(u.value.metrics, (e, o) => (n(), s("div", { key: o }, [
                l("small", null, a(Te[o] || o), 1),
                typeof e != "object" ? (n(), s("strong", _l, a(e ?? "—"), 1)) : (n(), s("dl", Sl, [
                  (n(!0), s(d, null, k(e, (p, E) => (n(), s(d, { key: E }, [
                    l("dt", null, a(Te[E] || E), 1),
                    l("dd", null, a(p == null ? "—" : (p * 100).toFixed(1) + "%"), 1)
                  ], 64))), 128))
                ]))
              ]))), 128))
            ])) : r("", !0),
            u.value.available ? (n(), z(I, {
              key: 3,
              columns: b.value === "ab" ? h(We) : h(Qe),
              rows: $.value
            }, null, 8, ["columns", "rows"])) : r("", !0)
          ], 64)) : r("", !0),
          u.value && b.value === "mcp" ? (n(), s(d, { key: 1 }, [
            ce.value.length ? r("", !0) : (n(), s("div", Il, [
              t[73] || (t[73] = l("p", null, "当前没有可调用的 MCP 工具。", -1)),
              l("button", {
                onClick: t[24] || (t[24] = (e) => O("system"))
              }, "去系统页自检")
            ])),
            (n(!0), s(d, null, k(ce.value, (e) => (n(), s("form", {
              key: e.name,
              class: "admin-panel",
              onSubmit: pt((o) => st(e), ["prevent"])
            }, [
              l("h2", null, a(e.name), 1),
              l("p", null, a(e.description), 1),
              l("div", Rl, [
                (n(!0), s(d, null, k(e.inputSchema.properties, (o, p) => (n(), s("label", { key: p }, [
                  c(a(p), 1),
                  o.type === "array" || o.type === "object" ? (n(), s("textarea", {
                    key: 0,
                    required: e.inputSchema.required.includes(p),
                    placeholder: o.type === "array" ? "JSON 数组" : "JSON 对象",
                    value: ue.value[e.name]?.[p] || "",
                    onInput: (E) => Oe(e.name, p, E.target.value)
                  }, null, 40, El)) : (n(), s("input", {
                    key: 1,
                    type: o.type === "integer" ? "number" : "text",
                    required: e.inputSchema.required.includes(p),
                    value: ue.value[e.name]?.[p] || "",
                    onInput: (E) => Oe(e.name, p, E.target.value)
                  }, null, 40, Ml))
                ]))), 128)),
                l("button", { disabled: f.value }, "调用", 8, ql)
              ])
            ], 40, Tl))), 128)),
            F.value ? (n(), s("pre", jl, [
              (n(!0), s(d, null, k(ze.value, ({ part: e, kind: o }, p) => (n(), s("span", {
                key: p,
                class: mt("json-" + o)
              }, a(e), 3))), 128))
            ])) : r("", !0)
          ], 64)) : r("", !0)
        ], 64)) : r("", !0),
        y.value === "membership" ? (n(), s(d, { key: 8 }, [
          l("nav", Ol, [
            l("button", {
              "aria-pressed": !b.value,
              onClick: t[25] || (t[25] = (e) => q(""))
            }, "会员积分余额", 8, Ul),
            l("button", {
              "aria-pressed": !!b.value,
              onClick: t[26] || (t[26] = (e) => q("membership/ledger"))
            }, "积分流水查询", 8, Pl)
          ]),
          u.value && !b.value ? (n(), s(d, { key: 0 }, [
            l("div", xl, [
              l("div", null, [
                t[74] || (t[74] = l("small", null, "今日领取账号与游客 · 北京时间", -1)),
                l("strong", null, a(u.value.claimedToday), 1)
              ]),
              l("div", null, [
                t[75] || (t[75] = l("small", null, "本月发放积分", -1)),
                l("strong", null, a(u.value.monthlyIssued), 1)
              ])
            ]),
            t[76] || (t[76] = l("h2", null, "档位权益与人数", -1)),
            D(I, {
              columns: S(["label", "档位"], ["dailyClaim", "每日领取"], ["monthlyGrant", "每月发放"], ["total", "账号数"]),
              rows: rt.value
            }, null, 8, ["columns", "rows"]),
            t[77] || (t[77] = l("h2", null, "账号积分余额", -1)),
            D(I, {
              columns: h(Xe),
              rows: $.value
            }, {
              tier: v(({ row: e }) => [
                c(a(ke(e.tier)), 1)
              ]),
              controls: v(({ row: e }) => [
                l("button", {
                  onClick: (o) => {
                    O("users", e.id), Ee("usage");
                  }
                }, "查看积分与审计", 8, Ll)
              ]),
              _: 1
            }, 8, ["columns", "rows"]),
            l("button", {
              onClick: t[27] || (t[27] = (e) => {
                O("audit"), G.value = "user-tier";
              })
            }, "查看档位变更记录")
          ], 64)) : r("", !0),
          b.value ? (n(), s(d, { key: 1 }, [
            U(l("select", {
              "onUpdate:modelValue": t[28] || (t[28] = (e) => ee.value = e),
              "aria-label": "流水类型",
              onChange: t[29] || (t[29] = (e) => g.value = 1)
            }, [...t[78] || (t[78] = [
              Ne('<option value="" data-v-e02dde5c>全部流水</option><option value="grants" data-v-e02dde5c>积分发放</option><option value="spend" data-v-e02dde5c>积分消耗</option><option value="refund" data-v-e02dde5c>失败退回</option><option value="topup" data-v-e02dde5c>微信充值</option>', 5)
            ])], 544), [
              [Z, ee.value]
            ]),
            u.value ? (n(), z(I, {
              key: 0,
              columns: h(Ie),
              rows: $.value
            }, {
              at: v(({ row: e }) => [
                c(a(w(e.at)), 1)
              ]),
              reason: v(({ row: e }) => [
                c(a(h(Ve)[e.reason] || e.reason), 1)
              ]),
              delta: v(({ row: e }) => [
                c(a(e.delta > 0 ? "+" : "") + a(e.delta), 1)
              ]),
              _: 1
            }, 8, ["columns", "rows"])) : r("", !0)
          ], 64)) : r("", !0)
        ], 64)) : r("", !0),
        y.value === "foods" ? (n(), s(d, { key: 9 }, [
          l("nav", Nl, [
            l("button", {
              "aria-pressed": !b.value,
              onClick: t[30] || (t[30] = (e) => q(""))
            }, "食物目录", 8, Vl),
            l("button", {
              "aria-pressed": b.value === "evidence",
              onClick: t[31] || (t[31] = (e) => q("evidence"))
            }, "证据库", 8, Bl)
          ]),
          l("div", Fl, [
            U(l("input", {
              "onUpdate:modelValue": t[32] || (t[32] = (e) => B.value = e),
              placeholder: "搜索",
              "aria-label": "搜索内容"
            }, null, 512), [
              [Ae, B.value]
            ]),
            !b.value && u.value ? U((n(), s("select", {
              key: 0,
              "onUpdate:modelValue": t[33] || (t[33] = (e) => Y.value = e),
              "aria-label": "食物分类",
              onChange: t[34] || (t[34] = (e) => g.value = 1)
            }, [
              t[79] || (t[79] = l("option", { value: "" }, "全部分类", -1)),
              (n(!0), s(d, null, k(u.value.groups, (e) => (n(), s("option", {
                key: e.id,
                value: e.id
              }, a(e.label) + "（" + a(e.total) + "）", 9, zl))), 128))
            ], 544)), [
              [Z, Y.value]
            ]) : r("", !0)
          ]),
          u.value && !b.value ? (n(), s(d, { key: 0 }, [
            l("p", null, "目录版本 " + a(u.value.version) + " · 匹配 " + a(u.value.total) + " 条", 1),
            D(I, {
              columns: h(Ze),
              rows: $.value
            }, {
              source: v(({ row: e }) => [
                c(a(e.source?.name || "未标注"), 1)
              ]),
              controls: v(({ row: e }) => [
                l("button", {
                  onClick: (o) => he("foods/" + encodeURIComponent(e.id), e.name)
                }, "查看完整数据", 8, Dl)
              ]),
              _: 1
            }, 8, ["columns", "rows"])
          ], 64)) : r("", !0),
          u.value && b.value === "evidence" ? (n(), s(d, { key: 1 }, [
            $.value.length ? r("", !0) : (n(), s("div", Jl, [
              t[80] || (t[80] = l("p", null, "未找到匹配证据，可清除关键词后重试。", -1)),
              l("button", { onClick: Ce }, "查看全部证据")
            ])),
            (n(!0), s(d, null, k($.value, (e) => (n(), s("details", {
              key: e.id,
              class: "admin-panel"
            }, [
              l("summary", null, a(e.title), 1),
              l("p", null, a(e.summary), 1),
              l("p", null, "适用范围：" + a(e.scope), 1),
              e.reference?.url ? (n(), s("a", {
                key: 0,
                href: e.reference.url,
                target: "_blank",
                rel: "noopener noreferrer"
              }, a(e.reference.title) + " · " + a(e.reference.version), 9, Gl)) : r("", !0)
            ]))), 128))
          ], 64)) : r("", !0)
        ], 64)) : r("", !0),
        y.value === "audit" ? (n(), s(d, { key: 10 }, [
          U(l("select", {
            "onUpdate:modelValue": t[35] || (t[35] = (e) => G.value = e),
            "aria-label": "审计动作筛选",
            onChange: t[36] || (t[36] = (e) => g.value = 1)
          }, [...t[81] || (t[81] = [
            Ne('<option value="" data-v-e02dde5c>所有动作</option><option value="user-view" data-v-e02dde5c>查看个人数据</option><option value="user-tier" data-v-e02dde5c>切换档位</option><option value="user-disable" data-v-e02dde5c>禁用账号</option><option value="user-enable" data-v-e02dde5c>启用账号</option><option value="evaluation" data-v-e02dde5c>运行评估</option><option value="mcp-" data-v-e02dde5c>MCP 操作</option><option value="backup-" data-v-e02dde5c>备份</option>', 8)
          ])], 544), [
            [Z, G.value]
          ]),
          u.value ? (n(), z(I, {
            key: 0,
            columns: h(Se),
            rows: $.value
          }, {
            at: v(({ row: e }) => [
              c(a(w(e.at)), 1)
            ]),
            action: v(({ row: e }) => [
              c(a(se[e.action] || e.action), 1)
            ]),
            actorEmail: v(({ row: e }) => [
              c(a(e.actorEmail || e.actorId), 1)
            ]),
            targetEmail: v(({ row: e }) => [
              c(a(e.targetEmail || e.targetId || "—"), 1)
            ]),
            _: 1
          }, 8, ["columns", "rows"])) : r("", !0)
        ], 64)) : r("", !0),
        y.value === "system" && u.value ? (n(), s(d, { key: 11 }, [
          l("section", Hl, [
            t[85] || (t[85] = l("h2", null, "环境状态", -1)),
            l("dl", Zl, [
              t[82] || (t[82] = l("dt", null, "模型密钥", -1)),
              l("dd", null, a(u.value.checks.modelConfigured ? "已配置" : "未配置"), 1),
              t[83] || (t[83] = l("dt", null, "SMTP", -1)),
              l("dd", null, a(u.value.checks.smtpConfigured ? "已配置" : "未配置"), 1),
              t[84] || (t[84] = l("dt", null, "评委演示账号", -1)),
              l("dd", null, a(u.value.checks.judgeAccountEnabled ? "已启用" : "未启用"), 1)
            ])
          ]),
          l("section", Kl, [
            l("div", Ql, [
              t[86] || (t[86] = l("h2", null, "一键自检", -1)),
              l("button", {
                disabled: f.value,
                onClick: ot
              }, "运行自检", 8, Wl)
            ]),
            le.value ? (n(), s(d, { key: 1 }, [
              l("p", Yl, "检查时间 " + a(w(le.value.checkedAt)), 1),
              D(I, {
                columns: S(["label", "检查项"], ["status", "状态"], ["detail", "结果"], ["advice", "建议"]),
                rows: le.value.checks
              }, null, 8, ["columns", "rows"])
            ], 64)) : (n(), s("p", Xl, "检查报告、模型配置、证据记录和备份能力。"))
          ]),
          t[87] || (t[87] = l("h2", null, "数据文件", -1)),
          D(I, {
            columns: h(Ke),
            rows: u.value.files
          }, {
            bytes: v(({ row: e }) => [
              c(a(we(e.bytes)), 1)
            ]),
            _: 1
          }, 8, ["columns", "rows"]),
          t[88] || (t[88] = l("p", null, "备份包含业务数据的 SQLite 快照和服务端存储的照片，可用于核查。不含登录凭据。", -1)),
          l("button", {
            disabled: f.value,
            onClick: ut
          }, "下载数据备份 ZIP", 8, ea)
        ], 64)) : r("", !0),
        u.value?.total > 0 && y.value !== "overview" ? (n(), s("div", ta, [
          l("button", {
            disabled: g.value <= 1 || H.value,
            onClick: t[37] || (t[37] = (e) => g.value--)
          }, "上一页", 8, la),
          l("span", null, "第 " + a(g.value) + " / " + a($e.value) + " 页 · " + a(u.value.total) + " 条", 1),
          l("button", {
            disabled: g.value >= $e.value || H.value,
            onClick: t[38] || (t[38] = (e) => g.value++)
          }, "下一页", 8, aa)
        ])) : r("", !0),
        A.value ? (n(), s("section", na, [
          l("div", sa, [
            l("h2", null, a(A.value.title), 1),
            l("button", { onClick: Me }, "关闭明细")
          ]),
          ve.value ? (n(), s("p", ua, "正在加载…")) : r("", !0),
          te.value ? (n(), s("p", oa, a(te.value), 1)) : r("", !0),
          A.value.value?.dataUrl ? (n(), s(d, { key: 2 }, [
            l("img", {
              class: "admin-photo-large",
              alt: A.value.title,
              src: A.value.value.dataUrl
            }, null, 8, ia),
            t[90] || (t[90] = l("h3", null, "识别与录入", -1)),
            A.value.value.recognition || A.value.value.recordedEntries?.length ? (n(), s("pre", ra, a(me({ 识别结果: A.value.value.recognition, 已记录食物: A.value.value.recordedEntries })), 1)) : (n(), s("div", da, [
              t[89] || (t[89] = l("p", null, "没有匹配的已保存识别结果。", -1)),
              l("button", { onClick: Me }, "返回照片列表")
            ]))
          ], 64)) : A.value.value ? (n(), s("pre", va, a(me(A.value.value)), 1)) : r("", !0)
        ])) : r("", !0)
      ])
    ]));
  }
}, ka = /* @__PURE__ */ Fe(ca, [["__scopeId", "data-v-e02dde5c"]]);
export {
  ka as default
};

import { o as N, l as S, M as R, N as E, g as w, u as z, w as O, t as V, W as U, v as P, a as j, X as W, k as q, Y as H, Z as X } from "./useThemeTransition-mayUjcFC.js";
import { z as Y, o as n, d as s, g as B, e as a, t, u as p, F as x, f as M, n as F, p as $, j as h, a as y, I as Z, D as G, l as J, i as K, E as Q, r as T } from "./vue-runtime-DiGiuEPC.js";
const ee = ["aria-label"], ae = {
  class: "vb-intake-chart-axis vb-intake-chart-axis-left",
  "aria-hidden": "true"
}, te = { class: "vb-intake-chart-plot" }, le = { class: "vb-intake-chart-stage" }, ne = {
  key: 1,
  class: "vb-intake-chart-value vb-intake-chart-empty"
}, se = { class: "vb-intake-chart-label" }, ie = {
  class: "vb-intake-chart-axis vb-intake-chart-axis-right",
  "aria-hidden": "true"
}, ue = { class: "vb-intake-chart-note" }, oe = {
  key: 1,
  class: "vb-intake-grid"
}, re = { key: 0 }, de = { key: 0 }, ce = { class: "vb-intake-more" }, ve = { class: "vb-data-note" }, me = { key: 0 }, ye = { key: 1 }, pe = {
  key: 2,
  class: "vb-intake-more"
}, he = { key: 0 }, be = /* @__PURE__ */ Y({
  __name: "NutrientSummary",
  props: {
    entries: { default: () => [] },
    summary: { default: void 0 },
    targets: { default: null },
    compact: { type: Boolean, default: !1 },
    chart: { type: Boolean, default: !1 },
    details: { type: Boolean, default: !1 },
    estimating: { type: Boolean, default: !1 }
  },
  setup(c) {
    const b = c, u = y(() => b.summary || w(b.entries)), D = (i) => {
      const l = i?.range ? z(i.range) : i?.value;
      return l == null || !Number.isFinite(Number(l)) ? null : Number(l);
    }, g = (i) => i === null ? "暂无数据" : i.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), C = (i) => {
      if (!Number.isFinite(i) || i <= 0) return 1;
      const e = 10 ** Math.floor(Math.log10(i)) / 2, A = Math.ceil(i / e) * e;
      return A > i ? A : A + e;
    }, f = y(() => {
      const i = R.map((l) => {
        const e = u.value.totals[l.id], A = D(e);
        return {
          id: l.id,
          name: l.id === "carbs" ? "碳水" : l.name,
          unit: l.unit,
          value: A,
          total: e,
          axis: l.id === "energy" ? "energy" : "grams",
          tone: l.id === "energy" ? "energy" : l.id
        };
      });
      return [...i.filter((l) => l.axis === "grams"), ...i.filter((l) => l.axis === "energy")];
    }), I = y(() => {
      const i = f.value.find((e) => e.axis === "energy")?.value || 0, l = Math.max(0, ...f.value.filter((e) => e.axis === "grams").map((e) => e.value || 0));
      return { energy: C(i), grams: C(l) };
    }), k = (i, l) => i === null ? 0 : Math.min(82, i / l * 82), v = y(() => f.value.map((i) => `${i.name} ${g(i.value)} ${i.unit}`).join("；")), o = y(() => b.estimating ? "AI 正在分析" : f.value.some((l) => l.total.range) ? "含 AI 估算" : "记录内合计"), _ = (i) => i === "energy" ? b.targets?.tdee : b.targets?.macros?.find((l) => l.id === i)?.grams;
    return (i, l) => (n(), s("div", {
      class: B(["vb-nutrition-summary", { "is-compact": c.compact }])
    }, [
      c.chart ? (n(), s("div", {
        key: 0,
        class: "vb-intake-chart-shell",
        role: "img",
        "aria-label": `已记录营养摄入柱状图：${v.value}。热量使用 kcal 刻度，三大营养素使用 g 刻度。`
      }, [
        a("div", ae, [
          a("span", null, t(p(N)(I.value.grams)) + " g", 1),
          a("span", null, t(p(N)(I.value.grams / 2)) + " g", 1),
          l[0] || (l[0] = a("span", null, "0 g", -1))
        ]),
        a("div", te, [
          (n(!0), s(x, null, M(f.value, (e) => (n(), s("div", {
            key: e.id,
            class: "vb-intake-chart-item"
          }, [
            a("div", le, [
              e.value !== null ? (n(), s("span", {
                key: 0,
                class: "vb-intake-chart-value",
                style: F({ "--bar-height": `${k(e.value, I.value[e.axis])}%` })
              }, [
                $(t(g(e.value)), 1),
                a("small", null, t(e.unit), 1)
              ], 4)) : (n(), s("span", ne, t(c.estimating ? "估算中" : "暂无数据"), 1)),
              e.value !== null ? (n(), s("span", {
                key: 2,
                class: B(["vb-intake-chart-bar", e.tone]),
                style: F({ "--bar-height": `${k(e.value, I.value[e.axis])}%` })
              }, null, 6)) : h("", !0)
            ]),
            a("span", se, t(e.name), 1)
          ]))), 128))
        ]),
        a("div", ie, [
          a("span", null, t(p(N)(I.value.energy)) + " kcal", 1),
          a("span", null, t(p(N)(I.value.energy / 2)) + " kcal", 1),
          l[1] || (l[1] = a("span", null, "0 kcal", -1))
        ]),
        a("p", ue, t(o.value), 1)
      ], 8, ee)) : (n(), s("div", oe, [
        (n(!0), s(x, null, M(p(R), (e) => (n(), s("div", {
          key: e.id
        }, [
          a("span", null, t(e.id === "carbs" ? "碳水" : e.name), 1),
          a("strong", null, [
            $(t(c.estimating && u.value.totals[e.id].value === null && !u.value.totals[e.id].range ? "正在估算…" : p(S)(u.value.totals[e.id])), 1),
            u.value.totals[e.id].value != null || u.value.totals[e.id].range ? (n(), s("small", re, t(e.unit), 1)) : h("", !0)
          ]),
          a("small", null, t(c.estimating && u.value.totals[e.id].value === null && !u.value.totals[e.id].range ? "AI正在分析已识别食物" : u.value.totals[e.id].range ? "含AI估算" : u.value.totals[e.id].value === null ? "" : u.value.totals[e.id].complete ? "记录内合计" : ""), 1),
          _(e.id) ? (n(), s("small", de, "目标 " + t(p(N)(_(e.id))) + " " + t(e.unit), 1)) : h("", !0)
        ]))), 128))
      ])),
      a("details", ce, [
        l[2] || (l[2] = a("summary", null, "查看计算依据", -1)),
        a("p", ve, "按可食部重量计算 · " + t(c.estimating ? "AI正在估算缺失的能量与三大营养素。" : `${u.value.knownEnergyCount}/${u.value.itemCount} 项有热量数值（含AI估算）。记录可能未覆盖全天。`), 1),
        (n(!0), s(x, null, M(p(R), (e) => (n(), s("p", {
          key: e.id
        }, [
          $(t(e.name) + "：数据库小计 " + t(u.value.totals[e.id].value === null ? "—" : p(N)(u.value.totals[e.id].value)) + " " + t(e.unit), 1),
          u.value.totals[e.id].range ? (n(), s("span", me, "；另含 " + t(u.value.totals[e.id].estimatedCount) + " 项AI单值估算，计入后为 " + t(p(S)(u.value.totals[e.id])) + " " + t(e.unit) + "。旧范围按上下限中点换算。", 1)) : h("", !0),
          u.value.totals[e.id].complete ? h("", !0) : (n(), s("span", ye, "；数据不完整"))
        ]))), 128))
      ]),
      c.details ? (n(), s("details", pe, [
        l[3] || (l[3] = a("summary", null, "查看其他营养指标", -1)),
        a("dl", null, [
          (n(!0), s(x, null, M(p(E).slice(4), (e) => (n(), s(x, {
            key: e.id
          }, [
            a("dt", null, t(e.name), 1),
            a("dd", null, [
              $(t(p(S)(u.value.totals[e.id])) + " ", 1),
              u.value.totals[e.id].value !== null ? (n(), s("small", he, t(e.unit) + t(u.value.totals[e.id].complete ? "" : " · 已知小计"), 1)) : h("", !0)
            ])
          ], 64))), 128))
        ])
      ])) : h("", !0)
    ], 2));
  }
}), ge = {
  class: "vb-daily-chart",
  "aria-labelledby": "vb-daily-chart-title"
}, ke = { class: "vb-daily-chart__heading" }, fe = { class: "vb-daily-chart__summary" }, _e = { key: 0 }, $e = { class: "vb-daily-chart__select" }, Ie = ["value"], Ae = ["value"], xe = ["aria-label"], Ne = ["aria-label"], Me = { class: "vb-daily-chart__date" }, De = ["datetime"], Ce = {
  class: "vb-daily-chart__track",
  "aria-hidden": "true"
}, Se = { class: "vb-daily-chart__value" }, Ee = { key: 0 }, Re = {
  key: 1,
  class: "vb-daily-chart__empty"
}, Ve = {
  __name: "DailyIntakeChart",
  props: {
    trend: { type: Array, default: () => [] },
    metric: { type: String, default: "energy" },
    endDate: { type: String, default: "" },
    days: { type: Number, default: 0 },
    completeDays: { type: Number, default: 0 },
    mean: { type: Number, default: null }
  },
  emits: ["update:metric"],
  setup(c, { emit: b }) {
    const u = c, D = b, g = y(() => E.find((k) => k.id === u.metric) || E[0]), C = y(() => {
      const k = u.trend.map((o) => {
        const _ = o.totals?.[u.metric];
        return !o.recorded || !_ ? null : _.range ? z(_.range) : typeof _.value == "number" && Number.isFinite(_.value) ? _.value : null;
      }), v = Math.max(1, ...k.filter((o) => o !== null));
      return u.trend.map((o, _) => {
        const i = o.totals?.[u.metric], l = k[_];
        let e = "未记录";
        return o.recorded && i && (i.range ? e = i.complete ? "含 AI 估算" : "含估算 · 仍有缺失" : l === null ? e = "该指标未知" : i.complete ? e = "数据库完整" : e = "已知小计 · 仍有缺失"), {
          date: o.date,
          recorded: !!o.recorded,
          value: l,
          label: o.recorded ? l === null ? "未知" : S(i) : "—",
          status: e,
          kind: i?.range ? "estimated" : l !== null && !i?.complete ? "partial" : "known",
          percent: l === null ? 0 : Math.max(0, Math.min(100, l / v * 100)),
          accessible: `${o.date}，${g.value.name}：${o.recorded ? l === null ? "未知" : `${S(i)} ${g.value.unit}` : "未记录"}，${e}`
        };
      });
    }), f = y(() => C.value.some((k) => k.value !== null)), I = (k) => D("update:metric", k.target.value);
    return (k, v) => (n(), s("section", ge, [
      a("div", ke, [
        a("div", null, [
          v[1] || (v[1] = a("p", { class: "vb-eyebrow" }, "按日查看 · 仅汇总已有记录", -1)),
          v[2] || (v[2] = a("h3", { id: "vb-daily-chart-title" }, "近 7 日每日营养摄入", -1)),
          a("p", fe, [
            $(t(c.days) + "/7 天有食物记录；" + t(c.completeDays) + " 天该指标数据完整", 1),
            c.mean !== null ? (n(), s("span", _e, "，完整记录日均 " + t(p(N)(c.mean)) + " " + t(g.value.unit), 1)) : h("", !0),
            v[0] || (v[0] = $("。 ", -1))
          ])
        ]),
        a("label", $e, [
          v[3] || (v[3] = $("查看指标 ", -1)),
          a("select", {
            value: c.metric,
            "aria-label": "每日图表营养指标",
            onChange: I
          }, [
            (n(!0), s(x, null, M(p(E), (o) => (n(), s("option", {
              key: o.id,
              value: o.id
            }, t(o.name), 9, Ae))), 128))
          ], 40, Ie)
        ])
      ]),
      f.value ? (n(), s("div", {
        key: 0,
        class: "vb-daily-chart__plot",
        role: "list",
        "aria-label": `截至 ${c.endDate} 的近七日${g.value.name}记录图表`
      }, [
        (n(!0), s(x, null, M(C.value, (o) => (n(), s("div", {
          key: o.date,
          class: "vb-daily-chart__row",
          role: "listitem",
          "aria-label": o.accessible
        }, [
          a("div", Me, [
            a("time", {
              datetime: o.date
            }, t(o.date.slice(5)), 9, De),
            a("small", null, t(o.status), 1)
          ]),
          a("div", Ce, [
            o.value !== null ? (n(), s("span", {
              key: 0,
              class: B(["vb-daily-chart__bar", `is-${o.kind}`]),
              style: F({ width: `${o.percent}%` })
            }, null, 6)) : h("", !0)
          ]),
          a("strong", Se, [
            $(t(o.label), 1),
            o.value !== null ? (n(), s("small", Ee, t(g.value.unit), 1)) : h("", !0)
          ])
        ], 8, Ne))), 128))
      ], 8, xe)) : (n(), s("p", Re, "这 7 天没有可展示的 " + t(g.value.name) + "数值；未记录或未知的数据不会按 0 绘制。", 1)),
      v[4] || (v[4] = Z('<div class="vb-daily-chart__legend" aria-label="图表数据标记" data-v-34b23d56><span data-v-34b23d56><i class="is-known" data-v-34b23d56></i>数据库完整</span><span data-v-34b23d56><i class="is-estimated" data-v-34b23d56></i>含 AI 估算</span><span data-v-34b23d56><i class="is-partial" data-v-34b23d56></i>已知小计</span></div><p class="vb-daily-chart__note" data-v-34b23d56>条形长度按这 7 天内的最高显示值缩放，不代表达标率；“含 AI 估算”按估算值展示，未知项仍保留未知。单日记录不代表全天或长期摄入。</p>', 2))
    ]));
  }
}, Be = /* @__PURE__ */ O(Ve, [["__scopeId", "data-v-34b23d56"]]), Fe = { class: "vb-glass vb-intake-analysis" }, je = { class: "vb-section-heading" }, Te = { class: "vb-date-input" }, we = ["value", "max"], ze = { class: "vb-data-note" }, Le = {
  class: "vb-analysis-tabs",
  "aria-label": "营养指标分组"
}, Oe = ["aria-pressed", "onClick"], Ue = { class: "vb-analysis-table-wrap" }, Pe = { class: "vb-analysis-table" }, We = { key: 0 }, qe = { key: 1 }, He = { key: 0 }, Xe = { key: 0 }, Ye = { key: 1 }, Ze = {
  key: 2,
  class: "vb-data-note"
}, Ge = {
  __name: "IntakeAnalysis",
  props: /* @__PURE__ */ Q({ records: { type: Array, default: () => [] }, reports: { type: Array, default: () => [] }, profile: Object, compact: Boolean }, {
    date: { type: String, default: V },
    dateModifiers: {}
  }),
  emits: ["update:date"],
  setup(c) {
    const b = c, u = G(c, "date"), D = T("主要营养"), g = T("energy");
    function C(d) {
      const m = d.target;
      P(m.value) && m.value <= V() ? u.value = m.value : m.value = u.value;
    }
    const f = y(() => b.records.find((d) => d.date === u.value)), I = y(() => f.value ? b.reports.find((d) => d.date === u.value && d.status === "complete" && d.recordVersion === j(f.value)) : null), k = y(() => f.value && b.reports.some((d) => d.date === u.value && d.status === "pending" && d.recordVersion === j(f.value))), v = y(() => W(f.value, b.reports)), o = y(() => w(v.value)), _ = y(() => [...new Set(v.value.map((d) => d.meal))].map((d) => q.find((m) => m[0] === d)?.[1]).join("、")), i = y(() => H(v.value, b.profile).filter((d) => d.section === D.value)), l = y(() => X(b.records, u.value, 7, b.reports)), e = y(() => l.value.filter((d) => d.recorded)), A = y(() => e.value.filter((d) => d.totals[g.value].complete && !d.totals[g.value].range)), L = y(() => A.value.length ? A.value.reduce((d, m) => d + m.totals[g.value].value, 0) / A.value.length : null);
    return (d, m) => (n(), s("section", Fe, [
      a("div", je, [
        a("div", null, [
          m[1] || (m[1] = a("p", { class: "vb-eyebrow" }, "实际摄入 · 与身体需求分别展示", -1)),
          a("h2", null, t(c.compact ? "已记录的营养摄入" : "当日营养摄入"), 1)
        ]),
        a("label", Te, [
          m[2] || (m[2] = $("日期", -1)),
          a("input", {
            value: u.value,
            onChange: C,
            type: "date",
            max: p(V)(),
            "aria-label": "营养摄入日期"
          }, null, 40, we)
        ])
      ]),
      a("p", ze, t(v.value.length ? `${v.value.length}项食物 · ${_.value} · ${o.value.knownEnergyCount}/${v.value.length}项有热量数据${I.value ? "（已合并AI估算）" : ""}` : "尚未记录；未记录不按摄入为0处理。"), 1),
      v.value.length && c.compact ? (n(), J(be, {
        key: 0,
        entries: v.value,
        estimating: k.value,
        compact: "",
        chart: ""
      }, null, 8, ["entries", "estimating"])) : h("", !0),
      c.compact ? h("", !0) : (n(), s(x, { key: 1 }, [
        a("div", Le, [
          (n(), s(x, null, M(["主要营养", "维生素", "矿物质", "其他"], (r) => a("button", {
            key: r,
            class: "vb-button vb-button-quiet",
            "aria-pressed": D.value === r,
            onClick: (Je) => D.value = r
          }, t(r), 9, Oe)), 64))
        ]),
        a("div", Ue, [
          a("table", Pe, [
            m[4] || (m[4] = a("caption", null, "已记录摄入与每日参考", -1)),
            m[5] || (m[5] = a("thead", null, [
              a("tr", null, [
                a("th", null, "指标"),
                a("th", null, "已记录摄入"),
                a("th", null, "每日参考"),
                a("th", null, "依据")
              ])
            ], -1)),
            a("tbody", null, [
              (n(!0), s(x, null, M(i.value, (r) => (n(), s("tr", {
                key: r.id
              }, [
                a("th", null, t(r.name), 1),
                a("td", null, [
                  $(t(p(S)(r)) + " " + t(r.value == null && !r.range ? "" : r.unit), 1),
                  r.range ? (n(), s("small", We, "含AI估算")) : h("", !0),
                  r.complete ? h("", !0) : (n(), s("small", qe, "数据不完整"))
                ]),
                a("td", null, [
                  $(t(r.reference ? `${p(N)(r.reference.value)} ${r.reference.unit} · ${r.reference.kind}` : "暂无适用参考"), 1),
                  r.ratio != null ? (n(), s("small", He, "参考量的 " + t(Math.round(r.ratio * 100)) + "%（非健康评分）", 1)) : h("", !0)
                ]),
                a("td", null, [
                  a("details", null, [
                    m[3] || (m[3] = a("summary", null, "查看依据", -1)),
                    a("p", null, t(r.known) + "项数据库值，" + t(r.estimatedCount || 0) + "项AI估算。", 1),
                    a("p", null, t(p(U)(r)), 1),
                    r.missing.length ? (n(), s("p", Xe, "缺失：" + t(r.missing.join("、")), 1)) : h("", !0),
                    r.reference ? (n(), s("p", Ye, t(r.reference.source || r.reference.note || r.reference.kind) + "；" + t(r.reference.kind), 1)) : h("", !0)
                  ])
                ])
              ]))), 128))
            ])
          ])
        ]),
        m[6] || (m[6] = a("details", { class: "vb-intake-more" }, [
          a("summary", null, "查看参考依据与适用范围"),
          a("p", null, "成年人使用已登记的中国DRIs 2023公开表；未成年人使用Health Canada / NASEM参考表，不冒充中国DRIs。能量需求是公式估算，宏量比例是搭配示例；特殊生理阶段暂停通用目标。每100克食物成分先按确认的可食部克数换算；缺失宏量营养可显示AI单值估算，并与数据库值区分。"),
          a("p", null, "EAR为平均需要量，RNI/RDA用于规划膳食，AI为适宜摄入量，UL为最高可耐受摄入量，不能当作推荐目标。低于RNI不等于缺乏，低于AI无法据此判断不足。维生素E的α-生育酚与α-TE不直接比较。"),
          a("a", {
            href: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/assessment-summary.html",
            target: "_blank",
            rel: "noopener"
          }, "膳食评估原则"),
          $(" · "),
          a("a", {
            href: "https://www.cnsoc.org/drpostand/",
            target: "_blank",
            rel: "noopener"
          }, "中国DRIs公开参考表")
        ], -1)),
        K(Be, {
          trend: l.value,
          metric: g.value,
          "end-date": u.value,
          days: e.value.length,
          "complete-days": A.value.length,
          mean: L.value,
          "onUpdate:metric": m[0] || (m[0] = (r) => g.value = r)
        }, null, 8, ["trend", "metric", "end-date", "days", "complete-days", "mean"])
      ], 64)),
      c.compact ? h("", !0) : (n(), s("p", Ze, "仅分析已记录食物，不作营养缺乏诊断。"))
    ]));
  }
}, ea = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ge
}, Symbol.toStringTag, { value: "Module" }));
export {
  ea as I,
  be as _,
  Ge as a
};

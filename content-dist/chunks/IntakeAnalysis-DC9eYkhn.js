import { o as D, l as R, M as T, N as F, g as O, u as w, w as Z, k as q, _ as z, Y as J, t as P, v as Q, Z as ee, a as U, $ as te, a0 as ae, a1 as ne, a2 as le } from "./useThemeTransition-D2C-6K9F.js";
import { A as se, o as l, d as s, g as S, e, t, u as A, F as C, f as M, n as V, p as N, j as g, a as x, J as ie, l as K, y as ue, i as B, P as oe, G as re, H as W, r as G } from "./vue-runtime-CH3j657A.js";
const de = ["aria-label"], ce = {
  class: "vb-intake-chart-axis vb-intake-chart-axis-left",
  "aria-hidden": "true"
}, ve = { class: "vb-intake-chart-plot" }, me = { class: "vb-intake-chart-stage" }, pe = {
  key: 1,
  class: "vb-intake-chart-value vb-intake-chart-empty"
}, _e = { class: "vb-intake-chart-label" }, be = {
  class: "vb-intake-chart-axis vb-intake-chart-axis-right",
  "aria-hidden": "true"
}, fe = { class: "vb-intake-chart-note" }, ye = {
  key: 1,
  class: "vb-intake-grid"
}, ge = { key: 0 }, he = { key: 0 }, ke = { class: "vb-intake-more" }, $e = { class: "vb-data-note" }, xe = { key: 0 }, Ae = { key: 1 }, Ie = {
  key: 2,
  class: "vb-intake-more"
}, Ne = { key: 0 }, Ce = /* @__PURE__ */ se({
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
  setup(u) {
    const y = u, c = x(() => y.summary || O(y.entries)), _ = (r) => {
      const i = r?.range ? w(r.range) : r?.value;
      return i == null || !Number.isFinite(Number(i)) ? null : Number(i);
    }, p = (r) => r === null ? "暂无数据" : r.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), v = (r) => {
      if (!Number.isFinite(r) || r <= 0) return 1;
      const a = 10 ** Math.floor(Math.log10(r)) / 2, E = Math.ceil(r / a) * a;
      return E > r ? E : E + a;
    }, o = x(() => {
      const r = T.map((i) => {
        const a = c.value.totals[i.id], E = _(a);
        return {
          id: i.id,
          name: i.id === "carbs" ? "碳水" : i.name,
          unit: i.unit,
          value: E,
          total: a,
          axis: i.id === "energy" ? "energy" : "grams",
          tone: i.id === "energy" ? "energy" : i.id
        };
      });
      return [...r.filter((i) => i.axis === "grams"), ...r.filter((i) => i.axis === "energy")];
    }), $ = x(() => {
      const r = o.value.find((a) => a.axis === "energy")?.value || 0, i = Math.max(0, ...o.value.filter((a) => a.axis === "grams").map((a) => a.value || 0));
      return { energy: v(r), grams: v(i) };
    }), n = (r, i) => r === null ? 0 : Math.min(82, r / i * 82), m = x(() => o.value.map((r) => `${r.name} ${p(r.value)} ${r.unit}`).join("；")), d = x(() => y.estimating ? "AI 正在分析" : o.value.some((i) => i.total.range) ? "含 AI 估算" : "记录内合计"), h = (r) => r === "energy" ? y.targets?.tdee : y.targets?.macros?.find((i) => i.id === r)?.grams;
    return (r, i) => (l(), s("div", {
      class: S(["vb-nutrition-summary", { "is-compact": u.compact }])
    }, [
      u.chart ? (l(), s("div", {
        key: 0,
        class: "vb-intake-chart-shell",
        role: "img",
        "aria-label": `已记录营养摄入柱状图：${m.value}。热量使用 kcal 刻度，三大营养素使用 g 刻度。`
      }, [
        e("div", ce, [
          e("span", null, t(A(D)($.value.grams)) + " g", 1),
          e("span", null, t(A(D)($.value.grams / 2)) + " g", 1),
          i[0] || (i[0] = e("span", null, "0 g", -1))
        ]),
        e("div", ve, [
          (l(!0), s(C, null, M(o.value, (a) => (l(), s("div", {
            key: a.id,
            class: "vb-intake-chart-item"
          }, [
            e("div", me, [
              a.value !== null ? (l(), s("span", {
                key: 0,
                class: "vb-intake-chart-value",
                style: V({ "--bar-height": `${n(a.value, $.value[a.axis])}%` })
              }, [
                N(t(p(a.value)), 1),
                e("small", null, t(a.unit), 1)
              ], 4)) : (l(), s("span", pe, t(u.estimating ? "估算中" : "暂无数据"), 1)),
              a.value !== null ? (l(), s("span", {
                key: 2,
                class: S(["vb-intake-chart-bar", a.tone]),
                style: V({ "--bar-height": `${n(a.value, $.value[a.axis])}%` })
              }, null, 6)) : g("", !0)
            ]),
            e("span", _e, t(a.name), 1)
          ]))), 128))
        ]),
        e("div", be, [
          e("span", null, t(A(D)($.value.energy)) + " kcal", 1),
          e("span", null, t(A(D)($.value.energy / 2)) + " kcal", 1),
          i[1] || (i[1] = e("span", null, "0 kcal", -1))
        ]),
        e("p", fe, t(d.value), 1)
      ], 8, de)) : (l(), s("div", ye, [
        (l(!0), s(C, null, M(A(T), (a) => (l(), s("div", {
          key: a.id
        }, [
          e("span", null, t(a.id === "carbs" ? "碳水" : a.name), 1),
          e("strong", null, [
            N(t(u.estimating && c.value.totals[a.id].value === null && !c.value.totals[a.id].range ? "正在估算…" : A(R)(c.value.totals[a.id])), 1),
            c.value.totals[a.id].value != null || c.value.totals[a.id].range ? (l(), s("small", ge, t(a.unit), 1)) : g("", !0)
          ]),
          e("small", null, t(u.estimating && c.value.totals[a.id].value === null && !c.value.totals[a.id].range ? "AI正在分析已识别食物" : c.value.totals[a.id].range ? "含AI估算" : c.value.totals[a.id].value === null ? "" : c.value.totals[a.id].complete ? "记录内合计" : ""), 1),
          h(a.id) ? (l(), s("small", he, "目标 " + t(A(D)(h(a.id))) + " " + t(a.unit), 1)) : g("", !0)
        ]))), 128))
      ])),
      e("details", ke, [
        i[2] || (i[2] = e("summary", null, "查看计算依据", -1)),
        e("p", $e, "按可食部重量计算 · " + t(u.estimating ? "AI正在估算缺失的能量与三大营养素。" : `${c.value.knownEnergyCount}/${c.value.itemCount} 项有热量数值（含AI估算）。记录可能未覆盖全天。`), 1),
        (l(!0), s(C, null, M(A(T), (a) => (l(), s("p", {
          key: a.id
        }, [
          N(t(a.name) + "：数据库小计 " + t(c.value.totals[a.id].value === null ? "—" : A(D)(c.value.totals[a.id].value)) + " " + t(a.unit), 1),
          c.value.totals[a.id].range ? (l(), s("span", xe, "；另含 " + t(c.value.totals[a.id].estimatedCount) + " 项AI单值估算，计入后为 " + t(A(R)(c.value.totals[a.id])) + " " + t(a.unit) + "。旧范围按上下限中点换算。", 1)) : g("", !0),
          c.value.totals[a.id].complete ? g("", !0) : (l(), s("span", Ae, "；数据不完整"))
        ]))), 128))
      ]),
      u.details ? (l(), s("details", Ie, [
        i[3] || (i[3] = e("summary", null, "查看其他营养指标", -1)),
        e("dl", null, [
          (l(!0), s(C, null, M(A(F).slice(4), (a) => (l(), s(C, {
            key: a.id
          }, [
            e("dt", null, t(a.name), 1),
            e("dd", null, [
              N(t(A(R)(c.value.totals[a.id])) + " ", 1),
              c.value.totals[a.id].value !== null ? (l(), s("small", Ne, t(a.unit) + t(c.value.totals[a.id].complete ? "" : " · 已知小计"), 1)) : g("", !0)
            ])
          ], 64))), 128))
        ])
      ])) : g("", !0)
    ], 2));
  }
}), Me = {
  class: "vb-daily-chart",
  "aria-labelledby": "vb-daily-chart-title"
}, De = { class: "vb-daily-chart__heading" }, Ee = { class: "vb-daily-chart__summary" }, Se = { key: 0 }, Re = { class: "vb-daily-chart__select" }, Be = ["value"], Ve = ["value"], je = ["aria-label"], Fe = ["aria-label"], Te = { class: "vb-daily-chart__date" }, ze = ["datetime"], Pe = {
  class: "vb-daily-chart__track",
  "aria-hidden": "true"
}, Le = { class: "vb-daily-chart__value" }, Oe = { key: 0 }, we = {
  key: 1,
  class: "vb-daily-chart__empty"
}, Ue = {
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
  setup(u, { emit: y }) {
    const c = u, _ = y, p = x(() => F.find((n) => n.id === c.metric) || F[0]), v = x(() => {
      const n = c.trend.map((d) => {
        const h = d.totals?.[c.metric];
        return !d.recorded || !h ? null : h.range ? w(h.range) : typeof h.value == "number" && Number.isFinite(h.value) ? h.value : null;
      }), m = Math.max(1, ...n.filter((d) => d !== null));
      return c.trend.map((d, h) => {
        const r = d.totals?.[c.metric], i = n[h];
        let a = "未记录";
        return d.recorded && r && (r.range ? a = r.complete ? "含 AI 估算" : "含估算 · 仍有缺失" : i === null ? a = "该指标未知" : r.complete ? a = "数据库完整" : a = "已知小计 · 仍有缺失"), {
          date: d.date,
          recorded: !!d.recorded,
          value: i,
          label: d.recorded ? i === null ? "未知" : R(r) : "—",
          status: a,
          kind: r?.range ? "estimated" : i !== null && !r?.complete ? "partial" : "known",
          percent: i === null ? 0 : Math.max(0, Math.min(100, i / m * 100)),
          accessible: `${d.date}，${p.value.name}：${d.recorded ? i === null ? "未知" : `${R(r)} ${p.value.unit}` : "未记录"}，${a}`
        };
      });
    }), o = x(() => v.value.some((n) => n.value !== null)), $ = (n) => _("update:metric", n.target.value);
    return (n, m) => (l(), s("section", Me, [
      e("div", De, [
        e("div", null, [
          m[1] || (m[1] = e("p", { class: "vb-eyebrow" }, "按天查看饮食记录", -1)),
          m[2] || (m[2] = e("h3", { id: "vb-daily-chart-title" }, "近 7 日每日营养摄入", -1)),
          e("p", Ee, [
            N(t(u.days) + "/7 天有食物记录；" + t(u.completeDays) + " 天该指标数据完整", 1),
            u.mean !== null ? (l(), s("span", Se, "，完整记录日均 " + t(A(D)(u.mean)) + " " + t(p.value.unit), 1)) : g("", !0),
            m[0] || (m[0] = N("。 ", -1))
          ])
        ]),
        e("label", Re, [
          m[3] || (m[3] = N("查看指标 ", -1)),
          e("select", {
            value: u.metric,
            "aria-label": "每日图表营养指标",
            onChange: $
          }, [
            (l(!0), s(C, null, M(A(F), (d) => (l(), s("option", {
              key: d.id,
              value: d.id
            }, t(d.name), 9, Ve))), 128))
          ], 40, Be)
        ])
      ]),
      o.value ? (l(), s("div", {
        key: 0,
        class: "vb-daily-chart__plot",
        role: "list",
        "aria-label": `截至 ${u.endDate} 的近七日${p.value.name}记录图表`
      }, [
        (l(!0), s(C, null, M(v.value, (d) => (l(), s("div", {
          key: d.date,
          class: "vb-daily-chart__row",
          role: "listitem",
          "aria-label": d.accessible
        }, [
          e("div", Te, [
            e("time", {
              datetime: d.date
            }, t(d.date.slice(5)), 9, ze),
            e("small", null, t(d.status), 1)
          ]),
          e("div", Pe, [
            d.value !== null ? (l(), s("span", {
              key: 0,
              class: S(["vb-daily-chart__bar", `is-${d.kind}`]),
              style: V({ width: `${d.percent}%` })
            }, null, 6)) : g("", !0)
          ]),
          e("strong", Le, [
            N(t(d.label), 1),
            d.value !== null ? (l(), s("small", Oe, t(p.value.unit), 1)) : g("", !0)
          ])
        ], 8, Fe))), 128))
      ], 8, je)) : (l(), s("p", we, "这 7 天没有可展示的 " + t(p.value.name) + "数值；未记录或未知的数据不会按 0 绘制。", 1)),
      m[4] || (m[4] = ie('<div class="vb-daily-chart__legend" aria-label="图表数据标记" data-v-f73036ef><span data-v-f73036ef><i class="is-known" data-v-f73036ef></i>数据库完整</span><span data-v-f73036ef><i class="is-estimated" data-v-f73036ef></i>含 AI 估算</span><span data-v-f73036ef><i class="is-partial" data-v-f73036ef></i>已知小计</span></div><p class="vb-daily-chart__note" data-v-f73036ef>柱形长度按近 7 天的最高值显示，缺少数据的日期留空。</p>', 2))
    ]));
  }
}, We = /* @__PURE__ */ Z(Ue, [["__scopeId", "data-v-f73036ef"]]), X = (u) => typeof u == "number" && Number.isFinite(u) && u >= 0, H = (u) => u?.range ? w(u.range) : X(u?.value) ? u.value : null, L = (u, y) => u === null ? "暂无数据" : `${D(u)} ${y}`;
function Ge(u, y) {
  const c = y === "维生素" ? [
    { id: "b-vitamins", name: "B 族维生素", ids: ["b1", "b2", "b6", "b12", "folate"] },
    { id: "fat-soluble", name: "脂溶性维生素", ids: ["vitaminA", "vitaminD", "vitaminE", "vitaminK"] },
    { id: "vitamin-c", name: "维生素 C", ids: ["vitaminC"] }
  ] : y === "矿物质" ? [
    { id: "major-minerals", name: "常量矿物质", ids: ["calcium", "magnesium", "phosphorus", "potassium", "sodium"] },
    { id: "trace-minerals", name: "微量矿物质", ids: ["iron", "zinc", "copper", "manganese", "selenium", "iodine"] }
  ] : null;
  if (!c) return [{ id: "all", name: y, items: u, collapsible: !1 }];
  const _ = new Set(c.flatMap((o) => o.ids)), p = c.map((o) => ({ id: o.id, name: o.name, items: u.filter(($) => o.ids.includes($.id)), collapsible: !0 })).filter((o) => o.items.length), v = u.filter((o) => !_.has(o.id));
  return v.length && p.push({ id: "remaining", name: "其他" + y, items: v, collapsible: !0 }), p;
}
function He(u, y = []) {
  const c = q.flatMap(([_, p]) => {
    const v = y.filter((o) => (o.meal || "unspecified") === _);
    return v.length ? [{ name: p, totals: O(v).totals }] : [];
  });
  return u.map((_) => {
    const p = H(_), v = _.reference, o = X(v?.value) && v.value > 0 && v.unit === _.unit && _.id !== "vitaminE" && !v.kind?.startsWith("年龄组"), n = p !== null && o && typeof _.ratio == "number" && Number.isFinite(_.ratio) ? "compare" : p === null && o ? "reference" : "meals", m = n === "meals" ? c.map((I) => ({ label: I.name, value: H(I.totals[_.id]), unit: _.unit, kind: I.totals[_.id]?.range ? "estimate" : "intake" })) : [{ label: _.range ? "已记录（含 AI 估算）" : "已记录摄入", value: p, unit: _.unit, kind: _.range ? "estimate" : "intake" }, { label: `每日参考 · ${v.kind}`, value: v.value, unit: v.unit, kind: "reference" }], d = Math.max(0, ...m.filter((I) => I.value !== null).map((I) => I.value)), h = m.map((I) => ({ ...I, text: L(I.value, I.unit), width: I.value === null ? null : d > 0 ? I.value / d * 100 : 0 })), r = n === "compare" ? "同一指标、同一单位对照；参考量不代表达标线或健康评分。" : n === "reference" ? "当前仅有每日参考量；尚无摄入数值，不按 0 计算。" : v && !o ? "单位或参考口径不同，按餐次展示已记录摄入，不计算参考占比。" : "按餐次展示已有数值；不据此判断全天是否充足。", i = p === null ? "暂无数据" : _.range ? "含 AI 估算" : _.complete ? "已记录合计" : "已知小计", a = n === "meals" ? [
      { label: _.range ? "摄入（含 AI 估算）" : "已记录摄入", value: p, text: R(_) + (p === null ? "" : " " + _.unit), width: null, kind: _.range ? "estimate" : "intake" },
      { label: "每日参考", value: v?.value ?? null, text: v ? L(v.value, v.unit) : "暂无适用参考", width: null, kind: "reference" }
    ] : h;
    return { ..._, value: p, mode: n, status: i, note: r, comparisonBars: a, comparisonNote: n === "meals" ? v && !o ? "口径不同，不作长度对比。" : v ? "数据不完整，不计算参考占比。" : "暂无可比参考，仅展示已记录数值。" : "", bars: h, maximum: d, valueText: R(_), accessible: [`${_.name}：${L(p, _.unit)}${p === null ? "" : "，" + i}`, h.length ? h.map((I) => `${I.label} ${I.text}`).join("；") : null, r].filter(Boolean).join("。") };
  });
}
const qe = ["aria-label"], Je = { class: "vb-nutrient-groups" }, Ke = {
  key: 0,
  class: "vb-nutrient-group__summary"
}, Xe = { class: "vb-nutrient-group__heading" }, Ye = { class: "vb-nutrient-group__action" }, Ze = { class: "vb-nutrient-group__preview" }, Qe = ["data-comparison"], et = { class: "vb-nutrient-comparison__heading" }, tt = { key: 0 }, at = ["title"], nt = { class: "vb-nutrient-comparison__label" }, lt = { key: 1 }, st = { class: "vb-nutrient-comparison__value" }, it = {
  key: 0,
  class: "vb-nutrient-comparison__note"
}, ut = { class: "vb-nutrient-charts__grid" }, ot = ["data-nutrient"], rt = { class: "vb-nutrient-chart-card__heading" }, dt = { class: "vb-icon-badge" }, ct = {
  key: 0,
  class: "vb-nutrient-chart-card__status"
}, vt = { class: "vb-nutrient-chart-card__totals" }, mt = { key: 0 }, pt = {
  key: 0,
  class: "is-reference"
}, _t = {
  key: 1,
  class: "is-unavailable"
}, bt = {
  key: 2,
  class: "vb-nutrient-chart-card__kind"
}, ft = ["aria-label"], yt = { class: "vb-nutrient-chart-card__track" }, gt = {
  key: 0,
  class: "vb-nutrient-chart-card__empty"
}, ht = { class: "vb-nutrient-chart-card__sources" }, kt = { key: 0 }, $t = { key: 1 }, xt = {
  __name: "NutrientMetricCharts",
  props: { rows: { type: Array, default: () => [] }, entries: { type: Array, default: () => [] }, section: { type: String, default: "主要营养" } },
  setup(u) {
    const y = u, c = x(() => He(y.rows, y.entries)), _ = x(() => Ge(c.value, y.section)), p = (v) => v.id === "energy" ? "flame" : v.section === "矿物质" ? "drop" : v.section === "维生素" ? "leaf" : v.section === "其他" ? "chart" : "bowl";
    return (v, o) => (l(), s("section", {
      class: "vb-nutrient-charts",
      "aria-label": u.section + "指标图表"
    }, [
      o[5] || (o[5] = e("div", { class: "vb-nutrient-charts__legend" }, [
        e("span", null, [
          e("i", { class: "is-intake" }),
          N("已记录摄入")
        ]),
        e("span", null, [
          e("i", { class: "is-reference" }),
          N("每日参考")
        ]),
        e("span", null, [
          e("i", { class: "is-estimate" }),
          N("含 AI 估算")
        ])
      ], -1)),
      e("div", Je, [
        (l(!0), s(C, null, M(_.value, ($) => (l(), K(oe($.collapsible ? "details" : "div"), {
          key: u.section + "-" + $.id,
          class: S({ "vb-glass vb-nutrient-group": $.collapsible }),
          "data-nutrient-group": $.id
        }, {
          default: ue(() => [
            $.collapsible ? (l(), s("summary", Ke, [
              e("span", Xe, [
                e("strong", null, t($.name), 1),
                e("span", null, t($.items.length) + " 项 · 已有数值 " + t($.items.filter((n) => n.value !== null).length) + " 项", 1),
                e("span", Ye, [
                  o[0] || (o[0] = N("展开详情 ", -1)),
                  B(z, {
                    name: "chevron",
                    size: 16
                  })
                ])
              ]),
              e("span", Ze, [
                (l(!0), s(C, null, M($.items, (n) => (l(), s("span", {
                  key: n.id,
                  class: "vb-nutrient-comparison",
                  "data-comparison": n.id
                }, [
                  e("span", et, [
                    e("strong", null, t(n.name), 1),
                    n.value !== null ? (l(), s("small", tt, t(n.status), 1)) : g("", !0)
                  ]),
                  (l(!0), s(C, null, M(n.comparisonBars, (m, d) => (l(), s("span", {
                    key: d,
                    class: S(["vb-nutrient-comparison__bar", "is-" + m.kind]),
                    title: n.name + " · " + m.label + "：" + m.text
                  }, [
                    e("span", nt, t(d ? "参考" : "摄入"), 1),
                    e("span", {
                      class: S(["vb-nutrient-comparison__track", { "is-unavailable": m.width === null }]),
                      "aria-hidden": "true"
                    }, [
                      m.width !== null ? (l(), s("i", {
                        key: 0,
                        style: V({ width: m.width + "%" })
                      }, null, 4)) : (l(), s("span", lt, t(m.value === null ? d ? "无参考" : "" : "不作比较"), 1))
                    ], 2),
                    e("span", st, t(m.value === null ? "—" : m.text), 1)
                  ], 10, at))), 128)),
                  n.value !== null && n.comparisonNote ? (l(), s("small", it, t(n.comparisonNote), 1)) : g("", !0)
                ], 8, Qe))), 128))
              ])
            ])) : g("", !0),
            e("div", ut, [
              (l(!0), s(C, null, M($.items, (n) => (l(), s("article", {
                key: n.id,
                class: "vb-glass vb-nutrient-chart-card",
                "data-nutrient": n.id
              }, [
                e("header", rt, [
                  e("span", dt, [
                    B(z, {
                      name: p(n),
                      size: 19
                    }, null, 8, ["name"])
                  ]),
                  e("h3", null, t(n.name), 1),
                  n.value !== null ? (l(), s("span", ct, t(n.status), 1)) : g("", !0)
                ]),
                e("div", vt, [
                  e("div", null, [
                    o[1] || (o[1] = e("span", null, "已记录摄入", -1)),
                    e("strong", {
                      class: S({ "is-unknown": n.value === null })
                    }, [
                      N(t(n.value === null ? "—" : n.valueText), 1),
                      n.value !== null ? (l(), s("small", mt, t(n.unit), 1)) : g("", !0)
                    ], 2)
                  ]),
                  e("div", null, [
                    o[2] || (o[2] = e("span", null, "每日参考", -1)),
                    n.reference ? (l(), s("strong", pt, [
                      N(t(A(D)(n.reference.value)), 1),
                      e("small", null, t(n.reference.unit), 1)
                    ])) : (l(), s("strong", _t, "暂无适用参考")),
                    n.reference ? (l(), s("small", bt, t(n.reference.kind), 1)) : g("", !0)
                  ])
                ]),
                e("figure", {
                  class: "vb-nutrient-chart-card__plot",
                  role: "img",
                  "aria-label": n.accessible
                }, [
                  (l(!0), s(C, null, M(n.bars.filter((m) => m.value !== null), (m, d) => (l(), s("div", {
                    key: d,
                    class: S(["vb-nutrient-chart-card__bar", "is-" + m.kind])
                  }, [
                    e("div", null, [
                      e("span", null, t(m.label), 1),
                      e("b", null, t(m.text), 1)
                    ]),
                    e("div", yt, [
                      e("i", {
                        style: V({ width: m.width + "%" })
                      }, null, 4)
                    ])
                  ], 2))), 128)),
                  n.bars.length ? g("", !0) : (l(), s("div", gt, [
                    B(z, {
                      name: "chart",
                      size: 24
                    }),
                    o[3] || (o[3] = e("span", null, "添加饮食记录后显示餐次图表", -1))
                  ]))
                ], 8, ft),
                e("details", ht, [
                  o[4] || (o[4] = e("summary", null, "查看数值与依据", -1)),
                  e("p", null, t(n.known) + " 项数据库值，" + t(n.estimatedCount || 0) + " 项 AI 估算。", 1),
                  e("p", null, t(A(J)(n)), 1),
                  n.missing?.length ? (l(), s("p", kt, "未提供该指标的食物：" + t(n.missing.join("、")), 1)) : g("", !0),
                  n.reference ? (l(), s("p", $t, t(n.reference.source || n.reference.note || n.reference.kind) + "；" + t(n.reference.kind) + " · " + t(A(D)(n.reference.value)) + " " + t(n.reference.unit), 1)) : g("", !0)
                ])
              ], 8, ot))), 128))
            ])
          ]),
          _: 2
        }, 1032, ["class", "data-nutrient-group"]))), 128))
      ])
    ], 8, qe));
  }
}, At = { class: "vb-glass vb-intake-analysis" }, It = { class: "vb-section-heading" }, Nt = { class: "vb-date-input" }, Ct = ["value", "max"], Mt = { class: "vb-data-note" }, Dt = {
  key: 0,
  class: "vb-analysis-preview-note",
  role: "note",
  "data-reference-profile": "example"
}, Et = {
  class: "vb-analysis-tabs",
  "aria-label": "营养指标分组"
}, St = ["aria-pressed", "onClick"], Rt = { class: "vb-nutrient-full-table" }, Bt = { class: "vb-analysis-table-wrap" }, Vt = { class: "vb-analysis-table" }, jt = { key: 0 }, Ft = { key: 0 }, Tt = { key: 0 }, zt = { key: 1 }, Pt = {
  key: 2,
  class: "vb-data-note"
}, Lt = {
  __name: "IntakeAnalysis",
  props: /* @__PURE__ */ W({ records: { type: Array, default: () => [] }, reports: { type: Array, default: () => [] }, profile: Object, compact: Boolean }, {
    date: { type: String, default: P },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ W(["navigate"], ["update:date"]),
  setup(u) {
    const y = u, c = x(() => le(y.profile)), _ = x(() => c.value === ee), p = re(u, "date"), v = G("主要营养"), o = G("energy");
    function $(k) {
      const f = k.target;
      Q(f.value) && f.value <= P() ? p.value = f.value : f.value = p.value;
    }
    const n = x(() => y.records.find((k) => k.date === p.value)), m = x(() => n.value ? y.reports.find((k) => k.date === p.value && k.status === "complete" && k.recordVersion === U(n.value)) : null), d = x(() => n.value && y.reports.some((k) => k.date === p.value && k.status === "pending" && k.recordVersion === U(n.value))), h = x(() => te(n.value, y.reports)), r = x(() => O(h.value)), i = x(() => [...new Set(h.value.map((k) => k.meal))].map((k) => q.find((f) => f[0] === k)?.[1]).join("、")), a = x(() => ae(h.value, c.value).filter((k) => k.section === v.value)), E = x(() => ne(y.records, p.value, 7, y.reports)), I = x(() => E.value.filter((k) => k.recorded)), j = x(() => I.value.filter((k) => k.totals[o.value].complete && !k.totals[o.value].range)), Y = x(() => j.value.length ? j.value.reduce((k, f) => k + f.totals[o.value].value, 0) / j.value.length : null);
    return (k, f) => (l(), s("section", At, [
      e("div", It, [
        e("div", null, [
          f[2] || (f[2] = e("p", { class: "vb-eyebrow" }, "当日摄入与每日需求", -1)),
          e("h2", null, t(u.compact ? "已记录的营养摄入" : "当日营养摄入"), 1)
        ]),
        e("label", Nt, [
          f[3] || (f[3] = N("日期", -1)),
          e("input", {
            value: p.value,
            onChange: $,
            type: "date",
            max: A(P)(),
            "aria-label": "营养摄入日期"
          }, null, 40, Ct)
        ])
      ]),
      e("p", Mt, t(h.value.length ? `${h.value.length}项食物 · ${i.value} · ${r.value.knownEnergyCount}/${h.value.length}项有热量数据${m.value ? "（已合并AI估算）" : ""}` : "当天还没有饮食记录。"), 1),
      h.value.length && u.compact ? (l(), K(Ce, {
        key: 0,
        entries: h.value,
        estimating: d.value,
        compact: "",
        chart: ""
      }, null, 8, ["entries", "estimating"])) : g("", !0),
      u.compact ? g("", !0) : (l(), s(C, { key: 1 }, [
        _.value ? (l(), s("div", Dt, [
          f[4] || (f[4] = e("p", null, "示例参考：175cm · 65kg · 男性 · 25 岁 · 轻度活动（活动系数 1.375）。填写档案后即使用你的参考值；实际摄入仅来自已保存的饮食记录。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-soft",
            onClick: f[0] || (f[0] = (b) => k.$emit("navigate", "profile"))
          }, "填写我的档案")
        ])) : g("", !0),
        e("div", Et, [
          (l(), s(C, null, M(["主要营养", "维生素", "矿物质", "其他"], (b) => e("button", {
            key: b,
            class: "vb-button vb-button-quiet",
            "aria-pressed": v.value === b,
            onClick: (Ot) => v.value = b
          }, t(b), 9, St)), 64))
        ]),
        B(xt, {
          rows: a.value,
          entries: h.value,
          section: v.value
        }, null, 8, ["rows", "entries", "section"]),
        e("details", Rt, [
          f[8] || (f[8] = e("summary", null, "查看完整表格", -1)),
          e("div", Bt, [
            e("table", Vt, [
              f[6] || (f[6] = e("caption", null, "已记录摄入与每日参考", -1)),
              f[7] || (f[7] = e("thead", null, [
                e("tr", null, [
                  e("th", null, "指标"),
                  e("th", null, "已记录摄入"),
                  e("th", null, "每日参考"),
                  e("th", null, "依据")
                ])
              ], -1)),
              e("tbody", null, [
                (l(!0), s(C, null, M(a.value, (b) => (l(), s("tr", {
                  key: b.id
                }, [
                  e("th", null, t(b.name), 1),
                  e("td", null, [
                    N(t(A(R)(b)) + " " + t(b.value == null && !b.range ? "" : b.unit), 1),
                    b.range ? (l(), s("small", jt, "含AI估算")) : g("", !0)
                  ]),
                  e("td", null, [
                    N(t(b.reference ? `${A(D)(b.reference.value)} ${b.reference.unit} · ${b.reference.kind}` : "暂无适用参考"), 1),
                    b.ratio != null ? (l(), s("small", Ft, "参考量的 " + t(Math.round(b.ratio * 100)) + "%（非健康评分）", 1)) : g("", !0)
                  ]),
                  e("td", null, [
                    e("details", null, [
                      f[5] || (f[5] = e("summary", null, "查看依据", -1)),
                      e("p", null, t(b.known) + "项数据库值，" + t(b.estimatedCount || 0) + "项AI估算。", 1),
                      e("p", null, t(A(J)(b)), 1),
                      b.missing.length ? (l(), s("p", Tt, "缺失：" + t(b.missing.join("、")), 1)) : g("", !0),
                      b.reference ? (l(), s("p", zt, t(b.reference.source || b.reference.note || b.reference.kind) + "；" + t(b.reference.kind), 1)) : g("", !0)
                    ])
                  ])
                ]))), 128))
              ])
            ])
          ])
        ]),
        f[9] || (f[9] = e("details", { class: "vb-intake-more" }, [
          e("summary", null, "查看参考依据与适用范围"),
          e("p", null, "成年人使用已登记的中国DRIs 2023公开表；未成年人使用Health Canada / NASEM参考表，不冒充中国DRIs。能量需求是公式估算，宏量比例是搭配示例；特殊生理阶段暂停通用目标。每100克食物成分先按确认的可食部克数换算；缺失宏量营养可显示AI单值估算，并与数据库值区分。"),
          e("p", null, "EAR为平均需要量，RNI/RDA用于规划膳食，AI为适宜摄入量，UL为最高可耐受摄入量，不能当作推荐目标。低于RNI不等于缺乏，低于AI无法据此判断不足。维生素E的α-生育酚与α-TE不直接比较。"),
          e("a", {
            href: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/assessment-summary.html",
            target: "_blank",
            rel: "noopener"
          }, "膳食评估原则"),
          N(" · "),
          e("a", {
            href: "https://www.cnsoc.org/drpostand/",
            target: "_blank",
            rel: "noopener"
          }, "中国DRIs公开参考表")
        ], -1)),
        B(We, {
          trend: E.value,
          metric: o.value,
          "end-date": p.value,
          days: I.value.length,
          "complete-days": j.value.length,
          mean: Y.value,
          "onUpdate:metric": f[1] || (f[1] = (b) => o.value = b)
        }, null, 8, ["trend", "metric", "end-date", "days", "complete-days", "mean"])
      ], 64)),
      u.compact ? g("", !0) : (l(), s("p", Pt, "仅分析已记录食物，不作营养缺乏诊断。"))
    ]));
  }
}, Wt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lt
}, Symbol.toStringTag, { value: "Module" }));
export {
  Wt as I,
  Ce as _,
  Lt as a
};

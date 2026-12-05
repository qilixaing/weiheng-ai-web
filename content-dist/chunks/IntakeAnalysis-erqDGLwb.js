import { o as D, l as R, M as z, N as F, g as P, u as W, w as Q, k as G, _ as T, W as H, t as L, v as ee, X as te, a as w, Y as ae, Z as ne, $ as le, a0 as se } from "./useThemeTransition-BnROPKK1.js";
import { z as ie, o as l, d as s, g as S, e, t, u as x, F as N, f as M, n as V, p as C, j as $, a as I, I as K, l as Y, y as ue, i as B, N as oe, D as re, E as U, r as X } from "./vue-runtime-BsJZZWx1.js";
const de = ["aria-label"], ce = {
  class: "vb-intake-chart-axis vb-intake-chart-axis-left",
  "aria-hidden": "true"
}, ve = { class: "vb-intake-chart-plot" }, me = { class: "vb-intake-chart-stage" }, pe = {
  key: 1,
  class: "vb-intake-chart-value vb-intake-chart-empty"
}, _e = { class: "vb-intake-chart-label" }, be = {
  class: "vb-intake-chart-axis vb-intake-chart-axis-right",
  "aria-hidden": "true"
}, ye = { class: "vb-intake-chart-note" }, ge = {
  key: 1,
  class: "vb-intake-grid"
}, he = { key: 0 }, fe = { key: 0 }, ke = { class: "vb-intake-more" }, $e = { class: "vb-data-note" }, Ie = { key: 0 }, xe = { key: 1 }, Ae = {
  key: 2,
  class: "vb-intake-more"
}, Ne = { key: 0 }, Ce = /* @__PURE__ */ ie({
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
    const g = u, c = I(() => g.summary || P(g.entries)), m = (r) => {
      const i = r?.range ? W(r.range) : r?.value;
      return i == null || !Number.isFinite(Number(i)) ? null : Number(i);
    }, p = (r) => r === null ? "暂无数据" : r.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), v = (r) => {
      if (!Number.isFinite(r) || r <= 0) return 1;
      const a = 10 ** Math.floor(Math.log10(r)) / 2, E = Math.ceil(r / a) * a;
      return E > r ? E : E + a;
    }, o = I(() => {
      const r = z.map((i) => {
        const a = c.value.totals[i.id], E = m(a);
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
    }), h = I(() => {
      const r = o.value.find((a) => a.axis === "energy")?.value || 0, i = Math.max(0, ...o.value.filter((a) => a.axis === "grams").map((a) => a.value || 0));
      return { energy: v(r), grams: v(i) };
    }), n = (r, i) => r === null ? 0 : Math.min(82, r / i * 82), _ = I(() => o.value.map((r) => `${r.name} ${p(r.value)} ${r.unit}`).join("；")), d = I(() => g.estimating ? "AI 正在分析" : o.value.some((i) => i.total.range) ? "含 AI 估算" : "记录内合计"), f = (r) => r === "energy" ? g.targets?.tdee : g.targets?.macros?.find((i) => i.id === r)?.grams;
    return (r, i) => (l(), s("div", {
      class: S(["vb-nutrition-summary", { "is-compact": u.compact }])
    }, [
      u.chart ? (l(), s("div", {
        key: 0,
        class: "vb-intake-chart-shell",
        role: "img",
        "aria-label": `已记录营养摄入柱状图：${_.value}。热量使用 kcal 刻度，三大营养素使用 g 刻度。`
      }, [
        e("div", ce, [
          e("span", null, t(x(D)(h.value.grams)) + " g", 1),
          e("span", null, t(x(D)(h.value.grams / 2)) + " g", 1),
          i[0] || (i[0] = e("span", null, "0 g", -1))
        ]),
        e("div", ve, [
          (l(!0), s(N, null, M(o.value, (a) => (l(), s("div", {
            key: a.id,
            class: "vb-intake-chart-item"
          }, [
            e("div", me, [
              a.value !== null ? (l(), s("span", {
                key: 0,
                class: "vb-intake-chart-value",
                style: V({ "--bar-height": `${n(a.value, h.value[a.axis])}%` })
              }, [
                C(t(p(a.value)), 1),
                e("small", null, t(a.unit), 1)
              ], 4)) : (l(), s("span", pe, t(u.estimating ? "估算中" : "暂无数据"), 1)),
              a.value !== null ? (l(), s("span", {
                key: 2,
                class: S(["vb-intake-chart-bar", a.tone]),
                style: V({ "--bar-height": `${n(a.value, h.value[a.axis])}%` })
              }, null, 6)) : $("", !0)
            ]),
            e("span", _e, t(a.name), 1)
          ]))), 128))
        ]),
        e("div", be, [
          e("span", null, t(x(D)(h.value.energy)) + " kcal", 1),
          e("span", null, t(x(D)(h.value.energy / 2)) + " kcal", 1),
          i[1] || (i[1] = e("span", null, "0 kcal", -1))
        ]),
        e("p", ye, t(d.value), 1)
      ], 8, de)) : (l(), s("div", ge, [
        (l(!0), s(N, null, M(x(z), (a) => (l(), s("div", {
          key: a.id
        }, [
          e("span", null, t(a.id === "carbs" ? "碳水" : a.name), 1),
          e("strong", null, [
            C(t(u.estimating && c.value.totals[a.id].value === null && !c.value.totals[a.id].range ? "正在估算…" : x(R)(c.value.totals[a.id])), 1),
            c.value.totals[a.id].value != null || c.value.totals[a.id].range ? (l(), s("small", he, t(a.unit), 1)) : $("", !0)
          ]),
          e("small", null, t(u.estimating && c.value.totals[a.id].value === null && !c.value.totals[a.id].range ? "AI正在分析已识别食物" : c.value.totals[a.id].range ? "含AI估算" : c.value.totals[a.id].value === null ? "" : c.value.totals[a.id].complete ? "记录内合计" : ""), 1),
          f(a.id) ? (l(), s("small", fe, "目标 " + t(x(D)(f(a.id))) + " " + t(a.unit), 1)) : $("", !0)
        ]))), 128))
      ])),
      e("details", ke, [
        i[2] || (i[2] = e("summary", null, "查看计算依据", -1)),
        e("p", $e, "按可食部重量计算 · " + t(u.estimating ? "AI正在估算缺失的能量与三大营养素。" : `${c.value.knownEnergyCount}/${c.value.itemCount} 项有热量数值（含AI估算）。记录可能未覆盖全天。`), 1),
        (l(!0), s(N, null, M(x(z), (a) => (l(), s("p", {
          key: a.id
        }, [
          C(t(a.name) + "：数据库小计 " + t(c.value.totals[a.id].value === null ? "—" : x(D)(c.value.totals[a.id].value)) + " " + t(a.unit), 1),
          c.value.totals[a.id].range ? (l(), s("span", Ie, "；另含 " + t(c.value.totals[a.id].estimatedCount) + " 项AI单值估算，计入后为 " + t(x(R)(c.value.totals[a.id])) + " " + t(a.unit) + "。旧范围按上下限中点换算。", 1)) : $("", !0),
          c.value.totals[a.id].complete ? $("", !0) : (l(), s("span", xe, "；数据不完整"))
        ]))), 128))
      ]),
      u.details ? (l(), s("details", Ae, [
        i[3] || (i[3] = e("summary", null, "查看其他营养指标", -1)),
        e("dl", null, [
          (l(!0), s(N, null, M(x(F).slice(4), (a) => (l(), s(N, {
            key: a.id
          }, [
            e("dt", null, t(a.name), 1),
            e("dd", null, [
              C(t(x(R)(c.value.totals[a.id])) + " ", 1),
              c.value.totals[a.id].value !== null ? (l(), s("small", Ne, t(a.unit) + t(c.value.totals[a.id].complete ? "" : " · 已知小计"), 1)) : $("", !0)
            ])
          ], 64))), 128))
        ])
      ])) : $("", !0)
    ], 2));
  }
}), Me = {
  class: "vb-daily-chart",
  "aria-labelledby": "vb-daily-chart-title"
}, De = { class: "vb-daily-chart__heading" }, Ee = { class: "vb-daily-chart__summary" }, Se = { key: 0 }, Re = { class: "vb-daily-chart__select" }, Be = ["value"], Ve = ["value"], je = ["aria-label"], Fe = ["aria-label"], ze = { class: "vb-daily-chart__date" }, Te = ["datetime"], Le = {
  class: "vb-daily-chart__track",
  "aria-hidden": "true"
}, Oe = { class: "vb-daily-chart__value" }, Pe = { key: 0 }, We = {
  key: 1,
  class: "vb-daily-chart__empty"
}, we = {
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
  setup(u, { emit: g }) {
    const c = u, m = g, p = I(() => F.find((n) => n.id === c.metric) || F[0]), v = I(() => {
      const n = c.trend.map((d) => {
        const f = d.totals?.[c.metric];
        return !d.recorded || !f ? null : f.range ? W(f.range) : typeof f.value == "number" && Number.isFinite(f.value) ? f.value : null;
      }), _ = Math.max(1, ...n.filter((d) => d !== null));
      return c.trend.map((d, f) => {
        const r = d.totals?.[c.metric], i = n[f];
        let a = "未记录";
        return d.recorded && r && (r.range ? a = r.complete ? "含 AI 估算" : "含估算 · 仍有缺失" : i === null ? a = "该指标未知" : r.complete ? a = "数据库完整" : a = "已知小计 · 仍有缺失"), {
          date: d.date,
          recorded: !!d.recorded,
          value: i,
          label: d.recorded ? i === null ? "未知" : R(r) : "—",
          status: a,
          kind: r?.range ? "estimated" : i !== null && !r?.complete ? "partial" : "known",
          percent: i === null ? 0 : Math.max(0, Math.min(100, i / _ * 100)),
          accessible: `${d.date}，${p.value.name}：${d.recorded ? i === null ? "未知" : `${R(r)} ${p.value.unit}` : "未记录"}，${a}`
        };
      });
    }), o = I(() => v.value.some((n) => n.value !== null)), h = (n) => m("update:metric", n.target.value);
    return (n, _) => (l(), s("section", Me, [
      e("div", De, [
        e("div", null, [
          _[1] || (_[1] = e("p", { class: "vb-eyebrow" }, "按日查看 · 仅汇总已有记录", -1)),
          _[2] || (_[2] = e("h3", { id: "vb-daily-chart-title" }, "近 7 日每日营养摄入", -1)),
          e("p", Ee, [
            C(t(u.days) + "/7 天有食物记录；" + t(u.completeDays) + " 天该指标数据完整", 1),
            u.mean !== null ? (l(), s("span", Se, "，完整记录日均 " + t(x(D)(u.mean)) + " " + t(p.value.unit), 1)) : $("", !0),
            _[0] || (_[0] = C("。 ", -1))
          ])
        ]),
        e("label", Re, [
          _[3] || (_[3] = C("查看指标 ", -1)),
          e("select", {
            value: u.metric,
            "aria-label": "每日图表营养指标",
            onChange: h
          }, [
            (l(!0), s(N, null, M(x(F), (d) => (l(), s("option", {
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
        (l(!0), s(N, null, M(v.value, (d) => (l(), s("div", {
          key: d.date,
          class: "vb-daily-chart__row",
          role: "listitem",
          "aria-label": d.accessible
        }, [
          e("div", ze, [
            e("time", {
              datetime: d.date
            }, t(d.date.slice(5)), 9, Te),
            e("small", null, t(d.status), 1)
          ]),
          e("div", Le, [
            d.value !== null ? (l(), s("span", {
              key: 0,
              class: S(["vb-daily-chart__bar", `is-${d.kind}`]),
              style: V({ width: `${d.percent}%` })
            }, null, 6)) : $("", !0)
          ]),
          e("strong", Oe, [
            C(t(d.label), 1),
            d.value !== null ? (l(), s("small", Pe, t(p.value.unit), 1)) : $("", !0)
          ])
        ], 8, Fe))), 128))
      ], 8, je)) : (l(), s("p", We, "这 7 天没有可展示的 " + t(p.value.name) + "数值；未记录或未知的数据不会按 0 绘制。", 1)),
      _[4] || (_[4] = K('<div class="vb-daily-chart__legend" aria-label="图表数据标记" data-v-34b23d56><span data-v-34b23d56><i class="is-known" data-v-34b23d56></i>数据库完整</span><span data-v-34b23d56><i class="is-estimated" data-v-34b23d56></i>含 AI 估算</span><span data-v-34b23d56><i class="is-partial" data-v-34b23d56></i>已知小计</span></div><p class="vb-daily-chart__note" data-v-34b23d56>条形长度按这 7 天内的最高显示值缩放，不代表达标率；“含 AI 估算”按估算值展示，未知项仍保留未知。单日记录不代表全天或长期摄入。</p>', 2))
    ]));
  }
}, Ue = /* @__PURE__ */ Q(we, [["__scopeId", "data-v-34b23d56"]]), Z = (u) => typeof u == "number" && Number.isFinite(u) && u >= 0, q = (u) => u?.range ? W(u.range) : Z(u?.value) ? u.value : null, O = (u, g) => u === null ? "暂无数据" : `${D(u)} ${g}`;
function Xe(u, g) {
  const c = g === "维生素" ? [
    { id: "b-vitamins", name: "B 族维生素", ids: ["b1", "b2", "b6", "b12", "folate"] },
    { id: "fat-soluble", name: "脂溶性维生素", ids: ["vitaminA", "vitaminD", "vitaminE", "vitaminK"] },
    { id: "vitamin-c", name: "维生素 C", ids: ["vitaminC"] }
  ] : g === "矿物质" ? [
    { id: "major-minerals", name: "常量矿物质", ids: ["calcium", "magnesium", "phosphorus", "potassium", "sodium"] },
    { id: "trace-minerals", name: "微量矿物质", ids: ["iron", "zinc", "copper", "manganese", "selenium", "iodine"] }
  ] : null;
  if (!c) return [{ id: "all", name: g, items: u, collapsible: !1 }];
  const m = new Set(c.flatMap((o) => o.ids)), p = c.map((o) => ({ id: o.id, name: o.name, items: u.filter((h) => o.ids.includes(h.id)), collapsible: !0 })).filter((o) => o.items.length), v = u.filter((o) => !m.has(o.id));
  return v.length && p.push({ id: "remaining", name: "其他" + g, items: v, collapsible: !0 }), p;
}
function qe(u, g = []) {
  const c = G.flatMap(([m, p]) => {
    const v = g.filter((o) => (o.meal || "unspecified") === m);
    return v.length ? [{ name: p, totals: P(v).totals }] : [];
  });
  return u.map((m) => {
    const p = q(m), v = m.reference, o = Z(v?.value) && v.value > 0 && v.unit === m.unit && m.id !== "vitaminE" && !v.kind?.startsWith("年龄组"), n = p !== null && o && typeof m.ratio == "number" && Number.isFinite(m.ratio) ? "compare" : p === null && o ? "reference" : "meals", _ = n === "meals" ? c.map((A) => ({ label: A.name, value: q(A.totals[m.id]), unit: m.unit, kind: A.totals[m.id]?.range ? "estimate" : "intake" })) : [{ label: m.range ? "已记录（含 AI 估算）" : "已记录摄入", value: p, unit: m.unit, kind: m.range ? "estimate" : "intake" }, { label: `每日参考 · ${v.kind}`, value: v.value, unit: v.unit, kind: "reference" }], d = Math.max(0, ..._.filter((A) => A.value !== null).map((A) => A.value)), f = _.map((A) => ({ ...A, text: O(A.value, A.unit), width: A.value === null ? null : d > 0 ? A.value / d * 100 : 0 })), r = n === "compare" ? "同一指标、同一单位对照；参考量不代表达标线或健康评分。" : n === "reference" ? "当前仅有每日参考量；尚无摄入数值，不按 0 计算。" : v && !o ? "单位或参考口径不同，按餐次展示已记录摄入，不计算参考占比。" : "按餐次展示已有数值；不据此判断全天是否充足。", i = p === null ? "暂无数据" : m.range ? "含 AI 估算" : m.complete ? "已记录合计" : "已知小计", a = n === "meals" ? [
      { label: m.range ? "摄入（含 AI 估算）" : "已记录摄入", value: p, text: R(m) + (p === null ? "" : " " + m.unit), width: null, kind: m.range ? "estimate" : "intake" },
      { label: "每日参考", value: v?.value ?? null, text: v ? O(v.value, v.unit) : "暂无适用参考", width: null, kind: "reference" }
    ] : f;
    return { ...m, value: p, mode: n, status: i, note: r, comparisonBars: a, comparisonNote: n === "meals" ? v && !o ? "口径不同，不作长度对比。" : v ? "数据不完整，不计算参考占比。" : "暂无可比参考，仅展示已记录数值。" : "", bars: f, maximum: d, valueText: R(m), accessible: [`${m.name}：${O(p, m.unit)}${p === null ? "" : "，" + i}`, f.length ? f.map((A) => `${A.label} ${A.text}`).join("；") : null, r].filter(Boolean).join("。") };
  });
}
const Ge = ["aria-label"], He = {
  key: 0,
  class: "vb-nutrient-charts__hint"
}, Ke = { class: "vb-nutrient-groups" }, Ye = {
  key: 0,
  class: "vb-nutrient-group__summary"
}, Ze = { class: "vb-nutrient-group__heading" }, Je = { class: "vb-nutrient-group__action" }, Qe = { class: "vb-nutrient-group__preview" }, et = ["data-comparison"], tt = { class: "vb-nutrient-comparison__heading" }, at = ["title"], nt = { class: "vb-nutrient-comparison__label" }, lt = { key: 1 }, st = { class: "vb-nutrient-comparison__value" }, it = {
  key: 0,
  class: "vb-nutrient-comparison__note"
}, ut = { class: "vb-nutrient-charts__grid" }, ot = ["data-nutrient"], rt = { class: "vb-nutrient-chart-card__heading" }, dt = { class: "vb-icon-badge" }, ct = { class: "vb-nutrient-chart-card__status" }, vt = { class: "vb-nutrient-chart-card__totals" }, mt = { key: 0 }, pt = {
  key: 0,
  class: "is-reference"
}, _t = {
  key: 1,
  class: "is-unavailable"
}, bt = {
  key: 2,
  class: "vb-nutrient-chart-card__kind"
}, yt = ["aria-label"], gt = { key: 1 }, ht = {
  key: 0,
  class: "vb-nutrient-chart-card__empty"
}, ft = { class: "vb-nutrient-chart-card__sources" }, kt = { key: 0 }, $t = { key: 1 }, It = {
  __name: "NutrientMetricCharts",
  props: { rows: { type: Array, default: () => [] }, entries: { type: Array, default: () => [] }, section: { type: String, default: "主要营养" } },
  setup(u) {
    const g = u, c = I(() => qe(g.rows, g.entries)), m = I(() => Xe(c.value, g.section)), p = (v) => v.id === "energy" ? "flame" : v.section === "矿物质" ? "drop" : v.section === "维生素" ? "leaf" : v.section === "其他" ? "chart" : "bowl";
    return (v, o) => (l(), s("section", {
      class: "vb-nutrient-charts",
      "aria-label": u.section + "指标图表"
    }, [
      o[5] || (o[5] = K('<div class="vb-nutrient-charts__legend"><span><i class="is-intake"></i>已记录摄入</span><span><i class="is-reference"></i>每日参考</span><span><i class="is-estimate"></i>含 AI 估算</span></div><p class="vb-nutrient-charts__hint">每项指标单独缩放；无可比参考量时展示餐次分布。未知值不当作 0。</p>', 2)),
      m.value.some((h) => h.collapsible) ? (l(), s("p", He, "每项用双条图对照摄入与参考；展开可查看餐次、完整数值与依据。")) : $("", !0),
      e("div", Ke, [
        (l(!0), s(N, null, M(m.value, (h) => (l(), Y(oe(h.collapsible ? "details" : "div"), {
          key: u.section + "-" + h.id,
          class: S({ "vb-glass vb-nutrient-group": h.collapsible }),
          "data-nutrient-group": h.id
        }, {
          default: ue(() => [
            h.collapsible ? (l(), s("summary", Ye, [
              e("span", Ze, [
                e("strong", null, t(h.name), 1),
                e("span", null, t(h.items.length) + " 项 · 已有数值 " + t(h.items.filter((n) => n.value !== null).length) + " 项", 1),
                e("span", Je, [
                  o[0] || (o[0] = C("展开详情 ", -1)),
                  B(T, {
                    name: "chevron",
                    size: 16
                  })
                ])
              ]),
              e("span", Qe, [
                (l(!0), s(N, null, M(h.items, (n) => (l(), s("span", {
                  key: n.id,
                  class: "vb-nutrient-comparison",
                  "data-comparison": n.id
                }, [
                  e("span", tt, [
                    e("strong", null, t(n.name), 1),
                    e("small", null, t(n.status), 1)
                  ]),
                  (l(!0), s(N, null, M(n.comparisonBars, (_, d) => (l(), s("span", {
                    key: d,
                    class: S(["vb-nutrient-comparison__bar", "is-" + _.kind]),
                    title: n.name + " · " + _.label + "：" + _.text
                  }, [
                    e("span", nt, t(d ? "参考" : "摄入"), 1),
                    e("span", {
                      class: S(["vb-nutrient-comparison__track", { "is-unavailable": _.width === null }]),
                      "aria-hidden": "true"
                    }, [
                      _.width !== null ? (l(), s("i", {
                        key: 0,
                        style: V({ width: _.width + "%" })
                      }, null, 4)) : (l(), s("span", lt, t(_.value === null ? d ? "无参考" : "未记录" : "不作比较"), 1))
                    ], 2),
                    e("span", st, t(_.text), 1)
                  ], 10, at))), 128)),
                  n.comparisonNote ? (l(), s("small", it, t(n.comparisonNote), 1)) : $("", !0)
                ], 8, et))), 128))
              ])
            ])) : $("", !0),
            e("div", ut, [
              (l(!0), s(N, null, M(h.items, (n) => (l(), s("article", {
                key: n.id,
                class: "vb-glass vb-nutrient-chart-card",
                "data-nutrient": n.id
              }, [
                e("header", rt, [
                  e("span", dt, [
                    B(T, {
                      name: p(n),
                      size: 19
                    }, null, 8, ["name"])
                  ]),
                  e("h3", null, t(n.name), 1),
                  e("span", ct, t(n.status), 1)
                ]),
                e("div", vt, [
                  e("div", null, [
                    o[1] || (o[1] = e("span", null, "已记录摄入", -1)),
                    e("strong", {
                      class: S({ "is-unknown": n.value === null })
                    }, [
                      C(t(n.valueText), 1),
                      n.value !== null ? (l(), s("small", mt, t(n.unit), 1)) : $("", !0)
                    ], 2)
                  ]),
                  e("div", null, [
                    o[2] || (o[2] = e("span", null, "每日参考", -1)),
                    n.reference ? (l(), s("strong", pt, [
                      C(t(x(D)(n.reference.value)), 1),
                      e("small", null, t(n.reference.unit), 1)
                    ])) : (l(), s("strong", _t, "暂无适用参考")),
                    n.reference ? (l(), s("small", bt, t(n.reference.kind), 1)) : $("", !0)
                  ])
                ]),
                e("figure", {
                  class: "vb-nutrient-chart-card__plot",
                  role: "img",
                  "aria-label": n.accessible
                }, [
                  (l(!0), s(N, null, M(n.bars, (_, d) => (l(), s("div", {
                    key: d,
                    class: S(["vb-nutrient-chart-card__bar", "is-" + _.kind])
                  }, [
                    e("div", null, [
                      e("span", null, t(_.label), 1),
                      e("b", null, t(_.text), 1)
                    ]),
                    e("div", {
                      class: S(["vb-nutrient-chart-card__track", { "is-empty": _.value === null }])
                    }, [
                      _.value !== null ? (l(), s("i", {
                        key: 0,
                        style: V({ width: _.width + "%" })
                      }, null, 4)) : (l(), s("span", gt, "尚无摄入数值"))
                    ], 2)
                  ], 2))), 128)),
                  n.bars.length ? $("", !0) : (l(), s("div", ht, [
                    B(T, {
                      name: "chart",
                      size: 24
                    }),
                    o[3] || (o[3] = e("span", null, "添加饮食记录后显示餐次图表", -1))
                  ])),
                  e("figcaption", null, t(n.note), 1)
                ], 8, yt),
                e("details", ft, [
                  o[4] || (o[4] = e("summary", null, "查看数值与依据", -1)),
                  e("p", null, t(n.known) + " 项数据库值，" + t(n.estimatedCount || 0) + " 项 AI 估算。", 1),
                  e("p", null, t(x(H)(n)), 1),
                  n.missing?.length ? (l(), s("p", kt, "未提供该指标的食物：" + t(n.missing.join("、")), 1)) : $("", !0),
                  n.reference ? (l(), s("p", $t, t(n.reference.source || n.reference.note || n.reference.kind) + "；" + t(n.reference.kind) + " · " + t(x(D)(n.reference.value)) + " " + t(n.reference.unit), 1)) : $("", !0)
                ])
              ], 8, ot))), 128))
            ])
          ]),
          _: 2
        }, 1032, ["class", "data-nutrient-group"]))), 128))
      ])
    ], 8, Ge));
  }
}, xt = { class: "vb-glass vb-intake-analysis" }, At = { class: "vb-section-heading" }, Nt = { class: "vb-date-input" }, Ct = ["value", "max"], Mt = { class: "vb-data-note" }, Dt = {
  key: 0,
  class: "vb-analysis-preview-note",
  role: "note",
  "data-reference-profile": "example"
}, Et = {
  class: "vb-analysis-tabs",
  "aria-label": "营养指标分组"
}, St = ["aria-pressed", "onClick"], Rt = { class: "vb-nutrient-full-table" }, Bt = { class: "vb-analysis-table-wrap" }, Vt = { class: "vb-analysis-table" }, jt = { key: 0 }, Ft = { key: 0 }, zt = { key: 0 }, Tt = { key: 1 }, Lt = {
  key: 2,
  class: "vb-data-note"
}, Ot = {
  __name: "IntakeAnalysis",
  props: /* @__PURE__ */ U({ records: { type: Array, default: () => [] }, reports: { type: Array, default: () => [] }, profile: Object, compact: Boolean }, {
    date: { type: String, default: L },
    dateModifiers: {}
  }),
  emits: /* @__PURE__ */ U(["navigate"], ["update:date"]),
  setup(u) {
    const g = u, c = I(() => se(g.profile)), m = I(() => c.value === te), p = re(u, "date"), v = X("主要营养"), o = X("energy");
    function h(k) {
      const y = k.target;
      ee(y.value) && y.value <= L() ? p.value = y.value : y.value = p.value;
    }
    const n = I(() => g.records.find((k) => k.date === p.value)), _ = I(() => n.value ? g.reports.find((k) => k.date === p.value && k.status === "complete" && k.recordVersion === w(n.value)) : null), d = I(() => n.value && g.reports.some((k) => k.date === p.value && k.status === "pending" && k.recordVersion === w(n.value))), f = I(() => ae(n.value, g.reports)), r = I(() => P(f.value)), i = I(() => [...new Set(f.value.map((k) => k.meal))].map((k) => G.find((y) => y[0] === k)?.[1]).join("、")), a = I(() => ne(f.value, c.value).filter((k) => k.section === v.value)), E = I(() => le(g.records, p.value, 7, g.reports)), A = I(() => E.value.filter((k) => k.recorded)), j = I(() => A.value.filter((k) => k.totals[o.value].complete && !k.totals[o.value].range)), J = I(() => j.value.length ? j.value.reduce((k, y) => k + y.totals[o.value].value, 0) / j.value.length : null);
    return (k, y) => (l(), s("section", xt, [
      e("div", At, [
        e("div", null, [
          y[2] || (y[2] = e("p", { class: "vb-eyebrow" }, "实际摄入 · 与身体需求分别展示", -1)),
          e("h2", null, t(u.compact ? "已记录的营养摄入" : "当日营养摄入"), 1)
        ]),
        e("label", Nt, [
          y[3] || (y[3] = C("日期", -1)),
          e("input", {
            value: p.value,
            onChange: h,
            type: "date",
            max: x(L)(),
            "aria-label": "营养摄入日期"
          }, null, 40, Ct)
        ])
      ]),
      e("p", Mt, t(f.value.length ? `${f.value.length}项食物 · ${i.value} · ${r.value.knownEnergyCount}/${f.value.length}项有热量数据${_.value ? "（已合并AI估算）" : ""}` : "尚未记录；未记录不按摄入为0处理。"), 1),
      f.value.length && u.compact ? (l(), Y(Ce, {
        key: 0,
        entries: f.value,
        estimating: d.value,
        compact: "",
        chart: ""
      }, null, 8, ["entries", "estimating"])) : $("", !0),
      u.compact ? $("", !0) : (l(), s(N, { key: 1 }, [
        m.value ? (l(), s("div", Dt, [
          y[4] || (y[4] = e("p", null, "示例参考：175cm · 65kg · 男性 · 25 岁 · 轻度活动（活动系数 1.375）。填写档案后即使用你的参考值；实际摄入仅来自已保存的饮食记录。", -1)),
          e("button", {
            type: "button",
            class: "vb-button vb-button-soft",
            onClick: y[0] || (y[0] = (b) => k.$emit("navigate", "profile"))
          }, "填写我的档案")
        ])) : $("", !0),
        e("div", Et, [
          (l(), s(N, null, M(["主要营养", "维生素", "矿物质", "其他"], (b) => e("button", {
            key: b,
            class: "vb-button vb-button-quiet",
            "aria-pressed": v.value === b,
            onClick: (Pt) => v.value = b
          }, t(b), 9, St)), 64))
        ]),
        B(It, {
          rows: a.value,
          entries: f.value,
          section: v.value
        }, null, 8, ["rows", "entries", "section"]),
        e("details", Rt, [
          y[8] || (y[8] = e("summary", null, "查看完整表格", -1)),
          e("div", Bt, [
            e("table", Vt, [
              y[6] || (y[6] = e("caption", null, "已记录摄入与每日参考", -1)),
              y[7] || (y[7] = e("thead", null, [
                e("tr", null, [
                  e("th", null, "指标"),
                  e("th", null, "已记录摄入"),
                  e("th", null, "每日参考"),
                  e("th", null, "依据")
                ])
              ], -1)),
              e("tbody", null, [
                (l(!0), s(N, null, M(a.value, (b) => (l(), s("tr", {
                  key: b.id
                }, [
                  e("th", null, t(b.name), 1),
                  e("td", null, [
                    C(t(x(R)(b)) + " " + t(b.value == null && !b.range ? "" : b.unit), 1),
                    b.range ? (l(), s("small", jt, "含AI估算")) : $("", !0)
                  ]),
                  e("td", null, [
                    C(t(b.reference ? `${x(D)(b.reference.value)} ${b.reference.unit} · ${b.reference.kind}` : "暂无适用参考"), 1),
                    b.ratio != null ? (l(), s("small", Ft, "参考量的 " + t(Math.round(b.ratio * 100)) + "%（非健康评分）", 1)) : $("", !0)
                  ]),
                  e("td", null, [
                    e("details", null, [
                      y[5] || (y[5] = e("summary", null, "查看依据", -1)),
                      e("p", null, t(b.known) + "项数据库值，" + t(b.estimatedCount || 0) + "项AI估算。", 1),
                      e("p", null, t(x(H)(b)), 1),
                      b.missing.length ? (l(), s("p", zt, "缺失：" + t(b.missing.join("、")), 1)) : $("", !0),
                      b.reference ? (l(), s("p", Tt, t(b.reference.source || b.reference.note || b.reference.kind) + "；" + t(b.reference.kind), 1)) : $("", !0)
                    ])
                  ])
                ]))), 128))
              ])
            ])
          ])
        ]),
        y[9] || (y[9] = e("details", { class: "vb-intake-more" }, [
          e("summary", null, "查看参考依据与适用范围"),
          e("p", null, "成年人使用已登记的中国DRIs 2023公开表；未成年人使用Health Canada / NASEM参考表，不冒充中国DRIs。能量需求是公式估算，宏量比例是搭配示例；特殊生理阶段暂停通用目标。每100克食物成分先按确认的可食部克数换算；缺失宏量营养可显示AI单值估算，并与数据库值区分。"),
          e("p", null, "EAR为平均需要量，RNI/RDA用于规划膳食，AI为适宜摄入量，UL为最高可耐受摄入量，不能当作推荐目标。低于RNI不等于缺乏，低于AI无法据此判断不足。维生素E的α-生育酚与α-TE不直接比较。"),
          e("a", {
            href: "https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/assessment-summary.html",
            target: "_blank",
            rel: "noopener"
          }, "膳食评估原则"),
          C(" · "),
          e("a", {
            href: "https://www.cnsoc.org/drpostand/",
            target: "_blank",
            rel: "noopener"
          }, "中国DRIs公开参考表")
        ], -1)),
        B(Ue, {
          trend: E.value,
          metric: o.value,
          "end-date": p.value,
          days: A.value.length,
          "complete-days": j.value.length,
          mean: J.value,
          "onUpdate:metric": y[1] || (y[1] = (b) => o.value = b)
        }, null, 8, ["trend", "metric", "end-date", "days", "complete-days", "mean"])
      ], 64)),
      u.compact ? $("", !0) : (l(), s("p", Lt, "仅分析已记录食物，不作营养缺乏诊断。"))
    ]));
  }
}, Ut = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ot
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ut as I,
  Ce as _,
  Ot as a
};

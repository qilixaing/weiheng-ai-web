# 食物照片识别实测

模式为本地评委账号经 HTTP 请求配置的真实视觉上游，未替换模型。执行时间 2026-11-28T03:26:05.468Z。
源自五张已审原图的本地 JPEG 副本。候选返回率 **100%（5/5）**，该比例不代表准确率。上游主机 api.deepseek.com。
仪表盘证据照片尝试数 0 → 5，有识别候选 0 → 5。账户业务照片单独统计，未写入试用者餐食记录。


| 样本 | 候选摘要 | 估算区间 | valueType | 模型/分类 | 来源许可核对 |
| --- | --- | --- | --- | --- | --- |
| 芒果糯米饭 | 糯米饭（熟） 150 g、芒果（生，切片） 120 g、椰浆/椰奶调味汁 30 g、烤芝麻/碎花生 2 g | 接口只给单值，未提供区间 | ai-weight-estimate | deepseek-flash / 有识别候选，需核对 | 来源、作者和许可与已审照片清单一致 |
| 夏威夷披萨 | 夏威夷披萨（含火腿、菠萝、奶酪） 220 g、菠萝（熟制配料） 45 g、火腿（披萨配料） 35 g、奶酪（披萨用，融化） 40 g、番茄酱/披萨酱 20 g、烹调用油（配料估算） 8 g | 接口只给单值，未提供区间 | ai-weight-estimate | deepseek-flash / 有识别候选，需核对 | 来源、作者和许可与已审照片清单一致 |
| 韩式饺子 | 饺子（水煮，可见约6-7个） 180 g、酱油（蘸料） 15 g | 接口只给单值，未提供区间 | ai-weight-estimate | deepseek-flash / 有识别候选，需核对 | 来源、作者和许可与已审照片清单一致 |
| 豉椒排骨饭 | 返回 5 项候选 | 接口只给单值，未提供区间 | ai-weight-estimate | deepseek-flash / 有识别候选，需核对 | 来源、作者和许可与已审照片清单一致 |
| 印度奶茶 | 印度奶茶 240 g、饼干 30 g、肉桂棒 3 g、八角 1 g、姜片 3 g | 接口只给单值，未提供区间 | ai-weight-estimate | deepseek-flash / 有识别候选，需核对 | 来源、作者和许可与已审照片清单一致 |

## 来源

- 芒果糯米饭，Dennis Wong from Hong Kong, Hong Kong。 [原图](https://commons.wikimedia.org/wiki/File:Mango_sticy_rice_(3859549574).jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · [本地 JPEG](../assets/food-catalogue/e062a7e2c39b65bd355d.jpg)。 SHA-256 `a486d0f1b1e60a8fcefc329aad9a8e82adf3895526472c825817e6a48b8d51ef`。
- 夏威夷披萨，@joefoodie from USA。 [原图](https://commons.wikimedia.org/wiki/File:Hawaiian_pizza_1.jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · [本地 JPEG](../assets/food-catalogue/d8952ddd7d9f1f082bd6.jpg)。 SHA-256 `93abc5174fa05599ac3e70c60875de8ce8228e2fc78860e089c8f489cdcb86c9`。
- 韩式饺子，국립국어원。 [原图](https://commons.wikimedia.org/wiki/File:Jjinmandu_(steamed_dumplings).jpg) · [CC BY-SA 2.0 kr](https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en) · [本地 JPEG](../assets/food-catalogue/784a43343df1491e291d.jpg)。 SHA-256 `98a5a822135a53a039178a1c308b7fe1e3d8a0e3cdf293e57c1bd7e7343bf17d`。
- 豉椒排骨饭，Ceeseven。 [原图](https://commons.wikimedia.org/wiki/File:Spare_Ribs_in_Black_Bean_%26_Bell_Pepper_Sauce_with_Rice.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · [本地 JPEG](../assets/food-catalogue/c130c9d6dcd4d63b6881.jpg)。 SHA-256 `84ebc459392e889f24b313681541a4825706efc9efcae148be0cc0a6b9a3a1fe`。
- 印度奶茶，Miansari66。 [原图](https://commons.wikimedia.org/wiki/File:Masala_Chai.JPG) · [Public domain](https://commons.wikimedia.org/wiki/Commons:Public_domain) · [本地 JPEG](../assets/food-catalogue/055ed0dee96507596ac9.jpg)。 SHA-256 `f99e9ab4d2007ebfd4d1b42a53a31f348705c4849075a86b491907576bc6ce0a`。

克数未经称重。名称、食材组成和份量仍需人工核对。失败保留接口分类，单值不改写成区间。

## 已知局限与确认流程

以上为改造前的真实模型样本。以前识别结果可能直接关联目录并显示数值。新版将低置信、状态不一致和未匹配目录的结果送入改选流程，只展示模型确实提供的估重区间。所有候选都须由用户确认身份，之后才可查看目录数值、核对份量并加入记录。目录状态冲突和确认门槛由独立的 mock 回归测试验证。置信度为模型自评，未经过概率校准。

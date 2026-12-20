# 维衡 AI · 校园用餐演示与验证记录

2026-12-20 · 本地测试 · [赛项评分依据](https://m.saikr.com/vse/2026AIWEBKF)

## 现场演示

1. 在「膳食方案」打开「本地组合比选」，设置预算 4 元，添加白米饭（rice）100 克 3 元和苹果（apple）100 克 1 元。
2. 设能量下限 89、上限 91 kcal，勾选苹果售罄，点击「重新规划并复核」。该区间专用于检验求解器边界，不用作一餐的推荐目标。
3. 整份、75 克和 50 克均不满足区间。系统保持整份价格，计算单项可行重量区间，在 0.1 克精度下选择 69.2 克。本站 /mcp 完成 initialize、tools/list、tools/call，calculate_nutrition 返回能量 89.96 kcal、蛋白质 1.86148 克。用户可展开复核过程，确认后才加入草稿。
4. 预算降为 2 元。此时差额 1 元，系统停止，不调用计算工具。再尝试提高蛋白质下限，检查约束冲突时不会擅自放宽。

这是本地规则求解与只读工具校验。每组最多选 8 项，自动调量一次只改变一种食物，未覆盖多项同时调整。上述两次实测直接调用项目 replan 函数与本地服务。

## 检索验证

原有 40 题中，32 道正例首条命中，8 道负例返回空结果。新增校园口语开发集 11 题首条均命中预期主题，8 道干扰题均未返回通用指南。两组分开计算。主题与意图共同触发的规则参与了开发集调优，不能据此推算真实用户准确率。没有重跑大模型盲评。

复现命令为 node --test tests/nutrition-knowledge.test.mjs tests/campus-scenarios.test.mjs tests/replan-forecast.test.mjs。原有 40 题首位统计需逐题比较 retrieveNutritionKnowledge(question)[0]?.id 与 expectedId，空结果按 null 计。自动化工具测试使用桩，现场应另行展开真实调用记录。

参考资料包括[中国营养学会公开八准则](https://dg.cnsoc.org/article/04/J4-AsD_DR3OLQMnHG0-jZA.html)和[美国 NIH ODS 钙资料](https://ods.od.nih.gov/factsheets/Calcium-Consumer/)。

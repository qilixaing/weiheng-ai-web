# 首页入口：直接显示概览

按最新要求取消首次进入的三步配图引导。无档案或无饮食记录时，也直接显示身体档案、摄入汇总、能量参考等正常概览内容；缺失数据保持未填写或未知，不创建演示数据。

改动：src/pages/OverviewPage.vue 移除空态分支；删除 OverviewFirstSteps.vue、overviewFirstSteps.js 及对应旧测试；tests/overview-entry.test.mjs 实际渲染缺档案与已有档案的概览；scripts/verify-web-finish.mjs 同步验证直接进入概览。仅更新 OverviewPage 的移动导航字节基准，其他页面与加载动画基准保留。

验证：npm test 214/214 通过，类型检查及本地构建通过。旧引导截图已移除。未提交 Git、未推送、未部署云端。

# 网页层收尾验收（2026-12-02）

本轮按最新 R1–R4 执行，仅桌面主项目本地生效；未部署、未 Git 提交或推送，未修改真实用户数据。

## 改动清单

| 文件 | 改动 |
| --- | --- |
| src/pages/OverviewPage.vue | Hero 定位、三个关于页锚点芯片；档案或记录缺失时显示三步轻量卡；仅新增内容使用局部样式 |
| src/App.vue | 七个子页面路径映射、初次载入路径识别、导航、popstate、关于页锚点同步 |
| server.mjs | 七条公开路径返回现有入口 HTML；请求最前统一添加安全响应头；后台权限保持原校验 |
| server/security-headers.mjs（新增） | CSP、nosniff、Referrer-Policy、DENY；production HSTS；精确哈希放行现有启动脚本 |
| index.html | 新增 og:title、og:description、og:image、og:type、twitter:card；未改加载环内容或逻辑 |
| tests/web-finish.test.mjs（新增） | 安全头、production HSTS、加载脚本哈希、分享标签、七条路由 GET/HEAD、404 和后台权限回归 |
| tests/demo-payment.test.mjs | 更新后续明确授权文件范围；首页剔除新增分享标签并归一换行后校验原内容，继续保护背景与启动逻辑 |
| scripts/verify-web-finish.mjs（新增） | 独立临时服务、数据库及浏览器验证路由刷新、历史导航、锚点、四种空态、375px 与 CSP |
| docs/web-finish-verification.json（新增） | 浏览器实际断言结果 |
| docs/SCORING_EVIDENCE.md | 追加本轮实现与验收证据 |
| docs/evidence/overview-first-steps-desktop.png、overview-first-steps-mobile.png、overview-with-records-isolated-fixture.png | 浏览器截图 |
| content-dist/ | 从桌面主项目重新构建的前端产物 |

除 OverviewPage 的明确首页要求外，本轮未修改七个子页面组件；未改全局配色、背景和加载环；未添加弹窗引导。

## 验证结果

- npm test：203/203 通过，0 失败。
- npm run typecheck：通过。
- node scripts/local-start.mjs --build-only：通过；后续 --check 返回 needsBuild=false。
- node scripts/verify-web-finish.mjs：通过。数据全部为隔离浏览器临时状态，仅用于空态条件断言，不是真实用户试用数据；未调用真实模型。
- 本地主项目 localhost:4173 已重启，根路径与七个子页面均实际返回 HTTP 200，带 CSP、nosniff 和 X-Frame-Options: DENY。
- production 响应含 HSTS；开发模式不下发 HSTS。
- 浏览器未发现 CSP 违规，原启动脚本与加载环可正常结束。
- 目录实数核对：总条目 3395，有 source.id 的条目 2227。本轮没有修改食物浏览页和关于页数字。

## 七条路由刷新

| 路径 | 实际页面 | HTTP GET/HEAD | 浏览器刷新保持页面 |
| --- | --- | --- | --- |
| /chat | 维衡 AI 助手 | 通过 | 通过 |
| /diary | 饮食记录 | 通过 | 通过 |
| /plan | 膳食方案 | 通过 | 通过 |
| /analysis | 营养分析 | 通过 | 通过 |
| /foods | 食物浏览 | 通过 | 通过 |
| /profile | 个人档案 | 通过 | 通过 |
| /about | 关于 | 通过 | 通过 |

原 / 继续默认概览；前进/后退、三步按钮和三个关于页锚点均通过浏览器断言。路由映射仅在 App.vue，服务端只补入口 HTML 的路径白名单。

## 空态切换与截图

- 无档案、无记录：显示三步卡。
- 有档案、无记录：显示三步卡。
- 无档案、有记录：显示三步卡。
- 有完整档案且有记录：三步卡消失，恢复原有数据区。
- 375px：无横向溢出；空态没有弹窗或遮罩。

[桌面空态](evidence/overview-first-steps-desktop.png) · [手机空态](evidence/overview-first-steps-mobile.png) · [隔离测试数据的正常态](evidence/overview-with-records-isolated-fixture.png)

本轮未验证社交平台公开抓取预览效果，未进行任何线上部署。

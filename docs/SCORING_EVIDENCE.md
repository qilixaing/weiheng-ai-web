# 评分证据索引（本地开发态）

本页只登记已落地、可重跑的证据。分数由比赛评委决定；这里不宣称自动满分，也不把模拟接口测试当作真实模型或真实用户试用。

| 评分维度 | 可复核交付 | 测量边界 |
| --- | --- | --- |
| AI 技术深度（35%） | [Agent 实测与运行 ID](AGENT_EVALUATION.md)、[真实照片](PHOTO_EVALUATION.md)、[RAG](RAG_EVALUATION.md)、[MCP](MCP.md)、[AI 安全](AI_SAFETY.md) | 初始 Agent 5/5 有有效方案，3 个强约束加测有 1 次真实修复触发，最终未形成可提交方案。真实上游重试未观察到。照片候选返回率为 100%（5/5），照片名称与份量尚未人工逐项验收。 |
| 创新性（25%） | [同题 A/B](AB_EVALUATION.md)、[可机读结果](ab-evaluation.json)、[工具方案实测](AGENT_EVALUATION.md) | 6 组同题真实回答的关键词命中均为 5/6；有证据组 5 个正样本均引用预期证据。关键词评分不等同于人工质量评估。 |
| 前端工程（10%） | [验收清单](ACCEPTANCE_REPORT.md)、[评委登录实测](JUDGE_VERIFY.md)、评委后台质量卡、系统自检、备份导出 | 构建和类型检查为工程验证，运行统计基于本地。 |
| 实用性（10%） | [实测试用说明](TRIAL_PROTOCOL.md)、[试用汇总](TRIAL_REPORT.md)、[Agent 任务](AGENT_EVALUATION.md) | 尚无真实参与者试用记录，不能推断完成率或满意度。 |
| 用户体验（10%） | 后台空态去向、照片确认与改选，[视频分镜](VIDEO_SCRIPT.md)、[验收清单](ACCEPTANCE_REPORT.md) | 本地验证；未做独立用户体验和线上设备对照。 |
| 社会商业（10%） | [积分权益和微信支付接入](BACKEND_MEMBERSHIP.md)、[真实试用协议](TRIAL_PROTOCOL.md) | 支付测试使用测试签名；真实收入、线上商户联调和社会效果未验证。 |

| 评分子项 | 实现文件 | 评委验证方法 | 报告或页面 | 当前边界 |
| --- | --- | --- | --- | --- |
| Agent 约束校验与修复 | `src/lib/planValidation.js`、`server/ai-api.mjs`、`scripts/run-agent-evidence.mjs` | 模拟测试运行 `npm test`；真实加测可运行 `node scripts/run-agent-evidence.mjs --strong-constraints`，运行 ID 可在后台核对 | [Agent 真实实测](AGENT_EVALUATION.md) | 加测触发一次修复，未观察到真实上游重试。故障注入为独立工程测试。 |
| 大模型集成与 SSE | `server/ai-api.mjs`、`src/pages/AiDietAssistantPage.vue` | `node --test tests/ai-api.test.mjs`，检查上游 500、超时、429、坏 JSON 的分类与一次重试；在 AI 助手页面观察流式响应 | `docs/AI_INTEGRATION.md` | 自动化仅使用模拟上游；未测真实模型首字延迟。 |
| RAG 本地证据与检索 | `src/data/knowledgeEvidence.js`、`src/lib/nutritionKnowledge.js`、`src/pages/AiDietAssistantPage.vue` | `npm run rag:eval`；在 AI 助手询问“RNI 是什么”，展开本地参考依据 | `docs/RAG_EVALUATION.md`、`docs/rag-evaluation.json` | 40 题是自建固定工程回归集，非真实用户或临床验证；未评估真实模型是否严格引用。 |
| MCP 只读工具 | `server/mcp-server.mjs`、`server.mjs` | `node --test tests/mcp-server.test.mjs`；按 `docs/MCP.md` 从本地目录查食物 | `docs/MCP.md` | 仅本地协议测试；公开部署的网关限流仍需单独验证。 |
| AI 安全 | `server/ai-api.mjs`、`tests/ai-safety.test.mjs` | `node --test tests/ai-safety.test.mjs`；20 组攻击输入模拟上游越权请求 | `docs/AI_SAFETY.md` | 不是对真实模型全部攻击方式的覆盖；照片文字注入尚未真实模型实测。 |
| 评委后端管理 | `auth-store.mjs`、`server/admin-api.mjs`、`src/pages/BackendPage.vue` | 本地进入后台，检查质量卡、运行监控、对照实验和系统自检。普通账号不可访问管理 API | [验收清单](ACCEPTANCE_REPORT.md) | 本地数据已显示，线上评委账号待验证。 |
| 会员额度演示 | `server/membership.mjs`、`src/pages/MembershipPage.vue`、`src/pages/AiDietAssistantPage.vue` | `node --test tests/membership.test.mjs tests/backend-access.test.mjs`；查看会员页并用评委账号切档 | `docs/BACKEND_MEMBERSHIP.md` | 未接支付；历史期限、PDF 导出权限尚未服务端强制控制，未作为已开放权益。 |

其余评分子项完成并经过相应验证后再追加，未完成项不计作现有能力。


## 2026-12-02 照片补估与保存后分析

| 评分项 | 实现文件 | 验证方法 | 报告与截图 |
| --- | --- | --- | --- |
| 多模态与交互体验 | src/components/PhotoRecognitionPanel.vue、src/lib/photoEstimation.js、src/pages/DiaryPage.vue | npm test；node scripts/verify-photo-flow.mjs 验证自动补估、身份隔离、确认缓存复用 | [流程验收](PHOTO_FLOW_ACCEPTANCE.md)；evidence/photo-auto-supplement-mock.png（模拟接口） |
| 用户体验与前端工程 | src/App.vue、src/pages/ProfilePage.vue、src/components/AiReportModal.vue、src/components/NutrientSummary.vue、src/components/MealPlanningAgent.vue | 保存后自动分析；1280px 间距和375px无溢出；类型检查和构建 | [流程验收](PHOTO_FLOW_ACCEPTANCE.md)；evidence/save-auto-analysis-mock.png（模拟接口） |

本轮未新增真实模型质量评测；未以模拟值充当实际识别准确率或真实用户数据。


## 2026-12-02 网页层收尾

| 评分项 | 实现文件 | 验证方法 | 报告与截图 |
| --- | --- | --- | --- |
| 用户体验与产品定位 | src/pages/OverviewPage.vue、src/App.vue | 七条真实路径刷新、前进后退、关于页锚点、四种空态切换与375px回归 | [网页验收](WEB_FINISH_ACCEPTANCE.md)；evidence/overview-first-steps-mobile.png |
| 前端工程与安全 | server.mjs、server/security-headers.mjs、index.html | npm test 203项；类型检查与构建；真实HTTP安全头和production HSTS；浏览器CSP零违规 | [网页验收](WEB_FINISH_ACCEPTANCE.md)；web-finish-verification.json |

浏览器状态数据来自隔离测试环境，不是真实用户试用；本轮未调用模型或部署线上。


## 2026-12-02 手机导航精简

| 评分项 | 实现文件 | 验证方法 | 报告与截图 |
| --- | --- | --- | --- |
| 用户体验 | src/components/AppSidebar.vue、src/components/MobileMoreDrawer.vue、src/styles/mobile-navigation.css | 375/390/430px五项底栏、更多抽屉、44px热区与11px文字断言；角色可见性、关闭、跳转验证 | [手机导航验收](MOBILE_NAVIGATION_ACCEPTANCE.md)；evidence/mobile-navigation-375.png |
| 前端工程 | src/lib/mobileNavigation.js、tests/mobile-navigation.test.mjs、scripts/verify-mobile-navigation.mjs | npm test全绿；原页面与样式指纹一致；761/1280px桌面几何、字体和颜色对照一致 | [验收报告](MOBILE_NAVIGATION_ACCEPTANCE.md)；mobile-navigation-verification.json |

所有浏览器交互使用隔离测试数据与临时评委账号，未调用真实模型或修改真实用户数据。


### 2026-12-02 手机底栏玻璃与圆角

- 对应评分项：用户体验、前端工程。实现：src/styles/mobile-navigation.css；验证：scripts/verify-mobile-navigation.mjs。
- 手机底栏外框28px圆角、选中项21px圆角、24px模糊与透明渐变，边距8px；375/390/430px底栏仍为64px，热区大于44×44px，无横向溢出或内容遮挡。桌面及原页面指纹与基线一致。
- npm test：206/206通过；构建通过。截图：[玻璃底栏](evidence/mobile-navigation-glass-390.png)。浏览器使用隔离测试数据，无真实模型调用。


### 2026-12-03 窄屏顶栏修正

- 评分项：用户体验、前端工程。实现：src/styles/content.css，局限于761–950px。
- 验证：scripts/verify-narrow-topbar.mjs，四个宽度×两种角色×七个页面，共56组通过；范围外375/430/760/951/1180/1280px的规则关闭/开启布局对照一致。npm test：206/206通过。
- [验收与文件清单](NARROW_TOPBAR_ACCEPTANCE.md)；截图evidence/narrow-topbar-761.png至narrow-topbar-950.png。使用隔离测试账号，无真实模型调用。


### 2026-12-03 手机首页亮点单行

- 用户体验：src/styles/mobile-navigation.css，仅760px以下调整三个亮点标签的换行、字号与内边距，保留完整原文和跳转。
- scripts/verify-mobile-highlights.mjs：320/375/390/430px同排、全文可见、无横向溢出；1280px桌面几何与原基线一致，来源跳转通过。npm test：206/206通过；构建通过。
- 截图：[手机亮点标签](evidence/mobile-highlights-row.png)；结果：mobile-highlights-verification.json。测试使用隔离浏览器，无真实模型调用。


### 2026-12-03 保存后清空照片识别面板

- 评分项：多模态、用户体验。实现：src/composables/useLocalNutrition.js、src/components/PhotoRecognitionPanel.vue。
- 验证：tests/storage.test.mjs、scripts/verify-photo-flow.mjs；保存失败保留输入，成功后清空当前照片与识别列表，刷新不重复识别；历史饮食记录与营养快照保留。npm test：208/208通过，类型检查及构建通过。
- [验收补充](PHOTO_FLOW_ACCEPTANCE.md)；截图evidence/photo-after-save-cleared-mock.png。浏览器上游使用模拟结果，无真实模型调用。

### 2026-12-03 取消首次引导，直接进入概览（本地）

- 评分项：用户体验。实现：src/pages/OverviewPage.vue；移除首次访问图文分支，缺数据也显示正常概览，未知值不补零。
- 验证：tests/overview-entry.test.mjs、scripts/verify-web-finish.mjs；npm test 214/214、类型检查、本地构建通过。
- [验收说明](HOMEPAGE_FIRST_VISIT.md)。未提交或部署；本条取代此前的首次访问引导展示。

### 2026-12-05 游客两次免费识别与照片单次计费

- 评分项：多模态、用户体验、社会商业。服务端事务控制游客累计两次免费识别；同一照片请求内完成识别与缺失营养补估，只计费一次，失败退款或退回免费次数。
- 实现：server/membership.mjs、server.mjs、server/ai-api.mjs、src/lib/membershipRules.js、src/lib/creditClient.js、src/components/CreditCostHint.vue、src/components/PhotoRecognitionPanel.vue、src/pages/MembershipPage.vue。
- 验证：tests/membership.test.mjs、tests/photo-billing-http.test.mjs；全量 217/217、类型检查、构建通过。[规则与验收](PHOTO_BILLING.md)。上游为明确模拟的本地服务，无真实模型调用，不作为识别准确率证据。

### 2026-12-05 注册图形验证码成功后收起

- 评分项：用户体验。实现：src/components/AccountDialog.vue；图形验证与邮件发送成功后隐藏，失败、重发和修改邮箱保留或恢复校验；不改服务端注册安全要求。
- 验证：tests/account-dialog-captcha.test.mjs 实际 Vue 组件模拟交互通过。[验收说明](PHOTO_BILLING.md)。未发送真实邮件。

### 2026-12-05 照片识别与保存后首次报告合并消费

- 实现：server/photo-report-billing.mjs、server.mjs、server/ai-api.mjs；DiaryPage、useLocalNutrition、foodNutrition、useAiReports 保留和传递身份绑定凭证。
- 验证：tests/photo-report-billing.test.mjs、tests/photo-billing-http.test.mjs；218/218、类型检查、本地构建通过。[规则与验证](PHOTO_BILLING.md)。联调使用明确模拟的本地上游，无真实模型调用。

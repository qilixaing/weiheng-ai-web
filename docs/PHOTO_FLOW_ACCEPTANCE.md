# 照片补估与自动分析验收（2026-12-02）

本轮修改直接交付桌面主项目，仅本地生效，未部署、未提交或推送 Git。未修改真实用户饮食数据。

## 实现

- 照片结果删除状态不匹配的红色说明；保留生熟冲突的食物身份隔离和改选入口。
- 选图后自动识别，识别完成后自动补估缺失宏量营养；不会自动确认身份或保存饮食记录。
- 补估缓存绑定名称、份量和目录身份，确认加入时复用；编辑后旧补估失效，避免误用。补估失败可重试，不伪造数值。
- 删除单独的“AI 补估并加入”按钮，统一确认流程。现有积分规则继续由服务端执行，界面说明补估的额外消耗。
- 保存饮食记录后自动打开分析并生成报告，不再受旧的关闭开关影响；报告失败可重试。
- 汇总卡片移除“数据不完整”小字；未知值仍显示暂无数据，展开计算依据可核对覆盖范围。
- 膳食方案按钮与积分提示之间增加 18px 间距，窄屏自动换行。

## 自动化结果

- npm test：201/201 通过。
- npm run typecheck：通过。
- node scripts/local-start.mjs --build-only：通过；构建指纹检查 needsBuild=false。
- node scripts/verify-photo-flow.mjs：通过。使用独立临时浏览器和本地模拟服务；全部 AI 响应为 mock，未调用真实模型，未扣真实积分。
- 浏览器验证：选图自动识别、自动补估、确认时补估不重复调用、核对前不加入、保存后自动生成报告、1280px 按钮间距、375px 无横向溢出。
- 本地主项目服务 http://localhost:4173/ 返回 200，实际提供的前端资源清单与磁盘构建一致。

## 产物

- 单元测试：tests/photo-estimation.test.mjs。
- 浏览器回归：scripts/verify-photo-flow.mjs；模拟服务 tests/ui-fixture-server.mjs。
- [自动补估（模拟界面）](evidence/photo-auto-supplement-mock.png)
- [保存后自动分析（模拟界面）](evidence/save-auto-analysis-mock.png)
- [方案按钮间距（模拟界面）](evidence/agent-submit-spacing-mock.png)

真实模型识别和补估质量本轮未重测；上述通过仅代表功能流程和工程回归通过。


## 2026-12-03 保存后清空照片面板

- src/composables/useLocalNutrition.js：成功保存后同时清空草稿photoId、recognition、entries、appliedBatches，保留savedEntries作为同日继续追加的基础；历史记录中的营养快照和照片附件引用保留。
- src/components/PhotoRecognitionPanel.vue：照片引用切换时重置预览及改选状态，保存过的草稿不再从旧版照片字段回填。
- tests/storage.test.mjs 与 scripts/verify-photo-flow.mjs 已验证：保存失败保留照片及识别列表；成功保存清空当前面板、饮食数据仍完整；刷新后不恢复旧面板，不再调用识别。tests/ui-fixture-server.mjs补齐既有页面路径，仅供模拟测试。
- npm test：208/208通过；类型检查、构建通过；浏览器模拟AI流程通过，未调用真实模型或扣真实积分。
- [保存后清空面板（模拟流程截图）](evidence/photo-after-save-cleared-mock.png)

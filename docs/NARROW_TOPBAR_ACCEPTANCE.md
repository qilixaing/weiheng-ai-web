# 窄屏顶栏验收（2026-12-03）

- 产品文件仅修改 src/styles/content.css：在原 max-width:950px 段内追加 min-width:761px 的局部规则。面包屑不折行、右侧按钮不收缩，仅该范围隐藏状态小字；空间不足时省略前缀，保留当前页名称。
- 未修改页面组件、配色、手机导航或加载环；未 Git 提交或推送。
- 验证支持文件：新增 scripts/verify-narrow-topbar.mjs；更新 tests/mobile-navigation.test.mjs、tests/demo-payment.test.mjs、scripts/verify-mobile-navigation.mjs，使历史校验仅允许这段明确标记的窄屏规则，其余字节继续核对。
- npm test：206/206 通过，0失败；本地构建通过，localhost:4173 已实际提供最新 CSS。
- 四个宽度761/800/900/950px，各覆盖普通状态与隔离评委账号的七个页面，共56组浏览器断言通过：顶栏单行、面包屑不折行、当前页名称可见、无横向滚动。
- 范围外375/430/760/951/1180/1280px，关闭和开启新增规则的实际布局对照一致。对照结果：narrow-topbar-baseline.json、narrow-topbar-verification.json。
- 全部验证使用临时数据库及隔离浏览器，没有修改真实用户数据，也未调用真实模型。

截图：[761px](evidence/narrow-topbar-761.png) · [800px](evidence/narrow-topbar-800.png) · [900px](evidence/narrow-topbar-900.png) · [950px](evidence/narrow-topbar-950.png)

# 移动端导航精简验收（2026-12-02）

仅桌面主项目本地修改，未 Git 提交或推送，未部署线上。没有新增页面，也未修改任何已有页面组件内容、配色或加载环。

## 改动清单

| 文件 | 内容 |
| --- | --- |
| src/components/AppSidebar.vue | 保留原桌面侧栏原样；760px 以下渲染五项手机底栏，按需打开更多抽屉 |
| src/App.vue | 接收抽屉帮助动作，给账号按钮增加手机选择类名 |
| src/HomeEntry.vue | 为加载兜底外壳的账号按钮添加同一类名；桌面表现不变 |
| src/lib/mobileNavigation.js（新增） | 四个主页面和更多菜单配置；评委角色才包含后端管理 |
| src/components/MobileMoreDrawer.vue（新增） | 复用已有弹层的关闭、Esc、焦点约束；锁定背景滚动，退出时恢复 |
| src/styles/mobile-navigation.css（新增） | 全部规则位于 max-width:760px 内；64px 底栏、安全区高度封顶72px、顶栏收纳、44px 热区 |
| tests/mobile-navigation.test.mjs（新增） | 导航目标、评委显示条件、原页面/样式/加载 HTML 指纹与桌面侧栏原文校验 |
| tests/demo-payment.test.mjs | 将本轮明确授权的导航组件纳入后续变更范围 |
| scripts/verify-mobile-navigation.mjs（新增） | 三手机宽度、菜单交互、评委角色与桌面布局对照的可重跑浏览器验收 |
| docs/mobile-navigation-baseline.json（新增） | 修改前捕获的 761px/1280px 桌面几何、字体、颜色，以及页面、原样式与入口 HTML 指纹 |
| docs/mobile-navigation-verification.json（新增） | 实际浏览器断言结果 |
| docs/SCORING_EVIDENCE.md | 追加本轮实现和验证证据 |
| docs/evidence/mobile-navigation-375.png、mobile-navigation-390.png、mobile-navigation-430.png | 三个手机宽度的实际页面截图 |
| docs/evidence/mobile-more-375.png、mobile-more-390.png、mobile-more-430.png、mobile-more-judge-390.png | 更多抽屉和隔离评委测试截图 |
| content-dist/ | 最新本地构建产物 |

## 验收结果

- npm test：206/206 通过，0 失败。
- npm run typecheck：通过。
- node scripts/local-start.mjs --build-only：通过，后续 --check 为 needsBuild=false。
- node scripts/verify-mobile-navigation.mjs：通过。使用独立临时数据库、浏览器和随机生成的测试凭据，不涉及真实用户数据、真实支付或模型调用。
- 761px、1280px：侧栏、顶栏、主内容的布局尺寸、字体、颜色与修改前捕获结果一致。
- 原页面文件、原 content.css/campus.css 和加载 HTML 的 SHA-256 均未变化；原桌面侧栏模板逐字一致。
- 更多抽屉可通过关闭按钮、Esc 和选择目的地关闭；切回桌面时自动关闭并恢复滚动；关闭后恢复焦点。
- 四个底栏目的地、五个次级页面以及原帮助弹窗均能打开。
- 游客不显示后端管理；隔离的真实登录评委角色显示后端管理。原服务端权限校验未改。
- 本地主项目 localhost:4173 已实际提供新导航样式与最新资源清单。

| 手机宽度 | 横向滚动 | 底栏高度 | 底栏热区 | 顶栏热区 | Tab字号 | 内容与底栏重叠 |
| --- | --- | --- | --- | --- | --- | --- |
| 375px | 无 | 64px | 约67.4×54px | 44×44px | 11px | 无 |
| 390px | 无 | 64px | 约70.4×54px | 44×44px | 11px | 无 |
| 430px | 无 | 64px | 约78.4×54px | 44×44px | 11px | 无 |

以上尺寸来自高度900px的浏览器视口实测。安全区额外空间按样式计算，总底栏高度不超过72px；未声称完成实体手机测试。

## 玻璃圆角补充

手机底栏改为悬浮玻璃：外框28px圆角，选中项21px圆角，24px模糊与透明渐变、边缘高光；底部及两侧留8px。内容预留高度同步调整，底栏仍为64px，桌面保持不变。浏览器断言已核对实际玻璃与圆角样式。

[玻璃底栏局部截图](evidence/mobile-navigation-glass-390.png)

## 截图

- [375px 底栏与顶栏](evidence/mobile-navigation-375.png)
- [390px 底栏与顶栏](evidence/mobile-navigation-390.png)
- [430px 底栏与顶栏](evidence/mobile-navigation-430.png)
- [390px 更多抽屉](evidence/mobile-more-390.png)
- [390px 评委更多菜单](evidence/mobile-more-judge-390.png)

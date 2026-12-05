# 后端管理与会员演示（本地开发态）

## 后端管理

服务器从 `JUDGE_ACCOUNTS` 读取逗号分隔的评委白名单。启用 `WEIHENG_ENABLE_JUDGE_ACCOUNT=1` 时，也会把 `WEIHENG_JUDGE_EMAIL` 加入白名单。启动时按名单同步账号角色。普通账号和游客访问 `/backend` 或用户详情路径均为 404。后台 API 对游客返回 401，对普通或禁用账号返回 403。

评委角色拥有管理权限。正式环境只应将此角色授予获准查看账号数据的人员。后台提供仪表盘、用户管理、AI 运行监控、评估中心、会员与额度、内容数据、审计日志和系统信息。个人档案、已同步记录、对话和照片可只读查看。打开详情、读取各标签和查看单张照片均记录操作者、对象、类别与时间。账号资料的管理写操作限切档与启用／禁用。

AI 请求和 Agent 运行统计从服务启用后开始累积。日志保留模型、类型、耗时、结果和校验步骤。原始提示与对话留在对话数据中。A/B 评估使用同一固定题集对照字面检索和当前 RAG 检索。可通过后台按钮或 `npm run ab:eval` 运行；它不衡量生成模型质量。

备份下载为包含 SQLite 数据快照和照片的 ZIP。快照排除了密码哈希、盐、会话、验证码及其他凭据字段，可用于数据核查。只能从原浏览器读取的照片或附件不在服务器备份范围内。网页导出支持业务与媒体负载不超过 64 MiB。

## 会员、积分与微信支付

积分单价、发放额和会员售价统一定义在 `src/lib/membershipRules.js`。基础版与游客按北京时间每日领取积分，付费档位在有效期内按北京时间自然月发放。已到账积分可跨天、跨月累计。游客积分绑定当前浏览器。服务端按功能扣分，失败退回，余额不足返回 429 `CREDITS_EXHAUSTED`。记录、查看、编辑、食物浏览永久免费。

年会员按 12 个月总价打八折。月会员和年会员均为单次支付。已购会员时段顺延，支付回调验签后激活或排入下一时段，付费期间的档位与积分可在后台查看。评委切换自己的演示档位会写入审计。

根据 `.env.example` 在服务端配置微信支付商户号、绑定的 AppID、商户证书序列号及私钥路径、微信支付公钥 ID 及文件路径、APIv3 密钥和公网 HTTPS 通知地址。地址路径为 `/api/payment/wechat/notify`，必须指向保存原始订单的同一应用和数据库。配置完整后启用 `WECHAT_PAY_ENABLED=1` 并重启服务。Native 接口按订单生成付款码，固定经营收款码无法关联到应用订单。

微信成功通知和主动查单均通过微信签名验证。应用核对订单号、商户号、AppID、金额及币种，把会员生效、首期积分和支付状态写入同一事务。浏览器可查询本账号的付款结果。服务启动和运行期间会补查近期未确认订单，即使用户已关闭页面。付款码到期后仍补查 24 小时，微信成功通知可继续处理。

验证命令为 `node --test tests/backend-access.test.mjs tests/membership.test.mjs tests/wechat-pay.test.mjs`。测试使用独立数据库，支付链路以测试密钥签名并验证，实际商户到账需另行联调。

## 本地演示支付

PAYMENT_MODE 默认 production，.env.example 同样默认 production。缺少商户配置或未显式启用收款时，会员页显示“微信支付暂未开放”。

显式配置 PAYMENT_MODE=demo 并重启可进入本地演示。建议用独立 VITABALANCE_DATA_DIR 体验，演示确认会在对应数据空间实际记录会员时段和演示积分。演示密钥由 generateKeyPairSync 在当前进程内生成，退出后丢弃，不写入仓库或浏览器。订单、处理页、成功态均标注“演示支付·本地模拟·不真实扣款”。

下单复用 Native 请求签名构造，本地传输适配器验证商户签名后返回本地演示订单标识。演示流程没有微信付款码或微信官方网络调用。用户点击“本地模拟确认”后，本地生成 AEAD_AES_256_GCM 加密资源和 RSA 回调签名，再经过原有 notify 的验签、解密、订单金额与币种检查及事务到账管线。模拟确认接口检查当前账号、订单归属、模式和 Origin，金额与积分由服务端产品表决定。

wechat_credit_orders.payment_mode 记录 demo 或 production，旧订单默认 production。演示签名与生产凭据分开，跨模式订单不可查付。重复演示回调拒绝，生产回调继续采用原来的幂等返回。演示订单不会主动请求微信查单，reconcile 在演示模式直接退出。订单生效复用 membership_terms，demo 标记保留在时段中，演示首次及后续月度发放流水为“演示充值”，管理审计动作为 demo-membership-paid。备份保留模式标记。演示期满后按既有规则回基础档，已到账积分保留。

已有效的会员再次开通会顺延，首期积分仅在对应时段生效且当月该档位未发过时到账。本月已领取对应档位积分时，重复开通不重复发分。切回生产配置前应核对使用的数据空间；生产默认行为不会自动删除已保存的演示业务记录。

会员页从统一规则表换算基础积分可用次数，余额可用次数共享同一余额。消耗结构来自服务端对全部 credit_ledger 的净扣费聚合，按请求引用扣除失败退款，和页面最近50条流水展示范围独立。

真实支付与收入待生产商户资质验证。本地演示金额、订单和积分只验证产品流程，不计为真实收入。

## 本轮验证

npm test 197/197 通过，类型检查和生产构建通过。新增测试覆盖演示验签、篡改拒绝、重放拒绝、所有演示操作无外呼、默认生产关闭态与生产签名原有行为，并核对45个其他页面/共享样式/外壳文件的字节哈希。

scripts/verify-membership-payment.mjs 使用独立临时账号及数据库，启动演示与生产两个服务，阻断并记录任何微信官方 fetch，驱动375px浏览器执行下单、模拟确认、回调验签、积分到账与标准档生效。具体结果见 payment-demo-evidence.json。该脚本不读取真实商户凭据完成支付。

- 生产关闭态截图 [membership-production-closed-375.png](evidence/membership-production-closed-375.png)
- 演示订单截图 [membership-demo-order-375.png](evidence/membership-demo-order-375.png)
- 演示成功态截图 [membership-demo-success-375.png](evidence/membership-demo-success-375.png)
本轮改动文件清单

- 会员界面 — src/pages/MembershipPage.vue、src/components/WechatCreditRecharge.vue。
- 支付链路 — server/wechat-pay.mjs、server/demo-payment.mjs（新增）、server/membership.mjs、server.mjs、server/admin-backup.mjs、src/lib/membershipRules.js、.env.example。
- 验证 — tests/demo-payment.test.mjs（新增）、scripts/verify-membership-payment.mjs（新增）、docs/membership-page-baseline.json、docs/payment-demo-evidence.json、docs/evidence/membership-*.png。
- 文档 — docs/BACKEND_MEMBERSHIP.md。

本地默认服务已重启，GET /api/membership/recharge 实测 mode=production、available=false、demo=false。其他45个页面、组件、全局样式与外壳按本轮开始前基线核对无变化。本轮没有 Git 提交或推送，没有线上部署。

## 2026-12-05 游客照片免费体验与合并计费

游客按 Cookie 身份累计两次免费照片识别，不按天重置。识别与缺失宏量营养补估合并在同一请求中处理，只扣一次照片单价；失败退回积分或免费次数。余额流水仍为真实数据库流水，免费次数单独落表。详情、实现文件和模拟测试范围见 [PHOTO_BILLING.md](PHOTO_BILLING.md)。本次已授权修改的账号弹窗、照片面板与费用提示基准同步更新，其他页面与外壳的保护检查保留。

保存后的首次 AI 营养报告现也包含在照片单次费用内；免费体验同样适用。权益绑定实际照片消费并由服务端持久化，报告失败重试不扣费。验证和旧记录兼容规则见 [PHOTO_BILLING.md](PHOTO_BILLING.md)。

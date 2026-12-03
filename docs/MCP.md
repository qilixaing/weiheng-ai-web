# 只读食物 MCP 接口

启动本地项目后，以 JSON-RPC 2.0 向 `POST /mcp` 发送请求。接口无需模型密钥，访问的是公开本地食物目录和本次请求提供的档案；不会读取账号饮食记录，也没有写工具。不要在请求中传递私人备注或照片。公开部署时应由网关设置速率与请求大小限制，并核对是否允许匿名访问。

支持方法：`initialize`、`tools/list`、`tools/call`。工具仅有 `search_foods`、`get_food_detail`、`calculate_nutrition`、`compare_with_targets`；后两项复用与 Agent 相同的食物目录、可食部换算和成人目标计算模块。未知方法返回 JSON-RPC `-32601`；未知工具或参数错误在 `tools/call` 结果中返回 `isError:true` 与可读说明。

示例：

```json
{"jsonrpc":"2.0","id":1,"method":"initialize"}
```

```json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search_foods","arguments":{"query":"香蕉","limit":3}}}
```

返回的 `content[0].text` 是 JSON 字符串，包含真实目录 ID、状态和来源；进一步调用 `get_food_detail` 才能核对每 100 克可食部的营养值。缺失值保持未知，比较结果只是本餐与每日参考的比例，不代表全天达标或医疗建议。示例不写死具体营养数值，因目录版本可能变化。

验证：`node --test tests/mcp-server.test.mjs` 使用真实本地目录，走完 initialize → tools/list → search_foods → get_food_detail → calculate_nutrition，并检查未知工具和未知方法。该测试不调用外部模型。

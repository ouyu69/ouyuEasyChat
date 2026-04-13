# Quickstart: AI Deep Thinking Streaming Chat

## 1. Prerequisites
- Node.js 20+
- PostgreSQL 14+
- 可访问阿里 Qwen API 的网络环境
- 已配置用户认证上下文（JWT 或等效方案）

## 2. Environment Variables

### Backend
- `QWEN_API_KEY`: 阿里 Qwen API Key（仅服务端）
- `QWEN_BASE_URL`: Qwen OpenAI-compatible endpoint
- `QWEN_MODEL`: 目标模型名称
- `DATABASE_URL`: PostgreSQL 连接串
- `JWT_PUBLIC_KEY` 或认证配置项

### Frontend
- `VITE_API_BASE_URL`: 后端 API 基地址

## 3. Run Locally
1. 启动数据库并执行迁移（创建 conversations/messages/segments/deletion_actions 表）。
2. 启动后端服务（提供会话管理与 SSE 流接口）。
3. 启动前端服务（Vue + Vite）。
4. 登录后进入聊天页，创建新会话并发送问题。

## 4. Smoke Test Checklist
1. 新建会话成功，列表出现新会话。
2. 发送问题后 2 秒内开始出现流式文本。
3. AI 完成后消息状态从 `streaming` 变为 `done`。
4. 刷新页面后历史仍在。
5. 删除单条消息后刷新仍不存在。
6. 删除会话后不可再次访问。

## 5. Quality Gates
- 运行 lint/静态检查通过。
- 运行 unit/integration/e2e 测试通过。
- 视觉检查：主视觉/关键表面不存在蓝紫渐变。
- 性能检查：
  - 首字返回 p95 <= 2s
  - 历史加载 p95 <= 1s
  - 200 条消息会话仍可流畅交互

## 6. Failure Handling Validation
1. 模拟 Qwen 上游失败，前端显示可理解错误提示。
2. 流式过程中断，保留已接收内容并将消息标记为 `error`。
3. 删除接口重复调用返回幂等语义结果。

## 7. Validation Run Record (2026-04-13)
- Backend tests: `npm --prefix backend test` -> PASS (9 passed)
- Frontend tests: `npm --prefix frontend test` -> PASS (6 passed)
- 关键覆盖已落地：
  - 流式对话生命周期测试
  - 历史排序与删除幂等测试
  - 错误反馈与 200 条历史性能预算测试

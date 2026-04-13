# Phase 0 Research: AI Deep Thinking Streaming Chat

## Decision 1: 前后端分离架构，后端代理 Qwen API
- Decision: 采用 `frontend (Vue)` + `backend (Node.js)` 架构，前端不直连模型供应商 API。
- Rationale: 保护 API Key、统一鉴权、可做审计与限流，且便于会话持久化和用户隔离。
- Alternatives considered:
  - 前端直连 Qwen API: 风险高（密钥泄露、难管控），放弃。
  - BFF-less + 第三方网关: 依赖外部平台，调试与可观测性受限。

## Decision 2: 流式传输使用 SSE（text/event-stream）
- Decision: 后端向前端提供 SSE 流，事件类型包括 `message_start` / `delta` / `message_done` / `error`。
- Rationale: 对单向 token 流最直接、浏览器支持成熟、实现复杂度低于 WebSocket。
- Alternatives considered:
  - WebSocket: 双向能力更强，但当前仅需服务端推送，复杂度偏高。
  - HTTP chunked plain text: 事件语义弱，客户端状态机更难维护。

## Decision 3: 历史会话与消息服务端持久化
- Decision: 使用 PostgreSQL 存储 `conversations` 与 `messages`，删除采用硬删除并保证幂等。
- Rationale: 满足跨刷新保留、用户隔离与一致性要求，且支持后续审计扩展。
- Alternatives considered:
  - localStorage/IndexedDB only: 无法跨设备且不满足多端一致性。
  - 混合缓存但无持久化: 会话可靠性不足。

## Decision 4: 前端状态管理与交互一致性策略
- Decision: 使用 Pinia 管理会话列表、当前会话、流式状态；UI 统一使用 design tokens。
- Rationale: 保证会话切换、删除、流式更新在各页面行为一致，降低状态错乱风险。
- Alternatives considered:
  - 仅组件本地状态: 跨组件同步复杂，易出现数据不同步。
  - Vuex: 可行但对当前规模偏重。

## Decision 5: 测试与质量门禁
- Decision: 采用 `unit + integration + e2e` 三层测试，P1 场景必须全部自动化覆盖。
- Rationale: 满足宪章“测试非可选”与回归控制要求。
- Alternatives considered:
  - 仅手工测试: 回归风险高。
  - 仅 E2E: 定位问题成本高，执行慢。

## Decision 6: 性能预算与验证方案
- Decision: 将 SC 指标映射为可测预算：首字返回 p95 <= 2s；历史加载 p95 <= 1s；200 条消息场景保持交互流畅。
- Rationale: 在设计阶段前置性能约束，减少后期返工。
- Alternatives considered:
  - 仅上线后观测: 风险后置，不符合宪章。
  - 单一平均值指标: 无法反映长尾体验。

## Decision 7: 视觉约束执行策略
- Decision: 建立主题 token（语义色/间距/字体/状态色）并在设计评审和 UI 测试中检查“禁止蓝紫渐变主视觉”。
- Rationale: 与宪章保持一致，防止实现阶段风格漂移。
- Alternatives considered:
  - 仅靠人工约定: 可执行性弱，容易漏检。

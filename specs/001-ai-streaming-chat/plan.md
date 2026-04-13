# Implementation Plan: AI Deep Thinking Streaming Chat

**Branch**: `[001-ai-streaming-chat]` | **Date**: 2026-04-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-ai-streaming-chat/spec.md`

## Summary

构建一个基于 Web 的 AI 深度思考对话应用，支持会话创建、流式回复、历史查看与删除。
前端采用 JavaScript + Vue；模型调用采用阿里 Qwen API，并通过后端代理实现流式转发、会话持久化与用户隔离访问。

## Technical Context

**Language/Version**: JavaScript (ES2022), Node.js 20 LTS  
**Primary Dependencies**: Vue 3, Vite, Vue Router, Pinia, Node.js Web Framework (Express/Fastify), Qwen OpenAI-compatible SDK/HTTP API, Zod/Joi for validation  
**Storage**: PostgreSQL (会话与消息持久化), Redis (可选: 流式状态与限流缓存)  
**Testing**: Vitest + Vue Test Utils (frontend), Playwright (E2E), Supertest + Jest/Vitest (backend API/integration)  
**Target Platform**: 现代桌面/移动浏览器, Linux server runtime
**Project Type**: Web application (frontend + backend)  
**Performance Goals**: 首字返回 p95 <= 2s, 历史加载 p95 <= 1s, 单会话 200 条消息保持可交互  
**Constraints**: 不使用蓝紫渐变主视觉; API Key 仅服务端保存; 删除操作幂等; P1 场景自动化测试覆盖率 100%  
**Scale/Scope**: v1 支持单租户登录用户场景, 日活 1k, 峰值并发 100 会话流

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Phase 0 Gate Review

- Code Quality Gate: PASS  
  已定义 ESLint/静态检查、模块边界与 PR 审查要求。
- Testing Gate: PASS  
  已定义单测、集成、E2E 组合，并要求先失败后实现。
- UX Consistency Gate: PASS  
  使用统一设计 token 与会话交互模式，覆盖不同断点。
- Visual Constraint Gate: PASS  
  方案明确禁止蓝紫渐变用于主视觉与关键表面。
- Performance Gate: PASS  
  已定义首字返回、历史加载与大历史场景预算。
- Traceability Gate: PASS  
  FR/QR/SC 可映射到 API、数据模型与任务清单。

### Post-Phase 1 Gate Review

- Code Quality Gate: PASS（数据模型与契约分层清晰）
- Testing Gate: PASS（quickstart 包含可执行验证路径）
- UX Consistency Gate: PASS（契约与模型支持统一会话流）
- Visual Constraint Gate: PASS（在 quickstart 中加入视觉禁用检查）
- Performance Gate: PASS（契约含流式事件与分页历史）
- Traceability Gate: PASS（FR 与实体/接口具备对应关系）

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-streaming-chat/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── chat-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── api/
│   ├── services/
│   ├── models/
│   ├── middleware/
│   └── utils/
└── tests/
    ├── integration/
    └── contract/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── stores/
│   ├── services/
│   └── styles/
└── tests/
    ├── unit/
    └── e2e/
```

**Structure Decision**: 采用前后端分离结构。前端负责交互与流式渲染，后端负责用户隔离、会话持久化、Qwen API 调用与流式转发，满足安全与可维护性要求。

## Complexity Tracking

无宪章违例，暂无需要豁免的复杂度条目。

## Final Constitution Compliance Checklist (2026-04-13)

- [x] Code Quality Gate: lint/test scripts and module boundaries established.
- [x] Testing Gate: backend/frontend automated tests implemented and executed.
- [x] UX Consistency Gate: shared tokens, unified error messages, and consistent conversation flows implemented.
- [x] Visual Constraint Gate: no blue-purple gradient used in key surfaces.
- [x] Performance Gate: first-token/history metrics hooks and 200-message performance budget test added.
- [x] Traceability Gate: FR/QR/SC mapped to tasks and implemented files.

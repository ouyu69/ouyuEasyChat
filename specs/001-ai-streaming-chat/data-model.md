# Data Model: AI Deep Thinking Streaming Chat

## Entity: Conversation
- Purpose: 表示一个独立的对话会话容器。
- Fields:
  - `id` (UUID, PK)
  - `user_id` (UUID, indexed)
  - `title` (string, 1..120)
  - `status` (enum: `active` | `deleted`)
  - `created_at` (timestamp)
  - `updated_at` (timestamp)
  - `last_message_at` (timestamp, nullable)
- Validation Rules:
  - `title` 不能为空，默认由首条问题摘要生成。
  - `status=deleted` 后不可再写入消息。
- Relationships:
  - One-to-many with `Message`.

## Entity: Message
- Purpose: 表示会话中的用户或 AI 消息。
- Fields:
  - `id` (UUID, PK)
  - `conversation_id` (UUID, FK -> Conversation.id, indexed)
  - `role` (enum: `user` | `assistant` | `system`)
  - `content` (text)
  - `status` (enum: `pending` | `streaming` | `done` | `error` | `deleted`)
  - `error_code` (string, nullable)
  - `created_at` (timestamp)
  - `updated_at` (timestamp)
- Validation Rules:
  - `role=user` 时 `content` 需去空白后非空。
  - `status=done` 或 `error` 后不可回退到 `streaming`。
- Relationships:
  - Belongs-to `Conversation`.
  - One-to-many with `StreamResponseSegment` (assistant message only).

## Entity: StreamResponseSegment
- Purpose: 持久化或临时缓存 AI 流式增量片段，支持断流恢复与审计。
- Fields:
  - `id` (UUID, PK)
  - `message_id` (UUID, FK -> Message.id, indexed)
  - `seq` (integer, >= 0)
  - `delta` (text)
  - `received_at` (timestamp)
- Validation Rules:
  - `seq` 在同一 `message_id` 下唯一且递增。
  - `delta` 允许空字符串（保留心跳/占位），但默认应有内容。

## Entity: DeletionAction
- Purpose: 记录删除请求执行轨迹，保证幂等与可追踪。
- Fields:
  - `id` (UUID, PK)
  - `user_id` (UUID, indexed)
  - `target_type` (enum: `conversation` | `message`)
  - `target_id` (UUID)
  - `request_id` (string, unique)
  - `result` (enum: `deleted` | `already_deleted` | `not_found` | `forbidden`)
  - `created_at` (timestamp)
- Validation Rules:
  - 同一个 `request_id` 重放必须返回相同语义结果。

## State Transitions

### Message Lifecycle
1. `pending` -> `streaming`: 已向 Qwen 发起请求并接收首个增量。
2. `streaming` -> `done`: 接收到完成事件并持久化最终内容。
3. `streaming` -> `error`: 上游异常/网络中断。
4. `pending|done|error` -> `deleted`: 用户删除消息。

### Conversation Lifecycle
1. `active` -> `deleted`: 用户删除会话；级联删除消息。

## Derived Read Models
- `ConversationListItem`: `id`, `title`, `last_message_preview`, `last_message_at`, `message_count`.
- `MessageTimelineItem`: `id`, `role`, `content`, `status`, `created_at`, `stream_progress`.

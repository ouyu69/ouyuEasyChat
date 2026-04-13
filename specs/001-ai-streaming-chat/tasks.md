# Tasks: AI Deep Thinking Streaming Chat

**Input**: Design documents from `/specs/001-ai-streaming-chat/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/chat-api.yaml, quickstart.md

**Tests**: Test tasks are REQUIRED. Every user story includes automated tests that should fail before implementation and pass after implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Each task includes an explicit target file path.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize frontend/backend projects and shared engineering conventions.

- [X] T001 Create backend Node.js project skeleton and scripts in backend/package.json
- [X] T002 Create frontend Vue 3 + Vite project skeleton in frontend/package.json
- [X] T003 [P] Configure backend lint and format rules in backend/.eslintrc.cjs
- [X] T004 [P] Configure frontend lint and format rules in frontend/.eslintrc.cjs
- [X] T005 [P] Configure shared environment templates in backend/.env.example
- [X] T006 [P] Configure frontend environment template in frontend/.env.example

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Foundational capabilities shared by all user stories.

**CRITICAL**: No user story work can begin until this phase is complete

- [X] T007 Setup database migration baseline for conversations/messages/segments/deletion_actions in backend/src/db/migrations/001_initial_chat_schema.sql
- [X] T008 [P] Implement DB connection and repository base utilities in backend/src/utils/db.js
- [X] T009 [P] Implement auth middleware and user context extraction in backend/src/middleware/auth.js
- [X] T010 [P] Implement backend request validation schemas with Zod/Joi in backend/src/api/schemas/chatSchemas.js
- [X] T011 [P] Implement unified API error handler and error codes in backend/src/middleware/errorHandler.js
- [X] T012 [P] Implement Qwen client wrapper (non-stream + stream) in backend/src/services/qwenClient.js
- [X] T013 Implement backend API bootstrap and route registration in backend/src/api/server.js
- [X] T014 Establish frontend design tokens and color guardrails (no blue-purple gradient) in frontend/src/styles/tokens.css
- [X] T015 [P] Define shared frontend error copy and display patterns in frontend/src/constants/errorMessages.js

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Streaming Deep Thinking Chat (Priority: P1) MVP

**Goal**: Users can submit a question and watch the assistant stream reasoning and response until completion.

**Independent Test**: In a new conversation, send a question and verify first token appears within 2s; final message reaches `done` and remains after refresh.

### Tests for User Story 1 (REQUIRED)

- [X] T016 [P] [US1] Add contract test for POST /conversations/{id}/messages in backend/tests/contract/messages.create.contract.test.js
- [X] T017 [P] [US1] Add contract test for GET /conversations/{id}/stream/{messageId} SSE events in backend/tests/contract/messages.stream.contract.test.js
- [X] T018 [P] [US1] Add backend integration test for streaming lifecycle pending->streaming->done in backend/tests/integration/streaming.lifecycle.test.js
- [X] T019 [P] [US1] Add frontend unit test for streaming renderer/store updates in frontend/tests/unit/chatStreaming.spec.js
- [X] T020 [P] [US1] Add frontend unit test for send failure and stream interruption error feedback in frontend/tests/unit/chatErrorFeedback.spec.js

### Implementation for User Story 1

- [X] T021 [P] [US1] Implement Conversation repository methods required by streaming flow in backend/src/models/conversationRepository.js
- [X] T022 [P] [US1] Implement Message repository methods and status transitions in backend/src/models/messageRepository.js
- [X] T023 [P] [US1] Implement StreamResponseSegment repository in backend/src/models/streamSegmentRepository.js
- [X] T024 [US1] Implement message creation endpoint POST /conversations/{id}/messages in backend/src/api/routes/messages.js
- [X] T025 [US1] Implement SSE streaming endpoint GET /conversations/{id}/stream/{messageId} in backend/src/api/routes/stream.js
- [X] T026 [US1] Implement orchestrator service for Qwen stream to message/segment persistence in backend/src/services/streamOrchestrator.js
- [X] T027 [P] [US1] Implement frontend chat API service for send and stream subscribe in frontend/src/services/chatApi.js
- [X] T028 [US1] Implement chat state store for streaming updates, done/error states, and error messaging in frontend/src/stores/chatStore.js
- [X] T029 [US1] Implement chat page input + streaming timeline + error banner UI in frontend/src/pages/ChatPage.vue

**Checkpoint**: User Story 1 should be fully functional and independently testable

---

## Phase 4: User Story 2 - View and Delete History (Priority: P2)

**Goal**: Users can view conversation/message history and delete a single message or an entire conversation.

**Independent Test**: With existing history, verify list rendering, delete message/conversation behavior, and deletion persistence after refresh.

### Tests for User Story 2 (REQUIRED)

- [X] T030 [P] [US2] Add contract test for GET /conversations and GET /conversations/{id}/messages in backend/tests/contract/history.list.contract.test.js
- [X] T031 [P] [US2] Add contract test asserting GET /conversations/{id}/messages returns created_at ascending order in backend/tests/contract/history.sorting.contract.test.js
- [X] T032 [P] [US2] Add contract test for DELETE /messages/{id} and DELETE /conversations/{id} idempotency in backend/tests/contract/history.delete.contract.test.js
- [X] T033 [P] [US2] Add backend integration test for deletion idempotency and isolation in backend/tests/integration/history.delete.idempotent.test.js
- [X] T034 [P] [US2] Add frontend unit test for history list and delete actions in frontend/tests/unit/historyActions.spec.js

### Implementation for User Story 2

- [X] T035 [P] [US2] Implement list conversations endpoint GET /conversations in backend/src/api/routes/conversations.js
- [X] T036 [P] [US2] Implement list messages endpoint GET /conversations/{id}/messages with created_at ascending order in backend/src/api/routes/messages.js
- [X] T037 [US2] Implement delete message endpoint DELETE /messages/{id} with DeletionAction logging in backend/src/api/routes/messages.js
- [X] T038 [US2] Implement delete conversation endpoint DELETE /conversations/{id} with cascade handling in backend/src/api/routes/conversations.js
- [X] T039 [US2] Implement DeletionAction repository and idempotency lookup in backend/src/models/deletionActionRepository.js
- [X] T040 [P] [US2] Implement frontend history service methods in frontend/src/services/historyApi.js
- [X] T041 [US2] Implement conversation sidebar/history list UI and delete interactions in frontend/src/components/ConversationSidebar.vue
- [X] T042 [US2] Implement message item delete action and confirmation flow in frontend/src/components/MessageItem.vue

**Checkpoint**: User Stories 1 and 2 both work independently

---

## Phase 5: User Story 3 - Create New AI Conversation (Priority: P3)

**Goal**: Users can create and switch multiple conversations with strict context isolation.

**Independent Test**: Create two conversations, send different prompts, and verify no cross-contamination when switching.

### Tests for User Story 3 (REQUIRED)

- [X] T043 [P] [US3] Add contract test for POST /conversations create flow in backend/tests/contract/conversations.create.contract.test.js
- [X] T044 [P] [US3] Add backend integration test for conversation isolation by user and id in backend/tests/integration/conversation.isolation.test.js
- [X] T045 [P] [US3] Add frontend unit test for new conversation and switching behavior in frontend/tests/unit/conversationSwitch.spec.js
- [X] T046 [P] [US3] Add E2E scenario for create-switch-send across two conversations in frontend/tests/e2e/conversation-isolation.spec.js

### Implementation for User Story 3

- [X] T047 [US3] Implement create conversation endpoint POST /conversations with default title strategy in backend/src/api/routes/conversations.js
- [X] T048 [P] [US3] Implement frontend create-conversation action in frontend/src/stores/chatStore.js
- [X] T049 [US3] Implement conversation switch handler and active context reset logic in frontend/src/stores/chatStore.js
- [X] T050 [US3] Implement new conversation trigger UI in frontend/src/components/NewConversationButton.vue

**Checkpoint**: All user stories are independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalize quality gates, performance checks, and documentation.

- [X] T051 [P] Add observability logs/metrics for stream latency and error reasons in backend/src/utils/observability.js
- [X] T052 [P] Add frontend performance measurement hooks for first-token and history-load timings in frontend/src/services/perfMetrics.js
- [X] T053 [P] Add performance test for 200-message history interaction latency and jank budget in frontend/tests/e2e/history-200-messages-performance.spec.js
- [X] T054 Validate no blue-purple gradient usage in key surfaces and update theme docs in frontend/src/styles/theme.md
- [X] T055 Run quickstart validation steps and document results in specs/001-ai-streaming-chat/quickstart.md
- [X] T056 Run full test suites and record baseline report in specs/001-ai-streaming-chat/test-report.md
- [X] T057 Final constitution compliance checklist update in specs/001-ai-streaming-chat/plan.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: start immediately
- **Phase 2 (Foundational)**: depends on Phase 1 and blocks all stories
- **Phase 3-5 (User Stories)**: depend on Phase 2; can run in parallel by team capacity
- **Phase 6 (Polish)**: depends on selected story completion (minimum MVP requires US1 + Phase 6 relevant checks)

### User Story Dependencies

- **US1 (P1)**: starts after foundational completion; delivers MVP core
- **US2 (P2)**: starts after foundational; integrates with US1 repositories/endpoints but remains independently testable
- **US3 (P3)**: starts after foundational; relies on conversation primitives from US1/US2 and remains independently testable

### Within Each User Story

- Tests first and failing before implementation
- Repository/model changes before service and endpoint wiring
- Endpoint wiring before frontend integration
- UX/performance checks before story closeout

### Parallel Opportunities

- Setup tasks marked `[P]` can execute concurrently
- Foundational tasks T008-T012, T014 and T015 are parallelizable after T007 starts
- In each story, contract/integration/frontend unit tests can run in parallel
- Frontend and backend tasks on distinct files can proceed concurrently

---

## Parallel Example: User Story 1

```bash
# Parallel test authoring
Task T016: backend/tests/contract/messages.create.contract.test.js
Task T017: backend/tests/contract/messages.stream.contract.test.js
Task T019: frontend/tests/unit/chatStreaming.spec.js

# Parallel implementation after repositories exist
Task T025: backend/src/api/routes/stream.js
Task T027: frontend/src/services/chatApi.js
Task T028: frontend/src/stores/chatStore.js
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate SC-001/SC-005 and quickstart smoke tests
4. Demo/deploy MVP

### Incremental Delivery

1. MVP with US1
2. Add US2 (history view/delete)
3. Add US3 (new conversation and isolation)
4. Finish Phase 6 quality/performance hardening

### Parallel Team Strategy

1. Dev A: backend streaming/orchestration (US1)
2. Dev B: frontend chat UX/state (US1/US3)
3. Dev C: history/delete contracts and integration (US2)
4. Shared: polish/performance gates

---

## Notes

- All tasks use strict checklist format and include concrete file paths.
- `[P]` marks tasks that are safe to run in parallel.
- `[USx]` labels tasks tied to a specific user story phase.
- Each user story remains independently implementable, testable, and demoable.

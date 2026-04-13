<!--
Sync Impact Report
- Version change: N/A (template) -> 1.0.0
- Modified principles:
	- [PRINCIPLE_1_NAME] -> I. Code Quality Is a Release Gate
	- [PRINCIPLE_2_NAME] -> II. Testing Standards Are Non-Negotiable
	- [PRINCIPLE_3_NAME] -> III. UX Consistency and Visual Constraints
	- [PRINCIPLE_4_NAME] -> IV. Performance Budgets and Verification
	- [PRINCIPLE_5_NAME] -> V. Enforced Quality Workflow
- Added sections:
	- Implementation Constraints
	- Delivery and Review Workflow
- Removed sections:
	- None
- Templates requiring updates:
	- ✅ .specify/templates/plan-template.md
	- ✅ .specify/templates/spec-template.md
	- ✅ .specify/templates/tasks-template.md
	- ✅ .specify/templates/commands/*.md (no files found; no update required)
- Deferred TODOs:
	- None
-->

# My App Constitution

## Core Principles

### I. Code Quality Is a Release Gate
All production code MUST pass linting, static analysis, and peer review before merge.
Changes MUST keep complexity understandable, avoid dead code, and include clear naming and
module boundaries. Any temporary workaround MUST have an owner and removal plan in the same PR.
Rationale: sustained delivery speed depends on readable, maintainable, and reviewable code.

### II. Testing Standards Are Non-Negotiable
Every feature and bug fix MUST include automated tests that fail before the fix and pass after.
At minimum, unit tests for core logic and integration tests for user-critical flows MUST be
present. Flaky tests MUST be fixed or removed before merge. A PR cannot be approved with
untested acceptance criteria.
Rationale: testing is the primary control against regressions and hidden behavior changes.

### III. UX Consistency and Visual Constraints
User flows MUST follow a consistent interaction model, terminology, and component behavior
across pages and breakpoints. Frontend UI MUST NOT use blue-to-purple gradient themes in
backgrounds, key surfaces, or brand-defining accents. Design tokens (color, spacing,
typography, state styles) MUST be reused instead of ad-hoc values.
Rationale: consistency reduces cognitive load and keeps product identity stable.

### IV. Performance Budgets and Verification
Each feature MUST define measurable performance budgets before implementation, including
latency and rendering targets relevant to the scenario. Changes that risk regressions MUST
include profiling evidence or benchmark results. If a budget is exceeded, mitigation MUST be
planned and tracked before release.
Rationale: performance is a product requirement, not a post-release cleanup activity.

### V. Enforced Quality Workflow
Work items MUST map from specification to plan to tasks with explicit traceability.
Acceptance criteria MUST be testable and measurable. CI MUST block merges when quality,
testing, UX consistency, or performance checks fail.
Rationale: explicit gates turn principles into predictable execution.

## Implementation Constraints

- UI color governance: prohibit blue-purple gradient combinations for primary UI identity.
- Accessibility baseline: interactive UI MUST support keyboard navigation and visible focus.
- Observability baseline: user-critical actions MUST emit actionable logs/telemetry.
- Documentation baseline: each feature MUST include updated usage notes and validation steps.

## Delivery and Review Workflow

1. Specify measurable requirements, including UX and performance acceptance criteria.
2. Plan implementation with constitution checks mapped to concrete gates.
3. Generate tasks that include code quality, tests, UX consistency checks, and performance
	 verification tasks.
4. Implement with continuous local validation.
5. Review and merge only after all gates pass in CI and reviewer checklist.

## Governance

This constitution overrides conflicting local conventions. Amendments MUST include: (1) scope of
change, (2) impact on templates/workflow, and (3) migration guidance for in-flight work.

Versioning policy:
- MAJOR: removing or redefining a core principle in a backward-incompatible way.
- MINOR: adding a new principle/section or materially expanding enforcement.
- PATCH: clarifications and wording refinements without policy change.

Compliance review expectations:
- Every PR review MUST verify constitution alignment.
- Plan/spec/tasks artifacts MUST include constitution traceability.
- Any exception MUST be documented with owner, expiry date, and mitigation.

**Version**: 1.0.0 | **Ratified**: 2026-04-13 | **Last Amended**: 2026-04-13

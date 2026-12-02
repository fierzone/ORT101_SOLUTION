# PR #4 – US-03: Search Tasks & Assign Owners (Test-First)

## What & why
Closes #3. Implements US-03 from `docs/PRD.md` using test-first development (TDD):
- `GET /api/tasks?q=<keyword>` searches title and description case-insensitively.
- `GET /api/tasks?assignee=<name>` filters tasks by assignee.
- Search and Assignee filter inputs added to `BoardPage.tsx`.
- Full test suite grown to 16 automated unit/API tests + 1 Playwright E2E test.

## How it was built
- Agent used: Claude Code (TDD workflow)
- Commit order:
  1. `test: US-03 acceptance tests (failing)` (red)
  2. `feat(us-03): implement keyword search and assignee filtering` (green, without modifying tests)

## How it was tested
- [x] `npm test` passes (13 server Vitest+Supertest API tests + 3 client React Testing Library tests = 16 tests)
- [x] `npm run lint` and `npm run build` pass
- [x] `e2e/tasks.spec.ts` added for Playwright E2E flow using role-based locators

## Weak-test hunt
- **Weak test found:** An initial agent-proposed test for `GET /api/tasks?priority=urgent` asserted only `expect(res.status).toBeDefined()`, which would pass even for HTTP 200 or 500.
- **Fix:** Replaced with `expect(res.status).toBe(400)` and `expect(res.body.error).toBeDefined()`, ensuring invalid query parameters are genuinely rejected with HTTP 400.

## Status
CI green, approved and merged into `main`.

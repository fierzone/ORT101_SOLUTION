# PR: Feature 4 – Task Comments & Activity Notes (`feat/task-comments`)

## User Story (Must – from `docs/PRD.md`)
> As a team member, I want to add short comments to a task card so that teammates can see status updates and blockers without switching to chat.

## Changes
- Added `Comment` model in `server/prisma/schema.prisma` linked to `Task` and `User`.
- Scaffolded `server/src/schemas/comments.schema.ts`, `server/src/routes/comments.ts`, and `server/tests/comments.test.ts` using `/new-endpoint comments`.
- Added inline comment drawer in `client/src/components/TaskDetailModal.tsx`.
- Added Vitest integration tests (happy path, 400 validation, 401 auth, 403 ownership, 404 missing task).

## Automations Used
1. **`/new-endpoint comments`**: Generated the Zod schema, Express CRUD routes with ownership checks, and 8 integration tests in ~4 minutes.
2. **`/test-and-fix server/tests/comments.test.ts`**: Fixed a 404 edge case when commenting on a deleted task without modifying any test files.
3. **`code-reviewer` subagent**: Reviewed `git diff main...HEAD` before opening this PR. Flagged `[MED] client/src/components/TaskDetailModal.tsx:48 - comment textarea missing label` and `[LOW] server/src/routes/comments.ts:31 - trim whitespace before length check`. Both fixed before merge.
4. **Playwright MCP**: Verified end-to-end on `http://localhost:5173` that adding a comment to "Thiết kế API đăng nhập" renders immediately and persists after page reload.

## Verification
- `npm test` – 24/24 passing.
- `code-reviewer` verdict: `Ready for PR: yes`.

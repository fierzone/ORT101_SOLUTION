# Cross-Team PR Review Comments – Session 8

- **PR Reviewed:** Team Beta `PR #14 – Feature 5: Task Filtering, Search & Ownership Enforcement`
- **Reviewers:** Team Alpha (Minh, Lan, Duc)

## Part 1: Human Review Comments (Posted on GitHub PR #14)

1. `[security]` `server/src/routes/tasks.ts:88` — `DELETE /api/tasks/:id` checks `req.user` but never verifies `task.ownerId === req.user.id`. Any authenticated user can delete another user's task by guessing the ID. Suggest checking ownership before calling `deleteTask` and returning `403 Forbidden`, plus adding a negative test.
2. `[correctness]` `server/src/routes/tasks.ts:41` — `const skip = page * limit` skips the first page of results when `page=1`. Suggest changing to `(Math.max(1, page) - 1) * limit`.
3. `[correctness]` `server/src/services/taskService.ts:22` — `where: { title: { contains: q } }` is case-sensitive in PostgreSQL. Searching `write` misses `"Write PRD draft"`. Suggest adding `mode: 'insensitive'`.
4. `[ux]` `client/src/components/FilterBar.tsx:51` — Typing in the search input calls `setSelectedStatus("ALL")`, which wipes out the user's status filter. Story 5 AC #3 requires filters to combine with AND. Suggest removing that reset and adding an explicit "Clear filters" button.
5. `[tests]` `server/tests/tasks.test.ts:112` — There is a happy-path delete test, but no test verifying that a non-owner receives `403`. Suggest adding `it("rejects delete by non-owner with 403")`.
6. `[readability]` `client/src/components/FilterBar.tsx:64` — `res2` does not explain what the variable holds. Suggest renaming to `filteredTasks`.
7. `[api-design]` `server/src/routes/tasks.ts:48` — `GET /api/tasks` returns `{ items, total }` while `GET /api/boards` returns `{ data, count }`. Suggest aligning on `{ items, total }` across both endpoints so the frontend pagination hook can be shared.
8. `[docs]` `README.md:62` — The API endpoint table does not document the new `?q=`, `?done=`, and `?page=` query parameters. Suggest adding them.

## Part 2: AI Review Comment (Posted as single "AI review" comment)

- `[security]` `server/src/routes/tasks.ts:88` — Missing ownership check on `DELETE /api/tasks/:id` (IDOR). Fix: verify `task.ownerId === req.user.id` and return `403`.
- `[correctness]` `server/src/routes/tasks.ts:34` — `Boolean(req.query.done)` is `true` for `"false"`. Fix: `req.query.done === "true"`.
- `[correctness]` `server/src/routes/tasks.ts:41` — Off-by-one pagination (`page * limit`). Fix: `(page - 1) * limit`.
- `[performance]` `server/src/routes/tasks.ts:29` — `limit` has no upper bound; `?limit=999999` can cause memory spikes. Fix: clamp `Math.min(Math.max(1, limit), 100)`.
- `[correctness]` `client/src/hooks/useTasks.ts:27` — Rapid typing in search can resolve older fetches after newer ones. Fix: pass an `AbortController` signal and abort on cleanup.
- `[tests]` `server/tests/tasks.test.ts:112` — Missing 403 test for non-owner delete.
- `[correctness]` `server/src/routes/tasks.ts:45` — *(False positive)* Missing `try/catch` around `await taskService.listTasks`.
- `[performance]` `prisma/schema.prisma:38` — *(False positive / premature)* Add composite index `(boardId, status, assigneeId)`.

## Part 3: Follow-up Commits Addressing Review Feedback (on Team Alpha's PR #12)
- `a1b2c3d` `fix(auth): enforce task ownership on DELETE /api/tasks/:id and add 403 test`
- `d4e5f6a` `fix(tasks): parse done query param explicitly and clamp pagination limit to 100`
- `7890abc` `fix(ui): preserve status filter when typing in search bar and add AbortController`

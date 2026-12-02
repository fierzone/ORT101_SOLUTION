# Review Comparison Report – Team Alpha (Session 8)

> Mini research question: **How does AI code review compare with human code review on our real code?**

## 1. Setup
- **PR reviewed:** `PR #14 – Feature 5: Task Filtering, Search & Ownership Enforcement` (248 lines changed across 6 files, from Team Beta's Team Board repo)
- **Human reviewers:** Minh, Lan, Duc (Team Alpha); time spent: **20 minutes** (split: Minh reviewed backend routes/services, Lan reviewed Prisma schema & tests, Duc reviewed React filter UI)
- **AI reviewer:** Claude Code `code-reviewer` subagent with Lab 08 structured review prompt (`git diff main...HEAD` + User Story 5 acceptance criteria); time spent: **6 minutes** (including prompt prep and posting)

## 2. Results

| # | Comment summary | Category* | Found by (Human / AI / Both) | Valid? (Y/N) | Severity (H/M/L) |
|---|-----------------|-----------|------------------------------|--------------|------------------|
| 1 | `DELETE /api/tasks/:id` does not verify `task.ownerId === req.user.id`, allowing any signed-in user to delete another user's task (`server/src/routes/tasks.ts:88`) | security | Both | Y | H |
| 2 | Query param `done=false` parsed via `Boolean(req.query.done)` evaluates to `true` for any non-empty string (`server/src/routes/tasks.ts:34`) | correctness | AI | Y | H |
| 3 | Pagination offset uses `page * limit` instead of `(page - 1) * limit`, skipping page 1 items (`server/src/routes/tasks.ts:41`) | correctness | Both | Y | H |
| 4 | Search filter `title.contains` is case-sensitive in SQLite/PostgreSQL without `mode: 'insensitive'` (`server/src/services/taskService.ts:22`) | correctness | Human | Y | M |
| 5 | Filter bar resets the user's selected column when typing in the search box, violating AC #3 ("filters combine with AND") (`client/src/components/FilterBar.tsx:51`) | ux | Human | Y | M |
| 6 | No `limit` upper bound on `GET /api/tasks?limit=999999`, allowing unbounded DB reads (`server/src/routes/tasks.ts:29`) | performance | AI | Y | M |
| 7 | Missing 403 integration test for non-owner delete attempt (`server/tests/tasks.test.ts:112`) | tests | Both | Y | M |
| 8 | Variable `res2` in `FilterBar.tsx:64` is unclear; rename to `filteredTasks` | readability | Human | Y | L |
| 9 | Missing `try/catch` around `prisma.task.findMany`, though Express 5 / `asyncHandler` wrapper already catches rejected promises (`server/src/routes/tasks.ts:45`) | correctness | AI | N | L |
| 10 | Suggested adding a composite DB index on `(boardId, status, assigneeId)` for a table with <200 rows in MVP (`prisma/schema.prisma:38`) | performance | AI | N | L |
| 11 | `GET /api/tasks` returns `{ items, total }` while `GET /api/boards` returns `{ data, count }`; inconsistent API envelope (`server/src/routes/tasks.ts:48`) | api-design | Human | Y | M |
| 12 | Unhandled `AbortController` race condition when typing quickly in search input (`client/src/hooks/useTasks.ts:27`) | correctness | AI | Y | M |
| 13 | README API table not updated with new `?q=`, `?done=`, `?page=` query params (`README.md:62`) | docs | Human | Y | L |

*Categories: correctness, security, performance, readability, tests, api-design, ux, docs.

## 3. Summary numbers
- **Human comments:** 8 (valid: 8, precision: 100%)
- **AI comments:** 7 (valid: 5, precision: 71.4%, false positives: 2)
- **Overlap (found by both):** 3 (all High/Medium: IDOR on DELETE, pagination off-by-one, missing 403 test)
- **Total unique valid issues found:** 10 (Humans alone: 5, AI alone: 2, Both: 3)
- **Categories where humans were better:** UX / acceptance-criteria alignment (`FilterBar` resetting column), cross-endpoint API design consistency, and documentation gaps.
- **Categories where AI was better:** Subtle JS type-coercion bugs (`Boolean("false")`), missing input bounds (`limit` DoS), and async race conditions (`AbortController`).

## 4. Examples

### One comment AI made that humans missed
> `[correctness] server/src/routes/tasks.ts:34` – `Boolean(req.query.done)` is always `true` when `req.query.done` is `"false"` because non-empty strings are truthy in JavaScript. Why it matters: filtering for incomplete tasks returns completed tasks instead. Suggested fix: parse explicitly with `req.query.done === "true"` and return `400` if the value is neither `"true"` nor `"false"`.

### One comment humans made that AI missed
> `[ux] client/src/components/FilterBar.tsx:51` – `handleSearchChange` calls `setSelectedStatus("ALL")` on every keystroke. Why it matters: User Story 5 AC #3 states that status and search filters must combine with AND, so clearing status breaks the expected workflow. Suggested fix: remove `setSelectedStatus("ALL")` from `handleSearchChange` and add a dedicated "Clear filters" button.

### One AI comment that was wrong (false positive)
> `[correctness] server/src/routes/tasks.ts:45` – "Missing `try/catch` around `await taskService.listTasks(...)`; an unhandled promise rejection will crash the server."
> **Why it is a false positive:** The route is wrapped in `asyncHandler(...)` imported from `server/src/middleware/asyncHandler.ts`, which forwards rejected promises to Express's global error handler. The AI only saw the diff and missed the wrapper utility's implementation.

## 5. Our heuristics for trusting AI review
1. **Trust AI first for local, language-level traps** (type coercion, missing bounds, null/undefined checks, async race conditions) — AI caught 2 real bugs here that 3 humans missed.
2. **Always verify AI's architectural claims against surrounding files** — both AI false positives happened because the agent lacked full codebase context (missing `asyncHandler` and premature DB indexing).
3. **Never rely on AI alone for PRD acceptance criteria or UX flows** — humans caught the filter-reset UX bug and inconsistent API envelope by checking against the user story and other endpoints.
4. **Use AI as a second pass after human review, not a replacement** — combining both raised total valid findings from 8 (human) or 5 (AI) to 10.

## 6. Exit Ticket – Personal Rules
- **Minh:** I will trust AI review for spotting missing input validation and edge-case type bugs, but I will always verify middleware/error-handling comments myself.
- **Lan:** I will never merge a PR with only an AI "LGTM"; I will always check every acceptance criterion in the PRD manually.
- **Duc:** I will run AI review on my own branch before opening a PR to catch silly mistakes early, so human reviewers can focus on design and UX.

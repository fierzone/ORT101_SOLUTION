# AI Engineering Log – Lê Trần Nhật Huy (DE180335)

> Role: Backend & Database Lead | Repo: `fierzone/ORT101_SOLUTION`

---

### 2026-10-14 – Session 2: PRD & Prisma Schema Design
- **Goal:** Draft the core PRD user stories (US-01 to US-05) and scaffold the Express + Prisma SQLite backend with Zod validation.
- **Key prompt(s):** "Read `docs/problem-statement.md` and `CLAUDE.md`. Propose a Prisma schema for `Task` with `status` (`todo`, `in_progress`, `done`), `priority`, `assignee`, and `tags`. Do not write code until I approve the schema."
- **What the agent did:** Generated `server/prisma/schema.prisma`, `server/src/services/task-service.ts`, and `server/src/routes/tasks.ts` with Zod input validation.
- **What I checked:** Ran `npx prisma migrate dev`, tested `POST /api/tasks` and `GET /api/tasks` with `curl`, and verified invalid payloads return `400 Bad Request` with structured error details.
- **What was wrong / what I changed:** The agent initially allowed arbitrary strings for `status` and `priority`. I tightened the Zod schema to strict enums (`todo | in_progress | done` and `low | medium | high`).
- **What I learned:** Locking down validation schemas early prevents silent data corruption across both backend and frontend.

### 2026-10-21 – Session 3: Status Transitions & Combined Filtering (US-02)
- **Goal:** Add `PATCH /api/tasks/:id/status` and multi-parameter filtering (`status`, `priority`) to `GET /api/tasks`.
- **Key prompt(s):** "Plan the changes to `task-service.ts` and `routes/tasks.ts` to support `PATCH /api/tasks/:id/status` and combined `status` + `priority` query filters. Keep all existing endpoints backwards-compatible."
- **What the agent did:** Added the status transition endpoint and updated `listTasks` in `task-service.ts` to build dynamic Prisma `where` clauses.
- **What I checked:** Tested valid and invalid status transitions, verified `404` on non-existent task IDs, and ran `npm run build` + `npm run lint`.
- **What was wrong / what I changed:** The agent ignored empty query strings (`?status=`), causing Prisma to filter for `status: ""`. I normalized blank query params to `undefined`.
- **What I learned:** Always test empty and boundary query parameters when agents generate filter builders.

### 2026-11-18 – Session 8: Cross-Team Code Review & Bug Hunt
- **Goal:** Perform human code review before AI review on a peer PR and diagnose seeded bugs in the Bug Hunt lab.
- **Key prompt(s):** "Review this diff focusing on API contract consistency, database edge cases, and input validation. Cite exact file and line numbers."
- **What the agent did:** Caught a subtle `parseInt` NaN trap on pagination `limit` and a missing `await` in an async handler.
- **What I checked:** Verified every AI comment against the actual Express middleware stack and rejected 1 false positive about missing CORS headers (handled globally in `app.ts`).
- **What I learned:** AI reviewers excel at local JS/TS traps, while human reviewers are still essential for checking architecture and cross-file contracts.

---

## Final Reflection (Session 10)

### 1. How did your way of working with the agent change from Session 1 to Session 9?
Early on I asked the agent to generate whole files at once and spent more time fixing mismatches. By Session 4–9, I always started with Plan Mode, specified exact Prisma/Zod contracts in `CLAUDE.md`, and verified every change with automated tests.

### 2. One situation where the agent saved me a lot of time, and one where it cost me time
- **Saved time:** Generating clean Prisma migrations, Zod schemas, and consistent REST error envelopes in minutes.
- **Cost time:** Accepting an unverified query-filter implementation in Session 3 that broke when empty query params were sent from the frontend.

### 3. One habit I will keep in future projects
Never skip Plan Mode for schema or API contract changes, and always test empty/invalid inputs explicitly.

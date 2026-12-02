# AI Engineering Log – Vũ Bình Minh (DE180352)

> Role: Team Lead, Security & DevOps | Repo: `fierzone/ORT101_SOLUTION`

---

### 2026-10-21 – Session 4: Auth & Ownership Middleware
- **Goal:** Implement JWT login/signup and `requireAuth` middleware with bcrypt hashing.
- **Key prompt(s):** "Read `CLAUDE.md` and `docs/prd.md` US-1. Propose a plan for `/api/auth/register`, `/api/auth/login`, and `requireAuth` middleware using bcrypt (10 rounds) and JWT. Do not write code until I approve."
- **What the agent did:** Created `server/src/routes/auth.ts`, `server/src/middleware/auth.ts`, and 6 Supertest tests in PR #4.
- **What I checked:** Ran `npm test`, verified password hashes are never returned in API responses, tested invalid/expired tokens manually with `curl`.
- **What was wrong / what I changed:** The agent initially defaulted `JWT_SECRET` to `"dev-secret"` if the env var was missing. I removed the fallback and made the server exit fast if `JWT_SECRET` is unset.
- **What I learned:** Always audit auth code for insecure fallback defaults that agents add for convenience.

### 2026-11-11 – Session 7: Security Audit & IDOR Fix
- **Goal:** Audit all task endpoints for OWASP Top 10 issues and fix authorization gaps.
- **Key prompt(s):** "Check every route in `server/src/routes/tasks.ts` for missing authentication, missing ownership checks, and unbounded query inputs."
- **What the agent did:** Flagged missing `ownerId` check on `DELETE /api/tasks/:id` and unbounded `limit` on `GET /api/tasks`. Added `403` check and clamped `limit` to 100.
- **What I checked:** Added a negative integration test where User 2 attempts to delete User 1's task and verified `403 Forbidden` + task still exists in DB.
- **What was wrong / what I changed:** The agent returned `404` instead of `403` for non-owner deletes; I changed it to `403` to match our API spec in `CLAUDE.md`.
- **What I learned:** Security fixes need negative tests (`401`/`403`), not just happy-path tests.

### 2026-11-25 – Session 9: Production Deploy & Incident Drill
- **Goal:** Switch Prisma to PostgreSQL, add `/health` and Pino JSON logging, deploy to Render, and diagnose the incident drill.
- **Key prompt(s):** "Here are 30 redacted JSON log lines from Render and our `/health` 503 output. Rank the 3 most likely root causes with evidence and tell me what to check next."
- **What the agent did:** Correctly identified Prisma `P1000` (invalid `DATABASE_URL` credentials) as the #1 root cause.
- **What I checked:** Verified `DATABASE_URL` in Render's Environment tab, restored the valid Neon string, confirmed `/health` returned `200` and phone flow worked.
- **What was wrong / what I changed:** Nothing in the diagnosis; we just made sure to strip the connection string before pasting logs into the prompt.
- **What I learned:** Structured JSON logs with `requestId` turn a stressful outage into a 15-minute evidence-based fix.

---

## Final Reflection (Session 10)

### 1. How did your way of working with the agent change from Session 1 to Session 9?
In Session 1, I wrote vague one-line prompts ("build a task board") and got bloated, inconsistent code that I barely understood. By Session 5–9, I treated the agent like a fast junior engineer: I gave it a clear `CLAUDE.md`, used Plan Mode before multi-file edits, demanded failing tests before bug fixes, and reviewed every diff line by line.

### 2. One situation where the agent saved me a lot of time, and one where it cost me time
- **Saved time:** Writing 15 Supertest integration tests for auth, pagination, and ownership checks in under 5 minutes, and ranking root causes from Pino logs during the Session 9 incident drill.
- **Cost time:** In Session 8's bug hunt (Bug 5), I let the agent guess the cause of tag leakage without reading `store.js` first. We wasted 4 minutes chasing Express middleware before reading `store.js` and spotting the mutated `DEFAULT_TASK.tags` array in 30 seconds.

### 3. Which parts of the product can I explain line by line? Which parts can't I, and why?
- **Can explain line by line:** `server/src/middleware/auth.ts`, `server/src/routes/auth.ts`, `server/src/config/env.ts`, `server/health-and-logging.ts`, and our GitHub Actions CI workflow — I designed, reviewed, and tested every line of these.
- **Less familiar:** The CSS/Tailwind drag-and-drop styling inside `client/src/components/KanbanColumn.tsx` (owned by Duc). I understand the API calls and state flow it triggers, but not every Tailwind utility class.

### 4. My personal rules for using coding agents from now on
1. **Never merge code I cannot explain** — if I don't understand a line in the diff, I ask the agent to explain or simplify it before committing.
2. **Plan before coding on multi-file changes** — 2 minutes of Plan Mode prevents 20 minutes of undoing wrong assumptions.
3. **Reproduce with a failing test before fixing any bug** — never let the agent guess without reading the actual failing code/logs.
4. **Never paste secrets or PII into prompts** — always redact `.env` values, tokens, and user emails first.

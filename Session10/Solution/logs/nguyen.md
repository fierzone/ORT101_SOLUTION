# AI Engineering Log – Ngụy Như Phan Nguyên (DE180402)

> Role: QA & Automation Lead | Repo: `fierzone/ORT101_SOLUTION`

---

### 2026-10-28 – Session 4: Test-First US-03 & CI Pipeline
- **Goal:** Set up Vitest + Supertest for backend API tests, React Testing Library for frontend tests, Playwright for E2E, and GitHub Actions CI.
- **Key prompt(s):** "Refactor `server/src/index.ts` into `app.ts` + `index.ts` so Supertest can import `app` without binding a port. Write failing tests first for US-03 (case-insensitive search + assignee filter)."
- **What the agent did:** Separated `app.ts`, configured a dedicated `test.db` for Vitest, wrote 16 unit/API tests, created `e2e/tasks.spec.ts`, and added `.github/workflows/ci.yml`.
- **What I checked:** Verified the red-green workflow (tests failed before implementation, all 16 passed after), and checked CI workflow steps (`lint`, `typecheck`, `test`, `build`).
- **What was wrong / what I changed:** During the weak-test hunt, I caught a generated test that only asserted `res.status === 200` without verifying the filtered task titles. I strengthened the assertions to check exact returned IDs and counts.
- **What I learned:** AI-generated tests can look green while testing very little unless you audit assertions for real behavioral guarantees.

### 2026-11-11 – Session 7: Security Regression Tests & Automated Scans
- **Goal:** Add negative security tests (`401`/`403`/`400`) and integrate `npm audit` + Semgrep into GitHub Actions CI.
- **Key prompt(s):** "Write Vitest + Supertest security regression tests in `server/tests/security.test.ts` covering unauthenticated access, cross-user IDOR delete, and oversized `limit` query values."
- **What the agent did:** Created `security.test.ts` and updated `.github/workflows/ci.yml` with security scanning jobs.
- **What I checked:** Confirmed every security test fails when the corresponding guard is removed and passes with the fix in place.
- **What was wrong / what I changed:** Added an explicit assertion verifying the victim's task still exists in the database after a blocked `403` delete attempt.
- **What I learned:** A good security test proves both the HTTP rejection AND that the underlying database state remained untouched.

### 2026-11-18 – Session 8: Bug Hunt Verification
- **Goal:** Reproduce all 5 seeded bugs with failing tests before applying minimal fixes.
- **Key prompt(s):** "Write a minimal failing reproduction test for Bug 5 (tags leaking across newly created tasks) before proposing any fix."
- **What the agent did:** Created the reproduction test and verified the fix once `DEFAULT_TASK.tags` was cloned per task.
- **What I checked:** Ran the full regression suite to ensure none of the 5 bug fixes broke existing behavior.
- **What was wrong / what I changed:** Stopped the agent from rewriting unrelated helper functions while fixing Bug 3.
- **What I learned:** Requiring a failing reproduction test first keeps bug fixes surgical and verifiable.

---

## Final Reflection (Session 10)

### 1. How did your way of working with the agent change from Session 1 to Session 9?
I moved from treating testing as an afterthought to using tests as the primary way to steer the agent. Giving the agent a failing test specification produced far more accurate code than long prose descriptions.

### 2. One situation where the agent saved me a lot of time, and one where it cost me time
- **Saved time:** Setting up Vitest, Supertest, Playwright, and GitHub Actions CI boilerplate cleanly in under 15 minutes.
- **Cost time:** Reviewing overly permissive AI-generated tests that only checked HTTP 200 instead of actual response payloads.

### 3. One habit I will keep in future projects
Always run a "weak-test audit" on AI-written tests: if mutating the implementation doesn't break the test, the test isn't done.

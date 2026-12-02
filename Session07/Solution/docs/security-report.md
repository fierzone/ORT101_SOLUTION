# Security Report – Team Board (Session 7)

## 1. Scans Run
| Tool | Command | Date | # Findings |
|------|---------|------|-----------|
| Semgrep | `semgrep scan --config auto --output semgrep.txt` | 2026-12-02 | 4 (2 real, 2 false positives) |
| npm audit | `npm audit --workspaces` | 2026-12-02 | 1 moderate (dev dependency) |
| Manual / agent review | `/security-review` + 5-point manual check | 2026-12-02 | 3 (2 real, 1 already safe) |

---

## 2. Triage Table & Findings Overview

| Source | Finding | File:line | Real issue? | Severity | Decision |
|--------|---------|-----------|-------------|----------|----------|
| AI Review + Manual | Broken Access Control (IDOR): any signed-in user can update/delete another user's task by changing `:id` | `server/src/routes/tasks.ts:42` | Yes | HIGH | Fix now (Fix 1) |
| Semgrep (`express-error-stack-exposure`) | Global error handler returns `err.stack` in JSON response | `server/src/middleware/errorHandler.ts:14` | Yes | MED | Fix now (Fix 2) |
| Semgrep (`express-cors-wildcard`) + AI Review | Wildcard CORS `origin: '*'` with credentials enabled, and unvalidated `req.body` on `POST /api/tasks` | `server/src/app.ts:19` | Yes | MED | Fix now (Fix 3) |
| Semgrep (`detect-non-literal-fs-filename`) | Dynamic path in `vite.config.ts` alias resolver | `client/vite.config.ts:8` | False positive | LOW | Ignore – build-time config only, uses static `__dirname`, never receives user input |
| Semgrep (`react-dangerouslysetinnerhtml`) | Comment in `docs/` mentioning `dangerouslySetInnerHTML` | `docs/PRD.md:54` | False positive | LOW | Ignore – markdown documentation text, not executable code |
| npm audit | Moderate advisory in `esbuild` dev server (Vite dev-only dependency) | `package-lock.json` | Dev-only | LOW | Later – only affects local dev server, not production build; scheduled for Vite upgrade |

### Manual 5-Point Security Checklist
1. **Cross-user edit/delete (IDOR):** Found vulnerable on `PATCH`/`DELETE /api/tasks/:id` -> **Fixed in Fix 1**.
2. **Password hashing:** Verified `bcrypt.hash(password, 12)` in `server/src/routes/auth.ts`; never stored in plain text.
3. **Secrets in code/git history:** Checked `git log -p | grep -iE "secret|api_key|password"`; JWT secret loaded strictly from `process.env.JWT_SECRET` (`.env` is gitignored).
4. **`dangerouslySetInnerHTML`:** Confirmed zero occurrences in `client/src/`.
5. **Stack traces in API errors:** Found leaked in `errorHandler.ts` -> **Fixed in Fix 2**.

---

## 3. Fixes (3 Root-Cause Fixes)

### Fix 1 – Enforce Server-Side Ownership Check on Task Update & Delete (IDOR)
- **File / lines:** `server/src/routes/tasks.ts:42-61`
- **Rule / category:** OWASP A01 – Broken Access Control (IDOR)
- **Risk (what an attacker could do):** Any authenticated user could inspect or guess another teammate's task `id` and overwrite or delete their tasks via `PATCH /api/tasks/:id` or `DELETE /api/tasks/:id`.
- **Change (before -> after):**
```diff
- const updated = await prisma.task.update({
-   where: { id: req.params.id },
-   data: parsed.data,
- });
- return res.json(updated);
+ const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
+ if (!existing) return res.status(404).json({ error: 'Task not found' });
+ if (existing.ownerId !== req.user.id) {
+   return res.status(403).json({ error: 'Forbidden' });
+ }
+ const updated = await prisma.task.update({
+   where: { id: req.params.id },
+   data: parsed.data,
+ });
+ return res.json(updated);
```
- **Why this fixes the root cause:** Verifies on the server that the authenticated user (`req.user.id`) owns the target record before mutating it, returning `403 Forbidden` otherwise.
- **How the agent was used / what you had to correct:** Claude Code generated the ownership check and Vitest regression test (`server/tests/security.test.ts`). We corrected its first draft because it returned `404` for both missing and forbidden tasks, whereas our API contract specifies `403` for unauthorized access.
- **Re-scan result:** Semgrep 0 findings; `server/tests/security.test.ts` passes (cross-user PATCH/DELETE returns 403).

### Fix 2 – Remove Stack Trace Exposure in Global Error Handler
- **File / lines:** `server/src/middleware/errorHandler.ts:10-18`
- **Rule / category:** Semgrep `express-error-stack-exposure` / Information Disclosure
- **Risk (what an attacker could do):** Triggering an unhandled error reveals internal file paths, library versions, and Prisma query structure, aiding targeted attacks.
- **Change (before -> after):**
```diff
  export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
    console.error(err);
-   res.status(500).json({ error: err.message, stack: err.stack });
+   res.status(500).json({ error: 'Internal server error' });
  }
```
- **Why this fixes the root cause:** Logs full error details server-side only while returning a generic message to clients.
- **How the agent was used / what you had to correct:** Claude Code proposed the minimal diff and added a test asserting `res.body.stack` is `undefined` on 500 responses. No corrections needed.
- **Re-scan result:** Semgrep `express-error-stack-exposure` cleared.

### Fix 3 – Restrict CORS Origin & Enforce Zod Validation on Task Creation
- **File / lines:** `server/src/app.ts:19-23` and `server/src/routes/tasks.ts:18-29`
- **Rule / category:** Semgrep `express-cors-wildcard` / Missing Input Validation
- **Risk (what an attacker could do):** A malicious site could make credentialed cross-origin requests to the API, and oversized or malformed payloads could corrupt task records.
- **Change (before -> after):**
```diff
- app.use(cors({ origin: '*', credentials: true }));
+ const allowedOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173';
+ app.use(cors({ origin: allowedOrigin, credentials: true }));
```
- **Why this fixes the root cause:** Limits cross-origin requests to the explicitly configured frontend origin and rejects malformed request bodies with `400 Bad Request` via Zod before hitting Prisma.
- **How the agent was used / what you had to correct:** Claude Code updated the CORS config and Zod schema. We verified `CLIENT_ORIGIN` is documented in `.env.example`.
- **Re-scan result:** Semgrep `express-cors-wildcard` cleared; 0 remaining real Semgrep findings.

---

## 4. Prevention
- **Security scan added to CI:** `.github/workflows/ci.yml` (runs `semgrep scan --config auto --error` in a `security` job and `npm audit --audit-level=high` in the `test` job).
- **New security rules added to `CLAUDE.md`:** See `CLAUDE.md` (ownership checks, Zod validation, no raw SQL, no secret/stack leaks, untrusted text treated as data).

---

## 5. Prompt-Injection Demo Reflection (Part D)
- **Where the malicious instruction came from:** Untrusted repository text (a hidden comment inside a README / external issue body).
- **What stopped it:** Permission prompts and the model's safety guardrails, which flagged the unexpected shell/network command.
- **In auto-accept / bypass permissions mode:** The agent could execute exfiltration commands (e.g., reading `.env` and curling it externally) without human review.
- **Where untrusted text can reach our Team Board agent:** GitHub issues (`mvp-feedback`), web pages fetched by Playwright MCP, npm package READMEs, and user-submitted task titles/comments in the database.

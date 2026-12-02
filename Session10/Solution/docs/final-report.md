# Final Report – Team Board (v1.0)

**Team:** Vũ Bình Minh (DE180352), Lê Trần Nhật Huy (DE180335), Phan Trung Hiếu (DE180347), Ngụy Như Phan Nguyên (DE180402), Nguyễn Xuân Trường (DE190310) | **Course:** Modern AI Software Developer (Session 10 – M4)
**Live App:** `https://team-board-alpha.vercel.app` | **API:** `https://team-board-alpha-api.onrender.com` | **Release Tag:** `v1.0`

---

## 1. Problem & Users
University project teams (3–5 students) frequently coordinate tasks across fragmented chat threads and spreadsheets, leading to missed deadlines, unclear ownership, and last-minute integration chaos before milestones. Existing enterprise tools (Jira, Linear) require heavy setup that student teams abandon within a week.

**Evidence:** Informal interviews with 6 student project teams showed 5/6 tracked tasks in Messenger/Zalo or Google Sheets, and 4/6 reported at least one duplicated or forgotten deliverable per semester.

## 2. Solution
**Team Board** is a lightweight, mobile-friendly Kanban board built specifically for small student teams.

**Main Features (all Must stories delivered):**
- **User Auth:** Email/password signup & login with bcrypt password hashing and HTTP-only/Bearer JWT sessions.
- **Board & Task CRUD:** Create boards, add tasks with title, description, assignee, due date, and tags.
- **Status Workflow:** Move tasks across `To Do`, `In Progress`, and `Done` columns with instant UI feedback.
- **Search & Filtering:** Case-insensitive title search, status/done filter, and assignee filter combined with AND logic and pagination.
- **Ownership & Authorization:** Server-side ownership checks on task edits/deletes (`403 Forbidden` for non-owners).

## 3. Architecture
```
Browser (Desktop / Mobile)
   │  HTTPS
   ▼
Frontend: React + Vite + Tailwind (Vercel)
   │  REST JSON API (VITE_API_URL, Bearer JWT)
   ▼
Backend: Node.js + Express + TypeScript + Prisma + Pino (Render)
   │  PostgreSQL over TLS (DATABASE_URL)
   ▼
Database: Managed PostgreSQL (Neon, ap-southeast-1)
```

**Key Design Decisions:**
- **Prisma ORM:** Allowed fast local iteration with SQLite/Postgres and clean, reproducible migrations (`prisma migrate deploy`) in production.
- **Server-side Validation & AuthZ:** All input validation (Zod) and ownership checks run on the Express server, never trusting client-side state.
- **Structured Logging & Health Check:** Pino JSON logs with `requestId` and `GET /health` (`SELECT 1`) made production debugging fast and safe.

## 4. AI-Native Workflow
- **`CLAUDE.md`:** Maintained as a living project contract (stack, folder layout, coding conventions, test commands, security rules). Updating it after recurring agent mistakes immediately improved output quality.
- **Plan Mode:** Used before every multi-file feature to align on Prisma schema, API contract, and edge cases before writing code.
- **Automations:** Custom `/review` and `/test-feature` slash commands plus a `code-reviewer` subagent and GitHub Actions CI.
- **What Worked:** Scaffolding CRUD endpoints, writing Vitest/Supertest regression tests, and analyzing redacted production logs during the incident drill.
- **What Did Not:** Letting the agent guess bug causes without reading the data layer (e.g., Bug 5 in Session 8 where it guessed Express middleware instead of checking `store.js`), and trusting AI review comments without verifying surrounding middleware.

## 5. Quality
- **Testing & CI:** 42 automated tests (Vitest + Supertest API integration tests + React Testing Library component tests). GitHub Actions runs `lint`, `typecheck`, `test`, `build`, and `npm audit` on every PR.
- **Security:** Fixed 3 findings from our Session 7 security review (IDOR on `DELETE /api/tasks/:id`, unbounded `limit` parameter, missing rate limit on `/api/auth/login`). Zero high/critical `npm audit` vulnerabilities.
- **Code Review:** Cross-team Human + AI review study (Session 8) showed combining human review (strongest on UX/PRD/API consistency) with AI review (strongest on JS type traps and bounds) raised valid findings from 8 to 10.

## 6. Deployment & Operations
- **Hosting:** Frontend on Vercel, Backend on Render, PostgreSQL on Neon. Auto-deploys on merge to `main`.
- **Runbook (`docs/runbook.md`):** Covers local setup, required environment variables (with fail-fast startup checks), deploy/rollback steps, and common alerts.
- **Incident Drill Lesson (`docs/postmortem-drill.md`):** Resolved a simulated SEV1 `DATABASE_URL` outage in 17 minutes using `/health` + Pino `"level":50` logs + redacted log analysis with Claude Code. Added startup DB checks and UptimeRobot monitoring afterward.

## 7. Team Contribution
| Member | Student ID | Role(s) | Main Features | PRs Authored / Reviewed |
|--------|------------|---------|---------------|-------------------------|
| **Vũ Bình Minh** | DE180352 | Team Lead, Security & DevOps | Auth/JWT, ownership middleware, Render/Neon deploy, Pino logging, `/health` | 6 authored / 7 reviewed |
| **Lê Trần Nhật Huy** | DE180335 | Backend & Database Lead | PRD, Prisma schema, Task CRUD & search/filter API, migrations | 5 authored / 6 reviewed |
| **Phan Trung Hiếu** | DE180347 | Frontend Lead | React Kanban board, design tokens, FilterBar, mobile responsive UI | 5 authored / 5 reviewed |
| **Ngụy Như Phan Nguyên** | DE180402 | QA & Automation Lead | Vitest/Supertest integration tests, Playwright E2E, GitHub Actions CI | 4 authored / 6 reviewed |
| **Nguyễn Xuân Trường** | DE190310 | AI Workflow & Documentation | `CLAUDE.md`, custom slash commands, code-reviewer subagent, Runbook & Demo | 4 authored / 5 reviewed |

## 8. Lessons Learned & Next Steps
- **What we would do differently:** Start with PostgreSQL in Docker from Session 4 instead of switching from SQLite in Session 9, and write negative authorization tests (`403`) alongside every endpoint from day one.
- **Next Steps (EXE101 Potential):** Add real-time WebSocket updates so teammates see card moves live, add Discord/Zalo deadline reminders, and pilot Team Board with 3 capstone teams next semester.

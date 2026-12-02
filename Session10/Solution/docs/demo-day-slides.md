# Team Board – Demo Day Slides (Max 8 Slides)

> **Team Members:** Vũ Bình Minh (DE180352), Lê Trần Nhật Huy (DE180335), Phan Trung Hiếu (DE180347), Ngụy Như Phan Nguyên (DE180402), Nguyễn Xuân Trường (DE190310)
> **Presenter Run-Sheet (7 min demo + 5 min Q&A):**
> Slides 1–2: Lê Trần Nhật Huy (1.5 min) | Slide 3 Live Demo: Phan Trung Hiếu + Ngụy Như Phan Nguyên (2.5 min) | Slides 4–5: Vũ Bình Minh (1.5 min) | Slides 6–8: Nguyễn Xuân Trường + Vũ Bình Minh (1.5 min)

---

## Slide 1: Problem & User
- **User:** University student project teams (3–5 members) juggling coursework and capstones.
- **Pain:** Tasks get buried in Messenger/Zalo chats and messy spreadsheets; Jira is too heavy to set up for a 10-week course.
- **Evidence:** 5 of 6 student teams we interviewed tracked tasks in chat/sheets, and 4 of 6 missed or duplicated a deliverable.

---

## Slide 2: Solution – Team Board
- **Value Proposition:** *A zero-setup, mobile-friendly Kanban board that keeps student teams aligned in 60 seconds.*
- **Key Features:** Auth, multi-column Kanban (`To Do` / `In Progress` / `Done`), combined search & status filters, server-enforced task ownership.
- *[Screenshot placeholder: Team Board live Kanban view on desktop & mobile]*

---

## Slide 3: Live Demo (Public URL)
- **URL:** `https://team-board-alpha.vercel.app` (pre-warmed 10 min before slot)
- **Demo Flow (2.5 min):**
  1. Sign in as `lan@teamalpha.edu` on the live URL.
  2. Create a new task ("Prepare Demo Day Q&A", tag `urgent`, assign to Duc).
  3. Move task to `In Progress` and filter by `urgent` + `In Progress`.
  4. Show server-side ownership protection (non-owner cannot delete another member's task).
  5. Verify `GET /health` returns `{"status":"ok","db":"ok"}`.
- **Backup:** 2-minute recorded MP4 ready on desktop if Wi-Fi drops.

---

## Slide 4: Architecture
```
Browser ──► Vercel (React + Vite)
               │  HTTPS / JWT
               ▼
            Render (Express + TypeScript + Prisma + Pino) ──► Neon PostgreSQL
```
- **Why this stack:** Free-tier auto-deploy from `main`, strict CORS, fail-fast env validation, and Prisma migrations on deploy.

---

## Slide 5: How We Worked with Agents
- **`CLAUDE.md` + Plan Mode:** Defined our API envelope, Zod validation, and test rules up front.
- **Automations:** `code-reviewer` subagent + GitHub Actions CI on every PR.
- **What Went Wrong & How We Caught It:** During our Session 8 bug hunt, the agent guessed a tag-leakage bug was in Express middleware before reading `store.js`. Enforcing our *reproduce → isolate → read data layer* rule caught the shared mutable `DEFAULT_TASK.tags` array.

---

## Slide 6: Quality (Tests, Security & Ops)
- **Tests & CI:** 42 passing tests (Vitest + Supertest + RTL); CI blocks merge on lint/test/audit failures.
- **Security:** Fixed IDOR on `DELETE /api/tasks/:id`, clamped pagination `limit <= 100`, added login rate limiting.
- **Incident Drill:** Diagnosed and fixed a simulated SEV1 `DATABASE_URL` outage in **17 minutes** using `/health` and Pino `"level":50` logs.

---

## Slide 7: Team & Ownership
| Member | Role | Owned Areas |
|--------|------|-------------|
| **Minh** | Security & DevOps Lead | Auth/JWT, ownership checks, Render/Neon deploy, Pino logging |
| **Lan** | Product & Backend Lead | PRD, Prisma schema, Task CRUD & filter API, API tests |
| **Duc** | Frontend & QA Lead | React Kanban UI, FilterBar, responsive design, Vercel deploy |

---

## Slide 8: Next Steps & EXE101 Potential
- **Next 3 Features:** Real-time WebSocket board sync, Zalo/Discord deadline alerts, one-click course template boards.
- **EXE101 Potential:** Pilot with 3 student capstone teams next semester; freemium SaaS for student clubs and small startups.
- **Thank you! Questions?**

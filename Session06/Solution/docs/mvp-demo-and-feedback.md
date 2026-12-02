# MVP Checkpoint – Demo Script, Feedback Issues & Role Rotation

## 3-Minute Live Demo Script
1. **User & problem (1 sentence):** University project teams lose track of who is doing what across chat threads, so Team Board gives them one shared, real-time task board.
2. **Main flow (live on browser, real API + DB):**
   - Open Team Board at `http://localhost:5173`.
   - Create a new task `"Hoàn thiện báo cáo MVP"` assigned to `"Lan"` -> appears immediately in **To do**.
   - Click **Chuyển sang Doing**, then reload the page -> task persists in **Doing** from PostgreSQL/SQLite.
   - Switch DevTools to iPhone SE (375px) to show responsive layout and keyboard tabbing.
3. **What's next (1 sentence):** Next sprint we will run security scans (Semgrep + npm audit), add task filtering by assignee, and deploy to production.

---

## MVP Feedback -> GitHub Issues (`mvp-feedback`)

| Issue # | Source | Feedback | Actionable GitHub Issue (`label: mvp-feedback`) |
|---|---|---|---|
| #14 | Peer team | "When there are 20 tasks, it's hard to find only my tasks." | `feat: add assignee filter dropdown on BoardView` |
| #15 | Instructor | "Moving a task has no undo or confirmation if clicked by mistake." | `ux: add toast notification with Undo after status change` |
| #16 | Peer team | "Long task titles wrap awkwardly on 375px screens." | `fix: clamp task card title to 2 lines with word-break on mobile` |
| #17 | Instructor | "Show a loading spinner on the submit button to prevent double-submit." | `fix: disable submit button while POST /api/tasks is in flight` |

---

## Post-MVP Role Rotation (recorded in `README.md`)

| Team Member | Sessions 1–6 Role | Sessions 7–10 Role |
|---|---|---|
| Minh | Backend & DB Lead | Security & DevOps Lead |
| Lan | Frontend & UX Lead | Product Owner |
| Huy | Product Owner | Backend & DB Lead |
| Trang | Security & DevOps Lead | Frontend & UX Lead |

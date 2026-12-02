# AI Engineering Log – Alex (Team Board)

### 2026-10-08 – US-02: Move Task Status & Filter by Status/Priority
- **Goal:** Implement US-02 (move tasks between columns and filter by status/priority) using plan mode and small commits.
- **Key prompt(s):** "Implement US-02 from docs/PRD.md. Follow CLAUDE.md. Make a step-by-step plan: files to change, new files, data model changes, how you will verify each acceptance criterion. Keep the change as small as possible."
- **What the agent did:** Proposed a 4-step plan, then implemented `listTasks(filters)`, `updateTaskStatus`, `PATCH /api/tasks/:id/status`, query validation with `zod`, and the 3-column `BoardPage` UI on branch `feat/us-02-status-filter` (PR #2).
- **What I checked:** Ran `npm run build` and `npm run lint`, read every line of `git diff`, and tested valid/invalid query strings (`?priority=high`, `?priority=urgent`) plus moving tasks across columns in the browser.
- **What was wrong / what I changed:** In the first draft, the agent also refactored `TaskForm.tsx` to add a new modal library we didn't ask for, and treated `?status=` (empty string) as an invalid enum value. I rejected the modal refactor in plan mode and fixed the route to normalize empty query strings to `undefined`.
- **What I learned:** Reviewing the plan before any file is edited prevents scope creep much faster than reverting diffs afterward.

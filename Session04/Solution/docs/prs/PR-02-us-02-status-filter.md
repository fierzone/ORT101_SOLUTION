# PR #2 – US-02: Move Task Status & Filter by Status/Priority

## What & why
Closes #2. Implements US-02 from `docs/PRD.md`: quick status movement via `PATCH /api/tasks/:id/status`, server-side filtering via `GET /api/tasks?status=&priority=`, and a 3-column board UI with filter dropdowns.

## How it was built
- Agent used: Claude Code (plan mode: yes)
- Key prompt / plan summary: Followed `docs/notes/us-02.md` in 4 small commits (service, route, client API, board UI).

## How it was tested
- [x] `npm run build` and `npm run lint` pass
- [x] Manual test steps:
  - Moved a `todo` task to `in_progress` and confirmed it appeared in the `In Progress` column.
  - Filtered by `priority=high` and confirmed only high-priority tasks rendered.
  - Requested `GET /api/tasks?priority=urgent` and confirmed HTTP 400 `{ "error": "..." }`.

## Review comments
1. **Alex (Question):** In `BoardPage.tsx`, why do we call `await loadTasks()` after `handleMove` instead of updating local state directly?
   - **Minh (Reply):** If a status filter is active (e.g. `status=todo`), moving a task to `in_progress` should remove it from the filtered view. Refetching guarantees the UI matches the server filter.
2. **Alex (Suggestion):** In `server/src/routes/tasks.ts`, convert empty string query params (`?status=`) to `undefined` before `zod` parsing so empty dropdown selections don't trigger a 400 error.
   - **Minh (Reply):** Good catch! Updated to `req.query.status || undefined` and `req.query.priority || undefined`.

## Status
Approved by Alex and merged into `main`.

# PR #1 – Scaffold Team Board & Implement US-01 (Task CRUD)

## What & why
Closes #1. Scaffolds the full-stack npm workspace (`client/` + `server/`), Prisma SQLite schema, and full CRUD for `Task` (US-01).

## How it was built
- Agent used: Claude Code (plan mode: yes)
- Key prompt / plan summary: Scaffolded `client` (React + Vite + TS) and `server` (Express + TS + Prisma + zod) matching `CLAUDE.md`, then added `GET/POST/PUT/DELETE /api/tasks` and `BoardPage`.

## How it was tested
- [x] `npm run build` and `npm run lint` pass
- [x] Manual test steps: Created a task, reloaded page to confirm SQLite persistence, submitted empty title to verify 400 `"Title is required"`, edited title, and deleted task.

## Review comments
1. **Minh (Question):** Why does `parseId` check `Number.isInteger(id) && id > 0` instead of `isNaN`?
   - **Alex (Reply):** `Number("1.5")` and `Number("-1")` pass `isNaN` but are invalid autoincrement IDs. Using `Number.isInteger(id) && id > 0` rejects both with 400.
2. **Minh (Suggestion):** Add `server/.env` to `.gitignore` in addition to `.env` so teammates copying `.env.example` into `server/.env` never commit it accidentally.
   - **Alex (Reply):** Done, added `server/.env` to `.gitignore`.

## Status
Approved by Minh and merged into `main`.

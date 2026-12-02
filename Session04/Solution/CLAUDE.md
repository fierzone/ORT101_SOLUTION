# CLAUDE.md

## Project
Team Board – lightweight full-stack task board for small student engineering teams. Full spec: `docs/PRD.md`.

## Tech stack
- Frontend: React + Vite + TypeScript (`client/`)
- Backend: Node.js + Express + TypeScript (`server/`)
- Database: Prisma ORM with SQLite locally (`server/prisma/schema.prisma`)
- Validation: `zod`
- Monorepo: npm workspaces (`client`, `server`)

## Commands
```bash
npm install                                      # install all workspace dependencies
npm run dev                                      # start server (3001) + client (5173)
npm run build                                    # typecheck & build server and client
npm run lint                                     # typecheck both workspaces
npm test                                         # unit + API tests (Vitest + Supertest)
npm run test:e2e                                 # Playwright E2E tests
npx prisma migrate dev --name <name>             # run inside server/ after schema changes
npx prisma generate                              # run inside server/ to regenerate Prisma client
```

## Project structure
- `server/src/routes/` – one Express router per resource (`tasks.ts`)
- `server/src/services/` – business logic and Prisma queries (no Express `req`/`res` objects here)
- `server/src/lib/` – shared Prisma client instance (`prisma.ts`)
- `server/prisma/` – `schema.prisma` and migrations
- `client/src/pages/` – page-level components (`BoardPage.tsx`)
- `client/src/components/` – reusable UI components (`TaskForm.tsx`, `TaskCard.tsx`)
- `client/src/api/` – typed fetch helpers (`tasks.ts`)
- `docs/` – `problem-statement.md`, `PRD.md`

## Conventions
- TypeScript `strict: true` everywhere; no `any` unless explained in a comment.
- Validate every request body and query parameter with `zod` in the route handler.
- Return all errors as `{ "error": "<message>" }` with the appropriate HTTP status (400, 404, 500).
- Name files in kebab-case (or PascalCase for React components).
- Keep functions small and readable; avoid adding unrequested libraries.

## Workflow rules for the agent
- For any change touching more than one file: **propose a plan first** and wait for approval.
- Only implement what is asked. List suggestions separately.
- Never commit directly to `main`; always work on a feature branch.
- Never read, print, or commit `.env` files or real secrets.
- Run `npm run build` before claiming a task is done.
- If a requirement in `docs/PRD.md` is ambiguous, ask instead of guessing.
- Never refactor unrelated files during a user-story branch (added in Session 3).
- Normalize empty query parameters (`""`) to `undefined` before `zod` validation (added in Session 3).
- Before clearing a long context, write a short progress summary to `docs/notes/<story>.md` (added in Session 3).
- Never change tests to make them pass without asking (added in Session 4).
- Always run `npm test` before saying a feature is complete (added in Session 4).

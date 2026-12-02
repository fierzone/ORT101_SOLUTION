---
description: Scaffold a new Team Board CRUD endpoint with Zod validation, Prisma queries, auth check, and Vitest integration tests
argument-hint: <resource-name, e.g. comments>
---

Scaffold a new REST resource `$ARGUMENTS` for the Team Board backend following `CLAUDE.md` conventions:

1. Read `CLAUDE.md`, `server/prisma/schema.prisma`, and an existing route file (`server/src/routes/tasks.ts`) to match naming, error format, and middleware.
2. Create `server/src/schemas/$ARGUMENTS.schema.ts` with Zod schemas for create and update payloads.
3. Create `server/src/routes/$ARGUMENTS.ts` with Express routes (`GET`, `POST`, `PATCH`, `DELETE`):
   - Validate all inputs with Zod.
   - Require authenticated user (`req.user`) and verify resource ownership on `PATCH` and `DELETE`.
   - Never expose stack traces or raw Prisma errors.
4. Register the router in `server/src/app.ts`.
5. Create `server/tests/$ARGUMENTS.test.ts` covering happy path, 400 validation error, 401 unauthenticated, 403 forbidden (other user's resource), and 404 not found.
6. Run `npm test -- server/tests/$ARGUMENTS.test.ts` and report the result.

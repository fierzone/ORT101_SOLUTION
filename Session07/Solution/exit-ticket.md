# Lab 07 – Exit Ticket (1-Minute Presentation)

**Most dangerous finding:** Broken Access Control (IDOR) on `PATCH /api/tasks/:id` and `DELETE /api/tasks/:id` (`server/src/routes/tasks.ts:42`).

**What an attacker could do:** Any authenticated user could change the task `:id` in a request to modify or permanently delete another teammate's tasks without authorization.

**How we fixed it:** Before calling `prisma.task.update` or `delete`, the server now fetches the task, returns `404` if it does not exist, and verifies `existing.ownerId === req.user.id`, returning `403 Forbidden` otherwise. We added Vitest regression tests to lock in the fix and added a server-side ownership rule to `CLAUDE.md`.

# Postmortem – Production 503 Outage During Incident Drill (blameless)

- **Date / duration:** 2026-11-25, 10:02–10:19 (17 minutes)
- **Severity:** SEV1 (complete API outage)
- **Detected by:** `/health` check and user report (phone test failed to load boards)

## Summary
During the Session 9 incident drill, all API endpoints and `GET /health` began returning `503 Service Unavailable` / `500 Internal Server Error` after a simulated production configuration change. The root cause was a corrupted `DATABASE_URL` environment variable on Render (missing `?sslmode=require` and wrong password). Restoring the valid Neon PostgreSQL connection string in Render and restarting the service restored full functionality in 17 minutes.

## Timeline
| Time | Event |
|------|-------|
| 10:02 | Instructor injects fault into Render environment configuration |
| 10:04 | Communicator reports board list fails to load on phone (`500 Internal error`, `requestId: req_9f2a1c`) |
| 10:05 | Incident lead declares SEV1; team checks `GET /health` → returns `503 {"status":"error","db":"error"}` |
| 10:07 | Investigators filter Render JSON logs by `"level":50` and find Prisma error `P1000: Authentication failed against database server` |
| 10:10 | Investigators paste redacted log lines + `/health` output into Claude Code to rank root causes |
| 10:12 | Team checks Render **Environment** tab and sees `DATABASE_URL` was modified at 10:02 |
| 10:14 | Security & DevOps lead restores the valid `DATABASE_URL` from the Neon dashboard and triggers a service restart |
| 10:17 | Render deploy finishes; `GET /health` returns `200 {"status":"ok","db":"ok"}` |
| 10:19 | Team verifies login, task creation, and drag-and-drop on phone; incident resolved |

## Root cause
The `DATABASE_URL` environment variable in Render was overwritten with an invalid credential string, causing Prisma's PostgreSQL client to fail authentication (`P1000`) on every database query.

## How we diagnosed it
- **Health check:** `curl https://team-board-alpha-api.onrender.com/health` immediately isolated the fault to the database layer (`"db":"error"`, HTTP 503) rather than frontend or CORS.
- **Structured logs:** Filtering Render stdout logs for `"level":50` and `req_9f2a1c` surfaced the exact Prisma `P1000` error without exposing any stack trace or secret to the client.
- **Agent analysis:** We redacted the connection string and pasted the last 30 JSON log lines into Claude Code. The agent ranked: (1) invalid `DATABASE_URL` credentials (`P1000`), (2) Neon database suspended/deleted, (3) SSL mode mismatch. Its #1 hypothesis was immediately confirmed in Render's Environment tab. (The agent did not make any wrong guesses once given the actual `P1000` log line.)

## Fix
Restored the correct Neon PostgreSQL `DATABASE_URL` in Render's Environment settings and restarted the web service.

## Action items
| Action | Owner | Due |
|--------|-------|-----|
| Add a startup DB connectivity check in `server/src/index.ts` that logs a clear warning if `SELECT 1` fails on boot | Minh | Before Session 10 |
| Document Prisma error codes (`P1000`, `P1001`, `P2024`) in `docs/runbook.md` | Lan | Before Session 10 |
| Set up a free UptimeRobot monitor pinging `/health` every 5 minutes (also prevents cold starts before Demo Day) | Duc | Before Session 10 |

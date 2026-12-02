# Runbook – Team Board

## Service overview
- **Frontend URL:** `https://team-board-alpha.vercel.app`
- **Backend URL:** `https://team-board-alpha-api.onrender.com`
- **Health check:** `GET https://team-board-alpha-api.onrender.com/health`
- **Hosting:** Vercel (static Vite/React build) + Render (Node/Express web service)
- **Database:** Neon PostgreSQL (free tier, `ap-southeast-1`)
- **Owners (on-call this week):** Minh (Security & DevOps lead), Lan (Backend), Duc (Frontend)

## Run locally
```bash
cp .env.example .env
npm install
npx prisma migrate dev
npm run dev
```
- Frontend runs at `http://localhost:5173`
- Backend runs at `http://localhost:3000`
- Health check: `curl http://localhost:3000/health`

## Environment variables
The server validates required variables at startup (`server/src/config/env.ts`) and exits immediately with a clear error if any required variable is missing.

| Name | Where set | Purpose |
|------|-----------|---------|
| `DATABASE_URL` | Render env (Secret) | Neon PostgreSQL connection string (`?sslmode=require`) |
| `JWT_SECRET` | Render env (Secret) | HMAC secret for signing session JWTs (min 32 chars) |
| `CORS_ORIGIN` | Render env | Allowed frontend origin (`https://team-board-alpha.vercel.app`) |
| `PORT` | Render env | HTTP listen port (default `3000`, injected by Render) |
| `LOG_LEVEL` | Render env | Pino log level (`info` in prod, `debug` locally) |
| `VITE_API_URL` | Vercel env | Public backend URL (`https://team-board-alpha-api.onrender.com`) |

## Deploy
1. Open a PR into `main` and wait for GitHub Actions CI (`lint`, `test`, `build`, `npm audit`) to pass.
2. Merge PR into `main`.
3. **Backend (Render):** Auto-deploys on push to `main`.
   - Build command: `npm ci && npm run build -w server && npx prisma migrate deploy`
   - Start command: `npm run start -w server`
4. **Frontend (Vercel):** Auto-deploys `client/` on push to `main` using Vite build.
5. **Verify deploy:**
   - Run `curl -i https://team-board-alpha-api.onrender.com/health` → expect `200 OK` and `{"status":"ok","db":"ok"}`.
   - Open `https://team-board-alpha.vercel.app` on a phone, sign in, create a task, move it to "In Progress", and delete it.

## Roll back
1. **Application code rollback (Render):**
   - Open Render Dashboard → `team-board-alpha-api` → **Events / Deploys** → select the last known good deploy → click **Rollback to this deploy**.
   - Alternatively, revert the merge commit on GitHub (`git revert -m 1 <merge-sha> && git push origin main`).
2. **Frontend rollback (Vercel):**
   - Open Vercel Dashboard → **Deployments** → click the previous working deployment → **Promote to Production**.
3. **Config/Env rollback:**
   - If an environment variable was changed, restore the previous value in Render **Environment** tab and click **Save Changes** (triggers automatic restart).
4. **Confirm recovery:** Check `/health` returns `200` and Render logs show no `"level":50` errors.

## Known issues / common alerts
| Symptom | Likely cause | First action |
|---------|-------------|--------------|
| First request takes 30–60 seconds | Render free-tier web service spun down after 15 min idle | Hit `/health` 5–10 minutes before demos; no action needed if subsequent requests are fast |
| `GET /health` returns `503` (`"db":"error"`) | `DATABASE_URL` misconfigured, Neon project paused, or DB connection pool exhausted | Check Render logs for `"level":50`, verify `DATABASE_URL` in Render env, check Neon dashboard status |
| Browser shows CORS error on API calls | `CORS_ORIGIN` in Render does not match the Vercel URL (e.g., trailing slash or preview URL) | Verify `CORS_ORIGIN=https://team-board-alpha.vercel.app` (no trailing slash) |
| `500 Internal error` with `requestId` | Unhandled server exception | Search Render logs for that exact `requestId` to inspect the server-side stack trace |

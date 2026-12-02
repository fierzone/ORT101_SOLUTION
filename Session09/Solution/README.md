# Team Board – M3 Release Candidate (Session 9)

## Live Production URLs
- **Frontend (Vercel):** `https://team-board-alpha.vercel.app`
- **Backend API (Render):** `https://team-board-alpha-api.onrender.com`
- **Health Check:** `https://team-board-alpha-api.onrender.com/health`

## Production Architecture
```
Browser ──► Frontend (Vercel, static Vite/React)
               │  VITE_API_URL
               ▼
            Backend (Render, Node/Express + Pino JSON logs) ──► PostgreSQL (Neon)
```

## Sample Structured Log Output (Render Log Viewer)
```json
{"level":30,"time":1732528801120,"requestId":"req_7a4c2e1b90f1","method":"GET","path":"/health","status":200,"durationMs":14}
{"level":30,"time":1732528812450,"requestId":"req_3d8f1a2c44b0","method":"POST","path":"/api/tasks","status":201,"durationMs":42}
{"level":50,"time":1732528925102,"requestId":"req_9f2a1c008e21","path":"/api/tasks","err":{"type":"PrismaClientInitializationError","message":"P1000: Authentication failed"},"msg":"Unhandled server error"}
```

## Documentation
- Operations Runbook: `docs/runbook.md`
- Incident Drill Postmortem: `docs/postmortem-drill.md`
- Environment Variables: `.env.example`
- Health & Logging Implementation: `server/health-and-logging.ts`

## Exit Ticket – Demo Day Run-Sheet
| Segment | Time | Presenter | Notes |
|---------|------|-----------|-------|
| Problem & Solution | 1.5 min | Lan | Slides 1–2 |
| Live Demo (public URL) | 2.5 min | Duc (driver) + Lan (narrator) | Pre-warm Render `/health` 10 min before slot |
| Architecture & AI Workflow | 1.5 min | Minh | Slides 4–5 |
| Quality, Security, Ops & Next Steps | 1.5 min | Minh & Duc | Slides 6–8 |
| Backup Plan | — | Duc | Pre-recorded 2-min MP4 of main flow on desktop if Wi-Fi fails |

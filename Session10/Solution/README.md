# Team Board – Final Release `v1.0` (Session 10 – Demo Day)

A lightweight, mobile-friendly Kanban board for student project teams.

## Production URLs
- **Frontend (Vercel):** `https://team-board-alpha.vercel.app`
- **Backend API (Render):** `https://team-board-alpha-api.onrender.com`
- **Health Check:** `https://team-board-alpha-api.onrender.com/health`
- **Release Tag:** `v1.0`

## Quick Start (Local)
```bash
cp .env.example .env
npm install
npx prisma migrate dev
npm run dev
```

## Team Roles
- **Minh:** Security & DevOps Lead (Auth/JWT, ownership middleware, Render/Neon deploy, Pino logging)
- **Lan:** Product & Backend Lead (PRD, Prisma schema, Task CRUD & search/filter API, API tests)
- **Duc:** Frontend & QA Lead (React Kanban board, FilterBar, responsive UI, Vercel deploy)

## Documentation & Deliverables (M4)
- Final Report (≤ 6 pages): `docs/final-report.md`
- Demo Day Slides (8 slides): `docs/demo-day-slides.md` (export to `docs/demo-day.pdf` for submission)
- AI Engineering Log (with Final Reflection): `logs/minh.md`
- Operations Runbook: `../Session09/Solution/docs/runbook.md`
- Incident Drill Postmortem: `../Session09/Solution/docs/postmortem-drill.md`
- Code Review Comparison & Bug Hunt: `../Session08/Solution/docs/review-comparison.md`

## Demo Day Checklist
- [x] Production URL verified on phone; `/health` pre-warmed 10 minutes before slot
- [x] Realistic demo data seeded (no real personal data)
- [x] 2-minute backup screen recording ready
- [x] Final report (`docs/final-report.md`) and slides (`docs/demo-day-slides.md`) complete
- [x] AI Engineering Logs include final reflection
- [x] Release tagged `v1.0`

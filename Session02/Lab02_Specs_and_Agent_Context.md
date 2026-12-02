# Lab 02 – Context Is Everything: Specs & Agent Context

| | |
|---|---|
| **Session** | 2 / 10 |
| **Time** | 70 minutes in class + team work before Session 3 |
| **Work mode** | Team (4–5) |
| **LOs** | LO2 (context & spec engineering) |
| **You will submit** | **M1 – PRD v1 + CLAUDE.md + running scaffold with CRUD for 1 entity + README** |

## Learning goals
1. Write user stories with **testable acceptance criteria**.
2. Use the agent as an *interviewer* to find gaps in your idea, but make the scope decisions yourselves.
3. Write a `CLAUDE.md` that makes the agent follow your project's commands and rules.
4. Scaffold a full-stack project and implement one feature against the spec.

## Recommended stack
You may deviate only with the instructor's approval.

| Layer | Choice |
|-------|--------|
| Frontend | React + Vite + TypeScript (`client/`) |
| Backend | Node.js + Express + TypeScript (`server/`) |
| Database | Prisma ORM with SQLite locally. We switch to PostgreSQL for deployment in Session 9. |
| Validation | zod |
| Repo | one repo, npm workspaces (`client`, `server`) |

---

## Part A – Agent as interviewer → PRD v1 (25 minutes)

The Product/Spec owner drives. Everyone contributes.

1. In your team repo, start Claude Code and paste:
   ```
   Read docs/problem-statement.md.
   Act as a senior product manager. Interview us to write a PRD for this product.
   Ask ONE question at a time, max 10 questions, starting with the most important unknowns.
   Do not propose features until you understand the users and their pain.
   ```
2. Answer the questions as a team. When the agent proposes features, **cut scope aggressively**. You have about 7 weeks of part-time work.
3. Ask the agent to fill in `Templates/PRD_template.md` → save it as `docs/PRD.md`.
4. **Human pass (important):** edit the PRD yourselves:
   - Keep **4–6 Must** user stories. Everything else is Should, Could or Won't.
   - Every Must story needs at least 2 acceptance criteria in *Given / When / Then* form.
   - Add an explicit **Out of scope** list.

### Acceptance-criteria quality check
Rewrite any criterion that fails this test:

| ❌ Not testable | ✅ Testable |
|----------------|------------|
| "The app should be fast" | "The list page shows 50 items in < 1 s on localhost" |
| "Users can manage tasks" | "Given I own a task, when I click Delete and confirm, then it disappears from the list and from the DB" |
| "Good error handling" | "Given the title is empty, when I submit, then I see 'Title is required' and no request is sent" |

---

## Part B – Write CLAUDE.md (15 minutes)

The Tech lead drives.

1. Start from `Templates/CLAUDE_template.md`, or run `/init` in Claude Code and then edit the result.
2. It must contain: project summary, stack, **exact commands** (dev, test, lint), folder structure, coding conventions, and **workflow rules** (plan first, never commit to main, never touch `.env`).
3. Keep it under 150 lines. Only write things that are true now; you will update it every week.

---

## Part C – Scaffold + first feature (30 minutes)

1. Create a branch:
   ```bash
   git checkout -b feat/scaffold
   ```
2. Ask the agent. Replace `<Entity>` with your main entity, e.g. `Event`, `Request` or `Recipe`:
   ```
   Read docs/PRD.md and CLAUDE.md.
   Scaffold the project exactly as described in CLAUDE.md (npm workspaces client + server, TypeScript,
   Express, Prisma with SQLite, zod). Then implement full CRUD for <Entity> as in US-01:
   - REST endpoints: GET /api/<entities>, GET /api/<entities>/:id, POST, PUT, DELETE
   - A React page that lists, creates, edits and deletes <Entity>
   - Validation errors return 400 with { "error": "..." }
   First show me the plan and the list of files. Wait for approval.
   ```
3. Review the plan as a team before approving. Check:
   - Does it follow the folder structure in CLAUDE.md?
   - Does it add libraries you didn't ask for? Ask why, or refuse them.
4. After the implementation, run it: `npm install`, `npm run dev`, and test every CRUD action by hand.
5. Ask the agent to write a `README.md` with setup and run instructions. **Test the README on a teammate's machine** by following it word for word.
6. Push the branch, open a Pull Request, and have **another member** review and merge it.

---

## Deliverables – M1 (before Session 3)

| Item | Path |
|------|------|
| PRD v1 (4–6 Must stories, acceptance criteria, out of scope) | `docs/PRD.md` |
| Agent context file | `CLAUDE.md` |
| Running scaffold, CRUD for 1 entity | `client/`, `server/` |
| README with setup & run | `README.md` |
| `.env.example` (no real secrets) and `.gitignore` containing `.env` | root |
| Merged PR for the scaffold | GitHub |

## Grading – M1 checklist (0 / 1 / 2)
- **2 – Done:** a teammate can clone the repo, follow the README and run the app; CRUD works; PRD criteria are testable; CLAUDE.md commands are correct.
- **1 – Partly done:** runs with help, or PRD/CLAUDE.md is vague.
- **0 – Not done.**

## Common problems
| Problem | Fix |
|---------|-----|
| Agent creates a different folder structure | Point it to CLAUDE.md: "Follow the structure in CLAUDE.md exactly." |
| Prisma errors after changing the schema | `npx prisma migrate dev --name <change>` inside `server/` |
| Port already in use | Stop the other dev server, or change the port in `.env` |
| Agent keeps adding features you didn't ask for | Add "Only implement what is asked. List suggestions separately." to CLAUDE.md |

## Exit ticket
Each member writes **one acceptance criterion they personally own** and posts it on the LMS.

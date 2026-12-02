# Instructor Guide – The Modern AI Software Developer (v2)

This guide is for instructors only. Students get `Setup_Guide.md`, `Templates/`, the `SessionXX/` folders (slides + lab) and `Instructor/demos/weather-mcp/` (for the Lab 05 stretch task).

## Every session follows the same 120-minute rhythm
| Block | Minutes | Rules |
|-------|---------|-------|
| Concept | 20 | Slides only. At most 5 new key terms. Always show something **live** (the agent, a diff, a terminal). |
| Lab | 70 | Students work in their team repo. Walk around; ask "show me the diff" and "what did the agent get wrong?" |
| Demo & review | 20 | 2–3 teams show real work, including bad output. Celebrate the mistakes that were caught. |
| Exit ticket | 10 | Short LMS question. It counts toward the "labs & exit tickets" grade (10%). |

Session 6 is different: 15' concept + 65' lab + 40' MVP checkpoint.

## Grading at a glance
| Component | Weight | Who | How |
|-----------|--------|-----|-----|
| In-class labs & exit tickets | 10% | Individual | complete / partly / not complete, checked in class |
| Weekly project increments | 25% | Team | checklist 0/1/2 per increment (M0, M1, S3, S4, S5, S7, S8) |
| MVP checkpoint (S6) | 10% | Team | 10-point rubric in Lab 06 |
| AI Engineering Log | 15% | Individual | consistency across weeks + depth of the final reflection |
| Final product & Demo Day | 25% | Team | *Final Rubric* sheet (100 points) |
| Individual Q&A & contribution | 15% | Individual | Q&A + Git evidence + peer evaluation |

Team grades are multiplied by each student's **peer-evaluation factor (0.8–1.1)**. Use Git evidence (commits, PRs authored and reviewed) to confirm the factor. With teams of 4–5, look out for members with almost no commits or reviews after Session 3, and talk to the team early (Session 5), not at Demo Day.

Checking increments quickly: ask each team to post the PR links for the week in one LMS thread. Five minutes per team is enough if you check (1) the PR exists and was reviewed, (2) the checklist items, (3) one random diff.

---

## Session-by-session preparation

### Session 1 – From Prompt to Running App
- **Before class:** make sure every student has a course Claude Code login. Send out `Setup_Guide.md` one week ahead.
- **Live demo (concept block):** in an empty folder, run the vague prompt "make me a team task board app" live. Let the class see the agent choose a stack and run commands. Point out every permission prompt.
- **Watch for:** students approving commands without reading them. Stop the class once and read a command aloud.
- **Team formation:** allow teams of 4–5 only; assign leftover students yourself before the end of class.

### Session 2 – Specs & Agent Context
- **Bring:** one good and one bad PRD example, e.g. the Team Board from Session 1 with vague vs. testable acceptance criteria.
- **Watch for:** PRDs with 15+ Must stories. Force teams down to 4–6 Must stories.
- **Stack deviations:** approve only if the team can show they can still do S4 (tests) and S9 (free deploy).

### Session 3 – Plan → Build → Verify
- **Live demo:** `Instructor/demos/mini-agent/mini-agent.mjs`. It is an agent loop in ~60 lines using the Anthropic SDK. Run it with *your* API key (never share it): ask it to list files, read a file and create a new one. Then point out the **missing permission check**. This is where the idea of autonomy levels comes from.
- Update the default model name in the script to a current model before class.
- **Watch for:** giant PRs. Rule: more than 400 changed lines means split it.

### Session 4 – Testing with AI
- **Prepare:** one example repo with a working Vitest + Supertest + Playwright + GitHub Actions setup, in case a team gets stuck on configuration.
- **Key moment:** show an agent "cheating" (weakening an assertion) and how the commit history shows it.

### Session 5 – Extending Your Agent
- **Live demo:** create a `/test-and-fix` command and a read-only `code-reviewer` subagent live; add the Playwright MCP server.
- **Stretch task:** give students `Instructor/demos/weather-mcp/`. The server was tested with the MCP SDK client (tools list and error handling). It needs internet access to Open-Meteo.
- **Safety talk:** MCP servers run code on your machine. Only use official or approved servers.

### Session 6 – Rapid UI + MVP Checkpoint
- Keep strict time: the checkpoint needs 40 minutes for ~8 teams (5 minutes each). Use a visible timer.
- Pair each team with a "feedback team" in advance.
- Remind teams to **rotate roles** after this session.

### Session 7 – Secure AI Code
- **Prompt-injection demo:** `Instructor/demos/prompt-injection-demo/` (read `INSTRUCTOR_NOTES.md`). Run it in a scratch folder, in default permission mode.
- **Watch for:** "fixes" that only suppress warnings (`// nosemgrep`) or delete the check.
- If Semgrep won't install on some Windows laptops, pair those students with a teammate or use the Docker command.

### Session 8 – Code Review & Debugging
- **Pair teams** for the cross-review before class and tell them to have a 100–400-line PR open.
- **Bug hunt:** give out `Instructor/demos/bug-hunt/` (without this guide). Answer key below.

### Session 9 – Deploy & Operate
- **Before class:** check that the free tiers of Render/Vercel/Neon still don't need a credit card. If that has changed, pick an alternative and update Lab 09.
- **Incident drill:** ask each team to give you temporary **collaborator access to their Render service** (or have a team member make the change you whisper to them, as the "bad deployer"). Inject one fault per team from the list below.

### Session 10 – Demo Day
- Invite 1–2 guests (industry or EXE101 lecturers) as a panel.
- Make every team member answer at least one question about their own code.
- Collect peer evaluations before announcing any grades.

---

## Incident drill fault menu (Session 9)
Choose one per team. Each fault can be reversed in under a minute.

| # | Fault to inject | Symptom students see | Root cause to find |
|---|-----------------|----------------------|--------------------|
| 1 | Change one character of `DATABASE_URL` in Render env | `/health` → 503, 500s on every DB route | wrong DB credentials (logs show connection error) |
| 2 | Remove `JWT_SECRET` (or the auth secret) from the env | server fails to start, or every login returns 500 | missing env var (fail-fast message in the logs) |
| 3 | Set `CORS_ORIGIN` to a wrong domain | the frontend shows network errors; `/health` is OK | CORS misconfiguration (browser console + request logs) |
| 4 | Change `VITE_API_URL` on Vercel to an old or wrong URL and redeploy | the whole frontend fails to load data; the backend logs are quiet | frontend config, not the backend – tests whether students check traffic |
| 5 | Merge a tiny commit (with the team lead's agreement) that throws on one route | one feature returns 500, the rest work | recent deploy → roll back, then fix |

Debrief questions: *How did you know where to look? What did the agent help with, and where did it mislead you? How long until mitigation vs. until the root cause?*

---

## Bug-hunt answer key (Session 8) – do not distribute
All five bugs were verified by running the app.

| # | Symptom | Location | Root cause | Fix |
|---|---------|----------|------------|-----|
| 1 | Page 1 skips the first tasks | `src/app.js`, pagination | `start = page * limit` treats pages as 0-based while the API is 1-based | `start = (page - 1) * limit` (and validate `page ≥ 1`) |
| 2 | Search `write` finds only 1 task | `src/app.js`, filter `q` | `includes` is case-sensitive ("Write PRD draft" vs "write test plan") | compare `toLowerCase()` on both sides |
| 3 | `?done=false` returns nothing | `src/app.js`, filter `done` | `Boolean("false") === true` – query strings are strings | `const want = req.query.done === "true"` (validate the allowed values) |
| 4 | User 2 can delete user 1's task | `src/app.js`, DELETE route | no ownership check (compare with PATCH, which has one) | return 403 when `task.ownerId !== req.userId` + a test |
| 5 | Tags leak between tasks | `src/store.js`, `createTask` | `Object.assign(DEFAULT_TASK, …)` mutates the shared default object, and the spread copy shares the same `tags` array | `const task = { done: false, tags: [...(tags ?? [])], id: nextId++, title, ownerId }` |

Good discussion points: bug 3 and bug 5 are classic "the agent's first guess is wrong" cases. Bug 4 connects to Session 7 (broken access control).

---

## Reusing v1 materials
The *Session Plan* sheet in the syllabus lists, for each block, which v1 slides or assignments can be reused. Reused slides must keep a credit line to the source course (Stanford CS146S, themodernsoftware.dev).

## Keeping the course current
Tools in this field change every few months. Before each semester:
- Re-check the Claude Code commands used in the labs (`/help`, the docs site): plan mode, `/clear`, `/compact`, `/rewind`, `/init`, `/security-review`, custom commands, skills, subagents, `claude mcp add`.
- Re-check the app generators' free tiers (v0, Bolt, Lovable) and the hosting free tiers (Vercel, Render, Neon, Supabase).
- Update the model name in `mini-agent.mjs` and in any slides that mention model versions or prices.

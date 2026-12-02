# Course 4 – The Modern AI Software Developer (v2 materials)

A build-first course. Teams of 4–5 build **one web app** (React + Node.js/TypeScript) from Session 1 to Demo Day, with Claude Code as their main tool.
Every session has the same shape: **20' concept → 70' lab → 20' demo & review → 10' exit ticket**.

## Folder overview
| Folder / file | For | Content |
|---------------|-----|---------|
| `Syllabus/Course4_Syllabus_v2.xlsx` | everyone | syllabus, schedule, session plan, LOs, assessment, project brief, rubric, glossary, tools |
| `Setup_Guide.md` | students | install and check everything **before Session 1** |
| `SessionXX/` | students + instructor | slides (`.pptx`, with speaker notes) + lab instructions (`LabXX_….md`) |
| `Templates/` | students | problem statement, PRD, CLAUDE.md, PR, AI Engineering Log, security report, review comparison, runbook, postmortem, final report |
| `Instructor/Instructor_Guide.md` | instructor only | per-session preparation, grading guidance, incident-drill fault menu, bug-hunt answer key |
| `Instructor/demos/` | instructor (weather-mcp also for students) | live-demo code: mini agent (S3), MCP server (S5), prompt-injection demo (S7), bug-hunt app (S8) |

## Sessions
| # | Session | Lab | Team deliverable |
|---|---------|-----|------------------|
| 1 | From Prompt to Running App | Build the same app twice: vague vs. structured prompt | M0 – team, repo, problem statement |
| 2 | Context Is Everything: Specs & Agent Context | PRD, CLAUDE.md, scaffold + CRUD | M1 – spec & scaffold |
| 3 | Working with an Agent: Plan → Build → Verify | 2 user stories via plan mode and reviewed PRs | Features 1–2, AI Engineering Log |
| 4 | Testing with AI | Test-first feature, E2E, CI | CI + ≥ 10 tests + Feature 3 |
| 5 | Extending Your Agent: Commands, Subagents & MCP | 2 automations, Playwright MCP | automations + Feature 4 |
| 6 | Rapid UI with AI + MVP Checkpoint | App generator → integrate → a11y | M2 – MVP demo |
| 7 | Secure AI Code | Semgrep, npm audit, 3 fixes, prompt-injection demo | security report + CI scan |
| 8 | Code Review & Debugging with AI | Human vs. AI review, bug hunt | review comparison report |
| 9 | Ship It: Deploy & Operate | Deploy, logging, incident drill | M3 – release candidate |
| 10 | Demo Day | 7' demo + 5' Q&A per team, retrospective | M4 – final product & report |

## Before the semester
- Check that the Claude Code commands in the labs still match the current version (`/help`, docs.claude.com).
- Check the free tiers of v0 / Bolt / Lovable, Vercel / Render and Neon / Supabase.
- Update the model name in `Instructor/demos/mini-agent/mini-agent.mjs`.
- Remove `Instructor/Instructor_Guide.md` and the bug-hunt answer key before sharing the folder with students.

## Attribution
Parts of the course design are adapted from Stanford CS146S *The Modern Software Developer* (themodernsoftware.dev, Fall 2025). Keep the credit line on any reused v1 slides.

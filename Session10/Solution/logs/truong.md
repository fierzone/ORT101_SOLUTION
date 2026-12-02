# AI Engineering Log – Nguyễn Xuân Trường (DE190310)

> Role: AI Workflow & Documentation Lead | Repo: `fierzone/ORT101_SOLUTION`

---

### 2026-10-14 – Session 2 & 3: Living `CLAUDE.md` & PR Discipline
- **Goal:** Establish `CLAUDE.md` as the single source of truth for agent context and create `.github/pull_request_template.md` for consistent PR reviews.
- **Key prompt(s):** "Draft a concise `CLAUDE.md` for our Team Board monorepo covering stack, folder layout, exact build/lint/test commands, API error envelope, and coding rules."
- **What the agent did:** Generated `CLAUDE.md` and the PR template with explicit verification checklists.
- **What I checked:** Verified every command listed in `CLAUDE.md` actually ran cleanly in our workspace and kept the file concise so it wouldn't bloat agent context.
- **What was wrong / what I changed:** Trimmed redundant boilerplate paragraphs that the agent added so `CLAUDE.md` stayed focused on actionable rules.
- **What I learned:** A short, accurate `CLAUDE.md` beats a long, outdated one every time.

### 2026-11-01 – Session 5: Extending the Agent (Commands, Subagents, MCP)
- **Goal:** Build reusable `.claude/commands/` (`test-and-fix.md`, `new-endpoint.md`), `.claude/agents/code-reviewer.md`, and `.mcp.json` (Playwright MCP).
- **Key prompt(s):** "Create a `code-reviewer` subagent definition that audits diffs against `CLAUDE.md` rules, security checklist, and test coverage, and outputs findings grouped by severity."
- **What the agent did:** Created the slash commands, subagent spec, MCP config, and `docs/automations.md`.
- **What I checked:** Tested `/test-and-fix` and the `code-reviewer` subagent on Feature 4 PR to confirm they caught real issues without hallucinating files.
- **What was wrong / what I changed:** Added an explicit rule to `code-reviewer.md` requiring file + line citations for every finding to eliminate vague comments.
- **What I learned:** Encoding team review standards into a subagent makes quality checks repeatable across all 5 teammates.

### 2026-11-25 – Session 9 & 10: Runbook, Postmortem & Demo Day Deck
- **Goal:** Document production operations (`docs/runbook.md`), incident drill postmortem (`docs/postmortem-drill.md`), and assemble the Demo Day slides and Final Report.
- **Key prompt(s):** "Using our Session 9 incident drill timeline and `server/health-and-logging.ts`, draft a blameless postmortem with root cause, timeline, and concrete action items."
- **What the agent did:** Structured the runbook, postmortem, and 8-slide Demo Day deck aligned with the course rubric.
- **What I checked:** Cross-checked every metric, endpoint, and team contribution entry against our actual repo and commit history.
- **What was wrong / what I changed:** Replaced generic placeholder text with our real team members, architecture diagram, and verified test counts.
- **What I learned:** Agents are great at structuring technical docs, but accuracy and honesty still require human verification.

---

## Final Reflection (Session 10)

### 1. How did your way of working with the agent change from Session 1 to Session 9?
I went from writing one-off prompts to building a repeatable AI engineering system: `CLAUDE.md` for shared context, slash commands for routine tasks, and a dedicated reviewer subagent for quality gates.

### 2. One situation where the agent saved me a lot of time, and one where it cost me time
- **Saved time:** Creating structured runbooks, PR templates, and custom slash commands that the entire team reused across Sessions 5–10.
- **Cost time:** Cleaning up overly verbose documentation drafts when I didn't specify a strict length and format up front.

### 3. One habit I will keep in future projects
Update `CLAUDE.md` immediately whenever the agent repeats a mistake—fixing the context once saves hours across the whole team.

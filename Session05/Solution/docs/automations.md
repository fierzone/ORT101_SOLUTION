# Team Board – Agent Automations (`docs/automations.md`)

## Part A – Repeated Workflows Identified

Over Sessions 2–4, our team noticed four tasks we asked Claude Code to repeat more than twice:
1. Running Vitest/Playwright after edits, diagnosing failures, and fixing source code without accidentally weakening tests.
2. Scaffolding new Express + Zod + Prisma endpoints with matching integration tests.
3. Reviewing our branch diff against `docs/PRD.md` and `CLAUDE.md` before opening a Pull Request.
4. Manually opening `http://localhost:5173` to verify that creating/moving tasks in the UI updates the board and persists on reload.

We automated #1 and #2 as **slash commands**, #3 as a **read-only subagent**, and #4 via the **Playwright MCP server**.

---

## Automation 1: `/test-and-fix` (Slash Command)

1. **Goal:** Replaces the repetitive "run tests -> read stack trace -> fix source -> re-run" loop.
2. **Design:**
   - **Type:** Custom slash command (`.claude/commands/test-and-fix.md`).
   - **Inputs:** Optional `$ARGUMENTS` test file path or Vitest pattern (defaults to full suite).
   - **Outputs:** One-line pass summary, or a structured table of failures, root causes, and modified source files.
   - **Tools allowed:** Standard session tools, constrained by prompt rules to edit only `server/src/` and `client/src/`.
   - **Why a slash command:** It is an explicit, on-demand workflow triggered after code changes and needs access to the current conversation context.
3. **How to run it:**
   ```
   /test-and-fix server/tests/tasks.test.ts
   ```
4. **Before vs. after:**
   - **Before:** ~8–12 minutes manually reading logs and prompting 3–4 times; occasionally the agent edited test assertions to make them pass.
   - **After:** ~2–3 minutes in one command; zero unauthorized edits to test files.
5. **Safety:**
   - **Not allowed:** Editing any file under `tests/`, `server/tests/`, `client/tests/`, or `e2e/`, or looping infinitely.
   - **Enforcement:** Explicit prohibition in the command prompt ("If you believe a test is wrong, stop and explain why") and a hard cap of 3 retry iterations.

---

## Automation 2: `/new-endpoint` (Slash Command)

1. **Goal:** Replaces manually prompting the agent to scaffold a new REST resource with Zod validation, ownership checks, and tests.
2. **Design:**
   - **Type:** Custom slash command (`.claude/commands/new-endpoint.md`).
   - **Inputs:** `<resource-name>` (e.g., `comments`).
   - **Outputs:** Zod schema, Express router, app registration, Vitest integration tests, and test run output.
   - **Tools allowed:** Standard session tools.
   - **Why a slash command:** Enforces consistent security and testing boilerplate across all team members.
3. **How to run it:**
   ```
   /new-endpoint comments
   ```
4. **Before vs. after:**
   - **Before:** ~20 minutes and inconsistent error status codes (some routes forgot 403 ownership checks).
   - **After:** ~4 minutes with standardized 400/401/403/404 handling and tests generated every time.
5. **Safety:**
   - **Not allowed:** Skipping Zod validation, omitting server-side ownership checks, or leaking stack traces.
   - **Enforcement:** Required checklist steps in the command prompt plus mandatory test execution before finishing.

---

## Automation 3: `code-reviewer` (Subagent)

1. **Goal:** Replaces ad-hoc "review my PR" prompts and catches PRD/CLAUDE.md drift before human review.
2. **Design:**
   - **Type:** Subagent (`.claude/agents/code-reviewer.md`).
   - **Inputs:** Current branch diff (`git diff main...HEAD`), `docs/PRD.md`, and `CLAUDE.md`.
   - **Outputs:** Severity-tagged findings (`[HIGH|MED|LOW] file:line - problem - suggested fix`) and a `Ready for PR: yes/no` verdict.
   - **Tools allowed:** `Read, Grep, Glob, Bash` (no `Edit` or `Write` tools).
   - **Why a subagent:** Runs in an isolated context window so it is not biased by the implementation conversation, and tool restrictions enforce read-only behavior.
3. **How to run it:**
   ```
   Use the code-reviewer subagent on my branch.
   ```
4. **Before vs. after:**
   - **Before:** ~10 minutes of self-review; easy to miss subtle issues like missing max-length validation or unguarded routes.
   - **After:** ~1 minute; caught 2 medium issues on Feature 4 (missing 404 check on deleted task and missing ARIA label) before the PR was opened.
5. **Safety:**
   - **Not allowed:** Modifying, creating, or deleting any repository files.
   - **Enforcement:** Platform-level tool restriction (`tools: Read, Grep, Glob, Bash`) omits `Edit` and `Write`, reinforced by prompt instructions.

---

## Automation 4: Playwright MCP Server (`.mcp.json`)

1. **Goal:** Replaces manual browser click-throughs to verify UI flows after backend or frontend changes.
2. **Design:**
   - **Type:** Project-scoped MCP server (`.mcp.json`, installed via `claude mcp add --scope project playwright -- npx @playwright/mcp@latest`).
   - **Inputs:** Natural-language UI verification instructions (URL, user actions, expected DOM state).
   - **Outputs:** Live browser interaction, DOM verification, and screenshot of the final state.
   - **Tools allowed:** Official `@playwright/mcp` browser tools.
   - **Why MCP:** Gives the agent real browser eyes without writing throwaway scripts for exploratory checks.
3. **How to run it:**
   ```
   Start the dev server, then use the Playwright tools to open http://localhost:5173,
   create a new task "Review API docs" assigned to "Minh", move it to Doing, and verify it persists after reload.
   Take a screenshot of the final state.
   ```
4. **Before vs. after:**
   - **Before:** ~5 minutes of manual clicking and DevTools checking per PR.
   - **After:** ~45 seconds automated, repeatable by any teammate who pulls `.mcp.json`.
5. **Safety:**
   - **Not allowed:** Connecting untrusted third-party MCP servers or navigating to external authenticated sites.
   - **Enforcement:** Only the official `@playwright/mcp` package is committed in `.mcp.json`, and browser checks are restricted to `http://localhost:5173`.

# Lab 03 – Working with an Agent: Plan → Build → Verify

| | |
|---|---|
| **Session** | 3 / 10 |
| **Time** | 70 minutes in class + team work before Session 4 |
| **Work mode** | Pairs inside your team |
| **LOs** | LO3 (human-agent workflow) |
| **You will submit** | Features 1–2 merged via PR · AI Engineering Log started by every member |

## Learning goals
1. Use **plan mode** to agree on a plan before the agent edits code.
2. Choose an autonomy level (permission mode) that fits the task.
3. Keep tasks small: one user story per branch and per pull request.
4. **Read a diff critically** and reject or fix what is wrong.
5. Know when to reset the agent's context.

## Key controls in Claude Code

| Action | How |
|--------|-----|
| Switch permission mode (default → auto-accept edits → plan mode) | `Shift + Tab` |
| Interrupt the agent | `Esc` |
| Clear the conversation (fresh context) | `/clear` |
| Summarise the conversation to save context | `/compact` |
| See what is using the context window | `/context` |
| Undo the agent's last code changes | `/rewind`, or `Esc Esc` |
| Show the changes | `git diff`, or the Source Control panel in VS Code |

> Commands and shortcuts can change between Claude Code versions. Type `/help` to see the current list.

### Choosing the autonomy level

| Situation | Suggested mode |
|-----------|----------------|
| New feature touching several files | **Plan mode** → review the plan → default mode |
| Small, well-understood change in 1 file | Default (ask before each edit) |
| Repetitive, low-risk edits (renaming, formatting) with tests in place | Auto-accept edits |
| Anything involving deleting data, migrations, secrets or deploys | Default – read every command |

---

## Part A – Plan first (20 minutes)

Each pair picks **one Must user story** from `docs/PRD.md` that is not done yet.

1. Update `main` and create a branch:
   ```bash
   git checkout main && git pull
   git checkout -b feat/us-02-<short-name>
   ```
2. Start Claude Code and switch to **plan mode** (`Shift + Tab` until you see *plan mode*).
3. Prompt:
   ```
   Implement US-02 from docs/PRD.md. Follow CLAUDE.md.
   Make a step-by-step plan: files to change, new files, data model changes,
   how you will verify each acceptance criterion. Keep the change as small as possible.
   ```
4. **Review the plan together.** Before approving, answer:
   - Does each acceptance criterion have a way to be verified?
   - Is anything in the plan out of scope?
   - Does it change files it shouldn't, such as unrelated refactors?
5. Ask for changes until the plan is right, then approve it and leave plan mode.

## Part B – Build in small steps (25 minutes)

1. Let the agent implement **one step of the plan at a time**. After each step:
   - Run the app, or the relevant command.
   - Look at `git diff` and make sure you understand every changed line.
   - Commit: `git commit -am "US-02: <step>"`
2. If the agent goes off track, press `Esc`, explain what is wrong, or `/rewind`.
3. If the conversation gets long or confused, **ask the agent to write a short progress summary to `docs/notes/us-02.md`**, then `/clear` and continue with:
   ```
   Read docs/notes/us-02.md and continue from the next step.
   ```

## Part C – Verify & review (25 minutes)

1. Check every acceptance criterion **by hand** and write the result in the PR description.
2. Push and open a Pull Request using `Templates/PR_template.md`. Copy it to `.github/pull_request_template.md` once per repo.
3. **Another member of your team** reviews the PR:
   - Read every changed line in GitHub's *Files changed* tab.
   - Leave at least **2 comments**: one question and one suggestion.
   - Approve only when the comments are resolved.
4. Merge the PR (squash merge is recommended).

### Diff-reading checklist
- [ ] Does the code do what the story says, and nothing more?
- [ ] Are there unused files, debug `console.log`s or commented-out code?
- [ ] Are errors handled? What happens with empty or invalid input?
- [ ] Is anything hard-coded that should be config (URLs, secrets, magic numbers)?
- [ ] Would I be able to explain this code at Demo Day?

---

## Part D – Start your AI Engineering Log (after class)

Every member creates `logs/<your-name>.md` from `Templates/AI_Engineering_Log_template.md` and writes their **first entry** about today's story. Record what the plan looked like, what you changed in it, and what the agent got wrong.

## Deliverables (before Session 4)
| Item | Evidence |
|------|----------|
| Features 1–2 (two Must stories) merged | 2 merged PRs, each with a description, test notes and ≥ 2 review comments |
| AI Engineering Log started | `logs/<name>.md` with ≥ 1 entry per member |
| Updated CLAUDE.md | at least one new rule learned today |

## Grading (team increment 0 / 1 / 2)
- **2:** two stories merged via reviewed PRs; acceptance criteria verified; every member has a log entry.
- **1:** only one story merged, or PRs merged without real review.
- **0:** code pushed directly to main, or nothing delivered.

## Exit ticket
Paste into the LMS one line of an agent-produced diff that you **changed or rejected** today, and explain why in one sentence.

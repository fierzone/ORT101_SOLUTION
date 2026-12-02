# Lab 05 – Exit Ticket

**Question:** Name one risk of giving an agent **more tools**, and how you would limit it.

**Answer:**
- **Risk:** **Expanded blast radius from unintended actions or prompt injection.** When an agent has broad tools (such as shell execution, file writes, database access, and external MCP servers), a hallucination or malicious instruction hidden in an external page/issue can cause it to exfiltrate secrets, corrupt data, or modify files it should only be reading.
- **How to limit it:**
  1. **Least privilege per role:** Restrict subagents to the minimum tools required (e.g., `tools: Read, Grep, Glob, Bash` for `code-reviewer`, omitting `Edit` and `Write`).
  2. **Trusted sources only:** Only install official or instructor-approved MCP servers (such as `@playwright/mcp`), never unverified third-party servers.
  3. **Human-in-the-loop approval:** Keep permission prompts enabled for destructive commands, network calls, and writes outside the workspace.

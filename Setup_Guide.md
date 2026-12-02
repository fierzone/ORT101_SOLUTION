# Setup Guide – The Modern AI Software Developer

Complete this guide **before Session 1**. Session 1 starts with a 10-minute pre-flight check. If something fails, you will fix it with the instructor then, but you will lose lab time.

Every tool here works on **Windows, macOS and Linux**. None of them needs a paid personal subscription or a credit card.

---

## 1. Checklist

| # | Tool | Check command | Expected result |
|---|------|---------------|-----------------|
| 1 | Git | `git --version` | `git version 2.x` |
| 2 | Node.js LTS | `node -v` and `npm -v` | Node `v22` or newer (LTS) |
| 3 | VS Code | open VS Code | opens normally |
| 4 | GitHub account | sign in at github.com | you can create a repository |
| 5 | Claude Code | `claude --version` | a version number is printed |
| 6 | Claude Code login | `claude` then type `/status` | shows you are logged in with the course account |

---

## 2. Install steps

### 2.1 Git
- **Windows:** install *Git for Windows* from git-scm.com. Keep the defaults. This also gives you **Git Bash**, which we use for commands in the labs.
- **macOS:** run `xcode-select --install`, or `brew install git`.
- **Linux:** `sudo apt install git` (Debian/Ubuntu) or the equivalent for your distribution.

Then set your identity once. Use the same email as your GitHub account.

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### 2.2 Node.js (LTS)
- Download the **LTS** installer from nodejs.org, or use a version manager (`nvm` on macOS/Linux, `nvm-windows` or `fnm` on Windows).
- Everyone in the class should use the same major version. Check it with `node -v`.

### 2.3 VS Code
- Install VS Code from code.visualstudio.com.
- Recommended extensions: *ESLint*, *Prettier*, *GitHub Pull Requests*. The Claude Code extension is optional: the terminal version of Claude Code is enough for this course.

### 2.4 Claude Code
Install it with the official installer for your OS. The current commands are on the Claude Code documentation site (docs.claude.com → Claude Code → Setup).

```bash
# macOS / Linux / WSL
curl -fsSL https://claude.ai/install.sh | bash

# Windows PowerShell
irm https://claude.ai/install.ps1 | iex

# Alternative on any OS with Node.js
npm install -g @anthropic-ai/claude-code
```

Log in with the **course account** your instructor gives you:

```bash
claude          # starts Claude Code in the current folder
/login          # if you are not logged in yet
/status         # confirm account and model
```

> **Rule:** never share course credentials or API keys in chat groups, screenshots or Git repositories.

### 2.5 GitHub
- Create a GitHub account if you don't have one. The *GitHub Student Developer Pack* is optional.
- Enable two-factor authentication.
- Authenticate Git on your machine. The easiest option is GitHub CLI (`gh auth login`); a personal access token also works.

---

## 3. Smoke test (5 minutes)

```bash
mkdir hello-agent && cd hello-agent
git init
claude
```

Inside Claude Code, type:

```
Create a file hello.js that prints "Hello from <my name>" and the current date. Then run it.
```

Claude Code will ask permission before creating the file and before running `node hello.js`. Approve both. When you see the output, the setup works. Type `/exit` to quit.

---

## 4. Tools used later (install only when the lab asks)

| Session | Tool | How |
|---------|------|-----|
| S4 | Vitest, Supertest, Playwright | installed per project with `npm` (see Lab 04) |
| S6 | One AI app generator (v0, Bolt or Lovable) | free tier, sign in with GitHub |
| S7 | Semgrep CLI | see Lab 07 (pip, Homebrew or Docker) |
| S9 | Vercel or Render; Neon or Supabase (PostgreSQL) | free tier, sign in with GitHub |

---

## 5. Common problems

| Problem | Fix |
|---------|-----|
| `claude: command not found` | Close and reopen the terminal. On Windows, check that the install folder is on your PATH, or use the npm install option. |
| `node` is an old version | Uninstall the old version, or switch with `nvm use --lts`. |
| Corporate or school proxy blocks the install | Use your phone hotspot for the install, or ask the lab technician. |
| Windows: a script from a lab does not run in PowerShell | Run it in **Git Bash** instead. All lab commands are written for a bash-style shell. |
| Git asks for a password on every push | Run `gh auth login`, or set up a credential manager. |

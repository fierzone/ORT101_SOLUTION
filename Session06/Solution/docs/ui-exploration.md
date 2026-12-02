# UI Exploration – Team Board (Part A)

## Design Prompt Used in v0 (v0.app)

```text
Design the "Team Task Board" screen for Team Board, a web app for university software project teams.
Users need to: (1) create a new task with title and assignee, (2) see tasks grouped by To do / Doing / Done, and (3) move a task to another status in one click.
Data shown: task title (max 80 chars), assignee name, status badge, created date — using realistic Vietnamese sample data (e.g., "Thiết kế API đăng nhập" - Minh, "Viết unit test cho giỏ hàng" - Lan, "Triển khai CI/CD trên GitHub Actions" - Huy).
Style: clean, friendly, mobile-first, lots of white space, one primary blue (#2563eb) and one teal accent (#0d9488).
Use React + TypeScript + Tailwind. Components only, no backend, mock data in a separate file.
```

## Options Compared

| Criterion (from PRD) | Option A: 3-Column Kanban Cards | Option B: Grouped List + Status Tabs |
|---|---|---|
| Scan all 3 statuses at once (desktop) | Excellent — all columns visible side by side | Requires switching tabs to see other statuses |
| Mobile usability (375px) | Horizontal scroll feels cramped | Clean vertical stack with tab switcher |
| One-click status change | Direct action buttons on each card | Dropdown menu (2 clicks) |
| Visual hierarchy & simplicity | High — matches standard team boards | Compact, better for 50+ tasks |

## Team Decision
We voted **3–1 for a hybrid of Option A + Option B**:
- **Desktop (>= 768px):** 3-column Kanban board from Option A so the team sees To do / Doing / Done at a glance.
- **Mobile (375px):** Status tab bar from Option B so users never have to horizontally scroll on a phone.
- Integrated into `client/src/components/BoardView.tsx` wired to `/api/tasks` (mock data removed) and styled with `client/src/styles/tokens.css`.

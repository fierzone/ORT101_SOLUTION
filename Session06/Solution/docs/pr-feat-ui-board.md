# PR: `feat/ui-board` – Rapid UI Integration & Design System

## Summary
- Integrated the chosen hybrid Kanban + mobile-tab UI into `client/src/components/BoardView.tsx`, replacing all v0 mock data with live calls to `/api/tasks` (`GET`, `POST`, `PATCH`).
- Added mini design system in `client/src/styles/tokens.css` (primary `#2563eb`, accent `#0d9488`, neutral greys, 2 heading sizes + 1 body size, spacing scale).
- Added design token rule to `CLAUDE.md`: *"Use only the tokens in styles/tokens.css for colours and spacing."*
- Updated Lab 04 Playwright E2E test locators (`data-testid="column-todo"`, `data-testid="task-card-*"`) — all E2E tests pass against the real backend and database.

## Responsive + Accessibility Checklist (Part C)
- [x] **375 px mobile layout (iPhone SE in DevTools):** No horizontal overflow; status tabs switch cleanly and form wraps vertically.
- [x] **Keyboard navigation:** All inputs, submit button, status tabs, and move buttons reachable via `Tab` with visible focus rings.
- [x] **Form labels:** Both `Tên công việc` (`#task-title`) and `Người phụ trách` (`#task-assignee`) have explicit `<label htmlFor>` elements.
- [x] **Text contrast:** Lighthouse Accessibility score = **96 / 100** (all text meets WCAG AA >= 4.5:1).
- [x] **Alt text / landmarks:** Semantic `<main>`, `<header>`, `<nav>`, `<section>`, `role="alert"` for errors, and `aria-live="polite"` for loading state.

## Top 5 Accessibility Fixes Applied
1. Added explicit `<label htmlFor>` tags to the task title and assignee inputs (previously placeholder-only).
2. Added `aria-pressed` state to the mobile status tab buttons.
3. Replaced `<div>` click handlers with native `<button type="button">` for task status transitions.
4. Darkened secondary text token from `#94a3b8` to `#475569` to pass WCAG AA contrast.
5. Added `role="alert"` to the API error banner so screen readers announce failed requests.

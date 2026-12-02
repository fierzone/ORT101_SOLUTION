# AI Engineering Log – Phan Trung Hiếu (DE180347)

> Role: Frontend Lead | Repo: `fierzone/ORT101_SOLUTION`

---

### 2026-10-21 – Session 3: 3-Column Kanban Board UI
- **Goal:** Upgrade the single task list into a 3-column Kanban board (`To Do`, `In Progress`, `Done`) with one-click status transitions and filter controls.
- **Key prompt(s):** "Read `CLAUDE.md` and `client/src/pages/BoardPage.tsx`. Propose a plan to render 3 columns with status move buttons and a status/priority filter bar using our existing API client."
- **What the agent did:** Updated `BoardPage.tsx` and `client/src/api/tasks.ts` to call `PATCH /api/tasks/:id/status` and re-sync board state cleanly.
- **What I checked:** Tested creating, moving, and filtering tasks in the browser on both desktop and mobile widths, and verified `npm run build` had zero TypeScript errors.
- **What was wrong / what I changed:** Moving a card caused a noticeable flicker because the agent refetched the entire list without optimistic UI state. I added clean loading/optimistic updates with error rollback.
- **What I learned:** Agents default to the simplest refetch pattern; reviewing UX details like flicker and empty states is up to the frontend engineer.

### 2026-11-04 – Session 6: Design Tokens & Rapid UI Polish
- **Goal:** Introduce a consistent CSS design-token system (`tokens.css`) and polish `BoardView.tsx` for MVP demo readiness.
- **Key prompt(s):** "Create `client/src/styles/tokens.css` with color, spacing, radius, and typography tokens, then refactor `BoardView.tsx` to use them with accessible contrast and keyboard focus states."
- **What the agent did:** Built `tokens.css`, refactored `BoardView.tsx`, and added responsive column stacking for narrow screens.
- **What I checked:** Inspected keyboard tab order, contrast ratios, empty-column states, and mobile layout at 375px width.
- **What was wrong / what I changed:** The agent hardcoded two hex colors inside inline styles on priority badges; I moved them into semantic CSS variables in `tokens.css`.
- **What I learned:** Putting UI token rules directly into `CLAUDE.md` stops the agent from drifting back to ad-hoc colors.

### 2026-11-25 – Session 9: Production Frontend Build & Smoke Test
- **Goal:** Configure `VITE_API_URL` for production deployment and verify end-to-end flows against the live API.
- **Key prompt(s):** "Audit `client/src/api/tasks.ts` to ensure all API calls read `import.meta.env.VITE_API_URL` with a safe local fallback and surface clear error messages when the backend is unreachable."
- **What the agent did:** Centralized the API base URL and added user-friendly error banners for network failures.
- **What I checked:** Verified production build (`vite build`), checked browser DevTools Network tab for CORS and status codes.
- **What was wrong / what I changed:** Fixed a trailing-slash double-`//api` issue when `VITE_API_URL` ended with `/`.
- **What I learned:** Always normalize base URLs when connecting a static frontend (Vercel) to a separate API host (Render).

---

## Final Reflection (Session 10)

### 1. How did your way of working with the agent change from Session 1 to Session 9?
In Session 1, I relied on vague UI prompts and got generic, inconsistent styling. By Session 6, I gave the agent concrete design tokens, responsive breakpoints, and component contracts, which made UI iteration 3x faster and much cleaner.

### 2. One situation where the agent saved me a lot of time, and one where it cost me time
- **Saved time:** Scaffolding responsive Kanban columns, filter bars, and CSS token files in a single pass.
- **Cost time:** Debugging a subtle trailing-slash URL bug in `VITE_API_URL` that only showed up in the production build.

### 3. One habit I will keep in future projects
Always inspect the rendered UI on mobile viewport and check DevTools Network/Console after every agent-generated frontend change.

# AI Engineering Log – Minh (Team Board)

### 2026-10-08 – US-02: Review & Board UI Verification
- **Goal:** Pair-build the 3-column board layout for US-02 and review PR #2 against the PRD acceptance criteria.
- **Key prompt(s):** "Update BoardPage.tsx to render To Do, In Progress, and Done columns with Move buttons and Status/Priority filter dropdowns. Do not touch TaskForm.tsx."
- **What the agent did:** Added the filter bar and 3-column grid in `BoardPage.tsx` and `.columns`/`.filter-bar` styles in `index.css`.
- **What I checked:** Inspected `git diff`, verified responsive wrapping at 375 px width, and checked that moving a task while a status filter is active immediately updates the displayed list.
- **What was wrong / what I changed:** The agent initially updated local React state on move without respecting the active `statusFilter`, leaving moved tasks visible in the wrong filtered view. I changed `handleMove` to call `loadTasks()` so the board always reflects the active filter.
- **What I learned:** Always test interactions between two features (like filtering + moving) instead of testing each button in isolation.

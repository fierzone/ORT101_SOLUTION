# Bug Hunt Notes – Team Alpha (Session 8)

- **Target app:** `Instructor/demos/bug-hunt/` (Express in-memory task API with 5 seeded bugs)
- **Method:** Reproduce → Isolate → Hypothesise → Fix → Regression test
- **Result:** **5 / 5 bugs found and fixed** | Total time: **21 minutes**

---

## Summary Table

| Bug # | Symptom | File & Line | Root Cause | Time | Agent's First Guess Right? |
|-------|---------|-------------|------------|------|----------------------------|
| 1 | Page 1 never shows "Write PRD draft" | `src/app.js:26` | Off-by-one pagination (`page * limit` instead of `(page - 1) * limit`) | 3 min | Yes |
| 2 | Search `write` finds 1 task instead of 2 | `src/app.js:20` | Case-sensitive `String.prototype.includes` | 3 min | Yes |
| 3 | `?done=false` returns wrong/no tasks | `src/app.js:23` | `Boolean("false")` evaluates to `true` | 4 min | Yes |
| 4 | User 2 can delete User 1's task | `src/app.js:46-52` | Missing `ownerId !== req.userId` authorization check | 4 min | Yes |
| 5 | New task without tags inherits `urgent` tag | `src/store.js:8-10` | `Object.assign(DEFAULT_TASK, ...)` mutates shared default object & `tags` array | 7 min | **No** (see note below) |

---

## Detailed Bug Log

### Bug 1 – Page 1 skips the first 3 tasks
- **Reproduce:** `GET /api/tasks?page=1&limit=3` returns tasks 4–6 instead of tasks 1–3 ("Write PRD draft" is missing). Wrote failing Vitest test expecting `res.body.items[0].title` to be `"Write PRD draft"`.
- **Isolate:** `src/app.js`, `GET /api/tasks` handler, line 26.
- **Hypothesis:** `start = page * limit` treats `page` as 0-indexed, whereas the API default (`page || 1`) is 1-indexed.
- **Fix:** Changed line 26 to `const start = (page - 1) * limit;` (and guarded `Math.max(1, page)`).
- **Regression test:** New test passes; all existing tests pass.

### Bug 2 – Case-sensitive title search
- **Reproduce:** `GET /api/tasks?q=write` returns `total: 1` (`"write test plan"`) and misses `"Write PRD draft"`. Wrote failing test expecting `res.body.total` to be `2`.
- **Isolate:** `src/app.js`, line 20.
- **Hypothesis:** `t.title.includes(req.query.q)` performs a case-sensitive substring match.
- **Fix:** Normalized both sides with `.toLowerCase()`: `t.title.toLowerCase().includes(String(req.query.q).toLowerCase())`.
- **Regression test:** Passes for both `q=write` and `q=WRITE`.

### Bug 3 – `?done=false` returns wrong tasks
- **Reproduce:** `GET /api/tasks?done=false` returns `total: 0` even though all 7 seeded tasks have `done: false`. Wrote failing test expecting `res.body.total` to be `7`.
- **Isolate:** `src/app.js`, line 23.
- **Hypothesis:** Express query parameters are strings. `Boolean("false")` is `true`, so `t.done == true` filters out all unfinished tasks.
- **Fix:** Replaced with `const wantDone = req.query.done === "true"; result = result.filter((t) => t.done === wantDone);`.
- **Regression test:** Passes for both `?done=false` (7 items) and `?done=true` (0 items initially, 1 after PATCH).

### Bug 4 – IDOR: User 2 can delete User 1's task
- **Reproduce:** `DELETE /api/tasks/1` with header `X-User-Id: 2` returns `204` and deletes User 1's task. Wrote failing test expecting `403`.
- **Isolate:** `src/app.js`, lines 46–52 (`DELETE /api/tasks/:id`).
- **Hypothesis:** Unlike `PATCH /api/tasks/:id` (line 41), the `DELETE` handler checks authentication (`!req.userId`) but omits the ownership check (`tasks[idx].ownerId !== req.userId`).
- **Fix:** Added `if (tasks[idx].ownerId !== req.userId) return res.status(403).json({ error: "Forbidden" });` before `tasks.splice(idx, 1)`.
- **Regression test:** User 2 gets `403` and task 1 still exists; User 1 gets `204`.

### Bug 5 – Shared mutable `tags` array across tasks
- **Reproduce:** `POST /api/tasks` with `{ title: "A", tags: ["urgent"] }`, then `POST /api/tasks` with `{ title: "B" }`. Task B returns `tags: ["urgent"]`. Wrote failing test expecting Task B's `tags` to be `[]`.
- **Isolate:** `src/store.js`, lines 2 and 7–12 (`DEFAULT_TASK` and `createTask`).
- **Hypothesis:** `Object.assign(DEFAULT_TASK, ...)` mutates `DEFAULT_TASK` in place, and `task.tags.push(...tags)` pushes into the single shared `DEFAULT_TASK.tags` array. Even `{ ...task }` is a shallow copy, so all tasks share the same `tags` array reference.
- **Fix:** Replaced `createTask` body with:
  ```js
  const task = {
    id: nextId++,
    title,
    ownerId,
    done: false,
    tags: Array.isArray(tags) ? [...tags] : [],
  };
  tasks.push(task);
  return task;
  ```
- **Regression test:** Task A has `["urgent"]`, Task B has `[]`, and mutating Task A's tags does not affect Task B.

---

## Case Where the Agent's First Guess Was Wrong
On **Bug 5**, before reading `src/store.js`, the agent guessed that the bug was in `src/app.js` ("Express `req.body` or a global variable in the route handler is caching `tags` between requests"). When we insisted on following Step 2 (Isolate) and reading `src/store.js`, we saw `Object.assign(DEFAULT_TASK, ...)` mutating the shared `DEFAULT_TASK.tags` array directly. Lesson: **never let the agent guess without reading the data layer first.**

---
description: Run the Team Board test suite, fix failures in source code (never in tests), repeat up to 3 times
argument-hint: [optional test file or pattern, e.g. server/tests/tasks.test.ts]
---

Run `npm test -- $ARGUMENTS` from the repository root.

If all tests pass, reply with a one-line summary (passing count and duration) and stop.

If any tests fail:
1. Summarise each failure in one line: `test name -> root cause`.
2. Fix the **source code** (`server/src/` or `client/src/`). Do **NOT** edit files under `tests/`, `server/tests/`, `client/tests/`, or `e2e/`.
   If you believe a test expectation itself is wrong, stop immediately and explain why instead of modifying the test.
3. Re-run `npm test -- $ARGUMENTS`. Repeat at most **3 times**.

Finish with:
- A markdown table of failures and fixes (`Test | Root cause | File changed | Status`).
- A list of all modified files.
- Any remaining failures you could not resolve after 3 attempts.

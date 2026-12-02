# CLAUDE.md – UI & Design System Rules (Session 6 Update)

## Styling & Design System
- Use only the tokens in `client/src/styles/tokens.css` for colours, typography, and spacing.
- Do not hardcode hex colours or arbitrary pixel spacing in component files.
- Keep components accessible: every `<input>` must have a `<label htmlFor>`, interactive actions must use `<button>`, and layouts must work cleanly at 375px width.

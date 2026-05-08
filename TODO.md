# TODO

- [ ] Inspect backend `/save-result` payload shape and update `ResultPage.jsx` to read dynamic scores.
- [ ] Update `frontend/src/pages/ResultPage.jsx`: remove hardcoded `scorePct`, `clarity`, `confidence`.
- [ ] Update `ResultPage.jsx`: parse `/api/result` response correctly (backend returns `{ result: userResult }`).
- [ ] Add loading + error handling when fields are missing; use optional chaining + fallbacks.
- [ ] Render `note`/`feedback`/`suggestions` safely.
- [ ] Verify build/lint with frontend tests (if available).


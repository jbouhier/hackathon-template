---
name: test
description: Browser-test the demo path and catch regressions with Playwright. Use after each merge and before recording or judging.
---
1. Ensure the app runs (`npm run dev` or the deployed URL via BASE_URL).
2. Cover the demo path first: load, upload/select demo data, run the workflow, see the result and metric.
3. Add one test per bug fixed. Use stable selectors (`getByRole`, `data-testid`).
4. Run the Playwright suite in `e2e/` (create it as its own Bun package if missing); on failure, read the trace, fix or file a row in `docs/CHANGES.md`.
5. Also check: empty state, slow AI response (loading state), mobile width, console errors.

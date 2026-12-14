---
name: build
description: Implement a feature from docs/SPEC.md autonomously end to end. Use to build the core workflow or any scoped feature. Run only when a teammate explicitly asks for it.
---
1. Re-read `docs/SPEC.md`, `AGENTS.md`, `app/src/lib/contracts.ts`. Restate the feature and its acceptance check in 3 lines.
2. Build the thinnest vertical slice first: data in → AI step → UI result. Real data from `data/demo/` when there is any.
3. Use existing shadcn components; no new dependency without logging it in `docs/CHANGES.md`.
4. Run typecheck and the relevant Playwright test; fix until green (max 3 attempts, then report blockers).
5. Commit on the feature branch with a clear message. Summarize what works, what is stubbed.

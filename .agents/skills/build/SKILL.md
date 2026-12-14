---
name: build
description: Build a feature from SPEC.md end to end with a demo-ready UI. Run only when the human asks.
---
1. Read `SPEC.md`, `AGENTS.md`, contracts. State the feature and its done-check in 3 lines.
2. Thinnest slice first: input → AI → visible result, on `data/demo/`.
3. UI: one screen telling the story, one big metric, stock components, all states (empty, loading, error, success). Show AI sources; let users edit output.
4. Check at 1920×1080 and 390px. No placeholders.
5. Typecheck and test until green, max 3 tries.
6. Commit. Report what works and what's stubbed.

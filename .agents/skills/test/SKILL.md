---
name: test
description: Prove it works. Browser-test the demo path and run evals on AI output. Use after merges, when quality needs a number, and before recording.
---
1. Playwright in `e2e/` against `BASE_URL`. Demo path first, then empty, slow, mobile, console errors. One test per fixed bug.
2. Evals: 20–50 real cases in `evals/cases.jsonl`. Exact checks first, LLM judge only if needed.
3. Fix the biggest failure cluster, re-run. Max 3 rounds or until gains are under 2 points.
4. Log score, cost and latency per round in `SPEC.md`. That table is the results slide.

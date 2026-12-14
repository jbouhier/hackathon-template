---
name: optimize
description: Run evals on AI outputs, analyze failures and improve prompts/pipeline. Use when quality needs to be measured or raised. Max 3 iterations.
---
1. Load or create an eval set (`app/evals/cases.jsonl`: input, expected, notes). Aim for 20–50 real cases.
2. Run the pipeline on all cases; score with exact checks first, LLM-as-judge only where needed.
3. Cluster failures by root cause. Fix the biggest cluster (prompt, retrieval, schema, model, pre/post-processing).
4. Re-run. Record score, cost and latency per iteration in `docs/CHANGES.md`.
5. Stop after 3 iterations or when gains < 2 points. Report the before/after table — it feeds the "measured results" slide.

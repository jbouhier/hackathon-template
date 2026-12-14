---
name: analyze
description: Explore the problem space — provided data, target users, sponsor APIs — and pick the highest-impact opportunity. Use at the start of the event or when new data/info arrives.
---
1. Read `docs/SPEC.md` (type of hackathon, judging criteria with weights).
2. Inputs available? Data → load it into DuckDB from `analysis/` (Python + uv) and profile tables, joins, nulls, outliers. Users → list 3 concrete personas and their pain. Sponsor API → list what it uniquely enables.
3. Generate 3–5 opportunities. For each: who benefits, how big the pain is (with a number), proof we can show in the demo.
4. Score each: judging-criteria fit × evidence × feasibility in remaining time × wow factor.
5. Recommend ONE. Write problem, evidence, baseline metric and impact formula into `docs/SPEC.md`.
6. Put a small, shareable sample in `data/demo/`; keep provided data in `data/raw/` (never committed).
Show the source (SQL, quote, link) for every number.

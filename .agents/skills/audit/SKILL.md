---
name: audit
description: Verify the project against judging criteria, submission rules and compliance. Use before feature freeze and before submitting.
---
1. For each judging criterion in `docs/SPEC.md`, cite concrete evidence (screen, metric, slide) or mark it as a GAP.
2. Check every submission requirement and deadline.
3. Rules & compliance: required tech/sponsor APIs used, pre-built code rules, no secrets in repo, raw data not committed, data-handling rules, licenses, AI usage disclosed if required.
4. Demo resilience: deployed URL works, demo data loads, offline video exists, PDF slides exist.
5. Output a table: item · status (✅/⚠️/❌) · fix · owner. Top 3 fixes first.

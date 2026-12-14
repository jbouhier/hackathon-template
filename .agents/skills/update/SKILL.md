---
name: update
description: Reconcile new requirements and changes from docs/inbox/ into docs/SPEC.md and docs/CHANGES.md. Use when organizers announce something, a teammate drops a capture, or rules seem to have changed.
---
1. Read every new file in `docs/inbox/` (images, audio transcripts, screenshots, docs) and any pasted message.
2. For each change, add a row to `docs/CHANGES.md`: time, source file/person, change, priority (M/H/O), status.
3. Update `docs/SPEC.md` only for confirmed facts. Mark ambiguous or verbal-only items `needs-confirmation` and draft the exact question to ask organizers.
4. Flag impact: which features, contracts, slides or tests now break or need work.
5. Output a 5-line summary: what changed, what to do now, what to ask.

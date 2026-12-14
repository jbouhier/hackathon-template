---
name: architect
description: Choose the simplest architecture and API contracts for the chosen workflow. Use right after the solution is picked or when scope changes.
---
1. Draw the data flow in one mermaid diagram: sources → processing → AI → storage (if any) → UI.
2. Define contracts in `app/src/lib/contracts.ts` with zod (request/response per route, AI output schemas).
3. Default to one Next.js app with route handlers; DuckDB/files before Postgres; structured outputs over free text.
4. List what we are NOT building (auth, queues, infra) and the single riskiest assumption with a 30-min spike to de-risk it.
5. Split work into two parallel tracks that only meet at the contracts.

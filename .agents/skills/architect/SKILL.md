---
name: architect
description: Choose the simplest level, stack and contracts for the chosen idea. Use after picking the idea or when scope changes.
---
1. One mermaid diagram: input → processing → AI → storage → UI.
2. Lowest level and defaults from `AGENTS.md`. Files before a DB. Structured AI output.
3. Define contracts once, in the owning service.
4. List what we won't build, and the riskiest assumption with a 30-minute spike.
5. Scaffold, deploy a hello-world, confirm the URL.
6. Split work into agent lanes (one per folder) that meet only at the contracts.

# AGENTS

Read `SPEC.md` first. The human's instruction beats any skill.

**Goal:** one end-to-end workflow, real data, measured impact. Depth over breadth. Protect the demo.

## Repo

Root holds only `README.md`, `AGENTS.md`, `CLAUDE.md`, `SPEC.md`. Code lives in folders, created when needed, one language each, own manifest and `.env.example`:

`web/` app · `api/` backend · `mobile/` native (only if required) · `analysis/` data · `e2e/` tests · `pitch/` deck, PDF, video · `data/` `raw/` (gitignored), `demo/`

No monorepo tooling.

**Pick the lowest level that works:**

| # | Folders | When |
| - | ------- | ---- |
| 1 | `web/` static | Landing page, prototype, game |
| 2 | `web/` Streamlit | Value is the model or data |
| 3 | `web/` Next.js | **Default** |
| 4 | `web/` + `api/` FastAPI | Python library required |
| 5 | + `mobile/` | Native app required |

**Inside a folder:**
- Framework conventions first.
- Folder only when its first file needs it.
- Flat: one file per concern (`contracts`, `ai`, `db`). Split past ~300 lines.
- Types from schemas (`z.infer`, Pydantic). No `types/`, `utils`, `helpers`.
- Shared code goes in `lib/` once two places use it. Max 3 levels.

```
web/src/  app/ · components/ · lib/ (contracts.ts, ai.ts, db.ts) · db/ (schema.ts)
api/      main.py · models.py · ai.py · db.py
```

## Stack

Deviations go in the `SPEC.md` log.

| Need | Default | Else |
| ---- | ------- | ---- |
| Web | Next.js · Bun · Tailwind · shadcn | Static → HTML |
| AI | AI SDK · Pydantic AI | Agents → Mastra |
| Models | OpenRouter | Sponsor's API |
| Schemas | zod · Pydantic | |
| Data / ML | Python · uv · FastAPI · DuckDB | |
| CLI / speed | Go | Rust if required |
| DB | SQLite · Drizzle | Hosted → Postgres + pgvector |
| DB viewer | Drizzle Studio · DuckDB UI | |
| Tests | Playwright | |
| Hosting | Railway | Static → Vercel |

- Services talk HTTP + JSON. The owning service defines the contract.
- Secrets in env vars only; names in `SPEC.md`.
- Scripts: `dev`, `test`, `build`.
- No auth, queues, Redis, Docker unless required.
- CLIs over MCP. MCP config stays on your machine.

## Hygiene

- Edit before creating. Delete dead code.
- No notes, summaries or reports. Everything goes in `SPEC.md`.
- New dependency → one-line reason in the log.
- `main` stays deployable. Small PRs, merge often.
- Parallel agents: one lane per folder, each in its own git worktree, max 3–4. They meet only at contracts. Only the human merges to `main`.
- Prompt changes are checked against `evals/`.
- Autonomous loops: max 3, then report.

## Time

| Elapsed | Goal | Skill |
| ------- | ---- | ----- |
| 0–10% | Understand | `/update` `/analyze` |
| 10–20% | Pick, scaffold, deploy | `/architect` |
| 20–55% | Build | `/build` |
| 55–70% | Prove | `/test` |
| 70–85% | Freeze, pitch | `/submit` |
| 85–90% | Submit | `/unslop` `/audit` |
| 90–100% | Buffer | |

`/update` on any new info. The human owns people (organizers, mentors, users), scope, verifying numbers and the live pitch; agents do the rest.

## Skills

`.agents/skills/<name>/SKILL.md` ([Agent Skills](https://agentskills.io)), linked at `.claude/skills`. No auto-loading? Open the file. `/build` and `/submit` run only when the human asks.

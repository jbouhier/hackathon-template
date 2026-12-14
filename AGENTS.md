# AGENTS

Rules for every human and AI agent in this repo. Read `docs/SPEC.md` first. Direct instructions from a teammate override any skill.

## Repo map — put things here, nowhere else

| Path            | What goes in                                                       |
| --------------- | ------------------------------------------------------------------ |
| `app/`          | The product. Contracts in `app/src/lib/contracts.ts`, evals in `app/evals/`. |
| `docs/`         | `BRIEF.md` playbook · `SPEC.md` requirements · `CHANGES.md` log · `inbox/` raw captures |
| `.agents/skills/` | Skills (mirrored at `.claude/skills`).                           |

Create these only when needed. Each owns its own toolchain (manifest, lockfile, deps):

| Path        | What goes in                                              |
| ----------- | --------------------------------------------------------- |
| `analysis/` | Data exploration (e.g. Python + uv + DuckDB).             |
| `e2e/`      | Browser tests (e.g. Playwright).                          |
| `pitch/`    | Slides (one self-contained HTML file) and demo video.     |
| `data/`     | `raw/` provided data (never committed), `demo/` small shareable sample. |

No manifests or lockfiles at the root. Any other top-level path, stray `.md` file, secret, raw data or file over 5MB is blocked by `.githooks/pre-commit`.

## Stack
Defaults (swap if the challenge requires): Bun · Next.js + TypeScript · Tailwind + shadcn/ui + Lucide · Vercel AI SDK · zod · Railway. Add Recharts, Postgres, Mastra, Python only when needed.

No auth, queues, Redis, microservices or new dependencies without a reason logged in `docs/CHANGES.md`.

## Hygiene
- One end-to-end workflow beats five half features. Protect the demo path.
- Edit existing files before creating new ones. Delete dead code; don't comment it out.
- No summary, notes, plan or report files. Decisions go in `docs/CHANGES.md`, requirements in `docs/SPEC.md`.
- Use shadcn components as they are. No one-off wrappers or abstractions "for later".
- Keep `main` deployable. Short-lived feature branches, small PRs, merge often.
- Contracts change only with both teammates' agreement.
- Every prompt change is checked against `app/evals/`. Autonomous loops: **max 3 iterations**, then stop and report.
- Run `/unslop` on AI-written code, copy and docs before merging.

## Skills

Skills follow the open [Agent Skills](https://agentskills.io) format in `.agents/skills/<name>/SKILL.md`. If your tool does not load skills automatically, open the matching `SKILL.md` and follow it. `/name` in any doc means the skill `name`.

| When                     | Skill                                     |
| ------------------------ | ----------------------------------------- |
| New info from organizers | `/update`                                 |
| Picking the idea         | `/analyze` → `/founder` → `/architect`    |
| Building                 | `/build` (manual) · `/design` · `/copy`   |
| Verifying                | `/test` · `/optimize` · `/audit`          |
| Shipping                 | `/unslop` · `/submit` (manual) · `/pitch` |

## Commands (from `app/`)
| Task   | Command                          |
| ------ | -------------------------------- |
| Setup  | `bun install && cp .env.example .env.local` |
| Dev    | `bun dev`                        |
| Check  | `bunx tsc --noEmit && bun lint`  |
| Build  | `bun run build`                  |
| Health | `curl localhost:3000/api/health` |
| Deploy | `railway up` (service root: `app`) |

## Ownership
| Area                                                       | Owner       |
| ---------------------------------------------------------- | ----------- |
| Architecture, backend, AI, data, deploy                    | Builder     |
| Requirements, frontend/UX, evals/impact, pitch, submission | Storyteller |
| Organizer communications                                   |             |

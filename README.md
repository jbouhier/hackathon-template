<div align="center">

# Hackathon Template

AI skills · repo guardrails · an app that already deploys

[Quickstart](#quickstart) · [Workflow](#workflow) · [Rules](#rules)

</div>

<br>

## Quickstart

```bash
git clone <this-repo> my-project && cd my-project
git config core.hooksPath .githooks
cd app && bun install && cp .env.example .env.local && bun dev
```

Open [localhost:3000](http://localhost:3000). Paste the challenge into your AI agent and run `/update`.

<br>

## Workflow

| | Step | Skill |
| :-: | --- | --- |
| **1** |  Input the challenge, rules and any updates | `/update` |
| **2** | Pick one idea worth building | `/analyze` · `/founder` |
| **3** | Design it simply | `/architect` |
| **4** | Build the core workflow | `/build` · `/design` · `/copy` |
| **5** | Prove it works | `/test` · `/optimize` · `/audit` |
| **6** | Ship and pitch | `/unslop` · `/submit` · `/pitch` |

Works with any AI that reads [`AGENTS.md`](AGENTS.md).

<br>

## What's inside

| | |
| --- | --- |
| `app/` | Next.js · Bun · shadcn/ui · AI SDK, with a `/api/health` check |
| `docs/` | The spec: requirements, deadlines, judging criteria |
| `.agents/skills/` | Reusable AI skills |
| `AGENTS.md` | Rules for every human and agent |

<br>

## Rules

- **One workflow, end to end.** Depth beats breadth.
- **Real data, real numbers.** Every claim on a slide is measured.
- **Clean repo.** A pre-commit hook blocks stray files, docs, secrets and raw data.

<br>

<details>
<summary><b>Before the event</b></summary>

<br>

- [ ] The rules allow pre-built code. If not, keep everything except `app/`
- [ ] `app/` deployed once on Railway (root `app`, `ANTHROPIC_API_KEY` set) and `/api/health` returns `ok`
- [ ] API keys have spending limits
- [ ] One practice run on a fake challenge

</details>

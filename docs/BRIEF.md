# Hackathon Playbook

> **Winning strategy:** one impressive end-to-end workflow, shown on real data or real users, with measurable impact and a credible next step.

Works for any format: corporate challenge, open/startup, AI/agents, sponsor-API track, social impact, game jam. Adjust with §1, keep everything else.

## 1. Read the room (first 30 minutes)

Judges reward what the criteria reward. Identify the type, then bias the build and the pitch.

| Hackathon type        | Judges care most about                  | Proof to show                          | Adjust                                    |
| --------------------- | --------------------------------------- | -------------------------------------- | ----------------------------------------- |
| Corporate challenge   | Business value, fit with their data     | Their data, cost saved, adoption plan  | ROI slide, data-handling compliance       |
| Open / startup        | Problem size, novelty, traction         | User quotes, sign-ups, market size     | Landing page, business model slide        |
| AI / agents           | Technical depth, reliability            | Eval scores, traces, failure handling  | Eval set early, show the agent's reasoning|
| Sponsor API track     | Deep, creative use of the sponsor's API | Feature only possible with their API   | Read their docs first, talk to their mentors |
| Social impact         | Who benefits, accessibility, ethics     | Beneficiary story, reach, outcomes     | Accessibility pass, partner/NGO quote     |
| Game / creative jam   | Fun, theme fit, polish                  | Playable build, playtest reactions     | Scope to one core loop, juice over features |

If several apply, follow the **written judging criteria** and their weights in `docs/SPEC.md`.

## 2. Tech stack (defaults, swap when the challenge requires)

| Layer                 | Default                              |
| --------------------- | ------------------------------------ |
| Application           | Next.js + TypeScript                 |
| UI                    | Tailwind + shadcn/ui + Lucide        |
| Charts                | Recharts                             |
| AI                    | Vercel AI SDK (Mastra for agents)    |
| Observability & evals | Mastra Studio or simple JSONL evals  |
| Data analysis         | DuckDB + Python                      |
| Database              | PostgreSQL, only if needed           |
| Browser testing       | Playwright                           |
| Hosting               | Railway (or Vercel)                  |
| Slides                | One HTML file in `pitch/`            |
| Video                 | Automated browser recording          |

Skip auth, queues, Redis, microservices and unnecessary dependencies. Use the sponsor's or organizer's mandated tools when they score points.

## 3. AI skills

Reusable skills live in `.agents/skills/`.

| Skill        | Responsibility                                          |
| ------------ | ------------------------------------------------------- |
| `/update`    | Reconcile requirements and changes                      |
| `/analyze`   | Explore problem, data and users; pick the opportunity  |
| `/founder`   | Sharpen problem, value, impact, business/adoption plan  |
| `/architect` | Simplest architecture and API contracts                 |
| `/build`     | Implement features autonomously                         |
| `/design`    | Demo-ready, credible UI                                 |
| `/test`      | Browser testing and regression checks                   |
| `/optimize`  | Run evals, analyze failures, improve                    |
| `/audit`     | Verify rules, compliance and judging criteria           |
| `/copy`      | Clear, concrete text for users and judges               |
| `/unslop`    | Remove AI slop from text, UI and code                   |
| `/submit`    | Generate submission materials                           |
| `/pitch`     | Script and rehearse pitch, video and Q&A                |

Limit autonomous improvement loops to **three iterations**.

## 4. Team organization

Split by **two tracks that meet only at the API contracts**. Example for two people:

| Builder                     | Storyteller                           |
| --------------------------- | ------------------------------------- |
| Architecture                | Requirements and research             |
| Backend and AI              | Frontend and UX                       |
| Data processing             | Evaluation and impact measurement     |
| Deployment                  | Presentation and submission           |

- One repository, separate feature branches.
- Agree on API contracts immediately.
- Synchronize every hour (or every 10% of elapsed time).
- One person owns organizer communications.
- Solo? Keep the same split, alternate hats, and cut scope harder.

## 5. On-the-fly changes

Capture everything through a single shared inbox (`docs/inbox/`):

- Paper → photo
- Verbal → voice memo
- Messages → screenshot
- Documents → upload

Maintain three files:

- **`docs/SPEC.md`** — requirements, deadlines, judging criteria.
- **`AGENTS.md`** — technical and execution instructions.
- **`docs/CHANGES.md`** — timestamped changes, sources and decisions.

Classify changes as **mandatory**, **high-value** or **optional**. Confirm ambiguous verbal instructions.

## 6. Video demo — 90 seconds (scale to the required length)

| Time   | Content          |
| ------ | ---------------- |
| 0–10s  | Problem          |
| 10–20s | Solution         |
| 20–65s | Working product  |
| 65–80s | Measured impact  |
| 80–90s | Closing / ask    |

Automate recording with Playwright + FFmpeg. Prepare a repeatable demo dataset and an offline video backup.

## 7. Slides — five maximum

1. Problem and who it hurts (cost, frequency, or stakes).
2. Evidence: data, user quotes, or research.
3. Solution and live demo.
4. Measured results and impact.
5. What's next: adoption, business model, or roadmap.

Reuse application components, charts and styling. Export a PDF backup.

## 8. Elevator pitch — 30 seconds

> **[Who]** struggles with **[problem]**, which costs **[time / money / outcome]**. We built **[solution]** that **[does what, automatically]**. Across **[N tests / users / cases]**, it achieved **[result]**, meaning **[impact at scale]**. Here's how it works.

## 9. Time allocation

Works for 24h, 48h or a weekend; scale by percentage.

| Time elapsed | Objective                                  |
| ------------ | ------------------------------------------ |
| 0–10%        | Understand challenge, criteria, data/users |
| 10–20%       | Select solution, scaffold and deploy       |
| 20–55%       | Build the core workflow                    |
| 55–70%       | Test, evaluate and quantify impact         |
| 70–85%       | Freeze features, prepare presentation      |
| 85–90%       | Submit                                     |
| 90–100%      | Buffer and rehearsal                       |

## 10. Prepare before the event

- [ ] Reusable starter repository (subject to competition rules).
- [ ] Deployment tested end-to-end.
- [ ] API keys, accounts and spending limits ready.
- [ ] CSV, Excel, JSON and PDF ingestion tested.
- [ ] Evaluation and browser testing templates.
- [ ] Reusable presentation and recording templates.
- [ ] Local fallback for restricted data or flaky Wi-Fi.
- [ ] Team roles agreed.
- [ ] Read the rules: pre-built code, IP ownership, required tech, team size.

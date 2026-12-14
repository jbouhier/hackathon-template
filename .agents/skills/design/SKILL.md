---
name: design
description: Make the UI look credible and demo-ready with shadcn/Tailwind. Use when building screens, before recording, or when the UI looks generic.
---
- One primary screen that tells the story: input → AI result → impact number. Everything else is secondary.
- Hierarchy first: one headline metric, large; supporting detail smaller and muted.
- Use shadcn defaults, one accent color, Lucide icons, consistent 4/8px spacing, max 2 font sizes per card.
- Every state designed: empty, loading (skeleton/stream), error, success.
- Charts: Recharts, labelled axes, highlight the one comparison that matters (before vs after).
- Show the AI's reasoning/sources inline for trust; let users accept/edit outputs.
- Check at 1920×1080 (video) and 390px wide. No lorem ipsum, no placeholder avatars.

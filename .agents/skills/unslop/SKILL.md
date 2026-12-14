---
name: unslop
description: Remove AI-generated slop from text, UI and code. Use on any README, slide, pitch, UI copy or AI-written code before it ships.
---
Text — delete or rewrite:
- Filler and hype: "revolutionize", "seamless", "leverage", "cutting-edge", "unlock", "delve", "game-changer", "in today's fast-paced world".
- Em-dash chains, rule-of-three lists, "It's not X, it's Y", rhetorical questions, emoji bullets.
- Vague claims without numbers; restating the question; closing summaries that repeat the body.

UI — remove gradient blobs, generic sparkles icons for "AI", fake testimonials, decorative stats not from our data.

Code — remove dead code, unused deps, over-abstraction, comments that restate code, catch-all try/except that hides errors.

Output the cleaned version and a short list of what changed.

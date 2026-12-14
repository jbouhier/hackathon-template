---
name: submit
description: Generate submission materials — README, slides, demo video, pitch script, PDF backup. Use at 70–85% of the event. Run only when a teammate explicitly asks for it.
---
1. Re-read the submission requirements in `docs/SPEC.md` (formats, lengths, links, forms).
2. Build the deck as one self-contained `pitch/index.html` (5 slides: problem, evidence, solution/demo, results, what's next; arrow keys to navigate). Use real screenshots and numbers from the app.
3. Write the 30s pitch from the docs/BRIEF.md template; every number must trace to `/analyze` or `/optimize`.
4. Record the demo following the video script: Playwright driving the deployed app at 1920×1080 (or a manual screen capture), stitched with ffmpeg into `pitch/demo.mp4`. Keep an offline copy.
5. Export the deck to `pitch/slides.pdf` (browser print or Playwright `page.pdf()`).
6. Rewrite `README.md` for judges: one-liner, screenshot, results, how to run, architecture, team, sponsor tech used.
7. Run `/audit` and `/unslop` on everything before uploading.

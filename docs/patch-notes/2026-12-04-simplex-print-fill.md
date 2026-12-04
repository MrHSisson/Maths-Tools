Strand: Maths

## 2026-12-04 — Simplex print: the page is the working space

- Printed Simplex questions (all sub-tools, including Non-standard problems) now put the question and any tableau or table in a white card at the top of the page, over a full-page dotted working area, instead of a fixed-height box under them.
- With `fill`, the answers page prints one answer per page too, so answer n is on page n of the answers.
- With `fill`, the question words are laid out as the on-screen question card lays them out (shaded objective box, constraints one to a line with the signs lined up, short paragraphs, the task last) using `splitQuestion`, so worded situations read as paragraphs too.
- New `skillPrint.fill` option (`SkillLayout.fill`) in the Decision shell; `docs/reference/shell-extras.md` updated; test `skillFillLayout.test.ts`.

Agent: Claude Code
Notes: One question to an A4 page, checked as a PDF (six questions gave six pages).

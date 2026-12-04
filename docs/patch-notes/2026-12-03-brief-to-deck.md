Strand: Maths

## 2026-12-03 — Lesson brief to deck, in one command

- A Lesson Brief (the format in `docs/design/templates/TEXTBOOK_LESSON_SPEC_TEMPLATE.md`) now builds straight into a deck: `npm run deck -- build specs/decks/<id>.brief.md`. `specs/decks/briefToDeck.ts` parses the brief and builds each slide with the shared kit, picks every size itself, then runs the real layout check and rebuilds any slide that spills or overlaps with more room.
- Tested on the trig modelling brief: 31 slides, no problems after one automatic round. Added `Answer:` lines for quickfire parts, a one-sentence-a-line question card, and kit pieces for Key Point, Key Point rows and homework.
- `npm run deck -- push` and `pull` now work from a cloud session (Node's fetch is pointed at the session proxy, which adds the site's key); no more curl workaround.
- Parser test in `src/tests/briefToDeck.test.ts`. The `textbook-lesson` skill and the guide describe the one-command route.

Agent: Claude Code
Notes: Claude Code — brief-to-deck converter (not yet in the planner Build Log)

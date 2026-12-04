---
name: textbook-lesson
description: Build a whole-lesson deck from textbook pages or screenshots (for example "build an A-level textbook lesson", "turn these pages into a deck", a Deck7_Lesson-style lesson). Uses the shared kit and Harry's PowerPoint look, one slide per part, diagram questions as two slides.
---

Build the lesson as a deck, following the standing convention.

1. Read `docs/design/TEXTBOOK_LESSON_DECKS.md` (the one-command route, what each slide type becomes, publishing).
2. **A Lesson Brief marked `Status: ready`** (format: `docs/design/templates/TEXTBOOK_LESSON_SPEC_TEMPLATE.md`) is the input. Save it as `specs/decks/<deck-id>.brief.md` with the PNGs in `specs/decks/<deck-id>/`, then run `npm run deck -- build specs/decks/<deck-id>.brief.md --replace`. It builds the whole deck, picks every size, runs the real layout check and fixes tight slides itself. Do not write a build script unless the lesson needs something the converter cannot do; then extend `specs/decks/briefToDeck.ts` / `textbookLesson.ts` and record it in the guide.
3. Only build a ready brief. Recheck every answer. Look at a few slides (`npm run deck -- sheet <id> ...`), and tell Harry what the converter changed from the brief and why (merged picture-only slides, splits, anything that would not fit).
4. Publish with `npm run deck -- push <id>` (after `pull`), file the deck (A-Level lessons go under "A-Level > Maths"), and leave it unpublished.
5. Patch-notes file, `npm run facts`, commit and push to the session branch, and send Harry the live deck link.

Ask Harry only when something cannot be read from the brief (a missing picture, an unreadable figure).

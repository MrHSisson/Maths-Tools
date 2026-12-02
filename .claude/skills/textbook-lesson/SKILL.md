---
name: textbook-lesson
description: Build a whole-lesson deck from textbook pages or screenshots (for example "build an A-level textbook lesson", "turn these pages into a deck", a Deck7_Lesson-style lesson). Uses the shared kit and Harry's PowerPoint look, one slide per part, diagram questions as two slides.
---

Build the lesson as a deck, following the standing convention.

1. Read `docs/design/TEXTBOOK_LESSON_DECKS.md` (the look, the conventions, the steps) and `docs/design/LESSON_STYLE.md`.
2. Read `specs/decks/trig-modelling-1.build.ts` as the reference build. Import everything from `specs/decks/textbookLesson.ts`; never copy the helpers into a new script.
3. **Start from a Lesson Brief** (`docs/design/templates/TEXTBOOK_LESSON_SPEC_TEMPLATE.md`) marked `Status: ready`; only build a ready one, and tell Harry what you changed from it and why (merged picture slides, splits, layouts). Fall back to the screenshots only when there is no brief. Work from the brief or screenshots: list the slides in order, save each picture as a PNG in `specs/decks/<deck-id>/`, write `specs/decks/<deck-id>.build.ts`, recheck every answer from the textbook's own working.
4. Build, run `npm run deck -- check <id> --layout`, look at a few changed slides only, then publish with the curl route in the guide (no `x-admin-key` header), file the deck (A-Level lessons go under `seed-a-level-maths`), and leave it unpublished.
5. Finish with a patch-notes file, `npm run facts`, commit and push to the session branch, and **send Harry the live deck link and the branch preview link**.

Ask Harry only when something cannot be read from the pages (a missing picture, an unreadable figure). Where the kit cannot do a layout the lesson needs, extend `textbookLesson.ts` and record it in the guide.

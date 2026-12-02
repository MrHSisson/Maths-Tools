# Lessons from textbook pages — the standing way to build them

Harry sends screenshots of a textbook section (and, for graphs, the pictures as PNGs). Claude builds the lesson **directly as a deck**, in the look of Harry's PowerPoint lessons. (This replaces the old route of generating VBA for PowerPoint. The first one, `trig-modelling-1`, was ported from VBA and set the look.) Decided with Harry, 2026-12-02.

## What to build with

- **`specs/decks/textbookLesson.ts`** is the shared kit: `worked`, `board`, `diagramA` / `diagramB`, `pair`, the per-part builders (`workedParts`, `boardParts`, `pairParts`), `qCard` (a question card fitted to its text), `stack` (centred working, one line per click), `head` (small title and the Mandatory / Support pill), `img`, `WIDE` / `ROUND`. Import it; do not copy it into a build script.
- **`specs/decks/trig-modelling-1.build.ts`** is the reference build: copy its shape (`setPictureDir`, the slide list, the `DeckDef` export).

## The look (fixed)

Small centred title with a Mandatory / Support pill; the question in a bordered white card; working centred, one line per click, the last line bold green; Key Point cards with a blue header band; everything centred; plain white paper (no grid, no tint). All text is `fixed` size so the working stays readable: raise a box's height rather than shrinking text.

## The conventions

1. **One slide per part.** A question with parts (a), (b), (c) is one slide per part, each showing the stem and that part only, with its own working. **Exception: quickfire sets** (a retrieval starter, a "Values" list) and a question whose parts are only a line or two each (Worked Example 7.7) stay on one slide: Harry's call, case by case.
2. **A diagram question is two slides, plus one per part.** First the question and the large diagram together (so pupils can start); then the same with the diagram smaller and the working beside it, centred in its own window. A round diagram puts the question beside it.
3. **Worked examples reveal a line per click.** Board work reveals its answers a part per click.
4. **Every answer is rechecked** from the original working before the deck is built; say so in the patch note.
5. **Each question slide has a `brief`** (one or two sentences on what it tests).

## The steps

1. Read the screenshots; list the slides in order (starter, key point, worked examples, board work, goals, exercise, homework). Show Harry the list if the lesson is unusual.
2. Put the pictures in `specs/decks/<deck-id>/` (PNG) and note each one's shape (`WIDE` or `ROUND`).
3. Write `specs/decks/<deck-id>.build.ts`. Maths is `$...$` (KaTeX): use `\dfrac`, `\left(`, never runs of spaces.
4. `npm run deck -- build <script> --replace`, then `npm run deck -- check <id> --layout` (no spills, run-offs or overlaps), then look at the changed slides with `npm run deck -- sheet <id> 3,8,13` (cheap: sparingly, not every slide).
5. Publish to the shared store and file it under the right folder (A-Level > Maths, folder `seed-a-level-maths`, for the A-Level lessons). `npm run deck -- push` may 401 in a cloud session because it sends its own admin-key header over the proxy's: POST `{"deck": <deck json with updatedAt now>, "by": "Claude"}` to `/api/decks` with curl and **no** `x-admin-key` header, then POST the folder filing `{"folders":{"deckId":...,"tree":"topic","folderIds":[...]},"by":"Claude"}`.
6. Add a patch-notes file, run `npm run facts`, commit, push, and **send Harry the preview links** (live deck and branch preview).

Keep the deck unpublished until Harry says so.

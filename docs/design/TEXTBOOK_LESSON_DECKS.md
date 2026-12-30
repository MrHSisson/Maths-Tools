# Lessons from textbook pages — the standing way to build them

Harry sends screenshots of a textbook section (and, for graphs, the pictures as PNGs). Claude builds the lesson **directly as a deck**, in the look of Harry's PowerPoint lessons. (This replaces the old route of generating VBA for PowerPoint. The first one, `trig-modelling-1`, was ported from VBA and set the look.) Decided with Harry, 2026-12-02.

## The route (one command)

1. **Harry's analysis project writes a Lesson Brief** (format: `docs/design/templates/TEXTBOOK_LESSON_SPEC_TEMPLATE.md`) and supplies the pictures as PNG. Save them as `specs/decks/<deck-id>.brief.md` and `specs/decks/<deck-id>/<picture>.png` (named exactly as the brief names them).
2. **`npm run deck -- build specs/decks/<deck-id>.brief.md --replace`** turns the brief into the deck with no hand-written script: `specs/decks/briefToDeck.ts` parses it and builds every slide with the shared kit, **choosing every size itself** (the largest the estimates say fit, checked against the deck checker's own text-fit test), then runs the real layout check and **rebuilds any slide that spills or overlaps with more room** (up to three rounds). It prints what it changed ("a picture-only slide; its picture goes with the next question", a slide that cannot fit even at the smallest sizes).
3. Look at a few slides (`npm run deck -- sheet <id> 3,8,13`), tell Harry what changed from the brief and why, then publish (step 5 below).

Only a brief marked `Status: ready` builds. If a lesson needs something the converter or kit cannot do (a new slide type, a layout), extend `briefToDeck.ts` / `textbookLesson.ts` and record it here. A hand-written script (`specs/decks/trig-modelling-1.build.ts`) is the fallback for a one-off layout and shows what the converter does underneath. **Do not rebuild an existing hand-built deck from a brief** (slide ids differ, so hand edits in the editor would be lost).

## What the converter does with each slide type

| Brief slide | Becomes |
|---|---|
| Title | The title slide (subtitle, or the chapter) |
| Key Point (a statement) | A Key Point card with a blue band; a statement of rows `notation — meaning; …` becomes rows, one per click |
| Worked Example | The question card, then the working a line per click (last line green) |
| Board Work | The question (and its picture) only; Harry writes the working live. `Show working: yes` reveals answers a part per click |
| Starter / Goal / Exercise | The question card, then the answers a part per click |
| Any with a Picture | The diagram pair: whole question beside the large picture, then the working beside a smaller picture (round pictures put the question beside them) |
| Any with parts | One slide per part, unless `Keep as one slide: yes` (a quickfire set shows each part's `Answer:` line, else its working if short, else its last line) |
| Homework / Exercise with `Questions:` | The homework direction: the exercise, its questions, an optional stretch line |

Text tidy-ups it applies: `\frac` becomes `\dfrac`, `\,^\circ` gets an empty base, a question is one sentence a line, and the last two words of a question are kept together so a card never ends on a lone "d.".

## What to build with (by hand)

- **`specs/decks/textbookLesson.ts`** is the shared kit (also used by the converter): `worked`, `board`, `diagramA` / `diagramB`, `pair`, the per-part builders, `keyPoint`, `keyRows`, `homework`, `qCard`, `stack`, `head`, `img`. Import it; do not copy it into a script.
- **`specs/decks/trig-modelling-1.build.ts`** is the hand-built reference.

## The look (fixed)

Small centred title with a Mandatory / Support pill; the question in a bordered white card; working centred, one line per click, the last line bold green; Key Point cards with a blue header band; everything centred; plain white paper (no grid, no tint). All text is `fixed` size so the working stays readable: raise a box's height rather than shrinking text.

## The conventions

1. **One slide per part.** A question with parts (a), (b), (c) is one slide per part, each showing the stem and that part only, with its own working. **Exception: quickfire sets** (a retrieval starter, a "Values" list) and a question whose parts are only a line or two each (Worked Example 7.7) stay on one slide: Harry's call, case by case.
2. **A diagram question is two slides, plus one per part.** First the question and the large diagram together (so pupils can start); then the same with the diagram smaller and the working beside it, centred in its own window. A round diagram puts the question beside it.
3. **A textbook worked example is Board Work** unless the brief types it Worked Example, which reveals a line per click.
4. **Every answer is rechecked** from the original working before the deck is built; say so in the patch note.
5. **Each question slide has a `brief`** (one or two sentences on what it tests).

## Extra questions and homework (Harry, 2026-12-30)

- **Pattern:** model (the textbook worked example, as Board Work), then optional practice, then homework. Nothing is practised before it is taught.
- **Practice** changes one thing from its model, with the same method: **Values** (numbers only, sparingly), **Context** (new scenario) or **Goal** (different end goal). Type it Board Work and put the style in `Notes:`.
- **Tags:** the model is always Mandatory. Agree each practice question's Mandatory or Support with Harry. No hints on a Support question that tests whether a skill carries over.
- **Invented questions** (not printed in the textbook) must not copy or give away an exercise question. Recheck the answer, note `Invented` in `Notes:` and report each one to Harry.
- **Keep it lean:** no slides for trivial variants; a practice question gets no diagram slide of its own; a harder skill that goes straight to homework needs no practice.
- **One Homework slide** at the end, direction only: whole questions or whole lettered ranges. It covers every skill modelled, with at most one or two harder questions. No separate exercise or checkpoint slides.

## Publishing

1. `npm run deck -- check <id> --layout` must pass (the brief build already runs it).
2. **`npm run deck -- push <id>`** (after `pull <id>` for an existing deck) now works from a cloud session: the script uses the session's proxy, which adds the live site's admin key, so leave `DEVELOPING_TOOLS_API_KEY` unset there. File it with `npm run deck -- file <id> "A-Level > Maths"`. (If push is ever refused, the fallback is a curl POST of `{"deck": …, "by": "Claude"}` to `/api/decks` with no `x-admin-key` header.)
3. Add a patch-notes file, run `npm run facts`, commit and push, and send Harry the live deck link (and the branch preview if anything else visible changed).

Keep the deck unpublished until Harry says so.

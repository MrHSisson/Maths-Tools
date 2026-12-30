# Lesson brief — handoff for the project that analyses textbook pages

**Use:** paste this into the project that reads the textbook screenshots. It replaces the VBA output. The project's job is now to **analyse the chapter and write a Lesson Brief** (format at the bottom); Claude Code in the Maths Tools repo builds the deck from it (guide: `docs/design/TEXTBOOK_LESSON_DECKS.md`).

## What changes

- **No VBA, no coordinates, no font sizes, no slide geometry.** The old VBA fixed positions, sizes and click order. The deck builder now owns all layout: it fits question cards to their text, centres everything, splits a question into one slide per part, makes a diagram question into two slides (question with the large diagram, then with room for the working) and paces the working one line per click. Describe the **teaching**, not the drawing.
- **Claude Code has creative freedom on layout and slide splitting.** If something would read better split, merged, reordered within a section or given a different layout, it will say so and do it. Do not try to prevent this by over-specifying.
- The look is fixed (Harry's PowerPoint style: small centred title, Mandatory/Support pill, bordered question card, centred working, Key Point cards with a blue band, plain white). It does not need describing.

## What the brief must contain (this is what Claude Code needs)

1. **Lesson header:** title, chapter and section, A-Level or GCSE, the lesson's place in the sequence, and a one-line summary.
2. **Slides in teaching order, one entry each.** The homework slide is its own entry, never a note inside another slide. Give the homework direction only (the exercise and its questions, and any stretch); no separate "you can now answer" or checkpoint slide. Types: Starter (retrieval), Key Point, Worked Example, Board Work, Goal (what we are learning), Exercise, Homework, Plenary.
3. **For every question** (the slide's heading line carries **[Mandatory]** or **[Support]**: never omit it, and never put it anywhere else):
   - the full text, maths in `$...$` (KaTeX: `\dfrac`, `\left(`, `\right)`; no `\text{}` for words);
   - the parts labelled (a), (b), (c), each its own ask;
   - **the working as the lines a teacher would write, one per click**, each a whole mark (not a lone symbol), ending with the final answer;
   - **the answer** and which textbook working it came from.
4. **A one-sentence "what this slide tests"** for each question slide (becomes its brief in the deck).
5. **Pictures belong to the question, never to a slide of their own.** Do not write a picture-only slide that "leads into" the next one: attach the picture to the question it goes with, and the builder shows the whole question beside the large diagram first, then the working. For each picture give a filename, what it shows, and whether it is **wide** (a graph, wider than tall) or **round/square** (a circle, a wheel); it must be supplied as a **PNG** alongside the brief. State which question it belongs to and any labelled points it must show (for example the maximum at $(0, 7)$). If a picture is missing, say so: do not describe it in words as a substitute.
6. **Key Points:** the exact statement, boxed or equation, plus the sentence that goes with it.
7. **A part that asks two things** (for example "write h in terms of t, then find how long…") is fine as one part: put both asks in the part and the working in order; say if you would rather it were two parts.
8. **Anything to keep as one slide** (quickfire sets, very short two-part questions): write `Keep as one slide: yes` and give each part an `Answer:` line, the one short line shown when its answer appears (otherwise the builder guesses from the working). Otherwise multi-part questions are split one slide per part.
9. **Teaching intent worth keeping:** misconceptions to pre-empt, discussion prompts, "pupils attempt before the working is shown" moments. Short notes, no layout.

## Leave out

- Cornell notes, tags, mentions, planner or class-tracking syntax, and anything that belongs to another project: decks have none of these.
- Slide counts and slide numbers as instructions: parts become separate slides in the deck, so the count changes. Number the entries only for order.
- Layout words ("centred", "left", "large", sizes, colours).

## What Claude Code will do with it

- Recheck every answer from the working before building (and report any error found in the brief).
- Choose sizes, splits and layouts, and tell Harry what it changed from the brief and why.
- Build, run the layout check, publish unpublished to the shared store, file it under the right folder and send the links.

## Where the brief goes

Save it as `<deck-id>.brief.md` with the pictures in a folder `<deck-id>/` (PNG, named exactly as the brief names them). The builder reads the real picture sizes, so you only need to say what each shows. A single question with no parts needs only `Working:` under the question.

## Brief format (fill in)

```
Status: ready
Deck id: <kebab-case, e.g. trig-modelling-1>
Title: <title>        Chapter/Section: <...>        Level: A-Level | GCSE
Summary: <one sentence>

## Slide 1 — <type>: <title>   [Mandatory | Support]
Tests: <one sentence>
Question: <stem with $maths$>
(a) <ask>
  Working:
  - <line 1>
  - <line 2>
  - <final answer line>
  Answer: <only for a part kept on one slide: the short line shown>
(b) <ask>
  Working: ...
Picture: <filename.png> — wide | round — <what it shows; labelled points>   (attached to this question; no separate picture slide)
Keep as one slide: yes | no
Show working: yes | no   (Board Work only; default no)
Notes: <teaching intent, misconceptions, discussion prompts>

## Slide 2 — Key Point: <title>      (no Mandatory/Support tag: only question slides have one)
Statement: <equation or rule>
Sentence: <the line that goes with it>
...
```

Mark `Status: draft` while anything is unsure, with the doubts listed at the top; Claude Code only builds a `ready` brief.

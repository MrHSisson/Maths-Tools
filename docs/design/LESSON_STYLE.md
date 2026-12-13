# How Harry's decks are built

A living page, one screen long. Read it before planning or building a deck; change a line here whenever feedback changes a rule, so the next deck starts right. The December 2026 review covered 33 shared decks and 864 slides. The original Estimation review informs the skill lesson below. Other approaches have their own precedents.

## Start from the teaching direction

Harry supplies the route in ordinary language. The agent handles the search, plan, design, maths, checks and filing. Keep any specified order, examples, terminology, constraints and stopping point. If the class or calculator policy is unknown, use a conservative assumption and record it once. Ask only when the answer would materially change the teaching.

1. Run `npm run deck -- style "topic method representation" --live`. If offline, omit `--live` and identify the examples as backups. The shared index and at most three lesson reads are enough. Use `--like <id>` when Harry names a model. Read the matching plan and the relevant build script or brief. Inspect the actual slides around the suggested numbers. Live edits can move them.
2. Choose one precedent for the **teaching move** and, if useful, another for the **resource format**. Write a single line in the existing lesson spec naming the deck, slide range, what transfers and what changes. Use the optional agent comments in the [plan template](templates/LESSON_PLAN_TEMPLATE.md) so build and verify remember the reference and order. Command flags override the saved choices. Search results are suggestions. An unreviewed draft, a frequent layout or a previous class's pitch cannot overrule Harry.
3. For each stage record the one new decision, what stays constant, what the pupil now does unaided and where the answer is checked. Reuse the established slide pieces and method. Give every handout group one teaching purpose. Match the slide cue to the printed range. Use new values for independent practice.
4. Recheck a draft with `npm run deck -- style "topic method" --draft /tmp/lesson.json --route "first title > second title" --sheet /tmp/handout.json`. Omit unused options. The route is the agent's ordered list of slide title fragments or IDs derived from Harry's brief. A separate sheet takes precedence for the range check. The report flags disordered or missing anchors, numbered worksheet cues without matching groups, repeated worksheet prompts and unusually wordy slides. These are review prompts. Read the actual mathematics and confirm the method, point of challenge and answers.
5. Use the existing look card, build, verify and rendered review. For separate handouts use the [worksheet proof routine](../worksheet-studio.md). Review pupil and answer copies side by side. Keep the plan short and report exceptions once.

## Which lesson to learn from

| Teaching need | Inspect | Transfer |
|---|---|---|
| Explain a written method | Column Multiplication 3–7 | Bridge from partitioning. Revisit the same calculation with fewer steps so the method is the only change. |
| Choose between cases | Sharing in a Ratio 4–9, 10–15, 16–22 | Diagnose the given quantity, label the model, practise each case, then mix them. |
| Change one feature at a time | Collecting Like Terms practice 3–8 and 9–18 | Secure one type of term, pass through zero, then introduce signed groups. Stop at the matching exercise range. |
| Remove scaffolding | Composite Shapes 5–10 and the picture sheet | Mark the split in early examples, then let pupils choose it. Keep geometry fixed in the answer overlay. |
| Move from pictures to symbols | Expanding Single Brackets 1, slides 3–14 | Establish the story, change the operation, then take away the picture. |
| Follow a textbook | Modelling with Trigonometry 3–10 | Retain the stem, reveal the method in steps and follow with purposeful board work. Use the textbook kit. |

When Harry revises a resource, compare his edit with the previous example. Record a reusable preference here only if it generalises. Keep one-off choices in the lesson spec. Update the corresponding example in `scripts/deckStyle.mjs` if the teaching move changes. New live decks are searchable immediately. The agent still interprets the evidence.

## Shape for a skill lesson

- **One deck per topic**, worked through in order and picked up mid-slide. It is built for about two lessons, with no fixed timings.
- **Section dividers are the pick-up points.** The slide after the divider where a lesson is likely to restart is a recap of four quick questions.
- **Typical order when the method calls for it:** worked board → deliberate practice → general practice → book activity → Depth. Starters and exit tickets only where they earn their place.
- **Easiest first:** whole numbers, then fractions, then decimals (or whatever the pupils' route needs).

## Questions

- **Deliberate practice** is one authored set of 6 or 7 questions (never fewer than 5), climbing gently. Use the generator for general practice when it follows the same method and serves the brief. Only eight of the 33 reviewed lessons used a live generator.
- **Edge cases are few and sit at the end of a set**, one of each kind, never several in a row: too many cost morale. The generator already avoids the awkward ones.
- Calculators are available, so numbers are not limited to mental arithmetic beyond what the method needs. Estimation boards end with a **Calculator** column beside the estimate.
- Answers should spread across the tool's range, not pile on 5, 10 and 2. Check the generator's answers before relying on it.
- Authored working matches the generator's method and labels.
- **Independent book work uses fresh questions**, rather than repeating worked examples or whiteboard practice. For common multiples, reversing the numbers does not make a new question.

## Words and definitions

- The definition students write down comes early, in the first section: a vocabulary slide, then a key definition in formal wording.

## Depth

- New Depth cards are authored for the tool when it has none that fit. They use numbers the deck's own questions don't, and sit at the end of a section.

## Slides

- **Ratio tables and bar models start Structure only too**, and are built up by click (staged) where the lesson models them.
- **When modelling multiples**, show the repeated addition with arrows between consecutive terms and the +n beneath each arrow.
- **Boards (tables) are always Structure only**, never Blank or Filled in: the given column shows and the class fills the rest. It is the default for a new board.
- Board and slide titles fit on one line (about 38 characters at the board title size); no fraction in a large title; prompts one line.
- No More menu, no teacher-guidance button, no Print on book activities. The question is centred.
- **Book work and worksheet slides have no title** (decided 2026-11-01): the questions fill the slide so they project as large as possible. Only an instruction the pupils need ("Copy into books and simplify") goes above them, in one line. `S.bookWork` builds one. Nine long questions fit as 3 × 3.
- **Book activities default to 12 questions in 3 columns (4 rows).** An explicit request for another count takes precedence, such as nine questions in 3 × 3. Decks built before 2026-10-29 may still have 8 in 2.
- A slide brief only where Claude chose the content; one or two sentences.
- **Starters**, when needed, use the Starter layout (2 × 2 numbered boxes); a timer can be saved on the slide (Slide settings → Timer) or called in the player.
- **Questions Claude authors follow the routine** in `docs/design/DECK_BUILD_CHECKLIST.md` (plan the ladder and traps with Harry first, recompute every answer, show him a table); authored questions have no levels.
- **A deck Harry edits can still be changed by Claude**: saves are merged by slide and element (his version wins a clash); pull before changing anything.
- Run `npm run deck -- check <deck id> --layout` before handing a deck over.

## Looking right on a projector (decided with Harry, 2026-11-14)

These are built into `src/decks/pieces.ts` (`LOOK`, `S.whiteboard`, `S.plainBook`, `S.exitRows`, `S.pairModel`, `quiet`, `hintLine`, `mathsStack`, `mathsGrid`): use the pieces, do not hand-place and hand-size a slide that one of them draws.

- **Hints are quiet.** Small and grey, never as big as the question: a tiny grey line under a number in book work (`Hint: 3 pairs`), the count in small grey brackets after a number on a whiteboard (`60 (6 pairs)`).
- **Two numbers, one line.** A question about two numbers keeps them on one line (in the sentence, as the headings of a table, or in one expression with their counts). Each factor pair, or step, has its own line, lined up; never two pairs of one number side by side.
- **Textbook lessons:** see `docs/design/TEXTBOOK_LESSON_DECKS.md` for the kit and the full conventions.
- **One slide per part.** A question with parts (a), (b), (c) is one slide per part, each showing the stem and that part only, with its own working; a diagram question also opens with a slide of the whole question and the large diagram. Quickfire sets stay on one slide.
- **Whiteboards are full-width and centred**, with the question kept short (under 170 characters, which is what the player centres), at size 56 (60 with a table), inset 48. Help climbs: partly completed, then a count, then nothing; the last whiteboard in a section has no help and a friendly number.
- **Whiteboard numbers are bigger than book numbers**, so a factor or answer is not seen at a glance and pupils have to use the method.
- **For factor and multiple practice, book work is plain big numbers** (size 100, centred) with the instruction once at the top: nine questions, 3 × 3, six with a hint and the last three with none, beginning to stretch. The exit ticket is one question to a row.
- **Titles sit in the same place** on the same kind of slide (`titleEls`); the deck check warns when one does not.
- **No drawn imitation of a calculator or other device.** Say what to type and what it shows, in plain text, one step per click; draw a device only if it can be a real, working piece.
- **Fresh numbers.** The numbers of a worked example or discussion are not asked about in any question, no number is asked about twice inside a section, the exit ticket uses numbers used nowhere else and no pair repeats (`assertFreshNumbers`; `build` fails on a repeat).
- **Pitch and plain words.** Check the class profile in the plan before choosing numbers. Prefer plain words to jargon and acronyms, and keep each slide self-contained: a slide does not rely on something shown three slides earlier.

## Workflow

- Harry sends a lesson plan (`docs/design/templates/LESSON_PLAN_TEMPLATE.md`) or just a request. The agent replies with a plan as tables in `specs/decks/<id>.md` for review.
- **The look card comes next, before the whole deck is built:** `npm run deck -- looks <script>` writes contact sheets of one slide of each kind in every state (each question, the working open, the answers shown). Harry says yes, or what to change, on those pictures; then the rest is built with `npm run deck -- build` (see `docs/reference/decks.md`).
- **After building, look.** `npm run deck -- review <id>` writes a contact sheet of every slide with all its clicks revealed; the checks cannot tell whether a deck looks right, so look at every sheet before showing it.
- **When feedback reverses an earlier decision, show a before and after** (a look-card picture) and confirm it, instead of rebuilding on a reading of the words.
- **A deck does not rely on code that is not on main.** The live site runs main, so a deck that needs a changed player or shared component looks different there until it is merged. Merge first, or send Harry the branch preview link with the deck (`push`, `verify` and `review` warn when the branch changes such code).
- Harry edits wording in the player. Claude pulls the shared copy before changing anything (`npm run deck -- pull <id>`).
- One plan file per deck, no per-slide essays.

## Visual continuity

Use the existing layouts and LOOK defaults. Compare a model, a pupil turn, the final reveal and the move to paper against the chosen examples. Keep shared objects in place between clicks, match the notation on screen and paper and remove any wording that only explains the slide to the teacher.

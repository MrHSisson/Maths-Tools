# Building a deck: what has gone wrong, and the guard for each

Read before building or changing a deck (after `docs/reference/decks.md`). Every row is something that cost a round of feedback; the right-hand column is the thing that now catches it, or the rule that stops it. **If a guard says "rule", nothing catches it automatically: check it by hand before showing Harry.**

## The process (every deck)

Before the look card, follow [the teaching direction routine](LESSON_STYLE.md). Use the agent-selected example to check the first model, practice handover and printed work.

0. **The look card, before anything is built:** write the build script's first slide of each kind (or the whole script), then `npm run deck -- looks <script>`. It builds to a temp file (the repo is untouched) and writes contact sheets of one slide of each kind in every state. Harry says yes, or what to change, on those pictures. Most rework in this project came from describing a layout in words and building the whole deck on a reading of them.
1. **Preflight each tool the lesson uses:** `npm run deck -- preflight <tool-id>`. It says whether the tool draws on every tab and level, whether a mixed set is really mixed, whether it has a Depth bank and whether it has a fixed-question builder. Whatever is missing is built **as part of this deck** (the next sections say how), never skipped and never left for review to find. A tool with no Depth bank gets none in the deck unless Harry asks for a bank.
2. **Plan** the lesson around Harry’s route and the selected precedent, with a "what already exists" table against the tool.
3. **Build** the script, using only `Q.*` builders for authored questions and `S.*` for slides. If a picture the lesson needs is not a slide piece yet, note it for the deck's side-task list (below) and use a plain-words version for now.
4. **Verify, then look:** `npm run deck -- verify <id>` (content, layout at rest, with the working open and with the answers shown, printed worksheets, the deck's Depth cards), then `npm run deck -- review <id>` and read every sheet. The checks cannot tell you whether it looks right. Fix everything before Harry sees the deck.
4a. **The live copy is the master; the repo holds a backup of it (the app does not bundle it).** `npm run deck -- check <id> --live` checks what Harry sees without touching the repo, `backup` writes live copies into `src/decks/data` for git to keep (commit them), and `publish` publishes the live copy then backs it up. The shared version history (File → Version history) is the rollback for a bad edit.
4b. **A deck that needs new code cannot be pushed until that code is on `main`.** The shared server checks every question with `main`'s validators, so a new shape or field is refused (`A question activity contains invalid question content`). Merge the code first, then push the deck; a branch preview is behind the Vercel login, so pushing there needs the bypass secret planned in `docs/TASKS.md`.
4b. **Harry and Claude can edit the same deck** (decided 2026-11-01, built the same day). A pull records the version a change starts from (`.deck-base/<id>.json`); a push sends it, and the server merges the push into the stored deck by slide and element (`api/_deckMerge.ts`). Changes to different things from both sides are both kept; if both changed the very same field, **Harry's version wins** and the push lists the clashes. Pull first, change the JSON by slide or element id, push, and read what the push says it merged. The push refuses to run against a deployment that does not merge yet (`x-deck-merge`), so it cannot overwrite a whole deck by mistake. **Slide order is Harry's:** a merged push never reorders slides (and the CLI writes the merged deck back over your file); to move slides, pull, delete `.deck-base/<id>.json` and push with `--replace-whole`, then read the shared copy back. Until the branch with the merge is deployed, deliver changes as a list, or as slides Harry imports (**File → Import slides**).
5. **Rebuilding later is safe:** `build --replace` keeps whatever Harry changed in the editor (see `docs/reference/decks-text-and-print.md`); `diff <id>` shows what that was.
6. **Show it, then push** (`npm run deck -- push <id>`; pull first if Harry may have edited).

### One possible skill lesson skeleton

Title · Learning objective · Starter (retrieval grid, optional) · for each idea: Divider → teach with a picture (ratio table, bar model, board) → discussion (a claim to test) → fixed set (5 or more, the tool's own working) → live generator · **then ONE take-home piece per idea or stage: a pinned worksheet (A4, 12, with answers) OR book work (3 × 4), not both** · Depth card at the end of each section (numbers the deck does not use elsewhere) · Summary. Sections are pick-up points, not timed.

### Side tasks that deck work uncovers (not built until a deck needs them)

More pictures as slide pieces (place value table, number line, area model, counters, algebra tiles, prime factor tiles); Depth banks for tools without one; builders for tools without one. Keep this list in `docs/playbooks/decks.md`.

## Authoring a question set — the routine (with or without a generator)

An authored set is held to the same bar as a generator's. No tool checks the maths of a hand-written question, so **the routine is the safeguard**: it is done in the session, by Claude and Harry, every time a deck contains an authored set. Nothing here needs building first. It is judgement plus a few steps.

**Authored questions have no levels.** The slide shows no "Level n" and the editor has no Level control. Difficulty is carried only by the ladder: the order of the questions and the rung each one sits on, written in the plan. (The saved question still stores a `level` value, an unused internal default, because the saved format requires it.)

**Who decides what.** Harry decides what each rung means for this class, which traps matter and what "stretch" is. Claude proposes the ladder and the traps *before writing any question*, then recomputes every answer. Neither signs off alone.

**1. Agree the plan first (a short checkpoint, before any numbers).** Claude writes it as one small table and Harry corrects it:
- **The ladder:** the steps of difficulty in plain words, one line each (for example: whole-number result · needs a common factor · non-integer answer). Each question sits on one rung, and consecutive questions change **one** thing.
- **The traps:** the misconceptions for this skill, named in the shared vocabulary (`src/shared/misconceptions.ts`; add one if it is missing). Each trap gets at least one question built so the wrong method gives a **different, tempting** answer.
- **The scale:** how big the numbers get, whole or decimal, which contexts, and what the last rung asks that the first does not.
- **The conventions:** labels, notation, answer form (simplest form, units) and how many marks a working line carries. With a generator, run it at the level and copy its conventions (not its numbers). Without one, write the conventions down here so the whole set agrees, and so a later generator can match them.

**2. Write each question.**
- Vary on purpose: names, contexts, the order of the parts, which part is unknown. Not just the numbers.
- Every question has a job in the ladder or the traps. No filler.
- Working is one mark per line and reads like a teacher's board work (R8). It uses the conventions from step 1.

**3. Verify by recomputation, not by rereading.** In the session, not shipped:
- Re-derive every answer from scratch, by a different route (reverse it, substitute back, or a quick script for numeric sets). Do not copy the answer you wrote.
- Make each wrong option by *running* the wrong method, then confirm it differs from the right answer and matches what the slide shows. Check no wrong method lands on the right answer by coincidence (for example $2 \times 2$ and $2 + 2$).
- Check that no answer repeats, or just echoes a given number, unless that is the point.
- Read it as a student: is the wording ambiguous, are units missing, is the reading load higher than the maths?

**4. Show Harry the table, not the questions.** One row per question: rung · answer · trap targeted · wrong-method result. If the ladder and traps are right, the questions are checkable at a glance. Harry's corrections change the plan first, then the questions.

**5. Differentiated sets.** Write the ladder once, then cut it: support takes the early rungs and more scaffolding, core the middle, stretch the later rungs and **new ideas**, not bigger numbers. Number them the same way across the book and worksheet versions so they line up.

**6. Close out.** The slide brief says what the set tests (one or two sentences). Run `npm run deck -- check <id> --layout`. Say in the patch note that the set was recomputed and the ladder and traps agreed. Any step skipped is written there as skipped.

## Before building

| Pitfall | Guard |
|---|---|
| A push is refused with "a question activity contains invalid question content" (an upper-case or otherwise bad question id such as `WL1`) | Question ids are lowercase letters, digits and hyphens, at most 80; the deck check now fails the build with the id named (`isCuratedQuestion`, the server's own test) |
| The tool cannot do what the lesson needs (a level missing, two kinds that cannot be mixed in a set, wording that hides the idea) | Write the plan, then a "what already exists" table against the tool (see `specs/decks/manipulating-ratios.md`). Change the tool first, as its own step, with its own tests. |
| The tool's levels do not match the lesson's stages | Agree with Harry which level is which stage before building; re-level the tool if that is simpler than working around it. |
| A mixed option set is secretly one-sided (rejection sampling favoured the easy kind: Level 3 was nearly all "of the total") | Any generator with a pool of kinds needs a test that counts the kinds over many questions (`ratioFractionOf.test.ts`). Choose the kind once, then retry the numbers within it. |
| Fixed questions that do not look like the tool's (hand-typed working, different wording) | Every authored set comes from a `Q.*` builder that calls the tool's own code. If there is none, extract the generator's inner function so the builder can call it (`ratioFromFraction.ts` is the pattern). `Q.open` is the last resort. |

## While building

| Pitfall | Guard |
|---|---|
| Text too big or too small for its box | Automatic: text boxes and grids fit themselves; do not set sizes by hand in a build script. Boxes of the same role on a slide share one size. |
| A discussion slide that asks nothing, or repeats the slide before | Checked: the prompt must contain a question; two slides in a row may not ask the same text. A discussion needs a claim to test, two views, or a mistake to find, not an instruction. |
| Three Depth slides back to back | Checked (deck check): never more than two Depth slides in a row. Break a run with practice, a discussion or a book activity. |
| Depth cards reusing the deck's numbers | Checked (deck check). Pick the Depth numbers early; a book-work set that uses the same numbers will clash later. |
| Book work cramped or off-standard | **Standard grid is 3 × 4** (12 questions); a hand-written 4 × 4 (16) is fine when Harry asks for it (Estimation decimals). 2 × 6 is for printed worksheets only. Instructions that are the same for every question go once in the subtitle. A set that mixes two forms must not repeat a pair (8 : 20 as 1 : n and 20 : 8 as n : 1). Mixed forms in a random order, equal numbers of each. |
| Answers shown under the question | Grids replace the question with its answer, and a double-tap flips one box. |
| Printed worksheets spilling | `npm run smoke:deck-print -- <id>` counts the real pages of every pinned sheet (questions and answers); it must be 1. A4 holds 12 questions in 3 × 4 at 21px with short wording (22 fits, 23 spills); the answer sheet has the same boxes. Since 2026-11-02 the script writes the sheet into an iframe whose opener is the page (the print window needs `window.opener.__mtWorksheetLayout`); a stubbed `window.open` draws a blank sheet that always "fits". A hand-written sheet is `frozen` (pattern: `specs/decks/_check/ratio-w3-build.py`). |
| Buttons of different sizes on different slides | One look for every slide button: `slideButton` in `src/decks/slideButton.ts` (26 units, 48 tall); the Depth slide takes the same size. Never style a new slide button by hand. |
| A worked example's numbers asked again in the practice (the same 24, 12 and 18 in the models and the questions) | `npm run deck -- build` fails on it (`--allow-repeats` overrides), and the deck check warns for an older deck. In a build script call `assertFreshNumbers` (`src/decks/deckRules.ts`): no worked number is asked about, none twice inside a section, the exit ticket uses numbers asked nowhere else, no pair repeats. The worked example is `specs/decks/factors-hcf-systematic-listing.build.ts`. |
| Hint or helper text as loud as the question | `quiet` and `hintLine` (`src/decks/pieces.ts`): tiny and grey. Rule: a hint is subtle by design. |
| Two numbers, or a factor pair, split over lines; two pairs to a line | Rule, built into `mathsGrid` and `mathsStack` (one pair to a line, the two numbers as headings on one line). The layout check warns when a short word or number is left alone on the last line of a text. |
| Text that fits at rest but overflows once the working opens, on a later question, or with the answers shown | Checked: the layout check measures every question, the working-open view and the answers-shown view. |
| The same kind of slide with its title in a different place or size | Warned by the deck check; `titleEls` puts it in the standard place. |
| A whiteboard question too long to be centred (the player centres an open question under 170 characters) | `assertCentred` in the build script. |
| Sizes and colours tuned by hand, slide by slide | The `LOOK` tokens and `S.whiteboard`, `S.plainBook`, `S.exitRows`, `S.pairModel`. Use them instead of hand-placed elements. |
| A deck that relies on code that is not on main (the live site runs main) | Warned at `push`, `verify` and `review`. Rule: merge first, or send the branch preview link with the deck. |
| A drawn imitation of a calculator or other device | Rule: plain text, one step per click; draw a device only if it can be a real, working piece. |
| Rebuilding on a reading of Harry's words when feedback reverses an earlier decision | Rule: show a before and after look-card picture and confirm. |
| Names in words where the real thing is shorter ("pound coins") | Write money as £1, 50p, £10. Prefer symbols a pupil would write. |
| Questions in the order of the sentence every time | Vary the order asked (red to blue, then blue to red); three-part ratios asked out of order. |

## Before showing it

1. `npm run deck -- verify <id>` runs the content check, the layout check, the one-page print check (if it has pinned worksheets) and the Depth-card audit (if it has Depth cards). The single pieces are `check <id> --layout`, `npm run smoke:deck-print -- <id>` and `npm run smoke:depth-slides`.
2. Look at one picture per kind of slide, not every slide: a contact sheet of the new kinds.
3. `npm run lint`, `npm test`, then `npm run deck -- push <id>` (pull first if Harry may have edited).

## Tooling traps (for the session itself)

- The app does not bundle decks (since 2026-11-11), so a page can only draw a deck the shared service sends it. `check --layout`, `verify`, `sheet` and `review` therefore serve the deck file (the repo copy, or `DECK_FILE`) to the page (`scripts/deckPage.mjs`); a script of your own that opens `/decks/<id>` needs the same.
- The layout check's "runs off the slide" can come from the hidden working panel that rests just outside a full-width question area; `S.whiteboard` insets the area by 48 for that reason.

- `npm install` first. Start the dev server with `nohup npx vite --port 5191 --strictPort --host 127.0.0.1 &`; it dies between commands, so check before each browser script.
- Decks and the editor need `localStorage["mt-dev-mode"]="1"` in a script.
- Never `pkill -f` a pattern that appears in your own command: it kills the shell.
- The shared copy of a deck is master: `npm run deck -- pull <id>` before editing, `push` after. Build scripts live outside the repo and rebuild with `--replace`.
- The print window loads KaTeX from a CDN, which a sandbox cannot reach: the print smoke reads it from `node_modules`.
- A test that fails after a rename is usually `localExports` (an export nothing imports) or `claudeDocs` (a never/always/must sentence needs `<!-- ref -->`).

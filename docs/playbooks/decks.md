# Decks
- **Stage:** developing
- **Updated:** 2026-12-05

## Intention
A deck is a whole lesson on one page, like a stripped-down PowerPoint built from the site's own pieces. Harry edits the decks Claude builds, adds his own, and keeps them tidy in folders.

## Decisions and rules
- Decks are data. The shared copy is the master and the repo copy is a backup.
- Harry's version wins when he and Claude edit the same deck.
- Filing a deck in a folder never changes the deck. A deck can sit in several folders.
- A phone only previews a deck. Editing is for tablet and laptop.
- Each practice slide has at least five fixed questions, and the working matches the tool's method.
- Never put three Depth slides in a row.

## Routines
**Building a deck from a lesson plan**
1. Read the lesson plan, or the textbook pages Harry sent.
2. Build it with the deck commands, then run the checks.
3. Look at the key slides, then tell Harry where to see it.

## Tasks
- Teach the Year 9 Estimation deck, note what to change, then publish it.
- Match the slides' look to Harry's PowerPoints (needs one or two examples from him).
- Editor: group and ungroup, rotate, and a proper check on a tablet.
- More slide pieces when a deck needs them: place value table, counters, algebra tiles.
- Decide which slide surfaces survive (decks and Depth stay; Teach tab and lesson decks retire).
- Deck folders: drop the old category tables once By topic has been used for a while.

## Where to read more
- `docs/reference/decks.md` and its three topic files
- `docs/design/LESSONS.md`, `docs/design/TEXTBOOK_LESSON_DECKS.md`, `docs/design/DECK_BUILD_CHECKLIST.md`
- `specs/decks/`

## For agents
- Deck pages live at `/decks/<id>`; the list is the folder explorer at `/deck-gallery` (By class, By topic, list view, search). Engine: `api/_folders.ts`, tables `maths.deck_folders` and `maths.deck_folder_items`.
- Folder rules live in `applyFolderOp` and are tested. Deleting a folder moves its decks and subfolders up a level; no deck is deleted. Drop on Not filed clears placements in that tree.
- Build and check with `npm run deck -- build|check|verify|preflight`. Rules in `deckRules.ts`, checks in `deckChecks.ts`, pieces in `src/decks/pieces.ts`.
- Rules R42 to R44 in CLAUDE.md apply. Never put a plan task here that belongs on one tool's card.
- Possible later: a New deck made inside the open folder files itself there; reorder decks inside a folder; filter by band; search inside slide text.
- Remaining old Next steps (not yet tasks): question builders for more tools; remove legacy bank code (`practice`, `grid.bank`, `estimationBank`, `materializeDeck`); teacher notes per slide and an outline view; a visible timer; match-up and sort; draw ratio-table working in generator slides.

**From `decks.md`**

**Intention (older notes)**
Whole lessons on their own page (`/decks/<id>`, also reached from a tool's burger menu): a stripped-down PowerPoint built around the site's own pieces (boards, practice questions, question grids, Depth cards, live generators). Harry refines the decks Claude builds, adds slides to them and builds his own. This pathway also absorbs the old **Slides** question (which of four slide surfaces survive) and **Lessons and Teach decks**: the plan is to fold the Teach tab and lesson decks into decks, then retire them.

**Progress (older notes)**

- **Combining ratios** (2026-11-28, branch `claude/dazzling-darwin-m310w7`, not merged): a Year 9 lesson on combining ratios that share a part. Built the ratio table's arrows that skip rows (shared table and deck piece), a Combining Ratios tab in Ratio Manipulation, its Depth bank and `Q.ratioCombine`, then the deck (26 slides, three fixed sets, two book works, four Depth cards). Not on the shared service until the table change is merged and Harry has seen the look. Plans: `specs/decks/combining-ratios.md`, `specs/ratio-manipulation-combining.md`.
- Composite shapes (2026-11-24): Year 7 end-of-topic lesson, 20 slides, fully authored (eight whiteboard questions and three models, an eight-question picture worksheet, exit ticket; trapezia worked with the formula, houses give the total height). Pictures are authored SVG images, no site code; plan in `specs/decks/composite-shapes.md`.
- Sharing in a ratio (2026-11-15, rebuilt after Harry's first look): 30-slide recap lesson for the middle band, built round the mistakes. Every section runs a Depth card (who is right?), a worked bar model that fills in click by click, five authored whiteboard questions, the tool's live generator at Level 2, then an independent set (a 3 × 3 board grid, then printed sheets of nine, nine and fifteen in the cells layout). All 62 questions authored in difficulty ladders (a : b from the start, no hints) and recomputed by test. Ratio Sharing gained three-part ratios, unsimplified ratios, quantity contexts, a check step and its first Depth bank (15 items). The bar-model slide piece now stages values and shares as separate clicks and a row's total can be `given`; generator slides always centre their question. A working copy in the shared deck store, not published. Plan: `specs/decks/ratio-sharing.md`.
- Lesson pitch (2026-11-14): a deck can be labelled Upper, Middle or Lower band (editor's About the deck); shown only in the card's (i); kept in the published listing.
- Deck strands and topics Harry controls (2026-11-14; replaced on 2026-11-24 by deck folders, see `docs/playbooks/decks.md`): replaces the five fixed strands. A two-level tree (strand, then topic) and the filing of each deck live in their own tables (so filing never touches a deck); Manage categories on the Decks page, drag a card onto a heading (or Filed under in its (i) for touch), the same menu in the editor's About the deck, the dashboard filtered by it; the public sees only strands and topics with published decks. Seeded as five maths strands, A-Level (Maths, Further Maths) and Starters. `deck categories` / `deck file` for Claude. Before this the page showed Number as the only strand with decks and put the rest under Other decks.
- Deck quality system (2026-11-14, after an audit of the repeated deck problems: repeated numbers, layout and sizing, pitch and length, answer give-aways, checks that pass without anyone looking, rework from ambiguous feedback): the look card (`deck looks`) and a visual review (`deck review`, `sheet` revealing clicks); shared pieces and `LOOK` tokens (`src/decks/pieces.ts`); build rules (`deckRules.ts`) with `build` failing on a repeated number; layout checks that measure every question, the working-open and answers-shown views and warn on an orphaned number; a title-consistency warning; an unmerged-code warning; `verify`, `sheet` and `check --layout` fixed for decks that exist only as a file; the plan template, lesson style, checklist and reference updated. Worked example: `specs/decks/factors-hcf-systematic-listing.build.ts`.
- Factors, common factors and HCF (2026-11-13, reformatted 2026-11-14 after Harry's first look: 17 slides, no drawn calculator, full-width centred whiteboards, factor-pairs tables for two numbers, plain large book sets): Set 6 lesson after the multiples deck, one lesson. List factors, common factors, HCF; Casio fx-85GT CW key-press slides teach the calculator method (whole number means factor, stop when the answer is smaller than the divisor); bigger whiteboard numbers with partly completed working, then a count, then a hint, then none; six-question book sets. All 36 questions authored and recomputed in the build script. Built and in the repo, awaiting Harry's visual check. Plan: `specs/decks/factors-hcf-systematic-listing.md`.
- Multiples and common multiples (2026-11-11): 13-slide Set 6 lesson, 45 minutes after Harry's separate TT starter. All 35 questions are authored by hand: listing first, two-list common multiples, then LCM by systematic listing and circling both matches. Repitched after Harry’s review: first five multiples of two-digit numbers (15, 18, 21, 30 etc.) and selected two-digit LCM pairs (12/16, 15/20, 21/14 etc.). Includes fading scaffolds, optional times-table-grid support, nine fresh first-five-multiples book questions before common multiples (3 × 3), then twelve fresh LCM-only book questions and a common-multiple/LCM exit. The addition model uses arrows between terms with +15 underneath. See `specs/decks/multiples-systematic-listing.md`. Alignment refined after review: native definition slides without added footer sentences, aligned list labels/columns/circles and guided answer rows. Saved to the shared Neon-backed deck service and read back with all 13 slides matching; the repo JSON is the backup.
- Year 7 rectilinear area completely rebuilt (2026-11-10): 12 fresh slides (10 core plus two optional generators), visible headers, no discussion slides. Four partitions on one sequence, then unpartitioned T–L–T–L area, internal-length teaching/practice, L/U then M/N then O cut-outs. Worksheet has three sections of four with the first question scaffolded; page 1 finds areas of T/L shapes, page 2 has two crosses and two staircases requiring internal lengths, and independent cut-outs are U/M/O/N, with N last and no L. Native shared deck is the master; former versions and PowerPoint are superseded. See `specs/decks/year7-rectilinear-area.md`.
- Rectilinear diagrams: every independent boundary label retained, only aligned spans implied; arrows follow their own actual edge at a fixed 10px screen gap. No overall dimension frame, floating pills or equality tabs. Authored shapes include opposing-notch N and four-step staircases; solutions derive required internal/enclosing dimensions before areas.
- Developing-tools gated. Player (keys, jump list, full screen, ink), slide editor (type on the slide, equation editor, smart guides, align, layers, undo, copy and paste, export and import), slide library, saving shared between devices (Neon Postgres since 2026-11-11; was private Blob), boards with fill modes.
- Skill practice slides open on their own fixed questions (five or more per slide, with working matching the generator), optional misconception notes, and an optional one-note **slide brief** per slide (Lesson thread lists them all). Three shared question layouts (full-width, workspace right, workspace left). Depth cards are standalone full-slide faces.
- 2026-11-10: **a phone only previews.** No deck editor, Edit, slide library or Send to a deck on a phone; opening a deck is a start card, then a full-screen show that goes landscape (or turns on its side on an upright iPhone) and swipes right to left forward, left to right back. See `docs/reference/decks.md`.
- Generator slides with central configuration, book activities, Send to a deck, optional camera in the Whiteboard layout.
- First deck: Estimation, a rough first version that the Year 9 deck below replaced.
- Decided with Harry (2026-10-27): decks have their own place; hand-picked questions and Depth are built together as intentional designs; decks Claude builds are ordinary decks in the same format.
- Editor header and toolbar redesigned (2026-10-28): a menu bar (File, Edit, Insert, Slide, View), New slide, grouped Insert / Shapes / Questions, quick controls for the selection, a back arrow, a keyboard shortcuts window; panels start shut on a phone.
- Decks are data (2026-10-29): JSON in `src/decks/data/`, the shared copy is master, `npm run deck` pulls, pushes, builds and checks. A lesson-plan template, a slide features list and a house-style page (`docs/design/LESSON_STYLE.md`) shape each build.
- The Year 9 Estimation deck (44 slides, built from `specs/decks/estimation-y9.md`) replaced the first one, with seven new Estimation Depth cards; Estimation division now spreads its answers across the 2 to 12 tables; the Rounding tool runs in generator slides. Not yet taught: refine it after a real lesson.
- Deck builder and checks (2026-10-29): `src/decks/builder.ts` (slide kinds, question builders that write the tool's working and check it) and `deckChecks.ts` (maths, answers, set sizes, Depth numbers, generators, text fit); `npm run deck -- build|check [--layout]`. Question builders now cover Estimation, Rounding, Ratio Manipulation and Rectilinear Shapes.
- Quieter question slides (2026-10-29): no Solution options, More menu, teacher-guidance button or Print on book activities; Show all sits between the step arrows; authored sets are labelled Deliberate practice, generators General practice.
- Published decks (2026-10-29): a frozen read-only copy anyone can play (first-slide cards with an (i) on the landing page's **Decks** tab), and the editor, deck list and slide library behind the admin password. Publishing works once this is merged and deployed; nothing is published yet.
- Ratio table and bar model slide pieces (2026-10-30): both in the Insert menu and Add slide, with Filled in / Structure only / Blank and click-by-click building; the bar model is a shared picture (`src/shared/barModel.ts`) the ratio tools can reuse.
- Manipulating ratios deck (2026-10-31): 42 slides on the Ratio Manipulation tool, with the tool's own ratio tables and bar models in the fixed questions' working, and three pinned A5 worksheets.
- Pinned worksheets (2026-10-31): up to three printable worksheets per lesson, A5 with an answer sheet (since 2026-11-02 the same boxes as the questions, with the answers in them), printed from File → Worksheets and cued by a Worksheet slide that shows the answers on a click.
- Deck engine (2026-10-31): text and grids fit their boxes, one Depth design shared with the tool page, merge-safe rebuilds, the `preflight` / `verify` process and a written checklist, version history, change layout and slide templates in the editor.
- Primes and divisibility deck (2026-11-01, merged; not yet taught): 36 slides with no tool behind it, every question authored by the new routine (plan, ladder and traps, recomputation); a Number grid slide piece (tap, finish a times table, staged sieve, printable 100 grid); Depth cards can be opened and edited in a deck; workspace layouts reveal only the answer; question layouts gained Full-width flipped and a developing picture.
- Shared editing, pen, timers, zoom and fitting (2026-11-01, merged): Harry and Claude can edit the same deck (saves are merged by slide and element, Harry's version wins a clash; the open editor picks up changes made elsewhere; `npm run deck` pull and push merge); the editor's **Pen** saves writing on slides and the player's pen keeps its marks per slide while a deck is open; **timers** (1 to 10 minutes, from the player or saved on a slide, in a strip under the slide); editor **zoom** (pinch in or out, pan, Ctrl + scroll); the **Starter** (2 × 2) layout; book work and worksheet slides carry no title; the player and editor fit the visible screen on a tablet.
- Manipulating ratios book work (2026-11-01): Worksheets 1 and 2 became hand-written nine-question book work slides (`mr-w1`, `mr-w2`; `specs/decks/_check/ratio-bookwork-build.py`); Worksheet 3 stays pinned. In the repo copy only: the decks service was returning 500, so it still has to reach Harry (File → Import slides, or a push).
- Taught Estimation and the book-work pass (2026-11-03): the Estimation deck now splits adding and subtracting (own book activity) from a "Multiplying and dividing" half (calculators out; whiteboards and book work × and ÷ only), with fresh product questions, and a closing **Order of operations** section on a new Estimation sub-tool (`orderOfOperations`, engine `src/shared/estimationOrder.ts`). Fractional powers' three book-work slides are hand-written 3 × 4 sets in difficulty ladders. Book work (hand-written grids and generated book activities) is drawn by one open-row cell (`BookCell`), Auto fills 70% of a cell (`BOOK_FILL`), and `align` centres questions in their cells; other elements keep their own Auto rule.
- Print slides (2026-11-03): File → Print slides… (and a player button) prints chosen slides, all or key points, 1, 2, 4 or 8 to an A4 sheet. Primes sieve: primes can only be circled, the duplicate sieve slide went (a Check 11 button was added then, and removed on 2026-11-05: the discussion slide after the sieve covers why it can stop at 7). The pen no longer turns a dot beside writing into a button press.
- Deck categories (2026-11-03): a deck can be filed under a strand (About the deck); the Decks page, `/deck-gallery`, opened from a Decks button in the landing header (published, plus unpublished with Developing tools on) and the deck editor's list share one strand-grouped card layout (`src/components/DeckGallery.tsx`).
- Decks page and Pen (2026-11-04): Decks are no longer a tab of the landing page: a Decks button in the landing header opens `/deck-gallery` (old `/?tab=decks` redirects); deck cards are full width on a phone. The dashboard has a Decks section (`src/admin/DecksSection.tsx`). The editor's Pen has palm rejection. The deck check reports three Depth slides in a row (rule R44).
- Estimation decimals (2026-11-04): Level 2 gained the Sizes Of Number pool (tenths, both below 1, hundredths, whole numbers); the Decimals section has the "dividing by less than 1" discussion, then eight whiteboard questions, then a hand-written 4 × 4 book set of 16 (`y9-bd1…16`). Pushed to the shared copy.
- Lessons pilots (dev-gated): Indices (2 lessons) and Rounding (2 lessons); Fractions +/- has a Teach tab. Nothing live yet.

**Next steps (older notes)**
- Teach from the Year 9 Estimation deck, note what to change, then publish it (Publish this deck in the editor, after the merge).
- Match the slides' look to Harry's PowerPoints (needs one or two examples) and fill the "Look" section of `docs/design/LESSON_STYLE.md`.
- Question builders for more tools as decks need them; refresh the smoke scripts' slide numbers for the new deck.
- Remove the legacy bank code (`practice`, `grid.bank`, `estimationBank`, `materializeDeck`); add teacher notes per slide and an outline view for wording edits.
- The remaining core representations as slide elements (place value table, algebra tiles, counters, prime factor tiles; the area model and number line with jumps were built on 2026-12-03 for the Multiplying by partitioning lesson), each with a blank state; draw ratio-table working in generator slides and allow it in fixed questions; a visible timer; match-up and sort.
- Editor: group / ungroup, rotate, a tablet check (laid out for a laptop).
- Decide which slide surfaces survive (leaning: keep decks and Depth, fold the Teach tab and skill slides in), try the lesson pilots with a class, retire the Teach tab and lesson decks, and decide when decks go live.
- Side tasks for decks, done when a deck needs them (not before): more slide pieces (place value table, number line, area model, counters, algebra tiles, prime factor tiles), Depth banks and fixed-question builders for tools that lack them. `npm run deck -- preflight <tool>` shows what a tool is missing.

**Where to read more (older notes)**
`docs/reference/decks.md`, `docs/design/LESSONS.md`, `docs/reference/depth-teach-lessons.md`, `specs/decks/`.

**From `deck-folders.md`**

**Intention (older notes)**
Decks in a file-explorer structure: folders inside folders, to a sensible depth, for the Decks page's two views (By class and By topic), instead of a fixed two-level strand list and a fixed class list. A deck can sit in several folders (like a shortcut; the deck is never copied). One folder engine and one explorer screen serve both views. Decks themselves are never touched by filing, so Harry's decks, their links and their published copies are not disrupted. Decided with Harry, 2026-11-24. All four steps are built.

**Progress (older notes)**
- 2026-11-24, **step 1 (merged, PR 164):** the folder engine (`api/_folders.ts`, tables `maths.deck_folders` and `maths.deck_folder_items`, a `class` and a `topic` tree) and By class running on it. The class tree is seeded once with Harry's years and classes. By class is signed-in only and the default view. A deck's made date is new (`maths.decks.created_at`).
- 2026-11-24, **step 2 (merged, PR 164):** the explorer screen: a breadcrumb trail, subfolder tiles beside the deck cards, any depth (capped at 6), New folder, rename, reorder, Move into…, delete (a folder's decks go up to its parent and its subfolders move up a level; no deck is deleted), and drag a deck card or a folder onto a folder tile or a breadcrumb. Rules live in `applyFolderOp` and are tested. A touch screen uses Move into…; a phone browses only.
- 2026-11-24, **step 3 (on its branch, not merged):** By topic runs on the same explorer. The existing strands, topics and filing are copied once into the `topic` tree (same ids and order; decks carrying a strand but unfiled are filed under it; the old `deck_categories` and `deck_filing` tables are left in place, no longer read). The old categories code, API reads and writes, Manage categories controls and their tests are removed. New with this step: a **Not filed** tile (so a deck in no folder is always reachable), a read-only **public** explorer for signed-out visitors (published decks, topic tree only), the editor's About the deck as folder checklists for both trees, the dashboard's deck list filtering by topic folder, the `deck` CLI's `categories` and `file` commands on folders, and a brand-new deck filed under the strand it carries on its first save. The New deck / Slide library / Check for changes toolbar is back on the signed-in page (it had been missing from the By class view).
- 2026-11-25, **step 4, the list view (merged, PR 169):** a plain **list view** is the default for a folder's decks (title, band tag, slides, made, edited, published; click a column heading to sort), with the preview cards kept as a toggle. Folders are rows in the list, and the list reads no slide pictures. The band is the existing lesson pitch.
- 2026-11-25, **step 4, search (on its branch, not merged):** search across every deck (title or summary; results show each deck's folder; matching folders as chips; also for the signed-out view, published decks only), using the same list and sorting. The two step 4 branches were reconciled on 2026-11-25: one `editedAt` field, one sort, one list view.

- 2026-11-25, **placing a deck in two places (on the branch, not merged):** the "Add a deck…" dropdown is gone. A drag always moves a deck; **Repeat** on a deck starts a placing mode where the folders are browsed and **Place here** adds the second place (one deck in several folders, not a copy). The tree reads no longer carry a list of every deck's title.

- 2026-11-30, **drag destinations:** dragging a deck opens a list of destinations in the current tree. Decks can move from Not filed to any folder and back from any folder. Drops on a folder keep other placements. Drops on Not filed clear all placements in that tree.

**Next steps (older notes)**
- **Once By topic has been used for a while:** drop the old `maths.deck_categories` and `maths.deck_filing` tables and the migration that reads them.
- **Possible:** a New deck made inside the open folder files itself there; reorder decks by hand inside a folder; filter by band; search inside slide text.

**Where to read more (older notes)**
- `docs/reference/decks-building.md` ("Decks in folders")
- `docs/FEATURES.md` ("Decks in folders")

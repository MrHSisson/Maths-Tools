# Lesson system audit

14 December 2026 · worksheet-studio · 6db7a30a

**Hold the merge.** A teacher can open a question menu, change their mind, press Cancel and return to a permanently altered local slide. Repair this first. Keep the current teaching library intact while resolving the differences below.

## What to repair first

### 1. Cancel must leave a slide untouched

On a disposable copy of Estimation, slide 5 has seven questions. In Questions use Write → One at a time, Write → Question grid, Generate → Live question or Generate → Worksheet. Cancel without applying. Each route left a second object over the existing activity. The extra object survived reload. Immediate Undo restored the original in the tested case. After reload it was too late. Shared persistence was deliberately untested.

In src/decks/Editor.tsx around lines 422–425 and 1480–1485 insertion precedes confirmation. Closing clears the editor state. Keep a temporary object until Apply. Use one history entry for a committed change. Follow the existing question editor, where Cancel preserved the original and Apply followed by Undo restored it.

**Release test** — exercise all four routes on an empty and populated slide. Compare slide JSON, history, local storage and mock save traffic after Cancel, Escape, close and reload. Apply once, check one new object and undo once. Test navigation mid-edit too.

### 2. Make loss and saving predictable

| Reproduction and consequence | Change and acceptance test |
|---|---|
| Delete a part from a 30-part Studio sheet. Reload gives 29 with no worksheet-wide Undo. | Add immediate Undo and a recoverable previous version. Restore part 30, its answer, position and spacing after reopening. Until then export JSON first. |
| At 390px move a slide and tap Save order. The session changes but the saved deck still starts with the old slide. A further Save commits. Offline Save of a renamed slide displayed Retry save. | Use Done arranging and a persistent Save changes action, or commit directly. Show local, pending and shared states. Verify on a second device after reconnect and exercise conflicts without overwriting newer work. |
| Type a title and press Escape. The edit persists. Undo restored it. | Give Escape a consistent discard meaning. Verify blur, Enter, multiline text, maths and Undo with the cursor in a box. |
| Five working decks differ from their repository slides. Regeneration could erase teacher edits. | Compare before pulling or rebuilding. Preserve both versions. Reconcile changed positions and metadata, then review a fresh diff. |

## Make the everyday routes shorter

These are design recommendations from observed workflows. No teacher timing study was conducted.

- **Edit questions.** Double-click edits an existing cell. The prominent Write and Generate commands insert. Give a selected activity one primary Edit action and a separate Add menu. Start with prompt and answer. Expand working, formatting and generation settings on demand. At 800px Preview takes the editing space. Preserve the question and cursor on return.
- **Use a phone.** At 390px the third question is partly visible in a horizontal strip. Symbol buttons measured about 19 × 20 pixels and preview actions can fall below the fold. Use previous, “2 of 7”, next and a sticky Apply row above the keyboard. Enlarge touch areas independently of glyphs. Pass when a teacher can reach the last question, edit, preview, return and save one-handed without guessing which changes persisted.
- **Find a sheet.** File → Worksheets lists pinned activities. Generate → Worksheet inserts an initially unpinned activity. Filing → Worksheets manages independent links. Put Pinned to slides and Linked sheets together with counts, source and a clear empty state. Allow one route from the player to the correct pupil and answer copies. Verify with a deck containing both kinds and another containing neither.
- **Build a sheet.** Phone controls precede the paper and small desktop parts are hard to select. Keep a paper preview visible, highlight the active part and open settings on selection. A blank simple grid lacks diagram insertion while a sectioned sheet offers it. Explain the limitation in place and offer conversion with a preview and recovery path. Check that a pupil prompt and its key remain paired after moving a part.
- **File and share.** File combines renaming with more than ten actions. Separate everyday backup and history from public publishing. Show who can see each copy. Label Move and Also file distinctly, with the affected class or topic. Test one deck in two folders and ensure changing one leaves the other intact.
- **Reuse a visual.** Grapher Lab supports exploration. The gallery supplies configurable reusable examples. Saved presets are browser-local, Shared is separate and a temporary selection can disappear. Show destination support and storage beside the preview. Insert the same example in a slide and sectioned sheet, compare axes, units, reveal and print, then change the preset and verify old copies stay fixed. This paired journey still needs a clean end-to-end run.
- **Keep what works.** Retain the compact desktop toolbar, grouped New slide choices, direct cell editing and phone sorter. Reserve permanent space for ordinary actions. Keep labels on consequential actions such as Save and Publish. Give icon-only actions tooltips and keyboard names.

## Library reconciliation

Read-only working library and filing indexes were rechecked during the audit. There were 33 working decks, 864 slides and 5,221 elements. The public index was empty. The repository contained 31 snapshots and 830 slides. Of these, 26 matched working slide arrays. Matching slides can still have different metadata.

| Deck | Changed slide positions | Other differences |
|---|---|---|
| Combining Ratios | 1, 4, 7, 8, 11, 20 | Title |
| Estimation | 32, 37, 38 | — |
| Fractional Powers | 1 | Pitch |
| Inverse Trig Graphs | 1 | — |
| Manipulating Ratios | 1 | Title |
| Composite Shapes Recap | None | Title and pitch |

Two shared-only starter decks contain 11 and 23 slides. Check whether the blank seventh slide in the shorter deck is intentional. Preserve both before rebuilding the catalogue. Exact ID matches in specs/decks cover 23 of 33. Locate differently named sources before writing missing briefs. For each record the intended sequence, method, source and last approved proof.

Across 14 class folders and nine topic folders every deck appeared somewhere. Both Expanding Single Brackets decks and Standard Form Decimals lack a class. Column Multiplication, Composite Shapes Recap and Multiplying by Partitioning lack a topic. Confirm whether these are intended reusable resources before filing.

## Teaching and layout evidence

All 64 copies passed structural and hard content checks. No duplicate slide IDs within a deck or element IDs within a slide surfaced. Each collection returned the same 80 advisory flags. Count these once.

- **70 possible repeats** — Estimation 33, Primes and Divisibility 12, Manipulating Ratios 9, Fractional Powers 8, Multiples and Systematic Listing 8. Start with the first independent question after each worked example. Keep deliberate retrieval and paired comparisons. Change accidental answer giveaways and recalculate the key.
- **10 title positions** — Resource Levelling 4, Inverse Trig Graphs 3, Primes and Divisibility 2, Manipulating Ratios 1. Compare adjacent slides at presentation size. Align like-for-like headings and preserve deliberate section changes.

Rendered 31 snapshots plus seven different or shared-only versions in Chromium, covering 1,056 slide positions. Identical slide arrays reused a run. 36 of 38 runs passed the layout gate outright.

- Column Multiplication slide 4 flagged all four open workings. Hidden maths tokens exceeded bounds. The visible working fit. Exclude hidden measurement nodes and keep a positive test with real clipping.
- Sharing in a Ratio slide 5 initially reported 37 pixels of spill. No outlying tokens remained on a settled repeat. Repeat cold and warm after fonts and animations settle before closing this.
- There were 19 short-line flags in the working set. Eight joined text from separate table cells. Inspect the other 11 at board size. Trig Modelling 1 slide 9 visibly strands “m.”. Keep value and unit together and move the final instruction to its own line. Check Column Multiplication 7–10 and 13, Combining Ratios 2 and Primes and Divisibility 8, 21, 24 and 37. Prefer rewriting or a semantic break to shrinking text.

## Worksheet evidence

The working decks contain 26 worksheet objects. The 19 pinned activities produced 38 pupil and key views. The remaining seven have no pinned print check. The deck print script counts HTML page elements. Its one-page default incorrectly flags 14 views.

| Slide | Pages per copy | Why |
|---|---|---|
| Composite Shapes 24, Composite Shapes Recap 20, Expanding Single Brackets 21 | 2 | Eight pictures at four per page |
| Venn HCF LCM 33 and 34 | 3 | Nine diagrams at three per page |
| HCF LCM from Venn 25, Year 7 Rectilinear Area 9 | 3 | Twelve items at four per page |

All 36 flagged page containers matched their scroll dimensions with zero KaTeX errors. This cannot exclude overlapping labels or PDF pagination errors. Sharing in a Ratio 28 correctly gives two pupil pages and one key. Derive expected pagination from the activity, check every item appears once, then measure real PDF pages and diagram bounds. Keep a failing fixture for a clipped equation.

**Standalone proofs** covered nine Studio examples, six further CLI examples, the spacing fixture and a bar sheet from Sharing in a Ratio. All 17 passed the tested layout checks across 166 pupil parts and 42 actual A4 PDF pages including keys. Integers took two pages per copy and bars four. The other 15 took one each. Check the final line of an equation, room for handwriting, unit placement and diagram labels separately. A page can pass a geometry test and still feel cramped.

## Confidence and remaining gates

- Targeted Vitest run across deck, question, worksheet, representation, graph, print and mobile tests passed 1,075 tests in 62 files with ten skipped. Thirteen additional Node style and representation tests passed. This was a focused run.
- Browser probes included 1366, 1024, 800, 390 and 320 pixel widths across selected screens. No page-wide overflow surfaced in the sampled views. Internal scrolling and small controls remain. Signed-out checks blocked the unpublished player and editor with a cached deck present. Mutations used isolated copies and simulated services.
- Browser scripts still need repair. Published decks passed after opening File first and phone checks passed with local Chromium. Lesson thread expected different brief wording. Question scripts depend on outdated sign-in, slide, selection or dialogue assumptions. A visual insertion probe timed out waiting for the canvas. Keep these unresolved until the stock tests exercise the intended journey.
- The rectilinear source run reached editing, simulated saving and responsive presentation. A diagnostic rerun found eight pages and 24 cells where the script expected six pages. The label-size assertion then failed. Compare the approved diagram and label sizes before revising either assertion.
- Production worksheet and preset endpoints returned HTML instead of JSON. The inventory excludes those remote stores and personal drafts on other devices. An empty public deck index says nothing about those stores. Verify authenticated listing, link, update conflict, offline recovery and permissions on a disposable preview. Never reseed a library on an unexpected response.
- Coverage is exhaustive for the available deck inventory and automated checks. It does not certify every calculation, random generator state, reveal, teaching choice, physical printer, real phone keyboard, screen reader or standalone teaching tool. Prioritise independent maths checks where the working versions differ and where prompts repeat.

## Decision sequence

1. Fix cancellation and recovery. Prove no unintended save on desktop and phone.
2. Repair the browser and print checks, reproduce the intermittent overflow and verify preview storage with disposable data.
3. Reconcile the working copies, review the 11 line breaks and classify repeated examples against teaching intent.
4. Simplify question editing and sheet discovery. Ask a teacher to change a question, reorder a slide on phone, find both sheet types and print the key without coaching. Record wrong turns and successful saves.
5. Repeat the suite against the proposed merge plus concurrent UI changes. Review the before and after screenshots, handover slides and both PDFs. Keep publication a separate decision.

See [teacher guide](TEACHING.md) and [authoring routine](LESSON.md).

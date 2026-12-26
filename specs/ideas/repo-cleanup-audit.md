# Repo clean-up audit, first pass (26 December 2026)

Read-only. Nothing has been deleted or moved. Harry's steer: both designs stay; strip what is not used; refresh the Project dashboard; keep it efficient.

## Measured

- 2,050 tracked files; 787 source files, about 147,000 lines; 780 markdown files, 8.4 MB.
- Dead code is very small. 2,888 named exports, none unused (checked with a planted unused export, which was found). Two files reached by neither the app nor tests (`src/decks/preflight.ts` is used by `npm run deck`, so only `src/tools/Decision/MixedStrategies.about.ts`, 21 lines, needs a look). Default exports and code inside functions were not checked.
- The weight is in documents, duplicated pages and layout.

## Delete (low risk, check links first)

| What | Size | Why |
|---|---|---|
| `specs/knowledge/reruns/DA-first-pass/` | 60 KB | superseded by `reruns/DA/`; named in the reruns README and audit notes |
| `api/migrate-decks.ts` and its `vercel.json` entry | 1 file | says it is temporary. Needs Harry to confirm the deck move to Postgres worked; then `@vercel/blob` may go too |
| One-off reviews: `docs/LESSON_AUDIT.md`, `docs/design/QUESTION_EDITOR_REVIEW.md` | 2 files | dated findings on a finished branch; confirm the findings are fixed |
| `src/projectPlan/OldDashboard.tsx` | 7 lines | only redirects an old address |

## Ask Harry

| What | Question |
|---|---|
| `specs/knowledge/mechanics/` (360 KB) and the older parts of `decision/` | The reader shows `reruns/`. It still reads each topic's `handoff.json`, and `check.mjs` and `handoff.mjs` use these folders. Retire the old workflow? |
| Implemented briefs in `specs/*.md` (about 30) | Keep as records, or delete (git keeps them)? |
| Design labs, Developing-tools mode: Layout Guide, Workbench, ToolShell Lab, Print Elements, Exam Question Lab, Tool Shell | Which are still used? |
| Archived Computer Science (code, `docs/architecture/CS_SHELL_PLAN.md`, `specs/cs/`) | Delete or keep? |
| `docs/playbooks/history/`, `docs/history/`, `docs/patch-notes/` (271 files) | Patch notes feed `PATCH_NOTES.md`. Fold old months into one file? |
| Old plans: `docs/design/MOBILE_DECKS.md`, `docs/architecture/MECHANICS_DIAGRAMS_PLAN.md`, `docs/TEACHING.md` | Still current? |

Usage of features cannot be read from the code: the site has no usage record.

## Restructure (no behaviour change)

1. **Two designs, one address.** Each tool route already picks Classic or New. There are also 32 `/studio-*` pages with their own addresses, mostly 8-line files. Keep one address per tool, redirect the studio ones, and replace the files with one table.
2. **Functional Skills and three other tools** have a full Classic copy in `src/classic/` (4,500 lines). Both views stay; share the generator logic so only the layout differs.
3. **Folders:** `src/shared/decision` (about 30,000 lines, flat) by topic.
4. **Very large files:** 18 over 1,000 lines. Split the ones that are edited often.
5. **The eight exam-canvas page files** added on this branch can be one page with a table.

## Project dashboard

Views: Site, Developments, Tasks, Features, Decks, Workbench. Not yet looked at on screen. Card text lives in the database, not the repo, so staleness has to be judged in the app.

## Staying efficient

- A test that fails on a source file nothing imports (exports are already clean).
- One-off reviews and finished plans are deleted when their work lands.
- Every new document is linked from the documentation map or the folder's README; a test checks it.

## Not checked

Unused code inside functions, unused styles and images, npm dependencies, whether each document is accurate, the dashboard on screen.

## Harry's answers and what is done (26 December 2026)

- Done: the deck migration endpoint and the first knowledge base workflow are removed.
- Design labs: all still used. Keep.
- Computer Science: keep, well managed and separated from the rest.
- Briefs: Harry asked what they hold; not yet decided.

## Shells (Harry's intent: one page per tool, two shells, shared maths, per-tool shell settings in one place)

From reading the routing; not tried on screen.

- Decision and Mechanics: maths is shared. There are three shells: `ClassicDecisionShell`, `StudioSkill` (with `ExamStudio`) and the newer UI inside `DecisionShell`, which no normal route seems to reach (confirm first; `StudioSkill` imports three parts from that file).
- Other question tools: `ToolShellCore` switches looks itself; two phone shells (`NarrowShell`, `NarrowShellStudio`).
- Times Tables, Negative Operations, Multiplication Methods, Functional Skills: maths is copied between `src/classic/` and `src/tools/Generators/`.

Proposed: each tool file holds its maths link and shell settings; one component picks Classic or Studio; `/studio-*` addresses redirect and their 32 files go; remove the unreached shell; split the four generators into one maths file and two layouts.

## Small fixes made before merging

- Deleted the leftover `MixedStrategies.about.ts` (its option names no longer exist). Mixed Strategies has no About text of its own.
- A test now fails on any source file that nothing imports (`organisation.test.ts`).
- Kept: the two dated reviews (they still hold recommendations nobody has confirmed done) and the old dashboard redirect (old bookmarks still use it).
- Left for the reassessment: the shells, the four copied generators, folder layout, large files, built briefs, gathering Computer Science.

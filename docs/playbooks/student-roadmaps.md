# Student roadmaps
- **Status:** building
- **Updated:** 2026-12-04

## Intention
A student-facing route through a whole section, one page per section, so a student always knows what to do next. The page is cosmetic: a nested list of parts, topics and steps with a tick on each step (kept on the device only), and each step opens a real tool with the Question Options already set. It does not store questions; it narrows the options so the tool guides the student through the section, and the heavy Question Options are kept off the student. Linear Programming is the first section; the shared page is meant to take any other (Algebra, Mechanics, and so on) from a data file alone.

## Progress
- 2026-12-04. Built the first version for Linear Programming at `/lp-roadmap` (Developing-tools mode only): shared code in `src/shared/roadmap/` (`model.ts` counting and storage, `RoadmapPage.tsx`), data in `src/roadmaps/linearProgramming.ts` (3 parts, 12 topics, 45 steps, decks as steps, textbook exercises as teacher notes), ticks in localStorage. `roadmap.test.ts` checks every step opens a real sub-tool, level and option and that the tool makes a question from it.
- 2026-12-04 (later). Redesigned as one column in series after Harry found the first layout overwhelming: steps run down a rail, the next step is marked and offered at the top, only the part the student is up to is open, topic detail is behind an (i). Not yet looked at in a browser at phone, tablet and laptop size, and Harry's view is that a lot of work is still to do on it: the content and the structure, not only the layout.

## Next steps
To be agreed with Harry. Nothing is queued; this pathway holds the idea and what exists so far.

## Where to read more
- `docs/roadmaps/linear-programming.md` (the stage table the Linear Programming data follows)
- `src/shared/roadmap/`, `src/roadmaps/linearProgramming.ts`, `src/tests/roadmap.test.ts`
- `docs/playbooks/linear-programming.md` (the tools the steps open)

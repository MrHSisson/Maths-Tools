Strand: Computer Science

## 2026-12-13 — Computer Science benched (archived, hidden everywhere)

- The Computer Science strand is out of the live registry: its eight tools now sit in `src/archive/computerScience.ts` (`ARCHIVED_CATEGORIES`) instead of `CATEGORIES`. No route, no landing-page tab, nothing in Developing-tools mode, no Project plan card.
- The Computer Science tab is gone from the landing page; a tab remembered from an earlier visit falls back to GCSE Maths.
- Nothing deleted: `src/tools/ComputerScience/`, `src/tools/Binary/`, `src/shared/cs/` and the CS tests are untouched. The organisation test reads the archive file so the registered-tool check still holds. `npm run facts` regenerated.
- **Project plan:** every card for the strand (the section, its eight tools, their sub-tools and any fixes or progressions filed under them) is hidden from the plan (`src/projectPlan/archive.ts`, used by `useProjectPlan`). The shared plan on the server still holds them and every save puts them back, so nothing is lost and un-benching brings them back as they were.
- How to bring it back is in `docs/BACKBENCH.md`.
- Not done: moving the folders themselves (kept in place so tests and imports are unchanged); CS patch-note history and `CS_SHELL_PLAN.md` left as they were.

Agent: Claude Code
Notes: branch claude/youthful-knuth-ox9aqg.

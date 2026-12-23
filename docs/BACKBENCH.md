# Back bench — parked until readdressed

Work that is **deliberately not being developed**. It is not retired and the code stays — it is simply out of the active plan.
Currently two things: **Computer Science** (archived 2026-12-13) and the **Roadmap pages** (benched 2026-12-14). Ideas that are not scheduled and have no code behind them are idea pathways in `docs/playbooks/`. (Teach decks used to be benched here; they are active again as lesson decks —
see `docs/playbooks/decks.md` and `docs/design/LESSONS.md`.)


---

## Roadmap pages (benched 2026-12-14)

> **Needs a significant rework, and Harry will not touch it until the rest of the hub is settled.** Not retired: the code and its tests stay.

**What is benched.** The Linear Programming roadmap (`/lp-roadmap`, `src/tools/Decision/LinearProgrammingRoadmap.tsx`, `src/roadmaps/linearProgramming.ts`, `src/shared/roadmap/`, `docs/roadmaps/linear-programming.md`). It stays registered `enabled: false`, and it is no longer listed on the Decision Maths hub (`toolIds` for DD in `src/tools/Decision/decisionSpec.ts`).

**To bring it back.** Rework it first, then add `lp-roadmap` back to DD's `toolIds` and (when it is ready for everyone) drop `enabled: false`; run `npm run facts`.

---

## Computer Science (archived 2026-12-13)

> **Finished with — Harry no longer teaches it.** Benched, not deleted: nothing is shown anywhere on the site, including Developing-tools mode.

**What is archived.** The eight CS tools (`src/tools/ComputerScience/` — CPU architecture, CPU performance, embedded systems — and `src/tools/Binary/` — binary arithmetic, number bases, data units, file sizes, binary counting), the `CSShell` (`src/shared/cs/`), `docs/architecture/CS_SHELL_PLAN.md` and the CS tests. All of it is still in the repo and still typechecks and tests.

**What was switched off.** The category now lives in `src/archive/computerScience.ts` (`ARCHIVED_CATEGORIES`), not in `CATEGORIES` in `src/registry.ts`: so no route (old `/cpu-architecture`-style links no longer open), no landing-page tab (a saved tab falls back to GCSE Maths), no Developing-tools listing and no Project dashboard card (the plan's saved cards for the strand are hidden by `src/projectPlan/archive.ts`, not deleted; saving the plan keeps them). `src/tests/organisation.test.ts` reads the archive file so the "every tool file is registered" check still holds.

**To bring it back.** Move the category from the archive into `CATEGORIES` (change `../tools/` to `./tools/`), add `'Computer Science'` back to `SUBJECTS` in `LandingPage.tsx`, run `npm run facts`. The saved Project dashboard cards reappear on their own.


# Further Mechanics
- **Stage:** developing
- **Updated:** 2026-12-18

## Intention
Practice tools for every chapter of the AQA Further Maths mechanics option, built on the specification so teachers practise exactly what the papers ask.

## Decisions and rules
- Open **Four layers** in Project Plan for inventory, extraction review, optional ideas and linked briefs. Select a chapter for gaps and records. Follow the [tracking workflow](../../specs/README.md#tracking-further-maths-in-project-plan) at handoff. Reading and delivery dots stay separate.
- One tool per chapter, with sub-tools for clusters of statements.
- Each chapter's tools stay behind Developing tools until the chapter is ready.
- Every answer is re-worked by a test before the tool goes live.
- AS and A2 versions of a statement are kept apart.
- This card opens with **Chapters at a glance**: every chapter against Textbook, Exam Questions, Subtools, Exam tool, Topic page and Cards, as green dots (read-only). Tap a chapter to open its card, where its own row of dots is set. It is a part of the A-Level Further Maths playbook.
- Read the textbook chapters before building a tool and the past papers before its exam questions; the record is in `specs/sources.md` (see the A-Level Further Maths playbook).

## Routines
Building a chapter follows the A-Level Further Maths playbook, with flashcards added as a second step.

## Where to read more
- `specs/further-mechanics-mc.md`, `specs/corpus/mechanics-mc-question-styles.md`
- `docs/architecture/MECHANICS_DIAGRAMS_PLAN.md`, `specs/exam/spec/aqa-mechanics.md`

## For agents
- Live on the hub: Dimensional Analysis (MA), Work Done (MC1, MC5), Energy (MC2, MC3), Power (MC7), Elastic Strings (MC4, MC6), and work, energy and power flashcards.
- Spec as data: `src/tools/FurtherMechanics/mechanicsSpec.ts`, page `/further-mechanics`.

**From `further-mechanics.md`**

**Intention (older notes)**
A place for every chapter of the AQA Further Maths mechanics option (MA Dimensional analysis, MB Momentum and collisions, MC Work, energy and power, MD Circular motion, ME Centres of mass and moments), built on the specification, so that teachers can practise exactly what the A-level and AS papers examine. The questions are a mix: generators for the skills that vary by numbers (as in the maths tools) and exam-style chains of parts, a picture per part, a mark scheme and stepped working (as in the Decision tools). The current spec only has about eight years of papers, so each statement is linked back to the legacy AQA M1 to M3 papers (and Edexcel M3 and M4 as extra material), which are a much deeper bank to take question shapes from.

The space is Developing-tools only until a chapter is ready; a chapter goes live on its own when its tool does.

**Progress (older notes)**
- 2026-11-25. **The hub page was redesigned** (shared with Decision Maths): one card per tool with its skills as plain rows and the specification it covers underneath, A2 on its own line, a "Not built yet" card for uncovered statements, and the older-papers links hidden (`SHOW_OLDER_PAPERS`). The legacy M2 / D1 labels sit in a Developing-tools-only drawer until the older specification is built out as its own part.
- 2026-11-22. **All four Work, Energy and Power tools are live on the hub** (`enabled: false` removed at Harry's request, before his own review). The review, a real phone, tablet and printer check and the dashboard Review status are still to do and now matter more: they are checks on live tools.
- 2026-11-22. **The remaining MC gaps are built.** Energy bars (D14) as an optional working picture in Energy and Elastic; Elastic gained a smooth slope, two strings to two fixed points (A2) and a Show That switch; Force and Speed gained a train with coaches and, at A2, work and power from vectors (S63). What remains for MC: Depth and Teach material, calibration, the real phone / tablet / printer check, review and go-live, and the exam-style pass.
- 2026-11-22. **Gaps closed in Work Done and Energy.** Several Forces has the slope setting (S97), Variable Force has a stopping-distance ask (a quadratic, a cube root or the cubic solved numerically: S69), and the Work-Energy Principle has a rough slope with friction (A2, including projection up it and finding μ) and the pulley case. Still open: energy-bar pictures (D14), printing, calibration, Depth and Teach material.
- 2026-11-22. **Elastic Strings and Springs (MC4, MC6) built, behind Developing-tools mode** (`/elastic-strings`): Hooke's Law, Elastic Potential Energy and Elastic Energy Problems on `DecisionShell`; `elastic` stays one sub-tool (its Setting pool has three values: smooth table, dropped on a string, rough table at A2). Acceptance examples reproduced and every answer re-derived in `src/tests/elastic.test.ts`. Not done: two strings to two points A and B (A2 resolving), a slope or rope in the elastic problems, "show that", energy-bar pictures. All four MC tools are now built.
- 2026-11-22. **Power (MC7) built, behind Developing-tools mode** (`/power`): Average Power, Force and Speed, Power on a Slope (A2) and Power from Motion Data on `DecisionShell`. Harry confirmed D1 to D7 as built. Acceptance examples reproduced and every answer re-derived in `src/tests/power.test.ts`. Not done: a train with coaches, the vector-displacement work (S63), printing, go-live. Next tool: Elastic strings and springs (MC4, MC6).
- 2026-11-21. **Energy (MC2, MC3) built, behind Developing-tools mode** (`/energy`): Kinetic and Potential Energy, Work-Energy Principle, Conservation of Energy, on `DecisionShell` with the mechanics diagrams. Acceptance examples reproduced and every answer closed against its energy equation in `src/tests/energy.test.ts`. Not done: the pulley case, A2 friction on a slope, energy-bar pictures. Next tool: Power (MC7), then Elastic strings and springs (MC4, MC6).
- 2026-11-21. **Work Done (MC1, MC5) built, behind Developing-tools mode** (`/work-done`): five sub-tools (Force and Distance, Work and Gravity, Force at an Angle (A2), Several Forces, Variable Force) on `DecisionShell`, drawn with the mechanics diagram system and written working; the hub's MC1 and MC5 buttons now point at it. Every acceptance example of the brief is reproduced and every answer re-derived in `src/tests/workDone.test.ts`. Not done: the S97 slope setting and the S69 cubic, a stopping-distance ask, Harry's go-live review. Next tool: Energy (MC2, MC3, MC6 conservation and work-energy).
- 2026-11-21. **Flashcards are live in the hub** (Revision): `/further-maths-flashcards`, the Work, Energy and Power set, in four decks (Formulas, Definitions, Implications, Common mistakes) with three piles shown on each, a card that turns over and two ratings (Not yet, Got it); piles kept on the device. The mechanics diagram system (fifteen templates) is built in `src/shared/mechanics/` but no tool uses it yet.
- 2026-11-20. **Work, Energy and Power (MC) planned, nothing built.** 109 question styles from the textbook and its AQA past-paper questions are tagged by skill in `specs/corpus/mechanics-mc-question-styles.md`; `specs/further-mechanics-mc.md` is the draft programme brief (four tools, fifteen sub-tools, the shared mechanics library, the AS / A2 Course setting, exam chains as phase 2) and `docs/architecture/MECHANICS_DIAGRAMS_PLAN.md` plans the diagram system (one scene model, fifteen templates). Seven decisions are waiting for Harry (brief, section 2.2).
- 2026-11-16. Hand-selected printing: Dimensional Analysis uses the shared saved-question basket for skills and exam questions. Worksheet mode and random batch generation removed from DecisionShell; only questions explicitly saved with the pin are printed.
- 2026-11-06. The specification is in the repo as data: `specs/exam/spec/aqa-mechanics.md` (25 statements quoted from AQA 7367 and, for the AS column, 7366) and the page `src/tools/FurtherMechanics/` at `/further-mechanics` (dev-gated), which shows each chapter's statements, their AS or A2 status, the printed formulae, the legacy module each came from and the question banks found for it.
- AS or A2 is settled from the spec (the same codes in both): ME and MD4 to MD6 are A2 only; the rest is in AS. MB1 to MB3 and MC7 are "resolving not required" at AS, and MC1 has no Fd cos θ at AS, so those chapters carry an AS and an A2 version of the same statement.
- The Gemini legacy map was checked against the AQA M1 to M3 combined papers. M1 to M3 hold up with a few changes (vertical circles, variable-force work and centres of mass by integration are in M2, not M4; impulse is in M3). Nothing assigned to M4 or M5 could be checked.
- 2026-11-13. **Dimensional Analysis (MA) is built** as the pilot of the whole route, on `DecisionShell` with the written working as its picture (the page a student would write, building a line at a time beside the steps that explain it) (`DecisionProblem.network` is now optional, so a non-network tool carries its own data field): three skill tools (Find the dimensions, Check consistency, Find the powers; the last runs in letters, with named quantities or in ~19 worded situations) and six exam-style chains plus a mixed one, with tests that re-derive every answer independently. Still Developing-tools only (`enabled: false`). Brief: `specs/dimensional-analysis.md`. The hub page now shows the chapter's tool, its exam card and its practice chips (the same layout as Decision Maths).
- 2026-11-14. **Dimensional Analysis audited four ways and fixed** (accuracy, structure and design, ease of use, pitch): given quantities are never asked, g is always tagged, dimensionless things are stated, angle and trig are questions, builds fold into one step with a chevron, exam mark splits follow the papers, named and cannot-work powers questions come from real situations, ten more situations, trig consistency formulas, 40px touch targets and keyboard steps. On a phone it is one open scrolling page; the Decision diagram tools got a clean full-screen working view. Still `enabled: false`: it needs a look on a real phone and printer, then Harry's decision. Shell question settled: **`DecisionShell`**, with the written working as the picture and `renderSolution` for the phone page.
- Work Done and Energy are the only other chapter tools so far.

**Proposed structure (older notes)**
One tool per chapter, each with a sub-tool per cluster of statements. This is the starting shape, to be argued with before anything is built.

| Tool | Statements | Sub-tools (draft) | AS / A2 |
|---|---|---|---|
| Dimensional Analysis | MA1, MA2 | Find dimensions and check consistency · Predict a formula (find the powers) | AS |
| Momentum and Collisions | MB1 to MB4 | Conservation of momentum · Restitution and impacts with a smooth surface · Impulse (constant force) · Impulse of a variable force | AS and A2: resolving is the A2 layer |
| Work, Energy and Power | MC1 to MC7 | Work, GPE, KE and the work-energy principle · Elastic strings and springs (Hooke, EPE) · Work by a variable force · Power | AS and A2: Fd cos θ and resolving are the A2 layer |
| Circular Motion | MD1 to MD6 | Angular speed, speed and acceleration · Vectors in circular motion · Conical pendulum · Vertical circles | MD1 to MD3 AS; MD4 to MD6 A2 |
| Centres of Mass and Moments | ME1 to ME6 | Particles and composite bodies · By integration (laminas, solids of revolution) · Sliding and toppling · Equilibrium, moments and couples | A2 |

Legacy source for each statement is in the page (M1 for straight-line momentum; M2 for most of work, energy, circles, centres of mass and equilibrium; M3 for dimensions, restitution and impulse).

**Next steps (older notes)**
State at 2026-11-22: Dimensional Analysis (MA), Work Done (MC1, MC5), Energy (MC2, MC3), Power (MC7) and Elastic (MC4, MC6) are all live; flashcards for MC and the hub changes are live on merge. What is left, in order:
- **Harry's review of Work Done, Energy, Power and Elastic** (D1 to D7 of `specs/further-mechanics-mc.md` were confirmed by Harry on 2026-11-22; the tools went live the same day, before the review), a real phone / tablet / printer check and the dashboard Review status.
- **Small known roughnesses.** The angle diagram's `F cos θ` and `F sin θ` labels sit oddly at small angles (the generator only draws 10° and above); the Several Forces picture of a road that falls swaps the A and B names on the rising-slope template to fake the direction (see the comment in `workDone/several.ts`); kinetic-energy-only questions in Energy have no picture (display `hidden`). In Power, the force diagram of Power on a Slope is crowded where the resistance lies over the weight's down-slope component (the diagram template draws both at true direction); a smaller diagram or offset labels would fix it. A proper falling-slope option and a velocity-and-body picture would fix these.
- **Gaps inside the built tools.** All the gaps found in the brief are built (2026-11-22). Both: calibration of the level ladders (R25, R26), the Depth and Teach material (the brief's section 7).
- **The MC tools are all built, with their gaps.** A rope in the elastic problems (a string that goes slack) is not a separate case. The corpus (`specs/corpus/mechanics-mc-question-styles.md`) and the brief (§5.9 onwards) say what each holds.
- **Exam-style questions for MC**, a separate pass built from the real past papers (not started).
- **The other chapters:** MB Momentum and collisions, MD Circular motion, ME Centres of mass and moments, each from the textbook and the spec as MC was; flashcard sets for each; flashcard printing.
- **Hub tidying (optional):** remove the legacy tags and "How the legacy map was checked" panel (shared with Decision Maths); M4 and M5 legacy mapping still unverified. (The "Exam-style questions" tile name and the MC2 / MC3 double listing were done 2026-11-22.)

**Where to read more (older notes)**
The MC plan: `specs/further-mechanics-mc.md` (the programme brief), `specs/corpus/mechanics-mc-question-styles.md` (the running list of question styles) and `docs/architecture/MECHANICS_DIAGRAMS_PLAN.md` (the diagrams). `specs/exam/spec/aqa-mechanics.md` (the statements, the AS column and the legacy-map check), `src/tools/FurtherMechanics/mechanicsSpec.ts` (the data behind the page), `docs/playbooks/decision-exam-questions.md` and `docs/architecture/DECISION_SHELL_PLAN.md` (the exam-chain pattern), `specs/corpus/network-flows.md` (a tagged corpus), `docs/reference/pictures.md`.

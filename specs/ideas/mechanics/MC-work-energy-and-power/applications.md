# MC development trial

> Layer 3 · exploratory material. No design approval is implied. See the [ideas register](README.md).

## What the foundation supported

| Output | Result | What required another source |
|---|---|---|
| Practice | [Generator audit below](#practice) against the 109 styles and the additional variants | Historical Home values describe proposals. Checked the TypeScript options to distinguish drills from chains. |
| Exams | [Original 28-mark trial](paper.md) generated with seed 28 and supplemented with worked checks | The map supplies the task sequence. Credit and follow-through here are author judgements. C-40 needed the graph to settle the sign convention. |
| Topic overview | [Student copy](overview.md) for both courses | The course boundary was checked against both specifications. No textbook text needed to compose it. |
| Cards | [Live source](../../../../src/flashcards/mechanicsMC.ts) checked against K1–4 and the reports | Actual conditions differed from the brief. Retained existing review IDs. |
| Lessons | [One 50-minute lesson](lesson.md) and proposed sequence | Timing and representation are proposals. Graph reading currently needs a supplied diagram. |

## Practice

Paths below are relative to [FurtherMechanics](../../../../src/tools/FurtherMechanics/). A route is where to look for an existing component. It does not certify every variation. Use the four topic tests for sampled arithmetic checks.

| Styles | Route | What to verify or add |
|---|---|---|
| S01–10 | workDone/fd, grav, several | Force, distance, work and staged journeys. Ensure a braking magnitude is distinguished from signed work. |
| S11–24 | workDone/angle, grav and energy/conserve | Vary angle, force, distance and height. Reuse slope geometry between parts. The energy follow-up needs an explicit link. |
| S25–29, S39–41 | energy/kepe | Direct, inverse, changes and units. For vector input compare squared norms before differencing. |
| S30–38, S46–47, S50 | energy/workenergy and special | Horizontal, slope and friction. Use path length for drag and height for gravity. |
| S42–45 | energy/conserve | Vertical and slope motion. An oblique launch has residual horizontal speed at the top. Keep that outside a vertical-only recipe. |
| S48–49 | energy/special and workDone/several | Supplied pulley tension differs from a two-body system. Rest-to-rest chains need the common journey carried across parts. |
| S51–54 | power/avgpower | Lifting, braking, timing and pumps. MC-Q11 adds derivation from nozzle geometry. |
| S55–63, S86 | power/forcespeed and avgpower | Separate steady drive, acceleration and changing speed. Check initial speed is positive before division. Investigate S60 inverse quadratic and S62 linked acceleration separately. |
| S64–69 | workDone/variable | Analytic force, unknown constant, bound, speed and stop. MC-Q1 and Q12 require graph or sample input. A graph in the working does not test reading it. |
| S70–74, S91 | elastic/hooke | Hanging, two strings and fixed points. Distinguish series, parallel and nonparallel supports. MC-Q2 needs cutting before combination. |
| S75–77 | elastic/epe | Direct, inverse and difference of stores. Reject the compression branch when a stretched length is specified. |
| S78–83, S93 | elastic/elastic | Check initial extension, allowed compression, first turning point and slack. Attached spring and detached projectile require different continuation rules. |
| S84–85, S88 | Proof and diagnostic prompts | Use a worked derivation or an error analysis. Randomising constants adds little. |
| S87, S89–90 | power/train and motion | Check entire train against one coupling, and speed–time slope against local power. |
| S92, S94–101 | power/powerslope, workDone/angle, energy/special and elastic/elastic | Combine slope and friction carefully. Separate rough horizontal and smooth elastic incline options cannot be assumed to implement S92. |
| S102–109 | elastic/elastic, power/powerslope and special | Build staged questions around the store, contact and reversal decisions. S104 uses a hole and external forces. MC-Q3 needs a closed two-mass system. |

**Highest priorities for Harry.** Decide whether to add a graph-first practice mode (C-5, C-40, O 7.1A Q12), then a staged slack and turning-point question (C-18, C-27, C-54). Keep mixed MB and MD tasks individually switchable. No classroom generator or deck was enabled by this trial.

## Card audit

- MC1 and MC2. Corrected signed work uphill and downhill, net work versus gravity alone, vertical projection and accounting for elastic storage. Counterexamples include constant-speed descent and an oblique throw.
- MC3 and MC5. Speed can be zero. Distinguish constant force from a variable force. Use the existing area diagram for the interval check.
- MC4 and MC6. Added model conditions for maximum speed, turning points, taut strings and smooth releases. A triangular area is an alternative to integration for a linear law.
- MC7. Restricted steady balance to a straight level road and division by speed to positive speed. Falling drive alone cannot determine acceleration without the resistance model.

## Run the authoring trial

From this folder run `node exam.mjs 28` or choose 0–63. Each run prints one paper's four questions with suggested marking after each. The Markdown sample separates all solutions from the questions. Run `node exam.mjs --check` to test every variant. Numerical checks cover integrated work, energy at slack, drive balance and slope energy. Each stem is unique within its family, but the reasoning patterns deliberately repeat. This checks arithmetic and mark counts. It does not establish difficulty, examiner acceptance or visual layout.

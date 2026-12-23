# MA Dimensional Analysis: Knowledge Base against the app

Proposals only; nothing here is decided. Compared with [the MA Knowledge Base](../knowledge/reruns/MA/guide.md) (23 December 2026). **Ran** means I ran the generators and checked the output. **Read** means I inferred it from the code or records.

## Verdict

The core is strong and I found no wrong numerical answer: recall of dimensions, "show the formula is consistent", and "equate powers and solve" are all there, with clear bracket working that matches the KB method. The gaps are on the exam side. Dimensions of a constant has no chain of its own, the "property of the constant, then powers" family is missing, students are never asked to write their own model or judge whether a formula is consistent when the answer may be no, and modulus of elasticity is absent. Some question pools are very small (Level 3 context powers has 4 different questions). Two faults should be fixed before class use: some "circle your answer" questions show only the right answer, and the two-models question gives away its own first part.

## What the app holds

| Item | State |
|---|---|
| Tool "Dimensional Analysis" (`/dimensional-analysis`, Further Mechanics) | **Live** (read) |
| Studio version (`/studio-dimensional-analysis`), same generators | Hidden, Developing-tools mode only (read) |
| Skills: Find the dimensions (L1–2), Check consistency (L1–2), Find the powers (L1–3) | 38 quantities, 29 situations, 15 constant formulas |
| Exam style: mixed, plus six chains (circle, find, constant, consistency, two models, zero power), one level | |
| Print | Saved (pinned) questions only; there is no worksheet batch (read) |
| Stored exam questions, decks, lessons, Depth bank, flashcards for MA | None found (read) |

`docs/FEATURES.md` still calls the tool "in development".

**How I checked (ran):** 1,500 questions per skill sub-tool, level and option choice, and 6,000 per exam chain. Answers were compared with a dimension table typed from the KB and a separate solver: no errors thrown and no mismatch. I also read a sample of the worked steps, and ran the 37 existing tool tests (all pass). I did not check the screen layout or pictures.

## Coverage: the exam families

Marks and entries are the KB's: 33 entries, 138 marks.

| KB family | Marks (entries) | Cover | Where, and what is short |
|---|---|---|---|
| F1 circle a dimension | 4 (4) | **Well** | Exam "Circle your answer"; skills Answer Format |
| F2 judge consistency | 15 (4) | **Partly** | "Show it is consistent" and "circle the consistent formula". Never "is it consistent?" with a possible no |
| F3 dimensions of a constant | 30 (8) | **Partly** | Only as part (a) of the constant chain, or an unrelated part (b) of the consistency chain. 6 constant stems |
| F4 powers only | 29 (6) | **Partly** | Skills "Find the powers" (no marks). No plain exam chain |
| F5 a dimension, then powers | 47 (8) | **Well, narrow** | "State the dimensions, then find the powers" and "Dimensions of a constant, then predict" |
| F6 property of the constant, then powers | 9 (2) | **Missing** | |
| F7 reject a model, then powers | 4 (1) | **Well**, one fault | "Two models, reject one" |

## Coverage: question types and features

| KB type | Cover | Notes (ran unless marked) |
|---|---|---|
| Quantity from name or units (T1) | Well | Units option is skills only; exam chains never give units, though the KB notes stems that do |
| Derivatives, such as d/dt (T1) | Missing | |
| Dimensionless numbers and constants (T2) | Partly | Stated in working. Never asked to explain what "dimensionless" means or why |
| Sums, differences, integrals, roots (T3) | Missing | "Expression" asks for random products and quotients instead |
| Consistency (T4) | Partly | No verdict that can be "no", no repairing a term, no left side given by units |
| Constants from formulas (T5) | Partly | No modulus of elasticity; only one constant inside a difference; none under a root (such as G from an orbit period); no differential equations |
| "What can be deduced about k" when k is a quantity (T5) | Missing | The formula is there but the follow-up is never asked (read) |
| Powers (T6) | Partly | Missing: student writes the model or the final formula; bracketed power; power on the bottom; given power or four unknowns; one-parameter family; negative sign in the model |
| Volume flow rate, angular momentum, Young's modulus, Planck's constant | Missing | Quantities not in the library (read) |
| Use the result; change of units (T7, T8) | Missing | Textbook only; low priority |

## Errors and misleading output (all ran)

The seeds below are test seeds (`src/tests/seededRandom.ts`), not share links. Fix items 1–3 first.

1. **"Circle one of four" with fewer than four, even only the answer.** Find the dimensions, "An expression", "Circle one of four". Level 2: 6% of questions have **one** option, 21% two, 8% three (Level 1: about 3% short). Level 2 seed 8 (`Iv²F²`) offers only the correct answer; Level 1 seed 2558 (`GP`) too. Cause (read): wrong options with any power above 4 are thrown away (`distractors`, `dimGen.ts`).
2. **Two models gives away part (a).** Part (b) asks for "α and β" for the model not rejected. Only one student's model has exactly those two letters, so it must be the one kept. Every question; exam "Two models", seed 1.
3. **The same letters mean different things in the two models.** In one model α is the power of the first quantity, in the other of the second. The KB's exam case (C-19) keeps a letter attached to its quantity.
4. **"State what it could represent" when the stem already says.** Consistency chain part (b) names viscosity, surface tension, moment of inertia or angular speed, then asks what it could be, for a mark. About a third of these chains (seed 13).
5. **"Show one is zero" at Level 3 does not do that.** With context "Named quantities" or "A situation" it always gives an ordinary "find the powers". With letters only, about 5% do the same (seed 1, "Named quantities").
6. **"Find n" is guessable.** The answer is n = 1 in 80–88% of cases (Check consistency, "Missing power"; Level 2 seed 1).
7. **Level 1 "odd term out"** uses the longer Level 2 formulas, including ½ when numbers are included (seed 1, numbers on).
8. **Zero-power chain mark scheme** gives a method mark for forming the equations in (a) and again in (b). The model answer for (b) lists values with no working.
9. **Two-models model answer** always includes the line "M: 0 = 0".

## Exam wording and marking

- **Matches:** the consistency mark pattern follows C-12; show-the-constant follows C-14(a); circle items follow C-1 and C-20. "Dimensionless constant" is worded correctly.
- **Consistency chain part (b)** is an unrelated constant tacked on. No exam entry in the KB does this; C-12 stands alone at 4 marks.
- **Notation:** the app writes stiffness as κ and keeps k for the model constant. The KB's exam cases use k for stiffness (C-13 then uses another letter for the constant).
- **"Show that α = 0"** tells the student the result. Fine as practice; the app has no version where they must notice it (read: compare C-13(b), where a quantity drops out unannounced).
- **Mark schemes** do not mention the slips the KB reports: units instead of dimensions, "a constant" instead of "dimensionless", [k] = 0 (catalogues E11–E14).
- **Circle options** are general slips. The reported confusions (impulse with force, power with energy: E1, E2) appear only about a quarter of the time.

## Over-represented or beyond the sources

- **Random expressions** (products and quotients of unrelated quantities) are half of Level 1 "Find the dimensions" and a third of Level 2 by default. The KB's expressions are meaningful sums, derivatives, integrals or roots.
- **Letters-only powers** (abstract p, q, r with random powers) are all of Level 1 by default. The sources name their quantities.
- **"Show it cannot work"** goes further than the exam, which rejects one of two models.
- **"Find n"** has no close exam equivalent.

## Thin variety (ran: different questions available)

| Setting | Different questions |
|---|---|
| Find the powers, Level 3, context only | 4 (8 wordings across both contexts) |
| Find the powers, Level 1, context only | 7 |
| Find the dimensions, Level 1, quantity by units | 3 |
| Check consistency, Level 1, "show" | 6 |
| Exam: zero power / constant / find / two models | 8 / 10 / 37 / 16 (some differ only by the students' names) |

## What I would do, in order (my judgement)

1. **Fix items 1, 2, 4 and 5 above.** Small changes, and they are what a class would notice.
2. **A "dimensions of a constant" exam chain (F3, 30 marks)** with many more constants: modulus of elasticity first, then more constants inside a difference, one through a root, a dimensionless one to explain, and a stem that gives units.
3. **"Determine whether the formula is consistent"**, where the answer can be no.
4. **Powers where the student does more:** write the model from the sentence, then write the final formula; add a given power, four unknowns, a bracketed power and volume flow rate.
5. **Widen the small pools**, above all Level 3 situations.
6. **The F6 chain:** show or use a property of the constant, then find the powers.
7. **Replace most random expressions** with meaningful sums and roots; vary the answer to "Find n".
8. **Add the reported slips to mark schemes and circle options.**

Derivatives, integrals, using the result and unit conversion can wait.

I found nothing in the KB that the app's output showed to be wrong. I did not re-check the KB against its source pages.

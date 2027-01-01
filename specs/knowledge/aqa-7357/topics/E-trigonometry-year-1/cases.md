# E trigonometry, Year 1: textbook cases

Status: built by one agent from page images; two audit rounds applied; round 2 found one blocker, fixed and rechecked by an agent; not reviewed by the owner; not independently approved.

Textbooks only: no exam record and no chains.

The rows are in three files: [Cambridge](cases-cambridge.md), [Hodder chapter](cases-hodder.md), [Hodder exam practice](cases-practice.md). With them: [notes on the books](books-notes.md), [how the chapters open and close](chapter-ends.md), [coverage](coverage.md).

## Sources

Pages are PDF pages within each file.

| Code | What | Pages | SHA-256 starts |
|---|---|---|---|
| C10 | Cambridge Year 1, chapter 10 "Trigonometric functions and equations" | 30 | 07401526339292ce |
| C11 | Cambridge Year 1, chapter 11 "Triangle geometry" | 18 | a80dec5f311dd060 |
| H6 | Hodder Year 1, chapter 6 "Trigonometry" | 31 | 8bf501de1c2a4385 |
| Q6 | Hodder exam practice, Year 1 chapter 6, questions | 2 | 7e9acb23f122f251 |
| S6 | Worked solutions and mark scheme for Q6 (no rows of its own; checked in the result column) | 6 | 1dd23af07373a267 |

## Row rules

One row for each worked example, exercise question, mixed practice question, proof, activity, prompt, worked derivation and exam-practice question. A question is split where its parts ask for different things. Repeated sub-parts of the same ask stay in one row with every answer given. No two numbered items share a row. Given and asked are described in this pass's own words. Textbook questions carry no marks here, and the marks of the exam practice are not recorded.

ID letters: BYS = "Before you start", WE = worked example, WIO = "work it out", MP = mixed practice, Act = activity, DP = discussion point or opening prompt (Hodder), D = derivation or discussion worked in the text, P = prompt in the text (Cambridge). The grouping by main ask is a judgement (J). Each row sits in one group only.

"My result" is this pass's own answer; an equation lists every solution in the stated interval. The books print no answers to their exercises in these extracts. For worked examples and printed solutions the cell also says whether the print is right. Angles are in degrees.

Defect codes, listed in [books-notes.md](books-notes.md): CD = Cambridge, HD = Hodder chapter, SD = Hodder solutions.

## Level tags

Judged from the wording and AS page references of chapter E in [chapters.json](../../chapters.json). (J) marks a tag that wording does not settle: 100 of 329 rows.

| Tag | Used for |
|---|---|
| GCSE | Revision: right-angled triangles, Pythagoras, calculator values, standard exact values in degrees (not the step to a negative, obtuse or over-90° angle, which is AS), basic graph reading, the sine rule, the cosine rule, ½ab sin C, bearings and elevation |
| AS | Year 1 content: ratios of any angle, symmetry and periods (E1, E3), tan = sin/cos and sin² + cos² = 1 (E5), equations over an interval (E7), and two possible triangles (J) |
| A level | Beyond AS on that wording: one row, on the range of the inverse sine (E4) (J) |

Two judgements to check before these tags are relied on:

- Identity proofs that use only the two AS identities are tagged AS (J). Statement E8 (prove identities) has no AS page reference in chapters.json.
- The sine rule, the cosine rule and ½ab sin C are tagged GCSE although E1 gives them an AS page reference: they are met first at GCSE.

**Owner's decision** (not a statement taken from either book): all exact values of sin, cos and tan in degrees are known from GCSE, and radian measure is A2. Where a symmetry or any-angle step is needed to reach a value (negative, obtuse, over 90°), the step is new in AS while the standard value is GCSE; rows tagged on this reading are AS (J) (decimal-answer rows built on 120° or 150°, such as C11 MP11 Q5a and Q5b, stay GCSE (J); C11 MP11 Q7 and H6 Ex6.4 Q16(i)-(ii) are AS (J) instead for their exact surd work at 75° or 15°). Confirmed by the owner (1 January 2027): GCSE exact values go up to 90° only; past that is new in AS. † in the level column marks a row whose intended working rests on a standard value (at 0°, 30°, 45°, 60°, 90° or an angle related by symmetry or period) giving an exact answer, a special solution or a whole-number answer; plain sketches, graph features, relations between unspecified values and decimal calculator questions are not marked (J).

Seen while reading every page: no row needs radians, sec, cosec or cot, the compound-angle or double-angle formulae, or small-angle approximations. Arguments such as 2x appear in equations and identities without any double-angle formula.

## Counts per book

| Group | C10 | C11 | H6 | Q6 | All |
|---|---|---|---|---|---|
| Prior-knowledge checks and opening prompts | 4 | 4 | 2 | 0 | 10 |
| Right-angled triangles and Pythagoras | 0 | 1 | 10 | 3 | 14 |
| Values: exact values and calculator values | 3 | 0 | 9 | 0 | 12 |
| Graphs, symmetry, periods and the unit circle | 16 | 0 | 8 | 2 | 26 |
| Identities: values of other ratios, rewriting, simplifying | 16 | 1 | 6 | 0 | 23 |
| Equations: one function of the angle itself | 18 | 0 | 9 | 4 | 31 |
| Equations: multiple, shifted or squared angle | 19 | 0 | 7 | 2 | 28 |
| Equations: factorising, quadratics, identity first | 37 | 0 | 10 | 1 | 48 |
| Proofs, derivations, show-that and reasoning | 12 | 3 | 21 | 1 | 37 |
| Sine rule, including the ambiguous case | 0 | 14 | 7 | 1 | 22 |
| Cosine rule | 0 | 18 | 6 | 1 | 25 |
| Area of a triangle | 0 | 17 | 11 | 2 | 30 |
| Bearings, elevation and problems with several triangles | 0 | 8 | 14 | 1 | 23 |
| **Total** | 125 | 66 | 120 | 18 | 329 |

## Counts by level

| Level | C10 | C11 | H6 | Q6 | All |
|---|---|---|---|---|---|
| GCSE | 9 | 40 | 57 | 7 | 113 |
| AS | 115 | 26 | 63 | 11 | 215 |
| A level | 1 | 0 | 0 | 0 | 1 |
| **Total** | 125 | 66 | 120 | 18 | 329 |

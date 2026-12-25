# DD audit, round 1, books (C4 and H3): round1-books-a

Fresh-context audit. Verdict: **return for correction** (2 blockers). Grading follows the addendum of `reruns/audit-criteria.md`. Nothing was edited except this file; nothing committed.

C4 pages are PDF pages; H3 pages are printed pages (43-57).

## Blockers

### B1. Tableau reading rule has no exception for two unit columns in one row
- Where: `roadmap.md` 2.10, second bullet.
- Wrong: it says every column of 0s with a single 1 is basic and takes that row's value. This fails when two such columns have their 1 in the same row.
- Working: C4 Ex4C Q9 (p23), final tableau, the y and t columns are both (0, 0, 1). The rule gives y = 7 and t = 7, so −6x + y + z + t = 11, not 4. The initial tableau of Q7 does the same (y = 4 and s2 = 4, total 8, not 4).
- The exception is already in `catalogues.md` section 4 and `books-notes.md`, but not in the rule.
- Fix: add to 2.10 that there is one basic variable for each constraint row. If two unit columns share a row, only one is basic and the other is 0 (C4 Ex4C Q7, Q9; in Q9 this is a line of optima).

### B2. Price, cost and resource change follow-ups are missing from the readable and lookup layers
- Where: `roadmap.md` 2.6 and 2.11; `catalogues.md` sections 4 and 5.
- Missing: H3 asks how much a selling price must rise, or a cost must fall, before an unmade product is worth making. It is read from the objective-row entry of that variable in the final tableau (Ex3.2 Q5(iii) p54; Ex3.3 Q7(iii) p56). Neither file mentions it anywhere (searched for price, worth, reduced cost, fall).
- Also missing: change the amount of a resource or budget and show the effect (Ex3.1 Q7(iii)-(iv) p47; Ex3.3 Q8(iv) p56). A change that leaves no feasible point is in Ex3.1 Q10(iii) p48.
- Recomputed: Ex3.2 Q5 final objective entries 3/2 and 1/2; Ex3.3 Q7 entry 33/2; Ex3.1 Q7 totals 71, 72, 72.
- Effect: a DD4 interpretation question of a kind a book sets would not be built. `cases.md` records each one, so only the summaries need it.
- Borderline point: textbook-only as far as this part can see (I did not check the exam records for it).
- Fix: add the reading rule and the follow-up to roadmap 2.6 or 2.10, and to catalogues sections 4 and 5. T5 shows H3 = 0 only because each row has one primary style; say so.

## Discrepancies

| # | Location | Finding | Page or working | Fix |
|---|---|---|---|---|
| D1 | roadmap 2.2, percentage sentence and table row | "A percentage of the total is taken of the sum of all the variables" is too wide. It can be of a subtotal (60% of study time = x + y, z excluded) or of a fixed quantity (percentages of 2500 calories). C4 WE4.6 is cited for the "40% of the total" form but is 60% of a subtotal. | C4 pp5-7, p23 Q10 | "of whatever total the wording names" |
| D2 | roadmap 2.2 table, first ratio row | "at least twice as many" cites C4 4A. Ex4A has no such wording. It is in WE4.4 (p5, areas). Ex4A Q1 has "more than three times" (strict). | C4 pp5, 7 | Cite WE4.4 |
| D3 | roadmap 2.2 wording list | Missing forms: a shared either/or resource (x/30 + y/50 ≤ 1) and "no more than three times" (x ≤ 3y). | C4 WE4.3 p4-5, MP4 Q3, Q9 | Add rows |
| D4 | roadmap 2.4; catalogues section 4, objective-line row | H3 p45 is cited for the objective line. H3 teaches it on p44 and p46; p45 is vertex and integer-point checking. H3 nowhere states that a whole edge is optimal. | H3 pp44-46 | Cite p44, p46; drop H3 from the edge claim |
| D5 | catalogues section 4, minimise row | "H3 p52 (WE3.7)": the statement and the change to maximising −P are on p51. | H3 p51 | p51 |
| D6 | catalogues section 4, ≥ row | H3 WE3.7 also multiplies a ≥ with negative constant by −1; only C4 and O30 are cited. | H3 p51 | Add H3 p51 |
| D7 | roadmap 2.8 | "a maximisation starts with negative entries" is only true for positive coefficients. Counterexamples: entries +3 (WE4.11), +1 (Ex4C Q1), +2 (MP4 Q8), +2, +1 (H3 WE3.7). | C4 pp16, 22, 27; H3 p51 | "entries are the coefficients with signs changed" |
| D8 | roadmap 2.8, catalogues section 4 | An objective with a constant term (initial objective value not 0) is not mentioned. Also not mentioned: recovering the problem from such a tableau. | C4 p15 KP4.5, Ex4C Q9 p23, MP4 Q8 p27 | Add one line |
| D9 | roadmap 2.11 ≥ bullet; books-notes C4 "Outside the specification" | "every Simplex problem starts with the origin feasible" is false for C4 Ex4C Q10 as set (z ≥ 4). It needs z eliminated, or shifted (z' = z − 4), first. A lower bound on one variable handled by substitution is missing from the roadmap. | C4 p23-24; cases.md row already says "not in standard form" | Reword; add the substitution case |
| D10 | roadmap 2.6 | Parameter covers only objective coefficients. C4 also has an unknown coefficient in a constraint (redundancy range, vertices in terms of k). Redundant and critical constraints as a question are absent from the roadmap. | C4 Ex4A Q7, Q8 p8; H3 Ex3.1 Q8 p47-48 | Add |
| D11 | catalogues section 2.2, parameter row | Books column lists only C4 WE4.7b; also Ex4A Q8, Ex4B Q6, MP4 Q7, MP4 Q12. | C4 pp8, 13, 27, 28 | Add |
| D12 | catalogues section 2.2, equality and infeasibility row | Lists only O30. H3 Ex3.1 Q8 has an equality (fixed total) and Ex3.1 Q10(iii) asks about infeasibility. | H3 pp47-48 | Add |
| D13 | catalogues section 5, sentence under table | "Reading a given tableau (T8) is practised in C4 only": H3 Ex3.2 Q5(i) and Ex3.3 Q7(i) give a tableau and ask how it models the problem. | H3 pp54, 56 | Say T8 is the primary style in C4 only |
| D14 | cases.md, H3 Ex3.1 Q4, "What differs" | "Integer point is not a rounding of the vertex" is false: (40/3, 50/3) rounds to (13, 17), which is the answer. | Recomputed | Delete, or "not the rounded-down point" |
| D15 | cases.md header; "162 rows" | "no rows are merged... every row is one worked example, activity or exercise question": parts are split into separate rows. C4 has 72 rows for 62 items (WE4.6, 4.7, 4.16, Ex4C Q8, MP4 Q4, Q8). H3 has 31 rows for 31 items. | Script count | Say rows include split parts |
| D16 | books-notes, H3 sequence | Ex3.1 has "several" MEI questions: exactly two (Q6, Q7). | H3 p47 | "two" |
| D17 | books-notes H3-D3 "What is right" | A parallel constraint line gives a whole optimal edge only if that edge is where the objective line leaves the region. | H3 p44 | Add the condition |
| D18 | books-notes C4-D12 (and the "not to copy" table) | The defect is real, but the question can be answered: z is also negative and has a legal pivot (the 3, ratio 0). Unboundedness is in the x column. cases.md says this; books-notes does not. | C4 p22 | Add the z pivot |
| D19 | Unlisted printed defect, C4 WE4.7(c) | The part (c) figure still shades the old region up to 2x + y = 8, although shading there means feasible and the constraint is now 2x + y ≤ 6. The text vertices are right. | C4 p10, zoomed | Add to defects |
| D20 | Unlisted printed slip, H3 Ex3.3 Q6 | A full stop stands where a comma is needed after the first time value. Harmless. | H3 p56, zoomed | Optional |

## What held up

- Every defect claimed for these two books is real when recomputed: C4-D1 to D14 and H3-D1 to D5 (wording caveats D17, D18). H3-D1: the printed tableaux are arithmetically right, the problem is unbounded, and both the ray and the point giving −56 check.
- All C4 and H3 solutions in `cases.md` agree with my recomputation (exact fractions for every tableau and pivot path; vertex enumeration for the graphical ones). No tableau, value or pivot in those rows was wrong.

## Checked

- Viewed as page images: **C4 PDF pages 1-29, all; H3 PDF pages 1-15 (printed 43-57), all.** Extra zooms: C4 p4 graph, C4 p10 part (c) graph, H3 p56 one line.
- `cases.md` (C4 and H3) and `books-notes.md` in full.
- Statements about these two books in `roadmap.md`, `catalogues.md`, `coverage.md`, `guide.md`.
- C4 and H3 row totals in the style table (72, 31).

## Not checked

- Oxford extracts, `cases-oxford.md`, `books-notes-oxford.md`, exam packs, exam records, spec and AS pages, and statements that rest only on them.
- The style (T1-T12) of each C4 and H3 row was not re-assigned one by one, so the per-style split is unverified.
- The random-problem script tests reported in `coverage.md`.
- `correction-register.md`, other audit reports and Git history (not opened, as instructed).

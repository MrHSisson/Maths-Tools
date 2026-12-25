# DD round 2 audit: current-specification pack

Auditor: round2-current (fresh context). Part: `C.pdf`, `Cm.pdf`, `spec.pdf`, `AS.pdf` against exam-record-current.md, and every statement about current entries in roadmap.md, catalogues.md, coverage.md and guide.md. Graded by the addendum of audit-criteria.md. Nothing in the folder was edited except this file.

**Verdict: 1 blocker (one rule, printed in two places in roadmap.md). exam-record-current.md itself has no blocker and no wrong value.**

## Blocker

### B1. Roadmap §2.6 "A coefficient as a parameter", repeated in §3 "Question about a changing coefficient"

**Printed.** "the optimum stays at a vertex while the objective gradient lies between the gradients of the two edges meeting there"; §3: "Compare the objective gradient with the edge gradients".

**Wrong as a general rule.** It holds only when the vertex joins two upper (or, for a minimum, two lower) edges of the region, with one neighbouring vertex on each side. C-10 is such a vertex, which is why the rule looks right. It fails in the packs' own questions:

| Entry | Optimal vertex | Edge gradients there | Objective gradient | Between? |
|---|---|---|---|---|
| **M-19(c)(iii)** (Q p20, S p35), a parameter question | A (50, 850) | −3 and −1 | −25/(R − 25); at the scheme's R = 33 it is −3.125 | **no** |
| C-9(c)(ii) | (100, 50) | 0 and −3/2 | −9/4 | no |
| C-1(b) | (40/3, 20/3) | 1/2 and −1 | −3/2 | no |
| C-16(a)(ii) | (5.5, 5.5) | 1 and −1 | −5/4 | no |
| C-7 | B (0, 175) | vertical and −2/3 | −2/5 | cannot be applied |

- For M-19 the rule gives 33⅓ ≤ R ≤ 50, the opposite side of the boundary from the correct R < 33⅓ (R = 33). Recomputed costs: R = 33 gives A 33 050, B 33 250, C 37 500, D 47 500 (A cheapest); R = 40 gives A 39 000, B 35 000 (A not cheapest).
- It also fails the other way: on the C-9(c) region with P = x + y the gradient −1 lies between 0 and −3/2, but (100, 50) gives 150 and (80, 80) gives 160.
- Script, about 93 000 vertices of random convex regions with positive objective coefficients: 24 176 vertices "between" but not optimal, 9 439 optimal but not "between", and 2 156 optimal with a vertical edge, where the rule has no meaning. On vertices joining two upper edges: no errors.

**Effect.** A parameter or price question built from this line would get the wrong range at any vertex on a side of the region.

**Suggested correction (§2.6).** "The optimum stays at a vertex while the objective there is at least as good as at **both neighbouring vertices**; write those two inequalities and solve them for the coefficient. Comparing gradients is a short cut: the vertex changes when the objective line becomes parallel to one of the two edges. The objective gradient lies *between* the two edge gradients only when the vertex joins two upper edges (maximum) or two lower edges (minimum), as in C-10; at a side vertex, or with a vertical edge, it does not (M-19(c)(iii), C-9(c))." The neighbour test made no errors in the same script.
**§3 row.** "Compare the objective at the vertex with its two neighbouring vertices, or find when the objective line is parallel to an edge."

## Discrepancies

Roadmap

1. **§2.6, C-10.** Gives only the range of a. The question asks for the range of **P**: 19/4 ≤ P ≤ 49/4 (Q p11, S p9). Add it.
2. **§2.4, vertex testing.** "Find every vertex (solving the two boundary equations, not reading the graph, C4 p9)" is the book's advice, stated as part of the method. C-9(c)(ii) and C-12(a)(ii) tell the student to use the graph, and the M1 in C-1(b), C-9(c)(ii) and C-12(a)(ii) needs only one vertex, in C-3(b)(i) two. Say it is C4's advice and that the question may direct otherwise.
3. **§2.12, C-12(b).** "a plausible one about demand, capacity or resources": the scheme gives these after "e.g." (S p13), so they are examples, not a requirement. The real condition is that the assumption recognises a limitation of the model.
4. **§2.12 and the catalogues §6 "Limitation" row.** C-16(b)(iv) is missing: state one more constraint that applies in context (x and y are integers), 1 mark, coded AO3.5b like C-9(b)(ii), C-12(b) and C-13(b) (S p17). Only 10% scored it (R p24).
5. **§2.8, "state the slack values".** C-15(b) (value of s, non-basic, so 0) is not in the list, and it is the only current example.
6. **§4, "Answers without working".** The current entries where marks can be implied omit C-12(a)(ii), where four of the six marks are marked PI (S p12), and C-17, with three PI marks (S p19).
7. **§2.2, percentage table.** The five rules and their algebra are right, and the entries listed are in the right rows. The "Seen" column is incomplete:
   - M-19 (sea at least 10% and at most 50% of 1000 cases) is an **exam** example of "a percentage of a fixed quantity", where only a textbook example is listed;
   - L-10 and L-17 (three kinds) and M-35 (two kinds) belong in the first case;
   - M-1 also has a percentage of one other variable (estates under 60% of hatchbacks, z < 0.6x, so 5z < 3x), which belongs in the second case.
8. **§2.11, several optima.** The test covers a zero objective entry with a positive minimum ratio. A zero entry whose column has **no** positive entry also means more than one optimum, without limit. C-15 at k = 2 is this case (x column 0, 0, 0). Not asked there; worth one clause (J).

Catalogues

9. **§6, family F4.** C-3 is filed under "formulate or justify → draw → …", but its linear programme is printed in full (Q p3), so there is nothing to formulate or justify. It fits F3 better (inequalities given: finish the graph, optimise, then a limitation). C-9 is in F4 but the student never draws: its region is printed (Q p10). If C-3 moves: F3 8 entries, 75 marks (current 3); F4 35 entries, 508 marks (current 4); roadmap §4 also changes.
10. **§6, family S8.** The chain starts at "payoffs → constraints in v". C-5 and L-51 start with a dominance part, C-5 prints the whole programme so nothing is formulated, and C-11 ends with the value and then a changed strategy against a fixed opponent. Add "(dominance)", "(constraints may be given)" and "→ value; follow-up".
11. **§6, "Objective line named or used".** C-10 is missing: its scheme offers the gradient of the objective line for the first A1 (S p9). The C-16 report also credits an objective line in the best solutions (R p24).
12. **§7, representations.** Missing:
    - C-16 belongs in "Graph, partly completed" (five lines printed, student adds y = x, Q p19);
    - C-3's axes start at x = 20 and y = 40, so two constraints **are** the axes and neither line has to be drawn (Q p3);
    - C-12's axes carry no variable names, so the student decides which box is which (Q p15).
13. **§3, "Redundant constraint".** C-12 is the current example and is not listed: the teacake line never bounds the region, yet the scheme's A1 needs it drawn (S p12).
14. **§8 and roadmap §5.** No row for a constraint **left out or formed wrongly** in general, which the reports on C-4 and C-6 both name (R p22). C-16 is also missing from "Line drawn wrongly or missing" (some did not draw y = x, R p24).
15. **§9, unrecorded printed defect, C-9(a) (S p7, checked at zoom).** The typical solution calls x/16 the area for **each** garlic clove, and y/36 the area for each seedling. Each clove takes 1/16 m²; x/16 is the area for all x cloves. The record's own answer is right; only the defect is unlisted, there and in §9.

Record

16. **C-6 report.** Records the commonest loss only; the report also names an error in, or omission of, an inequality (R p22).

## Rules attacked that held

- **Percentages:** all five inequalities re-derived; right.
- **Tableau reading:** one basic variable for each constraint row, zero for every other variable, never both variables of a shared row. Consistent with C-2, C-5(c), C-8(c), C-11(c), C-15 and C-18.
- **The worked example in §2.8 and §2.9:** all three tableaux and the vertex values recomputed; right.
- **Pivoting:** ratio of 0 counts, any negative column allowed. From C-18's tableau every admissible path ends at the same optimum in two or three iterations; from C-8's, both paths take two.
- **Standard form and ≥ constraints:** right for every current entry; the v rows in C-5 and C-11 have 0 on the right.
- **C-11 printed defect** (≥ 1 for ≥ 0, S p9) is real.
- **Modelling table, C-3, C-9 and C-13 rows; pivot-column credit in C-8:** match the pages.
- **AS and A level split of DD1 to DD4:** matches both specification pages.

## Checked

- Pages viewed as images: `C.pdf` 1-22, `Cm.pdf` 1-24, `spec.pdf`, `AS.pdf`: all. Zoomed: C-9(a) scheme, C-17 scheme figure.
- For the percentage table and B1 only: `L1.pdf` 2, 8, 17, 18, 27, 36, 51, 62; `L2.pdf` 1, 17, 20, 35; `L2m.pdf` 35; `C4.pdf` 10. The `L1.pdf` pages and `L2.pdf` 1, 17 and 35 were seen at low resolution, with the text layer for wording.
- All 18 entries solved before the record was opened, then recomputed by exact-fraction script: vertices and integer optima for C-1, C-3, C-6, C-7, C-9, C-12, C-13 (with and without the minimums), C-14, C-16, C-17; Simplex for C-5, C-8, C-11, C-18; the 11 graphs of C-16(c)(ii). Every value agrees with the record.
- C-5 and C-11 "every tie choice takes four iterations": confirmed with the most negative column each time. Other admissible columns can take more.
- Record rows: page references, marks, mark codes and objective codes, scheme conditions, report statements and quotations, entry by entry.
- Counts: 18 entries, 128 marks; 12 AS (84) and 6 A level (44); current entries by clause (8, 9, 4, 6); current column of the family table (18); family totals 117 and 1444; reports for 12 of 18.
- coverage.md and guide.md statements about the current pack and the specification: correct.

## Not checked

- Legacy records, textbook rows and book citations, except the pages listed above. Legacy counts in the feature table were not recounted.
- Other legacy parameter questions were read in the record only, not on their pages: M-10 and M-18 (no conflict with the corrected rule) and M-35. M-4 was not checked.
- The coverage.md script tests on random small Simplex problems were not repeated.
- correction-register.md, other audit reports and Git history were not opened. The subject lines of the last three commits were seen when checking the branch.

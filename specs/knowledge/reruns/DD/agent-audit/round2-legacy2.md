# DD audit, round 2: legacy set 2 (M-1 to M-39)

Auditor: round2-legacy2, fresh context. Nothing in the folder was edited except this file. `correction-register.md` and the other audit reports were not opened.

**Verdict: return for correction, 4 blockers (B4 is borderline).** All four are one-line fixes in the combined files or one record line. The record `exam-record-legacy2.md` is sound: every final answer, tableau, corner list and mark total agreed with my own solutions.

## Blockers

| # | Location | What is wrong | Evidence | Suggested correction |
|---|---|---|---|---|
| B1 | catalogues §6, row S7, M-38 chain "... say which point the new tableau is → slacks there" | The slacks asked for are not those at the new tableau's point. M-38(c) asks for them at the **final** solution. The two give different answers: after the one iteration they are 0 and 95 at (0, 10), or 95 and 0 at (25, 0); at the final solution (17, 7) both are 0. | `L2.pdf` p36, "final" in bold; `L2m.pdf` p61 "both = 0"; recomputed | "... → say which point the new tableau is → slacks at the final solution (from the graph, both 0)" |
| B2 | catalogues §6, row F7 (M-20 is its only entry): "formulate → show the reduced form" | The chain stops before the optimisation. M-20(c), 3 of the 8 marks, shows that the third variable is at most 40 and then finds the other two (20 and 20) from the lower limits. As written, the family has no optimum. | `L2.pdf` p21; `L2m.pdf` p36 (B1 M1 A1) | "formulate → combine into a double inequality → maximum of one variable → the values of the others at that maximum" |
| B3 | catalogues §2.2, row "Equality constraints, shifted origin, diagnosing infeasibility ... no exam entry" | False for equality constraints. M-31(a) tells the student that one equality constraint is needed (total floor area) and then asks for a variable to be eliminated with it. M-7(b) (bolts equal to nuts), M-19 (the rest go by sea) and M-29(d) (equal numbers of jars) also impose an equation. The row would rule out something the exams do ask. | `L2.pdf` pp6, 20, 31, 33 | Limit the row to Simplex: "equality constraints **inside Simplex** ...: no exam entry. Outside Simplex they are examined: M-31, M-7, M-19, M-29(d) and the other F5 entries with a linking equation" |
| B4 (borderline) | record M-25(d); roadmap §2.6 "the plan when the minimum total has risen to a stated number (M-25(d))" | Given without the condition that makes the answer unique. With whole boxes, the minimum is 55 for any red requirement from 7201 to 7500 bricks. Up to 7300, (35, 20), (36, 19) and (37, 18) all work; from 7301 to 7400, (35, 20) and (36, 19); only above 7400 is (35, 20) the single answer. The record flags the same kind of trouble at M-4(d) and M-5(d) but not here. | Integer search at each requirement; scheme `L2m.pdf` p44 credits only (35, 20) | Add to the record and roadmap: "unique if boxes may be fractional, or if the red line is taken to pass exactly through the new vertex; otherwise other whole-number plans also give 55. Scheme credits (35, 20)." Add a row to catalogues §9 marked (J) |

## Discrepancies

### Record (`exam-record-legacy2.md`)

1. **M-23, missing printed defect (the most useful of these).** The printed tableau (`L2.pdf` p23, zoomed) is not a possible Simplex tableau. The u column has 1 in **both** the third and the fourth constraint rows, so u is not basic in a single row. Setting z = s = t = 0 gives u = 36 and then v = 10 − 36 = −26, which is infeasible. If the last-row u entry were 0, the tableau would be valid. The requested pivot, P = 79, (53, 8, 9) and v = 1 are unchanged; only that row's new u entry changes, from 3/4 to −1/4. The scheme works from the printed 1. It contradicts roadmap §2.10 ("one basic variable for each constraint row"), so it should be in catalogues §9 beside M-28, with a note not to reuse the tableau as a model.
2. **M-1(b), claimed defect is not real.** "x > 10" in the scheme's alternative is 3x > 5z at z = 6, which is correct. It is just weaker than x ≥ 28. Only the "38 × 8" is a misprint (34 × 8 is meant).
3. **M-31.** Codes for only 5 of the 10 marks of part (a) are printed (7 of 12 in all). The record notes this kind of shortfall elsewhere (M-12, M-13, M-19) but not here.
4. **M-6 report.** The report says some scales were so small that later parts became impossible. The record keeps only "suitable scale needed" (`L2m.pdf` p64). M-8 is recorded correctly.
5. **M-37 report.** The page contrasts "the simplex tableau" with "the simplex method" and says the tableau approach is preferable. "Equations" is the record's reading, so mark it (J), and add the stated preference.
6. **M-16.** Line 1 meets the y-axis at about 20.6 when measured, so "near 20 instead of 21" is weak evidence. The misplaced C is real (about (8, 8.8) for (10, 6)). Line 3 also meets the x-axis near 17, not 16.
7. Codes list in the header omits B2F (M-5) and M1ft (M-15).

### Combined files: wrong counts or lists

8. **Slack feature** (catalogues §6, "Which or how many original inequalities have slack (4)"; roadmap §2.8). M-11(e) and M-23(c) both ask how many inequalities still have slack. The count is 6, not 4.
9. **Worked-backwards feature** (catalogues §6, "(9)"; roadmap §2.6 list). M-19(c)(iii), the largest whole-number rail price that puts most cases on rail, is missing. The count is 10.
10. **Changed condition** (catalogues §6, "(13)"). M-22(e) drops a restriction, as C-13(c) does, and is missing. The count is 14.
11. **Several optima** (catalogues §6 lists M-18 as one of 6; roadmap §2.5 lists 5 without it). M-18(c)(ii) states the tie and asks for a price; it does not ask for the optima. Make the two agree, preferably at 5.
12. Roadmap §2.8 "write the constraints as equations (M-30(a), M-34(a), M-36(a))" omits M-37(a). "State the slack values" omits M-11(e), M-34(c), M-38(c) and M-39(c).
13. Catalogues §6, objective line: the note says only that the C-12 and C-13 schemes also accept one. So do the schemes of M-10, M-12, M-14, M-18, M-19, M-25, M-27, M-29, M-32, M-35 and M-39.
14. Roadmap §2.2 "Seen" columns omit: M-1 for x > y; M-1 and M-27 for "at least as many"; M-32 for "at least twice"; M-35 for two kinds of item; M-19 for a percentage of a fixed quantity (10% and 50% of 1000), where only C4 is cited; M-1 for a percentage of one other variable (less than 60% of the hatchbacks).

### Combined files: missing asks

15. **How many inequalities the problem has**, read from the number of slack variables: M-11(b), M-23(c). Not in either file.
16. **Fewer iterations with a different first column:** M-21(b)(iii) (explain how) and M-30(c)(iii) (state how many). §2.9 says the number can differ but not that this is examined.
17. **Which point a tableau represents** is also asked in M-26(b). §2.10 names only M-21 and M-38.
18. **Why a fractional vertex cannot be used**, M-6(b)(iii), and **why a three-variable problem is not easily graphed**, part of M-31(a), 1 mark each. Neither is in §2.12.
19. **List every possible value of the objective** (M-27(d)) and **find one plan giving a stated value** (M-8(d)(i)) are not among the F4 follow-ups.

### Combined files: chains and wording

20. **F1, M-31.** "Variables → objective → inequalities" covers 6 of its 12 marks. The rest is why it cannot easily be graphed, eliminating a variable, and why a staff limit does not fit.
21. **F5.** "Optimum → all three numbers" does not fit M-1 (cost only), M-7 (total only) or M-22 (maximum profit). Follow-ups are also part of the chain: M-7(b)(v), M-19(c)(iii) and M-22(e) carry 4, 5 and 4 marks. Suggest "optimum → the value or the numbers, as asked → (follow-up)".
22. **F2, M-16.** The added percentage constraint and new optimum (6 of 15 marks) are not in the chain.
23. **S7, M-21.** The chain leaves out the iteration, the "not yet optimal" reason, reading the maximum, and the fewer-iterations part.
24. **S2** begins "complete", but M-11 and M-23 print a full tableau. M-28 also continues a tableau printed part way, yet is in S1. Say so, since both are (J).
25. **Equations** (roadmap §2.11, catalogues §7). M-38's scheme prints **only** equations, in both routes, and M-37's puts equations first with the tableau second, so "as an alternative" is wrong. M-38 also writes them as P − (11/17)x + ... = 20, so the negative sign still marks an improving variable; the "positive coefficient" remark fits M-30, M-34 and M-37 only. M-34's question does not itself ask for equations in the iteration; its scheme does.
26. **Column other than the most negative** (roadmap §4). M-36 and M-38 are the clearest evidence and are not cited: each scheme prints a full-credit route for either first column (`L2m.pdf` pp57-58, 61).

### Combined files: errors and defects

27. Catalogues §8 omits these reported errors: scale too small (M-6, M-8); region not clearly identified (M-2); x + y maximised where the total was x + 2y (M-7, belongs with "wrong total maximised"); only some of the optimal pairs listed (M-4); a point such as (2, 8) written 2x + 8y (M-27); non-negativity repeated in place of the conditions asked for (M-8).
28. Catalogues §9 "Accepted working" omits M-3, whose report says integer working with fractional final answers is not penalised.
29. Catalogues §7: data tables also occur in M-28, and recipe lists in M-29 and M-33. M-21 also prints a region with named vertices.

## What was checked

- **Pages.** All 37 pages of `L2.pdf` and all 66 of `L2m.pdf` viewed as images (90 dpi). Zoomed at 250 dpi: question tableaux M-21, M-23, M-28; sketches M-16, M-21; scheme sketches M-6, M-22; scheme working M-3, M-15, M-38.
- **Solutions.** All 39 entries solved from the question pages before opening the record, by exact-fraction scripts: vertices, integer searches, and Simplex by the directed column and, for M-3, M-21, M-30, M-36 and M-38, by a second column as well.
- **Record.** Every row compared with my results and the pages: givens, answers, pivots, tableaux, codes, locators, defects, report lines. The seven rows of its disagreement table are all real.
- **Counts.** 39 entries, 550 marks; AS 24 (365) and A level 15 (185); 24 reports and 15 without; question and scheme totals agree for every entry. The M members of every family add up to 39 entries.
- **Second optima.** M-13 and M-15 confirmed, nine whole-number plans each. No other M Simplex entry has a zero objective entry under a non-basic variable at its final tableau.
- **Combined files.** Every statement in `roadmap.md` and `catalogues.md` that names an M entry, plus the "all / only / no exam entry" claims tested against M-1 to M-39. The M parts of `guide.md` and `coverage.md`.

## What was not checked

- C and L entries, except L-4, L-8, L-10, L-17, L-20, L-21 and L-44 read in the record (not the pages) to test the F5 chain. Counts I correct above assume the C and L members listed are right.
- Clause totals in catalogues §2.1, which rest on tags the folder does not list per entry.
- Textbook statements, the specification pages, `cases*.md` and `books-notes*.md` (searched for M references only; there are none).
- The coverage file's random-problem script tests.

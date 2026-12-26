# DD audit, round 1: legacy set 1, entries L-1 to L-28

Auditor: round1-legacy1a (fresh context). Grading: addendum of `reruns/audit-criteria.md`. Nothing in the folder was edited except this file; nothing committed.

**Verdict for this part: return for correction** (2 blockers, both in roadmap/catalogue summaries). The 28 records themselves: no error found.

## Blockers

**B1. roadmap §2.2, percentage rule.** "A percentage of the total is taken of the sum of all the variables, not of one of them." False when a variable counts packs or products holding several items. Counterexamples: L-2 (total balloons is 11x + 9y + 10z, L1 p2), L-15 (total toys 9x + 7y + 11z, p17), L-24 (total components 6x + 9y + 12z, p27). A question or card built on this rule would give the wrong constraint.
Correction: the total is the total of the thing the percentage is taken of. It is the plain sum of the variables only where each variable counts that thing (L-8, L-17); where each variable counts packs or products, it is the weighted sum (L-2, L-15, L-24). Put the same condition on the two "at least 40% of the total" table rows.

**B2. A common exam task is missing from roadmap and catalogues: writing the inequalities back from a printed initial tableau.** In my range: L-13(a), L-22(a), L-25(a) (pages viewed). The records show the same opening part in L-30, L-36, L-39, L-56, M-26, M-28 (M-26 also asks for the objective). Neither roadmap §2 or §4 nor catalogues §6 (family chains S1 and S4, or the features table) mentions it; S1 reads "(formulate) → tableau or equations → iterate → ...". The feature "Tableau printed in the question" does not say what is asked of it. Questions shaped from the folder would lack this part.
Correction: add it to the S1 and S4 chains and features (counted over every entry) and to roadmap §2.8 or §4. In the same place add the smaller related asks also absent: name the slack variables and write one equation (L-16(a)); write which original inequality, or how many, still have slack (L-7(b)(ii), L-11(b)(ii), L-27(d)).

## Discrepancies

1. catalogues §6, "'Show that' or justify a constraint (26)": L-28(a) is a "show that" (L1 p30) and is not listed.
2. roadmap §2.5 ("ask for all of them or for how many (L-21, L-26, ...)") and feature "Several optima listed or counted": L-26(c) asks for one pair and the cost; it does not ask for all or how many (L1 p29), and the scheme accepts either point (S p54).
3. L-7 is in family S4 ("iterate with k → sign conditions → ...") and in roadmap §2.11 "Carry k through the iteration". L-7 never carries k: the tableau is numeric and k is found last by putting P, x, y, z into the objective (S p15). This task (recover an unknown objective coefficient) is described nowhere.
4. catalogues §8 row "Strict signs, equations or slacks where inequalities are asked" and roadmap §5 "Formulating ... equations instead of inequalities" cite L-3 and L-5. Their reports concern a part asking for a tableau, where students only wrote equations (R p113): they belong in "Slack variables missing, no tableau", which also omits L-9 and L-18. L-22 and L-25 (R p119, p120), which do fit the first row, are not in it.
5. catalogues §8 "Income maximised for profit, wrong total maximised" cites L-20; its report says neither (R p119: gradient −3/7, wrong one of two vertices). L-20 (wrong gradient) and L-17 (objective line absent or for income, R p117) are missing from "No objective line, wrong gradient".
6. catalogues §8 and roadmap §5, integer rows: L-26 is missing, though R p120 says most who found the vertex did not then look for integer points.
7. catalogues §8, further omissions: "Wrong pivot" lacks L-9 (R p115); "Percentage or total constraints wrong" and "wrong direction of the data" lack L-24 (R p120); "Objective missing" lacks L-20 (profit, R p119).
8. roadmap §2.3, "especially when the two axes have different scales (L-8, L-23, L-28)": only L-8's report mentions scales, and the L-23 and L-28 grids have equal scales (L1 p26, p31). L-12 is a supporting case.
9. catalogues §6, F1 typical chain "variables → objective → inequalities": L-2, L-15, L-24 define the variables and ask only for inequalities.
10. catalogues §3, "Redundant constraint": L-15 is an exam case (x + y + 7z ≥ 0 is automatically true); only the record says so.
11. catalogues §7: a part-filled initial tableau with blank grids for later tableaux (L-9, L1 p10) is not listed as a representation.
12. catalogues §3, slack names: the schemes of L-3, L-5, L-19 use r, s, t (or r, s); L-27 uses s to v. Only s, t, u and s1, s2, s3 are listed.

## Records L-1 to L-28: what held

- All 28 solved again from the question pages before the scheme pages were opened (exact-fraction vertex enumeration, integer search, pivots). Values, final tableaux, pivots, ratios and ranges of k agree with the records.
- Mark totals, mark-by-mark scheme summaries, page locators and report statements agree with the pages. Index sums recompute: 28 entries, 366 marks; 16 AS (202), 12 A (164).
- Second optima: L-13 and L-18 (both checked, including x = 0, y = 0, z = 17 for L-18), the four integer points of L-21 and two of L-26 are recorded. No other unrecorded one found in this range.
- Printed defects claimed for L-2, L-3 (question overprint and repeated scheme row), L-4, L-7, L-11, L-17, L-20, L-24, L-26, L-27, L-28 are real. No unrecorded defect that changes the mathematics was found.

## Checked and not checked

- Viewed as images: `L1.pdf` p1-32; `L1m.pdf` p1-58 and p113-121; spec p29 and AS p22; zooms on L1 p2 and L1m p22, p49, p56.
- Read: exam-record-legacy1a.md in full; roadmap.md, catalogues.md, coverage.md, guide.md in full, checking statements that concern L-1 to L-28.
- Not viewed or checked: `L1.pdf` p33-62, the other `L1m.pdf` pages, all other packs and textbooks, counts over all 117 entries, and statements about other entries. For B2 the entries outside my range were taken from their records (L-30(a) was also seen on L1 p32).
- Not opened: correction-register.md, the other agent-audit files, any first-pass or decision topic folder, Git history.

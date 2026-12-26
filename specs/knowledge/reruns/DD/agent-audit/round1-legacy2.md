# DD audit, round 1: legacy set 2 (M-1 to M-39) and the count tables

Auditor: round1-legacy2. Verdict: **return for correction** (one blocker).

The 39 M rows agree with my own solutions and with the schemes, apart from the M-28 tableau row (D1). The family, pack-total and level tables across all 117 entries recount correctly.

## Blockers

**B1. A recurring question type is missing from the summaries: criticising or refining the model.**

- Where: roadmap.md §§2 to 5; catalogues.md §6 (family chains and feature table) and §8. A search of roadmap, catalogues, coverage and guide finds no mention of a limitation, an assumption or a refinement of a model.
- Evidence: the records themselves. In the current pack: C-3 (why the figure may not be accurate), C-9 (a limitation), C-12 (an assumption made), C-13 (why the plan may not be achievable), C-18 (suggest a change to the model). C-9, C-12 and C-13 are coded AO3.5b, C-3 AO2.2b and C-18 AO3.4; C-16's last graphical mark (integers, AO3.5b) is related. That is 5 or 6 of the 18 current entries. Legacy set 2 has the same kind of part: M-13 and M-15 (is the answer sensible), M-31 (why one limit cannot be modelled), M-39 (why the plan is unlikely to work).
- Effect: anything built from the roadmap or the chains would never ask these parts. "Follow-up" in the F4 chain does not say it.
- Also missing from the error table: the C-9 report says most students gave no suitable limitation, and the C-3 report says just under half gave a plausible reason.
- Note: guide.md says chains.md and styles.md are not written yet. If styles.md is meant to hold this, roadmap §4 and catalogues §6 still need it.
- Correction: add the type to roadmap §2 or §4 (what a creditworthy answer needs: in context, about the quantity named), add a feature row with its entries, and add the error row.

## Discrepancies

**D1. Printed defect in M-28 not logged, and the record copies the error.** Q p29 prints 1 for the t entry in the objective row of the given tableau. It should be 10: from P = 10x + 40y + 40z, adding 10 times the x-pivot row gives (1, 0, −20, −30, 0, 10, 0 | 400). Checked at zoom. The record's (c)(i) repeats the 1, and its (c)(iii) final objective row (scheme S p48 agrees) should be (1, 0, 25, 0, 0, **10**, 15 | 850). The solution (25, 0, 15), 850, is unaffected. Correct the record, say which value is printed, and add M-28 to catalogues §9. Anyone reusing this tableau as an answer key would get a wrong entry.

**D2. "Tableau printed in the question (19)" is incomplete.** Missing: M-28 and C-8 (both print a full tableau). M-13 and M-15 print part of the initial tableau, and C-5 and C-11 part of a final one; say whether partial tableaux count.

**D3. "'Show that' or justify a constraint (26)" is incomplete.** Missing M-8(a)(i) (show one inequality, Q p7) and M-10(a) (explain why, Q p8). Count at least 28.

**D4. DD4 clause count is wrong.** catalogues §2.1 gives 5 current entries and 43 in all. The current record's index tags six with DD4 (C-2, C-5, C-8, C-11, C-15, C-18), giving 44. The DD1, DD2 and DD3 current counts recount correctly.

**D5. roadmap §2.5 misdescribes M-24.** It is listed among questions that ask for all optimal integer points or how many. Neither (c) nor (d) asks that (Q p25): each asks for one best plan or the maximum profit. The tie in (d) is found only in the scheme. Remove M-24 from that sentence; the feature row "listed or counted" also includes it.

**D6. roadmap §3, "Three or more variables → Simplex (A level)", has counterexamples in AS entries.** M-20 (three variables, solved by algebra) and M-22(e) (three free variables, solved graphically after trying z = 0). Reword, for example "when no reduction is available or the question names Simplex".

**D7. catalogues §6, S7 chain "match tableaux to vertices" does not describe M-38**, which is: draw and solve graphically, one iteration, say which point the new tableau is, then the slacks there.

**D8. Report errors in the M records that are absent from roadmap §5 and catalogues §8.**
- M-36: the vast majority solved graphically and omitted the Simplex parts (R p66). This is the most striking omission.
- M-38: few could identify the graph point after an iteration.
- M-37: those using equations did worse than those using a tableau.
- M-39: often no justification of the chosen vertex; good explanations of slacks were rare.
- M-25: very few had a systematic method for the minimum of x + y.
- M-22: a mark often lost by not justifying two given expressions.
- M-7: objective lines often unlabelled.
- M-4: very imprecise explanations, especially strict or non-strict (not in the strict-signs row).
- M-6: answers outside the region, and region not clearly indicated (M-6 is in roadmap §5 but not in the catalogues wrong-region row).

**D9. Smaller tag gaps (judgement tags).**
- "Second objective (13)" omits M-14(d), a changed cost structure. M-10, M-18 and M-19 also re-price the objective but are tagged only as Parameter; say whether that is intended.
- M-35(d), how far a percentage in a constraint can rise before the income changes, is not under Parameter, and roadmap §2.6 has no variation that moves a constraint coefficient (only an objective coefficient, or a changed constraint given in full).

**D10. Minor, unrecorded in the M records.**
- M-16's printed sketch is not to scale (Q p16): one labelled vertex is drawn near (8, 8.5) instead of (10, 6), and line 1 meets the y-axis near 20, not 21.
- M-12(b): the scheme prints three mark codes for a 4-mark part.

## Confirmed

- The record's disagreements with the schemes: M-4(d), M-5(d) (best integer point is (7, 54), £233.50), M-6(b), M-9(a), M-14(a), M-31(a), M-38(b).
- Second optima in M-13 and M-15.
- Every entry appears in exactly one family; family entry counts, marks and current-pack column match in catalogues §6 and roadmap §4; 117 entries, 1444 marks; pack totals 18/128, 60/766, 39/550; AS and A level counts in §2.3 match the ID list.
- Every feature row's count matches the number of IDs it lists (completeness is D2, D3, D9).
- Among M entries, the A level ones that iterate are all except M-39.

## Checked and not checked

- Viewed: all 37 pages of L2.pdf and all 66 pages of L2m.pdf as images, with zooms where a symbol or line was in doubt. Page 1 of L2m carries no content.
- Solved M-1 to M-39 independently (vertex enumeration, integer search, Simplex pivots) and compared row by row with the record.
- Read in full: exam-record-legacy2.md, roadmap.md, catalogues.md, coverage.md, guide.md. Recounts by script over the four exam records' headings and index tables.
- C.pdf: only pages 4 and 15, as spot checks. Current-pack evidence for B1, D2 and D4 rests on the current record.
- Not checked: L1 and legacy 1 rows against their pages; the specification pages; textbook files and the §5 style table; whether L entries are tagged correctly in the feature rows beyond what a text scan of the records showed. Not opened: correction-register.md, other audit files, Git history, any decision or first-pass folder.

# DF audit, round 2: legacy pack (round2-legacy)

Fresh-context audit of `exam-record-legacy.md` against `L1.pdf` and `L1m.pdf`, and of the statements in `roadmap.md`, `catalogues.md`, `coverage.md` and `guide.md` that rest on them. Page codes as in the record (Q, S, R).

**Verdict: accept, no blockers.** 13 discrepancies (D1 to D13).

## Blockers

None. Every matrix, answer, value, crossing, mark, page locator, clause and family count for the 27 entries recomputes. No rule in the roadmap or catalogues is contradicted by a legacy entry.

## Discrepancies

### Printed defects missing from the record's table (and so from catalogues 9.3, "23 rows")

| No. | Entry, page | What is wrong | Correction |
|---|---|---|---|
| D1 | L-27(b), S p57 | The scheme gives probability 1 − p to the first player's strategy **II**, the row part (a) has just removed. The remaining rows are I and III. The record says only that the scheme "writes p and q only", so the slip is unflagged | Add a defect row: "II" should be III (I 2/5, III 3/5). Reword the record's note |
| D2 | L-20(b), S p47 | In the second player's working, the first player's remaining rows are labelled I and II (margin and both "plays" lines). They are II and III; row I was removed in (a) | Add a defect row |
| D3 | L-15(c)(i), S p36 | The unsimplified C2 gain is printed p − (1 − p) = 3p − 1. The first term should be 2p (entry 2). The record lists only the division signs on this line | Add a defect row |
| D4 | L-17(d)(i), S p41 | Graph not to scale: 4 on the left is level with 5 on the right, and −1 is drawn lower than 1 is drawn high. The optimum is drawn at about p = 0.62 on the p-axis; it should be p = 3/4 with value 1/4 | Add a defect row. The record flags only L-24's graph |
| D5 | L-18(c), S p43 and L-19(b)(i), S p44 | L-18: −2 is drawn about 3.4 units down, so the lower corner appears near 0.65, not 1/2 (the optimum is placed correctly). L-19: the two vertical axes have different scales and their zeros are not level | Add defect rows. L-6's scheme asks for the same scale on both axes, so these are poor models to copy |
| D6 | L-22(a), R p64 | The report says "no play safe solution" where "no stable solution" is meant | Add a defect row (J) |

If D1 to D6 are added, catalogues 9.3's "23 rows" changes. "None changes a final answer" stays true of the numbers, but D1 and D2 attach them to the wrong strategies; say so.

### Report errors

| No. | Location | What is wrong | Source and correction |
|---|---|---|---|
| D7 | Record L-9(b); catalogues 8.1 "Other player, three probabilities not used or not managed" (L-7, L-19, L-22) | A specific reported error is missing: partly remembered expressions that mix two set-ups, 7p + 3(1 − p) − 5(1 − p − q), scored no marks | R p61. Add to the record and add L-9 to the row |
| D8 | Roadmap 5, "Lines drawn correctly, wrong solution read from them: L-24" | Incomplete. Three other reports say the graphs were drawn and the wrong pair or point then chosen | R p62 (L-12, L-14), R p63 (L-17). List L-12, L-14, L-17, L-24. Catalogues 8.1 already has them |
| D9 | Roadmap 5, "'Dominates' and 'is dominated by' reversed, or no reason given": L-2, L-4, L-5 | None of the three reports either fault. They report a vague reason ("other strategies are better") | R p58-59. Reword to "or the reason is only that other strategies are better", as catalogues 8.1 does |
| D10 | Catalogues 8.1, three rows | Missing entries: L-25 (2 × 3 cut to 2 × 2; no column is dominated by another) under "Wrong line deleted"; L-13 (algebra errors in (b)(ii)) under "Algebra and bracket slips"; L-5 (a few ignored the dominance and used three lines, some successfully) under "Dominated strategy not removed" | R p65, p62, p59 |
| D11 | Record L-7(a); catalogues 8.1 "Play-safe strategies not named" (L-8, L-16) | The L-7 report says the missing explicit statement was about the **play-safe strategies**. The record drops that detail | R p60. Add it, and add L-7 to the row |

### Rules and lists

| No. | Location | What is wrong | Correction |
|---|---|---|---|
| D12 | Roadmap 2.4 and catalogues 4.2, list of entries where ties are accepted | Evidence missing: the L-8(a) report says candidates argued "correctly" that row 2 dominates row 3; those rows are 4, −2, −3 and −4, −5, −3, a tie in the third column | R p60. Add "L-8(a) (report)". It supports the rule |
| D13 | Record, "Ties" list; roadmap 2.8 | (a) L-21(b) is missing: with x = 3 both column maxima are 5. (b) Roadmap 2.8 says a "value or probability is given" for L-10(b) and L-21(b); both give the value only | (a) Add L-21(b). (b) Delete "or probability" unless another entry supports it |

## Attacked and held

- **Every game solved from the question page** by an exact-fraction script (row minima, column maxima, strict and weak dominance, value, all optimal strategies for both players). All agree. L-6 was tried at x = 1, 1.9 and −9.
- **Every listed trap crossing**, including "above the boundary", "on the boundary but lower" and "do not meet".
- **L-23:** all three first pivots recomputed and match. The printed final tableau is reached in two further steps from the s or t pivot but not from the u pivot (every pivot route searched).
- **Weak dominance:** L-19(a) by row II and L-20(a) by column II are ties; no legacy matrix has two identical lines.
- **"Take the middle crossing" is not a rule:** the roadmap's counterexample is right (crossings 1/2, 3/5, 2/3; optimum 1/2; no stable solution).
- **Optimal p strictly inside 0 to 1 in an unstable game with two strategies:** proved from the slope of the lower boundary at an end.
- **The 0 4 1 / 4 0 1 / 1 1 1 example:** saddle point, no dominance.
- **Counts:** 27 entries, 323 marks and every part mark; clause counts 6, 13, 17, 18, 25, 1; families 2, 0, 11, 7, 6, 1 with marks 11, 0, 137, 84, 73, 18; every legacy count in catalogues 6.3; every legacy chain in 6.2; 23 rows in the defect table.
- **All 23 listed printed defects are real**, as are the two slips noted for the L-6 report.
- **Report-error lists** in catalogues 8.1 and roadmap 5: every legacy entry named was checked against its report. Apart from D9, no legacy entry is wrongly listed; the other faults are omissions.

## What was checked and not checked

- Viewed as images: `L1.pdf` 18 of 18; `L1m.pdf` 65 of 65 (p1 has no content). Scheme pages 2-57 were viewed two to a sheet at 95 dpi. Zoomed at 220 dpi on parts of S p36, p37, p41, p43, p44 and p53.
- Read in full: `exam-record-legacy.md`, `roadmap.md`, `catalogues.md`, `coverage.md`, `guide.md`.
- Not checked: `C.pdf`, `Cm.pdf`, the textbook extracts, the specification pages, `cases.md`, `books-notes.md`, and any statement resting only on them. The correction register, other audit reports and Git history were not opened.

# DD independent audit — Linear programming

**Verification against main 125d395b.** No outstanding blocker confirmed in this pass. Coverage remains partial.

## Earlier findings on 2af7739e

The issues below have been addressed on main. The original findings and line references are retained for comparison.

## Blockers

1. **BLOCKER — The price threshold assumes the product can enter production.** `roadmap.md:86`, `catalogues.md:108`. H3 pp54, 56 ask about particular products. The generalisation fails at a zero ratio, which is in scope in L1 p45 Q41 and L1m pp79–80. At x = y = 20/3 let s, t, u denote the unused resources in order. The scheme gives P = 100/3 − 7t/6 − u/6. Taking the other tied row gives P = 100/3 − s/3 − 4t/3. Thus even the same non-basic column t has different prices. If unused resource two earns 5/4 per unit, the first rule predicts it pays to leave some unused, since 5/4 > 7/6. The second equation proves P + 5t/4 = 100/3 − s/3 − t/12, strictly worse for every t > 0. Check that a positive move is possible before inferring a tie or improvement. Otherwise re-optimise. The two H3 answers stand.
2. **BLOCKER — The integer method can stop short of the maximum.** `roadmap.md:190`, `catalogues.md:95`. L2 pp4–5 Q5(d), L2m p13 and H3 p45. Comparing vertices and nearby integer points alone reproduces the scheme's mistake. The continuous maximum is at (5,390/7). The scheme checks (5,55) and (6,54), but (7,54) meets all constraints and pays £233.50. For each feasible integer x the best y is the smaller of floor((420 − 6x)/7) and 90 − 3x, subject to the lower limits. Checking these gives the unique maximum at (7,54). The warning in §2.5 and the defect at catalogue line 307 are correct. The method selector needs a check excluding better points before declaring an optimum.

## Discrepancies

1. **DISCREPANCY — A limiting direction can have no second vertex.** `roadmap.md:87`. H3 p46 WE3.4 permits the whole ray y = 3, x ≥ 4. Vary the coefficient of x in the minimisation down to zero and every point on that ray minimises y. There is no neighbouring vertex tied with (4,3). The preceding ray test already covers this case.
2. **DISCREPANCY — L-45(a) is independently answerable.** `catalogues.md:300`, `exam-record-legacy1b.md:527`. L1 p49 does not say the two parts describe the same problem. The slack entries disagree with a correct calculation for (b), and L1m p87 does contain the elimination error. The qualification at `chains.md:587` is accurate.
3. **DISCREPANCY — C-11 has the same pivot choice as C-5.** `chains.md:338–344`. C pp12–13, Cm pp9–10. All three payoff rows tie at zero for v. Any of the three works. The global rule at roadmap line 157 covers this, but the chain's own notes only identify the probability misprint.

## Targeted second pass

Both blockers stand. For a literal new product in L-41, let z consume one unit of resource two and none of the others. Then 0 ≤ z ≤ t in the original slack notation. At price 5/4 the second certificate bounds profit by 100/3 − s/3 − t/12, strictly below the old optimum whenever z > 0. For M-5(d) I enumerated all 417 feasible integer pairs using 6x + 7y ≤ 420, 3x + y ≤ 90, 3x + 4y ≥ 120, x ≥ 5 and y ≥ 20. The two best payoffs are £233.50 at (7,54) and £232.50 at (5,55). L2m p13 misses the winner.

### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 36 roadmap lines and 35 catalogue lines containing all, only, never, always or level labels. Checked the range of 268 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. DD1–2 at AS, DD3–4 added at A level (7366 p22 and 7367 p29). Context alone does not make a graphical problem a Simplex task.
- [x] Rechecked selected marking conditions and consequential source errors. C-18 (Cm p21) follows the modified tableau for the second pivot but requires a non-negative objective row for the contextual E1. M-23 (L2 p23) has only three distinct unit columns for four constraint rows. The repeated 1 in u matters because there is no replacement fourth basic column.
- [x] Checked overlap where applicable. No Mechanics overlap applies.
- [ ] Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

## What I checked and did not check

- Read RUNBOOK §§1, 2, 8 and the severity addendum. All 46 hashes matched, 12 PDFs by local SHA-256 and 34 index or companion files by Drive SHA-256 metadata.
- Compared all 17 current chains, C-1–18, against C pp1–22 and Cm pp2–21 for givens, part order, marks and credit. Compared the 128 marks and ran the current Simplex calculations, including the tied game starts. Checked AS p22 and A level p29 against the labels. Examined the method and scope claims in roadmap and catalogues.
- Parsed all 99 legacy questions for part marks and numerical givens, including the separate L-59 variation. Checked scheme evidence for the listed major conflicts and reran numerical tableaux including L-41, L-51, M-13 and M-15. Reviewed the cited textbook defects in C4, H3, O14 and O30 and compared the representations with the case lists.
- Remaining limits — the legacy comparison was partly automated. I did not independently trace every legacy credit description, every small slip in the records, or every alternative pivot sequence. I did not visually review every page of L1, L1m, L2, L2m or the four textbooks for omissions. The coverage pass is incomplete. I did not read excluded material or change the topic.

## What I checked and did not check in the local verification pass

Retrieved 12 PDFs and rendered all 434 pages at reduced resolution to check readability by the PDF software. Every local PDF SHA-256 matched the committed manifest.

Compared 18 current entries (128 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. The revised roadmap covers integer optimality at line 195, a zero minimum ratio at line 90 and unbounded edges at line 91. The L-45 qualification is present in catalogues line 300. Chains line 345 accepts all three tied pivot rows for C-11.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.

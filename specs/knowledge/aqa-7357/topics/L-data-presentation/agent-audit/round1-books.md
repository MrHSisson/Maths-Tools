# L data presentation: round 1 audit against the textbooks (l-audit1)

Fresh-context audit. **Blockers: none. Discrepancies: 13. Verdict: accept**, with the corrections below.

PDF pages are pages within each file.

## Blockers

None.

## Discrepancies

Each stays in one or a few lines. D1, D2 and D5 give a wrong or rule-dependent answer, so fix those before anyone copies the row.

| # | Where | Finding | Suggested fix |
|---|---|---|---|
| D1 | H Ex15.2 Q6(i) (H p11) | The European side of the stem diagram has **49** leaves, although the question says 48. The median is **69**, not 70 (LQ 56.5, UQ 87 are right). "Counts 48 and 32 agree" is false (America's 32 is right). This printed defect is not listed. | Median 69; add the defect |
| D2 | PQ Q20(ii) (PQ p7); PQ Q13(iv); roadmap section 4 | Neither question names an outlier rule, yet both rows give "1.5 IQR rule" as a condition, and section 4 names only PQ Q10 as having no rule. For Q20(ii) the rule changes the answer: by 2 standard deviations (either divisor) 57 and 98 in A and 60 in B are outliers. (Q13(iv) gives only a box plot, so 1.5 IQR is the only usable test there.) | Say no rule is named; add the 2 sd result |
| D3 | PQ Q10 (PQ p3) | "6 is an outlier either way" holds for n against n − 1 only. By 1.5 IQR (quartiles 11 and 15, limits 5 and 21) 6 is not an outlier. | Add that sentence |
| D4 | PQ Q4 (PQ p1-2), PQ-D1 | "B only" holds when the touching bars are read as continuous classes (median 2.12, mean 2.31). Read as separate values 1-6, no diagram has its median below its mean (B: median 3, mean 2.81). The printed C is wrong either way. | State the reading |
| D5 | C MP11d, MP11e (C p31) | In the drawing data the point at 90 mph is at 45.4, not 46. Reading 45 gives 24, 8, 3, 5 (mean 68.4, sigma 12.3), not 24, 8, 4, 4 (68.2, 11.9). | Give 45 or 46 as a reading range |
| D6 | C Ex20C Q7a (C p19) | "The heights read cannot all be exact" is wrong: the bars are drawn at 5.6, 4.5, 3, 1.75, 1, 1. The real fault, not listed, is that they give non-whole numbers of calls (22.5, 8.75; total 84.25). | Reword; add the defect |
| D7 | C p4 and p15 | Unlisted: the same egg table is printed as 100 < x ≤ 120 ... in WE20.2 and as [100, 120) ... in WE20.8. | Add to books-notes |
| D8 | H p26 | Unlisted typo: "cumulative frequncy table". | Add |
| D9 | H E15.1 (H p8) | The row says "12 prices of mince pies"; the page says 0.5 kg of lean mince. | "lean mince" |
| D10 | Level tags | C Ex20C Q7c is AS, but skew and median below mean are tagged GCSE (J) elsewhere. C MP9b (probability from a histogram) is GCSE (J), but the level table makes it AS (J). PQ Q12 (estimate a frequency from a histogram) is AS (J), but the same ask is GCSE (J) (H Ex15.6 Q6(ii)). PQ Q12 also has two bars not drawn (35-40 and 60-75), not one. | Retag and recount |
| D11 | roadmap 2.4 | "On a percentage axis ... (PQ Q11, Q16)": Q16's axis is frequency (1000 candidates), not percentage. | Drop Q16 there |
| D12 | C Ex20C Q10 (C p19) | The example gives A's levels but not B's. It works only if B's nine 90s are on level 1 and the single 10 on level 2. | Name B's levels |
| D13 | All three case files | "The same ..." in "Given" usually means an earlier part of the same question, but rows are grouped by ask. Of 152 rows opening with such a back-reference, 63 follow a row from a different question by script (some of those still point correctly). Examples: H Ex15.6 Q6(iv); HR R.1 Q5A (follows the GDP stem diagram row, means the medal table); PQ Q13(iii) (follows PQ Q2); C MP10c. The referent is found only by question number. | Name the row: "As H Ex15.6 Q6(i)" |

## What was checked

- All seven SHA-256 starts and page counts matched.
- **All 107 pages** viewed as images: C 33, H 44, HR 13, HD1 2, HD2 2, PQ 7, PS 6; zoomed where in doubt.
- Question coverage against the pages: every worked example, exercise, mixed practice and review number and part in scope has a row. HR R.1 Q8, Q10, Q11 are in the K-sampling record, as coverage.md says. Nothing found missing.
- Numerical answers in the rows recomputed, by script or by hand, including Cambridge 20A-20E and mixed practice, Hodder 15.1-15.6, the review chapter and all 30 practice rows. Several graph, scatter, histogram, pie and stem diagram readings were taken from the PDF drawing data; other chart readings were judged by eye. Only the faults above were found.
- Data set claims recomputed from the Year 1 appendix tables (ages, helmet box plots, accident times, age against time). The Year 2 appendix was viewed, not re-extracted.
- Listed printed defects: the ones with a value or claim behind them were confirmed on the page or by recomputation (see limits).
- Counts: 408 rows, unique IDs, the group and level tables, and the 80 styles (each row in exactly one) recount correctly by script; calculator (53) and software (19) marks too.
- Claims attacked: the all / only / never and "neither book" statements (interpolation within a class, coding rule, divisor n − 1 in Cambridge, A2 against the L entry of chapters.json, two values on a 1.5 IQR limit) held. The page citations for the facts table F1-F22 were checked by text search and page views.
- The formulas in roadmap section 3 are right with the conditions given.

## Limits

- H-D4 (a World Cup score) and H-D12 (a league season) rest on general knowledge; they cannot be confirmed from these sources.
- Open, design, discussion and technology tasks have no single answer; their rows were judged for reasonableness only.
- Not every page citation in the roadmap and catalogues was checked one by one; nor was every cosmetic figure defect (labels, line styles) re-zoomed.
- Not opened: correction-register.md, other agent-audit files, Git history, any -first-pass folder, the online spreadsheet. The AQA specification was not a source. The E-further-trigonometry standard was only listed and searched.

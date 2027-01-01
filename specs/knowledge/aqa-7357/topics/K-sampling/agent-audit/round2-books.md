# K statistical sampling: audit round 2 (books)

Fresh-context auditor. Round 1, the correction register, Git history and the first-pass folder were not opened. Source codes as in [cases.md](../cases.md); pages are PDF pages.

**Verdict: accept. 0 blockers, 13 discrepancies.** D1 and D2 matter most: D1 must reach letter O, and D2 could make a marker reject a right answer.

## Blockers

None. No row, rule, formula or condition about sampling was found that would make a built K question wrong or impossible.

## Discrepancies

| # | Where | Finding | Suggested fix |
|---|---|---|---|
| D1 | books-notes, "Noticed in passing on the hypothesis testing pages, for O" | The list gives small typing slips but misses the worst faults in the chapter. **C p15, Worked example 22.9:** prints 0.0141 > 0.05 and does not reject H₀. P(X ≥ 116) for B(200, 0.5) is 0.01406, which is less than 0.05, so H₀ is rejected and the conclusion is the wrong way round. **C p15, "Common error" box:** both rules are reversed (it says do not reject when p < significance level, and reject when p > it); C p13 and p14 print them correctly. **C p21, Worked example 22.12:** P(X ≥ 48) printed 0.054; it is 0.0641 (the critical region X ≥ 49 is still right). All three were read on page images, C p15 also zoomed; values recomputed. Not a blocker here, because K sends testing to O and says its list is incomplete | Add all three, the C p15 pair first, and carry them to O |
| D2 | roadmap 4, "Designing a sample", step 2 | Allows systematic sampling only when there is a sampling frame. The folder's own rows use it with no list: H14 Ex14.2 Q7(vi) and (viii) (every nth car), Q13 (first chip each hour), Q14 (every nth tube). The naming table in the same section says "a list **or a stream**" | Add systematic under "No", for items that arrive in order |
| D3 | roadmap 1.1, first bullet under "Beyond the wording" | Says both books teach stratified, systematic, quota, cluster **and self-selecting** samples. Cambridge has no self-selecting sample, as roadmap 2.12 and catalogues 3 and 8.3 say | Limit "both books" to the other four |
| D4 | roadmap 3 (last formula row); catalogues F15 | HR p7 is cited for dividing by n − 1 "only when estimating a population variance from a sample", and for an "unbiased" estimate. HR p7 and p11 print neither: they define variance and standard deviation with n − 1, with no such condition. Only C p3 and p25 print it. This is a real difference between the books and is missing from both lists of differences | Cite C alone for the condition; add the difference, for L and O |
| D5 | roadmap 2.9 | Names H14 Ex14.2 Q5(i) and Cambridge Mixed practice Q2 as the two-stage cluster questions. Cambridge Exercise 22A Q2(c) (p10) and Q7 method A (p11) have the same shape | Add both |
| D6 | roadmap 2.12 | "Online and phone-in polls": no source mentions a phone-in. H14 p12 has an online survey and a text-in survey | "Online and text-in" |
| D7 | roadmap 2.4 table, second row | "Timing a sports team to estimate everyone's running time": H14 p9 is about young women only | Name the population |
| D8 | roadmap 7, last row | "The index asks for real data with technology": the chapter index (chapters.json) has no such statement. It is in the folder README, line 13 | Correct the source |
| D9 | cases-hodder, H14 Ex14.1 Q10; catalogues 5.3 | The page prints a "T" badge beside Q10 (H14 p7, zoomed). The row does not say so, and the count of technology rows (20, H14 17) leaves it out | Mark Q10; the counts become 21 and 18 |
| D10 | cases-hodder, HR R.1 Q8 | Gives one blank as the only cleaning issue in the Year 2 table's sex field. One record also pairs a usually male first name with F (HD2 p1, the record with 8 nights in hospital). It is a likely planted anomaly (J) | Add it, as a judgement |
| D11 | cases.md level rule against rows | The rule gives AS (J) to data cleaning, and to design rows that need the particular data set. H14 Ex14.1 Q4(viii) is in the cleaning group but is GCSE (J); PQ Q7(i) is a design row on that data set but is AS; H14 Ex14.1 Q8 (classing text) is AS (J) in a GCSE (J) group with no rule for it. No A2 or scope effect | State the exceptions or retag |
| D12 | books-notes, Cambridge defects (sampling pages) | Unlisted slip, C p3, Worked example 22.2(b): "the UK populations' attitudes" should be "population's" (zoomed) | Add as a minor slip |
| D13 | books-notes, other unlisted slips | HR p8, Figure R.10: the last stem is printed "88"; it should be 8 (the mean of 40 875 on HR p9 needs 80 and 89). Letter L. C p12: "68 out 100". C p15: the sociologist becomes "the scientist", and the note says "critical value" for significance level. C p17: "in sample of". Letter O | Add for L and O |

## What was checked

**Pages.** All 63 viewed as images at 95 dpi: H14 15, HD1 2, HR 13, HD2 2, PQ 1, PS 2, C 28. Both data tables were also viewed at 170 dpi; H14 p7, HR p8, C p3 and C p15 were zoomed at 200 to 220 dpi. The seven SHA-256 starts match.

**Rows against pages.** All 90 rows were read against their pages. No exercise question or part, discussion point, prompt, task part or practice question on sampling or data collection is missing. The list of review chapter items left to L is complete. Every Cambridge item in cases-cambridge.md is on the page stated, and none about sampling is missing from it.

**Recomputed independently, all agree with the rows:**

- The data set was parsed again from both appendices. They have 93 records each and differ in one distance wording and the sex column. The 92 printed ages and the 91 leaves match. All five reading-off claims are right.
- Every cycling figure: mean 29.7, median 22, mode 9; 34 under 18, 28 under 16, 42 aged 18 to 59, 15 aged 60 or more; distances (89 values, mean 5.4, median 2.0, 3.3 without the two extremes; 30 within 1 km, 33 within 1500 m); motor vehicles 44 or 45; nights, days, months and time bands; helmets 25 of 34, 25 of 30 and 4 of 15; blanks in each field; officer means 67591.2 and 67716.7.
- The editorial's 60% (54% or 59%) and 80% (37%).
- Sampling fractions 1/25, 1/10, 1/8 and 21/12500; stratified numbers for Ex14.2 Q8, Q9 and Q10 and PQ Q10, with their totals (60, 31, 82 against 80, 51 against 50) and the exact tie in PQ Q10; the 4, 6, 2 for HR R.1 Q10.
- Ex14.2 Q12 (92.4%, 81.2%, 93.4%), 309/361, and the train task (8 clean counts, mean 224.1, 7 over 200).
- The random-number range in Ex14.2 Q4, and the systematic sampling conditions in roadmap 3, including N = 90, n = 27, k = 3.

Open questions: each suggested answer was judged for sense. None is wrong.

**Counts.** By script: 90 unique IDs; the group, source and level tables match; every row is in exactly one style and every style count is right. The data set counts in catalogues 5.3 (29, 3, 7, 7, 44) are right.

**Rules and labels.** Every method definition, condition, advantage, book difference and page reference in roadmap 2 to 6 and catalogues 1, 3, 4, 6, 7 and 8 was compared with the pages. No tag contradicts the chapter index: K1 and L4 both have an AS page and no A2 addition.

**Printed defects.** All the coded ones (H-D1 to 4, R-D1 to 7, S-D1 to 3, C-D1 to 6) are real as described. The passing notes on C p12, 17, 19, 21, 24 and 25 are also right.

**Honesty.** Status lines and limits match what the folder holds.

## What was not checked

- Questions in HR that belong to L, and Cambridge's exercises 22B and 22C and testing questions: viewed, not solved. Only the printed numbers in Cambridge's testing examples were recomputed, so D1 and D13 may not be the full list.
- Cambridge's Exercise 22A and mixed practice sampling questions have no rows here, so there was no answer to check.
- Not in the files: the online spreadsheets, the CIA World Factbook data set, Cambridge's extra sheets, the AQA specification and any AQA large data set. PQ Q6 and Q7 were checked only as far as possible without the data set.
- The owner's open points (where GCSE ends, which large data set year) were not treated as faults.
- Website, tests and links were not checked.

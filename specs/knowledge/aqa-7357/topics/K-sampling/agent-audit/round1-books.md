# K statistical sampling: audit round 1 (textbooks)

Fresh-context audit of the folder against the seven source files. Nothing else was edited and nothing committed.

**Verdict: return for correction.** 1 blocker, 7 discrepancies.

## Blockers

### B1. The stratified rounding rule for a generator would accept a wrong answer

- Where: [roadmap.md](../roadmap.md) section 3, the sentence under the rounding table (either choose sizes that divide exactly, or accept every rounding that reaches the total).
- Fault: "every rounding" has no condition. On the numbers of PQ Q10 (39, 90 and 126 out of 255, sample of 50) the quotas are 7.647, 17.647 and 24.706. Rounding each up or down reaches 50 in three ways: 7, 18, 25; 8, 17, 25; and **8, 18, 24**. The third rounds the largest fractional part down and is wrong. The PQ Q10 row, the row of the table above the sentence, and PS p2 allow only the first two. Recomputed by script.
- Effect: a tool built on the sentence would mark 8, 18, 24 correct.
- Also: build rules for generators are out of scope for a knowledge base (audit-criteria section 1; decision runbook section 2).
- Fix: delete the sentence, or limit it to allocations that differ from nearest-whole rounding only where the total forces a change, taking the fractional parts nearest a half, with real ties both accepted.

## Discrepancies

| # | Where | Finding | Fix |
|---|---|---|---|
| D1 | roadmap 3, rounding table, "Several exact halves" | "Rounding every half up overshoots" is not always true. Quotas 2.5, 3.5, 4.4, 5.3, 4.3 (total 20) with halves rounded up give exactly 20 | Say it can miss the total, as in H14 Ex14.2 Q10(ii) |
| D2 | roadmap 3, systematic step row | The stated condition (N a multiple of k) is not enough when a fixed sample size n is taken. N = 90, n = 27, k = 3: stopping at 27 items, items 82 to 90 can never be chosen. Every member has chance 1/k when the whole list is run through | Say "run to the end of the list" (sample size then varies unless N = nk) |
| D3 | catalogues 8.3 "Simple random: HR p2 alone requires independence"; books-notes "Differences"; roadmap 2.6 | Not alone. The Cambridge table on C p9 says systematic sampling is less random than simple random because selections are no longer independent, which gives simple random sampling the same independence property. Recorded nowhere | Drop "alone"; add C p9 as a second place |
| D4 | roadmap 2.7 | Cites C p6 for a random starting point. C p6 (text, key point 22.4, example 22.5) gives none, as catalogues F6 itself says. Cambridge mentions a random start on C p4 | Cite C p4 |
| D5 | roadmap 2.3 and 1.1; cases.md level table; H14 P1 row | Tags disagree. cases.md tags sampling frames and the designing of sampling methods **AS**; roadmap 2.3 puts the frame under **AS (J)**, and H14 P1 (designing a poll sample) is **AS (J)**. The 1.1 phrase "sampling frames' companions" is unclear | Make one rule and follow it |
| D6 | catalogues 5.2, last paragraph | The list of question types Cambridge asks but K's rows lack leaves out picking sample members from a list of generated random numbers, skipping out-of-range values and repeats (worked example 22.3, C p5). The method itself is in roadmap 2.6 and section 3 | Add it to the list |
| D7 | catalogues 6, chart row | Says bar chart, vertical line chart and histogram are "asked to be drawn". H14 Ex14.1 Q6 asks only for suitable diagrams; the chart types are this folder's choice | Mark the types (J) |

## What was checked

**Pages.** All 63 viewed as images at 95 dpi: H14 15, HD1 2, HR 13, HD2 2, PQ 1, PS 2, C 28. All seven SHA-256 starts and page counts match. C p16 was also rendered with a second renderer: the raised circle in place of the not-equal sign appears there too, as books-notes says.

**Rows.** All 90 (H14 65, HR 11, PQ 14) recomputed or re-answered against the page. No wrong value or answer found.

- Cycling data: both appendices read from the text layer and compared. Ages, distances, helmets, nights, days, months, time bands, causes (44 of 92 motor vehicle), officer means, blanks and the DP2 percentages recomputed by script. The handwritten ages on H14 p3 and the stem-and-leaf leaves on H14 p4 match the data.
- Sampling arithmetic: Exercise 14.2 Q4, Q8, Q9, Q10, Q12, Q13, PQ Q10, HR Q10 and the train counts recomputed.

**Missing questions.** H14 Exercises 14.1 and 14.2, the chapter's discussion points and prompt, review Q8, Q10, Q11, the train task and PQ Q1 to Q10 all have rows. The other review items are L work. No missing question or part found.

**Counts.** Script check of the main-ask, level, row-kind, style and catalogue-section-2 tables, row ID uniqueness, style membership, the 20 technology rows and the per-group row headings: all agree.

**Cambridge.** The page and item list in cases-cambridge.md and coverage.md matches C p1-11 and p25-28.

**Printed defects.** H-D1 to H-D4, R-D1 to R-D7, C-D1 to C-D6 and S-D1 to S-D3 checked on the page; all present. S-D2 and S-D3 are judgements and are marked (J). The mark scheme does stop after Q6(ii). In passing, for O: the C p17 slip is real and 0.0397 is right.

**One unlisted slip, on a sampling page of C (no effect on K):** C p25, step 1 of the test method in the checklist, lacks "of" after "meaning". It sits in the hypothesis testing steps, so it belongs with O's list. Not counted above. No unlisted defect found that matters on H14, HR, PQ or PS.

**Tags.** K1 and L4 wording and the absence of an A2 addition match chapters.json. The GCSE (J) marks were not attacked, as instructed.

## What was not checked

- correction-register.md, Git history and any first-pass folder: not opened.
- The AQA specification, formula booklet, AQA large data sets, the online spreadsheet, the CIA World Factbook data and Cambridge's extra sheets: not in the sources.
- Hypothesis testing questions (C p12-24 and the testing items of mixed practice) were read but not solved (letter O).
- Review chapter items that belong to L were read but not solved, apart from R-D2.
- The two data set appendices were compared value by value from the text layer, not cell by cell by eye.
- The reader, spec-map tests and vitest were not run.

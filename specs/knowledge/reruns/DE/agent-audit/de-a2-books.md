# DE audit, second round: books and rules (de-a2-books)

Independent round. No other agent's report, correction register, first-pass draft or Git history was opened.

**Verdict: no blockers. 10 discrepancies.** No stated textbook result (time, path, float, peak, cost) was found wrong. One rule needs a condition (D1).

## Blockers

None.

## Discrepancies

| # | Where | What is wrong | Evidence | Suggested correction |
|---|---|---|---|---|
| D1 | roadmap §3.5, "Unknown duration" | "T is unchanged while the duration is at most LF − ES; non-critical while strictly less" holds only if the activity has float at the duration used to find its LF (T is then set by other routes). If it is critical there, LF was set by its own duration, and shortening it may lower T or leave it critical | Random test: 0 failures of 15 700 when the activity had float; for critical ones the first half failed 6 904 of 24 300 and the second 5 431. Smallest case: B (5) → C (1) → D (1), T = 7. D has LF − ES = 1; at duration 0.5, T is 6.5 and D is still critical | Add: "provided T and LF are fixed by the other routes (the activity has float at the value used, or treat T as the longest route that avoids it). If it is critical at that value, use the shortening row" |
| D2 | books-notes, "Implied predecessors" row | The list is incomplete, though it reads as the full list. Missing: O13 p2 table (A listed for D and E, already implied by C); O29 p18 assessment Q3 table (I listed for K, implied by J); O29 p17 Q1 network (B→E, C→F); O29 p17 Q2 network (A→C, D→H); C5 p20 Mixed Q9 network (I→L) | Implied-arc script over every transcribed table and network, then each page viewed again | Add these five. Also change "one network" in roadmap §3.1 to "several networks" |
| D3 | books-notes conventions, "O13 p3 remarks on the omitted direct arcs"; roadmap §3.1 cites O13 p3 for the rule | O13 p3 makes no such remark. Its figure just leaves out A→D and A→E, although the p2 table lists A | Page viewed at high resolution | "O13 p3 leaves them out of the figure without comment" |
| D4 | cases.md, O13 p18 row; books-notes defects | An unrecorded printed defect. In the cascade diagram F runs under all of A, B and C (four equal units), but the histogram shows F in only the first three columns, so column four is 2 people short | Figure enlarged; text gives F 2 people | Add a defect code. The row's 8 → 6 result still holds from the cascade diagram |
| D5 | cases.md, O13 p11 Ex 2 and p14 Ex 4; C5 p9 WE5.6 | "Given: Table" is wrong. All three give a network; Ex 2 and WE5.6 have the boxes already completed. WE5.6 does not ask for passes (it asks for path, floats and changes). "G reaching 52 / G 28 → 52" is unclear | Pages viewed | "Completed network, 11", "Network, 8", "Completed network, 7". Reword: "G's duration changed from 13 to 28: project 52, up 6" |
| D6 | books-notes O29-D2 | "31 days works with every latest finish moved 2 days later" understates the case. With that same movement 29 days already works, because E may then finish at 21. No 8-worker timetable exists with every latest finish moved 0 or 1 day | Exact search, chain B-D-F-H kept | "Within the boxes shown, or with latest finishes 1 day later, 8 workers is impossible; once E may run to day 21, 29 days works, so 32 is not the minimum" |
| D7 | books-notes O29-D1 | The bracketed list of unexplained starts omits p10 chart iii: E starts at 18, when nothing shown finishes | Chart enlarged | Add it |
| D8 | roadmap §3.6 | It does not say how to read what is certainly or possibly in progress at a given time, though H4 p11, O29 assessment Q4(c) and Q5(a) teach or ask it. The certain case appears only as a workforce bound in §3.8 | Pages viewed | Add: certain between latest start and earliest finish (if that gap exists); possible anywhere between ES and LF |
| D9 | catalogues §5 | Styles are assigned unevenly. S2 (table) includes C5 Mixed Q3, a given dot network. S3 (given network) includes O13 pp5-6 Ex 1, a table. S3 omits O13 p14 Ex 4, H4 4.3 Q9, O29 29.1A Q2b-d, 29.2B Q2 and assessment Q1. S2 omits C5 Mixed Q2, Q5, Q10 and O29 29.1B Q1-Q4, 29.2B Q1, Q3, Q4, assessment Q7 | Rows compared with pages | Move or add these. No total depends on them |
| D10 | roadmap §3.7 and catalogues §4, histogram conventions | C5 p12 Key point 5.9 also says critical activities usually go along the bottom, and horizontal gaps are allowed. These appear only in side notes (C5-V1, 5B Q1), so "no holes" could be read as banning a period with no workers | Page text | Add both to §3.7 |

Minor: books-notes gives shared float as C5 pp8-9; it is on p9. O29 p14 Review Q1 draws the Start arrow to B only, with A and C unattached (not recorded). Roadmap §2 cites only C5 p3 for "enough workers"; O13 p2 says it too.

## Checked

**Pages.** All 80 pages viewed as images (C5 21, H4 17, O13 22, O29 20). Viewed again larger: C5 p9 and p20 (network); H4 p15; O13 pp2, 3, 7, 11, 12, 14, 17, 18; O29 pp8-10, 15, 19 (charts) and pp14, 17, 18, 20.

**Records.** cases.md: 147 rows. Every numerical table, network and chart was transcribed from the page and solved by my own script or by hand, then compared: all results agree. Resource results were searched exactly with a constraint solver, unsplit activities, including:
- C5: 48 with 4 workers; 5B Q6 13, 21, 13, 20; 5B Q8 17 and 14; Mixed Q9 63; Mixed Q10 minimum 16.
- H4: Ex 4.3 £1100; 4.2 Q1 £100 and £410; Q2 54 weeks, £81 000; Q3 £500 and £2100; 4.3 Q1 7.5, Q3 3.5, Q9 10.
- O13: 13.2 Ex 3 £200; 13.2B Q1 £350; Q4 33, 31, 32.
- O29: every levelling answer in cases.md, and the claims in O29-D3, D4 and D5 (11 unsplit; 8; 100).

**Printed defects.** Every coded defect in books-notes was seen on its page and is real. O13-D5: 28 as drawn, 29 with D→H.

**Other files.** chapter-ends.md read against the pages, marks included. books-notes.md, and the book-based parts of roadmap.md and catalogues.md, read line by line.

**Rules.** 40 000 random networks (2 to 8 activities, ties, several paths, whole and fractional durations; 10 000 allowed zero durations). No failure in: T = longest route; float never negative; critical = on a critical path; tight-arc rule; first ES 0; delay, equal-to-float and above-float rows; shortening and "every critical path"; dropping an activity; both new-rule formulas; two-change bounds; implied arcs; all-earliest and all-latest schedules. The "sum of critical durations" rule fails with zero durations (568 of 10 000), which its "positive durations" condition already excludes. Two-change effects exceeded the sum of single effects in 1 059 of 40 000, as stated.
1 500 random resource networks (3 to 6 activities, 0 to 3 workers each, quarter-unit durations): worker and time lower bounds, staffing by the histogram, area, and one-worker time all held; the worker bounds together were too low in 371 and the time bounds in 466, as stated. The coverage.md costing example gives 42 and 40 as stated.

## Not checked

- The exam records, and any C- or L- statement in roadmap, catalogues, condensed or guide (outside this part).
- Splitting, and the "most urgent first" and critical-path-to-one-worker claims, were not retested at random.
- RUNBOOK.md was not read. The specification pages were not opened, so clause wording and AS/A-level labels were not checked.
- Transcriptions were made once, by eye; only the pages listed as viewed again were read twice.

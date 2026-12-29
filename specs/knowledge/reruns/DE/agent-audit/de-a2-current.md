# DE audit, round 2: current record, scope and the summaries resting on them (de-a2-current)

Fresh context. No other audit report, the correction register, Git history or old drafts were opened. Q = C.pdf, S/R = Cm.pdf.

## Blockers

None found.

## Discrepancies

| # | Where | What is wrong or missing | Evidence | Suggested correction |
|---|---|---|---|---|
| 1 | roadmap §3.5 table and §4 row "one delay or overrun" | They give only the effect on T. C-6(b) asks for the effect on the earliest start and latest finish of other activities. "Compare with that activity's float" does not answer it: G (6 to 15, duration 4) has float 5, so T stays 30, yet the earliest starts of I and J change | Q p9, S p10; recomputed: I 12 to 14, J 10 to 14, latest finishes of I, J and both times of K unchanged | Add a row: with the overrun within float, T and the latest finishes of all following activities stay the same, but the earliest starts of following activities can rise (and latest finishes of preceding ones can fall, for example C 11 to 7). Redo the passes when box times are asked. My script: following latest finishes never changed in 20 000 random networks |
| 2 | roadmap §3.5, "Several changes at once" | "The increase is at least the largest single effect" holds only when every change is an increase. With one duration raised and another cut it fails. coverage.md correctly says "two increases" | My script: false in 6 842 of 20 000 mixed changes | Say "Several increases at once"; for a mixture, recompute |
| 3 | roadmap §§3.5, 4 | The clock-time and deadline part of C-15 has no method line: finish = start time + T; latest start of a second chain = (finish of the main project) minus (length of the chain), then add to the start time | Q p22, S p16: 25 - 19 = 6, 6:36 pm | Add one row to §4 |
| 4 | catalogues §2 and current index, DE3 | DE3 is left off C-1, C-15 and C-16, though the scheme needs float (C-1(b), M1), critical or zero float (C-15(b)(i), E1F) and a comparison of the critical activities (C-16(b), second M1). C-12(b) also uses a float, but amending the network is allowed instead | S p2, 16, 17 (C-12: S p13) | Tag DE3 on C-1, C-15, C-16; count becomes 12 of 16 (13 with C-12). (J) labels, so no scope change |
| 5 | catalogues §8 "a successor's earliest start used where its latest start is needed: C-7 report"; roadmap §3.2 "(C-7 report: ...)" | The report says only that 17 was given instead of 18. The cause is this folder's inference (17 is also the duration and latest finish of B) | R p20 (printed as 6) | Mark the cause (J) |
| 6 | C-2 report line; catalogues §8 Passes | The report's reason for losing marks in (a)(i) is left out: misapplying the forward and reverse passes, not just slips | R p19 | Add to C-2 and to §8 |
| 7 | C-5 report line; catalogues §8 Claims | The usual failures in (c)(ii) are left out: a situation in which the claim would not be true, or an incomplete or confused description | R p20 | Add |
| 8 | C-9 report line | Left out: wrong critical activities in (a)(ii) usually followed from wrong times in (a)(i) | R p21 | Add |
| 9 | C-8 report line, "many chose option 3" | The report gives no quantity for that choice; it says students were caught out by it | R p20 | Drop "many" |
| 10 | C-14(c)(ii), "(read as only two) (J)" and "The question does not say only" | The reading is not a judgement: the scheme's own instruction says "only having two members" | S p15 | Cite the scheme instead of (J) |
| 11 | catalogues §6, C-15 sequence | (b)(ii) is coded MT, but the mark needs a clock time with pm, which is code PP (used once, for (c)(ii)) | Q p22, S p16 | Code (b)(ii) as PP, or note it |
| 12 | roadmap §3.8, §5 | Not stated: in all three current levelling asks (C-4(c), C-8, C-14(c)(ii)) the worker limit is given and the time grows (60 to 96, 45 to 50, 60 to 66). None asks for levelling within the original time, and C-8 calls the longer schedule "correctly levelled" | Q p7, 13, 20; S p7, 11, 15; recomputed | Add one sentence, so that "levelled" is not read only as "within float" |
| 13 | current record, Limits: "One builder, no second check yet" | Contradicts its own status line (audited once) | the file | Update |
| 14 | current record, "Series, year and level": "The AS page footer shows version 1.2" | It is the page header, and only on AS p2 | AS p2 | "header" |

## Checked and found right

- **Scope.** DE1 to DE4 on the AS pages (printed 22-23), DE1 to DE6 on the A level page (printed 30); wording in roadmap §1 matches. DE5 and DE6 are A level only. C-17 is DB2.
- **Every network** (C-1 to C-7, 9, 12, 14, 15, 16) was transcribed from the page images, not from the record, and run through my own script. All earliest starts, latest finishes, minimum times, floats and critical paths in the record agree, and agree with the scheme figures. C-10, C-11, C-13 and C-17 (6500, unique tree) done by hand.
- **Changes.** C-1 (22 up to 4 extra; 23, 24, 25), C-6, C-7 (47, BEGJK), C-9 (J saves 2; B, F, H, L save 1; others 0), C-12 (42), C-16 (B 15, E 14, H 15, K 16, others 17).
- **Histograms.** C-4 and C-14 heights and total work (292, 118); exhaustive search gives 96 and 66; the listed scheme schedule and both alternatives are valid. C-8: all four pictures read at zoom; only the second keeps durations and earliest starts.
- **Marks and locators.** Every mark code, part mark, total, page reference and percentage claim, 17 entries; totals 88 and 85.
- **Printed defects.** All listed ones are real (6/7 swap; C-6 marks 2 and 3; bottom-row conflict; the unclear clause on S p15; turned figure; duplicated wording; report full stop; C-15 report wording).
- **Counts.** Clause counts as tagged, family marks (3, 8, 27, 15, 14, 18), action-code counts, condensed families, 17 of 85 marks needing DE5 or DE6, 6 levelling marks.
- **Roadmap rules** retested on 20 000 random networks with my own code: one increase, one reduction, new precedence after a finish or after a start with a wait, and critical durations adding to T exactly when there is one critical path. No failure.

## Coverage

Viewed as images: AS.pdf 1-2, spec.pdf 1, C.pdf 1-24, Cm.pdf 1-21 (p1 blank): 48 of 48 pages. Zoomed at 160 dpi: Q p1, 10, 13, 14, 23; the other pages were clear at 90 dpi. Read in full: exam-record-current.md, roadmap.md, catalogues.md, condensed.md, coverage.md, guide.md.

Not checked: textbook and legacy pages, and every statement, count or citation that rests on them; the resource-bound tests, the cost counterexample and the splitting claim in coverage.md; exam-record-legacy.md, cases.md, books-notes.md and chapter-ends.md were not opened.

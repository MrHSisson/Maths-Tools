# DE audit, part BOOKS (C5, H4, O13, O29, cases, books-notes, chapter-ends, book-based statements in roadmap and catalogues)

Auditor: de-a1-books. Fresh context. Nothing edited except this file; nothing committed.

**Verdict for this part: no blockers. 7 discrepancies (1 is wrong maths in one textbook result; the rest are smaller).**

Page numbers are PDF positions.

## Blockers

None found.

## Discrepancies

### D1. O29-D5 is wrong: 90 minutes with 8 workers is impossible on the chart shown
- Where: books-notes.md "Read first" row O29-D5; cases.md O29 assessment Q6 row ("the 8-worker answer depends on precedences not shown").
- Claim: "90 is possible with only the critical chain assumed".
- Page: O29 p19, chart viewed. The float boxes give each activity a latest finish (A 30, D 45, E 75, G 90; the rest are critical).
- Working: exhaustive search inside those windows with 8 workers finds no 90-minute timetable, even with no precedences at all. By hand: the 6-worker activity fills 0-15, so A (4 workers, latest finish 30) runs 15-30. D (2, latest finish 45) cannot join A and C (4+4+2 = 10), so runs 30-45. E (4) then has no 20-minute slot by 75: it cannot overlap F (4+5 = 9), cannot precede F beside A or D, and cannot follow F (60 + 20 = 80).
- 90 is reachable only if A runs past its latest finish, that is, if the chart's floats are ignored.
- Correction: "Within the float shown, 8 workers cannot finish in 90 whatever the precedences; the minimum is longer, and its value depends on assumptions about the hidden precedences." (If every latest finish may move by the same amount, with only the critical chain assumed, it is 100: a shift of 5 gives nothing, 10 works.)

### D2. O13 13.2B Q4: the 32-hour reading is not supported
- Where: cases.md row 13.2B Q4; books-notes.md O13-D4 ("31 and 32 hours are both defensible").
- Page: O13 p15. The delay of the second half is optional ("can be delayed").
- Working: second half made to wait for F **and** precede H gives 32. Preceding H without waiting for F gives 31. Waiting for F without preceding H gives 31.
- So "if the second part must precede H it gives 32" is false as written. Correction: the answer is 31 whether or not the second half must precede H, because it need not be delayed; 32 arises only if the delay is forced as well.

### D3. C5 5B Q6 row omits that the Gantt chart is a latest-start chart
- Where: cases.md, C5 Exercise 5B Q6.
- Page: C5 p14. The dashed, shaded float is drawn before the bars of P and R.
- A reader who takes the bar starts as earliest starts builds a wrong table. Add "latest-start chart (float before the bar)" to the row.

### D4. C5 WE5.9 row has the wrong unit and is garbled
- Where: cases.md row "p12 WE5.9": "effect of G needing fewer days (11)".
- Page: the project is timed in minutes; the duration of G is reduced to 11 minutes.
- Correction: "effect of reducing G's duration to 11 minutes".

### D5. Wrong page number
- Where: books-notes.md, "Algorithms and working conventions", speeding-up bullet: "two O13 questions (p11 Ex 3, p15 Q1)".
- Page: Ex 3 is on PDF p12 (cases.md has p12, correctly).

### D6. Printed features missing from books-notes and cases
- C5 WE5.8/5.9: one activity needs **no workers** (it takes time but no staff, and it is critical). No file in the folder records this variation (searched for "no workers", "0 workers", "zero workers"; the only attention-free case noted is H4 4.2 Q6). It matters to any generator and to "critical activities go along the bottom of the histogram". Add it as a variation.
- Printed predecessor lists that contain redundant (implied) predecessors, under an "immediate predecessors" style heading: O13 assessment Q9 (two cases) and O29 29.2B Q4 (one case); O29 assessment Q8's network also draws redundant arcs. Not listed among the printed traps. Worth a line, since roadmap §3.1 says only immediate predecessors are drawn.

### D7. roadmap §4, "can n workers finish in time": the "cannot" method is incomplete
- Where: roadmap.md §4 table: "to show they cannot, use a bound or show which activities are forced to overlap".
- The roadmap's own §3.8 says bounds, forced overlaps included, need not be enough (confirmed by my random tests). In those cases a case-by-case argument is needed (D1 is an example). Add "or argue through the possible placings".

## Minor, not counted
- catalogues §2, DE4 textbook locators (C5 pp9, 14-18) leave out effect-of-change work on p5 (WE5.5), pp7-8 (5A Q8) and p12 (WE5.9).

## What passed

- **cases.md results.** Recomputed for C5, H4, O13 and O29 by script from data read off the page images; apart from D1-D4, the results in the rows I checked agree. Includes: C5 mixed Q10 (16 h is achievable, and by exhaustive search is the minimum); H4 Ex 4.3 £1100 (cheapest by exhaustive search), Ex 4.2 Q1-Q3 costs, the H4 4.3 schedules; O29 Gantt and histogram results.
- **Counts.** 147 rows (C5 36, H4 34, O13 43, O29 34); the question counts in the header; each row label appears in catalogues §5 (matched by count per book).
- **Printed defects** checked on the page and real: O13-D1, D2, D3, D5; H4-D1; C5-D3; O29-D1, D2, D3, D6.
- **roadmap §3.5 change rules** (every single-change formula, the bounds for two changes, removal of a precedence, both new-precedence formulas, unknown duration): no failure in 20,000 random networks. "Critical durations sum to T exactly when there is one critical path": no failure.
- **§3.6 to §3.8**, 600 random networks of 3 to 5 activities: implied arcs change no time; all-earliest and all-latest schedules obey precedence while mixed choices need not; histogram area = work; the time bounds never exceeded the true minimum and were often not attained; fewer workers than the peak often caused no delay; splitting sometimes helped, never hurt.
- **Speeding up:** both named short cuts fail on some random networks. The hand-built five-activity counterexample in coverage.md is correct (42 against 40).

## What I checked and did not

Viewed: all 80 textbook pages as images (C5 21, H4 17, O13 22, O29 20). Read in full: books-notes.md, chapter-ends.md, cases.md, roadmap.md, catalogues.md; the part of coverage.md on rule tests.

Not done or limited:
- Drawing-only rows (network, Gantt or histogram with nothing numerical) were checked by eye, not by script. Printed O13 p7 Ex 2 node values were not re-scripted separately from the row's result.
- The "staffable by n workers exactly when the histogram never exceeds n" statement was checked by argument (interval scheduling), not by test. The claim that a simple priority rule can fail, and the lower bounds on the number of workers (as opposed to time), were not re-tested by random networks.
- roadmap §5 to §7 and catalogues §3, §4, §6, §8: only the statements resting on textbooks were checked. Every exam-entry claim (counts, marks, families, report errors, specification pages) belongs to other parts and was not checked.
- catalogues §5 style assignments are judgements; spot-checked only.
- chapter-ends.md was read against the pages as I viewed them; not scripted.
- Not opened: correction-register.md, other agent-audit files, Git history, first-pass or old draft folders.

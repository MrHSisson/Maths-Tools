# DE: check of the changed lines (independent audit round)

Scope: the diff 9a0a20d3..HEAD of `specs/knowledge/reruns/DE` (without correction-register.md and agent-audit/) and `api/_knowledgeTopics.ts`. Nothing else was edited or committed.

## Result

No blocker. 2 discrepancies, both in the new late-start text of roadmap §3.5. The other changed lines that could be checked against a page are right.

## D1. A fixed-clock late start can leave critical activities on no critical path

Location: roadmap.md §3.5, table rows "k equal to float" and "k greater than float" and the fixed-clock bullet, read with §3.3, §3.4 and the §4 "critical paths" row.

With D held by a clock time (duration unchanged), D's earliest start is no longer the earliest finish of a predecessor. Once the delay reaches the float, D has float 0 but no arc into it is tight, so no start-to-end chain through D adds to T.

Working, on the network the paragraph cites (C5 p9 WE5.6, read from the page):
- "Not before minute 26": T = 46. D and F have float 0. The only critical path is B-C-E, so D and F are critical and on no critical path.
- "Not before minute 27": T = 47. Only D and F have float 0. No chain adds to 47 (D-F is 20), so there is no critical path at all.

So "every new critical path goes through that activity" does not work for this meaning, and §3.4's method does not reach D. Random networks (60 000 trials): with the fixed-clock meaning and k > float (or a critical activity delayed), there was no critical path in every case; with k = float, the delayed activity was critical and on no critical path in every case. With the added-duration meaning, rows 2 and 3 held in every case.

Suggested correction, in the fixed-clock bullet: "The critical-path statements (rows 2 and 3, §3.4) are for the extra-duration meaning. With a fixed clock time the delayed activity can have float 0 while no chain from a start activity adds to T, unless the wait is counted in the chain."

## D2. "the earlier activities' latest finishes are not [the same]" is too strong

Location: roadmap.md §3.5, lead sentence of "Two meanings of a late start".

They can differ; they need not. In the random test, with the delay within the float, every preceding latest finish was the same under both meanings in 1 263 of 2 280 cases with predecessors (at the float: 1 249 of 2 602). A start activity is the simplest case. Also, the fixed-clock bullet's "A's latest finish stays at 26" holds for a delay within the float only: beyond the float, the fixed-clock meaning raised some preceding latest finish in every case with predecessors (minute 27 above: A's goes from 26 to 27).

Suggested correction: "...the earlier activities' latest finishes can differ." Optionally add to the second bullet: "(a time beyond the float raises T, and then earlier latest finishes can rise)".

## Checked and correct

- roadmap bullet 1: the WE5.6 page shows the added-duration treatment; T 46 to 47 and A's latest finish 26 to 24 recomputed. A wait of 2 gives T 46 and A 24.
- roadmap bullet 2: minute 26 gives D's latest start 26 and A's latest finish 26, T 46.
- Table row "Other times": following latest finishes unchanged; following earliest starts can rise; preceding latest finishes fell only under the added-wait meaning (random test). Both meanings give the same T, max(0, k − float) more, in every case.
- No other line in roadmap, coverage, condensed, guide, chapter-ends, books-notes or cases that was searched for late starts and delays contradicts the new text, apart from D1. coverage.md's tested rule is about a longer activity only, which fits.
- O13-D2 removal: O13 p10 prints (11 − 3) − 5 = 3, which is valid. The cases.md mention went too.
- O29-D3 removal: O29 p10 does not say splitting is needed. Starts A0 B1 C1 D4 E4 F7 G7 H12 I14 stay inside the chart's float boxes and peak at 11. The fact is kept in cases.md.
- L-9 (S p19, network Q p16): both 6-worker schedules exist at 27 days; 26 is impossible; C at 12 with E at 7 is impossible. The chains.md and exam record wording agrees.
- L-31(e) (S p59-60, table Q p46): 2 helpers need 48; B then C after A with F from day 28 is feasible.
- L-21(d)(ii) (S p42): "OE" is printed; 31 is the least with two workers (record's durations).
- L-32(f)(ii) (S p61): the scheme prints two lists; read as an allocation it is not wrong. Removed from both exam-record-legacy.md and chains.md, and catalogues.md now says the list need not be in time order.
- C-8 (Q p13): the four choices agree with the new catalogues wording (option 2 keeps durations and starts nothing early).
- C-15(c) (Q p22): "spring rolls" is right.
- styles.md: chain 6 is the one with times already given.

## Coverage

Pages viewed: C5 p7-9 (p9 network also zoomed); O13 p10; O29 p10; C p13, p22; L1 p16, p46, p48; L1m p19, p42, p59, p60, p61.

Not checked:
- The status-line claims ("1 blocker, 10 discrepancies", "including one blocker", "checked later" in chains.md and styles.md, and coverage.md's account of what the later audit did and did not do): they rest on records this check was told not to open.
- L-21's network and durations were not re-read from the question page.
- Unchanged text was read only where it bears on a changed line.

Disclosure: one of my searches matched all `*.md` files and printed two lines of correction-register.md (the row about the O29 p10 question and the line saying two book faults were removed). I did not open the file, and the findings above rest on the pages and scripts.

# DE textbooks: sequence, definitions, conventions, warnings

Status: two agent audit rounds and an agent check of the chains, no blocker found in any; findings applied, the last fixes not yet checked. No person has approved it.

Sources and page convention as in cases.md: C5, H4, O13, O29, PDF page positions (printed page: H4 = PDF + 57, O13 = PDF + 408, O29 = PDF + 884; C5 shows none).

## Read first: printed defects and traps

| Code | Where | What is wrong | Effect |
|---|---|---|---|
| O13-D5 | p17 Review Q3 | The network omits an arrow (D to H). As drawn, H can start at 9, not the printed 17, and the project takes 28, not 29 | Do not reuse the figure as printed; adding D→H reproduces every printed value |
| H4-D1 | p12 Ex 4.6 | The area bound 59 ÷ 15 is called the smallest possible number of workers; the margin note says 6 are in fact needed | Present the quotient as a lower bound only |
| C5-D1 | p2 Key point 5.1; p16 checklist | In an activity-on-node network the arcs are said to represent events | Wrong for this convention: arcs show precedence (J) |
| C5-D2 | p5 WE5.5 | The worked solution display is cut off at the right edge in this extract | Extract defect |
| C5-D3 | p18 Mixed Q6b | The longest delay to G depends on the unknown x when 3.6 < x < 4; a single value (0.4 h) holds only for x ≤ 3.6 | Under-determined question |
| C5-D4 | p15–16 Ex 5B Q8d | "Hours saved" with 5 workers does not say compared with what (4 workers is the likely reading, J) | Wording |
| H4-D2 | p13 Ex 4.3 Q3(ii)(a) | It asks which activity is resourced below its maximum without saying clearly what the maximum is | Wording (J) |
| O13-D1 | p7 Ex 2 | A node is mislabelled in the first network (B shown as A) | Figure slip |
| O13-D2 | p10 13.2 Ex 1 | The note's float calculation for E has its terms in the wrong order; the value 3 is right | Misprint |
| O13-D3 | p15 13.2B Q1, Q2 | A predecessor list is punctuated "E.F" instead of "E, F" | Misprint |
| O13-D4 | p15 13.2B Q4b | The split activity's second half has no stated successor or deadline, and its wait for F is optional | 31 hours, since the second half need not be delayed; 32 arises only if it is made to wait for F and must also precede H |
| O29-D1 | pp8–10, p18–19 and other Gantt-only questions | Precedences are not shown, and in several charts activities have earliest starts at times when nothing shown finishes (p8 E at 9 and G at 13; p9 chart i H at 15, chart ii C and D at 3; p10 chart iii E at 18) | Finish-to-start precedence among the bars cannot explain these charts; levelling answers depend on unstated rules (J) |
| O29-D2 | pp8–9 29.2 Ex 1c | The answer is 32 days with 8 workers, delaying a critical activity by 3 days. With the latest finishes shown, or moved 1 day later, no unsplit 8-worker timetable exists (chain B-D-F-H kept in order; exhaustive search). With latest finishes moved 2 days, 29 days already works, because E may then run to day 21. E's dashed box stops at 19, but no activity shown explains that limit | The printed value is not shown to be the minimum |
| O29-D3 | p10 29.2A Q2b | It implies splitting activities is needed to get down to 11 workers; 11 is reachable with every activity unsplit (starts A0 B1 C1 D4 E4 F7 G7 H12 I14) | Wrong premise |
| O29-D4 | p19 assessment Q5b | The formula bound is 5 people but the true minimum within the chart is 8 | Not an error; do not treat the bound as the answer (J) |
| O29-D5 | p19 assessment Q6c | With each activity kept between the earliest start and latest finish shown, and not split, 8 workers cannot finish in 90 minutes, whatever the precedences | The new minimum is longer and depends on precedences not shown (100 if only the critical chain is assumed and every latest finish may move by the same amount) |
| O13-D6 | p18 Research | In the cascade diagram F (2 people) runs under all of A, B and C (C is twice as wide as A), but the histogram shows F in only the first three of its columns, so the fourth column is 2 people short | Use the cascade diagram; the peak can still fall from 8 to 6 (J) |
| O29-D6 | p16 | The chart's name is misspelt twice ("Gannt") | Typo |
| C5-V1 | pp11-12 WE5.8, WE5.9 | One activity (E) needs no workers: it takes time and is critical but adds nothing to the histogram | A variation, not an error; critical activities need not all appear along the bottom of a histogram |
| Implied predecessors | O13 p21 assessment Q9 (two cases); O29 p13 29.2B Q4 (one); O29 p20 assessment Q8 network (redundant arcs); O13 p2 table (A listed for D and E, already implied by C); O29 p18 assessment Q3 table (I listed for K, implied by J); O29 p17 assessment Q1 network (B to E, C to F) and Q2 network (A to C, D to H); C5 p20 Mixed Q9 network (I to L) | Lists headed as immediate predecessors, or a drawn network, include predecessors already implied by others | Times are unaffected; a trap when copying a list |

Also minor: O13 p1 has a small wording slip in the opener, and O29 p6 ends a worked answer with a doubled full stop. O29 p14 Review Q1 draws the Start arrow to B only, leaving A and C unattached. No printed answer section is in any extract.

## Sequence in each book

| Book | Order and page locators |
|---|---|
| C5 | Objectives and a prior-knowledge question p1 → §1 precedence networks: drawing p2–3, forward pass p3–4, backward pass p4, critical activities and float p4–5, Ex 5A pp5–8 → §2 scheduling: shared float p8–9, Gantt pp10–11 (Y2), workers and histograms pp11–13 (Y2), levelling p12, Ex 5B pp13–16 → checklist p16 → mixed practice pp17–21 |
| H4 | Puzzle p1 → §1 activity-on-node networks pp1–2 → §2 forward and backward passes pp2–3, Ex 4.1 pp3–4 → §3 float, critical paths and speeding up pp5–6, Ex 4.2 pp7–9 → §4 Gantt charts and histograms pp10–11 → §5 resource levelling and the area bound pp11–12, Ex 4.3 pp12–16 → learning outcomes p16, key points p17 |
| O13 | Opener p1 → 13.1 activity networks, passes pp2–5, Ex 13.1A p6, contextual section p7, Ex 13.1B pp8–9 → 13.2 float and critical paths pp10–11, Ex 13.2A pp12–13, context p14, Ex 13.2B p15 → summary and check table p16 → review p17 → extension p18 → assessment pp19–22 |
| O29 | Opener p1 → 29.1 Gantt charts pp2–4, Ex 29.1A p5, context p6, Ex 29.1B p7 → 29.2 resourcing pp8–9, Ex 29.2A pp9–10, context pp10–11, Ex 29.2B pp11–13 → summary and review pp14–15 → extension p16 → assessment pp17–20 |

Starting points: C5 and H4 assume earlier network work; O13 says it needs its graphs and networks chapter; O29 needs O13. AS material is C5 §1, H4 §§1–3 and O13; Gantt charts, histograms and levelling are badged Y2 in C5 and sit in O29 (an A-level chapter); H4 does not mark the boundary. The exam specification decides the AS/A-level split, not these books (J).

## Definitions and formulae as the books give them

| Idea | C5 | H4 | O13 / O29 |
|---|---|---|---|
| Input table | activities, durations, immediate predecessors (p2) | precedence or dependence table (p1) | precedence or dependence table; columns "depends on" / "preceded by" (O13 p2) |
| Network | activity network; activities on nodes (p2) | activity-on-node; mentions activity-on-arc as an alternative (p1) | activity network, activities on nodes (O13 p2) |
| Box layout | ES, duration, LF; some questions use six cells (pp4–5) | name above; ES, duration, LF | ES, duration, LF |
| Forward pass | ES = largest earliest finish of predecessors (p3) | forward pass (p2) | ES rule (O13 p4) |
| Project time | largest earliest finish (p4) | minimum completion time or critical time (p2) | project duration (O13 p5) |
| Backward pass | LF = smallest latest start of successors (p4) | from the end activity (pp2–3) | LF rule (O13 p5); EF = ES + d and LS = LF − d (O29 p2) |
| Float | LF − ES − duration; delays can interfere (p5) | same formula, also called slack (p5) | total float; same formula (O13 p10) |
| Critical | zero float; there may be several paths (p5) | zero float; a critical path always exists, possibly several (p5) | zero float; "a sequence of critical activities is a critical path" (O13 p10), but the summary says "the" critical path (p16) although its own examples have two |
| Gantt chart | row per activity, ES or latest start as told, float dashed (p10) | also cascade chart; bars at ES, float shaded or dotted, dependence sometimes marked (p10) | Gantt or cascade chart; criticals first on one row; a "fence" marks dependence (O29 pp2–3) |
| Histogram | resource against time; no holes or overhangs; float not shown (p12) | workers required at each time (p11) | resource histogram; "resource" means the workforce (O29 p8) |
| Levelling | moving activities within float to lower the peak, or extending (p12) | a heuristic, not guaranteed optimal (p11) | reschedule to minimise workers; extend if workers are limited (O29 p8) |
| Lower bound | worker-hours against capacity (Ex 5B Q8a) | Σ(duration × workers) ÷ critical time (p12) | used in assessment questions (O29 pp19–20) |

## Algorithms and working conventions

- Forward then backward pass, floats, then read critical activities: the same in all four (C5 pp3–5, H4 pp2–5, O13 pp4–11).
- Start and end nodes differ. H4 adds an End activity of duration 0, and says it is not always drawn (p2). O13 adds Start and End "dummy activities" of zero duration (p3). C5 draws none in its main examples. Several questions have several end nodes with no End box (O13 p20 Q5, O29 p17 Q2): every end node then takes the project time as its LF. The word "dummy" here has nothing to do with activity-on-arc dummies (J).
- Redundant arrows are left out: only immediate predecessors are drawn (C5 p2; O13 p3 leaves them out of the figure without comment).
- Gantt conventions: state whether bars sit at ES or latest start; float is drawn after an ES bar and before a latest-start bar (C5 p10). Critical activities may share a row (C5 p10, H4 p10, O29 p2).
- C5 pp10–11 states standard assumptions: activities are not interrupted, workers on one activity start together, any worker can do any activity, equipment is available. The other books do not list them.
- Speeding up (crashing) is in H4 (pp5–9) with costs, and in two O13 questions (p12 Ex 3, p15 Q1). H4's method (all minimum durations, then relax non-critical ones) is a heuristic in general (J).
- Modelling changes by splitting an activity (lags, partial precedence) appears in H4 (p9 Q7, Q8; p16 Q10) and O13 (p15 Q4) (J: check against the specification before using).

## Notation differences to watch

- "Earliest start / latest finish" throughout; C5 says "minimum project completion time", H4 "minimum completion time / critical time", Oxford "project duration".
- Workers appear as a table column or row (C5, H4) or as a bracket after the activity letter (O29 pp8–13). In O29 p12 Q2 the bracketed figure in a network node is workers, not duration.
- H4 labels its old examination questions with their source board (MEI) and C5 two questions with AQA 2014 and 2016 (pp18–20). These are another board or past specification; do not treat them as current AQA evidence (J).

## Cautions for later use

- Gantt-only questions (O29) cannot be checked without precedences. Any rebuilt example should give the table or network as well (J).
- Area bounds are lower bounds; several questions have a true minimum far above them (H4-D1, O29-D4).
- "Show that it can be done with n workers" needs a schedule; "why it cannot" usually needs a bound or an overlap argument (C5 p11 WE5.8, Ex 5B Q3 and Q8) (J).

# DE Critical path analysis: catalogues

Status: two agent audit rounds, an agent chain check and a later independent audit (1 blocker, 10 discrepancies, applied). No person has approved it.

C- and L- entries are in [exam-record-current.md](exam-record-current.md) and [exam-record-legacy.md](exam-record-legacy.md); textbook locators are those of [cases.md](cases.md) (PDF pages): C5 Cambridge ch 5, H4 Hodder ch 4 (printed page = PDF + 57), O13 Oxford ch 13 (PDF + 408), O29 Oxford ch 29 (PDF + 884). (J) marks a judgement of this folder.

## 1. Book starting points and sequence

| Book | Starts from | Order |
|---|---|---|
| C5 | objectives and a question on routes through a network (p1); precedence networks (p2) | drawing → forward pass → backward pass → critical activities and float (pp2-5) → shared float → Gantt (second year) → workers, histograms, levelling (pp9-13) |
| H4 | a toast-under-a-grill puzzle, then a precedence table (p1) | network → passes → float and critical paths → speeding up → Gantt and histograms → levelling and the area bound (pp1-12) |
| O13 | construction context; needs its graphs chapter (p1); a room-painting table (p2) | network → passes (13.1) → float and critical paths (13.2) |
| O29 | disaster-relief context; needs chapter 13 (p1) | Gantt charts (29.1) → histograms and levelling (29.2) |

## 2. Scope

Clause wording and levels: [roadmap §1](roadmap.md). Current entries are counted from the clause index of the current record; legacy entries by the action codes of §6 (both J).

| Clause | AS | A level | Current entries (of 16) | Legacy entries (of 33) | Textbooks |
|---|---|---|---|---|---|
| DE1 network | yes | yes | 4: C-3, 12, 14, 15 | 18 | C5 pp2-3; H4 pp1-2; O13 pp2-3, 8 |
| DE2 times | yes | yes | 13: all except C-4, 8, 11 | all 33 (L-22 has no TM code; its part (b), minimum time, needs a forward pass) | C5 pp3-4; H4 pp2-4; O13 pp3-6 |
| DE3 critical, float | yes | yes | 12: C-1, 2, 4, 5, 6, 7, 9, 11, 13, 14, 15, 16 (C-12(b) also uses a float, but amending the network is allowed instead) | 32 (all except L-22) | C5 pp4-9; H4 p5; O13 pp10-13 |
| DE4 changes | yes | yes | 10: C-1, 3, 5, 6, 7, 9, 11, 12, 15, 16 | 13: L-2, 4, 8, 10, 12, 17, 18, 19, 20, 25, 27, 30, 32 | C5 pp5, 7-9, 12, 14-18; H4 pp5-9; O13 pp7-9, 14-15 |
| DE5 Gantt, histogram | no | yes | 5: C-2, 4, 7, 8, 14 | 24 | C5 pp9-15; H4 pp10-11; O29 |
| DE6 levelling, restrictions | no | yes | 3: C-4, 8, 14 | 15: L-1, 3, 5, 9, 11, 15, 20, 21, 23, 26, 28, 29, 31, 32, 33 | C5 pp11-21; H4 pp11-16; O29 pp8-13 |

**Levels.** No paper prints a level. Current entries with no DE5 or DE6 part: C-1, 3, 5, 6, 9, 10, 11, 12, 13, 15, 16 (11 of 16). C-2, 4, 7, 14 have AS parts and A level parts; C-8 is wholly A level (J). **Not this topic:** C-17 (spanning tree, DB).

## 3. Vocabulary and notation

| Term | Meaning | Where used |
|---|---|---|
| activity; duration | a job; the time it takes | all sources |
| immediate predecessor | an activity on which another depends directly; it must finish before the other starts | current tables (C-15); C5 p2; H4 p1 "immediately preceding activities" |
| precedence table; dependence table | list of activities and predecessors ("depends on", "preceded by") | C5 p2; H4 p1; O13 p2; L-1(b) |
| precedence (activity) network; activity-on-node | the diagram with activities at nodes | spec DE1; C5 p2; H4 p1; O13 p3 |
| activity-on-arc | the other convention | named H4 p1; L-33 scheme only; not in the specification |
| start, end node (dummy activity of zero duration) | added box joining loose starts or ends | H4 p2; O13 p3 ("dummy activities") |
| forward pass; backward pass | the two sweeps | C5 pp3-4; H4 p2; O13 pp3-4 |
| earliest start, latest finish; latest start, earliest finish | the four times | spec DE2; all books; L-31(b) asks for all four |
| minimum (project) completion time; critical time; project duration; shortest time | T | current and C5 "minimum completion time"; H4 p2 also "critical time"; O13 p5 "project duration" |
| float; slack; total float | LF − ES − duration | spec DE3 "float"; H4 p5 "slack"; O13 p10 "total float" |
| critical activity; critical path | float 0; a longest start-to-end chain | spec DE3 |
| Gantt chart; cascade diagram or chart | bars against time | spec DE5; C-2 uses "cascade"; L-19 "Gantt (cascade)" |
| resource histogram | workers against time | spec DE5; C5 p12; O29 p8 |
| resource levelling | rescheduling to lower the number needed | spec DE6; C5 p12; H4 p11; O29 p8 |
| heuristic | a method not guaranteed to be optimal | spec DE6; H4 p11 |
| crashing the network | shortening activities, usually at a cost | H4 p5 |
| fence | a mark on a Gantt chart showing a dependence | O29 p3 |
| event | the legacy L-32 asks for times of "each event", meaning each activity; C5 p2 says arcs are events (wrong here) | L-32(b)(c) |

Box layout: activity name over ES, duration, LF (current figures, C5 p5, H4, O13 p3). Variants: six cells (C5 p5), a middle row for workers (C-4), two rows of figures (L-31), circles of early and late starts (L-33), workers in brackets after the letter (O29 pp8-13).

## 4. Facts and formulas, and where printed

No formula is noted as printed on any exam question; questions print the box key (for example C-5, C-10, C-12, C-16). The sources hold no formula booklet. Rules about changes and bounds that no source states are in [roadmap §3](roadmap.md) with how they were tested.

| Fact | Form(s) | Books | Exams that rely on it |
|---|---|---|---|
| Earliest start | largest earliest finish of immediate predecessors; 0 if none | C5 p3; H4 p2; O13 p4 key point | every passes part |
| Latest finish | smallest latest start of immediate successors; T if none | C5 p4; H4 pp2-3; O13 p5 key point | every passes part |
| EF = ES + d; LS = LF − d | | C5 p4; O29 p2 | L-31(b), C-10, C-13 |
| Project time | largest earliest finish | C5 p4; O13 p5 | C-1, C-5(a)(ii) |
| Float | (LF − ES) − d; also LS − ES (J) | C5 p5; H4 p5; O13 p10; O29 p2 | C-1, C-2 |
| Critical | float 0 | C5 p5; H4 p5; O13 p10 | C-11, C-13 |
| Critical path | longest route; may be several, all of length T | H4 p5 note; C5 p3 "longest route" | C-5, C-14(b) |
| Float can be shared | one delay reduces another activity's room | C5 p9 key point 5.7; O29 p3 | no current entry asks about two delays on one chain (J) |
| Gantt conventions | ES or latest start as told; float dashed | C5 p10; O29 pp2-3 | C-2, C-7 |
| Histogram conventions | no holes or overhangs (horizontal gaps allowed); float not shown; critical activities usually along the bottom | C5 p12 | C-4, C-14 |
| Levelling is heuristic | not guaranteed optimal | H4 p11 | spec DE6 |
| Workers lower bound | ⌈Σ(duration × workers) ÷ T⌉ | H4 p12; C5 5B Q8 | no current entry asks for it (J) |
| Forced overlap | an activity must run from its latest start to its earliest finish | C5 p11 WE5.8 | C-4(c), C-14(c) (J) |

## 5. Textbook question styles

Every one of the 147 rows of cases.md is in at least one style (assigned by hand, rows read from the file by script); a row can be in several (J). C5 exercises are written 5A, 5B, MP; H4 4.1-4.3; "Ass" is an assessment question.

| Style | C5 | H4 | O13 | O29 |
|---|---|---|---|---|
| S1 Draw the network only (table or words) | p2 WE5.1, p2–3 WE5.2 | — | 13.1B Q1, 13.1B Q2, Review Q1, Ass Q1, Ass Q2, Ass Q3 | — |
| S2 Table or words to network, then passes and time | 5A Q5, 5A Q6, 5A Q7, MP Q2, MP Q5, MP Q7, MP Q8, MP Q10 | p1–2 Ex 4.1, 4.1 Q1, 4.1 Q2, 4.1 Q3, 4.1 Q4, 4.1 Q5, 4.1 Q6, 4.1 Q7, 4.2 Q6, 4.2 Q7, 4.2 Q8, 4.3 Q1, 4.3 Q2, 4.3 Q3, 4.3 Q4, 4.3 Q5, 4.3 Q6, 4.3 Q7, 4.3 Q10 | p2–4 narrative, p5–6 Ex 1, p7–8 Ex 2, 13.1A Q2a, 13.1A Q2b, 13.1A Q2c, 13.1A Q2d, 13.1A Q2e, 13.1B Q3, 13.1B Q4, 13.2A Q3, 13.2A Q4, 13.2B Q1, 13.2B Q2, 13.2B Q3, 13.2B Q4, Ass Q6, Ass Q7, Ass Q8, Ass Q9, Ass Q10, Ass Q11 | 29.1B Q1, 29.1B Q2, 29.1B Q3, 29.1B Q4, 29.2B Q1, 29.2B Q3, 29.2B Q4, Ass Q3, Ass Q7 |
| S3 Passes or missing box values on a given network | p3–4 WE5.3, p4 WE5.4, 5A Q1, 5A Q2, MP Q3, MP Q9 | 4.3 Q8, 4.3 Q9 | p14 Ex 4, 13.1A Q1, 13.2A Q2a, 13.2A Q2b, 13.2A Q2c, Review Q2, Review Q3, Ass Q4, Ass Q5 | 29.1A Q2b, 29.1A Q2c, 29.1A Q2d, 29.2B Q2, Review Q1, Ass Q1, Ass Q2, Ass Q4, Ass Q8 |
| S4 Floats, critical activities and paths (read or justify) | p5 WE5.5, p9 WE5.6, 5A Q3, 5A Q4, 5A Q5, 5A Q6, 5A Q7, 5A Q9, 5B Q7, MP Q1, MP Q2, MP Q3, MP Q4, MP Q5, MP Q6, MP Q7, MP Q9, MP Q10 | p5 Ex 4.2 | p10 13.2 Ex 1, p11 Ex 2, p12 Ex 3, 13.1B Q4, 13.2A Q1, 13.2A Q2a, 13.2A Q2b, 13.2A Q2c, 13.2A Q3, 13.2A Q4, 13.2B Q1, 13.2B Q2, 13.2B Q3, Review Q4, Ass Q7, Ass Q8, Ass Q9, Ass Q10, Ass Q11 | p16 Research, Ass Q2, Ass Q3, Ass Q8 |
| S5 Reverse reading: recover a table, predecessors or what can be deduced | 5A Q2, 5A Q7, 5B Q6 | 4.3 Q8, 4.3 Q9 | — | — |
| S6 Unknown duration: a condition or range | 5A Q9, MP Q6 | — | Ass Q9 | — |
| S7 Effect of a change (delay, new duration, lag, split, new precedence) | p5 WE5.5, p9 WE5.6, p12 WE5.9, 5A Q8, 5B Q4, 5B Q6, 5B Q7, MP Q4, MP Q5 | p3 Activity 4.1, p5 Activity 4.2, 4.2 Q4, 4.2 Q5, 4.2 Q6, 4.2 Q7, 4.2 Q8, 4.3 Q10 | p7–8 Ex 2, p14 Ex 4, 13.1B Q3, 13.2B Q2, 13.2B Q3, 13.2B Q4, Ass Q10, Ass Q11 | p6 29.1 Ex 2, 29.1B Q2, Ass Q2, Ass Q3 |
| S8 Speeding up, with or without cost | — | p5–6 Ex 4.3, 4.2 Q1, 4.2 Q2, 4.2 Q3, 4.3 Q6 | p12 Ex 3, 13.2B Q1 | — |
| S9 Gantt (cascade) chart: draw or read | p10 WE5.7, 5B Q2, 5B Q5, 5B Q6, MP Q8 | p10 Ex 4.4, 4.3 Q3, 4.3 Q4, 4.3 Q7, 4.3 Q9 | — | p2–4 narrative, p4 29.1 Ex 1, p6 29.1 Ex 2, 29.1A Q1, 29.1A Q2a, 29.1A Q2b, 29.1A Q2c, 29.1A Q2d, 29.1B Q1, 29.1B Q2, 29.1B Q3, 29.1B Q4, Review Q2, Ass Q1, Ass Q4, Ass Q5 |
| S10 Resource histogram: draw or recognise | p12 WE5.9, 5B Q1, MP Q9, MP Q10 | p11 Ex 4.5, 4.3 Q1, 4.3 Q9 | — | p8–9 29.2 Ex 1, p10–11 29.2 Ex 2, 29.2A Q1i, 29.2A Q1ii, 29.2A Q1iii, 29.2A Q2, 29.2B Q1, 29.2B Q2, 29.2B Q3, 29.2B Q4, Review Q3, Ass Q5, Ass Q6, Ass Q7, Ass Q8 |
| S11 Levelling, limited workers, scheduling named workers | p11 WE5.8, p12 WE5.9, 5B Q2, 5B Q6, 5B Q8, MP Q8, MP Q9, MP Q10 | 4.2 Q7, 4.3 Q1, 4.3 Q2, 4.3 Q3, 4.3 Q4, 4.3 Q5, 4.3 Q6, 4.3 Q7, 4.3 Q9 | — | p8–9 29.2 Ex 1, p10–11 29.2 Ex 2, 29.1B Q3, 29.2A Q1i, 29.2A Q1ii, 29.2A Q1iii, 29.2A Q2, 29.2B Q1, 29.2B Q2, 29.2B Q3, 29.2B Q4, Review Q3, Ass Q1, Ass Q6, Ass Q7, Ass Q8 |
| S12 Lower bound on workers or a "cannot be done" argument | p11 WE5.8, 5B Q3, 5B Q8 | p12 Ex 4.6, 4.3 Q3, 4.3 Q6 | — | 29.2A Q1iii, 29.2B Q1, Review Q3, Ass Q5, Ass Q7 |
| S13 Puzzle, modelling judgement or enrichment | — | p1 opener | 13.1B Q1, p18 Research | p16 Research |

## 6. Chain families over every exam entry

Each of the 49 DE entries is in one family, given by the first test it meets (J): histogram or restricted workers → F; else Gantt chart → E; else a change or shortening → C; else a claim about critical paths → B; else building a network or table → D; else box values → A. Marks are the question-paper totals. Counted by script from the sequences below.

| Family | Main thread | Current: entries (marks) | Legacy: entries (marks) |
|---|---|---|---|
| A | values in the boxes | 2 (3): C-10, 13 | none |
| B | what is true of critical paths | 2 (8): C-5, 11 | none |
| C | a change, shortening or limitation | 5 (27): C-1, 6, 9, 12, 16 | 6 (80): L-2, 10, 17, 18, 25, 30 |
| D | build the model and use it | 2 (15): C-3, 15 | 2 (21): L-13, 14 |
| E | Gantt chart | 2 (14): C-2, 7 | 8 (108): L-4, 6, 8, 12, 16, 19, 22, 27 |
| F | histograms, levelling, limited workers | 3 (18): C-4, 8, 14 | 17 (254): L-1, 3, 5, 7, 9, 11, 15, 20, 21, 23, 24, 26, 28, 29, 31, 32, 33 |
| Total | | 16 (85) | 33 (463) |

L-7 and L-24 ask for a histogram with no restriction on workers; they are in F.

### Action codes and incidence (entries containing each)

| Code | Action | Current (of 16) | Legacy (of 33) |
|---|---|---|---|
| TB | precedence table, missing predecessors | 1 | 3 |
| NW | draw or complete a network (also durations for new activities) | 4 | 15 |
| BX | single missing box values | 2 | 1 |
| TM | forward and backward passes | 10 | 31 |
| MT | state the minimum time | 1 | 21 |
| CR | critical path or activities (or list the non-critical) | 6 | 31 |
| CP | a statement about critical paths | 2 | 0 |
| FL | float asked | 1 | 13 |
| CH | effect of a change (delay, removal, lag, spare overrun) | 4 | 9 |
| SP | choose what to shorten or speed up | 2 | 3 |
| AL | unknown duration | 0 | 1 |
| CL | explain in context (claim, limitation, reason) | 3 | 1 |
| PP | a clock time | 1 | 0 |
| GT | Gantt chart | 2 | 14 |
| HG | resource histogram | 2 | 11 |
| LV | levelling or restricted workers | 3 | 15 |

A code is given for what a part asks; a float or time used only inside a part is not counted, and a reason inside a change part is not counted as CL.

### Sequence of every entry

| Entry | Family | Marks | Sequence |
|---|---|---|---|
| C-1 | C | 5 | TM → CH |
| C-2 | E | 6 | TM → FL → GT |
| C-3 | D | 6 | NW → TM → CL |
| C-4 | F | 7 | CR → HG → LV |
| C-5 | B | 7 | TM → MT → CR → CP → CP |
| C-6 | C | 3 | CR → CH |
| C-7 | E | 8 | TM → CR → GT → CH |
| C-8 | F | 1 | LV |
| C-9 | C | 6 | TM → CR → SP |
| C-10 | A | 2 | BX → BX |
| C-11 | B | 1 | CP |
| C-12 | C | 6 | NW → TM → CH |
| C-13 | A | 1 | BX |
| C-14 | F | 10 | NW → TM → CR → HG → LV |
| C-15 | D | 9 | TB → TM → CL → PP → NW → PP |
| C-16 | C | 7 | TM → SP → CL |
| L-1 | F | 13 | TM → TB → CR → FL → HG → LV → LV |
| L-2 | C | 9 | TM → CR → FL → CH |
| L-3 | F | 14 | BX → CR → FL → HG → LV |
| L-4 | E | 14 | TM → CR → MT → GT → AL |
| L-5 | F | 14 | TM → CR → FL → HG → LV |
| L-6 | E | 13 | TM → CR → MT → FL → GT |
| L-7 | F | 13 | TM → FL → CR → MT → HG |
| L-8 | E | 13 | TM → CR → MT → GT → CH |
| L-9 | F | 14 | TM → CR → MT → HG → LV |
| L-10 | C | 12 | NW → TM → MT → CR → CH |
| L-11 | F | 15 | NW → TM → CR → MT → HG → LV |
| L-12 | E | 12 | TM → CR → MT → GT → CH |
| L-13 | D | 11 | NW → TM → MT → CR |
| L-14 | D | 10 | TB → TM → CR → MT → FL |
| L-15 | F | 18 | NW → TM → CR → MT → FL → HG → LV |
| L-16 | E | 14 | NW → TM → CR → FL → GT |
| L-17 | C | 16 | NW → TM → MT → CR → CL → CH |
| L-18 | C | 11 | TM → CR → FL → CH |
| L-19 | E | 13 | TM → CR → FL → GT → CH → CR |
| L-20 | F | 12 | TM → CR → MT → CH → HG → LV → LV |
| L-21 | F | 12 | TM → CR → GT → LV → LV |
| L-22 | E | 9 | NW → MT → GT |
| L-23 | F | 13 | TB → TM → CR → GT → LV |
| L-24 | F | 13 | NW → TM → FL → HG |
| L-25 | C | 13 | TM → CR → MT → SP → SP |
| L-26 | F | 11 | TM → CR → GT → LV |
| L-27 | E | 20 | NW → TM → CR → MT → GT → SP |
| L-28 | F | 20 | NW → TM → CR → MT → HG → LV |
| L-29 | F | 20 | NW → TM → CR → MT → GT → HG → LV |
| L-30 | C | 19 | NW → TM → CR → MT → SP |
| L-31 | F | 19 | NW → TM → CR → FL → GT → LV → LV |
| L-32 | F | 17 | NW → TM → CR → MT → CH → LV → LV |
| L-33 | F | 16 | NW → TM → MT → CR → GT → LV |

## 7. Diagrams and representations

| Representation | Encodes | Watch for | Examples |
|---|---|---|---|
| Precedence table | activity, duration, immediate predecessors, sometimes workers or a description | only immediate predecessors | C-3, C-14, C-15; L-31 |
| Activity-on-node network, blank or part filled | precedences and durations | arrowheads may be absent (read left to right, L-20, L-21, L-25, L-26) or wrong (L-18 prints the J to M and L to M arrows backwards and draws no arc from K to M); several end boxes; crossing arcs (C-12) | most entries |
| Box with three cells (or six) | ES, duration, LF | the middle is duration, not a time | C-5, C-10 |
| Box with a workers row | workers per activity | | C-4 |
| Gantt grid / chart | start, duration, float | start rule; label every bar | C-2, C-7; L-4, L-6 |
| Histogram grid / histogram | workers against time | blocks, not bars with float; gaps under blocks | C-4, C-14 |
| Histogram choices to tick | a levelled schedule | each must keep durations and precedence, and start nothing before its earliest start (activities may move later) | C-8 |
| Worker timetable (time against worker) | who does what when | | C5 p11 |
| Two lists of activities | split between two workers | the timetable behind it must obey precedence; the list itself need not be in time order | L-20, L-21, L-32 |
| Gantt chart given with worker numbers, no network | a schedule | precedences are not shown, so levelling answers are not determined | O29 pp8-10, 19 |
| Activity-on-arc network | alternative convention | not in the specification | L-33 scheme |

## 8. Common errors, with where recorded

Current reports cover C-1 to C-9, C-13 to C-15; legacy reports cover L-1 to L-33.

| Area | Error | Sources |
|---|---|---|
| Passes | wrong latest finishes | C-1, C-5, C-7, C-9, L-8, L-10 reports |
| Passes | misapplying the forward and reverse passes | C-2 report |
| Unknown duration | not using latest finish minus earliest start | L-4 report |
| Float | a few could not calculate or identify it | L-5, L-16 reports |
| Gantt | drawn inaccurately, or start and finish times not clear | L-19, L-21, L-23 reports |
| Claims | a situation in which the claim would not be true, or an incomplete or confused description | C-5 report |
| Passes | a successor's earliest start used where its latest start is needed | C-7 report (the report gives the wrong value; the cause is inferred, J) |
| Passes | backward-pass slips | L-26, L-33 reports |
| Passes | arithmetic slips (C-3), carried through the network (C-15) or into the paths (C-14, L-14) | C-3, C-14, C-15 reports; L-14 report |
| Passes | a latest finish below the earliest start | C-15 report |
| Passes | confusing latest finish with earliest finish | C5 p4 (warning box) |
| Critical paths | adding a non-critical path | L-3, L-8, L-9, L-12 reports |
| Critical paths | missing one of several | L-12, L-13 reports (also C-14 report: one or three after time slips) |
| Critical paths | listing activities when paths were asked | L-8 report |
| Minimum time | not stated | L-6, L-7, L-12, L-10 reports |
| Claims and changes | float known but the effect not explained with it | C-1 report |
| Claims | only one of two values, no comparison | C-5 report |
| Claims | invalid or no reason | C-3 report |
| Changes | vague, not stating each item asked | C-6 report |
| Changes | the joint effect of two overruns missed | L-2 report |
| Changes | many failed the overrun parts (d) and (e); some succeeded by amending the figure | L-18 report |
| Changes | new completion time given as the delay | L-10 report |
| Changes | a speed-up's effect on the project or on other routes and activities not followed through | L-25, L-30 reports |
| Critical paths | unclear explanation of why activities are critical | L-17 report |
| Gantt | every activity drawn from time zero | L-33 report |
| Shortening | not showing that every other choice saves less | C-9 report |
| Gantt | floats missing or wrong | C-7 report; L-4, L-6, L-8, L-12, L-16, L-22 reports |
| Gantt | drawn as a histogram | C-2 report; L-19, L-21 reports |
| Gantt | wrong start rule (earliest for latest, or the reverse) | L-4, L-6, L-16, L-23 reports |
| Gantt | an activity split in two | L-4, L-6 reports |
| Histogram | holes, overhangs, wrong heights or widths | C-4, C-14 reports; L-1, L-3, L-5, L-7, L-9, L-11 reports; C5 p12 |
| Histogram | floats or a Gantt chart instead | C-4, C-14 reports; L-7, L-20, L-24 reports |
| Histogram | activities not identified | L-1, L-3, L-15 reports |
| Histogram | earliest starts when latest asked | L-7 report |
| Levelling | not seeing that activities cannot run together | C-4 report; L-5 report (order broken) |
| Levelling | choosing the shortest picture although it breaks precedence | C-8 report |
| Levelling | muddled explanation; moving activities that need not move | L-9, L-15 reports |
| Levelling | unclear allocation between workers | L-20 report |
| Context | no clock time, or a second project's length not turned into a start time | C-15 report |
| Method | recomputing with a full algorithm instead of using the network | L-32 report |

Book statements to treat with care (they are not exam report errors):

| Statement | Where | What is true |
|---|---|---|
| the critical activities, or a sequence of them, form a critical path | C5 p5; O13 pp10, 16; O29 p2 | only along arcs where the earliest finish equals the next earliest start ([roadmap §3.4](roadmap.md)) |
| arcs represent events | C5 pp2, 16 | arcs show precedence (J) |
| 59 ÷ 15 gives the smallest possible number of workers, 4 | H4 p12 | a lower bound; 6 are needed (the margin says so) |

## 9. Printed defects

Full lists: [current record](exam-record-current.md) ("Printed defects and source points"), [legacy record](exam-record-legacy.md) (summary and each entry), [book notes](books-notes.md). Those that change an answer or a reading are in the [correction register](correction-register.md).

## 10. Limits

- No exam entry or report prints a series, year, level or paper, so nothing is dated or tied to AS or A level.
- The legacy pack comes from an earlier specification; it shows other question shapes, not how the current specification asks.
- The textbooks print no answers in these extracts; textbook results in cases.md are this folder's own working.
- The classifications in §5 and §6 are judgements; a script checked the counts, not the choices.

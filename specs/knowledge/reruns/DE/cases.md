# DE textbook cases: every worked example and exercise question

Status: two agent audit rounds and an agent check of the chains, no blocker found in any; findings applied, the last fixes not yet checked. No person has approved it.

Sources: C5 (Cambridge chapter 5, 21 pp), H4 (Hodder chapter 4, 17 pp), O13 and O29 (Oxford chapters 13 and 29, 22 and 20 pp). All 80 pages were viewed as images. Page numbers are PDF positions. Textbook questions carry no marks here. The books print no answers in these extracts, so every result below is this pack's own solution (scripted where numerical), except where it is a printed worked-example value that was checked. Questions are described in our own words. Defect codes (C5-D1 and so on) are defined in books-notes.md.

Abbreviations: ES earliest start, LF latest finish, "passes" the forward and backward passes. A result such as "22; A-D-I-J" is the minimum project time and the critical path(s).

## Counts

| Book | Numbered worked examples | Numbered exercise, review, mixed and assessment questions |
|---|---|---|
| C5 | 9 (5.1–5.9) | 27 (5A 9, 5B 8, mixed 10) |
| H4 | 6 (4.1–4.6) | 25 (4.1: 7, 4.2: 8, 4.3: 10) |
| O13 | 6 (13.1: 2, 13.2: 4) | 29 (13.1A 2, 13.1B 4, 13.2A 4, 13.2B 4, review 4, assessment 11) |
| O29 | 4 (29.1: 2, 29.2: 2) | 23 (29.1A 2, 29.1B 4, 29.2A 2, 29.2B 4, review 3, assessment 8) |
| Total | 25 | 104 |

Some questions with several independent parts have one row per part, so there are more rows than questions. Narrative examples, activities and research pages also have rows and are not counted above.

## C5 (Cambridge chapter 5, PDF pp1–21; AS content, with A-level parts badged "Y2")

### Worked examples

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| p2 WE5.1 | Precedences in words, 11 activities (making a cake) | Draw the network | Only immediate predecessors to be shown | Extracting a table from prose |
| p2–3 WE5.2 | Table, 5 activities | Draw the network | | Structure only |
| p3–4 WE5.3 | WE5.2 network with durations | Earliest start times | | 0, 0, 3, 4, 4 |
| p4 WE5.4 | Same | Latest finish times | | Project 11; V 4, W 4, X, Y, Z 11 |
| p5 WE5.5 | Same | Floats; X's start delayed 5 days | | Floats 1, 0, 3, 1, 0; 13 days; V and X become critical. Display cut off at the right margin (C5-D2) |
| p9 WE5.6 | Completed network, 7 activities | Critical path, floats; D's start delayed 3; instead G's duration changed from 13 to 28 | Shared float | 46 (B-C-E); 47 (B-C-D-F); G at 28: project 52, up 6; D may then be delayed 8 |
| p10 WE5.7 (Y2) | WE5.6 results | Gantt chart at latest starts | Float drawn before the bar | Latest-start chart |
| p11 WE5.8 (Y2) | Workers per activity | Why 4 workers cannot finish in 46; schedule for 4 | | F and G overlap needs 5; 48 with 4; E needs no workers |
| p12 WE5.9 (Y2) | Same | Histogram at latest starts; effect of reducing G's duration to 11 minutes | | Peak 5; 4 workers then finish in 46 |

### Exercise 5A (pp5–8)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Q1 | Boxes for two predecessors M and N | ES of the successor (multiple choice) | | 16: uses ES + duration, not LF |
| Q2 | Partial network, one duration missing | Find it | Successor's ES fixes it | K = 10 |
| Q3 | ES, LF, duration | Float | | 6 |
| Q4 | Q1's network | Explain why P is not critical | Reasoning | P's latest start is at least 17, above its ES 16 |
| Q5 | Table, 5 | Time and critical path | | 21; B-E |
| Q6 | Table, 6 | ES, time, critical paths | Two paths | 40; P-R-U and Q-T-U |
| Q7 | Table of durations, ES, LF for 7 | Time, critical path, floats, **predecessors of one activity** | Reverse reading | 13; U-Y; T1 V1 W2 X2 Z1; Z follows V and X |
| Q8 | Q7 with two durations up by 2 | New time and critical activities | | 14; T-V-Z |
| Q9 | Table with duration x for L | Critical activities and range of x, given L not critical | Algebraic condition | K, M critical; x < 5 |

### Exercise 5B (pp13–16)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Q1 (Y2) | Four shapes | Which could be a resource histogram | No holes or overhangs | C and D (an empty column is allowed) |
| Q2 (Y2) | Gantt chart, 5 | How ES is recognised; two-team schedule in 9 days | | Float follows the bar; B then E, and A, C, D |
| Q3 (Y2) | Durations and workers | Why 3 workers cannot finish in 13 | Worker-hour bound | 40 worker-hours > 39 |
| Q4 | Table, 4, decimal hours | Time; time under three changes to K (and L) | | 10.9; 10.9, 11.0, 11.0 |
| Q5 (Y2) | Q4's third case | Gantt chart at ES | | Drawing |
| Q6 (Y2) | Gantt chart with floats; two activities have two predecessors | Recover the table; times with 3 and 2 workers; S shortened using 2 workers | Critical need 1 worker, others 2; latest-start chart (float before the bar) | 13 and 21; shortening S gives 13 (no gain) and 20 |
| Q7 | Table, 5 | Time; V delayed 2; largest delay to X, to Y | | 74; none; X 0, Y 8 |
| Q8 (Y2) | Table with workers, 6 | Worker-hour argument; why 6 workers are needed for 11 h; time with 4; saving with 5 | | 48 > 44; 6; 17 h; 14 h, saving 3 (the baseline for "saved" is not named, C5-D4) |

### Mixed practice 5 (pp17–21)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Q1 | ES, LF, float | Duration (multiple choice) | Reverse of the float formula | 3 h |
| Q2 | Table, 5 | Time (multiple choice) | | 10 |
| Q3 | Network drawn as dots (nodes only), 7 durations listed | ES, LF, time, critical path | | 18; A-D-F |
| Q4 | Q3 with G one hour longer | Changes to time and paths; spare time | | 18 unchanged, A-E-G also critical; B 3, C 1 |
| Q5 | Table, 7 | Which activity can absorb a 5-minute delay | | K (float 7) |
| Q6 | Table with duration x for B, B not critical | What can be said about x; longest delay to G | Algebraic | x < 4; 0.4 h only if x ≤ 3.6 (C5-D3) |
| Q7 (AQA 2014, as printed) | Table, 12 | Network, ES, LF, critical paths | | 19; A-H-L and A-C-G-K-L |
| Q8 (Y2) | Table, 5 | Passes, Gantt, schedule for 4 workers | Every activity needs 2 | 48 (A-C); workers in two pairs |
| Q9 (Y2, AQA 2016 as printed) | Network, 12, durations in boxes | Passes, path, float, histogram, two workers: time and allocation | One worker per activity | 58; C-G-I-K-L; F float 2; 63 hours |
| Q10 (Y2) | Table, 10 | Time, path, histogram; show two named workers can finish in 18 h | Skill restrictions; a joint activity takes 1 h less | 12; B-C-D-I; 16 h is achievable |

## H4 (Hodder chapter 4, PDF pp1–17 = printed 58–74; runs from AS networks to A-level resourcing)

Page numbers below are PDF positions; printed page = PDF + 57.

### Worked examples, activities

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| p1 opener | Toast puzzle: a two-slice grill, three slices | Least time | Puzzle, no solution method | Scheduling hook |
| p1–2 Ex 4.1 | Precedence table, 6 activities | Activity-on-node network | End activity of duration 0 added | 15 hours; B-C-E |
| p3 Activity 4.1 | Ex 4.1 with E now after D, not C | Redraw, new time | | 14; B-C-F |
| p5 Ex 4.2 | Network with all box entries | Floats, critical activities | | Floats A1, D5, F1; critical B-C-E |
| p5 Activity 4.2 | Same network, every activity 1 hour longer | New time | | 18 |
| p5–6 Ex 4.3 | Cost per hour and least duration for each activity | Fastest completion and its extra cost | Start from all minimum durations, then lengthen non-critical ones | 9 hours; £1100 (checked as cheapest) |
| p10 Ex 4.4 | Network from p3 | Gantt chart | All at ES | Criticals may share a line |
| p11 Ex 4.5 | Workers per activity | Resource histogram | All at ES | Peak 6 |
| p12 Ex 4.6 | Workers and durations | Smallest possible workforce by area | Lower bound only | 59 ÷ 15 → 4, although 6 are in fact needed (H4-D1) |

### Exercise 4.1 (pp3–4): tables to network, ES, LF, time

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Q1 | Table, 4 | Network, ES/LF, time | | 5; A-D |
| Q2 | Table, 6 | same | | 18; A-D; floats B6 C5 E6 F5 |
| Q3 | Road bypass, 10, weeks | same | Context labels | 58; A-B-F-G-H-I; floats C20 D26 E2 J7 |
| Q4 | Construction, 9 | same | | 12; A-D-F and A-E-I |
| Q5 | Setting an exam paper, 10 | same | | 19; A-B-E-G-H-J |
| Q6 | House building, 15 | Time and critical activities | Longest table | 52; A-E-F-G-H-K-L-N |
| Q7 | Recording and promoting a CD, 10 | same | | 18; B-E-F-H-J |

### Exercise 4.2 (pp7–9): speeding up and changing the model

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Q1 | Ex 4.1 Q2 with normal and fastest durations and costs | What to speed up for 2 days, for 7 days | Cost pro rata | A by 2 (extra £100); A by 2, D by 5, F by 1 (extra £410) |
| Q2 | Bypass project; four tasks can be shortened at a cost per week | Critical activities; new shortest time, what to shorten, extra cost | Upper limits per task | A-B-F-G-H-I; 54 weeks; G1, F3, E1; £81 000 |
| Q3 | Ex 4.1 Q4 with reduction options | Critical activities; cheapest one-day saving uses two activities; then a further day | "Show that" | D and E, £500; further day, total £2100 (A, C, D, E by 1 each) |
| Q4 | Table with shortest and longest possible times | Both extreme durations and critical sets; why the mean-duration time differs from the mean; G after "C or E"; C's ES and LF | Either/or precedence in (ii) | 30 (B-C-G), 40 (A-F), 32 because the critical path changes; 31.5; C: 10.5 and 31.5 (J on reading of "or") |
| Q5 | Boat kit, 12, decimal days | Network, time; paint-drying lag of 4 days after F before the upholstery | Lag modelled by an extra activity | 7.5; then 11 |
| Q6 | Breakfast, 11, minutes | Network, passes, time ignoring one person; then a one-person schedule from 7 am | Boiling and grilling need no attention | 15.5 min (G-B-T-C); still 15.5 so finish 7:15:30 |
| Q7 | Holiday packing, shower taken twice | Network with two consecutive showers; then packing without waiting for drying | Partial redraw | 90 (A-B-G-H); 75 |
| Q8 | Table, 6, plus an extra activity X redefined three times | Network, time; largest X; X after A only; X once B is two-thirds done | Split B to model a partial precedence | 11; 6; 7; B split 2 + 1 |

### Exercise 4.3 (pp12–16): resources

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Q1 | Decorating, 6, predecessors then durations | Network, passes; histogram; time alone; two people do three rooms within 8 days | One person per task | 4 (A-D-E-F); 5 alone; 7.5 for three rooms |
| Q2 | Construction, 9, weeks | Network, passes; can it finish on time with one digger for two activities | | 22 (A-C-G-H); yes if C precedes D |
| Q3 | Clearing a tennis court, 7, minutes | Network, passes, Gantt; least staff; which activity is under-resourced; time with 4 staff | Staff numbers partly derived from work rates | 2.5 min (A-C-G, B-E-F-G); 8; 3.5 min with 4. "Under-resourced activity" wording unclear (H4-D2) |
| Q4 | Table, 8, with people | Network, passes, Gantt; new starts for C and F so 5 people suffice | Which activities to move is told | 9 (B-E-G); C at 3, F at 4 |
| Q5 | Table, 6, with people | Time; schedule C, D, F with at most 4 | | 6; C 2–3, D 3–4 (or swapped), F 4–6 |
| Q6 | Widget, 10, predecessors then durations, one worker each | Network, passes; show three workers needed and schedule them; faster time using extra workers on D or E | Extra workers shorten by 1 or 2 h | 12 (C-E-H); 3; 11 by cutting E by 1 h |
| Q7 | Construction, 7 | Network, passes, time, critical; ordering and Gantt chart | | 20 (A-D-F) |
| Q8 | Network figure, 16 activities; then a fragment round one activity X | ES and LF; which of four times can be deduced from the fragment | Fragment shows only X's neighbours | 35 (A-I); U's ES and Q's LF cannot be deduced; X's ES 15 and LF 21 can |
| Q9 | Network figure, 9, with people | Precedence table; passes; Gantt; histogram; time with 6 people | Reverse task: network to table | 9 (B-D-G, B-D-H); 10 with 6 |
| Q10 | Table, 6, minutes | Network; time, path; floats; then A may start only when B has run 6 minutes | Lag modelled by splitting B | 53 (B-C-F); floats A5 D7 E7; then 54 |

## O13 (Oxford chapter 13, PDF pp1–22 = printed 409–430; AS content: networks, passes, float, critical paths)

Page numbers below are PDF positions; printed page = PDF + 408. "Passes" = earliest start (ES) and latest finish (LF).

### Worked examples

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| p2–4 narrative | Room-painting table, 10 activities | Draw the network, run both passes | Start and End boxes added as zero-duration dummy activities | Introduces the method; duration 235, critical A-C-E-G-H-J |
| p5–6 Ex 1 | Table, 8 activities (hours) | Network, passes, latest start of one activity | All predecessors immediate | Duration 27; D's latest start 13 |
| p7–8 Ex 2 | Table, 9 activities | Network, duration, effect of a 5-day overrun on D, E or F | One overrun at a time | 18; overrun gives 23, 19, 18. p7 figure mislabels node B (O13-D1) |
| p10 13.2 Ex 1 | Network, 10 activities | Total float of each, critical activities | | 22; A-D-I-J. Green note printing E's float is mis-ordered (O13-D2) |
| p11 Ex 2 | Completed network, 11 activities | Critical paths | Two critical paths | 15; A-E-F-I and C-D-H-G-I |
| p12 Ex 3 | Table, 10 activities | Critical paths; cost to shorten by one day | Activities A–F reducible at £100 a day | 24; A-E-G-J and C-H-I-J, so one activity on each path: £200 |
| p14 Ex 4 | Network with durations, 8 activities | Duration; effect of C taking 7 days longer | | 29 (B-D-F-H); 31, A becomes critical (A-C-F-H) |

### Exercise 13.1A (p6) and 13.1B (pp8–9)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| 13.1A Q1 | Partial network with some box entries | Fill the missing ES / LF values | Fragment only; arcs in and out are cut off | Forward and backward rules in isolation: D LF 58, E LF 81, F 50/80, G ES 72, H ES 72 |
| 13.1A Q2a | Table, 6 activities | Draw, both passes, duration | | 9; A-D |
| 13.1A Q2b | Table, 7 | same | | 12; B-D-G |
| 13.1A Q2c | Table, 7 | same | | 11; A-C-E |
| 13.1A Q2d | Table, 10 | same | | 24; A-D-F-H |
| 13.1A Q2e | Table, 13 | same | | 40; A-B-E-I-K-M |
| 13.1B Q1 | Eight tasks for a toy trolley described in words | Decide the precedences, draw | No table given; the dependencies are the solver's judgement | Modelling from context; more than one defensible table (J) |
| 13.1B Q2 | Precedence table, 13 activities, no durations | Draw only | | Structure only |
| 13.1B Q3 | Table, 8 | Duration, passes; effect of extending C by 2 days, then F by 3 days | | 43 (A-C-E-G); 45; 43 (F has float 5) |
| 13.1B Q4 | Table, 9 | Passes; longest F can take with no delay | F has float 10 | 37 (A-C-D-H-I); F up to 12 |

### Exercise 13.2A (pp12–13)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Q1 | Completed network, 13 activities, boxes filled | Floats, critical activities | Read-off only | A-D-G-J-M (26) |
| Q2a | Network with durations only | Both passes, duration, floats, critical activities | | 27; A-D-F-H |
| Q2b | same, 10 activities | same | | 46; A-C-E-G-I-J |
| Q2c | same, 9 activities | same | | 37; A-D-F-G-H |
| Q3 | Table, 6 | Network, duration, critical activities | | 11; A-D |
| Q4 | Table, 7 | Duration; show there are two critical paths | "Show that" | 27; A-C-E and A-D-F |

### Exercise 13.2B (p15)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Q1 | Table, 9 | Duration, critical path(s); cheapest way to shorten by 3 hours | C, D, E reducible at £50 per hour each | 32; A-B-E-I and A-C-G. Cheapest £350: cut C 3, D 1, E 3 (O13-D3 punctuation) |
| Q2 | Table, 9 | Duration, critical activities; effect of D delayed 4; of F and I each delayed 2 | Delays apply one case at a time | 24 (A-B-E-G); 26; 25 (F and I share float, so two delays within their floats still add a day) |
| Q3 | Table, 8 | Duration, critical activities, floats; largest delay to B | | 30 (A-C-E-G); B 1 |
| Q4 | Table, 8 | Duration, critical; split B into two 5-hour parts, one of which may wait for F and is not needed by G | Where the second part must finish is not stated | 33 (A-B-G-H). The answer is 31 whether or not the second half must precede H, because it need not be delayed; 32 only if the delay until F is forced and it also precedes H (O13-D4) |

### Review (p17) and assessment (pp19–22); pp18 is an extension page

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Review Q1 | Table, 10, no durations | Draw | | Structure only |
| Review Q2 | Network, durations only | Forward pass, duration | H starts with no predecessor and no Start box | 29 |
| Review Q3 | Network with ES filled | Backward pass | **Figure omits an arrow** (O13-D5): as drawn the printed ES values are impossible | With arrow D→H: 29, matches the printed boxes |
| Review Q4 | Completed network | Floats, critical activities | | B-D-F-H; floats A2 C5 E10 G15 |
| p18 Research | Cascade diagram with worker numbers and a histogram, no scale | Level the histogram | Enrichment only; O13 does not teach histograms | Cannot be solved numerically without a time scale; reading columns as equal units the peak can fall from 8 to 6 (J). The printed histogram leaves F out of column four (O13-D6) |
| Assessment Q1 | Table, 6, no durations | Draw | | [2] printed |
| Q2 | Table, 12, no durations | Draw | | [3] |
| Q3 | Table, 13, no durations | Draw | | [4] |
| Q4 | Network, durations only | ES and LF | | 22; A-D-F-G |
| Q5 | Network, 13 activities, several start and end nodes, no End box | ES and LF | Backward pass must start every end node at the duration | 28; A-D-G-K and B-E-H-K |
| Q6 | Table, 7 | Draw, ES and LF | | 12; A-B-F and A-D-G |
| Q7 | Table, 9 | Draw, ES, LF, critical activities | | 33; A-D-G-I and B-D-G-I |
| Q8 | Table, 11 | Draw, ES, LF, critical paths | | 23; B-D-G-J and B-E-H-J |
| Q9 | Table, 11 | Draw, passes, critical path; upper bound on a variable duration x ≥ 6 that leaves the time unchanged | Algebraic condition | 31; A-E-G-J; x ≤ 11 |
| Q10 | Table, 11 | Draw, passes, critical path; critical activities after A rises from 7 to 10 | | 40, B-C-F-G-I-K; then 42, A-C-F-G-I-K |
| Q11 | Table, 11 | Draw, passes, critical path; new time when G and J both become 9 | | 36, A-D-F-I-K; then 40 (A-D-F-G-J) |

## O29 (Oxford chapter 29, PDF pp1–20 = printed 885–904; A-level content: Gantt charts, resourcing)

Page numbers below are PDF positions; printed page = PDF + 884. Many Gantt-only questions show no precedences, and several of their float boxes cannot come from any precedence network (books-notes, O29-D1). Where a result depends on that, the row says so. "Peak" = largest number of workers at once.

### Narrative and worked examples

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| p2–4 narrative | Completed 8-activity network and its start/finish/float table | Draw the Gantt chart | Critical first, others at ES with dashed float; a "fence" shows a dependence | Network values verified (29; B-D-F-H); three layouts shown |
| p4 29.1 Ex 1 | Completed network, 11 activities | Gantt chart | Two critical paths | 21; A-D-G-J and C-F-I-K drawn as two rows |
| p6 29.1 Ex 2 | Table, 7 activities | Gantt chart; effect of B, then F, overrunning 3 days | Each starts on time | 27; B: no change; F: 30 |
| p8–9 29.2 Ex 1 | Gantt chart with worker numbers | Histogram at ES; least workers in minimum time; time with 8 workers | No table or network | Peak 15; 10 verified within the float boxes; nothing shown forces the printed 32 days for 8 workers (O29-D2) |
| p10–11 29.2 Ex 2 | Gantt chart of the p6 project with workers | Histogram; show 5 suffice; time with 4 | | Peak 6; 5 gives 27; 4 gives 36 (exact search agrees) |

### Exercise 29.1A (p5) and 29.1B (p7)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| 29.1A Q1 | Table with duration, ES, LF | Fill latest start, earliest finish, float; Gantt chart | No precedences given | Floats 0,7,2,0,7,0,0 (A–G) |
| 29.1A Q2a | Completed network, 9 | Gantt chart | | 37; A-D-F-G-H |
| 29.1A Q2b | Network with ES only | Gantt chart (needs backward pass) | | 19; A-C-F-H |
| 29.1A Q2c | Network with durations only, 8 | Gantt chart | | 25; A-B-D-F-H and A-C-F-H |
| 29.1A Q2d | Network, 10 | Gantt chart | | 28; A-D-H-I and C-E-H-I |
| 29.1B Q1 | Table, 8 | Gantt chart | | 26; A-C-E-G |
| 29.1B Q2 | Table, 11 | Gantt chart; effect of D and J each overrunning 2 days | | 21 (B-E-G-H-I); 22 |
| 29.1B Q3 | Pond-building table, 10, one worker each | Time alone; least time; Gantt chart; least workforce for the least time | | 31; 20; 3 workers |
| 29.1B Q4 | Flat-renovation table, 16 | Gantt chart | | 23; long single chain |

### Exercise 29.2A (pp9–10) and 29.2B (pp11–13)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| 29.2A Q1i | Gantt chart with workers | Histogram at ES; level | No precedences; float boxes treated as free | Peak 7 → 6 |
| 29.2A Q1ii | same | same | | 11 → 7 |
| 29.2A Q1iii | same | same | | Peak 15 and no rescheduling lowers it: compulsory parts overlap |
| 29.2A Q2 | Gantt chart with workers | Histogram; show 12 suffice; show 11 suffice if activities may be split | | Peak 14; **11 is reachable without splitting** (O29-D3) |
| 29.2B Q1 | Table with durations and workers, 9 | Histogram; show 3 fewer workers possible; time with 11 | | Peak 16; minimum 13; 11 workers take 18 (P = 16) |
| 29.2B Q2 | Network with workers in brackets, 12 | Histogram; least workers in minimum time; delay with 8 | | Peak 11; 9; 8 workers take 20 (+2) |
| 29.2B Q3 | Table with workers, 11 | Histogram; show peak can fall; delay with 5 and with 4 | | Peak 8; minimum 6; +4 and +6 (P = 22) |
| 29.2B Q4 | Table with workers, 12 | Histogram; schedule with 6 and count extra days | | Peak 8 (cannot be levelled within 24); 6 workers take 28 (+4) |

### Review (pp14–15), extension (p16) and assessment (pp17–20)

| Locator | Given | Asked | Conditions | What differs / result |
|---|---|---|---|---|
| Review Q1 | Network, 10 | Table of all four times | | 22; C-E-H-I |
| Review Q2 | Q1 answer | Gantt chart | | follows Q1 |
| Review Q3 | Gantt chart, 14 activities, five need more than one worker | Histogram; least workers in 18 days; 5 workers in one extra day | Precedences not given | Peak 8; 6; 5 in 19 |
| p16 Research | 7-activity network | Floats, critical activities, "drag" of critical activities | Enrichment, not in the specification (J) | 22; A-D-F-G; drag A 3, D 1, F 1, G 5 |
| Assessment Q1 | Network, durations only | Gantt chart; workers needed if every activity needs 3 | [5]+[1] | 57; A-B-D-E-G; 6 |
| Q2 | Network, 9 | Passes; critical path; float of H; effect of D taking 3 hours longer | [4][1][2][2] | 37; A-B-C-E-G-I; H 2; 38 |
| Q3 | Table, 11 | Network with passes; critical path; how long G and C can be delayed | [6][1][3] | 27; A-D-G-H-J-K; G 0, C 11 |
| Q4 | Partly filled times table, 8, decimals | Complete; Gantt; activities definitely at time 2.5 and possibly at time 9 | [8][3][1][3] | C 6.1; D LS 8.5; F float 3.4; definite B; possible C (certain), D, F |
| Q5 | Gantt chart (hours), two people per activity | Seen for certain at a clock time; lower bound for people; histogram with 8; finish if F cannot start until 2:30 pm | [1][2][3][2] | C and E; 21.5 h × 2 ÷ 9 → 5 by formula but 8 is the true minimum within the float boxes (O29-D4); 6:15 pm if H follows F (J) |
| Q6 | Gantt chart with workers (minutes) | Histogram; 9 workers in minimum time; new time with 8 | [4][3][4] | Peak 10; 9 fits; 8 workers cannot finish in 90 within the float shown; the new minimum depends on precedences not shown (O29-D5) |
| Q7 | Table with workers, 12 | Lower bound for 26 hours; histogram; whether to do C with 4 people in 5 hours | [2][4][3]; minimum time is 25 | 188 ÷ 26 → 8; levelled minimum is 9 either way; the change lowers the ES peak 11 → 10 and adds 1 hour (25 → 26) |
| Q8 | Network with workers, 10 | Passes; critical paths; histogram; explain levelling; delay with 10 workers | [4][2][5][2][2] | 28; A-C-G-H-J and B-E-G-H-J; peak 13; minimum 11; +1 day |

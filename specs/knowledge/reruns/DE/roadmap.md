# DE Critical path analysis: roadmap

Status: two agent audit rounds, an agent chain check and a later independent audit (1 blocker, 10 discrepancies, applied). No person has approved it.

Entry ids: C-1 to C-17 ([current record](exam-record-current.md)), L-1 to L-33 ([legacy record](exam-record-legacy.md)). Textbook pages are PDF positions: C5 (Cambridge ch 5), H4 (Hodder ch 4), O13 and O29 (Oxford chs 13 and 29). (J) marks a judgement of this folder. "Tested" means a rule was tried by script on random activity networks ([coverage.md](coverage.md)); that is evidence, not a proof. Marking is not covered here: see the entries and [chains.md](chains.md).

## 1. What is in the topic

| Clause (short wording) | AS | A level |
|---|---|---|
| DE1 construct, represent, interpret a precedence (activity) network using activity-on-node | yes | yes |
| DE2 earliest and latest start and finish times | yes | yes |
| DE3 critical activities, critical paths, float of non-critical activities | yes | yes |
| DE4 refine models; implications of possible changes | yes | yes |
| DE5 construct and interpret Gantt (cascade) diagrams and resource histograms | no | yes |
| DE6 resource levelling (heuristic procedures); restricted resources | no | yes |

AS pages printed 22 and 23; A level page printed 30. No algorithm, box layout or levelling heuristic is prescribed. C-17 in the current pack is a spanning tree question (DB), not this topic.

## 2. The model

A project is a set of **activities**, each with a **duration** and a list of **immediate predecessors** (the activities that must finish before it can start). The usual assumptions, which every time calculation below relies on:

- durations are fixed and known;
- an activity can start as soon as all its immediate predecessors have finished (no waiting or travel time);
- as many activities can run at once as the precedences allow, that is, there are **enough workers** (C5 p3 and O13 p2 say this);
- once resources are counted (A level): an activity is not interrupted, its workers all start and finish together, any worker can do any activity, equipment is available, unless the question says otherwise (C5 pp10-11; the other books do not list these).

Questions ask students to challenge these: C-3 (are there enough builders?), C-16 (name a limitation).

## 3. Ideas in the order students meet them

### 3.1 Precedence table and network (DE1)

Each activity is a node; arcs show precedence. Draw only immediate predecessors: if A precedes B and B precedes C, no arc A to C is needed (C5 p2; O13 p3 leaves such arcs out of its figure without comment). Adding such an implied arc changes no time (tested). Several exam networks and tables include implied ones all the same (current C-1: A-E, C-G, D-H; legacy L-1, L-2, L-9, L-23, L-27), as do some textbook lists and networks ([books-notes](books-notes.md)). So a table read from a diagram lists every activity with an arc drawn into the box: the L-1(b) scheme gives B, C for F with no bracket (S p2), while L-23(a) brackets the B (S p44). Some books and exams add a zero-duration **Start** or **End** box (H4 p2, O13 p3); C-5, C-9 and C-12 schemes condone an End box, and the C-9 report recommends one. Several activities can finish the project, and then each of them has the project time as latest finish (C-5, C-9, O13 p20 Q5). The reverse task, table from a network, is also asked (C-15(a)(i), L-1(b), L-14, L-23; H4 4.3 Q9).

Arcs do not represent events in this convention (C5 p2 and p16 say they do: see the register).

### 3.2 Forward and backward passes (DE2)

- **Earliest start (ES)**: 0 with no predecessor, otherwise the largest **earliest finish** (ES + duration) of the immediate predecessors. Work from the start.
- **Minimum project completion time** T: the largest earliest finish of any activity. It equals the length of the longest route through the network. It is a minimum only under the assumptions of §2; with too few workers the project can take longer.
- **Latest finish (LF)**: T with no successor, otherwise the smallest **latest start** (LF − duration) of the immediate successors. Work from the end.
- **Latest start** = LF − duration. **Earliest finish** = ES + duration.

The usual box holds ES, duration, LF (C5 p5, H4 p2, O13 p3, current figures). The two slips to watch: taking a predecessor's LF instead of its earliest finish in the forward pass (5A Q1 in C5 tests this), and wrong latest finishes (reports on C-1, C-5, C-7, C-9). One form of the second: using a successor's earliest start where its latest start is needed (the C-7 report says only that LF of A was given as 17 instead of 18; that 17 came from using the earliest start of its successor D, not its latest start, is a likely cause (J), and 17 is also the duration and latest finish of B).

### 3.3 Float and critical activities (DE3)

- **Float** (also total float, slack) = LF − ES − duration. It is never negative.
- **Critical activity**: float 0.
- The float is what one activity can lose (a later start or a longer duration) with T unchanged **while every other duration stays the same**. It is not a private allowance: activities on the same chain can share it (C5 p9, Key point 5.7; O13 13.2B Q2).

### 3.4 Critical paths (DE3)

A **critical path** is a chain of activities from a start activity to an end activity whose durations add to T. There is at least one; there may be several. Its activities are all critical.

To list them: take critical activities only, and follow an arc from X to Y **only if ES of Y = ES of X + duration of X**. A chain of critical activities joined by arcs is not necessarily a critical path. Example: A (3) precedes B (6) and C (2), and B also precedes C. A, B and C are all critical; A then C is joined by an arc but adds to 5, not 11. Extra, non-critical paths are a reported error (L-3, L-8, L-9, L-12 reports). C5 p5, O13 pp10 and 16 and O29 p2 word this more loosely.

Consequences (tested):
- The critical activities' durations add to T **exactly when there is only one critical path** (positive durations). C-5(c) asks for this.
- The first activity of a critical path has ES 0 (C-11).
- A longer duration, or a later start, for one critical activity delays the project by the same amount, other durations unchanged (C-11's false option says it may not).

### 3.5 Changes to a project (DE4)

For one change with everything else fixed, and unlimited workers:

| Change | Effect on T |
|---|---|
| One activity takes k longer, or starts k late | rises by k − float if k > float, otherwise unchanged |
| the same, k equal to float | T unchanged; that activity becomes critical and the old critical paths stay |
| the same, k greater than float | every new critical path goes through that activity |
| Other times, when the overrun is within float | T and the latest finishes of all following activities are unchanged, but the **earliest starts of following activities can rise**; latest finishes of preceding activities can also fall when the delay is extra time that has to pass after its predecessors finish (see below). C-6(b): G (float 5) takes 4 days longer; T stays 30, the earliest starts of I and J become 14, the latest finishes of I and J and both times of K are unchanged, and the latest finish of C falls from 11 to 7. When box times are asked, redo the passes |
| One activity takes k less | falls by the smaller of k and (T − longest route that avoids it); so **no saving unless it is on every critical path** |
| Activity dropped, successors still waiting for its predecessors | same as giving it duration 0; T cannot rise (C-7(c): check what now controls the successors) |
| A precedence removed | T cannot rise |
| New rule "Y cannot start until X has finished, plus a wait w" | rises by (EF of X + w) − (latest start of Y) if that is positive (w may be 0) |
| New rule "Y cannot start until w after X **starts**" | rises by (ES of X + w) − (latest start of Y) if positive (L-17(e)) |

**Two meanings of a late start.** Say which is meant before redoing the backward pass. The effect on T is the same; the earlier activities' latest finishes can differ.
- **A wait after the predecessors finish** counts as extra duration. Cambridge does this (C5 p9 WE5.6, times in minutes): D starting 3 late is D lasting 12 instead of 9, T goes from 46 to 47 and A's latest finish from 26 to 24. A wait of 2, within D's float, leaves T at 46 and still brings A's latest finish to 24 (our test, not a printed exercise).
- **A fixed earliest clock time** ("D cannot start before minute 26") leaves D lasting 9. Its latest start and A's latest finish stay at 26 while the wait is within D's float ("not before 27" gives T = 47 and lets A finish at 27). The critical-path statements (table rows 2 and 3, and §3.4) are for the extra-duration meaning: with a fixed clock time the delayed activity can have float 0 while no chain of durations from the start adds to T, unless the wait is counted in the chain.

A new rule must not create a loop. ES, latest start and EF here are the old values.

**Several changes at once: recompute the passes.** For several **increases**, the increase in T is at least the largest single effect and at most the sum of the overruns. (With a mixture of increases and reductions these bounds need not hold.) It is **not** the largest single effect, and it can be **more than the sum of the single effects**: two delays each within float can together delay the project when they share a chain (tested; O13 13.2B Q2). L-2(d), L-18(e) and L-19(e) ask for two changes.

**Shortening** (C-9(b) and C-16(b) ask which single activity to reduce; neither sets a target time): find, for each candidate, the new longest route; a critical activity may save less than the reduction, or nothing, because another route takes over. To reach a **target time** with several reductions, **every route longer than the target** must lose its excess, including routes that were not critical at first (L-25: J starts with float 1 and must be cut).

**With costs** (books and legacy L-25, L-30; no current entry asks for a cost calculation): compare the possible combinations. Neither short cut is guaranteed to be cheapest: cutting the cheapest way one unit at a time and never undoing a cut, or cutting everything to its minimum and then relaxing (the approach of H4 p6). Counterexamples are in [coverage.md](coverage.md).

**Unknown duration** (L-4(d), C5 5A Q9, C5 Mixed Q6, O13 assessment Q9): take T and the activity's LF as fixed by the routes that do not depend on the unknown (safe when the activity has float at the value used). Then T is unchanged while the duration is at most LF − ES, and the activity is non-critical while strictly less. If the activity is critical at the value used, T was set by a route through it: use the shortening row above, as cutting it may lower T, or leave T unchanged with the activity no longer critical. C-13 is the reverse case: the activity is stated to be on the critical path, so its duration equals LF − ES.

### 3.6 Gantt (cascade) charts (A level, DE5)

One bar per activity against time, starting at ES or at latest start **as the question says**. Where it states no rule (legacy L-19(d), L-21(c), L-26(c), L-31(d)), use earliest starts with float after the bar, as the three printed scheme charts (L-19, L-21, L-26) do. Float is drawn as a dashed extension, after an ES bar and before a latest-start bar (C5 p10). Label every bar. Critical activities on one critical path can share a row (C-2, C5 p10, H4 p10, O29 p2); critical activities that run at the same time, on different critical paths, cannot. All-ES and all-LS schedules both obey the precedences, but picking each start separately inside its own window need not (tested): after moving a bar, check its successors. The chart alone does not show the precedences (C5 p10); O29 p3 draws a "fence" to show one.

**In progress at a given time** (H4 p11; O29 assessment Q4(c), Q5(a)): an activity is certainly taking place between its latest start and its earliest finish (if the first is earlier), and can possibly be taking place anywhere between its ES and its LF.

### 3.7 Resource histograms (A level, DE5)

An activity may need no workers: it takes time but adds nothing to the histogram, even if it is critical (C5 pp11-12). Height = number of workers in use; time across; blocks labelled with their activity; no float shown; no holes or overhangs, although there may be horizontal gaps (a period with no workers) (C5 p12). Critical activities are usually placed along the bottom (C5 p12 Key point 5.9; not necessary, see the C-14 report). A block can be stepped (C5 p12; C-4 scheme). Assume ES starts unless told otherwise (L-7 asks for latest starts). With no splitting and fixed worker numbers, the area equals the sum of duration × workers whatever the schedule, which checks a drawing.

### 3.8 Levelling and limited workers (A level, DE6)

**Resource levelling** moves non-critical activities within their float to lower the peak; with a fixed workforce too small for that, activities are delayed and T grows (C5 p12, H4 p11, O29 p8). Levelling does not mean "within float only": in all three current levelling asks (C-4(c), C-8, C-14(c)(ii)) the worker limit is given and the time grows (60 to 96, 45 to 50, 60 to 66), and C-8 calls the longer schedule correctly levelled. None asks for levelling within the original time; legacy L-28(c) and L-33(d) do. The specification calls the procedures heuristic; H4 p11 says the result is not guaranteed optimal. A simple rule such as "whenever workers are free, start the most urgent activity" did fail to find the best time in tests.

Assume no splitting, interchangeable workers and fixed worker numbers. Then:

- Start times that obey the precedences can be staffed by n workers exactly when their histogram never exceeds n. So "it can be done with n" is shown by giving one such timetable.
- Lower bounds on the workers needed to finish in T: the most any activity needs; (sum of duration × workers) ÷ T, rounded up; and the most needed at any instant by parts of activities that cannot move (an activity must be running from its latest start to its earliest finish, if the first is earlier; C5 p11 uses this). **None of these, or all together, need be enough** (tested). H4 p12's "smallest possible" 4 is a bound; 6 are needed.
- Lower bounds on the time with n workers: T, and (sum of duration × workers) ÷ n. The true minimum can be higher (C-14: bounds 60 and 59, true 66).
- With one worker and one person per activity, the time is the sum of the durations (L-1(g)).
- With fewer workers than the peak at earliest starts, the project is **not** necessarily delayed (L-29(g): peak 4, three finish on time).
- Giving one worker the critical path and another the rest is not in general optimal.
- Allowing an activity to be split can shorten the best time (tested), so say whether splitting is allowed. L-3(e) states "activities continuous" in the scheme.

## 4. Choosing a method

| Asked | Do |
|---|---|
| times, critical activities, float | forward pass, backward pass, subtract |
| critical paths | follow tight arcs only (§3.4); check each sum is T |
| one delay or overrun | for T, compare with that activity's float; for the times of other activities, redo the passes (§3.5: following earliest starts can move even within float) |
| two or more changes, a removal, a new rule | redo the passes (or use §3.5 for a single new rule) |
| a clock time or deadline (C-15) | finish = start time + T; latest start of a second chain = finish of the main project minus the length of the chain, added to the start time (25 − 19 = 6 minutes, so 6:36 pm) |
| which to shorten | test each candidate against all routes, not just the critical one |
| a claim about the project | give a number or a named route, then say whether the claim holds and under what assumption |
| can n workers finish in time | look for a timetable; to show they cannot, use a bound or show which activities are forced to overlap; these need not be enough (§3.8), and then argue through the possible placings |

## 5. How it is examined

Counts by family over every entry are in [catalogues §6](catalogues.md). In the current pack (16 DE entries, 85 marks on the paper): items of one or two marks on box values or a true statement (C-10, C-11, C-13); passes, float or critical path followed by a change, shortening or claim (C-1, C-5, C-6, C-9, C-12, C-16); building the network and using it in context (C-3, C-15); Gantt charts (C-2, C-7); histograms and levelling (C-4, C-8, C-14). Questions often ask for a written reason in context. The legacy pack (33 entries, 463 marks) has long multi-part questions; 17 involve limited workers or a histogram, and speeding up at a cost appears only there (L-25, L-30) and in L-27 (choosing an extra tradesman).

## 6. How students go wrong

Sources are in [catalogues §8](catalogues.md).

- Wrong latest finishes and arithmetic slips that then spoil the critical paths.
- Listing a route through critical activities that is not a critical path, or missing one of several.
- Not stating the minimum time, or a change's effect, activity by activity.
- Explaining a delay without using the float, or answering a claim with no comparison.
- Gantt charts without floats; histograms with holes, overhangs, no labels, or drawn as Gantt charts.
- Using earliest starts when latest were asked.
- Shortening or delaying without checking other routes; shortest-looking histogram chosen although it breaks a precedence (C-8).

## 7. AS against A level

AS is DE1 to DE4: network, four times, critical activities and paths, float, effects of changes. A level adds Gantt charts, histograms (DE5), levelling and restricted resources (DE6). In the current pack 17 of 85 DE marks need DE5 or DE6 (J: C-2(b) 3, C-4(b)(c) 6, C-7(b) 3, C-8 1, C-14(c) 4). A limited workforce can still be raised in words at AS level (C-3(b); J, the pack prints no level). C5 marks its second-year material "Y2"; Oxford puts it in chapter 29; H4 marks no boundary.

**Outside the specification, or not asked (J):** activity-on-arc networks and their dummy activities (the specification says activity-on-node; one legacy scheme, L-33, also accepts activity-on-arc); "drag" (O29 p16 enrichment). Cost calculations and time lags appear in books and legacy questions. Splitting an activity appears in the books only: no legacy question asks for it or allows it (L-3(e) assumes activities are continuous, and reports treat split bars as errors). Reading any of these as part of DE4 is a judgement.

## 8. Neighbouring topics

DA (graph vocabulary; O13 assumes its graphs chapter) and DB (network algorithms: C-17 is a spanning tree question filed with this pack). CPA finds a **longest** route through a directed network with no cycles; it is not the shortest-path work of DB (J).

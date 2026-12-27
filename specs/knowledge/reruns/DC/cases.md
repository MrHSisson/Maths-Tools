# DC Network flows: textbook cases

One row per worked example and exercise question. Questions are described in our own words; figures are not reproduced. No marks. The last column is this record's own solution, not a printed answer (none of the four extracts has an answers section).

**Books and locators**

- C3 = Cambridge chapter 3 extract. No printed page numbers, so `p` is the PDF page (1–21).
- H5 = Hodder chapter 5, printed pages 75–89.
- O12 = Oxford 12.7 "Network flows 1", printed pages 392–398.
- O28 = Oxford 28.2 "Network flows 2", printed pages 864–877.

**Shorthand:** `6n/8a` = 6 nodes and 8 arcs as printed (dummy arcs not counted). "upper" = one capacity per arc. "low,up" = lower and upper capacity pair. WE = worked example. MP = mixed practice. S, T = source and sink.

Printed errors are flagged ⚠ here and listed in [books-notes.md](books-notes.md).

## C3 (Cambridge)

### Before you start and section 1, flows and cuts (p1–10)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| C3 p1–2 Before you start Q1 | directed network 4n/5a | longest route two ways (directed; undirected without repeating an arc) | prerequisite from ch 2, not a flow question | route length, not flow | 8; 11 |
| C3 p3–4 WE3.1 | 6n/8a, upper; only source and sink arcs have arrows | which arcs must be directed; why one source arc's flow is limited; show a path-by-path flow is feasible | undirected middle arcs | builds arc-flow table and node in/out table | flow 21 feasible |
| C3 p4 WE3.2 | WE3.1 network | find a flow of a stated larger value | as WE3.1 | flow given as four paths with amounts | 23 is in fact the maximum (cut 23); the book leaves that open |
| C3 p5–6 WE3.3 | directed 6n/9a, upper | list every cut and its value | all arcs directed | 16 cuts; some have backward arcs, one arc crossed twice | all 16 values correct; minimum 30 |
| C3 p7–8 WE3.4 | pipe network 8n/12a, upper, litres per second | route capacities, combined routes, cut values, bounds they imply, maximum with a cut | context; all directed | multi-part build from single routes to theorem ⚠ | 28 |
| C3 p8 3A Q1 | 6n/9a, upper | multiple choice: possible flow along one long route | single route | two options fit ⚠(J) | route limit 5 |
| C3 p8 3A Q2 | Q1 network | value of the cut separating {S,A,B} from the rest | cut given as node sets in words | partition form | 30 |
| C3 p8 3A Q3 | Q1 network | largest possible flow in one arc | — | arc limit fixed by what can reach its tail, not by its own capacity | 12 |
| C3 p8 3A Q4 | Q1 network | value of a cut written {…}/{…} | — | set notation | 23 |
| C3 p8–9 3A Q5 | 7n/10a, one source, two sinks, upper | capacities of the two supersink arcs; why both cannot be saturated | supersink named | reasoning from source supply | at least 15 and 14; source supplies only 18 |
| C3 p9 3A Q6 | 7n/11a with three drawn cuts | value of each drawn cut | one curve crosses an arc twice; one has a backward arc | read cuts from a curve | 39, 55, 36 |
| C3 p9 3A Q7 | Q6 network | find a maximum flow; prove it with the theorem | — | flow + cut proof | 31, cut at the sink |
| C3 p9 3A Q8 | Q7 network, one arc's flow fixed at 8 | largest flow in each of three other arcs | partial flow given | conditional arc bounds; third part reads two ways ⚠(J) | 4; 3; 12 from arc limits (8 if the total must also be maximal) |
| C3 p9–10 3A Q9 | Q7 network with one change at a time | effect on the maximum flow of raising a capacity, reversing an arc, lowering a capacity | — | sensitivity | +1 (to 32); unchanged; 29 |
| C3 p10 3A Q10 | square-style pipe network 8n/12a, source and sink not labelled S,T | identify source and sink; maximum through one node; show the maximum is a stated value | must deduce source/sink from arrows | node throughput; "vertex" used | source C, sink B; 7; 16 |

### Section 2, variations (marked Year 2; p11–16)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| C3 p11 WE3.5 | WE3.4 shape with one capacity changed; circled initial flow | mark potential increase and decrease on every arc | upper only | builds the labelled diagram | labels correct; value 15 |
| C3 p11–12 WE3.6 | WE3.5 labels | augment to a maximum, listing routes; confirm with a cut | one route runs backwards along an arc | labelling procedure with backflow | 25 |
| C3 p12–13 WE3.7 | 7n/9a, low,up | flow in one arc; flow in another; value of a cut with backward arcs; potentials at a given flow; a flow of a stated value | lower capacities | cut = forward upper − backward lower | 3; 1; 20; +3/−4; 12 is the only feasible total |
| C3 p13–14 WE3.8 | WE3.3 network, one node limited | redraw for the node limit; maximum flow and matching cut | node capacity | split node into in and out; cut crosses an arc twice | 28 |
| C3 p14 3B Q1 | 7n/10a, low,up | multiple choice: largest flow in one arc | lower capacities | arc bound set by the other arcs | 4 |
| C3 p15 3B Q2 | Q1 network | smallest flow through one node | — | a minimum, not a maximum | 6 |
| C3 p15 3B Q3 | Q1 network | value of a cut named by its arcs | one backward arc | subtract a lower capacity | 21 |
| C3 p15 3B Q4 | 7n/9a, low,up | explain why no feasible flow exists | infeasible by design | argument at one node | one node needs at least 6 out but at most 4 in |
| C3 p15 3B Q5 | 6n/9a shown only as potential increases/decreases (no arc arrows ⚠(J)); one lower capacity stated | deduce the flow and the upper capacity of that arc | — | read potentials backwards | 24; 33 |
| C3 p15 3B Q6 | Q5 labels; one upper capacity stated | flows in two arcs out of the same node | — | forced by conservation and lower ≥ 0 | 3 and 7 |
| C3 p15 3B Q7 | Q5 labels | largest extra along a route; new potentials | — | updating labels | 9; 3/25, 4/25, 0/9 |
| C3 p15–16 3B Q8 | 8n/12a, low,up, circled initial flow | maximum through a node; why a second node limit changes nothing; redraw for a two-sided node restriction with unknown x; maximum in one arc in terms of x | node has both a minimum and a maximum | algebraic node restriction | 10; supply to that node is at most 10; min(3, x − 6) |
| C3 p16 3B Q9 | Q8 network after restriction | augmenting route through a named arc; amount in x; new potentials; further augmentation to the maximum; prove it | x | a second route exists that does not depend on x; answer depends on x only when x = 8 | min(3, x − 8) along the direct route; maximum min(22, x + 13) |

### Mixed practice 3 (p17–21)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| C3 p17 MP1 | 6n/8a | multiple choice: value of a cut named by its arcs | one backward arc | arcs-list form | 13 |
| C3 p17 MP2 | 6n/7a, maximum stated | multiple choice: which arcs must be saturated | — | two options are both right ⚠(J) | both arcs of the minimum cut |
| C3 p17–18 MP3 | 7n/9a | largest flow along one arc; along one route | — | limit from downstream arcs | 8; 12 |
| C3 p18 MP4 | MP3 network with two drawn cuts (text says question 1 ⚠) | value of each cut | backward arc | drawn curves | 35; 33 |
| C3 p18 MP5 | MP4 network | find a cut of a stated value; a flow of that value; conclude | — | theorem used in reverse | cut {S,A,C,D}; 27 is maximum |
| C3 p18 MP6 (Y2) | 7n/10a | flow along a long route; potentials diagram; augment to maximum; value; proving cut | augmentation | full labelling from one seeded route | 17; 37; cut {S,A,B,C,D} |
| C3 p19 MP7 | one source, two sinks, 6n/8a | add supersink with weights; why an arc can never be full; largest flow in another; maximum by inspection; a family of maximum flows with one arc x | supersink | parametrised maximum flow | weights at least 42 and 9; 5 and 5; 38; 0 ≤ x ≤ 5 |
| C3 p19 MP8 (adapted from AQA 2014) | pipes 10n/19a, two drawn cuts | cut values; a flow of a stated value with given flows into the sink; maximum with one arc blocked; show maximal | "by inspection" | blocked arc | 60 and 80; 60; 45 |
| C3 p19–20 MP9 (Y2) | 7n/10a, low,up | value of a stated cut; minimum and maximum through a node; a flow with stated values; augment along a route; find a cut equal to the stated maximum | ⚠ no feasible flow exists as printed | lower capacities with a cycle | cut 21 correct; later parts cannot be done; maximum stated as 14 is impossible |
| C3 p20 MP10 (adapted from AQA 2015, Y2) | pipes 10n/19a, circled initial flow | value of initial flow; labelling to maximum with paths and arc flows; proving cut with arcs; maximum with one node limited ⚠ (part letter printed twice) | augmentation; node limit found by inspection | largest labelling task in the chapter | 100; 118; 113 |
| C3 p20–21 MP11 | 8n/14a, some arc flows circled, one arc undirected | identify sink; why the undirected arc's direction is forced; all flows if it carries 0; if it carries x | conservation only, no capacities | algebraic flow completion | sink G; unknown flows with 0: 1, 9, 8, 5, 8, 9; with x the last two become 8 + x and 9 + x |

## H5 (Hodder)

### Introduction, language and the theorem (p75–79)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| H5 p75 opening task | undirected 4n/5a | list all routes between two nodes | not a flow problem | warm-up | four routes |
| H5 p76 Example 5.1 | 6n/9a, upper | find a maximum flow by inspection | — | flow before cuts are defined | 70 |
| H5 p78 Ex5.1 Q1 | 8n/12a, no S or T labels, one drawn cut | name source and sink; capacity of the cut | identify source/sink from arrows | "capacity" used for a cut | B, E; 27 |
| H5 p78 Ex5.1 Q2 | two 7n/11a networks differing in one arc's direction | minimum cut in each; matching flow | — | effect of reversing one arc | 15 and 14 |
| H5 p78 Ex5.1 Q3 | 5n/7a | list all cuts and values; maximum; a flow pattern | — | exhaustive cuts | 8 cuts; 20 |
| H5 p79 Ex5.1 Q4 | 8n/14a | source and sink; two cuts given as node sets; what they say about the maximum | — | two cuts give bounds; the smaller is tight | B, E; 19 and 34; at most 19 (and it is 19) |
| H5 p79 Ex5.1 Q5 | 7n/11a actual flows, five unknown | find the unknowns | conservation only | flows, not capacities | a 17, b 2, c 5, d 18, e 7 |
| H5 p79 Ex5.1 Q6 | 5n/7a | all cuts; maximum; a flow | — | as Q3 | 8 cuts; 8 |

### Multiple sources and augmentation (p80–85)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| H5 p82–83 Example 5.2 | 6n/8a, initial flow | augment to a maximum with labels; justify | upper | worked labelling ⚠ (false sentence; final diagram arrow) | 14 |
| H5 p84 Ex5.2 Q1 | gas network in context: three supplies with availabilities, 8n/9a | add single source and sink; maximum by inspection with pipe flows; prove | supersource arcs carry availability | supply limits as dummy-arc capacities | 27 |
| H5 p84 Ex5.2 Q2 | Ex5.1 Q1 network | augment to a maximum; prove | — | reuse | 15 |
| H5 p84 Ex5.2 Q3 | Ex5.1 Q3 network | augment to a maximum | — | reuse | 20 |
| H5 p84 Ex5.2 Q4 | 9n/14a, two sources with supply limits, three sinks | add supersource and supersink; maximum and amount to each sink | supply limits | split between sinks is not unique | 47 |
| H5 p84 Ex5.2 Q5 | 6n/8a, capacities and circled flows | minimum cut; why the current flow is not maximal; an augmenting path and new flows | — | path goes backwards along one arc | cut 22; flow now 19; extra 3 |
| H5 p85 Ex5.2 Q6 | 8n/12a, capacities and flows, one drawn cut | augment to maximum; explain how the drawn cut proves it | — | cut has a backward arc | 38 to 43 |

### Refinements (p85–88)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| H5 p86 Activity 5.1 | 5n/6a, low,up | maximise by inspection | lower capacities | — | 21 |
| H5 p86 Activity 5.2 | same | find a cut of a stated value | — | the minimum cut is one the text did not list | {S,B,C}: 21 |
| H5 p86 Example 5.3 | same, initial flow by paths | augment with the potentials network | lower capacities | potentials use flow − lower ⚠ (text bound loose) | 19 to 21 |
| H5 p86 Activity 5.3 | the potentials network | identify a route through it | — | finishes Example 5.3 | one route, extra 2 |
| H5 p87 Ex5.3 Q1 | Fig 5.28: 6n/9a with one node limited (already split) | maximum flow pattern | node capacity | split given | 50 |
| H5 p87 Ex5.3 Q2 | Ex5.2 Q1 plus a new pipe between two pumping stations; later one station also takes delivery | augment to the new maximum; describe how to remodel (no calculation) | direction of new pipe not stated ⚠ | modelling change | 27 or 30 by direction |
| H5 p87 Ex5.3 Q3 | 5n/7a, low,up | maximum flow pattern | lower capacities | — | 21 |
| H5 p87 Ex5.3 Q4 | symmetric capacity matrix, 7n/11 undirected roads | draw; maximum between two named towns with flow pattern; prove | matrix input, undirected | source/sink named by the question | 8 |
| H5 p87 Ex5.3 Q5 | 6n/7a | maximum with working; prove | upper | — | 19 |
| H5 p87 Ex5.3 Q6 | undirected 5n/7a | show a stated flow; cut of that capacity and its meaning; maximum if one arc must carry at least 2 in a stated direction, and the flow needed in another | undirected, then one forced direction | lower bound on an undirected arc | 27; cut {S,C}; 20 with 11 |
| H5 p88 Ex5.3 Q7 | 6n/7a, capacities and flows | minimum cut and why current flow is not maximal; maximum flows; then one arc may go either way | direction change | two-way arc raises maximum | 24; 26 |

## O12 (Oxford 12.7)

### Worked examples (p393–397)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| O12 p393 Example 1 | 6n/11a with circled flow, two unknowns | unknown flows; value; saturated arcs | feasible flow | conservation | 6, 6; 15; three arcs |
| O12 p394 Example 2 | 6n/9a, three drawn cuts | cut set, source and sink sets, capacity of each | backward arc in one | three descriptions of a cut ⚠ (one sum) | 16 and 22 correct; first sum does not match the figure |
| O12 p395 Example 3 | 4n/5a | all cuts and capacities; maximum | — | exhaustive cuts ⚠ (one cut set) | 13 |
| O12 p395 Example 4 | 6n/9a | minimum cut by inspection; matching flow | — | "look at the smallest capacities" heuristic (not general) | 7 |
| O12 p397 Example 5 | 5n/7a, one source, two sinks | show two given path flows; find two more to reach a stated total; show maximal | dummy supersink | ⚠ first solution diagram already shows the final flow | 10 |

### Exercise 12.7A (p396)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| O12 p396 12.7A Q1a | 5n/8a, three drawn cuts | cut set, source/sink sets, capacity for each | — | read curves | {S} 41; {S,A} 52; {S,B,C} 38 |
| O12 p396 12.7A Q1b | 8n/13a, three cuts | same | several backward arcs | denser | {S,A,C,E} 90; {S,B} 70; {S,A,B,D,F} 69 |
| O12 p396 12.7A Q1c | 8n/12a, three cuts | same | one bent curve encloses two nodes | — | {S,C} 144; {S,A,B,C,D} 106; {S,A,B,C,E,F} 117 |
| O12 p396 12.7A Q1d | 7n/12a, three cuts | same | backward arcs | — | {S,A} 104; {S,A,B,D} 131; {S,A,B,C,E} 118 |
| O12 p396 12.7A Q2 | Q1a network | a cut of a stated capacity; a flow of that value; deduction | — | theorem in reverse | {S,C}; maximum 35 |
| O12 p396 12.7A Q3 | Q1b network | minimum cut; matching flow | — | none of the drawn cuts is minimal | 24 |
| O12 p396 12.7A Q4 | 7n/12a | maximum flow and minimum cut by inspection | — | — | 17, {S,B} |
| O12 p396 12.7A Q5 | 7n/11a | minimum cut by inspection; matching flow | — | cut asked first | 12, {S,B,C,E} |

### Exercise 12.7B (p398)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| O12 p398 12.7B Q1 | 7n/12a, two sources, one sink | name sources; add supersource; largest flow with three arcs saturated; show by a cut it is the network maximum | some saturated arcs stated | conditional maximum | 15 |
| O12 p398 12.7B Q2 | one-way streets 10n/16a, two entries, two exits, hundreds of cars per hour | add supersource and supersink; maximum along three routes; a flow of stated value by inspection; cut proving it | context | route bottlenecks | 5, 5, 6; 19 |
| O12 p398 12.7B Q3 | grid 12n/17a | sources and sinks; add dummies; show an upper bound; flow reaching it | — | grid layout, identify ends from arrows | 28 |
| O12 p398 12.7B Q4 | from–to table, 8n/13a | sources and sinks; draw with dummies; why a bound holds; flow reaching it | table input ⚠ (table called flows, used as capacities) | table to network | 44 |

## O28 (Oxford 28.2)

### Worked examples (p866–875)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| O28 p866–867 Example 1 | 4n/5a, initial flow by paths | maximum by labelling | one augmentation reduces a flow | smallest backflow case | 11 |
| O28 p867–868 Example 2 | 6n/9a, initial flow by paths | augment, recording paths in a table; show maximal by the theorem | table format | ⚠ no cut is printed for the second part | 30, cut {S,A,B,C} |
| O28 p870–871 Example 3 | 4n/5a, low,up, initial feasible flow | augment; confirm with a cut | lower capacities | cut subtracts a lower capacity | 14 |
| O28 p873–874 Example 4 | 8n/12a, two sources, two sinks | maximum by initial flow and augmentation | supersource and supersink (dashed) | dummy capacities set to exact totals | 19 |
| O28 p874–875 Example 5 | 4n/5a with two node limits | maximum flow | node capacities | both nodes split; answer mapped back to original | 8 |

### Exercise 28.2A (p871–872)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| O28 p871 28.2A Q1 | 5n/8a, initial flow by three paths | label and augment to maximum; confirm by theorem | — | — | 39 to 45 |
| O28 p871 28.2A Q2 | 8n/12a, initial flow | augment; confirm | — | shape of O12 12.7A Q1c, new values | 80 to 100 |
| O28 p871 28.2A Q3 | Q2 network, different initial flow | augment again | — | this start forces a backward step | 90 to 100 |
| O28 p871 28.2A Q4 | 7n/12a, source and sink totals stated, initial flow | augment until that total is reached | target known | — | 16 |
| O28 p872 28.2A Q5 | 7n/12a | own initial flow, augment; confirm by theorem | no initial flow given | — | 118 |
| O28 p872 28.2A Q6a | 4n/5a, low,up | a feasible flow if one exists | lower capacities | finding a start | exists; maximum 16 |
| O28 p872 28.2A Q6b | 4n/5a, low,up | same | — | infeasible | none: one node needs at least 8 out, at most 6 in |
| O28 p872 28.2A Q6c | 5n/8a, low,up | same | — | — | exists; maximum 20 |
| O28 p872 28.2A Q6d | 6n/9a, low,up, contains a cycle | same | — | — | exists; maximum 11 |
| O28 p872 28.2A Q7 | the feasible networks of Q6 | a minimum cut for each | lower capacities | subtract backward lower capacities | a {S,B}; c {S} or {S,C}; d {S,B} |
| O28 p872 28.2A Q8 | 6n/9a, low,up, circled feasible flow | label to maximum; confirm | initial flow given | — | 12 to 15, cut {S,A} |

### Exercise 28.2B (p876–877)

| Locator | Given | Asked | Conditions | What differs | Checked (mine) |
|---|---|---|---|---|---|
| O28 p876 28.2B Q1 | 7n/12a, two sources, one sink | add supersource; augment; redraw original with flow and minimum cut ⚠ typo | — | same network as O12 12.7B Q1 | 15 |
| O28 p876 28.2B Q2 | one-way streets 10n/16a with a charge on a share of vehicles | add dummies; maximum flow; estimate largest charge collected in an hour | context | same network as O12 12.7B Q2; flow turned into money | 19 hundred vehicles; £3040 |
| O28 p876 28.2B Q3 | 5n/7a, one node limited | maximum on a modified network | node capacity | — | 11 (12 without the limit) |
| O28 p876 28.2B Q4 | grid 12n/17a | sources and sinks; augment to maximum; proving cut | — | same network as O12 12.7B Q3 | 28 |
| O28 p876–877 28.2B Q5 | 7n/10a, two sources, two sinks, two node limits | name ends; modified network with an initial flow of a stated total; augment to maximum | node capacities plus dummies | combines both devices | 16 (18 without limits) |
| O28 p877 28.2B Q6 | 6n/9a, low,up | maximum and proving cut | find own initial flow | — | 16, cut {S,A} |
| O28 p877 28.2B Q7 | from–to table of low,up pairs, 6n/9a | maximum with safety minima; does it change without them | table input, context | with and without lower capacities | 23; 24 |
| O28 p877 28.2B Q8 | 7n/12a, low,up and one node limit | maximum and proving cut | lower capacities with node split | both refinements together; the node limit does not reduce the maximum | 31 |

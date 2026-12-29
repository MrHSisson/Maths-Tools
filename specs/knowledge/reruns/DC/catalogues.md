# DC Network flows: catalogues

Status: built and audited by agents (audit rounds 1 and 2 applied; round 2 fixes not rechecked). Not independently approved.

Citations: C- and L- entries are in [exam-record-current.md](exam-record-current.md) and [exam-record-legacy.md](exam-record-legacy.md); textbook locators are those of [cases.md](cases.md) (C3 p = PDF page; H5, O12, O28 printed pages). (J) marks a judgement of this folder. Counts were made by script from the lists shown here.

Mark-by-mark exam chains are in [chains.md](chains.md) and loose question styles in [styles.md](styles.md).

## 1. Book starting points and sequence

| Book | Starts from | Order |
|---|---|---|
| C3 (Cambridge ch 3) | modelling with directed arcs and conservation, after a prerequisite check on network language (p1–3) | flows → feasible flows → cuts and values → minimum cut → theorem → supersource/sink → (Year 2) potentials → labelling → lower capacities → node limits |
| H5 (Hodder ch 5) | listing routes; capacity, flow, source, sink (p75–76) | maximum flow by inspection **before** cuts → cuts and theorem (p77–78) → several sources/sinks (p79) → augmentation (p80–85) → node limits (p85) → lower capacities (p85–88) |
| O12 (Oxford 12.7) | capacitated network with feasibility and conservation (p392) | flow value → saturated arcs → bottleneck → cut → capacity of a cut → theorem → supersource/sink (p392–398) |
| O28 (Oxford 28.2) | recap of 12.7 (p864) | augmentation by eye → reducing a flow → labelling → lower capacities → supersource/sink with augmentation → node limits (p864–877) |

## 2. Scope

Clause wording is in [roadmap §1](roadmap.md). "Current entries" uses the judgement clause tags of the current record; "legacy entries" are those whose parts need the content (J, by the action codes of §6). Legacy levels are unknown.

| Clause | AS | A level | Current entries | Legacy entries | Textbook sections |
|---|---|---|---|---|---|
| DC1 directed-arc models | yes | yes | C-3 (1 tagged; every entry uses a directed network except C-1, which has none) | all 35 DC entries | C3 p1–6; H5 p75–79; O12 p392–393; O28 p864 |
| DC2 cut values | yes | yes | 13: C-2, 3, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17 | 34: all DC entries except L-23 value, find, tabulate or reason from a cut | C3 p5–6; H5 p77–79; O12 p394–395; O28 p864–865 |
| DC3 theorem | yes | yes | 12: C-1, 2, 3, 4, 6, 7, 9, 11, 14, 15, 16, 17 | 29 ask for a bound or a proof of maximum: all except L-3, 8, 11, 21, 23, 24. Of these, 25 ask to confirm, prove or justify the maximum (usually with a cut of the same value): L-2, 4, 5, 6, 7, 9, 10, 12, 15, 16, 18, 19, 20, 22, 25, 26, 27, 28, 30, 31, 32, 33, 34, 35, 36; L-1, 13, 14, 17 ask what can be deduced | C3 p6–8; H5 p78; O12 p395–396; O28 p864–865 |
| DC4 supersource/supersink | yes | yes | 8: C-2, 4, 5, 6, 8, 9, 12, 15 | 6 add them: L-4, 7, 13, 26, 33, 34 (other entries have several sources or sinks without asking for super nodes) | C3 p8; H5 p79, p84; O12 p397–398; O28 p872–876 |
| DC5 augmentation | no | yes | 4: C-4, 9, 14, 17 | 31: all DC entries except L-1, L-3, L-21, L-25 | C3 p11–12 (Year 2); H5 p80–88; O28 p864–877 |
| DC6 lower capacities | no | yes | 5: C-2, 6, 9, 10, 17 | 8: L-1, 5, 10, 12, 14, 16, 17, 27 | C3 p12–16 (Year 2); H5 p85–88; O28 p869–877 |
| DC7 refinements, node limits | no | yes | 1: C-17 | 5 node limits: L-8, 11, 18, 21, 22 | C3 p13–16 (Year 2); H5 p85, p87; O28 p874–877 |

**AS-compatible current entries (J):** C-1, 3, 5, 7, 8, 11, 12, 13, 15, 16 (10 of 17) need only DC1–DC4. C-2, 4, 6, 9, 10, 14, 17 need A level content (lower capacities or augmentation).

Questions about changing a network (arc removed, raised, added) are in C-4, C-9, C-14 and L-6, 9, 20, 25, 30, 36. The specification does not name them; they are placed with the method they use (J). DC7 ("Refine network flow problems including using nodes of restricted capacity") gives node limits as an example, so "refine" may also cover arc changes, which would make those parts A level only (J).

**Outside this topic:** L-29 (drawing a directed graph from a matrix) is filed as DA (J). C3's prerequisite on longest routes is not a flow question.

## 3. Vocabulary and notation

| Term | Meaning | Where used |
|---|---|---|
| node / vertex | a point of the network | books use both; current questions say "node"; legacy questions say "vertex" (L-1, L-8) and not "node"; also "vertex" in C3 3A Q10 and the C-17 scheme |
| arc / edge | a directed connection with a capacity | both: legacy L-2 to L-19 and L-24 say "edge"; "arc" in the current pack, L-1 and many later legacy entries; C-17 also says "edge" |
| capacity; upper capacity | most an arc can carry | all; some legacy questions word it "maximum flow along each arc" (L-1, L-25, L-27) or "maximum possible flow" (L-35) |
| lower (and upper) capacity; minimum/maximum capacity | least and most | "lower, upper" C3 p12, H5 p86, exams; "minimum/maximum" O28 p869 |
| flow; value of the flow | amounts on arcs; total from source to sink | all; O12 p392 |
| feasible flow | within capacities and conserved | O12 p392; C-9, C-17, L-5 |
| conservation | in = out at intermediate nodes | C3 p3; H5 p76; O12 p392 |
| source; sink | only arcs out; only arcs in | H5 p76; C-12, C-15, L-22 |
| supersource (super-source); supersink | added single source and sink | spec DC4 "supersources and supersinks"; legacy "super-source" (L-7, L-34) |
| saturated | flow equals capacity | C3 p5; H5 p76; O12 p393; C-4 |
| bottleneck | the restricting set of saturated arcs | O12 p393; C3 p6 |
| cut; value of a cut / capacity of a cut | separation of S from T; its total | "value" C3, H5 (both also use capacity); "capacity of a cut" Oxford p394; current exams "value" (C-2, C-8, C-13); legacy also "capacity" (L-1, L-5(d), L-16(c), L-27) |
| minimum cut | a cut of least value | C3 p6 key point 3.5 |
| maximum flow-minimum cut theorem | max flow = min cut | spec DC3; C3 p6; H5 p78; O12 p395; O28 p864 writes it with a comma |
| maximum / maximal flow | largest possible flow | "maximal" in O12, O28 |
| potential increase / decrease | upper − flow; flow − lower | C3 p11; H5 p80; C-14, C-17 |
| potential flow / backflow | the same two numbers | O28 p866 |
| backflow (H5) | reducing the flow already on an arc so that it can be rerouted | H5 p82–83 |
| cut set; source set X; sink set Y | the arcs of a cut; the nodes on each side | O12 p394; O28 p864 |
| capacitated network | a network whose arcs have capacities | O12 p392–393 |
| feasibility condition | no arc carries more than its capacity | O12 p392; O28 p864 |
| unsaturated | flow below capacity | O12 p393 |
| flow-augmenting path; flow augmentation; labelling procedure | route that raises the flow; the method | O28 p866; C-4, C-9; L-2, L-4 |
| restricted capacity (node) | limit on flow through a node | C3 p13; H5 p85 |
| "capacity of the network" | the maximum flow value | O28 p864 only |

Notation: cut as two node sets written {…}/{…} or in words (C-2, C-6, C-15, C3 3A Q4); as a list of arcs (L-2(c), L-4(c), C3 MP1); as a drawn line or curve (C-8, C-11, C-13, L-5). Arc pairs are written lower then upper. A circled number on an arc is its flow (C-3, C-4, C-9, C-14); in O28 a circled number by a node is a node limit (p874).

## 4. Facts and formulas, and where printed

No formula or theorem statement is noted as printed on any exam question in the records, and the sources folder holds no formula booklet.

| Fact | Form(s) | Books | Exams that rely on it |
|---|---|---|---|
| Conservation | total in = total out at each node other than S, T | C3 p3; H5 p76; O12 p392 | C-3, L-3, L-23, L-32 |
| Value of a flow | out of S = into T (supernodes included) | O12 p392 | C-3 |
| Cut value, upper only | Σ upper on arcs source side → sink side (arcs back add 0) | C3 p5; H5 p77; O12 p394; O28 p864 | C-7, C-13, C-15 |
| Cut value, with lower | Σ upper forwards − Σ lower backwards | C3 p12; H5 p86; O28 p869 | C-6, C-10, L-5, L-10, L-12, L-14 |
| Lower bound on the flow across a cut | net flow ≥ Σ lower forwards − Σ upper backwards (J); not necessarily attainable for that cut, so a claimed minimum also needs a feasible flow | not stated in the extracts as a formula | C-17(b): the scheme's cut gives 11 from printed capacities and 12 only with the forced BE = 1; two other cuts give 12 directly |
| Theorem | maximum flow = minimum cut value | C3 p6; H5 p78; O12 p395; O28 p864 | C-2, C-3, C-7, C-9, C-17 |
| Consequence | flow = cut ⇒ flow is maximum and cut minimum | C3 p7; H5 p78; O12 p395; O28 p864 | C-1, C-9(c), L-32(d) |
| Supersource/supersink arcs | upper capacity at least the total out of that source / into that sink; but where a supply limit is given (or a demand limit, J) the arc takes the limit, even if smaller. With lower capacities (A level) the arc's lower capacity is the sum of the lowers | C3 p8; H5 p79; O12 p397; supply limits H5 p84 Ex5.2 Q1, Q4 | L-4, C-9, C-15 |
| Residual numbers | increase = upper − flow; decrease = flow − lower (they total upper − lower) | C3 p11–12; O28 p866 | C-14, C-17, L-2 onward |
| Augmentation ends | no flow-augmenting route ⇒ flow is maximum | C3 p11; H5 p81; O28 p868, p872 | C-9(c) and L-15(c) require a cut as proof |
| Node limit k | split N into N1, N2; arc N1→N2 capacity k | C3 p13; H5 p85; O28 p874 | alternative to reasoning in C-17(c)(iv) |
| No feasible flow (sufficient test) | at a node (or group): least needed out > most possible in, or least needed in > most possible out | O28 p869 (node); C3 p15 Q4 | L-1(b), L-27(b) |

## 5. Textbook question styles

All 106 rows of cases.md appear at least once (checked by script); a row can be in several styles.

| Style | C3 | H5 | O12 | O28 |
|---|---|---|---|---|
| Warm-up: routes in a network (not a flow question) | BYS Q1 | opening task | — | — |
| Read a network: name source/sink, saturated arcs, unknown flows by conservation | 3A Q10, MP11 | Ex5.1 Q1, Ex5.1 Q4, Ex5.1 Q5 | Example 1, 12.7B Q1, 12.7B Q3, 12.7B Q4 | 28.2B Q4, 28.2B Q5 |
| Flow along routes or by inspection; bound on one arc, route or node | WE3.1, WE3.2, 3A Q1, 3A Q3, 3A Q8, MP3, 3B Q1, 3B Q2 | Example 5.1 | — | — |
| Value of a cut (drawn, node sets or arc list) | WE3.3, 3A Q2, 3A Q4, 3A Q6, MP1, MP4, 3B Q3 | Ex5.1 Q1, Ex5.1 Q4 | Example 2, 12.7A Q1a, 12.7A Q1b, 12.7A Q1c, 12.7A Q1d | — |
| List every cut; smallest gives the maximum | WE3.3 | Ex5.1 Q3, Ex5.1 Q6 | Example 3 | — |
| Which arcs must be saturated at the maximum | MP2 | — | — | — |
| Find a maximum flow and prove it with a cut (no augmentation asked) | WE3.4, 3A Q7, MP5, MP8 | Ex5.1 Q2, Ex5.1 Q3, Ex5.1 Q6, Ex5.3 Q4, Ex5.3 Q5, Ex5.3 Q6 | Example 4, 12.7A Q2, 12.7A Q3, 12.7A Q4, 12.7A Q5 | — |
| Supersource / supersink (some with supply limits or conditions) | 3A Q5, MP7 | Ex5.2 Q1, Ex5.2 Q4 | Example 5, 12.7B Q1, 12.7B Q2, 12.7B Q3, 12.7B Q4 | Example 4, 28.2B Q1, 28.2B Q2, 28.2B Q4, 28.2B Q5 |
| Augment a flow (upper capacities only), with labels or a path table | WE3.5, WE3.6, MP6, MP10 | Example 5.2, Ex5.2 Q2, Ex5.2 Q3, Ex5.2 Q5, Ex5.2 Q6 | — | Example 1, Example 2, Example 4, 28.2A Q1, 28.2A Q2, 28.2A Q3, 28.2A Q4, 28.2A Q5, 28.2B Q1, 28.2B Q2, 28.2B Q3, 28.2B Q4, 28.2B Q5 |
| Read potential increase/decrease labels backwards | 3B Q5, 3B Q6, 3B Q7 | — | — | — |
| Lower capacities: forced flows, cut values, maximise, augment | WE3.7, 3B Q1, 3B Q2, 3B Q3, MP9 ⚠ (infeasible as printed) | Activity 5.1, Activity 5.2, Example 5.3, Activity 5.3, Ex5.3 Q3 | — | Example 3, 28.2A Q6a, 28.2A Q6c, 28.2A Q6d, 28.2A Q7, 28.2A Q8, 28.2B Q6, 28.2B Q7, 28.2B Q8 |
| Show no feasible flow exists | 3B Q4 | — | — | 28.2A Q6b |
| Node limits (split the node) | WE3.8, 3B Q8, 3B Q9, MP10 | Ex5.3 Q1 | — | Example 5, 28.2B Q3, 28.2B Q5, 28.2B Q8 |
| Effect of a change: capacity, direction, blocked or new arc | 3A Q9, MP8, 3B Q8 | Ex5.1 Q2, Ex5.3 Q2, Ex5.3 Q6, Ex5.3 Q7 | — | 28.2B Q7 |
| Input as a table or matrix, or undirected arcs | WE3.1, MP11 | Ex5.3 Q4, Ex5.3 Q6, Ex5.3 Q7 | 12.7B Q4 | 28.2B Q7 |

## 6. Chain families over every exam entry

All 52 DC entries (17 current, 35 legacy; L-29 excluded as DA) are each placed in exactly one family by their main thread (J). Marks are the printed totals.

| Family | Main thread | Current: entries (marks) | Legacy: entries (marks) |
|---|---|---|---|
| A | augmentation with lower capacities | 2 (21): C-9, C-17 | 6 (86): L-5, 10, 12, 14, 16, 17 |
| B | augmentation, upper only, from a printed flow, one built from routes, or the student's own maximum flow before a change (L-6, L-9) | 2 (18): C-4, C-14 | 15 (192): L-2, 4, 6, 7, 8, 9, 11, 13, 15, 18, 19, 23, 26, 30, 32 |
| C | augmentation from zero | none | 10 (101): L-20, 22, 24, 27, 28, 31, 33, 34, 35, 36 |
| D1 | read a cut value (C-8 also adds a supersink) | 3 (6): C-8, C-10, C-13 | none |
| D2 | cut → bound, maximum, claim or deduction | 8 (34): C-1, 2, 3, 6, 7, 11, 15, 16 | 1 (6): L-1 |
| D3 | cuts, flow by inspection, then a refinement | none | 2 (18): L-21, L-25 |
| E | reading a network only (sources, sinks, super-node joins, flows) | 2 (2): C-5, C-12 | 1 (8): L-3 |
| Total | | 17 (81) | 35 (411) |

**Typical shapes** (from the sequences below):

- Legacy labelling chain: value a cut (some also deduce a bound) → complete or build a starting flow → label potential values → augment → state flow → confirm the maximum with a cut of equal value. 17 of the 35 legacy entries have a potential-labelling step and 31 augment; 24 of those 31 end with, or include, a confirm-or-prove step (not L-8, 11, 13, 14, 17, 23, 24).
- Current long chain: set up (supernodes, or a cut with its meaning) → augment from a printed starting flow → prove, judge a claim, or recommend a change (C-4, C-9, C-14).
- C-17 has its own shape: forced arcs and an impossible value on a first network, then augmentation of a second network from a printed feasible flow, a proof by a cut and a node restriction.
- Current short chain: cut value → what it shows about the maximum (C-6, C-7, C-14(a), C-15(a)); or identify sources and sinks, sometimes adding super nodes (C-5, C-8, C-12, C-15).

### Action incidence (number of entries containing each action)

| Code | Action | Current (of 17) | Legacy (of 35) |
|---|---|---|---|
| SR | identify sources or sinks | 1 | 5 |
| SN | add a supersource / supersink, or choose the nodes it joins | 8 | 6 |
| RD | read a capacity, flow or value | 0 | 2 |
| UF | find unknown flows | 1 | 9 |
| IF | flows along given routes | 0 | 9 |
| CV | value of a given cut | 8 | 20 |
| FC | find or list a cut | 4 | 21 |
| CT | complete an all-cuts table | 1 | 2 |
| D | deduce a bound from a cut or flow | 6 | 7 |
| TH | conclude or prove the maximum | 5 | 25 |
| PL | potential increases and decreases | 2 | 17 |
| AU | augment | 4 | 31 |
| FP | give a flow of the value | 1 | 21 |
| NR | node limit | 1 | 5 |
| CC | change the network and judge the effect | 3 | 6 |
| INF | forced flows or impossibility | 1 | 2 |
| AB | bound an arc or a demand by argument | 0 | 2 |

### Part sequence of every entry

Order of the parts, coded as above; one code can cover a part that does two things, and two codes can come from one part.

Current:

| Entry | Family | Marks | Sequence |
|---|---|---|---|
| C-1 | D2 | 1 | TH |
| C-2 | D2 | 6 | SN → CV → TH → SN |
| C-3 | D2 | 7 | UF → UF → FC → D |
| C-4 | B | 8 | SN → AU → CC |
| C-5 | E | 1 | SN |
| C-6 | D2 | 5 | SN → CV → D |
| C-7 | D2 | 4 | CV → FC → D |
| C-8 | D1 | 4 | CV → CV → SN |
| C-9 | A | 10 | SN → AU → FC → TH → CC |
| C-10 | D1 | 1 | CV |
| C-11 | D2 | 1 | D |
| C-12 | E | 1 | SN |
| C-13 | D1 | 1 | CV |
| C-14 | B | 10 | CV → D → PL → AU → CC |
| C-15 | D2 | 6 | CV → D → SR → SN → SR → SN |
| C-16 | D2 | 4 | CT → TH → FP |
| C-17 | A | 11 | INF → INF → INF → PL → AU → FC → TH → NR |

Legacy:

| Entry | Family | Marks | Sequence |
|---|---|---|---|
| L-1 | D2 | 6 | D → INF |
| L-2 | B | 9 | IF → PL → AU → FP → FC → TH |
| L-3 | E | 8 | RD → SR → SR → UF → RD → CV |
| L-4 | B | 11 | SN → PL → AU → FP → FC → TH |
| L-5 | A | 14 | CV → UF → PL → AU → FP → FC → TH |
| L-6 | B | 16 | CV → CT → TH → FP → CC → PL → AU → FP |
| L-7 | B | 11 | SN → IF → PL → AU → FC → TH |
| L-8 | B | 13 | CV → IF → PL → AU → FP → NR |
| L-9 | B | 15 | CV → CT → TH → FP → CC → PL → AU → FP |
| L-10 | A | 14 | CV → UF → PL → AU → FP → FC → TH |
| L-11 | B | 14 | SR → CV → IF → PL → AU → FP → NR |
| L-12 | A | 16 | CV → UF → PL → AU → FP → FC → TH |
| L-13 | B | 13 | SN → CV → D → IF → PL → AU → RD |
| L-14 | A | 13 | CV → D → UF → PL → AU → FP |
| L-15 | B | 15 | CV → D → IF → PL → AU → FP → FC → TH |
| L-16 | A | 14 | UF → PL → AU → FP → FC → TH |
| L-17 | A | 15 | CV → D → UF → PL → AU → FP |
| L-18 | B | 16 | SR → CV → IF → PL → AU → FP → FC → TH → NR |
| L-19 | B | 15 | CV → D → IF → PL → AU → FP → FC → TH |
| L-20 | C | 7 | AU → FC → TH → CC |
| L-21 | D3 | 8 | CV → FP → NR |
| L-22 | C | 11 | SR → SR → CV → AU → TH → NR |
| L-23 | B | 11 | SR → SR → UF → AU |
| L-24 | C | 10 | CV → AU |
| L-25 | D3 | 10 | CV → FP → CC → CC → FC → TH |
| L-26 | B | 12 | SN → IF → AU → FP → FC → TH |
| L-27 | C | 10 | D → INF → AU → FC → TH |
| L-28 | C | 8 | AU → FP → FC → TH |
| L-30 | B | 10 | FC → AU → TH → CC |
| L-31 | C | 12 | AU → FC → TH → AB |
| L-32 | B | 11 | CV → UF → AU → TH |
| L-33 | C | 16 | SN → CV → FC → AU → TH → AB |
| L-34 | C | 10 | SN → AU → FP → FC → TH |
| L-35 | C | 6 | AU → FC → TH |
| L-36 | C | 11 | AU → FP → FC → TH → CC → TH |

## 7. Diagrams and representations

| Representation | Encodes | Watch for | Examples |
|---|---|---|---|
| Directed network, one number per arc | upper capacity | arrowheads; nodes with only out or only in arcs | C-7, C-8, C-15, L-2 |
| Flow-only copy of the network | a given flow as single uncircled numbers; capacities on a separate figure | do not read the numbers as capacities | C-17 Figure 2 |
| Capacity with flow in brackets on each arc | capacity, then a starting flow | not a lower/upper pair | L-23 |
| Pair on each arc | lower, upper | order is lower first | C-2, C-9, C-17, L-5; C3 p12 |
| Circled number on an arc | actual flow | not a node limit or cut label | C-3, C-4, C-9, C-14, L-3 |
| Dashed or solid curve or line across arcs | a cut | side of each node; an arc crossed an even number of times does not count, an odd number counts once; arcs running back | C-8, C-11, C-13, C-16, L-5; C3 p5, p9 |
| Two node sets / list of arcs | a cut | backward arcs still need checking | C-2, C-6, C-15; L-2(c) |
| All-cuts table (node sets and values) | every cut | gaps to fill; smallest = maximum | C-16, L-6, L-9; C3 p5–6 |
| Blank copy of the network | space for working or the final flow | | C-4, C-9, C-16(c), L-2 |
| Route (path) and flow table | augmentations | paths may run against an arrow | C-4, C-9, C-14, L-2, L-4; O28 p867 |
| Paired opposite arrows on each arc (or two curved arcs) | potential increase (along) and decrease (against) | they total upper − lower; keep old values readable | C-14, C-17, L-5, L-10; H5 p80–86; O28 p866 (struck through) |
| Split node | node limit as an arc | all in-arcs to the first copy, all out-arcs from the second | C3 p13; H5 p87 Q1; O28 p875 |
| Dashed arcs from S / into T | supersource, supersink | removed to state the answer | O28 p874 |
| From–to table or matrix | arc list | directed table (O12 p398, O28 p877); symmetric matrix means two-way (H5 p87 Q4) | |
| Undirected arc | flow either way | | C3 WE3.1, MP11; H5 p87 Q4, Q6 |

## 8. Common errors, with where they are recorded

Reports exist for C-1 to C-7, C-9, C-13 to C-15 and for 31 of the 35 legacy DC entries.

| Area | Error | Sources |
|---|---|---|
| Cut value | backward arc added | L-11, L-19 reports |
| Cut value | backward arc subtracted when it has no lower capacity (it adds 0) | L-8 report; L-11, 13, 15 by arithmetic from the reported wrong values (J) |
| Cut value | backward arc's lower capacity mishandled | C-6 report; L-5, 10, 12 reports |
| Cut value | value often wrong, no cause given | L-14, 18, 21, 24, 25 reports |
| Cut value | upper and lower capacities confused; arc direction ignored | C-2 report; L-5, L-17 reports |
| Cut value | adding the current flows instead of capacities | C3 p5 (warning box) |
| Cut value | backward lower capacity not subtracted | C3 p12 (warning box) |
| Cut notation | cut drawn when its arcs were to be listed; wrong notation | L-2, L-4 reports; C-7 report |
| Theorem | thinking the maximum cut gives the maximum flow, or writing "at most" for the theorem | L-6 report |
| Theorem | not named or not used to justify | C-2, C-3, C-7, C-9 reports |
| Theorem | saying the maximum equals one cut | C-3, L-13, L-15, L-19 reports |
| Theorem | inequality where the conclusion is equality, or equality where it is a bound | L-1, L-9, L-19 reports |
| Theorem | thinking a smaller cut must still be ruled out after flow = cut | C-2 report |
| Theorem | general quotation without linking the cut to a bound | C-15 report |
| Theorem | cut found but not shown to prove the maximum | L-15 report |
| Theorem or claim | no closing statement saying whether the claim holds | C-6 report |
| Supernodes | wrong nodes joined | C-2, C-15 reports |
| Supernodes | missing arrows or capacities, or capacities that restrict flow; flows written as capacities; arbitrary huge numbers | C-4, C-9, C-15, L-4, L-13, L-26 reports |
| Supernodes | not saying supersink / sink | C-6 report |
| Augmentation | starting from zero instead of the given flow (with lower capacities this breaks the lower bounds) | C-4, C-9 reports; L-4, L-9 reports |
| Augmentation | only one direction labelled; numbers reversed or zero backwards | C-14, L-2, L-6, L-7, L-9, L-11, L-18 reports |
| Augmentation | stopping before a step against an arrow | L-8, L-11 reports |
| Augmentation | unable to show increases and decreases | L-10, 12, 14, 17 reports |
| Augmentation | only one direction shown | L-8, L-15 reports |
| Augmentation | too few augmenting paths found | L-10, L-12 reports |
| Augmentation | only the final flow given, or each path or augmentation not shown | L-20, 21, 22, 23, 24, 27 reports |
| Augmentation | several sources and sinks: augmenting only from the source side or only the sink side | L-23 report |
| Augmentation | long paths whose extras do not total the gain; original values overwritten; no final flow | C-14, L-5, L-6, L-13, L-19, L-33 reports |
| Augmentation | a total that exceeds a cut (impossible) or exceeds a capacity | L-6, L-10, L-25 reports |
| Reading | minimum cut read off the final flow diagram | L-5, L-10, L-12, L-16 reports |
| Reading | stating the whole maximum when one arc's flow is asked | L-13 report |
| Effect of a change | not applying the changed capacities | L-6 report |
| Effect of a change | not saying the arc is saturated or in the minimum cut, or why flow cannot be rerouted | C-4 report |
| Effect of a change | arguing an arc can take no more even if enlarged | C-9 report |
| Effect of a change | not linking the earlier parts to the pipe to upgrade | C-14 report |
| Context | answer in network words without context or units | C-14 report; units required in C-9(b), C-14(a)(ii) and C-17(c)(ii) |
| Infeasibility | choosing a node that does not show it (at another vertex, comparing the most in with the least out); weak description | L-1, L-27 reports |

## 9. Printed defects

Full tables: [current record](exam-record-current.md) ("Printed defects, collected"), each legacy entry ("Printed defect"), and [book notes](books-notes.md). Those that change an answer or a method are listed first in the [correction register](correction-register.md).

- **Current:** C-2 (node clipped), C-5 (label clipped), C-6 (units in scheme), C-9 (arc names in scheme), C-11 (cut printed with wrong letters), C-14 (report speaks of lower capacities that the question does not have), C-17 (part marks, scheme cut omits a node, three values missing, AO label).
- **Legacy:** L-4, 6, 7, 9, 10, 13, 16, 17, 18, 19, 22, 25, 26, 27, 28, 29 (DA), 31, 33, 35, 36.
- **Books:** C3 11 items, H5 6, O12 4, O28 8 (books-notes tables). The serious one is C3 MP9, which has no feasible flow.

## 10. Limits

- No exam entry or report prints a series, year, level or paper, so nothing here is dated or tied to AS or A level; clause tags for current entries are judgement.
- The legacy packs come from an older specification; their styles (labelling-heavy) are not evidence of how the current specification asks, only of other question shapes.
- The textbooks print no answers; textbook values are this folder's own working (cases.md).
- Legacy scheme labelling diagrams were not all checked (legacy record, method).
- Scheme allowances are recorded per entry only; no general marking rules are drawn from them.

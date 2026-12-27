# DC Network flows: textbook notes

Books and locators are as in [cases.md](cases.md). (J) marks a judgement of this record.

## Coverage

Every page of the four extracts was viewed as an image: C3 1–21, H5 75–89, O12 392–398, O28 864–877 (57 pages). No extract contains answers; the Oxford exercises say a separate answer sheet exists, which was not supplied. Maximum flows, cut values and feasibility were recomputed by script from arc lists read off the figures.

## Warnings for later files

1. C3 MP9 (p19–20) has **no feasible flow** as printed. Do not use it as an example of lower capacities, or quote its maximum of 14.
2. A node-by-node in/out check can prove a network infeasible but cannot prove it feasible. C3 MP9 passes the check at every node and is still infeasible (J). O28 p869 reads as if the node check were the only way a flow can fail to exist.
3. "Saturated, so maximal" is true only when the saturated arcs separate S from T (J). O28 p865, p867, p874 and p875 use the short form; in each of those cases the arcs happen to form a cut.
4. C3 key point 3.6 says every arc of a minimum cut is saturated (p6–7). This is true of forward arcs only; backward arcs carry zero (or their lower capacity). WE3.3's own minimum cut shows it (J).
5. With no stated limit, supersource and supersink arcs only need to be **at least** large enough; "exact total" is one safe choice, not a rule. **Exception:** where a supply limit is given (or a demand limit, J), the new arc takes the limit, even if it is below the total out of that source (H5 p84 Ex5.2 Q1: maximum 27 with the limits, 29 with totals; Q4 has limits below the totals too, though its maximum is 47 either way).

## Starting point and order, book by book

| Book | Starts from | Order |
|---|---|---|
| C3 | modelling a flow as directed arcs with conservation; a prerequisite check on network language (p1–3) | flows → feasible flows → cuts and their values → minimum cut → theorem → supersource/sink → (Year 2) potentials → labelling → lower capacities → node limits |
| H5 | listing routes; the language of capacity, flow, source, sink (p75–76) | maximum flow by inspection **before** cuts → cuts and theorem → several sources/sinks → augmentation → node limits → lower capacities |
| O12 | capacitated network with feasibility and conservation conditions (p392) | flow value → saturated arcs → bottleneck → cut → capacity of a cut → theorem → supersource/sink |
| O28 | recap of O12 (p864) | augmentation by eye → need for reducing a flow → labelling → lower capacities → supersource/sink with augmentation → node limits |

C3 and O28 teach lower capacities before node limits (O28 puts multiple sources between them); H5 teaches node limits first.

## AS against A level

- Specification: AS has DC1–DC4 (directed-arc models, cut value, max flow–min cut, supersource/sink). A level adds DC5 (augmentation), DC6 (lower and upper capacities) and DC7 (refinements, including restricted nodes).
- C3 marks its second section (augmentation, lower capacities, node limits; p11–16) as Year 2; its p1 and p16 lists name augmentation and node restrictions. Its Year 2 mixed-practice items are MP6, MP9 and MP10.
- Oxford splits the same way by book: 12.7 has no augmentation, lower capacities or node limits; 28.2 has all three.
- H5 does not mark the split.

## Where the books differ

| Point | C3 | H5 | O12 / O28 |
|---|---|---|---|
| What a cut is | a partition of the nodes into a source side and a sink side (p5) | a line separating S from T that passes through no node (p77) | a set of arcs whose removal separates S from T, also describable by source set X and sink set Y (O12 p394, O28 p864) |
| Name of its total | "value" (capacity also used) | "value" (capacity also used, e.g. Ex5.1 Q1) | "capacity of a cut" |
| Notation | {…}/{…} | {source nodes}/{sink nodes} | cut set list; X and Y |
| Flow adjective | maximum | maximum | "maximal" flow (the theorem's name keeps "maximum") |
| "Capacity of the network" | not used | not used | O28 p864: the value of the maximum flow |
| Augmentation labels | potential increase / potential decrease, two arrows beside each arc (p11) | potential increase / potential decrease (p80); two opposite curved arcs per arc, or labels on one arc; a "backflow" is the reduction of flow along an arc (p82) | "potential flow" / "potential backflow", arrows with old values struck through (O28 p866) |
| Recording paths | table of path and flow (p12, p13) | table of route and flow | table of augmenting path and flow (O28 p867) |
| Lower bounds | "lower, upper" capacity | "lower, upper" capacity | "minimum" and "maximum" capacity |
| Dummy arcs | at least the total in or out of that node (p8) | any large value, or the exact total (p79); a stated supply limit becomes the arc's capacity (p84) | "at least" (O12 p397); exact totals in O28 Example 4; dummy arcs drawn dashed |
| Node limits | split into two nodes joined by an arc; limit stated in words | "nodes of restricted capacity", split B₁, B₂ | "modified network"; limit printed circled beside the node |

All three agree that an arc from the sink side to the source side adds nothing to a cut with upper capacities only, and that its lower capacity is subtracted when there is one (C3 p12; H5 p86; O28 p869). O12 and O28 state the theorem with the same content; O28 p864 writes its name with a comma.

## Representations (what each diagram or table encodes)

| Representation | Encodes | Features that matter |
|---|---|---|
| Directed network, one number per arc | upper capacity | arrowheads; which nodes have only outgoing or only incoming arcs |
| Pair on each arc | lower, upper capacity | order is lower first in all three books |
| Circled number on an arc | actual flow | must not be confused with: circled node limit (O28 p874–876) or circled cut label (O12, O28) |
| Drawn curve across arcs (dashed or solid) | a cut | side of each node; an arc crossed an even number of times does not count, an odd number counts once in the net direction (C3 p5, p9, p14) |
| Paired arrows / two curved arcs | spare capacity (forward) and removable flow (backward) | with lower bounds, backward = flow − lower; the two always total upper − lower |
| Struck-through labels | history of augmentations | O28 prints the final flows in bold black |
| Augmentation table | path and extra amount | paths may run against an arrow |
| Split node | node limit as an arc | all inflows to the first copy, all outflows from the second |
| Dashed arcs from S / to T | supersource or supersink | removed again to state the answer (O12 p397, O28 p874) |
| From–to table or matrix | arc list with capacities | from–to table is directed (O12 p398, O28 p877); H5 p87 matrix is symmetric and means two-way roads |
| Undirected arc | flow may go either way | H5 Ex5.3 Q4, Q6, Q7(ii); C3 WE3.1 and MP11 |

## Alternative answers that must be accepted

Flow patterns are usually not unique, and so are routes of augmentation; the value is what is fixed. Examples: H5's augmentation from Example 5.1 gives a different pattern from inspection (p80–83); H5 Ex5.2 Q4 has a fixed total but a free split between the three sinks; C3 MP7(d) is a one-parameter family of maximum flows; O28 28.2A Q2 and Q3 reach the same total from different starts. Some networks have several minimum cuts.

## Printed defects and unclear items

### C3

| Where | Problem |
|---|---|
| p6–7 key point 3.6 | "all cut arcs saturated" omits that backward arcs are the opposite case (warning 4) |
| p7–8 WE3.4(b iii) | commentary says a route can carry 10 by either of two ways; one of them is limited to 8 |
| p7–8 WE3.4(d i) | side note swaps the capacities of two arcs compared with the figure; the total is still right |
| p7–8 WE3.4(e, f) | "maximum flow = maximum cut" printed twice; should be minimum cut |
| p8 3A Q1 | "which could be the flow" has two options that are both possible (J) |
| p9 3A Q8(c) | arc limits give 12; only if the total flow must also be maximal is it 8. The wording does not say (J) |
| p15 3B Q5–Q7 | potentials diagram has no arrowheads on the arcs, so arc direction is assumed left to right |
| p17 MP2 | single-choice layout with two correct arcs (J) |
| p18 MP4 | refers to the network of question 1 but shows question 3's |
| p19–20 MP9 | **infeasible**: the lower bounds round the cycle B–C–E force at least 7 into C, which can receive at most 5. The stated maximum 14 is also contradicted by a cut of value 8 |
| p20 MP10 | the opening sentence and the first part are both lettered (a) |

### H5

| Where | Problem |
|---|---|
| p75 Note | conservation is stated for every node with no exception for source and sink (p76 gives the exception) |
| p77 Fig 5.5 text | a cut's value is described as a sum of "flows" where capacities are meant; one arc is named back to front |
| p83 Example 5.2 | says every arc leaving C is at zero; one carries 7. The correct reason is the cut {S,B,C} = 14 |
| p83 Fig 5.23 | final flow diagram draws arc CD from D to C, contradicting Fig 5.19 and conservation |
| p86 | concludes the maximum "cannot exceed 25"; true but the maximum is 21 (the next activity finds that cut) (J) |
| p87 Ex5.3 Q2 | new pipe "connecting" two stations with no direction: the answer is 27 one way and 30 the other or two-way |

### O12

| Where | Problem |
|---|---|
| p394 Example 2 | first cut's sum uses 3 for arc BD, which the figure labels 2 (should total 24, not 25). The same network appears in O28 p864 with BD = 3, where 25 is right |
| p395 Example 3 | third cut is listed as {SB, AB, BT}; it should be {SB, AB, AT} |
| p397 Example 5(a) | asks for two path flows only, but the printed diagram already shows the finished flow of 10 |
| p398 12.7B Q4 | the table is introduced as flows in the arcs but is used as capacities |

### O28

| Where | Problem |
|---|---|
| p864 | the conservation condition says inflow equals outflow at every node, with no exception for S and T |
| p864 margin | refers back to "Ch12.8"; the earlier section supplied is 12.7 (J: may follow another numbering) |
| p865 last diagram | arc AB is labelled with capacity 0 (left over from the spare-capacity drawings); its capacity is 3 |
| p867 Example 2(b) | word "theorem" doubled |
| p868 Example 2 | part (b) asks for proof by the theorem; no cut is given |
| p869 | the stated condition for "no flow exists" is node-local and incomplete (warning 2) |
| p876 28.2B Q1(b) | "though" for "through" |
| p876 28.2B Q5(b) | "total capacity of 10" means a flow of value 10 |

## Repeated networks (count once when judging variety)

- O12 12.7B Q1, Q2, Q3 are the same networks as O28 28.2B Q1, Q2, Q4, re-asked with augmentation.
- O28 p864's network is O12 p394 Example 2 with one capacity changed.
- O28 28.2A Q2 and Q5 reuse the shapes of O12 12.7A Q1c and Q1d with other values.
- O28 p873 Example 4 is the O12 p397 supersource illustration with the labels C and D swapped.
- O28 28.2A Q1 reuses the shape of O12 12.7A Q1a, and O28 28.2A Q4 that of O12 12.7A Q4.
- C3 reuses one shape for WE3.4–WE3.6 and one network for WE3.3 and WE3.8; H5 reuses Ex5.1 and Ex5.2 networks in later exercises.

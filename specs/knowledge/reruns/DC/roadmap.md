# DC Network flows: roadmap

Status: built and audited by agents (audit rounds 1 and 2 applied; round 2 fixes not rechecked). Not independently approved.

A readable account of the topic in the order students meet it. Sources are cited as: exam entries C-1 to C-17 ([current record](exam-record-current.md)) and L-1 to L-36 ([legacy record](exam-record-legacy.md)); textbook rows by book and page ([cases](cases.md), [book notes](books-notes.md)): C3 = Cambridge ch 3 (PDF page), H5 = Hodder ch 5, O12 = Oxford 12.7, O28 = Oxford 28.2 (printed pages). (J) marks a judgement of this folder.

## 1. What is in scope

Specification wording (AS 7366 section 3.5.3, printed p22; A level 7367 section 3.5.3, printed p29):

| Clause | Content | AS | A level |
|---|---|---|---|
| DC1 | "Interpret flow problems represented by a network of directed arcs." | yes | yes |
| DC2 | "Find the value of a cut and understand its meaning." | yes | yes |
| DC3 | "Use and interpret the maximum flow-minimum cut theorem." | yes | yes |
| DC4 | "Introduce supersources and supersinks to a network." | yes | yes |
| DC5 | "Augment flows and determine the maximum flow in a network" | no | yes |
| DC6 | "Solve problems involving arcs with upper and lower capacities." | no | yes |
| DC7 | "Refine network flow problems including using nodes of restricted capacity." | no | yes |

So at AS: directed-arc models, cuts, the theorem, supersources and supersinks. Augmentation, lower capacities and node limits are A level only. At AS a maximum flow is still found, by inspection or from all the cuts, and proved with a cut (DC3); the labelling method is not required (J, from the clause list).

Neighbouring topics in these sources: directed graphs belong to DA (L-29 is filed there); C3 opens with a prerequisite check that uses route lengths in a directed network (C3 p1–2), which is not a flow question.

## 2. Ideas in the order students meet them

Books start in different places (see [catalogues §1](catalogues.md)). The order below is a combined one (J).

### 2.1 Networks and flows (DC1)

- A network has nodes joined by directed arcs; each arc has a **capacity**, the most it can carry (C3 p3; O12 p392).
- A **flow** puts an amount on each arc, between 0 (or the lower capacity, 2.7) and the capacity, such that at every node other than the source and sink the total in equals the total out (**conservation**) (C3 p3; H5 p76; O12 p392). Such a flow is **feasible**.
- A **source** has only arcs leading out and a **sink** only arcs leading in (H5 p76; asked in C-5, C-12, C-15, L-3, L-11, L-18, L-22, L-23).
- The **value** of the flow is the total leaving the source, which equals the total entering the sink (O12 p392; used to find an unknown in C-3).
- An arc carrying its full capacity is **saturated** (C3 p5; H5 p76; O12 p393).
- Reading a given flow: unknown flows follow from conservation (C-3, L-3, L-23, L-32; H5 p79 Q5; C3 p20–21 MP11).

### 2.2 Cuts (DC2)

- A **cut** separates the source from the sink: the nodes split into a source side and a sink side (C3 p5). The books also draw it as a line (H5 p77) or give it as the set of arcs whose removal disconnects S from T (O12 p394). Exam questions give it as two node sets, a drawn curve, or a list of arcs (C-2, C-8, L-2).
- **Value of a cut** (upper capacities only): add the capacities of the arcs that go from the source side to the sink side. Arcs going the other way add nothing (C3 p5; C-13, L-21).
- It is a sum of capacities, not of the flows currently on those arcs (C3 p5, common-error box).
- An arc crossed an even number of times by a drawn curve has both ends on the same side and does not count; one crossed an odd number of times counts once, in its net direction (C3 p5, p9).
- With lower capacities: subtract the **lower** capacity of each arc going back (C3 p12; H5 p86; O28 p869; C-6, C-10, L-5).

### 2.3 Bounds and the theorem (DC3)

- Every flow is at most every cut. So a single cut gives an upper bound (C-7, C-11, L-13, L-33) and a single flow a lower bound.
- **Maximum flow-minimum cut theorem**: the maximum flow equals the value of the minimum cut (C3 p6 key point 3.6; H5 p78; O12 p395; O28 p864).
- Hence a flow and a cut with the same value prove each other: the flow is maximum and the cut minimum (C3 p7 tip; C-1, C-2, C-9, L-32).
- A flow below one particular cut proves nothing about optimality, and one cut above the flow does not give the maximum (C-3 report: many said the maximum equals 27 from one cut; L-13, L-15, L-19 reports).
- At a maximum flow, the arcs of a minimum cut that go forwards are full and those going back are at their least (zero, or the lower capacity). C3 key point 3.6 says "all cut arcs" are saturated, which is true of the forward arcs only (books-notes warning 4).
- Some questions ask for an argument about one arc or one delivery pattern: total what can enter and leave the nodes, which bounds an arc (L-31(c)) or shows the pattern cannot happen (L-33(e)).
- "Some arcs are saturated, so the flow is maximum" is valid only if those saturated forward arcs, with any backward arcs at their least, form a cut separating S from T (J; books-notes warning 3).

### 2.4 Several sources or sinks (DC4)

- Add a **supersource** joined by arcs to each source, and a **supersink** joined from each sink (spec DC4; C3 p8 key point 3.7; H5 p79; O12 p397).
- With no stated limit, each new arc must be large enough not to restrict the flow: at least the total that can leave that source or enter that sink (C3 p8; O12 p397). Larger values are accepted by the books (H5 p79) and "at least" values by the current scheme (C-15(b)(ii), (c)(ii)) and legacy schemes (L-4, L-33). "Exactly the total" is one safe choice, not a rule (books-notes warning 5).
- **Exception:** where a supply limit is given at a source (or a demand limit at a sink, J), the new arc takes the limit, even when it is below the total leaving that source (H5 p84 Ex5.2 Q1, Q4). In Q1, using the totals instead gives a maximum of 29, not 27.
- With lower capacities the new arc from a pure sink gets the sum of the lower and of the upper capacities entering that sink (C-9: GT 7,42 and HT 20,66).
- Adding these nodes does not change the maximum flow when the new arcs do not restrict the flow (C-2(c)(ii)). A supply or demand limit (above) or a new arc that is too small (C-4 report) does change it.
- The dummy nodes and arcs are removed when stating the answer on the original network (O28 p874).

### 2.5 Finding a maximum flow without augmentation (AS methods)

- By inspection: build the flow route by route, respecting each capacity, then find a cut of the same value (H5 p76, p84; O12 p395 Ex4; C-16(c); L-25; L-21).
- From all cuts: list every cut, take the smallest, then give a flow of that value (C3 p5–6; H5 p78 Q3; O12 p395 Ex3; C-16; L-6, L-9). C3 p6 notes that listing every cut is impractical even for small networks.
- "Look for the smallest capacities" is a heuristic for spotting a minimum cut, not a method that always works (O12 p395; cases.md O12 Example 4).

### 2.6 Augmenting a flow (DC5, A level)

1. Start from a feasible flow (zero is feasible only when no arc has a positive lower capacity).
2. On each arc record two numbers: the **potential increase** (capacity − flow) along the arrow, and the **potential decrease** (flow − lower capacity) against it (C3 p11 key point 3.8, p12; C-14, C-17).
3. Find a route from S to T. A step along an arrow uses that arc's increase; a step against an arrow uses its decrease. The route's extra flow is the smallest number used.
4. Reduce the numbers used by that amount and add it to the opposite number on each arc.
5. Repeat until no route with positive numbers exists; the flow is then maximum (C3 p11 key point 3.9; H5 p80–81; O28 p868, p872).
6. State the value, give the flow on each arc if asked, and prove it with a cut of the same value (L-15, C-9, C-17).

A route that goes against an arrow reduces the flow already on that arc; it is sometimes the only way to reach the maximum (L-8, L-11, L-32; O28 p866 Example 1; O28 p871 Q3). Legacy reports say this step is where many stopped short (L-8, L-11).

The routes chosen and the final pattern need not be unique; the maximum value is (books-notes "Alternative answers"; C-4, C-9, C-14, C-17 alternatives).

### 2.7 Lower and upper capacities (DC6, A level)

- Each arc carries a pair, lower then upper, and its flow must lie between them (C3 p12 key point 3.10; H5 p86; O28 p869).
- Forced flows: at a node, if the most that can come in equals the least that must go out, every arc involved is fixed (C-17(a)).
- **No feasible flow**: a node whose least inflow exceeds its greatest outflow, or the reverse, proves it (L-1(b), L-27(b); C3 p15 Q4; O28 p872 Q6b). The same test applied to a group of nodes can show infeasibility that no single node shows (C3 MP9: see books-notes warning 1). Passing the node-by-node test does not prove a flow exists (books-notes warning 2).
- A required value can be impossible because some cut forces more: the net flow across a cut is **at least** the lower capacities forwards minus the upper capacities backwards (J). That is a lower bound, not necessarily a value the cut can carry: in C-17 the cut {S,A,B,C} | rest gives 4 + 0 + 5 + 2 = 11 from the printed capacities, yet BE is forced to 1, so no feasible flow is 11. One cut is enough to rule out any smaller value: {S,A,B,C,D,E} | {F,G,T} gives 12 from the printed lower capacities alone, and the scheme reaches 12 on its own cut by using the forced BE = 1 (record C-17(b)). To claim that a bound is the minimum flow, also give a feasible flow of that value. For C-17 one is SA 7, SB 2, SC 3, AB 3, AD 4, DE 1, DT 3, CB 1, BE 1, BG 5, EF 2, FT 0, FG 2, CG 2, GT 9.
- Cut value: upper capacities forwards minus lower capacities backwards (2.2). The theorem then applies whenever a feasible flow exists (checked by script on random small networks, [coverage](coverage.md)).
- Augmentation is the same as 2.6 with potential decrease = flow − lower. It must start from a feasible flow, not zero (C-9 report).
- In the exam entries with lower capacities and augmentation, the starting flow is given complete or partly (C-9, C-17, L-5, L-10, L-12, L-14, L-16, L-17). Books also ask students to find one (O28 p872 Q6).

### 2.8 Restricted nodes and changes to a network (DC7, A level)

- A limit on the flow through a node: split the node into an entry copy and an exit copy, join them with an arc whose capacity is the limit, send all arcs in to the first and all arcs out from the second (C3 p13 key point 3.11; H5 p85; O28 p874). A node can also have a minimum (C3 p15–16 Q8).
- The six entries with a node limit ask only for the new maximum or the effect on it, argued from the flow currently through the node (L-8(d), L-11(e), L-18(e), L-21(c), L-22(e), C-17(c)(iv)). The reduction equals (flow through node − limit) only if none of that flow can be sent another way; check by splitting the node or by finding a matching cut (J).
- Other changes asked: an arc removed or blocked (C-4(c), L-25), an arc raised (C-9(d), L-30(d)), which arc to enlarge (C-14(c)), extra arcs added (L-9(b), L-20(c), L-36(c)), capacities raised (L-6(b)). These are not tied to one clause (J).
- Why they work: raising one arc's capacity cannot raise the maximum if some minimum cut does not cross it forwards (C-9(d)); to reach a target, the arc must cross forwards every cut below the target (L-30(d)). Both hold with or without lower capacities. With upper capacities only, removing a forward arc of a minimum cut lowers the maximum by exactly its capacity (C-4(c): 110 − 31 = 79).
- Choosing which arc to enlarge: being in a minimum cut is not enough. With one arc made large enough, the new maximum is the smallest cut that does not cross that arc forwards, **provided such a cut exists**. A pipe straight from S to T crosses every cut forwards, so there is no limit: each extra unit on it adds one unit to the maximum (J). C-14 has no such pipe. In C-14, AD, BF, BH and CH are all in the only minimum cut (44), but enlarging AD, BH or CH gives only 45, and BF gives 46.

## 3. Choosing a method

| The question gives or asks | Route | Level |
|---|---|---|
| A cut (sets, curve or arcs) | value: forward upper − backward lower | AS (lower capacities: A level) |
| "What can be deduced" from a cut | maximum ≤ cut value | AS |
| A flow and a cut with equal value | maximum by the theorem, say so by name | AS |
| Several sources or sinks | add supersource / supersink: upper capacities at least the totals, or the stated supply (demand, J) limit; with lower capacities (A level) each new arc's lower is the sum of the lowers | AS |
| Small network, all-cuts table | smallest cut = maximum; then give a flow | AS |
| A maximum flow, no start given, upper only | inspection, or augment from zero; prove with a cut | AS by inspection; augmentation A level |
| A starting flow | label increases and decreases, augment, prove | A level |
| Unknown flows in a part-given flow | conservation at each node | AS |
| Show an arc is limited, or a delivery pattern is impossible | argue from what can enter and leave the nodes (L-31(c), L-33(e)) | AS (J) |
| Forced arcs, or a value that cannot be achieved, with lower capacities | node in/out argument, or a lower bound on the flow from a cut (C-17(a), (b)) | A level |
| Lower capacities | keep every arc within both bounds; augment from a feasible flow | A level |
| Node limit | split the node, or argue the reduction and check rerouting | A level |
| An arc removed, raised or chosen for upgrade (C-4(c), C-9(d), C-14(c)) | compare the arc with the minimum cuts (§2.8) | with the method used (J) |

## 4. How it is examined

Counts over all entries, by script, are in [catalogues §6](catalogues.md). Marks and alternative answers are in the records; mark-by-mark exam chains are in [chains.md](chains.md), loosely grouped in [styles.md](styles.md).

- **Current specification** (17 entries, 81 marks by printed totals). Augmentation appears in 4 entries (C-4, C-9, C-14, C-17; 39 marks). Most others are short cut, supersource and theorem questions, including tick-box and circle-the-answer items (C-1, C-5, C-10, C-11, C-12, C-13). "Judge a claim" occurs in C-2, C-4, C-6, C-9; interpretation in context in C-14(a)(ii); explaining forced or impossible flows in C-17.
- **Legacy** (35 DC entries, 411 marks): 31 involve augmentation, 17 of them with a potential-labelling step; 21 ask to find or list a cut; 25 ask to confirm, prove or justify the maximum and 29 ask for that or a bound. Legacy styles that lie beyond AS: augmentation, lower capacities, node limits (J).
- No entry in either pack prints a series, year, paper or level, so no entry can be assigned to AS or A level with certainty.

## 5. How students go wrong

Summarised from reports and book warning boxes; full list with sources in [catalogues §8](catalogues.md).

- Cut values: adding a backward arc (L-11, L-19); subtracting a backward arc that has no lower capacity instead of adding 0 (L-8 report; L-11, 13, 15 by arithmetic, J); using the wrong lower or upper capacity, or ignoring direction (C-2, C-6, L-5, L-10, L-12; C3 p12). The L-14 and L-25 reports say cut values were often wrong without giving a cause.
- Theorem: not naming it, saying the maximum equals a single cut, or thinking a smaller cut still has to be ruled out after a match (C-2, C-3, C-7, C-9, L-13, L-15).
- Augmentation: only one direction of arrows, starting from zero instead of the given flow, stopping before a backward step, unreadable crossings-out (C-9, C-14, L-4, L-6, L-8, L-9, L-11).
- Cuts read from the final flow diagram, where every cut has the same value of flow, instead of from the capacities (L-5, L-10, L-12, L-16).
- Working: giving only the final flow instead of showing each path or augmentation (L-20 to L-24, L-27); with several sources and sinks, augmenting from one side only (L-23).
- Context: answering in network words without units (C-14).

## 6. AS against A level, book by book

C3 marks its whole second section, augmentation, lower capacities and node limits, as Year 2 (p11–16; its p1 and p16 lists name augmentation and node restrictions); Oxford splits them into 28.2 (O12 has none of the three); H5 does not mark the split. The specification pages above are the authority.

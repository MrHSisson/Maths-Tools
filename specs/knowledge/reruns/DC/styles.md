# DC Network flows: question styles

Status: built by one agent from [chains.md](chains.md); not yet checked by a second agent. Not independently approved.

This is a loose layer on top of the chains, for finding related questions. It is a judgement, not a rule, and it changes nothing in the chains. The first table groups whole chains that look alike. The sections after it gather single parts that keep coming back in different chains, with each part's own marks in square brackets. Marks differ from question to question, so take them from the chain you are building from.

## Whole chains by style

| Style | Shared | Chains | Current questions |
|---|---|---|---|
| One mark: what a cut or flow shows | Tick or circle a statement about the maximum | 1, 2 | C-1, C-11 |
| One mark: value of a cut | Circle a number; one arc runs back | 3, 4 | C-13, C-10 |
| One mark: supersource and supersink | Tick the nodes to join | 5, 6 | C-5, C-12 |
| Short: cuts and what follows | Cut values, with a deduction or a supersink | 7, 8, 10 | C-7, C-8, C-15 |
| Short: every cut | A table of all the cuts gives the maximum, then a flow | 9 | C-16 |
| Short: reading a flow | Missing flows, then a limit from a cut | 11 | C-3 |
| Short: judge a claim about the maximum | Supersource or supersink in words, a cut with lower capacities, a claim | 12, 13 | C-6, C-2 |
| Long: augment a printed flow, then a change | Set-up part, augment with a table of paths, then judge or recommend a change | 14, 15, 16 | C-4, C-9, C-14 |
| Long: lower capacities and a restricted node | Forced and impossible flows on one network, augmentation on another | 17 | C-17 |

## Parts that come back

### Value of a cut

**Shared:** Add the upper capacities of the arcs from the source side to the sink side.

**Differences:** The cut is given as two sets, or as a drawn curve in C-8. An arc may run back: it adds nothing with upper capacities only, and its lower capacity is taken away when there are lower capacities.

| Form | Where |
|---|---|
| Upper capacities, no arc back | C-7(a) [1], C-8(a) [1], C-14(a)(i) [1] |
| Upper capacities, an arc runs back | C-13 [1], C-8(b) [1], C-15(a)(i) [1] |
| Lower and upper capacities, no arc back | C-2(b) [1] |
| Lower and upper capacities, an arc runs back | C-10 [1], C-6(b) [1] |
| Fill gaps in a table of every cut | C-16(a) [1 for two gaps] |

Legacy: L-3(f), L-5(a), L-6(a), L-8(a), L-9(a), L-10(a), L-11(b), L-12(a), L-13(b), L-14(a), L-15(a), L-17(a), L-18(b), L-19(a), L-21(a), L-22(c), L-24(a), L-25(a), L-32(a), L-33(b).

### Find a cut of your own

**Shared:** No cut is given. The student has to find one with a useful value.

**Differences:** The value may be given in the question, or be the maximum just found.

- To a given value: C-7(b) [1], C-3(c) [2, with the proof].
- To match the maximum flow: C-9(c) [2, with the proof], C-17(c)(iii) [1, with the proof].
- To show a flow is impossible: C-17(b) [1].

Legacy: L-30(a) and L-33(b)(ii) to a value; most of the longer legacy questions end with a cut that matches the maximum.

### What one cut shows about the maximum

**Shared:** The maximum is less than or equal to the value of any cut.

**Differences:** Choose it, state it, put it in context, or justify it with the theorem.

- Choose: C-11 [1].
- State: C-15(a)(ii) [1].
- In context, with units: C-14(a)(ii) [1].
- With full justification: C-7(c) [2].
- Prove a given limit: C-3(c) [2].

Legacy: L-13(b)(ii), L-14(a)(ii), L-15(a)(ii), L-17(a)(ii), L-19(a)(ii).

### Show that a flow is the maximum

**Shared:** A flow and a cut have the same value, so by the maximum flow-minimum cut theorem the flow is the maximum.

**Differences:** The matching cut may be given, may come from an earlier part, or may have to be found.

- Both values given: C-1 [1].
- Cut from an earlier part: C-2(c)(i) [2].
- Smallest of every cut in a table: C-16(b) [1].
- Cut to be found: C-9(c) [2], C-17(c)(iii) [1].

Legacy, for example: L-1(a)(i), L-2(c), L-4(c), L-18(d)(iii), L-20(b), L-22(d)(ii), L-27(c)(ii), L-28(b), L-31(b), L-36(b), L-6(a)(iii), L-9(a)(iii), L-15(c)(iii), L-25(d)(ii), L-26(c)(ii), L-27(a)(i), L-30(c), L-32(d), L-33(d), L-34(c), L-35(b).

### Supersource and supersink

**Shared:** Join a new node to every source, or from every sink.

**Differences:** Choose or name the nodes, describe it in words, or draw it with arrows and capacities.

- Choose the nodes: C-5 [1], C-12 [1].
- Name the nodes: C-2(a) [2], and as sources and sinks in C-15(b)(i) [1] and C-15(c)(i) [1].
- Describe in words: C-6(a) [2].
- Draw, upper capacities: C-4(a) [2 for both], C-8(c) [2], C-15(b)(ii) [1], C-15(c)(ii) [1].
- Draw, lower and upper capacities: C-9(a) [2].
- Explain why it does not change the maximum: C-2(c)(ii) [1].

Legacy: L-4(a), L-7(a), L-13(a), L-26(a), L-33(a), L-34(a).

### Unknown and forced flows

**Shared:** What flows into a node equals what flows out.

**Differences:** Find a missing number, or explain why an arc must be at one of its limits.

- Missing flows: C-3(a) [3, value given], C-3(b)(i) [1], C-3(b)(ii) [1].
- Forced arcs, with lower capacities: C-17(a)(i) [1], C-17(a)(ii) [1].
- An impossible flow: C-17(b) [1].

Legacy: missing flows in L-3(d), L-5(b)(i), L-10(b), L-12(b), L-14(b), L-16(a), L-17(b), L-23(b), L-32(b); impossible networks in L-1(b) and L-27(b); limits by argument in L-31(c) and L-33(e).

### Potential increases and decreases

**Shared:** Two numbers on each arc, on a figure with paired arrows.

**Differences:** With lower capacities the decrease is the flow minus the lower capacity.

- Upper capacities: C-14(b)(i) [2].
- Lower and upper capacities: C-17(c)(i) [2].

Legacy: a part of its own in L-5(b)(ii), L-7(c)(i), L-10(c)(i), L-12(c)(i), L-13(d)(i), L-14(c)(i), L-17(c)(i).

### Augment to the maximum

**Shared:** Start from a printed feasible flow and list paths with their flows in a table.

**Differences:** Figure given for working; lower capacities; how the maximum is marked.

| Part | Starts from | Capacities | Working figure |
|---|---|---|---|
| C-4(b) [4] | 103 | upper | blank copy, optional |
| C-9(b) [4] | 73 | lower and upper | blank copy, optional |
| C-14(b)(ii) [4] | 38 | upper | paired arrows, numbered in the part before |
| C-17(c)(ii) [3, printed as 1] | 17 | lower and upper | paired arrows, numbered in the part before |

No current question starts from zero flow or from flows along named routes. Legacy questions do both: from zero in L-20, L-22, L-24, L-27, L-28, L-31, L-33, L-34 (which does not say where to start), L-35 and L-36; from named routes in L-2, L-7, L-8, L-11, L-13, L-15, L-18, L-19 and L-26.

### Show the flow on every arc

**Shared:** Give one possible flow that has the maximum value.

- C-16(c) [2].

Legacy: a regular part after augmentation, for example L-2(b)(ii), L-5(c)(ii), L-10(c)(iii); by inspection in L-21(b) and L-25(b).

### Judge a claim

**Shared:** Someone in the context makes a statement about the maximum, to be judged or explained.

**Differences:** Two of the claims are right (C-2(c)(i), C-4(c)). The others are wrong.

- A flow is the maximum: C-2(c)(i) [2].
- A cut is the maximum: C-6(c) [2].
- Adding a supersource and supersink raises the maximum: C-2(c)(ii) [1].
- Turning off a pipe lowers the maximum by its flow: C-4(c) [2].
- Enlarging a full pipe raises the maximum: C-9(d) [2].

Legacy: none.

### Change the network

**Shared:** Something changes after the maximum has been found. The minimum cut often helps, but being in a minimum cut is not enough on its own ([roadmap §2.8](roadmap.md)).

- A pipe is shut: C-4(c) [2].
- A pipe is enlarged: C-9(d) [2], and which one to enlarge in C-14(c) [2].
- A node is restricted: C-17(c)(iv) [2].

Legacy: a restricted vertex in L-8(d), L-11(e), L-18(e), L-21(c), L-22(e); a blocked arc in L-25(c), (d); larger or extra arcs in L-6(b), L-9(b), L-20(c), L-30(d), L-36(c).

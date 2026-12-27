# DA Graphs: question styles

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved. Written by one agent alongside [chains.md](chains.md).

This is a loose layer on top of the chains, for finding related questions. It is a judgement, not a rule, and it changes nothing in the chains. The first table groups whole chains that look alike. The sections after it gather single parts that keep coming back in different chains, with each part's own marks in square brackets. Marks differ from question to question, so take them from the chain you are building from.

## Whole chains by style

| Style | Shared | Chains | Current questions |
|---|---|---|---|
| One fact, circle or tick | One property or formula, four options | 1 to 5, 11, 12, 13 | C-2, C-29, C-6, C-5, C-17, C-30, C-14, C-26, C-16 |
| Read a small graph, circle or tick | Look at a drawing or matrix and pick what is true | 6 to 10, 14 | C-12, C-7, C-20, C-9, C-10, C-31 |
| Euler's formula with unknown counts | Vertices, edges and faces as expressions; form an equation and rule out a value | 16 to 19 | C-4, C-21, C-11, C-19 |
| Euler's formula with known counts, then something else | Find or show the number of faces, then a second property | 20 to 22 | C-15, C-24, C-27 |
| Several properties of one graph | Explain or judge properties one after another | 15, 23, 24 | C-1, C-13, C-18 |
| Bipartite graph for an allocation | Draw it, then list every allocation | 25, 26 | C-3, C-25 |
| Limits on degrees | Use connected, simple and the degree sum | 27 | C-28 |
| Minimum spanning tree (networks, DB) | Find the tree and its total, sometimes with a change afterwards | 28 to 30 | C-8, C-22, C-23 |

## Parts that come back

### Decide or explain Eulerian status

**Shared:** Look at which degrees are odd, and whether the graph is connected.

**Differences:** Agree or disagree with a claim, explain a true statement, or choose between Eulerian, semi-Eulerian and neither.

| Where | Parts |
|---|---|
| Current | C-1(b)(i) [1], C-7 [1], C-13(a)(ii) [2], C-18(b) [2], C-20 [1], C-24(b) [2] |
| Legacy | L-8(b)(ii) [1], L-21(b)(i) [1], L-23(b)(iii) [1], L-28(a) [4], L-31(a)(ii) [1], L-33(b)(i) [1], L-39(a) [2], L-42(b) [2], L-43(ii) [2], L-46(a) [1], L-48(b) [1], L-49(b) [2], L-52(c) [3], L-53(b) [3] |

### Write a trail or a cycle

**Shared:** A list of vertices is the answer.

**Differences:** A trail that uses every edge, or a Hamiltonian cycle that visits every vertex. The current questions only ask for a trail.

| Where | Parts |
|---|---|
| Current | C-1(b)(ii) [1] |
| Legacy, trail | L-33(b)(iii) [1], L-38(c)(i) [3], L-46(b) [3], L-53(b) [3] |
| Legacy, Hamiltonian cycle | L-14(a) [2], L-41(b)(i) [2], L-42(a) [2], L-44 [3], L-49(c) [2], L-51(b) [2], L-53(c) [2], L-59(a) [3] |

### Comment on someone's claim

**Shared:** Give the reason and then say whether the claim is right.

**Differences:** The claim can be right or wrong.

| Where | Parts |
|---|---|
| Current | C-1(b)(i) [1], C-4(b)(ii) [2], C-4(c)(ii) [2], C-13(a)(ii) [2], C-24(b) [2] |

### Find the number of faces from known counts

**Shared:** One use of Euler's formula.

**Differences:** Numbers given, letters given, or counted from a drawing or matrix; one part is a "show that".

| Where | Parts |
|---|---|
| Current | C-12 [1], C-15(a) [2], C-17 [1], C-24(a) [2], C-27(b) [2], C-30 [1] |

### Use a degree being even to pick a value

**Shared:** A graph is Eulerian or semi-Eulerian, so some degrees must be even.

**Differences:** Choose between two roots, or fill in unknown degrees.

| Where | Parts |
|---|---|
| Current | C-11(b) [6], C-21 [4], C-28(c)(ii) [2] |
| Legacy | L-43(ii) [2] |

### Use the degree sum, or limits on a degree

**Shared:** The degrees add to twice the number of edges, or a simple or connected graph limits each degree.

| Where | Parts |
|---|---|
| Current | C-11(b) [6], C-28(b)(i) [1], C-28(b)(ii) [1], C-28(b)(iii) [2], C-28(c)(i) [3], C-29 [1] |
| Legacy | L-12(a) [2], L-12(b) [2], L-37(b)(i) [2], L-37(b)(ii) [3], L-40(a)(i) [2], L-40(b)(i) [1], L-40(b)(ii) [2], L-43(i) [1], L-54(a) [2] |

### Draw a graph that fits a description

**Shared:** No graph is given. Several drawings may be right.

**Differences:** The description uses a property, a degree sum or a list of degrees.

| Where | Parts |
|---|---|
| Current | C-4(b)(i) [1], C-4(c)(i) [1], C-11(a) [1], C-28(c)(ii) [2] |
| Legacy | L-11(b) [2], L-19(c) [2], L-21(c) [2], L-25(b) [1], L-37(a) [2], L-40(a)(ii) [3], L-50(b) [2], L-54(b) [3] |

### Draw a graph from a table, matrix or list

| Where | Parts |
|---|---|
| Current | C-3(a) [2], C-25(b)(i) [2], C-27(a) [1] |
| Legacy | L-1(a) [2], L-4 [2], L-26 [2], L-31(a)(i) [2], L-55(a) [3] |

### Find every allocation

**Shared:** Start with the person or task that has only one choice. In both current questions there are exactly two answers, and the second mark needs both and no others.

| Where | Parts |
|---|---|
| Current | C-3(b) [2], C-25(b)(iii) [2] |
| Legacy, explain why there is none | L-1(b) [2] |

### Complement of a graph

| Where | Parts |
|---|---|
| Current | C-18(c) [3] |
| Legacy | L-55(c) [3] |

### Planar or not

**Shared:** Redraw without crossings to show planar. Find K₅, K₃,₃ or a subdivision of one to show not planar. A broken edge bound also proves it (roadmap 2.10), but no scheme here lists it.

**Differences:** Recognise it, redraw, or give a proof that refers to Kuratowski's theorem.

| Where | Parts |
|---|---|
| Current | C-13(c) [3], C-15(b) [1], C-16 [1], C-19(b) [2], C-31 [1] |
| Legacy | L-39(c) [2], L-58(c) [2], L-59(c) [2] |

### Isomorphic or not

| Where | Parts |
|---|---|
| Current | C-13(b) [2] |
| Legacy | L-39(d) [2], L-45(b) [3], L-50(a) [3], L-50(b) [2], L-57(b) [2] |

### Show Hamiltonian, or not

**Differences:** The current question proves it from a stated theorem. The legacy questions show that no such cycle exists, or ask which graphs or values of n have one.

| Where | Parts |
|---|---|
| Current | C-27(c) [3] |
| Legacy | L-39(b) [2], L-41(b)(ii) [2], L-42(c)(ii) [2], L-43(iii) [2], L-48(d) [2] |

### Change the network and look again (networks, DB)

**Shared:** Keep the earlier answer and say what changes.

| Where | Parts |
|---|---|
| Current | C-22(c) [2], C-23(b) [2] |
| Legacy, on routes | L-27(b)(iii) [2], L-35(a)(iii) [3] |

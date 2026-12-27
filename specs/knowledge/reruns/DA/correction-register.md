# DA Graphs: correction register

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved.

Defects printed **in the sources** are listed elsewhere ([catalogues.md section 9](catalogues.md), [books-notes.md](books-notes.md), and the two exam records). This register is for faults found **in this folder**.

## Earlier audit findings

None before round 1. This folder was built without opening the earlier first pass or the older records.

## Found at synthesis

| ID | Where | What | Handling |
|---|---|---|---|
| S-1 | exam-record-legacy.md, L-33(b)(iii) and its defect list | The question says "path" for a trail that must repeat vertices; the record does not list this | Recorded in catalogues.md section 3 and roadmap.md 2.3; the record is unchanged. Round 1: exactly two exam questions use "path" for a trail that repeats vertices, C-1(b)(ii) and L-33(b)(iii); the other exam uses listed are ordinary paths |

## Open points (not faults that can be fixed from the sources)

| ID | Point |
|---|---|
| O-1 | Whether a Hamiltonian cycle and its reverse count once: L-30 and L-34 schemes against L-59, H1 E1.6 against H1 Ex1.2 Q7 |
| O-2 | L-13 does not say "simple"; the scheme's 60 needs multiple edges and no loops, and its 53 needs a graph that is not simple |
| O-3 | The level of C-31 is not printed |

## Audit findings

Round 1, three fresh-context agents. Reports are in [agent-audit/](agent-audit/). Each finding was checked against the source page before it was applied. "Applied" covers every place the same claim appeared. Round 2 is recorded at the end.

### Blockers

| ID | Finding | Handling |
|---|---|---|
| Legacy B1 | "Adjacency matrix" given only in its square form | Applied: roadmap 2.6; catalogues section 3, F-20, section 7. The two-set table is examined at L-1, L-4, L-5, L-9, L-26 and set out at O12 p350 |
| Legacy B2 | Ways to rule out a Hamiltonian cycle incomplete; bipartite cycle parity missing | Applied: roadmap 2.5, 2.8, section 3 and 3.1; catalogues F-23, F-24 |
| Books B1 | No method for showing a graph is planar by Kuratowski, and the folder steered against it | Applied: roadmap 2.9, 2.10, section 3 and 3.1; catalogues section 5 and F-25. **Rejected in part:** the report calls the printed argument of C1 WE1.23a incomplete. It rules out K₅ because only four vertices have degree 4 or more, then removes the degree-2 vertex, which leaves six vertices where a K₃,₃ subdivision can only be K₃,₃ itself; so it is complete, with that last step unstated (J). The H1 E1.11 part is upheld |
| Books B2 | Isomorphism definition had no condition on the number of edges or loops | Applied: roadmap 2.11, section 3 and 3.1; catalogues F-22, 9.1; books-notes O28-D9. C1 Ex1C Q5 p21 is the counter-case |

### Families checked for each blocker

| Family | What was checked | Result |
|---|---|---|
| Representations | Full matrix, reduced table, directed table, distance matrix, complement matrix, degree table, expression table, dot template, two-column drawing | Rows added for the reduced table, degree table and expression table; dot template and two-column rows completed |
| "How to show it" lists | Connected, simple, simple-connected, tree, complete, bipartite, Eulerian, semi-Eulerian, Hamiltonian, planar, isomorphic | New table, roadmap 3.1, each with the way to rule it out |
| Definitions | Eulerian, semi-Eulerian, complete bipartite, subdivision, isomorphic, adjacency matrix | Connectedness, "exactly once", "never a subgraph", edge and loop numbers, and the two matrix forms made explicit |

### Discrepancies

| ID | Finding | Handling |
|---|---|---|
| Current D1 | A general marking rule drawn from one entry | Applied: roadmap section 3 |
| Current D2 | "One fact applied once" untrue of several objective items | Applied: roadmap section 4; catalogues section 6 |
| Current D3 | C-3 asks for no reasons | Applied: catalogues section 6 |
| Current D4 | Claims list wrong at C-13 | Applied: roadmap section 4; catalogues section 6 |
| Current D5 | C-22 "path" is the everyday word | Applied: catalogues 2.2 |
| Current D6 | C-11(a) forces a non-simple graph | Applied: roadmap section 6; catalogues 9.2 |
| Current D7 | Current pack also asks a definition | Applied: roadmap section 4 |
| Current D8 | Three report errors missing | Applied: roadmap section 5; catalogues 8.1 |
| Current D9 | Current uses of multiple edges and "complete" missing | Applied: catalogues sections 3 and 7 |
| Current D10 | Dot template, blank table and expression table | Applied: catalogues section 7 |
| Current D11 | C-11 and C-21 missing from two facts | Applied: catalogues F-1, F-8 |
| Current D12 | Ore is a degree test | Applied: roadmap section 3 |
| Current D13 | Odd vertices do not decide the Hamiltonian case | Applied: roadmap section 3 |
| Current D14 | "A question often needs" rested on one entry | Applied: roadmap 2.2 |
| Legacy D1 | L-45(b) report point garbled | Applied: catalogues 8.1 |
| Legacy D2 | L-14 in two rows | Merged |
| Legacy D3 | L-19(a)(ii) wording not in the report | Applied |
| Legacy D4 | Report points missing | Applied: catalogues 8.1, with L-13(b) and L-15 points seen on the same pages |
| Legacy D5 | "odd vertices" is accepted by other schemes | Applied: roadmap section 5; catalogues 8.1 |
| Legacy D6 | L-57 wording: 2-5 and 4-7 are edges of the drawn cube | Applied: exam-record-legacy L-57 (re-run by script) |
| Legacy D7 | Demand tags missed L-7, L-27, L-47 and L-41 | Applied: Eulerian 33 legacy, 44 in all; Bipartite 9 legacy, 13 in all |
| Legacy D8 | F-11 has an exam use | Applied: L-41(d) |
| Legacy D9 | Legacy uses of "simple" and "complete graph" missing | Applied: catalogues section 3 |
| Books D1 | The stated second-year badge "trap" is false | Applied: roadmap section 1; catalogues section 1; books-notes |
| Books D2 | Five listed defects are not defects; H1-D4 not marked (J) | Applied: C1-D3, C1-D13, O12-D6, O12-D8, O28-D7 withdrawn (books-notes, cases); H1-D4 marked |
| Books D3 | H1 search advice unsafe the other way too | Applied: books-notes H1-D8; roadmap 2.10; catalogues F-19 |
| Books D4 | Eulerian definition lacked "connected" | Applied: roadmap 2.7 |
| Books D5 to D9 | Hamiltonian cycles; ways to rule out; subdivision; "exactly once"; "a subdivision of" | Applied: roadmap |
| Books D10 | H1 does not simply start with journeys | Applied: roadmap section 1; catalogues section 1; books-notes |
| Books D11 to D15 | Locators and question lists | Applied: catalogues 2.2, section 3, section 5, section 7, 8.2 |
| Books D16 | H1-D1 and O28-D1 missing from 9.1 | Applied |
| Books D17 | O12 12.1B Q2 result garbled | Applied: cases.md |

## Audit round 2

Three fresh-context agents: [current](agent-audit/round2-current.md) (0 blockers, 6 discrepancies), [legacy](agent-audit/round2-legacy.md) (1 blocker, 8 discrepancies), [textbooks](agent-audit/round2-books.md) (0 blockers, 11 discrepancies, 4 notes). Each finding was checked against the source page before it was applied. No finding was rejected.

### Blocker

| ID | Finding | Handling |
|---|---|---|
| Legacy B1 | The "Make it connected, Eulerian or Hamiltonian" row did not say to count components first, so it gave wrong numbers for L-15, L-16, L-38 and L-51 | Applied: roadmap section 3 row rewritten; new roadmap 3.2 (adding and removing edges, least and greatest numbers); catalogues F9 and F13 rows point to it |

**Family checked:** every "how to do X" row and method list in roadmap.md and catalogues.md (make connected, Eulerian, semi-Eulerian, Hamiltonian, planar or a tree; add or remove edges; least or greatest numbers; show or rule out planarity). The new rules were tested by script on small graphs and against L-13, L-15, L-16, L-38, L-42(c), L-51, H1 Activity 1.2, H1 discussion p3, C1 WE1.20, O12 12.2 E1(c) and 12.2B Q3(b). C-22(c) and C-23 are network-algorithm parts and are not covered by 3.2.

### Discrepancies and notes

| ID | Finding | Handling |
|---|---|---|
| Current D1 | C-25(b)(iii) error worded as removing vertices from a redraw | Applied: roadmap section 5; catalogues 8.1 |
| Current D2 | C-15 slip not listed | Applied: current record defect table (9 items) |
| Current D3 | Two scheme reasoning faults not in 9.1 | Applied: catalogues 9.1, marked (J) |
| Current D4 | C-28 report errors missing | Applied: catalogues 8.1 |
| Current D5 | No "adjacent" row; two entries missing from "bipartite" | Applied: catalogues section 3 |
| Current D6 | Coordinate grid not listed | Applied: catalogues section 7 |
| Legacy D1 | F-2 cited L-43 wrongly | Applied: cites L-12, L-40(a), L-54(a) |
| Legacy D2 | FH described as a rejected edge | Applied: catalogues 8.1 |
| Legacy D3 | L-25(b) answer lacked "simple" | Applied: legacy record; counterexample re-run by script |
| Legacy D4 | Defect list incomplete | Applied: items 22-25, and 26 (a garbled phrase in the L-31 report) found while checking; 26 items |
| Legacy D5 | "Path" row missed two uses | Applied: catalogues section 3 |
| Legacy D6 | Lists missed L-22(c), L-50(b), L-58(c) | Applied: roadmap 2.3; catalogues section 3 |
| Legacy D7 | Report difficulties missing | Applied: catalogues 8.1 |
| Legacy D8 | F13 did not say what is allowed | Applied: catalogues F13; roadmap 3.2 |
| Books 1 | "Only which vertices are joined matters" | Applied: roadmap section 1; books-notes |
| Books 2 | All three books' isomorphism wording treated as adjacency-only | Applied: roadmap 2.11 |
| Books 3 | Planarity rows said "by counting" only | Applied: roadmap sections 3 and 3.1 |
| Books 4, 5 | Hamiltonian-cycle redraw and set-aside step missing | Applied: roadmap 2.9 |
| Books 6 | Proof of Euler's formula at O12 p349 missing | Applied: books-notes; catalogues F-16 |
| Books 7 | F-4 has a textbook exercise | Applied: catalogues F-4; cases H1 Ex1.5 Q8 |
| Books 8 | H1 uses both spellings of simple-connected | Applied: books-notes; catalogues section 3 |
| Books 9 | O12 12.1A Q1 conditions cell | Applied: cases.md |
| Books 10 | Second-year badge also on mixed practice | Applied: catalogues section 1; books-notes |
| Books 11 | H1 Fig 1.40 slip not listed | Applied: H1-D12; H1 now 12 items |
| Books notes | Path and cycle wording; C1 WE1.22b count; strategy box pages; "odd vertex" page | Applied: books-notes; catalogues section 3 |

## Added in round 2 fixing

| What | Where | Source |
|---|---|---|
| Ruling out K₃,₃ vertex by vertex, with its limits | roadmap 2.10; pointer at catalogues F-25 | The owner's method (J), not from a book. The limits were checked by script: K₃,₃ with one edge subdivided, and the same graph with a pendant edge |

This addition has not been audited.

## Round 3 focused check and chain check

[agent-audit/round3-focused.md](agent-audit/round3-focused.md) (1 blocker, 5 discrepancies) and [agent-audit/round-chains.md](agent-audit/round-chains.md) (1 blocker, 6 discrepancies). Each finding was checked against its source page before it was applied. No finding was rejected.

| ID | Finding | Handling |
|---|---|---|
| R3 B1 | "Counting faces" stated as unable to rule out planarity; the edge bound left out (O28 pp.859-862) | Applied: roadmap 2.10, section 3 and 3.1; chains 23; styles "Planar or not". The exam record for C-13 already said the bound is not broken |
| R3 D1 | H1 E1.11 used as evidence about subdivisions; its K₃,₃ is direct | Applied: roadmap 2.10; catalogues F-25 and section 5; books-notes H1-D10 |
| R3 D2 | Six-vertex test must check K₅ too, after deleting loops and repeated edges; step 5 of the owner's method incomplete | Applied: roadmap 2.10, section 3 and 3.1. Re-run by script on all simple six-vertex graphs with no degree-2 vertex |
| R3 D3 | Degree lists that pass both checks can still fail (C1 MP5) | Applied: roadmap section 3 |
| R3 D4 | Writing a trail, and the edge count of a tree, missing from 3.1 | Applied: roadmap 3.1 |
| R3 D5 | "Degree-2 vertices" means degree 2 in the subgraph | Applied: roadmap 2.10 |
| Chains B1 | Chain 27 (c)(i) left out that the inequalities of (a)(i), including y ≥ x, apply to G | Applied: chains 27 (c)(i) row and requirement |
| Chains D1 to D3 | L-56(a) algorithm, L-12(b) alternative, L-14(c) order | Applied: chains.md legacy styles |
| Chains D4 | L-19(a) missing from chain 1 | Applied: chains.md chain 1 |
| Chains D5, D6 | C-13(b) listed as a claim; parts missing from lists | Applied: styles.md |
| Chains, outside note | Four files still said chains.md was not written | Applied: roadmap, catalogues, guide, coverage |

**Family checked for chains B1 (a given carried from an earlier part or the stem).** Every multi-part current chain against its question page, and the legacy rows against their questions. Also added: chain 27 (c)(ii) (eight edges and v + w = 4 still apply), and the missing stem conditions in the legacy rows for L-13, L-19, L-22, L-25, L-28, L-30, L-32, L-37, L-40, L-43, L-48 and L-54. The legacy rows are summaries of other styles, not full questions: the exact lists of lengths are in the exam record.

These fixes have not been audited.

## Codex audit (27 Dec 2026)

An audit by another model ([specs/knowledge/audits/DA-codex.md](../../audits/DA-codex.md), made against `2af7739`; 2 blockers, 16 discrepancies). Each finding was checked against the source pages or by calculation before it was applied. **These fixes have not been rechecked.**

| ID | Finding | Handling |
|---|---|---|
| DA-B1 | A full adjacency matrix can be symmetric although edges are directed; a directed loop is 1, not 2 | Applied: catalogues F-20; roadmap 2.6; books-notes H1 table. Checked against L1 p24, L1m p33 (one arc each way on BE), O12 p350 Example 6 (B to B is 1, D to D is 2), H1 p9 and O28 p857 |
| DA-B2 | "Needs multiple edges" excludes valid drawings with loops | Applied: roadmap section 6; catalogues 9.2 and F13; chains legacy rows L-13 and L-30; exam-record-legacy defects 10 and 11, L-13 and the closing list; O-2 above. Checked: one edge with a loop at each end gives degrees 3 and 3; a path 8, 11, 17, 17 with loops 10, 10, 13, 18 has tree 53; a path 4, 5, 8 with loops 4.5, 6.5, 7, 9 has tree 17 |

Same kind of claim elsewhere: cases.md O12 12.1A Q2(c) also said multiple edges were needed (V 4, E 9, F 7 can be met with loops); corrected.

| ID | Finding | Handling |
|---|---|---|
| DA-D1 | C-4(c)(i) mark row asked for one particular drawing | Applied: chains 16 |
| DA-D2 | C-27(c) implied degrees and the extra A with B calculation missing from the A1 | Applied: chains 22 |
| DA-D3 | C-22: a star is not possible in the table; only CE and EF are interchangeable | Applied: chains C-22 requirements; exam-record-current C-22(a) |
| DA-D4 | C-23: banned link not named; a unit is needed, not the £ sign | Applied: chains C-23 requirements and "to settle" 6 |
| DA-D5 | L-12 degree signs, omission and inequality conditions | Applied: chains legacy L-12 |
| DA-D6 | L-37(b)(ii) follow-through; L-54(a) and (b) credit | Applied: chains legacy |
| DA-D7 | L-16(a)(iii) special case; L-38(c)(i) drawing; L-51 drawing in each part | Applied: chains legacy |
| DA-D8 | L-39(d) codes and part credit; L-41(b)(ii) n greater than 2 | Applied: chains legacy |
| DA-D9 | L-48(a) and L-49(b), (c) credit | Applied: chains legacy |
| DA-D10 | L-58 drawings and report credit | Applied: chains legacy |
| DA-D11 | L-2 and L-3 method conditions and start vertices | Applied: chains legacy |
| DA-D12 | L-36(b) mark codes | Applied: chains legacy |
| DA-D13 | L-7 and L-10 codes, vertices and follow-through | Applied: chains legacy |
| DA-D14 | L-35(a)(iii), L-47(a), (b), (d), L-56(a) asks | Applied: chains legacy |
| DA-D15 | H1 names route inspection; shortest-path list incomplete | Applied: catalogues 2.2 and section 3 |
| DA-D16 | Three layout details | Applied: catalogues section 7; cases H1 Ex1.3 Q7 and Ex1.5 Q6. The audit's colouring of the lecture graph (1,2,1,1,2,3) is **rejected**: a and d are joined (H1 p20), so it is not a proper colouring. First-fit in alphabetical order gives 1,2,1,2,3,4 (by script) |

After the fresh check of the Codex fixes (27 Dec 2026), its optional wording suggestions were applied; these small edits are not rechecked.

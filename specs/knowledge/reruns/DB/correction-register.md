# DB Networks: correction register

Status: round 1 audit findings applied; not yet rechecked. Not independently approved.

Defects printed in the sources are listed in [catalogues.md](catalogues.md) section 9; this register is for faults found in this folder.

## Found at synthesis

| # | File | Fault | State |
|---|---|---|---|
| S1 | exam-record-legacy2.md | has no status line saying it is unaudited (the other two records have one) | fixed in round 1: a status line was added |

## Open points

| # | Point |
|---|---|
| O1 | L1-22 cannot be checked (diagram missing) |
| O2 | L1-25(b)(c): the question says "graph", so repeated edges are read as allowed (J). A built question must say |
| O3 | Whether current papers would ever expect a shortest path algorithm, a one-way table or six odd nodes: the specification wording does not say |
| O4 | C M2.10, C 2C.6a, C 2C.7c, O 12.5B 4b: the intention of the printed question is unclear |

## Audit findings

Round 1 (reports in agent-audit/). All 7 blockers and 49 discrepancies were accepted and applied; none was rejected. State of every row: fixed, not yet rechecked.

### Current pack

| # | Fault | Fix, and where |
|---|---|---|
| B1 | ST-1, TSP-1, TSP-2 shapes described legacy forms | every chain shape rewritten against all its members, current first (catalogues 6); roadmap 2.4 says conversion to shortest distances is book and legacy practice |
| D1 | C-11 said to have multiple edges | current record |
| D2 | C-11 cited for two arcs between nodes | roadmap 2.1 |
| D3 | C-3 cited as a tree-arc removal | roadmap 2.2 |
| D4 | C-22 and C-8 in the wrong modelling lists | roadmap 2.5 |
| D5 | ST-3 and RI-1 endings | catalogues 6 |
| D6 | two table forms not recorded | roadmap 2.1; catalogues 7 |
| D7 | C-2 printed points; C-19 deduced lengths | catalogues 7 |
| D8 | C-21 in the "order not shown" row | catalogues 8.1 |
| D9 | current report errors missing | catalogues 8.1; roadmap 5 |
| D10 | method choice for Kruskal and Prim | roadmap 3 |
| D11 | scheme use of "Hamiltonian cycle" | roadmap 2.4; catalogues 3 |
| D12 | isomorphism listed as assumed | roadmap 7 |
| D13 | C-5 equal weights | current record |
| D14 | code NB not printed | current record |
| D15 | "set in context" overstated | roadmap 4 |

### Legacy pack 1

| # | Fault | Fix, and where |
|---|---|---|
| B1 | sketch-and-comment step and strict inequality missing | roadmap 2.4; catalogues 4, 6, 8.1 |
| B2 | L1-47(c) further lower bound omitted; answer 45 ≤ T ≤ 51 | legacy 1 record; catalogues 6; roadmap 2.4 |
| D1 | L1-39 Kruskal order | legacy 1 record |
| D2 | L1-48 special case wrongly called a misprint | record; catalogues 9.1 |
| D3 | L1-58 rejected pairings | record |
| D4 | units of L1-21, 23, 27, 29 | record |
| D5 | L1-46 treated as a change question | roadmap 5; catalogues 8.1 |
| D6 | L1-39, L1-42 "wrong algorithm" | roadmap 5; catalogues 8.1 |
| D7 | L1-28 missing from the change row | catalogues 6 |
| D8 | report errors missing | roadmap 5; catalogues 8.1 |
| D9 | "explain why" and "same tour, another start" missing | catalogues 6 |
| D10 | L1-25 listed as a scheme defect | record; catalogues 9.1 |
| minor | "spanning tree" count 78, is 83 | catalogues 3 |

### Legacy pack 2

| # | Fault | Fix, and where |
|---|---|---|
| B1 | six and eight odd nodes not recorded | roadmap 2.3, 4, 6; catalogues 4, 6, 9.3 |
| B2 | other optimality proofs missing | roadmap 2.4; catalogues 4, 6 |
| B3 | ST-2 follow-ups missing | catalogues 6; roadmap 2.2 |
| D1 | L2-32 report wrongly attributed | roadmap 5; catalogues 8.1 |
| D2 | report-error rows incomplete | catalogues 8.1; roadmap 5 |
| D3 | L2-46 missing from visits row | catalogues 6 |
| D4 | L2-4 missing from change row | catalogues 6 |
| D5 | L2-29 missing from unknown lengths | roadmap 2.3; catalogues 5 |
| D6 | shortest path "named algorithm" | roadmap 1; catalogues 2; legacy 2 record |
| D7 | source conflict on twice the tree | catalogues 9.3; roadmap 2.4 |
| D8 | L2-54's definition of tour | roadmap 2.4; legacy 2 record |
| D9 | L2-42 false tie | legacy 2 record |
| D10 | L2-3 false alternatives | legacy 2 record |
| D11 | L2-36 tour length 192, is 194 | legacy 2 record |
| D12 | L2-56 asks and carries | legacy 2 record |
| D13 | printed defects missed (L2-7, L2-23) | legacy 2 record; catalogues 9.1 |
| D14 | L2-13 scheme condition | legacy 2 record |
| note | L2-16(c) a loop would also serve | legacy 2 record |

### Textbooks

| # | Fault | Fix, and where |
|---|---|---|
| B1 | H 2.2.5, 2.2.6 solved with an arc their figure does not have; a false book defect | cases.md (now 655 and 620, four odd nodes); roadmap 2.3; books-notes; catalogues 9.2 |
| D1 | Cambridge WE2.2 page | cases.md; books-notes; catalogues 7 |
| D2 | false "missing dashes" defect | books-notes |
| D3 | two conventions for visit counts | roadmap 2.3 |
| D4 | nearest neighbour ties | roadmap 2.4 |
| D5 | three page citations | catalogues 7 |
| D6 | Hodder wrongly cited on tables | catalogues 8.2 |
| D7 | Hodder table of weights | books-notes |
| D8 | H 2.1.7 plain connector without M | cases.md |
| D9 | Oxford islands problem | cases-oxford; books-notes-oxford; catalogues 9.2 |
| D10 | Oxford 12.6B 5a tie | cases-oxford |

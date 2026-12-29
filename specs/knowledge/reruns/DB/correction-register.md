# DB Networks: correction register

Status: built and checked by agents. A later audit found one blocker, since fixed; a fresh check of the changes found one more in the new wording, also fixed and not rechecked (end of this file). Not independently approved.

Defects printed in the sources are listed in [catalogues.md](catalogues.md) section 9; this register is for faults found in this folder.

## Found at synthesis

| # | File | Fault | State |
|---|---|---|---|
| S1 | exam-record-legacy2.md | has no status line saying it is unaudited (the other two records have one) | fixed in round 1: a status line was added |

## Open points

| # | Point |
|---|---|
| O1 | L1-22 cannot be checked (diagram missing) |
| O2 | L1-25(b)(c): the question says "graph". The scheme's 60 needs repeated edges allowed and loops not allowed (J); with loops it would be 65. A built question must say both |
| O3 | Whether current papers would ever expect a shortest path algorithm, a one-way table or six odd nodes: the specification wording does not say |
| O4 | C M2.10, C 2C.6a, C 2C.7c, O 12.5B 4b: the intention of the printed question is unclear |

## Audit findings

Round 1 (reports in agent-audit/). All 7 blockers and 49 discrepancies were accepted and applied; none was rejected. The round 2 audit then checked the folder again; its findings are in the next section. The round 1 fixes were not separately signed off.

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

## Round 2 audit findings

Round 2 (reports agent-audit/round2-*.md): 2 blockers and 53 discrepancies. Each was checked against its source page, or by script, before it was applied. All were applied; one is applied in a different row from the one suggested (textbooks D11). State of every row: fixed, then checked once by the check of the changed lines below, which found the faults listed there.

### Current pack

| # | Fault | Fix, and where |
|---|---|---|
| B1 | MX-2 current chain did not say the minimum connector for the walker's lower bound is printed (C-19) | catalogues 6; roadmap 2.4. The other current chain rows were checked for printed values that change what is asked: network totals in RI-1 and RI-2, the total of all links in C-7. That check missed C-7's printed cost and C-19's own network total (lines1 B1, B2) |
| D1 | removal rule needs the network to stay connected | roadmap 2.2 |
| D2 | rule for a new cheap or free arc missing | roadmap 2.2 |
| D3 | C-21 missing links described as dashes | roadmap 2.1 |
| D4 | closed-route row lacked C-8, C-11, C-19 | roadmap 2.3 |
| D5 | C-23(c) lower-bound note missing | roadmap 2.4; catalogues 4 |
| D6 | C-19 uses the deletion bound on an incomplete network | roadmap 2.4; catalogues 9.3 (checked by script: it holds) |
| D7 | direct-arc remark covered C-19 only | roadmap 2.4 |
| D8 | conversion and limitation lists | roadmap 2.5 |
| D9 | report on C-5 listed under tables | roadmap 3 |
| D10 | "fully justify" attributed to C-22 | catalogues 6 |
| D11 | where the network total is printed; RI-2 second parts | catalogues 6 |
| D12 | C-14(a) missing from the n − 1 rows | catalogues 4; roadmap 2.2 |
| D13 | report errors missing | catalogues 8.1 |

### Legacy pack 1

| # | Fault | Fix, and where |
|---|---|---|
| B1 | L1-25: loops must be excluded for the scheme's 60 | catalogues 9.1; legacy 1 record; open point O2 |
| D1 | L1-26 tour is not a unique minimum | legacy 1 record; catalogues 9.1 |
| D2 | L1-41 scheme legs do not add to the total | legacy 1 record; catalogues 9.1 |
| D3 | weaker lower bound row lacked L1 entries | catalogues 9.1 (the legacy 2 entries of the same family added too) |
| D4 | L1-54, L1-56 equal bounds | catalogues 4; roadmap 2.4 |
| D5-D7 | report errors missing or in the wrong row | catalogues 8.1 |
| D8 | visit counts attribution | catalogues 8.1; roadmap 5 |
| D9 | L1-43(b) missing from classical and practical | roadmap 2.4 |
| D10 | legacy wording of "each place once" | roadmap 2.4 |
| D11 | L1-28 example of a tour | catalogues 6 |
| D12 | "can be improved" accepted by one scheme | roadmap 2.4; catalogues 9.3 |

### Legacy pack 2

| # | Fault | Fix, and where |
|---|---|---|
| D1 | RI-3 chain shape | catalogues 6 |
| D2 | conversion demand row | catalogues 6 |
| D3 | L2-32(b) ends free | roadmap 2.3 |
| D4 | L2-10(b)(ii) | roadmap 2.4; catalogues 4 |
| D5 | report errors missing | catalogues 8.1; roadmap 5 |
| D6 | "may" and "can" source conflict | catalogues 8.1, 9.3; roadmap 2.4 |
| D7 | TSP-1 and TSP-2 rows | catalogues 6 |
| D8 | representations missing | catalogues 7 |
| D9 | L2-32 one-way demand | catalogues 6 |
| D10 | why Prim on a table (L2-28) | roadmap 2.2; legacy 2 record |
| D11 | L2-12 report advice is wrong | legacy 2 record; roadmap 2.2; catalogues 9.3 |
| D12 | L2-31 report stopping rule is wrong | legacy 2 record; roadmap 2.2; catalogues 9.3 |
| D13 | L2-10(b)(ii) count of single nodes | legacy 2 record; catalogues 9.1 |
| D14 | L2-7(d) special case | legacy 2 record |
| D15 | L2-19 loop at C | legacy 2 record |
| D16 | L2-16(c) parallel arcs | legacy 2 record |
| D17 | L2-49(b) four trees | legacy 2 record |

### Textbooks

| # | Fault | Fix, and where |
|---|---|---|
| D1 | Cambridge WE2.1 is on p2 | cases.md; books-notes; catalogues 7 |
| D2 | Cambridge's second use of "minimum connector" | books-notes; catalogues 9.2 |
| D3 | H 2.4.5 finishes | cases.md |
| D4 | H 2.2.7 six odd nodes | cases.md |
| D5 | textbook items with six or more odd nodes | roadmap 2.3; catalogues 9.3 |
| D6 | two start and finish rows | roadmap 2.3 |
| D7 | C M2.6 counts the ends | roadmap 2.3 |
| D8 | crescent called semicircular | cases-oxford |
| D9 | Oxford p381 omits "complete" (now D19) | books-notes-oxford; catalogues 9.2 |
| D10 | twice the tree in Oxford | catalogues 4 |
| D11 | textbook style examples | catalogues 5. C 2C.6c-d is listed under "change the network", not "reverse": the parts add an arc and ask again (C p22) |

## Check of the round 2 changes (lines1)

Report agent-audit/lines1.md: 2 blockers and 7 discrepancies. Each was checked against its source page, or by script, before it was applied. All were applied; none was rejected. State of every row: fixed; covered by the final check (final1, below).

| # | Fault | Fix, and where |
|---|---|---|
| B1 | MX-2 current chain did not say C-19 prints the network total, or the time spent at each place visited | catalogues 6 |
| B2 | ST-3 current chain did not say C-7 prints the cost of removing all the links, with no rate | catalogues 6. Family check: every current chain row was compared with the question pages; a general note on printed speeds, prices and rates now stands above the table |
| D1 | round 2 row for current B1 overstated what had been checked | round 2 table above |
| D2 | C-10 number of lamps given | catalogues 6 |
| D3 | L2-7 prints x > 0.5 | catalogues 6 |
| D4 | L1-55 printed upper limit on the unknown | catalogues 6 |
| D5 | L2-16(c): arcs 4 and 5 need not share a vertex | legacy 2 record |
| D6 | L2-36 and L2-54 missing from the conversion or limit demand row | catalogues 6 |
| D7 | C-19(c)(i) is not a claim or limit to judge | roadmap 2.5 |

## Fault found outside the reports

| Fault | Fix, and where |
|---|---|
| L1-42 titled a nine-vertex network; the page shows ten vertices A to J (nine is the number of tree arcs) | legacy 1 record, index and entry heading |

## Chain check (round-chains)

Report agent-audit/round-chains.md: no blockers, 12 discrepancies. Each was checked against its source page, or against chains.md where the point is about grouping. All were applied; none was rejected. State of every row: fixed; covered by the final check (final1, below).

| # | Fault | Checked against | Fix, and where |
|---|---|---|---|
| D1 | L1-19(b) named a start, A; the question names none | L1 p20 | chains, L1-19 |
| D2 | L1-19(a)(i) said the order is asked for; it is not | L1 p20 | chains, L1-19 |
| D3 | C-7 report: two errors share "most common", not one | Cm p23 | chains, chain 7 |
| D4 | To settle 6 gave a reason for the second mark that C-5 contradicts | Cm pp4, 6, 10 | chains, To settle 6 |
| D5 | To settle 9 left out questions that need units, and C-19 | Cm pp2, 3, 4, 6, 7, 9, 10, 13, 15, 17, 18, 22, 24 | chains, To settle 9 |
| D6 | To settle 10 was about rounding inside one question | Cm p7 | chains: row removed, the advice moved to chain 13 |
| D7 | "Then explain or adapt" was not true of chains 1 and 2 | chains.md | styles, whole chains, row 1 |
| D8 | the bounds row was not true of chains 15 and 16 | chains.md | styles, whole chains, row 5 |
| D9 | "Compare the three pairings" failed where there are two or six odd vertices | L2m pp4, 10, 18, 23, 27 | styles, shortest closed route |
| D10 | L1-59(a)(ii) listed as asking for a route | L1 p59 | styles: moved to length only, and added under visits to a vertex |
| D11 | L2-10(b)(ii) listed as asking for a sketch | L2 p9 | styles: group renamed, own row |
| D12 | two counts of marks across questions | styles.md | styles: both removed, with the matching count for current questions |

## Final check (final1)

Report agent-audit/final1.md: no blockers, 14 discrepancies. Each was checked against its source page, or against the folder's own files where the point is about wording. 13 were applied and 1 rejected. State of the applied rows: fixed, not rechecked.

| # | Fault | Fix, and where |
|---|---|---|
| D1 | "then use the length" is wrong for C-10 (b), which uses the street total | condensed |
| D2 | C-2 names the spanning tree outright | condensed |
| D3 | One-markers is grouped by size, not by idea | condensed |
| D4 | only Oxford 12.5 has a Key point box in its reasoning half | chapter-ends |
| D5 | H 2.4.5 is not judged by visit counts | chapter-ends |
| D6 | Cambridge's checklist repeats the lower-bound steps | chapter-ends |
| D7 | Mixed Practice 2 question 11 prints both totals | chapter-ends |
| D8 | C-8 (a) start time and accuracy missing | catalogues 6 |
| D9 | C-13 time at each stop is printed | catalogues 6 |
| D10 | C-14 (c) offers two new paths, one to be built | catalogues 6 |
| D11 | printed fuel (C-6) and 25 m limit (C-10) not named | catalogues 6 |
| D12 | L2-4 and C-23 also check an answer against a printed figure | catalogues 6, conversion or limit row: now 11 current, 7 legacy, 18 |
| D13 | L2-16 (c) said to read "5 with 6" | Rejected: exam-record-legacy2.md already reads "5 with 6.5", which matches the drawing (L2m p22) |
| D14 | chains.md described as not yet written | catalogues and roadmap introductions |

## Later audit (handoff applied 29 Dec 2026)

Findings from a later targeted audit. Each was checked against the page or recomputed before it was applied. A fresh agent then checked the changed lines (agent-audit/round-handoff-changed.md): 1 blocker (my roadmap wording: two lower bounds written as exact counts) and 6 discrepancies, all applied. The corrections made after it were checked by the fixer only. No current exam answer changed.

| # | Fault | Fix, where, and the check |
|---|---|---|
| B1 (blocker) | "2k odd nodes need at least k repeated arcs" was stated without saying the route is closed | roadmap 2.3, catalogues 4: closed, fixed-end and free-end cases. Script: k − 1 holds and is reached on 400 random graphs |
| D1 | L1-3(c, d), L1-5(c, d): the SC2 route was missing | chains; L1m pp5, 7-8 |
| D2 | L1-6(a): the SC2 route was missing | chains; L1m p9 |
| D3 | L1-23(b, c): conditions on the marks were missing, and the 425 special case | chains; L1m pp33-34 |
| D4 | L2-32(b): how the two E marks are earned | chains; L2m p37 |
| D5 | "Only" on shortest distances overstated what one network needs | roadmap 2.4, catalogues 4, guide, books-notes; counterexample by script |

# DA Graphs: correction register

Status: audited by agents (round 1), corrections applied; round 2 pending; not independently approved.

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
| O-2 | L-13 does not say "simple"; the scheme's values need multiple edges |
| O-3 | The level of C-31 is not printed |

## Audit findings

Round 1, three fresh-context agents. Reports are in [agent-audit/](agent-audit/). Each finding was checked against the source page before it was applied. "Applied" covers every place the same claim appeared. Round 2 has not been run.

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

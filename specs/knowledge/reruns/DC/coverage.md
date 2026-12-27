# DC coverage

Status: built and audited by agents (audit rounds 1 and 2 applied; chain check found no blocker). Not independently approved.

## Sources read by the record builders

| Source | Pages | Read by | Unread |
|---|---|---|---|
| AS.pdf (7366, printed p22) and spec.pdf (7367, printed p29) | 1 + 1 | current record, synthesis | none |
| C.pdf, Cm.pdf (current questions; schemes and reports) | 21 + 18 | current record | none |
| L1.pdf, L1m.pdf (legacy questions; schemes and reports) | 63 + 73 | legacy record | none |
| C3, H5, O12, O28 (textbook extracts) | 21 + 15 + 7 + 14 = 57 | books record | none; no extract has answers |

Limits recorded by the builders: current figures read at 95 dpi with zooms where in doubt; not every printed label on legacy scheme labelling diagrams was checked.

## What the synthesis itself viewed

- Both specification pages.
- Textbook pages, to check printed-defect claims and to take citations: C3 MP9 (p19, zoomed) and the other claimed errors, C3 pp6–7 and p13 again, H5, O12 and O28 theory and example pages. It did **not** view H5 p84, O12 p396 or O28 pp871, 872 and 877; rows from those pages rest on the books record.
- Exam pages: C.pdf pp19–20, Cm.pdf p13, L1.pdf p61 only. All other exam content rests on the two exam records.

## Checks run by script (synthesis)

| Check | Result |
|---|---|
| Entry and mark totals from the coded list | current 17 entries, 81 marks; legacy DC 35, 411 |
| Chain families and action incidence | catalogues §6 (the coding of each entry is judgement, taken from the records) |
| Textbook rows in cases.md | 106: C3 39, H5 26, O12 17, O28 24; every row is in at least one style |
| C3 MP9 | no feasible flow of any value; nodes C and E together can receive at most 5 and must send at least 7; a cut of value 8 contradicts the stated 14; each node passes a single-node test |
| C-17 first network | feasible values 12 and 13 only, so 11 is impossible |
| C-17 second network | maximum 22; 19 with node E limited to 9 |
| Random small networks (3942, of which 1760 feasible, with and without lower capacities) | when feasible: maximum = least cut value (upper forwards − lower backwards), minimum = greatest of (lower forwards − upper backwards) or 0; no feasible network failed the single-node test |

## By clause

See [catalogues §2](catalogues.md). Every clause DC1–DC7 has textbook rows and at least one exam entry; DC7 has one current entry (C-17, restricted node) and five legacy node-limit entries (L-8, 11, 18, 21, 22).

## Audit round 1 (agents)

| Part | Report | Result | Not checked by it |
|---|---|---|---|
| Current record and specification | [agent-audit/dc-a1-current.md](agent-audit/dc-a1-current.md) | no blockers, 11 discrepancies | legacy and textbook material |
| Legacy record | [agent-audit/dc-a1-legacy.md](agent-audit/dc-a1-legacy.md) | 1 blocker, 9 discrepancies | not every number on scheme labelling diagrams or every scheme final-flow arrow |
| Textbooks | [agent-audit/dc-a1-books.md](agent-audit/dc-a1-books.md) | 1 blocker, 5 discrepancies | exam records and claims resting on them |

The findings are applied ([correction register](correction-register.md)).

## Audit round 2 (agents)

| Part | Report | Result | Not checked by it |
|---|---|---|---|
| Current record and specification | [agent-audit/dc-a2-current.md](agent-audit/dc-a2-current.md) | no blockers, 10 discrepancies | legacy and textbook material |
| Legacy record | [agent-audit/dc-a2-legacy.md](agent-audit/dc-a2-legacy.md) | no blockers, 12 discrepancies | not every number on scheme labelling diagrams |
| Textbooks | [agent-audit/dc-a2-books.md](agent-audit/dc-a2-books.md) | no blockers, 12 discrepancies | exam entries and specification pages |

The findings are applied or rejected with a reason ([correction register](correction-register.md)). The fixer viewed only the pages needed to check them. The chain check rechecked the round 2 changes to the roadmap, catalogues, notes and records and found no blocker.

## Not done

- No check by a person.
- chains.md and styles.md were checked against their pages ([report](agent-audit/round-chains.md)). The small fixes made after that check are not rechecked.
- Entries are not dated or assigned to a level (nothing printed).

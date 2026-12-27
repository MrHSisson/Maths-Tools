# DA Graphs: coverage

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved. "Read" means viewed as page images. Source files are private and not in Git.

## Specification

| Source | Pages | What was taken |
|---|---|---|
| A-level Further Mathematics 7367, v1.1 (`spec.pdf`) | printed pp.27-28 | DA1-DA7; DB1-DB5 as the neighbour |
| AS Further Mathematics 7366, v1.2 (`AS.pdf`) | printed p.21 | DA1-DA3, DA5, DA6; DB1 (the page ends there) |

## Exam packs

| Pack | Pages | Read | Entries | Marks | Entries with a report |
|---|---:|---|---:|---:|---:|
| Current questions `C.pdf` / schemes and reports `Cm.pdf` | 19 / 24 | all | 31 | 119 | 21 |
| Legacy questions `L1.pdf` / schemes and reports `L1m.pdf` | 37 / 59 | all (`L1m.pdf` p1 carries no content) | 59 | 424 | 52 |
| **All** | | | **90** | **543** | **73** |

- No report: current C-18 to C-24 and C-29 to C-31; legacy L-38, L-39, L-40, L-43, L-49, L-50, L-52.
- Each record states that entries were solved from the question page before the scheme was opened.
- Neither pack prints a series, year or level.

## Textbooks

| Extract | Pages | Read | Rows | Numbered questions | Worked examples | Activities and prompts |
|---|---|---|---:|---:|---:|---:|
| C1 Cambridge ch.1 | 27 | all | 76 | 48 | 26 | 2 |
| H1 Hodder ch.1 | 21 | all | 55 | 35 | 11 | 9 |
| O12 Oxford ch.12 | 15 (pp.345-359) | all | 41 | 27 | 12 | 2 |
| O28 Oxford 28.1 | 9 (pp.855-863) | all | 18 | 16 | 2 | 0 |
| **All** | 72 | | **190** | **126** | **51** | **13** |

Exercise, example and activity numbering was checked by script for gaps and duplicates: none.

## Checks at synthesis

- Every page of every supplied source was viewed again as an image (the exam packs two pages to an image).
- Recounted by script: entries, marks, entries with reports, legacy topic labels, textbook rows by group and book, family membership (each of the 90 entries exactly once) with each family's marks against the records, and each demand-tag total against its own entry list (the tags themselves are judgement and were not independently checked); every entry ID cited in roadmap.md and catalogues.md exists.
- Re-computed by script: L-59 (72 Hamiltonian cycles in K4,4, 20 in the printed figure), L-57 (the scheme's vertex map fails; the corrected one holds; path counts), L-13 (greatest spanning tree in a simple graph), L-58 (the one K3,3, no K5), L-49 (one Hamiltonian cycle on the printed plan).
- Specification scope was read from the three specification page images.
- Entries were **not** all re-solved at synthesis. The re-computations above and the record entries used for the catalogues' citations were checked; the other solutions rest on one pass by the agent that built each record.

## Audit round 1 (agents, fresh context)

| Part | Pages viewed | Report |
|---|---|---|
| Current pack and specification | `spec.pdf` 2/2, `AS.pdf` 1/1, `C.pdf` 19/19, `Cm.pdf` 24/24 | [agent-audit/round1-current.md](agent-audit/round1-current.md): no blockers, 14 discrepancies |
| Legacy pack | `L1.pdf` 37/37, `L1m.pdf` 59/59 | [agent-audit/round1-legacy.md](agent-audit/round1-legacy.md): 2 blockers, 9 discrepancies; all 59 entries re-solved |
| Textbooks | C1 1-27, H1 1-21, O12 345-359, O28 855-863 | [agent-audit/round1-books.md](agent-audit/round1-books.md): 2 blockers, 17 discrepancies; exercise results re-solved |

Not checked by the round 1 auditors: the C1 WE1.18 cube cycle and the Platonic-solids investigation by script (see round 2); every possible answer to open-ended asks.

## Fixing round 1

The fixer viewed every supplied page again (all the files in the table above) and checked each finding against the page before applying it. Planarity, isomorphism and cube-labelling claims were re-run by script. Handling is in [correction-register.md](correction-register.md). The corrected text was audited in round 2.

## Audit round 2 (agents, fresh context)

| Part | Pages viewed | Report |
|---|---|---|
| Current pack and specification | `spec.pdf` 2/2, `AS.pdf` 1/1, `C.pdf` 19/19, `Cm.pdf` 24/24 | [agent-audit/round2-current.md](agent-audit/round2-current.md): no blockers, 6 discrepancies; all 31 entries re-solved |
| Legacy pack | `L1.pdf` 37/37, `L1m.pdf` 59/59 | [agent-audit/round2-legacy.md](agent-audit/round2-legacy.md): 1 blocker, 8 discrepancies; all 59 recorded solutions hold |
| Textbooks | C1 1-27, H1 1-21, O12 345-359, O28 855-863, three specification pages | [agent-audit/round2-books.md](agent-audit/round2-books.md): no blockers, 11 discrepancies, 4 notes; all 190 rows compared |

The textbook auditor traced the C1 WE1.18 cube cycle by eye and found a Hamiltonian cycle for all five Platonic solids by script. Every possible answer to open-ended asks is still unchecked.

## Fixing round 2

The fixer rendered `C.pdf`, `Cm.pdf`, `L1.pdf`, `L1m.pdf`, C1, H1, O12 and O28 and viewed the pages each finding rests on, not every page again. New statements about added and removed edges, spanning-tree bounds, the Hamiltonian-cycle redraw and the vertex-by-vertex K₃,₃ method were tested by script. Handling is in [correction-register.md](correction-register.md).

## After round 2 (agents, fresh context)

| Part | Pages viewed | Report |
|---|---|---|
| Methods, add/remove-edge claims, the owner's method | O28 859-862; H1 7-9, 13, 17-20; C1 16-19, 21; O12 357-358; L1 9-12, 26, 33; L1m 35, 36, 45; no current-pack pages | [agent-audit/round3-focused.md](agent-audit/round3-focused.md): 1 blocker, 5 discrepancies |
| chains.md and styles.md | `C.pdf` 1-19, `Cm.pdf` 1-24, `L1.pdf` 1-37, `L1m.pdf` 1-59; no textbooks | [agent-audit/round-chains.md](agent-audit/round-chains.md): 1 blocker, 6 discrepancies |

The final fixer viewed the pages each finding rests on, not every page: O28 859-862, H1 19, C1 25-26, `C.pdf` 1-5, 7-10 and 12-18, `Cm.pdf` 19, 22 and 24, `L1.pdf` 9, 10, 15, 16, 18, 20-22, 25, 27, 29, 32, 34 and 35, `L1m.pdf` 12, 15, 21 and 50. The final fixes have not been audited.

## Not read, not available, not done

- No supplied page is unread.
- No textbook extract prints exercise answers, so the textbook results in cases.md have no publisher check. The round 1 textbook audit re-solved them.
- Textbook coverage is one chapter or section per book; review or mixed exercises elsewhere in those books were not supplied.
- The earlier first pass and the older topic records were not used to build or correct these records. After the round 1 corrections, the fixer opened only `decision/DA-graphs/handoff.json` (topic scope and source link, no findings or draft text), because the Knowledge Base reader takes the qualification and private source link from it.
- **The fixes from rounds 1 to 3 were checked in rounds 4 and 5 (no blocker left). The fixes from the later Codex audit (27 Dec 2026) were checked by a fresh agent (no blocker left), and no person has approved the folder.**

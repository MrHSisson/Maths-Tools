# DB Networks: entry page

Status: built and checked by agents. A later audit found one blocker, since fixed; a fresh check of the changes found one more in the new wording, also fixed and not rechecked. Not independently approved.

AQA Further Mathematics, DB1-DB5: network language, spanning trees, route inspection, travelling salesperson bounds, and models. All five statements are worded the same for AS and A level.

| File | Job |
|---|---|
| [roadmap.md](roadmap.md) | the topic as one readable textbook |
| [catalogues.md](catalogues.md) | books, scope, vocabulary, formulas, exam families with counts, diagrams, errors, defects |
| [coverage.md](coverage.md) | what was read and what was not |
| [correction-register.md](correction-register.md) | faults found in this folder |
| [exam-record-current.md](exam-record-current.md), [legacy 1](exam-record-legacy1.md), [legacy 2](exam-record-legacy2.md) | every exam entry, solved |
| [cases.md](cases.md), [cases-oxford.md](cases-oxford.md) | every textbook example and exercise question |
| [books-notes.md](books-notes.md), [books-notes-oxford.md](books-notes-oxford.md) | definitions, algorithms and defects book by book |
| [condensed.md](condensed.md) | current exam chains grouped into families by idea, one-mark asks and legacy-only additions apart |
| [chapter-ends.md](chapter-ends.md) | how each book opens and sums up, and its mixed practice |
| [chains.md](chains.md) | exam chains with guide marks |
| [styles.md](styles.md) | loose groups of similar chains and parts |

## Where to find an answer

| Question | Go to |
|---|---|
| Where does each book start, and in what order? | catalogues section 1 |
| What is in scope, and at which level? | roadmap section 1; catalogues section 2 |
| What do the words mean, and where do sources disagree? | catalogues sections 3 and 9.3; roadmap section 2.4 |
| What are the formulas, and where are they printed? | catalogues section 4 |
| How do the algorithms run? | roadmap section 2 |
| Which method does a question want? | roadmap section 3 |
| What are the usual exam chains, and how common? | catalogues section 6 (all 141 entries) |
| What parts and marks did a real question have? | chains.md; condensed.md for a short list by idea |
| What does a book's mixed practice ask? | chapter-ends.md |
| What goes wrong, and where is it printed? | catalogues section 8 |
| Which printed values are wrong? | catalogues section 9 |

## Before relying on it

- "Travelling salesperson problem" and "tour" mean different things in different books. Say which meaning is in use.
- The lower bound by deleting a node is guaranteed for every closed route on the complete network of shortest distances; without one, check before using it for routes that revisit.
- Do not use Oxford's upper bound example on pp384-385: it contradicts itself.
- C-15 and C-18 in the current pack are network flow questions, not DB.
- Families and demand tags are judgements. Weights were read by one builder and compared with the pages by auditing agents, not by a person.
- The last check (agent-audit/final1.md) covered the passages changed by the earlier fixes, condensed.md and chapter-ends.md, and found no blocker. The small fixes made after it have not been rechecked. Fixes can introduce faults.

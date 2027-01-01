# L data presentation and interpretation: entry page

**Textbook knowledge base built by agents from page images; audited twice by agents, round 2 fixes not rechecked, not independently approved. No exam record.**

AQA A-level Mathematics 7357, chapter L "Data presentation and interpretation": diagrams for one variable, histograms, cumulative frequency and box plots, averages, quartiles, variance and standard deviation, scatter diagrams, correlation and regression lines, outliers, cleaning and criticising a display. On the wording of the [chapter index](../../chapters.json) **nothing here is A2**: each idea is new in AS or met at GCSE. Where GCSE ends has not been decided, so every GCSE tag is a judgement, marked (J).

Books: Cambridge Year 1 chapter 20 and Hodder Year 1 chapter 15, with Hodder's Year 2 review chapter, data set appendices and exam practice. Collecting and sampling data is [letter K](../K-sampling/guide.md); hypothesis tests are letter O.

## The files

| File | What it holds |
|---|---|
| [roadmap.md](roadmap.md) | The combined textbook: scope, ideas in order, formulas with their conditions, choosing a method, mistakes, open points |
| [catalogues.md](catalogues.md) | Each book's sequence, scope table, vocabulary, facts with sources, question styles with counts, diagrams, pitfalls, printed defects |
| [cases.md](cases.md) | Index to the 408 textbook question rows |
| [cases-cambridge.md](cases-cambridge.md) | Cambridge chapter 20, 157 rows |
| [cases-hodder.md](cases-hodder.md) | Hodder chapter 15 and the review chapter, 221 rows |
| [cases-practice.md](cases-practice.md) | Hodder exam practice, 30 rows |
| [chapter-ends.md](chapter-ends.md) | Chapter openings, sections, exercises and key points |
| [books-notes.md](books-notes.md) | Printed defects, differences between the books, warnings, vocabulary, calculator and technology |
| [coverage.md](coverage.md) | What was read and checked, what was not, and the questions for the owner |
| [correction-register.md](correction-register.md) | Faults found in this folder |
| [agent-audit/round1-books.md](agent-audit/round1-books.md) | The round 1 audit report |
| [agent-audit/round2-books.md](agent-audit/round2-books.md) | The round 2 audit report |

## Where to find an answer

| Question | Go to |
|---|---|
| Is this GCSE, AS or A2? | [roadmap 1.1 and 2](roadmap.md), [catalogues 2](catalogues.md) |
| How is it taught, and where do the books differ? | [roadmap 2](roadmap.md), [catalogues 8.3](catalogues.md) |
| Which formula, and when does it hold? | [roadmap 3](roadmap.md), [catalogues 4](catalogues.md) |
| Which average, spread, diagram or outlier test? | [roadmap 4](roadmap.md) (judgement) |
| n or n − 1? | [catalogues 8.3](catalogues.md), and question 3 below |
| What do the books ask? | [catalogues 5](catalogues.md), then the case files by row ID |
| Calculator and technology | [roadmap 2.16](roadmap.md), [catalogues 5.3](catalogues.md), [books-notes](books-notes.md#calculator-and-technology) |
| What goes wrong? | [roadmap 5](roadmap.md), [catalogues 7](catalogues.md) |
| Can this printed example be copied? | Check [catalogues 8](catalogues.md) first |

## Before relying on it

- **Audited twice, by agents.** One agent wrote the cases and book notes and another the roadmap, catalogues and this page. Two audits against the textbooks, [round 1](agent-audit/round1-books.md) and a fresh, full [round 2](agent-audit/round2-books.md), found no blockers. Their corrections are in the [register](correction-register.md); those from round 2 have not been rechecked. The owner has not reviewed it.
- **The owner's decisions of 1 January 2027** are in the table below and the runbook section 4. GCSE ends where the national curriculum ends (runbook section 4; the (J) tags have not been rechecked against it). Quartiles: halves for a list, n/4 for grouped data (decided) ([coverage.md](coverage.md#for-the-owner)). Case rows keep what each book does.

| Question | What the sources do | What this record does |
|---|---|---|
| 1. Where does GCSE end in statistics? | Neither book says for each idea | Charts, averages, quartiles, histograms, cumulative frequency, box plots, scatter and correlation are GCSE (J); standard deviation, variance, outlier rules, cleaning and r are AS |
| 2. Large data set: which exam year? | No source uses an AQA large data set; Hodder uses its own cycling accidents table | **Decided: 2027.** Nothing here prepares a student on AQA's data set |
| 3. Divide by n or n − 1? | Cambridge divides by n (σ). Hodder's chapter defines standard deviation with n − 1 and calls the other the root mean squared deviation. Hodder's exam-practice solutions use n | **Decided: n for a population, n − 1 for a sample** |
| 4. "More than" or "at least" 1.5 × IQR? | Cambridge and Hodder's review chapter: "more than". Hodder's Year 1 chapter: "at least" | **Decided: they mean the same thing.** Two values sit exactly on a fence (H T2, PQ Q20(ii)); avoid that in new questions (J) |
| 5. Which quartile method for a short list? | Both mostly use the medians of the two halves. Hodder also uses positions n/4 and 3n/4 for large or grouped sets and says there is no standard method | **Decided: halves for a list; n/4, n/2, 3n/4 for grouped data** |

- Read [books-notes.md](books-notes.md) "Read first" before using a printed example. Several worked examples and solutions are wrong.
- The textbooks print no answers to most exercises: the answers are this folder's own, open questions have one reasonable answer (J), and values read from graphs are estimates.
- The specification, formula booklet and AQA's data set were not sources. Only the statement summaries in the chapter index were used.
- There is no exam record: nothing says how AQA examines this topic.

**r, decided:** introduced at AS, where students only interpret its value. Working r out, as one Hodder exercise does with technology, is beyond that.

## Sources (private, not in Git)

| Code | Source | PDF pages | SHA-256 (first 16) |
|---|---|---:|---|
| C | Cambridge A-level Maths Year 1, chapter 20 "Working with data" (a sample copy marked as subject to change) | 33 | `dbb5ea77a9521f26` |
| H | Hodder AQA A-level Maths Year 1, chapter 15 "Data processing, presentation and interpretation" | 44 | `dd0ac171e4d4662e` |
| HR | Hodder Year 2, review chapter "Working with data" | 13 | `4c201a322dcb896d` |
| HD1 | Hodder Year 1, data set appendix | 2 | `a2756bace4e69fa8` |
| HD2 | Hodder Year 2, data set appendix | 2 | `525950071829183e` |
| PQ | Hodder exam practice, Year 1 chapter 15, questions | 7 | `d8e94a4f4d826065` |
| PS | Worked solutions and mark scheme for PQ | 6 | `7a1a04b3da366496` |

An earlier one-reader draft of this topic is superseded; do not build from it.

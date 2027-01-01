# K statistical sampling: textbook cases

Status: built by agents from page images; audited twice by agents (round 2 found no blocker); round 2 fixes not rechecked; not independently approved.

Textbooks only: no exam record and no chains.

Rows: [Hodder chapters](cases-hodder.md) and [Hodder exam practice](cases-practice.md). Cambridge's chapter is recorded under O, so [cases-cambridge.md](cases-cambridge.md) only lists its sampling pages. With them: [notes on the books](books-notes.md), [how the chapters open and close](chapter-ends.md), [coverage](coverage.md).

## Sources

Pages are PDF pages within each file.

| Code | What | Pages | SHA-256 starts |
|---|---|---|---|
| H14 | Hodder Year 1, chapter 14 "Data collection" | 15 | dc0947a9fe7a55e9 |
| HD1 | Hodder Year 1, data set appendix (cycling accidents) | 2 | a2756bace4e69fa8 |
| HR | Hodder Year 2, review chapter "Working with data" | 13 | 4c201a322dcb896d |
| HD2 | Hodder Year 2, data set appendix | 2 | 525950071829183e |
| PQ | Hodder exam practice, Year 1 chapter 14, questions | 1 | a10dec16d37e223f |
| PS | Worked solutions and mark scheme for PQ (no rows of its own; checked in the result column) | 2 | 3cb9031f8b2cddee |
| C | Cambridge Year 1, chapter 22 (recorded under O; no rows here) | 28 | cb72e345bcc19b98 |

## Row rules

One row for each worked example or worked illustration, exercise question, part that asks for something different, discussion point, prompt in the text, part of the long Year 2 task, and exam-practice question. Repeated sub-parts of the same ask stay in one row with every answer given. No two numbered items share a row. The Year 2 review chapter has rows only for sampling and data collection; the data set appendices print no questions. Hodder's chapter 14 has no numbered worked example: its cycling investigation is taken as the worked illustration (J), one row a step.

ID letters: WE = worked illustration, DP = discussion point or opening question, P = prompt in the text, Ex = exercise, R.1 = review exercise, T = the long task on a train service, PQ = exam practice.

"My result" is this pass's own answer. The books print no answers to the chapter exercises in these extracts. For worked illustrations and printed solutions the cell also says whether the print is right. A question is possible as printed unless its row or [books-notes.md](books-notes.md) says otherwise. Answers marked (J) are one reasonable answer to an open question.

"Cleaned data" in the cycling rows means the book's own cleaning: the record with age 138 removed (92 records), one age blank (91 ages), 6.5 and 8.5 rounded down.

The grouping by main ask is a judgement (J). Each row sits in one group only.

Defect codes, listed in [books-notes.md](books-notes.md): H-D = Hodder Year 1 chapter and appendix, R-D = Year 2 review chapter, S-D = worked solutions, C-D = Cambridge.

## Level tags

[chapters.json](../../chapters.json) gives K one statement (K1) with an AS page reference and no A2 addition, and gives cleaning data (L4) an AS page reference. Nothing here is A2. Where GCSE ends for statistics has not been answered by the owner, so **every GCSE tag is a judgement** and is marked (J).

| Tag | Used for |
|---|---|
| GCSE (J) | Averages, percentages and standard diagrams from data; judging a claim; population, sample, bias, sample size and the relevance of a question; planning what to collect |
| AS | Naming, defining, comparing or designing sampling methods (simple random, systematic, stratified, cluster, quota, opportunity, self-selecting), and sampling frames |
| AS (J) | Close to GCSE: sampling fractions and stratified numbers; data cleaning and outliers; a few rows about one particular large data set. A design row that needs stratified numbers or that data set takes this tag |

Exceptions, where a row's tag does not follow its group or the table above: H14 Ex14.1 Q4(viii) is in the cleaning group but is GCSE (J) (reading a pattern of blanks); PQ Q7(i) is a design row on a particular data set but is AS (the random-number method does not depend on the data); H14 Ex14.1 Q8 (classing free text) is AS (J) in the summaries group, as work close to cleaning (J).

## Counts by main ask

| Main ask | H14 | HR | PQ | All |
|---|---|---|---|---|
| Planning an investigation and collecting information | 4 | 4 | 0 | 8 |
| Cleaning data: outliers, errors and missing values | 8 | 2 | 1 | 11 |
| Summaries and diagrams from a data set | 17 | 0 | 0 | 17 |
| Claims and conclusions from data | 5 | 2 | 0 | 7 |
| Population, sample and bias | 5 | 2 | 3 | 10 |
| Naming a sampling method, and whether it is simple random | 9 | 0 | 2 | 11 |
| Definitions, advantages and disadvantages of methods | 4 | 0 | 4 | 8 |
| Sampling fraction and stratified numbers | 7 | 0 | 1 | 8 |
| Designing or choosing a sampling strategy | 6 | 1 | 3 | 10 |
| **Total** | 65 | 11 | 14 | 90 |

## Counts by level

| Level | H14 | HR | PQ | All |
|---|---|---|---|---|
| GCSE (J) | 31 | 8 | 2 | 41 |
| AS | 19 | 1 | 7 | 27 |
| AS (J) | 15 | 2 | 5 | 22 |
| **Total** | 65 | 11 | 14 | 90 |

# L data presentation and interpretation: textbook cases

Status: built by agents from page images; audited by agents (round 1, textbooks), corrections applied but not rechecked; not independently approved.

Textbooks only: no exam record and no chains.

The rows are in three files: [Cambridge](cases-cambridge.md), [Hodder chapter and review chapter](cases-hodder.md), [Hodder exam practice](cases-practice.md). See also [books-notes.md](books-notes.md), [chapter-ends.md](chapter-ends.md) and [coverage.md](coverage.md).

## Sources

Pages are PDF pages within each file.

| Code | What | Pages | SHA-256 starts |
|---|---|---|---|
| C | Cambridge Year 1, chapter 20 "Working with data" (a sample copy marked as subject to change) | 33 | dbb5ea77a9521f26 |
| H | Hodder Year 1, chapter 15 "Data processing, presentation and interpretation" | 44 | dd0ac171e4d4662e |
| HR | Hodder Year 2, review chapter "Working with data" | 13 | 4c201a322dcb896d |
| HD1 | Hodder Year 1 data set appendix (no rows of its own) | 2 | a2756bace4e69fa8 |
| HD2 | Hodder Year 2 data set appendix (no rows of its own) | 2 | 525950071829183e |
| PQ | Hodder exam practice, Year 1 chapter 15, questions | 7 | d8e94a4f4d826065 |
| PS | Worked solutions and mark scheme for PQ (no rows of their own; checked in the result column) | 6 | 7a1a04b3da366496 |

## Row rules

One row for each worked example, exercise question, mixed practice question, proof, "work it out", activity, discussion or opening prompt, worked illustration in the teaching text and exam-practice question. A question is split where its parts ask for different things. Repeated sub-parts of the same ask stay in one row with every answer given. No two items share a row. Each row sits in one group only; the grouping by main ask is a judgement (J).

ID letters: BYS = "Before you start", WE or E = worked example, WIO = work it out, MP = mixed practice, A or Act = activity, DP = discussion point, T = worked illustration or task in the text, TECH = technology box, Ex = exercise, ER = the worked example of the review chapter (Example R.1), R.1 = its review exercise. Rows of the Year 2 review chapter start "HR". IDs are this record's own.

"Given", "Asked", "Conditions" and "What differs" are in our own words. "My result" is this pass's own answer; for printed examples and solutions it also says whether the print is right. The textbooks' exercises have no printed answers in these extracts. Values read from graphs are estimates and say "about"; many were measured from the drawing data in the PDF and recomputed by script, and a reader working by eye will differ a little.

Rounding and conventions: "sigma", "rmsd" and "divisor n" mean the divisor n; "sd" or "s" with "n - 1" mean the divisor n - 1. The two books differ (see [books-notes.md](books-notes.md#differences-between-the-books)). Quartiles of listed data are the medians of the two halves, leaving out the middle value when n is odd, unless a row says otherwise; grouped data use the values at n/4, n/2 and 3n/4.

"Calculator statistics" on a row means the answer is normally found with the calculator's statistics mode (mean, standard deviation or variance from a list or a frequency table), or the book says to use it. "Technology" or "Spreadsheet" means the task needs software or the large data set file.

Defect codes: C-D for Cambridge, H-D for the Hodder Year 1 chapter, HR-D for the review chapter, PQ-D for the exam practice and its solutions. Each is listed in [books-notes.md](books-notes.md).

## Level tags

Judged from `chapters.json` (every L statement is marked for AS, and none has an A2 addition) and from the textbooks. The owner has not said where GCSE ends for statistics, so every GCSE tag is marked (J).

| Tag | Used for |
|---|---|
| GCSE (J) | Charts and diagrams, mean, median, mode, range and interquartile range, means from frequency tables, histograms, cumulative frequency, quartiles and box plots, describing scatter and correlation, lines of best fit by eye, extrapolation and causation |
| AS | Standard deviation and variance, summaries with sigma notation, outlier rules, cleaning data, correlation coefficients |
| AS (J) | Judged AS where the book gives no clear signal: probability estimated from a histogram, interpreting a regression line, some cleaning |
| A2 | Not used: no row |

## Counts by main ask

| Main ask | C | H | HR | PQ | All |
|---|---|---|---|---|---|
| Prior-knowledge checks and opening prompts | 3 | 1 | 0 | 0 | 4 |
| Histograms and frequency density | 7 | 7 | 5 | 1 | 20 |
| Cumulative frequency, quartiles, percentiles and box plots | 27 | 15 | 0 | 3 | 45 |
| Reading, choosing, comparing and criticising diagrams | 12 | 33 | 8 | 6 | 59 |
| Averages, range and quartiles from listed data or totals | 9 | 12 | 6 | 3 | 30 |
| Standard deviation and variance from data or summaries | 15 | 11 | 7 | 2 | 35 |
| Averages and spread from frequency tables and grouped data | 17 | 25 | 4 | 1 | 47 |
| Unknowns, changed or combined data, coding and proof | 18 | 6 | 3 | 0 | 27 |
| Scatter diagrams, correlation and regression lines | 26 | 21 | 0 | 8 | 55 |
| Outliers and cleaning data | 20 | 9 | 1 | 4 | 34 |
| Types of data, terms and definitions | 2 | 10 | 0 | 1 | 13 |
| Investigations, sources and conclusions from data | 1 | 33 | 4 | 1 | 39 |
| **Total** | 157 | 183 | 38 | 30 | 408 |

## Counts by level

| Level | C | H | HR | PQ | All |
|---|---|---|---|---|---|
| GCSE (J) | 81 | 137 | 27 | 23 | 268 |
| AS | 68 | 40 | 11 | 7 | 126 |
| AS (J) | 8 | 6 | 0 | 0 | 14 |
| **Total** | 157 | 183 | 38 | 30 | 408 |

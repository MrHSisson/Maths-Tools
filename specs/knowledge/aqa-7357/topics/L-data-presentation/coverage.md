# L data presentation and interpretation: coverage

Status: built by agents from page images; audited twice by agents against the textbooks; round 2 fixes not rechecked; not independently approved.

## Pages viewed

Every page of every file was rendered with pdftoppm at 95 dpi and viewed as an image. The seven SHA-256 starts in [cases.md](cases.md) matched the files. Doubtful wording, numbers, labels and graphs were zoomed at higher resolution, and many graphs were also measured from the drawing data in the PDF.

| Code | Pages | Viewed |
|---|---|---|
| C | 33 | 33 |
| H | 44 | 44 |
| HR | 13 | 13 |
| HD1 | 2 | 2 |
| HD2 | 2 | 2 |
| PQ | 7 | 7 |
| PS | 6 | 6 |
| **Total** | **107** | **107** |

## Second viewing, at synthesis

A second agent wrote [roadmap.md](roadmap.md), [catalogues.md](catalogues.md) and [guide.md](guide.md). It read every file of this folder and viewed all 107 pages again, rendered at 90 dpi, with higher-resolution views of doubtful graphs. The seven file hashes matched.

| C | H | HR | HD1 | HD2 | PQ | PS | Total |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 33 | 44 | 13 | 2 | 2 | 7 | 6 | 107 of 107 |

What it checked beyond viewing:

- Recounted the 408 rows by main ask, source and level by script, and placed each row in exactly one of the 80 styles of [catalogues 5](catalogues.md).
- Recomputed by script many numerical answers (means, spreads, quartiles, outlier limits, totals, frequency densities). Not every row was recomputed, and graph readings were not all measured again: those checked again on a zoomed page or from the vector data include PQ Q3, Q4, Q8, Q17, the Q6 clusters, C MP5, H E15.3, H T2 and H Ex15.5 Q5-Q6.
- Read the page text of the teaching pages with a text tool, to confirm which page each fact is on.
- Three faults found and fixed: [correction-register.md](correction-register.md).

Not checked again at synthesis: every defect code against its page, and the "Given" wording of all 408 rows. Both were taken up by the audit below, within its stated limits.

## Round 1 audit and corrections

A fresh agent viewed all 107 pages and checked the rows against them: [report](agent-audit/round1-books.md). No blockers, 13 discrepancies; verdict accept with corrections. A third agent applied them ([register](correction-register.md)): twelve accepted, one (D1) rejected. The corrections have not been rechecked.

Recounted in that pass because a row relies on the total: the stem-and-leaf diagrams of H Ex15.2 Q4 (45), H Ex15.2 Q6 (48 and 32), HR R.1 Q2 (32 and 17) and PQ Q20 (30 and 30); the 189 dots of H Ex15.4 Q6; the line charts of H Ex15.3 Q3 (23) and Q4 (26); the 16 points of PQ Q6 and 20 of PQ Q8; the bird song charts of HR DP2 (31); the tables of C Ex20C Q5 (50) and Q6 (50).

Not recounted: the 100 blackbirds of H Ex15.5 Q4 (89 separate crosses can be told apart; points overlap). Limits of the audit itself: H-D4 and H-D12 rest on general knowledge; open tasks have no single answer; not every citation in the roadmap and catalogues was checked one by one.

## Round 2 audit and corrections

A fresh agent that had not seen round 1 viewed all 107 pages again and compared the 408 rows with them: [report](agent-audit/round2-books.md). No blockers, 12 discrepancies; verdict accept. All twelve were checked on the page and applied ([register](correction-register.md)). The round 2 corrections have not been rechecked.

## Counts

Rows by main ask, source and level are counted in [cases.md](cases.md).

## Hodder review chapter: split with K

[K's coverage](../K-sampling/coverage.md) lists the items it did not record as belonging to L. Each now has rows here.

| Item in K's list | Page | Rows here |
|---|---|---|
| Discussion point: frequency chart against histogram | HR p5 | HR DP2 |
| Example R.1 and its two "check for yourself" notes | HR p6-7 | HR ER1a-c, and HR TECH1 for the technology box |
| Discussion point: variance and standard deviation of the second dancer | HR p7 | HR DP3 |
| Review exercise R.1 Q1-7 | HR p8-10 | HR R.1 Q1-Q7, split by part |
| Review exercise R.1 Q9 | HR p10 | HR R.1 Q9 |
| Trains task, presenting the cleaned data | HR p13 | HR T5 |

K keeps the checklist discussion point (p1), Q8, Q10, Q11 and the rest of the trains task. No item of the chapter's exercise or task was found in neither record. Pages 1-5 are otherwise teaching text.

## Cleaning rows held by K (specification L4)

Not repeated here. In [K's Hodder rows](../K-sampling/cases-hodder.md): H14 WE3 (outlying ages), H14 WE4 (missing age), H14 DP1 (removing age 138), H14 Ex14.1 Q1 (outlier against error), H14 Ex14.1 Q3 (clean the cycling data), HR R.1 Q8 (what cleaning means) and HR T3 (clean the train counts). Cleaning and outlier rows met in the sources of this letter are in the outliers group here.

## Checks done by script

- The counts tables were recounted from the three case files and match the rows; row IDs are unique.
- Every number of the five Cambridge exercises, mixed practice and worked examples 20.1-20.12, Hodder exercises 15.1-15.6 and Examples 15.1-15.5, review questions R.1 Q1-7 and Q9, and exam practice Q1-20 has a row. Parts within a question were checked by eye.
- Statistics in the rows (means, quartiles, standard deviations, outlier limits, frequency densities, interpolations, correlation coefficients and fitted lines) were recomputed by script, from printed values or from values measured off the graphs.
- The cycling data set was read from the PDF tables of both appendices and the two compared by script; their pages were also viewed.
- Open questions (design, discussion, "comment") have no single answer; rows give one reasonable answer.

## Missing from the files

The mark scheme supplied with PS ends after Q20(i) (PS p6). Q20(ii) has a worked solution (PS p4) but no mark scheme.

## Conventions used

- Level tags follow the table in [cases.md](cases.md); outliers found by eye are tagged both GCSE (J) and AS.

- Standard deviation: the divisor is stated where it matters; Cambridge uses n, Hodder n - 1.
- Quartiles: medians of the halves for listed data; n/4, n/2, 3n/4 for grouped data.
- Cleaned cycling ages: the blank age and the age of 138 left out, giving 91 ages.
- Readings from graphs are estimates; the tolerance a teacher would allow is a judgement (J).

## Not read, not solved, unresolved

- The first-pass folder for this topic and its history were not opened.
- Not in the files, so not read: the online cycling spreadsheet, Cambridge's Gateway sections, support and extension sheets and "Focus on... Proof 4", and Hodder's chapter 17 (bivariate data in Year 2).
- The specification, formula booklet and any AQA large data set were not sources.
- Cambridge Year 1 chapter 22 is not a source of this letter. K's coverage notes that its Exercise 22A Q3 and Q5 also practise standard deviation; they have no row here.
- No exam papers, mark schemes of real papers or chains: not part of this job. AQA-marked questions in Cambridge's mixed practice were read as textbook questions.
- Cambridge Exercise 20E Q6: the printed standard deviation does not fit the visible points; the explanation by a hidden point is a guess (J).
- Two defects rest on general knowledge, not on a source: a World Cup score (H-D4) and the season of a league table (H-D12).
- Diagrams a question asks the reader to draw are described by their values; none was drawn.

## For the owner

**Answered on 1 January 2027:** exam year 2027; GCSE ends where the national curriculum ends, and recapping it at AS does no harm; divisor n for a population and n − 1 for a sample; the two outlier wordings mean the same; r is introduced at AS with interpretation only. Quartiles: medians of the halves for a list, n/4, n/2, 3n/4 for grouped data. The list below is as first asked.

Nothing was assumed beyond what is marked.

**1. Where does GCSE end in statistics?** Judgements used here, all marked (J):

| Idea | Tagged |
|---|---|
| Charts and diagrams, mean, median, mode, range, interquartile range, means from tables | GCSE |
| Histograms, cumulative frequency, quartiles, percentiles, box plots | GCSE |
| Scatter diagrams, describing correlation, line of best fit by eye, extrapolation, causation | GCSE |
| Standard deviation, variance, sigma summaries, outlier rules, cleaning, correlation coefficients | AS |
| Probability from a histogram, interpreting a regression line, some cleaning | AS (J), close to GCSE |

**2. Large data set: which exam year?** No source for this letter uses an AQA large data set.

**3. Which divisor for standard deviation?** Cambridge divides by n; Hodder's chapter defines standard deviation with n - 1 and calls the other the root mean squared deviation; Hodder's own exam-practice solutions use n. Should a tool choose one, offer both, or accept either?

**4. Which outlier wording?** "More than" or "at least" 1.5 × IQR beyond the quartiles. Two values lie exactly on a fence: one in an exam-practice question (PQ Q20(ii)) and one in the Year 1 chapter's worked box plot, once its upper quartile is corrected (H T2). PQ Q20(ii) also names no rule, and by 2 standard deviations it has three outliers.

**5. Which quartile method for a short list?** Both books mostly use medians of the halves; Hodder also uses positions n/4 and 3n/4. Calculators and spreadsheets can differ again.

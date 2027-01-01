# L data presentation: round 2 audit against the textbooks

Auditor: l-audit2, fresh context. The round 1 report, the correction register and Git history were not opened.

**Verdict: accept. 0 blockers, 12 discrepancies.**

BLOCKER = would change what is built or asked. DISCREPANCY = wrong or missing, but harmless. Pages are PDF pages within each file.

## Blockers

None.

## Discrepancies

### In the record

| # | Where | What is wrong | Suggested change |
|---|---|---|---|
| 1 | cases-hodder, H Ex15.2 Q5(i), "What differs" | Says "Four summaries, three orders". The row's own (correct) results give two orders: A, C and D agree, only B differs | "two orders" |
| 2 | cases-hodder, H Ex15.1 Q8C | "False" is given as the plain answer. The chart counts households and the claim is about people, as the row and roadmap 5.3 both say, so "uncertain" can be defended | Mark (J) and allow "uncertain" |
| 3 | chapter-ends (Cambridge recap); roadmap 1.1 and 7 | Two different chapters are treated as one "chapter 22". C p11 means chapter 22 of this book (sample variance); C p22 means chapter 22 of Student Book 2 (testing r) | Name the book each time |
| 4 | chapter-ends, Hodder Year 2 table | The trains task (HR p12-13) is called a task on "train punctuality". It is about overcrowding | "overcrowding" |
| 5 | cases-practice, PQ Q6 | The row calls the printed "no correlation" a judgement about the groups. The mark scheme (PS p4) tells the marker to read the data "as a whole", where r is about 0.85, so the printed guidance contradicts its own answer | Say so, and list it as a printed defect |

### Printed defects or source conflicts not listed in books-notes

| # | Page | What is printed |
|---|---|---|
| 6 | C p2 | The page opens with two graphs that belong to Mixed practice 13 (p32): a women's cumulative frequency curve and a men's box plot |
| 7 | H p24 | The note after Example 15.3 quotes its classes as 0-, 60-, 120-; the example's table starts 0-, 30-, 60- |
| 8 | H p27 | Figure 15.30: the crosses sit left of the upper boundaries (about 24.3, 29.7, 34.3, 39.6, 44.7, 49.2 for 25 to 50) and the first is at about 18, not 13. H-D10 covers only the drop lines |
| 9 | H p27, p42 | The same 3152 male patients end at 160 kg on the curve (Ex15.4 Q3) and at about 183 kg on the box plot (Ex15.6 Q6). The rows give 160 and 183 without a cross-reference |
| 10 | PS p1 | Q3's reason, that most of the data must be larger than the mode, is not a test for mode below mean. The answer, A and B, is right |
| 11 | PS p6 | The mark scheme supplied stops after Q20(i); Q20(ii) has a worked solution (PS p4) but no mark scheme. The coverage page does not say so |
| 12 | H p15 | Stem-and-leaf key reads "8 mean 8" for "means" |

Noted, not counted: H Ex15.5 Q7D is given as "Uncertain"; since the statement says the figures show it, "False" is also defensible.

## Could a builder go wrong from this folder?

I found no row or rule that would lead to a wrong or impossible question. The printed errors that would do so are listed, flagged in the rows and repeated in catalogues 8.1. Where a convention changes an answer (divisor, outlier wording, rule not named), the rows I checked say so or give both values; the exception I found is number 2, which is about wording and not one of the five owner questions.

## What was checked

| Source | Pages viewed | Rows compared with the page |
|---|---|---|
| C | 33 of 33 | 157 |
| H | 44 of 44 | 183 |
| HR | 13 of 13 | 38 |
| HD1, HD2 | 4 of 4 | none of their own; 93 records in each parsed by script |
| PQ | 7 of 7 | 30 |
| PS | 6 of 6 | none of their own; used for the PQ rows |
| **Total** | **107 of 107** | **408** |

- The seven SHA-256 starts and page counts match.
- Numerical answers from printed values were recomputed, mostly by script: means, quartiles, fences, both divisors, grouped estimates, combined data, weighted means and the cycling ages.
- No missing question or part was found in any source.
- The defects listed in books-notes were looked for on their pages and seen. H-D4 and H-D12 rest on general knowledge, as the record says.
- By script: 408 unique IDs; totals by source and level, and every "Rows:" line, match; each row is in exactly one style, with all style counts right; the three lists in catalogues 5.3 match the row wording; every defect code cited exists and appears in catalogues 8.
- Level tags and the "no A2" claim agree with chapters.json. The roadmap, catalogues, guide, coverage, chapter-ends, cases and books-notes pages were read and their rules and formulas tested against the books.

## Not checked, and limits

- Values read from curves and scatter diagrams were judged by eye on the page, with zooms where in doubt, not measured again from the PDF drawing data. For PQ Q3, Q4, Q6, Q8 and Q17, r, means and fitted lines were recomputed from my own readings and agree.
- Open and discussion rows were judged for sense only.
- Not every page citation in the roadmap and catalogues was traced one by one.
- The K-sampling record was not opened, so the claim that HR R.1 Q8, Q10, Q11 and the rest of the trains task are recorded there is not confirmed here.
- The topic E folder was listed but not read, so shape against that standard was not compared.

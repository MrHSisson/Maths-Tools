# K statistical sampling: books notes

Status: built by agents from page images; audited twice by agents (round 2 found no blocker); round 2 fixes not rechecked; not independently approved.

Textbooks only. Pages are PDF pages within each file. Source codes are in [cases.md](cases.md). Each printed defect below was checked on a zoomed or full-size page image.

## Read first

| Code | Page | What would mislead |
|---|---|---|
| R-D1 | HR p2 | Says simple random sampling can only happen if selections are independent. Drawing without replacement is simple random and not independent. C p9 implies the same condition. |
| H-D3 | H14 p12 | The random-number method in Exercise 14.2 Q4 can never pick the last student and can produce 0. |
| C-D5 | C p10 | Exercise 22A Q3(c) sends the reader to part (b) for the mean; it was found in part (a). |
| C-D6 | C p11 | Exercise 22A Q7 method D uses one 20-sided die to choose among 40 staff. |
| S-D3 | PS p2 | "Quota sampling" is given for one country per region, though the question does not say how the country is chosen. |
| R-D2 | HR p7 | A worked standard deviation uses half the true sum of squares (belongs to L). |

- **For letter O:** Cambridge C p15 prints a test conclusion the wrong way round and reverses the p-value rule; see [For letter O](#for-letter-o-hypothesis-testing-cambridge-chapter-22-faults).
- No source uses an AQA large data set. The cycling accidents table is Hodder's own teaching data. The exam-practice sheet asks about the CIA World Factbook data set used by OCR MEI, which is not in the sources.
- The cycling data set is dirty on purpose. Its misspellings, blanks and odd values are material for cleaning, not book errors.

## Printed defects, Hodder Year 1 chapter and appendix

| Code | Page | Printed | Right |
|---|---|---|---|
| H-D1 | H14 p5 | Newspaper extract: society "can be measure by" | "measured by" |
| H-D2 | H14 p9 | "The questions should have been", before a single question | "The question should have been" |
| H-D3 | H14 p12 | Exercise 14.2 Q4: integer part of 2500 × (four-digit random number) picks a student from a list numbered 1 to 2500 | The result runs from 0 to 2499. Use integer part + 1, and discard repeats |
| H-D4 | HD1 p1-2 | The appendix has no sex column | Figure 14.1 (H14 p2) and the list of fields include sex. The Year 2 appendix has it |

## Printed defects, Hodder Year 2 review chapter

| Code | Page | Printed | Right |
|---|---|---|---|
| R-D1 | HR p2 | Simple random sampling "can only happen" with independent selections | Every sample of a given size equally likely; without replacement this holds and selections are dependent |
| R-D2 | HR p7 | S<sub>xx</sub> = 26 for the first dancer, variance 2.888..., standard deviation 1.699 | S<sub>xx</sub> = 52 (Table R.3 on the same page), variance 5.78, standard deviation 2.40 (belongs to L) |
| R-D3 | HR p6 | "competitons" | "competitions" (L) |
| R-D4 | HR p6 | "absolution deviations" | "absolute deviations" (L) |
| R-D5 | HR p7 | "not a particular easy measure" | "particularly" (L) |
| R-D6 | HR p7 | Discussion point: the second dancer's name in the possessive has an accented e and no apostrophe | Apostrophe, no accent (L) |
| R-D7 | HR p11 | Table R.5 lists "Men" as a measure of central tendency | "Mean" (L) |
| R-D8 | HR p8 | Figure R.10: the last stem is printed "88" | 8 (L) |

The other questions in the review chapter belong to L and were not solved, so defects inside their answers would not have been found.

## Worked solutions to the exam practice

| Code | Page | Printed | Note |
|---|---|---|---|
| S-D1 | PS p2 | Q7(i): draw random numbers until 30 countries are in the sample | Should say repeats are ignored |
| S-D2 | PS p2 | Q5: the population is all cups of coffee to go | The survey measures prices: the population is the prices at the outlets it is meant to describe (J) |
| S-D3 | PS p2 | Q8(ii): quota sampling | One per region is stratified sampling if chosen at random; quota only if chosen by judgement (J) |

Also: the mark scheme in PS stops after Q6(ii) (PS p2); there is none for Q6(iii) to Q10, though their worked answers are printed. Whether the gap is in the book or only in this copy is not known. PS p1 begins with the end of another chapter's mark scheme.

Printed answers that are acceptable but weak: Q1 says systematic samples are likely to be representative, which a cycle in the list can defeat; Q6(ii) offers a quota sample where a stratified random one is stronger; Q6(iii) omits the random choice inside each group.

## Printed defects, Cambridge (pages K points to; the chapter is recorded under O)

| Code | Page | Printed | Right |
|---|---|---|---|
| C-D7 | C p3 | Worked example 22.2(b): "the UK populations' attitudes" | "the UK population's" |
| C-D1 | C p5 | Key point 22.3: "respondants" | "respondents" |
| C-D2 | C p6 | Worked example 22.5: the third answer is labelled "a" | "c" |
| C-D3 | C p9 | Exercise 22A Q1: "sources of bias each sample" | "sources of bias in each sample" |
| C-D4 | C p10 | Exercise 22A Q2(c): "conducts test" | "conducts a test" or "tests" |
| C-D5 | C p10 | Exercise 22A Q3(c): compare with "the ones found in part b" | Part (a) |
| C-D6 | C p11 | Exercise 22A Q7 D: a 20-sided die to choose two of 40 staff | A 20-sided die covers only 20 numbers: say how (for example two stages), or use random numbers 1 to 40 |

## For letter O (hypothesis testing): Cambridge chapter 22 faults

**Belongs to O, not to K. Possibly incomplete:** the testing pages were not worked through as questions; Exercises 22B and 22C and the testing questions of mixed practice were not solved. Check the whole chapter again when O is built. PDF pages of the Cambridge file.

### These would teach the wrong thing

| Page | Printed | Right |
|---|---|---|
| C p15 | Worked example 22.9: p-value 0.0141 "> 0.05", so H₀ is not rejected | P(X ≥ 116) for B(200, 0.5) is 0.0141, which is **less than** 0.05: reject H₀; the data do support the theory at 5% |
| C p15 | "Common error" box: both rules reversed (p-value below the level, do not reject; above it, reject) | p-value below the significance level: reject H₀; above it: do not reject (printed correctly on C p13 and p14) |
| C p21 | Worked example 22.12: P(X ≥ 48) = 0.054 | 0.0641 for B(120, 0.33). Still above 5%, so the critical region X ≥ 49 is right |

### Smaller slips

| Page | What |
|---|---|
| C p12 | "youare" for "you are"; "68 out 100" lacks "of" |
| C p12, p15 | The same war-time births question gives 126 boys on C p12 and 116 in Worked example 22.9 |
| C p15 | Worked example 22.9: the sociologist becomes "the scientist"; the side note says "critical value" for significance level |
| C p17 | Worked example 22.10 prints P(X ≥ 35) = 1 − P(X ≥ 44); it should be P(X ≥ 45) = 1 − P(X ≤ 44). The value 0.0397 is right (recomputed). "in sample of" lacks "a" |
| C p19 | Exercise 22B Q11 spells the student's name two ways |
| C p21 | Worked example 22.12 calls X a proportion (it is a number) and writes X ~ (120, 0.33) without B |
| C p24 | Exercise 22C Q5: "the rejection for the test" (region); Q6: "sets ups" |
| C p25 | Checklist, step 1 of the test method: "the meaning any parameters" lacks "of" |

## Faults of the Cambridge copy (not counted as book errors)

The file is marked on every page as a sample that may change. In places a small raised circle appears where another symbol is meant: σ² (C p3, p10), ≠ (C p16, p24) and ≈ (C p21). On C p16 a second renderer shows the same.

## Differences between the books

| Point | One says | The other says |
|---|---|---|
| "Random sampling" | HR p1: every item has a non-zero chance; often kept for equal chances | C p9 calls simple random, systematic, stratified and cluster the random methods |
| Simple random sample | H14 p10 and C p4: every sample of a given size equally likely | HR p2 adds that selections must be independent (R-D1); C p9 implies it; C p4 says drawing without replacement is usual |
| Cluster sampling | H14 p11: take items from one or several sub-groups, each reasonably representative | C p8: make groups for convenience, choose some at random, study them |
| Stratified sampling | H14 p10, HR p2: "proportional" stratified when numbers are in proportion | C p7: stratified means in proportion |
| Quota sampling | H14 p11: quotas in stratified terms, interviewer chooses, not random. HR p2: numbers of each type per interviewer | C p7: opportunity sampling within each group |
| Opportunity sampling | H14 p11: often seen as weakest; useful for case studies and pilots | C p5: may still estimate well |
| Self-selecting sample | H14 p12, HR p2 name it | Cambridge does not |
| Sampling frame, sampling fraction, sampling error | H14 p8 names them | Cambridge does not use the terms |
| Variance divisor | C p3, p25: divide by n − 1 only to estimate a population variance (unbiased) | HR p7, p11 define variance and standard deviation with n − 1, with no such condition and without "unbiased" (letters L and O) |
| Population and sample numbers | H14 p8: Greek letters for parameters, Roman for sample values | C p25: "population parameter" and sample "statistic" |

## Notes on definitions and claims (J; not printed errors)

| Page | Note |
|---|---|
| C p2 | Worked example 22.1(a) calls the sample mean equally likely to be above or below the true mean; part (b) says the single college may be untypical, so this holds only for a well-chosen sample |
| C p3 | "All measures of spread" tend to be underestimated by a sample: overstated as a general rule |
| C p8 | Worked example 22.8 averages five countries' life expectancies for all people in the world; unweighted, small countries count as much as large ones |
| C p9 | The table calls systematic sampling less random than simple random because selections are no longer independent, which implies simple random selections are independent; without replacement they are not |
| C p9 | The table says a simple random sample is unbiased; the method is, but a particular sample can still be unrepresentative (C p4 says so) |
| C p10 | Exercise 22A Q4 says "proportion of adult fish" and then gives proportions by species |
| H14 p14 | Exercise 14.2 Q13 calls the same things production lines and machines |
| HR p12 | The other firm's slow train takes 74 minutes from C to D, which the 17:23 covers in 28; odd but not impossible |
| H14 p5 | The child in the newspaper story does not appear in the data set the editorial says she joins |
| H14 p5 | The editorial's 60% only comes near if "children" means under 20; its 80% within 1500 m is contradicted by the data (37%) |

## Warnings and advice the books give

| Page | Warning or advice |
|---|---|
| H14 p3 | Understand an outlier before keeping or dropping it |
| H14 p3 | A different style of recording causes trouble later |
| H14 p7 | A larger sample generally gives more accurate information |
| H14 p9 | Check the data are relevant, unbiased, not distorted by collecting, collected by the right person, and enough in number |
| H14 p10 | Equal chances for every member do not make a sample simple random |
| H14 p11 | Systematic sampling: beware cycles in the list |
| HR p1 | "Data" is plural |
| C p3 | Divide by n − 1 only when estimating a population variance from a sample |
| C p4 | Even a good method can give an unrepresentative sample |
| C p9 | Doubling the sample does not double its value |

## Vocabulary and notation, with where printed

| Term | Where |
|---|---|
| population, parent population | H14 p6, p8; C p2 |
| sample; census | H14 p6, p8; C p2; HR p1 (sample) |
| sampling frame; sampling fraction; sampling error | H14 p8 |
| parameter | H14 p8; C p3 |
| statistic | C p25 |
| random variable | H14 p8; HR p2 |
| representative; bias | H14 p8-9; C p3; HR p1 (representative) |
| pilot study | H14 p8, p11 |
| random sampling (general) | HR p1 |
| simple random sampling | H14 p10; HR p2; C p4 |
| with and without replacement | C p4 |
| stratified sampling, strata; proportional stratified | H14 p10; HR p2; C p6-7 |
| cluster sampling, clusters | H14 p11; HR p2; C p8 |
| systematic sampling | H14 p11; HR p2; C p6 |
| quota sampling | H14 p11; HR p2; C p7 |
| opportunity sampling | H14 p11; HR p2; C p5 |
| self-selecting (self-selected) sample | H14 p12; HR p2 |
| snowball sampling (named only) | H14 p12 |
| survey design, experimental design | H14 p12 |
| problem solving cycle (four stages) | H14 p5; HR p1 |
| raw data, cleaning, outlier, missing data, error | H14 p3; HR p2-3 |

## Technology and calculator use the books call for

| Where | Use |
|---|---|
| H14 p6-7 | Spreadsheet or statistical software for most of Exercise 14.1; the full data set is also offered online |
| H14 p10, p12 | Random numbers from a calculator, computer or table |
| C p4-5 | Random-number generators and lottery machines |
| HR p2, p10 | Spreadsheet or statistics package for large data sets and Q8-11 |
| C p3; HR p7 | Calculator gives both standard deviations (L and O) |

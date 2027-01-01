# Statistical sampling: the whole topic

**GCSE** = already known. **AS** = first year. **A2** = added in the second year (A level only). **(J)** marks a judgement, not something a source prints.

**Nothing here is A2**, on the statement summary in the [chapter index](../../chapters.json). **Where GCSE ends has not been decided**, so every GCSE tag is a judgement.

## 1. The topic on one screen

| Code | Book |
|---|---|
| H | Hodder Year 1 chapter 14, "Data collection" (§1 and §2) |
| R | Hodder Year 2 review chapter, "Working with data" (repeats Year 1 work) |
| C | Cambridge Year 1 chapter 22, section 1, "Populations and samples" |

Cambridge chapter 22 is recorded under letter O (hypothesis testing), **which is not built yet**. The [sampling record](../K-sampling/roadmap.md) covers what those pages teach, but their questions are not recorded.

| Teach | Level | Books |
|---|---|---|
| Problem solving cycle | GCSE (J) | H §1, R |
| Cleaning data | AS (J) | H §1, R |
| Population, sample, census | GCSE (J) | H §2, C, R |
| Bias and sample size | GCSE (J) | H §2, C, R |
| Sampling frame | AS | H §2 |
| Parameter, statistic | AS (J) | H §2, C (statistic: C only) |
| Sampling fraction, sampling error | AS (J) | H §2 |
| Simple random sampling, random numbers | AS | H §2, C, R |
| Systematic, stratified, cluster, quota, opportunity | AS | H §2, C, R |
| Self-selecting samples | AS | H §2, R |
| Stratified numbers and rounding | AS (J) | H §2 exercises; C (method) |
| Choosing and criticising a method | AS | H §2, C |
| Summaries, claims, conclusions | GCSE (J) | H §1 and §2, R |

The order is Hodder's, with summaries and claims moved to the end (J).

## 2. Already known from GCSE (J)

- The four stages: pose the problem, collect, process and present, interpret.
- Population, sample and census.
- Bias, sample size and whether a question is relevant.
- Averages, percentages and standard diagrams.
- Judging a claim made from data.

## 3. AS and A2 side by side

| Thread | AS introduces | A2 adds |
|---|---|---|
| Populations and samples | Parameter, statistic, sampling frame, sampling error (J) | Nothing |
| Methods | Simple random and opportunity sampling, and the other methods below | Nothing |
| Numbers | Sampling fraction; stratified numbers (J) | Nothing |
| Judgement | Choosing and criticising a method | Nothing |
| Cleaning data | Outliers, errors, missing values, mixed formats (J) | Nothing |

## 4. Specification points

| Point | Level | Record |
|---|---|---|
| K1: tell samples from populations; draw informal inferences; select and criticise methods, "including simple random and opportunity sampling" | AS | [Sampling](../K-sampling/roadmap.md) |
| Cleaning data (part of L4, letter L) | AS (J) | [Sampling, 2.14](../K-sampling/roadmap.md) |

K1 is the only point of letter K. Its wording names two methods. Both books also teach stratified, systematic, cluster and quota samples, and Hodder adds self-selecting (J: all AS).

## 5. The methods

| Method | What happens | Weak point |
|---|---|---|
| Simple random | Every sample of the chosen size is equally likely | Needs a sampling frame; one sample can still be odd |
| Systematic | Fixed step through a list or stream, random start | A repeating pattern can bias it; not simple random |
| Stratified | Every group is sampled, usually at random, in proportion | Needs each member's group |
| Cluster | Only some groups are used | A chosen group may be untypical |
| Quota | Set number of each type; the interviewer picks | Not random |
| Opportunity | Whoever is easily available | May not generalise |
| Self-selecting | People volunteer | Those who care most answer (J) |

Hodder calls the in-proportion kind "proportional" stratified sampling. Cambridge's stratified sampling is always in proportion.

## 6. The rules with numbers

| Rule | Level | Condition |
|---|---|---|
| Sampling fraction = n/N (sample size over number available) | AS (J) | N is everything available to be sampled |
| Number from a group = group size ÷ population size × sample size | AS (J) | In proportion; round, then check the total (J) |
| Systematic: step k ≈ N/n; random start among the first k; every kth to the end | AS | Sample size is n for every start only when N = nk (J) |
| Random item = integer part of (N × r) + 1, with 0 ≤ r < 1 | AS | Ignore repeats |

**Rounding stratified numbers (J).** If the rounded numbers miss the total, change those whose fractional parts are nearest a half; two answers can be equally good. Not every set that makes the total is right. A group that comes to exactly one half can be 0 or 1; 1 keeps it in the sample.

## 7. What depends on what (J)

| To teach | Students need first |
|---|---|
| Bias and criticising a sample | Population and sample |
| Simple random sampling | Population, sampling frame, random numbers |
| Systematic sampling | Simple random sampling, for the contrast |
| Stratified numbers | Sampling fraction, rounding |
| Cluster and quota | Stratified, for the contrast; opportunity for quota |
| Choosing a method | The methods and bias |
| Summaries and claims | Cleaned data; averages, percentages, diagrams |
| Hypothesis testing (O) | Population, sample, random sampling; binomial work |

## 8. Things to watch

### Common mistakes

These are the books' warnings and the traps in their questions (J). No examiner reports are sources, so nothing says how often students make them.

| Mistake | Level |
|---|---|
| Thinking equal chances for each member make a sample simple random | AS |
| Systematic sampling through a list with a cycle | AS |
| Mixing up cluster (some groups) and stratified (every group) | AS |
| Calling it stratified when the interviewer picks (that is quota) | AS |
| Saying "biased" without who is missed and which way the result moves | GCSE (J) |
| Thinking a bigger sample cures a biased method | GCSE (J) |
| Stratified numbers that no longer add to the sample size | AS (J) |
| Dropping or keeping an outlier without understanding it | AS (J) |
| A percentage without saying what it is out of | GCSE (J) |
| Claiming risk from accident counts alone | GCSE (J) |

### Printed errors that matter in a lesson

Page numbers are PDF pages within each file. Check [the books notes](../K-sampling/books-notes.md) before copying an example.

| Code | Where | What is wrong |
|---|---|---|
| R-D1 | R p2 | Says simple random sampling needs independent selections. Without replacement they are not independent. C p9 implies the same slip |
| H-D3 | H p12, Exercise 14.2 Q4 | The calculator method never picks student 2500 and can give 0. Add 1 to the integer part and ignore repeats |
| C-D5 | C p10, Exercise 22A Q3(c) | Points to part (b) for a mean found in part (a) |
| C-D6 | C p11, Exercise 22A Q7 D | One 20-sided die cannot choose from 40 staff |
| S-D1 | Hodder practice solution Q7(i) | Repeats not mentioned; ignore them |
| S-D2 | Hodder practice solution Q5 | Gives cups of coffee as the population; the survey measures prices (J) |
| S-D3 | Hodder practice solution Q8(ii) | Says quota. The question does not say how each country is chosen: at random it is stratified, by choice it is quota (J) |
| H-D4 | H Year 1 data appendix | No sex column, though the chapter lists one; the Year 2 table has it |

Cambridge chapter 22's testing pages (letter O) also have serious errors, on p15. Read the books notes before using them.

## 9. Gaps

| Gap | What there is |
|---|---|
| AQA large data set | No source uses one. Which exam year is needed is not known |
| Where GCSE ends | Not decided |
| Cambridge sampling questions | To be recorded under letter O. No rows or answers yet |
| Exam questions | None. Nothing here says how AQA examines the topic |
| AQA specification and formula booklet | Not sources. Scope rests on the chapter index summaries |
| Data set for the Hodder practice sheet | It uses another board's (OCR MEI) set, which was not supplied. One part needs knowledge of it |
| Printed answers | Hodder prints none for its chapter exercises in these files, so the record's answers are its own |
| Books | The online spreadsheets and Cambridge's extra sheets were not supplied |
| Sign-off | The record was audited twice by agents; its last fixes are not rechecked. This overview is not audited. Neither is independently approved |

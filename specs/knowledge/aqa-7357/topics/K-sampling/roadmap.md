# K statistical sampling: the combined textbook

Status: built by agents from page images; audited twice by agents (round 2 found no blocker); round 2 fixes not rechecked; not independently approved.

This is the readable account of the topic, put together from one Hodder chapter, the sampling part of a Hodder review chapter, one practice sheet with its solutions, and the sampling pages of one Cambridge chapter. Lookup tables, counts, diagrams and printed defects are in [catalogues.md](catalogues.md). The individual questions are in the case files listed in [cases.md](cases.md).

**Citations.** `H14` = Hodder Year 1 chapter 14, `HR` = Hodder Year 2 review chapter "Working with data", `PQ` = Hodder exam practice for chapter 14, `PS` = its solutions, `C` = Cambridge Year 1 chapter 22, `HD1` and `HD2` = the two data set appendices. `H14 p11` is a PDF page of that file. `H14 Ex14.2 Q9(i)` or `PQ Q10` is a row of the case files. Codes such as `H-D3` or `C-D6` are printed defects ([books-notes.md](books-notes.md)). **(J)** marks a judgement, grouping or derivation made here, not something a source prints.

**Cambridge.** Chapter 22 is recorded under letter O (hypothesis testing), which is not built yet. Where this account says what Cambridge teaches about sampling, it comes from pages C p1-11 and p25-28, and the question rows for those pages will be under O. None of them is among K's rows.

## 1. What the topic is

Using part of a population to find out about all of it: what to collect, who to ask, how to choose them, what can go wrong, how to tidy what comes back, and what can fairly be concluded. Most of it is words and judgement. The arithmetic is sampling fractions, stratified numbers, and averages and percentages from data.

| Part | Hodder H14 and HR | Cambridge ch. 22 (rows under O) |
|---|---|---|
| Problem solving cycle | H14 p2-6; HR p1 | not taught |
| Cleaning data | H14 p3; HR p2-3 | not in these pages |
| Population, sample, bias | H14 p7-9; HR p1 | section 1, C p1-4 |
| Sampling methods | H14 p10-12; HR p1-2 | section 1, C p4-9 |
| Random numbers | H14 p10, Ex14.2 Q4 | C p4-5 |
| Variance with divisor n − 1 | HR p7 (defines variance and standard deviation, letter L) | C p3 (unbiased estimate) |

### 1.1 AS and A level

The wording below is the statement summary in the repository's [chapter index](../../chapters.json), chapter K, and the one statement of chapter L about cleaning. It is a summary; the AQA specification itself holds the exact wording and was not one of the sources for this folder.

| Ref | In AS | Added at A level |
|---|---|---|
| K1 | "Distinguish samples from populations and draw informal inferences. Select and critique methods including simple random and opportunity sampling." | nothing listed |
| L4 (the cleaning part is used here) | "Identify possible outliers, critique presentations and clean missing, erroneous or unusual data." | nothing listed |

So, resting on that wording: **nothing in this record is A2.** Everything is either new in AS or met at GCSE. The review chapter is in a Year 2 book, but it repeats Year 1 work for this topic.

Beyond the wording (J):

- The wording names only simple random and opportunity sampling. "Including" leaves room for stratified, systematic, quota and cluster samples, which both books teach, and self-selecting samples, which only Hodder does (H14 p12; HR p2); all are tagged AS here.
- Where GCSE ends for statistics has **not been decided by the owner**, so every GCSE tag is a judgement: **GCSE (J)**.
- Naming, defining and designing sampling methods, and the sampling frame, are tagged **AS**. **AS (J)** marks AS work that is close to GCSE: parameter, statistic, sampling fractions, sampling error, stratified numbers, data cleaning, and a few rows that rest on one particular large data set.
- Which AQA large data set applies depends on the exam year, which the owner has not given. No source here uses an AQA one.

## 2. The ideas, in order

The order is Hodder's, with Cambridge's teaching set beside it (J).

### 2.1 The problem solving cycle: GCSE (J)

- Four stages: problem specification and analysis; information collection; processing and representation; interpretation (H14 p5-6; HR p1). It can go round again if the question is not answered (H14 p6).
- Plan before collecting: what question, what data, how to get them, what will be done with them (H14 p2, p5).
- Data already held can be used (the worked investigation takes police and hospital records, H14 p2). Such records miss what was never reported (J).

### 2.2 Population, sample, census: GCSE (J)

- The **population** (parent population) is every item of interest; a **sample** is the part looked at; a **census** looks at all of them (H14 p6, p8; C p2, p25).
- A population may be finite or infinite (H14 p8).
- The population can be a set of values rather than people: the prices asked for, not the cups of coffee (PQ Q5, S-D2, J).
- Why sample: cost and time; not every member can be found; testing destroys the item (C p1-2). To run a pilot study, to estimate a population value, or to test a hypothesis (H14 p8).

### 2.3 Parameter, statistic, frame, fraction, error: frame AS, the rest AS (J)

| Term | Meaning | Where |
|---|---|---|
| parameter | a number describing the population, such as its mean | H14 p8; C p3 |
| statistic | a number worked out from the sample to estimate it | C p25 |
| sampling frame | a list, map or other record of the items that can be sampled; often there is none and none can be made | H14 p8 |
| sampling fraction | the proportion of the available items that are sampled | H14 p8 |
| sampling error | the difference between the estimate and the true value | H14 p8 |

Greek letters are used for parameters and Roman letters for sample values (H14 p8).

### 2.4 Bias and six questions about a sample: GCSE (J)

- **Bias** is a systematic error (H14 p9). A sample should be **representative**: its values spread much as the population's do (C p3).
- Hodder's six questions (H14 p9-10; HR p1):

| Question | Example of "no" in the book |
|---|---|
| Are the data relevant? | asking who would be best when the vote is wanted (H14 p9) |
| Are they unbiased? | timing a women's hockey team to estimate young women's running time (H14 p9) |
| Does collecting distort them? | leading questions; private matters draw false answers (H14 p9) |
| Is the right person collecting? | a teacher asking pupils about a banned habit (H14 p9) |
| Is the sample large enough? | 30 people split over five candidates (H14 p9) |
| Is the method suitable? | a weekday morning in the high street; a telephone directory (H14 p10) |

- Cambridge's examples of biased samples: a basketball team for the heights of a college's students, a party conference for views on tax, a surgery waiting room for sick days (C p3-4).
- To criticise a sample, say who is left out or over-counted **and** which way that would move the result (C p3-7; J as a rule).
- Even an unbiased method can give an unrepresentative sample by chance (C p4, p25). Different samples can lead to different conclusions (H14 p15).

### 2.5 Sample size: GCSE (J)

- Large enough for the results to mean something, given how precise the answer must be (H14 p9).
- For a **well chosen** sample, larger means more accurate and a smaller sampling error; 1% precision needs far more than 5% (H14 p9). A bigger sample chosen in a biased way stays biased (J).
- Twice the sample is not twice as good (C p9).

### 2.6 Simple random sampling: AS

- Every possible sample of the chosen size is equally likely (H14 p10; C p4). Every member is then equally likely, **but not the other way round** (H14 p10).
- Needs a sampling frame (H14 p10). Choose with a lottery machine, names from a well mixed box, or random numbers from a calculator, computer or table (H14 p10; C p4).
- Usually without replacement (C p4). The selections are then not independent; Hodder's review chapter says they must be, which is wrong (R-D1). Cambridge's comparison table implies the same, calling systematic sampling less random because its selections are no longer independent (C p9).
- From random numbers: number the list, skip numbers that match nobody and numbers already used (C p5).
- From a calculator's number r between 0 and 1, with N items: take the integer part of N × r and **add 1**, ignoring repeats. The book's version leaves the 1 out (H-D3). The chances are exactly equal only when N divides into the count of possible r values (J).
- Not simple random: one from each class (H14 DP6a); streets first, then houses (H14 Ex14.2 Q5(ii)); a fixed step through a list, or equal numbers of each sex (C p4); anything where a person chooses (H14 Ex14.2 Q6(ii)).
- A random choice of people who may not reply does not deliver a simple random sample of replies (C Exercise 22A asks this, p11).

### 2.7 Systematic sampling: AS

- Take items at a fixed step through a list, from a starting point chosen at random (H14 p11; C p4). The list can be replaced by a stream of items arriving in order (H14 Ex14.2 Q13).
- Easy, spreads through the list, suits a spreadsheet (H14 p11; HR p2; C p9).
- A repeating pattern in the list can wreck it: with class lists of 25 in order of merit, some steps and starts pick only top pupils (H14 p11).
- Not a simple random sample: most sets can never be chosen (C p4, p6).
- Cambridge's example of the top name on each page of a directory has no random start (C p6).

### 2.8 Stratified sampling: AS (allocation AS (J))

- Split the population into groups (**strata**) that may differ, and sample every one, usually by simple random sampling inside each (H14 p10; C p7).
- **The books differ.** Hodder calls it proportional stratified sampling when the numbers match the group sizes (H14 p10; HR p2). Cambridge's definition already requires proportion (C p7).
- Number from a group = group size ÷ population size × sample size (method of C p7).
- Gives a sample that matches the population on the chosen factors, and information about each group (H14 p10; C p9). Needs a list with the group of every member (C p9).
- Factors can be crossed: three incomes × three areas × three ages × two sexes make 54 strata (H14 p10). Cambridge asks for a two-factor table (C p11).
- Rounding: see section 3.

### 2.9 Cluster sampling: AS

- The population is already in groups; only **some** groups are used (H14 p11; HR p2; C p8). In stratified sampling every group is used.
- Cambridge: make the groups for convenience, pick some at random, study those (C p8). Hodder: take items from one or several groups, each of which should look like the whole (H14 p11), for example birds caught at a few chosen sites.
- Taking only some members of each chosen group is still cluster sampling: choose sites, then catch some birds at each (H14 p11). Questions of this two-stage shape are H14 Ex14.2 Q5(i) and, in Cambridge, Exercise 22A Q2(c) (C p10), Q7 method A (C p11) and Mixed practice Q2 (C p26); no answers to them are in the files.
- Cheaper and easier; less accurate than stratified, because a chosen group may be untypical (C p8-9).

### 2.10 Quota sampling: AS

- Set numbers of each type are wanted; who is picked is up to the interviewer, so it is **not random** (H14 p11; HR p2).
- Cambridge: opportunity sampling inside each group of a stratified design (C p7).
- Used when a random sample is not practical, for example shoppers who cannot be listed in advance (C p7-8). May not generalise (C p9).

### 2.11 Opportunity sampling: AS

- Take whoever is easily available (H14 p11; C p5).
- Quick and cheap, needs no frame (C p5, p9). Often seen as the weakest; fine for case studies and pilot studies (H14 p11). It may still estimate well when availability has nothing to do with the question (C p5-6).

### 2.12 Self-selecting samples and others: AS

- People volunteer, or choose whether to take part: online and text-in polls, and people who decline or skip questions (H14 p12; HR p2). Cambridge does not name it.
- Snowball sampling is named only (H14 p12).

### 2.13 Choosing and criticising a method: AS

- Hodder says no plan is easily free of bias (H14 p10). The method must fit the circumstances (H14 p9-10).
- The choice turns on whether there is a frame, whether groups differ, cost, and whether testing destroys the item (section 4, J).
- A good design question asks for the method **and** how it would be carried out (H14 p14, Q14-17).

### 2.14 Cleaning data: AS (J), specification L4

- Deal with outliers, errors, missing entries and formats before processing (H14 p3; HR p2).
- An **outlier** is far from the bulk. It may be a mistake or may be telling you something: understand it before keeping or dropping it (H14 p3; HR p3). The worked data keep an age of 88 and reject one of 138, dropping that whole record (H14 p3).
- A **missing** value can be left out of that field alone, or estimated if other information justifies it (H14 p3).
- A different **format** causes trouble later: ages 6.5 and 8.5 are rounded down to whole years (H14 p3).
- Two common outlier tests are printed in the review chapter: more than 2 standard deviations from the mean, or more than 1.5 × IQR beyond the nearer quartile (HR p3). They belong to letter L.
- The cycling table is deliberately untidy. What needs cleaning is listed at H14 Ex14.1 Q3.

### 2.15 Summaries, claims and conclusions: GCSE (J)

- Averages, percentages and diagrams of cleaned data; the detail belongs to letter L. Stem-and-leaf diagrams are shown but the book says they are not in the AQA specification (H14 p4).
- **State the denominator.** Blank entries change it (H14 Ex14.1 Q4(iv), (vi), (vii)(a)).
- Test a claim against the figures and say what they cannot show (H14 p5; H14 Ex14.2 Q12).
- A conclusion about **risk** needs to know how many were exposed; accident records alone cannot give it (HR R.1 Q11, J).
- A sample estimate is likely to differ from the population value (C p2). A sample range is almost certainly too small (C p2-3).

## 3. Every formula with its conditions

Conditions marked (J) are not printed with the formula.

| Formula or rule | Conditions | Where |
|---|---|---|
| sampling fraction = n / N (sample size over number available) | N is the number of items available to be sampled; count the whole period first (J) | H14 p8, in words; used in H14 Ex14.2 Q4(ii), Q8(i), Q10(i), Q13(i) |
| number from a stratum = (stratum size / N) × n = sampling fraction × stratum size | proportional stratified sampling; round to whole numbers, then check the total is n (J) | C p7 (method); H14 p10 (idea of proportion) |
| systematic step k ≈ N / n; start at a random place in the first k, then take every kth to the end of the list | with each of the first k equally likely as the start, every member has chance 1/k (J); the sample is N / k rounded up or down, and is n for every start only when N = nk (J); stopping after a fixed n can leave the end unreachable: N = 90, n = 27, k = 3 never reaches items 82 to 90 (J); beware a cycle of length related to k | examples H14 p11, Ex14.2 Q3; not printed as a formula |
| item number = integer part of (N × r) + 1, with 0 ≤ r < 1 | ignore repeats; exactly equal chances only when N divides the number of possible r values (J) | H14 p12 prints it without "+ 1" (H-D3) |
| random whole numbers: skip any outside 1 to N and any repeat | numbers padded to the same number of digits | C p5 |
| chance that a given member is in a simple random sample = n / N (J) | equal chances alone do not make a sample simple random (H14 p10) | not printed as a formula |
| sampling error = estimate − true value | the true value is usually unknown (J) | H14 p8, in words |
| s² = Σ(x − x̄)² / (n − 1) | Cambridge: only when estimating a population variance from a sample, as an unbiased estimate (C p3, p25). Hodder defines variance and standard deviation this way for sample data, without that condition or the word unbiased (HR p7, p11). Letters L and O | C p3, p25; HR p7, p11 |

**Rounding stratified numbers** (J, from the rows):

| Case | What to do | Row |
|---|---|---|
| All exact | nothing | H14 Ex14.2 Q8(ii) |
| Rounded numbers total too much or too little | change the ones whose fractional parts are nearest a half; say that two choices can be equally good. Not every rounding that reaches the total is right: 8, 18, 24 also makes 50 but is wrong | PQ Q10 (51 for 50) |
| Several exact halves | rounding every half up can miss the total; share the places | H14 Ex14.2 Q10(ii) (82 for 80) |
| A small group comes to one half | 0 or 1; taking 1 keeps the group in the sample; the total is then the question's to settle | H14 Ex14.2 Q9(i) |

## 4. Choosing a method (J)

Everything in this section is judgement, drawn from the books' examples.

**Naming a method from a description**

| The description says | Method | Watch for |
|---|---|---|
| everyone listed, chosen by random numbers or from a hat | simple random | "first random, then every kth" is not this |
| a fixed step through a list or a stream | systematic | the step may follow time or position |
| every group sampled, at random, in proportion | stratified | Hodder allows other numbers (then not "proportional") |
| every group sampled, interviewer picks | quota | looks like stratified |
| only some groups used | cluster | groups chosen at random (Cambridge) |
| whoever is there | opportunity | |
| people put themselves forward | self-selecting | |

"One from every group" is stratified if the one is chosen at random and quota if someone picks; a description that does not say cannot settle it (PQ Q8(ii), S-D3).

**Is it a simple random sample?** Find one set of the right size that can never be chosen (two from one class; all from the bottom of a page; all of one sex). If there is one, it is not. If a person chooses, or people choose themselves, it is not.

**Designing a sample**

1. Say what the population is and what is being measured.
2. Is there a sampling frame? Yes: simple random, systematic or stratified. No: quota, opportunity, or cluster sampling if the groups can be listed. Systematic also works without a list when the items arrive in order, such as chips off a line (H14 Ex14.2 Q13) or passing cars (H14 Ex14.2 Q7, suggested answers, J), although H14 p11 introduces it as choosing from a frame.
3. Do groups differ on the question, with known sizes? Stratify (or set quotas).
4. Is the population spread out in natural groups and expensive to reach? Cluster.
5. Small population or cheap to reach all? Consider a census (H14 Ex14.2 Q16).
6. Does testing destroy the item? Sample, and spread the sample over time (H14 Ex14.2 Q14).
7. Describe the actual steps: the list, the numbering, the random choice, how repeats, refusals and gaps are handled.

**Criticising a sample or survey:** who, where and when, who chose them, who will not answer, how many, and whether the question asked is the one wanted (PQ Q9; H14 DP5b).

**Judging a percentage claim:** find the exact group and the exact denominator, work it out, and say what the data do not cover (H14 DP2; H14 Ex14.2 Q12).

**Cleaning a data set:** check each field for blanks, impossible values, extreme values, mixed units and formats, and spellings; decide, and record each decision (H14 Ex14.1 Q3; HR T3).

## 5. How students go wrong

### 5.1 Warnings the books print

| Error | Where |
|---|---|
| Measuring something easier instead of what is needed | H14 p9 |
| Questions that lead to an answer | H14 p9 |
| A collector people will not answer honestly | H14 p9 |
| Too small a sample | H14 p9 |
| Thinking equal chances for each member make a sample simple random | H14 p10; C p4 |
| Systematic sampling through a list with a cycle | H14 p11 |
| Dropping (or keeping) an outlier without understanding it | H14 p3; HR p3 |
| Dividing by n − 1 when not estimating a population variance | C p3 |
| Expecting a good method always to give a representative sample | C p4, p25 |

No examiner reports are among the sources, so nothing here is evidence of how often students make these errors.

### 5.2 Slips the books themselves make

Random numbers that can never pick the last item (H-D3); independence demanded of a simple random sample (R-D1) and implied for it (C p9); one 20-sided die to choose among 40 people (C-D6); "quota" for a one-per-group sample whose choosing is not described (S-D3); repeats not mentioned when drawing random numbers (S-D1). In the review chapter, outside this topic, a worked standard deviation uses half the true sum of squares (R-D2).

### 5.3 Traps built into the questions (J)

- Equal chances, yet not simple random (H14 DP6a).
- A "cluster" sample that takes from every group (PQ Q8).
- A poll that asks a different question from the one that matters (H14 DP4c).
- Calling or stopping people at a time that misses a group (H14 DP5b; H14 P1).
- A percentage that looks high only with a chosen denominator (H14 Ex14.2 Q12).
- A mean of labels (H14 Ex14.1 Q5).
- Stratified numbers that do not add up after rounding (PQ Q10; H14 Ex14.2 Q10(ii)).
- Counting accidents as if they measured risk (HR R.1 Q11).

## 6. Points the sources leave open

| Point | Detail |
|---|---|
| Large data set | Which AQA set and exam year? None is used here. The practice sheet uses OCR MEI's (PQ p1) |
| Where GCSE ends | Where the national curriculum ends; all GCSE tags are (J), not rechecked against it |
| Methods beyond the two named | Whether the specification expects them by name was not checked against AQA's own document |
| "Random sampling" | HR p1: every item has some chance, often kept for equal chances; C p9 calls four methods random |
| Cluster sampling | One stage or two, and how groups are chosen, differ (2.9) |
| No printed answers | Hodder prints none for Exercises 14.1, 14.2 or the review questions in these files |
| "Which is an error?" | No key; 8 and five sevenths is this folder's choice (H14 Ex14.1 Q2) |
| Missing mark scheme | PS stops after Q6(ii); the worked answers continue |
| Data set needed | PQ Q6(i) asks for knowledge of a data set that is not in the sources |
| Online files | The spreadsheet versions of the cycling table and Cambridge's extra sheets were not available |

## 7. Neighbouring topics (J)

| Topic | Link |
|---|---|
| L data presentation and interpretation | diagrams, averages, spread, outliers; L4 holds cleaning, which is taught here by Hodder |
| M probability, N distributions | what "random" and "equally likely" mean; chances in samples with and without replacement (C p11) |
| O hypothesis testing | a sample used to test a claim about a population; holds Cambridge chapter 22 and its sampling rows |
| 3.21 and calculator use | section 3.21 of the specification asks for real data with technology (noted in the [7357 README](../../README.md), not in the chapter index); Exercise 14.1 expects a spreadsheet |

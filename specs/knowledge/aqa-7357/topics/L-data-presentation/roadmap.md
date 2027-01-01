# L data presentation and interpretation: the combined textbook

Status: built by agents from page images; audited twice by agents against the textbooks; round 2 fixes not rechecked; not independently approved.

One teaching account from Cambridge Year 1 chapter 20 (C), Hodder Year 1 chapter 15 (H), the Hodder Year 2 review chapter "Working with data" (HR) and Hodder's exam practice with its solutions (PQ, PS). Textbooks only: no exam record, and nothing here says how often anything is examined. Counts, styles and full lists are in [catalogues.md](catalogues.md); the rows are in [cases.md](cases.md).

**Citations.** Pages are PDF pages within each file. Row IDs (C WE20.1, H T2, PQ Q10) point into the case files. **(J)** marks a judgement of this record. Printed defects have codes (C-D, H-D, HR-D, PQ-D) listed in [books-notes.md](books-notes.md).

## 1. What the topic is

Describing data after it has been collected: drawing and reading diagrams, measuring centre and spread, looking at two variables together, and dealing with values that look wrong or unusual. Collecting the data is letter K; testing a claim about a population is letter O.

| Part | What it covers | Specification | Mainly taught in |
|---|---|---|---|
| One variable in a diagram | Charts, frequency charts, histograms, cumulative frequency, box plots | L1 | C p2-9; H p3-6, p15-30 |
| Two variables | Scatter diagrams, correlation, regression lines, subgroups, causation | L2 | C p19-24; H p30-36 |
| Centre and spread | Mean, median, mode, quartiles, variance, standard deviation, from data, tables and totals | L3 | C p10-19; H p7-19, p37-40; HR p3-7 |
| Doubtful values | Outliers, errors, missing values, criticising a display | L4 | C p24-29; H p8-9, p40; HR p2-3 |

### 1.1 AS and A level

The statements, as the chapter index records them:

| Ref | Statement | A level page | AS page | A2 addition |
|---|---|---|---|---|
| L1 | Interpret single-variable diagrams. Relate histogram area to frequency and connect histograms with probability distributions. | 21 | 18 | none |
| L2 | Interpret scatter plots, subgroups and regression lines without calculating regression lines. Distinguish correlation from causation. | 22 | 18 | none |
| L3 | Interpret centre and spread. Calculate standard deviation from data or summary statistics. | 22 | 18 | none |
| L4 | Identify possible outliers, critique presentations and clean missing, erroneous or unusual data. | 22 | 18 | none |

**Nothing in this letter is A2 only.** All four statements are examined at AS, and so at A level.

Beyond the wording (J):

- Much of L1 to L3 is GCSE work met again. Where GCSE ends has not been said by the owner, so every "GCSE" below is marked (J).
- Regression lines are not calculated (L2; H p43). The product moment correlation coefficient is named and interpreted, not calculated (H p33; C p20).
- Using a correlation coefficient in a hypothesis test is letter O (C p22 points forward to chapter 22 of Student Book 2).
- Mean absolute deviation is taught by Hodder as a step towards standard deviation (H p37-38; HR p6-7). The statements do not name it.
- Stem-and-leaf diagrams are used by Hodder, which says they are not in the AQA specification (H p10, p11, p15).
- The large data set is part of the specification, but no source uses an AQA one. Hodder's "large data set" tasks use the publisher's own cycling accidents table.

## 2. The ideas, in order

The order follows Hodder, with Cambridge's points set beside it. A tag says where the idea belongs: **GCSE**, **AS** (new at A level and on the AS course) or A2 (not used here).

### 2.1 Types of data: GCSE (J)

Data are categorical (qualitative) or numerical (quantitative); numerical data are discrete or continuous; ranked data are known by position; bivariate data give two values for each item (H p2; HR p2-5; C p19). The type decides the diagram and the summary (H p3, p44).

- A mean makes sense for a height or a shoe size, not for a colour or a passport number (PQ Q2).
- Age is continuous but is recorded in completed years (H p19; C p16). A controlled variable, such as the year, is not random (H p31; H Ex15.5 Q7B).

### 2.2 Displays for categories and discrete data: GCSE (J)

Pictogram, dot plot, bar chart and pie chart for categories, with gaps between bars; the summary is the **modal class**, not the mode (H p3-4; HR p3). A pie chart is only for parts of a whole (H p3; HR p3). A vertical line chart suits discrete data with few values (H p15); grouped discrete data get a bar chart with gaps (H p16).

- Rows: H T1, DP2, Ex15.1 Q3-Q7; HR R.1 Q1; PQ Q7.
- Compound and multiple bar charts emphasise different things: totals, or parts side by side (H p4; H Ex15.1 Q6(ii)).

### 2.3 Averages, range and quartiles of a list: GCSE (J)

- **Mean** Σx/n. **Median** the value of rank (n + 1)/2. **Mode** the most frequent value (H p7, p13-14). A distribution with two non-adjacent peaks of frequency is bimodal (H p13).
- The median is resistant to extreme values; the mean is not (H p7; HR p4; H Ex15.2 Q2).
- **Quartiles of a short list:** the medians of the lower and upper halves, leaving the middle value out of both when n is odd (H p7-8; C p11). Hodder says there is no standard method and that calculators and spreadsheets may differ (H p7; H Ex15.2 Q8).
- **Range** greatest minus least; **IQR** Q3 − Q1 (H p8). One extreme value can set the range (H DP4).

### 2.4 Cumulative frequency and percentiles: GCSE (J)

- Cumulative frequency is the number of values up to a point (C p3). Plot it against the **upper boundary** of each class, with one extra point of zero at the lower end, and join with a smooth curve (C p4; H p26; HR p5).
- Read the median at n/2 and the quartiles at n/4 and 3n/4 (H p26; HR p5; C p4-5). These readings are estimates (C p5; H p26). On a percentage axis read at 25%, 50% and 75% (PQ Q11).
- The k-th percentile is the value that k% of the data lie below (HR p4; C p5). Read at kn/100.
- Neither book teaches linear interpolation within a class. Several "My result" values in the rows use it as a check on a curve reading (C WE20.3, Ex20A Q1(iii); H T8).

### 2.5 Box plots and comparing distributions: GCSE (J)

A box plot shows least value, Q1, median, Q3 and greatest value (C p6; H p9; HR p3). It does not show the mode, the number of values or the shape inside a quarter (H Ex15.4 Q2; C Ex20A Q6d; H Ex15.2 Q9).

**A comparison needs one statement about average and one about spread, each in context** (C p6). Rows: C WE20.5, Ex20A Q6a, Ex20C Q4c, MP13b(ii); H Ex15.2 Q3(iv), Q6(ii), Ex15.4 Q3(ii); HR R.1 Q2(i); PQ Q13(ii), Q16.

### 2.6 Frequency charts and histograms: GCSE (J); probability from a histogram AS (J)

- A **frequency chart** has height = frequency and needs equal classes (H p20; HR p5).
- A **histogram** has **area** = frequency (Cambridge: area proportional to frequency, C p2), a continuous scale, no gaps and frequency density on the vertical axis (C p2-3; H p20-22).
- The **modal class** of grouped data with unequal widths is the class with the highest density, not the highest frequency (H p23-24).
- Part of a bar gives the frequency of part of a class, assuming an even spread (C p3; H Ex15.6 Q6(ii); HR R.1 Q6(ii)(c)).
- **Probability** that one item chosen at random lies in a range = area over that range ÷ total area (C p3; C WE20.1, Ex20A Q2, Q8a, MP9b). This is L1's link with probability distributions.

### 2.7 Shape and skew: GCSE (J)

Hodder: positive skew when the peak is left of the middle, negative when it is right; two distinct peaks are bimodal (H p2; HR p3). The long tail is the safer description (J): positive skew has the long tail to the right.

- Typically, for a single peak with a long right tail, median < mean (C Ex20C Q7c; PQ Q4, with its bars read as continuous classes; the printed answer is wrong, PQ-D1). This is a tendency, not a law (J).

### 2.8 Means and spread from frequency tables and grouped data: means GCSE (J), standard deviation AS

- **Discrete table:** x̄ = Σfx / n with n = Σf (C p13; H p14). The median is found by counting down the frequencies (H p14-15; C WE20.7).
- **Grouped table:** every value is taken to be at the middle of its class (mid-interval value), so the results are **estimates** (C p14-15; H p24-25).
- **Find the true boundaries first.** Lengths to the nearest cm written 10-15 mean [9.5, 15.5) (C p15). Ages 10-12 mean [10, 13) (C p16). Masses to the nearest gram in 57 < m ≤ 59 have boundaries 57.5 and 59.5 (H p25).
- **Weighted mean** Σxw / Σw, for example national figures weighted by population (H p14; H Ex15.3 Q7, Q8; PQ Q18).

### 2.9 Variance and standard deviation: AS

Both books build it from deviations. The deviations from the mean add to zero, so they are squared, averaged and square-rooted (C p10; H p37-38).

| Quantity | Cambridge | Hodder |
|---|---|---|
| Sum of squared deviations | Σ(x − x̄)² | S<sub>xx</sub> = Σ(x − x̄)² = Σx² − nx̄² |
| Divide by n | σ² (variance), σ (standard deviation) | mean squared deviation, root mean squared deviation (rmsd) |
| Divide by n − 1 | only as a forward reference to chapter 22 of Cambridge Year 1 (C p11) | s² (variance), s (standard deviation) |

- Computing forms: σ = √(Σx²/n − (Σx/n)²), "mean of the squares minus square of the mean" (C p11); with frequencies σ² = Σfx²/n − x̄² (C p13); S<sub>xx</sub> = Σfx² − nx̄² (HR p7).
- **The two books give different numbers for "the standard deviation" of the same data.** The owner's decision: divide by n for a population, by n − 1 for a sample (section 6).
- A standard deviation is never negative, and is zero only when all values are equal (H p40 DP13; C MP6b).
- A rough check: in many natural measurements about two-thirds of values lie within one standard deviation of the mean, and almost all within two (C p11).
- Comparing two standard deviations compares consistency only when the measurements are comparable (C Ex20B Q5c, Q6b; PQ Q19).

### 2.10 Working through the totals: AS

To add, remove or merge data, go back to n, Σx and Σx², change those, and recalculate.

- Σx = nx̄; Σx² = n(σ² + x̄²), or (n − 1)s² + nx̄² (J: rearranged from the definitions; used in C Ex20B Q8, Q9, MP10c, MP14, MP16, Ex20E Q8b; H Ex15.6 Q7).
- **Change of units** y = a + bx: the mean becomes a + bx̄ and the standard deviation |b| times as large; adding a constant does not change the spread (J; used in H Ex15.6 Q4 and HR R.1 Q3). Neither book prints this as a rule.
- Proofs the books ask for: the two forms of S<sub>xx</sub> are equal (H DP12a; HR R.1 Q7(ii)); σ is less than the range (C Ex20B Q10, which needs the values not all equal, C-D11); the mean of the squares need not equal the square of the mean (C MP6a).

### 2.11 Outliers: AS

Two tests, both meant to **flag a value for investigation**, not to delete it (C p25-26; H p8, p40; HR p3).

| Test | Rule | Wording |
|---|---|---|
| Quartiles | below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR | "more than" (C p25; HR p3); "at least" (H p8) |
| Standard deviation | further than 2 standard deviations from the mean | "more than" (C p25; H p40; HR p3) |

- Hodder adds that for roughly normal data the second test picks out about the most extreme 5% (H p40).
- Which divisor is used can change the verdict: in C Ex20E Q2 b(i) and b(ii) a value is an outlier with divisor n and not with n − 1.
- Two values in the sources lie exactly on a quartile fence, so the wording decides them (H T2 once corrected; PQ Q20(ii), which names no rule, so the choice of rule matters there too).
- Points can also be unusual by eye on a scatter diagram (H p31-33; C p25). The rows tag this both ways, GCSE (J) (H DP11) and AS (H Ex15.5 Q4, Q5, Q6).

### 2.12 Cleaning data: AS (J)

Cleaning means checking outliers, errors and missing values and putting the data in a usable format (HR p2). Remove a value that is clearly an error (wrong units, impossible); analyse a distinct group separately; otherwise keep an unusual value and report it (C p26). A trace of rain is not a missing value; "not available" is (PQ Q1). The longer cleaning tasks of these books are rows of [letter K](../K-sampling/cases-hodder.md); see [coverage.md](coverage.md).

### 2.13 Scatter diagrams and correlation: GCSE (J); correlation coefficients AS

- Plot the independent (or controlled) variable across and the dependent one up (H p31).
- Correlation is **linear** association (H p31; C p20). Positive, negative, none; strong or weak.
- r runs from −1 to 1; ±1 means all points lie on a line; r near 0 means no linear relationship, not no relationship (C p20).
- **Correlation does not show causation**: chance or a hidden third variable may explain it (C p21; H p31).
- **Look for separate groups and stray points** before describing: two clusters with no correlation inside either, or a few outliers, can look like correlation (C p21; H p32-33; PQ Q6, whose mark scheme contradicts itself, PQ-D12; H Ex15.5 Q7E).
- Pearson's and Spearman's coefficients are named; their meaning depends on sample size (H p33).

### 2.14 Lines of best fit and regression lines: by eye GCSE (J); interpreting an equation AS (J)

- By eye, through the mean point, with points balanced either side (H p33). A calculated line is the least squares regression line, from software (H p33; C p22 calls it a regression line).
- Use a line only when the diagram or r shows a linear trend (C p22, p29).
- **Gradient:** the change in y for one unit of x, in context. **Intercept:** the value of y when x = 0, in context (C Ex20D Q5b, Q6a, MP12e).
- **Interpolation** inside the data is safer than **extrapolation** outside it (C p22; H Ex15.5 Q5(v); PQ Q17). Hodder's chapter uses neither word; its exam-practice solutions use both (PS p1, p3).
- A line of y on x should not be used to find x from y (J). Hodder asks for this twice (H Ex15.5 Q5(iv), H-D14; Q6(iii)).

### 2.15 Choosing, criticising and concluding: GCSE (J) and AS (J)

L4's "critique presentations". Check: does the scale start at zero or show a break (C BYS1; H Ex15.2 Q7E; H-D19); do classes overlap or leave gaps (H p16; H Ex15.4 Q5(i)); is the diagram right for the type of data (H Ex15.1 Q6(iii); HR R.1 Q4(iii)); does it count what the claim is about, households or people (H Ex15.1 Q8C); could the data show the cause claimed (H Ex15.3 Q5(ii); PQ Q13(iii), Q17(v)).

Hodder's "true, false or uncertain" tasks ask which conclusions the data support at all (H Ex15.1 Q8, Ex15.3 Q10, Ex15.4 Q6, Ex15.5 Q7; HR R.1 Q5).

### 2.16 Calculator and technology: AS (J)

- Both publishers expect the calculator's statistics mode for means and standard deviations from lists and frequency tables (C p11, p13, p15, p17; H p39). Write Σfx and Σfx² down as working (C p15).
- Find out whether the calculator gives the n or the n − 1 version, or both (HR p7; H p40).
- Cambridge says technology should normally be used to draw statistical diagrams, though drawing by hand helps understanding (C p7).
- Spreadsheets and statistics packages are used for large data: cleaning, diagrams, summaries, correlation coefficients and regression lines (HR p2; H p4, p12, p33). Check that default graph settings do not mislead (H p4). Software may place quartiles differently (H Ex15.2 Q8).

## 3. Every formula with its conditions

| Formula | Conditions | Where |
|---|---|---|
| frequency density = frequency ÷ class width | class width from the true boundaries | C p2; H p21 |
| frequency in a range = area of the histogram over it | part of a class assumes an even spread (J) | C p3; H p20 |
| P(value in range) = area over range ÷ total area | one item chosen at random; even spread within classes (J) | C p3 |
| mid-value = (lower boundary + upper boundary) ÷ 2 | true boundaries; gives estimates only | C p14; H p25 |
| x̄ = Σx/n; x̄ = Σfx/n | n = Σf | C p13; H p14; HR p11 |
| weighted mean = Σxw/Σw | weights that fit the question (J) | H p14 |
| median at rank (n + 1)/2 | list or discrete table | H p7; HR p4 |
| Q1, Q3: medians of the halves | short lists; middle value left out when n is odd | H p7-8; C p11 |
| median, Q1, Q3 at n/2, n/4, 3n/4 | large or grouped data, read from a curve | H p26; HR p5; C p4-5 |
| IQR = Q3 − Q1 | | H p8; C p11 |
| outlier: beyond Q1 − 1.5 IQR or Q3 + 1.5 IQR | the books word it differently (2.11); the owner treats both as the same | C p25; H p8; HR p3 |
| outlier: \|x − x̄\| > 2 standard deviations | divisor not fixed by the rule | C p25; H p40; HR p3 |
| σ = √(Σ(x − x̄)²/n) = √(Σx²/n − x̄²) | divisor n | C p10-11 |
| σ² = Σfx²/n − x̄² | frequencies; divisor n | C p13 |
| S<sub>xx</sub> = Σ(x − x̄)² = Σx² − nx̄² (with frequencies Σfx² − nx̄²) | | H p38; HR p7, p11 |
| rmsd = √(S<sub>xx</sub>/n); s² = S<sub>xx</sub>/(n − 1), s = √s² | Hodder's naming; s is for sample data | H p38-39; HR p7, p11 |
| Σx² = (n − 1)s² + nx̄² = n(σ² + x̄²) | (J) rearrangement, for changing or combining data | rows in 2.10 |
| y = a + bx gives mean a + bx̄, standard deviation \|b\|s | (J) not printed in these chapters | rows in 2.10 |
| −1 ≤ r ≤ 1 | linear correlation only | C p20 |

Conditions marked (J) are not printed in the source beside the formula.

## 4. Choosing a method (J)

| The question gives | and asks for | Do |
|---|---|---|
| A list | mean, standard deviation | Calculator statistics mode; note which divisor |
| A list | median, quartiles | Order it; halves method |
| Σx, Σx², n (or S<sub>xx</sub>, n) | standard deviation | Put into the totals form; do not try to rebuild the data |
| x̄ and a standard deviation, then a change | new measures | Rebuild Σx and Σx², change them, recalculate (2.10) |
| A discrete table | measures | Calculator with frequencies; median by running totals |
| A grouped table | mean, standard deviation | True boundaries, mid-values, calculator with frequencies; call them estimates |
| A grouped table | median, quartiles | Cumulative frequencies at upper boundaries, curve, read at n/4, n/2, 3n/4 |
| A histogram | mean, standard deviation | Frequency = density × width for each class, then as a grouped table (C Ex20C Q7a) |
| A histogram | a probability or a count | Areas; split a bar in proportion |
| A box plot or quartiles | outliers | 1.5 × IQR |
| A mean and standard deviation | outliers | 2 standard deviations |
| Data with no rule named | outliers | State the rule used: it can change the answer. PQ Q10, Q13(iv) and Q20(ii) name none. The solutions use 2 standard deviations for Q10 (by 1.5 IQR, 6 is not an outlier) and 1.5 IQR for the others (by 2 standard deviations, Q20(ii) has three outliers) |
| Two data sets | compare them | One average and one spread, in context. Median with IQR; mean with standard deviation |
| Skewed data or stray values | a typical value | Median (H p7; H Ex15.3 Q8, Q11) |
| Categories | a summary | Modal class |

Exceptions met in the rows: C MP9 calls a diagram a histogram but its axis is frequency (C-D24); PQ Q12's histogram has no vertical scale, so the scale is worked out from the table first; H Ex15.3 Q9(iv) prefers the mean although the data are very skewed, because mode and median are both 0.

## 5. How students go wrong

### 5.1 Warnings the books print

- A bar chart of unequal classes misleads; use a histogram (C p2; H p20).
- Do not read a histogram's height as a frequency (H p20; HR p5).
- Classes must not overlap or leave gaps (H p16); read boundaries carefully when values were rounded (H p24-25; C p15-16).
- Grouped results are estimates (C p15; H p16).
- The mean of x² is not the square of the mean (C p11).
- Use full calculator accuracy in outlier limits (C p25). Check an answer for sense (C p14-15).
- Use "modal class", not "mode", for categories (H p4). The mode can mislead for small sets (H p13).
- A pie chart is only for parts of a whole (H p3; HR p3). Check software graphs (H p4).
- Correlation does not imply causation (C p21; H p31). Two groups or stray points can imitate correlation (H p32-33).
- Make sure a line of best fit makes sense for the data (H p33); be wary of extrapolation (C p22).

### 5.2 Slips the books themselves make

Worked examples and solutions with wrong values, all recomputed (full list in [books-notes.md](books-notes.md)): C-D6 (90th percentile), C-D19 (upper quartile and outlier), C-D20 (mean and standard deviation), C-D22 (asks to show there are no outliers when there is one), H-D2 (upper quartile of a box plot), H-D7 (three frequency densities and the histogram drawn from them), HR-D1 (sum of squares halved), PQ-D1 (median against mean), PQ-D5 (range). Do not copy them.

Loose wording (J): Cambridge calls the standard deviation "a measure of the average difference" from the mean (C p10). It is the root of the mean **squared** difference; Hodder's mean absolute deviation is the average difference (H p37-38).

### 5.3 Traps built into the questions (J)

| Trap | Rows |
|---|---|
| Axis not starting at zero | C BYS1; H Ex15.2 Q7E |
| Highest frequency taken for the modal class | H E15.3(ii) |
| Midpoints of the written class ends, not the true boundaries | C WE20.9, MP8; H E15.4 |
| Percentages of different wholes compared as counts | H Ex15.1 Q3(ii) |
| Largest rise against largest proportional rise | H Ex15.1 Q5(i), Q5(ii) |
| Households read as people; degrees read as people | H Ex15.1 Q8C; PQ Q7 |
| Mean of group means taken as the overall mean | HR R.1 Q2(vi)(b); C Ex20C Q10 |
| (Σx)² used for Σx², or the variance given as the standard deviation | C WIO20.1, MP14 |
| Clusters or a gap read as correlation | PQ Q6; H Ex15.5 Q7E |
| Estimating outside the data | C Ex20D Q5c, Q6b, Q8b, Ex20E Q7e, MP12f; H Ex15.5 Q5(v), Q7D; PQ Q17(iii) |
| A value exactly on, or close to, an outlier limit | H T2; PQ Q20(ii); C Ex20E Q2 |
| The mode offered when no value repeats | C MP7c |

## 6. Points the sources leave open

| Point | What the sources do | Who decides |
|---|---|---|
| Divisor for standard deviation | Cambridge n; Hodder chapter n − 1 and calls the n version rmsd; Hodder's own exam-practice solutions use n (PQ-D2) | Decided: n for a population, n − 1 for a sample |
| Outlier wording | "more than" (C, HR) against "at least" (H Year 1) 1.5 × IQR | Decided: they mean the same |
| Quartiles of a short list | Both books mostly use medians of the halves; Hodder also uses positions n/4, 3n/4 for large sets and says there is no standard method | Decided: halves for a list, n/4 for grouped data |
| Where GCSE ends for statistics | Neither book says for each idea | Owner |
| Large data set | No source uses an AQA one; the exam year is 2027 | Decided: 2027 |
| Skew | Hodder defines it by the position of the peak; Cambridge hardly uses it | (J) describe the tail |
| What r measures | Cambridge key point: strength of the relationship, in a section about linear correlation; Hodder: linear association | (J) say "linear" |
| Interpolating within a class | Neither book teaches it; both read curves | (J) accept reasonable readings |
| Which rule when none is named | PQ Q10's solution assumes 2 standard deviations; PQ Q13(iv) and Q20(ii) assume 1.5 IQR. For Q10 and Q20(ii) the other rule gives another answer | (J) state the rule |

## 7. Neighbouring topics (J)

- **K sampling:** where the data come from; the longer cleaning tasks of the Hodder chapters are recorded there.
- **M probability and N distributions:** area under a histogram as probability leads to probability density, and "about two-thirds within one standard deviation" to the Normal distribution (C p11; H p40, Ex15.6 Q8).
- **O hypothesis testing:** testing a correlation coefficient (C p22, pointing to chapter 22 of Student Book 2) and using the sample variance (C p11, pointing to chapter 22 of Year 1).

# L data presentation and interpretation: catalogues

Status: built by agents from page images; audited twice by agents against the textbooks; round 2 fixes not rechecked; not independently approved.

Lists and counts behind [roadmap.md](roadmap.md). Textbooks only: nothing here is evidence of how often anything is examined.

**Citations.** Pages are PDF pages within each file. Source codes and row IDs are in [cases.md](cases.md). **(J)** marks a judgement of this record.

## 1. Per-book starting points and sequence

| Book | Opens with | Starts from | Prior knowledge it states | Ends with |
|---|---|---|---|---|
| Cambridge Year 1, chapter 20 | Four aims (p1) | Histograms, introduced against a misleading bar chart (p2) | From GCSE: read pie and bar charts; mean, median, mode; range and interquartile range (p1) | A checklist (p29) and 17 mixed practice questions (p30-33) |
| Hodder Year 1, chapter 15 | A collage of graphics and a page of vocabulary (p1-2) | Types of data and displays for categories (p3) | Categorical data and its displays (p3); sections 1 and 3 have prior-knowledge notes | Learning outcomes (p43) and a key-points table (p44) |
| Hodder Year 2, review chapter | The problem-solving cycle (p1, letter K) | Sampling, then processing and describing data (p2) | The Year 1 chapter (J) | Key points with formulae (p11), then a train-service task (p12-13) |
| Hodder exam practice | Questions at once, no teaching (PQ p1) | - | - | Worked solutions and a mark scheme (PS) |

| Step | Cambridge | Hodder Year 1 |
|---|---|---|
| 1 | Histograms, cumulative frequency, box plots (p2-9) | Categorical data (p3-6) |
| 2 | Standard deviation and variance from lists and totals (p10-13) | Ranked data: median, quartiles, IQR, outliers, box plot (p7-12) |
| 3 | Frequency tables and grouped data (p13-19) | Discrete data: mode, mean, frequency tables (p12-19) |
| 4 | Scatter diagrams, correlation, regression line (p19-24) | Continuous data: frequency chart, histogram, cumulative frequency (p19-30) |
| 5 | Outliers and cleaning (p24-29) | Bivariate data (p30-36) |
| 6 | - | Standard deviation, then outliers by it (p37-43) |

Differences in order that matter (J): Cambridge teaches standard deviation before frequency tables, Hodder last of all. Cambridge introduces the quartile outlier test at the end, Hodder with ranked data.

## 2. Scope

| Row group | Index reference | AS | A level | Basis |
|---|---|---|---|---|
| Prior-knowledge checks and opening prompts | L1, L3 | yes | yes | GCSE recall (J) |
| Histograms and frequency density | L1 | yes | yes | L1 names histogram area and probability |
| Cumulative frequency, quartiles, percentiles, box plots | L1, L3 | yes | yes | Diagrams, centre and spread |
| Reading, choosing, comparing and criticising diagrams | L1, L4 | yes | yes | L4 names critiquing presentations |
| Averages, range and quartiles from listed data or totals | L3 | yes | yes | |
| Standard deviation and variance | L3 | yes | yes | L3 names data and summary statistics |
| Frequency tables and grouped data | L3 | yes | yes | |
| Unknowns, changed or combined data, coding, proof | L3 (J) | yes | yes | Not named in the statements |
| Scatter diagrams, correlation, regression lines | L2 | yes | yes | |
| Outliers and cleaning data | L4 | yes | yes | |
| Types of data, terms and definitions | L1 (J) | yes | yes | Not named in the statements |
| Investigations, sources and conclusions | L1, L2, L4 (J) | yes | yes | |

Every statement of L has an AS page and no A2 addition, so nothing is A2 only ([roadmap 1.1](roadmap.md#11-as-and-a-level)).

| In the sources but not named in the statements (J) | Where |
|---|---|
| Mean absolute deviation | H p37-38; HR p6-7; H T10, T11a; HR ER1a, ER1b |
| Mid-range | HR p4; HR R.1 Q5F |
| Semi-interquartile range | H p8 (half the IQR); HR p4; H Ex15.6 Q9 |
| Stem-and-leaf diagrams (said by Hodder to be outside the specification) | H p15; PQ p7 note |
| Proofs about standard deviation | C Ex20B Q10, MP6; H DP12a; HR R.1 Q7(ii) |
| Spearman's and Pearson's coefficients by name | C p20; H p33 |
| Dependent, independent, random and controlled variables | H p31 |

## 3. Vocabulary and notation

| Term or symbol | Meaning | Where |
|---|---|---|
| categorical (qualitative), numerical, discrete, continuous, ranked, bivariate, multivariate | types of data | H p2; HR p2-5 |
| frequency density, class width, class boundaries, mid-value (mid-interval value) | histogram and grouped data | C p2, p14; H p16, p21 |
| modal class | the class or category with the highest frequency, or density for unequal widths | H p4, p23-24 |
| cumulative frequency | number of values less than or equal to a value | C p3 |
| percentile | value below which a stated percentage lies | C p5; H p8; HR p4 |
| Q1, Q2, Q3, IQR (quartile spread) | quartiles and their range | H p7-8 |
| box-and-whisker plot, box plot | five-value diagram | C p6; H p9 |
| skew, unimodal, bimodal | shape | H p2, p13; HR p3 |
| x̄, Σ | mean; sum | C p10, p13; H p14 |
| σ, σ² | standard deviation and variance with divisor n (Cambridge) | C p10-11 |
| S<sub>xx</sub>, msd, rmsd | sum of squared deviations; its mean; root of that | H p38 |
| s, s² | standard deviation and variance with divisor n − 1 (Hodder) | H p39; HR p7 |
| outlier | a value far from the rest, by a stated test | C p25; H p8, p40 |
| scatter diagram, association, correlation, r | two variables | C p19-20; H p31 |
| line of best fit, regression line | line through a scatter | C p22; H p33 |
| interpolation, extrapolation | estimate inside or outside the data (Cambridge uses "extrapolation"; Hodder's chapters use neither word, its exam-practice solutions use both) | C p22; PS p1, p3 |
| cleaning | dealing with outliers, errors, missing values and formats | C p26; HR p2 |

"Fence", used in the rows for an outlier limit, and "coding" are this record's words; neither book uses them.

## 4. Facts and formulas, with where printed

| ID | Fact | Where printed | Caution |
|---|---|---|---|
| F1 | frequency density = frequency ÷ class width | C p2 (key point 20.1); H p20-22 | Cambridge says frequency is proportional to area, so a scale may be any multiple |
| F2 | In a histogram, area represents frequency | H p20; HR p5 | Height does not |
| F3 | Cumulative frequency is plotted at the upper boundary | C p4; H p26; HR p5 | Add the zero point at the lower end |
| F4 | Median and quartiles from a curve at n/2, n/4, 3n/4 | C p4-5; H p26; HR p5 | Estimates |
| F5 | Median of a list is the value of rank (n + 1)/2 | H p7; HR p4 | Different from F4 on purpose |
| F6 | Quartiles of a list: medians of the halves, middle value left out when n is odd | C p11; H p7-8 | Hodder: no standard method |
| F7 | A box plot shows least, Q1, median, Q3, greatest | C p6; H p9; HR p3 | Hodder's worked figure has a wrong Q3 (H-D2) |
| F8 | x̄ = Σfx/n, n = Σf | C p13 (key point 20.4); H p14 | The summation sign prints as "°" in this copy of Cambridge (C-D12) |
| F9 | Grouped data: take each value at the mid-interval value | C p14; H p24-25 | Find true boundaries first |
| F10 | σ = √(Σ(x − x̄)²/n) | C p10 (key point 20.2) | Cambridge's "average difference" wording is loose |
| F11 | σ = √(Σx²/n − (Σx/n)²); variance is σ² | C p11 (key point 20.3) | Mean of squares, not square of mean |
| F12 | Variance = Σfx²/n − x̄² | C p13 (key point 20.5) | Divisor n |
| F13 | S<sub>xx</sub> = Σ(x − x̄)² = Σx² − nx̄²; with frequencies Σfx² − nx̄² | H p38; HR p7, p11 | |
| F14 | s² = S<sub>xx</sub>/(n − 1) for sample data | H p39; HR p7, p11 | HR's worked value below it is wrong (HR-D1) |
| F15 | Outlier: more than (Year 1 Hodder: at least) 1.5 × IQR beyond the nearer quartile | C p25; H p8; HR p3 | Wording differs |
| F16 | Outlier: more than 2 standard deviations from the mean | C p25; H p40; HR p3 | Verdict can depend on the divisor |
| F17 | For roughly normal data the 2 standard deviation test picks out the most extreme 5% | H p40 | A model, not a rule for all data |
| F18 | About two-thirds of values within 1 standard deviation, nearly all within 2, more than 3 very unusual | C p11 | "In many naturally occurring measurements" |
| F19 | −1 ≤ r ≤ 1; ±1 is a straight line; r = 0 means no linear correlation | C p20 (key point 20.6) | |
| F20 | Correlation does not imply causation | C p21; H p31 | |
| F21 | A line of best fit by eye goes through the mean point | H p33 | |
| F22 | Use a regression line only with a linear trend, and with care outside the data | C p22, p29; H p33 | |

## 5. Question styles in textbook worked examples and exercises

Every one of the 408 rows of the case files is placed in exactly one style. The styles are judgement (J); the counts were made by script, which failed on any row left out, used twice or placed outside its group. A row is a question **or a part of one**, so these are not counts of questions, and they say nothing about exams.

### 5.1 Rows by kind

| Kind of row | C | H | HR | PQ | All |
|---|---:|---:|---:|---:|---:|
| "Before you start" check | 3 | 0 | 0 | 0 | 3 |
| Worked example | 13 | 9 | 3 | 0 | 25 |
| "Work it out" or activity | 1 | 2 | 0 | 0 | 3 |
| Worked illustration in the text | 4 | 13 | 0 | 0 | 17 |
| Technology box | 0 | 1 | 1 | 0 | 2 |
| Discussion point or prompt | 0 | 15 | 2 | 0 | 17 |
| Exercise | 95 | 143 | 0 | 0 | 238 |
| Mixed practice | 41 | 0 | 0 | 0 | 41 |
| Review exercise | 0 | 0 | 31 | 0 | 31 |
| Long task | 0 | 0 | 1 | 0 | 1 |
| Exam-practice question | 0 | 0 | 0 | 30 | 30 |
| **All** | **157** | **183** | **38** | **30** | **408** |

### 5.2 Rows by style

The groups follow the group headings of the case files.

| Group | Style (J) | C | H | HR | PQ | All | Rows |
|---|---|---:|---:|---:|---:|---:|---|
| Prompts | Check the GCSE diagram and average skills before starting | 3 | 0 | 0 | 0 | 3 | C BYS1; C BYS2; C BYS3 |
| Prompts | Open prompt: kinds of data and display | 0 | 1 | 0 | 0 | 1 | H DP1 |
| Histograms | Draw a histogram: find the densities from unequal classes | 2 | 1 | 0 | 0 | 3 | C T1; C Ex20A Q1(i); H E15.2 |
| Histograms | Draw a frequency chart (equal classes) | 0 | 1 | 0 | 0 | 1 | H T6 |
| Histograms | Check that area gives frequency | 0 | 1 | 1 | 0 | 2 | H T7; HR R.1 Q6(i) |
| Histograms | Find a frequency or percentage from areas, including part of a bar | 0 | 1 | 3 | 0 | 4 | H Ex15.6 Q6(ii); HR R.1 Q6(ii)(a); HR R.1 Q6(ii)(b); HR R.1 Q6(ii)(c) |
| Histograms | Probability from a histogram (area as a fraction of the total) | 4 | 0 | 0 | 0 | 4 | C WE20.1; C Ex20A Q2; C Ex20A Q8a; C MP9b |
| Histograms | Recover a missing scale or bar height | 1 | 0 | 0 | 1 | 2 | C Ex20A Q10; PQ Q12 |
| Histograms | Modal class, and whether the drawing was needed | 0 | 2 | 0 | 0 | 2 | H E15.3(ii); H DP9 |
| Histograms | Explain what the density unit means | 0 | 0 | 1 | 0 | 1 | HR R.1 Q6(iv) |
| Histograms | Effect of class width (technology) | 0 | 1 | 0 | 0 | 1 | H Ex15.4 Q8 |
| Cumulative frequency and box plots | Build cumulative frequencies and the curve | 3 | 1 | 0 | 0 | 4 | C WE20.2; C T2; C Ex20A Q1(ii); H T8 |
| Cumulative frequency and box plots | Median, quartiles or IQR read from a curve | 5 | 1 | 0 | 0 | 6 | C WE20.3; C Ex20A Q1(iii); C Ex20A Q4a; C Ex20A Q4c; C MP11a; H Ex15.4 Q4(iii) |
| Cumulative frequency and box plots | Percentile or middle-share limits from a curve | 4 | 0 | 0 | 2 | 6 | C WE20.4a; C WE20.4b; C Ex20A Q4b; C MP11c; PQ Q11(i); PQ Q11(ii) |
| Cumulative frequency and box plots | Number or percentage above or below a value, and the reverse | 5 | 0 | 0 | 0 | 5 | C Ex20A Q5a; C Ex20A Q5b; C MP11b; C MP13a(i); C MP13a(ii) |
| Cumulative frequency and box plots | Curve back to a table, its ends, and a wrongly plotted point | 1 | 3 | 0 | 0 | 4 | C MP11d; H Ex15.4 Q1; H Ex15.4 Q4(iv); H Ex15.4 Q4(v) |
| Cumulative frequency and box plots | Draw a box plot from a cumulative frequency curve | 3 | 1 | 0 | 0 | 4 | C T3; C Ex20A Q1(iv); C MP13b(i); H Ex15.4 Q3(i) |
| Cumulative frequency and box plots | Quartiles of listed or ungrouped data, and the box plot | 0 | 7 | 0 | 0 | 7 | H T2; H T3a; H T3b; H E15.1; H Ex15.2 Q3(ii); H Ex15.2 Q3(iii); H Ex15.3 Q3(i) |
| Cumulative frequency and box plots | Read a box plot: measures, probabilities, what it does not use | 6 | 2 | 0 | 0 | 8 | C Ex20A Q3; C Ex20A Q6b; C Ex20A Q7a; C Ex20A Q7b; C Ex20A Q7c; C Ex20E Q4a; H Ex15.4 Q2; H Ex15.6 Q6(i) |
| Cumulative frequency and box plots | Compare two cumulative frequency curves | 0 | 0 | 0 | 1 | 1 | PQ Q16 |
| Diagrams | Compare two distributions in context (centre and spread) | 4 | 3 | 1 | 1 | 9 | C WE20.5; C Ex20A Q6a; C Ex20C Q4c; C MP13b(ii); H Ex15.2 Q3(iv); H Ex15.2 Q6(ii); H Ex15.4 Q3(ii); HR R.1 Q2(i); PQ Q13(ii) |
| Diagrams | Match diagrams that show one distribution | 4 | 0 | 0 | 1 | 5 | C Ex20A Q8b; C Ex20A Q9; C MP15a; C MP15b; PQ Q14 |
| Diagrams | Read values, totals or changes from a bar, line or pie chart | 1 | 10 | 0 | 1 | 12 | C Ex20C Q4a; H DP2; H Ex15.1 Q3(i); H Ex15.1 Q3(ii); H Ex15.1 Q3(iii); H Ex15.1 Q4(i); H Ex15.1 Q4(ii); H Ex15.1 Q5(i); H Ex15.1 Q5(ii); H Ex15.1 Q6(i); H Ex15.1 Q7(ii); PQ Q7 |
| Diagrams | True, false or uncertain: what a diagram shows | 0 | 7 | 0 | 0 | 7 | H Ex15.2 Q7A; H Ex15.2 Q7B; H Ex15.2 Q7C; H Ex15.2 Q7D; H Ex15.2 Q7E; H Ex15.3 Q10D; H Ex15.4 Q6F |
| Diagrams | Shape: skew and the order of mode, median and mean | 1 | 0 | 2 | 2 | 5 | C Ex20C Q7c; HR R.1 Q4(i); HR R.1 Q6(iii); PQ Q3; PQ Q4 |
| Diagrams | Say what a comparison or a display cannot show | 2 | 1 | 0 | 0 | 3 | C Ex20A Q6c; C Ex20A Q6d; H Ex15.1 Q7(iii) |
| Diagrams | Choose or criticise a type of display | 0 | 6 | 3 | 1 | 10 | H Ex15.1 Q6(ii); H Ex15.1 Q6(iii); H Ex15.3 Q2; H Ex15.3 Q3(ii); H Ex15.4 Q3(iii); H Ex15.4 Q4(vi); HR R.1 Q4(iii); HR R.1 Q4(iv); HR T5; PQ Q15 |
| Diagrams | Show one data set in several displays, or find the wrong one | 0 | 2 | 2 | 0 | 4 | H T1; H Ex15.6 Q5(i); HR R.1 Q1; HR DP2 |
| Diagrams | Criticise class intervals, or act on a histogram shape | 0 | 2 | 0 | 0 | 2 | H Ex15.4 Q5(i); H Ex15.4 Q5(ii) |
| Diagrams | Use software for diagrams | 0 | 2 | 0 | 0 | 2 | H TECH1; H Ex15.2 Q9 |
| Listed data | Mean from a total | 3 | 0 | 0 | 0 | 3 | C Ex20B Q4a; C Ex20B Q5a; C MP4a |
| Listed data | Mean, median or mode from a list or plot of values | 1 | 5 | 3 | 1 | 10 | C MP2b; H Ex15.2 Q4(i); H Ex15.3 Q7(i)(a); H Ex15.3 Q11; H Ex15.4 Q6B; H Ex15.4 Q6C; HR R.1 Q2(ii); HR R.1 Q2(vi)(a); HR R.1 Q5F; PQ Q5 |
| Listed data | Quartiles, IQR or range of listed data | 3 | 3 | 0 | 2 | 8 | C MP2a; C MP7a; C MP7b; H DP3; H Ex15.2 Q4(ii); H Ex15.2 Q6(i); PQ Q13(i); PQ Q20(i) |
| Listed data | Ranks, positions and comparison by a summary | 0 | 2 | 2 | 0 | 4 | H Ex15.2 Q3(i); H Ex15.2 Q5(i); HR R.1 Q2(v); HR R.1 Q2(vii) |
| Listed data | Reverse or bound a mean, or test a claim about a total | 2 | 0 | 1 | 0 | 3 | C MP10a; C MP10b; HR R.1 Q5A |
| Listed data | Say which measure is better, and why | 0 | 2 | 0 | 0 | 2 | H DP4; H DP5 |
| Standard deviation | Build the standard deviation from deviations | 1 | 3 | 3 | 0 | 7 | C T4; H T10; H T11a; H T11b; HR ER1a; HR ER1b; HR ER1c |
| Standard deviation | Standard deviation or variance from a list of values | 5 | 3 | 1 | 0 | 9 | C WE20.6; C Ex20B Q1; C Ex20B Q3b; C Ex20B Q6a; C MP2c; H A15.2; H Ex15.6 Q5(ii); H Ex15.6 Q9; HR DP3 |
| Standard deviation | Standard deviation or variance from summary totals | 6 | 0 | 1 | 1 | 8 | C Ex20B Q2; C Ex20B Q4b; C Ex20B Q5b; C Ex20E Q7a; C MP3; C MP4b; HR R.1 Q7(i); PQ Q9 |
| Standard deviation | Compare consistency, or choose using centre and spread | 2 | 0 | 0 | 1 | 3 | C Ex20B Q5c; C Ex20B Q6b; PQ Q19 |
| Standard deviation | Concept questions: which form or divisor, errors, sign | 1 | 4 | 2 | 0 | 7 | C WIO20.1; H DP12b; H DP13; H Ex15.6 Q1; H Ex15.6 Q2; HR R.1 Q7(iii); HR TECH1 |
| Standard deviation | Values two standard deviations either side of the mean | 0 | 1 | 0 | 0 | 1 | H Ex15.6 Q6(iii) |
| Tables and grouped data | Measures from a discrete frequency table | 5 | 6 | 2 | 0 | 13 | C WE20.7; C Ex20C Q1; C Ex20C Q6a; C Ex20C Q6b; C Ex20C Q6c; H T4; H Ex15.3 Q4(ii); H Ex15.3 Q9(i); H Ex15.3 Q9(ii); H Ex15.3 Q9(iii); H Ex15.3 Q10C; HR R.1 Q4(ii); HR R.1 Q5B |
| Tables and grouped data | Make a frequency table from raw data or a diagram | 0 | 3 | 0 | 0 | 3 | H A15.1; H T5; H Ex15.3 Q4(i) |
| Tables and grouped data | Estimate mean and spread from grouped data or a histogram | 6 | 6 | 0 | 0 | 12 | C WE20.8; C Ex20C Q3; C Ex20C Q4b; C Ex20C Q7a; C MP9a; C MP11e; H E15.3(i); H E15.4(iii); H E15.5(i); H Ex15.4 Q4(i); H Ex15.6 Q3(i); H Ex15.6 Q3(ii) |
| Tables and grouped data | Find true class boundaries before taking midpoints | 3 | 2 | 0 | 0 | 5 | C WE20.9; C Ex20C Q5a; C MP8; H E15.4(i); H E15.4(ii) |
| Tables and grouped data | Why results are estimates, what is assumed, when to group | 2 | 5 | 0 | 0 | 7 | C Ex20C Q5b; C Ex20C Q7b; H DP7; H DP8a; H DP8b; H Ex15.3 Q1; H Ex15.6 Q3(iii) |
| Tables and grouped data | Weighted means | 0 | 2 | 0 | 1 | 3 | H Ex15.3 Q7(i)(b); H Ex15.3 Q8; PQ Q18 |
| Tables and grouped data | Other facts and arguments from a table | 1 | 1 | 2 | 0 | 4 | C Ex20C Q6d; H DP6; HR R.1 Q2(iii); HR R.1 Q5C |
| Unknowns, coding, proof | Find unknown values or frequencies from given measures | 7 | 0 | 0 | 0 | 7 | C Ex20B Q3a; C Ex20B Q7; C Ex20B Q9; C Ex20C Q8a; C Ex20C Q8b; C Ex20C Q8c; C Ex20C Q9 |
| Unknowns, coding, proof | Add, remove or combine data through the totals | 5 | 4 | 0 | 0 | 9 | C Ex20B Q8; C Ex20E Q8b; C MP10c; C MP14; C MP16; H Ex15.6 Q7(i); H Ex15.6 Q7(ii); H Ex15.6 Q7(iii); H Ex15.6 Q7(iv) |
| Unknowns, coding, proof | Change of units (linear coding) | 0 | 1 | 2 | 0 | 3 | H Ex15.6 Q4; HR R.1 Q3(i); HR R.1 Q3(ii) |
| Unknowns, coding, proof | Proofs and counterexamples about mean and spread | 4 | 1 | 1 | 0 | 6 | C Ex20B Q10a; C Ex20B Q10b; C MP6a; C MP6b; H DP12a; HR R.1 Q7(ii) |
| Unknowns, coding, proof | Extreme cases and averages that mislead | 2 | 0 | 0 | 0 | 2 | C Ex20C Q10; C MP17 |
| Scatter and correlation | Describe correlation from a diagram or a context | 3 | 7 | 0 | 2 | 12 | C Ex20D Q1; C Ex20D Q2; C MP12b; H Ex15.5 Q2; H Ex15.5 Q3A; H Ex15.5 Q3B; H Ex15.5 Q3C; H Ex15.5 Q3D; H Ex15.5 Q4(i); H Ex15.5 Q5(ii); PQ Q8(i); PQ Q17(i) |
| Scatter and correlation | Two groups or clusters in one diagram | 0 | 3 | 0 | 1 | 4 | H Ex15.5 Q6(i)(a); H Ex15.5 Q6(ii); H Ex15.5 Q7E; PQ Q6 |
| Scatter and correlation | Interpret or match a value of r | 7 | 0 | 0 | 0 | 7 | C WE20.10; C Ex20D Q3a; C Ex20D Q4a; C Ex20D Q5a; C Ex20D Q7; C Ex20D Q10; C MP1 |
| Scatter and correlation | Correlation against causation | 2 | 1 | 0 | 1 | 4 | C Ex20D Q3b; C Ex20D Q4b; H Ex15.5 Q1; PQ Q17(v) |
| Scatter and correlation | Interpret the gradient or intercept of a line | 3 | 0 | 0 | 0 | 3 | C Ex20D Q5b; C Ex20D Q6a; C MP12e |
| Scatter and correlation | Estimate from a line, a diagram or a given equation | 3 | 3 | 0 | 2 | 8 | C Ex20D Q8a; C Ex20D Q9a; C Ex20E Q7d; H Ex15.5 Q4(iv)(a); H Ex15.5 Q5(iv); H Ex15.5 Q6(iii); PQ Q8(ii); PQ Q17(ii) |
| Scatter and correlation | Extrapolation and how reliable an estimate is | 5 | 3 | 0 | 2 | 10 | C Ex20D Q5c; C Ex20D Q6b; C Ex20D Q8b; C Ex20E Q7e; C MP12f; H Ex15.5 Q4(iv)(b); H Ex15.5 Q5(v); H Ex15.5 Q7D; PQ Q17(iii); PQ Q17(iv) |
| Scatter and correlation | Draw or choose the diagram; data-set and software tasks | 3 | 4 | 0 | 0 | 7 | C Ex20D Q9b; C Ex20D Q9c; C MP12a; H T9; H Ex15.5 Q5(i); H Ex15.5 Q8; H Ex15.5 Q9 |
| Outliers | Test with the 1.5 IQR rule | 5 | 0 | 0 | 2 | 7 | C WE20.11; C Ex20E Q1; C Ex20E Q4b; C Ex20E Q5; C MP5; PQ Q13(iv); PQ Q20(ii) |
| Outliers | Test with the 2 standard deviations rule | 4 | 1 | 1 | 1 | 7 | C WE20.12; C Ex20E Q2; C Ex20E Q8a; C MP11f; H Ex15.6 Q5(iii)(a); HR R.1 Q5E; PQ Q10 |
| Outliers | Pick out unusual points by eye on a diagram | 3 | 5 | 0 | 0 | 8 | C Ex20E Q6a; C Ex20E Q7b; C MP12c; H DP11; H Ex15.5 Q4(ii); H Ex15.5 Q4(iii); H Ex15.5 Q5(iii); H Ex15.5 Q6(i)(b) |
| Outliers | Decide what to do, and what removing a value changes | 4 | 2 | 0 | 1 | 7 | C Ex20E Q3; C Ex20E Q6b; C Ex20E Q7c; C MP12d; H Ex15.6 Q5(iv); H Ex15.6 Q6(v); PQ Q1 |
| Outliers | Prove or construct cases with and without outliers | 4 | 0 | 0 | 0 | 4 | C Ex20E Q9a; C Ex20E Q9b; C Ex20E Q9c; C Ex20E Q9d |
| Outliers | Estimate how many outliers a histogram holds | 0 | 1 | 0 | 0 | 1 | H Ex15.6 Q6(iv) |
| Types and terms | Name the type of variable | 0 | 3 | 0 | 1 | 4 | H Ex15.1 Q2; H DP10; H Ex15.5 Q7B; PQ Q2 |
| Types and terms | Define or name a term or graph | 0 | 4 | 0 | 0 | 4 | H Ex15.1 Q1(i); H Ex15.1 Q1(ii); H Ex15.1 Q7(i); H Ex15.6 Q5(iii)(b) |
| Types and terms | Which measure is spread, central, resistant or unusable | 1 | 2 | 0 | 0 | 3 | C MP7c; H Ex15.2 Q1; H Ex15.2 Q2 |
| Types and terms | True class boundaries for differently recorded data | 1 | 0 | 0 | 0 | 1 | C Ex20C Q2 |
| Types and terms | What one mark on a diagram stands for | 0 | 1 | 0 | 0 | 1 | H Ex15.4 Q6E |
| Conclusions | True, false or uncertain: conclusions from data | 0 | 11 | 1 | 0 | 12 | H Ex15.1 Q8A; H Ex15.1 Q8B; H Ex15.1 Q8C; H Ex15.1 Q8D; H Ex15.1 Q8E; H Ex15.3 Q10A; H Ex15.3 Q10B; H Ex15.4 Q6A; H Ex15.4 Q6D; H Ex15.5 Q7A; H Ex15.5 Q7C; HR R.1 Q5D |
| Conclusions | Choose the average or method that fits a purpose | 0 | 5 | 1 | 0 | 6 | H Ex15.2 Q5(iii); H Ex15.3 Q4(iii); H Ex15.3 Q6(i); H Ex15.3 Q7(ii); H Ex15.3 Q9(iv); HR R.1 Q2(iv) |
| Conclusions | Explain reasons, causes or what the data cannot represent | 1 | 3 | 1 | 1 | 6 | C MP13c; H Ex15.1 Q5(iii); H Ex15.2 Q3(v); H Ex15.2 Q5(ii); HR R.1 Q2(vi)(b); PQ Q13(iii) |
| Conclusions | Judge the evidence, ask for more data, or report | 0 | 4 | 0 | 0 | 4 | H Ex15.2 Q4(iii); H Ex15.3 Q5(ii); H Ex15.4 Q5(iii); H E15.5(ii) |
| Conclusions | Test a model or a set of assumptions | 0 | 3 | 0 | 0 | 3 | H Ex15.3 Q5(i); H Ex15.6 Q8; H Ex15.6 Q10 |
| Conclusions | Design a data collection | 0 | 1 | 0 | 0 | 1 | H Ex15.3 Q6(ii) |
| Conclusions | Open tasks on a large data set with technology | 0 | 6 | 1 | 0 | 7 | H Ex15.1 Q9; H Ex15.1 Q10; H Ex15.2 Q8; H Ex15.2 Q10; H Ex15.3 Q12; H Ex15.4 Q7; HR R.1 Q9 |
| **All** |  | **157** | **183** | **38** | **30** | **408** |  |

### 5.3 Calculator and technology in the rows

Taken by script from the Conditions and "What differs" columns, so a row counts only where its wording says so. "Calculator statistics" is a note by the cases pass on where the statistics mode is the normal route, as well as where a book asks for it.

| Mark | C | H | HR | PQ | All | Rows |
|---|---:|---:|---:|---:|---:|---|
| Calculator named (statistics mode or calculator functions) | 21 | 22 | 8 | 2 | 53 | C WE20.6; C Ex20B Q1; C Ex20B Q3b; C Ex20B Q6a; C MP2c; C WE20.7; C WE20.8; C WE20.9; C Ex20C Q1; C Ex20C Q3; C Ex20C Q4b; C Ex20C Q5a; C Ex20C Q6b; C Ex20C Q6c; C Ex20C Q7a; C MP8; C MP9a; C MP11e; C WE20.12; C Ex20E Q2; C Ex20E Q7c; H Ex15.3 Q11; H T10; H T11a; H T11b; H A15.2; H Ex15.6 Q1; H Ex15.6 Q5(ii); H Ex15.6 Q9; HR ER1a; HR ER1b; HR ER1c; HR DP3; HR TECH1; HR R.1 Q7(i); H T4; H Ex15.3 Q4(ii); H Ex15.3 Q7(i)(b); H Ex15.3 Q8; H Ex15.3 Q10C; H E15.3(i); H E15.4(iii); H Ex15.4 Q4(i); H E15.5(i); H Ex15.6 Q3(i); H Ex15.6 Q3(ii); HR R.1 Q5B; H Ex15.5 Q9; H Ex15.6 Q5(iii)(a); HR R.1 Q5E; H Ex15.2 Q8; PQ Q19; PQ Q10 |
| Software or spreadsheet named | 3 | 14 | 2 | 0 | 19 | C Ex20A Q1(i); C Ex20A Q1(ii); C Ex20D Q6a; H Ex15.4 Q8; H TECH1; H Ex15.2 Q9; H Ex15.3 Q11; H Ex15.6 Q9; HR TECH1; H Ex15.5 Q8; H Ex15.5 Q9; H Ex15.1 Q9; H Ex15.1 Q10; H Ex15.2 Q8; H Ex15.2 Q10; H Ex15.3 Q12; H Ex15.4 Q7; H Ex15.6 Q10; HR R.1 Q9 |
| Uses the cycling data set (named in "Given") | 0 | 7 | 1 | 0 | 8 | H Ex15.2 Q9; H Ex15.3 Q11; H Ex15.6 Q9; H Ex15.5 Q8; H Ex15.1 Q9; H Ex15.2 Q8; H Ex15.4 Q7; HR R.1 Q9 |

## 6. Diagrams and representations

| Kind | What it carries | Where |
|---|---|---|
| Pictogram, dot plot, bar chart, pie chart | categories | H p3-5; HR p8; PQ p2 |
| Compound and multiple bar charts | categories split two ways | H p4-5 |
| Vertical line chart | discrete values | H p15, p17 |
| Dot plot of a distribution | many values on one scale | H p29 |
| Stem-and-leaf, back to back | ranked or discrete data (not in the AQA specification, says Hodder) | H p10-11, p15; HR p8; PQ p7 |
| Frequency chart | grouped data, equal classes | H p20; HR p5; H Ex15.6 Q3 |
| Histogram | grouped data, area = frequency | C p2-3, p9, p19; H p21-24, p30, p42; HR p10; PQ p4 |
| Cumulative frequency curve | running totals; may be in percentages | C p2, p4-6, p8-9, p27, p31-32; H p26-28; PQ p3, p5-6 |
| Box plot | five values; often two on one scale | C p6-9, p25, p27, p30, p32-33; H p9, p11, p42; PQ p4 |
| Scatter diagram | two variables | C p20-25, p27-28, p32; H p30-36; PQ p2-3, p6 |
| Time series | values in time order | PQ p5 |

**What a figure must get right (J)**, each from a defect or a trap in these sources:

- The axis title matches the ticks (C-D8) and the units are believable (C-D18).
- A histogram's vertical axis is frequency density, or it is called something else (C-D24).
- A box plot has no vertical scale (C-D9); its whiskers end at the stated least and greatest (C-D7); the median line matches the text (C-D3).
- A cumulative frequency curve starts at zero (C-D10) and every point matches the table (C-D25; H Ex15.4 Q4 is wrong on purpose).
- Bars are drawn from the computed densities (H-D7).
- A broken or shortened axis is marked (H-D19; PQ Q17 marks its break).
- Letters used to label diagrams do not clash with letters for the choices (C-D17), and labels match the question (C-D28).
- Gridlines are fine enough for the values asked for (C-D14).

## 7. Errors and pitfalls, with sources

| Error | Source of the warning or the trap |
|---|---|
| Reading histogram heights as frequencies | C p2; H p20; HR p5 |
| Modal class taken as the most frequent class when widths differ | H p23-24; H E15.3(ii) |
| "Mode" for categories | H p4 |
| Using written class ends as boundaries | C p15-16; H p24-25; C WE20.9, MP8 |
| Treating grouped results as exact | C p15; H p16 |
| Square of the mean taken for mean of the squares; (Σx)² for Σx² | C p11; C WIO20.1 |
| Variance given as the standard deviation | C WIO20.1, MP14 |
| Rounding before testing for an outlier | C p25 |
| Deleting an outlier without looking at the context | C p26; H p40; HR p3; C MP11f |
| Inferring cause from correlation | C p21; H p31; H Ex15.5 Q1; PQ Q17(v) |
| Reading two clusters or a few points as correlation | C p21; H p32-33; PQ Q6 |
| Extrapolating | C p22; H Ex15.5 Q5; PQ Q17(iii) |
| A pie chart for data that are not parts of a whole | H p3; HR p3; H Ex15.1 Q6(iii) |
| Comparing distributions with no context, or with an average only | C p6 (J: the traps follow from the book's advice) |
| Reading a percentage of one group as a percentage of all | H Ex15.1 Q3(ii), Q8 |

## 8. Printed defects and source conflicts

Each code is described in full in [books-notes.md](books-notes.md).

### 8.1 Do not copy these

A printed value, answer or claim that would teach something wrong.

| Code | What is wrong |
|---|---|
| C-D4, C-D5 | Worked example 20.3: wrong levels in the side note, quartile labels swapped |
| C-D6 | 90th percentile 173 g; about 176 g |
| C-D8 | Income axis 1000 times too big |
| C-D11 | Two claims to prove that fail when all values are equal |
| C-D13 | A variance line without the bar on x |
| C-D19 | Upper quartile 13 and a false outlier |
| C-D20 | Mean, standard deviation and limit all wrong |
| C-D21 | A stated standard deviation that does not fit the plotted points |
| C-D22 | "Show there are no outliers" when there is one |
| C-D24 | Called a histogram with frequency on the axis |
| C-D25 | Cumulative frequency points that disagree with the table |
| C-D26 | Stated mean is that of the cities without the outlier |
| H-D2 | Box plot with upper quartile 108 for 119, and wrong arithmetic |
| H-D4 | A score in the data table appears wrong (J) |
| H-D7 | Three frequency densities wrong and the histogram drawn from them |
| H-D8 | A solution uses a different frequency from the question |
| H-D14 | A regression line used backwards and outside its period |
| H-D16 | "Standard deviation" values worked with divisor n in a chapter that defines n − 1 |
| H-D21 | Cumulative frequency points plotted in the wrong places |
| H-D23 | Two figures of one data set end at 160 kg and about 183 kg |
| HR-D1 | Sum of squares halved; variance and standard deviation wrong |
| PQ-D1 | Wrong diagram and reversed reason for median below mean (the right diagram, B, needs the bars read as continuous classes) |
| PQ-D2 | Divisor n in solutions against the chapter's n − 1 |
| PQ-D3 | 1/9 written where 2.729 needs 1/10 |
| PQ-D5 | Range 48 for 38 |
| PQ-D6 | Mass alone taken to show bears are thinner (J) |
| PQ-D8 | A confident estimate far outside the data |
| PQ-D10 | An outlier verdict that holds under one book's wording only |
| PQ-D12 | Marking guidance that contradicts its own answer on correlation |
| PQ-D13 | An invalid test for the mode being less than the mean |

### 8.2 Other printed slips

| Codes | Kind |
|---|---|
| C-D1, C-D2, C-D15, C-D16, C-D23, C-D29, C-D30, C-D31, C-D32 | Wording and spelling |
| C-D33, C-D34 | Histogram heights giving non-whole counts; one table with its class ends closed on opposite sides |
| C-D12 | Summation sign printed as "°" (may be this copy's font, J) |
| C-D3, C-D7, C-D9, C-D10, C-D14, C-D17, C-D18, C-D27, C-D28, C-D35 | Figures: line style, whisker, axis, start point, coarseness, labels, units, cut-off |
| H-D1, H-D3, H-D5, H-D9, H-D10, H-D13, H-D19 | Figures and captions: labels, bar segments, side note, drop lines, axis marks |
| H-D6, H-D17, H-D18, H-D20, H-D24 | Wording and counting |
| H-D22 | A note that misquotes the classes of its own example |
| H-D11, H-D12, H-D15 | A wrong part reference; a wrong season (J); 99.75% for about 99.7% |
| HR-D2, HR-D3, HR-D4, HR-D5, HR-D8, HR-D9 | Wording, spelling and one table entry |
| HR-D6, HR-D7 | An unbelievable temperature (J); an ambiguous class |
| PQ-D4, PQ-D7, PQ-D9, PQ-D11 | A different curve in the solution; "day to day" for monthly data; a flat causal claim; a mark tag twice |

### 8.3 Differences between the sources

| Point | Cambridge | Hodder | For use (J) |
|---|---|---|---|
| Standard deviation | σ, divisor n | s, divisor n − 1; divisor n is rmsd; exam-practice solutions use n | Name the divisor, or accept both; the owner has not chosen |
| Outlier by quartiles | "more than" | Year 1 "at least"; review chapter "more than" | Owner |
| Quartiles | halves for lists, curve at n/4 | halves for small lists, n/4 positions for large or grouped | Small differences; accept the book's |
| Histogram area | proportional to frequency | equal to frequency | Both are right with a suitable scale |
| r | "strength of the relationship", linear in focus | linear association | Say "linear" |
| Skew | hardly used | defined by where the peak lies | Describe the tail |
| Stem-and-leaf | not used | used, said to be outside the specification | Do not require it |
| "Interpolation", "extrapolation" | "extrapolation" named and warned against | neither word in the chapters; both in the exam-practice solutions, whose mark scheme expects the idea | Use both words |

## 9. Limits

- Built from these textbook pages only. No exam papers, mark schemes of real papers, examiner reports, specification document or formula booklet were read.
- No source uses an AQA large data set, so nothing here covers its fields or its familiarity questions.
- Values read from graphs are estimates; tolerances a marker would allow are judgements.
- The styles in 5.2 and the level tags are judgements. A row is a question or part of one, so counts are not counts of questions.
- The textbooks print almost no answers to exercises; "My result" in the rows is this record's own work and has not been checked by a second reader.
- Cambridge Year 1 chapter 22 (letter O) also practises standard deviation in places (C p11 points forward to it); it has no rows here.
- Hodder's chapter 17 (more on bivariate data) was not a source.

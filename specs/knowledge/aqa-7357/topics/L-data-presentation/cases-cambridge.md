# L data presentation: Cambridge chapter cases

Status: built by agents from page images; audited by agents (round 1, textbooks), corrections applied but not rechecked; not independently approved.

Row rules, source codes, defect codes, level tags and counts: [cases.md](cases.md). Printed defects: [books-notes.md](books-notes.md). Questions are described in our own words.

C = Cambridge Year 1 chapter 20 "Working with data".

## Prior-knowledge checks and opening prompts

Rows: 3.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C BYS1 | C p1 | Bar chart of a share price, 5 before a crash and 4 after, on an axis starting at 3 | Percentage decrease | Read the chart | Axis does not start at 0, so the bars look as 2 to 1 | GCSE (J) | 20% ((5 - 4)/5) |
| C BYS2 | C p1 | 1, 1, 4, 5, 9, 10 | Mean, median and mode | - | Even number of values | GCSE (J) | Mean 5, median 4.5, mode 1 |
| C BYS3 | C p1 | 12, 15, 18, 18, 19, 16, 14, 20, 12 | Range and interquartile range | Quartile method not stated | Must order first | GCSE (J) | Range 8; LQ 13, UQ 18.5, IQR 5.5 |

## Histograms and frequency density

Rows: 7.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C T1 | C p2-3 | Heights in three unequal classes 120-160, 160-180, 180-200 with frequencies 60, 40, 50 | Why a bar chart misleads; draw the histogram (worked in the text) | Text illustration | Frequency density introduced | GCSE (J) | Densities 1.5, 2, 2.5 per cm. Print right |
| C WE20.1 | C p3 | Histogram of distance from school in classes 0-2, 2-5, 5-7, 7-10 km with densities 20, 10, 15, 5 | Probability a student lives 5 to 6 km away | Values spread evenly within a class (not said) | Part of one bar; total area needed | AS (J) | 15/115 = 0.130. Print right |
| C Ex20A Q1(i) | C p7 | Two grouped data sets: puzzle times and plant weights, unequal last class | Draw a histogram | Technology suggested by the tip | Densities to compute | GCSE (J) | a: 1.27, 1.00, 0.47, 0.33, 0.13 per s. b: 1.13, 1.53, 2.80, 1.40, 0.17 per g |
| C Ex20A Q2 | C p7 | Six histograms with classes of width 1 from 0 to 5 | Probability that 1 < x < 2 | - | Six shapes, one method | AS (J) | a(i) 0.3, a(ii) 4/15, b(i) 0.4, b(ii) 0.25, c(i) 2/15, c(ii) 0.25 |
| C Ex20A Q8a | C p9 | Histogram of wages in classes of £10 000 | Probability of earning £20 000 to £25 000 | Even spread in the class | Half a bar over total area | AS (J) | Area 10 out of about 100: about 0.10 |
| C Ex20A Q10 | C p9 | Two classes 0-2 and 2-5 with frequencies a and ab; first bar height h | Height of the second bar in b and h | Widths 2 and 3 | Algebraic frequency density | GCSE (J) | 2bh/3 |
| C MP9b | C p31 | As C MP9a | Probability the value is between 15 and 25 | - | Two whole classes | AS (J) | 20/62 = 0.323 |

## Cumulative frequency, quartiles, percentiles and box plots

Rows: 27.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C WE20.2 | C p4 | Grouped egg weights, frequencies 26, 52, 84, 60, 12 | Cumulative frequencies | - | Running totals | GCSE (J) | 26, 78, 162, 222, 234. Print right |
| C T2 | C p4 | The same cumulative frequencies (as C WE20.2) | Draw the cumulative frequency diagram (worked in the text) | Text illustration | Plot at upper bounds, plus (100, 0) | GCSE (J) | Print right as a description and sketch |
| C WE20.3 | C p5 | The egg cumulative frequency curve, total 234 (as C T2) | Estimate median and interquartile range | Read the curve at n/2, n/4, 3n/4 | Quartiles from a curve | GCSE (J) | Curve reads 150 g, 134 g, 163 g, IQR 29 g; linear interpolation gives 149.3, 132.5, 164.5, IQR 32. Readings right; the side note prints 176.6, 176.5 and 59.5 for 175.5 and 58.5, and the graph swaps the T/4 and 3T/4 labels (C-D4, C-D5) |
| C WE20.4a | C p5-6 | The same curve (as C WE20.3) | 90th percentile of weight | Read at 0.9n | Percentile other than a quartile | GCSE (J) | About 176 g (curve line and interpolation 176.2). Printed 173 g is wrong (C-D6) |
| C WE20.4b | C p6 | The same; the heaviest 10% are extra large | Range of extra large weights | - | Percentile turned into a range | GCSE (J) | About 176 g to 200 g. Printed 173 g to 200 g is wrong (C-D6) |
| C T3 | C p6 | The egg curve (as C WE20.3) | Draw the box-and-whisker plot from it (worked in the text) | Text illustration; no outlier test | Box plot from a cumulative curve | GCSE (J) | Box about 133, 150, 164. The left whisker is drawn to about 92 g, not the least value 100 g (C-D7) |
| C Ex20A Q1(ii) | C p7 | The same two data sets (as C Ex20A Q1(i)) | Draw a cumulative frequency diagram | Technology suggested | Running totals | GCSE (J) | a: 19, 34, 41, 46, 50. b: 17, 40, 82, 103, 108; at upper bounds from (0, 0) |
| C Ex20A Q1(iii) | C p7 | The same | Median and IQR from the diagram | Read at n/2, n/4, 3n/4 | Estimate from own graph | GCSE (J) | By interpolation: a median 21.0, quartiles 9.9 and 37.5, IQR 27.6. b median 35.0, quartiles 21.5 and 44.6, IQR 23.1. Curve readings will differ a little |
| C Ex20A Q1(iv) | C p7 | The same | Draw a box-and-whisker plot | Least and greatest values unknown | Class ends must stand for the extremes (J) | GCSE (J) | a: 0, 9.9, 21, 37.5, 90. b: 0, 21.5, 35, 44.6, 90 (J: ends taken as 0 and 90) |
| C Ex20A Q3 | C p8 | Box plot labelled 4, 9, 12, 18, 28 | Median and IQR | - | Direct reading | GCSE (J) | Median 12, IQR 9 |
| C Ex20A Q4a | C p8 | Cumulative frequency curve of 80 puzzle times, 180 to 220 s | Estimate the median | Read at 40 | - | GCSE (J) | About 197 s |
| C Ex20A Q4b | C p8 | The same; the middle half took between c and d seconds | Write down c and d | Read at 20 and 60 | Quartiles named as limits | GCSE (J) | c about 191, d about 203 |
| C Ex20A Q4c | C p8 | The same | Hence estimate the IQR | - | d - c | GCSE (J) | About 12 s |
| C Ex20A Q5a | C p8 | Cumulative frequency curve of 200 journey times | Percentage taking between 30 and 50 minutes | Read two values | Reverse reading: value to frequency | GCSE (J) | (162 - 54)/200 = about 54% |
| C Ex20A Q5b | C p8 | The same; 80% take more than x minutes | Estimate x | Read at 40 | Percentage above turned into below | GCSE (J) | About 28 |
| C Ex20A Q6b | C p8 | The history box plot (as C Ex20A Q6a) | Probability a student scores more than 50% | LQ is 50 | Quarter read from the box | GCSE (J) | 0.75 |
| C Ex20A Q7a | C p8 | Box plots of waiting times for two telephone banks | IQR for the second bank | - | Direct reading | GCSE (J) | 15 minutes (25 - 10) |
| C Ex20A Q7b | C p8 | The same; calls must be answered within 5 minutes | Which bank, and the probability | - | Read a quarter point | GCSE (J) | The first bank, 0.25 (its LQ is 5; the other bank has least value 5, so about 0) |
| C Ex20A Q7c | C p8 | The same; within 15 minutes | Which bank, and the probability | - | Median point | GCSE (J) | The second bank, 0.5 (median 15; the first has median about 18, so under 0.5) |
| C Ex20E Q4a | C p27 | Box plot of attempts for 30 people | IQR | - | - | GCSE (J) | 5 (12 - 7) |
| C MP11a | C p31 | Cumulative frequency curve of 50 car speeds | Median speed | Read at 25 | - | GCSE (J) | About 65 mph |
| C MP11b | C p31 | The same; cars above 75 mph are stopped | How many are stopped | Read at 75 | - | GCSE (J) | About 12 (50 - 38) |
| C MP11c | C p31 | The same; middle half between a and b | Find a and b | Read at 12.5 and 37.5 | - | GCSE (J) | a about 60, b about 74 |
| C MP11d | C p31 | A frequency table with 2 and 8 filled in | Complete it from the graph | - | Curve back to a table | GCSE (J) | 24, 8, 3, 5 or 24, 8, 4, 4 (with 2 and 8 makes 50): the point at 90 mph is drawn at about 45.3, so read 45 or 46. The graph shows 3 and 11 at 50 and 60, not 2 and 10 (C-D25) |
| C MP13a(i) | C p32 | Cumulative frequency curve of 180 women's weights (marked as an AQA 2012 question) | Number under 125 pounds | Read at 125 | - | GCSE (J) | About 27 |
| C MP13a(ii) | C p32 | The same | Percentage over 200 pounds | Read at 200 | - | GCSE (J) | (180 - 154)/180, about 14% |
| C MP13b(i) | C p32 | The same; men's box plot drawn | Draw the women's box plot | No outliers assumed | Box plot from a curve | GCSE (J) | About 100, 132, 146, 176, 275 pounds |

## Reading, choosing, comparing and criticising diagrams

Rows: 12.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C WE20.5 | C p6 | Box plots of annual income in two countries | Compare the distributions | One comment on average, one on spread, in context | Two box plots | GCSE (J) | Median higher in the UK (about 19 600 against 17 400), IQR about 15 000 against 16 200, range 68 000 against 90 000. Comments right; axis label £000 makes the values 1000 times too big (C-D8) |
| C Ex20A Q6a | C p8 | Box plots of English and history test results | Compare the results | In context | Average and spread | GCSE (J) | History median higher (65 against 58) and marks more spread (IQR 20 against 10, range 55 against 40) |
| C Ex20A Q6c | C p8 | The same | One more piece of information needed to say which test was easier | Open | Judging a comparison | GCSE (J) | For example whether the same students (or groups of equal ability) sat both (J) |
| C Ex20A Q6d | C p8 | The same | One important feature a box plot does not show | Open | Limits of a display | GCSE (J) | The number of students; also the individual marks and the mean |
| C Ex20A Q8b | C p9 | The histogram and four box plots A-D (as C Ex20A Q8a) | Which box plot matches, with reason | - | Match shape to quartiles | GCSE (J) | A: median about 25 and quartiles about 15 and 43; from the histogram 25.1, 14.1, 42.9. The box plot diagram has a vertical axis labelled frequency density (C-D9) |
| C Ex20A Q9 | C p9 | Three cumulative frequency sketches A-C and three histograms 1-3 | Match them | - | Shape only | GCSE (J) | A with 3, B with 2, C with 1. Sketch B starts above zero, which a cumulative frequency from the lowest value cannot (C-D10) |
| C Ex20C Q4a | C p18 | Bar chart of cars per household; frequencies for 0 and 1 given | Complete the table from the chart | Grid lines every 10 only | Reading a bar chart | GCSE (J) | About 63 or 64 for two cars, 15 or 16 for three, 5 for four; the chart cannot be read exactly (C-D14) |
| C Ex20C Q4c | C p18 | A second town with mean 2.17, sigma 1.12 | Two comparisons in context | - | Mean and spread | AS | The second town has more cars per household on average, and they vary more |
| C Ex20C Q7c | C p19 | As C Ex20C Q7a | Why the median is below the mean | Refer to the graph | Skew | GCSE (J) | Long tail to the right pulls the mean up; the median is about 8.1 min |
| C MP13b(ii) | C p32 | Both box plots (as C MP13a(i) and C MP13b(i)) | Three comparisons of the distributions | In context | Centre, spread, shape | GCSE (J) | Men heavier on average (median about 190 against 146), more spread (IQR about 55 against 44, range 191 against 175); women's weights more positively skewed. The men's axis is cut off at the right (C-D27) |
| C MP15a | C p33 | Histograms of four populations of equal size and range; three box plots | Match each box plot to a population | - | Shape to quartiles | GCSE (J) | alpha D, beta B, gamma C |
| C MP15b | C p33 | The same; three cumulative frequency curves | Match each curve to a population | - | Shape to cumulative curve | GCSE (J) | Curves A, B, C match populations B, A, C. The question names them i, ii, iii (C-D28) |

## Averages, range and quartiles from listed data or totals

Rows: 9.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C Ex20B Q4a | C p12 | n = 10, sum 468, sum of squares 27 172 | Mean | - | From totals | GCSE (J) | 46.8 |
| C Ex20B Q5a | C p12 | Ten serve speeds: sum 1245, sum of squares 156 403 | Mean speed | - | From totals | GCSE (J) | 124.5 mph |
| C MP2a | C p30 | 115, 108, 135, 122, 127, 140, 139, 111, 124, a sample | Interquartile range | Quartiles by halves | Odd number of values | GCSE (J) | 24 (113 and 137) |
| C MP2b | C p30 | The same | Mean | - | - | GCSE (J) | 124.6 (1121/9) |
| C MP4a | C p30 | 12 bus waits: sum 49, sum of squares 305.7 | Mean | - | - | GCSE (J) | 4.08 min |
| C MP7a | C p30 | 15 luggage weights (marked as an AQA 2014 question) | Median and IQR | Quartile method not stated | - | GCSE (J) | 4.5 kg; 4.9 - 3.8 = 1.1 kg |
| C MP7b | C p30 | The same | Range | - | - | GCSE (J) | 1.9 kg |
| C MP10a | C p31 | Four equal papers; first three average 72% (sigma 8%) | Least mark on the fourth for a mean of 75% | - | Reverse mean | GCSE (J) | 84% |
| C MP10b | C p31 | The same | Highest possible mean | Marks cannot exceed 100% | Bound | GCSE (J) | 79% |

## Standard deviation and variance from data or summaries

Rows: 15.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C T4 | C p10 | The data 2, 5, 8 | Build the standard deviation from deviations (worked in the text) | Text illustration, divisor n | Introduces sigma | AS | Root 6 = 2.45. Print right |
| C WE20.6 | C p11 | 1, 12, 9, 9, 15, 7, 5 | Range, IQR and standard deviation | Quartiles by halves, middle value left out; divisor n; Calculator statistics | All three spreads | AS | Range 14, IQR 7 (5 and 12), sigma 4.23. Print right (17.92 under the root comes from unrounded values; 86.57 - 8.29^2 shows 17.85) |
| C WIO20.1 | C p12 | 2, 4, 5, 9 with three worked answers | Which is correct; name the errors | - | Error spotting; divisor n against n - 1 | AS | Solution 1 right (2.55). Solution 2 uses (sum x)^2 for sum x^2 and stops at the variance. Solution 3 gives 2.94, the n - 1 value |
| C Ex20B Q1 | C p12 | Six small data sets, some with negatives and decimals | Standard deviation and IQR, by formula then calculator | Divisor n; quartiles by halves (J); Calculator statistics | Six sets | AS | a(i) 7.23, 12.6; a(ii) 6.57, 13.5; b(i) 11.1, 3; b(ii) 35.3, 72; c(i) 1.50, 3; c(ii) 2.75, 6 (sigma, then IQR) |
| C Ex20B Q2 | C p12 | Summaries: sum of squared deviations, or sum x and sum x^2, or mean and mean of squares | Standard deviation | Divisor n | Three forms of summary | AS | a(i) 2.07, a(ii) 0.943, b(i) 2.20, b(ii) 32.8, c(i) 8.78, c(ii) 21.4 |
| C Ex20B Q3b | C p12 | As C Ex20B Q3a | Standard deviation | Divisor n; Calculator statistics | - | AS | 2.92 |
| C Ex20B Q4b | C p12 | As C Ex20B Q4a | Variance | Divisor n | - | AS | 526.96 |
| C Ex20B Q5b | C p12 | As C Ex20B Q5a | Standard deviation | Divisor n | - | AS | 11.8 mph |
| C Ex20B Q5c | C p12 | Another player has variance 89.6 | Who is more consistent | - | Variance against variance | AS | The other player (89.6 against 140.05) |
| C Ex20B Q6a | C p13 | Physics scores 81, 36, 73, 78, 74, 75 | Standard deviation | Divisor n; Calculator statistics | One low value | AS | 15.2 |
| C Ex20B Q6b | C p13 | Chemistry sigma 5.91 for the same students | Two reasons not to judge consistency by comparing the two | Open | Critique of a comparison | AS | For example the tests may have different maximum marks, difficulty or means; one very low physics mark (36) inflates the spread (J) |
| C Ex20E Q7a | C p28 | Seven run times: sum 440, sum of squares 28 040 | Mean and standard deviation | Divisor n | - | AS | 62.9 min, 7.40 min |
| C MP2c | C p30 | As C MP2a | Variance | Says a sample but not which divisor; Calculator statistics | Divisor matters | AS | 124.2 with divisor n (139.8 with n - 1) |
| C MP3 | C p30 | Sum of squared deviations 12, n = 3 | Standard deviation | - | - | AS | 2 |
| C MP4b | C p30 | As C MP4a | Variance | Random sample of days; divisor not said | - | AS | 8.80 with divisor n (9.60 with n - 1) |

## Averages and spread from frequency tables and grouped data

Rows: 17.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C WE20.7 | C p14 | Passengers per car: 0 (32), 1 (16), 2 (2), 3 or more (0) | Median, mean and standard deviation | Divisor n; Calculator statistics | Discrete frequency table | AS | Median 0, mean 0.4, sigma 0.566. Print right |
| C WE20.8 | C p15 | Grouped egg weights, classes [100, 120) and so on | Mean and standard deviation; why only estimates | Midpoints; Calculator statistics | Grouped data | AS | Mean 148.3 g, sigma 21.2 g. Print right (the formula line drops the bar on x, C-D13) |
| C WE20.9 | C p16 | Ages 10-12 (27), 13-15 (44), 16-19 (29) | Estimate the mean | Completed years: boundaries 10, 13, 16, 20; calculator statistics | Boundaries before midpoints | GCSE (J) | Midpoints 11.5, 14.5, 18; mean 14.7. Print right |
| C Ex20C Q1 | C p16 | Four discrete frequency tables, one with a negative value, one with decimals | Mean, standard deviation and median, by formula then calculator | Divisor n; Calculator statistics | Four tables | AS | a(i) 1.00, 0.894, 1; a(ii) 0, 1.06, 0; b(i) 12.07, 1.90, 12; b(ii) 0.263, 0.137, 0.2 (mean, sigma, median) |
| C Ex20C Q3 | C p17 | Six grouped tables: puzzle times, plant weights, fossil lengths, bulb powers, children's ages, tips | Estimate mean and standard deviation | Calculator functions required; boundaries must be worked out for four of them | Different rounding rules | AS | a(i) 26.1, 20.4; a(ii) 253, 151; b(i) 6.38, 5.23 with first class 0-4.5 (6.26, 5.33 if -0.5 to 4.5); b(ii) 101.8, 5.78; c(i) 6.58, 5.11; c(ii) 15.3, 9.85 |
| C Ex20C Q4b | C p18 | The completed table (as C Ex20C Q4a) | Mean and standard deviation | Divisor n; Calculator statistics | Uses own readings | AS | Mean about 1.68 or 1.69, sigma about 0.88 |
| C Ex20C Q5a | C p18 | Food eaten by 50 dogs, to the nearest kg: 1-2, 3-4, 5-6, 7-8 | Estimate mean and standard deviation | Boundaries 0.5, 2.5, 4.5, 6.5, 8.5; Calculator statistics | Rounded grouped data | AS | Mean 3.82 kg, sigma 1.67 kg |
| C Ex20C Q5b | C p18 | The same | Two ways to make the estimates more accurate | Open | Critique of grouping | GCSE (J) | Use the raw values or narrower classes; record to a finer unit |
| C Ex20C Q6a | C p18 | Broken eggs per box, 0 to 6, for 50 boxes | Median | - | Median between two classes | GCSE (J) | 1.5 |
| C Ex20C Q6b | C p18 | The same | Mean | Calculator statistics | - | GCSE (J) | 1.84 |
| C Ex20C Q6c | C p18 | The same | Variance | Divisor n; Calculator statistics | - | AS | 3.01 |
| C Ex20C Q6d | C p18 | New process: mean 1.92, variance 2.84 | One reason each for better, worse, no different | - | Argue three ways | AS | Better: less variable. Worse: higher mean. No difference: both gaps are small for samples of 50 |
| C Ex20C Q7a | C p19 | Histogram of help-desk waiting times, classes of 5 minutes | Mean and standard deviation from the graph | Densities read 5.6, 4.5, 3, 1.75, 1, 1; midpoints; Calculator statistics | Grouped data given only as a histogram | AS | Mean about 9.8 min, sigma about 7.4 min. The drawn heights give 28, 22.5, 15, 8.75, 5, 5 calls, total 84.25: not whole numbers (C-D33) |
| C Ex20C Q7b | C p19 | The same | Assumptions made | - | Modelling assumption | GCSE (J) | Every call in a class waits the midpoint time (values spread evenly) |
| C MP8 | C p30-31 | Ages 0-5, 6-8, 9-12, 13-18 with frequencies 2, 4, 12, 2 | Choose the mean age | Completed years (boundaries 0, 6, 9, 13, 19), not said; calculator statistics | Multiple choice with a trap for wrong midpoints | GCSE (J) | D, 10 (9.5 comes from midpoints 2.5, 7, 10.5, 15.5). "parti" for party (C-D23) |
| C MP9a | C p31 | Bar diagram headed histogram with frequency on the axis, classes of 5 | Mean and standard deviation | Midpoints; Calculator statistics | Frequencies 20, 15, 7, 16, 4 | AS | Mean 10.0, sigma 6.71. The axis shows frequency, not frequency density (C-D24) |
| C MP11e | C p31 | The completed table (as C MP11d) | Estimate mean and standard deviation | Midpoints 45 to 95; Calculator statistics | - | AS | Mean 68.4 mph, sigma 12.3 mph with 45 at 90 mph; 68.2 and 11.9 with 46 (68.0 and 12.7, or 67.8 and 12.3, if the graph values 3, 8, 23 are used) |

## Unknowns, changed or combined data, coding and proof

Rows: 18.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C Ex20B Q3a | C p12 | Ordered set 5, 5, 7, 8, 9, x, 13 with IQR 7 | Find x | Quartiles by halves | Reverse from a quartile | GCSE (J) | UQ = x, LQ = 5, so x = 12 |
| C Ex20B Q7 | C p13 | 2, 5, 8, x, y with mean 5 and variance 6 | Find xy | - | Two unknowns | AS | x + y = 10 and (x - 5)^2 + (y - 5)^2 = 12, so xy = 19 |
| C Ex20B Q8 | C p13 | 15 values, mean 600, sigma 12; one more makes the mean 600.25 | New standard deviation | Divisor n | Add a value through the totals | AS | New value 604; sigma 11.7 (11.66) |
| C Ex20B Q9 | C p13 | 9 IQs, mean 121, variance 226; a tenth makes the variance 239.4 | Possible IQs of the new student | - | Quadratic from the variance | AS | 101 or 141 |
| C Ex20B Q10a | C p13 | The definition of the range | Explain why x - mean is less than the range | Claim holds for the size of the deviation when values are not all equal | Proof | AS | Mean and x both lie between least and greatest, so the size of x - mean is at most the range. As printed it is false when all values are equal (C-D11) |
| C Ex20B Q10b | C p13 | The sigma formula | Prove sigma is strictly less than the range | - | Proof using part a | AS | Each squared deviation is below range^2, so their mean is, so sigma < range when the values differ. With all values equal both are 0, so "strictly" fails (C-D11) |
| C Ex20C Q8a | C p19 | x takes 1 (8 times) and p (twice), sigma 0.8k | Why two values of p for each k | k positive | Symmetry | AS | sigma = 0.4 times the distance of p from 1, so p can be above or below 1 |
| C Ex20C Q8b | C p19 | The same | p in terms of k | - | - | AS | p = 1 + 2k or 1 - 2k |
| C Ex20C Q8c | C p19 | The mean is 2.2 | Find k | - | Extra condition | AS | p = 7, so k = 3 |
| C Ex20C Q9 | C p19 | 20 (12 times), 40 (q), p (8); mean 32, variance 136 | Possible p and q | - | Simultaneous equations | AS | (p, q) = (45, 5) or (10, 40) |
| C Ex20C Q10 | C p19 | One player has the higher average on each of two levels | Show the other can still have the higher overall average | Show that | Counter-intuitive weighting | GCSE (J) | Example: A scores 100 once on level 1 and 20 nine times on level 2 (overall 28); B scores 90 nine times on level 1 and 10 once on level 2 (overall 82). A is ahead on each level, B overall |
| C Ex20E Q8b | C p28 | As C Ex20E Q8a | Mean and sigma without the 50 | Divisor n | Remove a value through the totals | AS | Mean 11.6, sigma 2.58 |
| C MP6a | C p30 | The mean of squares and the square of the mean | Counterexample with two values to show they need not be equal | - | Disproof | AS | 0 and 2: 2 against 1 |
| C MP6b | C p30 | Mean of squares equals square of mean | Find sigma; give a two-item example | - | Consequence of sigma = 0 | AS | sigma = 0, for example 3 and 3 |
| C MP10c | C p31 | With that highest mean (as C MP10b) | New standard deviation | 8% taken as the divisor-n value (J) | Add a value through the totals | AS | 14.0% (13.96) |
| C MP14 | C p33 | 15 marks, mean 50, sigma 10; a new mark of 90 | New standard deviation, multiple choice | Divisor n | Add a value | AS | C, 13.7 (187.5 is the variance) |
| C MP16 | C p33 | 10 values, mean 115, variance 154; an eleventh makes the mean 114 | New variance | Divisor n | Add a value through the totals | AS | 150 (new value 104) |
| C MP17 | C p33 | 20 values with sum 1542 | Smallest possible sum of squares | Values need not be whole | Minimum when all equal | AS | 118 888.2 (all equal 77.1; 118 890 if the values had to be whole) |

## Scatter diagrams, correlation and regression lines

Rows: 26.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C WE20.10 | C p21 | Four scatter diagrams | Which has r = -0.94, with reason | - | Strong but not perfect | AS | C. Print right; r of the plotted points: A 0.94, B -0.11, C -0.94, D -1.00 |
| C Ex20D Q1 | C p22 | Seven pairs of variables | Describe the correlation expected | Open, judgement | Context only | GCSE (J) | a positive; b little or none; c positive; d perfect positive; e negative; f positive; g none or weak (J) |
| C Ex20D Q2 | C p22-23 | Eight scatter diagrams a-h | Describe the correlation | - | Includes a curve pattern and two groups | GCSE (J) | a strong positive (one point off the line); b very strong negative; c strong positive; d strong negative; e none; f no linear correlation but a clear oval pattern; g very strong negative (on a line); h positive, two separate groups |
| C Ex20D Q3a | C p23 | r = 0.984 between processor speed and life | Interpret r | In context | - | AS | Very strong positive linear correlation: faster processors in the sample tend to last longer |
| C Ex20D Q3b | C p23 | The same | Does speed affect life? | Explain | Causation | GCSE (J) | No: correlation does not show cause; a third factor such as newer design could drive both |
| C Ex20D Q4a | C p23 | r = 0.92 between car age and braking distance, 20 cars | Interpret r | In context | - | AS | Strong positive linear correlation |
| C Ex20D Q4b | C p23 | A claim that older cars tend to stop in longer distances | Agree, with reason | - | "Tend to" is a claim of association | AS | Agree as a tendency in this sample; it does not show that age is the cause (J) |
| C Ex20D Q5a | C p23 | r = 0.88 for babies' weight and age 0-18 months | What it suggests | - | - | AS | Strong positive linear relationship: older babies tend to weigh more |
| C Ex20D Q5b | C p23 | Y = 0.5X + 3.2 | Meaning of 0.5 and of 3.2 | In context | Gradient and intercept | AS (J) | About 0.5 kg gained per month; about 3.2 kg predicted at birth |
| C Ex20D Q5c | C p23 | The same line | Why not use it for a 14-year-old | - | Extrapolation | GCSE (J) | 168 months is far outside 0-18 months (it would give 87 kg) |
| C Ex20D Q6a | C p23 | t = 24.8 - 0.609x, r = -0.24, x years since starting primary school | Meaning of 24.8 and 0.609 | In context; spreadsheet output | Negative gradient | AS (J) | Predicted 100 m time of 24.8 s at x = 0; time falls by about 0.61 s per year |
| C Ex20D Q6b | C p23 | The same | Two reasons not to predict a 60-year-old's time | - | Extrapolation and weak fit | AS | x is far outside the data (it gives a negative time), and r = -0.24 is weak |
| C Ex20D Q7 | C p24 | Four scatter diagrams A-D and four values of r also lettered A-D | Match | - | Letters clash between the two lists (C-D17) | AS | Diagram A to 0.98, B to -0.93, C to 0.58, D to -0.34 (r of the plotted points 0.98, -0.94, 0.57, -0.35) |
| C Ex20D Q8a | C p24 | Tree height against age with a line of best fit, r = 0.96 | Height at 3 and at 7 years | Read the line | One inside, one outside the data | GCSE (J) | About 1.5 and 3.1 in the axis units. The axis says cm, not believable for trees (C-D18) |
| C Ex20D Q8b | C p24 | The same | Comment on validity | - | Extrapolation | GCSE (J) | The value at 3 is reliable (inside the data, strong correlation); at 7 is extrapolation |
| C Ex20D Q9a | C p24 | Lowest frequency against power for 6 speakers, points joined in a path | Estimate at 3.5 kW and at 2 kW where possible | Use the drawn lines | One estimate impossible | GCSE (J) | 3.5 kW: about 4.9 Hz (one segment). 2 kW: not possible, three segments give about 1.4, 4.2 and 6.1 |
| C Ex20D Q9b | C p24 | The same | Why joining the points is wrong here | - | Critique of a display | GCSE (J) | The speakers are separate items with no order; values between them mean nothing |
| C Ex20D Q9c | C p24 | The same | A case where joining points is right | Open | Connected scatter plot | GCSE (J) | Two quantities followed over time for one item, joined in time order (J) |
| C Ex20D Q10 | C p24 | Four statements about r and the line of best fit | Which are true | - | True or false | AS | Only c. a: r = 0 rules out only a linear relationship; b: Y = kX gives -1 if k < 0; d: r does not set the gradient |
| C Ex20E Q7d | C p28 | Regression line d = 0.314t - 0.957 for the six sunny days | Estimate the speed after the warm-up | - | Gradient as speed | AS (J) | 0.314 km per minute, about 18.8 km/h (the line matches a fit to the six points) |
| C Ex20E Q7e | C p28 | The same | Use the line for a 40 km race? | Justify | Extrapolation | GCSE (J) | No: longest run in the data is 23 km (the line would give about 130 min) |
| C MP1 | C p30 | Age and value of 50 cars of one model | Choose a plausible r | Four options | Sign and size | AS | B, -0.89 (D is impossible) |
| C MP12a | C p32 | Scatter of city population against area, mean population 604 thousand | Advantage over two histograms | - | Bivariate against single-variable display | GCSE (J) | It shows how the two are related, city by city |
| C MP12b | C p32 | The same | Describe the correlation | - | - | GCSE (J) | Strong positive |
| C MP12e | C p32 | P = 3.05A - 3.26 for the remaining cities | Interpret 3.05 | In context | Gradient | AS (J) | About 3050 more people per extra square kilometre |
| C MP12f | C p32 | The capital has area 1600 km^2 | Why the line should not be used | - | Extrapolation | GCSE (J) | 1600 is far outside areas of about 100 to 325 km^2 |

## Outliers and cleaning data

Rows: 20.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C WE20.11 | C p25 | Box plot of names recalled in one minute | Any outliers, by the 1.5 IQR rule | - | Quartiles read from the plot | AS | Plot shows LQ 7, UQ about 18, IQR 11, fences -9.5 and 34.5; greatest about 24: no outliers. Printed UQ 13 and "24 is an outlier" are wrong (C-D19) |
| C WE20.12 | C p25 | Wages in £000: 10, 16, 20, 145, 18, 14, 4, 1 | Is 145 an outlier, by the 2 sigma rule | Divisor n; Calculator statistics | Rule from mean and sigma | AS | Mean 28.5, sigma 44.5, limit 117.4: yes. Printed mean 17, sigma 21.6 and limit 60.3 are wrong (C-D20) |
| C Ex20E Q1 | C p27 | Four box plots | Any outliers, 1.5 IQR rule | - | Four readings | AS | a(i) none (fences -4, 12); a(ii) none (-4, 20); b(i) 14 is one (2, 10); b(ii) 1 and 20 are (2, 18) |
| C Ex20E Q2 | C p27 | Four small data sets | Any outliers, more than 2 sigma from the mean | Divisor n; Calculator statistics | Near-boundary cases | AS | a(i) none; a(ii) none (125 is 31 from 94, limit 31.9); b(i) -3; b(ii) 64. With divisor n - 1, b(i) and b(ii) would have none |
| C Ex20E Q3 | C p27 | Ant weight and length, r = 0.22, scatter shows two groups | Advice to the researcher | - | Subgroups hide correlation | AS | There are two groups, each with positive correlation: separate them (for example species or sex) and analyse each |
| C Ex20E Q4b | C p27 | As C Ex20E Q4a | Show there must be an outlier | 1.5 IQR rule | Use of the greatest value | AS | Fence 19.5; greatest value 25 is beyond it |
| C Ex20E Q5 | C p27 | Cumulative frequency graph of 100 test marks | Show there are no outliers | 1.5 IQR rule | Quartiles from a graph first | AS | Quartiles about 39 and 65, fences about 0 and 104; marks run from 20 to 90 |
| C Ex20E Q6a | C p27 | Scatter of tennis matches per week against temperature; mean 46.4, sigma 7.80; use rises in one tournament week | Temperature that week | Identify the unusual point | Outlier explained by context | GCSE (J) | 21 degrees (the point at 63 matches). The printed sigma does not match the 11 plotted points, which give 8.2 (C-D21) |
| C Ex20E Q6b | C p27-28 | That point removed | Will the mean and sigma rise or fall | No calculation | Effect of removing an outlier | AS | Both fall (46.4 to 44.7; sigma 8.2 to 6.6 from the plot) |
| C Ex20E Q7b | C p28 | Times and distances with scatter diagram; one day had bad weather | Which day | - | Point off the trend | GCSE (J) | Thursday (62 min, 14 km) |
| C Ex20E Q7c | C p28 | The same | Mean and sigma of times without that day | Divisor n; Calculator statistics | Recalculate | AS | 63.0 min, 7.98 min |
| C Ex20E Q8a | C p28 | Six readings, mean 18, variance 631/3, largest 50 | Show 50 is an outlier | 2 sigma rule | From summary values | AS | sigma 14.5; 50 - 18 = 32 > 29.0 |
| C Ex20E Q9a | C p28 | sigma 9, range 50 | Prove there is an outlier | 2 sigma rule | Proof by contradiction | AS | With none, all values lie within 18 of the mean, so the range is at most 36 |
| C Ex20E Q9b | C p28 | 0 (p times) and 30 (q times) | Show 30 is an outlier if p > 4q | 2 sigma rule | Algebraic proof | AS | 30 - mean = 30p/(p+q) and 2 sigma = 60 root(pq)/(p+q); first is bigger when p > 4q |
| C Ex20E Q9c | C p29 | sigma 9, range 30; hint q = 3 | Show an outlier is possible | - | Construct an example | AS | p = 27: 27 zeros and 3 thirties give sigma 9 and 30 is an outlier |
| C Ex20E Q9d | C p29 | 0 (p), 15 (q), 30 (p); sigma 9 | Show an outlier is not certain | Counterexample | Symmetric data set | AS | Variance 450p/(2p + q) = 81 gives q = 32p/9, so p = 9, q = 32: mean 15, 2 sigma = 18, no outlier |
| C MP5 | C p30 | Box plot of corn snake lengths | Find the outlier limits and show there are none | 1.5 IQR rule | Show that | AS | Plot: LQ 40, UQ 80, greatest 150; limits -20 and 140, so 150 IS an outlier: the claim cannot be shown (C-D22) |
| C MP11f | C p31 | As C MP11e | Show some speeds are outliers (2 sigma) and decide whether to remove them | Justify | Outlier that should be kept | AS | Limits about 44 and 92 to 93, so some of the lowest and highest speeds lie outside. Keep them: they are real readings and the fast ones matter (J) |
| C MP12c | C p32 | One city fills an island and could not grow outwards | Its area | Point off the trend | Context identifies the point | GCSE (J) | About 200 km^2 (population about 900 thousand) |
| C MP12d | C p32 | That city removed | Effect on the mean population | Explain | - | GCSE (J) | Falls, as 900 is above the mean. The plot gives mean 635 for all ten and 605 without it, so 604 is the mean without it (C-D26) |

## Types of data, terms and definitions

Rows: 2.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C Ex20C Q2 | C p17 | A class written 17-20 for four kinds of data | Give its true lower and upper boundaries | Completed years, count, nearest cm, rounded up | Boundaries depend on how recorded | GCSE (J) | a 17 to 21; b 17 to 20 as counts (16.5 to 20.5 on a continuous axis, J); c 16.5 to 20.5 cm; d over 16 up to 20 dollars |
| C MP7c | C p30 | As C MP7a | Why the mode is unsuitable | - | All values differ | GCSE (J) | No value repeats, so there is no mode |

## Investigations, sources and conclusions from data

Rows: 1.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| C MP13c | C p32 | Both samples came from one doctor's patients (as C MP13a(i) and C MP13b(i)) | Why they may not represent all Californians aged 30-39 | - | Sampling bias | GCSE (J) | Only people who visit that surgery: one area, and perhaps less healthy than average |

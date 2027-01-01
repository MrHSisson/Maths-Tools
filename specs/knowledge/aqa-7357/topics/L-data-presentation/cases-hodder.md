# L data presentation: Hodder chapter cases

Status: built by agents from page images; audited twice by agents against the textbooks; round 2 fixes not rechecked; not independently approved.

Row rules, source codes, defect codes, level tags and counts: [cases.md](cases.md). Printed defects: [books-notes.md](books-notes.md). Questions are described in our own words.

H = Hodder Year 1 chapter 15; HR = Year 2 review chapter "Working with data" (everything not about sampling or collecting; those rows are in K-sampling).

## Prior-knowledge checks and opening prompts

Rows: 1.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H DP1 | H p1 | Collage of newspaper graphics | How many kinds of data and ways of displaying them can be seen | Open prompt | No single answer | GCSE (J) | Open: categorical and numerical data; bar, line, pie and pictorial displays |

## Histograms and frequency density

Rows: 12.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H T6 | H p20 | Lengths of 61 reigns in seven equal classes | Frequency chart (worked in the text) | Text illustration | Equal widths, so height can be frequency | GCSE (J) | 22, 16, 11, 7, 1, 3, 1: chart matches the table |
| H E15.2 | H p21-22 | Heights of 80 bean plants in classes of width 4, 2 (seven of them) and 3 | Draw a histogram | Worked example | Three widths | GCSE (J) | Densities 0.25, 1.5, 3.5, 5.5, 9.5, 7, 6.5, 4.5, 1 per cm: table right. The drawn axis jumps from 0 to 7.5 with no break mark (H-D19) |
| H T7 | H p22 | The bean histogram (as H E15.2) | Check that each bar's area is its frequency | "Check the others yourself" | Area as frequency | GCSE (J) | Yes: for example 2 x 5.5 = 11 |
| H E15.3(ii) | H p23-24 | As H E15.3(i) | Find the modal class | Worked example | Highest density, not highest frequency | GCSE (J) | 30 to 60 s. Conclusion right, but the densities of the last three classes are printed 0.13, 0.07, 0.02 instead of 0.067, 0.02, 0.002, and the histogram is drawn from them (H-D7) |
| H DP9 | H p24 | The worked modal class (as H E15.3(ii)) | Did the histogram need drawing | Discussion point | - | GCSE (J) | No: the densities decide it |
| H Ex15.4 Q8 | H p30 | A large data set of the reader's choice | Effect of class width on histograms; too many or too few classes | Technology | Open | GCSE (J) | Open |
| H Ex15.6 Q6(ii) | H p42 | As H Ex15.6 Q6(i) | Number with weights between 50 and 80 kg | Area of three bars | Frequency from density | GCSE (J) | About 1480 |
| HR R.1 Q6(i) | HR p10 | Histogram of pregnancy lengths with classes from 1 to 20 days wide, axis "births per day" | Show it covers 200 women | - | Sum of areas | GCSE (J) | 24 + 50 + 27 + 6 + 7 + 10 + 10 + 10 + 9 + 7 + 5 + 4 + 4 + 12 + 15 = 200 |
| HR R.1 Q6(ii)(a) | HR p10 | The same; due date 280 days | Percentage born on the due date | Read a one-day bar | Which side of 280 the day lies is not stated | GCSE (J) | 4.5% reading 280 to 281 (9 births); 5% if 279 to 280 is meant (HR-D7) |
| HR R.1 Q6(ii)(b) | HR p10 | The same; pre-term is before 260 days | Percentage pre-term | - | Whole class | GCSE (J) | 12% (24 births) |
| HR R.1 Q6(ii)(c) | HR p10 | The same; post-term is after 287 days | Percentage post-term | Part of a class | Split a bar | GCSE (J) | About 11% (22.2 births reading from 287) |
| HR R.1 Q6(iv) | HR p10 | The same | How "births per day" matches frequency density | Explain | Units | GCSE (J) | Frequency divided by class width in days |

## Cumulative frequency, quartiles, percentiles and box plots

Rows: 15.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H T2 | H p7-9 | Half-marathon times of 15 athletes: 74, 75, 76, 77, 80, 81, 90, 101, 105, 107, 111, 119, 125, 133, 182 | Ranks, median, quartiles, box plot and an outlier check (worked in the text) | Text illustration | Outlier by 1.5 IQR from a box plot | AS | Median 101, LQ 77, UQ 119, IQR 42; fence 119 + 63 = 182. Printed UQ 108, IQR 31, 1.5 x 31 = 47.5 are wrong, and 182 sits exactly on the fence (H-D2) |
| H T3a | H p8 | 1, 3, 6, 10, 15, 21, 28, 36, 45, 55 | Quartiles by halving (worked in the text) | Text illustration | Even number of values | GCSE (J) | 6, 18, 36. Print right |
| H T3b | H p8 | The same without 55 | Quartiles when the count is odd (worked in the text) | Text illustration | Middle value left out of both halves | GCSE (J) | 4.5, 15, 32. Print right |
| H E15.1 | H p8 | 12 prices of 0.5 kg of lean mince, £1.39 to £1.72 | Median and quartiles | - | Worked example | GCSE (J) | £1.47, £1.51, £1.63. Values right; the figure labels all three as Q3 (H-D1) |
| H Ex15.2 Q3(ii) | H p10 | As H Ex15.2 Q3(i); table of five-number summaries partly filled | Fill in the missing values | - | Quartiles of 11 values | GCSE (J) | Female UQ 81.8. Male 72.7, 74.2, 76.7, 77.6, 78.8. Given female values right |
| H Ex15.2 Q3(iii) | H p10 | The same | Box plots for both sexes on one scale | - | Two box plots | GCSE (J) | Female 78.9, 79.7, 80.5, 81.8, 84.0; male as above |
| H Ex15.3 Q3(i) | H p17 | Vertical line chart of goals in 23 hockey matches: 3, 5, 5, 3, 4, 0, 2, 1 for 0 to 7 goals | Draw a box plot | - | Quartiles from a frequency diagram | GCSE (J) | 0, 1, 2, 4, 7 |
| H T8 | H p25-27 | Prices of 470 textbooks in nine classes | Cumulative frequency table and curve; median and quartiles (worked in the text) | Text illustration, following a letter | Read at n/4, n/2, 3n/4 | GCSE (J) | Table right. Interpolation 17.65, 22.48, 27.75, matching the printed 17.70, 22.50, 27.80 to reading accuracy. A side note says the scale runs 0 to 17 (H-D9) and the drop lines stop at 21.7 and 26.4 (H-D10); some plotted points are misplaced (H-D21) |
| H Ex15.4 Q1 | H p27 | A cumulative frequency graph | How to estimate the greatest and least values | Explain | Ends of the curve | GCSE (J) | Read where the curve reaches n and where it leaves 0 (class boundaries) |
| H Ex15.4 Q2 | H p27 | Median, greatest value, mode, lower quartile | Which is not used in a box plot | Multiple choice | - | GCSE (J) | C, the mode |
| H Ex15.4 Q3(i) | H p27 | Cumulative frequency curves of weights of 3152 male and 3690 female patients | Box plots for both on one axis | Read quartiles and ends | Two curves, different totals | GCSE (J) | Male about 40, 71, 81, 91, 160; female about 40, 58, 69, 78, 160 (ends from the curves). The box plot of the male patients on H p42 runs from about 38 to 183 (H-D23) |
| H Ex15.4 Q4(iii) | H p28 | A drawn cumulative frequency curve (with one error) | Median, quartiles and IQR from it | Read the printed graph (the stem labels the statement before this as part (ii)) | Reading a faulty curve | GCSE (J) | About 117, 134, 156; IQR 39 |
| H Ex15.4 Q4(iv) | H p28 | The table and the curve | Which point is plotted wrongly | Running totals needed | Error spotting | GCSE (J) | (160, 210) should be (160, 247) |
| H Ex15.4 Q4(v) | H p28 | The same | Which answers the error affects, with corrected values | Refers to part (ii), which is only a statement | Correction | GCSE (J) | Affects the part (iii) upper quartile and IQR: about 150 and 34 (interpolation 149.8, 133.8, 115.8). The reference should be to (iii) (H-D11) |
| H Ex15.6 Q6(i) | H p42 | Histogram, box plot and summary of weights of 3152 male patients | Two things the box plot shows | - | Reading a box plot | GCSE (J) | For example the median about 81 and a long upper tail (38 to 183, middle half 71 to 90). The curve and histogram of the same patients end at 160 (H-D23) |

## Reading, choosing, comparing and criticising diagrams

Rows: 41.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H T1 | H p3 | Table of 40 bats by species (five groups) | The same data as pictogram, dot plot, bar chart and pie chart (worked in the text) | Text illustration | Four displays of one table | GCSE (J) | Frequencies 4, 5, 20, 5, 6 total 40; drawn pie sectors 36, 45, 180, 45, 54 degrees agree. Print right |
| H DP2 | H p3 | The bat pie chart (as H T1) | What the total of all the sectors stands for | Discussion | Meaning of the whole circle | GCSE (J) | The 40 bats (100%) |
| H TECH1 | H p4 | Spreadsheet or graphing software | Explore its statistical graphs and check the default settings do not mislead | Technology prompt | Software | GCSE (J) | Open; truncated axes, 3D effects and unequal class widths are the usual traps |
| H Ex15.1 Q3(i) | H p4 | Compound bar chart of deaths, thousands, six causes, split by smoking | The greatest cause of death shown | Read totals | Tallest bar | GCSE (J) | Heart and coronary disease, about 175 thousand |
| H Ex15.1 Q3(ii) | H p4 | The same; two causes have similar smoking segments but different percentages | Explain what the percentages mean | - | Percentage of each cause, not of all deaths | GCSE (J) | Share of that cause's own deaths put down to smoking. Drawn segments disagree with two labels (stroke about 14% labelled 11%, COPD about 70% labelled 76%, H-D5) |
| H Ex15.1 Q3(iii) | H p4 | The same | Greatest cause (a) not smoking-attributable, (b) smoking-attributable | Read segments | Parts of bars | GCSE (J) | (a) heart and coronary disease (about 144 thousand). (b) lung cancer, about 32 thousand, only just above heart disease, about 31.5: too close to read with confidence (J) |
| H Ex15.1 Q4(i) | H p4 | Multiple bar chart of sales of three products, 2012 to 2015 | Product with the greatest increase | Read the chart | Absolute or relative not said | GCSE (J) | A: about 700 to 1570 thousand pounds (up 870, also the largest percentage rise, 125%) |
| H Ex15.1 Q4(ii) | H p4 | The same | Describe the sales pattern of product B | - | Trend with one dip | GCSE (J) | About 250, 200, 360, 460: a fall in 2013, then rises |
| H Ex15.1 Q5(i) | H p4-5 | Multiple bar chart of an education budget by sector, 1960, 1975, 1990 | Sector with the largest proportional change 1960 to 1990 | Read heights | Ratio, not difference | GCSE (J) | Tertiary (about 0.8 to 16.3, about 21 times) |
| H Ex15.1 Q5(ii) | H p5 | The same | Sector with the largest actual growth | - | Difference, not ratio | GCSE (J) | Secondary (about 1.2 to 19.7, up 18.4) |
| H Ex15.1 Q6(i) | H p5 | Multiple and compound bar charts of young people not in education, employment or training, nine quarters, by sex | What the graphs say about the numbers | - | Two displays of one data set | GCSE (J) | Total falls from about 1095 to 850 thousand; females higher than males in every quarter |
| H Ex15.1 Q6(ii) | H p5 | The same | One advantage of each display | - | Choice of diagram | GCSE (J) | Side by side compares the sexes; stacked shows the total |
| H Ex15.1 Q6(iii) | H p5 | The same | Whether a pie chart suits the male figures over the period | - | Time series is not parts of a whole | GCSE (J) | No: the quarters are not parts of one total; a line or bar chart over time suits |
| H Ex15.1 Q7(ii) | H p5 | As H Ex15.1 Q7(i) | Subjects with the greatest and smallest percentage change, with estimates | Read heights | Percentage change from a chart | GCSE (J) | Greatest: PE and sport, about 40% down (20 to 12 thousand). Smallest: Classics, about 17% up (6 to 7) |
| H Ex15.1 Q7(iii) | H p5 | Table of four large-entry subjects, up to 93 000 | Problems in adding them to the chart | - | Scale | GCSE (J) | The scale must reach about 93 000, squashing the small subjects so changes are hard to see |
| H Ex15.2 Q3(iv) | H p10 | The box plots (as H Ex15.2 Q3(iii)) | Compare female and male life expectancy | - | Average and spread in context | GCSE (J) | Female median higher (80.5 against 76.7); male spread larger (IQR 3.4 against 2.1, range 6.1 against 5.1) |
| H Ex15.2 Q6(ii) | H p11 | As H Ex15.2 Q6(i) | Comment on access in the two regions | - | Average and spread | GCSE (J) | Europe typically higher and less spread |
| H Ex15.2 Q7A | H p11 | Box plots of average weekly earnings in 12 regions, 1997 and 2011, axis starting at £280 | True, false or uncertain: every region's average rose | Give a reason | No overlap of the plots | GCSE (J) | True: the 2011 least (about £445) is above the 1997 greatest (about £400) |
| H Ex15.2 Q7B | H p11 | The same | True, false or uncertain: the median across regions rose from £303 to £460 | Give a reason | Read two medians | GCSE (J) | True to reading accuracy (drawn medians about £303 and £461) |
| H Ex15.2 Q7C | H p11 | The same | True, false or uncertain: range and IQR both fell | Give a reason | - | GCSE (J) | False: range about 113 to 203, IQR about 12 to 30 |
| H Ex15.2 Q7D | H p11 | The same | True, false or uncertain: wages are evenly spread through the range | Give a reason | Box plot shape | GCSE (J) | False: long upper whisker, most regions bunched near the bottom |
| H Ex15.2 Q7E | H p11 | The same | True, false or uncertain: the axis was cut to mislead | Give a reason | Intention cannot be seen | GCSE (J) | Uncertain: the axis does start at £280, the intention is not shown |
| H Ex15.2 Q9 | H p12 | Cycling data set, helmet field | Box plots of age, helmet against none; compare; what a box plot loses | Technology; data set | Blank helmet entries and an age of 138 | AS | Helmet (54): 5, 10, 18, 35, 66. None (29, without the 138): 8, 21, 44, 61.5, 88. Wearers younger; a box plot loses the number of values and the shape within each quarter |
| H Ex15.3 Q2 | H p17 | Categorical, continuous, discrete, grouped data | Which suits a vertical line chart | Multiple choice | - | GCSE (J) | C, discrete data |
| H Ex15.3 Q3(ii) | H p17 | As H Ex15.3 Q3(i) | Which display is better, with reasons | - | Choice of diagram | GCSE (J) | Line chart: few distinct values and the gap at 5 shows; a box plot hides them |
| H Ex15.3 Q10D | H p19 | As H Ex15.3 Q10A | True, false or uncertain: a pie chart with one sector per season could show all the data | Give a reason | Information lost | GCSE (J) | False: it would lose the numbers of eggs per day |
| H Ex15.4 Q3(ii) | H p28 | The box plots (as H Ex15.4 Q3(i)) | Compare the two groups | - | Average and spread | GCSE (J) | Males heavier (median about 81 against 69); spreads similar (IQR about 20) |
| H Ex15.4 Q3(iii) | H p28 | Both kinds of diagram | Which is easier to interpret, with reasons | Judgement | Choice of diagram | GCSE (J) | Open: box plots for comparing centre and spread; curves show any percentile |
| H Ex15.4 Q4(vi) | H p28 | As H Ex15.4 Q4(i) | Do you agree the curve is an unhelpful display | Judgement | Choice of diagram | GCSE (J) | Open: it gives quartiles and percentiles; a histogram or box plot shows shape more directly |
| H Ex15.4 Q5(i) | H p29 | Proposed table for baby weights with classes 2.0-2.5 to 3.5-4.0 kg | Three criticisms | - | Class design | GCSE (J) | Boundaries overlap; nothing below 2.0 or above 4.0; classes too wide |
| H Ex15.4 Q5(ii) | H p29 | Histogram of birth weights, classes of 0.2 kg from 2.1 to 4.1 | Which features support three possible actions | - | Shape read for decisions | GCSE (J) | Most near 3.1 to 3.3 kg (carry on); a heavy peak 3.7 to 3.9 (induce overdue); a light peak 2.3 to 2.5 (at-risk clinic). The frequency density unit is not given |
| H Ex15.4 Q6F | H p29 | As H Ex15.4 Q6A | True, false or uncertain: a frequency chart or histogram could show the data | Give a reason | - | GCSE (J) | True |
| H Ex15.6 Q5(i) | H p41 | 11 exam marks | Show them on a number line | - | - | GCSE (J) | 35, 49, 50, 52, 55, 58, 58, 61, 61, 63, 96 |
| HR DP2 | HR p5 | A frequency chart and a histogram of the same bird song durations (31 passages) | What is the same and what differs | Discussion | Last five classes merged in the histogram | GCSE (J) | Same shape up to 50 s and area total; the chart has height = frequency in ten equal classes, the histogram has area = frequency with 50 to 100 s merged at density 0.04 |
| HR R.1 Q1 | HR p8 | Four diagrams of 40 bats: pictogram, dot plot, pie chart, bar chart | Which one is wrong | One of four is wrong | Read and compare | GCSE (J) | The pie chart: it shows pipistrelles as about 55% of the circle (25 bats) instead of 50% |
| HR R.1 Q2(i) | HR p8 | Back-to-back stem-and-leaf of GDP per person, 32 western and 17 eastern European countries, thousand dollars | The main point shown | Stem-and-leaf not in the AQA course | - | GCSE (J) | Western figures are much higher with no overlap above 29 |
| HR R.1 Q4(i) | HR p9 | Gold medals per country in 2016: frequency table, 207 countries, sd 4.79 given | Describe the distribution | - | Extreme skew | GCSE (J) | Very strong positive skew: 148 have none, a few have many |
| HR R.1 Q4(iii) | HR p9 | The same | Why a box plot is unsuitable | Explain | Median equals LQ and least | GCSE (J) | Box squashed from 0 to 1 with a very long whisker; shows almost nothing |
| HR R.1 Q4(iv) | HR p9 | The same | Other displays and their problems | Open | Choice of diagram | GCSE (J) | Vertical line chart: 0 dwarfs the rest and the gaps to 46 are long; grouping loses detail |
| HR R.1 Q6(iii) | HR p10 | As HR R.1 Q6(i) | Describe the distribution and why the context gives it | - | Skew | GCSE (J) | Peak 277 to 280 with a longer tail to the left: babies come early more often than very late, which is induced |
| HR T5 | HR p13 | Passenger counts on four stages over ten weekdays, after cleaning | Present the data helpfully for decision makers, with diagrams | Open; cleaning is recorded in K-sampling (HR T3) | Choice of display | GCSE (J) | For example box plots or a multiple line chart by stage, with the 200 and 258 seat lines marked; only C to D goes over 200 |

## Averages, range and quartiles from listed data or totals

Rows: 18.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H DP3 | H p8 | The half-marathon times (as H T2) | Find the range and interquartile range | Discussion point | Follows the worked quartiles | GCSE (J) | Range 108, IQR 42 |
| H DP4 | H p8 | As H T2 | Which of the two represents the spread better | Discussion point | Effect of one extreme value | GCSE (J) | IQR: the range is set by the 182 |
| H Ex15.2 Q3(i) | H p9-10 | Female and male life expectancy in 11 London boroughs, with some ranks given | Complete the ranks; ranks of one borough | Tied ranks share the mean rank | Ranking with ties | GCSE (J) | Croydon: female 6.5, male 5.5 |
| H Ex15.2 Q4(i) | H p10 | Stem-and-leaf of salt content (g per 100 g) of 45 cereals | Median | Stem-and-leaf is not in the AQA course (the book says so) | 23rd of 45 | GCSE (J) | 0.74 g |
| H Ex15.2 Q4(ii) | H p10 | The same | Interquartile range | Halves of 22 either side of the median | - | GCSE (J) | LQ 0.70, UQ 0.845, IQR 0.145 g |
| H Ex15.2 Q5(i) | H p10-11 | Times of three runners from each of four national teams; four scoring methods (rank total, time total, median rank, median time) | Order of the teams by each method | Times in minutes.seconds | Four summaries, two orders | GCSE (J) | A: Scotland, Ireland, England, Wales (16, 17, 18, 27). B: England, Ireland, Wales, Scotland (5754, 5799, 5907, 6328 s). C and D: Scotland, Ireland, England, Wales |
| H Ex15.2 Q6(i) | H p11 | Back-to-back stem-and-leaf of internet access (%) in 48 European and 32 American countries | Median and IQR of each | - | Large unequal groups | GCSE (J) | Europe: median 70, LQ 56.5, UQ 87, IQR 30.5. America: median 49, LQ 27.5, UQ 77, IQR 49.5. Counts 48 and 32 agree |
| H DP5 | H p14 | The idea of a weighted mean | Give a situation where it beats the plain mean | Discussion point | - | GCSE (J) | For example a course grade where exam and coursework count unequally, or averaging group means of different sized groups |
| H Ex15.3 Q7(i)(a) | H p18 | GDP per person and population of five North African countries | Arithmetic mean of the five GDP figures | - | - | GCSE (J) | 8160 US dollars |
| H Ex15.3 Q11 | H p19 | Cycling data set, ages | Mean, median and mode; which describes best | Technology; data set; clean first | Calculator statistics | AS | Without the 138: 29.7, 22, 9 (91 ages); with it mean 30.9. Median best for a skewed set |
| H Ex15.4 Q6B | H p29 | As H Ex15.4 Q6A | True, false or uncertain: the mode is 110 | Give a reason | Mode of plotted values | GCSE (J) | True of the plotted values (26 dots at 110) |
| H Ex15.4 Q6C | H p29 | The same | True, false or uncertain: the median is at least 100 | Give a reason | 95th of 189 dots; rounding | GCSE (J) | The 95th plotted value is 100: true as plotted, uncertain if values were rounded (J). 189 dots counted |
| HR R.1 Q2(ii) | HR p8 | As HR R.1 Q2(i) | Mode of each region | - | Repeated leaves | GCSE (J) | Western 41 000, eastern 8 000 |
| HR R.1 Q2(v) | HR p8 | The same | Compare the medians | - | Two medians | GCSE (J) | West 39 000, east 16 000 |
| HR R.1 Q2(vi)(a) | HR p9 | Western mean given as 40 875 | Eastern mean | - | Mean from a stem diagram | GCSE (J) | About 15 900 (15 941). Western value confirmed |
| HR R.1 Q2(vii) | HR p9 | UK figure 37 300 | Rank among the European countries | Values shown to the nearest thousand | Read a rank | GCSE (J) | 18 plotted values exceed 37 000, and two are 37 000: 19th (19th or 20th from the diagram alone) |
| HR R.1 Q5A | HR p9 | The same table (as HR R.1 Q4(i)) | True, false or uncertain: over half the gold medals went to four countries | Give a reason | Sum fx | GCSE (J) | False: 118 of 309 (38%) |
| HR R.1 Q5F | HR p9 | The same | True, false or uncertain: mode and midrange are both 0 | Give a reason | Midrange | GCSE (J) | False: mode 0, midrange 23 |

## Standard deviation and variance from data or summaries

Rows: 18.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H T10 | H p37-39 | Goals in 10 matches by two strikers: 0,0,0,3,0,1,0,0,1,5 and 2,1,1,0,0,2,1,0,1,2 | Deviations, mean absolute deviation, mean squared deviation (worked in the text) | Text illustration; calculator statistics | Builds standard deviation | AS | Means 1; first player: MAD 1.2, msd 2.6, rmsd 1.61. Right; one sentence repeats the word item (H-D18) |
| H T11a | H p38 | The second striker's goals (as H T10) | Check the mean absolute deviation | "Check for yourself"; calculator statistics | - | AS | 6/10 = 0.6. Right |
| H T11b | H p38 | The same | Root mean squared deviation | "Find for yourself"; calculator statistics | - | AS | sqrt(0.6) = 0.775 |
| H DP12b | H p38 | As H DP12a | When one form is better than the other | Discussion point | - | AS | Sum of squares form when the mean is not exact or only summaries are given; deviation form for small sets with a whole mean |
| H A15.2 | H p39 | The second striker's goals (as H T10) | Variance and standard deviation (divisor n - 1) | Activity; calculator statistics | Sample divisor | AS | 6/9 = 0.667; s = 0.816 |
| H DP13 | H p40 | Standard deviation | Can it be negative | Discussion point | - | AS | No: it is a positive square root; zero only when all values are equal |
| H Ex15.6 Q1 | H p41 | Calculator values of root mean squared deviation and standard deviation | Which is larger and how do you know | - | Calculator statistics; n against n - 1 | AS | The standard deviation (divisor n - 1) is larger, unless all values are equal |
| H Ex15.6 Q2 | H p41 | Four expressions | Which does not give Sxx | Multiple choice | Formula recall | AS | D (sum of x^2 minus mean^2) |
| H Ex15.6 Q5(ii) | H p41 | As H Ex15.6 Q5(i) | Mean and standard deviation | - | Calculator statistics | AS | 58.0; s = 14.85 (14.16 with n) |
| H Ex15.6 Q6(iii) | H p42 | Mean 81.7, sd 15.7 | The weights 2 sd above and below the mean | - | - | AS | 50.3 and 113.1 kg |
| H Ex15.6 Q9 | H p43 | Cycling data set, ages | Mean and sd; compare with median and semi-interquartile range | Technology; data set; clean first | Calculator statistics | AS | Mean 29.7, sd 20.3 (n - 1); median 22, SIQR 16 (91 ages, 138 removed) |
| HR ER1a | HR p6-7 | Ten competition marks of two dancers: 4,3,6,8,5,6,3,9,6,10 and 6,6,6,5,5,7,6,5,6,8 | Which should be chosen (worked: means, deviations, mean absolute deviation, mean squared deviation) | Worked example R.1; calculator statistics | Equal means, different spread | AS | Means 6; MAD 1.8 and 0.6; msd 5.2, rmsd 2.28. Worked values right; the later line quotes Sxx = 26, variance 2.89, s = 1.70 where it should be 52, 5.78, 2.40 (HR-D1) |
| HR ER1b | HR p6 | The second dancer's marks | Check the mean absolute deviation | "Check for yourself"; calculator statistics | - | AS | 0.6. Right |
| HR ER1c | HR p7 | The same | Root mean squared deviation | "Find for yourself"; calculator statistics | - | AS | sqrt(0.8) = 0.894 |
| HR DP3 | HR p7 | As HR ER1a | Variance and standard deviation (divisor n - 1) | Discussion point; calculator statistics | Sample divisor | AS | Sxx = 8: s^2 = 0.889, s = 0.943 |
| HR TECH1 | HR p7 | A calculator with statistics functions | Check whether it gives the n or n - 1 standard deviation | Technology prompt | Calculator statistics | AS | Open: check with a small data set |
| HR R.1 Q7(i) | HR p10 | n = 207, sum x = 309, sum x^2 = 5183 | Standard deviation | Summary statistics | Calculator statistics | AS | 4.79 with n - 1 (4.78 with n) |
| HR R.1 Q7(iii) | HR p10 | The same | When to prefer one form | - | - | AS | Sum of squares form for summaries or an awkward mean |

## Averages and spread from frequency tables and grouped data

Rows: 29.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H T4 | H p12-14 | Scores of the 64 matches of the 2014 World Cup | Frequency table, mean and median goals per team (worked in the text) | Text illustration; calculator statistics | Mean and median from a frequency table | GCSE (J) | 128 scores, 175 goals, mean 1.37, median 1: arithmetic right. One semi-final score appears wrong (H-D4, J) and Figure 15.20 says group stage only (H-D3) |
| H A15.1 | H p13 | The table of match scores (as H T4) | Complete the tally and frequency column | Activity | From raw scores | GCSE (J) | 0 to 7 goals: 36, 44, 27, 12, 6, 2, 0, 1 |
| H DP6 | H p15 | The ranked frequency table used for the median (as H T4) | Did it need to be upside down; does it matter which end is rank 1 | Discussion point | - | GCSE (J) | No: the median is the same counted from either end |
| H T5 | H p15-16 | Stem-and-leaf of 80 aptitude scores | Group into classes and draw a bar chart (worked in the text) | Text illustration | Grouped discrete data | GCSE (J) | Frequencies 1, 2, 4, 7, 14, 15, 17, 13, 5, 2 total 80: table and chart right |
| H DP7 | H p16 | The grouped score table (as H T5) | How to estimate the mean | Discussion point | Mid-values | GCSE (J) | Use mid-values 4.5, 14.5, ...: estimate 56.1 (the raw mean is 56.2) |
| H DP8a | H p17 | Discrete data in general | When to group it | Discussion point | - | GCSE (J) | When there are many different values |
| H DP8b | H p17 | Three surveys: car passengers, salaries of 200 graduates, masses of 50 small mammals | Whether to group each | Discussion point ("neared" for "nearest", H-D6) | Judgement by spread of values | GCSE (J) | Passengers no (few values); salaries yes; masses yes (already rounded to 10 g) |
| H Ex15.3 Q1 | H p17 | Grouped against ungrouped data | Benefits of not grouping | - | - | GCSE (J) | Exact values and statistics are kept |
| H Ex15.3 Q4(i) | H p17 | Vertical line chart of wickets per match: 2, 5, 0, 5, 7, 5, 2 for 0 to 6 | Make the frequency table | - | Read back from the chart | GCSE (J) | n = 26 with frequencies as listed |
| H Ex15.3 Q4(ii) | H p17 | The same | Mode and mean | - | Calculator statistics | GCSE (J) | Mode 4, mean 85/26 = 3.27 |
| H Ex15.3 Q7(i)(b) | H p18 | As H Ex15.3 Q7(i)(a) | Mean weighted by population | Calculator statistics | Weighted mean | GCSE (J) | About 6960 US dollars |
| H Ex15.3 Q8 | H p18 | Advert says average pay nearly £11; rates: 1 at £27, 2 at £19.50, 5 at £14.50, 15 at £7.50 an hour | Weighted mean; is the claim fair; a fairer description | Calculator statistics | Mean against median and mode | GCSE (J) | Mean £10.91, so literally right; median and mode are £7.50, fairer |
| H Ex15.3 Q9(i) | H p18 | Deaths by horse kick per corps per year, 20 years: 0:144, 1:91, 2:32, 3:11, 4:2 | How many corps | - | Corps-years divided by years | GCSE (J) | 280 corps-years over 20 years: 14 |
| H Ex15.3 Q9(ii) | H p19 | The same | Number of deaths | - | Sum of fx | GCSE (J) | 196 |
| H Ex15.3 Q9(iii) | H p19 | The same | Mean deaths per corps per year | - | - | GCSE (J) | 0.70 |
| H Ex15.3 Q10C | H p19 | As H Ex15.3 Q10A | True, false or uncertain: mean 2.97 eggs a day | Give a reason; calculator statistics | Mean from a four-column table | GCSE (J) | True: 1085/365 = 2.97 |
| H E15.3(i) | H p23 | 79 phone call lengths in unequal classes 0 to 1000 s | Estimate the mean | Worked example; calculator statistics | Mid-values | GCSE (J) | 9235/79 = 117 s. Right |
| H E15.4(i) | H p24-25 | Tomato masses with classes written 57-59, 59-61 | What is wrong with the classes | Worked example | Overlapping boundaries | GCSE (J) | 59 fits two classes. Right |
| H E15.4(ii) | H p24-25 | Masses to the nearest gram, classes 57 < m <= 59 and so on | Mid-value of the first class | Worked example | Rounding moves the class boundaries | GCSE (J) | Boundaries 57.5 and 59.5, mid-value 58.5. Right |
| H E15.4(iii) | H p24-25 | Six classes with frequencies 4, 11, 19, 8, 5, 1 as stated | Estimate the mean | Worked example; calculator statistics | - | GCSE (J) | As stated: 3004/48 = 62.6 g. The solution uses a last frequency of 3 (3141/50 = 62.82); both round to 63 g (H-D8) |
| H Ex15.4 Q4(i) | H p28 | Masses of 270 oranges in unequal classes 60-100 to 160-220 g | Estimate the mean | - | Calculator statistics | GCSE (J) | 133.4 g |
| H E15.5(i) | H p39-40 | 80 light bulb lifetimes in classes of width 100 h from 200 to 800 | Estimate mean and standard deviation | Worked example; divisor n - 1 | Calculator statistics | AS | Mean 481.25; Sxx 2 811 875; s = 188.7. Right (printed 481 and 189) |
| H Ex15.6 Q3(i) | H p41 | Frequency chart of 100 wire length errors: 6, 12, 58, 17, 7 in classes of 2 mm from -5 to 5 | Estimate the mean error | Read the chart; calculator statistics | Negative mid-values | GCSE (J) | 0.14 mm. The chart's horizontal axis runs 0, -5, -3 with no break mark (H-D19) |
| H Ex15.6 Q3(ii) | H p41 | The same | Estimate the standard deviation | - | Calculator statistics | AS | 1.80 mm (n - 1); 1.79 with n |
| H Ex15.6 Q3(iii) | H p41 | Raw data mean 0.09 and standard deviation 1.99 | Why the estimates differ | Explain | Grouping loses information | AS | Values in a class are taken at its mid-value |
| HR R.1 Q2(iii) | HR p8 | As HR R.1 Q2(i) | Modal groups: west, east, all Europe | Stems as classes | A tie | GCSE (J) | West: 30-39 and 40-49 tie (9 each); east and whole: 20-29 |
| HR R.1 Q4(ii) | HR p9 | As HR R.1 Q4(i) | Median and quartiles | - | From a frequency table | GCSE (J) | Median 0, LQ 0, UQ 1 |
| HR R.1 Q5B | HR p9 | As HR R.1 Q4(i) | True, false or uncertain: the mean is 1.5 to 1 d.p. | Give a reason; calculator statistics | - | GCSE (J) | True: 309/207 = 1.49 |
| HR R.1 Q5C | HR p9 | The same | True, false or uncertain: over 80% of countries won fewer than the mean | Give a reason | - | GCSE (J) | True: 169/207 = 81.6% |

## Unknowns, changed or combined data, coding and proof

Rows: 9.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H DP12a | H p38 | The two forms of Sxx | Show that the sum of (x - mean)^2 equals sum x^2 minus n mean^2 | Proof prompt | Proof | AS | Expand the square; the cross term is -2 mean x sum x = -2n mean^2, plus n mean^2 |
| H Ex15.6 Q4 | H p41 | Ten plant heights recorded in mm and again in cm; standard deviations 7.46 and 0.746 | Are the mm data more variable | - | Effect of changing units | AS | No: same plants, sd scales with the unit. The printed values use divisor n, not the chapter's n - 1 (7.87, 0.787; H-D16) |
| H Ex15.6 Q7(i) | H p42 | 121 newts: mean 16.231 g, sd 4.023 g | Total weight | - | Reverse from the mean | AS | 1963.95 g |
| H Ex15.6 Q7(ii) | H p42 | The same, with the n - 1 formula | Sum of squares | Formula given | Reverse from the sd | AS | 33 819 (33 819.03) |
| H Ex15.6 Q7(iii) | H p42 | A second set: n 81, mean 15.214, s 3.841 | n, sum x and sum x^2 combined | Raw data gone | Combining two data sets | AS | n = 202, sum x = 3196.29, sum x^2 = 53 748 |
| H Ex15.6 Q7(iv) | H p42 | The same | Mean and sd of the combined set | - | - | AS | 15.82 g; s = 3.97 g |
| HR R.1 Q3(i) | HR p9 | Sunflower heights: mean 162.3 cm, sd 15.2 cm | Mean and sd in metres | - | Scaling | AS | 1.623 m, 0.152 m |
| HR R.1 Q3(ii) | HR p9 | Soup temperatures: mean 89 °F, sd 1.1 °F, conversion formula | Mean and sd in °C | Formula given | Shift and scale | AS | 31.7 °C and 0.61 °C (89 °F is far too cool for served soup, HR-D6) |
| HR R.1 Q7(ii) | HR p10 | The two forms of Sxx | Show they are equal | Proof | Proof | AS | Expand and use sum x = n mean |

## Scatter diagrams, correlation and regression lines

Rows: 21.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H T9 | H p30-31 | Goals scored and points of 20 teams | Scatter diagram, association, line of best fit, causation (worked in the text) | Text illustration | Bivariate data | GCSE (J) | Strong positive association (r = 0.90 by script). The table matches the 2013-14 season, not 2014-15 as stated (H-D12, J) |
| H Ex15.5 Q1 | H p34 | Positive correlation between school success and playing video games | Why, and does playing improve results | - | Correlation is not causation | GCSE (J) | A third factor or reverse link is possible; no cause is shown |
| H Ex15.5 Q2 | H p34 | Scatter diagram rising left to right | Describe the correlation | Multiple choice | - | GCSE (J) | A, positive |
| H Ex15.5 Q3A | H p34 | Scatter of maths and physics marks, 14 students | Is there correlation | Judge by eye | Weak, with a gap in the pattern | GCSE (J) | Weak positive (r about 0.56) |
| H Ex15.5 Q3B | H p34 | Scatter of used car value against mileage | Is there correlation | No scales | - | GCSE (J) | Strong negative (r about -0.96) |
| H Ex15.5 Q3C | H p34 | Scatter of rainfall against sunshine, 8 months | Is there correlation | - | Small sample | GCSE (J) | Weak negative at most (r about -0.46 on 8 points) |
| H Ex15.5 Q3D | H p34 | Scatter of ice cream sold against mean temperature | Is there correlation | - | - | GCSE (J) | Positive (r about 0.80) |
| H Ex15.5 Q4(i) | H p34-35 | Scatter of mass against wingspan of 100 blackbirds | Describe the correlation | - | Wide scatter | GCSE (J) | Weak to moderate positive |
| H Ex15.5 Q4(iv)(a) | H p35 | Suggested line y = x - 27 | Mass at 125 mm; is it consistent with the diagram | Line given | Use a model | AS (J) | 98 g; birds at 125 mm range about 88 to 108 g, so yes |
| H Ex15.5 Q4(iv)(b) | H p35 | The same | A realistic margin of error, justified | Open | Spread about the line | AS (J) | About plus or minus 10 g; a few birds are 30 g away |
| H Ex15.5 Q5(i) | H p35 | Scatter of June rainfall T against maximum temperature C, 25 summers 1991 to 2015 | Why a scatter diagram is suitable | - | - | GCSE (J) | Bivariate data: two measurements on each June |
| H Ex15.5 Q5(ii) | H p35 | The same | Describe the relationship | - | - | GCSE (J) | Moderate positive (r about 0.63; 24 separate crosses seen for 25 years) |
| H Ex15.5 Q5(iv) | H p35 | Regression line T = 16C - 83 | Temperature for June 1990 with rainfall 166.1 mm | Line given | Used backwards, for a year outside the data | AS (J) | C = 15.6. The arithmetic works, but the line is for T from C and 1990 is before the data (H-D14) |
| H Ex15.5 Q5(v) | H p35 | The same; June 1975 maximum was 22 °C | Estimate the rainfall and say if it is good | - | Extrapolation | AS (J) | 269 mm; poor: 22 °C is beyond the data (about 20) and 1975 is outside the period |
| H Ex15.5 Q6(i)(a) | H p35 | Scatter of weight against length of 15 elephant seals | Why two distinct groups | - | Subgroups in a population | AS | Two kinds of seal, most likely females (2.6 to 3.1 m) and males (4.2 to 6 m), or ages |
| H Ex15.5 Q6(ii) | H p36 | The same | Why a regression line on this sample is not appropriate | - | Two populations | AS | Two separate groups; one line would describe neither |
| H Ex15.5 Q6(iii) | H p36 | Line w = 210l + 255 from 200 seals of one group | Which group, and the length of a 775 kg seal | Line given | Used backwards | AS (J) | The smaller (female) group; l = 2.48 m, a little below the lengths in the diagram |
| H Ex15.5 Q7D | H p36 | As H Ex15.5 Q7A | True, false or uncertain: over 1000 murders a year in the late 21st century | Give a reason | Extrapolation | GCSE (J) | Uncertain (J): the data cannot show it. False is also defensible, since the statement says the figures show it |
| H Ex15.5 Q7E | H p36 | Scatter of homicides against year with a line of best fit | True, false or uncertain: it shows strong positive correlation | Give a reason | Two clusters and a gap of 80 years | AS | False: two separate clusters; the line and the correlation are meaningless. The axis is also wrongly marked in thousands (H-D13) |
| H Ex15.5 Q8 | H p36 | Cycling data set: age and time of accident | Scatter diagram; is there a relationship | Technology; data set; clean first | Data cleaning needed | AS | No relationship (r about -0.07 on 89 records after removing the age of 138 and blanks, reading unmarked times below 7 as afternoon) |
| H Ex15.5 Q9 | H p36 | A large data set of the reader's choice | Scatter diagrams and correlation coefficients; which show correlation | Technology | Calculator statistics or software | AS | Open |

## Outliers and cleaning data

Rows: 10.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H DP11 | H p31 | Scatter diagram of points against goals scored | Are any teams outliers | Discussion point | By eye | GCSE (J) | None clearly; the two teams with about 100 goals are apart from the rest but follow the trend |
| H Ex15.5 Q4(ii) | H p35 | As H Ex15.5 Q4(i) | Pick out two outliers and comment | By eye | - | AS | About (122, 127): heavy for its wingspan; about (134, 81): light for its wingspan |
| H Ex15.5 Q4(iii) | H p35 | A bird of wingspan 126 mm and mass 72 g | What can be said | - | Point outside the cloud | AS | Lighter than any bird plotted (least about 81 g): possibly ill or starved |
| H Ex15.5 Q5(iii) | H p35 | As H Ex15.5 Q5(i) | Which points might be outliers; comment | By eye | - | AS | About (14.5, 211): wet for a cool June |
| H Ex15.5 Q6(i)(b) | H p35 | As H Ex15.5 Q6(i)(a) | Identify and comment on two outliers | By eye | Outliers inside a subgroup | AS | About (4.2, 2200) and (6.0, 4000): the smallest and largest of the big group |
| H Ex15.6 Q5(iii)(a) | H p41 | As H Ex15.6 Q5(i) | Show one mark is more than 2 sd from the mean | Calculator statistics | Outlier rule by sd | AS | 96 > 58 + 2 x 14.85 = 87.7 |
| H Ex15.6 Q5(iv) | H p41 | The same | Three explanations, each with accept or reject | Open | Decide whether to clean | AS | For example a fluent speaker (keep, or treat apart), a recording error (correct), a mark from another test (reject) |
| H Ex15.6 Q6(iv) | H p42 | The same histogram (as H Ex15.6 Q6(i)) | Estimate the number of outliers | Parts of bars; limits from Q6(iii), 2 sd | Area in the tails | AS (J) | About 170 (about 45 below, 125 above) |
| H Ex15.6 Q6(v) | H p42 | The same | Are outliers equally heavy and light; evidence | Without more calculation | Skew | AS | No: far more heavy ones; long upper tail on the histogram and box plot |
| HR R.1 Q5E | HR p9 | As HR R.1 Q4(i) | True, false or uncertain: seven countries are outliers by the 2 sd rule | Give a reason; calculator statistics | Upper tail only | AS | True: limit 1.49 + 9.58 = 11.07; seven countries won 12 or more |

## Types of data, terms and definitions

Rows: 10.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H Ex15.1 Q1(i) | H p4 | The words mode and modal class | What they have in common | Definitions | - | GCSE (J) | Both name what occurs most often |
| H Ex15.1 Q1(ii) | H p4 | The same | The difference | Definitions | Value against class | GCSE (J) | Mode is a value; modal class is a class or category (for grouped data with unequal widths, judged by frequency density) |
| H Ex15.1 Q2 | H p4 | Exam marks | Type of data: categorical, ranked, continuous or discrete | Multiple choice | Marks, not grades | GCSE (J) | D, discrete |
| H Ex15.1 Q7(i) | H p5 | Multiple bar chart of exam entries, seven subjects, 2005 and 2015 | Name of the graph | - | - | GCSE (J) | Multiple (dual) bar chart |
| H Ex15.2 Q1 | H p9 | Median, range, mode, interquartile range, mean | Which measure spread and which central tendency | - | - | GCSE (J) | Spread: range, IQR. Central: median, mode, mean |
| H Ex15.2 Q2 | H p9 | Median, IQR, mode, mean | Which is not resistant to extreme values | Multiple choice | - | GCSE (J) | D, the mean |
| H Ex15.4 Q6E | H p29 | As H Ex15.4 Q6A | True, false or uncertain: each dot stands for the same number of people | Give a reason | A dot is a country | GCSE (J) | False |
| H DP10 | H p30 | Premier League table with nine columns | Types of the nine variables | Discussion point | Ranked, categorical, discrete | GCSE (J) | Place ranked; team categorical; the other seven discrete |
| H Ex15.5 Q7B | H p36 | As H Ex15.5 Q7A | True, false or uncertain: the homicide data are bivariate with both variables random | Give a reason | Year is a controlled variable | GCSE (J) | False: year is not random |
| H Ex15.6 Q5(iii)(b) | H p41 | As H Ex15.6 Q5(i) | What to call that mark | - | - | AS | An outlier |

## Investigations, sources and conclusions from data

Rows: 37.

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H Ex15.1 Q5(iii) | H p5 | As H Ex15.1 Q5(i); primary education universal since 1950 | How provision changed over the period, with reasons | Open | Inference beyond the chart | GCSE (J) | Money has spread to secondary and tertiary education, suggesting more pupils stay on; spending is not the same as pupil numbers |
| H Ex15.1 Q8A | H p6 | Three pie charts of UK households (type, housing status, sex) with 62 million people in 26.5 million households | True, false or uncertain: most households include two adults | Give a reason | Sectors must be added | GCSE (J) | True: the four two-adult sectors total about 55% |
| H Ex15.1 Q8B | H p6 | The same | True, false or uncertain: the population is split about equally by sex | Give a reason | Direct reading | GCSE (J) | True |
| H Ex15.1 Q8C | H p6 | The same | True, false or uncertain: most people own their houses outright | Give a reason | Chart counts households, not people | GCSE (J) | False (J), or uncertain: about a third of households own outright, and the chart does not count people |
| H Ex15.1 Q8D | H p6 | The same | True, false or uncertain: about 2 million men over 65 live alone | Give a reason | Sex of that sector not given | GCSE (J) | Uncertain: single 65+ households are about 14% (3.8 million), not split by sex |
| H Ex15.1 Q8E | H p6 | The same | True, false or uncertain: about a third of two-adult households with children own outright | Give a reason | No cross-tabulation | GCSE (J) | Uncertain: the charts do not link household type to housing status |
| H Ex15.1 Q9 | H p6 | Cycling accidents data set (93 records) | Chart the times of day in several ways, judge which helps and which misleads | Technology; data set | Times need cleaning first | GCSE (J) | Open. Busiest hours 8 to 9 am (19 records), 10 to 11 am (12) and 3 to 6 pm; two times blank and several lack am or pm |
| H Ex15.1 Q10 | H p6 | A large data set of the reader's choice | Draw at least six kinds of chart; effect of colour and 3D; find a misleading one | Technology | Open investigation | GCSE (J) | Open |
| H Ex15.2 Q3(v) | H p10 | As H Ex15.2 Q3(i) | Suggest a reason for (a) borough differences, (b) sex differences | Open | Causes outside the data | GCSE (J) | (a) for example wealth, health care, housing. (b) for example behaviour, work, biology |
| H Ex15.2 Q4(iii) | H p10 | As H Ex15.2 Q4(i), with a traffic-light table: salt high over 1.5 g, low 0.3 g or less | Are the cereals healthy in salt, with evidence | - | Judge against given bands | GCSE (J) | None high; 2 of 45 low (0.23, 0.28); 43 in the middle band, so mostly "eat with caution" |
| H Ex15.2 Q5(ii) | H p11 | As H Ex15.2 Q5(i) | Why methods C and D agree | Explain | Ranking keeps order | GCSE (J) | The median rank belongs to the median time, and ranking preserves order |
| H Ex15.2 Q5(iii) | H p11 | The same | Which method is fairest, with reasons | Judgement | Effect of one slow runner | GCSE (J) | Open: total time counts every second; medians ignore the 42.56 |
| H Ex15.2 Q8 | H p12 | Cycling data set | Sample 15 ages; median and quartiles by hand, graphical calculator and spreadsheet; find the spreadsheet's quartile method | Technology; data set | Calculator statistics; quartile conventions compared | AS | Depends on the sample. Whole data set after cleaning (91 ages): median 22, quartiles 13 and 45 by halves, 13 and 44.5 by spreadsheet interpolation |
| H Ex15.2 Q10 | H p12 | A large data set of the reader's choice | Compare two subsets by median and quartiles | Technology | Open | GCSE (J) | Open |
| H Ex15.3 Q4(iii) | H p17 | As H Ex15.3 Q4(i) | Which the bowler would quote to friends | - | Choosing an average to persuade | GCSE (J) | The mode, 4 (the larger) |
| H Ex15.3 Q5(i) | H p17-18 | Fledglings of 12 female birds (0:5, 2:1, 3:1, 4:2, 5:3) and four modelling assumptions | Show the assumptions lead to a falling population | Assumptions given | Mean used in a model | GCSE (J) | 28/12 fledglings, half female, quarter survive, three breeding years: 0.875 daughters per female, below 1 |
| H Ex15.3 Q5(ii) | H p18 | The same | Is this good evidence against insecticide; three comments | - | Limits of a small observational study | GCSE (J) | No: 12 birds, one wood and season, no comparison, cause not tested, assumptions unchecked |
| H Ex15.3 Q6(i) | H p18 | A shoe shop ordering sizes | Which average and why | - | - | GCSE (J) | The mode: the size most often bought |
| H Ex15.3 Q6(ii) | H p18 | Investigating student heights | Method, collection sheet and issues | Open (sampling design, overlaps K) | Design of data collection | GCSE (J) | Open: sample the college fairly, record height and sex, consistent units and measuring method |
| H Ex15.3 Q7(ii) | H p18 | As H Ex15.3 Q7(i)(a) | Which is more representative of a typical person | - | - | GCSE (J) | The weighted mean |
| H Ex15.3 Q9(iv) | H p19 | As H Ex15.3 Q9(i) | Which of mode, median, mean is most representative | Explain | Median and mode are 0 | GCSE (J) | The mean: mode and median are 0 and say nothing about the deaths |
| H Ex15.3 Q10A | H p19 | Eggs a day from 8 hens over a year, frequencies by season | True, false or uncertain: one hen never laid | Give a reason | No day with 8 eggs | GCSE (J) | Uncertain: 8 never occurs, but that does not identify any hen. The question announces five statements and lists four (H-D17) |
| H Ex15.3 Q10B | H p19 | The same | True, false or uncertain: days are missing | Give a reason | Add the columns | GCSE (J) | False: 90 + 92 + 92 + 91 = 365 |
| H Ex15.3 Q12 | H p19 | A large data set of the reader's choice | Mean, median, mode for variables; which is best, always or never useful | Technology | Open | GCSE (J) | Open |
| H Ex15.4 Q5(iii) | H p29 | As H Ex15.4 Q5(ii); a clinic is chosen | What other data would support funding | Open | Further data | GCSE (J) | For example gestation, mothers' health, outcomes of light babies, costs |
| H Ex15.4 Q6A | H p29 | Dot plot of mobile phone accounts per 100 people in 189 countries | True, false or uncertain: figures were rounded to the nearest 10 | Give a reason | Stacks at multiples of 10 | GCSE (J) | Uncertain: grouped to tens, but by rounding or otherwise cannot be told (J) |
| H Ex15.4 Q6D | H p29 | The same | True, false or uncertain: multiple accounts are partly parents holding children's accounts | Give a reason | Cause not in data | GCSE (J) | Uncertain |
| H Ex15.4 Q7 | H p30 | Cycling data set, accident times | Histograms with different classes; weekdays against weekends; school holidays | Technology; data set | Class width choice | GCSE (J) | Open; morning and late afternoon peaks appear with 1 or 2 hour classes |
| H Ex15.5 Q7A | H p36 | Homicides 1900-1910 and 1990-2000 and four census populations, England and Wales | True, false or uncertain: the chance of being a victim rose from 1.05e-5 (1901) to 1.42e-5 (1991) | Give a reason | Rate from two tables | GCSE (J) | True (J): 341/32 528 000 = 1.05e-5 and 725/50 954 000 = 1.42e-5 |
| H Ex15.5 Q7C | H p36 | The same | True, false or uncertain: the populations could be from the census | Give a reason | Census years | GCSE (J) | True: 1901, 1911, 1991 and 2001 are census years |
| H E15.5(ii) | H p39-40 | As H E15.5(i) | What the inspector should report | Worked example | Bimodal shape | AS | Two clusters and a large spread: something is wrong in production, to be investigated |
| H Ex15.6 Q8 | H p42 | Rule of thumb for a Normal distribution: 68%, 95%, 99.75% within 1, 2, 3 sd | Check it on the male patient data | Read areas | Model against data | AS | About 69%, 95% and 99%: close for 1 and 2 sd, a longer tail at 3. The 99.75% should be about 99.7% (H-D15) |
| H Ex15.6 Q10 | H p43 | A large data set of the reader's choice, a roughly symmetrical variable | Check the 68-95-99.75 figures | Technology | Open | AS | Open |
| HR R.1 Q2(iv) | HR p8 | As HR R.1 Q2(i) | Mode or modal group more representative | Judgement | - | GCSE (J) | Modal group |
| HR R.1 Q2(vi)(b) | HR p9 | The same | Why these are not mean GDP per person; which means would be | Explain | Weighting by population | GCSE (J) | Each country counts once; weight by population |
| HR R.1 Q5D | HR p9 | As HR R.1 Q4(i) | True, false or uncertain: the smaller countries won none | Give a reason | No size data | GCSE (J) | Uncertain |
| HR R.1 Q9 | HR p10 | Cycling data set, 13 fields | Which fields suit an average, and which average | Technology; data set | Type of data decides | GCSE (J) | Age (median), distance (median), nights (median or mode; the mean is pulled by 40), time of day (mode or median), day and month (mode); names, cause, injuries and officer number no average |

# K statistical sampling: Hodder chapter rows

Status: built by agents from page images; audited twice by agents (round 2 found no blocker); round 2 fixes not rechecked; not independently approved.

Row rules, source codes, level tags and counts: [cases.md](cases.md). Printed defects: [books-notes.md](books-notes.md). Questions are described in our own words.

H14 = Year 1 chapter 14; HR = Year 2 review chapter "Working with data" (sampling and data collection only; its other questions are listed in [coverage.md](coverage.md)).

## Planning an investigation and collecting information

Rows: H14 4, HR 4 (total 8).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 WE1 | H14 p1-2 | A reporter must write about child cycling accidents in a town | Turn the problem into questions and decide which fields to record (worked in the text) | Worked illustration, not numbered (J) | Stage 1 of the problem solving cycle | GCSE (J) | Two questions (how dangerous; which ages are at risk) and 12 fields, with name counted once. Print right as a plan. Accident records alone cannot measure how dangerous cycling is: there is no count of cyclists or distance ridden (J) |
| H14 WE2 | H14 p2 | Police and hospital records of the past year | Collect the data (worked) | Worked illustration (J) | Existing records, not a fresh survey | GCSE (J) | 93 records of reported accidents. The data set has 93 rows (checked). Unreported accidents are missed (J) |
| H14 Ex14.1 Q11 | H14 p7 | The investigation | What other data would have been sensible to collect? | Open | Data needed to answer the question | GCSE (J) | Numbers, ages and distances of cyclists; road, weather and light conditions; speeds; severity; earlier years; other towns |
| H14 DP4c | H14 p7 | The same poll | People were asked who would be best, not how they would vote: does it matter? | Discussion | Relevance of the question | GCSE (J) | Yes: the two answers can differ. Ask who they intend to vote for |
| HR T1 | HR p12 | A complaint about an overcrowded train; one coach of 58 seats can be added to 200, for the whole daily journey | What should the company do? (problem specification) | Opening question of a long task | Decide what must be found out | GCSE (J) | First find how full the train is on each of the four stages on typical days (J) |
| HR T2a | HR p13 | The same | Advise on the number of observations | Open | Sample size | GCSE (J) | For example every weekday for at least four weeks: 20 days, 80 stage counts (J) |
| HR T2b | HR p13 | The same | Advise on when to observe | Open | Timing | GCSE (J) | All five weekdays, over several weeks and seasons; avoid holidays and strike days (J) |
| HR T2c | HR p13 | The same | Advise who should collect the counts | Open | Suitable collector | GCSE (J) | Someone free to count, or automatic counters; the train manager cannot count reliably in a crowd (J) |

## Cleaning data: outliers, errors and missing values

Rows: H14 8, HR 2 (total 10).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 WE3 | H14 p3 | 92 recorded ages including 88 and 138 | Decide what to do with the two outliers (worked) | Worked illustration (J) | One outlier kept as genuine, one rejected as false | AS (J) | Keep 88; remove the whole record with 138, so 93 records become 92. Counts checked. The other fields of that record are thrown away too (J) |
| H14 WE4 | H14 p3 | One age not recorded | Handle the missing value (worked) | Worked illustration (J) | Drop from one field only | AS (J) | 91 usable ages; the record stays, so 92 records. Right (checked) |
| H14 WE5 | H14 p3 | Two ages recorded as 6.5 and 8.5 | Make the format consistent (worked) | Worked illustration (J) | Completed years, so round down | AS (J) | 6 and 8. Right |
| H14 DP1 | H14 p3 | The decision to remove the record with age 138 | Do you agree? | Discussion | Judging a cleaning decision | AS (J) | Agree 138 cannot be true. The alternative, consistent with H14 WE4, is to treat the age as missing and keep the rest of the record (J) |
| H14 Ex14.1 Q1 | H14 p6 | The words outlier and error | State the difference | - | Definitions | AS (J) | An outlier is far from the bulk and may be true; an error is a wrong value and need not be extreme |
| H14 Ex14.1 Q2 | H14 p6 | Four ages for a cyclist: 8 and five sevenths, 6, 95, 3 | Which would you call an error? | Multiple choice | Impossible form against extreme but possible values | AS (J) | A (J): ages are kept in completed years, so sevenths are not a credible entry. 95 and 3 are extreme but possible. No key is printed, and the worked text treats 6.5 as a format to round, so "error" is a judgement |
| H14 Ex14.1 Q3 | H14 p6 | The full data set (93 records) | Find outliers, anomalies and wrong entries, decide what to do, and save a clean copy | Spreadsheet expected; uses the cycling data set | Open-ended cleaning of every field | AS (J) | Found: age 138; ages 6.5 and 8.5; 1 age, 3 distances, 1 night count, 8 helmet, 1 cause, 2 time, 1 day and 2 month entries blank; distances "outside", "own home" ("at home" in the Year 2 table) and 0 m; 115 km and 75 km (the second for a five-year-old); mixed units; nights "none" and 40; two "unreadable" injuries; mixed time formats; shortened or misspelled days and months; three officer numbers used once that look like mistypes (54211, 79264, 79655). One way: drop the 138 record (92 left), blank what cannot be trusted, convert to km and 24-hour time (J) |
| H14 Ex14.1 Q4(viii) | H14 p7 | The helmet and officer fields | Did every police officer record helmet use? | Spreadsheet expected; uses the cycling data set | Finding a pattern in missing data | GCSE (J) | No. 8 blanks: all 6 records of officer 39014, and one each from two other officer numbers |
| HR R.1 Q8 | HR p10 | The cycling data set (93 records, 13 fields) | Say what cleaning means and find cases needing it | Spreadsheet (technology icon) | Same task as H14 Ex14.1 Q3 | AS (J) | Dealing with outliers, errors, missing entries and formats; cases as listed at H14 Ex14.1 Q3, plus, in the sex field that only the Year 2 table has, one blank record and one that pairs a usually male first name with F (the record with 8 nights in hospital; a likely planted anomaly, J) |
| HR T3 | HR p13 | Counts on four stages for ten weekdays (one cell says too crowded, one a dash, one row all 90, one 12) | Clean the data and explain each decision | The presenting part of the same section is listed under L | Suspicious rather than impossible values | AS (J) | Drop the first Wednesday (four identical 90s); treat the crowded count as over 200 and its neighbour as missing; 12 is probably 112, or drop it (J). Table values checked on a zoomed image |

## Summaries and diagrams from a data set

Rows: H14 17, HR 0 (total 17).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 WE6 | H14 p4 | The 91 cleaned ages | Display them in an ordered stem-and-leaf diagram and read off facts (worked) | The book notes stem-and-leaf is not in the AQA specification | Youngest, mode, counts in age bands | GCSE (J) | Checked against the raw list: 91 leaves; youngest 5; mode 9 (6 times); 14 under 10; 39 under 20; 16 in their 20s; 14 in their 60s. All print right |
| H14 Ex14.1 Q4(i) | H14 p6 | Cleaned data | Average age of the cyclists | Spreadsheet expected; uses the cycling data set | Choice of average not stated | GCSE (J) | Mean 29.7 years (2702 / 91), median 22, mode 9 |
| H14 Ex14.1 Q4(ii) | H14 p6 | Cleaned data | How many children were involved? | Spreadsheet expected; uses the cycling data set | "Child" not defined | GCSE (J) | 34 under 18 (28 under 16), out of 91 known ages |
| H14 Ex14.1 Q4(iii) | H14 p6 | Cleaned data | Average distance from home | Spreadsheet expected; uses the cycling data set | Units and doubtful values change the answer | GCSE (J) | 89 distances (outside or at home taken as 0): mean 5.4 km, median 2.0 km; without 115 km and 75 km the mean is 3.3 km. No single answer |
| H14 Ex14.1 Q4(iv) | H14 p6 | Cleaned data | Percentage of accidents no more than 1 km from home | Spreadsheet expected; uses the cycling data set | Miles must be converted | GCSE (J) | 30 of 89 = 33.7% (30 of 92 = 32.6%). Nine entries of 1 mile fall just outside |
| H14 Ex14.1 Q4(v) | H14 p6 | Cleaned data | Percentage involving a motor vehicle | Spreadsheet expected; uses the cycling data set | Needs a judgement on each cause text | GCSE (J) | 44 of 92 = 47.8% (45 = 48.9% if the wing mirror entry is a car) (J) |
| H14 Ex14.1 Q4(vi) | H14 p6 | Cleaned data | Percentage that led to a night in hospital | Spreadsheet expected; uses the cycling data set | 1 night count blank | GCSE (J) | 34 of 91 = 37.4% (34 of 92 = 37.0%) |
| H14 Ex14.1 Q4(vii)(a) | H14 p6-7 | Cleaned data | Percentage of under-18s wearing a helmet | Spreadsheet expected; uses the cycling data set | 4 of the 34 not recorded | GCSE (J) | 25 of 34 = 73.5% (25 of 30 recorded = 83.3%) |
| H14 Ex14.1 Q4(vii)(b) | H14 p6-7 | Cleaned data | Percentage of those aged 60 or more wearing a helmet | Spreadsheet expected; uses the cycling data set | All recorded | GCSE (J) | 4 of 15 = 26.7% |
| H14 Ex14.1 Q6(i) | H14 p7 | Ages | Draw a suitable diagram with software | Spreadsheet expected; uses the cycling data set | Grouped numerical data | GCSE (J) | Histogram or frequency diagram of age groups: most in the teens, a second group in the 60s |
| H14 Ex14.1 Q6(ii) | H14 p7 | Nights in hospital | Draw a suitable diagram | Spreadsheet expected; uses the cycling data set | Discrete, very skewed | GCSE (J) | Vertical line chart: 0:57, 1:23, 2:5, 3:2, 5:2, 8:1, 40:1; 1 blank |
| H14 Ex14.1 Q6(iii) | H14 p7 | Day of the week | Draw a suitable diagram | Spreadsheet expected; uses the cycling data set | Categorical; spellings must be cleaned first | GCSE (J) | Bar chart: Mon 18, Tue 21, Wed 14, Thu 8, Fri 10, Sat 12, Sun 8; 1 blank |
| H14 Ex14.1 Q6(iv) | H14 p7 | Month | Draw a suitable diagram | Spreadsheet expected; uses the cycling data set | Categorical in time order | GCSE (J) | Bar chart Jan to Dec: 6, 6, 7, 8, 11, 13, 3, 13, 7, 5, 8, 3; 2 blank |
| H14 Ex14.1 Q6(v) | H14 p7 | Time of day | Draw a suitable diagram | Spreadsheet expected; uses the cycling data set | Mixed formats; grouping chosen by the solver | GCSE (J) | Bands from 06:00 in threes: 30, 20, 6, 26, 5, 3; 2 blank. Nine times have no am or pm and are read as daytime (J) |
| H14 Ex14.1 Q7 | H14 p7 | The five diagrams of Q6 | One important feature shown by each | - | Interpretation | GCSE (J) | Ages: two clusters (school age and 60s). Nights: mostly none, one extreme 40. Days: Monday and Tuesday highest. Months: May, June, August highest. Times: morning and late afternoon peaks |
| H14 Ex14.1 Q8 | H14 p7 | Free-text causes and injuries | Suggest classes for them and ways to display the classes | Open | Turning text into categories | AS (J) | Causes: motor vehicle, cyclist or pedestrian, object or road surface, bike fault, fall, rider action, unknown. Injuries: head, fracture, cut or bruise, sprain, dislocation, other. Bar charts; one cyclist can have several injuries, so not a pie chart (J) |
| H14 Ex14.1 Q9 | H14 p7 | The task: dangers of cycling, especially for children | Choose calculations and diagrams | Open; spreadsheet | Comparing groups | GCSE (J) | For example by age group (under 18, 18-59, 60 and over): numbers 34, 42, 15; nights in hospital 14 of 34, 13 of 41, 7 of 15; helmet use. Comparative bar charts. None of this gives a risk per cyclist (J) |

## Claims and conclusions from data

Rows: H14 5, HR 2 (total 7).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 DP2 | H14 p5 | A newspaper editorial built on the data: 60% of cyclists in accidents are children or senior citizens; 80% of accidents within 1500 m of home; the council does nothing | Is it fair, and is there evidence for it? | Discussion | Testing percentage claims against the data | GCSE (J) | Not fair. 60%: under 18 or 60 and over is 49 of 91 (54%); only counting under 20 as children gives 54 of 91 (59%). 80% within 1500 m: 33 of 89 recorded distances (37%), so false. Nothing in the data is about the council, and no death is recorded |
| H14 Ex14.1 Q5 | H14 p7 | Claim: to the nearest whole number the average police officer is number 67591 | Is the claim right? | Spreadsheet expected; uses the cycling data set | Averaging labels | GCSE (J) | The arithmetic is right for the cleaned data (6218392 / 92 = 67591.2; all 93 rows give 67716.7), but officer numbers are labels, so a mean of them means nothing |
| H14 Ex14.1 Q10 | H14 p7 | The findings | What should the supporting article say? | Open; technology badge | Writing a conclusion | GCSE (J) | Quote checked figures, say how the data were cleaned, and make no claim about risk without numbers of cyclists (J) |
| H14 DP3 | H14 p7 | A poll of 30 voters, 15 choosing one of five candidates, on who would make the best MP | Does it mean that candidate will be elected? | Opening question in the text | Judging a headline | GCSE (J) | No: tiny sample, selection not stated, wrong question, and opinions can change |
| H14 Ex14.2 Q12 | H14 p14 | Free samples offered on the current product; just over 5000 asked, 1235 replied: 1003 much better, 150 about the same, the rest worse. Claim: over 90% prefer the new product | How is the claim justified, and what are the issues? | - | Which denominator; self-selection | GCSE (J) | Rest = 82. 1003/(1003+82) = 92.4% of those with a preference; 1003/1235 = 81.2% of replies; 1153/1235 = 93.4% found it no worse. Issues: self-selected users of the old product, about a quarter replied, no blind comparison, firm collects its own data |
| HR R.1 Q11 | HR p10 | The same data | How would you compare serious-accident risk for young and older people? | Technology icon | No exposure data | GCSE (J) | Define serious; risk needs numbers or distances cycled by age. The data only compare severity among accidents: nights in hospital 14/34 under 18, 13/41 aged 18-59, 7/15 aged 60 and over (J) |
| HR T4 | HR p13 | The cleaned counts and the background facts | State what the company should do | Open | Recommendation from two weeks of data | GCSE (J) | C to D: 8 clean counts, mean 224.1, 7 over 200 seats, maximum 252, so 258 seats would do unless the uncounted Thursday was higher (J). Other stages are mostly under half of 258, so a fifth coach is poor value there; also ask the other firm to stop its 17:28 fast train at D (J) |

## Population, sample and bias

Rows: H14 5, HR 2 (total 7).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 DP4a | H14 p7 | The same poll | How was the sample chosen; is it representative? | Discussion | Selection method | GCSE (J) | Not stated, so it cannot be judged representative |
| H14 DP4b | H14 p7 | The same poll | Was the sample large enough? | Discussion | Sample size | GCSE (J) | No: 30 people split among five candidates (the text suggests over 1000 is common for polls) |
| H14 DP5a | H14 p8 | 361 letters from constituents on a proposed law, 309 in support | Identify population, sample and likely bias | Discussion | Self-selected sample | GCSE (J) | Population: the constituents. Sample: the 361 writers. Bias: only those who chose to write, likely with strong views (309/361 = 85.6% says little about all) |
| H14 DP5b | H14 p8 | 500 home addresses in a city, visited by interviewers in weekday working hours, about home bread baking | Identify population, sample and likely bias | Discussion | Time-of-visit bias | GCSE (J) | Population: households in the city. Sample: the 500 addresses (in effect those who answer). Bias: people out at work are missed; those at home may bake more (J) |
| H14 Ex14.2 Q6(iii) | H14 p13 | The same | Comment on the number surveyed | - | Sample size | GCSE (J) | 160 answers if nobody is asked twice (4 x 40). Fairly small; equal men and women may not match the shoppers (J) |
| HR DP1 | HR p1 | A six-question checklist for sampling | Give examples where the answer is no | Discussion | Recall of each kind of fault | GCSE (J) | Relevant: asking who is best, not how they will vote. Unbiased: timing only a hockey team to estimate young women's times. Distortion: a leading question. Collector: a teacher asking about smoking. Size: 30 people for five candidates. Procedure: a weekday high street |
| HR T2d | HR p13 | The same | Report possible causes of inaccuracy or bias, and how they relate to the timescale | Open | Bias over time | GCSE (J) | Crowding, guesses, unusual days, season, weather, delays; a short study misses seasonal change |

## Naming a sampling method, and whether it is simple random

Rows: H14 9, HR 0 (total 9).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 DP6a | H14 p10 | 20 classes of 30; one student drawn at random from each | Why is this not simple random sampling? | Discussion | Equal chances but not all samples possible | AS | Each student has chance 1/30, but two from one class can never both be chosen |
| H14 DP6b | H14 p10 | Every name in the school on a slip, shaken in a box, 20 drawn | Is this a simple random sample? | Discussion | Physical random draw | AS | Yes, if well mixed and drawn without replacement: all sets of 20 equally likely |
| H14 Ex14.2 Q3 | H14 p12 | Spreadsheet items: first chosen at random is 47, then 97, 147, 197 ... | Name the method | - | Fixed step of 50 | AS | Systematic sampling |
| H14 Ex14.2 Q4(i) | H14 p12 | 2500 numbered students; a four-digit random number r from the calculator; take the integer part of 2500r; repeat to 100 names | Name the procedure | - | Random numbers from a calculator | AS | Intended: simple random sampling, ignoring repeats. As described it is not: the integer part runs from 0 to 2499, so student 2500 can never be picked and 0 matches nobody (H-D3). Add 1 to the integer part |
| H14 Ex14.2 Q5(i) | H14 p12 | 4 streets of a town at random, then 15 random houses in each | Name the procedure | - | Random groups then random members | AS | Cluster sampling (two stages) |
| H14 Ex14.2 Q5(ii) | H14 p12 | The same | Is it a simple random sample? | - | Restriction on possible samples | AS | No: a set of houses spread over more than four streets can never be chosen |
| H14 Ex14.2 Q6(i) | H14 p12-13 | Four students each question 20 women and 20 men about fashion, then stop | Name the procedure | - | Quotas with free choice | AS | Quota sampling |
| H14 Ex14.2 Q6(ii) | H14 p13 | The same | Is it a simple random sample? | - | Interviewer choice | AS | No: the interviewers choose whom to ask |
| H14 Ex14.2 Q9(ii) | H14 p13 | The same | How to choose them, and the name of the procedure | - | Random within each group | AS | Random numbers within each type: stratified (proportional) sampling |

## Definitions, advantages and disadvantages of methods

Rows: H14 4, HR 0 (total 4).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 Ex14.2 Q1 | H14 p12 | Opportunity against simple random sampling | Advantages of opportunity sampling | - | Practical advantages | AS | Quick, cheap, easy; needs no sampling frame |
| H14 Ex14.2 Q2 | H14 p12 | Four options: a cluster, a sampling frame, clean data, a calculator | What is needed for a simple random sample? | Multiple choice | Requirement of the method | AS | B, a sampling frame |
| H14 Ex14.2 Q11 | H14 p14 | Canteen survey: (i) every 25th student on an alphabetical list; (ii) 50 volunteers; (iii) students as they enter the canteen; (iv) random from first and second year lists in proportion | Name each method and give advantages and disadvantages | One ask, four methods | Comparing methods in one context | AS | (i) systematic: easy and spread out; needs a list, not simple random. (ii) self-selecting: easy and willing; strong opinions over-represented. (iii) opportunity: quick, reaches users; misses non-users and other times. (iv) stratified: both years in proportion; needs lists and more work |
| H14 Ex14.2 Q13(ii) | H14 p14 | The same | Name the method and give two advantages here | - | Systematic in time | AS | Systematic. Simple to carry out; spread evenly over every line, shift and day. A fault that repeats hourly could be missed or always hit (J) |

## Sampling fraction and stratified numbers

Rows: H14 7, HR 0 (total 7).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 Ex14.2 Q4(ii) | H14 p12 | 100 of 2500 | Sampling fraction | - | Definition applied | AS (J) | 100/2500 = 1/25 (4%) |
| H14 Ex14.2 Q8(i) | H14 p13 | Year groups of 140, 140, 100, 100, 120; 60 questionnaires; stratified | Sampling fraction | - | Total first | AS (J) | 60/600 = 1/10 |
| H14 Ex14.2 Q8(ii) | H14 p13 | The same | Number from each year | - | Whole-number answers | AS (J) | 14, 14, 10, 10, 12 (total 60) |
| H14 Ex14.2 Q9(i) | H14 p13 | 280 light vans, 21 company cars, 5 large-load vehicles; fraction 1/10, each type in proportion | Number of each type to inspect | - | Non-whole quotas, one exactly 0.5 | AS (J) | 28; 2.1 so 2; 0.5 so 0 or 1. Take 1 so that type is seen: 31 in all (306/10 = 30.6). The exact half is not settled by the question (J) |
| H14 Ex14.2 Q10(i) | H14 p13 | Village of 640 in six age bands (38, 82, 108, 204, 180, 28); sample of 80 | Overall sampling fraction | - | - | AS (J) | 80/640 = 1/8. Bands total 640 (checked) |
| H14 Ex14.2 Q10(ii) | H14 p13-14 | The same | Approximate number from each age band in a stratified sample | - | Four bands give an exact half | AS (J) | Exact 4.75, 10.25, 13.5, 25.5, 22.5, 3.5. Rounding every half up gives 82; two halves must go down to give 80, e.g. 5, 10, 14, 26, 22, 3 |
| H14 Ex14.2 Q13(i) | H14 p14 | Five production lines of 100 000 chips a week; the first chip of each hour from each, 24 hours a day, 7 days | Sampling fraction | - | Count the hours | AS (J) | 5 x 24 x 7 = 840 of 500 000 = 21/12500 = 0.168% |

## Designing or choosing a sampling strategy

Rows: H14 6, HR 1 (total 7).

| ID | Page | Given | Asked | Conditions | What differs | Level | My result |
|---|---|---|---|---|---|---|---|
| H14 P1 | H14 p10 | A poll of voting intentions in a by-election | How would you choose whom to ask? (asked in the text, then discussed) | Prompt in the text | Sampling frames and biased shortcuts | AS | The text rejects a morning high street (too many not in work) and a telephone directory (ex-directory and mobile-only people). Better: a random or stratified sample from the electoral register (J) |
| H14 Ex14.2 Q7 | H14 p13 | Ten studies: (i) children per family on an estate; (ii) late trains; (iii) households with two or more cars; (iv) constituents on solar farms; (v) people wearing spectacles; (vi) cars with worn tyres; (vii) dog owners without microchips; (viii) speeds in a motorway outside lane; (ix) friends of 18-year-old boys; (x) homework hours in a large school | Identify a suitable sampling procedure for each | Open; one ask repeated | Choice depends on whether a frame exists | AS | Suggestions (J): (i) simple random or systematic from an address list; (ii) systematic or stratified by time of day over scheduled services; (iii) stratified by area from addresses; (iv) stratified or quota by area and age, from the electoral register; (v) opportunity or systematic (every nth passer-by) at several places and times; (vi) systematic checks at several sites; (vii) cluster by areas, or random households; (viii) systematic (every nth car) at several sites and times; (ix) cluster of colleges, or quota; (x) stratified by year group from the roll |
| H14 Ex14.2 Q14 | H14 p14 | Estimating the life of strip lights | Devise, name and describe a sampling strategy | Open | Testing destroys the item | AS | For example systematic: every nth tube over several weeks of production, run to failure (J) |
| H14 Ex14.2 Q15 | H14 p14 | Damaged trees in a large forest, with a map | Suggest how to sample | Open | Map grid as sampling frame | AS | Number grid squares, choose squares at random, count damaged trees in each and scale up: cluster sampling (J) |
| H14 Ex14.2 Q16 | H14 p14 | Staff views on free parking permits or paid public transport; 100 spaces, more staff than spaces | How would you survey them? | Open | Small population | AS | A census of staff is practical; otherwise stratify by how they travel and full or part time (J) |
| H14 Ex14.2 Q17 | H14 p14 | Student concern about study space | Describe how you would survey for a majority view | Open | Avoiding strong-opinion bias | AS | Stratified random sample by year group from the college roll, neutral questions, follow up non-replies (J) |
| HR R.1 Q10 | HR p10 | Case studies wanted on 12 of the cyclists | What sort of sample would you advise? | Technology icon | Case studies, not estimates | AS | Choose for variety of age, sex and cause among those willing (quota or judgement; chapter 14 allows opportunity samples for case studies). If stratified by age (under 18, 18-59, 60 and over: 34, 42, 15): 4, 6, 2 (J) |

# E radian measure: the combined textbook

Status: Textbook knowledge base built and audited by agents from page images; both audit rounds applied, no blockers found in either; not independently approved. Textbooks only: no exam record.

This is the readable account of the topic, put together from two textbook chapters and one practice sheet with its solutions. Lookup tables, counts, diagrams and printed defects are in [catalogues.md](catalogues.md). The individual questions are in [cases.md](cases.md).

**Citations.** `C` = Cambridge Year 2 chapter 7, `H` = Hodder Year 2 chapter 2, `HQ` = Hodder exam practice for that chapter, `HS` = its solutions. `C p25` is a PDF page. `C Ex7D Q13` or `HQ Q12(i)` is a row of cases.md. Codes such as `C-D6` or `H-D7` are printed defects ([books-notes.md](books-notes.md)). **(J)** marks a judgement or grouping made here, not something a source prints.

## 1. What the topic is

A radian measures an angle by the length of arc it cuts off. With that unit, arc length and sector area become the short formulae rθ and ½r²θ, the trigonometric graphs have periods 2π and π, and for small angles sin θ and tan θ are close to θ. The two chapters gather different things under this heading:

| Part | Cambridge ch. 7 | Hodder ch. 2 |
|---|---|---|
| Radians, conversion, exact values, graphs, symmetry | yes | yes |
| Arcs, sectors, segments | yes | yes |
| Small-angle approximations | yes | yes |
| Inverse functions, solving equations, modelling | yes | no section (graphical solving in H Ex2.1 Q7-8; unknown angles in a stated interval by symmetry in Ex2.1 Q1 and Q10; an approximate root in Ex2.3 Q7; equations on the HQ sheet, Q1, Q8 in degrees and Q9) |

### 1.1 AS and A level

The wording below is the statement summary in the repository's [chapter index](../../chapters.json), chapter E "Trigonometry", quoted by reference. It is a summary; the AQA specification itself holds the exact wording and was not one of the sources for this folder.

| Ref | In AS | Added at A level |
|---|---|---|
| E1 | "Use sine, cosine and tangent for general angles, the sine and cosine rules and the trigonometric area formula." | "Use radians, arc lengths and sector areas." |
| E2 | nothing (no AS page) | "Apply small-angle approximations for sine, cosine and tangent in radians." |
| E3 | "Work with the graphs, symmetry and periods of sine, cosine and tangent." | "Use exact values for standard angles and their multiples where defined." |
| E4 | nothing (no AS page) | "Use reciprocal and inverse trigonometric functions, their graphs, domains, ranges and connections to sine, cosine and tangent." |
| E5 | "Express tangent as sine divided by cosine and use sin²θ + cos²θ = 1." | identities for secant and cosecant (not in this topic) |
| E7 | "Solve trigonometric equations over an interval, including quadratics and multiple angles." | nothing listed |
| E9 | nothing (no AS page) | "Apply trigonometry in context, including vectors, motion and forces." |

So, resting on that wording: **radians, arc length, sector area, small-angle approximations and inverse functions are A level, not AS.**

Beyond the wording (J):

- Segments, chords and composite regions are not named. They combine the A level line of E1 (radians, arcs, sectors) with its AS line (cosine rule, ½ab sin C).
- Graphs and equations are in AS through E3 and E7; written in radians they need the A level line of E1.
- Trigonometric modelling (tides, wheels, springs) is read here as E9 with E3; changing period and amplitude is also a graph transformation (chapter B).
- **Owner's decision (given in conversation, 31 December 2026; not specification wording):** all exact values of sin, cos and tan in degrees up to 90° are known from GCSE (past 90° is new in AS). Radian measure is not taught until A2 (the second year), so exact values in radians are A level. The E3 row above quotes the index's own words, which do not separate degrees from radians.

## 2. The ideas, in the order students meet them

The order is Cambridge's (J). Hodder runs: radians, conversion, graphs, quadrant signs; then arcs, sectors, segments; then small angles.

### 2.1 What a radian is

- Cambridge (p2): on a circle of radius 1, the angle in radians **is** the arc length moved. A full turn is the circumference, so 2π radians.
- Hodder (p2): **1 radian** is the angle at the centre when the arc equals the radius, about 57.3°. It may be written 1ᶜ. The circumference 2πr then gives 2π radians in a turn.
- Common angles are kept as multiples of π; decimals are also used (C p2). Hodder: an angle written as a multiple of π is assumed to be in radians (p3). A radian value need not contain π (C Ex7A Q4; H Ex2.1 Q3).
- Hodder also mentions gradians (p2) and angular mils (p1, p3) as other units.

### 2.2 Converting and placing angles

- Degrees to radians: multiply by π/180. Radians to degrees: multiply by 180/π (C p3; H p2). Cambridge's first worked example does it as a fraction of a full turn (C WE7.1).
- Anticlockwise angles are positive, clockwise negative (H p3; C WE7.2). An angle over one turn goes round again (C WE7.2, H E2.1(ii)).

### 2.3 Exact values

| θ | 0 | π/6 | π/4 | π/3 | π/2 | π |
|---|---|---|---|---|---|---|
| sin θ | 0 | 1/2 | √2/2 | √3/2 | 1 | 0 |
| cos θ | 1 | √3/2 | √2/2 | 1/2 | 0 | −1 |
| tan θ | 0 | √3/3 = 1/√3 | 1 | √3 | not defined | 0 |

- Derived from half an equilateral triangle (C WE7.3; H Ex2.1 Q4) and an isosceles right-angled triangle (H Ex2.1 Q5).
- Printed as a table at C p4 (with π), C p39 and H p15 (both without π).
- **Exact** means a surd or fraction (H p5), or a multiple of π for angles, arcs and areas (H p8; C p33).
- Level (owner's decision, 1.1): exact values in degrees up to 90° are GCSE knowledge (past 90° is new in AS); in radians they are A level.
- Other quadrants and negative angles come from symmetry (C Ex7A Q9; H Ex2.1 Q6).

### 2.4 Graphs, the unit circle and symmetry

- On the unit circle, a point at angle θ has coordinates (cos θ, sin θ), and tan θ = sin θ / cos θ with cos θ ≠ 0 (H p4).
- **Period**: sin and cos 2π, tan π (H p4-5; drawn at C p5). sin and cos stay between −1 and 1. tan has asymptotes at ±π/2, ±3π/2, … (H p5).
- **Symmetry**: sin has rotational symmetry of order 2 about the origin, cos is symmetrical about the y-axis (H p4), tan has rotational symmetry of order 2 about the origin (H p5).
- **Signs by quadrant** (CAST diagram, H p5): all positive, then only sine, only tangent, only cosine, going anticlockwise.
- Related values are read from the graphs: sin(π − θ) = sin θ and sin(π + θ) = −sin θ (C WE7.4); cos(π + θ) = −cos θ (C WiO7.1). Exercises extend this to tan with period π and to longer shifts (C Ex7A Q6-8, Q13-14; H Ex2.1 Q1, Q9-10).

### 2.5 Inverse trigonometric functions (Cambridge only)

A function needs to be one-to-one to have an inverse, so each is restricted to a domain chosen by convention, and its graph is the reflection in y = x (C p10).

| Function | Domain | Range | Printed |
|---|---|---|---|
| arcsin x | [−1, 1] | [−π/2, π/2] | C p10 |
| arccos x | [−1, 1] | [0, π] | C p11 |
| arctan x | all real x | (−π/2, π/2) | C p11 |

- Also written sin⁻¹, cos⁻¹, tan⁻¹ (C p11). This is not the reciprocal (C WiO7.2).
- sin(arcsin x) = x, and likewise for cos and tan. The other way round, arcsin(sin x) = x **only** for x in [−π/2, π/2] (C p12); the matching restriction holds for arccos and arctan (J; C Ex7B Q3, Q12 test it).
- Rows: evaluate (C Ex7B Q1-3), solve (Q4, Q14c, MP23c, WE7.5), sketch and transform (Q8, MP17), prove or disprove (Q12, Q14a-b, MP23).

### 2.6 Solving equations

| Equation | First solution | Second | Further |
|---|---|---|---|
| sin θ = k | θ₁ = sin⁻¹k | π − θ₁ | add or subtract multiples of 2π |
| cos θ = k | θ₁ = cos⁻¹k | −θ₁ | add or subtract multiples of 2π |
| tan θ = k | θ₁ = tan⁻¹k | (none) | add or subtract multiples of π |

(C p13.) The calculator gives only the first value; the others come from the graph or this table (C WE7.6). −1 ≤ k ≤ 1 is needed for sine and cosine (J).

The harder forms met in the rows:

- multiple or shifted angle: tan 3x, tan 4x, cos(2x + π/3) (C WiO7.3, Ex7B Q9, MP18);
- squared angle: sin(x²) (C Ex7B Q13);
- an identity first, then a quadratic (C Ex7B Q10, MP19, MP20), or divide to reach tan² (MP3);
- factorise, do not divide by a function that can be zero (C Ex7B Q11);
- degrees, on the Hodder sheet (HQ Q1, Q8).

### 2.7 Changing amplitude and period

- y = a sin bx and y = a cos bx have **amplitude** a and **period** 2π/b (C p17). The book states no condition; take a > 0 and b > 0 (J).
- y = a sin b(x + c) + d and the cosine form: amplitude a, **central value** d, least d − a, greatest d + a, period 2π/b (C p40).
- Translations move turning points and intercepts but leave amplitude and period alone (C p17).
- From a graph: a is half the difference between greatest and least, d is half their sum, b = 2π ÷ period (C WE7.9).

### 2.8 Modelling (Cambridge only)

The models are tides, a point or seat going round a circle, a ball on a spring or strings, a wave, a bridge and a runner on a circular track (C WE7.10-11, Ex7C, MP2, MP11, MP12).

- **Build**: central value, amplitude, then b from the period (C WE7.10a); or draw the circle, write the height from the angle, then make the angle proportional to time when the speed is constant (C WE7.11).
- **Read**: greatest and least, time for one cycle, a length such as peak-to-peak (C Ex7C Q3a, Q4, Q11; MP2, MP12).
- **Solve**: rearrange to cos A = k, find the angles wanted, divide by b (C WE7.10b). "How long above" takes the gap between two solutions (C Ex7C Q12c).

### 2.9 Arcs and sectors

| Quantity | Formula | Condition | Printed |
|---|---|---|---|
| Arc length | l = rθ | θ in radians | C p25; H p6, p15 |
| Sector area | A = ½r²θ | θ in radians | C p26; H p7, p15 |
| Sector perimeter | rθ + 2r | θ in radians | C p27 (WE7.13); H p8 |

- Both formulae are the fraction θ/2π of the circle (C p25-26; H p7).
- **Minor** and **major** arc or sector: the major one uses 2π − θ when θ is the smaller angle (C WE7.12b).
- Area also equals ½ × r × arc (used in HS p1 for HQ Q3, and HS p2 for Q10; derived from the two formulae).
- Degree versions, set for contrast: arc πrα/180, area πr²α/360 (H Act2.1).
- Working backwards: from an arc or area to θ or r (C Ex7D Q6-12, Q16); from a perimeter (C WE7.13, Ex7D Q13, Q18); two facts giving a quadratic with two answers (C Ex7D Q20); a perimeter fixed, area written in r and maximised (HQ Q10).

### 2.10 Chords, segments and composite regions

- A **chord** joins two points of the circle and divides it into a minor and a major **segment** (H p7; C p31).
- Chord length: cosine rule (C WE7.14a), or 2r sin(θ/2) from half the isosceles triangle (H Ex2.2 Q7(i); HS p2).
- Segment area = sector − triangle = ½r²θ − ½r² sin θ = ½r²(θ − sin θ) (C p31-33; H p8, p9).
- Segment perimeter = arc + chord = r(θ + 2 sin(θ/2)) (H Ex2.2 Q7(i)).
- These hold for 0 < θ < 2π; with θ over π the area formula gives the major segment (J).
- For the angle from a chord: sin(θ/2) = half-chord ÷ r (HS p2, Q7).
- Composite figures: split into triangles, rectangles, sectors and segments (C p32); draw in every length equal to a radius to find hidden triangles (C WE7.15); for two circles work out each centre's angle separately (C Ex7E Q5); a tangent meets its radius at a right angle (C MP16, MP22a).
- Contexts: cricket field, brooch, garden, pencils in a band, fencing blade, cogs and chain, cone from a sector, setting sun, crescent.

### 2.11 Small-angle approximations

For **small** θ **in radians**:

- sin θ ≈ θ
- tan θ ≈ θ
- cos θ ≈ 1 − θ²/2

(C p36; H p11-12, p15.) Cambridge says these are given in the formula book (p36); that was not checked against AQA material. Hodder calls them very good for −0.1 ≤ θ ≤ 0.1 (p12); its key points give that range as where the approximations can be used (p15). Cambridge gives no range: it uses 0.4 (WE7.16, percentage error 0.115%) and shows the error growing badly for larger values (Ex7F Q6b).

**Why they hold.** Both books compare nearly equal areas or lengths; this shows the idea and is not a rigorous proof (J).

- sin: sector ≈ isosceles triangle (C p35). Hodder squeezes a sector between two triangles and gets tan as well (p11).
- cos: arc ≈ chord with the cosine rule (C p35-36), or arc ≈ hypotenuse with Pythagoras (H p12).

**Using them.**

- Replace θ by the whole argument: cos 3x ≈ 1 − 9x²/2 (C WE7.17a), tan(x²) ≈ x² (C Ex7F Q2).
- Multiply out and drop terms beyond the stated order (C WE7.17b, Ex7F Q3).
- A quotient: write it as a product with a negative power and use the binomial expansion (C p37, WE7.18, Ex7F Q7, Q8, Q11, Q12, MP14).
- A root: use the binomial expansion with a fractional power (C Ex7F Q10, MP21).
- A limit as θ → 0: approximate top and bottom, then cancel the powers of θ (H E2.3; HQ Q11(ii)).
- Other uses: estimating a number (C MP4), an integral (C Ex7F Q10b, MP21b), an approximate value of π (Ex7F Q5b), a root of an equation (H Ex2.3 Q7).
- Degrees must be converted first (C Ex7F Q9).

## 3. Every formula with its conditions

| Formula | Conditions | Where |
|---|---|---|
| 360° = 2π rad; × π/180 and × 180/π | none | C p3; H p2 |
| l = rθ | θ in radians | C p25; H p6 |
| A = ½r²θ | θ in radians | C p26; H p7 |
| Sector perimeter rθ + 2r | θ in radians | C p27; H p8 |
| Triangle ½ab sin C | C the angle between a and b; calculator in the unit of C | H p8; C p31 |
| Cosine rule for a chord | radian mode if θ is in radians | C p31 |
| Chord 2r sin(θ/2) | θ the angle at the centre | H p9 (Q7) |
| Segment ½r²(θ − sin θ) | θ in radians | C p31-33; H p9 |
| tan θ = sin θ / cos θ | cos θ ≠ 0 | H p4 |
| sin²θ + cos²θ = 1 | any θ | used: C Ex7B Q10, MP19, MP20; H p12 |
| Second and further solutions | table in 2.6 | C p13 |
| Domains and ranges of inverses | table in 2.5 | C p10-11 |
| Amplitude a, period 2π/b | a, b > 0 (J) | C p17 |
| Central value d, from d − a to d + a | a > 0 (J) | C p40 |
| Small-angle results | θ small, in radians; H p15 states ±0.1 | C p36; H p11-12, p15 |
| Binomial expansion, for quotients and roots | bracket in the form (1 + u) with u small | C p37-38; recap C BYS5 |

## 4. Choosing a method (J)

Everything in this section is judgement, drawn from the worked examples.

**A circle question**

1. Put the angle in radians before using rθ or ½r²θ.
2. Name the region: arc, sector, segment or a mixture. Minor or major?
3. Look at what is given. Radius and angle: substitute. Arc, area or perimeter: write an equation in r and θ; two facts, two equations. Radius and chord: find the angle from half the isosceles triangle.
4. Area of a region: list the pieces to add and to subtract. Perimeter: trace the outline and count each edge once; dashed construction lines are not edges.
5. Two circles or a tangent: draw the radii first.
6. Exact answer wanted: keep π and use exact values; otherwise round only at the end.

**A trigonometric equation**

1. Reach one function equal to a number (identity, factorise, or divide by cos to get tan, checking nothing is lost).
2. Change the interval to match the argument (3x, 2x + π/3).
3. First value, second value, then add the period, while still in the argument.
4. Solve for x, and check each value is in the interval.

**A model**

- Starts at its greatest value: cosine. Starts at its least: minus cosine. Starts at the middle and rises: sine (C WE7.10, Ex7C Q11-12, WE7.11).

**A small-angle question**

1. Check the angle is small and in radians.
2. Replace each function, with its whole argument.
3. Note the highest power to keep. For a quotient either expand with the binomial or, for a limit, cancel the lowest power.

## 5. How students go wrong

### 5.1 Errors the books warn of or show

| Error | Where |
|---|---|
| Calculator in the wrong mode | C p3, p31; H p2, p5 |
| Using rθ or ½r²θ with degrees | C p26; H p11 |
| Converting radians to degrees to work, which is inefficient | H p5 |
| Forgetting the two radii in a sector's perimeter | H p8 |
| Not sketching when no figure is given | H p8 |
| Treating cos(π + θ) as cos π + cos θ | C WiO7.1 |
| Rounding θ early | C WiO7.1 |
| Reading tan⁻¹ as 1/tan; answering in degrees | C WiO7.2 |
| Dividing inside tan 3x; adding the period to x instead of 3x | C WiO7.3 |
| Assuming arccos(cos x) = x for every x | C p12, Ex7B Q12 |
| Stopping at one solution of an equation | C p12 |
| Treating arcsin ÷ arccos as arctan | C Ex7B Q14a |

### 5.2 Traps built into the questions (J)

- The minor angle is shown but the major arc is given or wanted (C Ex7D Q7, Q11).
- Degrees given inside a radians exercise (C WE7.13, Ex7D Q16; H Ex2.2 Q4).
- Segment confused with sector; triangle added instead of subtracted.
- A major region when the angle at the centre is reflex (HQ Q12(i)).
- Cancelling tan θ and losing solutions (C Ex7B Q11).
- Keeping only one sign after dividing to tan² θ (C MP3).
- Not squaring the whole argument in cos kθ ≈ 1 − (kθ)²/2.
- Using a small-angle result for an angle that is not small (C Ex7F Q6b; H Ex2.3 Q7).

The books themselves slip in two of these ways: early rounding (C-D6) and, in the Hodder solutions, a wrongly chosen arc (H-D7).

## 6. Points the sources leave open

| Point | Detail |
|---|---|
| Which segment? | HQ Q7 does not say; the solution takes the minor (16.4 cm²); the major (297.8 cm²) also fits the words |
| Which circle? | C Ex7D Q17 does not give the circle of the curved edge; the drawing is a semicircle |
| Which b? | C Ex7C Q6 has no range for b |
| How far to expand? | C Ex7F Q8 gives no order |
| "θ = sin θ = tan θ" | H Ex2.3 Q6 only makes sense as equal after rounding, with θ tested at 2 d.p. values (H-D3) |
| Data that do not fit | HQ Q14 (contradictory, H-D6); H Ex2.2 Q10 (slightly inconsistent, H-D4) |
| How small is "small"? | "Very good" for ±0.1 (H); no range (C) |
| π in the exact-value table | In C p4 and H's learning outcomes (p14); not in the summary tables (C p39, H p15) |
| Negative a in a sin bx | Neither book says what the amplitude is then |
| Formulae given in the exam | Only Cambridge says anything, and only about the small-angle results (p36) |

## 7. Neighbouring topics (J)

| Topic | Link |
|---|---|
| E1 sine and cosine rules, ½ab sin C | chords and segments; recap C BYS3 |
| E3, E7 graphs and equations in degrees | the same ideas one unit earlier; C BYS1-2 |
| [Further trigonometry](../E-further-trigonometry/guide.md) (E4 to E8) | continues with reciprocal functions and identities; uses radians |
| B graph transformations | amplitude, period, translations; recap C BYS4 |
| D binomial expansion | quotients and roots of approximations; recap C BYS5 |
| G differentiation | radians are needed to differentiate sin and cos (H p15 lists differentiation and integration as later uses; index G1 adds "differentiate sine and cosine from first principles") |
| H integration | C Ex7F Q10b and MP21b integrate an approximation |
| Maclaurin series (Further Mathematics) | named at C p37 |

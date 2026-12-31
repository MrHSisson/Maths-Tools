# E trigonometry Year 1: notes on the books

Status: built by one agent from page images; two audit rounds applied; round 2 found one blocker, fixed and rechecked by an agent; not reviewed by the owner; not independently approved.

Sources and codes are in [cases.md](cases.md). Pages are PDF pages within each file. Everything is described in this pass's own words.

## Read first

- Hodder Example 6.9 (H6 p17) ends with two of its four solutions. The missing two, 90° and 270°, are the ones its own side note says must not be lost.
- Cambridge Key point 10.6 and the chapter checklist (C10 p6, p28) state a relation between sine and cosine with the wrong sign.
- Cambridge Key point 10.3 (C10 p4) has a wrong third line.
- Hodder Table 6.2 (H6 p23), the "which rule" table, has the two forms of the cosine rule in each other's rows.
- Three Cambridge triangle questions do not work as printed: Ex11B Q8 (no triangle exists), Mixed practice Q14 (the equation to be shown does not follow) and Q6 (text and diagram disagree).
- The Hodder worked solutions and mark scheme both give 108° where the value is 107° (S6 p1, p5).
- Cambridge Worked example 10.6 (C10 p10) cannot be done as printed: tan x = 2 is impossible for 90° < x < 180° (CD-31).
- None of the Year 1 sources uses radians.

## Warnings and advice the books give

| Book | Page | What it warns or advises |
|---|---|---|
| C10 | p6 | The cosine graph is the sine graph moved 90° to the left (the tip adds "and vice versa", which is wrong: CD-5) |
| C10 | p9 | sin²x means (sin x)², which is not sin(x²) |
| C10 | p9 | The identity sign means true for every value |
| C10 | p11 | The inverse sine gives one solution only; calculators label it sin⁻¹, not arcsin |
| C10 | p13 | For positive solutions of a cosine equation, the second can be found as 360° minus the first |
| C10 | p13 | Sketch the graph to see how many solutions the interval holds |
| C10 | p14 | Carry the stored calculator value, not the rounded one |
| C10 | p17 | For a multiple angle: substitute, change the interval, solve, change back |
| C10 | p21 | cos²θ means (cos θ)² |
| C10 | p23 | Do not divide both sides by sin x: solutions can be lost |
| C11 | p2 | Only two of the three sine-rule ratios are used at a time; how sides and angles are lettered |
| C11 | p3 | Put the sines on top to find an angle |
| C11 | p3 | A second value from the sine equation need not give a triangle: check the angle sum |
| C11 | p5 | A question may signal the obtuse answer; if it does not, check whether the second answer fits |
| C11 | p7 | The letters in the cosine rule can change if the angle stays opposite the side on the left |
| C11 | p8 | Finding an angle by the cosine rule gives no second answer |
| C11 | p12 | The area formula needs two sides and the angle between them; otherwise find these first |
| H6 | p6 | What "exact" means: a surd or a fraction |
| H6 | p9 | Set graphing software to degrees |
| H6 | p14 | The calculator gives the principal value only; its range is stated for each function |
| H6 | p15 | Check answers by substituting them back |
| H6 | p17 | Factorise, never cancel a common trigonometric factor |
| H6 | p18 | Find every value of the substituted angle before converting back |
| H6 | p21 | Keep the whole calculation on the calculator and round only at the end |
| H6 | p22 | Always test 180° − θ when the sine rule finds an angle; sometimes only one value fits |
| H6 | p23 | Once two angles are known, use the angle sum for the third |

## Differences and conflicts between the books

| Matter | Cambridge | Hodder |
|---|---|---|
| Unit circle definition | sine and cosine as the distance of the point above the horizontal axis and to the right of the vertical axis, named in the same key point as its y and x coordinates, which fixes the signs (C10 p2) | sine and cosine as the y and x coordinates of the point (H6 p7); the two books agree |
| Tangent | tan = sin/cos is the definition, checked against opposite over adjacent (C10 p7; checklist p28) | tan = y/x is the definition and the identity is derived (H6 p7) |
| Signs by quadrant | fixed by the coordinate definitions (KP10.1) and read from graphs; no quadrant diagram seen | CAST diagram offered as a memory aid (H6 p7, p12) |
| Exact values | used without a derivation in these chapters | derived from two special triangles and limits (H6 p2-4) |
| Principal value | the idea appears (where the calculator answer lies) without the name (C10 p12-14) | named and its ranges listed (H6 p14) |
| Proofs of the triangle rules | not given; the sine and cosine rules point to a separate proof section (C11 p2, p7); none for the area formula | sine, cosine and area rules all proved (H6 p20-23, p28) |
| Area formula letters | ½ab sin C | proved as ½bc sin A, other forms noted |

The books agree on not dividing by a trigonometric factor (C10 p23, H6 p17) and on testing a second angle in the sine rule. Cambridge does divide by cos x to make tan (C10 p25, WE10.17) without saying why cos x cannot be 0 there.

## Printed defects

Each was checked on a page image, enlarged where a symbol or number was in doubt. "Minor" means it should not mislead.

### Cambridge (CD)

| Code | Page | Printed | Correct |
|---|---|---|---|
| CD-1 | C10 p9, p10, p21, p24-30; C11 p5 | The signs ≡, ∈, ∴ and ⇒ appear as a small raised ring | The intended sign. Likely a fault of these files: both renderers used show it |
| CD-2 | C10 p4, KP10.3 | Third line runs sin x = sin(180° + x) = sin(−x) = −sin x | sin(180° + x) = sin(−x) = −sin x; sin x does not belong at the start |
| CD-3 | C10 p5, WE10.2 sketch | Both horizontal dashed lines are labelled −c | The upper line is c |
| CD-4 | C10 p4, WE10.1b sketch | The curve peaks near 0.8 against a marked maximum of 1 | Peak at 1 (minor) |
| CD-5 | C10 p6, KP10.6; p28 checklist | sin x = cos(x + 90°) | sin x = cos(x − 90°); cos(x + 90°) = −sin x. The tip on p6 has the same error in words: after moving sine 90° left to get cosine it says "and vice versa", but sine is cosine moved 90° right |
| CD-6 | C10 p17, WE10.10 | A₃ = 341° + 360° and A₄ = 559° + 360°; the sketch of sin A is labelled y = sin 2x | A₃ = 199° + 360°, A₄ = 341° + 360°; label y = sin A. The stated values 559°, 701° and the answers are right |
| CD-7 | C10 p18, work it out | Solution C has a line giving −315° − 180° = 495°; solution B has a stray comma | −495° |
| CD-8 | C10 p19, WE10.11 sketch | A fourth point is marked near 408°, outside the interval; −311.8° is missing; the first two points are the other way round from the working; the limit lines are misplaced | A sketch matching the four values in the working |
| CD-9 | C10 p25, WE10.18 side notes | "Multiply by cos x"; "as in Example 10.16 both sides contain sin x" | cos 2x; Example 10.15, sin 2x |
| CD-10 | C10 p27, Ex10G Q11a | Interval written for t | For x |
| CD-11 | C10 p27, Ex10G Q10b | No interval | One is needed for a finite list |
| CD-12 | C10 p30, MP Q14 | "The value of k" (a); unknown x in (b) becomes θ; no interval in (c)(iv) | Two values ±4; one letter; an interval |
| CD-13 | C10 p13, WE10.8 stem | "Values of" the inequality | Values of x in it (minor) |
| CD-14 | C11 p9, WE11.6 last line | 3 cm or 4 cm | 3 cm or 5 cm |
| CD-15 | C11 p10, WE11.7 | Second step is headed as the sine rule (with a doubled "to") | Cosine rule |
| CD-16 | C11 p13, WE11.8 | 141° where 1 d.p. was asked | 140.9° |
| CD-17 | C11 p10, Ex11B Q1b | The unknown side has no letter in either diagram | A letter (minor) |
| CD-18 | C11 p12, Ex11B Q8 | Sides 3x − 2, x − 2, x + 2 with largest angle 120° | No value of x works: the equation gives 0 or 2, and x = 2 makes a side 0 |
| CD-19 | C11 p17, MP Q6 | Text: BC = 6 and angle ACB obtuse. Diagram: AB = 6 and angle A marked | They must agree; this record follows the text |
| CD-20 | C11 p17, MP Q9 diagram | Drawn with an acute angle at K | The text says the triangle is obtuse (K = 103.6°) |
| CD-21 | C11 p18, MP Q14a | Show x² − 20x cos θ + 75 = 0 from AB = 5, BC = 10 | The data give x² − 10x cos θ − 75 = 0. The printed equation belongs to AB = 10, BC = 5 |
| CD-22 | C11 p7, Ex11A Q6 | The side the balloon string leans is not said | Two answers, 23.3 m and 13.1 m (an ambiguity, J) |
| CD-23 | C11 p1, Before you start Q2 | "is a on a bearing" | "is on a bearing" (minor) |
| CD-24 | C10 p8 | "the tangent function in undefined" | "is undefined" (minor) |
| CD-25 | C10 p7, Ex10A Q1 | "giving your correct answers to" | "giving your answers correct to" (minor) |
| CD-26 | C10 p22, WE10.14 | A part labelled a with no part b | No label (minor) |
| CD-27 | C10 p6 (WE10.4), p8 (Ex10B Q6), p15 (Ex10D Q6), p20 (Ex10E Q4) | Intervals without degree signs | With degree signs (minor) |
| CD-28 | C10 p10, Ex10C Q2 | Asks for sin θ and tan θ in both parts, though part b gives sin θ | Part b can only need tan θ (perhaps cos θ was meant) |
| CD-29 | C10 p13, WE10.8; p20, WE10.12 | A stray degree sign above the bracket of the inverse cosine (of the inverse tangent in WE10.12) | None (minor) |
| CD-30 | C10 p20, Ex10E Q10 | Degree sign inside the square root in the interval | x² is in degrees: x lies between ±√180 (minor) |
| CD-31 | C10 p10, WE10.6 | tan x = 2 with 90° < x < 180°; find cos x | No such x: tan x is negative there. Either tan x = −2 with this range, or tan x = 2 with 180° < x < 270° (both give −√5/5); which was meant is not known |
| CD-32 | C11 p11, Ex11B Q4 and Q5 | Bearings printed as 15° and 55° | Three figures: 015° and 055° (minor) |

### Hodder chapter (HD)

| Code | Page | Printed | Correct |
|---|---|---|---|
| HD-1 | H6 p2, side box for 30° | hypotenuse = AB = 1 | 2 |
| HD-2 | H6 p4, Table 6.1 | tan 89.9° = 527.96, tan 89.99° = 5279.6, tan 89.999° = 52796 | 572.96, 5729.6, 57296 |
| HD-3 | H6 p14, Fig 6.20 | An axis label reads 270° between 420° and 660° | 540° |
| HD-4 | H6 p15, Fig 6.22 | Curve labelled y = 3 tan θ, cut by the line at −1/3 | y = tan θ with that line |
| HD-5 | H6 p17, Example 6.9 | Final answer 120° or 240° | 90°, 120°, 240°, 270° |
| HD-6 | H6 p19, Ex6.3 Q6(vi) | cos²x − x − 2 = 0 | cos²x − cos x − 2 = 0 |
| HD-7 | H6 p19, Ex6.3 Q7(i) and (vi) | Equation in θ, interval in x | One letter (minor) |
| HD-8 | H6 p23, Table 6.2 | "Three sides, want an angle" shows the form for a side, and "two sides and the included angle, want the side" shows the form for an angle | The two formulae swapped back |
| HD-9 | H6 p30, Fig 6.52 | A length 124 with no unit | m (minor) |
| HD-10 | H6 p31, Key point 3(ii) | cos θ² | cos²θ |
| HD-11 | H6 p11 | A degree sign on the variable in "sin θ° = y" | No sign (minor) |
| HD-12 | H6 p7, p13 | Degree sign outside the bracket, as in sin(−60)° | sin(−60°) (minor) |

### Hodder solutions (SD)

| Code | Page | Printed | Correct |
|---|---|---|---|
| SD-1 | S6 p1 and p5, Q3 | 108° to 3 s.f. | 107° (107.46) |
| SD-2 | S6 p3, Q12 | One solution without its degree sign | −165° (minor) |
| SD-3 | S6 p5, Q18 | "we can shown"; no mark scheme entry for Q18 | "we can show" (minor) |
| SD-4 | S6 p6, Q14 scheme | A comma missing between two solutions | (minor) |
| SD-5 | S6 p6, Q16 scheme | The cosine-rule line starts "AC =" before 9² + 16² − … | AC² = … (the worked solution on p4 is right) |
| SD-6 | S6 p6, Q16 scheme | The special-case note speaks of the sine rule used to find B directly; B is the given 50° | A (as the worked solution on p4 says) |

### Noted, not counted as defects

- H6 Ex6.3 Q13: the "hence" equation has no solutions. This looks intended to catch values where tan x is undefined, but the book does not say.
- H6 Ex6.4 Q4(ii): the lengths and angle allow two triangles; the picture chooses the acute one.
- C10 p28: the checklist's first two solutions "in the interval 0° to 360°" can lie outside it (a negative calculator value); its next line repairs this by adding 360°.
- C10 p29, MP Q9: the units of x are not stated. Read as degrees here.

## Vocabulary and notation

| Term or notation | Where |
|---|---|
| Unit circle | C10 p2, p9; H6 p7; Q6 p1 |
| Periodic, period | C10 p3; H6 p10 |
| Amplitude | C10 p3 (not seen in H6) |
| Asymptote | C10 p8; H6 p11 |
| Principal value | H6 p14 (not seen in C10) |
| CAST diagram | H6 p7, p12 |
| Identity, ≡ | C10 p9; H6 p7-8 |
| arcsin, arccos, arctan beside sin⁻¹, cos⁻¹, tan⁻¹ | C10 p11 |
| arccos, cos⁻¹, invcos | H6 p14 |
| Intervals as [0°, 360°] with ∈, and as inequalities | C10 throughout; H6 uses inequalities |
| Disguised quadratic | C10 p21 |
| Ambiguous case | C11 p3; H6 p22 |
| Included angle | H6 p23; C11 p15 |
| Capital vertex, matching lower-case opposite side | C11 p2; H6 p20 |
| Angle written ∠ABC, or ABC with a hat | C11 p7-9 |
| Angle of elevation, angle of depression | C11 p7, p16; H6 p25 |
| Three-figure bearing | C11 p1; H6 p6, p24 |
| Acute, obtuse, reflex | H6 p11-13 |
| Angles measured from the x-axis, anticlockwise positive | C10 p2; H6 p6 |

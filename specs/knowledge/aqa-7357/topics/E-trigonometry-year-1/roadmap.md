# E trigonometry, Year 1: the combined textbook

Status: Textbook knowledge base built by agents from page images; two audit rounds applied; round 2 found one blocker, fixed and rechecked by an agent; not reviewed by the owner; not independently approved. No exam record.

The readable account of Year 1 trigonometry, put together from two Cambridge chapters, one Hodder chapter and a Hodder practice sheet with its solutions. Lookup tables, counts, diagrams and printed defects are in [catalogues.md](catalogues.md). The individual questions are in the three cases files listed in [cases.md](cases.md).

**Citations.** `C10`, `C11` = Cambridge Year 1 chapters 10 and 11, `H6` = Hodder Year 1 chapter 6, `Q6` = Hodder exam practice for it, `S6` = its solutions. `C10 p7` is a PDF page of that file. `C10 Ex10D Q11` or `H6 WE6.9` is a row of the cases files. Codes such as `CD-5` or `HD-8` are printed defects ([books-notes.md](books-notes.md)). **(J)** marks a judgement, grouping or derivation made here, not something a source prints.

## 1. What the topic is

It takes sine, cosine and tangent out of the right-angled triangle: they are defined for any angle, drawn as graphs that repeat, tied together by two identities, and used to solve equations with several answers. The same chapter (Hodder) or the next one (Cambridge) then handles triangles with no right angle.

| Part | Cambridge | Hodder chapter 6 |
|---|---|---|
| Right-angled ratios and exact values | assumed (C10 p1) | section 1 (p2-6) |
| Any angle, unit circle, graphs | C10 sections 1-2 | section 2 (p6-13) |
| The two identities | C10 section 3 | section 2 |
| Equations | C10 sections 4-6 | section 3 (p14-20) |
| Sine and cosine rules | C11 sections 1-2 | section 4 (p20-27) |
| Area of a triangle | C11 section 3 | section 5 (p28-30) |

No Year 1 source uses radians.

### 1.1 Already known, new in AS, A level only

The wording below is the statement summary in the repository's [chapter index](../../chapters.json), chapter E "Trigonometry", quoted by reference. A statement with an AS page there is in AS; what it "adds" is A level only. It is a summary: the AQA specification holds the exact wording and was not one of the sources for this folder.

| Ref | In AS | Added at A level (A2) |
|---|---|---|
| E1 | "Use sine, cosine and tangent for general angles, the sine and cosine rules and the trigonometric area formula." | "Use radians, arc lengths and sector areas." |
| E2 | nothing (no AS page) | "Apply small-angle approximations for sine, cosine and tangent in radians." |
| E3 | "Work with the graphs, symmetry and periods of sine, cosine and tangent." | "Use exact values for standard angles and their multiples where defined." |
| E4 | nothing (no AS page) | "Use reciprocal and inverse trigonometric functions, their graphs, domains, ranges and connections to sine, cosine and tangent." |
| E5 | "Express tangent as sine divided by cosine and use sin²θ + cos²θ = 1." | "Use the corresponding identities for secant and cosecant." |
| E6 | nothing (no AS page) | "Apply double-angle and compound-angle formulae, understand their geometric proofs and express a combination of sine and cosine as a single sinusoid." |
| E7 | "Solve trigonometric equations over an interval, including quadratics and multiple angles." | nothing listed |
| E8 | nothing (no AS page) | "Prove trigonometric identities and related results." |
| E9 | nothing (no AS page) | "Apply trigonometry in context, including vectors, motion and forces." |

**The owner's decision (given in conversation; not specification wording):** all exact values of sin, cos and tan in degrees are known from GCSE, and radian measure is A2 (the second year). The E3 row above places exact values on the A level side in the index's own words, which do not separate degrees from radians.

**The three levels.**

| Already known from GCSE | New in AS | A level (A2) only |
|---|---|---|
| Right-angled ratios and Pythagoras | Sine, cosine and tangent defined for any angle (E1) | Radians, arc length, sector area |
| Standard exact values in degrees (owner's decision); the step to a negative, obtuse or larger angle is AS (J) | Symmetry and period relations between values; counting solutions from a graph (E3) | Exact values in radians (owner's decision) |
| The sine rule, cosine rule and area ½ab sin C (**the AS specification lists them again**, E1) | tan θ = sin θ / cos θ and sin²θ + cos²θ = 1, and the idea of an identity (E5) | sec, cosec, cot and their identities |
| Bearings, angles of elevation and depression | Another ratio exactly from one, with the sign from the quadrant (E5) | The inverse functions as functions: graphs, domains, ranges (E4) |
| Using the calculator's inverse keys to find an angle | Every solution of an equation over an interval, including quadratics and multiple angles (E7) | Compound and double angle formulae; the single-wave form |
| The shapes of the three graphs (J) | The second answer of the sine rule, the "ambiguous case" (J) | Small-angle approximations |
| | | Proof of identities as a listed skill (E8); trigonometry applied to vectors, motion and forces (E9) |

**E8 has no AS page, yet the Year 1 books do ask for identity proofs with the two AS identities** (J on the level): Hodder works two proofs and sets more (H6 WE6.3, WE6.4, Ex6.2 Q12, Q14, Ex6.3 Q13; Q6 Q18), and Cambridge sets "show" and "prove" questions using them (C10 Ex10C Q12, Ex10G Q12a, MP10 Q11a, and MP10 Q6, marked as an AQA 2011 question). The cases files tag these AS (J). Whether an AS paper may set a free-standing identity proof cannot be settled from the chapter index or these books.

Other points on the level.

- **What the books call GCSE.** Hodder puts a "You will have met this at GCSE" box on sections 1, 2, 4 and 5 (H6 p2, p6, p20, p28), and none on solving equations. The box on section 2 covers a section whose unit circle, identities and any-angle definitions Cambridge presents as new (C10 p2); those are treated as AS here (J). Cambridge names right-angled trigonometry, Pythagoras and bearings as GCSE (C10 p1, C11 p1) and says C11 revisits results readers may know from GCSE (C11 p1). The GCSE specification was not a source.
- **Exact values inside AS work (J).** The standard value is GCSE (owner's decision). Where a symmetry or any-angle step is needed to reach it (a negative, obtuse or over-90° angle, such as 120°, 210° or −405°), the step is new in AS and the standard value is still GCSE. Rows where an exact value is all that makes them more than GCSE are tagged AS (J), including triangle rows built on 120° or 150° that ask for an answer resting on that value. Rows built on those angles with decimal answers (C11 MP11 Q5a, Q5b, on 150°) stay GCSE (J), since the calculator does the work. C11 MP11 Q7 and H6 Ex6.4 Q16(i)-(ii) have no obtuse angle or second answer but are kept AS (J) for another reason: the exact answer needs surd work at 75° or 15°, beyond the standard values. Finding every root of an equation is AS in any case (E7). This reading is an open point (section 6).
- **The † mark** (J, this folder's definition): the intended working rests on a standard value of sin, cos or tan (at 0°, 30°, 45°, 60°, 90°, or an angle related to one by symmetry or period), giving an exact answer, a special solution such as 0°, 45° or 120°, or a whole-number answer. Plain graph sketches, reading a graph's features, symmetry relations between unspecified values and decimal calculator questions are not marked.
- **The range of the calculator's answer** is needed to solve equations (AS), though the inverse functions themselves are E4. One row is tagged A level (J): showing that sin⁻¹(sin x) is not always x (C10 Ex10D Q11).
- **Trigonometry in triangle problems** (bearings, surveys, sailing) is E1 with GCSE skills (J), although E9, "in context", has no AS page.
- **Proofs of the sine, cosine and area rules** are printed (H6 p20-23, p28) or pointed to (C11 p2, p7); E1 says "use" (J).

## 2. The ideas, in order

The order is the books' own, put side by side (J).

### 2.1 Right-angled ratios and exact values (GCSE)

- sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent; sin θ = cos(90° − θ) and cos θ = sin(90° − θ) (H6 p2).
- Exact values come from half an equilateral triangle of side 2 (30°, 60°), a right isosceles triangle (45°) and a thin triangle taken to the limit (0°, 90°); tan 90° is undefined (H6 p2-4). Cambridge uses the values without deriving them (C11 p13).
- "Exact" means a surd or a fraction (H6 p6).

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin θ | 0 | 1/2 | √2/2 | √3/2 | 1 |
| cos θ | 1 | √3/2 | √2/2 | 1/2 | 0 |
| tan θ | 0 | √3/3 | 1 | √3 | undefined |

### 2.2 Sine, cosine and tangent for any angle

- Angles are measured from the positive x-axis, anticlockwise positive (C10 p2; H6 p6).
- A point goes round the circle of radius 1: its coordinates are (cos θ, sin θ) (C10 p2; H6 p7). Hodder defines tan θ = y/x and derives tan θ = sin θ/cos θ (H6 p7); Cambridge defines tan that way and checks it against opposite over adjacent (C10 p7).
- Signs by quadrant: (sin, cos, tan) are + + +, then + − −, − − +, − + − (H6 Act6.1). The CAST diagram is Hodder's memory aid (H6 p7, p12); Cambridge gives no quadrant diagram: its coordinate definitions (C10 p2) fix the signs, which can also be read from the graphs.

### 2.3 Graphs, periods and symmetry

| | Period | Values | Undefined | Printed |
|---|---|---|---|---|
| sin x | 360° | −1 to 1 (amplitude 1) | nowhere | C10 p3; H6 p9-10 |
| cos x | 360° | −1 to 1 (amplitude 1) | nowhere | C10 p4; H6 p10 |
| tan x | 180° | all real | x = 90° + 180°n (asymptotes) | C10 p8; H6 p11 |

- The cosine graph is the sine graph moved 90° left (C10 p6; H6 p10).
- From the symmetry, one value gives many without a calculator: given sin x, cos 20° or tan 20°, find the values at related angles (C10 WE10.1-10.3, Ex10A Q3-4, Ex10B Q3).

### 2.4 The two identities

- tan θ ≡ sin θ / cos θ, cos θ ≠ 0; sin²θ + cos²θ ≡ 1 for every θ, by Pythagoras on the unit circle (C10 p9; H6 p7-8).
- An identity is true for every value, an equation only for some (C10 p9; H6 p7).
- sin²θ means (sin θ)², not sin(θ²) (C10 p9; H6 p3).
- **One ratio gives the others:** sin²θ + cos²θ = 1 gives a square, so there are two signs; a range or a word such as "obtuse" or "reflex" picks one (C10 WE10.5-10.6; H6 WE6.5, Ex6.2 Q9). The sign of the given ratio must itself be possible in that quadrant or range (J): C10 WE10.6 shows the method for choosing a sign but its data break this condition (tan x = 2 with 90° < x < 180°, CD-31), so do not copy its numbers.
- **Rewriting:** to leave one function only, replace sin² by 1 − cos² or the other way (C10 Ex10C Q6); replace tan by sin/cos (C10 Ex10C Q10).
- **Proving:** work on one side, usually the more complicated one (H6 p8); single fraction, identity, factorise, cancel (H6 WE6.4). The same moves work with an argument of 2x or 5x (C10 Ex10C Q5, Q12).

### 2.5 Equations: the first root and the rest

The calculator gives one root; the graph shows how many more there are (C10 p11; H6 p14).

| Equation | First root θ₁ | Second | Then |
|---|---|---|---|
| sin θ = k | sin⁻¹k, between −90° and 90° | 180° − θ₁ | add or subtract 360° to both |
| cos θ = k | cos⁻¹k, between 0° and 180° | −θ₁ (for positive roots 360° − θ₁) | add or subtract 360° to both |
| tan θ = k | tan⁻¹k, strictly between −90° and 90° | none | add or subtract 180° |

(C10 p12-14, KP10.10-10.12; H6 p14, p30.) sin θ = k and cos θ = k have no roots unless −1 ≤ k ≤ 1 (C10 p22, p24).

- A first root outside the interval is still used to make the others (C10 WE10.7; H6 WE6.7).
- Rearrange first (C10 Ex10D Q4).
- Two functions of the same angle, first powers and no constant: divide by cos θ and solve for tan (C10 WE10.17, Ex10G Q1; H6 Ex6.3 Q11(i)). This is safe because cos θ = 0 would force sin θ = 0 as well (J).

### 2.6 Equations with a changed angle

Put A = the whole argument, **change the interval for A**, find every value of A, then change back (C10 p17, KP10.13; H6 WE6.10).

- Multiple angle: the interval gets longer and the number of roots rises (C10 D4, sin 2x = 0.6 has four roots in one turn).
- Half or third angle: the interval gets shorter (C10 Ex10E Q5-6).
- Shift: add the shift to both ends (H6 WE6.10(i)); shift and multiple together (C10 WE10.11-10.12).
- tan of a multiple angle from a sine and cosine pair (H6 WE6.10(ii); C10 Ex10G Q3).

### 2.7 Equations that need more steps

Cambridge names three tactics: spot a quadratic in disguise, take everything to one side and factorise, use an identity (C10 p21).

- **Quadratic in one function:** factorise or use the formula, then reject values of sin or cos outside −1 to 1 (C10 WE10.14, WE10.16).
- **Square:** take both square roots (C10 WE10.13).
- **Common factor:** factorise; do not divide by it, or roots are lost (C10 p23; H6 p17).
- **Two functions, one squared:** use sin²θ = 1 − cos²θ or the reverse on the squared one (C10 WE10.16; H6 WE6.9).
- **tan with sin or cos:** write tan as sin/cos, clear the fraction, factorise (C10 WE10.18).
- **"Hence":** solve with the form just found (C10 Ex10F Q4; H6 Ex6.3 Q13, where the candidates make tan x undefined, so there are no roots).

### 2.8 Triangles with no right angle

Vertices are capitals; each side takes the small letter of the opposite vertex (C11 p2; H6 p20).

- **Sine rule** a/sin A = b/sin B = c/sin C: needs one side with its opposite angle, and one more fact (C11 p2; H6 p20-21). To find an angle put the sines on top (C11 p3; H6 p21).
- **Second answer:** when the sine rule finds an angle, try 180° − θ too and keep it if the angle sum still works (C11 p3-5, KP11.2; H6 p22). There can be two triangles, one, or none (J on the test): if sin θ would exceed 1 there is no triangle (C11 Ex11A Q7); otherwise test **both** θ and 180° − θ against the angle sum, since with an obtuse known angle even the calculator's θ can fail. A word such as "obtuse" picks one (C11 p5; MP11 Q6a, Q9).
- **Cosine rule** a² = b² + c² − 2bc cos A: two sides and the included angle give the third side; cos A = (b² + c² − a²)/(2bc) gives an angle from three sides, with no second answer (C11 p7-8; H6 p22-23). When the known angle is opposite a known side and another side is unknown, it gives a quadratic with up to two lengths (C11 WE11.6).
- **Area** = ½ab sin C, with C **between** a and b (C11 p12; H6 p28). Otherwise find a side or the included angle first (C11 WE11.9b). From an area, sin C has two angles (C11 WE11.8).
- Dividing the three area forms by ½abc gives the sine rule (H6 Act6.3).

### 2.9 Contexts

Bearings (clockwise from north, three figures), angles of elevation and depression, ships, walks, flights and surveys (C11 p11, p16, p18; H6 p24-27). Start with a sketch (H6 p24). Compound shapes are cut into triangles: quadrilaterals, pentagons, an octagon, a house end wall, a plot of land (H6 p26, p29-30; Q6 Q10).

## 3. Every formula with its conditions

Conditions marked (J) are not printed with the formula.

| Formula | Conditions | Where |
|---|---|---|
| sin = opp/hyp, cos = adj/hyp, tan = opp/adj; Pythagoras | right-angled triangle | C10 p1; H6 p2 |
| sin θ = cos(90° − θ); cos θ = sin(90° − θ) | all θ (Hodder shows it for acute θ) | C10 p6; H6 p2 |
| (cos θ, sin θ) on the unit circle; tan θ = y/x | x ≠ 0 for tan | C10 p2, p7; H6 p7 |
| tan θ ≡ sin θ/cos θ | cos θ ≠ 0 | C10 p7, p9; H6 p7 |
| sin²θ + cos²θ ≡ 1 | all θ | C10 p9; H6 p8 |
| sin x = sin(180° − x) = sin(x + 360°) | all x | C10 p4 |
| sin(180° + x) = sin(−x) = −sin x | all x. The printed line is wrong (CD-2) | C10 p4 |
| cos x = cos(−x) = cos(x + 360°) | all x | C10 p5 |
| cos(180° − x) = cos(180° + x) = −cos x | all x | C10 p5 |
| tan x = tan(x + 180°) | where defined | C10 p8 |
| tan(−x) = −tan x | where defined (J: used in exercises, not boxed) | C10 p8 graph |
| sin x = cos(x − 90°); cos x = sin(x + 90°) | all x. Cambridge prints the first as cos(x + 90°), which is wrong (CD-5) | C10 p6, p28; H6 p10 |
| Principal values: sin⁻¹ −90° to 90°; cos⁻¹ 0° to 180°; tan⁻¹ strictly −90° to 90° | sin⁻¹ and cos⁻¹ need an input from −1 to 1 (J) | H6 p14 |
| Further solutions | table in 2.5 | C10 p12-14; H6 p30 |
| a/sin A = b/sin B = c/sin C | any triangle | C11 p2; H6 p20 |
| Angles from the sine rule, θ and 180° − θ | none if sin θ > 1; each of the two only if its angle sum with the known angle stays under 180° (J) | C11 p3-5; H6 p22 |
| a² = b² + c² − 2bc cos A | any triangle; A opposite a | C11 p7; H6 p22 |
| cos A = (b² + c² − a²)/(2bc) | any triangle | C11 p8; H6 p22 |
| Area = ½ab sin C | C between a and b | C11 p12; H6 p28 |

## 4. Choosing a method (J)

Everything here is judgement, drawn from the worked examples, except where a page is cited.

**A triangle**

1. Right angle: the three ratios or Pythagoras.
2. A side and its opposite angle are both known: sine rule. Two angles and a side that is opposite neither of them: find the third angle first, then the sine rule (H6 Ex6.4 Q11(i), Q15(ii), Ex6.5 Q7(i)).
3. Two sides and the angle between them: cosine rule for the third side. Three sides: cosine rule for an angle.
4. Two sides and an angle not between them: sine rule, stopping if sin θ > 1 and otherwise testing both θ and 180° − θ; or the cosine rule as a quadratic in the third side (C11 WE11.6; S6 Q15 shows both ways).
5. Area: two sides and the included angle; get what is missing first.
6. Several triangles: start in the one where three facts are known and carry the shared side across (C11 WE11.7).
7. An angle that may be near 90°: use the cosine rule for it, or find by the sine rule the angle opposite the shorter known side first (that angle must be acute), then use the angle sum, so no choice between θ and 180° − θ is needed (S6 Q16 advises not finding the near-90° angle directly by the sine rule).

Hodder's "which rule" table (H6 p23) has the two cosine-rule formulae in each other's rows (HD-8): do not copy it as printed.

**An equation**

1. Aim for one function of one argument equal to a number.
2. A changed argument: change the interval before listing roots.
3. sin and cos of the same angle, first powers, no constant: divide to tan.
4. One function squared beside the first power of the other: Pythagorean identity, then a quadratic.
5. A common factor: one side zero, factorise.
6. Count the roots on a sketch, then list them; reject values outside −1 to 1 and angles where an original term is undefined.

**Another ratio from one ratio:** check that the given ratio can have that sign in the stated quadrant or range; then identity or a right-angled triangle, then fix the sign from the quadrant.

**An identity:** start from the busier side; turn tan into sin/cos; combine fractions; aim at the functions on the other side.

## 5. How students go wrong

### 5.1 Warnings the books print

| Error | Where |
|---|---|
| Reading sin²x as sin(x²) | C10 p9 |
| Taking the calculator's answer as the only one | C10 p11; H6 p14 |
| Rounding too early | C10 p14; H6 p21 |
| Not changing the interval, or converting back before all roots are found | C10 p17; H6 p18 |
| Dividing by sin x (or cos θ) and losing roots | C10 p23; H6 p17 |
| Putting the second sine-rule angle down without checking it, or not looking for it | C11 p3, p5; H6 p22 |
| Using the area formula with an angle that is not between the sides | C11 p12 |
| Graphing software left out of degrees | H6 p9 |

Flawed solutions to mark: for one tangent equation, one solution does not widen the interval (A) and a separate one adds the period after dividing (B) (C10 p18); for one sine rule, one solution pairs the sides wrongly (2) and a separate one does not test the second angle and keeps an impossible 128° (3) (C11 p5). A wrong cosine-rule answer to diagnose: (b² + c² − 2bc) multiplied by cos A (H6 Ex6.4 Q1).

### 5.2 Slips the books themselves make

Two solutions dropped from a final answer (HD-5); a sine and cosine relation with the wrong sign (CD-5); a wrong line in a key point (CD-2); the two cosine-rule forms swapped in a table (HD-8); a triangle question with no possible triangle (CD-18); a worked example whose ratio is impossible in its stated range (tan x = 2 with 90° < x < 180°, CD-31); a "show that" that does not follow from its data (CD-21).

### 5.3 Traps built into the questions (J)

- Cancelling sin x (C10 Ex10G Q6) or cos θ (H6 WE6.9).
- A quadratic root outside −1 to 1 (C10 WE10.14, WE10.16).
- A factor that can never be zero: cos 2θ = 2/√3 after factorising, with no quadratic (C10 Ex10F Q6).
- Only one square root taken (C10 WE10.13; Q6 Q14).
- A first root outside the interval (C10 WE10.7; Q6 Q4, Q5).
- The wrong sign for the quadrant (C10 Ex10C Q9; H6 Ex6.2 Q9).
- Forgetting the second triangle (C11 Ex11A Q2; Q6 Q15), or keeping one that cannot exist (C11 D1).
- A diagram that looks acute when the triangle is not (C11 MP11 Q9, itself a drawing fault, CD-20).

## 6. Points the sources leave open

| Point | Detail |
|---|---|
| What is given in the exam | Neither Year 1 book says what is in the formula book. Hodder says the two identities and the three triangle results must be known (H6 p31). The formula booklet was not a source |
| Identity proofs at AS | E8 has no AS page; see 1.1 |
| For the owner: exact values beyond 90° (J) | "All of the exact trig values should be known in degrees from GCSE" is read here as: the standard value is GCSE, and the symmetry or any-angle step to a negative, obtuse or larger angle is new in AS. Is that right, including for the triangle rows with 120° or 150° (C11 Ex11B Q8, Ex11C Q5, Q6, MP11 Q1, Q8), which a calculator would also let a GCSE student do? |
| Which side a balloon string leans | C11 Ex11A Q6 has two answers, 23.3 m and 13.1 m (CD-22) |
| Why there are no roots | H6 Ex6.3 Q13: the "hence" equation has none; the book does not say so |
| Missing interval or units | C10 Ex10G Q10b, MP10 Q14c-iv (CD-11, CD-12); C10 MP10 Q9 gives no unit for x |
| Named but not supplied | Cambridge's proof section, support and extension sheets; textbook answers for both books |

## 7. Neighbouring topics (J)

| Topic | Link |
|---|---|
| [Radian measure](../E-radian-measure/guide.md) (E1, A level) | the same functions, graphs, equations and sectors in radians |
| [Further trigonometry](../E-further-trigonometry/guide.md) (E, A level) | reciprocal and inverse functions, compound and double angles, single-wave form, harder equations and proofs |
| B quadratics and surds | disguised quadratics, exact values, the quadratic from the cosine rule |
| B graph transformations | Hodder defers transforming these graphs to its chapter 8 (H6 p18, p31); Cambridge treats changed arguments here only to solve equations |
| J vectors and R forces | bearings and triangle rules are used again |
| G, H calculus | gradients of and areas under these curves (H6 p31) |

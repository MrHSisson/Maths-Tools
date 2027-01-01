# E further trigonometry: the combined textbook

Status: Textbook knowledge base built by agents from page images; two audit rounds applied, no blockers found, not reviewed by the owner. No exam record.

This is the readable account of the topic, put together from three textbook chapters and two practice sheets with their solutions. Lookup tables, counts, diagrams and printed defects are in [catalogues.md](catalogues.md). The individual questions are in the three cases files listed in [cases.md](cases.md).

**Citations.** `C` = Cambridge Year 2 chapter 8, `H6` and `H8` = Hodder Year 2 chapters 6 and 8, `Q6` and `Q8` = Hodder exam practice for those chapters, `S6` and `S8` = their solutions. `C1 p7` is a PDF page of the first Cambridge file. `C Ex8D Q13a` or `Q8 Q12` is a row of the cases files. Codes such as `C-D5` or `H-D8` are printed defects ([books-notes.md](books-notes.md)). **(J)** marks a judgement, grouping or derivation made here, not something a source prints.

## 1. What the topic is

It adds, to sine, cosine and tangent, a set of exact relations: formulae for the functions of A ± B and 2A, a way to fold a sin x + b cos x into one wave, three reciprocal functions with two more Pythagorean identities, and the inverse functions. These are then used to find exact values, to simplify, to prove identities and to solve equations that cannot be solved directly.

| Part | Cambridge ch. 8 | Hodder ch. 6 and 8 |
|---|---|---|
| Compound angle and double angle | C sections 1-2 | H8 sections 1-2 |
| R form, a sin x + b cos x | C section 3 | H8 section 3 |
| Reciprocal functions and their identities | C section 4 | H6 section 1 |
| Inverse functions | used (WE8.8, Ex8B Q14-15, Ex8D Q18, MP14); taught in Cambridge chapter 7 | H6 section 2 |
| Solving equations | throughout | H6 sections 2-3, then throughout H8 |
| Small-angle approximations | used in two questions | used in H8 section 1 |

### 1.1 AS and A level

The wording below is the statement summary in the repository's [chapter index](../../chapters.json), chapter E "Trigonometry", quoted by reference. It is a summary; the AQA specification itself holds the exact wording and was not one of the sources for this folder.

| Ref | In AS | Added at A level |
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

So, resting on that wording: **compound and double angle formulae, the single-sinusoid (R) form, sec, cosec and cot, the inverse functions and the identity proofs of E8 are A level, not AS.** Of this topic's material, AS holds tan θ = sin θ / cos θ, sin²θ + cos²θ = 1 and solving equations (E5, E7), with the sin, cos and tan graphs of E3 behind them.

Beyond the wording (J):

- Some rows need only AS or GCSE content, in degrees or with no unit: equations in one of sin, cos or tan (H6 E6.3, E6.4, Ex6.2 Q2-3; Q6 Q2; C BYS3a, which divides to tan); two parts of H8 Summary Q4, (i) sin(θ + 40°) = 0.7 and (ii) a quadratic in sin θ after sin²θ + cos²θ = 1; ratios, identities and exact values (C BYS1, MP5b, MP10c; H6 discussion p2, Ex6.1 Q1, Q8; Q6 Q6); triangle work (Q6 Q12; C MP4a-b); and supporting algebra (C MP10a, MP15a).
- Using tan = sin/cos to tidy an expression is AS through E5, even though E8's proofs are listed as A level.
- Radian work, including solving equations in radians, needs the A level line of E1.
- Half angle, triple angle and the two sum results such as sin(A + B) + sin(A − B) are not named; they are consequences of E6.
- **Owner's decision (given in conversation; not specification wording):** all exact values of sin, cos and tan in degrees up to 90° are known from GCSE (past 90° is new in AS). Radian measure is not taught until A2 (the second year), so exact values in radians are A level. The E3 row above quotes the index's own words, which do not separate degrees from radians.

## 2. The ideas, in order

The order is Cambridge's, with Hodder's inverse functions added (J). Hodder starts the other way round: reciprocal functions, inverses and equations (chapter 6), then compound angle, double angle and R form (chapter 8).

### 2.1 Compound angle identities

- The sine and cosine of a sum are **not** the sum of the sines or cosines (C1 p2, opening calculator task; H8 p2 gives sin(θ + 60°) at θ = 30° as 1 against about 1.366).
- Hodder proves sin(θ + φ) by splitting a triangle's area, for acute angles, and states it holds for all angles (H8 p2). sin(θ − φ) follows by replacing φ with −φ (H8 p2); cosine and tangent forms by Activity 8.2 (H8 p3). Cambridge sends the proofs of the sum forms to "Focus on… Proof 1" (not supplied), proves cos(A − B) from cos(A + B) (C1 p2) and proves tan(A + B) by dividing by cos A cos B (C1 p4).
- Uses: exact values at 75°, 15°, 105° and π/12 (C WE8.1; C Ex8A Q2; H8 Ex8.1 Q4-5); reading an identity backwards to make one function (H8 E8.1); expanding a shifted function (C Ex8A Q1); approximating near a known angle (H8 E8.2).

### 2.2 Double angle, half angle and triple angle

- Put B = A (C1 p7; H8 p6). cos 2A has three forms: cos²A − sin²A, 2cos²A − 1, 1 − 2sin²A. Choose by what the rest of the expression holds (H8 p7, p8).
- Backwards, the cos 2A forms give cos²(x/2) = ½(1 + cos x) and sin²(x/2) = ½(1 − cos x) (set as a proof, C Ex8B Q12a). The same move gives exact values at half a known angle (C WE8.3, Ex8B Q2). The sign of a square root comes from the size of the angle (C1 p7).
- The identities apply to any pair "angle and twice the angle": 4x and 2x (C1 p8-9, WE8.6), 6A and 3A (C Ex8B Q3).
- Triple angle: write 3A = 2A + A (C WE8.7a; H8 Ex8.2 Q6). Results met: sin 3A, cos 3A, tan 3A (catalogues F8-F9).

### 2.3 One wave: a sin x + b cos x

- Aim: rewrite as R sin(x ± α) or R cos(x ± α), with R > 0 by convention (C1 p13).
- **Cambridge method** (KP8.4, C2 p1): expand the target form, match the coefficients of sin x and cos x, then R² = a² + b² and tan α = sin α / cos α.
- **Hodder method** (H8 p9-10): match coefficients, draw a right-angled triangle with the two numbers as legs; r is the hypotenuse.
- The question normally names the form. If it does not, pick the identity whose signs match, so that α comes out acute (C2 p1; H8 p10).
- The range given for α sets the unit: radians for a range in π (H8 p10). Some rewrites give no range (C WE8.9a, C MP13a, H8 Act8.4(i), Q8 Q13(i)). H8 Ex8.3 Q6 allows −180° < α < 180°, so α can be negative or obtuse. Hodder says such an α can always be found (H8 p10). This fails in one edge case (J): a zero coefficient with the wrong sign, such as −cos θ as r cos(θ − α), needs α = 180°. No R-form question in the sources has a zero coefficient.
- Then: greatest value R, least −R (C WE8.10b; H8 E8.5(ii)); the graph is the sine or cosine curve translated and stretched by R (C Ex8C Q5b; H8 E8.5(iii)); equations become single-function ones (C WE8.9b; H8 E8.5(iv)).
- Two waves of the same frequency add to one wave of that frequency (H8 p12; C MP6).
- A reciprocal of (constant + R form) swaps greatest and least (H8 Ex8.3 Q9(iv); C MP13b). This needs the denominator never to be zero: see open points (Q8 Q9).

### 2.4 Reciprocal functions

- sec x = 1/cos x, cosec x = 1/sin x, cot x = 1/tan x (C2 p4; H6 p1). Hodder also gives cot θ = cos θ / sin θ (H6 p1). The third letter names the partner (H6 p1).
- Graphs come from those of cos, sin and tan by taking reciprocals: asymptotes where the partner is zero; turning points of sec and cosec at ±1 where the partner has them (C2 p4-5; H6 p2).

| Function | Domain | Range | Period (J) | Printed |
|---|---|---|---|---|
| sec x | x ≠ π/2 + nπ | y ≤ −1 or y ≥ 1 | 2π | C2 p4 (domain misprinted, C-D10) |
| cosec x | x ≠ nπ | y ≤ −1 or y ≥ 1 | 2π | C2 p4 |
| cot x | x ≠ nπ | all real y | π | C2 p5 |

- All three have asymptotes 180° apart (H6 p1). Domain and range are also asked (H6 Ex6.1 Q7), as are range and period after a stretch or shift (H6 Ex6.1 Q11).
- To evaluate or solve, go back to the partner: sec x = k means cos x = 1/k (C2 p6; H6 p3). sec and cosec cannot take values strictly between −1 and 1 (from the ranges).
- sec²x means (sec x)² (C2 p5).

### 2.5 Pythagorean identities

- sin²θ + cos²θ = 1; dividing by cos²θ gives tan²θ + 1 = sec²θ; dividing by sin²θ gives 1 + cot²θ = cosec²θ (H6 p3; C2 p5, KP8.6).
- Uses: another ratio from one ratio, with the sign from the quadrant (H6 E6.2; C Ex8D Q6); turning a two-function equation into a quadratic (H6 E6.5; C WE8.11); proofs (H6 E6.6, Ex6.2 Q8).

### 2.6 Inverse trigonometric functions

- sin, cos and tan are many-to-one, so each is restricted to make it one-to-one before inverting (H6 p6). The calculator's answer is the **principal value** (H6 p6).

| Function | Domain | Range | Printed |
|---|---|---|---|
| arcsin x | −1 ≤ x ≤ 1 | −π/2 to π/2 (−90° to 90°) | restriction H6 p6, table p12; asked H6 Ex6.2 Q4 |
| arccos x | −1 ≤ x ≤ 1 | 0 to π (0° to 180°) | same; used C1 p10 |
| arctan x | all real x | strictly between −π/2 and π/2 | same |

- Also written sin⁻¹, invsin and so on (H6 p6). The graphs are reflections in y = x, which needs radians and equal scales (H6 p7). Hodder's key points swap arcsin and arccos (H-D2).
- To write a function of an inverse in x: set A = arccos x (or arcsin x), use an identity, and take the sign of any square root from the range of the inverse (C1 p10, WE8.8; C MP14).
- The inverse of a reciprocal goes through the partner: C Ex8D Q18 asks for the inverse of sec x in terms of arccos; with sec restricted to 0 ≤ x ≤ π, x ≠ π/2, it is arccos(1/x) for x ≤ −1 or x ≥ 1 (J; the question gives no domain).
- Radian-measure detail (chapter 7 of Cambridge) is in the [radian measure folder](../E-radian-measure/roadmap.md).

### 2.7 Solving equations

| Equation | First value | Second | Then |
|---|---|---|---|
| sin θ = k | θ₁ from the calculator | 180° − θ₁ (π − θ₁) | add or subtract 360° (2π) to both |
| cos θ = k | θ₁ | −θ₁ | add or subtract 360° (2π) to both |
| tan θ = k | θ₁ | none | add or subtract 180° (π) |

(H6 p13, Table 6.4.) Sine and cosine need −1 ≤ k ≤ 1 (H8 E8.4 rejects sin θ = −3/2).

- **Changed argument**: change the interval first, find all values of the new argument, then undo (H6 E6.3(ii), E6.4; C WE8.4).
- A principal value outside the interval is still used to generate the others (H6 p9).
- Forms met in the rows: reciprocal function equals a number; a Pythagorean identity then a quadratic; factorise a shared function; double or triple angle; expand compound angles and reach tan; R form; a proved identity, then "hence"; counting roots from graphs (catalogues 5.2 lists every row).
- Never cancel a factor that can be zero (H8 p4, p7). cos θ = sin θ may be divided by cos θ only because cos θ = 0 is not a solution (H8 p4).
- Check each root in the original equation when a step needed a function to be defined (Q8 Q5: π/2 is not a root; C MP9b: θ = π is excluded).

### 2.8 Proving identities

- Work on one side at a time (H6 p10).
- Moves seen: write everything in sin and cos (H6 E6.6); common denominator (C Ex8D Q10, Q15a); difference of two squares (C Ex8B Q5b; H6 Ex6.2 Q8(v)); choose the cos 2θ form that removes a 1 (C Ex8B Q8); split a multiple angle (C WE8.7a); divide top and bottom by cos A cos B (C WE8.2); start from the identity and set B = A (C Ex8B Q7a; Q8 Q1-2).
- Hodder asks whether a check is the same as a proof (H8 p6, after Activity 8.2 Q2 tests results with values). It is not (J).

### 2.9 These identities with small angles

The approximations themselves belong to [radian measure](../E-radian-measure/roadmap.md). Here: for θ small and in radians, sin θ ≈ θ and cos θ ≈ 1 − θ²/2 (H8 p4).

- Expand a compound angle first, then replace sin θ and cos θ (H8 E8.2, Ex8.1 Q10; C Ex8A Q7).
- A quotient may then need a binomial expansion (H8 Ex8.1 Q14; C Ex8D Q16).
- A limit: approximate top and bottom and cancel the powers of θ (H8 Ex8.1 Q11).
- Differentiating sine from first principles: expand sin(x + h), approximate, take h → 0 (H8 Ex8.1 Q13).

### 2.10 Modelling and geometry

Contexts met: the sun's path in a photograph, as a prompt for sine and cosine models (H6 p1); two water waves added (C MP6); a particle's displacement (H8 Ex8.1 Q12); a wave in a photograph (H8 p1); a triangle inscribed in a circle (C MP4); the best distance to view a picture (C MP15); a shadow (H6 Ex6.1 Q6); heights by the sine rule (Q6 Q12).

## 3. Every formula with its conditions

Conditions marked (J) are not printed with the formula.

| Formula | Conditions | Where |
|---|---|---|
| sin(A ± B) = sin A cos B ± cos A sin B | all A, B | C1 p2; H8 p3, p15 |
| cos(A ± B) = cos A cos B ∓ sin A sin B (signs reverse) | all A, B | C1 p2; H8 p3, p15 |
| tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B) | cos A, cos B and cos(A ± B) all non-zero (J). Hodder prints only A ± B ≠ 90°, 270°, …; Cambridge none | C1 p4; H8 p3, p15 |
| sin 2A = 2 sin A cos A | all A | C1 p7; H8 p7 |
| cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A | all A | C1 p7; H8 p7 |
| tan 2A = 2 tan A/(1 − tan²A) | cos A ≠ 0 and cos 2A ≠ 0 (J). Hodder prints only A ≠ 45°, 135°, … | C1 p7; H8 p6-7 |
| cos²(x/2) = ½(1 + cos x); sin²(x/2) = ½(1 − cos x) | all x; take the root's sign from x/2 | C Ex8B Q12a, Q15a |
| tan²(x/2) = (1 − cos x)/(1 + cos x) | cos x ≠ −1 (J) | C Ex8B Q12b |
| sin 3A = 3 sin A − 4 sin³A | all A | C WE8.7a; H8 Ex8.2 Q6 |
| cos 3A = 4cos³A − 3 cos A | all A | C Ex8B Q10a |
| tan 3A = (3 tan A − tan³A)/(1 − 3tan²A) | cos A ≠ 0, cos 3A ≠ 0 (J) | C Ex8B Q10b; H8 Ex8.2 Q8(iii) |
| R form: a sin x + b cos x = R sin(x + α), R = √(a² + b²), cos α = a/R, sin α = b/R | a, b not both zero; use both cos α and sin α to fix the quadrant (J) | H8 p10, p15; C2 p1 |
| a sin x − b cos x = R sin(x − α); a cos x + b sin x = R cos(x − α); a cos x − b sin x = R cos(x + α) | same, with a the coefficient of the first function written; α is acute when a, b > 0 (J) | H8 p15 |
| −R ≤ R sin(x + α) ≤ R (and for cos) | R > 0 | C2 p2; H8 p11 |
| sec x = 1/cos x | cos x ≠ 0 | C2 p4; H6 p1 |
| cosec x = 1/sin x | sin x ≠ 0 | C2 p4; H6 p1 |
| cot x = 1/tan x = cos x/sin x | sin x ≠ 0. The form 1/tan alone leaves cot 90° undefined; cos/sin gives 0 (J) | C2 p4; H6 p1 |
| tan θ = sin θ/cos θ | cos θ ≠ 0 | H6 p2 |
| sin²θ + cos²θ = 1 | all θ | H6 p2-3 |
| tan²θ + 1 = sec²θ | cos θ ≠ 0 (J) | H6 p3; C2 p5 |
| 1 + cot²θ = cosec²θ | sin θ ≠ 0 (J) | H6 p3; C2 p5 |
| Domains and ranges of sec, cosec, cot | table in 2.4 | C2 p4-5 |
| Domains and ranges of arcsin, arccos, arctan | table in 2.6 | H6 p6, p12 |
| Further solutions | table in 2.7 | H6 p13 |
| sin θ ≈ θ, cos θ ≈ 1 − θ²/2 | θ small, radians | H8 p4 |

## 4. Choosing a method (J)

Everything in this section is judgement, drawn from the worked examples.

**An exact value**

1. Special angle: use the value, via the reciprocal if needed.
2. A sum or difference of special angles (75°, 15°, π/12): compound angle.
3. Half of a special angle (22.5°, or 15° from 30°): a cos 2A or tan 2A form, then choose the sign.
4. Another ratio from one ratio: check that the given ratio can have that sign in the stated quadrant or range; then Pythagorean identity or a triangle; fix the sign from the quadrant.

**An equation**

1. Aim for one function of one argument.
2. Arguments differ (2θ with θ): double or compound angle. With cos 2θ, pick the form that matches the other term.
3. A sum a sin x + b cos x = c (same angle, first power): if c = 0, divide to tan; otherwise use R form. A product sin x cos x is a different case: write it as ½ sin 2x (C WE8.4).
4. Squares of one function beside the first power of another: Pythagorean identity, then a quadratic.
5. A common factor: bring everything to one side and factorise.
6. Reciprocal functions: use their identities, or rewrite in sin, cos or tan (first, or once the ratio is found).
7. Change the interval to match the argument before listing values; test excluded values.

**An identity**

1. Start from the busier side.
2. Match the angles first, then the functions.
3. Use the target to choose the form: only cos wanted, use 2cos²θ − 1.

**A greatest or least value**

1. A sum a sin x + b cos x: R form. A product sin x cos x: write it as ½ sin 2x first.
2. Then read the extreme from R, and where it happens from the argument.
3. Under a reciprocal, check the denominator's sign over the whole period before swapping greatest and least.

## 5. How students go wrong

### 5.1 Warnings the books print

| Error | Where |
|---|---|
| sin(θ + 60°) taken as sin θ + sin 60° | H8 p2 |
| The sign in the cosine compound formulae | C1 p2; C2 p9 |
| Treating cos 2x and cos x as the same function | C1 p8 |
| Choosing the wrong square-root sign | C1 p7, p10 |
| Dividing by a trigonometric function that can be zero, losing roots | H8 p4, p7 |
| sec paired with sin and cosec with cos | C2 p4 |
| Calculator or answers in degrees when radians are asked | H6 p11; H8 p8, p10 |
| Missing roots after shifting the interval | H8 p12 (the printed interval is itself wrong, H-D8) |
| Labelling the helper triangle's sides wrongly | H8 p11 |
| Not listing all solutions at the end | C1 p8 |

One "work it out" shows two wrong expansions of cos(x − π/3): cosine treated as additive, and the sum sign used for a difference (C WiO8.1).

### 5.2 Slips the books themselves make

A root dropped from a final list (C-D5); a ratio inverted (H-D1); an interval shifted the wrong way (H-D8); an undefined value listed as a root (H-D12); roots introduced by factoring out cos θ (H-D16); arcsin and arccos swapped (H-D2).

### 5.3 Traps built into the questions (J)

- Dividing by sin θ, cos θ or tan θ where a root is lost (H8 E8.3; C Ex8D Q9; Q6 Q7).
- Forgetting one sign after square-rooting (C Ex8D Q8, MP12b).
- Too few roots because the interval was not changed for 2θ, 3θ or 4θ (C WE8.4; H6 E6.4; Q6 Q9).
- A root that makes an earlier expression undefined (Q6 Q13(ii); Q8 Q5; C MP9b).
- A value of sin or cos outside −1 to 1 kept (H8 E8.4; Q6 Q5).
- α placed in the wrong quadrant (H8 Ex8.3 Q6).
- Greatest and least not swapped under a reciprocal (H8 Ex8.3 Q9(iv)).

## 6. Points the sources leave open

| Point | Detail |
|---|---|
| What is given in the exam? | Cambridge says the sin, cos and tan (A ± B) identities are in the formula book (C1 p2, p4). Nothing in these pages says so for double angle or R form. Not checked against AQA material |
| cot 90° | Defined as 1/tan (C2 p4), yet exercises need cot(π/2) = 0 (C Ex8D Q2, Q5) |
| Conditions on tan formulae | Hodder's are incomplete; Cambridge prints none |
| No domain for sec⁻¹ | C Ex8D Q18 |
| No "= 0" | C BYS3b (C-D1) |
| Duplicate card | H8 Ex8.1 Q2 prints one expression twice (H-D5) |
| Impossible as printed | H8 Ex8.3 Q5(b) (H-D10) |
| Not a true minimum | Q8 Q9(iii): with the intended k the function is unbounded (H-D15). Q8 Q9(ii) puts no condition on k |
| Missing mark scheme | S8 gives none for Q8 13(ii) or Q14. S6 gives none for Q6 Q14(iii); its worked solution is there (S6 p4) |
| Promised, not supplied | Cambridge's aim "sums of trigonometric functions" (sin A + sin B) has no formula in the chapter; "Focus on… Proof 1", Support Sheet 8 and Extension Sheet 8 are not in the files |

## 7. Neighbouring topics (J)

| Topic | Link |
|---|---|
| [Radian measure](../E-radian-measure/guide.md) (E1 to E4) | radians, exact values, inverse functions, small angles; comes just before in Cambridge (chapter 7) |
| B graph transformations | reciprocal graphs and R-form graphs are translations and stretches |
| D binomial expansion | quotients of small-angle approximations |
| G differentiation | sin from first principles (H8 Ex8.1 Q13) |
| H integration | double angle forms are used to integrate (C1 p9; H8 p7) |
| Q projectiles | H8 p7 names the range formula; H6 p3 names the trajectory equation |
| E9, P-S mechanics, modelling | waves and displacement as single sinusoids |

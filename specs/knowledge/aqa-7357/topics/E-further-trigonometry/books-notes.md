# E further trigonometry: books notes

Status: built by agents; two audit rounds applied, no blockers found, not reviewed by the owner.

Textbooks only. Pages are PDF pages within each file. Source codes are in [cases.md](cases.md). Every defect below was checked on a zoomed or full-size page image.

## Read first

The defects most likely to mislead a reader or a later build:

| Code | Page | What is wrong |
|---|---|---|
| H-D1 | H6 p4 | Worked example gives cot θ = 4/3; it is 3/4. |
| H-D2 | H6 p12 | Key points table swaps arcsin and arccos. |
| H-D8 | H8 p12 | Warning box shifts the solving interval the wrong way. |
| H-D10 | H8 p13 | Exercise 8.3 Q5(b) cannot be done in the stated range of α. |
| C-D5 | C1 p10 | Worked solution list omits the root π. |
| H-D12, H-D16 | S8 p2, p4, p5 | Printed solutions include values that are not roots. |
| H-D15 | Q8 p1; S8 p3 | The "minimum value ½" question has no true minimum for the k it leads to. |

## Printed defects, Cambridge

| Code | Page | Printed | Right |
|---|---|---|---|
| C-D1 | C1 p1 | "Before you start" 3b asks to solve 2cos²θ − sin θ − 1, with no "= 0" | Add "= 0" |
| C-D2 | C1 p4 | Exercise 8A Q1: express "each angle" as a sin x + b cos x | "each expression" |
| C-D3 | C1 p8 | Side note of WE8.4: "find that that" | "find that" |
| C-D4 | C1 p8 | Last line of WE8.5 lists the root 0 without a degree sign | 0° |
| C-D5 | C1 p10 | WE8.7b final list: 0, π/4, 3π/4, 5π/4, 7π/4, 2π | π is also a root. The working finds it, the last line drops it |
| C-D6 | C1 p10 | WE8.8b: "(cos(arccos))²", and sin(arccos x) > 0 | (cos(arccos x))², and ≥ 0 (it is 0 at x = ±1) |
| C-D7 | C1 p11 | Exercise 8B Q10a: "in terms cos A" | "in terms of cos A" |
| C-D8 | C2 p1-2 | WE8.9b shifts the interval by 0.664 (inequality, side note, graph labels) | 0.644, as found in part a |
| C-D9 | C2 p2 | WE8.10 side note "Find α" | The angle in this example is θ |
| C-D10 | C2 p4 | sec x has domain x ≠ nπ/2, with asymptotes "at every multiple of π/2" | x ≠ π/2 + nπ (odd multiples only) |
| C-D11 | C2 p4-5 | Axis labels on the sec, cosec and cot graphs read x, −x, 2x, −2x | π, −π, 2π, −2π |
| C-D12 | C2 p6 | WE8.11 last line: "x = 2π/3 − 2π/3" | x = 2π/3, −2π/3 |
| C-D13 | C2 p10 | Mixed practice 3b: "find the exact value of x" | There are five values in the interval |
| C-D14 | C2 p11 | Mixed practice 6c: write y in the form R sin(x + α) | R sin(2πx/3 + α) |
| C-D15 | C2 p12 | Mixed practice 13b(ii): "the smallest value of x", with no domain | "smallest positive value" |
| C-D16 | C2 p12 | Mixed practice 15: the observer "sits on the floor", then part e asks where they "should stand" | One posture |
| C-D17 | C2 p5 | Tip: "The inverse trigonometric functions follow the same conventions", about sec²x | "reciprocal" (inverse functions are a different thing, and the confusion matters here) |
| C-D18 | C1 p9 | WE8.7a side note: replace cos²x with 1 − sin²x | cos²A and sin²A: the working is in A |
| C-D19 | C2 p1 | WE8.9b working starts from 0 < x < 2π | 0 ≤ x ≤ 2π, as the question states. No root is affected |

## Printed defects, Hodder chapters

| Code | Page | Printed | Right |
|---|---|---|---|
| H-D1 | H6 p4 | Example 6.2(ii): cot θ = (−4/5)/(−3/5) = 4/3, repeated in the margin | cot θ = cos θ/sin θ = (−3/5)/(−4/5) = 3/4 |
| H-D2 | H6 p12 | Table 6.3, inverse function column: sin θ has arccos θ, cos θ has arcsin θ | The other way round |
| H-D3 | H6 p11 | Exercise 6.3 Q2 has two parts labelled (iv) | The second is (vi) |
| H-D4 | H6 p2, p9 | Figure 6.1 (p2) draws tan and cot flat (zero gradient) where they cross the x-axis; Figure 6.10 (p9, beside Example 6.5) draws tan flat in the same way | Neither has zero gradient anywhere: tan has gradient 1 and cot −1 there |
| H-D5 | H8 p5 | Exercise 8.1 Q2 prints the card cos θ cos θ − sin θ sin θ twice | One card was probably meant to differ (J) |
| H-D6 | H8 p6 | Exercise 8.1 Q14(ii) says to expand (1 + θ)⁻¹ | Part (i) leads to (1 + θ)/(1 − θ), so the expansion needed is of (1 − θ)⁻¹ |
| H-D7 | H8 p12 | Example 8.5(iv) margin: find values of x in an interval written for θ | The interval is for x |
| H-D8 | H8 p12 | Warning box: to solve sin(θ − α) = c on 0 ≤ θ ≤ 2π, use 0 + α ≤ x ≤ 2π + α | With x = θ − α: −α ≤ x ≤ 2π − α |
| H-D9 | H8 p13 | Exercise 8.3 Q3 asks for the smallest positive x, but (iii) and (iv) are in θ | One letter |
| H-D10 | H8 p13 | Exercise 8.3 Q5(b): cos θ − sin θ and √3 cos θ − sin θ as r sin(θ − α), r > 0, 0 < α < π/2 | α would be 5π/4 and 4π/3. r sin(α − θ) may have been meant (J) |
| H-D17 | H6 p9 | Margin: "SInce" | "Since" |
| H-D18 | H6 p4 | Exercise 6.1 Q3: sin(−150)°, cos(−420)° | Degree sign inside the bracket, as in the other parts |
| H-D19 | H6 p4 | Figure 6.3 puts the label θ on the small angle below the 180° line | θ is the reflex angle measured from 0° (J) |
| H-D20 | H8 p4 | "so it is terms of just one trigonometric ratio" | "so it is in terms of" |
| H-D21 | H8 p14 | Summary exercise Q3(iii): sin²(θ + 45) | θ + 45° |
| H-D23 | H6 p10 | Exercise 6.2 Q6(ii): tan x/sec x ≡ sin θ | One letter on both sides |
| H-D24 | H6 p5 | Exercise 6.1 Q12(v): sec(x + 30) | x + 30°, the same slip as H-D21 |

## Printed defects, Hodder exam practice and solutions

| Code | Page | Printed | Right |
|---|---|---|---|
| H-D11 | S6 p2, p6 | Q10 sketch marks the y-axis 2/π and −2/π, with a stray 2 under the x-axis | π/2 and −π/2 |
| H-D12 | S8 p2, p5 | Q5 (tan 3θ = tan θ): roots 0, π/2, π | 0 and π only. At π/2 neither side is defined |
| H-D13 | Q8 p1 | Q9(i): "where 0 < x < π/2" | 0 < α < π/2 |
| H-D14 | Q8 p1; S8 p3, p6 | Q9(ii) asks for the coordinates of the minimum; only the value 1/(k + √13) is given | (2.55, 1/(k + √13)) |
| H-D15 | Q8 p1; S8 p3, p6 | Q9(iii): minimum value ½, so k = 2 − √13 | With that k the denominator passes through 0 and f takes all large negative values, so ½ is only a local minimum |
| H-D16 | S8 p4 | Q14: also gives θ = ±π/2 from "cos θ = 0" | Only −π/6 and 5π/6. The factor cos θ was introduced by writing 3 sin θ as cos θ × 3 tan θ |
| H-D22 | S6 p6 | Mark scheme guidance: "pass throug the origin" | "through" |

The S8 file has no mark scheme for Q8 13(ii) or Q14 (its scheme stops at 13(i), S8 p6). S6's mark scheme also stops early, at Q14(ii) (S6 p7): there is none for Q6 Q14(iii), though the worked solution is on S6 p4. Whether either gap is in the printed book or only in these copies is not known.

## Faults of these copies (not counted as book errors)

The scan of Q6 p2 has lost minus signs, ≡ and = signs: in Q13 (sec²θ − 2, tan θ − 1, ≡), the lower end of the interval in Q14(ii) (−π/2) and the "= 2" in Q14(iii). S6 gives the intended statements of Q13 and Q14(iii). It never prints the interval of Q14(ii): the lower end −π/2 is inferred from the four roots S6 prints, which all fall inside it, while the next values either side (−11π/16 and 9π/16) fall outside.

## Notes on definitions and conditions (not printed errors)

| Topic | Note |
|---|---|
| cot | The Cambridge key point (C2 p4) defines cot x as 1/tan x; the text above it writes cos x/sin x as equivalent. Hodder (H6 p1) gives both. Under 1/tan alone, cot 90° is undefined, but Cambridge exercises need cot(π/2) = 0 (Exercise 8D Q2, Q5). |
| tan conditions | Hodder states (θ ± φ) ≠ 90°, 270°, … for tan(θ ± φ) and θ ≠ 45°, 135°, … for tan 2θ (H8 p3, p6, p7, p15). Neither condition says that tan θ and tan φ must themselves exist (J). Cambridge states no condition. |
| Aims against content | Cambridge's opening aims include "sums of trigonometric functions", with sin A + sin B as the example (C1 p1). The chapter treats a sin x + b cos x. No sum-to-product formula is taught; two exercises prove special cases (Exercise 8A Q8a, Q9a). |

## Differences between the books

No point was found where the two books state opposite mathematics, other than through the printed defects above. They differ as follows.

| Point | Cambridge | Hodder |
|---|---|---|
| Name | "compound angle identities", also "formulae" (C1 p2); "double angle identities" (C1 p7) | "compound angle formulae" or "expansions" (H8 p2-3); "double angle formulae" (H8 p6) |
| Sign used | ≡ in key points | = in the compound and double angle boxes (H8); ≡ for Pythagorean identities and proofs (H6) |
| Letters | A, B; R and α or θ | θ, φ; r and α in chapter 8 (the exam practice sheet uses R) |
| Proof of the addition formulae | From cos(A + B) to cos(A − B) (C1 p2); proofs of the sin and cos sum formulae are sent to "Focus on… Proof 1", which is not in these files | Area proof for sin(θ + φ), acute angles (H8 p2); others derived from it (Activity 8.2) |
| Given in the exam | Says the sin, cos and tan (A ± B) identities are in the formula book (C1 p2, p4) | No statement in these pages |
| R form method | Four steps: expand, compare, R² = a² + b², tan α (C2 p1) | Compare coefficients, then draw a right triangle (H8 p9-11) |
| Range of α | Given by each question | General note: an α with −180° < α < 180° can always be found (H8 p10; not so for a zero coefficient with the wrong sign, which needs α = 180° (J)) |
| Where the topic sits | One chapter for compound, double, R form and reciprocal; inverse functions and small angles are in chapter 7 (rewinds only) | Reciprocal and inverse functions in chapter 6; compound, double and R form in chapter 8; small angles earlier (chapter 2) |

## Warnings and advice the books give

| Page | Warning or advice |
|---|---|
| C1 p2 | The cosine identities take the opposite sign. Only the sum formulae need proving |
| C1 p7 | The three forms of cos 2A: best to remember all three |
| C1 p7 | Choose the sign of the square root from the size of the angle |
| C1 p8 | cos 2x and cos x are not the same function; list all solutions at the end |
| C1 p10 | When rooting sin², decide the sign from the range of arccos |
| C1 p13 | sin x cannot just be replaced by a function of cos x (or the reverse): the only identity linking them uses squares and the equation has none. A separate tip: cos(x − y) also has a + sign, so it would work too |
| C2 p1 | If no form is given, choose the identity whose signs match |
| C2 p4 | sec goes with cos and cosec with sin, "the other way round" from what the names suggest |
| C2 p5 | sec²x means (sec x)² |
| C2 p6 | With sec x = k, rewrite in cos x before solving |
| C2 p9 | Take care with the signs in the compound identities |
| H6 p1 | The third letter of cosec, sec, cot names its partner |
| H6 p3 | The second and third Pythagorean identities can be rebuilt from the first |
| H6 p7 | Reflecting in y = x to draw inverse graphs needs radians and equal scales |
| H6 p9 | An out-of-range principal value is still used to find the other roots |
| H6 p10 | Prove an identity by working on one side |
| H6 p11 | Put the calculator in radian mode; thinking in degrees may help |
| H8 p2 | sin(θ + 60°) is not sin θ + sin 60° (checked at θ = 30°: 1 against about 1.366) |
| H8 p4 | Before dividing by a trigonometric function, check it is not zero |
| H8 p7 | Do not divide by sin θ: roots are lost |
| H8 p8 | Roots asked for in a radian interval must be in radians |
| H8 p9 | √ means the positive root, matching r > 0 |
| H8 p10 | If the range of α is in radians, work the whole question in radians; r is positive though sin α and cos α may not be |
| H8 p11 | Label the sides of the helper triangle correctly |
| H8 p12 | Find every value in the shifted interval before converting back (the printed interval is wrong, H-D8) |

## Vocabulary and notation, with where printed

| Term or notation | Where |
|---|---|
| compound angle identities / formulae | C1 p2 |
| double angle identities; half-angles | C1 p7 |
| triple-angle identities | C1 p9 |
| R, α, "by convention R > 0" | C1 p13 |
| reciprocal trigonometric functions: secant, cosecant, cotangent | C2 p4; H6 p1 |
| cosec (not csc) | both |
| Pythagorean identities | H6 p3 |
| restricted domain | H6 p6 |
| arcsin, sin⁻¹, invsin (and the cos and tan forms) | H6 p6; Cambridge writes arcsin, arccos, arctan, and also tan⁻¹ (C1 p13, C2 p1) |
| principal value | H6 p6-7 |
| identity; compound angle formula; φ "the Greek letter phi" | H8 p2 |
| r cos(θ ± α), r sin(θ ± α) | H8 p9 |
| interval notation [a, b] | Cambridge; Hodder writes inequalities |

## Level

Owner's decision (not a statement from either book): exact values of sin, cos and tan in degrees up to 90° are known from GCSE (past 90° is new in AS), and radian measure is not taught until A2, so exact values in radians are A level. For comparison only: Hodder's prior knowledge box asks for exact values at 60° or π/3 (H8 p2), and Cambridge rewinds to its own chapter 7 for exact values (C1 p3).

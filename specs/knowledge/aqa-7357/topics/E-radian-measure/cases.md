# E radian measure: textbook cases

Status: built and audited by agents from page images; both audit rounds applied, no blockers found in either; not independently approved. Textbooks only: no exam record.

Sources (page numbers are PDF pages within each file):

| Code | What | Pages | SHA-256 starts |
|---|---|---|---|
| C | Cambridge Year 2, chapter 7 "Radian measure" | 44 | 1da8c1eb3dbabf24 |
| H | Hodder Year 2, chapter 2 "Trigonometry" | 15 | 6a90be3c0fbcc7a3 |
| HQ | Hodder exam practice, chapter 2 questions | 2 | 863cd40fa8ae9fda |
| HS | Worked solutions and mark scheme for HQ (no rows of its own; checked in the HQ result column) | 6 | 4713e49ffc87c62e |

C and H print no answers in these extracts: for their exercises the last column is this pass's own result; for worked examples it also records whether the printed working is right. Defect codes (C-D, H-D) are listed in [books-notes.md](books-notes.md). Textbook questions carry no marks. Questions are described in our own words.

Row rule: one row for each worked example, exercise question, mixed practice question, proof, work-it-out, activity, prompt and HQ question. An item is split where its parts ask for different things; repeated sub-parts of the same ask stay in one row with every answer given. No two items share a row. ID letters: BYS = "Before you start", WE/E = worked example, WiO = work it out, MP = mixed practice, Act = activity. The grouping is a judgement (J).

## Counts per book

| Group | C | H | HQ | All |
|---|---|---|---|---|
| Prior-knowledge checks (recap) | 5 | 0 | 0 | 5 |
| Radians: converting angles and placing them on a circle | 8 | 5 | 2 | 15 |
| Exact values: state, derive or combine | 5 | 5 | 1 | 11 |
| Related angles: symmetry and periodicity | 8 | 3 | 0 | 11 |
| Trigonometric graphs: draw, sketch or read features | 20 | 2 | 0 | 22 |
| Inverse trigonometric functions | 16 | 0 | 0 | 16 |
| Solving trigonometric equations | 16 | 0 | 4 | 20 |
| Modelling with trigonometric functions | 25 | 0 | 0 | 25 |
| Arc length, and lengths or angles found from an arc | 12 | 2 | 0 | 14 |
| Sector area and perimeter, and problems that join arc and area | 17 | 12 | 4 | 33 |
| Segments, chords and composite regions | 26 | 12 | 9 | 47 |
| Small-angle approximations | 30 | 23 | 2 | 55 |
| **Total** | 188 | 64 | 22 | 274 |

## Prior-knowledge checks (recap)

Rows: C 5, H 0, HQ 0 (total 5).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C BYS1 | 1 | An obtuse angle in degrees | Exact sine | - | Degrees; recall (GCSE, owner's decision; the book cites its Year 1 chapter 10) | sin 120° = √3/2 |
| C BYS2 | 1 | cos 2x equal to a half | Solve | 0° < x < 360° | Degrees; doubled angle | 30°, 150°, 210°, 330° |
| C BYS3 | 1 | Triangle sides 3, 4, 6 cm | Smallest angle | - | Cosine rule; unit of the answer not stated | Opposite the 3 cm side: cos = 43/48, 26.4° |
| C BYS4 | 1 | y = cos x, a translation in degrees and a vertical stretch | New equation | Translation 30° in +x, factor 2 | Transformations | y = 2cos(x − 30°) |
| C BYS5 | 1 | A reciprocal quadratic expression | First three non-zero terms | Ascending powers of x | Binomial recall, used again in small-angle work | 2 + 6x² + 18x⁴ |

## Radians: converting angles and placing them on a circle

Rows: C 8, H 5, HQ 2 (total 15).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WE7.1a | 2 | 75° | Convert to radians | - | Method: fraction of a full turn | 5π/12 = 1.31 (3 s.f.). Printed working right |
| C WE7.1b | 2 | 2.5 radians | Convert to degrees | - | Reverse direction, same method | 143° (3 s.f.). Printed working right |
| C WE7.2 | 3 | Four angles in radians: π, −π/2, 5π/2, 13π/3 | Mark each on a unit circle | Anticlockwise positive | Negative angle and angles over one turn | Left, bottom, top, 60° above positive x-axis. Printed figure right |
| C Ex7A Q1 | 6 | Eight angles (π/4, π/3, 4π/3, 3π/4, −π/3, −π/6, −2π, −4π) | Mark each on a unit circle | One circle per part | Includes negative and whole-turn angles | 45°, 60°, 240°, 135°, −60°, −30°; the last two end at (1, 0) |
| C Ex7A Q2 | 7 | Eight angles in degrees | Convert to radians | In terms of π | Simple fractions of π | 3π/4, π/4, π/2, 3π/2, 2π/3, 5π/6, 5π/18, 4π/9 |
| C Ex7A Q3 | 7 | Eight angles in degrees | Convert to radians | 3 decimal places | Decimal form | 5.585, 0.349, 4.712, 1.571, 1.134, 2.531, 1.745, 1.449 |
| C Ex7A Q4 | 7 | Six multiples of π and two decimals (1.22, 4.63) | Convert to degrees | - | Last pair are radians with no π | 60, 45, 150, 120, 270, 300, 69.9, 265 (degrees) |
| C MP1 | 41 | 152° | Pick the radian value from four options | Multiple choice | Distractors multiply by π, divide by π, or invert the fraction | Option c, 38π/45 |
| H prompt (opener) | 1 | A flight 1° off course after 10 km | Distance from the intended position | Posed before radians are taught | Motivating question; no method given | About 175 m (2 × 10 sin 0.5° km, or 10 × π/180 = 0.175 km) |
| H E2.1(i) | 3 | 30°, 315°, 29° | Express in radians | Exact where simple, else 3 s.f. | Multiply by π/180 | π/6, 7π/4, 0.506. Printed working right |
| H E2.1(ii) | 3 | π/12, 8π/3, 1.2 radians | Express in degrees | - | Includes an angle over one turn | 15°, 480°, 68.8°. Printed working right |
| H Ex2.1 Q2 | 5 | Ten angles in degrees, one over one turn (450°), one decimal (7.2°) | Express in radians | In terms of π where appropriate | Long drill | π/4, π/2, 2π/3, 5π/12, 5π/3, 23π/180, 5π/2, 209π/180, 5π/6, π/25 |
| H Ex2.1 Q3 | 5 | Ten angles in radians, with and without π | Express in degrees | Approximate where needed | 2 and 0.5 radians have no π | 18, 135, 114.6, 80, 540, 240, 28.6, 450, 420, 540/7 ≈ 77.1 |
| HQ Q2(i) | 1 | 315° | Convert to radians | - | Same value as H E2.1 | 7π/4. HS right |
| HQ Q2(ii) | 1 | A mixed number times π (the numerator of the fraction is lost in this copy; HS reads 2 4/9) | Convert to degrees | Reading of the number taken from HS | Mixed-number multiple of π | 22π/9 = 440°. HS right |

## Exact values: state, derive or combine

Rows: C 5, H 5, HQ 1 (total 11).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WE7.3 | 3-4 | Angle π/6; half an equilateral triangle of side 2 | Exact sin, cos, tan | Exact | Derivation from a triangle | 1/2, √3/2, 1/√3. Printed working right |
| C Ex7A Q9 | 8 | cos 3π/4, cos 5π/4, sin(−π/6), sin(−π/3), tan 3π/4, tan(−π/4) | Exact values | No calculator | Other quadrants and negative angles | −√2/2, −√2/2, −1/2, −√3/2, −1, −1 |
| C Ex7A Q10 | 8 | Three expressions in exact values | Evaluate and simplify | No calculator | Arithmetic with surds | 3/4; (√2 + √3)/2; (1 − √3)/2 |
| C Ex7A Q11 | 8 | Identity-shaped statement at π/6 and π/3 | Show it is true | Show that | Double-angle pattern met early | 3/4 − 1/4 = 1/2 = cos π/3 |
| C Ex7A Q12 | 8 | (1 + tan π/3) squared | Show equals a given surd form | Show that | Bracket expansion with a surd | 1 + 2√3 + 3 = 4 + 2√3 |
| H Ex2.1 Q4(i) | 5 | Equilateral triangle side 2 cm split at the midpoint of the base (figure) | Exact lengths of the half-base and height | Surd or fraction | Scaffold for exact values | 1 and √3 |
| H Ex2.1 Q4(ii) | 5 | Same figure | Two angles of the half triangle in radians | - | - | π/3 and π/6 |
| H Ex2.1 Q4(iii) | 5-6 | Same figure | Exact sin, cos, tan of π/3 and π/6 | Hence | Six values | √3/2, 1/2, √3; 1/2, √3/2, √3/3 |
| H Ex2.1 Q5 | 6 | Angle π/4 | Prove sin, cos and tan values | By drawing a suitable right-angled triangle | Proof; the student chooses the triangle | Isosceles right triangle 1, 1, √2 gives √2/2, √2/2, 1 |
| H Ex2.1 Q6 | 6 | Ten trig expressions and five value cards | Match expressions to equal values | No calculator | Matching task; each value used twice | 1/2: cos 5π/3, sin 5π/6. √2/2: cos(−π/4), sin 9π/4. −1: tan 3π/4, cos π. √3: tan 4π/3, tan(−5π/3). √3/2: sin 2π/3, cos 11π/6 |
| HQ Q4 | 1 | √8 × sin 315° × cos 30° | Exact value | Write down | Degrees; negative quadrant | −√3. HS right |

## Related angles: symmetry and periodicity

Rows: C 8, H 3, HQ 0 (total 11).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WE7.4a | 5 | sin θ = 0.6 | sin(π − θ) | - | Read from the graph | 0.6. Answer right; the figure carries a wrong label (C-D1) |
| C WE7.4b | 5-6 | sin θ = 0.6 | sin(θ + π) | - | Sign changes | −0.6. Printed answer right |
| C WiO7.1 | 6 | cos θ = 0.2 and three offered solutions for cos(π + θ) | Choose the right one and find the errors | - | Errors: cosine treated as additive; early rounding | Solution 2 (−0.2). Solution 1 wrong rule. Solution 3 rounds θ, and even its own figure is cos 4.51 = −0.201, not −0.202 (C-D2) |
| C Ex7A Q6 | 7-8 | sin π/7 = 0.434 | Four related sines | No calculator | Angles up to 29π/7 | 0.434, 0.434, −0.434, −0.434 |
| C Ex7A Q7 | 8 | cos π/5 = 0.809 | Four related cosines | No calculator | Cosine symmetry | −0.809, 0.809, 0.809, −0.809 |
| C Ex7A Q8 | 8 | tan π/8 = 0.414 | Four related tangents | No calculator | Period π | 0.414, −0.414, 0.414, −0.414 |
| C Ex7A Q13 | 8 | cos(π + x) + cos(π − x) | Simplify | - | Algebraic angle | −2cos x |
| C Ex7A Q14 | 8 | Sum of five shifted sines | Simplify | - | Shifts of π/2 up to 2π | sin x |
| H Ex2.1 Q1 | 5 | cos π/6 | The other angle with the same cosine | 0 ≤ θ ≤ 2π | One-line symmetry | 11π/6 |
| H Ex2.1 Q9 | 6 | Four statements with an unknown shift k | Smallest positive k for each | k in radians | Reverse question: find the shift | π, π/2, π, π/2 |
| H Ex2.1 Q10 | 6 | Three equations of the form f(unknown) = f(given angle) | Find the unknown in a stated interval | 0 < x < π/2; π < y < 2π; 0 < k < 1/2 (angle kπ) | Interval picks one angle | x = 2π/7; y = 8π/5; k = 1/3 |

## Trigonometric graphs: draw, sketch or read features

Rows: C 20, H 2, HQ 0 (total 22).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C Ex7A Q5 | 7 | sin x and cos x over four intervals | Sketch | Intervals in multiples of π | Negative start values | Standard curves; sin on [−π/2, π/2] rises from −1 to 1; cos on [−π, 2π] starts and ends at −1 and 1 |
| C WE7.7a | 17 | y = 4cos(x/3) | Sketch | 0 ≤ x ≤ 6π | One full stretched period | Maxima at 0 and 6π, minimum −4 at 3π. Printed figure right; the printed horizontal stretch factor 1/3 is wrong, it is 3 (C-D20) |
| C WE7.7b | 17 | Same function | Amplitude and period | Write down | Period 2π/b with b below 1 | 4 and 6π. Printed working right |
| C WE7.8a | 17-18 | y = sin(x − π/3) + 2 | Sketch | 0 to 2π | Translation in both directions | Right π/3, up 2. Printed curves right (drawn a little left of x = 0); the axis mark −1 should be −π/2 (C-D21) |
| C WE7.8b | 18 | Same function | Maximum and minimum points | - | Shift the known turning points | (5π/6, 3), (11π/6, 1). Printed working right |
| C WE7.9 | 18-19 | Graph with labelled turning points, y = a sin bx + d | Find a, b, d | - | Three constants from turning points | a = 3, b = 2, d = 1. Printed working right |
| C Ex7C Q1 | 20 | Four sine or cosine functions | Amplitude and period | x in radians | Includes sin πx (period a number) | 3, π/2; 1, 4π; 1, 2π/3; 2, 2 |
| C Ex7C Q2 | 20-21 | Eight graphs: shifted cos and sin, sin 2x, cos 3x, two shifted tan, 3cos x − 2, 2sin x + 1 | Sketch with maximum and minimum points | Stated intervals | The two tan graphs have no turning points | a(i) max (π/3, 2), min (4π/3, −2). a(ii) max (0, 3), (2π, 3), min (π, −3). b sin 2x: max (−3π/4, 1), (π/4, 1), min (−π/4, −1), (3π/4, −1); cos 3x: max (0, 1), (2π/3, 1), min (π/3, −1), (π, −1). c none. d(i) max 1 at 0, 2π, 4π, min −5 at π, 3π. d(ii) max (π/2, 3), min (−π/2, −1) |
| C Ex7C Q5 | 21 | Graph of y = p sin qx with 2π marked | Find p and q | 0 ≤ x ≤ 2π | Count periods | p = 5, q = 2 (the drawn curve misses the origin, C-D9) |
| C Ex7C Q6 | 21-22 | Graph of y = a cos(x − b) with four zeros marked in degrees | Find a and b | 0° to 720° | Degrees inside a radians chapter; b not unique | a = 2, b = 20° (smallest positive; b + 360n, or a = −2 with b = 200°, also fit) |
| C Ex7C Q7a | 22 | y = 1 + sin 2x and y = 2cos x | Sketch on one set of axes | 0 ≤ x ≤ 2π | Two curves | Curves cross at x ≈ 0.458 and 4.97 |
| C Ex7C Q7b | 22 | Same graphs | Number of solutions of the equation | Hence | Count intersections | 2 |
| C Ex7C Q7c | 22 | Same equation | Number of solutions on a wider interval | −2π ≤ x ≤ 6π | Scale by number of periods | 8 |
| C Ex7C Q9a | 22 | y = 2cos(x + 60°) | Sketch | 0° to 360° | Degrees | Starts and ends at 1 |
| C Ex7C Q9b | 22 | Same | Maximum and minimum points | - | - | (300°, 2), (120°, −2) |
| C Ex7C Q9c | 22 | The same curve moved down 1 | Turning points | Write down | Reuse by translation | (300°, 1), (120°, −3) |
| C MP10 | 42 | One period of a sine graph with maximum (2, 5) | Find a and b | - | x-value of the peak is not a multiple of π (equals sign missing in the stem, C-D10) | a = 5, b = π/4 |
| C MP13a | 43 | f(x) = 3 sin 2(x − π/3) | Period | - | Bracketed shift | π |
| C MP13b | 43 | Same | Where the graph crosses the x-axis | x in [0, 2π] | Coordinates | (π/3, 0), (5π/6, 0), (4π/3, 0), (11π/6, 0) |
| C MP13c | 43 | Same | Sketch with maximum and minimum points | Hence, [0, 2π] | - | max (7π/12, 3), (19π/12, 3); min (π/12, −3), (13π/12, −3) |
| H Ex2.1 Q7 | 6 | y = sin x | Draw it and read two solutions of sin x = 0.6 | 0 to 2π; technology allowed | Graphical solving | x ≈ 0.644, 2.50 |
| H Ex2.1 Q8 | 6 | y = sin x and y = cos x | Draw both and solve sin x = cos x | 0 to 2π | Graphical solving | π/4, 5π/4 |

## Inverse trigonometric functions

Rows: C 16, H 0, HQ 0 (total 16).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WiO7.2 | 12 | arctan 1 with three offered solutions | Choose the right one and find the errors | - | Errors: reciprocal; degrees | Solution 1 (π/4). Solution 2 reads the inverse as 1/tan; solution 3 answers in degrees |
| C Ex7B Q1 | 14 | arccos 0.6, arcsin 0.2, arctan(−3), arcsin(−0.8) | Calculator values | Radians, 3 s.f. | Negative arguments | 0.927, 0.201, −1.25, −0.927 |
| C Ex7B Q2 | 14 | Six inverse values of special ratios | Exact values | No calculator | Range decides the sign | π/6, π/6, −π/3, 3π/4, −π/2, π/4 |
| C Ex7B Q3 | 14-15 | Eight compositions inverse(function(angle)) | Exact values | No calculator | Angle outside the principal range | π/3, 5π/6, π/3, π, π/3, −π/4, −π/4, −π/6 |
| C Ex7B Q4 | 15 | arcsin x, arccos 2x, arctan(3x − 1) each set to an angle | Solve | No calculator | Argument is linear in x | √3/2; −√3/4; (3 − √3)/9 |
| C Ex7B Q8 | 15 | y = 3 arcsin x | Sketch | −1 ≤ x ≤ 1 | Vertical stretch of an inverse graph | Ends (−1, −3π/2), (1, 3π/2) through the origin |
| C Ex7B Q12 | 16 | A claim that arccos(cos x) = x for every x | Disprove by counter-example | - | Disproof | x = −π/2 gives π/2 |
| C Ex7B Q14a | 16 | arctan against arcsin ÷ arccos | Disprove equality by counter-example | - | x = 0 does not work (both sides 0) | x = 1/2: 0.464 against 0.5 |
| C Ex7B Q14b | 16 | arcsin x | Express using arccos x | - | Identity | π/2 − arccos x |
| C Ex7B Q14c | 16 | 2 arctan x = arcsin x + arccos x | Solve | - | Uses part b | x = 1 |
| C MP9 | 42 | x = arcsin(sin 2π/3) | Number of solutions | Multiple choice | The expression is a single number | B: one (x = π/3) |
| C MP17a | 43 | y = arccos x (written with the −1 index) | Sketch and give end points | Radians; past exam question | - | (−1, π), (1, 0) |
| C MP17b | 43 | y = π − arccos x | Sketch and give end points | Radians | Reflection then translation | (−1, 0), (1, π) |
| C MP23a | 44 | sin(arcsin x) | Write down an expression | - | Composition | x |
| C MP23b | 44 | sin(arccos x) | Show it equals √(1 − x²) | Show that | Uses sin² + cos² = 1 with range | sin is non-negative on [0, π] |
| C MP23c | 44 | arcsin x = arccos x | Solve | Hence; 0 ≤ x ≤ 1 | - | √2/2 |

## Solving trigonometric equations

Rows: C 16, H 0, HQ 4 (total 20).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WE7.5 | 12 | 3 arcsin 3x equal to a sum of two inverse values | Solve | - | Inverse-function equation | x = 1/6. Printed working right; side note calls both inverse terms arcsin (C-D3) |
| C WE7.6 | 13 | cos x = √2/2 | All solutions | Between −π and 2π | Graph and symmetry | −π/4, π/4, 7π/4. Printed working right |
| C WiO7.3 | 13-14 | tan 3x = √3 and three offered solutions | Choose the right one and find the errors | 0 < x < π/2 | Errors: dividing inside tan; adding the period to x instead of 3x | Solution 3 (π/9, 4π/9) |
| C Ex7B Q5 | 15 | Eight equations with exact ratios (cos, sin, tan) | All solutions | 0 to 2π, no calculator | Two solutions each | π/6, 11π/6; π/4, 7π/4; 2π/3, 4π/3; 5π/6, 7π/6; π/4, 3π/4; π/3, 2π/3; π/6, 7π/6; 3π/4, 7π/4 |
| C Ex7B Q6 | 15 | Eight equations, two each in cos, sin, tan and cos = 1 or 0 | Solve | 3 s.f.; stated intervals up to two turns; no calculator graphs | Negative ratios and negative intervals (misprint in c(i), C-D4) | a(i) 0.644, 5.64, 6.93, 11.9; a(ii) 0.841, 5.44, 7.12, 11.7; b(i) −2.21, −0.927, 4.07, 5.36; b(ii) −2.78, −0.358, 3.50, 5.93; c(i) −0.588, 2.55; c(ii) −1.25, 1.89; d(i) 0, 2π, 4π; d(ii) π/2, 3π/2, 5π/2, 7π/2 |
| C Ex7B Q7 | 15 | 2 sin x + 1 = 0 | Exact solutions | x in (−π, π) | Rearrange first | −5π/6, −π/6 |
| C Ex7B Q9 | 15 | tan 4x = √3 | Exact solutions | 0 ≤ x ≤ π | Multiple angle, four solutions | π/12, π/3, 7π/12, 5π/6 |
| C Ex7B Q10a | 16 | 3 cos x = tan x | Show sin x takes a given surd value | Show that | Identity then quadratic | 3s² + s − 3 = 0, s = (−1 + √37)/6 (other root below −1) |
| C Ex7B Q10b | 16 | Same equation | All solutions | 0 < x < 2π | - | 1.01, 2.13 |
| C Ex7B Q11 | 16 | 2 cos θ tan θ = tan θ | Exact solutions | θ in [0, π] | Must factorise, not cancel | 0, π/3, π |
| C Ex7B Q13 | 16 | sin(x²) = 1/2 | Exact solutions | −π < x < π | Squared angle; eight roots | ±√(π/6), ±√(5π/6), ±√(13π/6), ±√(17π/6) |
| C MP3 | 41 | 5 sin² θ = 4 cos² θ | Solve | −π ≤ θ ≤ π | Divide to tan²; both signs | ±0.730, ±2.41 |
| C MP18 | 43 | 2 cos(2x + π/3) = √2 | Exact solutions | x in [−π, π] | Shifted double angle | −7π/24, −π/24, 17π/24, 23π/24 |
| C MP19 | 43 | cos θ − 2 sin² θ + 2 = 0 | Exact solutions | θ in [0, 2π] | Identity to quadratic without constant | π/2, 2π/3, 4π/3, 3π/2 |
| C MP20a | 43 | Equation in sin² θ and cos θ | Show cos θ = 3/4 | Past exam question | Reject the other root | 4c² + 5c − 6 = 0, c = 3/4 (c = −2 rejected) |
| C MP20b | 43 | Same with 2x | Solve | Hence; 0 < x < 2π, 3 s.f. | Double angle | 0.361, 2.78, 3.50, 5.92 |
| HQ Q1 | 1 | sin θ = 0.25 | Solve | 0° < θ < 90° | Degrees, single root | 14.5°. HS right |
| HQ Q8 | 1 | cos θ = 0.43 | Solve | −90° < θ < 360°, degrees | Interval gives three roots | −64.5°, 64.5°, 295.5°. HS right |
| HQ Q9(i) | 1 | sin x cos x = 1/2 | Show π/4 is a solution (the equals sign is lost in this copy) | Exact values | Verification | (√2/2)² = 1/2. HS right |
| HQ Q9(ii) | 1 | Same equation | Another solution | −π < x ≤ π; write down | Third quadrant | −3π/4 (the only other one). HS right |

## Modelling with trigonometric functions

Rows: C 25, H 0, HQ 0 (total 25).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WE7.10a | 19 | Tide: high 16 m, low 10 m six hours later, graph | Find h = m + a cos bt | Given form | Constants from context | h = 13 + 3 cos(πt/6). Printed working right |
| C WE7.10b | 19-20 | Same model | First two times the depth is 12 m | After high tide | Solve the model | t = 3.65 and 8.35 h. Printed 3.64 and 8.34 are wrong (C-D5) |
| C WE7.11 | 20 | Point on a circle radius 2 cm, one turn in 3 s, starting on the positive x-axis | Height above the axis in terms of time | Constant speed | Build θ = kt | h = 2 sin(2πt/3). Printed working right |
| C Ex7C Q3a | 21 | Harbour depth d = 16 + 7 sin(πt/6) | Depth at low and high tide | - | Range of a model | 9 m and 23 m |
| C Ex7C Q3b | 21 | Same | Times of high tide | t hours after midnight | Periodic answers | 03:00 and 15:00 |
| C Ex7C Q4a | 21 | Spring length x = L + A cos 5πt with graph from 8 to 16 cm | Amplitude | Write down | Read from graph | 4 cm |
| C Ex7C Q4b | 21 | Same | Time for five oscillations | - | Period from the equation | 2 s |
| C Ex7C Q8 | 22 | Graph of water level below a walkway, y = a cos bt + m | Find a, b, m | - | Constants from a graph | a = 1.5, b = π/6, m = 4.5 |
| C Ex7C Q10a | 22-23 | Point on a vertical circle radius 5 cm, 10 s a turn | Find a and k in h = a sin kt | Given form | - | a = 5, k = π/5 |
| C Ex7C Q10b | 22 | Same | Time when 5 cm below the axis | First revolution | Lowest point | 7.5 s |
| C Ex7C Q11a | 23 | Ball on elastic strings, h = 120 − 10 cos 10t | Least and greatest height | - | Negative cosine | 110 cm and 130 cm |
| C Ex7C Q11b | 23 | Same | Time for one oscillation | - | - | π/5 ≈ 0.628 s |
| C Ex7C Q11c | 23 | Same | First time at greatest height | After release | - | π/10 ≈ 0.314 s |
| C Ex7C Q12a | 23 | Ferris wheel radius 12 m, centre 14 m up, θ from the downward vertical (figure) | Height in terms of θ | - | Angle measured from the bottom | h = 14 − 12 cos θ |
| C Ex7C Q12b | 23 | Same, one turn in 4 min, starts at bottom | θ in terms of t | Constant speed, t in minutes | - | θ = πt/2 |
| C Ex7C Q12c (expression) | 23 | Same | Height in terms of t | Write down | Combine a and b | h = 14 − 12 cos(πt/2) |
| C Ex7C Q12c (duration) | 23 | Same | How long the seat is above 20 m | - | Inequality over one turn | From 4/3 to 8/3 min: 4/3 min (80 s) |
| C MP2a | 41 | Wave height f(x) = 1.4 sin(3x − 0.1) − 0.6 | Amplitude | State | - | 1.4 m |
| C MP2b | 41 | Same | Distance between consecutive peaks | - | Period as a length | 2π/3 ≈ 2.09 m |
| C MP11a | 42 | Bridge shape y = 1.8 sin(x/3) | Width of the river | - | First zero | 3π ≈ 9.42 m |
| C MP11b | 42 | Same; barge 1.2 m high | Greatest width of barge | - | Two roots of y = 1.2 | 5.05 m |
| C MP11c | 42 | Same; barge 3.5 m wide | Greatest height of barge | - | Use symmetry about the middle | 1.50 m |
| C MP12a | 42-43 | Runner: distance north of centre 60 cos 0.08t | Time for one lap | t in seconds (typo in the question, C-D11) | Period | 78.5 s |
| C MP12b | 43 | Same | Length of track | - | Amplitude is the radius | 120π ≈ 377 m |
| C MP12c | 43 | Same | Speed | - | Length over time | 4.8 m/s |

## Arc length, and lengths or angles found from an arc

Rows: C 12, H 2, HQ 0 (total 14).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WE7.12a | 25 | Radius 5 cm, angle 0.6 rad | Minor arc | - | First use of l = rθ | 3 cm. Printed working right |
| C WE7.12b | 25-26 | Same | Major arc | - | Use 2π − θ | 28.4 cm. Printed working right |
| C Ex7D Q1 | 27 | (θ, r) = (1.2, 6.5), (0.4, 4.5) | Minor arc | - | Direct substitution | 7.8 cm, 1.8 cm |
| C Ex7D Q2 | 27 | (r, θ) = (15, 0.8), (1.4, 1.4) | Major arc | - | Reflex angle first | 82.2 cm, 6.84 cm |
| C Ex7D Q5 | 27 | Figure: radii 10 cm, angle 2.5 rad | Minor arc AB | - | Read from figure | 25 cm |
| C Ex7D Q6 | 27-28 | Radius 8 cm, minor arc 7.5 cm (figure) | Angle AOB | Radians then degrees | Reverse the formula | 0.9375 rad, 53.7° |
| C Ex7D Q7 | 28 | Radius 4 cm, major arc 15 cm | Smaller angle | - | Major arc given, minor angle asked | 2π − 3.75 = 2.53 rad |
| C Ex7D Q8 | 28 | Minor arc 12 cm, angle 1.6 | Radius | - | Reverse | 7.5 cm |
| C Ex7D Q11 | 28 | Major arc 28 cm; 2.1 rad marked on the minor side (figure) | Radius | - | Angle shown is not the one needed | 28 / (2π − 2.1) = 6.69 cm |
| C Ex7D Q14 | 28-29 | Equilateral triangle side 5 cm with an arc on each side centred at the opposite vertex | Perimeter of the figure | - | Three equal arcs | 5π ≈ 15.7 cm |
| C Ex7D Q15 | 29 | Rectangle 8 by 5 cm with a sector of radius 8, 0.7 rad on top (figure) | Perimeter | - | Composite outline; dashed edge excluded | 8 + 5 + 5.6 + 8 + 5 = 31.6 cm |
| C Ex7D Q17 | 29 | Isosceles triangle (sides 5 cm, base angles 15°) on a curved region drawn as a semicircle | Exact perimeter | The circle of the curve is not stated (C-D8) | Under-determined as worded | Semicircle reading (matches drawing): 10 + 5π cos 15° ≈ 25.2 cm. Arc centred at the apex: 10 + 25π/6 ≈ 23.1 cm |
| H Ex2.2 Q1 | 9 | Arc 2π cm, angle π/2 | Radius | - | Reverse | 4 cm |
| H Ex2.2 Q2(a) | 9 | Two sectors (figure): 3 cm with π/3; 4 cm with 7π/4 | Arc length | - | One reflex sector | π cm; 7π cm |

## Sector area and perimeter, and problems that join arc and area

Rows: C 17, H 12, HQ 4 (total 33).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WE7.13 | 26-27 | Sector perimeter 12 cm, angle 50° | Area | - | Degrees must be converted; r first | 7.61 cm². Printed 7.63 is wrong (C-D6) |
| C Ex7D Q3 | 27 | (r, α) = (5, 1.3), (0.4, 0.9) | Minor sector area | - | Direct | 16.25 cm², 0.072 cm² |
| C Ex7D Q4 | 27 | (r, θ) = (13, 0.8), (1.4, 1.4) | Major sector area | - | Reflex angle first | 463 cm², 4.79 cm² |
| C Ex7D Q9 | 28 | Radius 10 cm, minor sector 40 cm² | Angle | - | Reverse | 0.8 rad |
| C Ex7D Q10 | 28 | Radius 21 cm, major sector 744 cm² | Smaller angle | In degrees | Reverse and convert | 166.7° |
| C Ex7D Q12 | 28 | Angle 1.2, area 54 cm² | Radius | - | Square root | √90 = 9.49 cm |
| C Ex7D Q13 | 28 | Sector perimeter 28 cm, 1.6 rad (figure) | Area | - | Perimeter to radius first | r = 70/9; area 48.4 cm² |
| C Ex7D Q16 | 29 | Angle 162°, area 180 cm² | Radius | - | Degrees given | 11.3 cm |
| C Ex7D Q18 | 29 | Perimeter 12 cm, angle 0.4 | Radius | - | p = r(2 + θ) | 5 cm |
| C Ex7D Q19 | 29 | Sector radius 6 cm, angle 45°, a triangle of height 3 cm removed (figure) | Shaded area | - | Sector minus a triangle with one corner part-way along a radius | 9π/2 − 9 = 5.14 cm² |
| C Ex7D Q20 | 29 | Perimeter 7 cm, area 3 cm² | Possible radii | - | Simultaneous equations, two answers | r = 1.5 or 2 |
| C Ex7D Q21 | 29-30 | Radius 5 cm; major minus minor sector = 15 cm² | Angle | - | Difference of sectors | π − 0.6 = 2.54 rad |
| C Ex7D Q22 | 30 | Sector rolled into a cone of height 12, diameter 18 (figure) | Sector angle | - | Slant height is the radius; arc is the base circle | 6π/5 = 3.77 rad |
| C MP6 | 41 | Sector perimeter 36 cm, radius 10 cm | Area | - | Angle first | 80 cm² |
| C MP8a | 42 | Sector radius 6 cm, 0.5 rad (figure) | Area | Past exam question | - | 9 cm² |
| C MP8b(i) | 42 | Same | Arc length | - | - | 3 cm |
| C MP8b(ii) | 42 | Same | Show perimeter = k × arc with integer k | Hence, show that | Ratio statement | 15 = 5 × 3, k = 5 |
| H Act2.1 | 7 | Angle θ radians and its degree measure | Complete arc and sector formulae in both units | Table | Degree formulae wanted for contrast | rθ and πrα/180; r²θ/2 and πr²α/360 |
| H E2.2(i) | 8 | Sector angle 2π/3, radius 6 cm (figure) | Exact arc, perimeter and area | Exact | Three results | 4π cm; 4π + 12 cm; 12π cm². Printed working right |
| H Ex2.2 Q2(b) | 9 | The two sectors of Q2 | Perimeter | - | Add two radii | π + 6 cm; 7π + 8 cm |
| H Ex2.2 Q2(c) | 9 | The two sectors of Q2 | Area | - | - | 3π/2 cm²; 14π cm² |
| H Ex2.2 Q3 | 9 | Table of r, θ, arc s, area A with two entries given per row | Complete the table | - | Four different pairs given; (θ, s) comes twice | (θ 0.5, A 4); (r 1.5, A 3π/8); (θ 0.8, s 4); (r 1.875, A 1.41); (r 2√3, s 4√3π/3 ≈ 7.26) |
| H Ex2.2 Q4(i) | 9 | Cricket: 100° sector, boundary 80 yards | Length of boundary to patrol | - | Context in degrees | 139.6 yards |
| H Ex2.2 Q4(ii) | 9 | Same | Area to cover | - | - | 5585 square yards |
| H Ex2.2 Q5(i) | 9 | Radius 6 cm, sector perimeter 5π + 12 (figure) | Exact sector area | Exact | Angle from the perimeter first | θ = 5π/6; 15π cm² |
| H Ex2.2 Q8 | 10 | Brooch: disc 4.4 cm, four cut-outs (angle π/4, radius 1.8 cm, centre 1 cm across), 1 mm thick | Volume of silver | Unit change mm to cm | Annular sectors and a volume | (4.84π − (π/2)(3.24 − 0.25)) × 0.1 = 1.05 cm³ (centre solid, as drawn) |
| H Ex2.2 Q10(i) | 10 | Garden: radii 3 m and 8 m, angle POA π/4, grass paths (figure) | Area of sector OPA | - | - | 9π/8 = 3.53 m² |
| H Ex2.2 Q10(ii) | 10 | Same; needs angle QOB from symmetry | Area of sector OQB | Triangle angle π/12 carried from Q9 | Angle assembled from three parts | QOB = 5π/12; 40π/3 = 41.9 m² |
| H Ex2.2 Q10(iii) | 10 | Same | Area of flower bed PABQ | - | Large sector − small sector − two triangles | 32.1 m² (the data are slightly inconsistent, H-D4) |
| HQ Q3 | 1 | Arc 20 cm, area 160 cm² | Radius | - | Use area = half r × arc | 16 cm. HS right |
| HQ Q5 | 1 | Radius 8 cm, arc 6 cm | Sector area | - | Angle first | 24 cm². HS right |
| HQ Q10(i) | 1 | Sector with perimeter 12 cm, radius r (the letter is lost in one place in this copy) | Area in terms of r | - | Algebraic | 6r − r². HS right |
| HQ Q10(ii) | 1 | Same | Angle when the area is greatest | - | Maximise a quadratic | r = 3, θ = 2 rad. HS right |

## Segments, chords and composite regions

Rows: C 26, H 12, HQ 9 (total 47).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C WE7.14a | 31 | Radius 7 cm, 0.8 rad (figure) | Perimeter of the segment | - | Arc plus chord by cosine rule | 11.1 cm. Printed answer right |
| C WE7.14b | 31 | Same | Area of the segment | - | Sector minus triangle | 2.02 cm². Printed answer right; intermediate line inconsistent and triangle mislabelled (C-D7) |
| C WE7.15a | 32 | Two circles radius 12 cm, each centre on the other (figure) | Exact angle PC1Q | Radians | Draw the radii | 2π/3. Printed working right |
| C WE7.15b | 32-33 | Same | Exact overlap area | Exact | Two equal segments | 96π − 72√3 cm². Printed working right |
| C Ex7E Q1 | 33 | Four figures (r, θ): (1.2, 0.8), (3, 1.2), (11, 2.8), (8.2, 2.6) | Chord AB | - | Cosine rule or 2r sin(θ/2) | 0.935, 3.39, 21.7, 15.8 cm |
| C Ex7E Q2 | 33 | Figures of Q1 | Perimeter of each minor segment | - | Arc + chord | 1.89, 6.99, 52.5, 37.1 cm |
| C Ex7E Q3 | 33 | Figures of Q1 | Area of each minor segment | - | Sector − triangle | 0.0595, 1.21, 149, 70.1 cm² |
| C Ex7E Q4 | 33 | Radius 5 cm, minor segment 15 cm² | Show sin θ = θ − 1.2 | Show that | Equation not solved | 12.5(θ − sin θ) = 15; root θ ≈ 2.08 |
| C Ex7E Q5a | 34 | Circles 6 cm and 4 cm, angle PAQ 45° (figure) | Show PQ = 6√(2 − √2) | Show that | Exact chord | PQ² = 72 − 36√2 |
| C Ex7E Q5b | 34 | Same | Angle PBQ | - | Sine of half angle | 70.1° (1.22 rad) |
| C Ex7E Q5c | 34 | Same | Shaded overlap area | - | Segments of two different circles | 1.41 + 2.26 = 3.67 cm² |
| C MP5a | 41 | Rectangle 7 by 2 with two sectors on a straight line, angle π/6 (figure) | Angle COQ | Write down | Vertically opposite then complement | π/3 |
| C MP5b | 41 | Same | Area of whole shape | - | Rectangle plus two sectors | 14 + 19π/4 = 28.9 cm² |
| C MP5c | 41 | Same | Perimeter | - | Outline only | 18 + 11π/6 = 23.8 cm |
| C MP7a | 41 | Radius 7 cm, chord at 1.4 rad (figure) | Segment area | - | - | 10.2 cm² |
| C MP7b | 41 | Same | Segment perimeter | - | - | 18.8 cm |
| C MP15a | 43 | Two equal circles radius r meeting at S, T; angle ASB 90°; no figure | Explain why angle SAT is 90° | Explain | Geometry argument | ASBT has four sides r and a right angle, so it is a square |
| C MP15b | 43 | Same | AB in terms of r | - | Diagonal | r√2 |
| C MP15c | 43 | Same | Area of sector AST | - | Quarter circle | πr²/4 |
| C MP15d | 43 | Same | Overlap area | - | Two segments | r²(π/2 − 1) |
| C MP16 | 43 | Tangent from A to circle radius 4, OA 8 (figure) | Shaded area | - | Right-angled triangle minus sector | 8√3 − 8π/3 = 5.48 cm² |
| C MP22a | 44 | Chain round cogs radii 8 and 3, centres 25 apart (two diagrams) | Angle O1AB with reason | Radians | Tangent ⟂ radius | π/2 |
| C MP22b | 44 | Same, with O2P parallel to AB | Explain why PO2 = AB | Explain | - | PABO2 is a rectangle |
| C MP22c | 44 | Same | Length AB | Hence | Pythagoras with 5 and 25 | 10√6 = 24.5 cm |
| C MP22d | 44 | Same | Angle θ at O1 | Radians, 4 s.f. | - | arccos 0.2 = 1.369 |
| C MP22e | 44 | Same | Length of chain | - | Two tangents, one reflex arc, one minor arc | 85.6 cm |
| H E2.2(ii) | 8 | Sector of E2.2 | Segment area | - | Sector − triangle | 12π − 9√3 = 22.1 cm². Printed "22 to 3 s.f." is wrong (H-D1) |
| H Ex2.2 Q5(ii) | 9 | Figure of Q5 | Exact area of triangle AOB | Exact | - | 9 cm² |
| H Ex2.2 Q5(iii) | 9 | Figure of Q5 | Exact area of shaded segment | Exact | - | 15π − 9 cm² |
| H Ex2.2 Q6 | 9 | Chord AB splits a circle in ratio 3 : 1 | Show θ − sin θ = π/2 | Show that | Segment is a quarter of the circle | ½r²(θ − sin θ) = ¼πr² (θ ≈ 2.31) |
| H Ex2.2 Q7(i) | 9 | Segment with radius r, angle θ (figure) | Show perimeter r(θ + 2 sin(θ/2)) | Show that | General formula | Arc rθ plus chord 2r sin(θ/2) |
| H Ex2.2 Q7(ii) | 9 | Same | Show area ½r²(θ − sin θ) | Show that | General formula | Sector minus triangle |
| H Ex2.2 Q9(i) | 10 | Triangle sides 3 m, 8 m, included angle π/12 (figure) | Length AB | 2 d.p. | Cosine rule in radians | 5.16 m |
| H Ex2.2 Q9(ii) | 10 | Same | Triangle area | 2 d.p. | Half ab sin C | 3.11 m² |
| H Ex2.2 Q11(i) | 10 | Radius 4 cm, angle 5π/6 (figure) | Segment area | - | - | 8(5π/6 − 1/2) = 16.9 cm² |
| H Ex2.2 Q11(ii) | 10 | Two circles radius 4 cm through each other's centres (figure) | Overlap area | - | Two segments of angle 2π/3 | 32π/3 − 8√3 = 19.7 cm² |
| H Ex2.2 Q12(i) | 10 | Three touching pencils radius 3.5 mm with a band (figure) | Area of the gap between them | - | Triangle minus three sectors | 1.98 mm² |
| H Ex2.2 Q12(ii) | 10 | Same | Length of stretched band | - | Three straights plus one full circle | 21 + 7π = 43.0 mm |
| HQ Q6 | 1 | Sides 14 and 10 cm, angle 0.5 rad | Triangle area | - | Calculator in radians | 33.6 cm². HS right |
| HQ Q7 | 1 | Radius 10 cm, chord 12 cm | Segment area | Which segment is not said | Find the angle from the chord | Minor 16.4 cm² (HS right); major 297.8 cm² also fits the wording |
| HQ Q12(i) | 1-2 | Sunset pictures: triangle base 6 height 4, circle radius 5 with its centre at the apex | Visible area of circle not hidden | - | Reflex sector | 62.5 cm². HS right |
| HQ Q12(ii) | 2 | Same, half the circle above the horizon | Visible area | - | Semicircle − triangle | 27.3 cm². HS right |
| HQ Q12(iii) | 2 | Same, apex on the circumference | Visible area | - | Segment − triangle; centre 1 cm below | 17.3 cm². HS right |
| HQ Q13(i) | 2 | Regular hexagons inside and outside a circle radius r (figure) | Exact area between them | Exact | Two hexagon areas | 2√3r² − (3√3/2)r² = (√3/2)r². HS right (one wrong term, H-D8) |
| HQ Q13(ii) | 2 | Same areas | Bounds for π in surd form | Deduce | Inequality from areas | 3√3/2 < π < 2√3. HS right |
| HQ Q14(i) | 2 | Crescent: larger radius 10, shorter arc 15, widest width 4, smaller circle through larger centre (figure) | Perimeter | Data over-determined and contradictory (H-D6) | Two circles | HS 40.2 is wrong (H-D7). Using radius 10 and width 4 (small radius 7): 15.50 + 21.71 = 37.2 cm. Using radius 10 and arc 15: 15 + 20.50 = 35.5 cm |
| HQ Q14(ii) | 2 | Same | Area | - | Difference of two segments | HS 73.9 is wrong (H-D7). Radius 10 and width 4: 47.4 cm². Radius 10 and arc 15: 41.6 cm² |

## Small-angle approximations

Rows: C 30, H 23, HQ 2 (total 55).

| ID | Page | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C Proof3 | 35 | Sector and isosceles triangle with angle θ (figure) | Prove sin θ ≈ θ for small θ | Radians | Sector area ≈ triangle area | Algebra right; the "nearly equal areas" step is a heuristic, not a rigorous proof |
| C Proof4 | 35-36 | Arc and chord AB (figure) | Prove cos θ ≈ 1 − θ²/2 | Radians | Arc ≈ chord with the cosine rule | Algebra right; same heuristic caveat |
| C WE7.16a | 36 | cos 0.4 | Estimate | Small-angle formula | 0.4 is not very small | 0.92. Printed working right |
| C WE7.16b | 36-37 | Same | Percentage error | - | Relative to calculator value | 0.115%. Printed working right |
| C WE7.17a | 37 | cos 3x | Approximate expression | Ignore x³ and above | Replace θ by 3x | 1 − 9x²/2. Printed working right |
| C WE7.17b | 37 | cos 3x (1 + sin 5x) | Approximate expression | Same | Product then truncate | 1 + 5x − 9x²/2. Printed working right |
| C WE7.18 | 37-38 | sin 4θ / (1 + cos θ) | Approximate expression | Ignore θ³ and above | Quotient, then binomial | 2θ. Final answer right; two middle lines have θ²/2 for θ²/4 (C-D12) |
| C Ex7F Q1 | 38 | sin, cos, tan of six small numbers | Approximate values | - | Negative angles | 0.2, −0.14, 0.955, 0.98, 0.12, −0.2 |
| C Ex7F Q2 | 38 | Six functions of a multiple or power | Small-angle approximation | - | Argument is nθ, x² or θ²/2 | 2θ, −3x, 1 − 9x²/2, 1 − 25θ²/2, x², θ²/2 |
| C Ex7F Q3 | 38 | Six products | Approximate expression | Ignore θ³ and above | Expand and truncate | 1 − 13θ²/2; 1 − 65θ²/8; 1 + 2θ − 2θ²; 1 − 2θ − θ²/2; 2 − 3θ − 2θ²; −3 + 8θ + 3θ² |
| C Ex7F Q4a | 38 | (1 − sin 2θ)(1 + 3 tan θ) | Approximation | - | - | 1 + θ − 6θ² |
| C Ex7F Q4b | 38 | Same at θ = 0.2 | Approximate value | Hence | Spot the θ | 0.96 (calculator 0.982) |
| C Ex7F Q5a | 38 | cos θ | Write as a + bθ + cθ² | θ small | b = 0 | 1, 0, −1/2 |
| C Ex7F Q5b | 38 | θ = π/6 | Approximate π | Use part a | Solve for π | √(72(1 − √3/2)) ≈ 3.106 |
| C Ex7F Q6a | 38 | (1 + sin 2x)³ | Approximate expression | Ignore x³ and above | Cube | 1 + 6x + 12x² |
| C Ex7F Q6b | 39 | x = 0.2 and 0.7 | Percentage error of the approximation | - | Shows the failure for larger x | 0.084%; 41.6% |
| C Ex7F Q7 | 39 | cos θ / (1 − sin 3θ) | Approximate expression | Up to θ² | Quotient by binomial | 1 + 3θ + 17θ²/2 |
| C Ex7F Q8 | 39 | cos 2θ / (1 + tan 3θ) | Approximate expression | Order not stated | Quotient | 1 − 3θ + 7θ² |
| C Ex7F Q9 | 39 | Small angle θ in degrees | Approximations for sin and cos | Degrees | Convert first | πθ/180; 1 − π²θ²/64800 |
| C Ex7F Q10a | 39 | √(1 + tan θ) | Approximation to θ² | (wording typo, C-D13) | Binomial on a root | 1 + θ/2 − θ²/8 |
| C Ex7F Q10b | 39 | Integral from 0 to π/10 | Approximate value | Hence | Integrate the approximation | 0.338 |
| C Ex7F Q11 | 39 | (3 + sin 2x)/(3 + tan x)² | Approximate expression | Ignore x³ and above | Negative square | 1/3 − x²/27 |
| C Ex7F Q12 | 39 | (4 + sin θ)/√(3 + cos θ) | Approximate expression | Ignore θ³ and above | Negative half power | 2 + θ/2 + θ²/8 |
| C Ex7F Q13a | 39 | The three approximations | Largest θ with error below 1% | - | Numerical search | sin 0.244, cos 0.662, tan 0.173 (rad, relative to true value) |
| C Ex7F Q13b(i) | 39 | cos θ = √(1 − sin² θ) | Show it gives the cosine approximation | Show that | Consistency check | √(1 − θ²) ≈ 1 − θ²/2 |
| C Ex7F Q13b(ii) | 39 | Same | Why not ± before the root | Explain | - | cos θ is positive near 0 |
| C MP4 | 41 | (1 − sin 0.2)(1 + cos 0.3) | Estimate | Small-angle approximations | Numbers not letters | 0.8 × 1.955 = 1.564 |
| C MP14 | 43 | cos θ / (1 + tan θ) | Approximate expression | Ignore θ³ and above | Quotient | 1 − θ + θ²/2 |
| C MP21a | 43 | √(4 + sin 3x) | Approximate expression | Ignore x³ and above | Take out the 4 | 2 + 3x/4 − 9x²/64 |
| C MP21b | 43 | Integral from 0 to π/8 | Estimate | Hence | - | 0.840 (numerical value 0.835) |
| H proof (sin, tan) | 11 | Sector between two triangles in a circle radius r (figures) | Show θ ≈ sin θ ≈ tan θ | Radians | Three areas | Printed argument is the book's own; algebra right |
| H discussion (radians) | 11 | The area argument | Why must θ be in radians | Discussion | - | The sector formula ½r²θ holds only in radians |
| H technology box | 12 | y = θ, sin θ, tan θ | Graph them and compare | 0 ≤ θ ≤ 0.2 | Software activity | Curves almost coincide: at 0.2, sin 0.1987, tan 0.2027 |
| H proof (cos) | 12 | Unit circle with right triangle (figure) | Derive cos θ ≈ 1 − θ²/2 | θ small, radians | Arc ≈ hypotenuse, Pythagoras | Algebra right |
| H discussion (very good) | 12 | Stated range −0.1 to 0.1 | Say what "very good" means; find the greatest percentage error | Discussion | Quantify accuracy | At 0.1: sin 0.167%, tan 0.33%, cos 0.0004% |
| H E2.3(i) | 13 | cos θ − cos 2θ | Approximation | θ and 2θ small | Difference | 3θ²/2. Printed working right |
| H E2.3(ii) | 13 | Same over θ² | Limit as θ → 0 | Hence | Limit notation | 3/2. Printed working right |
| H margin check (E2.3) | 13 | Result of E2.3 | Check by substituting θ = 0.2 downwards in steps of 0.02 | Side note | Numerical check | Values rise towards 1.5 (1.475 at 0.2) |
| H Ex2.3 Q1 | 13 | θ tan θ, 1 − cos θ, cos 2θ, sin θ + tan θ | Approximate expressions | θ small | Direct | θ², θ²/2, 1 − 2θ², 2θ |
| H Ex2.3 Q2 | 13 | Four quotients and products | Approximate expressions | Ignore θ³ | Cancel powers | 2; 1 − 5θ²/2; 1/2; −3θ |
| H Ex2.3 Q3(i) | 13 | sin 2θ + tan 3θ | Approximation | 3θ small | - | 5θ |
| H Ex2.3 Q3(ii) | 13 | Same over θ | Limit | Hence | - | 5 |
| H Ex2.3 Q4(i) | 13 | 1 − cos θ | Approximation | θ small | Repeats Q1(ii) | θ²/2 |
| H Ex2.3 Q4(ii) | 13 | Same over 4θ sin θ | Limit | Hence | - | 1/8 |
| H Ex2.3 Q5(i)-(ii) | 14 | 1 − cos 4θ; tan² 2θ | Approximate expressions | 4θ, 2θ small | - | 8θ²; 4θ² |
| H Ex2.3 Q5(iii) | 14 | Their quotient | Limit | Hence | - | 2 |
| H Ex2.3 Q6 | 14 | θ = sin θ = tan θ | Largest θ, to 2 d.p., by trial and improvement | Exact equality only holds at 0 (H-D3) | Read as "equal when rounded to 2 d.p." | 0.24, testing θ at 2 d.p. values (with θ free, a narrow window near 0.2683 also rounds all three to 0.27) |
| H Ex2.3 Q7 (root) | 14 | cos x + sin x + tan x = 1.2 | Smallest positive root by approximation | Radians | Quadratic from approximations | x² − 4x + 0.4 = 0, x ≈ 0.103 |
| H Ex2.3 Q7 (why) | 14 | Same | Why no second root this way | Explain | Validity | Other root 3.90 is not small |
| H Ex2.3 Q8(i) | 14 | Bent fencing blade as an arc, angle 2θ, radius r (figures) | Show CD = r(1 − cos θ) | Show that | Modelled geometry | OC = r cos θ |
| H Ex2.3 Q8(ii) | 14 | Same | Explain why angle BAE = θ | Explain | Tangent–chord angle | Half the central angle 2θ |
| H Ex2.3 Q8(iii) | 14 | Same | Show BE = 2r sin² θ | Show that | - | AB = 2r sin θ, BE = AB sin θ |
| H Ex2.3 Q8(iv) | 14 | Same | Deduce BE ≈ 4CD and that two rules agree | Deduce | Interprets the approximation | 2rθ² = 4 × rθ²/2 |
| HQ Q11(i) | 1 | (1 − cos θ)/(θ sin 2θ) (minus sign lost in this copy) | Show ≈ 1/4 | Small positive θ | Show that | HS right |
| HQ Q11(ii) | 1 | (1 − cos 3θ)/(θ tan 3θ), limit (minus sign and arrow lost in this copy) | Show the limit is 3/2 | Printed with ≈ (H-D5) | Limit | 3/2. HS right |

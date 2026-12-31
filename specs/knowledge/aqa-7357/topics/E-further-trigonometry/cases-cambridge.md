# E further trigonometry: Cambridge cases

Status: built by one agent from page images; two audit rounds applied, no blockers found, not reviewed by the owner.

Row rules, source codes, defect codes and level notes: [cases.md](cases.md). Defects are listed in [books-notes.md](books-notes.md). Questions are described in our own words.

## Prior-knowledge checks and opening prompts

Rows: C 5 (total 5).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C BYS1 | C1 p1 | cos x = 1/3 with x acute | Exact sin x and tan x | No calculator implied by 'exact' | Uses sin²x + cos²x = 1 and tan = sin/cos | sin x = 2√2/3, tan x = 2√2 |
| C BYS2 | C1 p1 | y = 1 − 3 sin 2x | Coordinates of the minimum point | x from 0 to π/2. Exact radian values are A level (owner's decision) | Transformed sine graph; radians | (π/4, −2) |
| C BYS3a | C1 p1 | sin 3x = 2 cos 3x | Solve | 0° ≤ x ≤ 90° | Divide to get tan 3x = 2; multiple angle | x = 21.1°, 81.1° |
| C BYS3b | C1 p1 | 2cos²θ − sin θ − 1 (printed with no '= 0') | Solve | θ from −π to π. Exact radian values are A level (owner's decision) | Quadratic in sin θ after an identity. Stem says equation but none is printed (C-D1) | Taking '= 0': θ = −π/2, π/6, 5π/6 |
| C prompt p2 | C1 p2 | Calculator values of sin and cos of 1.2, 0.3 and 1.5 | Find them and compare sin(A + B) with sin A and sin B | Radians | Opening activity for compound angles; no identity yet | sin: 0.932, 0.296, 0.997; cos: 0.362, 0.955, 0.0707. No simple additive link |

## Reciprocal trigonometric functions and ratios: values, definitions and triangles

Rows: C 10 (total 10).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C Ex8D Q1 | C2 p6 | sec 1.2, cosec 2.4, cot(−3.5), sec(−0.6), cosec 2π/5, cot 4π/3 | Values to 4 s.f. | Radians, calculator | Calculator has no reciprocal keys | 2.760, 1.480, −2.670, 1.212, 1.051, 0.5774 |
| C Ex8D Q2 | C2 p6-7 | cosec π/3, cosec π/4, sec 3π/4, sec 5π/6, cot(−π/4), cot(−2π/3), cosec 3π/2, cot π/2 | Exact values | Exact radian values are A level (owner's decision) | All quadrants; cot π/2 needs cot = cos/sin | 2√3/3, √2, −√2, −2√3/3, −1, √3/3, −1, 0 (under 1/tan, as the book defines cot, cot π/2 is undefined) |
| C Ex8D Q3 | C2 p7 | Triangle with 4 m altitude, sides 5 m and 6 m | Find cosec A and sec B | - | Reciprocal ratios from a diagram | cosec A = 5/4; sec B = 3√5/5 |
| C Ex8D Q6a | C2 p7 | tan θ = 4/3; tan θ = 2/5 | Exact sec θ | 0° < θ < 90° | sec² = 1 + tan² | 5/3; √29/5 |
| C Ex8D Q6b | C2 p7 | cosec θ = 5; cosec θ = 3 | Exact cot θ | θ in [0, π/2] | cosec² = 1 + cot² | 2√6; 2√2 |
| C Ex8D Q6c | C2 p8 | cot θ = 3; cot θ = 1/2 | Exact sin θ | π < θ < 3π/2 | Third quadrant: negative | −√10/10; −2√5/5 |
| C Ex8D Q6d | C2 p8 | sin θ = √2/3; sin θ = −1/2 | Possible values of sec θ | No quadrant given | Two signs | ±3√7/7; ±2√3/3 |
| C MP5b | C2 p10 | tan 135° | Write down | Degrees; special values are GCSE (owner's decision) | Recall | −1 |
| C MP8 | C2 p11 | 1/(cosec θ + cot θ) − 1/(cosec θ − cot θ) | Choose the simplified form | Multiple choice | Difference of squares gives cosec² − cot² = 1 | B: −2/tan θ |
| C MP10c | C2 p11 | tan 45° | Write down | Degrees; special values are GCSE (owner's decision) | Recall | 1 |

## Graphs, domains, ranges and transformations

Rows: C 1 (total 1).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C Ex8C Q5b | C2 p3 | y = sin x and y = 5 sin x + 12 cos x | Two successive transformations | Hence | Reads the R form as a graph change | Translate by −1.176 parallel to x, then stretch ×13 parallel to y |

## Inverse trigonometric functions and compositions

Rows: C 9 (total 9).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C WE8.8a | C1 p10 | cos(2 arccos x) | Express in x | x from −1 to 1 | Double angle with A = arccos x | 2x² − 1. Right |
| C WE8.8b | C1 p10 | sin(2 arccos x) | Express in x | x from −1 to 1 | Needs the sign of sin(arccos x) | 2x√(1 − x²). Right; a line prints cos(arccos) with no x (C-D6); the sine is ≥ 0, not > 0, at x = ±1 |
| C Ex8B Q14a | C1 p12 | tan(arctan 1.2 + arctan 0.5) | Show it is 17/4 | - | Compound tan with inverse functions | 1.7/0.4 = 17/4 |
| C Ex8B Q14b | C1 p12 | tan(2 arctan 1/3) | Show it is 3/4 | - | Double tan with an inverse | Holds |
| C Ex8B Q15b | C1 p12 | cos(½ arccos x) | Show it equals √((1 + x)/2) | −1 ≤ x ≤ 1 | Hence; positive root since the half angle is in [0, π/2] | Holds |
| C Ex8D Q18 | C2 p8 | sec x | Inverse function in terms of arccos | No domain given for sec | Inverse of a reciprocal | arccos(1/x), for x ≤ −1 or x ≥ 1, when sec is restricted to [0, π] without π/2 (J) |
| C MP14a | C2 p12 | sin(arcsin x) | Write down | - | Inverse cancels | x, for −1 ≤ x ≤ 1 |
| C MP14b | C2 p12 | cos(arcsin x) | Show it is √(1 − x²) | - | Sign of cosine on [−π/2, π/2] | Holds |
| C MP14c | C2 p12 | sin(2 arcsin x) | Express in x | Hence | Double angle | 2x√(1 − x²) |

## Compound angles: expand, simplify and exact values

Rows: C 9 (total 9).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C WE8.1 | C1 p3 | sin 75° and cos 15° | Exact values | Degrees; special angles summed or subtracted; special values are GCSE (owner's decision) | Choose the pair (30° + 45°, 45° − 30°) | Both (√6 + √2)/4. Printed working right |
| C WiO8.1 | C1 p3-4 | cos(x − π/3) and three offered expansions | Pick the correct solution and name the errors | x in radians. Exact radian values are A level (owner's decision) | Errors: function distributed over the subtraction; wrong sign | Solution 3 is right: ½cos x + (√3/2) sin x. Solution 1 treats cos as linear; solution 2 uses the sum sign |
| C Ex8A Q1 | C1 p4 | sin(x + π/3), sin(x − π/4), cos(x + 3π/4), cos(x − 3π/2) | Write each as a sin x + b cos x with exact a, b | No calculator. Exact radian values are A level (owner's decision) | Expansion; obtuse and reflex shifts (stem says 'each angle' for each expression, C-D2) | (a, b) = (½, √3/2); (√2/2, −√2/2); (−√2/2, −√2/2); (−1, 0) |
| C Ex8A Q2 | C1 p5 | cos 75°, sin 7π/12, tan 105°, sin π/12 | Exact values | No calculator. Mixed units. Exact radian values are A level (owner's decision) | Includes tan and an obtuse angle | (√6 − √2)/4; (√6 + √2)/4; −2 − √3; (√6 − √2)/4 |
| C Ex8A Q3a | C1 p5 | Two right triangles sharing a horizontal side (20 cm, 16 cm; 5 cm) | Exact cos(A − B) | No calculator | Ratios read from a diagram; the shared side (12 cm) is found first | 56/65 |
| C Ex8A Q3b | C1 p5 | Triangle split by a 4 m altitude; sides 5 m and 6 m | Exact cos(A − B) | No calculator | One ratio is a surd | (8 + 3√5)/15 |
| C Ex8A Q4b | C1 p5 | sin(x + π/4) + cos(x + π/4) | Simplify | Radians. Exact radian values are A level (owner's decision) | Result is a single function | √2 cos x |
| C Ex8A Q5a | C1 p5 | tan(θ − π/4) | Express in terms of tan θ | Exact radian values are A level (owner's decision) | tan formula with tan π/4 = 1 | (tan θ − 1)/(1 + tan θ) |
| C MP3a | C2 p10 | cos(x + π/3) | Write as a cos x + b sin x | Exact radian values are A level (owner's decision) | Expansion | ½cos x − (√3/2) sin x |

## Double and multiple angles: simplify, exact values and expressions

Rows: C 16 (total 16).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C WE8.3 | C1 p7 | cos 30° | Show sin 15° = √((2 − √3)/4) | Degrees; special values are GCSE (owner's decision) | Half-angle use of cos 2A; choose the positive root | Right |
| C WE8.6 | C1 p9 | cos 4x | Express in terms of cos 2x, then in terms of cos x | - | Double angle used twice | 2cos²2x − 1 and 2(2cos²x − 1)² − 1. Right |
| C Ex8B Q1a | C1 p10 | cos θ = −1/4; then sin A = −2/3 | Exact cos 2θ and cos 2A | - | Choose the form of cos 2 that needs no root | −7/8; 1/9 |
| C Ex8B Q1b | C1 p10-11 | sin x = 1/3; sin x = 3/5 | Exact sin 2x | 0 < x < π/2 | Cosine positive | 4√2/9; 24/25 |
| C Ex8B Q1c | C1 p11 | sin x = 3/4; sin x = 2/3 | Exact sin 2x | π/2 < x < π | Cosine negative | −3√7/8; −4√5/9 |
| C Ex8B Q2 | C1 p11 | sin²22.5°, cos²22.5°, cos²75°, sin²75° | Exact values | No calculator. Degrees; special values are GCSE (owner's decision) | Half-angle use of cos 2A | (2 − √2)/4; (2 + √2)/4; (2 − √3)/4; (2 + √3)/4 |
| C Ex8B Q3 | C1 p11 | 2cos²3A − 1; 4 sin 5x cos 5x; 3 − 6 sin²(b/2); 5 sin(x/3) cos(x/3) | Simplify with a double-angle identity | - | Identities read backwards with multiples and fractions | cos 6A; 2 sin 10x; 3 cos b; (5/2) sin(2x/3) |
| C Ex8B Q7b | C1 p11 | tan 45° = 1 and tan 2A | Show tan 22.5° = √2 − 1 | Degrees; special values are GCSE (owner's decision) | Quadratic in tan; positive root | Holds |
| C Ex8B Q10a | C1 p11 | cos 3A | Express in cos A | - | Triple angle ('in terms cos A', 'of' missing, C-D7) | 4cos³A − 3cos A |
| C Ex8B Q10b | C1 p11 | tan 3A | Express in tan A | - | Triple angle for tan | (3t − t³)/(1 − 3t²), t = tan A |
| C Ex8B Q11a | C1 p11 | cos 4θ | Express in cos θ | - | Double angle twice | 8cos⁴θ − 8cos²θ + 1 |
| C Ex8B Q11b | C1 p11 | cos 4θ | Express in sin θ | - | Sine form | 8sin⁴θ − 8sin²θ + 1 |
| C Ex8B Q12b | C1 p12 | tan²(x/2) | Express in cos x | - | Divide the two results | (1 − cos x)/(1 + cos x) |
| C Ex8B Q13 | C1 p12 | a sin 4x = b sin 2x | Express sin²x in a and b | 0 < x < π/2 | Algebraic constants; sin 2x ≠ 0 lets it cancel | (2a − b)/(4a) |
| C MP5c | C2 p10 | tan 135° and tan 2A | Exact tan 67.5° | Hence | Half angle; positive root | 1 + √2 |
| C MP10d | C2 p11 | Parts a to c | Exact tan 15° and tan 75° | Hence | Roots of the cubic with tan 3A = 1 | 2 − √3; 2 + √3 |

## R form: rewrite, maximum and minimum

Rows: C 21 (total 21).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C Ex8A Q6a | C1 p5 | sin x cos π/4 + cos x sin π/4 | Single function, its maximum and the smallest positive x | Radians. Exact radian values are A level (owner's decision) | Compound formula read backwards | sin(x + π/4); maximum 1 at x = π/4 |
| C Ex8A Q6b | C1 p5 | 2cos x cos 25° + 2 sin x sin 25° | Single function, its maximum and the smallest positive x | Degrees | Factor 2 and subtraction form | 2cos(x − 25°); maximum 2 at x = 25° |
| C WE8.9a | C2 p1 | 3 sin x + 4 cos x | Write as R cos(x − α) | - | Form is named | 5 cos(x − 0.644). Right |
| C WE8.10a | C2 p2 | 4 sin x − 6 cos x | Write as R sin(x − θ) | R > 0, θ from 0 to π/2 | Surd R; variable θ (side note says α, C-D9) | 2√13 sin(x − 0.983). Right |
| C WE8.10b | C2 p2 | The same expression | Maximum value and the smallest positive x | Exact radian values are A level (owner's decision) | Maximum is R | 2√13 at x = 2.55. Right |
| C Ex8C Q1 | C2 p3 | 4 sin x + 6 cos x; cos x + 3 sin x | Write as R sin(x + α) | R > 0, 0 < α < π/2 | Second has terms in the other order | 2√13 sin(x + 0.983); √10 sin(x + 0.322) |
| C Ex8C Q2 | C2 p3 | 2 sin θ − 2 cos θ; sin θ − √3 cos θ | Write as R sin(θ − a) | R > 0, 0 < a < 90° | Degrees; exact answers (angle letter printed a) | 2√2 sin(θ − 45°); 2 sin(θ − 60°) |
| C Ex8C Q3 | C2 p3 | √6 cos x − √2 sin x; 5 cos x − 5 sin x | Write as R cos(x + θ) | R > 0, 0 < θ < π/2. Exact radian values are A level (owner's decision) | Surd coefficients; exact | 2√2 cos(x + π/6); 5√2 cos(x + π/4) |
| C Ex8C Q4 | C2 p3 | 7 cos x + 6 sin x; 5 sin x + 12 cos x | Write as R cos(x − θ) | R > 0, 0 < θ < 90° | Degrees, inexact angle in the first | √85 cos(x − 40.6°); 13 cos(x − 22.6°) |
| C Ex8C Q5a | C2 p3 | 5 sin x + 12 cos x | Write as R sin(x + θ) | R > 0, 0 < θ < π/2 | Sine form | 13 sin(x + 1.176) |
| C Ex8C Q6a | C2 p3 | 3 sin x − 7 cos x | Write as R sin(x − θ) | R > 0, 0 < θ < π/2 | - | √58 sin(x − 1.166) |
| C Ex8C Q6b | C2 p3 | f(x) = 3 sin x − 7 cos x | Range | Hence | Range from R | −√58 ≤ f(x) ≤ √58 |
| C Ex8C Q7a | C2 p3 | 4 cos x − 5 sin x | Write as R cos(x + α) | R > 0, 0 < α < π/2 | - | √41 cos(x + 0.896) |
| C Ex8C Q8a | C2 p3 | √3 sin x + cos x | Write as R cos(x − θ) | R > 0, 0 < θ < π/2. Exact radian values are A level (owner's decision) | Exact | 2 cos(x − π/3) |
| C Ex8C Q8b | C2 p3 | y = √3 sin x + cos x | Coordinates of minimum and maximum points | x from 0 to 2π; hence. Exact radian values are A level (owner's decision) | Points, not just values | Maximum (π/3, 2); minimum (4π/3, −2) |
| C MP1 | C2 p10 | 8 sin x − 6 cos x | Choose the maximum value | Multiple choice | Maximum is R | c: 10 |
| C MP6c | C2 p11 | y = y₁ + y₂ | Write as R sin(x + α) | R > 0, 0 < α < π/2 | Sum of waves; the argument is 2πx/3, so the form needed is R sin(2πx/3 + α) (C-D14) | 1.5 sin(2πx/3 + 0.927) |
| C MP7a | C2 p11 | sin x − 3 cos x (marked AQA 2013; no marks recorded) | Write as R sin(x − α), α to 0.1° | R > 0, 0° < α < 90° | Degrees | √10 sin(x − 71.6°) |
| C MP13a | C2 p12 | √15 sin 2x + √5 cos 2x | Write as R sin(2x + α) | No range stated for R or α. Exact radian values are A level (owner's decision) | Double angle inside the R form; exact | 2√5 sin(2x + π/6) |
| C MP13b-i | C2 p12 | f(x) = 2/(5 + √15 sin 2x + √5 cos 2x) | Maximum as p + q√5 | p, q rational | Denominator minimised; rationalise | 2 + (4/5)√5 |
| C MP13b-ii | C2 p12 | The same f | Smallest x giving the maximum | Exact, in π. Exact radian values are A level (owner's decision) | No domain, so 'smallest' needs 'positive' (C-D15) | x = 2π/3 (smallest positive) |

## Solving trigonometric equations

Rows: C 35 (total 35).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C Ex8A Q5b | C1 p5 | tan(θ − π/4) = 6 tan θ | Find the two values of tan θ | Exact radian values are A level (owner's decision) | Leads to a quadratic in tan θ | tan θ = −1/2 or −1/3 |
| C Ex8A Q5c | C1 p5 | The same equation | Solve (hence) | 0 < θ < π. Exact radian values are A level (owner's decision) | Both roots obtuse | θ = 2.68, 2.82 rad |
| C Ex8A Q8b | C1 p5 | sin(x + π/6) + sin(x − π/6) = 3 cos x | Solve (hence) | 0 ≤ x ≤ π. Exact radian values are A level (owner's decision) | Left side becomes √3 sin x | x = π/3 |
| C Ex8A Q9b | C1 p6 | cos 3x + cos x = 3 cos 2x | Solve (hence) | x from 0 to 2π. Exact radian values are A level (owner's decision) | Use x + y = 3x, x − y = x; factorise, do not divide | cos 2x = 0: π/4, 3π/4, 5π/4, 7π/4 |
| C WE8.4 | C1 p7-8 | 6 sin x cos x = 1 | Solve | −π < x < π | Recognise sin 2x; interval doubles; four roots | x = 0.170, 1.40, −2.97, −1.74. Printed working right (side note repeats 'that', C-D3) |
| C WE8.5 | C1 p8 | cos 2x = cos x | Exact solutions | 0° ≤ x ≤ 360° | Quadratic in cos x; choose the form of cos 2x | 0°, 120°, 240°, 360°. Right (the degree sign is missing on 0, C-D4) |
| C WE8.7b | C1 p9-10 | sin 3x = sin x | Solve | x from 0 to 2π. Exact radian values are A level (owner's decision) | Cubic in sin x; keep the factor sin x | 0, π/4, 3π/4, π, 5π/4, 7π/4, 2π (seven roots). Printed final list omits π (C-D5) |
| C Ex8B Q4a | C1 p11 | sin 2x = 3 sin x | Solve | x from 0 to 2π. Exact radian values are A level (owner's decision) | Factorise out sin x | 0, π, 2π |
| C Ex8B Q4b | C1 p11 | cos 2x − sin²x = −2 | Solve | 0° ≤ x ≤ 180° | Reduces to sin²x = 1 | 90° |
| C Ex8B Q4c | C1 p11 | 5 sin 2x = 3 cos x | Solve | −π < x < π. Exact radian values are A level (owner's decision) | Factorise out cos x | ±π/2, 0.305, 2.84 |
| C Ex8B Q4d | C1 p11 | tan 2x − tan x = 0 | Solve | 0° ≤ x ≤ 360° | Factorise out tan x | 0°, 180°, 360° |
| C Ex8B Q6 | C1 p11 | cos²θ + cos 2θ = 0 | Find all values | θ from −π to π | cos²θ = 1/3; four roots, no exact form | ±0.955, ±2.19 |
| C Ex8B Q9a | C1 p11 | tan α tan 2α = 6 | Possible values of tan α | - | Values of the ratio only, no angle | ±√3/2 |
| C Ex8B Q9b | C1 p11 | tan α tan 2α = 1 | Solve, answers in terms of π | α in (0, π). Exact radian values are A level (owner's decision) | Exact angles | π/6, 5π/6 |
| C WE8.9b | C2 p1-2 | 3 sin x + 4 cos x = 2 | Solve (hence) | x from 0 to 2π | Shifted interval | 1.80, 5.77. Answers right; the shift is printed as 0.664 in three places on text and graph (C-D8) |
| C Ex8C Q7b | C2 p3 | 4 cos x − 5 sin x = 0 | Smallest positive x | Hence | A single root | x = 0.675 |
| C Ex8C Q9 | C2 p3 | 2 sin x − cos x = 2 | All roots to 3 s.f. | x in [0, 2π]. Exact radian values are A level (owner's decision) | No form given: choose R form | 1.57 (exactly π/2), 2.50 |
| C Ex8C Q10 | C2 p3 | sin 2x + cos 2x = 1 | Solve | −π ≤ x ≤ π. Exact radian values are A level (owner's decision) | R form with a double angle; interval ends count | −π, −3π/4, 0, π/4, π |
| C WE8.11 | C2 p5-6 | 2tan²x + 3/cos x = 0 | Solve | −π < x < π. Exact radian values are A level (owner's decision) | Write as sec; tan² = sec² − 1; reject cos x = 2 | x = ±2π/3. Working right; final line prints 2π/3 − 2π/3 (C-D12) |
| C Ex8D Q4 | C2 p7 | sec x = 2, 3; cosec x = 1.5, 2.7; cot x = 5, 0.5; sec 2x = 3; cosec 2x = 4 | Solve to 3 s.f. | x in [0, 2π] | Last two have a double angle (four roots) | 1.05, 5.24; 1.23, 5.05; 0.730, 2.41; 0.379, 2.76; 0.197, 3.34; 1.11, 4.25; 0.615, 2.53, 3.76, 5.67; 0.126, 1.44, 3.27, 4.59 |
| C Ex8D Q5 | C2 p7 | cosec θ = −2, −1; cot θ = √3, 1; sec θ = 1, −2/√3; cot θ = 0, −1 | Exact solutions | −π ≤ θ ≤ π. Exact radian values are A level (owner's decision) | Negative values; one-root cases; cot θ = 0 | −5π/6, −π/6; −π/2; −5π/6, π/6; −3π/4, π/4; 0; ±5π/6; ±π/2; −π/4, 3π/4 |
| C Ex8D Q8 | C2 p8 | 3 cosec²x = 4 | Solve | 0° < x < 360° | Both signs of sin x | 60°, 120°, 240°, 300° |
| C Ex8D Q9 | C2 p8 | cot x = 3 cos x | Solve to 3 s.f. | −π < x < π | Factorise out cos x; do not divide | ±1.57, 0.340, 2.80 |
| C Ex8D Q13b | C2 p8 | The same equation | Solve (hence) | x in [0, 2π]. Exact radian values are A level (owner's decision) | Two values of tan | π/4, 1.11, 5π/4, 4.25 |
| C Ex8D Q14b | C2 p8 | That fraction = 3 sin 2θ | Solve (hence) | θ in [−π, π]. Exact radian values are A level (owner's decision) | Factorise out cos θ; the fraction is undefined at sin θ = 0 | ±π/2, 0.165, −2.98 |
| C Ex8D Q15b | C2 p8 | The same with 2x, equal to 3 | Solve (hence) | 0° < x < 180° | θ = 2x, so tan 2x = 2/3 | 16.8°, 106.8° |
| C Ex8D Q17 | C2 p8 | cot²2θ = cosec 2θ + 1 | Solve | θ in [−π, π]. Exact radian values are A level (owner's decision) | Quadratic in cosec 2θ; six roots | −11π/12, −7π/12, −π/4, π/12, 5π/12, 3π/4 |
| C MP2b | C2 p10 | cos 2θ = sin θ | Exact solutions | 0 ≤ θ ≤ 2π. Exact radian values are A level (owner's decision) | Quadratic in sin θ | π/6, 5π/6, 3π/2 |
| C MP3b | C2 p10 | cos(x + π/3) = cos(x − π/3) | Exact solutions (hence) | x in [−2π, 2π]. Exact radian values are A level (owner's decision) | Reduces to sin x = 0; wording asks for one value (C-D13) | −2π, −π, 0, π, 2π |
| C MP6e | C2 p11 | Combined height = 0 | Smallest positive x | - | Zero of the model | x = 1.06 m |
| C MP6f | C2 p11 | Combined height = 1.3 | First two positive x | - | Two roots near the crest | x = 0.0579, 0.557 m |
| C MP7b | C2 p11 | sin x − 3 cos x + 2 = 0 | Solve to the nearest degree (hence) | 0° < x < 360° | Negative value after shift | 32°, 291° |
| C MP9b | C2 p11 | sin θ/(1 + cos θ) = 3 cot(θ/2) | Solve (hence) | θ in (0, 2π). Exact radian values are A level (owner's decision) | Left side is tan(θ/2); θ = π is excluded | 2π/3, 4π/3 |
| C MP11 | C2 p11 | 8 sec x − 2 sec²x = tan²x − 2 (marked AQA 2013) | Solve by forming a quadratic, 3 s.f. | 0 < x < 2π | Quadratic in sec x; one root rejected | 1.23, 5.05 |
| C MP12b | C2 p11 | The same with 2x − 0.6 | Solve to 2 d.p. | 0 < x < π | Both signs of sin; shifted double angle | 0.17, 0.43, 1.74, 2.00 |

## Proofs, derivations, show-that and reasoning

Rows: C 28 (total 28).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C Ex8A Q4a | C1 p5 | sin(x + π/3) + sin(x − π/3) | Show it equals sin x | Radians. Exact radian values are A level (owner's decision) | Cross terms cancel | Holds: 2 sin x cos π/3 = sin x |
| C Ex8A Q8a | C1 p5 | sin(A + B) + sin(A − B) | Show it equals 2 sin A cos B | - | Sum-to-product groundwork | Holds |
| C Ex8A Q9a | C1 p5 | cos(x + y) + cos(x − y) | Show it equals 2cos x cos y | - | As Q8a for cosine | Holds |
| C Proof 5 | C1 p2 | The identity for cos(A + B) | Prove the one for cos(A − B) | - | Replace B by −B, using even/odd symmetry | Printed proof right |
| C WE8.2 | C1 p4 | sin and cos compound identities | Prove the tan(A + B) identity | - | Divide top and bottom by cos A cos B | Printed proof right |
| C WE8.7a | C1 p9 | sin 3A | Show it equals 3 sin A − 4 sin³A | - | Compound then double angle | Printed proof right |
| C Ex8B Q5a | C1 p11 | (sin x + cos x)² and 1 + sin 2x | Prove the identity | - | Expand, Pythagoras, double angle | Holds |
| C Ex8B Q5b | C1 p11 | cos⁴θ − sin⁴θ and cos 2θ | Prove the identity | - | Difference of two squares | Holds |
| C Ex8B Q5c | C1 p11 | tan 2A − tan A and tan A / cos 2A | Prove the identity | - | Combine fractions | Holds |
| C Ex8B Q5d | C1 p11 | tan α − 1/tan α and −2/tan 2α | Prove the identity | - | Reverse of tan 2α | Holds |
| C Ex8B Q7a | C1 p11 | The tan(A + B) identity | Show the tan 2A identity | - | Set B = A | Holds |
| C Ex8B Q8 | C1 p11 | (1 − cos 2θ)/(1 + cos 2θ) | Show it equals tan²θ | - | Pick the cos 2θ forms that cancel 1 | Holds |
| C Ex8B Q12a | C1 p12 | cos²(x/2) and sin²(x/2) | Show the half-angle identities | - | cos 2A backwards | Both hold |
| C Ex8B Q15a | C1 p12 | cos²(A/2) | Show it equals ½(1 + cos A) | - | Same result as Q12a(i) | Holds |
| C derivation p13 | C1 p13 | 3 sin x + 4 cos x = 2 | Turn the left side into one function (worked in text) | - | Motivates R sin(x + y): R² = 25, tan y = 4/3 | 5 sin(x + 0.927) = 2. Right |
| C WE8.12 | C2 p6 | sec 2θ | Show it equals sec²θ/(2 − sec²θ) | - | Go through cos 2θ | Printed proof right |
| C Ex8D Q7 | C2 p8 | sin²θ + cot²θ sin²θ | Prove it equals 1 | - | cot = cos/sin | Holds |
| C Ex8D Q10 | C2 p8 | tan x + cot x and sec x cosec x | Show the identity | - | Common denominator | Holds |
| C Ex8D Q11 | C2 p8 | cosec 2x and ½ sec x cosec x | Prove the identity | - | Reciprocal of sin 2x | Holds |
| C Ex8D Q12 | C2 p8 | cot 2x and (cot²x − 1)/(2cot x) | Prove the identity | - | Reciprocal of tan 2x | Holds |
| C Ex8D Q13a | C2 p8 | sec²x − 3tan x + 1 = 0 | Show tan²x − 3tan x + 2 = 0 | - | Rewrite with tan | Holds |
| C Ex8D Q14a | C2 p8 | cot²θ/(1 + cot²θ) | Show it equals cos²θ | - | Uses cosec² | Holds where sin θ ≠ 0 |
| C Ex8D Q15a | C2 p8 | sin θ/(1 − cos θ) − sin θ/(1 + cos θ) | Prove it equals 2cot θ | - | Common denominator | Holds |
| C MP2a | C2 p10 | The cos(A + B) identity | Prove cos 2θ = 1 − 2sin²θ | - | Derivation on demand | Holds |
| C MP5a | C2 p10 | The tan(A + B) identity | Show the tan 2A identity | - | As Ex8B Q7a | Holds |
| C MP9a | C2 p11 | The cos(A + B) identity | Show cos 2θ = 2cos²θ − 1 | - | Derivation | Holds |
| C MP10b | C2 p11 | tan 3A | Show the triple-angle formula | - | As Ex8B Q10b | Holds |
| C MP12a | C2 p11 | 1/(1 + cos θ) + 1/(1 − cos θ) = 32 (marked AQA 2012) | Show cosec²θ = 16 | - | Common denominator | Holds |

## Small-angle approximations and limits

Rows: C 2 (total 2).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C Ex8A Q7 | C1 p5 | sin(π/3 + x) with x small | Approximate as a + bx + cx² | Ignore x³ and above. Exact radian values are A level (owner's decision) | Expansion then small-angle results | √3/2 + x/2 − (√3/4)x² |
| C Ex8D Q16 | C2 p8 | sec 3θ with θ small | Approximate, ignoring θ³ and above | - | Small-angle then binomial | 1 + 9θ²/2 |

## Modelling, geometry and supporting algebra

Rows: C 15 (total 15).

| ID | Page | Given | Asked | Conditions | What differs | My result |
|---|---|---|---|---|---|---|
| C MP4a | C2 p10 | Circle centre O radius r; triangle ABC inscribed with AC through O (figure), angle C = θ | Lengths AB and BC | In r and θ | Uses the angle in a semicircle (the figure, not the text, shows the diameter) | AB = 2r sin θ, BC = 2r cos θ |
| C MP4b | C2 p10 | The same figure | Area of triangle ABC | In r and θ | Right-angled triangle | 2r² sin θ cos θ |
| C MP4c | C2 p10 | The same figure | Area of triangle OBC | In r and θ | Isosceles triangle, angle π − 2θ | ½r² sin 2θ |
| C MP4d | C2 p10 | The two areas | Ratio OBC : ABC as k | k rational | Double angle cancels | k = 1/2 |
| C MP6a | C2 p10-11 | Wave graph: crest 1.2 at x = 0, trough at x = 1.5; y₁ = a cos px | Find a and p | Metres | Read a model from a graph | a = 1.2, p = 2π/3 |
| C MP6b | C2 p11 | y₂ = 0.9 sin(2πx/3) | Amplitude and period | Write down | Second wave | 0.9 m, 3 m |
| C MP6d | C2 p11 | The combined wave | Amplitude and period | - | Read from R form | 1.5 m, 3 m |
| C MP10a | C2 p11 | t³ − 3t² − 3t + 1 | Factorise into linear × quadratic | - | Algebra step for part d | (t + 1)(t² − 4t + 1) |
| C MP15a-i | C2 p12 | (x − √10)² | Expand | - | Algebra step | x² − 2√10 x + 10 |
| C MP15a-ii | C2 p12 | The expansion | Show x² + 10 ≥ 2√10 x | Hence | Square is non-negative | Holds |
| C MP15a-iii | C2 p12 | The inequality | State x for equality | - | - | x = √10 |
| C MP15b | C2 p12 | 3 m picture with its foot 2 m above the floor, viewed from d m away (figure) | Show tan θ = 3d/(d² + 10) | - | tan of a difference of two elevations | Holds |
| C MP15c | C2 p12 | The expression | Show tan θ ≤ 3√10/20 | Use part a | Bound via the inequality | Holds (d > 0) |
| C MP15d | C2 p12 | The bound | d giving the largest tan θ | Hence | Equality case | d = √10 |
| C MP15e | C2 p12 | The same | Distance and the largest angle | - | θ acute so largest tan gives largest θ; 'sits' in the stem, 'stand' here | √10 ≈ 3.16 m; θ = 25.4° (0.443 rad) |

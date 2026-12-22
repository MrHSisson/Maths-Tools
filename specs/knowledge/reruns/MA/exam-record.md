# MA exam record: dimensional analysis (self-checked rerun)

Every entry below was solved from the question page before its scheme was opened, then compared with the scheme and, where one exists, the examiner report. Question pages, schemes and reports were viewed as images (or read from the text layer where the maths survives); where the text layer drops fractions or signs, the printed image was checked instead.

Source sets (private, kept outside Git): **C** = current paper, 20 questions, scheme pack **Cm** (14 pp: schemes pp 2–11, reports pp 12–14); **L1** = Legacy 1 paper, 13 questions, scheme pack **L1m** (13 pp: schemes pp 2–11, reports pp 12–13). Mark totals check: C = 64 marks over 29 parts; L1 = 74 marks over 18 parts.

Tags are the MA K-steps (a navigation index of my own; [catalogues.md](catalogues.md) §6): K1 dimensions of a quantity; K2 test consistency; K3 dimensions of an unknown; K4 predict a formula (powers); K5 interpret and use the result; K6 convert units (textbook only). AO codes are those printed on Cm (L1m prints none). Mark-type codes: B, M, A, E, R as printed. Credit-code detail beyond what is printed is out of scope by Harry's decision.

## Current paper (C)

Question page: C p1 = C-1..4, p2 = C-5..7, p3 = C-8..10(a), p4 = C-10(b)..13(a), p5 = C-13(b)..15, p6 = C-16..18, p7 = C-19..20. Scheme page (Cm): p2 C-1,2; p3 C-3..5; p4 C-6..8; p5 C-9, 10(a); p6 C-10(b), 11; p7 C-12, 13; p8 C-14, 15; p9 C-16, 17; p10 C-18, 19; p11 C-20. Report page: p12 C-1..8; p13 C-9, 10, 16, 17; p14 C-18. No report for C-11..15, C-19, C-20.

| Entry | Part (marks) | Task | My answer (solved first) | K | Scheme marks and notes | Report |
|---|---|---|---|---|---|---|
| C-1 | (1) | State dimensions of power, MCQ ML²T, ML²T⁻¹, ML²T⁻², ML²T⁻³ | ML²T⁻³ (work/time) | K1 | B1 AO1.1b | All four options chosen; commonest wrong ML²T⁻¹ and ML²T⁻² |
| C-2 | (a) (1) | Explain what [k] = 1 means | k is dimensionless | K1/K3 | E1 AO2.4 "k has no dimensions" | Many said "no dimensions". Marks lost for "k is a constant" or "k has no units" |
| C-2 | (b) (3) | h = k mᵃuᵇgᶜ with [k] = 1: find a, b, c | a = 0, b = 2, c = −1 (h = ku²/g) | K4 | M1 AO1.1a equation with ≥3 of 4 dimensions right, must use [k] = 1; B1 a = 0; A1 b = 2, c = −1 | Step-by-step well done; an occasional, rare misconception about the dimensions, and some index slips; a = 0 almost universal |
| C-3 | (3) | a = −k mᵅρᵝvᵞ, k dimensionless, ρ in kg m⁻³, a in m s⁻², v in m s⁻¹: find α, β, γ | M: α + β = 0; L: γ − 3β = 1; T: γ = 2. So γ = 2, β = ⅓, α = −⅓ | K4 | M1 AO3.3 equation with ≥2 correct dimensions; A1 AO2.2a ≥1 value; A1 AO1.1b all three | Density dimension hard for some; a few used M for mass inside the notation; slips solving the simultaneous equations |
| C-4 | (1) | Dimensions of impulse, MCQ MLT⁻², MLT⁻¹, MLT, MLT² | MLT⁻¹ (force × time; Δ momentum) | K1 | R1 AO2.2a (2nd option) | Commonest wrong MLT⁻² |
| C-5 | (4) | t = 2π√(r³/(Gm)): determine [G] using dimensional analysis | Square: t² = 4π²r³/(Gm), G = 4π²r³/(mt²), [G] = L³M⁻¹T⁻² | K3 | B1 AO1.2 states [2π] = 1 or "dimensionless" (condone "no units"); M1 AO1.1a equation, must use dimensions; M1 AO1.1a one of L³, M⁻¹, T⁻² (condone units); A1 AO1.1b [G] = L³M⁻¹T⁻² | Biggest issue: not mentioning dimensions of 2π; "a constant" is not "dimensionless"; some minor algebra errors |
| C-6 | (a) (1) | State dimensions of the force F (newtons) | MLT⁻² | K1 | B1 AO1.2 | Wrong dimensions for one quantity, or omitting [k], were the main losses |
| C-6 | (b) (3) | F = k rᵅvᵝ, k has units kg m⁻²: find α, β | [k] = ML⁻² (from the units, not given as dimensions). M: 1 = 1 fine. L: 1 = −2 + α + β; T: −2 = −β. β = 2, α = 1 | K4 (with K1 from units) | M1 AO3.3 equation, must not use units; M1 AO1.1a α = 1 or β = 2 (condone units); R1 AO2.2a reasoned argument. Typical: MLT⁻² = ML⁻² Lᵅ LᵝT⁻ᵝ | A very small number used units and scored only the second M1 |
| C-7 | (a) (3) | y = x − kx²/u²: use dimensional analysis to find [k] | y and x are lengths, so [kx²/u²] = L, [k]·L²/(L²T⁻²) = L, [k] = LT⁻² | K3 | M1 AO1.1a applies dimensional analysis to the equation (condone [k] = k); A1 AO1.1b dimensions of u and of x or y; A1 AO1.1b [k] = LT⁻². Use of units scores A0 | ~90% applied the method; 80% had correct dimensions for speed and at least one displacement; ~40% reached [k]. Common wrong: T⁻¹, T⁻², LT⁻¹, "dimensionless". Units earn no marks |
| C-7 | (b) (1) | State what can be deduced about k | LT⁻² is an acceleration, k is an acceleration (here k = g at 45°) | K3/K5 | E1 AO2.2a "k represents an acceleration" | Over 40% correct |
| C-8 | (1) | Dimensions of power, MCQ ML²T⁻³, ML³T⁻³, ML³T⁻², ML²T⁻² | ML²T⁻³ (first option) | K1 | B1 AO1.2 | Vast majority correct |
| C-9 | (a) (2) | w = gt²/k consistent: show k dimensionless | [gt²] = LT⁻²·T² = L = [w], so [k] = 1 | K3 | M1 AO1.1a substitutes [t], [g], [w] into a correct version; R1 AO2.1 rigorous argument | Several approaches. Final mark lost by writing [k] = 0 for dimensionless |
| C-9 | (b) (3) | w = (gd)ᵅtᵝ: find α, β | [(gd)ᵅtᵝ] = L²ᵅT⁻²ᵅ⁺ᵝ. 2α = 1, −2α + β = 0. α = ½, β = 1 | K4 | B1 AO1.1b expression; M1 AO1.1a two equations; A1 AO1.1b. Printed "Obtains correct values for α or β"; the typical solution gives both | Success rate high. Errors: laws of indices, or [gt²] written LT⁻² or LT⁻¹ |
| C-10 | (a) (1) | Dimensions of force | MLT⁻² | K1 | B1 AO1.2 | Part (a) well done |
| C-10 | (b) (4) | v = Gᵃmᵇrᶜ, G in N m² kg⁻², m in kg, r in m: find a, b, c | [G] = MLT⁻²·L²·M⁻² = M⁻¹L³T⁻² (from units). M: −a + b = 0; L: 3a + c = 1; T: −2a = −1. a = ½, b = ½, c = −½ (v = √(Gm/r)) | K4 (with K1 from units) | B1 AO1.1b [G]; M1 AO1.1a equation with their [G] and ≥2 of 3 others right; M1 AO2.2a ≥1 value; A1 AO1.1b all three. **Printed scheme slip:** the T line reads "1 = −2a"; it should be −1 = −2a (equivalently 1 = 2a). The value a = ½ printed is right | Constants a found most often; errors simplifying indices or solving. Some formed equations with a "+" sign (wrong) |
| C-11 | (1) | Dimensions of force, MCQ MLT, ML²T, MLT⁻¹, MLT⁻² | MLT⁻² | K1 | B1 AO1.2 | |
| C-12 | (4) | s = ut − gt²/2: use dimensional analysis to show consistency; "fully justify" | [ut] = LT⁻¹·T = L; [gt²/2] = LT⁻²·T² = L; [s] = L. The ½ is dimensionless | K2 | B1 AO1.2 recall dims of displacement, velocity, time, g; E1 AO2.4 explains ½ (or 2) is dimensionless; M1 AO1.1a substitutes into ut and gt²; R1 AO2.1 argument that ut, gt²/2, s all L and conclusion. R1 not dependent on E1 | |
| C-13 | (a) (1) | Dimensions of spring stiffness k | k = F/x: MLT⁻²/L = MT⁻² | K1/K3 | B1 AO1.2 CAO | |
| C-13 | (b) (3) | t = p mᵃgᵇkᶜ, p dimensionless: find a, b, c | T = Mᵃ(LT⁻²)ᵇ(MT⁻²)ᶜ. M: a + c = 0; L: b = 0; T: −2b − 2c = 1. c = −½, a = ½, b = 0 (t = p√(m/k)) | K4 | M1 AO3.3 formulate with ≥2 dimensions right; M1 AO2.2a three equations (PI); A1 AO1.1b a, b, c (g drops out, b = 0) | |
| C-14 | (a) (2) | F = Gm₁m₂/d²: show [G] = L³M⁻¹T⁻² | G = Fd²/(m₁m₂): MLT⁻²·L²/M² = L³M⁻¹T⁻² | K3 | M1 AO1.1a recall dims of force, distance, mass; R1 AO2.1 rigorous argument | |
| C-14 | (b) (3) | t = k mᵃrᵇGᶜ: find a, b, c | M: a − c = 0; L: b + 3c = 0; T: −2c = 1. c = −½, b = 3/2, a = −½ (t = k√(r³/(mG))) | K4 | M1 AO1.1a expression; M1 AO1.1a three equations (PI by correct values); A1 AO1.1b CAO | |
| C-15 | (2) | v = rω: show [ω] = T⁻¹ | [ω] = [v]/[r] = LT⁻¹/L = T⁻¹ | K3 | M1 AO1.1a equation from the formula; R1 AO2.1 clear argument | |
| C-16 | (3) | E = kx²/2: use dimensional analysis to find [k] | [k]·L² = ML²T⁻² so [k] = MT⁻² | K3 | B1 AO1.2 [E] = ML²T⁻²; M1 AO1.1a equation (L need not be squared; the expression must contain M, L and T; units condoned for this mark only); R1 AO2.1 rigorous argument using dimensions of E, extension and the dimensionless ½ | Almost all knew ½ is dimensionless; commonest error: wrong dimensions of energy. Standard units would score at best 1 mark |
| C-17 | (3) | E = k mᵃrᵇωᶜ, k dimensionless: find a, b, c | ML²T⁻² = MᵃLᵇT⁻ᶜ: a = 1, b = 2, c = 2 | K4 | B1 AO1.2 [E] (units condoned); M1 AO1.1a equations (PI by two correct values); A1 AO1.1b. **NMS 3/3** (a correct answer with no method scores full marks) | The question did not say "dimensional analysis", so units were accepted; most errors on b |
| C-18 | (a) (2) | E = ½Iω²: show [I] = ML² | [I] = [E]/[ω]² = ML²T⁻²/T⁻² = ML² (½ dimensionless) | K3 | M1 AO1.1a dims of energy and angular speed in an equation; R1 AO2.1 rigorous argument | Mean 62%. A number did not know ½ is dimensionless; [ω] often wrong |
| C-18 | (b) (3) | T = kIᵅWᵝhᵞ, k dimensionless (W = weight): find α, β, γ | [W] = MLT⁻². M: α + β = 0; L: 2α + β + γ = 0; T: −2β = 1. β = −½, α = ½, γ = −½ (T = k√(I/(Wh))) | K4 (needs the result of (a)) | M1 AO1.1a expression (ML²)ᵅ(MLT⁻²)ᵝLᵞ; M1 AO1.1a three equations; A1 AO1.1b CAO | Mean 59%. Terms not collected correctly; best candidates always wrote the three equations before solving |
| C-19 | (a) (2) | v ∝ gᵃhᵇρᶜ (David) vs v ∝ gᵃhᵇ (Sarah): by considering dimensions, explain which model is rejected | ρ is the only quantity containing M, and v has no M, so c = 0. David's model cannot include ρ, so David's is rejected | K5 | M1 AO2.2a shows c = 0 from the mass dimension; A1 AO2.3 rejects David's model | |
| C-19 | (b) (2) | Find the constants for the accepted model | LT⁻¹ = (LT⁻²)ᵃLᵇ: 1 = a + b, −1 = −2a. a = ½, b = ½ (v ∝ √(gh)) | K4 | M1 AO1.1a; A1 AO1.1b | |
| C-20 | (1) | Which of T = 2π√(a/l), v² = 2al/T, Fl = mv², FT = m√a is consistent | √(a/l) = T⁻¹ so the first is T⁻¹ ≠ T; 2al/T = L²T⁻³ ≠ L²T⁻²; Fl = ML²T⁻² = mv²; FT = MLT⁻¹ ≠ M L^½T⁻¹. Only Fl = mv² | K2 | B1 AO2.2a | |

Primary K by part (29 parts, 64 marks): K1 7 parts / 7 marks; K2 2 / 5; K3 9 / 20; K4 10 / 30; K5 1 / 2. C-2(a) and C-7(b) are tagged K3 (they ask what a dimension result means) and C-19(a) K5.

## Legacy 1 paper (L1)

Question page (L1): p1 = L1-1..3, p2 = L1-4..7(a), p3 = L1-7(b)..9, p4 = L1-10..13. Scheme page (L1m): p2 L1-1, 2 (start); p3 L1-2 (end), 3; p4 L1-4; p5 L1-5, 6 (start); p6 L1-6 (end), 7(a); p7 L1-7(b), 8(a), 8(b) (start); p8 L1-8(b) (end), 9; p9 L1-10; p10 L1-11, 12; p11 L1-13. Reports: p12 L1-1..8; p13 L1-9..13. L1m prints no AO codes. Its mark labels: B, M, A, E, m (dependent method), A1F and A1√ (follow-through), B2,1.

| Entry | Part (marks) | Task | My answer (solved first) | K | Scheme marks and notes | Report |
|---|---|---|---|---|---|---|
| L1-1 | (6) | P = mgv sinθ + Rv + ½mv³ sinθ/h; "engine power may be measured in newton metres per second": determine whether dimensionally consistent | [P] from units: N m s⁻¹ = MLT⁻²·L·T⁻¹ = ML²T⁻³. mgv sinθ: M·LT⁻²·LT⁻¹ = ML²T⁻³; Rv: same; mv³/h: M·L³T⁻³·L⁻¹ = ML²T⁻³. sinθ dimensionless. Consistent | K1 (from units), K2 | Four B1 (dims of the quantities for [P], [mgv sinθ], [Rv], [mv³ sinθ/h]), B1 all simplifications, E1 "dimensionally consistent" dependent on the last B1 | Very well done. Few used square-bracket notation; some used kg, m, s. A few tried to derive the formula. **Consistency does not imply the formula is valid** |
| L1-2 | (4) | R = (g/s)[s(m₁+m₂) + h m₁²/(m₁+m₂)]: determine whether consistent | g/s = T⁻²; s(m₁+m₂) = LM; h m₁²/(m₁+m₂) = LM²/M = LM. So the bracket is LM and R = MLT⁻², a force. Consistent | K2 | B1 dims of the five quantities; M1 correct substitution; A1 ≅ MLT⁻²; B1 "which is a force". Scheme shows the bracket as LM + LM²/M | Used MLT⁻² for g, or T for s; a few gave (5/2)MLT⁻² and lost the A mark |
| L1-3 | (5) | t = k lᵅFᵝqᵞ, q mass per unit length: find α, β, γ | [q] = ML⁻¹. T: −2β = 1, M: β + γ = 0, L: α + β − γ = 0. β = −½, γ = ½, α = 1 (t = kl√(q/F)) | K4 | M1A1 equation (scheme writes T¹ = Lᵅ(MLT⁻²)ᵝ(ML⁻¹)ᵞ); m1 three equations; m1 solution; A1F | Many used MLT⁻¹ for force; some used M or LM⁻¹ for q; many index slips |
| L1-4 | (5) | u = CVρg (u in m s⁻¹, V m³, ρ kg m⁻³, g): find [C] | [Vρg] = L³·ML⁻³·LT⁻² = MLT⁻²; [C] = LT⁻¹/MLT⁻² = M⁻¹T | K3 | B1 [u]; M1A1 equation with five components; m1 forming and solving (PI); A1F. An alternative direct route is also credited | Some unfamiliar with the notation; some used MLT⁻² for g; a few could not form the equation with the right indices |
| L1-5 | (5) | h = k mᵅuᵝgᵞ: find α, β, γ | L = (LT⁻¹)ᵝ(LT⁻²)ᵞ Mᵅ: α = 0, β + γ = 1, −β − 2γ = 0. γ = −1, β = 2 (h = ku²/g) | K4 | M1A1; m1 three equations; m1 solution; A1 | Candidates well versed; a few used MLT⁻² for g |
| L1-6 | (6) | v = k dᵅρᵝgᵞ: show β = 0, find α, γ | ρ is the only M, v has no M, so β = 0. L: α + γ = 1; T: −2γ = −1. γ = ½, α = ½ | K4, K5 | M1 equation; E1 "no M on the left so β = 0"; m1 (dependent on M1); m1 indices; A1 γ; A1 α | Index errors; some replaced (ML⁻³)ᵝ by MᵝL⁻³ |
| L1-7 | (a) (3) | F = Gm₁m₂/x²: find [G] | [G] = L³M⁻¹T⁻² | K3 | M1A1 (MLT⁻² = …); A1F | Some used L for x², some LT⁻² for force |
| L1-7 | (b) (5) | t = k mᵅRᵝGᵞ: find α, β, γ | M: α − γ = 0; L: β + 3γ = 0; T: −2γ = 1. γ = −½, β = 3/2, α = −½ | K4 | M1A1F (needs L, M, T for G); m1 three equations; m1 solution; A1F | Follow-through used |
| L1-8 | (a) (3) | T depends only on l, m, g: show T does not depend on m | T = k mᵃlᵇgᶜ: M gives a = 0 | K5 | M1A1 equation; E1 no M on the left (the scheme writes lᵃmᵇgᶜ, so it says b = 0) | Variable response. Some started from T = 2π√(l/g) and "showed" T = T |
| L1-8 | (b) (4) | Express T in terms of l, g and k | b = ½, c = −½: T = k√(l/g) | K4 | M1 dimensional equation; m1 equating indices; m1 solution; A1F constant needed | |
| L1-9 | (a)(i) (1) | Write down [η] (η in kg m⁻¹s⁻¹) | ML⁻¹T⁻¹ | K1 (from units) | B1 | |
| L1-9 | (a)(ii) (2) | Determine [p] (N m⁻²) | MLT⁻²·L⁻² = ML⁻¹T⁻² | K1 | B2,1 for simplified form | |
| L1-9 | (b) (6) | Volume per second = k l⁻¹rᵃpᵇηᶜ: find a, b, c | Flow rate is L³T⁻¹ (not stated in the question). −1 + a − b − c = 3; M: b + c = 0; T: −2b − c = −1. b = 1, c = −1, a = 4 (Poiseuille: k r⁴p/(ηl)) | K4 (needs K1 for "volume per second") | M1A1F equation; m1 PI (expansion); m1 three equations; M1 find at least one; A1F | Great majority did well; follow-through given |
| L1-10 | (a) (3) | F = Gm₁m₂/r²: find [G] | M⁻¹L³T⁻² | K3 | B1 force; M1; A1 | Well done; only a few did not use MLT⁻² for force |
| L1-10 | (b) (4) | v = Gᵃmᵇ/rᵞ: find α, β, γ | LT⁻¹ = (M⁻¹L³T⁻²)ᵅMᵇL⁻ᵞ. T: −2α = −1; M: β − α = 0; L: 3α − γ = 1. α = β = γ = ½ | K4 | M1; A1√; M1 (T equation, α = ½); A1 cao | Method known; index manipulation challenging |
| L1-11 | (4) | a = g − λv²: find [λ] | [λv²] = [a] = LT⁻², so [λ] = LT⁻²/L²T⁻² = L⁻¹ (inverse length) | K3 | B1 [a], [g]; B1 [v]; M1; A1 L⁻¹. **Printed scheme slip:** line 1 reads "LT²" for the dimensions of a and g; it must be LT⁻² (the working that follows uses LT⁻²) | Correct dimensions of a, g, v found by most; many could not then obtain [λ] |
| L1-12 | (4) | T = λx/l (Hooke): find [λ] | λ = Tl/x; x and l are both lengths: [λ] = MLT⁻² | K3 | B1 force; B1 λ = Tl/x; M1; A1 | A few did not realise extension is a length; a few did not know the force dimensions |
| L1-13 | (4) | F = Gm₁m₂/d²: find [G] | L³M⁻¹T⁻² | K3 | B1 force; M1; A1A1 | Most knew force is MLT⁻² and were then usually successful |

Primary K by part (18 parts, 74 marks): K1 2 parts / 3 marks (L1-9(a)); K2 2 / 10 (L1-1, L1-2); K3 6 / 23 (L1-4, 7(a), 10(a), 11, 12, 13); K4 7 / 35 (L1-3, 5, 6, 7(b), 8(b), 9(b), 10(b)); K5 1 / 3 (L1-8(a)). L1-1 and L1-9 also use K1 (dimensions from given units).

Both papers together: 47 parts, 138 marks. K4 (predict the form) is 17 parts and 65 marks, K3 15 parts and 43 marks, K1 9 / 10, K2 4 / 15, K5 2 / 5.

## Findings against the historical record

The 58 earlier findings were used as a checklist, not as evidence. Checked this pass:

- **C-10(b) printed slip (F-MA-5): confirmed from the image.** The scheme's T-equation line reads "1 = −2a"; the correct equation is −1 = −2a. The printed value a = ½ is right.
- **L1-11 (F-MA-6): confirmed.** λ has dimension L⁻¹ (inverse length). The scheme's first line prints "LT²" for [a], [g]; it should be LT⁻². The working then uses LT⁻² correctly.
- **C-12 (F-MA-1..4): confirmed.** The question is a consistency check on s = ut − gt²/2 (displacement, not position), with ½ treated as a dimensionless number, with the R1 independent of E1.
- **C-18: confirmed.** Part (a) gives [I] = ML² from the energy formula; part (b) needs (a) before the powers can be found. The weight W has dimensions of force, MLT⁻².
- **C-9(b):** α = ½, β = 1, both found from the typical solution. The mark wording "α or β" on the A1 is a printed loose phrase; the typical solution gives both values.
- **C-9, C-2(a), C-5:** the examiner reports mark down "a constant" (C-2(a), C-5), "no units" (C-2(a); the C-5 scheme condones it for 2π) and "[k] = 0" (C-9) in place of "dimensionless". These are in the error list ([catalogues.md](catalogues.md) §7.1).
- **C-19(a) scheme slip (found 22 Dec 2026).** The scheme's dimensional equation writes density as MT⁻³; it is ML⁻³. c = 0 still follows from the mass dimension.
- **Repeats.** L1-5 is word-for-word the same question as Cambridge 2 Mixed practice Q13 ("© AQA 2009"); L1-6 is the same question as Cambridge 2 Mixed practice Q16 ("© AQA 2008"). So the Legacy 1 paper and textbook mixed exercises overlap. See [catalogues.md](catalogues.md) §5.2.
- **Examiner-report coverage.** Reports exist for C-1..10 and C-16..18 (13 entries) and for all 13 L1 entries: 26 numbered reports in all. C-11..15, C-19 and C-20 have none.

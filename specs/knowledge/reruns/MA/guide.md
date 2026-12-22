# MA: Dimensional analysis — Knowledge Base guide

**Outcome: Ready for stated uses, with named exclusions** (the exclusions and the checks behind this label are in Part 6). Single-model, self-checked rerun; it has not had a second-model audit.

This guide is organised by the decisions a student makes, not by textbook chapter. Dimensions are written M, L, T for mass, length, time; the dimensions of a quantity *x* are written [x]. All answers in the exam record are my own derivations compared with the printed schemes; the textbooks' own answers were not in the supplied pages.

Companion files in this folder: [exam-record.md](exam-record.md) (one row per part of all 33 exam entries), [coverage.md](coverage.md) (page and exercise reconciliation, exercise-to-K map, source defects).

**What the specification asks** (AQA 7366 AS and 7367 A-level, section 3.3.1, identical wording): MA1 "Finding dimensions of quantities; checking for dimensional consistency." MA2 "Prediction of formulae; finding powers in potential formulae." The specification does not mention converting units, but two of the three textbooks teach it (K6, textbook only).

---

## Part 1. The decisions, in order

| # | The student is asked to… | Decision | Step |
|---|---|---|---|
| D1 | State, write down, circle or "express in M, L, T" the dimensions of a named or defined quantity, or say which quantities are dimensionless | Which formula defines it, and is it a pure number or a ratio of like quantities? | **K1** |
| D2 | Show, determine, justify or choose whether a formula, equation or list of formulae is dimensionally consistent; find the faulty term | Do all additive terms and both sides have the same dimensions, and are function arguments dimensionless? | **K2** |
| D3 | Find the dimensions of a letter or constant in a formula (G, k, λ, I, C, h, A, B, ω), or "show that" it has given dimensions, or say what it represents | Isolate it and substitute the dimensions of everything else | **K3** |
| D4 | Find the values of powers (α, β, γ) in "a product of powers", or find a formula | Set up a dimensional equation, equate powers of M, L, T, solve | **K4** |
| D5 | Say what follows: independence of a variable, which model to reject, why a constant cannot be found, a number from data, a result for specific values | Use the exponents or the dimensions as a statement about the physics | **K5** |
| D6 | Change units (dynes to newtons, ergs to joules, foot-poundals to joules, Earth units) | Use dimensions to set the conversion factor | **K6** (textbook only) |

Flow: K1 feeds every other step. K2 and K3 are the same equation read two ways: K2 checks it, K3 solves it for an unknown dimension. K4 is K3 with unknown powers. K5 reads the result of K4 (or K3) in words.

---

## Part 2. The K-steps

### MA-K1 Find the dimensions of a quantity

**Recognition.** "State the dimensions of power", "Circle your answer" (C-1, 4, 8, 11), "write down [η]" (L1-9(a)), "Which of these quantities are dimensionless?" (O7 7.3A Q1), and hidden inside longer items: [F] in C-6(a), C-10(a), [k] in C-13(a), "volume per second" in L1-9(b) (the question never states its dimension; it must be recognised as L³T⁻¹).

**Facts and definitions.**
- The mechanics base dimensions are mass M, length L and time T. Only these three appear in AQA MA.
- [x] is read "the dimensions of x". The dimensions of a product are the product of the dimensions, of a quotient the quotient, of a power the power: [x²] = [x]².
- A quantity with no dimensions is **dimensionless**. These include: all pure numbers (½, 2, π, 2π, e), angles (they have units but no dimensions, as arc ÷ radius), every trigonometric function value, logarithms and exponents of pure ratios, and ratios of like quantities: the coefficients of friction (μ) and restitution (e), refractive index (n), decibels (dB, as 10 log₁₀ of a ratio). Writing [1] = 1 or M⁰L⁰T⁰ is correct.
- Dimensions do not depend on the units used. Changing units (cm, g, s for m, kg, s) changes numbers, never dimensions.
- A vector has the same dimensions as its magnitude: velocity LT⁻¹ is the same as speed.
- A derivative with respect to time multiplies by T⁻¹ per derivative; an integral over time multiplies by T. [d²x/dt²] = LT⁻². Note (dx/dt)² is not d²x/dt²: LT⁻¹ squared is L²T⁻² (Cambridge 2 shows this as a frequent slip).
- Units give dimensions (N = kg m s⁻², Pa = N m⁻²), not the other way round: the radian and the hertz cannot be recovered from dimensions.

Verified dimension table (all derived from a defining formula in this pass):

| Quantity | Defining formula | Dimensions |
|---|---|---|
| Velocity, speed | distance / time | LT⁻¹ |
| Acceleration, g | velocity / time | LT⁻² |
| Force, weight, tension, thrust | ma | MLT⁻² |
| Momentum, impulse | mv, force × time | MLT⁻¹ |
| Energy (KE, PE, work), moment of a force | ½mv², mgh, force × distance | ML²T⁻² |
| Power | energy / time | ML²T⁻³ |
| Pressure, stress | force / area | ML⁻¹T⁻² |
| Density | mass / volume | ML⁻³ |
| Mass per unit length | mass / length | ML⁻¹ |
| Frequency, angular speed ω | 1/period, v/r | T⁻¹ |
| Angular acceleration | ω / time | T⁻² |
| Moment of inertia | mr² | ML² |
| Angular momentum | Iω | ML²T⁻¹ (not the same as momentum MLT⁻¹) |
| Rotational KE | ½Iω² | ML²T⁻² (same as KE) |
| Surface tension | force / length | MT⁻² |
| Spring stiffness k | force / extension | MT⁻² |
| Modulus of elasticity λ | T = λx/l, so λ = Tl/x | MLT⁻² (a force; **not** the same as Young's modulus) |
| Young's modulus | stress / strain | ML⁻¹T⁻² |
| Dynamic viscosity (pascal second, poiseuille) | Pa × s | ML⁻¹T⁻¹ |
| Gravitational constant G | Fd²/(m₁m₂) | M⁻¹L³T⁻² |
| Planck constant h | λ = h/(mv) so h = λmv | ML²T⁻¹ |
| Yank | dF/dt | MLT⁻³ |

**Method.**
1. Name a formula that defines the quantity (never recall the final dimensions without a defining formula as a back-up).
2. Substitute [mass] = M, [length] = L, [time] = T and the dimensions you already know.
3. Simplify with the index laws and write the answer as Mᵃ Lᵇ Tᶜ.
4. If the quantity comes with units, read the dimensions off the units (N m s⁻¹ gives MLT⁻²·L·T⁻¹ = ML²T⁻³, as in L1-1; kg m⁻¹ s⁻¹ gives ML⁻¹T⁻¹, as in L1-9). Use the dimension symbols in the answer, not the units.
5. If the quantity is a pure number or a ratio of like quantities, say "dimensionless", not "has no units" and not "[k] = 0".

**Variation.**
- *How the quantity is presented:* named (power), defined by words ("rate of change of force", "force per unit length"), defined by a formula (E = ½mv², F = 6πηrv, p = F/A), given only with units (L1-1, L1-9, C-6, C-10), or as a derivative (d²θ/dt²).
- *Response format:* free response, four-option circle (C-1, 4, 8, 11, 20), "show that" (C-15, C-14(a)).
- *Dimensionless quantities:* identified as a list item (O7 7.3A Q1), as a constant inside a formula (2π in C-5, ½ in C-12/16/18, "p dimensionless" in C-13) or as a quantity in its own right (decibel, e, μ, n).
- *Dependent chains:* the dimension of a derived quantity needed before the next part can start (C-18(a) feeds (b)).

**Assessment.** One-mark items at the front of the current paper (4 MCQ entries and C-6(a), C-10(a), C-13(a)); two-mark items in L1-9. Tested with a notation demand when the question says "use dimensional analysis": units give zero (C-7), or at best one mark (C-16).

**Errors** (examiner reports and own review).
- Using units instead of dimensions (rare, but zero marks when the question asks for dimensional analysis; C-7, 9, 10, 16).
- Force given as MLT⁻¹ (L1-3 report) or LT⁻² (L1-7 report). Impulse given as MLT⁻² (C-4: the most frequent wrong option).
- g given as MLT⁻² (L1-2, 4, 5 reports). [s] written T instead of L (L1-2 report).
- Mass per unit length given as M or LM⁻¹ instead of ML⁻¹ (L1-3).
- Density wrong (C-3: "finding the correct dimensions of density was challenging").
- Dimensions of gt² given as LT⁻² or LT⁻¹ (C-9(b)).
- Writing "a constant" for "dimensionless" (C-5, C-9), writing "[k] = 0" for dimensionless (C-9), writing "no units" (C-2(a)).
- Not mentioning that 2π or ½ is dimensionless (C-5, C-18(a)).
- Using M for mass inside a dimensional-analysis equation (C-3 report: "using dimensional analysis notation but with M for mass").
- Energy dimensions wrong (C-16, C-18).

**Connections.** Feeds every other MA step. Uses definitions of force, impulse, work, energy and power from the mechanics topics (MB, MC). A student who does not know them from the formula must be given the definition in the stem.

**Evidence.** Exam: C-1, 4, 6(a), 8, 10(a), 11, 13(a) and the unit-derived [G], [k] in C-10(b), C-6(b); L1-9(a), L1-1. Textbook: C2 2A Q1–9(a), 2B Q1–3, 5, 7, 8, 2C Q1–4, 7(a), 9(a), 10(a), 11(a), 12(a), 2D, Mixed Q2, 3, 5(a), 6(a), 9(a), 10(a), 11(a), 12(a), 14(a), 17(a,b); H9 Examples 9.1, 9.3, Q2(i), Q5(i), Q9(i); O7 Examples 1–2, 7.3A Q1–3. Maths checks: every row of the table was re-derived from its formula; C-1/C-8/C-11/C-4/C-20 options were each tested.

---

### MA-K2 Check for dimensional consistency

**Recognition.** "Show that … is dimensionally consistent" (C-12, L1-1, L1-2, 2C Q5, H9 Q6, Mixed Q4), "Determine whether …", "Which of these formulae is consistent?" (C-20, O7 7.3A Q13, Mixed Q1, 2B Q4), "Check … and hence state whether it could be correct or is definitely wrong" (H9 Q1), "Find the term that is inconsistent and suggest a change" (2B Q10), "Which model would you accept?" (O7 7.3B Q6).

**Facts and definitions.**
- A formula is **dimensionally consistent** when every term added or subtracted has the same dimensions and both sides of an equation have the same dimensions. Only quantities of the same dimension can be added or subtracted.
- Every argument of sin, cos, tan, log, exp must be dimensionless (so ωt in x = a sin ωt requires [ω] = T⁻¹).
- Numerical factors (½, 2, π) never affect consistency.
- **An inconsistent formula is definitely wrong; a consistent one may still be wrong** (the Legacy 1 examiner report for L1-1 says this directly: "dimensional consistency of a formula does not necessarily imply the validity of the formula"). Consistency does not detect a wrong dimensionless factor, such as 2 in place of ½.

**Method.** (1) Write the dimensions of every symbol, using square-bracket notation. (2) Substitute them into each term separately, simplifying each to Mᵃ Lᵇ Tᶜ. (3) State the common dimension of the terms (or find the term that disagrees). (4) Write the conclusion in a sentence. In a "fully justify" item (C-12) include one explicit statement that the numerical factor is dimensionless.

**Variation.**
- *Single equation vs several to compare:* v² = u² + 2as (2B Q4a); a list of six (O7 7.3A Q13: a, b, c inconsistent; d, e, f consistent); a four-option choice (C-20).
- *Where the fault sits:* an exponent (s = ut + ½at³; T = 2π√(l²/g)), a missing factor (T − g cosθ = mv²/r omits m), a dropped power (gx sec²θ/(2v²) needs x²), a wrong sum (s = ut + ½at has terms L and LT⁻¹).
- *Embedded derivatives, sums and integrals:* ½mv₂² − ½mv₁² (energy), Σmxᵢ (ML), ∫v dt (L).
- *Presentation:* the formula given as a known one (suvat, KE) vs an invented one (L1-1's long power expression); formula given in words (impulse = change in momentum).
- *Quantity dimensions given in the stem:* C-12 expects recall of g, s, t; L1-1 gives "newton metres per second" as a hint for [P].
- *Consistency as a conclusion:* "T = 2π√(l/g) is consistent" needs the argument √(L/(LT⁻²)) = T. The reverse, "which formula for the period of an elastic string is correct", uses K2 to eliminate (Cambridge 2 Work It Out 2.1: B is the only consistent option; A has dimensions L^½T, C has T/L^½).

**Assessment.** C-12 (4 marks: recall B1, explain ½ E1, substitute M1, conclude R1 with R1 independent of E1); C-20 (1 mark, four options, AO2.2a); L1-1 (6: five B1 for the dimension of each quantity and each term, E1 for the conclusion); L1-2 (4). Marks follow the working: each quantity's dimensions, the explicit substitution, the dimensionless-number statement, the conclusion.

**Errors.** Treating a sum of terms with different dimensions as consistent; forgetting that a constant such as ½ has no dimension and so is not a reason for inconsistency; giving x² the dimension L instead of L² (L1-7 report); writing "units" for "dimensions"; stopping at "the terms are the same" without stating what the dimensions are; claiming a formula is correct because it is consistent.

**Connections.** Uses K1. Provides the equation that K3 solves. The inconsistency-finding questions (2B Q10, Mixed 5(b)) are the only items that ask the student to propose a repair.

**Evidence.** Exam: C-12, C-20, L1-1, L1-2. Textbook: C2 2B Q1, 2, 4, 5(b), 10, Work It Out 2.1; 2C Q5, 6(a); Mixed Q1, 4, 5(b); H9 Examples 9.3, 9.4, Q1(i–ix), Q6; O7 7.3A Q4, 5, 9, 13; 7.3B Q1, 2. My re-derivations: all of 2B Q4(a–e), Mixed Q5, O7 7.3A Q13 and O7 7.3B Q2 were rechecked.

---

### MA-K3 Find the dimensions of an unknown quantity or constant

**Recognition.** "Find the dimensions of G / k / λ / I / C" (C-5, C-7, C-14(a) "show that", C-15, C-16, C-18(a), L1-4, 7(a), 10(a), 11, 12, 13), "state what can be deduced about k" (C-7(b)), "what do the dimensions of k tell you?", "show that k is a dimensionless constant" (C-9(a), C-2(a)), "state the dimensions of the variable I and its SI units" (O7 7.3A Q12).

**Facts and definitions.**
- If a formula is dimensionally consistent, the dimensions of any one unknown symbol are fixed by the dimensions of the rest.
- A "dimensionless constant" means a number with no dimensions. It must not be described as "a constant", "having no units" or "[k] = 0".
- The dimensions are a statement of what kind of quantity something is: [k] = LT⁻² means an acceleration, MLT⁻² a force, ML² a moment of inertia.

**Method.**
1. Write the formula; if the unknown is not the subject, rearrange it first so that it is (G = Fd²/(m₁m₂), λ = Tl/x, k = E/(…)).
2. Replace each remaining symbol by its dimensions and treat numbers as 1.
3. Simplify and state the result as Mᵃ Lᵇ Tᶜ.
4. If the question asks for *what it represents*, match it with the table in K1.
5. In a "show that" item write the target at the end: "so [G] = L³M⁻¹T⁻²".
(Alternative route, credited in L1-4: substitute directly and equate, [u] = [C]·[V][ρ][g].)

**Variation.**
- *Where the unknown sits:* squared (C-16: [k]L² = ML²T⁻²), inside a root (C-5: the formula must be squared first), in a denominator (G, L1-4's C, E = ½Iω² so I = E/ω²), in a numerator (λ in T = λx/l).
- *Dimensional quantities hidden:* x and l in Hooke's law are both lengths so they cancel (L1-12: some candidates did not realise extension is a length); weight W is a force (C-18).
- *The formula is a model, not a known law:* y = x − kx²/u² (C-7), a = g − λv² (L1-11), u = CVρg (L1-4); only the dimensions of the formula matter.
- *Show-that vs find:* C-14(a), C-15, C-18(a) give the answer; C-5, C-7, L1-4 do not.
- *Quantities supplied as units:* L1-4 gives V in m³ and ρ in kg m⁻³.
- *Extra step:* interpret (C-7(b)), or name the SI unit (O7 7.3A Q12: ML² gives kg m²), or confirm dimensionless (C-9(a): [gt²/k] = L, so [k] = 1).
- *The unknown is itself a power:* 2C Q8, a/sin A = 2Rᵅ gives α = 1 since L = Lᵅ.

**Assessment.** 1–5 marks. C-5 (4): B1 for stating [2π] = 1; M1 equation using dimensions; M1 one correct component; A1. C-7(a) (3): M1 apply to the equation, A1 dimensions of u and one displacement, A1 [k]. C-14(a), C-15, C-16, C-18(a) end with an R1 "rigorous argument". In L1-4 the scheme gives five marks, including a B1 for [u] alone.

**Errors.** Not stating [2π] or [½] is dimensionless (C-5, C-18(a), C-16); T⁻¹, T⁻², LT⁻¹ or "dimensionless" for [k] in C-7 (about 40% reached the right answer); using units; not realising that extension is a length (L1-12 report); arithmetic slips collecting terms (C-18).

**Connections.** Uses K1; produces the dimensions that K4 needs (C-18(a) before (b); L1-7(a) before (b); C-14(a) before (b)). Interpretation links to K5.

**Evidence.** Exam: C-2(a), 5, 7, 9(a), 14(a), 15, 16, 18(a); L1-4, 7(a), 10(a), 11, 12, 13. Textbook: C2 2A Q9(b), 10, 11; 2B Q6, 9; 2C Q6(b), 8, 10; Mixed Q7, 10(b), 14(b); H9 Q9(ii), 10(i), 11(i); O7 7.3A Q6–8, 10–12; 7.3B Q7. My re-derivations: every numerical or dimension result above was recomputed by hand and the K4 equations were also checked by a small linear solver. A correction made in this pass: [λ] for the modulus of elasticity is MLT⁻², distinct from Young's modulus (ML⁻¹T⁻²).

---

### MA-K4 Predict a formula: find the powers

**Recognition.** "It is thought that / is believed that / may depend on … a product of powers … find the values of α, β, γ" (C-2(b), 3, 6(b), 9(b), 10(b), 13(b), 14(b), 17, 18(b), 19(b); L1-3, 5, 6, 7(b), 8(b), 9(b), 10(b)). "Construct a formula for …" (O7 7.3B Q8, 9), "Find a formula for T in terms of …".

**Facts and definitions.**
- The method assumes the quantity can be written as a product of powers of other quantities times a dimensionless constant k: Q = k·aᵅbᵝcᵞ. Cambridge 2 key point 2.6; Hodder 9 "The method requires … can only be used when a quantity can be written as a product of powers".
- With three independent base dimensions (M, L, T) it determines at most three unknown powers. If the right side has more independent quantities than that, the method does not give unique powers (Hodder 9, note 1).
- It cannot determine a dimensionless constant: 2π in the period of a pendulum, ½ in KE. These need data or physics.
- It cannot find a formula with a sum, such as s = ut + ½at² (two terms added, Hodder 9 note 3).
- Quantities that are tied together count once: in Hodder 9's terminal-velocity example m and g appear only as the weight mg, so the four named quantities are three independent ones.
- The same dimensions on two different quantities (two lengths l and r) make powers non-unique unless the form fixes one of them. L1-9 and O7 7.3B Q10 fix the power of one length in the given form (l⁻¹, or r⁴ˣL⁻ˣ), and then the other exponents are determined.

**Method** (this is the two-step Oxford "Strategy": write each variable in M, L, T; equate powers and solve).
1. Write the model with unknown powers: Q = k aᵅ bᵝ cᵞ.
2. Write the dimensions of every quantity on both sides, including any given in units (read the units off, as in K1). If k is dimensionless omit it.
3. Replace each quantity by its dimensions, expand every bracketed power, and collect on the right the powers of M, then L, then T.
4. Equate the powers on each side: three equations (one for M, one for L, one for T). Write them out explicitly.
5. Solve: usually the T equation gives one unknown, the M equation another, the L equation the last.
6. Put the powers back to give the formula; check by substituting the dimensions once more.

Worked chain (C-14(b)): t = k mᵃrᵇGᶜ with [G] = M⁻¹L³T⁻².
- T = Mᵃ·Lᵇ·(M⁻¹L³T⁻²)ᶜ = Mᵃ⁻ᶜ L^{b+3c} T⁻²ᶜ.
- M: 0 = a − c; L: 0 = b + 3c; T: 1 = −2c.
- c = −½, b = 3/2, a = −½, so t = k√(r³/(mG)).

**Variation.**
- *Number of unknown powers:* 2 (C-9(b), C-19(b)), 3 (most), 4 (Mixed Q9(b) with G, m₁, m₂, r; dimensions give only β + γ = 2, and symmetry in the two masses gives β = γ = 1).
- *Who supplies [k]:* dimensionless (most); "[k] = 1" stated (C-2); dimensionful and given in units (C-6(b), k in kg m⁻², so [k] = ML⁻²); a quantity to be found first (C-18(a) gives [I]).
- *Quantities given as units:* C-10(b) (G in N m² kg⁻²), L1-4, L1-9, C-6.
- *Quantities that need defining first:* q as mass per unit length (L1-3), weight W (C-18), stiffness k (C-13), ω (C-17).
- *Zero powers arise:* C-2 (a = 0 because m cannot be balanced), C-13 (b = 0: g drops out), L1-6 (β = 0, ρ drops out), L1-5 (α = 0), C-19 (c = 0).
- *Target:* a dimensioned quantity (most), a dimensionless one (Froude number, 2C Q13; tan θ, 2C Q14), or "volume per second" (L1-9(b)).
- *Single target vs two-part:* C-18 and L1-7 ask the dimensions first and then the powers; C-2 asks what [k] = 1 means before the powers.
- *Shape of the model:* the powers may be written as 4x and −x (O7 7.3B Q10), or with one quantity carrying a power given in advance (L1-9, Mixed Q17: h = ASρᵅrᵝgᵞ).
- *Data version:* after the powers, use numbers to find k (K5).

**Assessment.** The heaviest K-step: 17 of 47 exam parts and 65 of 138 marks. Marks: 1 for the dimensional equation (M1, AO3.3, often with a condition such as "correct dimensions for at least 3 of the 4 quantities"), 1 for forming equations or deducing one value, 1 for all values. A B1 is given for a stated dimension in C-10(b) ([G]) and C-17 ([E]). C-17 awards full marks for a correct answer with no method (NMS 3/3). Follow-through marks are used in the Legacy 1 scheme (A1F).

**Errors.** Collecting terms wrongly or not stating the three equations (C-18(b): "the most successful students always clearly stated their three equations before solving"); "+" in an index equation (C-10); wrong sign for the T equation; (ML⁻³)ᵝ expanded as Mᵝ L⁻³ (L1-6); wrong dimensions of force or density feeding the whole item (L1-3, C-3 reports); omitting [k] when k has dimension (C-6 report).

**Connections.** Uses K1 and often K3. Produces results interpreted in K5. Contexts that recur: gravitation, pendulums, wave speed, flow in a pipe, drag and lift, springs and SHM, rotational energy.

**Evidence.** Exam: C-2(b), 3, 6(b), 9(b), 10(b), 13(b), 14(b), 17, 18(b), 19(b); L1-3, 5, 6, 7(b), 8(b), 9(b), 10(b). Textbook: C2 WE2.9, 2.10, 2C Q11–14, Mixed Q8, 9(b,c), 10(c), 11(b), 12(b), 13–15, 17(c), 18; H9 Examples (pendulum, terminal velocity), Q2–5, 7, 8, 10; O7 Example 2, 7.3B Q3–6, 8–10. My re-derivations: all exam-part answers solved before the scheme and then checked by the solver (Matrix solve over rationals): all 17 K4 exam parts agree with the scheme, plus the textbook items above. L1-9 has a deliberately free-length structure, checked by hand.

---

### MA-K5 Interpret and use the result

**Recognition.** "Explain which student's model should be rejected" (C-19(a)), "state what can be deduced about k" (C-7(b)), "show that T does not depend on m" (L1-8(a)), "show that β = 0" (L1-6), "Do waves travel faster in deep or shallow water?", "Explain why a constant cannot be found", "Which model would you accept?" (O7 7.3B Q6), "show that k = 0.4" (O7 7.3B Q10(b)), numerical use with data (H9 Q3, 4, 7, 8, 11; Mixed 11(c), 17(d)).

**Facts and definitions.**
- A power of zero means the variable is absent: if mass appears only in m and nowhere in the left side's dimensions then its power is 0.
- A quantity can only enter a model if the other quantities can cancel its dimensions. ρ is the only quantity here with mass, so ρ cannot appear in any model whose left side has no mass: its exponent must be zero (C-19, L1-6, O7 7.3B Q6, Q9).
- A model that is dimensionally consistent can still be physically wrong; a model that is not can be rejected.
- k, the dimensionless constant, is found from one set of data. After that the formula can be used with other values (H9 Q3: k = 150 from t = 30 s, d = 0.4 m, g = 10; then t(0.6 m) = 36.7 s). 
- A relationship between dimensionless constants and physical constants needs the physics: H9 Q5 deduces h = e²v²/(2g) from the coefficient of restitution and shows k = e²/2, which dimensional analysis alone could not give.

**Method.**
- *To explain independence:* state the dimension of the quantity (M for mass), show it is absent on the left, so its power is zero, so the left side does not depend on it.
- *To reject or accept a model:* find the exponents that dimensional consistency demands, then compare with the model's claims. A model that requires a power the dimensions forbid is rejected.
- *To use data:* write the formula with k, substitute one set of values to find k, then the other set.
- *When the powers are not unique (four or more independent quantities):* say the method does not determine the formula, give the extra dimensionless group.

**Variation.** Rejecting one of two named models (C-19, O7 7.3B Q6); showing independence of mass (L1-8(a), H9 Q4(i), WE2.10); recognising a power as zero (C-2, C-13); deducing a physical quantity from the dimension (C-7(b)); qualitative comparison (H9 Q2 (iii),(iv): deep water, winter density); finding k and recomputing (H9 Q3, 4, 8, Mixed 11(c), 17(d)); calibrating Kepler's constant K = T²/R³ (H9 Q11); the astronomical-units variant (H9 Q9(iii)).

**Assessment.** Two marks in the current paper (C-19(a), C-7(b)), three in L1-8(a), the E1 "no M on the left so β = 0" in L1-6. Exam interpretation items carry E1 or AO2.2a/2.3 marks.

**Errors.** The reports for these items are sparse. L1-8 (a): the response was "quite variable" and some candidates started from T = 2π√(l/g) and "showed that T = T" instead of using the dimensions; C-7(b): over 40% correct. No report exists for C-19. No further error evidence was seen, so none is claimed.

**Connections.** Uses K3 and K4. K5's data items are the only point where the solution requires decimals and rounding in MA.

**Evidence.** Exam: C-7(b), C-19(a); L1-6, L1-8(a). Textbook: C2 WE2.10, Mixed Q9(b), 11(c), 16, 17(d), 2C Q9; H9 Q2–5, 7–11; O7 7.3B Q1, 6, 9, 10. Numerical checks (my own): k = 150, 36.7 s; k = 7.70 (also 2π√(3/2) = 7.695, as expected for a uniform disc); lead sphere radius 0.1133 cm; 0.2126 m³ s⁻¹; k = 0.4 (O7); A ≈ 1.98 (Mixed 11) and h ≈ 98 mm (Mixed 17(d)); K = 2.98 × 10⁻¹⁹ s² m⁻³; Kepler planetary periods (Mercury 0.241 yr … Neptune 165.1 yr).

---

### MA-K6 Convert units (textbook only)

**Recognition.** "Calculate this in newtons / joules": 45 000 dynes (2C Q7(b)), 5.2 × 10⁸ ergs (Mixed Q6(b)), 5000 foot-poundals (H9 Example 9.2), G in Earth units (H9 Q9(iii)), Kepler's K in S.I. (H9 Q11(ii)).

**Facts and definitions.** The dimensions of a quantity are the same in every system of units; only the numerical size of the unit changes. 1 dyne = g cm s⁻² = 10⁻⁵ N; 1 erg = g cm² s⁻² = 10⁻⁷ J; 1 foot-poundal = lb ft² s⁻² ≈ 0.04214 J.

**Method.** Write the unit in terms of M, L, T; replace each base unit by its SI value; multiply. Examples: 45 000 dynes = 0.45 N; 5.2 × 10⁸ ergs = 52 J; 5000 foot-poundals = 5000 × 0.3048² × 0.4536 = 210.7 J (the book's 211 J to 3 s.f.).

**Variation.** A conversion factor for force or energy; a derived-unit system of the Earth's M, R, T (H9 Q9(iii)).

**Assessment.** Does not appear in any of the 33 exam entries, nor in the AQA specification wording.

**Errors.** (Own, not from reports.) Converting g and cm separately but forgetting a squared length; applying a cgs value directly to SI formulae.

**Connections.** Uses K1.

**Evidence.** C2 2C Q7(b), Mixed Q6(b); H9 Example 9.2, Activity 9.1, Q9(iii), Q11(ii). Numbers recomputed. Textbook only: do not generate for AQA preparation unless Harry decides otherwise.

---

## Part 2b. Generator families

For each family: what varies, constraints, and a check.

| Family | What varies | Constraint | Check |
|---|---|---|---|
| G1 K1 recall (MCQ or write-down) | quantity from the K1 table; distractors from slips in the error list (a power off by one, wrong sign, M for MLT⁻²) | One correct option; no option equal to another | Re-derive from the defining formula |
| G2 K2 consistency | formula shape (sum, difference, product, quotient, root, trig); a deliberate defect: wrong power, missing factor, dropped square, wrong sum | The defect must change the dimensions, not just a number | Recompute each term; a repair exists |
| G3 K3 unknown constant | formula with one letter unknown; dimensions asked, or "show that" | The unknown must appear to the first power or be solvable by one rearrangement | Dimensional solver |
| G4 K4 product of powers | target quantity and 2–3 given quantities from the K1 table; choice of whether k is dimensionless, dimension 1 or given in units | The M, L, T exponent matrix must have full rank (unique solution); avoid two quantities with the same dimension unless a power is fixed | A 3 × 3 linear solve; exact fractions |
| G5 K5 reject-model | two models, one containing a quantity that must have power 0 | Quantity must be the only carrier of one base dimension | The zero exponent follows from the solver |
| G6 K5 data | G4 with numbers and one data set to fix k | Rounded answers use the same sig. figs as the data | Recompute |
| G7 K6 conversion | dyne, erg, foot-poundal, cgs | textbook only | Recompute |

Verified examples (solver run in this pass): C-2 h → (0, 2, −1); C-3 a → (−⅓, ⅓, 2); C-6(b) → (1, 2); C-10(b) → (½, ½, −½); C-13(b) → (½, 0, −½); C-14(b) → (−½, 3/2, −½); C-17 → (1, 2, 2); C-18(b) → (½, −½, −½); C-19(b) → (½, ½); L1-3 → (1, −½, ½); L1-5 → (0, 2, −1); L1-6 → (½, 0, ½); L1-7(b) = C-14(b); L1-10(b) → (½, ½, −½); 2C Q11 → (1, 1, 2); Mixed Q11 → (½, −½, −½); O7 7.3B Q4 → (−½, ½) and Q8 → (½, −½, ½). A fresh case (Rayleigh's oscillating drop, t = kρᵅrᵝSᵞ with S surface tension) → α = ½, β = 3/2, γ = −½, i.e. t = k√(ρr³/S).

---

## Part 3. Publishers, AQA and representations

| Source | What it adds | What it leaves out |
|---|---|---|
| AQA specification | MA1, MA2 only; identical AS and A-level wording | No unit conversion, no worked limits of the method |
| Cambridge 2 (ch. 2) | The most complete fact base: derivatives, vectors, units vs dimensions, pascal, poiseuille, dyne; two worked prediction examples; consistency tasks that find a fault; mixed practice with two AQA reprints | No numerical-limit commentary |
| Hodder 9 | Limits of the method ("method of dimensions"): three independent quantities, product-of-powers only, modelling assumptions; unit conversion; data to constant and then to prediction (Q3, 4, 8, 11); Kepler; "Earth units" | No "find the unknown dimension" drill of the form "find [k]" |
| Oxford 7.3 | A two-step strategy box; a fluency exercise on dimensionless quantities; a compound-pendulum, a "what could P and Q represent" task; a "which model would you accept?" task | Nothing on unit conversion; temperature listed oddly (7.3A Q1(g)) |

Representations. None of the eight core pictures apply: the work is symbolic. In the sources, the consistent device is a line-by-line equation chain with "Equating powers of M / L / T" in three lines. A three-row index table (rows M, L, T; columns the quantities) is a natural layout for G4, but it is **my design suggestion and not in any source**.

---

## Part 4. Assessment map and repeats

Current paper (64 marks, 29 parts): K1 7 parts/7 marks; K2 2/5; K3 9/20; K4 10/30; K5 1/2. Legacy 1 (74 marks, 18 parts): K1 2/3; K2 2/10; K3 6/23; K4 7/35; K5 1/3. In the current paper there are four 1-mark MCQs on K1 and one K2; the 4–5-mark items are K4 or K3 with a show-that.

Repeat families (the same context or structure, from this pass):
- Gravitation F = Gm₁m₂/d²: C-5 (via Kepler), C-10, C-14, L1-7, L1-10, L1-13; C2 2A Q10; H9 Q9, 10; O7 7.3A Q11. [G] = M⁻¹L³T⁻² throughout; the t = k mᵃrᵇGᶜ lifetime is C-14(b) = L1-7(b) = H9 Q10.
- Ball hitting the floor, h = k mᵅuᵝgᵞ: L1-5 = Cambridge Mixed Q13 ("© AQA 2009"); C-2 is the vertically-thrown variant.
- Sea or ocean wave speed v = k dᵅρᵝgᵞ: L1-6 = Mixed Q16 ("© AQA 2008"); Mixed Q16, H9 Q2; C-9(b); O7 7.3B Q9.
- Tank with a hole: C-19, L1-4 (a stranger, non-physical model), H9 Q3, O7 7.3B Q6.
- Pipe flow (Poiseuille): L1-9, H9 Q7, O7 7.3B Q10.
- Pendulums: L1-8, WE2.10, H9 text and Q4, C-18(b).
- Spring, stiffness and SHM: C-13, C-16, C2 2B Q6, Work It Out 2.1, Mixed Q7, L1-12.
- Rotation and energy: C-17, C-18(a), C2 2B Q7–8.
- Drag and lift: C-6, H9 Q8, Mixed Q15, O7 7.3B Q5.

---

## Part 5. Usability trial

I attempted five unseen tasks using only this guide, and checked every answer independently.
1. *K2.* Bernoulli: is P + ½ρv² + ρgh consistent? Each term is ML⁻¹T⁻²; the constant has the dimensions of pressure. Done by the K2 method.
2. *K4.* Rayleigh drop oscillation t = kρᵅrᵝSᵞ: α = ½, β = 3/2, γ = −½. Done by K4 steps 1–6 and agrees with the solver.
3. *K4 limit.* "t depends on m, l, g and an initial speed v₀": mass cannot appear (only quantity with M); the remaining powers are not unique (L: β + γ + δ = 0, T: −2γ − δ = 1), so the guide's rule says the form is not determined and a dimensionless group v₀²/(gl) appears. The guide covers it in K4 Facts and K5 Method.
4. *K3.* "[λ] for T = λx/l" repeated by following the method; MLT⁻² and not Young's modulus.
5. *K6.* 1 dyne/cm² = 10⁻⁵ N / 10⁻⁴ m² = 0.1 Pa.

No step stalled for want of a rule or fact. The trial was done by me, the author of the guide, so it shows the steps are usable, not that a student would find them so.

---

## Part 6. Evidence, checks, limits and outcome

**Coverage.** 82 of 82 page positions viewed; 87 of 87 numbered textbook questions plus Work It Out 2.1 and all worked examples; 33 of 33 exam entries (47 parts, 138 marks), every scheme, 26 of 26 reports. Details in [coverage.md](coverage.md) and [exam-record.md](exam-record.md).

**Maths pass.** Every exam entry was solved before its scheme; all 47 parts agree with the printed answers or typical solutions except for two printed slips in the schemes (C-10(b) T-equation sign; L1-11 first line LT²). Every textbook numerical item I could not check against a printed answer was recomputed (see Part 2 K5). The K4 results were also run through a rational linear solver.

**Historical findings.** The 58 earlier findings were used as a checklist. Confirmed or settled: F-MA-5 (C-10(b) slip), F-MA-6 (L1-11), the C-12 displacement point, C-18's dependent parts, and two reprints (L1-5 and L1-6 in Cambridge Mixed practice). No finding was overturned.

**Repository checks.** `git diff --check`, `node specs/knowledge/check.mjs`, `node specs/knowledge/handoff.mjs --verify` (diagnostic only), and the `knowledgeReader` and `furtherMathsProgress` tests are recorded in the commit message and the progress index.

**Named exclusions and limits.**
- Textbook answers were not in the supplied pages: every textbook result here is my own derivation.
- Credit codes beyond what the Cm pack prints are out of scope (Harry's decision).
- AQA documents other than the specification's MA page were not read.
- C-11..15, C-19 and C-20 have no examiner report; all statements about candidate performance are limited to the 26 reports that exist.
- O7 7.3A Q1(g) lists "Temperature", which lies outside M, L, T; the book's intended answer is unknown; exclude it from generated questions.
- K6 appears only in textbooks.
- A single model wrote and checked this guide; no second-model audit.

**Outcome: Ready for stated uses, with named exclusions.** It can safely support: a fixed question bank for K1–K5 at AQA exam level; step labels and a worked-solution layout for K1–K4; a generator for K1–K5 within the G1–G6 constraints; and a map of what has been asked and how each mark is earned. It should not be used to claim anything about how students perform on K6, temperature, or items outside the 33 entries.

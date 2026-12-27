# MA catalogues: where the sources start, what they define, what they ask, how it is examined, where students go wrong

Topic: Further Mechanics, dimensional analysis (AQA 7366 / 7367, section 3.3.1). This is the lookup layer. The readable layer is [roadmap.md](roadmap.md); the row-by-row evidence is [cases.md](cases.md).

**Status.** Built by Claude on 22 Dec 2026, overview first: every source page was read, the case tables were completed, and then the statements here were written. Self-checked, then audited by fresh-context agents on 22 Dec 2026 (Sonnet and Opus rounds, [agent-audit](agent-audit/)), then a pre-merge pass on the marking rules on 23 Dec 2026 ([correction-register.md](correction-register.md) §F). It is not an independent approval. Fixes from the Codex audit were applied on 27 Dec 2026 and checked by a fresh agent, with no blocker left. It makes no claim that any generator or tool can be built from it without further work.

**How every statement is marked.**
- A page citation means the statement is printed there.
- "Record" means the entry's row in [exam-record.md](exam-record.md).
- "(J)" means my own judgement or grouping. It is not printed anywhere.
- C2 = Cambridge chapter 2 (PDF page of the private file). H = Hodder chapter 9 (printed page). O = Oxford 7.3 (printed page). C-n = current paper, L1-n = Legacy 1; Cm and L1m are their scheme-and-report packs.
- Nothing here is a rule for building a tool.

Sections: 1 starting points · 2 vocabulary · 3 dimensions and the statements of the method · 4 question styles · 5 exam chains · 6 entries by working step · 7 errors · 8 conflicts, ambiguities and printed defects · 9 limits.

**Specification** (the MA page of both PDFs, identical wording): MA1 "Finding dimensions of quantities; checking for dimensional consistency." MA2 "Prediction of formulae; finding powers in potential formulae." The page does not mention units or conversion.

---

## 1. Where each source starts, and its sequence

| Source | Starts with | Sequence |
|---|---|---|
| Cambridge 2 | "Before you start" checks (indices, rearranging, simultaneous equations, proportion, area and volume, radians, velocity, acceleration and force with units, kinetic and potential energy) and a short "What is dimensional analysis?" (p1–2); then section 1 "Defining and calculating dimensions" (p3) | §1 dimensions and notation, finding dimensions, dimensionless quantities (p3–6; WE 2.1–2.2, Exercise 2A) → §2 sums, differences and angles, including consistency and SI unit names (p8–13; WE 2.3–2.5, Exercise 2B, Work It Out 2.1) → §3 dimensions from units and derivatives, converting units, predicting formulae (p14–20; WE 2.6–2.10, Exercise 2C) → §4 summary table (Exercise 2D), checklist, Mixed practice 2 (p21–25) |
| Hodder 9 | A rhyme mixing units as a discussion point (printed p201), then area as the first quantity: four area formulae share the form number × length × length (p202) | [Area] = L² → further quantities: speed, acceleration, force (p203) → Example 9.1 energy (p203–204) → dimensionless quantities (p204) → other unit systems, change of units (p204–205; Example 9.2) → Activity 9.1 table (p205–206) → dimensional consistency (p206–207; Examples 9.3, 9.4) → finding the form of a relationship, pendulum, Example 9.5 (p207–209) → limits of "the method of dimensions" (p209) → Exercise 9.1 (p210–213) → key points (p213) |
| Oxford 7.3 | Two purposes of dimensional analysis: checking a formula and building one (printed p224) | dimensions and notation, Example 1 (p224) → Exercise 7.3A (p225) → strategy box and Example 2, pendulum (p226) → Exercise 7.3B (p226–227) |

What the sequences show (rows above):
- All three put finding dimensions before predicting a formula.
- Consistency comes before prediction in all three. Cambridge ties it to adding and subtracting; Hodder gives it its own heading; Oxford names it as the first purpose.
- Changing units is taught by Cambridge (p16) and Hodder (p205), and not by Oxford.
- Only Hodder states the limits of the method in one place (p209).

Exercise sets: Cambridge 2A 11, 2B 10 (+ Work It Out 2.1), 2C 14, 2D table, Mixed 18; Hodder 9.1 11; Oxford 7.3A 13, 7.3B 10. 87 numbered questions.

## 2. Vocabulary and notation

| Term or notation | Meaning as printed | Where |
|---|---|---|
| dimension | "describes what sort of quantity you are measuring" | C2 p3 |
| [ ] | "the dimensions of" | C2 p3; H p202; O p224 |
| M, L, T | mass, length, time: the basic (fundamental) dimensions in mechanics | C2 p3; H p202; O p224 |
| dimensionless | no dimensions; may be written as 1 | C2 p5; H p204 |
| [k] = 1 | k is dimensionless | C-2 stem and scheme; C2 p5 |
| non-dimensional constant, numerical constant | other wordings for a dimensionless constant | H-7; O p226 |
| dimensionally consistent | all terms have the same dimensions | H p206 |
| error check | the name for testing consistency | C2 p8 |
| method of dimensions, dimensional analysis | finding the form of a formula | H p209 |
| dimensional equation | the formula rewritten with each quantity replaced by its dimensions | C2 p17; O p226 |
| numerical constant, physical constant | a numerical constant has no dimensions; a physical constant (λ, surface tension, G) has them | C2 p5, p14 |
| units without dimensions | "An angle has units but is dimensionless" | C2 p10, p22 |

Command words in the exam entries: state and circle (C-1, C-4, C-8, C-11), circle (C-20), state (C-6(a), C-10(a)), write down (L1-9(a)(i)), determine (C-5, C-13(a), C-14(b), C-18(b), L1-1, L1-2, L1-9(a)(ii)), express in terms of (L1-8(b)), find, show (C-9(a), C-12, C-14(a), C-15, C-18(a), L1-6, L1-8(a)), explain (C-2(a), C-19(a)), "state what can be deduced" (C-7(b)), "fully justify" (C-12).

Letters used for the unknown powers: a, b, c; α, β, γ; x, y, z; a fourth is δ (MP-9) or w (H-7). Letters used for the constant: k, p (C-13), A (C2 WE 2.10), C (L1-4, where it has dimensions).

## 3. Dimensions, units and the statements of the method

### 3.1 Dimensions of quantities

"Printed" names a place where the source itself states the dimensions; "asked" rows are only set as questions, so the dimensions are my working.

| Quantity | Dimensions | SI unit where a source gives it | Printed or asked |
|---|---|---|---|
| length, distance, displacement | L | m | printed C2 p3 |
| mass; time, period | M; T | kg; s | printed C2 p3 |
| area; volume | L²; L³ | m²; m³ | printed H p202, p205 |
| velocity, speed | LT⁻¹ | m s⁻¹ | printed C2 p4, H p203 |
| acceleration, g | LT⁻² | m s⁻² | printed C2 p4, H p203 |
| force, weight, tension, thrust | MLT⁻² | N = kg m s⁻² | printed C2 p4 and p6 tip, H p203 |
| momentum; impulse | MLT⁻¹ | kg m s⁻¹; N s | momentum printed C2 p8; impulse printed Cm C-4 |
| energy, work, KE, GPE | ML²T⁻² | J | printed C2 p5, H p204 |
| moment of a force | ML²T⁻² | N m | asked (2A-1, 2D); same dimensions as energy (J) |
| power | ML²T⁻³ | W = J s⁻¹ | printed Cm C-1; unit defined C2 p11 |
| density | ML⁻³ | kg m⁻³ | printed Cm C-3 |
| pressure, stress | ML⁻¹T⁻² | Pa = N m⁻² | printed C2 p14 (WE 2.6), p17 |
| surface tension (force per length) | MT⁻² | N m⁻¹ | printed C2 p17 |
| stiffness of a spring | MT⁻² | | printed Cm C-13 |
| dynamic viscosity | ML⁻¹T⁻¹ | Pa s = kg m⁻¹ s⁻¹ | printed C2 p14, H p208 |
| modulus of elasticity λ | MLT⁻² | N | printed C2 p15 |
| Young's modulus | ML⁻¹T⁻² | | asked (2B-9) |
| gravitational constant G | M⁻¹L³T⁻² | N m² kg⁻² | printed Cm C-14, C2 p24 |
| moment of inertia | ML² | kg m² | printed Cm C-18; asked 2D, OA-12 |
| mass per unit length | ML⁻¹ | | printed L1m report on L1-3; asked MP-12 |
| angular momentum (moment of momentum) | ML²T⁻¹ | | asked (2B-7) |
| Planck constant | ML²T⁻¹ | | asked (2A-11) |
| yank (rate of change of force) | MLT⁻³ | | asked (2C-4) |
| sievert (J kg⁻¹) | L²T⁻² | J kg⁻¹ | asked (2C-2) |
| angular velocity; angular acceleration | T⁻¹; T⁻² | rad s⁻¹; | printed C2 p10; asked 2B-5 |
| frequency | T⁻¹ | Hz | printed C2 p14 |
| volume rate of flow | L³T⁻¹ | m³ s⁻¹ | printed L1m L1-9(b), not stated in the question; asked H-7, OB-10 |
| angle, sin, cos, tan, ratios, μ, e | dimensionless | rad | printed C2 p5, p9–10, H p204 |

### 3.2 Statements of the method, with their conditions

| # | Statement | Condition or limit | Where |
|---|---|---|---|
| P1 | Quantities in mechanics are expressed in M, L and T | other sciences use further dimensions (temperature, current, charge) | C2 p3; H p202, p205 |
| P2 | Numbers (including π and e), angles, trigonometric ratios and ratios of like quantities are dimensionless | a constant written as a letter is not assumed dimensionless unless stated (C2 p14) | C2 p5, p9–10; H p204; O p224 |
| P3 | A quantity's dimensions do not depend on the units used | | H p204; C2 p16 |
| P4 | A quantity has the same dimensions whatever formula gives it | | C2 p6, p13 |
| P5 | Only quantities of the same dimensions can be added or subtracted, and the result has those dimensions | same dimensions need not mean same units | C2 p8 |
| P6 | An equation is consistent when all its terms have the same dimensions | an inconsistent equation is certainly wrong; a consistent one is not necessarily right | H p206–207; L1m report on L1-1 |
| P7 | Replacing a dimensional constant by its value hides its dimensions: h = 5t² no longer looks consistent | | H p207 |
| P8 | A formula may be predicted as a product of powers with a dimensionless constant, by equating the powers of M, L and T | only when the quantity is a product of powers; a sum such as ut + ½at² cannot be predicted. Forms in the sources also have a constant with dimensions (C-6(b)), no constant (C-9(b), C-10(b), L1-10(b), MP-8, MP-9(b), 2C-13, 2C-14) or ∝ (C-19, OB-6) | C2 p16; H p207–209; O p226 |
| P9 | The right-hand side can involve no more than three independent quantities | with four or more unknown powers there are only three equations | H p209 |
| P10 | The choice of quantities is a modelling assumption and may need review | | H p209 |
| P11 | The method does not give the dimensionless constant | it needs data or mechanics (H Ex 9.5, H-3, H-4, H-5); with data, keep one consistent set of units | H p208 |
| P12 | An angle cannot be detected by the method; its effect sits inside the constant | see the conflict in §8 | H p208 |
| P13 | Units cannot always be recovered from dimensions | radians per second and hertz both sit on T⁻¹ | C2 p14 |
| P14 | If one quantity is the only one carrying a base dimension and the left side has none of it, its power is 0 | C-19(a), L1-6 and L1-8(a) give a mark for showing it, and C-2(b) a separate mark for a = 0; L1-5 and C-13(b) have a zero power with no mark of its own | Cm and L1m: C-2(b), C-19(a), L1-6, L1-8(a) |

Arguments of sine and cosine are angles and so dimensionless: 2C-6 and MP-7 rely on this; the books do not print it as a separate rule (J).

How the sources go beyond P9 (J, grouping of cases): four powers are settled with data (H-7), with a symmetry argument (MP-9), with a form that ties two powers to one unknown (OB-10), or because one power is already written in (L1-9(b), MP-17(c); two are in MP-14(c)). Two quantities with the same dimensions (both lengths, in H-7) cannot be separated by dimensions alone (J). Two or three quantities can also be kept together as one (mg in H Ex 9.5, gd in C-9(b)).

## 4. Question styles in worked examples and exercises

Every item is a row in [cases.md](cases.md); the table below is the index.

| Style | Table in cases.md | Seen in |
|---|---|---|
| Find the dimensions from a name, definition, formula or unit | T1 | all books; exam |
| Decide or explain that a quantity is dimensionless | T2 | all books; C-2(a); C-9(a), shown from an equation (row in T5) |
| Give the dimensions of a sum, difference, integral or root (as a task of its own) | T3 | Cambridge only |
| Check, show, or choose by consistency | T4 | all books; exam |
| Find the dimensions of a constant from an equation | T5 | all books; exam |
| Find the powers in a proposed formula | T6 | all books; exam |
| Use the result: constant from data, prediction, interpretation, model choice | T7 | Cambridge, Hodder, Oxford; in exams only model choice (C-19(a)), independence of a quantity (L1-6, L1-8(a)) and what a dimension means (C-7(b)) |
| Change units | T8 | Cambridge, Hodder; Oxford's one unit item (7.3A Q12) asks only for the SI unit of I and converts nothing; not in the exam entries |

Variations inside styles that are easy to miss (each is a case row):
- the form is not written for the student (H Ex 9.5(i), H-3, H-8, H-10, O Ex 2, OB-8, OB-9, MP-10(c), L1-8);
- the left side is dimensionless (2C-13, 2C-14);
- the answer is a family in terms of one power (2C-13(a));
- the equation is a quotient to rearrange (MP-18);
- the constant in the form has dimensions (C-6(b)), or no constant is printed (C-9(b), C-10(b), L1-10(b), MP-8, MP-9(b), 2C-14);
- the form has a negative sign (C-3);
- a bracketed difference or product carries the power (2C-11, C-9(b), H Ex 9.5);
- the unknown power sits in a denominator (L1-10(b), MP-18);
- the left side must be worked out from words (L1-9(b));
- repair an inconsistent term (2B-10);
- choose among given formulae (WIO 2.1, MP-1, C-20);
- compare two proposed models (OB-6, C-19).

Worked examples:

| Where | What it shows |
|---|---|
| C2 WE 2.1–2.2 | dimensions of velocity, acceleration, force, area, kinetic energy |
| C2 WE 2.3–2.5 | dimensions of sums and a root; v² = u² + 2gt is inconsistent; [ω] |
| C2 WE 2.6–2.7 | dimensions from a unit (poiseuille); of λ and its unit |
| C2 WE 2.8 | 30 000 dynes = 0.3 N |
| C2 WE 2.9–2.10 | P = 2S/R for a bubble; pendulum T = A√(l/g), then A = 2π from data |
| H Ex 9.1–9.2 | energy dimensions; 5000 foot poundals = 211 J |
| H Ex 9.3–9.4 | show consistent; show wrong |
| H Ex 9.5 | terminal velocity V = kmg/(rη), k/η from data, then a prediction |
| O Ex 1–2 | KE and GPE; pendulum t = k√(l/g) |

## 5. Exam chains

All 33 entries, each counted once (J grouping). 138 marks.

| Family | What the entry asks, in order | Entries | n | Marks |
|---|---|---|---|---|
| F1 | State one dimension by circling an option | C-1, C-4, C-8, C-11 | 4 | 4 |
| F2 | Judge consistency (show, determine, or pick the consistent formula). C-12, L1-1 and L1-2 are all consistent; inconsistent formulae appear only as options in C-20 | C-12, C-20, L1-1, L1-2 | 4 | 15 |
| F3 | Find the dimensions of a constant or quantity, and stop (C-7 adds a deduction) | C-5, C-7, C-15, C-16, L1-4, L1-11, L1-12, L1-13 | 8 | 30 |
| F4 | Find the powers in a form (given, or to be written). L1-6 and L1-8 first ask for a power to be shown to be 0, or a quantity shown not to matter | C-3, C-17, L1-3, L1-5, L1-6, L1-8 | 6 | 29 |
| F5 | A dimension first, then the powers | C-6, C-10, C-13, C-14, C-18, L1-7, L1-9, L1-10 | 8 | 47 |
| F6 | A property of the constant first, then the powers | C-2, C-9 | 2 | 9 |
| F7 | Reject one of two models, then find the powers | C-19 | 1 | 4 |

By set: current paper F1 4, F2 2, F3 4, F4 2, F5 5, F6 2, F7 1 (20 entries, 64 marks); Legacy 1 F2 2, F3 4, F4 4, F5 3 (13 entries, 74 marks).

### 5.1 Typical sequences
- Law of gravitation: [G] from F = Gm₁m₂/d², then powers in a lifetime or speed formula (C-14, L1-7, L1-10). [G] alone: L1-13; from Kepler's law: C-5; inside a powers question with G's unit given: C-10(b).
- F5 opening parts: a force stated (C-6(a), C-10(a)), a stiffness (C-13(a)), a constant shown or found (C-14(a), C-18(a), L1-7(a), L1-10(a)), dimensions from given units (L1-9(a)).
- Powers in the exam entries: 14 entries have three unknown powers and 3 have two (C-6, C-9, C-19). Zero powers occur in C-2, C-13, C-19, L1-5, L1-6, L1-8. Fractional powers occur in C-3, C-9, C-10, C-13, C-14, C-18, C-19, L1-3, L1-6, L1-7, L1-8, L1-10.

### 5.2 Repeats and shared contexts
- L1-5 is MP-13 (printed "© AQA 2009"); L1-6 is MP-16 ("© AQA 2008"). Identical questions.
- Same context, different question (J): height reached by a ball (C-2 thrown up; L1-5 and H-5 bouncing); waves (L1-6, H-2, OB-9 speed; C-9 wavelength); leaking tank (C-19, L1-4, OB-6, H-3); flow in a pipe (L1-9, H-7, OB-10); pendulum (C-18(b), L1-8, WE 2.10, H p207, O Ex 2); path of a projectile (C-7, 2B-10, H-6); lifetime of a planet or star (C-14, L1-7, H-10); vibrating string (L1-3, 2C-12, MP-12, OB-8); sphere falling through liquid (H Ex 9.5, H-8, MP-14(c), OA-10); orbits (C-5, C-10, L1-10, H-11).

## 6. Exam entries by working step

The K-steps are the labels used in the exam record (J). A part has one primary label.

| Step | Parts (marks) | Entries |
|---|---|---|
| K1 dimensions of a quantity | 9 (10) | C-1, C-4, C-6(a), C-8, C-10(a), C-11, C-13(a), L1-9(a)(i), L1-9(a)(ii) |
| K2 test consistency | 4 (15) | C-12, C-20, L1-1, L1-2 |
| K3 dimensions of an unknown, or what they mean | 15 (43) | C-2(a), C-5, C-7(a), C-7(b), C-9(a), C-14(a), C-15, C-16, C-18(a), L1-4, L1-7(a), L1-10(a), L1-11, L1-12, L1-13 |
| K4 find the powers | 17 (65) | C-2(b), C-3, C-6(b), C-9(b), C-10(b), C-13(b), C-14(b), C-17, C-18(b), C-19(b), L1-3, L1-5, L1-6, L1-7(b), L1-8(b), L1-9(b), L1-10(b) |
| K5 interpret or use | 2 (5) | C-19(a), L1-8(a) |
| K6 change units | 0 | textbooks only (cases.md T8) |

## 7. Errors and pitfalls

### 7.1 Examiner reports

| # | Error as reported | Entries |
|---|---|---|
| E1 | Wrong recall of a quantity: power as ML²T⁻¹ or ML²T⁻² | C-1 |
| E2 | Impulse as MLT⁻² | C-4 |
| E3 | g written as MLT⁻² (and T for a distance) | L1-2, L1-4, L1-5 |
| E4 | Force written with the wrong power of T (MLT⁻¹), as LT⁻², or not as MLT⁻² | L1-3, L1-7, L1-10 |
| E5 | Density, energy, angular speed or mass per unit length wrong | C-3, C-16, C-18, L1-3 |
| E6 | x² given L; extension not seen as a length; force not known | L1-7, L1-12 |
| E7 | gt² given LT⁻² or LT⁻¹ | C-9 |
| E8 | Index laws and algebra: (ML⁻³)ᵝ written as MᵝL⁻³; terms not collected; index slips; minor algebraic errors | C-2, C-5, C-9, C-10, C-18, L1-3, L1-4, L1-6, L1-10 |
| E9 | Equations in the powers formed or solved wrongly | C-3, C-10, C-17, C-18, L1-6 |
| E10 | Terms joined with + where they multiply | C-10 |
| E11 | "k is a constant" or "k has no units" instead of dimensionless (the C-5 scheme does condone "no units" for 2π) | C-2, C-5 (C-5: "a constant") |
| E12 | Writing [k] = 0 to mean dimensionless | C-9 |
| E13 | The dimensions of a number factor not dealt with (2π not mentioned; ½ not known to be dimensionless) | C-5, C-18 |
| E14 | Units (kg, m, s) used in place of M, L, T (rare where the report says how often) | C-3, C-5, C-6, C-9, C-10, C-17, L1-1; the C-7 and C-16 reports state what such working scores |
| E15 | Notation or method unfamiliar: confusion over using M inside the notation; square brackets rarely used; a small minority unfamiliar with dimensional analysis | C-3, L1-1, L1-4, L1-7, L1-9 |
| E16 | Wrong results for [k] such as T⁻¹, T⁻², LT⁻¹ or "dimensionless" | C-7 |
| E17 | Wrong dimensions for a quantity, or those of k left out | C-6 |
| E18 | Number left in front of the dimensions, as (5/2)MLT⁻² | L1-2 |
| E19 | Circular argument: started from T = 2π√(l/g) and "showed" T = T | L1-8 |
| E20 | Tried to derive the formula when asked to check it | L1-1 |
| E21 | Correct [a], [g], [v] but could not then get [λ] | L1-11 |

Reports exist for C-1 to C-10, C-16 to C-18 and L1-1 to L1-13. None for C-11 to C-15, C-19, C-20.

### 7.2 Warnings printed in the books
- Same dimensions does not mean same units; only dimensions matter for adding (C2 p8).
- Do not assume a lettered quantity is dimensionless unless told (C2 p14).
- d²x/dt² is not (dx/dt)²: its dimensions are LT⁻², not L²T⁻² (C2 p15–16).
- Putting a number in for g hides its dimensions (H p207).
- Dimensions are not the same as units (O p224).
- A consistent formula is not necessarily right; an inconsistent one is certainly wrong (H p207).
- The limits of the method: P8 to P10 above (H p209).

### 7.3 How the schemes treat units in place of dimensions
The general rule is printed in the C-7 report: in dimensional analysis questions students must use dimensions and not units, and no marks can be scored with SI units in their place. Other schemes and reports are softer, so the "no marks" part holds for C-7 and C-9(a) and not for every entry: the table gives what each prints. The C-17 report says units were accepted there because the question did not ask for dimensional analysis, that future questions may, and that the standard notation is advised.

| Entry | Printed instruction |
|---|---|
| C-5 | the mark for [2π] condones "no units"; the first method mark "must use dimensions not units"; the next condones units |
| C-6(b) | first method mark "must not use units"; the next condones them; the report says such students scored that second mark only |
| C-7(a) | "use of units scores A0"; the report says no marks can be scored with SI units |
| C-9(a) | the method mark says "do not condone use of units"; the report says standard units scored zero marks |
| C-9(b) | the B1 says "do not condone use of units"; the M1 (two equations consistent with their expression, PI by one correct power) and the A1 print nothing about units, so no zero is established for (b), and follow-through for units is not promised either |
| C-16 | units condoned for the method mark only; the expression must contain M, L and T; the report says at best 1 mark with standard units |
| C-17 | units condoned; the report says the question did not ask for dimensional analysis |

No other scheme prints an instruction about units, including those whose questions do not say "dimensional analysis" (for example C-13(b), C-14(b), C-18(b)); do not read acceptance or refusal into them (J). The L1-1 report records some students using kg, m, s and encourages the proper notation, without stating a penalty.

Notation: no scheme prints a mark for the square brackets themselves. C-7(a) condones k for [k], and the L1-4 and L1-11 schemes write C and λ without brackets. The L1-1 report says very few used brackets and encourages appropriate notation.

What the schemes ask for in the 17 power-finding parts:

| Point | Parts |
|---|---|
| Dimensional equation: a stated number of quantities right is enough | at least 2: C-3, C-13(b); at least 3 of 4, using [k] = 1: C-2(b); own [G] and at least 2 of the other 3: C-10(b) |
| Dimensional equation: a correct expression asked for | C-9(b) (need not be simplified), C-14(b), C-18(b) |
| Dimensional equation: no number stated | C-6(b), C-17, C-19(b), and the Legacy parts (in L1-7(b), L, M, T for G are needed) |
| A mark for the equations in the powers | three equations: C-13(b), C-14(b), C-18(b), L1-3, L1-5, L1-7(b), L1-9(b); two: C-9(b); "equating corresponding indices": L1-6, L1-8(b) |
| Those equations may be implied (PI) | C-9(b) by one correct value; C-13(b); C-14(b) by correct values. In C-17 the method mark is implied by two correct values |
| A mark for one correct value | C-3, C-6(b), C-10(b), L1-9(b) (find at least one) |
| Correct values only (CAO) | C-14(b), C-18(b), L1-10(b) |
| Follow-through on the values | L1-3, L1-7(b), L1-8(b), L1-9(b) |
| The constant needed in the final formula | L1-8(b) |

Writing out the separate equations is therefore not always required, though the C-18 report says the most successful students always stated their three equations before solving.

Finding the dimensions of a constant: more than one route is credited. The C-9(a) scheme accepts "any correct version" of the formula and its report shows three (compare the two sides; make k the subject; unknown powers of [k]); the C-16 report shows two; the L1-4 scheme prints two.

Other marking points printed: C-17 gives full marks for correct values with no working (NMS 3/3), and no other scheme here prints that; C-5 has a separate mark for "states or clearly uses" [2π] = 1 or dimensionless; C-12 has a mark for explaining that ½ is dimensionless, and the concluding mark does not depend on it; parts with a reasoning mark for a complete argument are C-6(b), C-9(a), C-12, C-14(a), C-15, C-16 and C-18(a).

## 8. Conflicts, ambiguities and printed defects

### 8.1 Where sources differ or overreach
| # | Matter |
|---|---|
| X1 | C2 WE 2.10(b) says that for small angles the period is independent of θ, giving the absence of θ from the formula as the reason. θ was not in the assumed form, and H p208 says an angle cannot feature in the argument and that the constant varies with θ for larger swings. The small-angle statement agrees with H; deducing it from dimensions does not follow (J). |
| X2 | 2C-12 gives the period of a piano wire as 2πF^α m^β l^γ, which leads to 2π√(ml/F). MP-12's Mersenne law f = (1/2l)√(F/μ) gives a period of 2√(ml/F). Dimensions cannot tell the two apart; the book does not connect them (J). |
| X3 | MP-18 calls c only "a constant" yet needs it dimensionless, against the warning on C2 p14 (J). |
| X4 | WIO 2.1 asks for "the correct formula". Consistency rules out two options; it cannot prove the third (P6) (J). |
| X5 | 2B-10 and H-6 are the same trajectory, faulty in one (on purpose) and correct in the other. Not an error. |
| X6 | Hodder says units are derived directly from dimensions (H p202, p213). Cambridge says it is not always possible, and in its checklist that you cannot predict units from dimensions, because some dimensionless quantities have units (C2 p14, p22). |

Outside dimensional analysis, two printed models differ from standard physics by a number the method cannot see (J): the soap bubble P = 2S/R (two surfaces give 4S/R) and the factor 2π in X2. H-8 ignores buoyancy; MP-14(c) includes it.

### 8.2 Printed defects
| Where | Defect | Effect |
|---|---|---|
| Cm C-10(b) | time equation printed "1 = −2a"; it is −1 = −2a | answer a = ½ is printed correctly |
| Cm C-19(a) | density written MT⁻³; it is ML⁻³ | c = 0 still follows from the mass dimension |
| Cm C-9(b) | "correct values for α or β" | the typical solution gives both |
| L1m L1-11 | dimensions of a and g printed "LT²"; LT⁻² | working uses LT⁻² |
| C2 2B-5 | the two dots on θ do not appear in the supplied page | as printed, the equation is inconsistent |
| C2 WE 2.10(c) | the fraction is stacked as 4π² × 10 over 5/2 and set equal to 4π² | the value A = 2π is right |
| C2 2C-11(b) | asks for F in terms of v₁² and "v₂⁰"; it should be v₀² | |
| H-8(iv) | steel density printed g cm⁻¹; g cm⁻³ | |
| H Ex 9.5(ii) | "powers of and r, mg, and η" | wording only |
| OA-9 | masses named m₁, m₂; the formula uses m and M | |
| OA-12 | weight W named and drawn; the formula uses mgL | |
| OB-9 | g called "the gravitational constant" | it is the acceleration due to gravity |
| OB-2 | the last term has M²y over (m + M)x; for a vertical fall over x and a stop over y it is M²x over (m + M)y, without the π (J) | the consistency verdict is unchanged; do not reuse the formula as true |
| L1m L1-8(b) | the second line prints T⁻² where it should be T^(−2c) | the equation −2c = 1 that follows is right |
| L1 L1-13 | the Sun's mass is printed mₗ (letter l); the formula uses m₁ | |
| C2 2A-11 | λ = h/(mv) is called an "energy–frequency relationship" | it relates wavelength to momentum |
| Cm report on C-9 | the paragraph on part (b) blames errors on gt², which is in part (a)'s formula | |
| Cm report on C-10 | the example of a wrong equation also has MT⁻² on the left, where v is LT⁻¹ | do not reuse it as an example with one error |
| L1m L1-10(a) | writes mM/r² where the question has m₁m₂/r² | wording only |
| L1m report on L1-8 | the period formula is printed as 2π√(1/g), with the digit 1 | it should be 2π√(l/g) |
| C2 WE 2.10(a) | side note says "state a formula for A"; the formula is for T | wording only |
| C2 p14, 2B-7(c), MP-14(c) | "PI" for the poiseuille symbol Pl; "sometimes call"; "though a medium" | typing slips |

Ambiguous: OB-1 calls λ "a coefficient of elasticity" (a modulus, with the dimensions of force, is the reading that gives sensible results, J). OB-9 says "There is a dimensionless quantity in the equation" without saying which. 2C-13 calls h "a relative depth", which could be read as a ratio; the question needs it to be a length (J). OA-1(g) asks whether temperature is dimensionless, which the M, L, T system does not settle.

## 9. Limits of this catalogue
- The supplied textbook files print no answers to the exercises; every exercise answer is my own.
- Cambridge's "Before you start" questions are prerequisite checks and have no rows in cases.md.
- Only the MA page of each specification PDF was read. No formulae booklet was examined.
- Mark-scheme credit codes beyond what is printed are out of scope (Harry's decision).
- The exam files carry no paper dates; the only dates are on the two textbook reprints (2008, 2009).
- The family grouping (§5), the K-steps (§6) and the groupings marked (J) are mine.
- Self-checked and agent-audited ([correction-register.md](correction-register.md)). That is not independent approval.

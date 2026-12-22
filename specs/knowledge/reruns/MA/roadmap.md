# MA roadmap: dimensional analysis

A readable route through the topic as the three textbook series and the exam papers present it. Every statement points to an entry in [catalogues.md](catalogues.md) (P = statement of the method, E = error, F = exam chain family, X = conflict, § = section), to a row in [cases.md](cases.md), or to a page, or is marked (J) as my judgement.

**Status.** Built by Claude on 22 Dec 2026, overview first. Self-checked, then audited by two fresh-context agents (22 Dec 2026). It is not an independent approval. It is a consolidation of what the books and papers contain, not a design for any tool.

**Sources consolidated.** Cambridge 2 chapter 2, Hodder chapter 9 and Oxford 7.3 (87 numbered exercise questions); 33 exam entries, 138 marks: 20 current (C-1 to C-20) and 13 Legacy 1 (L1-1 to L1-13), with their schemes and the 26 numbered examiner reports.

---

## 1. Where the topic sits

- AQA Further Mechanics, section 3.3.1, the same wording at AS and A-level: MA1 finding dimensions and checking dimensional consistency; MA2 predicting formulae and finding powers.
- It draws on indices, rearranging formulae and simultaneous equations (C2 p1). The quantities come from across mechanics (force, energy, power, momentum, moments, gravitation, springs and strings), so a question can ask about a quantity whose own topic is elsewhere (J).
- Changing units is taught by Cambridge and Hodder but is not in the specification page and not in the 33 exam entries (cases T8).

## 2. The ideas in the order students meet them

The order below is one that all three books' content supports (J). The books' own orders are in catalogues §1.

### Stage 1. What a dimension is
- A dimension says what sort of quantity is being measured; in mechanics everything is built from mass M, length L and time T (C2 p3; H p202; P1).
- [ ] means "the dimensions of" (C2 p3). Dimensions are not units: a length is L whether measured in metres or miles (P3).

### Stage 2. Finding the dimensions of a quantity
- Start from any formula, definition or unit for the quantity and combine dimensions the way the quantities are combined (C2 p3, p13–14; H p203). The same quantity gives the same dimensions from any formula (P4).
- Derivatives behave like quotients: d²x/dt² is LT⁻², not the square of dx/dt (C2 p15–16).
- The common quantities and their dimensions are in catalogues §3.1.
- Exam: one-mark "circle your answer" or "state" items (F1: power, impulse, force), and as the first part of a longer question (F5).
- Where students go wrong: wrong recall of a quantity: power, impulse, g, force, density, energy, angular speed and mass per unit length (E1 to E5).

### Stage 3. Dimensionless quantities
- Numbers including π and e, angles, trigonometric ratios, and ratios of like quantities such as the coefficients of friction and restitution have no dimensions (P2).
- A lettered constant is not assumed dimensionless unless the question says so (C2 p14).
- Exam: explaining what [k] = 1 means (C-2(a)); showing a constant is dimensionless (C-9(a)); saying what 2π and ½ contribute (C-5, C-12, C-18).
- Where students go wrong: "it is a constant", "it has no units" or "[k] = 0" (E11, E12).

### Stage 4. Checking consistency
- Only quantities of the same dimensions can be added or subtracted (P5); every term of a correct equation has the same dimensions (P6).
- The test works one way: an inconsistent equation is wrong, a consistent one may still be wrong (P6).
- A number put in place of a dimensional constant hides its dimensions (P7).
- Question shapes: show it is consistent; decide whether it is; pick the consistent one; name the faulty term; repair it (cases T4).
- Exam: F2 (C-12, C-20, L1-1, L1-2). L1-1 gives power as N m s⁻¹, so the left side comes from a unit.
- Where students go wrong: units instead of M, L, T (E14); trying to derive the formula instead of checking it (E20); leaving a number in front of the dimensions (E18).

### Stage 5. Dimensions of an unknown constant
- Make the constant the subject, or write the dimensional equation and solve for [constant] (cases T5). The C-9 and C-16 reports also show setting [k] = MᵅLᵝTᵞ and solving for the powers.
- The answer can then be interpreted: [k] = LT⁻² means k is an acceleration (C-7(b)).
- The recurring example is G, with dimensions M⁻¹L³T⁻² (catalogues §5.1).
- Exam: F3 (8 entries), and the first part of F5.

### Stage 6. Predicting a formula
- Assume the quantity is a product of powers of the quantities it depends on, with a dimensionless constant; write the dimensions of both sides; equate the powers of M, L and T; solve; write the formula (P8; O p226).
- A zero power means the quantity does not appear (the mass of a pendulum, the density of a draining liquid). When one quantity alone carries M and the left side has none, the schemes for C-19(a), L1-6 and L1-8(a) give a mark for showing its power is 0 (P14).
- With two unknown powers there may be three equations (WE 2.9(c), OB-4) or only two, when M is absent or cancels (C-6(b), C-9(b), C-19(b)).
- With more than three unknown powers the dimensions alone give only three equations (P9). The sources then use data, symmetry, a tie between powers or a power already given (catalogues §3.2, note under the table).
- Exam: the largest share of marks. F4, F5, F6 and F7 together are 17 entries and 89 of the 138 marks; the power-finding parts alone are 65 marks (catalogues §6). Marks usually go to a dimensional equation with most dimensions right and then to the values; some schemes also give a mark for the three equations (C-13(b), C-14(b), C-18(b), L1-3, L1-5, L1-7(b), L1-9(b)) (Record).
- Where students go wrong: index laws and collecting terms (E8), simultaneous equations (E9), joining terms with + (E10).

### Stage 7. What the method can and cannot tell you, and using the result
- It gives the form, not the constant (P11). The constant comes from an observation (H Ex 9.5, H-3, H-4, WE 2.10(c)) or from mechanics (H-5). With data, keep one consistent set of units (H p208).
- It cannot see an angle (P12; X1), cannot predict a sum of terms (P8), and depends on the chosen quantities (P10).
- With the constant found, the formula predicts new cases (H Ex 9.5, H-3, H-7) or compares two (H-8).
- Exam: no entry asks for the value of a constant. Entries use the result only to reject a model (C-19), show a quantity does not matter (L1-8(a)) or say what a constant is (C-7(b)).

### Stage 8. Units (textbooks only)
- Dimensions give the SI unit of most quantities (H p202–203), but not always: radians per second and hertz share T⁻¹ (P13). The books disagree on how firmly to say this (X6).
- To convert, apply each base unit's factor raised to the power of its dimension (C2 p16; WE 2.8; H Ex 9.2).

## 3. How it is examined

| Family | Shape | Entries | Marks |
|---|---|---|---|
| F1 | circle a dimension | 4 | 4 |
| F2 | judge consistency | 4 | 15 |
| F3 | dimensions of a constant or quantity | 8 | 30 |
| F4 | powers only | 6 | 29 |
| F5 | a dimension, then powers | 8 | 47 |
| F6 | a property of the constant, then powers | 2 | 9 |
| F7 | reject a model, then powers | 1 | 4 |
| Total | | 33 | 138 |

- Stems often give a unit where a dimension is needed (kg m⁻² in C-6, N m² kg⁻² in C-10(b), N m⁻² in L1-9).
- The C-7 report states that dimensional analysis questions need dimensions, not units. What varies between schemes is whether a unit can still earn a method mark (catalogues §7.3). The C-17 report advises the standard notation.
- A "show" or "fully justify" part expects each term's dimensions and a stated conclusion (C-12).

## 4. How students go wrong

The full list with entries is catalogues §7. In groups (J):
1. A wrong dimension for a known quantity (E1 to E7).
2. Algebra with the powers: index laws, collecting, simultaneous equations (E8 to E10).
3. Language for dimensionless quantities and number factors (E11 to E13).
4. Units or unfamiliar notation in place of M, L, T (E14, E15).

## 5. Boundaries and cautions

- The quantities belong to other topics; only their dimensions are needed here.
- Only M, L, T are used in the exam entries. Temperature appears once in an Oxford question (catalogues §8, ambiguities).
- Before reusing a textbook question, check the printed defects (catalogues §8.2) and the conflicts X1 to X4 and X6. In particular, do not present independence from θ (true for small angles) as something dimensional analysis shows (X1).
- Exercise answers are my own: the supplied books print none (catalogues §9).

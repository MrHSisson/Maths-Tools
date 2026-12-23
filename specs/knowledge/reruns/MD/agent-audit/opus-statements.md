# MD focused audit, part: statements (md-o-statements)

**Focused audit, not a full one.** Fresh-context second read of `roadmap.md` and `catalogues.md`, after the Sonnet round and its fixes. Judged by `audit-criteria.md` with the addendum. Nothing else in the folder was edited.

**Result: 2 BLOCKERS, 7 DISCREPANCIES.** The applied Sonnet blocker fix (level of μ) is right and is applied everywhere the claim appears.

## BLOCKERS

### B1. The conical pendulum is described as one fixed chain, "vertical first, then radial"; a third of the F5a entries do not work that way, and the relation they need is missing

**Where**
- `catalogues.md` §7.2, F5a: "numerical: resolve vertically, then radially (tension, angle, speed, ω, period, radius)", nine entries, 76 marks.
- `roadmap.md` §3: "string at an angle, particle in a horizontal circle | vertical balance, then horizontal to the centre; radius from the triangle".
- `catalogues.md` MD-F6: gives T = mlω² and cos θ = g/(lω²) only. There is no tan θ relation in MD-F6 or the roadmap.

**What is wrong.** Vertical-first works only when the angle or the tension is given. Three F5a entries (31 of the 76 marks) ask for the angle with neither given:

| Entry | Given | Chain in the scheme | Page viewed |
|---|---|---|---|
| L1-14 [7] | l = 1.2, ω = 5 | **Horizontal first**: sin θ cancels, T = 120; then vertical for θ | L1 p10, L1m p17 |
| L1-28 [11] | r = 0.2, ω | Both equations combined: tan θ = 0.358, θ = 20° | L1 p19; L1m p32 (text) |
| L2-8 [13] | r = 0.6, ω | Both equations, divided: tan α = g/(rω²) (α from the horizontal), or square and add | L2 p5, L2m p11 |

The books do the same: from ω and l, C4 4C-1d, C4 MP4-3, O24 24.2A-2 and 24.2A-5; from r or a radius that depends on θ, H7 Eg7.5 (case rows read, pages not opened for these).

**Why it matters.** A bank built from F5a or the §3 table would leave out "find the angle", or give working that cannot start (one vertical equation, two unknowns). The missing distinction, l known (cos θ) against r known (tan θ), is also the error the L2-29(b) report names (L2m p49).

**Suggested correction**
- Split F5a by what is given:
  - *angle or tension given → vertical, then radial*: C-3, C-27, L1-1, L1-18, L1-31, L2-4 (6 entries, 45 marks);
  - *ω with l or r given, angle wanted*: L1-14 (l known: radial first, sin θ cancels), L1-28 and L2-8 (r known: divide the two equations) (3 entries, 31 marks).
- MD-F6: add "dividing the two equations, tan θ = rω²/g = v²/(rg): use this when r is known; use cos θ = g/(lω²) when l is known". Note that L2-8 measures its angle from the horizontal, which inverts the ratio.
- Roadmap §3: split the row into "angle or tension given: vertical, then horizontal" and "ω or v given, angle wanted: write both equations; if l is known sin θ cancels, if r is known divide". Add the tan θ form to Stage 5.

### B2. Elastic string: "usually a quadratic in x" is missing its condition (speed given), and most of the book questions of this kind are linear

**Where.** `roadmap.md` Stage 3: "the radius is l + x, so the circle equation is usually a quadratic in x (MD-F8; C-13, L1-17)". MD-F8 and F4a do not say what decides it.

**What is wrong.** The "so" does not follow. With **speed** v given, λx/l = mv²/(l + x) is quadratic. With **ω, rpm or period** given, λx/l = m(l + x)ω² is **linear** in x. C-13 and L1-17 both give v, so the exam sample shows only the first case. The only Oxford worked example of the type (Example 9.2-2, O p268, page viewed) gives 20 rpm and solves a linear equation: x = 4.7 cm (recomputed). Ex 9.2B-1 (40 rpm, page viewed), Review 12 (4 rad/s) and O24 Review 9 are also linear.

**Why it matters.** The linear form also has a limit that the quadratic form does not. x = mω²l²/(λ − mlω²) needs mlω² < λ, so an ω question with free numbers can have no solution. The quadratic always has one positive root.

**Suggested correction**
- Roadmap Stage 3: "If the speed is given the equation is a quadratic in x (C-13, L1-17); if ω, rpm or the period is given it is linear (O p268)."
- MD-F8: add both forms, and "(J) with ω given, a circle exists only if mlω² < λ".
- F4a: "speed given → quadratic in x". Both entries fit this.

*Grade note:* this is the more debatable of the two. A reader who only copies the two exam entries would not be misled.

## DISCREPANCIES

1. **MD-C5 gives a special value as if it were general.** The row's only result is "L1-21(b): sin θ = 1/3", which holds only for u² = 3ag. Unlike MD-C4, no general form or range is given. Correction: "sin θ = (u² − 2ga)/(3ga), θ above the horizontal, valid for 2ga < u² < 5ga (J); L1-21(b), u² = 3ag, gives 1/3". Derived from MD-F12 and MD-F13; it also reproduces C7 WE7.7a (u² = 4gl, 2/3).

2. **MD-C1 and roadmap Stage 8 leave out the exam entry that uses the strict condition for a string.** They cite only L1-26(a), L2-26(b) and L2-19(a), so the exam looks as if it always allows equality for strings and tracks. The L2-14(b)(iii) scheme (L2m p22) writes "For complete vertical circle T > 0 at Q" and prints d < 2a; T = 0 is accepted only if "fully justified". Add it to both places. Also cite Cambridge's Key points 7.3 and 7.4 (C7 pp9, 11), which print the strict conditions as rules, not only in working.

3. **MD-C2 omits Hodder.** Example 12.3 (H p297) takes zero speed at the top, u² = 4gr, for a bead that "just" reaches the top. That is a different question from completing the circle. Add: "'just reaches the top' uses v = 0 and u² = 4gr (H p297; L2-5(a) is the exam version); 'complete circles' needs v > 0".

4. **§10 does not say that quoted results may score nothing.** The evidence is only in the E11 list. L2-19(c): quoting k = 2.5 from memory failed to score (L2m p48). L2-29(a)(ii): some quoted T = mlω² without showing how it comes from resolving (L2m p49, named as a fault). In contrast, L1-28(c)(iii) gives the first three marks for quoting and correctly using the tan θ relation (L1m p32). MD-F6 and MD-C1 print exactly these quotable results, so add a §10 row: "Derive standard results (T = mlω², 5gr, h = 5r/2) from resolving and energy, especially in a 'show that'; one scheme credits a quoted tan θ relation."

5. **MD-F11 and roadmap Stage 5 head the point "Cones and bowls" but give only the cone.** For a hemispherical bowl the normal passes through the centre of the sphere, so the angle depends on the circle: with φ between the normal and the vertical and r = R sin φ, N cos φ = mg, N sin φ = mv²/r and v² = rg tan φ. Bowls or spheres are in all three books (C4 4C-6, H7 7.2-12, O24 24.2B-4, As-19) and in no exam entry. Add a line, or change the heading to "cones".

6. **MD-F13 lacks the variant with θ below the horizontal.** This is R − mg sin θ = mv²/r, examined in L2-16(b)(iii) and used in C7 7A-9b. The table gives only "θ above the horizontal", so a sign slip is easy. Add it.

7. **Roadmap §3, "vertical circle, speed wanted elsewhere | energy between the two points"** needs "(not when the circle is driven at constant ω: L2-20, H 12.1-5)". Stage 7 and F9c already say so; the lookup table does not.

## Checked and found sound

- **Sonnet blocker fix (level of μ).** C4 p11 (A badge on the box; side bar from Ex 4B Q6), O p267 ("is an A level topic", Full A Level tags) and H p161 (no label) viewed. MD-S1, MD-F9, §7.2 totals, §11, roadmap Stage 3, §3 and §7 and books-notes row 4 all agree. No old wording remains (searched). 26 − 6 = 20 entries and 130 − 42 = 88 marks.
- **Specification.** MD1–MD6 wording and the AS stop at MD3 (both pages viewed).
- **Applied Sonnet error-table fixes.** E1, E2, E4, E5, E7, E8, E11, E13 and E14 moves are present and match the report cells. C#1 to C#55 all appear in §9.1 (script).
- **Vertical-circle conditions.** MD-C1 to MD-C4 re-derived; H p299 and O pp764, 767 viewed; L1-13(a) scheme wording (L1m p15). The H12-2 caution is fair.
- **"No" and "only" claims against the rows.** No banked entry; no gravitation-law entry; no current completion entry; no exam entry follows the particle after it goes slack or leaves; smooth cones in Legacy 2 only; elastic energy in L2-13(e) only; angular acceleration in L2-17 only; the 17 modelling entries; the current vertical-circle total (5 entries, 45 marks); the current AS group (15 entries, 54 marks).
- **Other chain shapes in §7.2** were read against the record rows. F5a is the only one found that misdescribes its members.
- **The L2-14(a) scheme conflict** in §10 is as printed (L2m p21).

## Coverage

- **Read in full:** roadmap, catalogues, coverage, guide, correction register, exam-record-legacy entry rows and most of its error summary, exam-record-current (all but the end of the C-28 rows and the start of the §8 error list), the three Sonnet reports (long lines cut).
- **Read in part:** cases.md groups T5, T6, T7, T8, T12 and T13; books-notes sections on Oxford chapter 9 and on conflicts, with searches elsewhere.
- **Pages viewed as images:** spec p22, AS p18; L1 pp10, 19; L2 p5; L1m p17; L2m pp11, 21; C4 p11; C7 p11; H pp161, 297, 299; O pp267, 268, 269, 764, 767.
- **Pages read as extracted text only:** L1m pp15, 16, 32; L2m pp22, 29, 48, 49; C7 pp9, 10, 23; C4 pp14, 25, 26.
- **Not checked:** all other source pages; cases.md groups T0–T4, T9–T11 and T14–T16; textbook answers; page locators; the show/prove count (61 rows in 47 entries); the MC matching of 17 entries; the figure table in §8; the §6 row counts; the printed-defect list beyond the items above. The exam entries were not re-solved, apart from the elastic, conical and vertical-circle relations stated here.

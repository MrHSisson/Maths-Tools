# ME completing Opus audit: current papers and Legacy 2 (me-o2-papers-a)

Part: C, Cm, L2, L2m; exam-record-current.md, exam-record-legacy2.md; and the roadmap and catalogue statements that rest on them. Nothing was edited except this report.

Result: **2 blockers, 8 discrepancies.** Both blockers are in catalogues.md. Neither exam record has a wrong answer, mark value, scheme code or report note.

## BLOCKERS

### B1. catalogues.md §7.2, M2: "requires r × F" refuses a method the current report credits in full

- **Where:** M2, "The reasoning mark for a 3D moment requires **r** × **F**, not **F** × **r**". Roadmap §2.4 has the same gap: it lists "the scalar product instead (C-2)" only as an error.
- **What is wrong:** the C-2 report describes two different things. Taking the scalar product as the moment is the common wrong approach. Using the scalar product to find the angle between the vectors, and then the magnitude of the moment, is a valid route: "a few did complete this method and gained full marks". The scheme's R1 wording ("from using **r** × **F**") read alone gives M2, but the report on the same question contradicts it. C-2 asks only for a magnitude, so |**r**||**F**| sin θ is enough if kept exact.
- **Effect if built from:** a marking tool or worked solution for the only current 3D moment question would withhold marks from a method the report says earns them all. This is the same kind of fault as the earlier M5 blocker.
- **Source checked:** Cm p2 and p14 (images). The record row C-2 already has the point; it was not carried into the readable layer.
- **Correction, M2:** "If the vector product is used, it must be **r** × **F**: **F** × **r** loses the final reasoning mark. When only the magnitude is asked, finding the angle by the scalar product and then |**r**||**F**| sin θ also gained full marks if kept exact (C-2 report); most who tried it could not reach an exact answer."
- **Correction, roadmap §2.4:** "the scalar product taken as the moment (C-2; using it to find the angle, then |**r**||**F**| sin θ, is valid for a magnitude)".

### B2. catalogues.md §5.1 F-I and §6 D-LOA: the "line of action given" question is missing

- **Where:** F-I first shape, "Resultant (magnitude or components), then line of action, couple or both", which lists L1-10 and L2-27; D-LOA, "Line of action, a point on it or its axis intercept **asked** (11)", which lists the same two.
- **What is wrong:** in both entries the line is **given** and unknowns are asked.
  - L2-27 (7 marks): the system is equivalent to a single force along x = −1; find a and b. It never asks for a resultant, a line of action or a couple, so neither part of the shape is true of it.
  - L1-10(b) (8 marks): the force is parallel to the y-axis, giving p, and then acts along x = 3, giving q. Only (c) asks for a couple.
- **Effect if built from:** a question bank shaped from F-I would have no "line given, find the unknown force component and position" form. That form is a separate demand: the direction of the line gives one equation (a zero component) and its position gives the other. The L2-27 report says most candidates missed the first. I grade it a blocker because a whole question form is misdescribed. The record rows themselves are right ("Inverse: line of action given, two unknowns").
- **Source checked:** L2 p15, L2m pp 33–34 and p45; L1 p6 (images).
- **Correction, F-I:** move L1-10 and L2-27 to a new row, "Line of action given (parallel to an axis): zero component gives one unknown, moments give the other; L1-10 then asks the couple at O".
- **Correction, D-LOA:** "Line of action, a point on it or its intercept **asked** (9) or **given** (2: L1-10, L2-27)". The total of 11 in the roadmap §1 table can stay as "involve a line of action".

## DISCREPANCIES

### D1. catalogues.md §7.2, M5: the density condition is not limited to the current paper

- **What is wrong:** M5 asks for "density (and π for a solid) in an integration proof" of any printed answer. L2-14(a), "Use integration to show" 15/4, has a scheme with neither ρ nor π and awards all 5 marks. L2-18(b), L2-26(b)(i) and L2-29(b) are also printed-answer integrations with no density. M1 is correctly limited to the current pack.
- **Source checked:** L2m pp 18–19, 24, 32, 36.
- **Correction:** "with density (and π for a solid) **on the current paper** (M1; the Legacy 2 schemes do not require it: L2-14(a), 18(b), 26(b)(i), 29(b))".

### D2. catalogues.md §7.2: strict inequalities are missing from the marking expectations

- **What is wrong:** two schemes or reports mark this. L2-11(c): "Use of ≤ M3 A1", so 4 of 5 marks. C-14(c)(ii): μ ≥ 2 is "incorrectly concluded". It appears only as error R36 and a note under S31.
- **Source checked:** L2m p16; Cm pp 11, 15.
- **Correction:** add to M6: "'Before' needs a strict inequality: ≤ lost one mark in L2-11(c); μ ≥ 2 is called incorrect in C-14(c)(ii)".

### D3. catalogues.md §5.1, F-F first shape: "show it slides first"

- **What is wrong:** L2-8(c) does not say which happens. It says "Determine whether the cone will topple or slide first", on a different plane with μ = 0.6 (6 marks).
- **Source checked:** L2 p5.
- **Correction:** "then show, or decide (L2-8(c)), which happens first".

### D4. exam-record-legacy2.md, "Printed defects": one missing

- **What is wrong:** the L2-12(a)(i) scheme prints F = {(8i + j − 2k) + (−4i + 2j + 14k)} = −4i − 3j − 12k, with no minus sign before the braces. As printed, the first line equals +4i + 3j + 12k. The L2-22 and L2-28 schemes do print the minus. The row mentions "(printed braces)" but does not call it a defect.
- **Source checked:** L2m p16, 200 dpi crop; compared with pp 27 and 34.
- **Correction:** add "L2-12(a)(i) scheme (p16) | F = {… + …} | F = −{… + …}; the answer is right".

### D5. roadmap.md §2.7: "or the reverse" has no supporting reference

- **What is wrong:** "lamina integrals for a solid or the reverse (R8, R17, E31, E18)". All four are lamina methods used for a solid. The reverse is E62 (L2-26(b)(ii), a volume-of-revolution formula used for a lamina).
- **Source checked:** Cm p14; L2m pp 43, 45.
- **Correction:** add E62.

### D6. catalogues.md §7.1: E36 is under T13

- **What is wrong:** E36 (L2-15) is assuming the printed value of R and substituting it, instead of showing it. That is a "show that" fault, not a resultant or couple fault. The scheme caps it at M1 A1.
- **Source checked:** L2m pp 20, 43.
- **Correction:** move E36 to T6. This also gives §7.2 a usable expectation: a printed answer may not be assumed in order to prove it, though it may be carried into later parts (L2-4 report).

### D7. roadmap.md §1, "Ladders and supports" row: C-9 is not mentioned

- **What is wrong:** the current column lists C-13 and C-15. C-9(b)(i)–(ii) is also a uniform rod leaning on a smooth wall with a load on it, which is the standard ladder calculation (4 marks). A reader would count one leaning-rod question in the current pack, not two.
- **Source checked:** C p5; Cm p6.
- **Correction:** add "C-9(b) (loaded rod leaning on a smooth wall, foot on a block)". D-LAD can stay at 8 if its label says "described as a ladder".

### D8. Small wording points

- exam-record-legacy2.md, "Links within this pack": L2-32 is called a "two-rectangle" lamina. It is three identical rectangles (L2 p18); the scheme groups two of them.
- catalogues.md F-J first shape, "then magnitude, angle or reasoning": L2-24 stops at the moment vector (L2 p14).
- catalogues.md S10 examples: L2-1(c) is the plain case (force at O plus a couple). L2-30, the one Legacy 2 example given, is an inverse problem.

## Earlier fixes, checked where they touch this part

All are present and right:

- the quote-or-integrate rule against C-3(a), C-4(a)(i), C-14(b), L2-14(a), L2-18 and L2-26;
- M5's calculator point against C-7(a) (Cm p15), apart from D1 above;
- the "suspended in equilibrium" cue against C-3(b), C-7(b), C-11(b);
- the applied-force condition on R against L2-11, L2-20, L2-31;
- the C-13 "uniform" wording, the C-9 stray "=", D13 and D19, and the moved theme ids.

## Checked, nothing to report

- **Answers:** all 48 entries (109 part rows, 390 marks) were solved from the question pages before the schemes or the records' answer columns were opened. All agree with the records. The longer ones were recomputed by script, including L2-19 both ways (√193 and 26/3 as printed; 13 and 53/6 with −3i + 4j).
- **Rows:** given and asked, part marks, scheme codes, AO numbers, follow-through notes, page locators and report notes, for every row.
- **Counts:** both records' totals, the clause table, the Legacy 2 block and group tables, and the C and L2 columns of the family table. All 36 R ids and all 77 E ids are accounted for in the themes (E49 is deliberately left out).
- **Errors:** no error named on Cm pp 14–15 or L2m pp 42–46 is missing from R1–R36 or E1–E77.
- **Defects:** every listed defect in both records is on its page.
- **Figures:** both figure tables match the pages.
- **Lists:** the C and L2 members of every demand list, with a search for omissions, and of every family shape. Only the points above were found.

## Coverage

- **Viewed as full-page images (92 dpi, two pages to an image):** C pp 1–9, Cm pp 1–15, L2 pp 1–18, L2m pp 1–46. That is all 88 pages. Crops at 200–220 dpi: C p1, Cm p9, L2 p9, L2m p16.
- **Read in full:** exam-record-current.md, exam-record-legacy2.md, roadmap.md, catalogues.md, correction-register.md, coverage.md, guide.md, both focused Opus reports, sonnet-current.md and sonnet-legacy2.md.
- **Not done:** the L1 and L1m pages (other than L1 p6), so L1 members of families and lists were not verified, except L1-10 (L1 p6 viewed for B2); the specification and AS pages; the textbooks, cases.md rows and book citations; repeats between packs.
- **Disclosure:** the roadmap and the two earlier Opus reports, which quote a few results (C-9(b)(iii), L2-11(c), L2-31(c)), were read before solving. Those three were still worked in full.

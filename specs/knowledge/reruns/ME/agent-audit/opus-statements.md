# ME focused Opus audit: statements (me-o-statements)

A **focused** audit of roadmap.md and catalogues.md, after the full Sonnet audit. It is not a full audit.

Result: **1 blocker, 2 discrepancies.** The blocker is the applied Sonnet blocker fix, which went further than its evidence.

## BLOCKERS

### B1. "Found" in the derive-by-integration rule is too wide

- **Where:** four places.
  - roadmap.md §2.7, "When a centre of mass is to be found, shown or proved, integrate".
  - roadmap.md §3, row "The position of a standard shape is to be **found, shown or proved** → derive it by integration".
  - catalogues.md §3.2, the lead line "When the position is to be found, shown or proved, derive it by integration (M10)".
  - cases.md, section ST note: "quote its centre of mass where the question only uses it". It does not say "found", but the rows under it ask for the position itself, by formula.
- **What is wrong:** the Sonnet finding rested on C-3(a), a "show that" part, and suggested a rule for "show that" or "prove" only. The fix added "found". The sources contradict that:
  - L1-44(b)(i) (L1 p31, viewed): "State the distance of the centre of mass of the triangle from C", 1 mark, answered by quoting two thirds of the median.
  - L1-44(b)(ii) (same page): a 1-mark "show that" for the semicircle's distance, using the 4r/(3π) already proved in (a).
  - Oxford p788 (viewed) boxes the triangle, arc and sector results as key points and says the arc and sector formulae are in the formula booklet.
  - The Q-ST exercise rows ask for a standard shape's position and use the formula or the mean of the vertices: C8 WE8.4 to 8.9, 8B-1 to 8B-8; O E25.3-1, 25.3A-1 to 25.3A-5.
  - The roadmap §2.7 wording does not even say "standard shape", so read literally it also covers composites (F-A, F-C, L2-4(a), L2-16(a)), which are found or shown without integration.
- **Already right:** catalogues §7.2 M10 says "shown or proved" only, so the folder contradicts itself.
- **Effect:** a tool or card would refuse the formula on a whole textbook question type, or demand integration for "find the centre of mass of this triangle or sector".
- **Correction:**
  - roadmap §2.7: "Quote a standard result when the position is needed, stated or found and no derivation is asked. When a part asks you to **show or prove the standard result itself**, or says 'use integration', integrate: integration need not be named (C-3(a)). For a region or solid given by a curve that is not a standard shape, integrate."
  - roadmap §3: split the rows as "A standard shape's position is to be **used, stated or found** → quote the standard result (S16–S20)" and "The standard result itself is to be **shown or proved**, or integration is named → derive it by integration".
  - catalogues §3.2 lead line: the same wording. cases.md ST note: "quote its centre of mass unless the question asks for the result to be shown or proved". M10 can stay, with "the result itself" added so that L1-44(b)(ii) is not caught.
  - correction-register.md, "The blocker" paragraph: drop "found".

## DISCREPANCIES

### D1. catalogues.md §3.2, S22, "none found"

- **What is wrong:** S22 (region symmetric about the x-axis, strip length 2y, ȳ = 0) says no exam example was found. L1-44(a) is one: a semicircular lamina with its axis of symmetry along Ox and centre of mass (x̄, 0), with the integral of 2x√(r² − x²). The scheme gives a mark for explaining the 2.
- **Source:** L1 p30 and L1m p106, viewed; scheme mark from the record row.
- **Correction:** exam column "L1-44(a) (the 2 must be explained); L1-26 and C-3(a) use the same idea about the y-axis".

### D2. roadmap.md §2.9, "The applied force usually changes R"

- **What is wrong:** the condition is missing. A horizontal force on level ground leaves R = W: L1-5, L1-58, C8 WE8.32, 8E-15, 8E-16, H 10.3-4. It changes R when it has a component perpendicular to the surface: L1-21, L1-39, L2-11, L2-31, and L2-20 on a slope.
- **Source:** record and case rows; mechanics rechecked.
- **Correction:** "The applied force changes R when it has a component perpendicular to the surface (an angled force, or a horizontal force on a slope); a horizontal force on level ground does not."

## Checked, nothing to report

- **Scope and level:** A level only, and the named and not-named lists, against the clause wording recorded in the folder. The current and legacy lists for 3D moments, couples, lines of action and wires, against every part row. No case row outside Hodder rotates about the y-axis.
- **Membership:** chain shapes and members of F-A to F-J, and D-SUS, D-ANGV, D-ANGH, D-TOPG, D-TOPF, D-CMP, D-INTL, D-INTS, D-LAD, D-LOA and D-ASM, against the given-and-asked text of all 290 part rows.
- **Conditions:** S1 to S32 read for missing conditions, including sufficient friction, uniform, half-angle in radians, the hinge, the perpendicular reaction at a wall top, θ < 45° in L1-21(c), strict and non-strict inequalities, and the S6 condition.
- **Marking claims:** C-2 and C-3(a) on the scheme page; R1 to R15, and most of R16 and R17, on the report page. For C-3(a) every mark depends on the circle equation or the integral, so "earns nothing" is a fair reading.
- **Other applied Sonnet fixes:** those in roadmap.md and catalogues.md (Q-TF, S15, D-LOA 11, D-FD 14, T-theme moves, F-D, F-H and F-J shapes, the suspension paragraph, the "typical long chain") and the two Oxford case rows are present and agree with the rows.

## Coverage

- **Read in full:** roadmap.md; catalogues.md.
- **Read in part:** exam-record-current.md (all entry rows, the error list and defects; the end of the figure table was not read). For the legacy records, the given-and-asked column and the start of the answer for all 260 part rows, shortened; the condition, scheme and report columns only for a few rows. cases.md and books-notes.md by search only.
- **Pages viewed (6):** Cm pp 2 and 14; L1 pp 30 and 31; L1m p106; Oxford print p788.
- **Not checked:** the specification and AS pages as images; other scheme and report pages; Cambridge and Hodder pages; Oxford pages other than p788; textbook answers; row counts of the Q families; the T-theme entries against report pages; the printed-defect list and the reprint table; the D-EXP list; Oxford print pp 800–801 (not supplied).

# ME audit: Legacy 2 (L2, L2m and the statements that rest on L2 entries)

**Blockers: 0. Discrepancies: 3.** Verdict for this part: accept.

## Blockers

None.

## Discrepancies

### 1. catalogues.md §7.1, "Legacy 2" column: some report errors sit under the wrong theme
Checked against the report pages (L2m pp42–46). The grouping is (J), and all 77 ids appear exactly once, but:
- **E25** is under T12 (vector moments). It is the sign errors in L2-12(a)(i), which finds the force F; no moment is involved (p43). Move to T11.
- **E27** (under T1) and **E42** (under T5) are both "very little progress" (L2-13 p43, L2-18 p44), not a mass-model error or a calculation slip. Move to T15.
- **E77** (under T1) is "did not seem to have a strategy" (L2-32, p46). Move to T15.
- **E49** (under T15, "not attempted or no strategy") is neither: the report says L2-20(b) was generally done well and full equations were rarely written (p44). Remove it from the themes, or note it as not an error.
- **E20** (under T3, angle and trigonometry) is a missed radius √2 (p43). Move to T2.
- **E76** (under T14) is a rounding rejection (p46). T3 is the theme that names "rounding instruction".

### 2. roadmap.md §2.4: "sign slips in the determinant (E41, E55)"
Neither report mentions a determinant. p44 (L2-17(b)): sign errors "in the resulting moment calculation". p45 (L2-24): many sign and numerical errors in a comment that opens with finding the midpoint or PR, and says PR × F was rarely attempted.
Suggested text: "sign and numerical slips (E41, E55, E56)".

### 3. exam-record-legacy2.md, "Printed defects": two printed slips not listed
- L2-8(b) scheme (L2m p11) prints "θ > tan⁻¹a" over 3a/2, with tan⁻¹ applied to the numerator only. This is the same slip as D13, which names only L2-4(b). Add L2-8(b) to D13.
- L2-17 question (L2 p10) says the three 3D forces "act in the x, y, z plane". They are not in one plane (their points and components are three-dimensional). Add a row: should read "in x, y, z space".

## Checked with nothing to report

- **All 32 entries, 79 part rows:** givens, asks, part marks (compared by script with the marks on the question pages), answers (recomputed), scheme points and codes, scheme page numbers, report notes and report pages.
- **Counts:** 32 entries, 79 rows, 305 marks; the block table (20/19/17/23 rows; 72/81/66/86 marks); the main-demand group table; the one-row entry list; 77 error rows.
- **Errors table:** E1–E77 against pp42–46. I found no error named in a report that is missing from the table.
- **Printed defects D1–D18:** each confirmed on its page. D7 recomputed both ways (as printed: √193 and intercept 26/3; with −3i + 4j: 13 and 53/6).
- **Figures table:** each figure compared with the page. Arrow directions in L2-15 checked on a 500 dpi crop.
- **roadmap.md and catalogues.md, L2-dependent statements:** legacy 3D and line-of-action entry lists; the demand lists (D-SUS, D-ANGV, D-ANGH, D-TOPG, D-TOPF, D-CMP, D-INTL, D-INTS, D-EXP, D-ASM, D-FD, D-LAD, D-LOA) for their L2 members and for L2 omissions; L2 membership, counts and marks of families F-A to F-J and their chain shapes; L2 examples in S2–S32; "where students go wrong" lines citing E ids; M7 and the "no AO codes" note; the L2 lines in §8.

## Coverage

- **Read as page images:** L2.pdf pp1–18 (all); L2m.pdf pp1–46 (all; p1 is a footer only). Rendered at 95 dpi, plus crops of the L2-15 figure.
- **Read as text:** exam-record-legacy2.md, roadmap.md, catalogues.md, coverage.md, guide.md; books-notes.md and cases.md searched for "L2" references (none found by that search).
- **Not checked:** C, Cm, L1, L1m, the specification and the textbooks. So the current-pack and Legacy 1 parts of any combined total or list were not verified against their sources (only added up from the folder's own tables). Whether L2 entries are repeated in L1, C or the books was not checked. The record's statement that entries were solved before the schemes were opened cannot be checked.

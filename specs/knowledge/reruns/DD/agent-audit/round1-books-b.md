# DD audit, round 1: Oxford books (round1-books-b)

Part: `O14.pdf` and `O30.pdf` against cases-oxford.md, books-notes-oxford.md and every Oxford statement in roadmap.md, catalogues.md, coverage.md and guide.md.

## Verdict for this part: accept, with discrepancies

No blocker. No wrong answer, value or printed-defect claim was found in cases-oxford.md or books-notes-oxford.md. The faults are in summary lists, locators and "only" claims. D1 to D4 come closest to mattering, because each leaves something out of a list or a lookup.

## Blockers

None.

## Discrepancies

**D1. Preliminary-pivot lists omit Ex30.1B Q11.**
Where: catalogues §2.2 (row on ≥ constraints with an infeasible origin) and books-notes-oxford "Outside or at the edge", first bullet. Both list Q9, Q10, Q12 (with WE4).
Working: Q11a reduces to a problem containing 2x + y ≥ 10, and Q11b has 2x + y − z ≥ 10. In both the origin is infeasible, so both need the preliminary pivot (p920).
Fix: add Q11a and Q11b to both lists. Say in the two case rows that a preliminary pivot is needed.

**D2. The unbounded list omits Ex30.1B Q12c.**
Where: catalogues §2.2, row "Unbounded Simplex problem" (L-19, C4, H3 only).
Source: p920 Q12c is an unbounded tableau exercise, as cases-oxford itself records. Recomputed: after y enters the 3x + y row, the t column has objective entry −2 and no positive entry.
Fix: add it. roadmap §2.11 could name Q12b (infeasible) and Q12c (unbounded) too; at present it has no infeasible case at all.

**D3. O30 does return to the graph.**
Where: books-notes-oxford, "Where the two Oxford files differ" (graph used only for the introductory example); cases-oxford intro row ("the only place where tableaux are tied to graph vertices and to infeasible basic solutions"); rows Ex30.1B Q12b and Q12c (Asked).
Source: p920 Q12b and Q12c ask for the breakdown to be explained by a sketch graph or otherwise.
Fix: add the sketch graph to both rows and drop both "only" claims.

**D4. A printed overstatement on p908 is missing from the defect list.**
The page says that, from coefficients −6 and −8, raising y clearly has a greater effect on P than raising x.
Working: this holds per unit only. In that example, entering y gives P = 2000 (y = 250), while entering x gives P = 2250 (x = 375).
Fix: add it beside O30-D2. "Most negative" does not mean the biggest gain in one iteration.

**D5. Wrong attribution in roadmap §2.7.**
"s = 0 means the constraint is used up; s > 0 means spare" cites O30 p914.
Source: p914 only asks for the meaning of the slacks, and p915 interprets t alone. books-notes-oxford says zero slacks are not discussed.
Fix: cite O30 p915 for s > 0 only, or drop O30 from that sentence. (p907 does tie the boundary line to s = 0, if a graphical citation is wanted.)

**D6. Wrong locator for the objective row.**
Where: roadmap §2.8 and catalogues §4 (row "Objective row from P − (objective) = 0") give O30 p909.
Source: the P − 6x − 8y = 0 form is set up on p907 and used on p908.
Fix: pp907-908.

**D7. "Reading a given tableau (T8) is practised in C4 only" (catalogues §5) is too strong.**
Source: O30 Ex30.1A Q2 and Q4 and Ex30.1B Q5 start from a printed tableau and ask for the problem, values or meaning (pp913, 918-919). The same sentence and books-notes-oxford both acknowledge this.
Fix: "is a main style only in C4; Oxford has it inside three solving questions". The per-row style tags are not recorded in the folder, so the O30 column (T8 = 0) cannot be checked row by row.

**D8. catalogues §2.2, "Integer solutions: all four books' graphical work".**
O30's only graphical work (pp906-907) has no integer question. Its integer work follows Simplex (Ex30.1B Q5, Q8).
Fix: "C4, H3, O14 graphical work; O30 Ex30.1B Q5, Q8 after Simplex".

**D9. roadmap §2.10, "Each tableau corresponds to a vertex of the region".**
Counterexample: the first tableau of O30 WE4 (p917) has t = −2 at the origin, which is not in the region. The same holds before any preliminary pivot.
Fix: "each tableau with no negative value in a constraint row".

**D10. O14-N1 leaves out a hint the page gives (p464).**
The task ends by telling the solver to interpret the three answer cells appropriately. No integer condition is set, so the arithmetic in N1 stands: LP (2.02, 6.65, 3.33), £25.19m; integer (2, 7, 3), £25m.
Fix: mention the hint, so N1 does not read as if the page overlooked whole numbers completely.

**D11. Minor.** books-notes-oxford says "simplex method" is exercise wording. It is also in the body text on pp906 and 917.

## Claimed printed errors: all rechecked

| Code | Result |
|---|---|
| O14-D1, D2 (p433) | Confirmed |
| O14-D3 (p436), D4 (p464) | Confirmed |
| O14-N1 (p464) | Numbers confirmed; see D10 |
| O14-N2 (p462, p906) | Confirmed |
| O30-D1 (p909) | Confirmed: that row is now y; 500 is right |
| O30-D2 (p908) | Confirmed; the WE1 z counterexample holds |
| O30-D3 (p907) | Confirmed; zero basic variables occur in Ex30.1B Q1a, Q1c |
| O30-D4 (pp907, 910) | Confirmed |

## Checked

- All 36 pages of O14 (pp431-466) and all 16 of O30 (pp905-920) viewed as images.
- Every row of cases-oxford.md (O14 and O30): givens against the page, and answers recomputed by hand or by exact-fraction script (vertex enumeration, integer search, Simplex with every tied most-negative column and tied ratio). All "Found" values agree.
- Every printed tableau of the O30 introductory example and WE1-WE4: agrees.
- The O14 game theory page list in books-notes-oxford: correct. The game content itself was not reviewed (DF).
- Row counts (O14 26, O30 33) and page counts (36, 16) in coverage.md.
- Oxford statements and locators in roadmap.md, catalogues.md, coverage.md and guide.md, apart from the items below.

## Not checked

- C4, H3, exam packs and specification pages, and any statement resting on them (including the non-Oxford half of a shared citation).
- The assignment of individual rows to styles T1-T12 (not stored in the files); only that the Oxford column totals match the row counts.
- coverage.md's account of which pages the synthesis agent re-opened.
- correction-register.md, other audit reports and Git history: not opened.
- Nothing edited apart from this report; nothing committed.

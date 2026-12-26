# DF audit, round 1: current pack and specification (round1-current)

Fresh-context audit of `C.pdf`, `Cm.pdf`, `spec.pdf`, `AS.pdf` against `exam-record-current.md` and what `roadmap.md`, `catalogues.md`, `coverage.md` and `guide.md` say about them.

**Verdict: return for correction.** 1 blocker, 8 discrepancies.

## Blockers

**B1. roadmap.md 2.10 (line 130): the rule for reading a final tableau is wrong for the current questions it cites.**
- The bullet says to read p1, p2, p3 and v from the basic columns and that a non-basic variable is zero, citing C-5(c), C-12(c) and L-23(c).
- C-5(c) (Q p5) shows only the p1 and p2 columns and their values. p3 is not shown; it is 1 − 1/12 − 1/2 = 5/12 (S p7). Applying the bullet gives p3 = 0.
- The report on C-5(c) (R p23) names zero as a common incorrect answer.
- C-12(c)(ii) (Q p11, S p13) shows no v either. The value comes from putting the three probabilities into one column of the matrix.
- That report error is in the record (C-5(c)) but is missing from roadmap section 5 and catalogues 8.1.
- Correction: say that an exam may show only part of the final tableau; a probability not shown is found from the sum being 1 (C-5(c)), and a value not shown is found by substituting into a constraint that holds with equality (C-12(c)). Keep "non-basic is zero" only for a full tableau. Add the C-5(c) error to both error tables. (L-23(c) is outside my part.)

## Discrepancies

**D1. roadmap.md 2.6 (line 97 paragraph) and catalogues.md section 7 (line 285): the C-15(b) scheme is said to accept the upper-boundary route.**
The scheme (S p17) is worded entirely in the column player's gains and offers no alternative. The record marks the row-pay-off route as "(J)". The mathematics is right (value 1/2 either way), but acceptance is our judgement. The roadmap states it as fact and the catalogue says "accepted alternative". Fix before chains are written: say the route gives the same answer (J) and the scheme does not mention it.

**D2. roadmap.md 2.4 (line 73): "C-13 and C-17 offer this route" (reduction to one entry).**
The schemes that offer a 1 × 1 reduction are C-6(a) (S p7) and C-17(a) (S p18). C-13(a) (S p14) offers only 2 × 2. (The C-13 game does reduce to one entry.)

**D3. roadmap.md 3 (line 144): C-12 is given as a question whose matrix is "already known to have no dominated strategy".**
The C-12 question (Q p10) says only that there is no stable solution. The "no dominated strategies" line is in the scheme (S p12). Only C-4 states it in the question.

**D4. catalogues.md 8.1 (line 298) and roadmap.md 5 (line 172): C-3 listed under "numbers given without naming them or saying equal or unequal".**
The C-3 report (R p22) says many stopped after identifying the two quantities and did not argue why only one x works. It does not report unnamed numbers or a missing equal / unequal statement.

**D5. roadmap.md 5 (line 178): "Column player's inequalities or matrix written as a transpose".**
In both C-2(b) and C-10(b) the player whose programme or matrix it is, is the row player of that matrix. The error is building inequalities from rows instead of columns, or writing the matrix transposed. "Column player's" points to a different task (C-15(a)).

**D6. Report errors missing from catalogues 8.1 (and roadmap 5).**
- C-2(a)(ii) (R p22): some did not remove the dominated strategy, which often led to mistakes.
- C-15(b) (R p24): some gave no graph or sketch to justify which two gains they equated, and risked losing method credit.
- C-10(a) (R p24): some explained the conditions using dominance.

All three are in the record.

**D7. catalogues.md sections 6.2 and 7: givens and representations not stated.**
- Row C-5 (line 213) omits that the linear programme is printed; "complete the initial tableau" reads as if the student formulates it.
- Section 7 does not list the partial final tableau (probability columns and value only, C-5(c), C-12(c)) or the part-blank pay-off matrix to complete with one entry given (C-10(b)).

**D8. exam-record-current.md "Across the entries" (line 483): the play-safe tie list is incomplete.**
It lists C-11, C-18 and C-14 (noted as not asked). There are also unasked ties in C-2(a) (column player, X and Z), C-7 (both players: J2 and J4; H2 and H3), C-8 (row player, K1 and K3) and C-15 (column player, B1 and B2). This matters if a later question asks for play-safe strategies on one of these matrices. The roadmap's "exam examples" wording is fine.

## What passed

- All 19 entries are present with the right marks, page locators, report pages and mark-by-mark scheme content. Totals: 129 marks; 15 entries (95 marks) AS and 4 (34 marks) A level by the folder's judgement; reports for 13 entries, none for C-11 to C-14, C-18, C-19.
- All games, values, mixed strategies, the unknown-entry case analysis, the sin² θ game, both initial tableaux and all three tied pivots for C-5 and C-12 recompute to the record's figures. So do the unasked values quoted (C-2(b), C-10, C-14).
- Specification: DF1-DF5 AS, DF6 A level only, matches spec printed pp.30-31 and AS p23.
- Listed current printed defects are real: C-1(b) typical solution (three slips), C-10 question, C-12(a) typical solution, C-12 part labels. C-3(a) and C-13 are labelled (J). I found no further defect that matters.
- catalogues 2.1 current lists, 6.1 current family counts and marks, and 6.2 current part marks recount correctly. 6.3 current counts are consistent with the data; the sixth entry under "explain or interpret" is a hand tag I could not identify.

## What was checked and not

Checked: every page as an image of `C.pdf` (1-16), `Cm.pdf` (1-24), `spec.pdf` (both), `AS.pdf` (1); two scheme pages at higher zoom (p3, p12). Every entry solved from the question pages before the scheme pages were opened, then checked by an exact-fraction script. `exam-record-current.md`, `roadmap.md`, `catalogues.md`, `coverage.md`, `guide.md` read in full.

Not checked: legacy entries and counts, textbook pages, textbook row counts and styles, textbook citations, `cases.md`, `books-notes.md` (only searched for tableau wording), `exam-record-legacy.md`. One breach of the audit instructions: `correction-register.md` was printed by the same command that read the coverage and guide files. It holds one synthesis item about a textbook page and played no part in any finding. Not opened: other `agent-audit/` files, Git history, `decision/DF-game-theory/`. Nothing committed; this report is the only file written in the repository.

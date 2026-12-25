# DD round 1 audit: current pack and specification (auditor round1-current)

Scope: `spec.pdf`, `AS.pdf`, `C.pdf`, `Cm.pdf` against `exam-record-current.md`, and every statement about current entries or the specification in `roadmap.md`, `catalogues.md`, `coverage.md`, `guide.md`. All 18 entries were solved from the question pages before the record was opened.

Result: **2 blockers**, both in roadmap or catalogues. No blocker in `exam-record-current.md`: its marks, part splits, scheme lines, report remarks, tableaux, tied pivots and answers check out, apart from one note (D11). Verdict for this part: **return for correction**.

## Blockers

### B1. roadmap.md §2.4: a general answer rule that is false
- **Claim:** both graphical methods "must end with the values of the variables and of the objective".
- **Counterexamples:**
  - C-16(a)(ii) asks for the maximum value only; the scheme (Cm p17) gives no mark for x and y.
  - C-13(a) and C-17 ask only for the numbers to make. C-17's scheme (Cm p19) puts the profit in brackets; C-13's (Cm p14) does not require it.
  - C-3(b)(i) asks only for the numbers (profit is a later part).
  - C-7 asks only for the vertex.
- **Effect:** a built question or answer would require something the exam does not. It is also a general marking rule.
- **Correction:** say that the answer is whatever the question asks for (variables, objective value, both, or the vertex), and point to the chains.

### B2. roadmap.md and catalogues.md: the modelling "limitation or assumption" question type is missing
- **In the current pack:** C-3(b)(iii) (why the profit may not be accurate, 1), C-9(b)(ii) (a limitation, 1; the scheme requires reference to area), C-12(b) (an assumption, 1), C-13(b) (why the numbers may not be achievable, 1). Cm pp3, 7, 13, 15.
- **What the two files say:** nothing. A search for "limitation", "assumption" and "accurate" finds only unrelated hits on integers. It is absent from the ideas (§2), how it is examined (§4), errors (roadmap §5, catalogues §8), families and features (catalogues §6) and vocabulary. F4's "follow-up" does not name it.
- **Related model-evaluation parts** are covered only by the feature "Changed or added condition" and are not described: C-9(c)(i) (name the changed constraint and say what changed in the situation), C-13(c) (drop two minimums and argue from neither being active; no redraw), C-18(b)(iii) (suggest a change to the model).
- **Effect:** a builder working from these files would never ask these parts, although four of the current entries do and reports name them as poorly done (C-3, C-9).
- **Correction:** add the question type to roadmap §2 and §4, a feature row and an error row in the catalogues, with these seven parts.

## Discrepancies

- **D1. catalogues §2.1, DD4 count.** Current entries are 6, not 5: C-18 is missing (its (b)(i)-(ii) read and justify a final tableau, and the record's own index tags it DD4). "All" becomes 44 if the legacy 38 is right.
- **D2. Current report errors missing** from catalogues §8 (and mostly from roadmap §5); all are in the record:
  - C-14: non-negativity conditions left out (Cm p23). No row for this anywhere.
  - C-8(b)(ii): arithmetic slips, the most common error (the "Arithmetic" rows list only legacy entries).
  - C-8(c)(ii): stopping at x, y or P without giving Q.
  - C-5(c): the missing probability given as 0.
  - C-7: the most common wrong vertex was C (C-7 is not in "Wrong vertex").
  - C-9(a): 16x read as cloves per square metre; C-9(b)(ii) no suitable limitation; C-9(c)(i) change not explained in context.
  - C-3(b)(iii): no plausible reason.
  - C-15(a): second condition not combined with the quadratic one; C-15(b): s given as 20 (value read from the wrong place).
  - Roadmap §5 "Drawing" also omits "wrong region chosen", the main drawing error in the current reports (C-1, C-16).
- **D3. catalogues §6 features understate current entries.**
  - "Tableau printed in the question" omits C-8 (full tableau in (c)); C-5(c) and C-11(c) print part of one.
  - "Objective line named or used" omits C-3 (scheme and report use one) and C-17 (scheme uses one); the C-12 and C-13 schemes also accept one.
  - "'Show that' or justify a constraint" omits C-9(a), C-12(a)(i), C-16(b)(i)-(iii).
  - The bracketed counts need recounting after this.
- **D4. roadmap §2.2 wording table** omits "at least as many x as y" (x ≥ y), used by C-9 and C-17.
- **D5. catalogues §3 vocabulary.** The slack letter r is not listed, although C-2, C-5, C-8 and C-15 use it. "Active" (C-13(c) scheme) is not listed; only "redundant" is.
- **D6. catalogues §7 representations** omit current forms: blank tableau grids with slack headings left for the candidate (C-5, C-11) or given (C-8); a part of a final tableau with only some columns (C-5(c), C-11(c)); a shaded region with no vertex labels (C-9(c)); a triangle with vertices stated in words (C-10); a grid with no axes (C-13, C-17) as against scaled blank axes (C-1); tick-box and circle answers (C-2, C-7).
- **D7. S4 and C-15.** catalogues §6 gives "iterate with k → sign conditions → substitute → finish", and roadmap §2.11 cites C-15 under "carry k through the iteration". C-15 has no iteration: it takes sign conditions from a tableau stated to be optimal (one quadratic in k, one linear) and then reads a non-basic slack. List it as a separate current form.
- **D8. roadmap §2.2** gives "11 exam entries" for three variables reduced to two; catalogues §6 features says 13 (11 is family F5 only).
- **D9. roadmap §2.10** tells the reader to "say that the maximum has been reached". C-8(c)(i) earns its mark for the non-negative objective row alone (Cm p7). Present this as legacy practice or drop it.
- **D10. roadmap §2.6** "working backwards" cites legacy entries only; C-12(a)(i) and C-9(c)(i) are current examples.
- **D11. exam-record-current.md, C-1(a) note.** "y ≥ 30/11 or more" should be y ≥ 30/7 (the least y in the region, at (60/7, 30/7)).
- **D12. roadmap §4 "Answers without working"** names C-1 as the only current case; C-3(b)(i), C-8(c)(ii) and C-9(c)(ii) schemes also allow a method mark to be implied.

## Checked and found right
- DD1-DD4 wording, AS/A level split (AS has DD1 and DD2 only), version and printed pages.
- Record: 18 entries, 128 marks, AS 12/84 and A level 6/44, locators, report coverage (12 with, 6 without).
- Printed defects: C-11 scheme's "≥ 1" and the question's "(a)(i)" label are real. No other current defect that changes the maths was found.
- By script: all tied-pivot tableaux for C-5 and C-11 (every route reaches the stated optimum in four iterations, no second optimum), both pivot columns for C-8, all pivot orders for C-18 and the y ≥ 10 variant, integer optima for C-6 and C-14, the 11 graphs for C-16(c)(ii).
- roadmap and catalogues current columns of the family table (18 entries, each once).

## Coverage
- **Viewed as images:** `C.pdf` pp1-22, `Cm.pdf` pp1-24, `spec.pdf` p1, `AS.pdf` p1; high-zoom re-renders of the C-7 graph, the C-16 scheme graph and part of the C-18 scheme table.
- **Read:** `exam-record-current.md`, `roadmap.md`, `catalogues.md`, `coverage.md`, `guide.md` in full.
- **Not checked:** legacy packs, textbooks, legacy records, cases and books notes; any count or claim resting on them (including "117 / 1444" beyond its current 18 / 128, and "only exam minimisation is C-8" for legacy entries). The spec pages supplied do not show DF6 or the DA clauses, so "DF6 is A level" and the AS standing of C-16(b)-(c) were not verified.

# MB audit, legacy part (L1, L1m, L2, L2m)

Auditor: mb-s-legacy. Fresh context. Nothing in the folder was edited. `correction-register.md`, other audit files and Git history were not opened.

Verdict for this part: **return for correction** (1 blocker). The legacy exam record itself holds up: no wrong answer, mark split, locator or family membership was found.

## Blockers

**B1. `roadmap.md` §3 Stage 4, the "Bounds" bullet: the rule is missing its condition.**
- It says: "substitute e = 0 and e = 1 to get the least and greatest speed or impulse".
- That holds only when every e from 0 to 1 is admissible. L2-4(b)(ii) (L2 p3, L2m p7) is a counterexample. The direction condition gives 0 ≤ e < 1/2, so 4mu/3 ≤ I < 2mu. Substituting e = 1 into I = (4mu/3)(1 + e) gives 8mu/3, which is wrong (recomputed).
- A bounds question built from this rule would have a wrong upper bound whenever a direction condition restricts e. The bullet above mentions combining with 0 ≤ e ≤ 1, but for direction conditions only.
- Correction: "Bounds: substitute the ends of the **admissible** range of e (0 to 1, narrowed by any direction or collision condition, as in L2-4 where 0 ≤ e < 1/2), and keep a strict end strict."
- Also in `catalogues.md` §6, row "F3: bounds from 0 ≤ e ≤ 1", write "from the admissible range of e".

## Discrepancies

**D1. `roadmap.md` §3 Stage 2: wrong momentum-only count.**
- "Momentum-only work is the main method of 44 of the 111 entries (F1 31, F2 13), but of only 5 of the 34 current ones".
- F8 (C-13, C-18, current) and F10 (L2-18, L2-36) are momentum-only too (`catalogues.md` §6 table; L2 pp10, 17–18).
- Correction: 48 of 111 and 7 of 34. Alternatively, say "F1 and F2 (momentum only in a line or in components, bodies not on strings) cover 44 and 5".

**D2. `roadmap.md` §2 table: "head on" is too narrow.**
- The row reads "e is given or asked, bodies meet head on".
- Same-direction direct impacts use the same two equations: L1-4, L1-23, L2-10 (L1 pp1, 8; L2 p7).
- Correction: "bodies collide directly (same line, either direction)".

**D3. `roadmap.md` §3 Stage 4: the further-collision list and the report claim.**
- L2-8(d) and L2-35(d) are not further-collision conditions. They ask where the next collision happens (L2 pp6, 17), and `catalogues.md` §6 correctly files them under "where or when".
- "The reports call these the hard parts" is not true of the whole list. The L1-33(b) report says part (b) "was well-answered" (L1m p46).
- Correction: move L2-8(d) and L2-35(d) to a "where the next collision happens" sentence. Write "several reports call these hard parts (L1-16(c), L1-23(c), L2-27(c)); L1-33(b), a numerical comparison, was well answered".

**D4. `roadmap.md` §3 Stage 3: "then one of:" omits legacy follow-ons.**
- Impulse on a sphere: L1-4(c), L1-16(d), L2-1(b), L2-4(b)(i).
- Position or time of the next collision: L2-8(d), L2-28(b)(iii), L2-35(d).
- Force–time model: L2-13(c).
- Correction: add these three to the list.

**D5. `roadmap.md` §3 Stage 6: variable force outside F6.**
- "and also in C-24" omits L2-13(c), a triangular force–time model (L2 p8).
- Correction: "also in C-24 and L2-13(c)".

**D6. `roadmap.md` §4: the explanation-parts list omits L2-6(b)(iv).**
- L2-6(b)(iv) reads "Briefly explain how the answer in part (a) relates to the graph" (L2 p4).
- Correction: add it. L2-1(d), "give a reason", could also be added.

**D7. `catalogues.md` §6, "Chain shapes": entries and parts missing.**
- L1-38 is an F1 member but appears in no F1 shape row. Its (b) is a second scenario with the combined velocity given, asking for an initial velocity (L1 p14). Add it to "combine, then a second scenario".
- "Momentum + restitution → show a speed or find both" omits L1-36(a), L2-8(a) and L2-35(b).
- "e found from later data" omits L2-8(c)(i).
- "Rebound velocity then impulse" omits the impulse parts L2-2(d), L2-21(b) and L2-29(c).
- There is no shape for "collision result → impulse on a sphere" (L1-4(c), L1-16(d), L2-1(b), L2-4(b)(i)).

**D8. `catalogues.md` §8: errors named in legacy reports but missing or misfiled.** Checked against L1m pp42–47 and L2m pp43–47.
- L2-6(b)(iv): area under the graph not seen as impulse. L2-6(b)(ii): symmetry, axis labels or 1.2 missing. Neither is in any E row. The record's own summary table has the first.
- L2-21(b): the report gives a direction or sign error (m·3u sin 60° − m·2u sin θ). It is filed only under E12 as "perpendicular change not isolated". Add it to E1 or E2.
- L2-15(a)(i): vectors reversed when subtracting. Only the units half is listed (E17). Add to E2.
- L2-9(b): Q's speed at impact not calculated (taken as 0 or 9.8).
- L1-26(a) and L1-1: particles wrongly assumed to coalesce.
- L1-4(a): accuracy marks lost for unsimplified expressions.
- L2-3(b): wrong velocities chosen.
- L2-16(b): A's speed given instead of B's.
- L2-14(c): initial position not used.
- L1-11: component equations not extracted from the vector equation. E8 has only L1-15's scalar and vector mix.
- L1-13(b): "too challenging". E21 and E6 do not record it.

**D9. `exam-record-legacy.md`: small report omissions.**
- Row L2-32(c) omits that a few candidates did not know how to approach (c), some making no attempt and others giving confused working (L2m p47).
- Summary table, "Opposite or reversed directions not signed", omits L2-9(b). Summary table, "Other sign errors", omits L2-22(a). Both rows themselves are correct.

## Checked and found correct

- All 77 entries and 185 parts: question wording (paraphrase), mark splits, answers (recomputed by me), scheme codes and notes, report comments (apart from D9), scheme and report page locators, and question page map.
- Totals: L1 40 / 86 / 285 and L2 37 / 99 / 326. All 111 entries across both records give the `catalogues.md` §6 family table (entries, parts, marks) and the `roadmap.md` §4 table exactly. This was a script recount of the family table. For current entries I used only their marks and part counts from the current record.
- L2-25 data defect: confirmed, e = −1/11, with perpendicular components unchanged. L2-37(b) misprint: confirmed. The other listed legacy scheme, report and question defects match the pages. Two further cosmetic scheme faults are not listed and need no action: the clipped first line of L2-4(b)(i) (L2m p7) and "5(0)" for 0.5(0) in L1-22 (L1m pp21–22).
- Other legacy data I tested for impossible restitution or perpendicular components give admissible values. No second data defect was found.
- The thirteen reprints in Cambridge mixed practice match the legacy entries as listed. The other AQA-tagged items do not match a legacy entry.

## Coverage

- Viewed as page images at about 90 dpi: L1 pp1–15, L1m pp1–47, L2 pp1–18, L2m pp1–47 (every page). One crop of L2m p26 at 250 dpi.
- For the reprint claim only: Cambridge mixed practice pages (chapter 3 second file pp3–6; chapter 6 pp15–18) at 80 dpi.
- Read in full: `exam-record-legacy.md`, `roadmap.md`, `catalogues.md`, `audit-criteria.md`.
- Not checked: the current papers and schemes, the specification, the textbooks apart from the pages above, `cases.md`, `books-notes.md` and `coverage.md`. Statements in the roadmap and catalogues about current entries or books were not verified. D1 relies on the `catalogues.md` family table for C-13 and C-18.

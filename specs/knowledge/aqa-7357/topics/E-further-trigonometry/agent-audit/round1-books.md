# E further trigonometry: audit, round 1 (books)

Fresh-context audit of the textbook folder. Severity follows the addendum to `specs/knowledge/reruns/audit-criteria.md`.

**Result: 0 blockers, 11 discrepancies.** No equation solution set, identity, exact value, R form, formula condition, domain or range that I recomputed was wrong. The discrepancies are unrelated to each other, so I do not count them as a systematic pattern.

## Blockers

None found.

## Discrepancies

**D1. Method rule too loose.** `roadmap.md` section 4, "An equation", step 3: "sin and cos of the same angle, first power: equal to zero, divide to tan; equal to a non-zero number, R form."
- The rule holds only for a **sum**, a sin x + b cos x = c. Read literally it also takes products. C WE8.4 (6 sin x cos x = 1, C1 p7-8) matches "first power, equal to a non-zero number", but needs sin 2x, not R form. No step in section 4 covers a product sin x cos x.
- "Equal to zero" needs "with no constant term": C MP7b is printed as sin x − 3 cos x + 2 = 0 and cannot be divided to tan.
- I weighed this as a blocker. I graded it lower because "R form" makes the intended meaning (a sum) reasonably clear.
- Correction: "a sin x + b cos x = c: if c = 0, divide to tan; otherwise R form. A product sin x cos x: write it as ½ sin 2x."

**D2. AS-only list incomplete and miscounted.** `roadmap.md` 1.1, first bullet under "Beyond the wording".
- "One part of H8 Summary Q4": two parts need only AS content, (i) sin(θ + 40°) = 0.7 for 0° to 360° and (ii) the quadratic (H8 p14).
- Also missing: C BYS3a (sin 3x = 2 cos 3x in degrees, C1 p1), H6 Ex6.1 Q8 (exact sin and tan from cos θ = √3/2, H6 p5, the same kind of item as C BYS1, which is listed) and H6 Ex6.1 Q1 (sides of a right triangle, H6 p4).
- Related: `guide.md` says "solving trigonometric equations ... are AS" with no qualification. Radian equations, and those needing A level identities, are not. The roadmap and catalogues do qualify it.

**D3. "Triangle work" as AS includes a radian question.** `catalogues.md` section 2, last row: AS holds "the triangle work only". Q6 Q1 asks for a triangle's angle in radians (Q6 p1), which the folder's own owner's-decision statement makes A level. Correction: triangle work in degrees.

**D4. Unlisted printed defect.** H6 p9, Figure 6.10 (beside Example 6.5) also draws y = tan θ flat (zero gradient) where it crosses the axis. This is the fault recorded as H-D4, but H-D4, `catalogues.md` 6 ("Figures wrong in substance") and 8.1 name only H6 p2. Confirmed on a zoomed page image. Table 6.4 (p13) does not have the fault.

**D5. Diagram row overstates one figure.** `catalogues.md` section 6, "Graph of the argument with interval ends and roots dropped to the axis | the changed interval", cites H8 p12 (Fig 8.10). Fig 8.10 shows y = sin x with the two roots dropped to the axis and **no interval ends**. The changed interval is only in the margin note there, which is the faulty one (H-D7). C1 p8 and C2 p1-2 are right.

**D6. Printed warning misreported.** `books-notes.md`, warnings table, C1 p13: "Sine cannot simply be replaced by cosine here". The page says that you cannot replace sin x by a function of cos x (or the reverse), because the only identity linking them uses squares and the equation has none. As written in the folder it reads as a different and unclear claim. The second half (cos(x − y) also has a + sign) is a separate Tip and is right.

**D7. Owner's-decision label applied unevenly.** `cases.md` says "Rows that turn on this say 'owner's decision'". The label is on some exact-radian rows (for example C Ex8D Q5, H6 Ex6.3 Q2, H6 E6.7) and not on like rows: H6 Ex6.3 Q5, Q6, Q8(ii); H8 Ex8.1 Q8(ii), Ex8.2 Q5 and Q6 solve, E8.4, E8.5(iv), Ex8.3 Q8(iv); C Ex8B Q9b, Ex8D Q17, MP3b, MP9b; Q6 Q5, Q7, Q8; Q8 Q5. The statement itself is consistent wherever it appears, and is labelled as the owner's in `guide.md`, `roadmap.md`, `catalogues.md`, `books-notes.md` and `cases.md`. I found no place that contradicts it apart from D3.

**D8. Duplicated wording in rows.** "Degrees; Degrees; special values are GCSE" in C MP5b, C MP10c, C WE8.3, C Ex8B Q7b, H6 E6.1, H8 Ex8.1 Q1, H8 Ex8.1 Q4, Q8 Q6 and Q8 Q11. C WE8.1 repeats "Degrees;" within its cell too.

**D9. Locator.** `roadmap.md` 2.2 cites "catalogues F9" for sin 3A, cos 3A and tan 3A. sin 3A is F8.

**D10. Context list.** `roadmap.md` 2.10 "Contexts met" omits the sun's path photograph and its modelling prompts (H6 p1; rows H6 opener a, b). It does list the matching H8 wave photograph.

**D11. "Always" claim, degenerate case.** `catalogues.md` F12 and `roadmap.md` 2.3 rest on H8 p10: an α with −180° < α < 180° "can always be found". The print does say this. It fails when one coefficient is zero and the other has the wrong sign (α = 180°), a case section 3 of the roadmap admits ("a, b not both zero"). No question in the sources has a zero coefficient.

## What was checked

- **Sources.** SHA-256 starts of all eight PDFs match the folder's. All 69 pages (C1 13, C2 12, H6 13, H8 15, Q6 2, Q8 1, S6 7, S8 6) were rendered and viewed, with zooms where a sign, label or figure was in doubt. No sampling.
- **Folder.** `guide.md`, `roadmap.md`, `catalogues.md`, `cases.md`, the three `cases-*.md` files, `books-notes.md`, `chapter-ends.md`, `coverage.md`.
- **Solving rows.** The solution set of every equation row was recomputed with a numerical root finder over the stated interval, and root-count rows were recounted. All agree. Apparent extra roots at repeated or undefined points were resolved by hand.
- **Identities and values.** 286 numerical checks (identities, exact values, R forms including H-D10, triangle and modelling values, small-angle expansions). No failures. Numerical agreement is not a proof.
- **Coverage of questions.** Pages were compared with rows by eye for missing questions and parts. None found.
- **Counts.** By script: 323 rows with unique IDs; the `cases.md` table by group and book, `catalogues.md` 5.1 by kind, 5.2 (every row placed exactly once, every per-book count) and 5.3 all agree.
- **Scope.** The E1 to E9 quotations used in `roadmap.md` 1.1 match `chapters.json`.
- **Printed defects.** Every listed C-D and H-D code was checked on its page and confirmed, including the missing S8 mark scheme for Q8 13(ii) and Q14. The only unlisted defect I found that I consider worth recording is D4.

## What was not checked

- The AQA specification and formula booklet (not sources). The claim that the addition formulae are in the formula book is only what Cambridge prints.
- Sketch answers were checked by their stated key points (zeros, turning points, asymptotes, ranges), not by drawing each graph.
- Judgements of style (which single style a row belongs to) were read through, not re-derived row by row.
- `coverage.md`'s own claims about how the folder was built (for example its 242 checks) cannot be verified from here.
- The radian measure folder, which the roadmap links to, was not audited; I only searched its `roadmap.md` to confirm it covers inverse functions.
- Not opened: `correction-register.md`, any earlier `agent-audit/` file, the first-pass folder, Git history.
- Nothing in the folder was edited apart from adding this report. Nothing was committed.

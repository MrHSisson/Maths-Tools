# E trigonometry Year 1: fresh-context audit, round 1 (books)

Auditor: an agent that had not seen the folder being made. Sources: C10, C11, H6, Q6, S6, all 87 pages viewed as images. The five SHA-256 starts match [guide.md](../guide.md).

**Result: 0 blockers, 10 discrepancies.** No row result was found wrong, no question or part was found without a row, and no rule or formula was found that states a false result.

## Blockers

None.

## Discrepancies

**D1. The † mark is applied unevenly.** Rows whose solutions are exact angles carry † in some places (for example C10 Ex10G Q8, roots 30°, 150°, 270°) and not in others.

- Without †, with 45°, 120° or similar: C10 Ex10D Q9, WIO10, Ex10G Q2, Ex10G Q11b, Ex10G Q12b, MP10 Q10; H6 Ex6.3 Q9 (tan 5θ = 1).
- Without †, with 0°, 90° or 180° values only: C10 Ex10A Q2, Ex10D Q8, WE10.15, WE10.18, Ex10E Q1 (cos 4x = 1), Ex10F Q2, Ex10F Q6, Ex10G Q6.
- MP10 Q14c-i (cos θ = 1/2, count the solutions) is also unmarked.

So the † count of 68 in [catalogues.md](../catalogues.md) section 2 understates it. Either mark these or define † more narrowly (for example "an exact value is given or asked for").

**D2. The owner's decision is narrowed in three rows (worth confirming with the owner).** The decision is quoted as "all exact values of sin, cos and tan in degrees are known from GCSE". H6 Ex6.2 Q3, Ex6.2 Q4 and Ex6.3 Q1 (exact values at −60°, 120°, ±210°, ±405° and similar) are tagged AS. The reason (any-angle values need AS ideas) is sensible and is disclosed in [roadmap.md](../roadmap.md) 1.1 and catalogues 2, but it is a judgement: only Ex6.2 Q3 carries (J), and the roadmap bullet "Exact values inside AS work" has none. The level table in [guide.md](../guide.md) says "Exact values in degrees" are GCSE with no such limit.

**D3. Level tags that disagree with each other.**

- C10 D2 (tan as sin/cos, checked against opposite over adjacent) is GCSE (J). The same identity is E5, which has an AS page (15) in chapters.json, and H6 D-tan and Ex6.1 Q3(iii) are AS.
- C11 MP11 Q12b (a show-that from two cosine-rule expressions) is AS (J), while Q12a and Q12c of the same question are GCSE, as is the show-that in Q5a.

**D4. A difference between the books that is not there.** [books-notes.md](../books-notes.md), "Differences and conflicts", unit circle row: it says Cambridge gives sine and cosine as distances and leaves signs to the picture. Key point 10.1 (C10 p2) also names them as the y-coordinate and x-coordinate of the point, so the signs are settled and the two books agree.

**D5. A claim that no source supports.** [chapter-ends.md](../chapter-ends.md), Hodder "Close": the learning outcomes list "follows the wording of the AS specification". The AS specification was not a source (catalogues 9).

**D6. Two printed slips in S6 are not listed** (S6 p6, mark scheme Q16, checked enlarged).

- The cosine rule line reads AC = 9² + 16² − …; it should be AC².
- The special-case note speaks of using the sine rule to find B directly. B is the given 50° angle; the angle meant is A, as the worked solution on S6 p4 shows.

The defect total of 46 would become 47 or 48.

**D7. The sine-rule test is worded one-sidedly.** [roadmap.md](../roadmap.md) 2.8 and section 3 test only 180° − θ against the angle sum. When the known angle is obtuse, the calculator's θ can fail the sum too (no triangle), and no triangle also follows when sin θ > 1. The roadmap says "two triangles, one, or none" without saying how "none" arises. Suggested: test both θ and 180° − θ, and stop if sin θ > 1.

**D8. Wrong example in roadmap 5.3.** C10 Ex10F Q6 is listed under "a quadratic root outside −1 to 1". It is a factorised equation whose second factor gives cos 2θ = 2/√3; there is no quadratic.

**D9. Two flawed solutions read as one.** Roadmap 5.1: at C10 p18 the unwidened interval (solution A) and the period added after dividing (solution B) are separate solutions. At C11 p5 the wrong pairing (solution 2) and the unchecked second angle (solution 3, which keeps an impossible 128°) are also separate.

**D10. A page locator.** [cases-hodder.md](../cases-hodder.md), H6 Ex6.3 Q7 (i)-(iii), (v)-(vi) says p19-20. All of Q7 is on p19.

## Level and scope check against chapters.json chapter E

- The E1 to E9 wording quoted in roadmap 1.1 matches the index, and AS is taken only from E1, E3, E5 and E7, the statements with an AS page.
- Radians are labelled A level. No row needs them; C10 MP10 Q9 gives no unit and notes the radian reading.
- Identity proofs are tagged AS (J) although E8 has no AS page. This is disclosed in guide, roadmap, cases and coverage. It remains the largest AS/A2 judgement in the folder and the sources cannot settle it.
- Sine rule, cosine rule and area are tagged GCSE with the AS listing stated; the ambiguous case is AS (J).

## What was checked

- All 87 pages viewed; enlarged where a symbol, label or figure was in doubt.
- All 329 rows: results recomputed (by hand, with a numerical re-run of a selection of the Hodder and Q6 interval equations), every solution in the interval, both triangles in ambiguous cases, proofs and show-thats by hand.
- Pages against rows for missing questions, parts, worked examples, activities and discussion points: none missing.
- The listed printed defects against the pages: they hold. CD-1 was seen as printed but its cause was not tested.
- By script: 329 rows; counts by group, book, level, kind, (J) 98 and † 68 as tallied from the marks; every row placed once in catalogues 5.2 with matching counts; 46 defect codes agreeing between books-notes and catalogues; links resolve.
- Rules and conditions in roadmap sections 2, 3 and 4, and the all/none claims in roadmap and catalogues.

## What was not checked

- The correction register, any other agent-audit folder, first-pass folders and Git history (excluded by the brief).
- The AQA and GCSE specifications and the formula booklet (not supplied), so level tags were judged only against chapters.json and the owner's decision.
- Every page locator one by one: locators were checked where a page was reopened, not for all 329 rows.
- The diagram and vocabulary page lists in catalogues 3 and 6 were spot-checked only.
- The grouping of rows into styles is judgement and was not re-derived.
- There is no exam record, so RUNBOOK checks on papers, mark schemes and chains do not apply.

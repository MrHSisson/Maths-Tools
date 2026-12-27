# DG independent audit — binary operations and groups

**Return for correction.** Three rules affect deployment. The supplied exam chains can stand. The blockers concern extensions of those questions or textbook tasks.

Audited against main `2af7739ed3b65cfd25acd0cc3a4d2875f9551735`. Locations are relative to `specs/knowledge/reruns/DG/`. C and Cm use PDF pages, as do C7 and C8. Other references use printed pages.

## Blockers

1. **BLOCKER — The modulus need not divide every coefficient.** `roadmap.md:92,207`. C-13(b), C p8 and Cm p11, leaves the constant 11. H7 p106 defines congruence by divisibility of the difference in values. The roadmap extends that test to individual coefficients. On {0,1} take x ∗ y = x² + y² modulo 2. Zero is a two-sided identity because x² − x is even for every integer, yet neither coefficient is divisible by 2. A checker following either line rejects a valid identity. Test divisibility of the value for every permitted input. Keep the constant shortcut for C-13.
2. **BLOCKER — The generator search may never terminate.** `roadmap.md:130,159,206,210–211`, `catalogues.md:106,136`. AQA 7367 p31 DG9 includes infinite groups. C8 p8 Ex8A Q4 gives (ℤ,+), while the non-cyclicity test in C8 p10 WE8.10 concerns a group of order eight. Repeatedly adding 1 never returns to 0 at a positive step, yet 1 generates ℤ using integer multiples. The method at line 206 runs forever here. Restrict the return-to-identity search and subgroup enumeration by divisors to finite groups. Allow an element to have no finite period and use the integer-power definition already recognised at lines 143 and 157 for infinite cyclic groups.
3. **BLOCKER — Counting polygon symmetries requires regularity.** `roadmap.md:177`. AQA 7367 p31 DG9 and C8 p5 key point 8.5 specify regular polygons. C8 p13 Ex8B Q4 gives a non-square rectangle. Its identity, half-turn and two reflections give four symmetries, whereas the rule as written gives eight. This changes a textbook answer. Apply 2n to regular n-gons as at line 169. The square example itself is sound. The folder correctly flags the same omission in H7 p121 key point 9.

## Discrepancies

1. **DISCREPANCY — Restricted associativity check.** `catalogues.md:161`. C7 p6 Ex7A Q6(b) fixes the third input at zero. Part (c) asks for disproof of associativity. This is a special-case equality, as recorded in `cases.md:93`, so it cannot serve as an example of proving the full property.
2. **DISCREPANCY — Matrix table example.** `catalogues.md:169`. O15 p473 Ex15.1B Q7 asks about a binary operation, identity, self-inverses and commutativity on eight diagonal matrices. It does not request a table. Q4–6 do. The actual tasks are present at `cases.md:180`.
3. **DISCREPANCY — Ambiguous cross-reference reported as a definite false claim.** `catalogues.md:338`, `books-notes.md:16,129`. C8 p13 Ex8B Q5(b) says “one of the groups” in Q4. The rectangle in Q4(a) is Klein and cannot match ⟨3⟩ under multiplication modulo 10. Q4(b) also mentions a cyclic group, and a cyclic group of order four does match. The caveat in the notes is warranted. The source does not explicitly select the rectangle.
4. **DISCREPANCY — Listing the elements does not require b to have period five.** `books-notes.md:131`, C8 p16 mixed Q9(a–c). The uncertainty about b is real, but the list in `cases.md:303` works even if b has period 15. Then a is b⁵ or b¹⁰, so aⁱbʲ for 0 ≤ i < 3 and 0 ≤ j < 5 still covers all 15 powers exactly once. The period matters for reducing powers and naming the order-five subgroup, which in this case is ⟨b³⟩.
5. **DISCREPANCY — Proper subgroup qualification.** `roadmap.md:140`, `catalogues.md:137,376`. C8 p5 defines proper by exclusion of the whole group and p10 explicitly includes groups of order one. O31 p946 uses the same exclusion. Thus {e} is proper when G has more than one element. The definition already given resolves this boundary and all supplied exam examples have non-trivial G.

## Targeted second pass

All three blockers stand. On the two residues, squaring fixes each value, so the operation reduces to addition modulo two even though the polynomial coefficients fail the proposed test. In the integers, positive multiples of 1 omit −1 and never return to zero. C8 p13 Q4 explicitly excludes the square, leaving two reflections and two rotations including identity.

### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 44 roadmap lines and 45 catalogue lines containing all, only, never, always or level labels. Checked the range of 135 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. DG1–6 at AS, including inverses despite the C7 badge. DG7–12 add group theory at A level (7366 pp23–24, 7367 pp31–32).
- [x] Rechecked selected marking conditions and consequential source errors. Cm pp22–23 Q26 follows the candidate’s identity for inverses. With the printed identity 2 the inverse is 4 − x modulo 6. The displayed correspondence is f(x) = 3^(2 − x) modulo 14 with exponents reduced modulo 6. Since 2 − (x + y + 4) ≡ (2 − x) + (2 − y) modulo 6, the map preserves the operation. This supplies the missing reasoning without changing the three printed awards in (c).
- [x] Checked overlap where applicable. No Mechanics overlap applies.
- [ ] Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

## What I checked and did not check

- Read Decision RUNBOOK §§1, 2 and 8 and the audit-criteria addendum. Used the private index in sources.json. All 33 manifest SHA-256 values matched, nine by hashing local PDFs and 24 by comparing Drive SHA-256 metadata. Sources stayed outside Git.
- Checked chains 1–26 against C-1 through C-26, C pp1–17 and Cm pp2–23, including part order, givens, table entries, marks, credit conditions and alternatives. Used Cm pp24–28 for report evidence. The 135 marks reconcile. No chain finding. Recomputed modular powers for C-8, C-16 and C-25 and verified all 36 products under the C-26 matching.
- Checked the universal and exclusive claims, method lists and level labels in roadmap.md and catalogues.md against the exam material, AS 7366 pp23–24, A level 7367 pp31–32 and the textbook chapters. No level change found.
- Checked the seven recorded exam defects and the textbook defect claims, including uncoded slips, against the relevant pages. Passed through C7 pp1–12, C8 pp1–16, H7 pp106–121, O15 pp467–482 and O31 pp939–960 for question types, methods and representations against the folder. Found no additional missing family or representation.
- Did not independently solve every textbook exercise, validate every worked answer in cases.md, reread the 24 companion files for content, audit unrelated counts or editorial decisions, or check material outside the supplied sources. Used text and page images as needed, without a separate visual transcription of every scheme page. No legacy pack was supplied. Did not consult the correction register, agent audits or Git history.

# DG changed-lines check (commits 34be1d5 and ea404f5)

**Verdict: accept. No blocker.** 4 discrepancies.

## Blockers

None.

## Discrepancies

1. **roadmap.md 2.6 "Find an unknown modulus" and the section 3 row "The identity and an unknown modulus".** "The modulus divides the constant left over" holds only when x∗e − x is a constant. The condition is not stated. By script: for x + y + 9 with e = 3 the rule is right (divisors of 12). For xy + 6 with e = 3, x∗e − x = 2x + 6, so the modulus must divide 2 and 6 (1 or 2), while the constant alone would also allow 3 and 6. C-13 is the additive case and is correct (k = 7, 9 only). Graded as a discrepancy because the wording speaks of a constant being all that is left. Suggested: "when only a constant is left over (as in x + y + c); otherwise every coefficient too".
2. **roadmap.md 2.3, "never the exponent".** Right for reduction by the modulus, which is what the line is about, and its example checks. Read on its own it is too strong: an exponent can be reduced by the period of the element (2⁶ and 2⁰ agree mod 7, and C-12(c) works in exponents mod p). Suggested: "the exponent cannot be reduced by the modulus".
3. **roadmap.md section 3, new row "successive powers until the identity appears".** True in a group. In a set that is not a group the identity need not appear (C8 Ex8B Q8, the powers of 1 give {1, 3, 5} with no identity). Suggested: "In a group".
4. **chains.md, "Other current forms" for chains 25 and 26.** The isomorphism decisions point to each other but not to chain 21 (b)(ii), which also decides one (not isomorphic).

## Checked, no finding

- roadmap.md: base-only reduction in powers (script, small and negative bases, no failure) against O15 pp.474-475; C-13 modulus argument, including (k − 8)² + 10 ≥ 10; the other new method rows; the prime-order exception; the added entry citations.
- books-notes.md: O31-D13 against p947 (cd = dc = a, c² = d² = b; the final answer is right by script); the C8-D5 note; the C8-D3 and group-of-order-4 pages; the minor slips at C8 p10, O15 pp.480 and 482, O31 pp.950 and 953; the C7 p7 and H7 p115 edits.
- chains.md: "To settle" nos. 1, 2, 5, 6, 7 and 11 against the question, scheme and report pages; chain 6 AS wording; chain 20 (c)(i); chain 25 (a)(ii) and (b)(ii) notes; the "Other current forms" lines.
- **No chain row lacks a given needed to answer it** (all rows read against the 17 question pages). Outside the changed lines: chain 18 does not list the values in the three wrong tables, so distractors cannot be copied from it.
- styles.md: the moved and added shared lines.
- catalogues.md, exam-record-current.md: C-8(a) level wording, operation symbols, C-24 removal, the C-26(c) defect (the mapping preserves the operation and 3 also generates, both by script).
- cases.md: the 33 changed rows differ only in symbols, except O31 E2, which is correct.
- guide.md, status lines and api/_knowledgeTopics.ts: consistent with each other.

## Coverage

Viewed as images: all 17 question pages; Cm.pdf p2-28 (p1 not viewed); C7 p2, 3, 6, 7, 11; C8 p9-14; H7 p115; O15 p474, 475, 480, 482; O31 p947, 950, 953.

Not checked: the counts and "what was viewed" statements about earlier audit passes in coverage.md (other audit reports and the correction register were not opened); unchanged lines; the specification pages; all other textbook pages.

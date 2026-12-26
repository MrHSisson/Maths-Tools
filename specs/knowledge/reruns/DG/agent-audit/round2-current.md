# DG round 2 audit: current exam pack and specification (round2-current)

Fresh-context audit by an agent. Not independent human approval. Nothing outside this file was edited.

**Verdict: no blocker. 8 discrepancies.** (`S p` = scheme PDF page, `Q p` = question PDF page.)

## Blockers

None found.

## Discrepancies

1. **roadmap.md 2.11, "it says nothing about how many subgroups there are (C-10(c))"**: too absolute. C-12(a) (Q p7, S p9) uses Lagrange's theorem to count exactly two subgroups in a group of prime order, and the roadmap's next bullet says the same. Suggest: "in general it does not tell you how many subgroups there are (C-10(c)); prime order is the exception, because only orders 1 and p are possible (C-12(a))".
2. **roadmap.md 2.2, "Sums, differences, products and powers may be reduced before or after calculating"**: for a power only the base may be reduced, never the exponent mod n. The rule on O15 p475 is a ≡ b gives aᵏ ≡ bᵏ with the same k. Check: 2⁶ = 4 (mod 5), but reducing the exponent to 1 gives 2. Add "the base of a power, not the exponent".
3. **roadmap.md 2.6 and 3.1: no method for C-13(b)** (Q p8, S p11), where the identity is given and the modulus is unknown. The method is only in the record. Add: x ∗ e ≡ x for all x makes the constant left over a multiple of the modulus, so the modulus **divides** it. In C-13 it divides 11, and (k − 8)² + 10 ≥ 10 rules out 1, leaving 11. "Modulus = the constant" is not a general rule; for a constant of 12 there would be several divisors to test.
4. **roadmap.md 3.1, row "A partly filled table"**: lists commutativity, the Latin property and associativity, but not the most direct route, using the given rule. C-8(b)(i) and C-11(a) are partly filled and are completed by calculating; C-19(b) uses the given relations. C-11's table is not Latin and does not state commutativity. Add "the rule or relations, if given" first.
5. **roadmap.md 3.1 has no row for "generator, cyclic, or order of ⟨g⟩"** (C-10(a)(i), C-16(b)(ii), C-21(a)(i), C-25; also used in C-26(c)). Section 2.12 has the method. Add a row: take successive powers until the identity appears.
6. **C-26(c) scheme (S p23)** concludes isomorphism from a one-to-one mapping alone. The record note, roadmap 2.14 and catalogues 9.3 report this correctly, but it is missing from both exam defect lists (record "Printed defects (all found)", catalogues 9.2), although the same fault in a textbook is listed as defect H7-D3. The scheme also says "the generator" of G, which has two (1 and 3). List it, or drop "all found".
7. **exam-record-current.md, "Across the entries"**: C-24 is listed among commutativity or associativity **proofs** from a formula. It is a disproof only, and is already in the counterexample list. Remove it from the first list.
8. **Incomplete example lists**:
   - catalogues.md section 3, operation symbols: ∗ is also used in C-9(a)(ii) and C-16(a).
   - roadmap 2.4 "To disprove it" omits C-8(a), which catalogues 6.3 includes.
   - roadmap 2.14 "To name a group" omits C-10(a)(ii).
   - The C-13(a)(ii) report's first reason, misunderstanding the associativity test, is in the record but not in roadmap 5 or catalogues 8.1.

## Checked and found right

- **Specification**: DG1-DG12 at A level, DG1-DG6 at AS, versions, printed pages, "prove" and "find" wording, finite order in DG12, inverses at AS.
- **All 26 entries**: givens, tables, parts, marks, answers, assessment-objective codes, condoning notes, alternatives and report quotations. The question totals add to 135. Part marks add to each entry total.
- **By script**:
  - tables for C-8 and C-19; subgroups for C-8, C-16 and C-26; element orders mod 13, 14, 17 and 19
  - counterexample counts for C-9 (18 of 27) and C-20 (34 of 64)
  - no substitution works in C-17(b); k = 7, 9 only in C-13; the C-26(c) mapping preserves the operation
  - 67 subgroups for the order-16 example in C-10(c)
- **By hand**: the remaining entries, including the C-2 and C-4 inverses, the C-23 solution set, the C-24 counterexample condition and the C-3 options.
- **Catalogues**: 2.1 exam clause lists agree with the record index and their counts; 6.1 membership; 6.2 marks and part order; 6.3 tags and counts; the exam rows of 7, 8.1 and 9.2. The level split of 15 entries (61 marks) and 11 (74 marks) adds up. All ten "fully justify" parts are listed in roadmap 4.
- **Printed defects**: the six listed are real.
- **Symbols**: every exam operation symbol, subscript, angle bracket and minus sign in the record matches the page. Seven files (guide, roadmap, catalogues, cases, books-notes, coverage, exam record) were rendered with the reader's markdown library and its table plugin: no accidental emphasis or strikethrough, no visible escape characters. A pattern search found no broken table rows (five files checked), raw asterisks or tildes. No names of people or schools from the exam pack appear in these files.

## Coverage

- Viewed as page images: spec.pdf 2 of 2, AS.pdf 2 of 2, C.pdf 17 of 17, Cm.pdf 28 of 28 (p1 blank). Enlarged: the C-20 scheme tables and the C-21 matrices. O15 p475 was also viewed for finding 2.
- Read in full: exam-record-current.md, roadmap.md, catalogues.md, coverage.md, guide.md.
- The folder's answers had already been read when the entries were re-solved, so this was a recomputation, not a blind solve.
- Not checked: statements resting only on the textbooks (books auditor); cases.md and books-notes.md, apart from symbols and rendering; the reader's maths, citation and heading plugins; the live reader page; whether a formula sheet supplies any result. correction-register.md, other audit reports and Git history were not opened.
- There is no legacy pack, so nothing here covers legacy examining.

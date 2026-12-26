# DG chain check: chains.md and styles.md

Fresh auditor. Nothing edited except this report. Sources: `C.pdf` (questions), `Cm.pdf` (schemes and reports), `spec.pdf`, `AS.pdf`. DG has no legacy pack.

**Verdict: accept. 0 blockers, 13 discrepancies.**

## Blockers

None.

## Discrepancies

1. **catalogues 2.3 against chains.md chain 20 (scope).** Catalogues says C-8(a) "needs only AS skills". Chain 20 gives only (b)(i) and (b)(ii) as AS. C-8(a) asks students to show that a set is *not a group*, and its R1 needs that conclusion. The group axioms are DG8, which is A level only (spec p31; the AS specification stops at DG6, p24). This is the closest to a blocker, because someone could build an AS part on it, but it is one example in one (J) line and chains.md has it right. Fix: take C-8(a) out of the catalogues list, or say that only the associativity test is AS.
2. **Chain 6 (C-4), AS label.** The label is fair for the skills (DG5, DG6) and the level line warns that the word "group" is used. But the rows still say "the group G", which is DG7 to DG8 language. Fix: add "for an AS version, say the set S under ◊, not the group G". Catalogues 2.3 has no warning for C-4 at all.
3. **Chain 25, C-21(b)(ii) note.** It says the scheme prints the last subgroup "with a sign missing". Zoomed at 300 dpi, the scheme (p20) has {1, −1, i, −1}: the sign is there and the symbol is wrong (−1 for −i). Catalogues 9.2 and the exam record say it correctly. Fix: "prints −1 where −i is needed".
4. **To settle no. 1, filling in a table.** It leaves out the two 3-mark tables. C-8(b)(i) is M1 for one row or column, M1 for three, A1. C-19(b) is B1 for two entries, B1 for six, B1 for all. So the suggested "two rows or columns for the M1, then an A1" does not cover them. Fix: list both and limit the suggestion to small tables (4 by 4).
5. **To settle no. 2, commutative.** The difference in the command word is not mentioned: C-13(a)(i) says "Show" [1], C-6(a) says "Determine if ... Fully justify" [2] and C-15(a) says "Prove" [2]. The suggested reason, that C-13 "opens a longer question", is weak: C-13 has 6 marks in total, the other two have 5. Fix: record the wording difference.
6. **To settle no. 5, proving an identity.** C-11(b) (chain 12) is left out. It gives 1 mark for left and right multiplication together, and the report (p26) refuses left only, although the operation is commutative on that set. It bears directly on the question asked. Fix: add it.
7. **To settle, missing item.** Showing that one element generates a group is 2 marks in C-10(a)(i) (M1 look for a generator, A1 show it and conclude) and 3 in C-21(a)(i) (M1, A1 powers, R1 conclusion). No earlier part explains it; the matrix products may (J). Fix: add an item, or a note in chains 21 and 25.
8. **Chain 25, C-21(a)(ii), second B1.** The row says "in correct notation or language", which is the scheme. The report (p28) says different notations for the mapping were condoned, and that the last two marks were for saying the mapping is one-to-one and preserves the structure, then concluding. Fix: add both. The second also supports the suggestion in to settle no. 7.
9. **"Other current forms. None."** This is not consistent. Chains 25 and 26 both show an isomorphism, and 20, 23, 25 and 26 all list subgroups; the to-settle list compares them, but each chain says "None". Chain 15 also says "None", though (a)(i) is compared with chains 5, 6 and 23. Fix: add the cross-references, or say that "None" means no other whole chain.
10. **Chain 20, C-8(c)(i).** "Same G, of order 6" reads as a given. The question does not print the order; students count the elements (question p4). Fix: "Same G (6 elements; the order is not stated)".
11. **styles.md, "Generators and cyclic groups".** The shared line, "combine one element with itself until every element appears", is not true of C-12(b)(i) [1], which only asks for the word "generator". Fix: note it under differences. C-26(c) could be cross-referenced: its first B1 is for a generator.
12. **styles.md, "Show not associative".** The shared line says "for one choice of three elements". The C-8(a) and C-15(b) schemes also accept a counterexample or expressions in algebra. Chains.md has this right. Fix: add "or in letters".
13. **styles.md, "Find or state an inverse".** C-26(a) also has a mark for every inverse. The identity and associativity sections mention C-26(a), but this one does not.

## What was checked and is right

- **Order, parts, marks.** All 26 entries, 70 parts and 135 marks match the question pages. AS is 15 entries, 61 marks; A level only is 11 entries, 74 marks. Every entry is in exactly one chain, and every part is in styles.md.
- **What each mark is for.** Every mark was compared with its scheme row, including "may be implied", "condone" and follow-through. No condition was found that the scheme does not state, and no given is missing from a row. One reading to know about: the scheme for C-13(a)(i) prints "Condone (mod ...)" without the word "missing". The chain reads it as missing, which matches (a)(ii) and (b).
- **Tables.** Every printed and completed cell of C-3, C-5, C-8, C-9, C-11, C-12, C-14, C-17, C-19 and C-20 matches the page.
- **Maths recomputed.** By script: subgroups and generators for C-8, C-16, C-25 and C-26; the C-26(c) mapping (it preserves the operation); C-13 (k = 7, 9; modulus never below 10); C-23; the C-24 counterexample condition, over a grid of integers; and the whole C-19 table from a permutation model. By hand: C-2, C-4, C-6, C-7, C-9, C-10, C-12, C-15, C-17, C-20, C-21 and C-22.
- **Reports.** Every statement credited to a report is there. The nine entries said to have no report (C-14 to C-19, C-24 to C-26) have none.
- **Levels.** DG1 to DG6 are in both specifications; DG7 to DG12 are in the A level one only. All 26 chain labels hold as judgements, subject to no. 2.
- **To settle.** All ten items are real differences on the pages. Nos. 1, 2 and 5 are incomplete, as above; nos. 3, 4 and 6 to 10 are stated correctly. "Self-inverse" is in neither specification.
- **General rules and counts.** No general marking rule or count across chains was found in the chain sections. The to-settle suggestions reach across chains, but they are marked as choices for the owner.
- **Statements that rest on the chains.** Catalogues 2.3, 6 and 9.2, and roadmap section 4, agree with the chains except for no. 1.

## Coverage

- **Viewed as images:** `C.pdf` p1-17, `Cm.pdf` p1-28 (p1 is blank), `spec.pdf` p1-2 and `AS.pdf` p1-2, all at about 95 dpi. One region, on `Cm.pdf` p20, was also viewed at 300 dpi.
- **Read in full:** chains.md and styles.md. **Read in part:** roadmap.md (section 4, section 5, and the isomorphism lines) and catalogues.md (2.3, 6, the start of 7, 9.2, 9.3, 10).
- **Not checked:** the textbooks, cases.md, books-notes.md, the solutions in exam-record-current.md, and the rest of roadmap.md and catalogues.md. The correction register and other audit reports were not opened.

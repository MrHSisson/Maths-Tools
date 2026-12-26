# Round 2 audit: textbooks (round2-books)

**Verdict: accept, log discrepancies. No blocker found.** Seven discrepancies, three notes.

## Blockers

None.

## Discrepancies

1. **Printed error missed.** cases.md row `O31 E2 p947` says "Agrees"; books-notes.md and catalogue 9.1 do not list it. The printed solution rejects {a,c,d} because "cd = b". The table on the same page gives cd = dc = a (confirmed on an enlarged crop). The right reason is c² = b (or d² = b). The printed final answer, {a,b} and the whole group, is right. Correction: add O31-D13 to books-notes.md and to the "other printed defects" list in the catalogues, and change the row to "Answer agrees; one printed reason is wrong (O31-D13)".
2. **Operation symbol changed.** cases.md row `C7 WE7.3 p3` writes the polygon operation as plain `+` (`<3>+<4>`, `<x>+<y>`); the book prints ⊕ (p3). Inside `<x+y-2>` the + is ordinary addition, so the two uses are confused. Correction: use ⊕ between the angle brackets. ⊕ already renders in the MP1 row.
3. **Multiplication written as the letter x.** In the C7, C8 and H7 rows of cases.md, × appears as `x`: `x_N`, `xm`, `x3`, `x4`, `x5`, `x7`, `x8`, `x10`, `x15`, `x16`, `({B,D}, x)`, `R+ under x`, `+ - x ÷`. The O15 and O31 rows use ×. In a file that also uses x as a variable, `x4` can be misread. Correction: replace by ×, with the modulus as in the O rows. Examples: C7 WE7.2, WE7.5; H7 Ex7.1 Q1, Q3, E7.4, Ex7.2 Q3, Ex7.3 Q2, Q6, Ex7.4 Q2, Activity 7.1, section 4 opening, Ex7.6 Q2, Q3; C8 WE8.1, WE8.3, WE8.11, Ex8B Q5, Q7.
4. **`^` has two meanings in cases.md.** It is a power in most rows, but the book's own operation symbol in C7 Ex7A Q1, Q3 and MP2 (`a^c`, `(a^b)^c`, `(1^2)^3`). Correction: say so in those rows, or use the symbol ∧ there.
5. **roadmap.md 2.2, powers.** "Sums, differences, products and powers may be reduced before or after" does not say that only the base may be reduced. O15 p475 gives a ≡ b implies aᵏ ≡ bᵏ, with k unchanged. Counterexample to reducing the exponent: 2⁴ = 16 ≡ 1 mod 3, but 2¹ = 2. Correction: add "for a power, reduce the base only, never the exponent".
6. **books-notes.md, C7 warnings.** "Only the order of row and column matters when the operation is not commutative" is misworded. C7 p7 says the row and column order matters only when the operation is not commutative. Correction: "The order of row and column matters only when the operation is not commutative."
7. **Page citation for table layout.** books-notes.md ("Table layout for a∗b") cites H7 p108 for row first, column second. Page 108 only says the table shows a∗b; the row and column rule is in the note on p115. Correction: cite p115 (roadmap 2.5 cites both).

## Notes (no change needed for a build)

- The C8 statement about the smallest non-cyclic group is on p11 (its tip starts on p10; books-notes.md cites p10); the repeat of the C8-D3 wording is on p14 (books-notes.md cites 13-14).
- Small printed slips not listed: C8 WE8.7a p7 cites WE8.6 where the table is from WE8.5; C8 WE8.10 p10 says "similarly" for a subgroup of order 2 beside one of order 4; O31 E2 p953 lists self-inverse elements without the identity; O31 Ex31.2B Q6 p950 has a mismatched bracket; O15 Assessment Q2 states the residue range with n although the modulus is 10; O15 Assessment Q10 mixes m and M.
- C8-D5 (Ex8B Q5b called false): Q4(b) also mentions a cyclic group, so the book may have meant that group. The folder's reading, against the rectangle's group, is correct as printed (J).

## What was checked

- All 82 pages of C7 (12), C8 (16), H7 (16), O15 (16) and O31 (22), each viewed as an image. Both pages of spec.pdf and both DG pages of the AS specification viewed: DG1 to DG6 are in both, DG7 to DG12 are A level only.
- Enlarged crops viewed for O31 p947, H7 Table 7.6 (last row does start −1, confirming H7-D2), the O15 p478 table (B∗B is printed A, confirming O15-D5), the O15 p472 working (O15-D7), and the matrix signs on H7 pp.110, 111 and 120.
- cases.md: all 258 rows compared with the page and with my own solution. A script recount gave every per-book, per-group and per-code total exactly, 258 rows, no duplicate locator.
- By script: closure, commutativity, associativity, one- and two-sided identities, inverses, Latin-square property, periods and subgroups for the finite tables and modular sets listed in C7 Ex7A Q1, Q6, Q8, Ex7B Q6, Q7, MP2 to MP4, MP7 to MP10; C8 recap tables, WE8.2, WE8.5 with its composition order, Ex8B Q8, MP1, MP7, MP11, MP12; H7 triangle-group table, the mod 15, mod 16, mod 20 and mod 36 sets and Ex7.6 Q4; O15 E5, 15.1B Q1, 15.2B Q4 and Q5, review Q5, Assessment Q5 and Q7; O31 opening table, 31.2 E2, 31.2B Q5, 31.3 E2 with its printed mapping, 31.3 E3, Assessment Q1, Q5 and Q6; the O15 large powers; the Rubik's cube order and its 10080 divisors.
- By hand: every other row, including proofs, infinite groups, matrix families and symmetry groups.
- books-notes.md row by row: every defect code checked on its page. The textbook-based statements, citations and scope labels in roadmap.md, catalogues.md, coverage.md and guide.md. Method lists were tried on the textbook entries of each kind.
- Notation: the six files rendered with the site's own Markdown library. No asterisk or tilde turned into emphasis or strikethrough, no angle-bracket text was swallowed as a tag, no stray backslash, no uneven table row. The only symbol losses are items 2 to 4.

## Not checked

- Statements that rest on exam papers, mark schemes or reports, and exam-record-current.md (other parts).
- The two research pages (O15 p479, O31 p958) were read but not solved.
- The correction register, other audit reports, first-pass folders and Git history were not opened, so I cannot say whether any item was raised before.

# MD focused audit, role: sources (md-o-sources, Opus round)

**This is a focused audit, not a full one.** It works from selected source pages back to the folder, looking for omissions and misstatements in roadmap.md and catalogues.md. The coverage statement says what was not opened.

**Result: 0 BLOCKERS, 6 DISCREPANCIES.** D1 to D3 are the ones worth fixing first.

## BLOCKERS

None.

## DISCREPANCIES

### D1. Marking expectations do not say that standard results must be derived, not quoted
**Where:** catalogues §10 (no row), MD-F6, MD-C1; roadmap §2 Stages 5 and 8.
**What is wrong:** the files present T = mlω², cos θ = g/(lω²) and u² ≥ 5gr as results to use. The only warning is a phrase in E11 ("a result quoted from memory"), and the roadmap has none.
**Source (viewed):**
- L2m p49, report 29: some candidates "simply quoted the result T = mlω²" and did not show how to get it by resolving. The L2-29(a)(ii) scheme (L2m p42) credits the radius and the horizontal resolution.
- L2m p48, report 19: candidates who quoted k = 2.5 from memory "failed to score".
- L2-15(a)(b) (L2m p23) and L1-26(a) (L1m p30) give their marks for the derivation itself.

**Correction:** add to §10: "Standard results are derived, not quoted: k = 2.5 from memory scored nothing (L2-19(c)); T = mlω² quoted without resolving was criticised (L2-29(a)(ii)); L2-15(a)(b), L1-26(a) and L2-26(b) ask for the derivation." Add "(derive it in a 'show that')" to Stages 5 and 8.
**Grade:** a discrepancy because the folder never advises quoting and E11 already names the error.

### D2. MD-C1 leaves out the scheme that uses a strict inequality for a string
**Where:** catalogues MD-C1, source cell; roadmap Stage 8, "Books differ on whether equality is allowed".
**What is wrong:** the exam evidence listed for a string or track is L1-26(a), L2-26(b) and L2-19(a), all of which allow equality. The roadmap gives only the wire (L1-13(a)) as strict. So the exam looks as if it always allows equality for a string.
**Source (viewed):** L2m p22, L2-14(b)(iii): "For complete vertical circle T > 0 at Q", giving d < 2a. Setting T = 0 gets the method mark, but the A1 then needs full justification. The question prints the strict result (legacy record). L2m p38, L2-26(b), uses R ≥ 0.
**Correction:** MD-C1: add "L2-14(b)(iii) uses the strict T > 0 (d < 2a)". Roadmap: "The schemes differ too: strict for the string on a peg (L2-14(b)(iii)) and the wire (L1-13(a)); equality for L1-26(a) and L2-26(b). Follow the sign the question prints."

### D3. Two limiting conditions in the sources are missing from the readable and lookup layers
**Where:** catalogues §4 and §5; roadmap Stages 3 and 5 and the §3 method table. A search for "break" and "lift" finds neither condition there.
**What is missing:**
- **Breaking tension, T ≤ T_max, which bounds ω or v.** Exam: L2-15(c)(i), T ≤ 16 gives ω ≤ 20, and the final mark is withheld if the inequality is not evident (L2m p23). Books: O p264 Example 2 (viewed); O p267 Ex 9.2A Q3 (viewed); case rows C7 7A-9c and O24 24.3B-13. When a string breaks, the particle moves off along the tangent (H p299, Fig. 12.11(d), viewed).
- **A particle on a string at an angle, resting on a smooth table:** N + T cos θ = mg, and it is about to lift when N = 0. This is Hodder Example 7.4 (H p163, viewed). It appears only as a printed defect (H7-1) and a case row. MD-F6 says "no other forces" and gives no alternative.

**Correction:** add two rows to the roadmap §3 table: "string breaks at a given tension → set T = T_max in the radial equation, keep the inequality" and "string at an angle, particle on a table → N + T cos θ = mg; lifts when N = 0". Add the same two as variants in MD-F6.

### D4. L1-13(a) does not belong in E7, and §10 leaves out the accepted alternative
**Where:** catalogues §9.1 E7 and §10 ("A complete-circle argument must say why"); MD-C2 ("with v > 0 stated"); correction register §F, "Not applied".
**What is wrong:** the register keeps L1-13(a) in E7 because candidates equated the lowest and highest energies, which takes the top speed as zero. The scheme credits that approach. Its "Or" route is "Use of PE at top and KE at B", then "Correct deduction including inequality", for all 3 marks (L1m p15, viewed). The report (L1m p40) says changing u = 2√(ag) to u > 2√(ag) afterwards was not accepted. The fault is the unargued inequality, which is E8, where the entry already sits. For a wire, v = 0 is the correct limiting case.
**Correction:** remove L1-13(a) from E7. In §10 and MD-C2 write "either state v > 0 at the top, or compare KE at the bottom with PE at the top and deduce the inequality; changing '=' to '>' with no argument is not accepted".

### D5. Reported errors missing from the error table
All read on the report pages (L1m pp38–41).

| Entry | What the report says | Now in the folder | Correction |
|---|---|---|---|
| L1-5, L1-10(a) | Candidates wrote mv²/r = 0.85R or F = μR but could not find R, or did not notice R = mg. For L1-5, some also tried to include mg cos θ terms. | "Difficulties" gives only the worry about mass for L1-5; E4 lists L1-10(a) but its wording does not name this error | Add "friction left in terms of R, R = mg not seen" to E4 (L1-5, L1-10(a)); add L1-5 to E2 for the extra term |
| L1-17 | Some assumed energy needed to be considered | E3 only | Add to E5 ("used where it is not needed") |
| L1-19(a) | √24.8 sometimes given as 5 instead of 4.98 | E5 only | Add to E11 (premature rounding) |

The R = mg row matters most: it is the reported failure in the flat-surface μ questions, and Stage 3 of the roadmap does not mention it.

### D6. "Constant-acceleration work earns nothing (report)" is cited to entries that do not say so
**Where:** catalogues §10, first row; roadmap Stage 6 ("is not credited").
**What is wrong:** no marks is stated for L2-10(b)(i), L2-14(b)(i) and L2-16(b)(i) (L2m pp46–47), and the C-23(a) scheme disallows the method (Cm p15). The C-12(a) report says only that a small number "tried incorrectly" (Cm p21), and the L1-6(a) report says only "unfortunately" (L1m p39). L1-32(a), where the report calls the method "not valid" (L1m p43), is left out.
**Correction:** "earns nothing: L2-10(b)(i), L2-14(b)(i), L2-16(b)(i), C-23(a) (scheme); called incorrect or invalid: C-12(a), L1-6(a), L1-32(a)".

## The Sonnet blocker fix (level of μ friction): checked and right
- **C4 p11:** the A badge is on the coefficient-of-friction Rewind box, and an A side bar starts at Ex 4B Q6.
- **C4 p23 and p26:** Mixed Q5 has the badge; Mixed Q18 (μ = 0.85) has none.
- **O p266–267:** part (b) is marked "Full A Level", with the note that μ "is an A level topic". Part (a), friction given as a force, has no flag.
- **H p161:** uses μ = 0.5 with no level label.
- **Applied in:** catalogues MD-S1, MD-F9, §7.2 and §11; roadmap Stage 3, §3 and §7; books-notes (Cambridge section). No old wording was found in roadmap.md or catalogues.md.

The other Sonnet fixes I could test against pages I viewed are also right: the L2-9(a) force-diagram row, the L2-14(a) conflict wording, the C-23 1 s.f. wording, and C-21 no longer cited for μ.

## Checked against the sources and found sound
- **Scope:** MD1–MD6 wording and level (spec p22, AS p18). Banked tracks are "extension, stretching beyond the specification" (H p167). Vectors are examined only at A level (C4 p7). KP4.2 is enough for AS (C4 p9). The elastic string on a table has no level flag in Oxford (O p268) or Cambridge (Mixed Q20, p26, which only points forward to chapter 5).
- **Conditions:** MD-F3 to F6, the MD-F7 taut condition (O p761), MD-F12 and F13, and MD-C1 to C6 against C7 KP7.3 to 7.5, H pp293–300 and O pp764–767. Strict or equal signs are attributed to the right book.
- **Oxford's statement** that the tangential component is not needed (O p764).
- **Current pack:** no entry asks a completion condition. Recomputed: C-9(a), C-12, C-13, C-16(c), C-23, C-24, C-28.
- **Disputed legacy entries:** L2-28(b)(i) is 11mg/15 upward (scheme prints 11/5); L2-9(b)(ii) prints the fraction inverted; L2-27(b) prints √30/20; L2-29(a)(ii) prints five codes for 4 marks. The report 1 paragraph about substituting v belongs to a part (c) that L2-1 lacks, as the record says.

## Coverage

**Viewed as page images**

| Source | Pages |
|---|---|
| spec.pdf, AS.pdf | 1 of 1 each |
| C.pdf | 1–16, all |
| Cm.pdf | 5–24 |
| L1m.pdf | 15, 16, 30, 31, and all reports 38–43 |
| L2m.pdf | 2, 6, 12, 21, 22, 23, 29, 37, 38, 40, 41, 42, 44, and all reports 45–49 |
| Cambridge 4 | 7, 9, 11, 14, 15, 21, 22, 23, 26, 27 |
| Cambridge 7 | 6, 9, 10, 11, 16, 23 |
| Hodder (printed) | 159, 160, 161, 163, 167, 174, 290, 293, 294, 299, 300, 307 |
| Oxford (printed) | 263, 264, 266, 267, 268, 270, 754, 760, 761, 764, 767, 772 |

**Folder text read:** roadmap.md, catalogues.md, coverage.md, guide.md, exam-record-current.md and correction-register.md in full; books-notes.md up to the start of Oxford chapter 9; exam-record-legacy.md for selected rows only; cases.md by search only.

**Not checked**
- Legacy question pages L1.pdf and L2.pdf as images (text of L2 pp1, 21 and 22 only), and the other legacy scheme pages.
- Cm pp1–4 (schemes C-1 to C-8(b)).
- All other textbook pages, including most exercises, the rest of the worked examples, and Oxford's banking pages.
- Oxford's notes in books-notes.md, and the case rows one by one.
- Counts and family totals were not recounted.
- The specification clause for Hooke's law at AS was not opened; it rests on the MC folder.

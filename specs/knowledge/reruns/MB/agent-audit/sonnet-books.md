# MB audit, books part (auditor mb-s-books, fresh context)

**Verdict: accept.** Blockers: 0. Discrepancies: 20.

Judged from full-page images of the three textbook series, against `cases.md`, `books-notes.md`, and the textbook statements in `roadmap.md`, `catalogues.md` and `coverage.md`. Answers were recomputed. Nothing in the folder was edited.

## Blockers

None. No formula, method, scope reading or family description that rests on the books was found that would change what is built or what a question may ask.

## Discrepancies

### Case rows (cases.md)

**D1. `C6 MP6-3a,b`: both numbers are slightly wrong.**
- Folder: α = 51.6°, speed 3.24.
- Recomputed: tan α = 1.5 tan 40° gives α = 51.53°; v = 4 cos α / cos 40° = 3.249. (The legacy record L1-17 already has 51.53° and 3.25.)
- Page: C6 p15–16.
- Correction: `51.5°; 3.25`. In "Asked": "show tan α = (3/2) tan 40°; speed".

**D2. `C3 3A-6 (rows)`: the diagram description is wrong.**
- Folder: "8 and 3 opposite, both orders".
- Page C3 p10: row 4 is 8 ← then 3 ← (same direction); row 5 is 3 ← then → 8 (reversed).
- The five answers are right.
- Correction: "8 → 3 both leftward; 3 leftward → 8 rightward".

**D3. `C6 WE6.6`: the angle wording gives the wrong geometry.**
- Folder: "struck to 40 m/s at 40° to original path" → 10.5 N s.
- Page C6 p10: the diagram shows the ball sent back, 40° from its line of approach, so the two velocities are 140° apart. That gives 10.54 N s. Read as a 40° deflection, the row's words give 4.11 N s.
- Row `C6 6B-9` (p13) uses the same words for a true 30° deflection (5.04 N s, correct).
- Correction for WE6.6: "sent back at 40 m/s, 40° to the line of approach (deflected 140°)".

**D4. `C3 WE3.20a,b`: the question asked is not recorded.**
- Page C3 p27–28: (a) asks for the impulse of the ball **on the ground**, **in terms of g**; (b) asks for e in surd form.
- The row gives only "≈ 4.67 N s (g = 9.8)".
- Correction: `0.4(√(3g) + √(4g)) N s, vertically down, on the ground (≈ 4.67 for g = 9.8); e = √3/2`.

**D5. `C3 MP3-11a–d`: one asked value is missing.**
- Page C3 p36, part (b): also asks for B's speed after hitting C.
- Correction: add `B: u(9 − x)/(3(3 + x)) (modulus is the speed)`.

**D6. `C6 MP6-7a,b`: wrong command word for part (a).**
- Page C6 p16–17: (a) "Find the coefficient of restitution"; only (b) is "Show that".
- Correction: "find e (≈ 0.813); show impulse ≈ 0.236u".

**D7. `O A-9a` has no row.**
- Page O p258: "Calculate the common speed of the hammer and post", 2 marks. Answer 15 m/s (6 × 20 / 8).
- Row A-9b says "uses A-9a", but that row does not exist. `books-notes` says every question number has a row, which is true, but this part has none.
- Correction: add the row.

**D8. Row `O A-9c (b in print)` has a wrong label.**
- Page O p258: the R = k(1 + 2t) part is printed as **c**. Part b is the constant-force part.
- Correction: delete "(b in print)".

**D9. Oxford page locators are one page out (12 rows).**
- `O 8.2B-3, 4, 5, 6, 7a, 7b, 8` say p246. All are on p247 (p246 holds only Q1–2).
- `O 8.2B-10` says p246–247. It is on p247.
- `O R-3, R-4, R-5, R-7, R-8` say p254. All are on p255 (p254 holds only R-1 and R-2).

### Locators in the notes, catalogue and roadmap

**D10. Cambridge page numbers (checked on the page images).**

| Statement | Folder cites | Correct | Where in the folder |
|---|---|---|---|
| "perfectly elastic" and "perfectly inelastic" | C3 p22 | p21 | catalogues §3 (two rows); books-notes conflicts table |
| e = 1 / e = 0 / kinetic-energy text | C3 p22–23 | p21–22 | books-notes formula table |
| Tip on order and signs | C3 p22 | p23 | books-notes printed warnings; catalogues §8 |
| "momentum is not conserved" (fixed wall) | C3 p26 | p25, foot (margin repeat p27) | books-notes KP3.6 row; catalogues §8; roadmap §6 |
| "away from the wall" as positive | C6 p8 | p9 | books-notes printed warnings; catalogues §8 |
| Row `C3 3C-7` | p31–32 | p32 | cases.md |

**D11. Specification page.**
- `books-notes`, scope note: "spec p20".
- The A-level extract page is printed **21**, as `catalogues` §2 and `coverage` already say.

### Statements about the books

**D12. `catalogues` §1: "Oxford groups all impulse work last".**
- Oxford 8.1 opens with impulse of a constant force and Ft = mv − mu, before conservation (O p236).
- Correction: "Oxford introduces constant-force impulse first (8.1) and returns to impulse, including variable force, last (8.3)". Make the matching change in the "Order of teaching" row of `books-notes`.

**D13. `books-notes` conflicts table: Oxford oblique sphere–sphere is "taught and set".**
- Oxford p236–250 has no theory or worked example for restitution between two spheres meeting obliquely. Plane impacts are taught; sphere cases only appear as questions (8.1B Q19, 8.3B Q4–5 and Q16–18, A-8). (p251 is not in the file.)
- `catalogues` S7 and P13 correctly say "sets".
- Correction: "set, not taught; mostly unflagged".

**D14. An Oxford printed sign slip is not flagged, and the key-point row repeats it.**
- Page O p243: u and v are signed column vectors, u points down into the plane, and the text gives e = v_y / u_y. With signed components that is negative.
- `books-notes` (Oxford, "smooth fixed plane") copies `e = v_y/u_y`.
- Correction: write `e = −v_y/u_y` (or a ratio of magnitudes) and add it to the Oxford defect list. `catalogues` P10 is not affected.

**D15. `catalogues` §5, "Show that" row: "O 8.3A-none, A-25".**
- "8.3A-none" is not an item.
- Oxford printed-result questions include 8.1B-15, 8.2B-8, 8.3B-19a, R-11, A-7b, A-13c, A-15c, A-21a and A-25.

**D16. `catalogues` §7, "Snooker or string pictures": "O R-14, A-15".**
- R-14 (O p255) has no picture; it is text only. A-15 does have one.
- Correction: replace R-14 with A-14 (the snooker-table figure, p259).

**D17. Two "textbooks only" lists name too few Oxford items.**
- S5 (vector rebound from a wall along i or j): gives only "O 8.3 Eg4". Oxford also has 8.2 Eg2, 8.2A Q6–7, 8.2B Q4–5, 8.3B Q2–3, R-8 and A-14.
- S11 (water jets): omits review Q9 (p255).
- The scope readings do not change.

**D18. String rule: a condition is missing.**
- `catalogues` P14 and `roadmap` Stage 2 say momentum of the connected bodies is conserved when a string becomes taut.
- One of the cited items is a counterexample: O 8.3B Q20(a) (p253) holds A fixed, so momentum is not conserved. The folder's own row answers it correctly.
- Correction: add "when neither end is held and no external impulse acts along the string".
- Graded as a discrepancy because P4 already states the no-external-force condition and strings are outside the named scope (S10).

**D19. Hodder "magnitude" wording appears twice.**
- `books-notes` H6-7 and `catalogues` misprints cite only key point 6 (p153).
- The same sentence is in the body text on H p126.
- Correction: "p126, p153".

**D20. Hodder discussion points without rows.**
- `cases.md` says it has a row per activity. The discussion points on H p131 (two balls dropped; second bounces), p141 (what happens to the red ball) and p143 (e = 0 and e = 1) have none. Those on p121 and p127 do.
- Low value: add the rows, or say that only some discussion points are rowed.

## Checked and found correct

- **Row counts:** 389; by book 99 / 52 / 91 / 147; the T-group table in `catalogues` §5; the per-set table in `coverage` §1 (counted by script).
- **Roadmap book counts:** T1 + T4 = 50 (23 / 15 / 12); T2 = 12; T13 = 23 (16 / 7).
- **Question and worked-example numbers** as listed in `coverage` §1.
- **Level labels:** the Cambridge A badges, Hodder "A level only" and extension, and Oxford "Full A Level" shading.
- **Legacy reprints:** all 13 matches between Cambridge mixed practice and the legacy record (`catalogues` §6) agree on data. The reuse of 8.1B Q15 as assessment Q7 is right.
- **Textbook defects:** the listed Cambridge, Hodder and Oxford defects are on the page as described, including WE3.14b, WE3.16, WE6.2, the 6A Q1d graph (33/7), Hodder p132 and key point 8, and Oxford 8.1B Q19 (e = 2), 8.2 Eg4, 8.3B Q19 and A-15(c).
- **Hodder 6.5 Q11** (snooker), recomputed by script: 6.30 cm, 1.89 cm, 2.67 cm and 0.14°.

## Coverage

**Viewed as page images:**
- Cambridge chapter 3: all 37 pages (C3a 1–31, C3b 1–6).
- Cambridge chapter 6: all 18 pages.
- Hodder chapter 6: all 35 pages (printed 120–154).
- Oxford chapter 8: all 25 supplied pages (printed 235–250 and 252–260).
- The one-page A-level specification extract: read as text for its page number and clause wording.
- Higher-resolution crop: O p253.

**Rows:** the answers in the Cambridge, Hodder and Oxford rows were recomputed against the page questions. The only wrong numbers found are in D1. Qualitative answers (explain, discuss, open activities) were judged for sense only.

**Not checked:**
- Oxford printed p251 (not in the file).
- The AS specification.
- Exam question packs, mark schemes and reports, apart from the legacy record rows needed for the reprint claim. These belong to other audit parts.
- Publishers' answer pages (not supplied).
- `correction-register.md`, other audit files and Git history (not opened, as instructed).
- Statements in `roadmap` and `catalogues` that rest only on exam evidence.

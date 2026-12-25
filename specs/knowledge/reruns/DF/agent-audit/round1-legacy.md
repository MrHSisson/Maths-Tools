# DF audit, round 1, legacy pack (auditor: round1-legacy)

Scope: `L1.pdf` and `L1m.pdf` against `exam-record-legacy.md`, and what `roadmap.md`, `catalogues.md`, `coverage.md` and `guide.md` say about them; family table counts and marks for all 46 entries. Nothing in the folder was edited except this file.

`Q p` = L1.pdf page, `S p` / `R p` = L1m.pdf scheme / report page.

## Verdict

**Accept. No blockers found in this part.** Discrepancies below.

## Blockers

None.

## Discrepancies: statements that are wrong

| # | Location | What is wrong | Source / working | Correction |
|---|---|---|---|---|
| D1 | roadmap 2.8 | L-6(a) is cited as "an unknown entry with a stable solution". L-6(a) asks to show there is **no** stable solution (x < 2). | Q p4, S p12: max of row minima 2, min of column maxima 3 | Cite C-3 only there. Put L-6 with "unknown that does not affect the answer within a given range (C-1)". |
| D2 | roadmap 4, "Contexts" | "car sales in L-16". L-16 is a computer game: a choice of car against road conditions, scored in points. No sales. | Q p11 | "cars against road conditions in a computer game" |
| D3 | roadmap 5, graph row | L-24 is listed under "poor or unscaled graph". Its report says the diagrams were correct and the wrong solution was read from them (the record says the same). | R p65 | Move L-24 out of that row. Add L-3 and L-15, which do report graph faults. |
| D4 | catalogues 7, last paragraph | "Two legacy reports" allow the booklet's ruled lines as the scale (L-4, L-6). There are three: L-7 too. | R p58, p60 (L-6 and L-7) | "Three: L-4, L-6, L-7" |
| D5 | catalogues 3, "Probability letters" | "q1, q2 (L-22)". The L-22 question prints no letters and its scheme uses p, q, 1 − p − q. q1, q2 are the record's own working letters. | Q p15, S p50 | Delete "q1, q2 (L-22)". |
| D6 | catalogues 8.1, "Zero-sum" | L-17 is listed under "'for every pair of strategies' missing". Its report only says that only the best could explain the term. | R p63 | Remove L-17 from that row, or reword the row. |
| D7 | catalogues 8.1, "Other player: expressions not set equal to the value" | L-10(b) is not an other-player question (it finds p and x). L-13(b)(ii) is missing: many did not see the need to use the value. | R p61, p62 | L-2, L-13; record L-10 under the unknown-entry work. |
| D8 | catalogues 6.3, last row | Legacy "explain or interpret in words beyond dominance and stability" is given as 5. It is 6 if L-23(c)(ii) (why the tableau is not optimal) is counted, as it should be: L-3, L-4, L-11, L-12, L-17, L-23. | Q p16 | 6 |
| D9 | catalogues 3, "Player names" | "Exam entries name two people". L-5(b) and L-16 are one person against a computer. | Q p3, p11 | "two players" |

## Discrepancies: incomplete

**catalogues 8.1 (and so roadmap 5) omits these report findings** (all checked on the page):

- L-5(a)(iii): value asked for the column player given with the row player's sign, or as 0 (R p59). The most useful omission.
- L-2, L-20: value of the game not stated (R p58, p64).
- L-3(d)(i): explanation of the column player's matrix poorly answered (R p58).
- L-4(b), L-11(b), L-15(a)(i): the reason for a play-safe strategy inadequate (R p58, p61, p63).
- L-5(a)(i): a dominance argument offered for a stable solution rarely earned more than one method mark (R p59).
- L-7(b)(ii): probabilities found below 0 or above 1; L-10(b): p = 4/3 (R p60, p61).
- L-18: axes unlabelled; mirror-image graphs with the direction of p not stated (R p64).
- Lists that are short of entries: graph row lacks L-3; "three probabilities not managed" lacks L-22; "stable-solution quantities not named" lacks L-8, L-12, L-15, L-17, which state the same expectation (R p60, p62, p63).

**Other**

- catalogues 6.2, L-6 row: the given x < 2 is missing (the C-1 row does give its range). Without it the chain cannot be set.
- catalogues and roadmap do not say that one legacy scheme credits a 2 × 3 optimum with no graph (L-25(c)(i): all three crossings solved, one chosen, S p55; report R p65 calls both routes successful). The record does say it. Legacy style only.
- roadmap 4, "Explanations carry marks of their own": does not list explaining the other player's matrix (L-3(d)(i), 2 marks).
- record, "Printed defects (all found)": more exist, all harmless. S p36 L-15(c)(i) prints a division sign where a colon is meant; R p63 L-17 prints "/?" where p is meant; S p38 L-16(c)(i) "Expected game" for "gain"; S p46 L-20(b) a stray "1" in the comment about p and 1 − p; S p47 L-21(a)(i) a comma missing in the row minima. Drop "all".
- record, L-6(c)(i) report line: the report says marks were lost for graphs that were not accurate, then asks for a clear scale; the record gives only the scale. L-7(b)(i) report line omits that booklet ruled lines were accepted.

## Checked and found right

- **27 entries, part by part** against question, scheme and report pages: matrices, givens, asks, part marks, codes and comments, report summaries, Q/S/R locators, index table. No wrong matrix entry, mark, value, strategy or locator found.
- **Maths:** every game solved independently by exact-fraction script (row minima, column maxima, saddle points, dominance, value, all optimal mixes); agrees with the record and the schemes. "Trap" crossings spot-checked. L-23: the three tied pivot tableaux match; the printed final tableau follows in two more iterations from the s or t pivot and not the u pivot.
- The 18 printed defects in the record's table are real (L-8(b)(i) zoomed).
- Play-safe tie list (L-12, L-13, L-14(b), L-20, L-26, L-27) is right. Every three-line optimum is one rising and one falling line.
- **Counts:** 27 entries, 323 marks; 26 AS (305), 1 A level (18); legacy clause counts 6, 13, 17, 18, 25, 1.
- **Family table, all 46:** A 9 / 44, B 2 / 7, C 17 / 192, D 7 / 84, E 6 / 73, F 5 / 52, total 46 / 452; current 129, legacy 323. Recounted from the part marks on the question pages of both packs. Every legacy chain row in 6.2 matches its question except the L-6 given above.
- Legacy rows of 6.3 other than the last: 17, 11, 18, 17, 4, 10, 3, 1, 3.
- DF1-DF5 AS and DF6 A level only, against AS p23 and spec pp30-31.
- coverage.md and guide.md statements about the legacy pack.

## Read and not read

- Viewed as page images: `L1.pdf` 18 of 18; `L1m.pdf` 65 of 65 (p1 blank); zooms of Q p18, S p18, p36, p46, R p63. `C.pdf` 16 of 16 (for marks and parts only); `AS.pdf` and `spec.pdf`.
- Not read: `Cm.pdf`, the textbook files, `exam-record-current.md` beyond its headings, `cases.md`, `books-notes.md`.
- Not checked: current-pack schemes, reports, clause labels and 6.3 current counts; textbook statements in roadmap and catalogues. Family, clause and demand labels are judgements; only their arithmetic and membership against the questions were checked.

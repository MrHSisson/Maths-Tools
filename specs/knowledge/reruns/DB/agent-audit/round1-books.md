# DB audit, round 1: textbooks

Scope: C2.pdf, H2a.pdf, H2b.pdf, O12.pdf against cases.md, cases-oxford.md, books-notes.md, books-notes-oxford.md and the textbook-based statements in roadmap.md and catalogues.md. Nothing in the folder was edited apart from this file; nothing was committed.

**Result: 1 blocker, 10 discrepancies.** Otherwise the recomputed rows of both case files agree with the pages.

## Blockers

### B1. Hodder Figures 2.15 (p32) and 2.22 (p37) have no Plymouth-Okehampton arc

Both figures were zoomed. Figure 2.1 and Table 2.1 do have that arc (31); the two later figures drop it (and Penzance). Four places rest on reading it as present.

| Where | Says | Should say |
|---|---|---|
| cases.md, H 2.2.5 | 18 arcs; six odd nodes, 15 pairings; 616 + 101 = 717 | 17 arcs (Figure 2.1 less Penzance and less Plymouth-Okehampton); total 585; **four** odd nodes (Barnstaple, Bude, Exeter, Taunton); pairings 70, 125, 103; closed route 585 + 70 = **655** |
| cases.md, H 2.2.6 | open, six odd; 674, ends Plymouth and Taunton | open, four odd; 585 + 35 = **620**: repeat Exeter-Taunton (ends Barnstaple and Bude) or Barnstaple-Bude (ends Exeter and Taunton) |
| roadmap 2.3, row "Ends free, six or more odd nodes" | cites H 2.2.6 and O 12.5B 6b | cite O 12.5B 6b only |
| books-notes.md defect "H37 (Ex.2.9)" and catalogues 9.2 "H p37" | the book's removed-arc list leaves out Okehampton-Plymouth | **Not a defect: delete both.** The figure has no such arc; the list, 241 and 286 are all correct |

Working: the script with the extra arc reproduces exactly 717 and 674, which shows where the folder's figures came from. Neither Hodder exercise is a six-odd case, so neither may be used as one.

## Discrepancies

**D1. Cambridge WE2.2 locator.** The example and its solution are on C3-C4, not C4-C5 (cases.md). In books-notes.md the missing-CF defect and the sentence about ticks and crossings-out cite C5; both are on C4.

**D2. books-notes.md, "C7-C8 (WE2.5) some dashes are missing" is not a real defect.** In the final table the dashes in rows F and H lie under the horizontal strike lines. Delete the row.

**D3. roadmap 2.3, "Number of visits".** "For an open route the two ends each need one more half" counts an end as a visit. The one textbook open-route count (C WE2.9, node F, answer on C14) asks how often the route *passes through* and gives 1, not 2: the start or finish is not counted. State both conventions; a question has to say which it means.

**D4. roadmap 2.4, nearest neighbour has no word on ties.** O p382 says to choose at random and rerun with the other choices, and O 12.6 Ex2 gets two different tours from one start. So an answer need not be unique. Add this.

**D5. catalogues 7, three page citations.**
- "Nearest neighbour table, columns struck, circled entries": O p382 has a start-node, tour and total table, with no struck columns. Keep C p18 only.
- "Complete network of shortest distances, polygon with all diagonals": Oxford's is on p381, not p380.
- "Pairing table: pairing, shortest route, length, total": that table is Oxford's (p375, p378). C p13 and H p30 set the pairings out as lists.

**D6. catalogues 8.2, "Kruskal is awkward on a table ... H p26".** The note on H p26 says Kruskal suits a computer less well than Prim because cycles must be checked. It says nothing about tables. Only O p366 does.

**D7. books-notes.md, Hodder table of weights.** H p22 says that the Figure 2.1 network, having no loops, multiple arcs or directed arcs, can be shown by Table 2.1. It does not say that directed networks are excluded from the definition (definitions row, and "Directed networks" in the differences table).

**D8. cases.md, H 2.1.7 (iii), "without M 270 m".** 270 m is the least length that still drains. The plain minimum connector without M is 260 m and does not drain. Say so.

**D9. Oxford islands problem (cases-oxford 12.3B 4, defect D4, catalogues 9.2).** The diagram also has a direct north shore to south shore crossing (130), which the records do not mention. The page calls the setting an inlet and speaks of "the mainland", so the shores are one node: 354 is the intended answer and the 130 crossing becomes a loop that is never bought. That loop is the main modelling point. Record it, and do not present 432 as an equally good reading. (J)

**D10. cases-oxford 12.6B 5a, "29 (BG or EF tie)".** The minimum spanning tree is unique: BG and EF (both 6) are both in it. The tie affects only the order.

## What was checked

- **Pages:** all 28 Cambridge pages, all 21 Hodder pages and all 32 Oxford pages viewed as images.
- **Figures:** Cambridge and Hodder figures zoomed where a value or arc mattered. Oxford figures and tables were read from the full-page renders (about 1,200 px wide), with extra zoom only on p365. Their weights were typed in afresh from the images and the results compared with the folder's.
- **Recomputation:** spanning trees (with counts of alternative trees), route inspection (closed, fixed-end and free-end), nearest neighbour with ties, node-deletion bounds, best cycles and best closed walks, by script or by hand for the rows of both case files, apart from explanation and drawing rows.
- **Oxford results:** all agree, including defects D1-D3, D5-D18. D14 (the upper bound example contradicting itself, with its alternative totals 31, 28, 27) is confirmed. D4 is qualified in D9 above.
- **Cambridge results:** the other listed defects checked are real, including the 93/94 total, 19 for 20, 14 for 12 and the reversed inequality on C20.
- **Hodder results:** the other rows and defects agree.
- **Counts:** rows 55, 48 and 112; worked examples 13, 9 and 13; numbered questions 40, 28 and 43.

## Not checked

- The exam packs, mark schemes, reports and both specification pages. So no exam entry ID, count, mark total or quoted report in roadmap.md or catalogues.md was verified (catalogues 3 word counts, 6, 8.1, 9.1; roadmap 4).
- The folder's "checked by script on random small networks" claims were not rerun.
- catalogues 5 (textbook question styles) was not checked example by example.
- correction-register.md, other audit reports, Git history and the excluded folders were not opened.

# DB audit round 1: legacy pack 2

Auditor: round1-legacy2 (fresh context). Part: L2.pdf, L2m.pdf, exam-record-legacy2.md, and roadmap/catalogues statements resting on them.

**Verdict: return for correction** (3 blockers, all omissions in roadmap/catalogues). The record's givens are sound: every weight and table entry for L2-1 to L2-58 matched the question pages, read by a second reader. The record's main answers all stand; its wrong side claims are in D9 to D11.

## Blockers

### B1. Six and eight odd nodes are examined in this pack, and the folder does not say so
- **Where:** roadmap 2.3 (start/finish table), section 4 and section 6 ("the current entries stay at four"); catalogues 4 (pairings row), 6 (RI and MX-2 shapes), 9.3 (number of odd nodes).
- **Source:** L2-41(a) (Q35, S46) is a closed inspection on **six** odd nodes (P, R, S, T, U, W; degrees recounted). It asks why at least three arcs are repeated, then which, given that they include one of two named arcs (7 marks). L2-38(b) (Q32, S43) is an inspection with **eight** odd nodes (complete graph on 8, every degree 7). It asks why at least four roads are repeated, then why four short roads suffice (5 marks).
- **Why it matters:** this is the boundary of what a built question may ask. A reader would cap actual inspections at four odd nodes. The "why at least k arcs must be repeated" style (k = half the number of odd nodes) is not recorded anywhere.
- **Correction:** state that legacy papers go to 6 and 8 odd nodes when a restriction or the structure removes the need to list all 15 or 105 pairings (L2-41, L2-38). Add the "at least k repeats" style.

### B2. A third way of proving a tour optimal is missing
- **Where:** roadmap 2.4 ("Upper bounds", "Lower bound by deleting a node", "Conclusions"); catalogues 4 and 6.
- **Source:** three entries prove optimality without the deletion bound.
  - L2-39(b)(ii)-(iv): any tour using one long arc is too long. Without that arc, degree-2 nodes force the arcs, leaving one cycle (5 marks).
  - L2-46(c): every Hamiltonian cycle must use an arc of length 3 (node of degree 3) and one of length 4 (otherwise there is a bottleneck). So it is at least 16 (4 marks).
  - L2-41(c): the bound is two home legs plus the spanning tree. It cannot be attained because the only minimum tree is not a path, so the answer is the next value up (5 marks).
- **Correction:** add "forced arcs / case argument" and "tree is not a path, so the bound is not attained" as examined methods, with these entries.

### B3. The ST-2 chain omits most of this pack's follow-ups
- **Where:** catalogues 6, "What the chains look like", ST-2 row; roadmap 2.2, "When the network changes". (How much a shape row must hold is a judgement. These are distinct question types, not wording.)
- **Source:** of the legacy 2 ST-2 entries, the row covers only the L2-47 and L2-55 kinds (L2-50's halving falls under the latter). Missing:
  - L2-37(c): one person cannot pass the message on, so that node must be a leaf. Method: the minimum tree of the other nodes plus that node's cheapest arc (190 + 30 = 220, recomputed).
  - L2-48(b): greatest length **outside** the connector (total minus minimum tree). L2-48(c) repeats this with a forced arc.
  - L2-53(c): alter the tree so that every node is within a set distance of the source.
  - L2-40(c): longest path inside the tree, to show a time limit holds.
  - L2-44(c): add two arcs to the tree to make a round tour, and give the tour's length.
- **Correction:** add these to the ST-2 row, and the leaf and complement rules to roadmap 2.2.

## Discrepancies

### Roadmap and catalogues
- **D1. False report attribution.** catalogues 8.1 "Fixed or free ends not handled" and roadmap 5 cite L2-32. Its report (R67) says nothing about ends. It says candidates did not take the **shortest route** between the odd nodes, in (a)(i) and (a)(iii). Move L2-32 to "Direct arc taken as the shortest path". Add L2-29 there too (R66: quickest R to W is through C). Roadmap 5's direct-road bullet needs the same.
- **D2. catalogues 8.1 lists are incomplete** (all checked on R64-R68):
  - Wrong algorithm: add L2-15.
  - No evidence of method (only the final tree shown): add L2-10.
  - Pairings wrong: add L2-26.
  - Another method in place of nearest neighbour or a tree: add L2-36 (lower bounds found instead) and L2-18 (a cycle instead of a tree).
  - Meaning of bounds not understood: add L2-4 and L2-27.
  - Edge not named (vertices listed in order instead): add L2-48.
  - No row at all: L2-7, substituting values treated as a proof for all x (worth adding to roadmap 5 too); L2-13, no route written; L2-6, tree drawn wrongly.
- **D3.** catalogues 6, "Number of times a node is passed": L2-46(d)(i)-(ii) is missing. The delay is charged per intermediate visit (6, and 15 over the whole inspection). Legacy becomes 8, all 8.
- **D4.** catalogues 6, "A change to the network or the rules": L2-4(c) is missing (one changeover forced).
- **D5.** The "unknown length" lists (roadmap 2.3, catalogues 5) omit L2-29(b)(ii), the greatest integer length of a new path.
- **D6.** catalogues 2 says "Shortest path by a named algorithm (Dijkstra)". L2-56 and L2-57 name none. L2-56 asks for an "appropriate" algorithm, not complete enumeration, with its steps described; Dijkstra is named only in the schemes.
- **D7. A source conflict is missing from 9.3.** The L2-27 report (R66) expects twice the minimum tree as the "immediate upper bound". The L2-54(d) scheme (S60) gives twice the connector M0. O p384 states it without condition. Note also that roadmap 2.4 limits the caveat to incomplete networks. On a complete table that breaks the triangle inequality, as L2-54's does (AE 90 > AD + DE 85), twice the tree bounds closed walks, not necessarily Hamiltonian cycles. A counterexample is a star of 1s with all other arcs 100: twice the tree is 6, the shortest cycle 202. (The sources do not state this condition, so treat it as a note.)
- **D8.** L2-54(b) prints its own definition of "tour": each other location once and only once. The roadmap 2.4 table of meanings has no legacy paper row, and the record row drops the definition.

### Record rows
- **D9. L2-42(a)(i), false claim.** "Ties among 2p lines may be broken either way": there is no tie. Nearest neighbour from A is unique: A E B C F G H D A. Each step has one 1p choice, or one unvisited node (F to G, H to D).
- **D10. L2-3, false claim.** "Valid alternatives (J): other shortest paths and repeat sets of the same length exist." The only 3-arc path from A to P is A E L P (E-L is the only arc joining a neighbour of A to a neighbour of P). The repeat set AE, EL, LP is unique. Delete the bullet.
- **D11. L2-36.** The nearest neighbour tour from V gives 190 or **194**, not 192 (V R M O C L V = 35+25+34+35+35+30). The report also says "colours" where the question has flavours; "Printed defects: none" misses this.
- **D12. L2-56.** (a) says "by a named algorithm" (see D6). (c) omits that the steps must be described. "Carries" omits (a) into (c): distances from A must come from (a), the others may be found by inspection.
- **D13. Missed printed defects.**
  - L2-7(d), S11: the scheme turns 13 < 2x − 1 into x < 7. It should be x > 7. The record says "none found" and repeats "x<7 and x>2" without comment. Add to catalogues 9.1.
  - L2-23, S30: the last tree sketch has no label on the Leeds node.
- **D14. L2-13(a)(i).** The row omits the scheme's condition that "Eulerian" alone is not enough (S18).
- **Note.** L2-16(c): "two parallel arcs" is not forced; a loop of length 4.5 would also work.

## Checked and found right
- All 58 entries' givens, asks, answers (re-solved by script or by hand) and Q page locators, apart from the items above.
- Report comments against R64-R68, including the ten entries with none (L2-37, 38, 39, 41, 45, 47, 49, 53, 54, 56).
- The record's other claimed printed defects, including L2-19's drawing and L2-45's 41 for 39.
- Each L2 entry sits in exactly one family. All counts and marks in the catalogues 6 table agree by script with the marks stated in the three records (141 entries, 1305 marks).
- Legacy 2 word counts are close enough for "approximate".

## Not checked
- The current and legacy 1 sources, and their record rows (only their mark figures were used).
- Textbook statements, apart from O p384. Specification wording.
- cases files, books-notes files. Scheme mark codes were compared by eye, not audited code by code a second time.
- Not opened: correction-register.md, other agent-audit files, DB-networks, first-pass folders, Git history.

All 50 pages of L2.pdf and all 68 pages of L2m.pdf (page 1 blank) were viewed as images. Nothing in this part is unread.

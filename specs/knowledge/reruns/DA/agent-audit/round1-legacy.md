# DA audit, round 1, legacy part

Auditor: round1-legacy (fresh context). Scope: `L1.pdf`, `L1m.pdf`, `exam-record-legacy.md`, and the statements in `roadmap.md` and `catalogues.md` that rest on legacy entries. Nothing was edited or committed apart from this file. Grading follows the addendum of `audit-criteria.md`.

**Verdict: return for correction.** 2 blockers, both in the synthesis layer (roadmap and catalogues). The legacy record itself has no blocker.

## Blockers

### B1. "Adjacency matrix" is given only in its square form

- **Where:** roadmap 2.6; catalogues F-20; catalogues section 3 row "adjacency matrix"; catalogues section 7 row "0/1 or count matrix".
- **Wrong:** all describe a vertex-by-vertex matrix, symmetric for an undirected graph. L-1, L-4, L-5, L-9 and L-26 use the words "adjacency matrix" for a rectangular table with one set as rows and the other as columns. L-1 (5 by 5), L-4 (6 by 6), L-5, L-9 and L-26 (5 by 5) are not symmetric, and their graphs are undirected. The vocabulary and representation rows leave all five out.
- **Effect:** a matrix question built from F-20 for a bipartite graph would take a different shape from what was examined. "Not symmetric, so directed" would also be false for these tables.
- **Source:** `L1.pdf` pp.1, 4, 7, 18; `L1m.pdf` pp.2, 5, 6, 9, 27. catalogues section 5 and cases.md already mention a reduced bipartite matrix for the textbooks.
- **Fix:** add the two-set (reduced) form to 2.6 and F-20: rows are one set, columns the other; it need not be square or symmetric. Limit the symmetry sentence to the full vertex-by-vertex matrix. Add L-1, L-4, L-5, L-9, L-26 to the section 3 and section 7 rows, and L-4 and L-26 to the "Two-column bipartite drawing" row.

### B2. Ways of showing a graph is not Hamiltonian are incomplete, and the bipartite cycle fact is missing

- **Where:** roadmap 2.8 (bullet on showing "not Hamiltonian") and the section 3 table row "Is it Hamiltonian"; catalogues section 4.
- **Wrong:** the only arguments given are a vertex of degree 0 or 1, and an edge whose removal disconnects the graph. The legacy pack examines two others:
  - **Parity in a bipartite graph.** L-48(c) asks why every cycle uses an even number of edges; L-48(d) deduces that a graph on 3 + 4 vertices has no Hamiltonian cycle. The fact "every cycle in a bipartite graph has even length" appears nowhere in roadmap or catalogues. F-14 covers only complete bipartite graphs, and this graph is not complete.
  - **A vertex whose removal disconnects the graph.** L-47(c)(ii) uses it (after deleting two edges). The same feature is why graph E in L-39(b) is not Hamiltonian.
- **Source:** `L1.pdf` pp.27, 31, 32; `L1m.pdf` pp.36, 41, 43; report p58.
- **Fix:** add both arguments to 2.8 and the section 3 row. Add a fact row for the bipartite cycle parity (and its consequence for unequal or odd vertex totals), citing L-48.

## Discrepancies (log and tidy; none reopens the topic)

| # | Location | What is wrong | Source | Correction |
|---|---|---|---|---|
| D1 | catalogues 8.1, L-45(b) row | "Only one edge-pair spotted as isomorphic, or none" garbles the report. The part compares three spanning trees with two given trees; the report says only the best spotted the isomorphic pairs. | `L1m.pdf` p58 | "Only the strongest matched the trees to the given isomorphic trees." |
| D2 | catalogues 8.1, L-14 | The same report point is in two rows ("Example asked, definition given…" and "Definition given when an example was asked…"). | p55 | Merge. |
| D3 | catalogues 8.1, L-19(a)(ii) row | "not given as an inequality" is not in the report, which says only that the part was beyond nearly all. | p56 | Reword. |
| D4 | catalogues 8.1 | Report points missing: visit counts per vertex, L-10(c) and L-18(c); least Hamiltonian and Eulerian lengths rarely right, L-22(b)(c); the common wrong answer in L-25(a)(ii); L-27(b) (wrong base total, one repeated edge left out, new odd vertices not seen); link between parts missed, L-30; few correct sketches, L-32(b)(iii). | pp54, 56, 57 | Add rows. |
| D5 | roadmap 5 item 2; catalogues 8.1 first legacy row | "odd vertices" is shown as an error on the L-8 report alone. Schemes of L-18(a), L-20(a), L-24(a)(i), L-31(a)(ii) and L-33(b)(i) give the mark for that phrase. | `L1m.pdf` pp.20, 21, 26, 31, 32 | Say it was criticised on L-8(b)(ii), where the oddness of each degree had to be stated, and is accepted elsewhere. |
| D6 | exam-record-legacy L-57, printed defect | "then 2–5 and 4–7 are not edges": both are edges of the drawn cube (the entry lists them). They are cube edges that join no switching pair under the scheme's map. | `L1.pdf` p36; `L1m.pdf` p52 | Reword. |
| D7 | catalogues section 6 demand table | "Eulerian" includes "used", but L-7, L-27 and L-47 (odd vertices drive the route) are left out while other route entries are in. "Bipartite" leaves out L-41, whose graph the report identifies as K_{3,3}. | pp7, 28, 41; report p58 | Add, or narrow the tag definition and recount. |
| D8 | catalogues F-11 | Exam column says "none found", but L-41(d) is the K_{n/2,n/2} Eulerian condition in disguise (F-14 already cites L-41 this way). | `L1m.pdf` p38 | Cite L-41(d). |
| D9 | catalogues section 3 | Exam-use cells for "simple" list current entries only (legacy L-11, L-12, L-37, L-38, L-40, L-43, L-50, L-54 use it); "complete graph" leaves out L-15(b) and L-16(b). | `L1.pdf` | Add. |

## What was confirmed

- **All 59 entries re-solved** (scripts for spanning trees, postman pairings, shortest paths, cycle and path counts, degree and graph enumeration), mostly before the record was opened; the uniqueness and count claims were run afterwards. Givens, weights, edges, marks, mark codes, answers and report summaries in the record agree with the pages, apart from D6.
- **Counts:** 59 entries; 424 marks; 52 with a report and the 7 without; all question, scheme and report page locators; legacy family membership and family marks in catalogues section 6.
- **Printed defects:** the listed legacy defects are real. The missing lines in the L-59 question figure and the L-38, L-41 and L-58 scheme figures were checked at high resolution and on the embedded images, so they are not rendering effects. L-26's missing link, the L-49 extra edge and non-edge, and the L-57(b) failed map also hold. No further defect that changes an answer was found.
- **Claims re-computed:** L-13 (46 is the simple-graph maximum; 53 is impossible there), L-14 (88), L-11, L-19 and L-21 (one simple graph each), L-45 (11 spanning trees, three qualify), L-49 (one Hamiltonian cycle), L-58 (one K_{3,3}), L-59 (72, and 20 as drawn).

## Checked and not checked

- **Viewed:** every page of `L1.pdf` (37) and `L1m.pdf` (59; p1 blank), with zooms of doubtful figures and contact sheets of the embedded scheme figures.
- **Read:** `exam-record-legacy.md` whole; `roadmap.md`, `catalogues.md`, `coverage.md`, `guide.md` whole.
- **Not checked:** current-pack, textbook and specification statements (other auditors' parts), including whether the textbooks already print the B2 arguments; whether the current pack uses the two-set matrix; `cases.md` and `books-notes.md` beyond text searches.
- **Not opened:** `correction-register.md`, other audit reports, Git history, the first-pass and older topic folders.

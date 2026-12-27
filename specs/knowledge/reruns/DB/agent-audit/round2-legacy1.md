# DB round 2 audit: legacy pack 1

Part: L1.pdf (60 pages), L1m.pdf (96 pages), exam-record-legacy1.md, and the statements in roadmap.md and catalogues.md that rest on them. Fresh context. Nothing else in the folder was changed.

**Verdict: return for correction.** 1 blocker (a missing condition), 12 discrepancies. No worked answer in the record is wrong.

Page references as in the record: Q = question page, S = scheme page, R = report page.

## Blocker

**B1. L1-25: the "repeated edges allowed" condition is not enough; loops must be excluded too.**
- Where: catalogues section 9.1, "A wording point, not a defect"; the Note in the L1-25 entry.
- Wrong: both say that because the question says "graph", repeated edges are allowed and the largest minimum tree is 60, and that a built question must say which it means (repeated edges, or a simple graph). A graph that is free to have repeated edges is normally free to have loops, and roadmap 2.1 itself says an arc may join a node to itself (C-11).
- Working, by exhaustive placing of 8, 10, 10, 11, 13, 17, 17, 18 on five vertices:

| Allowed | Largest minimum tree | Can it be 53? |
|---|---:|---|
| Simple graph | 46 | no |
| Repeated edges, no loops | 60 | yes |
| Repeated edges and loops | 65 (8, 10, 10, 11 as loops; tree 13 + 17 + 17 + 18) | yes |

- Why it matters: 65 is the answer the report (R p91) calls almost universal and wrong. A question built to the present note ("repeated edges allowed") would mark a defensible 65 wrong.
- Correction: "The scheme's 60 needs repeated edges allowed and loops not allowed (J). With loops it would be 65; on a simple graph 46. A built question must state both." Change both places.
- Grading note: borderline. It is a blocker because the line gives the condition for building the question, and that condition is incomplete.

## Discrepancies

**D1. L1-26, unlisted printed defect (Q p25).** The question calls the nearest neighbour tour ACDEBA a "unique minimum" tour. At x = 8 it is 72, but ABDECA is 14 + 15 + 14 + 16 + 12 = 71. It is the unique nearest neighbour result, not the minimum. The answers x = 8 and 72 stand. Add it to the entry, its defect list and catalogues 9.1. The entry also says "costs"; the page says distances.

**D2. L1-41, unlisted printed defect (S p62, checked at higher zoom).** For LONL the scheme prints legs 35, 40, 25 beside 95. L to O is 30; 30 + 40 + 25 = 95. The printed legs add to 100. The total is right.

**D3. Catalogues 9.1, weaker lower bound row.** It lists only L2 entries. L1-52(b) (34 and 31, S p76), L1-54(d) (21, S p79) and L1-56(b) (650, S p80) also print twice the shortest arc beside the two-arc bound. Add them. L1-57 has its own row.

**D4. Catalogues section 4, "a lower bound that equals a tour's length" row, and roadmap 2.4.** L1-54 (25 = 25) and L1-56 (745 = 745; the scheme's main answer to (c) is 745, S p80) are missing. L1-56 matters more, because it asks for the conclusion.

**D5. Catalogues 8.1, "A wrong arc taken into the tree, or a cycle made".** Only current entries are listed. The legacy reports say it often: L1-21 (eighth or ninth edge), L1-27 (eighth), L1-32 (sixth or seventh; BC missed), L1-37 (seventh and eighth; BC), L1-39 (FH), L1-56 (wrong tree), L1-58 (tree expected to make a cycle).

**D6. Catalogues 8.1 has no row for two route inspection errors.**
- Distances between odd nodes worked out wrongly: L1-8 (fewer than half right), L1-14, L1-17, L1-22, L1-34. The nearest row covers only "direct arc taken as the shortest path", which these reports do not say.
- Odd nodes misidentified: L1-6 (three or five found), L1-37 (six found).
- Also absent: shortest-distance tables filled in wrongly (L1-43, L1-60), and treating a later part as unrelated to the earlier work (L1-54(e), L1-58(b)).

**D7. Catalogues 8.1, entries missing from existing rows.**

| Row | Add |
|---|---|
| Order of arcs not shown | L1-7 (small minority), L1-9(c)(i), L1-42 (tree only, no working) |
| Tree left unlabelled | L1-7, L1-37 |
| Visit counts wrong | L1-14 (2 given for 3) |
| No route written | L1-45 (right pairing, no matching route found) |
| Another method in place of a tree | L1-5 (a tour of the remaining places), L1-15 (a route), L1-33 (tours without the deleted place) |
| Order hidden in table working | L1-28, L1-36 |
| Meaning of bounds not understood | L1-36, L1-38, L1-41, L1-47, L1-49 |

**D8. Catalogues 8.1, "Visit counts wrong (several reports tie this to ignoring the repeats)".** In this pack two do: L1-6 directly and L1-40 by its advice. L1-1 blames not using degree ÷ 2; L1-8 and L1-22 give no cause. Say "two reports", unless legacy 2 adds more.

**D9. Roadmap 2.4, "Classical and practical".** L1-43(b) also completes a table of shortest times for a journey visiting each city at least once, then runs nearest neighbour and a lower bound on it. It is missing from the list. It does not ask for the real route, so cite it for the first two steps only.

**D10. Roadmap 2.4, terms table, "Legacy papers" row.** It gives L2-54(b) as the paper that prints "once". L1-3, L1-12, L1-16, L1-38(a) and L1-56 also say each other place is visited once, and L1-43(b) says at least once. The row reads as if legacy wording were nearly always open.

**D11. Catalogues section 6, TSP-3 chain row, "values of given directed cycles, or give a cycle (L1-20, 36, 41)".** L1-28(a) asks for an example of a tour (2 marks) and is missing.

**D12. Roadmap 2.4, "might, not must, be improvable".** L1-33(a)(iii) accepts "can" (S p48), because a smaller tour is already known from (a)(i). Add the exception: "can" is right once a shorter tour has been found.

Trivial, no action needed: L1-49(c), the scheme's sketch has text printed over one edge (S p74); L1-40(c), the scheme allows totals from 16 to 21 for the method mark (S p62), not recorded.

## Checked and found right

- All 59 solvable entries solved independently by script from weights I typed from the page images: network totals, tree lengths and orders, number of minimum trees, every pairing, open-route answers, visit counts, nearest neighbour tours, deletion bounds, and the record's "own search" minima. All agree.
- L1-22: the diagram is missing from both files.
- Scheme disagreements L1-43(b)(ii) (8¼, not 8⅓) and L1-57 (104, not 103) are real. The other listed printed defects are on the pages. L1-19's "last 5" can be read as correct (the last five of the six marks), so it is arguable.
- Every Report paragraph compared with R pp87-96: fair summaries, no invented claims.
- 60 entries, 608 marks. Each L1 entry is in exactly one family.
- Vocabulary counts for legacy 1 all reproduce (0, 2, 34, 53, 19, 0, 83, 0, 19/12).
- L1 citations in the section 6 demand table, the chain rows (except D11) and the roadmap rules for changed networks, fixed and free ends, visit counts, bounds and counting hold.

## Coverage

- Viewed as images: L1.pdf pp1-60 and L1m.pdf pp1-96, two pages to an image, with closer views where a value was in doubt.
- Read in full: exam-record-legacy1.md, roadmap.md, catalogues.md, coverage.md, guide.md, audit-criteria.md.
- Not checked: statements resting on the current pack, legacy pack 2 or the textbooks; family totals that combine packs (only L1 membership was checked); the case files and book notes.
- Not opened: correction-register.md, other reports in agent-audit/, Git history, first-pass folders.

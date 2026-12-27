# DB check final1: changed lines, condensed.md and chapter-ends.md

Checked: the passages changed by cc55408d and 079b826c in this folder (not agent-audit/) and in api/_knowledgeTopics.ts; all of condensed.md; all of chapter-ends.md. Page letters: C (Cambridge), H and O as in catalogues.md. "C-n question p" is a PDF page of the current questions file; Cm = current scheme and report; L1, L1m, L2, L2m = legacy questions and schemes (PDF pages).

**Result: 0 BLOCKER, 14 DISCREPANCY.**

## BLOCKER

None found.

## DISCREPANCY

| # | Where | What is wrong | Source or working | Suggested correction |
|---|---|---|---|---|
| D1 | condensed.md, "Cover every arc and return" ("then use the length") | Wrong for C-10. Its part (b) must use the street total, 2250 m, not the length of the walk | C-10 question p9; Cm pp9, 23 | "then use the length, or in C-10 the street total" |
| D2 | condensed.md, "Join everything" ("see that 'all joined, directly or not' means a minimum spanning tree") | Does not fit C-2, which names the spanning tree of least total length outright | C-2 question p2 | Add "C-2 names the tree" |
| D3 | condensed.md, opening definition of a family | A family is "one idea a student has to use", but One-markers is grouped by size, not by idea (C-4 is a bounds idea) | C-4 question p3 | Say One-markers is the exception |
| D4 | chapter-ends.md, Oxford ("Key point boxes run through both") | Only 12.5 has a Key point box in its reasoning half. 12.3, 12.4 and 12.6 have only the Strategy box there | O pp363, 371, 377, 389 | "Key point boxes are in the first half; only 12.5 has one in the second" |
| D5 | chapter-ends.md, "What this changes" (no weights, "judged by visit counts (C M2.6, H 2.4.5)") | True of C M2.6 only. H 2.4.5 is judged by the orders of the nodes and at most two repeated arcs | H pp40-41 | Give the two reasons separately |
| D6 | chapter-ends.md, Cambridge checklist ("The algorithm steps are not repeated") | True of Kruskal and Prim. The steps for the lower bound by deleting a node are repeated in full | C p23 | "Kruskal's and Prim's steps are not repeated; the lower-bound steps are" |
| D7 | chapter-ends.md, Mixed Practice 2 question 11 | Does not say that both totals are printed (107 undirected, 150 for all), though question 3's row says "total given" | C p27 | Add "totals given" |
| D8 | catalogues.md section 6, RI-2 current | Does not say that C-8(a) prints a start time (7:00 pm) and wants a clock time to the nearest minute. Chain 13 in chains.md gives both | C-8 question p7 | Add the start time and the accuracy |
| D9 | catalogues.md section 6, TSP-2 current ("with stops") | Does not say that the time per stop (30 minutes) is printed; the MX-2 row does say this for C-19 | C-13 question p12 | "with a printed 30-minute stop at each place" |
| D10 | catalogues.md section 6, ST-2 current ("one free new path") | C-14(c) offers two possible paths, of which only one can be built, so the student must choose | C-14 question p13 | "one of two possible new paths, free" |
| D11 | catalogues.md section 6, RI-1 current | Leaves out the printed fuel available (4.5 litres, C-6) and the printed 25 m limit (C-10). They are only implied by "enough fuel or not" and "a rule". The chains give both | C-6 question p5; C-10 question p9 | Name both limits |
| D12 | catalogues.md section 6, demand row "Conversion ... or comparison with a limit" (16) | L2-4 is missing if L2-36 and L2-54 belong: L2-4(a)(ii) also prints a figure the answer must be under (85 minutes). C-23(c) compares with a 52-minute target and is only in the bounds row (J) | L2 pp4, 30, 47 | Add L2-4 (7 legacy, 17 in all) and decide on C-23, or limit the row to "a limit in the context" |
| D13 | exam-record-legacy2.md, L2-16(c) ("two parallel pairs, 4 with 4.5 and 5 with 6") | The drawing shows 5 with 6.5. There is no arc of length 6 | L2m p22, viewed enlarged; L2 p15 lists the lengths | "5 with 6.5" |
| D14 | catalogues.md line 5 and roadmap.md introduction | Both still say chains.md is "not yet written". The new status lines in the same files say it was written, checked and fixed | The files themselves | Delete the words |

D8 to D11 are missing givens. None would make a chain unanswerable, because chains.md holds the full givens; they matter only to someone building from section 6 alone.

## Checked and right

**condensed.md**
- By script: 20 chains, 21 current networks questions, each in exactly one family. Titles and marks match chains.md. The legacy groups match chains.md. Every one of the 108 other DB legacy entries is accounted for once. L2-19 and L2-43 are graph questions and are rightly left out.
- On the pages: every mark total, all one-mark parts of current questions, the notes on chain 19 and C-16, and the textbook references given for the families.

**chapter-ends.md**
- Page numbers, exercise counts, order of sections and key points, openings, the 12 Mixed Practice 2 questions, Hodder 2.4's 7 questions, the family tallies, Hodder p42, and Oxford's exercise pages and "where it reaches further" are right, apart from D4 to D7.

**catalogues.md section 6, current rows**
- Every printed given in the current rows was compared with its question page. Totals printed: C-6, 8, 10, 11, 19. Not printed: C-20, C-22. C-7 prints two totals and no rate. The banned links in C-3 and C-16 are not in the tree (recomputed).

**chains.md and styles.md changes**
- C-7 report wording, C-8 finish time, and To settle rows 6 and 9 agree with the scheme pages.
- L1-19: (a)(i) does not ask for the order, (b) names no start; 137 and 307 + 38 = 345 agree.
- L1-59(a)(ii) asks for the length and every vertex's visits, not a route. The other visit-count entries (L1-1, 6, 8, 14, 22, 40) are right.
- Lower-bound arcs, recomputed: a tour in L1-16 (33), L1-33 (130) and L1-49 (165); not a tour in L1-3 (52), L1-12 (100) and L2-10 (95). The first five ask for a sketch and a comment; L2-10(b)(ii) asks only for an explanation.
- Route inspection has one pair of odd nodes in L2-3, 7, 12, 17 and 21, and three pairings in others, as the new wording says.
- Some nearest neighbour tables depend on direction: L1-20, L1-41, L2-1, L2-4, L2-36.

**Legacy records and RI-3**
- L1-42 has ten vertices, A to J. L1-55 prints x < 13. L2-7 prints x > 0.5 and asks for no value or range of x.
- L2-16(c), by trying every graph: 4, 5, 8 is the only tree of total 17; 4.5 must be a parallel arc or a loop, and so must at least one of 6.5 and 7.

**Status lines**
- api/_knowledgeTopics.ts: the ids `condensed` and `chapter-ends` match files that exist. The status lines there and in the records were true when written. They need updating after this check.

## What was read, and what was not

- **Every page viewed as an image:** the Cambridge chapter, the current questions, the current scheme and report, the Hodder pages (printed 22 to 42) and the Oxford sections (printed 360 to 391).
- **Legacy pages viewed as images:** L1 pp1, 3, 6, 8, 13, 15, 17, 20, 21, 23, 28, 33, 36, 40, 41, 42, 49, 55, 59. L1m pp27, 28. L2 pp1, 4, 6, 9, 12, 15, 30, 39, 40, 46, 47. L2m pp4, 10, 18, 22, 23, 27, 40.
- **Searched in the text layer only:** the rest of L1 and L2, for printed limits, prices and rates (used for D12). A limit shown only in a picture would be missed.
- **Not read:** the other L1m and L2m pages, the legacy examiner reports, the specification and the AS file. No changed claim checked here rests on them, except that legacy entries listed in condensed.md were matched with chains.md by script and not reopened.
- **Not checked:** unchanged lines of the changed files; the legacy column of section 6 beyond L1-55 and L2-7; the correction register's account of what earlier reports said, because those reports were not to be opened.

# DB changed-lines check 1 (lines1)

Scope: every line changed by commit dba5099e under specs/knowledge/reruns/DB/ (agent-audit/ left out) and in api/_knowledgeTopics.ts. Nothing was edited. No other audit report was opened.

**Result: 2 blockers, 7 discrepancies.** Both blockers are givens still missing from a current chain row in catalogues section 6. That is the kind of fault round 2 raised on the MX-2 row, and both need only a short addition. Everything else in the changed lines agrees with its page or script, apart from the discrepancies below.

## Blockers

| # | Where | What is wrong | Source | Suggested correction |
|---|---|---|---|---|
| B1 | catalogues 6, MX-2 (C-19) | The row now says the minimum connector is printed, but not that the **network total is printed** as well (1465 m). Rows RI-1 and RI-2 say this for every entry, and RI-1 notes that finding an unprinted total has its own mark (C-20). A reader would take the total to be unprinted and build a longer first part. The row also omits the **one minute spent at each sign**, without which the two return times are not close | C p18 (total), C p19 (one minute a sign); Cm p15: none of the five marks in (a) is for the total | "route inspection turned into a time (network total printed); ... a comparison of the two return times, with a stated time spent at each place visited" |
| B2 | catalogues 6, ST-3 (C-7) | The row says the cost of removing the links left out is estimated "from a printed total length of all the links". That is not enough to do it. The question also prints the **total cost of removing all the links**, and no cost per km. The first mark is for working out that average cost | C p6 (b): 14.6 km and £87,600; Cm p6 (b) M1 | "from the printed total length of all the links and the printed cost of removing all of them (no rate is given)" |

## Discrepancies

| # | Where | What is wrong | Source or working | Suggested correction |
|---|---|---|---|---|
| D1 | correction-register, round 2, current B1 | Says the other current rows were checked for printed values that change what is asked. The check missed C-7's printed cost and C-19's own network total | B1, B2 above | amend when B1 and B2 are fixed |
| D2 | catalogues 6, RI-1 (C-10) | "a rule on lamp spacing" does not say that the number of lamps counted (91) is given | C p9 (b) | add "with the number of lamps given" |
| D3 | catalogues 6, RI-3 (L2-7) | "x is never fixed or bounded", but the question prints x > 0.5, and (c) sets x = 10, as the row itself says | L2 p6 | "no value or range of x is asked for; x > 0.5 is given" |
| D4 | catalogues 6, RI-3 (L1-55) | The printed condition x < 13 on the unknown road is not mentioned. It is what makes the direct road the one to repeat | L1 p55 | add "with a printed upper limit on it" |
| D5 | exam-record-legacy2, L2-16(c) | "The arcs lighter than 8 must all lie on the three vertices that 4 and 5 join" is not always so: 4 and 5 may share no vertex. The conclusion (at least one of 6.5 and 7 is parallel or a loop) still holds; in that case both are | script over every loop-free placing: 648 valid graphs with 4 and 5 sharing a vertex, 96 with them apart (arc 4 held in one place); fewest parallel among 6.5 and 7 is 1 | "each arc lighter than 8 must join vertices already joined by 4 and 5" |
| D6 | catalogues 6, demand row "Conversion ... or comparison with a limit" (10, 4, 14) | L2-45 is counted for a limit of 50 meters, but L2-54(b) (a tour under 270 miles) and L2-36 (only one total under 175 minutes) are the same kind of demand and are left out (J) | L2 p47, p30 | add both (10, 6, 16), or say why not |
| D7 | roadmap 2.5, "judge a claim or limit (C-6, C-19)" | C-19(c)(i) asks students to show that two times are about equal; it is not a claim or a limit to judge | C p19 | "judge a limit (C-6) or show that two times are close (C-19)" |

## Checked and correct

- **Current pack.** C-21 table: six of 15 pairs missing, one with a dash and five with no cell. C-22 asterisks. Network total printed in C-6, C-8, C-10 and C-11, not in C-20 or C-22. "Fully justify" in C-6, C-10 and C-20, not C-22(b). C-8(b), C-11(b)(c), C-14(a), C-16 order of parts. C-13 and C-19 nearest neighbour steps are all direct arcs. C-23(c) scheme wording.
- **By script.** C-19: arcs total 1465, tree 510; deleting A on the shortest-distance network gives 615, and the least closed walk is 615. C-14(c): 19 becomes 15 with A-D or with A-F, and AB is dropped. C-12: 29 to 28.5. C-23: 53 and 50.
- **Legacy 1.** L1-25: largest minimum tree 46 (simple), 60 (repeated edges, no loops), 65 (loops too); 53 impossible only on a simple graph. L1-26: 72 against 71 at x = 8. L1-41: printed legs 35, 40, 25; the first is 30. L1-54 and L1-56: bounds meet. L1-33(a)(iii) "can" allowed. Weaker bound shown in L1-52(b), L1-54(d), L1-56(b). "Once" in L1-3, 12, 16, 38(a), 56; "at least once" in L1-43(b).
- **Legacy 2.** L2-5(a)(ii) prints "can be improved". L2-7(d) special case. L2-10(b)(ii): three single nodes, four or two in the other cases. L2-12: 20 against 19. L2-15: all eight vertices after five arcs, in three pieces. L2-16(c) and L2-19 drawings. L2-28(c). L2-31 report rule. L2-32(b): 57 with nothing repeated, ends C and F. L2-49(b): four trees of 25. Weaker bound entries. "Chinese postperson": 6. One-way row: 11 entries.
- **Error rows (8.1) and roadmap 5.** Every entry added was compared with its report paragraph. All supported.
- **Textbooks.** C p2, p3, p15, p20, p22, p23, p25; H p33, p40, p41; O p378, p379, p381, p388, p390, p391. H 2.2.7: six odd nodes, 83 + 18 = 101. H 2.4.5(d): extra arcs by finish are B 1, D 2, E 2, F 2, A 3, so the listed finishes are complete. "Minimum connector" on C p20 and p23, and the missing "complete" on O p381, are real.
- **Status and counts.** Round 2 totals (2 blockers; 13 + 12 + 17 + 11 = 53) agree across guide, coverage and register. The reader status line matched the folder at that commit; it and the similar lines will need changing once chains.md is finished.

## Coverage

Viewed as page images: C p5-7, 9, 10, 13, 15, 18-22; Cm p6, 15, 20; L1 p24, 25, 41; L1m p37, 48, 62, 76, 79, 80; L2 p3, 6, 9, 11, 15, 16, 18, 19, 21, 24-26, 42; L2m p6, 8, 10-12, 14, 15, 21, 22, 25, 26, 29, 35, 60; and the textbook pages above.

Read from the text layer only, not as images: the rest of Cm; the report pages of L1m and L2m; the other L1, L1m, L2 and L2m pages behind a changed line. These are prose or typed tables.

Not checked: lines the commit did not change; chains.md and styles.md; the statement in exam-record-current's status line about what the second audit found, which rests on a report I did not open; O p361, p366 and p376, cited in changed rows but not for the changed words.

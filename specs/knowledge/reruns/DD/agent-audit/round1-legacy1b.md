# DD audit, round 1: legacy set 1, second half (L-29 to L-60)

Auditor: `round1-legacy1b`, fresh context. Nothing edited except this file; nothing committed.

**Verdict: return for correction (1 blocker).** The 32 records themselves held up: no wrong answer, mark total, level total or page locator found. The blocker is in the roadmap's summary of formulating.

## Blockers

### B1. roadmap.md section 2.2: the percentage rule is false

- **What it says.** A percentage of the total is taken of the sum of all the variables, not of one of them. The wording table also gives L-60 as an example of x ≥ 0.4(x + y + z).
- **Why it is wrong.** The "total" is the total of whatever quantity the percentage is about. It can leave variables out, or weight them.
  - L-49 (Q p51, S p94): the second condition takes 60% of two of the three variables (z ≤ 0.6(x + y)).
  - L-60 (Q p62, S p112): the 40% is of plants used, and each variable uses a different number, so the total is 6x + 8y + 12z and the result is z ≥ 2x + y, not 3x ≥ 2y + 2z or any form of x ≥ 0.4(x + y + z).
  - L-2, L-15, L-24 (from their record rows only) also use weighted totals.
- **Effect.** A question or worked answer built from the rule would formulate a share of resources wrongly.
- **Correction.** "The total is the total of the thing the percentage refers to. Add what each variable it covers contributes to that thing. It may cover only some variables (L-49) or weight them (L-2, L-15, L-24, L-60)." Give the weighted form its own table row and take L-60 out of the x + y + z row.

## Discrepancies

### roadmap.md

| # | Location | Finding | Correction |
|---|---|---|---|
| D1 | 2.2 table, "at least twice as many" row | Cites L-33 and L-48. L-33 has no such wording (it has "more than" and a percentage, Q p36); L-48 is a drawn graph with no wording (Q p51). | Cite L-33 in the "more than" row, keep L-48 only as the reversed-ratio report, and cite an entry that uses the wording (L-28, C-4). |
| D2 | 2.2 table | Missing wordings: "at least 50% more of y than x" giving 2y ≥ 3x (L-40, Q p43); "at least half as many" giving 2y ≥ x (L-42, Q p45). | Add both. |
| D3 | 2.4 "both must end with the values of the variables and of the objective" | Not so. L-32(a), L-55(a), L-54(b), L-38(d), L-59(b) ask for, and credit, the value alone (S p64, p104, p103, p74, p111). | "Give what the question asks: often the value alone, sometimes the point too." |
| D4 | 2.5 list of "several optima, ask for all or how many" | L-44 asks for one combination and any one of three scores (Q p48, S p86). L-42(e) asks for both combinations and is missing (Q p46). | Swap L-44 for L-42 (also in catalogues 6 features). |
| D5 | 2.10 "'All positive' is wrong" | Mathematically fair, but the schemes of L-45, L-56 and L-58 print "all positive" / "all +ve" as the accepted statement (S p87, p106, p110) and the L-58 report uses "positive" (R p125). | Keep "non-negative" as the model wording and say some legacy schemes accept "all positive". |
| D6 | 4 "Answers without working" | L-37 and L-50 are cited as saying what a bare answer earns. Each prints only a special case for one particular wrong answer (S p72, p97). The record says no scheme for L-29 to L-60 states such a rule. | Remove L-37 and L-50, or call them special cases for wrong answers. |
| D7 | 5 table, "Initial tableau" row (and catalogues 8, "Slack variables missing, no tableau, sign errors") | L-30's report is about inequalities read from a tableau (wrong sign, slacks left in), not about building a tableau (R p121). | Move L-30 to the "strict signs, equations or slacks where inequalities are asked" row, where it is missing. |

### catalogues.md

| # | Location | Finding | Correction |
|---|---|---|---|
| D8 | 6, F1 typical chain "variables, objective, inequalities" | **Closest call to a blocker.** Six of the ten F1 entries have no objective and no variable-defining step: the variables are given and the ask is a set number of simplified inequalities (L-33, L-49, L-60 viewed; L-2, L-15, L-24 from records). The row describes the current style (C-4, C-6, C-14) and M-31 only. | Show two variants. Make sure chains.md keeps them apart. |
| D9 | 6 features, "Second objective (13)" (and roadmap 2.6) | L-32, L-54 and L-55 each optimise two or three objectives on one region and are not listed. | Add them; count at least 16. |
| D10 | 6 features, "Objective line named or used (21)" | L-40(d) names the objective line (Q p44). | Add; 22. |
| D11 | 6 features, "Show that or justify (26)" | L-40(a) asks for a reason for each constraint (Q p43). | Add; 27. |
| D12 | 6 features, "Tableau printed in the question (19)" | L-51 prints both an initial and a final tableau (Q p54-55). | Add; 20. |
| D13 | 7, "Graph, region given: lines and vertices labelled" | Not true of L-32, L-54 (no line or vertex labels at all), L-48 (two points on lines) or L-55 (one point) (Q p35, p51, p57, p58). Labelling them would change the reverse task. | "Lines and vertices are often unlabelled; some figures mark one or two points (L-48, L-55), others name them (C-7, M-16)." |
| D14 | 3 vocabulary | Slack letters r, s, t are missing, though L-36, L-39, L-43, L-45, L-47 print or use r. No entry for "objective row" and its names: "top row" (schemes), "profit row" (L-43, L-53 reports), "cost line" (L-56, L-58 reports). | Add. |
| D15 | 8 error lists | Entries missing from rows that exist: no or wrong objective line: L-31, L-59. Scale or line: L-42 (2y = x), L-44 (scales). Wrong vertex: L-48, L-54. Wrong pivot: L-34, L-36, L-39. Strict or wrong sign: L-56. | Add (R p122-125). |

### Missing report warnings (not in roadmap or catalogues)

| # | Warning | Source |
|---|---|---|
| D16 | Counting integer points on an optimal edge: off-by-one and other wrong counts (160 for 161; 2, 1 and 40 for 41). | L-37, L-50; R p123-124 |
| D17 | Do not rely on axis intercepts: the scale or grid may not allow it; lines that do not cross the axes need practice. | L-31, L-35; R p122 (also absent from the L-31 record) |
| D18 | Reports advise the largest negative column "for the minimum number of passes" and say the various pivot orders all reach the solution. The first claim is not general (L-47, z first, takes three), so record it as advice, not fact. | L-41, L-43, L-47; R p123-124 |
| D19 | Accepted working differs between reports: integer-row working not penalised (L-51, L-53, L-56, L-58), while L-29 and L-39 say pivot-to-1 with fractions did better and L-30 says unusual tableau layouts did worst. Worth a line under "Where sources differ". | R p121, p123-125 |
| D20 | Could not show the substitution that reduces three variables to two. | L-44; R p124 |

### exam-record-legacy1b.md

| # | Entry | Finding | Correction |
|---|---|---|---|
| D21 | L-47 report line | The report speaks of a negative **coefficient** for a slack variable (an objective-row entry), not "a slack with a negative value" (R p124). | Reword. |
| D22 | Index, L-53 and L-58 clauses | Tagged DD3 only, though both need final values read from the tableau, which L-41 and L-47 count as DD4. | Tag DD3, DD4 (catalogues 2.1 DD4 counts move by two). |
| D23 | L-30 report line | Omits the warning about unusual tableau layouts (see D19). | Add. |

## Checked and confirmed

- **Solved from the question pages before reading the folder:** all 32 entries. Simplex by exact-fraction script (L-29, 30, 34, 36, 39, 41, 43, 45, 47, 53, 56, 58; every pivot order for 41, 43, 45, 47, 53, 58); graph, formulation and game entries by hand. All answers agree with the records.
- **Claimed printed defects, all real:** L-33 strict signs; L-37 60 for 600, missing line, swapped part marks; L-39 sign in the final top row; L-42 ambiguity (scheme £594, stricter reading £588); L-43, L-51, L-58 award sums; L-45 wrong r and s entries (recomputed); L-49 garbled inequality; L-52 sample point; L-53 value 20 for 0; L-54 boundary drawn at x = 2.5 (300 dpi); L-60 2/3 for 2/5 (zoomed).
- Index: 32 entries, 400 marks; AS 19 (240), A 13 (160). With legacy1a: 35 (442) and 25 (324), matching catalogues 2.3.
- Family membership of my 32 entries in catalogues 6 is consistent (3 F1, 4 F2, 1 F3, 10 F4, 1 F5, 12 S1, 1 S8).

## Coverage

- **Viewed as images:** `L1.pdf` pp30-62 (all, 90 dpi); `L1m.pdf` pp58-112 and 121-125 (all, 90 dpi). Zooms: `L1.pdf` pp51, 57; `L1m.pdf` pp100, 101, 112.
- **Read:** exam-record-legacy1b.md, roadmap.md, catalogues.md, coverage.md, guide.md (all in full).
- **Records only, pages not viewed:** L-2, L-15, L-24, C-4, C-5, C-6, C-7, C-14, M-16, M-31 (opening portions, used for B1, D8, D13).
- **Not checked:** statements resting on L-1 to L-28, C or M entries or textbooks, except as above; cases and books notes files; `L1.pdf` pp1-29, the other `L1m.pdf` pages and all other sources. Feature counts in catalogues 6 were checked only for my entries. Not opened: correction-register.md, other audit reports, Git history.

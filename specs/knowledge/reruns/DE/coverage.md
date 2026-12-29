# DE coverage

Status: two agent audit rounds, an agent chain check and a later independent audit (1 blocker, 10 discrepancies, applied). No person has approved it.

## Sources read by the record builders

| Source | Pages | Read by | Unread |
|---|---|---|---|
| AS.pdf (7366, printed pp22-23), spec.pdf (7367, printed p30) | 2 + 1 | current record, synthesis | none |
| C.pdf, Cm.pdf (current questions; schemes and reports) | 24 + 21 | current record | none |
| L1.pdf, L1m.pdf (legacy questions; schemes and reports) | 49 + 69 | legacy record | none |
| C5, H4, O13, O29 (textbook extracts) | 21 + 17 + 22 + 20 = 80 | books record | none; no extract has answers |

Limits recorded by the builders are in each record's last section.

## What the synthesis itself viewed

- All three specification pages.
- C5 pp2-5, 9-13, 16; H4 pp1, 2, 5, 6, 11, 12, 16, 17; O13 pp2-5, 10, 11, 16, 17; O29 pp2, 3, 8, 14.
- C.pdf pp8, 15, 20, 23; Cm.pdf pp10, 19-21; L1.pdf pp31, 32, 34, 39, 41, 47; L1m.pdf pp48, 61.

All other statements about entries and textbook rows rest on the evidence files.

## Counts (by script)

| Count | Result |
|---|---|
| Current entries | 17, of which 16 DE with 85 marks on the paper (C-17 is DB, 3 marks) |
| Legacy entries | 33, 463 marks |
| cases.md | 147 rows: C5 36, H4 34, O13 43, O29 34; every row is in at least one style |
| Families and action codes | catalogues §6 (the coding is judgement) |

## Tests of the general rules (synthesis)

Scripts built random activity networks of 2 to 8 activities, with whole and fractional durations, many ties, several critical paths and several end activities. A rule that passed is supported by these cases, not proved.

| Rule tested | Result |
|---|---|
| T = longest route; float = T − longest route through the activity; critical activities = those on a critical path | no failure in 60 000 networks |
| Critical paths = start-to-end chains of critical activities with each earliest finish equal to the next earliest start | no failure |
| "Every start-to-end chain of critical activities is a critical path" | false (14 872 of 60 000) |
| Critical durations sum to T exactly when there is one critical path | no failure |
| One activity longer by k: T rises by max(0, k − float); which paths are then critical | no failure |
| One activity shorter by k: saving = min(k, T − longest route avoiding it) | no failure |
| Two increases: at least the larger single effect, at most their total | no failure |
| Two increases: rise = larger single effect; rise at most the sum of single effects; delays within floats are harmless | each false |
| New precedence with a wait, after a finish or after a start | formulas in roadmap §3.5: no failure in 49 060 cases |
| Removing a precedence never raises T; an implied arc changes no time | no failure |
| Free choice of each start inside its window obeys precedence | false |

Resource tests used 9 000 networks of 3 to 6 activities with exact search over every priority order, workers per activity 1 to 3.

| Rule tested | Result |
|---|---|
| Time with n workers is at least max(T, work ÷ n) | no failure; not attained in 2 115 |
| Least workers to finish in T is at least ⌈work ÷ T⌉ and the forced-overlap peak | no failure; the largest of these and the biggest single need was too low in 1 790 |
| The least peak within T is the smaller of the earliest-start and latest-start peaks | false |
| Fewer workers than the earliest-start peak forces a delay | false (1 662 of 5 410) |
| "Start whenever free, most urgent first" is optimal | false (262) |
| Two one-person workers: time = max(T, total ÷ 2); one takes a critical path, the other the rest | both false |
| Splitting never helps | false (613 of 4 962, whole-number durations) |
| One worker, one person per activity: time = sum of durations | no failure |

Speeding up: "cut everything, then relax the dearest first" (one order of H4's approach) was not cheapest in 68 of 17 596 cases. Cutting the cheapest way one unit at a time was not beaten in the random cases but is beaten by a five-activity example built by hand and checked by script: A (4), then M (4) and C (6); D (4) after M and B (6); A, M and D may each lose 2 at costs 10, 1 and 10 a unit; target 8. Unit-by-unit costs 42; the cheapest is 40.

Also rechecked by script: L-25 (scheme wrong, £91 000 is least) and C-14(c)(ii) (66 days).

The staffing statement (a histogram never above n means n interchangeable workers suffice) is an argument, not a test: take activities in order of start; at each start enough workers are free.

## Audit round 1

What each auditor read and did not check is stated at the end of its report in [agent-audit/](agent-audit/). The fixer re-viewed only the pages behind the findings.

## Audit round 2

What each auditor read and did not check is stated at the end of its report in [agent-audit/](agent-audit/). The fixer re-viewed only the pages behind the findings and ran two extra scripts (implied arcs in the record entries; O29 29.2 Ex 1c by exhaustive search).

## Chain check

One auditor, chains.md and styles.md: all pages of C.pdf, Cm.pdf, L1.pdf, L1m.pdf and the specification pages; textbook chapters not opened ([report](agent-audit/round-chains.md)). The fixer re-viewed only the pages behind the findings.

## By clause

Every clause DE1 to DE6 has textbook rows and current and legacy entries (catalogues §2).

## Not done

- The fixes from audit round 2 and the chain check had a changed-lines check by an agent. A later independent audit checked the current chains, legacy allocations and timing rules; it did not solve all 147 textbook cases or re-view every legacy diagram, and its findings are applied. No check or approval by a person.
- roadmap, catalogues, cases and the exam records were not part of the chain check.
- The first-pass drafts and Git history were not opened.

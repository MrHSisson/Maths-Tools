# DE audit, round 2: legacy part (de-a2-legacy)

Fresh-context audit of exam-record-legacy.md against L1.pdf and L1m.pdf, and of every statement in roadmap.md, catalogues.md and condensed.md that rests on it. No other audit report, correction register or Git history was opened. "S p" = L1m.pdf page, "Q p" = L1.pdf page.

## Verdict: accept. 0 blockers, 13 discrepancies

## Blockers

None. All 33 networks, times, floats, critical paths and final answers in the record are right, and the legacy-based statements about scope, method and examining style hold.

## Discrepancies

### Rules and summaries (roadmap, catalogues, condensed)

1. **roadmap §3.1, implied predecessors.** It says implied predecessors appear in "some printed textbook lists and one network". Exam networks do it too: arcs implied by others are drawn in L-1 (B-F), L-2 (A-E, B-G, C-G, G-L), L-9 (G-J) and L-23 (B-F), and L-27's table lists I for L although J covers it. It matters for "complete the precedence table": the L-1(b) scheme answer for F is B, C with no bracket (S p2), while L-23(a) brackets the B (S p44). Suggested: add these entries, and say that a table read from a diagram lists every activity with an arc drawn into the box. The L-1 entry should also carry the note that L-23 has.
2. **roadmap §3.6, start rule for Gantt charts.** It says to start bars "as the question says" and gives no default (§3.7 does for histograms). Four legacy questions state no rule: L-19(d), L-21(c), L-26(c), L-31(d). The three printed scheme charts (L-19, L-21, L-26) use earliest starts with floats after the bar. Suggested: add that default. The L-31 entry should note that no rule is stated.
3. **catalogues §8, L-18 cited for "the joint effect of two overruns missed".** The L-18 report (S p67) says only that many failed (d) and (e), and that some succeeded by amending the figure. Part (d) has a single overrun. Suggested: cite L-2 only, and give L-18 its own wording.
4. **catalogues §8, errors in the reports with no row.**
   - Unknown duration: a large number did not use latest finish minus earliest start (L-4(d), S p64).
   - Float: a few could not calculate or identify it (L-5(b)(ii), S p64; L-16(e), S p67).
   - Gantt charts drawn inaccurately, or start and finish times not clear (L-19, L-21, L-23, S p68).
5. **catalogues §8, "missing one of several" critical paths.** L-12 is missing: its report says some gave only one path of two (S p67). The L-12 report summary in the record leaves this out as well.
6. **condensed, legacy-only list is incomplete.** Not listed:
   - which activities could overrun by k with no effect: L-20(c), L-32(e);
   - rescheduling to meet a worker limit with the finish time unchanged: L-28(c), L-33(d) (L-29(g) is listed only as an allocation);
   - the one activity with float above a given value: L-18(c);
   - explain how critical activities are recognised: L-17(d)(ii).
   I compared these with the current entries' descriptions in condensed.md and catalogues §6, not with the current pages.
7. **catalogues §7, network row, "watch for".** It mentions absent arrowheads but not wrong ones. L-18 prints the J-M and L-M arrows backwards and draws no K-M arc (Q p31).

### Record rows

8. **L-19, "Scheme network agrees" is wrong for one box.** The scheme prints F as 10, 4, 13 (S p37, zoomed). F's latest finish is 22, as the record's own times say; 13 would give a float of −1, against the scheme's own answer F in (c). Add to the entry and to the defects summary.
9. **L-26, "Scheme network agrees" holds for the values only.** The scheme draws only the crossing lines E-H and F-G. The E-G and F-H arcs are missing (S p48), and both are in the question figure (Q p41).
10. **L-27, missing scheme links.** The list (B-D, D-E, E-F, J-K) should also have J-L (S p50).
11. **L-33 (a), mark codes.** The record gives A1 to "Sca" and A3 to "single start and finish". The printed column is offset (S p62): the first M1 has no note and "Sca" sits above the A1. Everywhere else in the pack SCA goes with a method mark, so the likely reading (J) is M1 Sca; A1 single start and finish; A3 less 1 per error. Record the pairing as uncertain. The "Special conditions" table also has no row for this Sca, though it says that parts not listed print no condition.
12. **L-33, scheme defect not recorded.** The activity-on-node network leaves G unconnected to the finish node (S p62), although "single start and finish" earns a mark.
13. **L-18, effect of the missing K-M arc not stated.** Read literally, K would have float 4, so (c) would have two answers (D and K) instead of one. That supports the record's reading that K precedes M.

## Printed defects checked and confirmed real

L-5 B/D interchange; L-11 label; L-12 report part letter; L-15 wording; L-17 missing B-F arc; L-18 arrows and missing arc; L-19 chart and stray report text; L-20 axis label; L-21 chart; L-24 codes adding to 5; L-25 cost; L-26 chart; L-27 K box and chart; L-28 I box and wording of (c); L-29 C box and chart; L-30 codes and part label; L-31 missing H-I line and no chart; L-32 order of H and J, and codes.

L-25 recomputed over every combination of reductions: the least time is 24 weeks and the least cost for it is £91 000. The scheme's plan (B 2, J 1, K 1) gives 25 weeks.

## What was checked

- **Pages:** all 49 of L1.pdf and all 69 of L1m.pdf as images. Zoomed: Q p31 and p38; S p11, p37, p39, p48, p50, p58.
- **Networks:** all 33 transcribed by me from the pages before opening the entries, then compared by script: durations, predecessors, both times, floats, finish time and critical paths. No difference (L-4's activity N compared by eye).
- **Marks:** part marks in the record sum to each total; 33 totals sum to 463, also from the question text.
- **Changes:** L-2, 4, 8, 10, 12, 17, 18, 19, 25, 27 and 30 recomputed; all agree.
- **Limited workers:** exact search without splitting for L-1, 3, 5, 9, 11, 15, 20, 21, 23, 26, 28, 29, 31, 32 and 33; all agree. L-33(d) has exactly one schedule.
- **Histograms:** heights compared for all 11 histogram questions, including the latest-start one (L-7).
- **Schemes and reports:** each table row and report summary read against its page; page locators checked.
- **Catalogues §6 legacy side:** family marks (80, 21, 108, 254), action-code counts, the §2 clause counts and every sequence recounted; correct. One order slip: L-33(b) asks the time before the critical activities.

## What was not checked

- Bar-by-bar measurement of the scheme charts; they were compared by eye.
- The smallest figures in the L-27 and L-31 scheme networks: legible only against computed values.
- Statements resting on the current pack or the textbooks, except where a legacy entry is also cited.
- The random-network tests in coverage.md were not re-run.

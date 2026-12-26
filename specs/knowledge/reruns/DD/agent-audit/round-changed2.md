# DD: check of the lines changed since the exam chains were written

Scope: `git diff 701e306d HEAD` on this folder, without agent-audit. Fresh-context agent; nothing edited except this file, nothing committed.

**Result: no blocker remains in the changed lines. 6 discrepancies.** No chain row checked lacks a given or an ask that a builder needs.

## Blockers

None.

## Discrepancies

| ID | Where | What is wrong | Source or working | Suggested correction |
|---|---|---|---|---|
| D1 | chains.md and styles.md, status lines | "audited twice by agents" is not true of these two files. They were first written after both audit rounds and have had one check (the three round-chains reports) | The coverage.md lines removed in this diff, written after round 2, say both files "are not written"; coverage.md, "Chain check" | "written by one agent; checked once by agents; latest fixes being rechecked" |
| D2 | roadmap.md line 5 | Still says of chains.md and styles.md "neither is checked yet", against its own status line | coverage.md, "Chain check" | Delete the clause |
| D3 | roadmap.md 2.6, M-25(d) | "sure to be unique if the new line passes through the new vertex": any new red line passes through its own new vertex, so read literally this is not the condition. The new vertex must be a pair of whole numbers | Integer search: at 7300 red bricks the vertex is (35 2/3, 18 2/3) and (35, 20), (36, 19), (37, 18) all use the least total of 55; at 7500 the vertex is (35, 20) and it is the only plan | "sure to be unique if the new vertex is a pair of whole numbers". The rest of the line, and the catalogues section 9 row, are right |
| D4 | chains.md, To settle row 4 | Chain 17 is missing: the last mark of C-11(a) asks for the non-negativity conditions by name | `Cm.pdf` p9 | Add chain 17. The suggested choice already covers it |
| D5 | styles.md, Formulate from words, "Shared" | "variables stand for numbers of items" fails for C-11(a), which is listed under it; its variables are probabilities and a game value. The "Differences" line says only that it is a game | `C.pdf` p12 | "variables stand for numbers of items (probabilities in C-11)" |
| D6 | guide.md line 36 | Run-on sentence ("on the changed lines, the findings of that check are applied") | Reading | Join with "and" |

D1 and D2 are about what has been checked, so they are worth fixing first. None of the six changes what would be built.

## What holds

**Chain rows, catalogues section 6.** Every changed row was compared with the question pages of the entries it names.

| Row | Result |
|---|---|
| F2 | Holds, including M-16 (problem printed, lines numbered, vertices lettered, two equations given, other vertices given) and C-7 |
| F3 | Holds; C-16 is 10 of 14 marks graph theory |
| F4 | Holds; C-9 draws nothing, C-12 starts from a printed line; the listed follow-ups are on the pages |
| F5 | Holds; all five follow-ups confirmed (L-4(c), L-21(b)(iv), M-7(b)(v), M-19(c)(iii), M-22(e)) |
| F6 | Holds; the range of the coefficient is a step, not an ask |
| S1 | Holds; each list of entries (read back, slacks, part-filled, explain the pivot, slack meanings, other endings) matches the pages |
| S2 | Holds; all four tableaux are printed whole, and the slack asks are split correctly between L-7, L-27, M-11 and M-23 |
| S3, S4, S5, S6, S7, S8 | Hold |

By script, each row names only entries of its own family (S2 also names M-28, and says why), and the entry counts agree with the lists.

**chains.md.** Chain 7(c), 9(b)(i) to (iii), 14(c)(ii), the set-ups of chains 7, 8 and 11, the C-6 and C-9 report notes, L-4(c), L-45 and L-51 match question, scheme and report. Both L-51 tableaux were compared entry by entry. The corrected L-45 r and s entries were rederived by hand from the two constraints.

**To settle.** Row 4 is right apart from D4. Row 7 (strict signs) and row 8 (region mark) match the schemes of every question they name.

**Working back one iteration.** The rule (reciprocal of the entry under the variable that has just left the basis) held in all 9536 random pivots. The "row's own slack" version failed in 1104 of 3918 later iterations, so "it need not be" is right. The printed example (1/6, so 6) is right, and its question does say first iteration.

**M-25(d).** A least total of 55 needs 7201 to 7500 red bricks. 7201 to 7400 allow other plans; 7401 to 7500 give only (35, 20). The catalogues row is exact.

**styles.md.** The new style "Explain or justify part of the model": every part and mark is right, and the six legacy parts all say "show that". The C-11 part labels, the grid types, the added current parts, the list of 11 reduced-variable entries and the M-26(b) wording are right.

**Other changed lines.** The equality row (C4 WE4.4, MP4 Q11), the line-error row (L-6, L-14, L-17, L-26), "resources by product", the L-39 report page and k > 0 in C4 WE4.7b are right.

## What was checked and what was not

- Viewed as page images: `C.pdf` all 22; `Cm.pdf` all 24; `L1.pdf` all 62; `L2.pdf` all 37; `L1m.pdf` pp86, 87, 97, 98, 113, 117, 120, 122, 123; `L2m.pdf` pp44, 45; C4 PDF pp5, 9, 10, 28, 29.
- Not viewed: the other legacy scheme and report pages, the rest of C4, H3, O14, O30, and the specification pages. No changed line rests on them, except that the S7 remark that both final slacks of M-38 are 0 was checked by solving, not from its scheme.
- Not repeated: the pivot counts quoted in coverage.md (a smaller run of my own agrees), and the gradient short cut test, whose lines changed only by the k > 0 note.
- Not rechecked: the AS and A level labels, and the counts coverage.md and correction-register.md quote about earlier rounds.
- Outside the instructions: the one-line Git log of this folder (commit titles and dates) was listed once, although only the named diff was allowed. No old version was opened and no finding rests on it.
- Other audit reports: headings and a few matching lines of round-changed.md and the round-chains reports were seen in a search, after the page checks were finished. No finding rests on them.
- Unchanged lines were read for context only.

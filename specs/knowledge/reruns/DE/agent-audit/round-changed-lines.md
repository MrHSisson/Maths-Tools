# Changed-lines check: c040074, e9a354c, da7c203, d6dd0af, 7f2a838

Fresh checker, changed lines only. Nothing committed; only this file written.

**Result: no blocker. Five discrepancies.**

## Discrepancies

- **D1. DE roadmap.md §3.5, "Unknown duration".** "cutting it may lower T or leave it critical" misses a case. With a second critical path that avoids the activity, cutting it leaves T unchanged and the activity is no longer critical. Suggest: "cutting it may lower T, or leave T unchanged with the activity no longer critical". The shortening row it points to is right.
- **D2. DE condensed.md (opening paragraph) and roadmap.md line 5.** "chains.md is not yet written" and "once written" are stale: chains.md exists.
- **D3. DB catalogues.md line 103.** The open-route fix is incomplete. "Ends prescribed: count the nodes of wrong parity ... and halve" lacks "at least" (roadmap now says at least half).
- **D4. DB chains.md, L2-22(c).** The note "38 + 2 × 9 = 56 allowed" now sits with the M1. On the scheme page (L2m pp28–29) the italic notes sit above the code they annotate, which points to the A1F. Suggest leaving it unattached, as the legacy record does, or moving it to the A1F. This reading rests on layout.
- **D5 (very minor). DE roadmap.md, same paragraph.** "its LF was set by its own duration" is loose: LF depends on the duration only through T.

## Checked and passing

**DB (7f2a838, d6dd0af), against rendered scheme pages**
- chains.md lines: L1-3(e), L1-5, L1-10, L1-22, L1-23, L1-30, L1-40, L1-44, L1-45, L1-59, L2-32, L2-48.
- L2-11(c) order; L2-22 figures (attribution in D4).
- Exam record: L2-32.
- Roadmap open-route lower bounds (by reasoning); the four-node counterexample; "complete network of shortest distances" wording in catalogues, guide and roadmap.

**DF (d6dd0af)**
- chains.md L-2(c) mark dependency (L1m p5); the exam record agrees.

**DE (c040074, da7c203)**
- Scripted: action-code counts; implied arcs in the exam-record networks; the networks without a single last activity; the C-6(b) and C-15 numbers.
- Catalogue rows DE1–DE4 and the errors table; current report wording (C-2, C-5, C-7, C-8, C-9, C-14); AS header.
- Legacy notes on L-1, L-18, L-19, L-23, L-26, L-27, L-29, L-30, L-31, L-33 and the other changed legacy lines, against question, scheme or report pages.
- books-notes, cases and roadmap book claims: O13 pp2, 3, 11, 14, 18; O29 pp8, 9, 10, 14, 17, 18; C5 pp3, 9, 12, 20; H4 p11.
- O29-D2 by exhaustive search (chain B-D-F-H in order, other activities unsplit, starts no earlier than shown, 8 workers): minimum 32 days with shown latest finishes, 32 with them 1 day later, 29 with them 2 days later. The row is correct.

**e9a354c**
- manifest.json: the 10 listed files present in the source folder match by size and hash. The other 26 (HTML and MD) are not there, so were not checked.

No source PDF needed was missing.

## Not checked

- Process claims in status lines, PATCH_NOTES and api/_knowledgeTopics.ts (rounds run, "no blocker", DC rechecks): they depend on agent-audit/ files I was not to open.
- The test change in e9a354c was not run.
- Printed scheme charts for L-19, L-21, L-26 (legacy scheme pages 38, 42, 49); O29 p19; C-16 question page (record givens used).
- Unchanged lines.

## Disclosure

A folder-wide search of mine printed one line from another agent-audit file (the books audit's O29-D2 finding) and the status line of correction-register.md. My O29 search had already run and returned its result before this. I opened neither file.

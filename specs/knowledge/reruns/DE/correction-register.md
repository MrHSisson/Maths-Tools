# DE correction register

Status: two agent audit rounds, an agent chain check and a later independent audit (1 blocker, 10 discrepancies, applied). No person has approved it.

Source errors and disagreements that affect how this topic is used. Full lists: [current record](exam-record-current.md), [legacy record](exam-record-legacy.md), [book notes](books-notes.md).

## Source errors to apply

| ID | Where | Problem | What to use | Checked |
|---|---|---|---|---|
| S1 | L-25(c) scheme | its cuts (B 2, J 1, K 1; £79 000) leave a path of 25 weeks, not 24; K is called non-critical but is critical | A 1, B 2, J 1, K 1: 24 weeks, £91 000 | every combination tried by script (record and synthesis) |
| S2 | L-32(f)(ii) scheme | withdrawn: the list divides activities between workers and need not be in time order; H still precedes J | allocation feasible | later independent audit, question and scheme pages viewed |
| S3 | L-18 question and scheme figures | arrows into M point backwards and no arc K to M is drawn, though K's latest finish treats K as preceding M | M follows J, K and L | question page viewed |
| S4 | L-19(d), L-21(c), L-26(c), L-27(e), L-29(e) scheme charts | the printed Gantt chart does not match the scheme's own network | the network values | legacy record |
| S5 | L-28(c) scheme | "F and G back 4 days" is misleading | F moved 6 days and G 4 days, or D moved 4 days | legacy record |
| S6 | C-6 | paper gives (b) 2 marks (total 3); scheme 3 marks (total 4) | unresolved; quote both | current record |
| S7 | C-14(c)(i) | scheme asks for a critical path on the bottom row; report says not necessary | do not require it | report page viewed |
| S8 | C-15(c)(ii) | the latest switch-on time depends on whether the food is needed when serving starts or ends; only the latter is credited (J) | state the needed time when reusing | current record |
| S9 | scheme and report numbering, current pack | 6 and 7 are swapped against the paper | follow the paper | report page viewed |
| S10 | O13 p17 Review Q3 | an arc (D to H) is missing | add it | books record |
| S11 | C5 pp2, 16 | says arcs represent events | arcs show precedence | p2 and p16 viewed |
| S12 | C5 p5; O13 pp10, 16; O29 p2 | says the critical activities (or a sequence of them) form a critical path | true only along arcs with earliest finish equal to next earliest start; counterexample in roadmap §3.4 | pages viewed; script |
| S13 | H4 p12 Ex 4.6 | calls 4 the smallest possible workforce; 6 are needed | a lower bound | page viewed |
| S14 | O29 pp8-9 Ex 1c | 32 days with 8 workers is not shown to be least: once E may run to day 21 (latest finishes 2 days later), 29 days works | do not quote as a minimum | exhaustive search |
| S15 | O29 p10 29.2A Q2b | implies splitting is needed to reach 11 workers | 11 is reachable unsplit | books record |
| S16 | O29 Gantt-only questions (pp8-10, 19) | no precedences shown; answers depend on unstated rules | give a network or table as well | books record |
| S17 | L-5(d) scheme chart | says B and D may be interchanged; they cannot (E needs B and starts at day 8) | only I and H swap | scheme page viewed |
| S18 | L-17 scheme network | the arc from B to F is missing | F follows B | scheme and question pages viewed |
| S19 | L-27 scheme network | K's latest finish appears as 8½ (poor glyphs); no lines B to D, D to E, E to F, J to K or J to L | 9½; take the links from the question's table | scheme page zoomed |
| S20 | L-28 scheme network | I printed as 14 and 28 | ES 28, LF 30 | scheme page viewed |
| S21 | L-29 scheme network | C's earliest start printed as 5 | 1 | scheme page viewed |
| S22 | O29 p19 assessment Q6c | 8 workers cannot finish in 90 minutes within the float boxes shown | a longer time, which depends on precedences not shown | chart viewed; exhaustive search |
| S23 | L-19 scheme network | F's latest finish printed as 13 | 22 | scheme page viewed |
| S24 | L-26 scheme network | the arcs E-G and F-H are missing | as in the question figure | question and scheme pages viewed |
| S25 | L-33 scheme network | G is not joined to the finish node | G is an end activity | scheme page viewed |
| S26 | O13 p18 Research | histogram omits F from its fourth column | F covers all of A, B and C | page viewed |

## Audit round 1 and fixes

Three fresh auditors (current, legacy, books): no blockers; listed discrepancies 11, 12 and 7, and one uncounted minor note in the books report. Reports are in [agent-audit/](agent-audit/). Every finding was checked against its source page and applied; none was rejected. Notes on how:

- Current 1: the cropped-figures row was removed (pages 2, 8, 14 and 15 re-viewed at 200 dpi, 9 and 10 at 90 dpi). Current 2: the row now says the apostrophe is overprinted, not missing. Current 8: the current column of catalogues §2 is now counted from the record's clause index, so DE5 and DE2 changed as well as DE3 and DE4.
- Legacy 1-12: applied; new scheme defects are S17 to S21.
- Books 1-7 and the minor locator note: applied; O29-D5 is S22 (rechecked by exhaustive search).

The round 1 fixes were then read in round 2.

## Audit round 2 and fixes

Three fresh auditors: no blockers; 14 current, 13 legacy and 10 book discrepancies, plus a minor note in the books report and an order slip (L-33(b)) in the legacy report's coverage. Every finding was checked against its source page or by script and applied; none was rejected. Notes:

- Implied predecessors (legacy 1, books D2): a script over every record entry also found three implied arcs in current C-1; included.
- Books D6: rechecked by exhaustive search (none with latest finishes as shown or 1 day later; 29 days once they move 2).
- Books D1: the unknown-duration rule now states its condition; C-13 is described separately.
- The round 2 fixes have not been checked by another agent.

## Chain check and fixes

One fresh auditor checked chains.md and styles.md against every question, scheme, report and specification page, not the textbooks: no blockers, 9 discrepancies ([report](agent-audit/round-chains.md)). Every finding was checked against its source page and applied; none was rejected. Notes:

- 3 and 4: the same kind of given was also added to L-32(f). L-21 is worded as its question is (it does not say "alone").
- 8: the lines B to D, D to E and E to F are also not visible in the scheme network, as the legacy record already said; S19 and the chain warning now list them.
- Of the two optional notes, the L-18 one is applied; the one on To settle 4 (excused arrows) is not.
- These fixes have not been checked by another agent.

## Later independent audit (29 Dec 2026)

Reviewed main at 9a0a20d3. Each point was checked against its page before applying; B1's figures were recomputed by script.

- **B1 (blocker), roadmap 3.5:** a late start had been excluded from moving earlier latest finishes. A wait after the predecessors and a fixed earliest clock time are now separate cases.
- **D1, D2:** two book calculations were wrongly called faults (O13-D2, O29-D3); both removed.
- **D3:** L-32(f)(ii) allocation withdrawn as a scheme error (S2).
- **D4–D7:** L-21(d)(ii) equivalent answers; L-9(c)(ii) two separate schedules; L-31(e) conditions; C-15(c)(i) spring rolls.
- **D8–D10:** chain 6 style wording; WE5.1 left in S1 only; earliest starts are lower bounds when levelling.


# Claude handoff for all 11 audited knowledge bases

**Maths-Tools · Decision and Mechanics · checked against main `125d395b`**

Please resolve the ten numbered items in the first two sections. Start with the three blockers. Keep the earlier findings in the appendix as evidence for regression checks. The old recommendations to return chapters for correction have been superseded by this review.

| Chapter | Current action | Blockers | Discrepancies |
|---|---|---:|---:|
| DA Graphs | Close | 0 | 0 |
| DB Networks | Correct the route rule and local entries | 1 | 5 |
| DC Network flows | Correct two rules and check the missing manifest separately | 2 | 0 |
| DD Linear programming | Close | 0 | 0 |
| DF Game theory | Tidy two local entries | 0 | 2 |
| DG Binary operations and groups | Close | 0 | 0 |
| MA Dimensional analysis | Close | 0 | 0 |
| MB Momentum and collisions | Close | 0 | 0 |
| MC Work, energy and power | Close | 0 | 0 |
| MD Circular motion | Close | 0 | 0 |
| ME Centres of mass and moments | Close | 0 | 0 |

Closure here means no outstanding blocker in the targeted review. The evidence below records the limits of each pass.

### Instructions for Claude

1. Start on current main. Resolve paths under `specs/knowledge/reruns/<topic>/`. Use question IDs and rule text if lines have moved. Mark any item already fixed and skip the edit.
2. Follow `specs/knowledge/decision/RUNBOOK.md` sections 1, 2 and 8 and the addendum in `specs/knowledge/reruns/audit-criteria.md`. Preserve the settled decisions. Keep edits focused on the findings, without restyling or restructuring.
3. Use the private index in each topic’s `sources.json` for disputed details. Check against the manifest where available. Keep all private files out of Git. C and L identify current and legacy question packs. A trailing m identifies the scheme and report companion. Numbered C, H and O references denote textbooks.
4. Check every occurrence of a corrected rule. Preserve valid printed answers and question-specific concessions. Distinguish the printed wording from the mathematical correction. No current exam answer changes for the three blockers.
5. Return each ID with status, changed files and the check performed. Flag unresolved evidence explicitly. No repeat of the entire audit is requested.

**Separate source issue.** DC lacked `manifest.json`. Its ten downloaded PDFs matched Drive’s checksums. Check whether a trusted baseline is now available. A new snapshot cannot retrospectively establish which version was audited.

## 1. Blockers

- [ ] **DB-B1** **Route inspection.** `catalogues.md:103` says 2k odd nodes require at least k repeated arcs. This needs a closed route. L2 Q pp26–27, scheme pp36–37, question 32(b), has two odd vertices and a complete traversal with no repeats. With free distinct ends and 2k ≥ 2 odd vertices the guaranteed minimum count is k − 1. With prescribed ends count the vertices of incorrect parity first and halve that count. This is a bound on extra traversals, not their weight. Keep the correct rule at `roadmap.md:67–76`.

- [ ] **DC-B1** **Lower capacities.** `roadmap.md:89,115` and `catalogues.md:80`, C-17(a–b), Q p19 and scheme p13. The sum of forward lower capacities minus backward upper capacities is a lower bound on net flow. Calling it the least flow implies that it is attainable for the chosen cut. For source side {S,A,B,C}, the printed forward lows on AD, BE, BG and CG give 4 + 0 + 5 + 2 = 11. Conservation forces BE = 1, so no feasible flow has value 11. A different cut with D and E also on the source side gives 12 directly. Use a single cut to rule out smaller values. To claim an attained minimum also establish feasibility at the proposed value. Keep the forced-flow explanation in `chains.md:388`.

  An explicit feasible flow of 12 confirms attainment. On SA, SB, SC send 7, 2, 3. On AB, AD, DE, DT send 3, 4, 1, 3. On CB, BE, BG send 1, 1, 5. On EF, FT, FG, CG, GT send 2, 0, 2, 2, 9. All internal nodes balance.

- [ ] **DC-B2** **Enlarging a direct pipe.** `roadmap.md:100`, compare C-14(c), C pp15–17 and Cm pp9–10. The stated limiting cut must exist. A direct S→T pipe crosses every cut forwards, so there is no cut left to minimise over and no finite plateau. Every extra unit of capacity on that pipe adds one unit to the maximum. This is a derived boundary case. The printed network has no such pipe. Enumerating its 256 partitions gives 44 initially and 45, 46, 45, 45 respectively after raising AD, BF, BH or CH individually to 100. Adding a direct pipe of capacity x instead gives 44 + x. Preserve the printed answer and qualify the general method.

## 2. Local discrepancies

- [ ] **DB-D1** **L1-3 and L1-5.** `chains.md:572,417`, L1 Q pp3,5 and L1m pp5,7–8. In both (c) and (d) each scheme awards SC2 for the correct result when M0 is scored. These results are 66 and 52 for L1-3, 102 and 77 for L1-5. Keep the ordinary four-mark routes. The special cases are already recorded in `exam-record-legacy1.md:144,146,174,176`.

- [ ] **DB-D2** **L1-6(a).** `chains.md:542`, L1 Q p6, scheme p9. The ordinary final A1 requires the first five marks. The scheme also awards a special two marks for 160 with M0. That separate route is absent.

- [ ] **DB-D3** **L1-23(b–c).** `chains.md:383`, L1 Q p23, scheme pp33–34. The B1F in (b) requires both method marks in (a). In (c) the method mark allows doubling the shortest arc, the four-edge B1 can include S, and the accuracy follow-through uses two distinct shortest arcs at the candidate’s deleted vertex. Keep 425 as the intended answer.

- [ ] **DB-D4** **L2-32(b).** `chains.md:562`, L2 Q p27, scheme p37. The first E1 is for any two of the three observations and the second for the third. A complete route alone also earns E2, for example FABFEBCEDC.

- [ ] **DB-D5** **Necessity of shortest distances.** `catalogues.md:108`, compare Cambridge p20 and Oxford p386. Shortest-distance closure guarantees the deletion bound for walks. “Only” overstates necessity for an individual network. In a complete four-node network with one edge 3 and the other five 1, that edge has a shorter detour, yet each deletion gives 2 + 2 = 4 and no covering closed walk costs less than 4. The safe construction in the roadmap still works.

- [ ] **DF-D1** **L-2(b).** `chains.md:535`, L1 Q p1, scheme pp3–4. The A1 for playing A with probability 2/5 and C with 3/5 requires both probabilities stated, the correct pair of equations equated and M2 scored. The summary gives the probabilities alone. Equating 1 − p and 4p − 1 gives p = 2/5 and value 3/5. The third expression 4 − 6p is higher.

- [ ] **DF-D2** **Probability total.** `roadmap.md:122,126`, `catalogues.md:159,161`, Cambridge pp17–18, Hodder pp101–102, Oxford pp922–923. Equality at every optimum of the relaxed programme follows for positive shifted value, since a smaller total could be scaled up to improve it. Non-negative entries alone allow a zero column, hence value zero and an optimal all-zero vector. Require positive shifted value for that inference or impose normalisation. This does not change the prescribed workflow at `roadmap.md:143–148`. A non-negative game with value zero has a zero column and is caught by the stability test. The examined positive matrices are unaffected.

## 3. Cross-checks and closure evidence
| Topic | Test and outcome |
|---|---|
| DA | Paired opposite arcs give a symmetric matrix. One link with a loop at each end gives degrees 3,3. Catalogue F-20 and roadmap line 227 now allow both. This agrees with DC L-29, where asymmetry proves direction. Euler’s formula remains AS. Kuratowski and isomorphism are A level additions. |
| DB | All five clauses are shared. The free-end rule at roadmap lines 67–76 survives the L2-32 test. DB C-15 and C-18 remain DC questions. |
| DC | Enumerated all 128 cuts of C-17’s first network and 256 of C-14. The strongest lower bound is 12 in the former. Only upgrading BF achieves 46 among the four candidates in the latter. AS cut arguments remain separate from augmentation, lower capacities and node limits. |
| DD | A zero ratio can leave production unchanged. Roadmap lines 90–91 now cover degeneracy and unbounded edges. Line 195 requires excluding better integer points. Simplex remains A level. |
| DF | DD C-11 and DF C-12 give 2.45 in each column for (0.25, 0.70, 0.05). Against fixed R2 the best response is A2 for 3. C-5’s missing probability is 5/12. These LP tasks need DF6. Graphical mixed strategies remain AS. |
| DG | The product of consecutive integers is always even despite odd polynomial coefficients. The repaired value test works. C-13 gives (k − 8)² = 1, hence 7 or 9. The finite search restriction and regular polygon condition now cover the infinite additive group and non-square rectangle exceptions. DG1–6 are shared, groups start at DG7. |
| MA | Both clauses are shared. C-9(b) can imply M1 from one exponent while losing B1 for units. C-17 has a different allowance. Oxford’s SI-unit task is now distinguished from conversion. |
| MB | A rough surface can reduce tangential speed even when normal restitution is 1. Catalogue P8 now covers this. MB C-21 agrees with MC C-30 on loss mgh(1 − e²) for a normal bounce. Two-dimensional vector notation alone does not require A level resolving. |
| MC | C-21 permits zero acceleration or balanced forces. C-53 and MD C-28 require both methods for follow-through. AS MC7 excludes required resolving. The angled work formula is added at A level. |
| MD | At u² = 5gr the top speed squared is gr and tension is zero there. Roadmap line 71 preserves completion at equality. C-27(b) requires both method marks for follow-through. AS stops at MD3. |
| ME | A 10 m arm at 30° gives a 5 m perpendicular distance. For 15 N the moment is 75 N m. Catalogue S1 now gives both correct forms. The two Oxford drawbridge graphs are present at cases line 778. ME is A level only. |

## What was and was not checked

Reused earlier audit evidence, including prior specification and scheme checks. Compared selected rules and corrections with current main, challenged the high-risk generalisations above, checked shared questions and marking exceptions, and tested unusual cases. The decision to close nine topics applies to this scope. DC’s ten PDFs matched Drive checksums in the prior pass. There is still no committed DC manifest to establish version identity.

No repeat file hashing, full mark-count pass, page-by-page visual inspection or exhaustive exercise search. No new audit of every legacy award or textbook attribution. No knowledge-base changes.

### DB verification record

C-11 (Q p10, scheme p9) gives 240 + 44 closed and 240 + 22 open. C-21 (Q p20, scheme p18) gives 150 + 310 + 370 + 520 + 680 = 2030 m and £1218. L1-57 (scheme pp81–82) really prints both 103 and 104. L2-47 (scheme pp52–53) replaces BC 20 with AF 22. The two network-flow questions C-15 and C-18 correspond to DC C-12 and C-13.

#### Local verification and limits

Retrieved 12 PDFs and rendered all 404 pages at reduced resolution to check readability by the PDF software. Every local PDF SHA-256 matched the committed manifest.

Compared 23 current entries (133 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. C-15 and C-18 are separately listed DC questions, one B1 each. The other 21 entries total 131. L1m pp5, 7–9 confirm the special cases below.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.

### DC verification record

C-17 (Q pp19–21, scheme pp13–15) has printed allocations summing to nine. The three B1 awards in (c)(ii) restore the stated eleven. The scheme’s partition in (b) omits F. Both issues are already recorded. In (c) the path increments 1 + 3 + 1 take 17 to 22, matching 7 + 3 + 9 + 3. Restricting E to 9 leaves two more units through E above the initial seven. C-12 and C-13 are shared with DB C-15 and C-18.

#### Local verification and limits

Retrieved 10 PDFs and rendered all 234 pages at reduced resolution to check readability by the PDF software. DC has no manifest on this snapshot. Each local SHA-256 matched the checksum supplied by Drive. This establishes transfer integrity only.

Compared 17 current entries (81 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. C-17(c)(ii) is the sole part allocation exception. The scheme awards three marks where the question prints one. The diagram on C p19 confirms BE has lower capacity zero. Cm p14 shows the missing residual labels.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.

### DF verification record

DF C-5(c) and C-12(c) agree with DD C-5 and C-11. The missing probability is 1 − 1/12 − 1/2 = 5/12. Substitution of (0.25, 0.70, 0.05) into all three columns gives 2.45. For C-14(c), 3 − 4p = 1 + 3p gives p = 2/7, below the unused line in pay-off, hence θ ≈ 32.3°. For L-23(d) the text on scheme p52 lists five codes for six marks as recorded. The two equations give q = 1/5 and p = 4/5.

#### Local verification and limits

Retrieved 10 PDFs and rendered all 200 pages at reduced resolution to check readability by the PDF software. Every local PDF SHA-256 matched the committed manifest.

Compared 19 current entries (129 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. Checked C-2’s zero probability and inequality concessions, C-14’s weak bounds and C-17’s alternative dominance route. The image of L1m p52 confirms five printed codes for six marks.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.

---

## Appendix — earlier rounds on `2af7739e`

These are the original nine blockers and 31 discrepancy entries for the eight earlier chapters. The targeted review found no remaining blocker in these chapters. Original line references, tests and limitations follow for traceability. Individual historical discrepancies were not all reverified in the final pass. Use current main if any older statement conflicts with the current action table.

## Historical blockers


### DA Graphs

- **DA-B1** **A full adjacency matrix can be symmetric even with directed edges.** `catalogues.md:135` (F-20), also `books-notes.md:114`. L1 p24, L1m p33, O12 p350 Example 6, O28 p857, H1 p9, L1 p22 and L1m p31. L-35(a)(iii) replaces BE with one arc each way. The two entries are both 1 and the remaining roads are undirected, so the whole table stays symmetric. The general wording in H1 and O12 fits their one-way examples but fails on this exam representation. L-31(c) asks what can cause asymmetry, which does not establish the converse. F-20 also assigns 2 to every loop. Oxford's mixed example has **1 at B,B** for the directed loop and **2 at D,D** for the undirected loop, as correctly noted in `cases.md:318`. A table built from F-20 would misencode B and a symmetry test would discard the direction requirement in L-35. Count arcs from row to column and distinguish the two loop conventions.

- **DA-B2** **Requiring parallel edges excludes valid drawings when loops are allowed.** `roadmap.md:227`, `catalogues.md:367`, `chains.md:651,653`, `exam-record-legacy.md:105`. C p7, Cm p5, C1 pp3–5, L1 pp9, 22 and L1m pp12–13, 30. C-11(a) forces a non-simple graph. AB and one loop at each end give degrees 3 and 3 without a repeated pair. The scheme asks for two vertices and three edges. Its triple edge is an example. This distinction already appears at `chains.md:343`. For L-13(c), put 8, 11, 17, 17 on a five-vertex path and 10, 10, 13, 18 on four distinct vertices as loops. The only spanning tree weighs 53. For L-30(c), a four-vertex path of weights 4, 5, 8 and one loop per vertex of weights 4.5, 6.5, 7, 9 gives 17. Neither construction uses parallel edges. Keep the L-13(b) scheme maximum of 60 conditional on excluding loops, as `roadmap.md:192` already does. Allowing loops changes that maximum to 65.

### DD Linear programming

- **DD-B1** **The price threshold assumes the product can enter production.** `roadmap.md:86`, `catalogues.md:108`. H3 pp54, 56 ask about particular products. The generalisation fails at a zero ratio, which is in scope in L1 p45 Q41 and L1m pp79–80. At x = y = 20/3 let s, t, u denote the unused resources in order. The scheme gives P = 100/3 − 7t/6 − u/6. Taking the other tied row gives P = 100/3 − s/3 − 4t/3. Thus even the same non-basic column t has different prices. If unused resource two earns 5/4 per unit, the first rule predicts it pays to leave some unused, since 5/4 > 7/6. The second equation proves P + 5t/4 = 100/3 − s/3 − t/12, strictly worse for every t > 0. Check that a positive move is possible before inferring a tie or improvement. Otherwise re-optimise. The two H3 answers stand.

- **DD-B2** **The integer method can stop short of the maximum.** `roadmap.md:190`, `catalogues.md:95`. L2 pp4–5 Q5(d), L2m p13 and H3 p45. Comparing vertices and nearby integer points alone reproduces the scheme's mistake. The continuous maximum is at (5,390/7). The scheme checks (5,55) and (6,54), but (7,54) meets all constraints and pays £233.50. For each feasible integer x the best y is the smaller of floor((420 − 6x)/7) and 90 − 3x, subject to the lower limits. Checking these gives the unique maximum at (7,54). The warning in §2.5 and the defect at catalogue line 307 are correct. The method selector needs a check excluding better points before declaring an optimum.

### DG Binary operations and groups

- **DG-B1** **The modulus need not divide every coefficient.** `roadmap.md:92,207`. C-13(b), C p8 and Cm p11, leaves the constant 11. H7 p106 defines congruence by divisibility of the difference in values. The roadmap extends that test to individual coefficients. On {0,1} take x ∗ y = x² + y² modulo 2. Zero is a two-sided identity because x² − x is even for every integer, yet neither coefficient is divisible by 2. A checker following either line rejects a valid identity. Test divisibility of the value for every permitted input. Keep the constant shortcut for C-13.

- **DG-B2** **The generator search may never terminate.** `roadmap.md:130,159,206,210–211`, `catalogues.md:106,136`. AQA 7367 p31 DG9 includes infinite groups. C8 p8 Ex8A Q4 gives (ℤ,+), while the non-cyclicity test in C8 p10 WE8.10 concerns a group of order eight. Repeatedly adding 1 never returns to 0 at a positive step, yet 1 generates ℤ using integer multiples. The method at line 206 runs forever here. Restrict the return-to-identity search and subgroup enumeration by divisors to finite groups. Allow an element to have no finite period and use the integer-power definition already recognised at lines 143 and 157 for infinite cyclic groups.

- **DG-B3** **Counting polygon symmetries requires regularity.** `roadmap.md:177`. AQA 7367 p31 DG9 and C8 p5 key point 8.5 specify regular polygons. C8 p13 Ex8B Q4 gives a non-square rectangle. Its identity, half-turn and two reflections give four symmetries, whereas the rule as written gives eight. This changes a textbook answer. Apply 2n to regular n-gons as at line 169. The square example itself is sound. The folder correctly flags the same omission in H7 p121 key point 9.

### MB Momentum and collisions

- **MB-B1** **Restitution alone does not settle total energy loss at a rough wall.** `catalogues.md:88` (P8, no conditions), `roadmap.md:64,157`. The direct-impact rule on line 64 is valid in its section. The unqualified catalogue and closing rule can produce a wrong answer when used with S8. C p4 Q9(b), Cm p8 and C p14 Q26, Cm p24 distinguish normal and tangential changes. Cambridge C6 pp9–10 WE6.5 explicitly models a rough wall. Take the incident components of Q26 and its measured along-wall change, but set e = 1. The normal speed is restored. The parallel speed drops from 7 cos 40° to 5 cos 26°, losing about 4.28 J per kg even with e = 1. Restrict the no-loss conclusion to direct impacts and impacts with unchanged tangential motion under the smooth model. Neither printed question needs changing.

### ME Centres of mass and moments

- **ME-B1** **The same distance cannot be used in both moment formulas.** `catalogues.md:49` S1 defines d as perpendicular distance, then gives Fd sin θ as equivalent to Fd. Cambridge C9 p2 KP9.1 and WE9.1, p3 WE9.2. In WE9.1 the 10 m segment to the point of application makes 30° with the force line. The perpendicular distance is 5 m. Using that 5 m in the second expression gives 37.5 N m instead of 75 N m. The magnitude is F times perpendicular distance, or Fr sin θ with r the distance to the point of application and θ the angle between that radius and the force. The roadmap at line 48 gives the correct choice of methods. The catalogue expression could independently generate a wrong solution.

## Historical discrepancies

### DA Graphs

- **DA-D1** `chains.md:303,309` · C pp2–3, Cm p4 — C-4(c)(i) gives B1 for a correct semi-Eulerian G. The triangle with a pendant edge is the illustrated answer. The mark row narrows it despite line 309 allowing other drawings. A four-vertex path with a loop at one end also has four edges, two faces and two odd vertices.

- **DA-D2** `chains.md:414` · C pp16–17, Cm p17 — C-27(c) allows the three degrees to be implied and condones an additional calculation for A and B. The two required sums remain AD and BD. The chain mentions implication only for the M1.

- **DA-D3** `chains.md:560,563`, `exam-record-current.md:366` · C p13, Cm p12 — C-22's hypothetical star cannot show feasibility in the actual garden. The largest number of direct neighbours is five at E. The six-edge tree in (b) supplies existence. In Prim from A, the interchangeable choices are CE and EF after AB, BD, BE. BE also weighs 3 but must precede them, and the two 4s AB and CG are not interchangeable in this run.

- **DA-D4** `chains.md:578,581–582,693` · C p14, Cm p13 — C-23 bans Education–Transport. The length 24 alone also fits Housing–Transport. The last cost mark requires a unit. The scheme illustrates £704 without requiring the literal £ symbol.

- **DA-D5** `chains.md:611` · L1 p9, L1m pp11–12 — L-12(a) excludes degree symbols. For (b) the M1 allows one omission in the numerical check. For the inequality route the scheme specifies the lower bound on 4x − 12 or either printed upper bound for M1, then the first and one upper bound for A1 with x = 4. “One correct inequality” is broader.

- **DA-D6** `chains.md:612,615` · L1 pp25, 34–35, L1m pp35, 47 — L-37(b)(ii) prints A2F, so the deduction per error follows through. L-54(a) explicitly asks for the degree sum and allows partial credit for a sensible incomplete argument. The first A1 in (b) needs degree 2 at A and an attempt at the rest.

- **DA-D7** `chains.md:619–621` · L1 pp12, 26, 33, L1m pp17–18, 35–36, 45 — L-16(a)(iii) has special B1 credit for four edges with the number and diagram. L-38(c)(i) asks for a drawing as well as the minimum and trail. L-51 requires an illustration in all three parts, including (a) and (c).

- **DA-D8** `chains.md:625,629` · L1 pp27–28, L1m pp36, 38, 58 — L-39(d) also prints M1 A1 and permits credit for sensible working towards a wrong answer. L-41(b)(ii) is even n greater than 2. The scheme and report excuse omission of the exception, but G₂ has no Hamiltonian cycle.

- **DA-D9** `chains.md:630,631` · L1 p32, L1m pp42–44 — L-48 allows a correctly labelled drawing in the illustrated layout to earn (b) as well as (a). L-49(b) and (c) follow through the student's graph, especially relevant given the faulty scheme drawing.

- **DA-D10** `chains.md:640` · L1 pp36–37, L1m pp52, 59 — L-58(c) also lacks the central vertical in the illustrated answer, as does (b). The report confirms credit for reasoning that the target must be K₃,₃ even if it is not found. The chain records the wrong label alone.

- **DA-D11** `chains.md:659–660` · L1 pp2–3, L1m pp3–5 — L-2 and L-3 require edges rather than lengths and exclude cycles for the first method mark. The drawing M1 requires a spanning tree with 9 vertices and 8 edges or 10 and 9 respectively. The other Prim starts are E then G in L-2 and A then F in L-3.

- **DA-D12** `chains.md:663` · L1 pp24–25, L1m pp34–35 — L-36(b) is not simply one mark per sketch. The third and fourth marks follow through and the last is correct-answer-only for the complete sequence.

- **DA-D13** `chains.md:666–667` · L1 pp6, 8, L1m pp8–10 — L-7(a) uses dependent m1 for adding the least total, while L-10(b) prints M1. Both allow one of the two accuracy marks for two correct totals. L-7(b) is H to B, and (c)(i) follows through only if M1 was earned. L-10(c) asks for occurrences of F then H.

- **DA-D14** `chains.md:673,676–677` · L1 pp24, 31–32, 35–36, L1m pp33–34, 41–42, 50–51 — L-35(a)(iii) requires BE and EB, one each way, and a route by inspection from and back to A. L-47(a) specifies the Chinese postperson algorithm and asks for length. Part (b) also asks for length. The delay in (d) applies on forwarding, with alternative totals 156 and 359 accepted. L-56(a) asks for both the A–G route and its length, one B1 each.

- **DA-D15** `catalogues.md:72,106` · H1 p5, O28 p863 Q4(b), O12 pp354–355 — H1 explicitly names the route inspection problem in the lorry example. The shortest-path list misses the binary-code distances and the textbook work converting direct times or fares to shortest times or cheapest costs. These tasks are already in `cases.md:306,320,323`.

- **DA-D16** `catalogues.md:135,234–235`, `cases.md:149,314–315` · O12 p350, H1 pp13, 20 — The conversion and activities are indexed but three layout details are absent. Grouping the two vertex sets gives two square zero blocks and mutually transposed off-diagonal blocks. The ski problem uses two rectangular From/To tick tables with different origins and destinations. The colouring task uses ordered first-fit with boxes beside the vertices, starting with a already coloured in Fig 1.47. Alphabetical order gives 1,2,3,1,4 there. The lecture graph gives 1,2,1,1,2,3.

### DD Linear programming

- **DD-D1** **A limiting direction can have no second vertex.** `roadmap.md:87`. H3 p46 WE3.4 permits the whole ray y = 3, x ≥ 4. Vary the coefficient of x in the minimisation down to zero and every point on that ray minimises y. There is no neighbouring vertex tied with (4,3). The preceding ray test already covers this case.

- **DD-D2** **L-45(a) is independently answerable.** `catalogues.md:300`, `exam-record-legacy1b.md:527`. L1 p49 does not say the two parts describe the same problem. The slack entries disagree with a correct calculation for (b), and L1m p87 does contain the elimination error. The qualification at `chains.md:587` is accurate.

- **DD-D3** **C-11 has the same pivot choice as C-5.** `chains.md:338–344`. C pp12–13, Cm pp9–10. All three payoff rows tie at zero for v. Any of the three works. The global rule at roadmap line 157 covers this, but the chain's own notes only identify the probability misprint.

### DG Binary operations and groups

- **DG-D1** **Restricted associativity check.** `catalogues.md:161`. C7 p6 Ex7A Q6(b) fixes the third input at zero. Part (c) asks for disproof of associativity. This is a special-case equality, as recorded in `cases.md:93`, so it cannot serve as an example of proving the full property.

- **DG-D2** **Matrix table example.** `catalogues.md:169`. O15 p473 Ex15.1B Q7 asks about a binary operation, identity, self-inverses and commutativity on eight diagonal matrices. It does not request a table. Q4–6 do. The actual tasks are present at `cases.md:180`.

- **DG-D3** **Ambiguous cross-reference reported as a definite false claim.** `catalogues.md:338`, `books-notes.md:16,129`. C8 p13 Ex8B Q5(b) says “one of the groups” in Q4. The rectangle in Q4(a) is Klein and cannot match ⟨3⟩ under multiplication modulo 10. Q4(b) also mentions a cyclic group, and a cyclic group of order four does match. The caveat in the notes is warranted. The source does not explicitly select the rectangle.

- **DG-D4** **Listing the elements does not require b to have period five.** `books-notes.md:131`, C8 p16 mixed Q9(a–c). The uncertainty about b is real, but the list in `cases.md:303` works even if b has period 15. Then a is b⁵ or b¹⁰, so aⁱbʲ for 0 ≤ i < 3 and 0 ≤ j < 5 still covers all 15 powers exactly once. The period matters for reducing powers and naming the order-five subgroup, which in this case is ⟨b³⟩.

- **DG-D5** **Proper subgroup qualification.** `roadmap.md:140`, `catalogues.md:137,376`. C8 p5 defines proper by exclusion of the whole group and p10 explicitly includes groups of order one. O31 p946 uses the same exclusion. Thus {e} is proper when G has more than one element. The definition already given resolves this boundary and all supplied exam examples have non-trivial G.

### MA Dimensional analysis

- **MA-D1** **Scope of the zero-mark warning.** `roadmap.md:86`, `catalogues.md:238,245`. C PDF p3 Q9, Cm pp5,13. The report gives the zero outcome for (a). In (b) the units exclusion sits under B1. The separate M1 for consistent equations can be implied by one correct exponent. The scheme does not establish a blanket zero for (b). This is not a guarantee of follow-through for units.

- **MA-D2** **Naming a unit is counted as changing units.** `catalogues.md:130`. Oxford p225 7.3A Q12 asks for the SI unit of I. Deriving kg m² involves no conversion between systems or scales. The entry in cases.md:258 has the correct demand.

### MB Momentum and collisions

- **MB-D1** **Scope of “Oxford only”.** `roadmap.md:46`, `catalogues.md:52`. Cambridge C3 p9 explicitly introduces continuous fuel ejection and gives a variable-mass integral. The missing exhaust speed is already noted at catalogue line 327. The Oxford-only attribution works for the jet exercises, but misses the Cambridge discussion of changing mass.

### MC Work, energy and power

- **MC-D1** **C-21 has two routes to E1.** `chains.md:288`, `roadmap.md:54`. C pp10,16 and Cm pp14,23. The shared note requires an explicit statement that drive equals resistance. For Q21 the student can instead explain that acceleration is zero at maximum speed. For Q35 the explanation connects maximum power to maximum speed and balanced forces, or equivalent. The blanket permission on roadmap line 54 also obscures Q41's requirement to explain force equality (Cm p27). The individual rows at chains lines 283–284 and 333 and catalogue line 425 preserve the distinction.

### MD Circular motion

- **MD-D1** **Zero at the top is included in both columns.** `roadmap.md:71`. L1 p18 Q26(a), L1m pp30–31. The least launch speed for the string gives v² = ag and T = 0 at the top. The row allows completion at equality but also says it stops when T = 0 above centre level. The latter test needs the first zero before the top while ascending. The case split at line 75 and catalogue lines 91, 93 and 95 already give the correct boundary. This does not change the separate strict inequality for a bead on a wire.

- **MD-D2** **The slide has a fourth credit code.** `catalogues.md:321`, `exam-record-legacy.md:154,158,208,271`. MD L2m pp24–27 Q16 and MC L2m pp25–28 Q20. Both print 3 before a parenthesised A1 for the printed result. The alternative explicitly supplies four codes. Counting that last A1 gives 2 + 4 + 1 + 4 + 2 + 3 = 16. The placement of 3 is confusing, but the claim of one unresolved mark overlooks the alternative. The missing ½ in the main energy equation is real. Both chains already give four marks.

### ME Centres of mass and moments

- **ME-D1** **Two graphs omitted from the drawbridge task.** `cases.md:778`. Oxford p810 (O25 PDF p30) asks for a graph for each investigation, tension as the bridge rises and tension as a load crosses. The row captures both investigations but omits both graphical outputs. This is explicitly beyond the exams and does not enlarge ME6.

## Earlier verification evidence and limits

The notes below record the auditors’ checks. Checked boxes describe audit work already done. Open boxes describe limits on verification, separate from the fix list above. Source errors mentioned here may already be correctly documented in the knowledge base. The MA report count has already been corrected to 20 current questions. The five Mechanics packs contain 152 current entries worth 824 marks, including shared questions.

Reports used from `specs/knowledge/audits/` at DA `6b905dd6`, DG `14f8d682` and DD plus Mechanics `1e317f64`.

### DA Graphs

Both blockers stand. L1 p24 Q35 requires one traversal each way on BE. The two directed entries therefore coincide even though their meaning differs from an undirected edge. In Q13 (L1 p9), the wording changes from simple in Q12 to connected in Q13. Removing the four loops in the proposed construction leaves the unique path tree, 8 + 11 + 17 + 17 = 53. Requiring parallel edges would reject it.

#### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 32 roadmap lines and 39 catalogue lines containing all, only, never, always or level labels. Checked the range of 80 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. DA1–3, 5 and 6 at AS. DA4 and DA7 are additional at A level (7366 p21 and 7367 pp27–28).
- [x] Rechecked selected marking conditions and consequential source errors. Cm p11 Q21 allows the candidate’s own parity values. This is separate from Q11’s two marks for reasoning and selection. The L-45 code shortage remains unresolved by the printed subtotal, so the missing allocation cannot be inferred.
- [x] Checked overlap where applicable. No Mechanics overlap applies.
- **Unchecked.** Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

#### Original review and limits

- I checked all 35 manifest entries from the private index. I computed SHA-256 on the ten PDFs, thirteen Markdown files and two HTML files locally and compared Drive's SHA-256 metadata for the other ten HTML files. All matched. I used the PDFs for the page evidence. No source files are in this commit.
- I checked the 30 current chains covering C-1 through C-31, the L-33 and L-46 variations and the other 57 legacy summaries for parts, order, givens, marks and credit against C pp1–19, Cm pp1–24, L1 pp1–37 and L1m pp1–59. I compared the printed-error claims in both exam records and the four book lists with the sources. I used extracted text and page renders, enlarging diagrams and ambiguous print. I reran spanning-tree selections, route pairings, shortest paths and nearest-neighbour choices, and checked the counting and drawing disputes including L-59 (20 cycles as drawn, 72 as named), C1 Ex1B Q12 and MP9.
- I checked the universal and exclusive claims, method lists and level labels in the roadmap and catalogues against 7366 p21, 7367 pp27–28 and the supplied packs. DA4 and DA7 are the additional A-level clauses. Actual paper levels are unprinted. I compared the source tasks, methods and representations with the folder across C1 pp1–27, H1 pp1–21, O12 pp345–359 and O28 pp855–863. No whole question family was missing. No source PDF page was omitted from the pass.
- I did not independently solve every unrelated textbook exercise, audit every answer in the case and exam records, infer paper years or levels, check material outside the supplied extracts, or validate duplicate HTML renderings against PDF pixels. I did not inspect prior audit files, the correction register or Git history, revisit runbook section 2 decisions, or change the DA folder.

### DD Linear programming

Both blockers stand. For a literal new product in L-41, let z consume one unit of resource two and none of the others. Then 0 ≤ z ≤ t in the original slack notation. At price 5/4 the second certificate bounds profit by 100/3 − s/3 − t/12, strictly below the old optimum whenever z > 0. For M-5(d) I enumerated all 417 feasible integer pairs using 6x + 7y ≤ 420, 3x + y ≤ 90, 3x + 4y ≥ 120, x ≥ 5 and y ≥ 20. The two best payoffs are £233.50 at (7,54) and £232.50 at (5,55). L2m p13 misses the winner.

#### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 36 roadmap lines and 35 catalogue lines containing all, only, never, always or level labels. Checked the range of 268 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. DD1–2 at AS, DD3–4 added at A level (7366 p22 and 7367 p29). Context alone does not make a graphical problem a Simplex task.
- [x] Rechecked selected marking conditions and consequential source errors. C-18 (Cm p21) follows the modified tableau for the second pivot but requires a non-negative objective row for the contextual E1. M-23 (L2 p23) has only three distinct unit columns for four constraint rows. The repeated 1 in u matters because there is no replacement fourth basic column.
- [x] Checked overlap where applicable. No Mechanics overlap applies.
- **Unchecked.** Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

#### Original review and limits

- Read RUNBOOK §§1, 2, 8 and the severity addendum. All 46 hashes matched, 12 PDFs by local SHA-256 and 34 index or companion files by Drive SHA-256 metadata.
- Compared all 17 current chains, C-1–18, against C pp1–22 and Cm pp2–21 for givens, part order, marks and credit. Compared the 128 marks and ran the current Simplex calculations, including the tied game starts. Checked AS p22 and A level p29 against the labels. Examined the method and scope claims in roadmap and catalogues.
- Parsed all 99 legacy questions for part marks and numerical givens, including the separate L-59 variation. Checked scheme evidence for the listed major conflicts and reran numerical tableaux including L-41, L-51, M-13 and M-15. Reviewed the cited textbook defects in C4, H3, O14 and O30 and compared the representations with the case lists.
- Remaining limits — the legacy comparison was partly automated. I did not independently trace every legacy credit description, every small slip in the records, or every alternative pivot sequence. I did not visually review every page of L1, L1m, L2, L2m or the four textbooks for omissions. The coverage pass is incomplete. I did not read excluded material or change the topic.

### DG Binary operations and groups

All three blockers stand. On the two residues, squaring fixes each value, so the operation reduces to addition modulo two even though the polynomial coefficients fail the proposed test. In the integers, positive multiples of 1 omit −1 and never return to zero. C8 p13 Q4 explicitly excludes the square, leaving two reflections and two rotations including identity.

#### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 44 roadmap lines and 45 catalogue lines containing all, only, never, always or level labels. Checked the range of 135 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. DG1–6 at AS, including inverses despite the C7 badge. DG7–12 add group theory at A level (7366 pp23–24, 7367 pp31–32).
- [x] Rechecked selected marking conditions and consequential source errors. Cm pp22–23 Q26 follows the candidate’s identity for inverses. With the printed identity 2 the inverse is 4 − x modulo 6. The displayed correspondence is f(x) = 3^(2 − x) modulo 14 with exponents reduced modulo 6. Since 2 − (x + y + 4) ≡ (2 − x) + (2 − y) modulo 6, the map preserves the operation. This supplies the missing reasoning without changing the three printed awards in (c).
- [x] Checked overlap where applicable. No Mechanics overlap applies.
- **Unchecked.** Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

#### Original review and limits

- Read Decision RUNBOOK §§1, 2 and 8 and the audit-criteria addendum. Used the private index in sources.json. All 33 manifest SHA-256 values matched, nine by hashing local PDFs and 24 by comparing Drive SHA-256 metadata. Sources stayed outside Git.
- Checked chains 1–26 against C-1 through C-26, C pp1–17 and Cm pp2–23, including part order, givens, table entries, marks, credit conditions and alternatives. Used Cm pp24–28 for report evidence. The 135 marks reconcile. No chain finding. Recomputed modular powers for C-8, C-16 and C-25 and verified all 36 products under the C-26 matching.
- Checked the universal and exclusive claims, method lists and level labels in roadmap.md and catalogues.md against the exam material, AS 7366 pp23–24, A level 7367 pp31–32 and the textbook chapters. No level change found.
- Checked the seven recorded exam defects and the textbook defect claims, including uncoded slips, against the relevant pages. Passed through C7 pp1–12, C8 pp1–16, H7 pp106–121, O15 pp467–482 and O31 pp939–960 for question types, methods and representations against the folder. Found no additional missing family or representation.
- Did not independently solve every textbook exercise, validate every worked answer in cases.md, reread the 24 companion files for content, audit unrelated counts or editorial decisions, or check material outside the supplied sources. Used text and page images as needed, without a separate visual transcription of every scheme page. No legacy pack was supplied. Did not consult the correction register, agent audits or Git history.

### MA Dimensional analysis

No blocker. C-20 (C p7) gives ML²T⁻² on both sides of Fl = mv². This is the twentieth current question. The first report understated the count by one. The 64 marks are unchanged.

#### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 15 roadmap lines and 33 catalogue lines containing all, only, never, always or level labels. Checked the range of 66 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. MA1–2 agree verbatim across the two specification extracts. A request for SI units is distinct from a conversion.
- [x] Rechecked selected marking conditions and consequential source errors. Cm p5 Q9(b) explicitly permits inference of the M1 from a correct exponent. That permission does not restore the B1 for dimensions. Q10(b) needs −1 = −2a, so a = ½. Correcting density to ML⁻³ in Q19 leaves the mass exponent unchanged.
- [x] Checked overlap where applicable. No matching question found in the other four Mechanics packs by the text comparison.
- **Unchecked.** Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

#### Original review and limits

All 30 hashes matched, nine local PDFs and 21 index or companion files by Drive metadata. Compared C pp1–7 and Cm pp2–14 with the 20 current questions (64 marks), including part sequence, data, credit codes and award wording. Reviewed the scope and method claims against both specifications, the legacy questions, and Cambridge, Hodder and Oxford examples and exercises. Checked the defect list against source text and page images including the stacked fraction in WE2.10. The coverage pass used selected images for scheme detail. I did not re-mark legacy scripts or independently solve every textbook exercise. No excluded files read or topic edits.

### MB Momentum and collisions

The blocker stands for P8 used outside direct or smooth impacts. The changed example is a test case, not a claim that Q26 has e = 1. With normal speed restored, the energy change per unit mass still contains half the difference of the squared tangential speeds. Cm p8 Q9(b) explicitly separates the two components.

#### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 23 roadmap lines and 29 catalogue lines containing all, only, never, always or level labels. Checked the range of 134 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. MB1–3 add resolving at A level. Two-dimensional vectors alone do not require it. MB4 remains one-dimensional at both levels (7366 pp16–17, 7367 p21).
- [x] Rechecked selected marking conditions and consequential source errors. Cm p4 Q3(b) allows follow-through on both speeds. Cm p29 Q34 requires all method marks for the other velocity. L2m p10 Q8(a) needs v₁ + v₂ = u and v₁ − v₂ = eu, hence v₁ = u(1 + e)/2. Seven codes still exceed six marks. On p42 Q37(b), 11v = 20 gives 1.82, so the printed 0.82 cannot be used.
- [x] Checked overlap where applicable. MB C-21 and MC C-30 agree on B1, M1, M1, R1. Rebound speed may use the incident speed. The loss is mgh(1 − e²) for this normal impact.
- **Unchecked.** Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

#### Original review and limits

All 49 hashes matched, 15 local PDFs and 34 index or companion files by Drive metadata. Compared the 29 chains covering C pp1–18 Q1–34 with Cm pp2–29 (216 marks) by part sequence, numerical data and ordered credit codes. Reviewed award conditions including C-3, 7, 9, 12, 13, 18, 23–26 and 31. Compared MB1–4 in both specifications. Searched the exam and textbook text and OCR against the folder for omissions. Checked examples of printed defects including the C3 p15 outcomes, momentum in WE3.16, C6 p4 graph and C-31 energy wording.

The text comparison cannot verify image-only givens. I did not visually check every diagram, independently verify every credit description or legacy variation, test every absolute claim or check every listed source defect. Coverage remains partial. No excluded material read or topic edits.

### MC Work, energy and power

No blocker. For C-46, C p21 and Cm p31, the upper taut point is 50 + √(30² − 20²) = 72.361 m. The energy height is 105(√2900 − 30)²/(84 × 9.8) = 72.564 m. The scheme conflates the two heights. The ideal rider is still rising at the first.

#### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 15 roadmap lines and 55 catalogue lines containing all, only, never, always or level labels. Checked the range of 263 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. AS MC1 omits angled work and MC7 excludes required resolving. MC5 variable work is already present (7366 pp17–18, 7367 pp21–22).
- [x] Rechecked selected marking conditions and consequential source errors. Q21 accepts zero acceleration, Q35 asks for the maximum-power explanation and Q41 ties the force balance to zero acceleration. Q50, Q52 and Q53 require both method marks before the relevant follow-through (Cm pp35, 37–38).
- [x] Checked overlap where applicable. MC C-30 matches MB C-21. See the MC–MD comparison below.
- **Unchecked.** Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

#### Shared questions, MC number first and MD number second

| Pack | Matched pairs |
|---|---|
| Current | 12/9, 17/12, 22/13, 32/17, 44/23, 45/24, 53/28 |
| Legacy 1 | 11/6, 14/9, 19/11, 23/13, 29/17 |
| Legacy 2 | 17/10, 19/13, 20/16, 22/19, 29/24 |

The seven current pairs agree on ordered credit codes and part marks. The wording permits the same model comparison for 17/12, rounded answers for 44/23 and conditional follow-through for 53/28. The ten legacy pairs agree on question totals, extracted part marks and scheme code sequences. Matching codes can carry the same printed error in both copies. For L2 20/16 use ½mu² + mgr sin θ = ½mv² and count the answer mark after the printed 3 (MC L2m pp26–27, MD L2m p25).

#### Original review and limits

All 47 manifest hashes matched. Verified 15 local PDFs including the original AS file linked in the private AS companion and 32 companion files by Drive metadata. Compared AS printed pp17–18 with A level pp21–22 for MC1–7. Compared 48 chains covering C pp1–25 Q1–54 against Cm pp2–39 (311 marks) by part order, numerical givens and credit sequences. Inspected individual marking rules including C-1, 21, 25, 35, 41, 44 and 53. Reviewed the formula list, maximum speed, force balance, elastic energy and power claims. Checked Cambridge C5 p12 calculations and p23 Q7, where horizontal tensions are approximately 0.418λ and 0.315λ. Searched current, legacy and textbook sources including the OCR companions for omitted methods and representations.

I did not verify all embedded equations and graphics visually, every award description, legacy variation, exclusivity claim or source slip. The coverage check is partial. No excluded material read or topic edits.

### MD Circular motion

No blocker. At u² = 5gr the string tension vanishes at the top only. L2m p3 Q2 requires μ ≥ 4704/11760 = 0.4. On pp39–40 Q28 the inward acceleration is 4g/15, so the wire exerts 11mg/15 upwards.

#### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 27 roadmap lines and 59 catalogue lines containing all, only, never, always or level labels. Checked the range of 234 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. AS ends at MD3. MD4–6 add vectors, conical pendulums and vertical circles (7366 p18, 7367 p22). The numerical friction classification is a textbook judgement.
- [x] Rechecked selected marking conditions and consequential source errors. Cm p6 Q10 allows the candidate’s angular speed with at least two significant figures for force. On pp18–19 Q27 and Q28 each require the two method marks before the final follow-through. See also the shared slide below.
- [x] Checked overlap where applicable. The comparison below includes all 17 shared entries listed in catalogues.md:200.
- **Unchecked.** Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

#### Shared questions, MC number first and MD number second

| Pack | Matched pairs |
|---|---|
| Current | 12/9, 17/12, 22/13, 32/17, 44/23, 45/24, 53/28 |
| Legacy 1 | 11/6, 14/9, 19/11, 23/13, 29/17 |
| Legacy 2 | 17/10, 19/13, 20/16, 22/19, 29/24 |

The seven current pairs agree on ordered credit codes and part marks. The wording permits the same model comparison for 17/12, rounded answers for 44/23 and conditional follow-through for 53/28. The ten legacy pairs agree on question totals, extracted part marks and scheme code sequences. Matching codes can carry the same printed error in both copies. For L2 20/16 use ½mu² + mgr sin θ = ½mv² and count the answer mark after the printed 3 (MC L2m pp26–27, MD L2m p25).

#### Original review and limits

All 51 hashes matched, 15 local PDFs and 36 index or companion files by Drive metadata. Compared the 24 chains covering C pp1–16 Q1–28 and Cm pp2–19 (148 marks) by part order, numerical data and ordered mark codes. Checked individual award conditions including C-3, 9, 10, 15, 16, 18, 23, 24, 27 and 28. Compared AS MD1–3 and A level MD1–6, the formula and threshold tables, and shared MC chains. Checked selected printed defects including C-16's part sum, C-18's 2π × 3.84 × 10⁸ m circumference and the C-27 tension equation. Searched exam, Cambridge and OCR textbook material for omitted methods and representations.

I did not verify every image-only given, legacy variation, individual credit description, absolute claim or printed defect. The coverage check is partial. No excluded material read or topic edits.

### ME Centres of mass and moments

The blocker stands. C9 pp2–3 use a 10 m radial length, giving 15 × 10 × sin 30° = 75 N m. Once the 5 m perpendicular arm is supplied, no angle factor remains. Independently, L1 p3 Q6 as printed gives resultant (4,2,4) and moment (0,0,−2), whose dot product is −8, ruling out a single force. L1m pp9–10 changes the sign at C. L2 p11 Q19 gives moment 104 and vertical resultant 12, hence intercept 26/3. L2m p25 uses a different force.

#### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 21 roadmap lines and 25 catalogue lines containing all, only, never, always or level labels. Checked the range of 48 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. AS moves from MD3 to statistics on p18. ME1–6 are A level (7367 pp22–23). ME4 specifies rotation about x.
- [x] Rechecked selected marking conditions and consequential source errors. Cm p5 Q7 allows missing density on M1 but needs density and π on R1. Cm pp12–13 Q15 requires both method marks for follow-through, Q16(b) all three. Only the first Q15 reaction may retain extra figures for its individual mark.
- [x] Checked overlap where applicable. No matching question found in the other four Mechanics packs by the text comparison.
- **Unchecked.** Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

#### Original review and limits

All 50 hashes matched, 15 local PDFs and 35 index or companion files by Drive metadata. Compared 14 chains covering C pp1–9 Q1–16 and Cm pp2–13 (85 marks) by part sequence, numerical data and ordered credit codes. Reviewed density, integration, suspension, toppling, accuracy and follow-through conditions including C-3, 4, 7, 9, 11, 12 and 14–16. Checked specification pp22–23 and the AS transition from MD to statistics. Checked selected source issues including C-9's stray equals sign, C-12's alternative, and C9 p16 WE9.7 (14 + 1 = 15 N m). Searched exam and textbook text and OCR for omitted representations including y-axis rotation and the Oxford exploration.

I did not independently verify every diagram, legacy variation, credit description, absolute claim, or source defect. The coverage check is partial. Oxford pp800–801 are outside the supplied extract. No excluded material read or topic edits.

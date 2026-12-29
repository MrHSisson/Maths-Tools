# DC correction register

Status: built and audited by agents. A later audit found two blockers, since fixed, and a fresh check of the changes found nothing further (end of this file). Not independently approved.

Source errors and disagreements that affect how this topic is used. Full lists: [current record](exam-record-current.md), [legacy record](exam-record-legacy.md), [book notes](books-notes.md).

## Source errors and disagreements to apply

| ID | Where | Problem | What to use |
|---|---|---|---|
| S1 | C3 p19–20 MP9 | no feasible flow exists; stated maximum 14 contradicted by a cut of value 8 (checked by script) | do not use it as a lower-capacity example or quote its values |
| S2 | C3 p6 key point 3.6 | says every arc of a minimum cut is saturated | true of forward arcs; backward arcs carry their least |
| S3 | C-7(b) scheme | shows one cut of value 300; there are two | accept both (current record) |
| S4 | C-11 | cut printed {S,S,B} | read {S,A,B} |
| S5 | C-17(b) scheme | cut's sink side omits node F | sink side {D,E,F,G,T}. Two other cuts need no forced flow: {S,A,B,C,D,E} / {F,G,T} and {S,A,B,C,D,E,F} / {G,T} each give a lower bound of 12 > 11 (not in the scheme) |
| S6 | C-17 | part marks sum to 9, total 11; (c)(ii) printed 1, scheme gives 3 | use the printed total 11 and note the split |
| S7 | C-17(c)(i) scheme diagram | three values missing | SC increase 4, DT decrease 3, FT increase 2 (current record) |
| S8 | L-23 | the network's maximum is 124; the question asks only for 122 | never quote 122 as the maximum |
| S9 | L-28 scheme final diagram | 100 on EF breaks conservation | EF carries 0 |
| S10 | L-29 scheme (DA) | drawing does not match the matrix | do not use the drawing |
| S11 | L-33 scheme | last printed route starts S S1 and breaks a capacity | route starts S S2 |
| S12 | L-36 scheme | route list is broken and overloads AD | valid set in the legacy record |
| S13 | O12 p394 Example 2 | first cut summed with 3 for an arc labelled 2 | that cut is 24 |
| S14 | O12 p395 Example 3 | third cut is listed as {SB, AB, BT} | it is {SB, AB, AT} |
| S15 | H5 p83 Example 5.2 | reason given for maximality is false; final diagram draws CD backwards | prove with cut {S,B,C} = 14 |
| S16 | H5 p87 Ex5.3 Q2 | direction of the new pipe not stated | 27 one way, 30 the other or two-way (books record) |
| S17 | O28 p865 | arc AB labelled capacity 0 | capacity 3 |
| S18 | O28 p869 | condition for "no flow exists" is stated for single nodes | sufficient to show none exists, not necessary (S1 passes it) |
| S19 | L-25 scheme flow diagram for (d)(i) | not a valid flow of 25 | AB and BE carry 5, not 10 |

## Values not to quote as a network's maximum

C-6 asks about cuts of 94 and 106; the network's maximum is 54. C-7's cuts are 400 and 300; maximum 275. C-11's stated cut is 60; maximum 50. No marked answer is affected (current record).

## Judgement points for the audit

- L-20(c): a new road from A to J must carry more than 10 for a flow above 50; the scheme does not say so (legacy record, J).
- C3 3A Q1, Q8(c), MP2 and 3B Q5–Q7 are unclear as printed (books-notes, J).
- C-9(d): "AG is not in the minimum cut" is a cleaner reason than the scheme's (current record, J).

## Changes after audit

Round 1 (three agent reports in [agent-audit/](agent-audit/)). Findings were checked against the source pages named before applying. Fixes not yet rechecked.

| ID | Finding | Done |
|---|---|---|
| Legacy B1 (blocker) | proof of maximum under-counted | part sequences recoded; TH 9 to 25, FC 18 to 21, D 9 to 7; DC3 legacy count 17 to 29; typical chain and roadmap §4 corrected. Current FC 2 to 4 (C-9, C-17) |
| Books B1 (blocker) | dummy-arc capacity rule lacked the supply-limit exception | exception added in books-notes warning 5 and table, roadmap §2.4 and §3, catalogues §4 |
| Current D1 | cuts for C-17(b) needing no forced value | record, roadmap, catalogues, row S5 |
| Current D2, D3, D4 | DC2 list; coding of cut-finding and super-node asks; C-17's shape | 13 entries; C-5 and C-12 coded SN like C-2(a); C-17 described separately |
| Current D5, D6 | C-9(d) note; who asks for a cut in C-17(b) | record |
| Current D7 to D11 | supersource wording; missing method rows; report errors; report misstatement on C-14; flow-only figure and "vertex" | roadmap §3, catalogues §3, §4, §7, §8, §9, record defects |
| Legacy D1 | "arc" and "edge" | corrected. The report's list of 17 entries is extended: L-16 and L-24 also say "edge" |
| Legacy D2 to D6 | cut-value error sources; L-6 part order; L-18(a); argument questions; two report warnings | roadmap, catalogues |
| Legacy D7 to D9 | L-8, L-22(e), L-19 details | legacy record |
| Books D1, D2 | H5 Ex5.2 Q2 maximum 15 to 27; O12 p393 Example 1 has 10 arcs | cases.md |
| Books D3 to D5 | repeated networks; conservation stated with no exception (O28 p864, H5 p75); O28 augmentation rows | books-notes, roadmap, catalogues |

No round 1 finding was rejected.

Round 2 (reports dc-a2-current, dc-a2-legacy, dc-a2-books; no blockers). Changed lines rechecked in the chain check.

| ID | Finding | Done |
|---|---|---|
| Current 1 to 4, 8 | supernode condition; C-15 "at least"; changed-arc method row and which arc to enlarge (C-14 cut values rerun by script); lower-capacity qualifier | roadmap §2.4, §2.8, §3 |
| Current 5 to 7, 9 | C-14 long chain; DC3 tag for C-4 (count 11 to 12); DC7 reading; units | catalogues §2, §6, §8; current record |
| Current 10 | example arcs, drawn-cut row, second minimum cuts of C-11 and C-15 | catalogues §7; current record |
| Current 10, clipped labels | C-2 (I, G), C-5 (G), C-6 (F), C-8 (D) | rejected: the page images show the labels readable and, at 200 dpi for C-2, C-5 and C-6, whole; no answer depends on them |
| Legacy 1, 6 to 9 | FP for L-28, 34, 36 (18 to 21); cut-value error rows split; missing error rows; family B start; capacity wording and L-23 representation | catalogues §3, §6 to §8; roadmap §5 |
| Legacy 2 to 5, 10 to 12 | L-36(c) spare arcs and report quotation; L-25, L-6, L-13 defects; L-5(c)(ii) SC1; L-1 report | legacy record; catalogues §9; row S19. L-26 keeps its FP code (the scheme gives a mark for the final flow) |
| Books 1 to 12 | cases.md rows; C3 Year 2 pages; H5 label names and backflow; Oxford terms; citations; style lists; section ranges; crossing parity; supernode condition | cases, books-notes, roadmap, catalogues |
| Books, optional notes | O12 p397 arrowheads; new potentials on FT in C3 3B Q9 | not added: not errors in the folder |

## Chain check (report round-chains)

No blockers. All nine points applied: two over-general lines in styles.md, legacy notes in chains 4, 10 and 16 and at L-34, the legacy list for proving a maximum, one more "to settle" row, and the round 2 lines confirmed. The C-15(a)(ii) "OE" is noted here only. These fixes are not rechecked.

## Later audit (handoff applied 29 Dec 2026)

Findings from a later targeted audit. Each was checked against the page or recomputed before it was applied. A fresh agent then checked the changed lines (agent-audit/round-handoff-changed.md): no blocker and no discrepancy. No current exam answer changed.

| # | Fault | Fix, where, and the check |
|---|---|---|
| B1 (blocker) | The lower bound across a cut was called the least flow, as if it could always be reached | roadmap 2.7 and 3, catalogues 4, chains, current record, row S5. Script: 128 cuts give at most 12, a feasible flow of 12 exists, the scheme's cut gives 11 from printed capacities; C p19, Cm p13 |
| B2 (blocker) | The rule for enlarging one arc assumed a cut that does not cross it forwards | roadmap 2.8. Script on C-14: AD 45, BF 46, BH 45, CH 45; a direct pipe of 100 gives 144 |
| Source files | No manifest in this folder | manifest.json copied from `specs/knowledge/decision/DC-network-flows/`, committed 21 Dec 2026, before this folder was built. All ten PDFs on Drive match it; the other files were not downloaded |

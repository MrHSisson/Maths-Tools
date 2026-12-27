# DC correction register

Status: built and audited by agents (audit round 1 applied; its fixes are not rechecked). Not independently approved.

Source errors and disagreements that affect how this topic is used. Full lists: [current record](exam-record-current.md), [legacy record](exam-record-legacy.md), [book notes](books-notes.md).

## Source errors and disagreements to apply

| ID | Where | Problem | What to use |
|---|---|---|---|
| S1 | C3 p19–20 MP9 | no feasible flow exists; stated maximum 14 contradicted by a cut of value 8 (checked by script) | do not use it as a lower-capacity example or quote its values |
| S2 | C3 p6 key point 3.6 | says every arc of a minimum cut is saturated | true of forward arcs; backward arcs carry their least |
| S3 | C-7(b) scheme | shows one cut of value 300; there are two | accept both (current record) |
| S4 | C-11 | cut printed {S,S,B} | read {S,A,B} |
| S5 | C-17(b) scheme | cut's sink side omits node F | sink side {D,E,F,G,T}. Two other cuts need no forced flow: {S,A,B,C,D,E} / {F,G,T} and {S,A,B,C,D,E,F} / {G,T} each have least flow 12 > 11 (not in the scheme) |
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

No finding was rejected.

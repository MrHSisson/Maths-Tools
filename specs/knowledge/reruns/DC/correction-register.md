# DC correction register

Status: self-checked, audit pending, not independently approved.

Source errors and disagreements that affect how this topic is used. Full lists: [current record](exam-record-current.md), [legacy record](exam-record-legacy.md), [book notes](books-notes.md).

## Source errors and disagreements to apply

| ID | Where | Problem | What to use |
|---|---|---|---|
| S1 | C3 p19–20 MP9 | no feasible flow exists; stated maximum 14 contradicted by a cut of value 8 (checked by script) | do not use it as a lower-capacity example or quote its values |
| S2 | C3 p6 key point 3.6 | says every arc of a minimum cut is saturated | true of forward arcs; backward arcs carry their least |
| S3 | C-7(b) scheme | shows one cut of value 300; there are two | accept both (current record) |
| S4 | C-11 | cut printed {S,S,B} | read {S,A,B} |
| S5 | C-17(b) scheme | cut's sink side omits node F | sink side {D,E,F,G,T}. A second argument needs no forced flow: cut {S,A,B,C,D,E} / {F,G,T} has least flow 2 + 5 + 2 + 3 = 12 > 11 (synthesis, by script; the scheme does not give it) |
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

None yet.

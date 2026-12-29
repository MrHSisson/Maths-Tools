# DB: changed-lines check

## Blockers

**B1. roadmap.md §2.3, "More than four odd nodes": the new open-route counts are stated as exact minima, and they are not.**
"With distinct ends left free the minimum count is k − 1 (2k ≥ 2), and with prescribed ends it is half the number of nodes of wrong parity."
Both are lower bounds only. A repeated path between two odd nodes can use several arcs.
Counterexample: a star with centre O and five leaves. It has six odd nodes, so k = 3. With ends free, the best choice is two leaves as ends, and three arcs are still repeated (the arcs to the other three leaves), not two. With those ends prescribed, three nodes besides O have the wrong parity (four in all), so "half" gives 2 but 3 is needed.
The sentence before it, and the catalogues.md §4 row, correctly say "at least".
Correction: "with distinct ends left free at least k − 1 arcs are repeated (2k ≥ 2), and with prescribed ends at least half the number of nodes of wrong parity."

## Discrepancies

**D1. guide.md "Before relying on it"; catalogues.md §4, note under the table: "complete" is missing.**
They say "a network of shortest distances" and "a shortest-distance network". An incomplete network in which every arc is the shortest distance between its ends does not guarantee the bound.
Script counterexample: AD 4, AE 1, BD 2, BE 2, CD 1, CE 2. Deleting A gives 10, but the closed walk A E B D C E A is 9.
roadmap.md §2.4 says "complete network of shortest distances". Use that wording in both places, and in "Shortest distances are what guarantee the bound".
Graded as wording because the folder's conversion step always means the complete network.

**D2. exam-record-legacy2.md, L2-32(b): still states the old mark reading.**
It says "E1, E1 for any two of: …". Scheme p37 and the corrected chains.md line give E1 for any two of the three comments and the second E1 for the third, or E2 for a complete route.

**D3. chains.md chain 16, L1-23: two printed conditions are missing.**
- (a) Scheme p33: if nearest neighbour is done on a matrix, the order of selection must be clearly shown.
- (c) Scheme p34: M1 needs the tree given as arcs or a diagram, "not just numbers".

**D4. chains.md, L1-3(e): the accepted alternatives are missing.**
Scheme pp5-6 also accepts another sensible conclusion, for example "tour > 52".

**D5. chains.md, L1-5(e): the follow-through is missing.**
Scheme p8 allows the candidate's own bound, provided it is above 75.

**D6. chains.md, L2-32(a)(ii) and (iii): the route condition is missing.**
Scheme p37 requires the route to start and finish at A for M1.

## Checked

- Every DB line in the diff.
- L1m pp4-9 and 33-34; L2m pp36-37, 42, 43 and 46; L2 questions pp26-27, all as page images.
- By script: the four-node example (every deletion 4, shortest closed walk 4), the L1-6 pairings (27, 30, 26), and the counterexample in D1.
- By hand: the L1-3, L1-5 and L1-23 totals, the L2-32 Euler trail, and the B1 counterexample.
- Searched the DB files for the old forms of the changed rules.

## Not checked

- The Cambridge, Hodder and Oxford DB pages are not downloaded. The H 2.3.1 walk of length 30 and the Cambridge 36 and 34 are **unverified**: neither network is recorded in the folder. The bound of 33 agrees with the cases.md row.
- L1 question pages were not viewed. Givens for L1-3, 5, 6 and 23 were compared with the exam record only.
- C-19's 615 was not recomputed (that line did not change).
- correction-register.md, agent-audit/ contents and Git history were not read. One early search used a `*.md` glob that included correction-register.md; its lines were filtered out before display, so none were seen. A second command with that glob was blocked, and later searches named the permitted files only.

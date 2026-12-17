# Networks practice (AQA 7367 DB)

The current-spec DB question diagrams and Cambridge AQA Discrete chapter 2 informed the use of labelled dots, mixed-length roads, interior junctions and weight matrices. The two legacy DB collections also include nested blocks and outer bypasses. Those are sources of additional shapes only. There are no exam scans, question texts or copied coordinates in the generator.

## Choosing a drawing

The shared bank in `src/shared/decision/graphBank.ts` groups drawings by size and tool. Each road has a connected backbone. Optional links change the available cycles and the parity of junctions. Examples include the following.

| Family | Structural feature |
| --- | --- |
| Interchange and Sixways | Five or six approaches to one junction |
| Island, Arcade and Courtyard | Inside and outside regions |
| Twin bridges and Bridge | Clusters joined by one or several roads |
| Terminus and Spur | A compulsory link to an outlying stop |
| Outer ring and Causeway | Bypasses with shorter local links |

The bank also retains grids and wheels. Complete travelling salesperson diagrams must join every pair, so the generator preserves their deliberate crossings. The lengths on screen are independent of the weights.

For a new family, run the label bake documented in `src/tests/graphBank.test.ts`. Test every orientation and check that the diagram still works with optional edges removed. A new question uses seeded coordinates. The renderer reuses the original geometry when a matrix question starts with only vertices. Switching to the complete table of shortest distances can require a new diagram.

## Teaching choices

- **Two minimum trees.** Lower a rejected link to the greatest weight on the existing tree path joining its ends. The resulting cycle has two interchangeable maximum links. Alphabetical tie-breaking makes the worked order reproducible.
- **Shortest pair is misleading.** For a closed route with four odd vertices, the unique shortest pair belongs to a more expensive pairing. Compare all three totals using shortest paths.
- **Indirect repeat.** At least one optimal repeated path has an intermediate junction.
- **Suboptimal tour.** Exhaustive comparison on at most six destinations verifies a cheaper tour, even when trying two starts.
- **Compare two deletions.** Both deletions give unambiguous working and different lower bounds. Retain the larger one.
- **Matching bounds.** A valid nearest-neighbour tour meets a deletion lower bound. Equality proves the tour is optimal.

Use `src/tests/networkChallenges.test.ts` for these cases and the independent references in `validate.ts` for numerical checks.

## Coverage audit for the teaching tools

The AQA 7367 DB1–DB5 statements are shared with 7366. The current DB export has 23 questions (133 marks). The two legacy sets have 60 (608) and 58 (564). Every question total agrees with its paired mark scheme in sequence. These are raw export totals before exclusions and overlap. Question numbers below refer to the current export, not original paper numbers. Q15 and Q18 cover DC flows.

| Home | Current evidence | Teaching decision |
|---|---|---|
| DB1 | Representations in Q1, Q2, Q9, Q13, Q22 | AQA names node, arc and weight. Use one two-way conversion skill and one least-distance progression to support the later algorithms. A direct arc and a cheapest journey can differ. |
| DB2 | Q2, Q3, Q5, Q7, Q12, Q14, Q16, Q21 | Show why n − 1 links are needed, how to construct a tree, how to justify exclusions and how to adapt to unavailable links. Compulsory links are a teaching extension of optimisation. |
| DB3 | Q6, Q8, Q10, Q11, Q19, Q20, Q22 | Cover every arc. Teach parity, repeated paths, endpoint changes, explicit walks and total cost or time. Separate finding the length from constructing a traversal. |
| DB4 | Q1, Q4, Q9, Q13, Q17, Q19, Q23 | Assess the strength of bounds and claims about them. Include practical expansion into roads and fixed service time. Hamiltonian language also belongs to DA2. |
| DB5 | Q3, Q5, Q7, Q8, Q12–14, Q16, Q17, Q19, Q20, Q22–23 | Give a concrete assumption, its consequence and a usable refinement. A closed road can leave an optimum unchanged. A feasible route alone cannot prove optimality. |

Cambridge chapter 2 links the tree, inspection and tour problems. Hodder chapter 2 uses weight tables and removal of expensive links to motivate trees. Oxford sections 12.3–12.6 include choice of endpoints and improvement of bounds. Legacy set 1 Q2, Q11, Q37 and Q48 and set 2 Q21, Q28 and Q39 provide additional variations on methods and restrictions. Legacy examples inform variety only. This is a teaching coverage map, not a count of independent questions or a forecast of assessment frequency.

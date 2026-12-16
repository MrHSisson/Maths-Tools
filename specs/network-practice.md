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

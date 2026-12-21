# DA · Graphs · Layer 2 draft

**Unverified.** Harry requested an early pass for this batch. [Layer 1b](README.md) is awaiting independent review. Reconcile these notes with the accepted extraction before use. [Exam lookup](exam-lookup.md) lists every export position. Detailed marking claims apply only to the cited items.

## Specification

DA1–3 and DA5–6 at AS. A-level adds DA4 and DA7. 7366 PDF 21, 7367 PDF 26–27. References below use original chapter PDF positions. C- denotes a current question and Cm its companion scheme and report file.

## Graph structure

- **DA1, DA5, DA6.** An undirected edge contributes two to the degree sum, including a loop counted twice at its vertex. A connected graph on $n$ vertices needs at least $n-1$ edges because each new edge can reduce the component count by at most one. A spanning tree achieves this. For a simple graph, complementing toggles adjacency between distinct vertices. A complete bipartite graph with part sizes $m,n$ has $mn$ edges by counting all cross-part pairs. C1 pp 7–12, H1 pp 3–7, C-2, C-6, C-18 and C-29.
- **DA2.** On a connected undirected graph, an edge traversal using every edge once closes exactly when all degrees are even. Exactly two odd degrees force the endpoints of an open traversal. Hamiltonian cycles instead visit each vertex once before returning to the start. An edge-parity argument alone cannot settle both properties. C1 pp 12–15, O12 pp 12–14, C-20.
- **DA3, DA4, DA7.** For a connected planar embedding, $v-e+f=2$ includes the unbounded face. A crossing in a particular drawing does not settle planarity. A subdivision of $K_5$ or $K_{3,3}$ as a subgraph certifies non-planarity by Kuratowski. For isomorphism compare invariants first, then exhibit an adjacency-preserving bijection in both directions. C1 pp 16–22, H1 pp 13–18, O28 pp 2–7, C-15 and C-19.

Cambridge C1 treats traversal and planarity in one chapter. Oxford separates O12 from O28. The supplied Ore criterion in C-27 illustrates a proof using supplied information. Its appearance alone does not imply a recall requirement.

## Current evidence

- **C-1 · Q p 1, Cm pp 2 and 21.** B1 for the degrees, E1 for rejecting the closed traversal using odd degrees, B1 for a valid trail between the odd vertices. The report gives success rates. It offers no specific cause for errors here.
- **C-2 · Q p 1, Cm pp 2 and 21.** B1 for selecting the minimum edge count. The spanning-tree argument above is a justification of the result, beyond the response format.

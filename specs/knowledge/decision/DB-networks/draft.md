# DB · Networks · Layer 2 draft

**Unverified.** Harry requested an early pass for this batch. [Layer 1b](README.md) is awaiting independent review. Reconcile these notes with the accepted extraction before use. [Exam lookup](exam-lookup.md) lists every export position. Detailed marking claims apply only to the cited items.

## Specification

DB1–5 at both levels. 7366 PDF 21–22, 7367 PDF 27. References below use original chapter PDF positions. C- denotes a current question and Cm its companion scheme and report file.

## Network objectives

- **DB1–2.** Specify what each weight measures. A minimum spanning tree connects all vertices at minimum total weight. Kruskal accepts the next lightest edge that avoids a cycle. Prim extends one connected set by a lightest outgoing edge. Ties can yield different trees of the same weight. C2 pp 2–6, H2 pp 2–5, O12 pp 1–3 and 7–11.
- **DB3.** For a connected undirected network with non-negative weights, a closed inspection route must restore even degrees. Pair odd vertices at minimum total shortest-path cost and duplicate the paths. If fixed distinct endpoints are allowed, toggle their membership in the odd set before pairing. This follows by adding a temporary edge between the endpoints to turn an open traversal into a closed one. C2 pp 12–14, H2 pp 6–9, O12 pp 15–19, C-6 and C-8.
- **DB4–5.** For a symmetric complete distance network with at least three vertices, closing a feasible tour gives an upper bound. Deleting a vertex from a Hamiltonian cycle leaves a spanning path. A minimum spanning tree on the remainder plus the two cheapest distinct edges at the deleted vertex therefore gives a lower bound. Compare the largest valid lower bound with the smallest feasible upper bound. Equality certifies optimality. C2 pp 17–20, H2 pp 12–16, O12 pp 21–29, C-1, C-4 and C-17.

The three accounts distinguish connecting vertices, covering edges and touring vertices. Oxford gives separate space to the two spanning-tree procedures. A claim about elapsed time additionally needs a model converting distance to time (C-19).

## Current evidence

- **C-1 · Q p 1, Cm pp 2 and 22.** M1 A1 for the specified nearest-neighbour route and upper bound. The lower-bound stage separates constructing the reduced tree from restoring two incident arcs. E1F rewards comparing the resulting bound with the claim. The report identifies omitted return journeys and use of a spanning tree in place of the tour.
- **C-2 · Q p 2, Cm pp 2–3 and 22.** M1 M1 A1 for construction and B1F for the weight of the candidate’s tree. The report identifies a specific wrong edge choice. DA C-8 has matching question text. Check both drawings before equating them.

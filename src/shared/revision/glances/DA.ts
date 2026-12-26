// Graphs (Decision DA). Sources: specs/knowledge/reruns/DA.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Graphs",
  idea: "A graph is dots (vertices) joined by lines (edges). Only what is joined to what matters, not how it is drawn. Almost every question asks whether a graph has a property, and the answer comes from its degrees, its edges or a drawing.",
  words: [
    ["Degree", "The number of edge ends at a vertex. A loop counts 2."],
    ["Simple", "No loops and no repeated edges."],
    ["Connected", "You can get from any vertex to any other."],
    ["Trail / cycle", "A walk repeating no edge / a closed trail repeating no vertex."],
    ["Tree", "Connected, with no cycle."],
    ["Subgraph / subdivision", "Some of the graph / new vertices of degree 2 put into its edges."],
    ["Planar", "Can be drawn with no edges crossing."],
  ],
  know: { title: "Worth knowing by heart", rows: [
    ["sum of the degrees", "2 × edges"],
    ["tree on n vertices", "n − 1 edges"],
    ["complete graph Kₙ", "n(n − 1)/2 edges"],
    ["complete bipartite Kₘ,ₙ", "mn edges"],
    ["connected, drawn planar", "V − E + F = 2"],
    ["Eulerian", "connected, no odd vertex"],
    ["semi-Eulerian", "connected, two odd vertices"],
  ], note: "F counts the outside face." },
  jobsTitle: "Four jobs",
  jobs: [
    {
      name: "Can these degrees happen?",
      steps: ["Add them: the total must be even.", "Halve it for the number of edges.", "Count the odd ones."],
      example: ["Degrees 2, 2, 3, 3, 4 in a connected graph.", "total 14, so 7 edges", "two odd vertices", "It is semi-Eulerian"],
    },
    {
      name: "Eulerian or Hamiltonian?",
      steps: ["Eulerian is about every edge: check connected, then the degrees.", "Hamiltonian is about every vertex: write a cycle.", "No cycle if a vertex has degree 1."],
      example: ["In K₄ every vertex has degree 3.", "Four odd vertices: not Eulerian", "A B C D A visits each once", "K₄ is Hamiltonian"],
    },
    {
      name: "Euler’s formula",
      steps: ["Check it is connected and planar.", "Put in what you know.", "Solve, rejecting impossible values."],
      example: ["A connected planar graph has 6 vertices and 10 edges.", "6 − 10 + F = 2", "F = 6"],
    },
    {
      name: "Show a graph is not planar", level: "A level",
      steps: ["Find a subdivision of K₅ or K₃,₃ inside it.", "Show it: name the vertices and links.", "Quote Kuratowski and conclude."],
      example: ["Three houses each joined to three services.", "That graph is K₃,₃", "By Kuratowski’s theorem it is not planar"],
    },
  ],
  signals: [
    ["“simple-connected”", "Both at once: no loops or repeats, and in one piece."],
    ["“explain why it is not …”", "Name the one condition that fails."],
    ["an adjacency matrix", "Row totals are the degrees (in an undirected graph)."],
    ["“isomorphic”", "Give the matching of vertices. To disprove it, find one thing that differs."],
    ["“fully justify”", "Say the fact and then the conclusion."],
  ],
  takeaways: [
    "Say “connected” as well as the degrees for Eulerian.",
    "Equal degrees do not prove two graphs are the same.",
    "A crossing drawing does not prove a graph is non-planar.",
    "In a simple graph on n vertices no degree is more than n − 1.",
  ],
};

export default glance;

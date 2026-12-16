import { Printer } from "lucide-react";
import NetworkView from "../../shared/decision/representations/NetworkView";
import type { EdgeState, Network, SolveStep } from "../../shared/decision/types";
import "./NetworksGlance.css";

const network: Network = {
  nodes: [
    { id: "A", x: 0, y: 0 }, { id: "B", x: 220, y: 0 },
    { id: "C", x: 220, y: 116 }, { id: "D", x: 0, y: 116 },
  ],
  edges: Object.entries({ AB: 2, BC: 3, CD: 4, AD: 6, AC: 7 })
    .map(([id, weight]) => ({ id, weight, from: id[0], to: id[1] })),
};

// A chain of nodes identifies the links to buy or the walk to follow.
// Count repeated roads twice for inspection, and label them on the same map.
function trace(route: string, caption: string, colour: EdgeState): SolveStep {
  const edgeStates: Record<string, EdgeState> = {};
  let runningTotal = 0;
  for (let i = 1; i < route.length; i++) {
    const id = [route[i - 1], route[i]].sort().join("");
    const edge = network.edges.find(e => e.id === id);
    if (!edge) throw new Error("Unknown road " + id);
    runningTotal += edge.weight;
    edgeStates[id] = edgeStates[id] ? "added" : colour;
  }
  return { caption, runningTotal, edgeStates };
}

const methods: { goal: string; name: string; purpose: string; step: SolveStep;
  measure: string; sections: { title: string; lines: string[] }[] }[] = [
  {
    goal: "Connect every site", name: "Minimum spanning tree",
    purpose: "Lay the least cable along roads so every site can reach every other site. Pay once per link.",
    measure: "Cable length",
    step: trace("ABCD", "Tree edges AB, BC and CD", "tree"),
    sections: [
      { title: "Kruskal’s algorithm", lines: [
        "Sort the edges by increasing weight. Start with no edges.",
        "Accept the next edge unless it closes a cycle. Separate pieces can grow before they join.",
        "Stop after n − 1 accepted edges for n nodes. Add their weights.",
      ] },
      { title: "Prim’s algorithm", lines: [
        "Start at any node. Choose the cheapest edge joining a selected node to an unselected one.",
        "Add the new node. In a matrix, scan selected rows against unselected columns.",
        "Repeat until all nodes are included. Record the order. Ties can give different trees of equal cost.",
      ] },
      { title: "Growing from C", lines: [
        "Choose BC (3), cheaper than CD (4) or AC (7).",
        "From B and C, choose BA (2). Then take CD (4) to reach D.",
        "Three edges connect four sites. 3 + 2 + 4 = 9 km.",
      ] },
    ],
  },
  {
    goal: "Cover every road", name: "Route inspection",
    purpose: "Inspect every road at least once and return to the depot. Pay for each traversal.",
    measure: "Closed walk",
    step: trace("ABCDACBA", "Repeat AB and BC (purple)", "tree"),
    sections: [
      { title: "Chinese postman algorithm", lines: [
        "Add all edge weights once. Find all nodes of odd degree. If none are odd, an Eulerian circuit already exists.",
        "List all pairings of the odd nodes. Use shortest path distances within each pair, including indirect paths.",
        "Choose the least total pairing cost. Duplicate those paths and add that cost to the original total.",
        "Trace an Eulerian circuit through every edge copy exactly once.",
      ] },
      { title: "Different start and finish", lines: [
        "For fixed distinct endpoints, adjust the list of odd nodes. Remove it if present or add it if absent. Pair the resulting set as above.",
      ] },
      { title: "Repairing odd degrees", lines: [
        "All roads total 22. Only A and C have odd degree.",
        "A–B–C costs 5, less than AC at 7. Repeat AB and BC.",
        "A–B–C–D–A–C–B–A covers all roads. 22 + 5 = 27 km.",
      ] },
    ],
  },
  {
    goal: "Visit every site", name: "Travelling salesperson",
    purpose: "Visit every site and return to the start at minimum cost. A tour need not use every road.",
    measure: "Shortest tour",
    step: trace("ABCDA", "Tour A–B–C–D–A", "added"),
    sections: [
      { title: "Upper bound · nearest neighbour", lines: [
        "Go to the nearest unvisited site. Repeat until all sites are visited, then include the return journey.",
        "Any valid tour gives an upper bound. Try other starts and ties. Keep the smallest tour cost.",
      ] },
      { title: "Lower bound · vertex deletion", lines: [
        "Delete one vertex and its edges. Find a minimum spanning tree on the remaining vertices.",
        "Add the two cheapest distinct edges incident to the deleted vertex. Repeat for other deletions and keep the largest bound.",
        "Deleting a vertex from a tour leaves a spanning path. It cannot cost less than the remaining minimum tree.",
      ] },
      { title: "Proving the optimum", lines: [
        "From A, nearest neighbour gives A–B–C–D–A for 2 + 3 + 4 + 6 = 15.",
        "Delete D. The tree AB, BC costs 5. Reconnect D for 4 + 6.",
        "Bounds agree at 15, so 15 km is optimal.",
      ] },
    ],
  },
];

export default function NetworksGlance() {
  return (
    <section className="db-glance" aria-label="Networks at a glance">
      <header>
        <div>
          <h2>Networks · DB1–5</h2>
          <p><strong>One map, three costs.</strong> Nodes A–D are sites. Each edge is a two-way road weighted by its length in km.
            Decide whether to connect sites, cover roads or visit sites.</p>
        </div>
        <button type="button" onClick={() => window.print()}><Printer size={17} /> Print A4</button>
      </header>
      <div className="db-methods">
        {methods.map(({ goal, name, purpose, step, measure, sections }, index) => (
          <article key={name}>
            <div className="db-goal">0{index + 1} · {goal}</div>
            <h3>{name}</h3>
            <p>{purpose}</p>
            <figure>
              <div className="db-map" role="img" aria-label={network.edges.map(e => e.id + " " + e.weight + " km").join(", ")}><NetworkView network={network} step={step} background="white" /></div>
              <figcaption>{step.caption}</figcaption>
            </figure>
            <div className="db-total">{measure}<strong>{step.runningTotal} km</strong></div>
            {sections.map(({ title, lines }) => (
              <section key={title}>
                <h4>{title}</h4>
                <ol>{lines.map(line => <li key={line}>{line}</li>)}</ol>
              </section>
            ))}
          </article>
        ))}
      </div>
      <aside><strong>Model checks · DB5</strong>　For a tour where revisiting junctions is allowed, complete the distance table with shortest paths.
        Here BD costs 7 via C and AC costs 5 via B. A missing road never means zero cost.
        For one-way roads, model directions explicitly. The undirected odd-degree method no longer applies.</aside>
    </section>
  );
}

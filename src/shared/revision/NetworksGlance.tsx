import { useState } from "react";
import { ChevronDown, GitFork, Printer, Map, MapPin } from "lucide-react";
import NetworkView from "../decision/representations/NetworkView";
import type { EdgeState, Network, SolveStep } from "../decision/types";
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

interface Method {
  goal: string;
  name: string;
  purpose: string;
  result: string;
  principle: string;
  techniques: { title: string; steps: string[] }[];
  distinction: string;
  example: { step: SolveStep; explanation: string };
}

const methods: Method[] = [
  {
    goal: "Connect all nodes",
    name: "Minimum spanning tree",
    purpose: "Choose which links to build so every node can reach every other at the least total cost. Use this for laying cables, pipes or access roads. Pay for each chosen link once.",
    result: "Minimum connector · n − 1 arcs",
    principle: "A spanning tree connects all n nodes without cycles. There is exactly one path between each pair. Removing any tree arc disconnects it. Adding one extra arc creates a cycle.",
    techniques: [
      { title: "Kruskal’s algorithm", steps: [
        "List all arcs in increasing order of weight. Start with no arcs selected.",
        "Accept the next arc if its ends are in different components. Reject it if a path already joins them, since it would close a cycle.",
        "Stop at n − 1 accepted arcs. Record their order and sum their weights.",
      ] },
      { title: "Prim’s algorithm", steps: [
        "Select the specified start node, or any node if none is given.",
        "Choose the lightest arc from any selected node to an unselected node. Add the arc and the new node.",
        "For a matrix, highlight selected rows and cross out selected columns. Take the smallest available entry across all highlighted rows. Repeat until all nodes are included.",
      ] },
    ],
    distinction: "Kruskal can grow separate trees. Prim grows one tree. Both give the minimum total on a connected undirected network. Ties can produce different trees of the same weight.",
    example: {
      step: trace("ABCD", "Tree arcs AB, BC and CD", "tree"),
      explanation: "Prim from C selects CB (3), then BA (2) from the growing tree, then CD (4). Kruskal takes AB, BC, CD in weight order. Both connect four nodes for 2 + 3 + 4.",
    },
  },
  {
    goal: "Traverse every arc",
    name: "Route inspection",
    purpose: "Find the shortest walk covering each arc at least once. Use this for gritting roads or checking every pipe. Repeated arcs are allowed and each traversal adds to the cost.",
    result: "All arc weights + least extra cost",
    principle: "Every arrival needs a departure except at distinct endpoints. A connected network has an Eulerian circuit if all degrees are even. Exactly two odd nodes give an open Eulerian trail between them.",
    techniques: [
      { title: "Closed route · Chinese postman", steps: [
        "Add all arc weights once and list the odd nodes. If there are none, no repeats are needed.",
        "Pair the odd nodes in every possible way. For A, B, C, D compare AB + CD, AC + BD and AD + BC using shortest path distances.",
        "Choose the least total pairing cost. Duplicate every arc along those paths. Only the path endpoints change parity.",
        "Add the extra cost and trace a circuit using each arc copy once. Start and finish at the same node.",
      ] },
      { title: "Open route", steps: [
        "For two specified endpoints, remove each from the odd list if present, or add it if absent. Pair the revised list.",
        "If endpoints are free, compare the permitted choices. Leave exactly the two endpoints odd in the augmented network.",
      ] },
    ],
    distinction: "A shortest path can pass through other nodes. Choosing the cheapest pair first may leave an expensive final pair. Compare whole pairings.",
    example: {
      step: trace("ABCDACBA", "Repeat AB and BC", "tree"),
      explanation: "The arcs total 22. A and C are odd. Repeat A–B–C for 5 instead of AC for 7. A closed walk is A–B–C–D–A–C–B–A. Starting at A and finishing at C would cost just 22.",
    },
  },
  {
    goal: "Visit every node",
    name: "Travelling salesperson",
    purpose: "Plan the cheapest round trip for deliveries or service calls. Visit every destination and return to the start. A valid tour can skip roads.",
    result: "Best lower ≤ optimum ≤ best upper",
    principle: "A Hamiltonian cycle visits each node once before returning. If revisits are allowed, work on a complete table of shortest distances, then expand each journey back into roads.",
    techniques: [
      { title: "Upper bound · nearest neighbour", steps: [
        "Move to the nearest unvisited node. Unlike Prim, choose only from the current node.",
        "After the last visit, add the return cost. No valid tour costs less than the optimum.",
        "Try other starts and ties. Keep the smallest upper bound.",
      ] },
      { title: "Lower bound · vertex deletion", steps: [
        "Delete a node and its arcs. Find a minimum tree spanning the rest.",
        "Add its two cheapest distinct incident arcs. Try other deletions. Keep the largest lower bound.",
        "Any tour loses two arcs and leaves a spanning path when a node is deleted. That path costs at least the tree weight.",
      ] },
    ],
    distinction: "The lower bound may come from a branched graph. Matching bounds prove optimality. Their gap is the most the best known tour could improve.",
    example: {
      step: trace("ABCDA", "Tour A–B–C–D–A", "added"),
      explanation: "AC = 5 via B and BD = 7 via C. From A, nearest neighbour gives A–B–C–D–A for 15. Delete D. The tree costs 5. Add 4 + 6 to prove 15 is optimal.",
    },
  },
];

const icons = [GitFork, Map, MapPin];
const panel = "rounded-2xl border border-slate-300 bg-white shadow-card";

export default function NetworksGlance() {
  const [open, setOpen] = useState<boolean[]>(() => methods.map(() => false));
  const allOpen = open.every(Boolean);
  return (
    <section className="db-glance mt-5 text-slate-700" aria-label="Networks at a glance">
      <header className="flex items-center justify-between gap-2">
        <div>
          <h2>Networks · DB1–5</h2>
          <div className="hidden print:block">Connect sites · traverse links · visit destinations</div>
          <p className="text-xl font-semibold tracking-tight text-slate-900">Network optimisation</p>
        </div>
        <div className="db-print-map"><span>Example network (km)<br />AB 2 · BC 3 · CD 4<br />AD 6 · AC 7</span><NetworkView network={network} background="white" /></div>
        <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50" onClick={() => window.print()}><Printer size={17} /> Print A4</button>
      </header>
      <div className={`db-basics ${panel}`}>
        <h3>DB1 · Read the network</h3>
        <p>A <b>network</b> is a weighted graph. A <b>node</b> is a vertex. An <b>arc</b> links nodes. Its <b>weight</b> measures cost, time or distance. <b>Degree</b> counts incident arc ends. In an undirected network the degrees sum to twice the number of arcs.</p>
        <p>In a <b>weight matrix</b>, read from row to column. Two-way links of equal weight give a symmetric matrix. Check the key for missing arcs. Do not treat a missing arc as free. A shortest-distance table can include indirect journeys.</p>
      </div>
      <div className="mt-6 flex items-center justify-between gap-2 print:hidden">
        <h2 className="text-lg font-semibold text-slate-900">Compare methods</h2>
        <button type="button" className="min-h-11 px-1 text-sm font-semibold text-indigo-700 hover:underline"
          onClick={() => setOpen(methods.map(() => !allOpen))}>
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <div className="db-methods">
        {methods.map(({ goal, name, purpose, result, principle, techniques, distinction, example }, index) => {
          const Icon = icons[index];
          const id = `db-details-${index}`;
          return (
            <article key={name} aria-label={name} className={panel}>
              <h3>
                <button className="db-summary" type="button" aria-expanded={open[index]} aria-controls={id}
                  onClick={() => setOpen(prev => prev.map((value, i) => i === index ? !value : value))}>
                  <span className="db-title">
                    <span className="db-symbol"><Icon size={23} aria-hidden /></span>
                    <span>
                      <span className="db-goal">DB{index + 2} · {goal}</span>
                      <span className="db-name">{name}</span>
                    </span>
                  </span>
                  <span className="db-purpose">{purpose}</span>
                  <span className="db-result">{result}</span>
                  <ChevronDown className="db-chevron" size={20} aria-hidden />
                </button>
              </h3>
              <div id={id} className={open[index] ? "db-details" : "db-details db-closed"}>
                <div className="db-notes">
                  <p>{principle}</p>
                  {techniques.map(({ title, steps }) => (
                    <section key={title}>
                      <h4>{title}</h4>
                      <ol>{steps.map(line => <li key={line}>{line}</li>)}</ol>
                    </section>
                  ))}
                  <p className="db-key">{distinction}</p>
                </div>
                <figure>
                  <div className="db-total">Worked example<strong>{example.step.runningTotal} km</strong></div>
                  <div className="db-map" role="img" aria-label={network.edges.map(e => e.id + " " + e.weight + " km").join(", ")}>
                    <NetworkView network={network} step={example.step} background="white" />
                  </div>
                  <figcaption><b>{example.step.caption}</b> · weights in km</figcaption>
                  <p>{example.explanation}</p>
                </figure>
              </div>
            </article>
          );
        })}
      </div>
      <aside className={panel}>
        <h3>DB5 · Evaluate and refine the model</h3>
        <p><b>Weights.</b> Shorter roads may take longer in traffic. Replace distance with travel time for the relevant time of day and recalculate.</p>
        <p><b>Restrictions.</b> Remove closed links and check connectivity. For a compulsory tree arc, select it before applying Kruskal and reject cycles.</p>
        <p><b>Direction.</b> Model one-way roads with directed arcs. Check that the required journeys remain possible. The undirected odd-node rule no longer applies.</p>
      </aside>
    </section>
  );
}

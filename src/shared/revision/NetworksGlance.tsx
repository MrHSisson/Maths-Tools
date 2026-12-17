import { useState } from "react";
import { ChevronDown, GitFork, Map, MapPin } from "lucide-react";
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
    principle: "On a connected undirected network with positive costs, a cycle means you can remove one link and still reach every node, saving money. Repeating this leaves a tree with n − 1 arcs. Many trees can span the same nodes, so compare their total weights.",
    techniques: [
      { title: "Kruskal’s algorithm", steps: [
        "List all arcs in increasing order of weight. Start with no arcs selected.",
        "Accept the next arc if its ends are in different components. Reject it if a path already joins them, since it would close a cycle.",
        "Stop at n − 1 accepted arcs. Record their order and sum their weights.",
      ] },
      { title: "Prim’s algorithm", steps: [
        "Select the specified start node, or any node if none is given.",
        "Choose the lightest arc from any selected node to an unselected node. Add the arc and the new node.",
        "For a matrix, mark the start column and cross out its row. Circle the smallest available entry in any marked column. Mark the column of the new node and cross out its row. Repeat until all nodes are included.",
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
    principle: "In a connected undirected network, each arc contributes two to the sum of the degrees. The number of odd nodes must therefore be even. On a closed walk each arrival pairs with a departure, so every node needs an even number of arc ends, counting repeated copies. A connected network has an Eulerian circuit if all degrees are even. Exactly two odd nodes give an open Eulerian trail between them.",
    techniques: [
      { title: "Closed route · Chinese postman", steps: [
        "Add all arc weights once and list the odd nodes. If there are none, no repeats are needed.",
        "Pair the odd nodes in every possible way. For A, B, C, D compare AB + CD, AC + BD and AD + BC using shortest path distances.",
        "Choose the least total pairing cost. Duplicate every arc along those paths. Each internal node gains two arc ends and each endpoint gains one. This makes every degree even.",
        "Add the extra cost and trace a circuit using each arc copy once. Start and finish at the same node.",
      ] },
      { title: "Open route", steps: [
        "For two specified endpoints, remove each from the odd list if present, or add it if absent. Find the cheapest pairing of this revised list and duplicate the corresponding shortest paths. Add their cost to the original total.",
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
    principle: "A Hamiltonian cycle visits each node exactly once before returning. Use the original arcs for this problem. If the problem allows repeated visits, form a complete network of shortest distances between destinations. Expand each leg back into roads afterwards. The expanded walk may revisit nodes, so it need not be a Hamiltonian cycle on the original network.",
    techniques: [
      { title: "Upper bound · nearest neighbour", steps: [
        "Move to the nearest unvisited node. Unlike Prim, choose only from the current node.",
        "Include the return to the start. If you get stuck or cannot return, this attempt gives no bound. A completed valid route gives an upper bound because the cheapest valid route can cost no more.",
        "Try other starts and ties. Keep the smallest upper bound.",
      ] },
      { title: "Lower bound · vertex deletion", steps: [
        "On the complete network, delete one node and its incident arcs. Find a minimum spanning tree on the remaining nodes.",
        "Add the weights of the two cheapest distinct arcs from the deleted node. Try other deletions. Keep the largest lower bound.",
        "Deleting a node from a Hamiltonian cycle leaves a spanning path worth at least the tree weight. The two removed arcs together cost at least as much as the cheapest pair. Adding these minima gives a lower bound.",
      ] },
    ],
    distinction: "The lower bound may come from a branched graph. Matching bounds prove optimality. Their gap is the most the best known tour could improve.",
    example: {
      step: trace("ABCDA", "Tour A–B–C–D–A", "added"),
      explanation: "Allow revisits. In the shortest-distance table, A to C costs 5 via B and B to D costs 7 via C. From A, nearest neighbour gives A–B–C–D–A for 2 + 3 + 4 + 6 = 15. Delete D. AB and BC cost 5 together. The cheapest two links back to D cost 4 and 6. The lower bound is 5 + 4 + 6 = 15, so the route is optimal.",
    },
  },
];

const glossary = [
  ["Arc (edge)", "A direct link between two nodes. An arrow restricts travel to the direction shown."],
  ["Bound", "A limit on the optimum. For a minimum cost, a lower bound is at or below the optimum and an upper bound is at or above it."],
  ["Complete network", "Every pair of distinct nodes has a direct link. A connected network can have missing links."],
  ["Component", "A maximal connected part of a graph. No path leads from a node in one component to a node in another."],
  ["Connected network", "There is a path between every pair of nodes, possibly through other nodes."],
  ["Cycle", "A closed path with no repeated nodes except the starting node at the end."],
  ["Degree (valency)", "The number of arc ends at a node in an undirected network. A loop counts twice. Odd and even refer to this count, regardless of the arc weights."],
  ["Eulerian circuit", "A closed trail using every arc exactly once. A node may be visited several times."],
  ["Hamiltonian cycle", "A cycle through every node exactly once before returning to the start. It may leave arcs unused."],
  ["Minimum spanning tree (MST)", "A spanning tree whose arc weights have the smallest possible sum among all spanning trees of the network."],
  ["Network", "A graph with a numerical weight assigned to each arc. The numbers must have a meaning in the model."],
  ["Node (vertex)", "A point representing an object or location. Two crossing roads only meet in the model if a node joins them."],
  ["Path", "A walk in which no node is repeated. A shortest path minimises the sum of the weights, so it can use several arcs."],
  ["Semi-Eulerian network", "A connected undirected network with exactly two odd nodes. A trail can use every arc once by starting at one odd node and finishing at the other."],
  ["Spanning tree", "A selection of arcs joining all the original nodes in a tree. A spanning tree on n nodes has n − 1 arcs."],
  ["Tour", "A closed walk visiting every node. In the general tour problem, visits can be repeated. Check whether a Hamiltonian cycle is required."],
  ["Trail", "A walk that uses no arc more than once. Nodes can recur."],
  ["Tree", "A connected graph with no cycles. Exactly one path joins any two nodes."],
  ["Walk", "A sequence of adjacent nodes and the arcs traversed between them. Nodes and arcs may repeat. A closed walk finishes where it began."],
  ["Weight", "The value assigned to an arc, such as distance, journey time or installation cost. A walk incurs the weight each time it uses the arc."],
  ["Weight matrix", "A table of direct arc weights indexed by node. The key distinguishes an absent arc from a link of weight zero."],
];

function Glossary() {
  const [query, setQuery] = useState("");
  const matches = glossary.filter(entry => entry.join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <details className={panel + " db-glossary"}>
      <summary>Networks glossary <span>{glossary.length} terms</span></summary>
      <input type="search" aria-label="Search terms and definitions" placeholder="Search terms and definitions" value={query} onChange={event => setQuery(event.target.value)} />
      <dl>{matches.map(([term, definition]) => (
        <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>
      ))}</dl>
      {!matches.length && <p role="status">No matches. Try a shorter word or clear the search.</p>}
    </details>
  );
}

const icons = [GitFork, Map, MapPin];
const panel = "rounded-2xl border border-slate-300 bg-white shadow-card";

export default function NetworksGlance() {
  const [open, setOpen] = useState<boolean[]>(() => methods.map(() => false));
  const allOpen = open.every(Boolean);
  return (
    <section className="db-glance mt-5 text-slate-700" aria-label="Networks at a glance">
      <div className={`db-basics ${panel}`}>
        <h3>DB1 · What does the network represent?</h3>
        <p>A <b>network</b> models connections. A <b>node</b> might represent a village, an <b>arc</b> a road and its <b>weight</b> the distance in kilometres. In a cable network the same line could represent a proposed connection and its weight the cost of installing it.</p>
        <p><b>Decide what must be paid for.</b> Installing cable costs money once per link. A gritting lorry incurs a cost each time it travels along a road. A delivery driver must reach every address but can leave whole streets unused.</p>
        <p><b>Read the table carefully.</b> A weight matrix records direct links. Read from row to column and check the symbol for a missing link. Equal weights in both directions give a symmetric matrix. A shortest-distance table can include indirect journeys.</p>
        <p><b>Direct link or shortest journey?</b> If AC is 7 km, AB is 2 km and BC is 3 km, travelling via B costs 5 km. The direct arc still weighs 7 km. Inspecting AC requires travelling along AC itself.</p>
      </div>
      <Glossary />
      <div className="mt-6 flex items-center justify-between gap-2 print:hidden">
        <h2 className="text-lg font-semibold text-slate-900">Choose the method by its purpose</h2>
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
                  <p><b>Why it works. </b>{principle}</p>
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
      <p className="mt-5 text-sm text-slate-600">AQA Further Mathematics 7367 · DB1–5 · Reading guide to Jan Dangerfield, <cite>A Level Further Mathematics for AQA Discrete Student Book</cite>, Cambridge, chapter 2. See key points 2.1–2.7 for trees, 2.8–2.11 for route inspection and 2.12–2.17 for travelling salesperson bounds.</p>
    </section>
  );
}

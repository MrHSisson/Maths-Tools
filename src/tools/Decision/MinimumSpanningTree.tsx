import { treeSkill } from "../../shared/decision/mstSkills";
import { useDevMode } from "../../devMode";
import { tieCycle } from "../../shared/decision/mst";
import {
  DecisionShell,
  type DecisionShellProps,
  generateMstNetwork,
  kruskalTrace,
  primTrace,
  solveKruskal,
  solvePrimMatrix,
  solvePrimNetwork,
  edgeName,
  netOf,
  type DecisionProblem,
  type DecisionProblemExport,
  type GenerateContext,
  type LegendItem,
  type MstKind,
  type SolveStep,
} from "../../shared/decision";

// ═══════════════════════════════════════════════════════════════════════════
// Minimum Spanning Tree — Decision Maths (AQA Further Maths, Discrete: graphs & networks). Three methods on
// DecisionShell, at three levels that are graph size (5–6, 7, 8–9 vertices) plus an optional very large size (10–12):
//   Kruskal's algorithm · Prim's algorithm on the network · Prim's algorithm on a table (the network is given as a
//   table of distances, so Question mode draws only the vertices).
// Every network is connected and crossing-free with distinct weights by default, so the tree, the order of every choice and the
// total are unique — no tie-break rule is ever needed. The maths lives in shared/decision/mst.ts, the working in mstSolve.ts.
// ═══════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "kruskal", label: "Kruskal's algorithm", blurb: "Add the cheapest edges that make no cycle" },
  { key: "primNetwork", label: "Prim's algorithm", blurb: "Grow the tree from one vertex on the network" },
  { key: "primMatrix", label: "Prim's on a table", blurb: "Grow the tree from a distance table" },
  { key: "trees", label: "Spanning trees", blurb: "Recognise, construct and compare spanning trees" },
  { key: "constraints", label: "Constrained trees", blurb: "Handle forbidden and compulsory links" },
];

const KIND: Record<string, MstKind> = { kruskal: "kruskal", primNetwork: "primNetwork", primMatrix: "primMatrix" };

const CONTEXTS = [
  { sites: "offices", thing: "cable", unit: "m", need: "length of cable" },
  { sites: "villages", thing: "fibre-optic cable", unit: "km", need: "length of cable" },
  { sites: "houses", thing: "water pipe", unit: "m", need: "length of pipe" },
  { sites: "schools", thing: "broadband link", unit: "km", need: "length of link" },
  { sites: "farms", thing: "road", unit: "km", need: "length of new road" },
  { sites: "warehouses", thing: "conveyor", unit: "m", need: "length of conveyor" },
];
const pickOne = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];

function generate(level: number, ctx?: GenerateContext): DecisionProblem {
  const lv = Math.min(3, Math.max(1, level)) as 1 | 2 | 3;
  const sub = ctx?.subTool ?? "kruskal";
  const kind = KIND[sub] ?? "kruskal";
  const o = ctx?.options ?? {};
  const { network, start } = generateMstNetwork(lv, kind, o.size === "huge");
  if (sub === "trees" || sub === "constraints") return treeSkill(network, lv, sub === "constraints");
  const n = network.nodes.length;
  const exchange = o.ties === "alternative" ? tieCycle(network) : undefined;
  const inContext = o.setting === "context" || o.setting === "cost" || o.setting === "decimal";
  const c = o.setting === "cost"
    ? { sites: "offices", thing: "data link", need: "installation cost", unit: "pounds" }
    : o.setting === "decimal" ? CONTEXTS[1] : pickOne(CONTEXTS);
  // Half kilometres are exact in the matrix, running totals and printed working.
  const scale = !inContext ? 1 : c.unit === "pounds" ? 10 : c.unit === "m" ? 10 : o.setting === "decimal" ? .5 : 1;
  for (const e of network.edges) e.weight *= scale;
  const quantity = c.unit === "pounds" ? "installation costs" : "distances";

  const tree = kind === "kruskal" ? kruskalTrace(network).tree : primTrace(network, start).tree;
  const total = tree.reduce((t, e) => t + e.weight, 0);
  const order = tree.map(edgeName).join(", ");

  const ask = o.ask ?? "both";

  const wantOrder = ask === "both" || ask === "order";
  const wantWeight = ask === "both" || ask === "weight";
  const how =
    kind === "kruskal" ? "Kruskal's algorithm" : kind === "primNetwork" ? `Prim's algorithm, starting at ${start},` : `Prim's algorithm on the table, starting at ${start},`;
  const asks = [
    wantOrder ? "State the order in which the edges are added" : "",
    wantWeight ? (inContext ? `${wantOrder ? "find" : "Find"} the minimum total ${c.need} needed, in ${c.unit}` : `${wantOrder ? "find" : "Find"} the total weight of the tree`) : "",
  ].filter(Boolean).join(", and ");

  let prompt: string;
  if (kind === "primMatrix") {
    prompt = inContext
      ? `The table shows the ${quantity}, in ${c.unit}, between ${n} ${c.sites} (a blank means no direct link). Connect all the ${c.sites} using ${c.thing}. Use ${how} to find the minimum spanning tree. ${asks}.`
      : `The table shows the weights of the edges of a network with ${n} vertices (a blank means no edge). Use ${how} to find the minimum spanning tree and draw it on the vertices. ${asks}.`;
  } else if (inContext) {
    prompt = `The weights on the network are the ${quantity}, in ${c.unit}, between ${n} ${c.sites}. Connect all the ${c.sites} using ${c.thing}. Use ${how} to find the minimum spanning tree. ${asks}.`;
  } else {
    prompt = `Use ${how} to find a minimum spanning tree for the network. ${asks}.`;
  }

  if (exchange) prompt += " Break ties by choosing the alphabetically first edge. Give one exchange that produces a different minimum tree.";
  const unit = inContext ? ` ${c.unit}` : "";
  const parts = [
    wantOrder ? `Edges added: ${order}` : "",
    wantWeight ? `${wantOrder ? "total " : "Total "}weight ${total}${unit}` : `Tree: ${order}`,
  ].filter(Boolean);

  if (exchange) parts.push(`Swap ${exchange.join(" and ")} for another tree of the same weight`);
  return {
    exchange,
    network,
    level: lv,
    start: kind === "kruskal" ? undefined : start,
    kind,
    prompt,
    answer: { text: parts.join(", ") + ".", edges: tree.map((e) => e.id), value: total },
    matrixMode: kind === "primMatrix" ? "question" : "off",
    vertexOnlyQuestion: kind === "primMatrix",
  };
}

function solve(p: DecisionProblem): SolveStep[] {
  if (p.teachingSteps) return p.teachingSteps;
  const steps = p.kind === "primMatrix" ? solvePrimMatrix(netOf(p), p.start!, (p.level ?? 1) > 1)
    : p.kind === "primNetwork" ? solvePrimNetwork(netOf(p), p.start!) : solveKruskal(netOf(p));
  if (p.exchange) {
    const out = p.exchange.find(id => p.answer.edges!.includes(id))!;
    const add = p.exchange.find(id => id !== out)!;
    const last = steps[steps.length - 1];
    steps.push({ ...last, list: undefined, edgeOrder: undefined, matrixCells: undefined,
      edgeStates: { ...last.edgeStates, [out]: "rejected", [add]: "tree" },
      caption: `Adding ${add} creates a cycle containing ${out}. Remove ${out} to restore a tree. The two edges have equal weight, so the new tree also has weight ${p.answer.value}.`,
    });
  }
  return steps;
}

const LEGEND: LegendItem[] = [
  { swatch: "tree", label: "In the tree" },
  { swatch: "considering", label: "Being weighed" },
  { swatch: "rejected", label: "Rejected (cycle)" },
  { swatch: "visited", label: "In the tree (vertex)" },
];

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioMinimumSpanningTree.tsx) */
export const minimumSpanningTreeProps: DecisionShellProps = {
      generate, solve,
      config: {
        pageTitle: "Minimum Spanning Tree",
        purpose: "Find the cheapest set of edges that joins every vertex, using Kruskal's or Prim's algorithm.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        levelLabels: {
          default: ["5–6 nodes, a cycle to reject", "7 nodes, competing links", "8–9 nodes, several competing cycles"],
          trees: ["Recognise a tree","Construct a tree with a given link","Compare two trees"],
          constraints: ["Forbidden link","Compulsory link","Both restrictions"],
        },
        subTools: SUB_TOOLS,
        matrixMissing: "–",
        legend: LEGEND,
        options: [
          {
            key: "setting", forSubTools: ["kruskal","primNetwork","primMatrix"],
            label: "Setting",
            info: "Whether the question is a plain network or set in a real-life context.",
            choices: [
              { value: "plain", label: "Plain" },
              { value: "context", label: "Distances in context" },
              { value: "decimal", label: "Decimal kilometres" },
              { value: "cost", label: "Installation costs (£)" },
            ],
          },
          {
            key: "ties", forSubTools: ["kruskal","primNetwork","primMatrix"], tab: "numbers", label: "Edge weights",
            info: "Practise exchanging equal-weight edges on a cycle to find a second minimum spanning tree.",
            choices: [{ value: "distinct", label: "All different" }, { value: "alternative", label: "Two minimum trees" }],
          },
          {
            key: "size",
            tab: "numbers",
            label: "Network size",
            info: "How big the network is.",
            forSubTools: ["kruskal", "primNetwork"],
            choices: [
              { value: "level", label: "As the level" },
              { value: "huge", label: "Very large (10–12 vertices, any level)" },
            ],
          },
          {
            key: "ask", forSubTools: ["kruskal","primNetwork","primMatrix"],
            label: "Ask for",
            info: "What to find.",
            choices: [
              { value: "both", label: "Order and total weight" },
              { value: "weight", label: "Total weight only" },
              { value: "order", label: "Order only" },
            ],
          },
        ],
      },
};

export default function App() {
  // Spanning trees and Constrained trees are new since December and not audited yet: Developing-tools mode only
  const dev = useDevMode();
  const props = minimumSpanningTreeProps;
  return <DecisionShell {...props} config={dev ? props.config : { ...props.config, subTools: SUB_TOOLS.filter((t) => t.key !== "trees" && t.key !== "constraints") }} />;
}

// CI contract surface — discovered by src/tests/decision.test.ts.
export const __problem: DecisionProblemExport = {
  templates: [],
  levels: [1, 2, 3],
  subTools: ["kruskal", "primNetwork", "primMatrix", { subTool: "kruskal", options: { size: "huge" } }, { subTool: "primNetwork", options: { size: "huge" } }],
  generate,
  solve,
};

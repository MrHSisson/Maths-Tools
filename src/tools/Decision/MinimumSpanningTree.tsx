import { treeSkill } from "../../shared/decision/mstSkills";
import { useDevMode } from "../../devMode";
import NetworkView from "../../shared/decision/representations/NetworkView";
import { skillPrintWorking } from "../../shared/decision/skillPrintFigure";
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
// Minimum Spanning Tree — Decision Maths (AQA Further Maths, Discrete: graphs & networks).
//   Kruskal's algorithm · Prim's algorithm on the network · Prim's algorithm on a table (the network is given as a
//   table of distances, so Question mode draws only the vertices).
// Two levels each: Level 1 teaches the algorithm on a 5–6 vertex network; Level 2 is practice on 8–9 vertices in context,
// half of the time asking for a maximum tree. Every network is connected and crossing-free with distinct weights, so the
// tree, the order of every choice and the total are unique. The maths lives in shared/decision/mst.ts, the working in mstSolve.ts.
// ═══════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "kruskal", label: "Kruskal's algorithm", blurb: "Add the cheapest edges that make no cycle", levels: 2 },
  { key: "primNetwork", label: "Prim's algorithm", blurb: "Grow the tree from one vertex on the network", levels: 2 },
  { key: "primMatrix", label: "Prim's on a table", blurb: "Grow the tree from a distance table", levels: 2 },
  { key: "trees", label: "Spanning trees", blurb: "Recognise, construct and compare spanning trees" },
  { key: "constraints", label: "Constrained trees", blurb: "Handle forbidden and compulsory links" },
];

const KIND: Record<string, MstKind> = { kruskal: "kruskal", primNetwork: "primNetwork", primMatrix: "primMatrix" };

// Level 2 is set in context, half of the time asking for the maximum tree instead. `what` finishes "The weights on the network are …" or "The table shows …".
interface Context { what: string; goal: string; unit: string }
const LEAST: Context[] = [
  { what: "the lengths of cable, in m, needed between {n} offices", goal: "All the offices are to be connected using as little cable as possible.", unit: "m" },
  { what: "the lengths, in km, of possible fibre-optic links between {n} villages", goal: "All the villages are to be connected using as little fibre as possible.", unit: "km" },
  { what: "the lengths, in m, of possible water pipes between {n} houses", goal: "All the houses are to be connected using as little pipe as possible.", unit: "m" },
  { what: "the costs, in £100s, of building roads between {n} farms", goal: "All the farms are to be joined as cheaply as possible.", unit: "hundred pounds" },
];
const MOST: Context[] = [
  { what: "the numbers of passengers, in hundreds, using each bus link between {n} villages", goal: "Only enough links to join all the villages will be kept, carrying as many passengers as possible.", unit: "hundred passengers" },
  { what: "the speeds, in Mbps, of possible data links between {n} offices", goal: "All the offices are to be connected by links with the greatest total speed.", unit: "Mbps" },
  { what: "the scenery scores of the paths between {n} viewpoints", goal: "A set of paths joining all the viewpoints is to have the greatest total score.", unit: "points" },
];
const pickOne = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
/** weights of the larger networks run 3–60: taking each from 63 turns the minimum tree, and the order it is chosen in, into the maximum tree */
const FLIP = 63;

function generate(level: number, ctx?: GenerateContext): DecisionProblem {
  const sub = ctx?.subTool ?? "kruskal";
  if (sub === "trees" || sub === "constraints") {
    const lv3 = Math.min(3, Math.max(1, level)) as 1 | 2 | 3;
    return treeSkill(generateMstNetwork(lv3, "kruskal").network, lv3, sub === "constraints");
  }
  // Level 1 teaches the algorithm on a small network; Level 2 is practice on a larger one in context
  const lv = level <= 1 ? 1 : 2;
  const kind = KIND[sub] ?? "kruskal";
  const { network, start } = generateMstNetwork(lv === 1 ? 1 : 3, kind);
  const n = network.nodes.length;
  const tree = kind === "kruskal" ? kruskalTrace(network).tree : primTrace(network, start).tree;
  const maximum = lv === 2 && Math.random() < 0.5;
  if (maximum) for (const e of network.edges) e.weight = FLIP - e.weight;
  const total = tree.reduce((t, e) => t + e.weight, 0);
  const order = tree.map(edgeName).join(", ");
  const which = maximum ? "maximum" : "minimum";
  const how = kind === "kruskal" ? "Kruskal's algorithm" : `Prim's algorithm, starting at ${start},`;
  const table = kind === "primMatrix";
  const context = lv === 2 ? pickOne(maximum ? MOST : LEAST) : undefined;
  const given = context
    ? `${table ? "The table shows" : "The weights on the network are"} ${context.what.replace("{n}", String(n))}${table ? " (a dash means no direct link)" : ""}. ${context.goal} `
    : table ? `The table shows the weights of the edges of a network with ${n} vertices (a dash means no edge). ` : "";
  const prompt = `${given}Use ${how} to find a ${which} spanning tree${context ? "" : table ? " and draw it on the vertices" : " for the network"}. State the order in which the edges are added, and the total weight.`;
  const unit = context ? ` ${context.unit}` : "";

  const problem: DecisionProblem = {
    network,
    level: lv,
    start: kind === "kruskal" ? undefined : start,
    kind,
    maximum,
    prompt,
    answer: { text: `Edges added: ${order}, total weight ${total}${unit}.`, edges: tree.map((e) => e.id), value: total },
    matrixMode: table ? "question" : "off",
    vertexOnlyQuestion: table,
    // the table stands with the question, as the tables of Network Fundamentals do
    matrixByQuestion: table,
    writeRoom: table && lv === 1,
  };
  if (lv === 1) return problem;

  // practice: the answer on the picture, without the working
  const numbered = Object.fromEntries((kind === "kruskal" ? [] : [start, ...primTrace(flipped(network, maximum), start).entries.map((x) => x.added)]).map((v, i) => [v, String(i + 1)]));
  problem.teachingSteps = [{
    phase: maximum ? "Maximum spanning tree" : "Minimum spanning tree",
    runningTotal: total,
    totalLabel: "Weight",
    caption: `${maximum ? "Take the largest weight at each choice.\n" : ""}Order: ${order}\nTotal weight = ${tree.map((e) => e.weight).join(" + ")} = ${total}${unit}`,
    edgeStates: Object.fromEntries(network.edges.map((e) => [e.id, tree.some((t) => t.id === e.id) ? "tree" as const : "idle" as const])),
    edgeOrder: Object.fromEntries(tree.map((e, i) => [e.id, String(i + 1)])),
    ...(table ? {
      matrixOrder: numbered,
      matrixCells: tree.flatMap((e) => [{ r: e.from, c: e.to, state: "highlight" as const }, { r: e.to, c: e.from, state: "highlight" as const }]),
      focus: "network" as const,
    } : {}),
  }];
  return problem;
}
/** the network with the weights it had before a maximum question turned them round, for tracing the order */
const flipped = (net: ReturnType<typeof netOf>, maximum: boolean) => (maximum ? { ...net, edges: net.edges.map((e) => ({ ...e, weight: FLIP - e.weight })) } : net);

function solve(p: DecisionProblem): SolveStep[] {
  if (p.teachingSteps) return p.teachingSteps;
  return p.kind === "primMatrix" ? solvePrimMatrix(netOf(p), p.start!, (p.level ?? 1) > 1)
    : p.kind === "primNetwork" ? solvePrimNetwork(netOf(p), p.start!) : solveKruskal(netOf(p));
}

const LEGEND: LegendItem[] = [
  { swatch: "tree", label: "In the tree" },
  { swatch: "considering", label: "Being weighed" },
  { swatch: "rejected", label: "Rejected (cycle)" },
  { swatch: "visited", label: "In the tree (vertex)" },
];

/** the printed answer: the tree drawn on the network, then the working */
const printAnswer = (p: DecisionProblem, steps: SolveStep[]) => (
  <div>
    <div style={{ position: "relative", width: "100%", height: "95mm", overflow: "hidden" }}><NetworkView drawingNetwork={netOf(p)} network={netOf(p)} step={steps[steps.length - 1]} background="#ffffff" /></div>
    {skillPrintWorking(steps)}
  </div>
);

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
          default: ["Learn the algorithm", "Practise: minimum and maximum trees"],
          trees: ["Recognise a tree","Construct a tree with a given link","Compare two trees"],
          constraints: ["Forbidden link","Compulsory link","Both restrictions"],
        },
        subTools: SUB_TOOLS,
        matrixMissing: "–",
        legend: LEGEND,
        legendInWorking: true,
        skillSheet: true,
        skillPrint: { working: printAnswer },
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
  levels: [1, 2],
  subTools: ["kruskal", "primNetwork", "primMatrix"],
  generate,
  solve,
};

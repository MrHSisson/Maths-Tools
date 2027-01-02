import { changedTree, CHANGES_AT, type ChangeType } from "../../shared/decision/mstChanges";
import { useDevMode } from "../../devMode";
import NetworkView from "../../shared/decision/representations/NetworkView";
import { skillPrintWorking } from "../../shared/decision/skillPrintFigure";
import {
  DecisionShell,
  type DecisionShellProps,
  generateMstNetwork,
  fillTable,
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
  { key: "changes", label: "Changing the tree", blurb: "What a change does to a spanning tree, without starting again" },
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
/** taking each weight from the top plus the bottom of its level’s range (2–20, then 3–60) turns the minimum tree, and the order it is chosen in, into the maximum tree */
const FLIP = { 1: 22, 2: 63 };

function generate(level: number, ctx?: GenerateContext): DecisionProblem {
  const sub = ctx?.subTool ?? "kruskal";
  if (sub === "changes") {
    const lv3 = Math.min(3, Math.max(1, level)) as 1 | 2 | 3;
    return changedTree(lv3, ctx?.options[`change${lv3}`] || CHANGES_AT[lv3].join(","));
  }
  // Level 1 teaches the algorithm on a small network; Level 2 is practice on a larger one in context
  const lv = level <= 1 ? 1 : 2;
  const kind = KIND[sub] ?? "kruskal";
  const drawn = generateMstNetwork(lv === 1 ? 1 : 3, kind);
  const start = drawn.start;
  // the table is never drawn in full, so it can hold many more edges: about 1.6 a vertex at Level 1 and 2.4 at Level 2
  const network = kind === "primMatrix" ? fillTable(drawn.network, Math.round(drawn.network.nodes.length * (lv === 1 ? 1.6 : 2.4)), lv === 1 ? 20 : 60) : drawn.network;
  const n = network.nodes.length;
  const tree = kind === "kruskal" ? kruskalTrace(network).tree : primTrace(network, start).tree;
  // the teacher ticks minimum, maximum or both (both until changed)
  const maximum = pickOne((ctx?.options.tree || "minimum,maximum").split(",")) === "maximum";
  if (maximum) for (const e of network.edges) e.weight = FLIP[lv] - e.weight;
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
    drawnNetwork: table ? { nodes: network.nodes, edges: tree } : undefined,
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
  return problem;
}

function solve(p: DecisionProblem): SolveStep[] {
  if (p.teachingSteps) return p.teachingSteps;
  return p.kind === "primMatrix" ? solvePrimMatrix(netOf(p), p.start!, p.maximum)
    : p.kind === "primNetwork" ? solvePrimNetwork(netOf(p), p.start!, p.maximum) : solveKruskal(netOf(p), p.maximum);
}

const CHANGE_LABEL: Record<ChangeType, string> = { include: "Must Include", free: "Free Link", banned: "Link Banned", place: "Place Removed", offered: "New Link Offered", network: "Network", table: "Table" };

const LEGEND: LegendItem[] = [
  { swatch: "tree", label: "In the tree" },
  { swatch: "considering", label: "Being weighed" },
  { swatch: "rejected", label: "Rejected (cycle)" },
  { swatch: "visited", label: "In the tree (vertex)" },
];

/** the printed answer: the tree drawn on the network, then the working */
const printAnswer = (p: DecisionProblem, all: SolveStep[]) => {
  // paper is read like the laptop: one line for each edge, not the phone's table-then-network pair
  const steps = all.filter((s) => !s.lookUp).map((s) => (s.wide ? { ...s, ...s.wide } : s));
  return (
  <div>
    {/* Prim on a table is answered on the dots: only the tree is drawn */}
    <NetworkView drawingNetwork={p.drawnNetwork ?? netOf(p)} network={steps[steps.length - 1].network ?? netOf(p)} step={steps[steps.length - 1]} background="#ffffff" printScale />
    {/* each step on one line (the closing summary keeps its three), so the longest working stays on its page */}
    {skillPrintWorking(steps.map((s, i) => (i < steps.length - 1 ? { ...s, caption: s.caption.replace(/\n/g, " ") } : s)))}
  </div>
  );
};

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioMinimumSpanningTree.tsx) */
export const minimumSpanningTreeProps: DecisionShellProps = {
      generate, solve,
      config: {
        pageTitle: "Minimum Spanning Tree",
        noRotate: true,
        purpose: "Find the cheapest set of edges that joins every vertex, using Kruskal's or Prim's algorithm.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        levelLabels: {
          default: ["Learn the algorithm", "Practise in context"],
          changes: ["A link is forced in, or free", "A link or place is lost, or a link offered", "Build from a link that exists"],
        },
        subTools: SUB_TOOLS,
        matrixMissing: "–",
        options: [
          {
            key: "tree", label: "Tree Types", info: "Which spanning trees the questions ask for.", forSubTools: ["kruskal", "primNetwork", "primMatrix"],
            multi: true, defaultFor: () => "minimum,maximum",
            choices: [{ value: "minimum", label: "Minimum" }, { value: "maximum", label: "Maximum" }],
          },
          ...([1, 2, 3] as const).map((lv) => ({
            key: `change${lv}`, label: lv === 3 ? "Data Forms" : "Change Types",
            info: lv === 3 ? "Whether the network is drawn or given as a table." : "Which changes the questions make to the tree.",
            forSubTools: ["changes"], forLevels: [lv], multi: true, defaultFor: () => CHANGES_AT[lv].join(","),
            choices: CHANGES_AT[lv].map((value) => ({ value, label: CHANGE_LABEL[value] })),
          })),
        ],
        legend: LEGEND,
        legendInWorking: true,
        skillSheet: true,
        skillPrint: { working: printAnswer },
      },
};

export default function App() {
  // Changing the tree is not audited yet: Developing-tools mode only
  const dev = useDevMode();
  const props = minimumSpanningTreeProps;
  return <DecisionShell {...props} config={dev ? props.config : { ...props.config, subTools: SUB_TOOLS.filter((t) => t.key !== "changes") }} />;
}

// CI contract surface — discovered by src/tests/decision.test.ts.
export const __problem: DecisionProblemExport = {
  templates: [],
  levels: [1, 2],
  subTools: ["kruskal", "primNetwork", "primMatrix", "changes"],
  generate,
  solve,
};

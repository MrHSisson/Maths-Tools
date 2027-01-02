import { cycles, practicalTour } from "../../shared/decision/tspSkills";
import {
  DecisionShell,
  type DecisionShellProps,
  generateTsp,
  solveTsp,
  type DecisionProblem,
  type DecisionProblemExport,
  type GenerateContext,
  type LegendItem,
  type TspKind,
} from "../../shared/decision";

// ═══════════════════════════════════════════════════════════════════════════
// Travelling Salesperson — Decision Maths (AQA Further Maths, Discrete: the travelling salesperson problem), on
// DecisionShell. Five question types, including Hamiltonian cycles and practical tours.
//   Nearest neighbour (the UPPER bound, from one start or two) · Lower bound (delete a vertex, minimum spanning tree of the
//   rest, add its two shortest edges) · Both bounds (and the interval the optimal tour lies in).
// Levels: a complete network · a practical network (complete the table of least distances first) · a practical network where a
// direct edge is not the shortest way. Every question is unambiguous: tie-free nearest-neighbour choices, unique shortest routes,
// and a lower bound whose tree and links are the only possible ones. Maths in shared/decision/tsp.ts + tspBounds.ts,
// generation in tspGenerate.ts, working in tspSolve.ts; validate.ts and src/tests/tspBounds.test.ts check it independently.
// ═══════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "cycles", label: "Hamiltonian cycles", blurb: "Check visits and construct a cycle" },
  { key: "upper", label: "Nearest neighbour", blurb: "Build a tour for an upper bound" },
  { key: "lower", label: "Lower bound", blurb: "Delete a vertex and use a minimum spanning tree" },
  { key: "bounds", label: "Both bounds", blurb: "Find the upper and lower bound together" },
  { key: "table", label: "Practical tours", blurb: "Trace journeys and interpret bounds on real roads" },
];
const KIND: Record<string, TspKind> = { upper: "tspNN", lower: "tspLower", bounds: "tspBounds", table: "tspTable" };

function generate(level: number, ctx?: GenerateContext): DecisionProblem {
  const lv = Math.min(3, Math.max(1, level)) as 1 | 2 | 3;
  const kind = KIND[ctx?.subTool ?? "upper"] ?? "tspNN";
  const o = ctx?.options ?? {};
  const focus = kind === "tspNN" && o.tour === "suboptimal" ? "suboptimal" : kind === "tspLower" && o.deletions === "compare" ? "compare" : kind === "tspBounds" && o.interval === "equal" ? "equal" : undefined;
  return generateTsp(lv, kind, { focus, starts: o.starts === "two" ? 2 : 1, setting: o.setting === "context" ? "context" : "plain", weights: o.weights === "holds" ? "holds" : o.weights === "breaks" ? "breaks" : "either" });
}

const LEGEND: LegendItem[] = [
  { swatch: "tree", label: "In the tour / tree" },
  { swatch: "considering", label: "This step" },
  { swatch: "added", label: "New table entry / link to deleted vertex" },
  { swatch: "rejected", label: "Not the shortest way" },
  { swatch: "indirect", label: "Via other vertices" },
  { swatch: "current", label: "Current vertex" },
  { swatch: "visited", label: "Visited" },
  { swatch: "deleted", label: "Deleted vertex" },
];

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioTravellingSalesperson.tsx) */
export const travellingSalespersonProps: DecisionShellProps = {
      generate: (level, ctx) => ctx?.subTool==="cycles" ? cycles(level) : ctx?.subTool==="table" ? practicalTour(level) : generate(level,ctx),
      solve: p => p.teachingSteps ?? solveTsp(p),
      config: {
        pageTitle: "Travelling Salesperson",
        noRotate: true,
        purpose: "Find upper and lower bounds for the shortest tour that visits every vertex, using the nearest-neighbour method and the deleted-vertex method.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        levelLabels: {
          upper: ["Complete network (K4–K6)", "Practical network — complete the table of least distances first", "Practical network where direct edges aren't the shortest route"],
          lower: ["Complete network (K5–K6)", "Practical network — complete the table of least distances first", "Practical network where direct edges aren't the shortest route"],
          bounds: ["Complete network (K5–K6)", "Practical network — complete the table of least distances first", "Practical network where direct edges aren't the shortest route"],
          cycles: ["Check a walk", "Construct or test a cycle", "Evaluate a practical tour"],
          table: ["Trace a stop order", "Turn a nearest-neighbour tour into a drive", "Include service time in both bounds"],
        },
        subTools: SUB_TOOLS,
        legend: LEGEND,
        options: [
          {
            key: "tour", tab: "method", label: "Tour quality", forSubTools: ["upper"],
            info: "Choose an example where the nearest-neighbour tour can be improved.",
            choices: [{ value: "any", label: "Any tour" }, { value: "suboptimal", label: "Suboptimal tour" }],
          },
          {
            key: "deletions", tab: "method", label: "Vertex deletion", forSubTools: ["lower"],
            info: "Compare two different lower bounds from the same distance table.",
            choices: [{ value: "one", label: "One vertex" }, { value: "compare", label: "Compare two deletions" }],
          },
          {
            key: "interval", tab: "method", label: "Bounds", forSubTools: ["bounds"],
            info: "When the bounds agree the tour is provably optimal.",
            choices: [{ value: "gap", label: "Distinct bounds" }, { value: "equal", label: "Matching bounds" }],
          },
          {
            key: "starts",
            tab: "method",
            label: "Start vertices",
            info: "How many start vertices the nearest-neighbour method tries.",
            forSubTools: ["upper"],
            choices: [
              { value: "one", label: "One start vertex" },
              { value: "two", label: "Two (better bound)" },
            ],
          },
          {
            key: "weights",
            forSubTools: ["upper","lower","bounds"],
            tab: "numbers",
            label: "Initial weights",
            info: "Whether the distances obey the triangle inequality.",
            choices: [
              { value: "either", label: "Either" },
              { value: "holds", label: "Triangle inequality holds (distances)" },
              { value: "breaks", label: "Triangle inequality broken (times, costs)" },
            ],
          },
          {
            key: "setting",
            forSubTools: ["upper","lower","bounds"],
            label: "Setting",
            info: "Whether the question is a plain network or set in a real-life context.",
            choices: [
              { value: "plain", label: "Plain" },
              { value: "context", label: "In context" },
            ],
          },
        ],
      },
};

export default function App() {
  return <DecisionShell {...travellingSalespersonProps} />;
}

// CI contract surface — discovered by src/tests/decision.test.ts.
export const __problem: DecisionProblemExport = {
  templates: [],
  levels: [1, 2, 3],
  subTools: ["upper", { subTool: "upper", options: { weights: "holds" } }, { subTool: "upper", options: { weights: "breaks", setting: "context" } }, { subTool: "bounds", options: { weights: "holds" } }, { subTool: "bounds", options: { weights: "breaks" } }, { subTool: "table", options: { weights: "breaks" } }, { subTool: "upper", options: { starts: "two" } }, { subTool: "upper", options: { setting: "context" } }, "lower", "bounds", "table"],
  generate,
  solve: solveTsp,
};

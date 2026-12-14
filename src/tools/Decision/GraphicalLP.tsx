import OpenSolution from "../../shared/decision/OpenSolution";
import { DecisionShell, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import type { DecisionShellProps, ShellOption } from "../../shared/decision/types";
import GxCanvas, { GxPrintFigure, GxPrintWorking, GxStageFigure } from "../../shared/decision/GxWorking";
import { generateRegion } from "../../shared/decision/lpGraphGen";
import { generateSolve } from "../../shared/decision/lpGraphSolveGen";
import { generateReason } from "../../shared/decision/lpGraphReasonGen";
import { solveOptimise, solveReason, solveRegion } from "../../shared/decision/lpGraphSolve";

// ═══════════════════════════════════════════════════════════════════════════════
// Graphical Linear Programming — Decision Maths DD2 (AQA 7367), on DecisionShell with a graph and the written working as its picture. Brief:
// specs/linear-programming-graphical.md. Sub-tools: Draw the region and Solve a problem (three levels each), Integer solutions (two levels) and Reasoning (two levels so far).
// ═══════════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "region", label: "Draw the region", levels: 3, blurb: "Draw the lines, shade out, label R and find the vertices" },
  { key: "solve", label: "Solve a problem", levels: 3, blurb: "Optimise by the sliding objective line or a table of the vertices" },
  { key: "integer", label: "Integer solutions", levels: 2, blurb: "The best whole-number point, and why rounding is not enough" },
  { key: "reason", label: "Reasoning", levels: 2, blurb: "Redundant and binding constraints; what changes when the problem changes" },
];

const ticked = (v: string | undefined, fallback: string): string[] => (v ? v : fallback).split(",").filter(Boolean);

function generate(level: number, ctx?: GenerateContext): DecisionProblem {
  const o = ctx?.options ?? {};
  if (ctx?.subTool === "reason") {
    const q = generateReason(level, { start: ticked(o.gxStartR, "diagram"), shading: ticked(o.gxShade, "out"), show: o.gxShow, types: ticked(o.gxRType, "redundant,binding"), changes: ticked(o.gxCType, "objective,limit,added") });
    return { kind: "reason", level, gx: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" };
  }
  if (ctx?.subTool === "integer") {
    const q = generateSolve(level, { start: ticked(o.gxStartI, level === 2 ? "story" : "bare"), shading: ticked(o.gxShade, "out"), methods: ["line"], show: o.gxShow }, { imethods: ticked(o.gxIntMethod, "grid"), senses: ticked(o.gxAim, "max,min") });
    return { kind: "integer", level, gx: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" };
  }
  if (ctx?.subTool === "solve") {
    const q = generateSolve(level, { start: ticked(o.gxStartS, level === 3 ? "story" : "bare"), shading: ticked(o.gxShade, "out"), methods: ticked(o.gxMethod, "line"), show: o.gxShow });
    return { kind: "solve", level, gx: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" };
  }
  const q = generateRegion(level, { start: ticked(o.gxStart, level === 1 ? "bare" : "story"), shading: ticked(o.gxShade, "out"), show: o.gxShow, corners: o.gxAsk !== "region" });
  return { kind: "region", level, gx: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" };
}

const solve = (p: DecisionProblem): SolveStep[] => (p.gx?.kind === "reason" ? solveReason(p) : p.gx?.kind === "solve" || p.gx?.kind === "integer" ? solveOptimise(p) : solveRegion(p));
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <GxCanvas p={p} step={step} />;
const renderSolution = (p: DecisionProblem, steps: SolveStep[]) => <OpenSolution problem={p} steps={steps} />;

const OPTIONS: ShellOption[] = [
  {
    key: "gxStart", label: "Starting From", info: "Whether the student is given the inequalities or first forms them from a situation. Level 1 gives the inequalities by default; Levels 2 and 3 give a situation.",
    forSubTools: ["region"], multi: true, defaultFor: (lv: number) => (lv === 1 ? "bare" : "story"),
    choices: [{ value: "bare", label: "Inequalities" }, { value: "story", label: "A Situation", sub: "in sentences" }],
  },
  {
    key: "gxAsk", label: "Ask For", info: "How far the question goes: whether the student also has to find the corner points of the region, or whether the task ends once the region is drawn. The same region is used either way; only the working, the picture and the answer change.",
    forSubTools: ["region"], displayOnly: true, defaultFor: () => "vertices",
    choices: [{ value: "vertices", label: "Region And Vertices" }, { value: "region", label: "Region Only", sub: "no corners to find" }],
  },
  {
    key: "gxShade", label: "Shading", info: "Which side of each line is shaded: the unwanted side, so the feasible region is left clear, or the side that satisfies it, so the region is where the tints overlap. Only the picture changes: the question stays the same.",
    forSubTools: ["region", "solve", "integer", "reason"], multi: true, displayOnly: true, tab: "display", defaultFor: () => "out",
    choices: [{ value: "out", label: "Shade Out" }, { value: "in", label: "Shade In" }],
  },
  {
    key: "gxStartS", label: "Starting From", info: "Whether the student is given the inequalities, forms them from a situation, or is given the region already drawn. A situation is not offered at Level 2, whose objective has a negative coefficient and so no profit or cost to describe.",
    forSubTools: ["solve"], multi: true, defaultFor: (lv: number) => (lv === 3 ? "story" : "bare"),
    choices: [{ value: "bare", label: "Inequalities" }, { value: "story", label: "A Situation", sub: "in sentences", forLevels: [1, 3] }, { value: "diagram", label: "Diagram Given", sub: "the region is drawn" }],
  },
  {
    key: "gxMethod", label: "Method", info: "How the best point is found: slide an objective line across the region, or work out the objective at every vertex. Tick one or both; the same question is shown either way.",
    forSubTools: ["solve"], multi: true, displayOnly: true, tab: "display", defaultFor: () => "line",
    choices: [{ value: "line", label: "Sliding Line" }, { value: "table", label: "Vertex Table" }],
  },
  {
    key: "gxShow", label: "Working Shown", info: "How much of the working is written out: every step, only the step that finds the vertices and the answer, or the answer alone. Only the working changes: the question stays the same.",
    forSubTools: ["region", "solve", "integer", "reason"], displayOnly: true, tab: "display", defaultFor: () => "full",
    choices: [{ value: "full", label: "Full Working" }, { value: "vertices", label: "Answer And Vertices" }, { value: "answer", label: "Answer Only" }],
  },
  {
    key: "gxRType", label: "Question Types", info: "Which reasoning question is asked: spot the constraint that makes no difference to the region and say why, or find the optimum and say which constraints are used up and how much slack the others have. Tick one or both.",
    forSubTools: ["reason"], forLevels: [1], multi: true, defaultFor: () => "redundant,binding",
    choices: [{ value: "redundant", label: "Redundant Constraint" }, { value: "binding", label: "Binding Constraints" }],
  },
  {
    key: "gxStartR", label: "Starting From", info: "Whether the student reads the graph, is given the inequalities, or forms them from a situation. Reading the graph is the default: this skill is about noticing what the picture shows.",
    forSubTools: ["reason"], multi: true, defaultFor: () => "diagram",
    choices: [{ value: "diagram", label: "Diagram Given", sub: "the region is drawn" }, { value: "bare", label: "Inequalities" }, { value: "story", label: "A Situation", sub: "in sentences", forLevels: [1] }],
  },
  {
    key: "gxCType", label: "Question Types", info: "What changes in the problem the student then solves again: the objective, a limit that moves to a new value, or a new limit that cuts off the old optimum. Tick any. The old optimum is given, and the optimal point always moves.",
    forSubTools: ["reason"], forLevels: [2], multi: true, defaultFor: () => "objective,limit,added",
    choices: [{ value: "objective", label: "Objective Changes" }, { value: "limit", label: "A Limit Changes" }, { value: "added", label: "A Limit Is Added" }],
  },
  {
    key: "gxStartI", label: "Starting From", info: "Whether the student is given the inequalities, forms them from a situation, or is given the region already drawn. Level 2 is a situation by default.",
    forSubTools: ["integer"], multi: true, defaultFor: (lv: number) => (lv === 2 ? "story" : "bare"),
    choices: [{ value: "bare", label: "Inequalities" }, { value: "story", label: "A Situation", sub: "in sentences" }, { value: "diagram", label: "Diagram Given", sub: "the region is drawn" }],
  },
  {
    key: "gxAim", label: "Objective", info: "Whether the whole-number question maximises a profit, where the best whole point usually rounds down, or minimises a cost, where it usually rounds up. Level 1 always maximises.",
    forSubTools: ["integer"], forLevels: [2], multi: true, defaultFor: () => "max,min",
    choices: [{ value: "max", label: "Maximise A Profit" }, { value: "min", label: "Minimise A Cost" }],
  },
  {
    key: "gxIntMethod", label: "Integer Method", info: "How the whole-number points are searched: test the four points around the optimum on the grid, or list the greatest whole y for each whole x near it. Tick one or both; the same question is shown either way.",
    forSubTools: ["integer"], multi: true, displayOnly: true, tab: "display", defaultFor: () => "grid",
    choices: [{ value: "grid", label: "Lattice Grid", sub: "the four points around" }, { value: "table", label: "Best y For Each x", sub: "greatest y, or least y when minimising" }],
  },
];

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioGraphical.tsx) */
export const graphicalProps: DecisionShellProps = {
  generate, solve, renderCanvas, renderSolution,
  config: {
        pageTitle: "Graphical Linear Programming",
        purpose: "Draw the feasible region of a linear programming problem and optimise over it: plot each constraint, shade out the unwanted side, label the region, find its vertices exactly, then slide an objective line or test the vertices to find the best point.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        hideMatrix: true,
        skillSheet: true,
        questionStage: { hasFigure: (p) => p.gx?.start === "diagram", blankCanvas: () => true, figure: (p) => <GxStageFigure p={p} /> },
        // on paper the blank axes are printed under each question, one question to a page, and the answers page has the finished graph
        skillPrint: { figure: (p) => <GxPrintFigure p={p} />, working: (p) => <GxPrintWorking p={p} />, perPage: true, dots: false, noBox: true },
        noSandbox: true,
        levelLabels: {
          region: ["Sloped lines on the origin side", "Adds bounds and vertical or horizontal lines, up to five constraints", "A region away from the origin, or a line through it"],
          solve: ["Maximise over a region on the origin side", "Maximise with a negative coefficient, over a region with bounds", "Minimise a cost over a region away from the origin"],
          integer: ["The nearest whole-number point is the best", "The nearest whole-number point is not the best, maximising or minimising"],
          reason: ["Notice: a redundant constraint, or which constraints are binding", "Change: the objective changes, a limit changes or a new limit is added, and the problem is solved again"],
          default: ["One question"],
        },
        subTools: SUB_TOOLS,
        options: OPTIONS,
      },
};

export default function App() {
  return <DecisionShell {...graphicalProps} />;
}

export const __seed = { generate, subTools: SUB_TOOLS, options: OPTIONS };

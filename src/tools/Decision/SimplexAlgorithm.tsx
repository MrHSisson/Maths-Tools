import OpenSolution from "../../shared/decision/OpenSolution";
import { DecisionShell, type DecisionShellProps, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import type { ShellOption } from "../../shared/decision/types";
import SxCanvas, { SxPrintFigure, SxPrintWorking, SxStageFigure } from "../../shared/decision/SxWorking";
import { generateSimplex, type SxKind } from "../../shared/decision/lpSimplexGen";
import { solveSimplex, questionBlocks } from "../../shared/decision/lpSimplexSolve";

// ═════════════════════════════════════════════════════════════════════════════════════════════
// The Simplex Algorithm — Decision Maths DD3 and DD4 (AQA 7367), built on DecisionShell with the written working (the tableau and the row operations) as its
// picture. Plan: specs/linear-programming-simplex.md. Four sub-tools: set up a tableau, carry out one pivot, solve a problem, interpret a tableau.
// The numbers are designed from a whole optimum and checked against a niceness budget by level (lpSimplexGen.ts); the exact engine is lpSimplex.ts.
// ═════════════════════════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "setup", label: "Set up the tableau", levels: 3, blurb: "Slack variables, equations and the initial tableau" },
  { key: "interpret", label: "Read a tableau", levels: 2, blurb: "Optimal? The values, the binding constraints" },
  { key: "practical", label: "Is it practical?", levels: 2, blurb: "Given a fractional optimum, find the best practical plan" },
  { key: "solve", label: "Solve a problem", levels: 3, blurb: "The whole simplex algorithm, or one iteration of it" },
  { key: "forms", label: "Non-standard problems", levels: 3, blurb: "Lower bounds, minimise, ≥ constraints and equalities" },
];

const ticked = (v: string | undefined, fallback: string): string[] => (v ? v : fallback).split(",").filter(Boolean);

/** one of the ticked sizes ("3x3"), as [variables, constraints] */
function pickSize(sizes: string[]): [number, number] {
  const z = sizes[Math.floor(Math.random() * sizes.length)] ?? "2x2";
  const [a, b] = z.split("x").map(Number);
  return [a, b];
}

function generate(level: number, ctx?: GenerateContext): DecisionProblem {
  const o = ctx?.options ?? {};
  const key = (ctx?.subTool ?? "solve") as string;
  // Non-standard problems: each level is its own change of form, set up or solved. (Level 1 a lower bound, Level 2 a minimise or a ≥ constraint, Level 3 an equality.)
  const nonStandard = key === "forms";
  // Solve can stop after one iteration (a pivot question); Non-standard problems can stop at the set-up or the first pivot
  // the "make it feasible" stages are offered only where the start needs a pivot, so the option is absent (never seen here) everywhere else
  const stage = nonStandard ? (o.sxStage1 ?? o.sxStage2 ?? o.sxStage3) : undefined;
  const kind: SxKind = nonStandard ? (stage === "feasible" ? "feasible" : stage === "plus" ? "feasiblePlus" : "solve") : key === "solve" && o.sxWork === "one" ? "pivot" : key === "interpret" && level === 2 ? "reverse" : (key as SxKind);
  const changes = nonStandard;
  const FORMS_BY_LEVEL: Record<number, string[]> = { 1: ["lower"], 2: ["min", "ge"], 3: ["eq"] };
  const levelForms = FORMS_BY_LEVEL[level] ?? ["ge"];
  const pickedForms = ticked(o.sxForms, levelForms.join(",")).filter((f) => levelForms.includes(f));
  // Is it practical? draws its size here (left to the generator, a 4 × 4, which is always accepted, crowds out a 3 × 3 that needs a situation); a 4 × 4 is always inequalities
  const practicalSize = key === "practical" ? pickSize(ticked(o.sxSize, level === 1 ? "2x2" : "3x3")) : undefined;
  const contexts = kind === "pivot" ? ["bare"] : key === "interpret" ? ticked(o.sxCtxR, "story,table") : nonStandard ? ticked(o.sxCtxF, "bare") : key === "practical" ? (practicalSize![0] === 4 ? ["bare"] : ticked(o.sxCtxP, "bare")) : ticked(key === "solve" ? o.sxContextS : o.sxContext, level === 2 ? "story,table" : level === 3 && (key === "setup" || key === "solve") ? "story" : "bare");
  const wordsAtL3 = !contexts.includes("bare");
  // Read a tableau: its own size is drawn from the ticked ones, and the problem is designed and judged at that size (two variables is Level 1's, three Level 2's, four Level 3's)
  const readSize = key === "interpret" ? pickSize(ticked(o.sxSizeR, "2x2,3x3")) : undefined;
  // Non-standard problems at Levels 2 and 3 can be a small problem (two variables): the skill is the change of form, not the size
  const needsPivot = (f: string): boolean => f === "ge" || f === "eq" || (f === "lower" && o.sxMethod === "rows");
  // the form is drawn here, so a ticked form is drawn as often as the others (left to the generator, the form that is easiest to build crowds out the rest); a "make it feasible" stage draws only a form that needs the pivot
  const formPool = (stage === "feasible" || stage === "plus") && pickedForms.some(needsPivot) ? pickedForms.filter(needsPivot) : pickedForms;
  const formPick = nonStandard && level >= 2 && formPool.length ? formPool[Math.floor(Math.random() * formPool.length)] : undefined;
  // two variables is possible for a ≥ constraint and for an equality split into two inequalities; a minimise (the best plan uses one variable, so it takes one iteration) and an equality kept as a row cannot be built that small, so they are three variables
  const smallOk = formPick === "ge" || (formPick === "eq" && o.sxMethod !== "rows");
  const drawnSize = formPick ? pickSize(ticked(o.sxSizeF, "2x2")) : undefined;
  const formsSize: [number, number] | undefined = drawnSize && drawnSize[0] === 2 && !smallOk ? [3, 3] : drawnSize;
  // a two-variable problem is judged by the Level 1 budget for a ≥ constraint and the Level 2 budget for an equality
  // Is it practical? has two levels: two variables where rounding down is not the best plan (Level 1), and three or four variables where rounding to the nearest also breaks a limit (Level 2)
  const practicalDesign = key === "practical" ? (level === 1 ? 2 : 3) : undefined;
  const design = practicalDesign ?? (readSize ? (readSize[0] === 2 ? 1 : readSize[0] === 3 ? 2 : 3) : formsSize && formsSize[0] === 2 ? (formPick === "ge" ? 1 : 2) : level);
  const tableauTicks = ticked(o.sxTableau, "optimal,part");
  const startTicks = ticked(o.sxStart, "initial");
  const q = generateSimplex(design, {
    kind,
    anySize: !!readSize || !!formsSize || (key === "practical" && level === 1),
    tableau: key === "interpret" && kind === "interpret" ? (tableauTicks.length === 1 ? (tableauTicks[0] as "optimal" | "part") : "either") : undefined,
    vars: [],
    cons: [],
    sizes: readSize ? [readSize] : formsSize ? [formsSize] : practicalSize ? [practicalSize] : ticked(o.sxSize, level === 1 ? "2x2" : "3x3").map((z): [number, number] => { const [a, b] = z.split("x").map(Number); return [a, b]; }).map(([n, m]): [number, number] => (nonStandard && wordsAtL3 ? [n, Math.min(m, 2)] : [n, m])),
    hard: level === 3 && (key === "setup" || key === "solve") ? ticked(key === "solve" ? o.sxHardS : o.sxHard, "percent,either") : undefined,
    nonStandard: changes,
    forms: !changes ? ["standard"] : formPick ? [formPick] : pickedForms.length ? pickedForms : levelForms,
    startAt: key === "solve" && (startTicks.length === 2 ? Math.random() < 0.5 : startTicks[0] === "later") ? "later" : "initial",
    method: o.sxMethod === "rows" ? "rows" : "substitute",
    context: contexts,
    pivotGiven: o.sxPivot === "given",
    whole: key === "solve" && o.sxWhole === "on",
    wholeMethods: ticked(key === "solve" ? o.sxWholeMS : o.sxWholeM, key === "practical" && level === 2 ? "room" : "points"),
    alwaysFractional: o.sxWholeType === "fractional",
    layout: o.sxLayout === "B" ? "B" : "A",
  });
  return { kind: q.data.kind, level, sx: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" };
}

const solve = (p: DecisionProblem): SolveStep[] => solveSimplex(p);
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <SxCanvas p={p} step={step} />;
const renderSolution = (p: DecisionProblem, steps: SolveStep[]) => <OpenSolution problem={p} steps={steps} />;

const OPTIONS: ShellOption[] = [
  {
    key: "sxSize", label: "Size", info: "How many variables and how many constraints the problem has (so how many rows the tableau has): 2 × 3 is two variables and three constraints. Level 1 has two variables and Levels 2 and 3 have three. At Level 1 tick either or both and each question draws one. In Is it practical? Level 1 is always 2 × 2, and Level 2 is 3 × 3 or, as an extension, 4 × 4. An asterisk marks an extension that is unlikely to come up.", 
    forSubTools: ["setup", "solve", "forms", "practical"], forSubToolLevels: { setup: [1], solve: [1], forms: [1], practical: [2] }, multi: true, defaultFor: (lv: number) => (lv === 1 ? "2x2" : "3x3"),
    choices: [
      { value: "2x2", label: "2 × 2", forLevels: [1] }, { value: "2x3", label: "2 × 3", forLevels: [1] }, { value: "3x3", label: "3 × 3", forLevels: [2] }, { value: "4x4", label: "4 × 4*", forLevels: [2] },
    ],
  },
  {
    key: "sxSizeF", label: "Size", info: "How many variables and how many limits the problem has before the ≥ constraint or the equality is added, which is one more constraint: 2 × 2 is two variables and two limits, so three constraints in all. The small problem keeps the practice on the change of form. A minimise, and an equality kept as a row, cannot be built that small, so they are always 3 × 3. Tick either or both and each question draws one.",
    forSubTools: ["forms"], forLevels: [2, 3], multi: true, defaultFor: () => "2x2",
    choices: [{ value: "2x2", label: "2 × 2", sub: "two variables" }, { value: "3x3", label: "3 × 3", sub: "three variables" }],
  },
  {
    key: "sxContext", label: "Wording", info: "Whether the student is given the inequalities or must first form them from a situation. Level 1 always gives them, Levels 2 and 3 form them by default, and a table of the data is Level 2 only.",
    forSubTools: ["setup"], forSubToolLevels: { setup: [2, 3] }, multi: true, defaultFor: (lv: number) => (lv === 2 ? "story,table" : lv === 3 ? "story" : "bare"),
    choices: [{ value: "bare", label: "Inequalities", forLevels: [3] }, { value: "story", label: "A Situation", sub: "in sentences" }, { value: "table", label: "A Table", sub: "the data in a table", forLevels: [2] }],
  },
  {
    key: "sxContextS", label: "Wording", info: "Whether the student is given the inequalities or must first form them from a situation. Level 1 always gives them, Levels 2 and 3 form them by default, and a table of the data is Level 2 only. A One Iteration question always gives the tableau, so this applies only when working to the optimum.",
    forSubTools: ["solve"], forSubToolLevels: { solve: [2, 3] }, when: { key: "sxWork", values: ["optimum"] }, multi: true, defaultFor: (lv: number) => (lv === 2 ? "story,table" : lv === 3 ? "story" : "bare"),
    choices: [{ value: "bare", label: "Inequalities", forLevels: [3] }, { value: "story", label: "A Situation", sub: "in sentences" }, { value: "table", label: "A Table", sub: "the data in a table", forLevels: [2] }],
  },
  {
    key: "sxHard", label: "Limit Types", info: "The harder ways a limit is worded in a Level 3 situation, which the student must turn into an ordinary constraint. At least one limit in each question is one of the ticked types; the others are worded plainly. Tick either or both. It applies only while A Situation is ticked.",
    forSubTools: ["setup"], forLevels: [3], when: { key: "sxContext", values: ["story"] }, multi: true, defaultFor: () => "percent,either",
    choices: [
      { value: "percent", label: "Percentages Of A Whole", sub: "each uses 5% of the oven time" },
      { value: "either", label: "Either-Or Limits", sub: "20 chairs or 30 tables" },
    ],
  },
  {
    key: "sxHardS", label: "Limit Types", info: "The harder ways a limit is worded in a Level 3 situation, which the student must turn into an ordinary constraint. At least one limit in each question is one of the ticked types; the others are worded plainly. Tick either or both. It applies only while A Situation is ticked and the question works to the optimum.",
    forSubTools: ["solve"], forLevels: [3], when: [{ key: "sxWork", values: ["optimum"] }, { key: "sxContextS", values: ["story"] }], multi: true, defaultFor: () => "percent,either",
    choices: [
      { value: "percent", label: "Percentages Of A Whole", sub: "each uses 5% of the oven time" },
      { value: "either", label: "Either-Or Limits", sub: "20 chairs or 30 tables" },
    ],
  },
  {
    key: "sxWork", label: "Work Through", info: "How far through the simplex algorithm the question goes.",
    forSubTools: ["solve"], defaultFor: () => "optimum",
    choices: [{ value: "optimum", label: "To The Optimum" }, { value: "one", label: "One Iteration" }],
  },
  {
    key: "sxStart", label: "Start From", info: "How far into the run the tableau the question gives is. Tick one or both and each question draws one.",
    forSubTools: ["solve"], when: { key: "sxWork", values: ["one"] }, multi: true, defaultFor: () => "initial",
    choices: [{ value: "initial", label: "The Initial Tableau" }, { value: "later", label: "A Later Tableau" }],
  },
  {
    key: "sxCtxR", label: "Wording", info: "Whether the question comes with the situation the tableau was built from, so that each slack variable is said in the situation's own words (9 hours of printing time not used), or with the inequalities only. Reading a tableau shows the data in sentences or in a table; writing the problem from a tableau names the quantities in sentences.",
    forSubTools: ["interpret"], multi: true, defaultFor: () => "story,table",
    choices: [{ value: "bare", label: "Inequalities" }, { value: "story", label: "A Situation", sub: "in sentences" }, { value: "table", label: "A Table", sub: "the data in a table" }],
  },
  {
    key: "sxCtxP", label: "Wording", info: "Whether the student is given the inequalities or must first form them from a situation, in sentences or a table. Either way the question then gives the fractional optimum. A situation can have only three limits, so a 4 × 4 is always given as inequalities, whatever is ticked.",
    forSubTools: ["practical"], multi: true, defaultFor: () => "bare",
    choices: [{ value: "bare", label: "Inequalities" }, { value: "story", label: "A Situation", sub: "in sentences" }, { value: "table", label: "A Table", sub: "the data in a table" }],
  },

  {
    key: "sxSizeR", label: "Size", info: "How many variables and constraints the tableau has. Tick either or both and each question draws one.",
    forSubTools: ["interpret"], multi: true, defaultFor: () => "2x2,3x3",
    choices: [{ value: "2x2", label: "2 × 2" }, { value: "3x3", label: "3 × 3" }],
  },
  {
    key: "sxTableau", label: "Which Tableau", info: "Which tableau of the run the question gives. Tick one or both and each question draws one. Reading a tableau that is not yet optimal means saying why, and which column comes next.",
    forSubTools: ["interpret"], forLevels: [1], multi: true, defaultFor: () => "optimal,part",
    choices: [{ value: "optimal", label: "The Optimal Tableau" }, { value: "part", label: "One Not Yet Optimal" }],
  },
  {
    key: "sxCtxF", label: "Wording", info: "Whether the student is given the inequalities or must first form them from a situation, such as a minimum amount that must be used or a number that must be made. A minimise has no natural situation, so it is always given as inequalities.",
    forSubTools: ["forms"], multi: true, defaultFor: () => "bare",
    choices: [{ value: "bare", label: "Inequalities" }, { value: "story", label: "A Situation", sub: "at least 40 hours must be used" }],
  },
  {
    key: "sxPivot", label: "Pivot", info: "Whether the student chooses the pivot (the column, the θ-values, the row) or is told the pivot and only carries out the row operations.",
    forSubTools: ["solve"], when: { key: "sxWork", values: ["one"] }, defaultFor: () => "choose",
    choices: [{ value: "choose", label: "Student Chooses" }, { value: "given", label: "Pivot Given" }],
  },
  {
    key: "sxForms", label: "Starting Form", info: "What has to change before the simplex algorithm can start. Level 2 has two: a minimise (maximise P = −C) and a ≥ constraint (a negative right-hand side to start). Tick either or both and each question draws one. Level 1 is always a lower bound (y ≥ 4) and Level 3 is always an equality.",
    forSubTools: ["forms"], forLevels: [2], multi: true, defaultFor: () => "min,ge",
    choices: [
      { value: "min", label: "Minimise", sub: "maximise P = −C" },
      { value: "ge", label: "A ≥ Constraint", sub: "multiply by −1" },
    ],
  },
  // Make It Feasible exists only where the start is not feasible, so it is one option per level, each shown only while its own condition holds:
  // Level 1 when the lower bound is kept as a constraint (Method), Level 2 when a ≥ constraint can be drawn (Starting Form), Level 3 always (an equality needs a pivot either way)
  ...[
    { key: "sxStage1", level: 1, when: { key: "sxMethod", values: ["rows"] } },
    { key: "sxStage2", level: 2, when: { key: "sxForms", values: ["ge"] } },
    { key: "sxStage3", level: 3, when: undefined },
  ].map(({ key, level, when }): ShellOption => ({
    key, label: "Work Through", info: "How far through the question goes. Make It Feasible sets up the tableau and carries out the pivot that makes every right-hand side non-negative, because the origin is not a feasible start. Then One Pivot adds one more iteration of the algorithm. This is offered only where the start really does need that pivot.",
    forSubTools: ["forms"], forLevels: [level], when, defaultFor: () => "solve",
    choices: [{ value: "solve", label: "To The Optimum" }, { value: "feasible", label: "Make It Feasible" }, { value: "plus", label: "Make It Feasible, Then One Pivot" }],
  })),
  {
    key: "sxMethod", label: "Method", info: "How the start is handled. At Level 1 a lower bound such as y ≥ 4 is either substituted out (Y = y − 4, so the origin is feasible) or kept as one more constraint (−y ≤ −4, a negative right-hand side to start). At Level 3 an equality is either split into a ≤ and a ≥ constraint, or kept as a row with no slack variable, with the first pivot in that row. The answer is the same either way.",
    forSubTools: ["forms"], forLevels: [1, 3], defaultFor: () => "substitute",
    choices: [
      { value: "substitute", label: "Substitute", sub: "Y = y − 4", forLevels: [1] },
      { value: "rows", label: "Keep As A Constraint", sub: "−y ≤ −4", forLevels: [1] },
      { value: "substitute", label: "Split Into Two Inequalities", sub: "≤ and ≥", forLevels: [3] },
      { value: "rows", label: "Keep As A Row", sub: "an equation, no slack variable", forLevels: [3] },
    ],
  },
  {
    key: "sxWhole", label: "Whole Numbers", info: "Whether the question goes on to ask if the solution is practical when only whole numbers make sense, and for the best practical plan if it is not. Use Optimum to mix whole and fractional solutions or to always get a fractional solution. An asterisk marks an extension that is unlikely to come up.",
    forSubTools: ["solve"], when: { key: "sxWork", values: ["optimum"] }, defaultFor: () => "off",
    choices: [{ value: "off", label: "Not Asked" }, { value: "on", label: "Ask If Practical*" }],
  },
  {
    key: "sxWholeM", label: "Method", info: "How the best whole-number plan is found. Tick one or both and each question draws one; the answer is the same either way. With four variables the nearby-points table can have up to 16 rows, which shows why Round Down And Add is the better method there.",
    forSubTools: ["practical"], multi: true, defaultFor: (lv: number) => (lv === 1 ? "points" : "room"),
    choices: [{ value: "points", label: "Test The Nearby Points", sub: "round each down and up, tick the feasible" }, { value: "room", label: "Round Down And Add", sub: "the room left, then what fits" }],
  },
  {
    key: "sxWholeType", label: "Optimum", info: "Mixed gives a mix of practical whole-number optima and fractional optima. Always Fractional gives at least one fractional variable every time.",
    forSubTools: ["solve"], when: [{ key: "sxWork", values: ["optimum"] }, { key: "sxWhole", values: ["on"] }], defaultFor: () => "mixed",
    choices: [{ value: "mixed", label: "Mixed" }, { value: "fractional", label: "Always Fractional" }],
  },
  {
    key: "sxWholeMS", label: "Method", info: "How the best whole-number plan is found. Tick one or both and each question draws one; the answer is the same either way.",
    forSubTools: ["solve"], when: [{ key: "sxWork", values: ["optimum"] }, { key: "sxWhole", values: ["on"] }], multi: true, defaultFor: () => "points",
    choices: [{ value: "points", label: "Test The Nearby Points", sub: "round each down and up, tick the feasible" }, { value: "room", label: "Round Down And Add", sub: "the room left, then what fits" }],
  },
  {
    key: "sxLayout", label: "Tableau Layout", info: "How the tableau and the row operations are written. It changes only the way the same working is laid out, never the numbers.",
    displayOnly: true, tab: "display", defaultFor: () => "A",
    choices: [{ value: "A", label: "Columns And NPR", sub: "NPR = R3 ÷ 2" }, { value: "B", label: "Basic Variable And Rows", sub: "R5 = R1 + 8 × R6" }],
  },
];

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioSimplex.tsx) */
export const simplexProps: DecisionShellProps = {
      generate, solve, renderCanvas, renderSolution,
      config: {
        pageTitle: "The Simplex Algorithm",
        purpose: "Set up a simplex tableau, choose a pivot and carry out the row operations, solve a problem to its optimum and read what a tableau says, in exact fractions.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        hideMatrix: true,
        skillSheet: true,
        questionStage: { paragraphsInCard: true, hasFigure: (p) => questionBlocks(p).length > 0, figure: (p) => <SxStageFigure p={p} /> },
        // on paper the tableau (or the table of data) the question gives is printed under it, each question has a page to work in, and the answers page has the model working
        skillPrint: { figure: (p) => <SxPrintFigure p={p} />, working: (_p, steps) => <SxPrintWorking steps={steps} />, perPage: true, dots: true, fill: true },
        noSandbox: true,
        levelLabels: {
          setup: ["Two variables, the inequalities given", "Three variables, a situation in words or a table", "Three variables, a situation with harder limits: percentages, either-or"],
          solve: ["Two variables, the inequalities given", "Three variables, a situation in words or a table", "Three variables, a situation with harder limits: percentages, either-or"],
          forms: ["A lower bound", "A minimise, or a ≥ constraint", "An equality"],
          interpret: ["Read a tableau: is it optimal, the values, the binding constraints", "Write the problem the tableau shows"],
          practical: ["Two variables: test the whole-number points around the optimum", "Three or four variables: round down, then use the room left"],
          default: ["One question"],
        },
        subTools: SUB_TOOLS,
        options: OPTIONS,
      },
};

export default function App() {
  return <DecisionShell {...simplexProps} />;
}

export const __seed = { generate, subTools: SUB_TOOLS, options: OPTIONS };

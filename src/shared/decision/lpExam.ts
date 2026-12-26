// ═══════════════════════════════════════════════════════════════════════════
// Linear Programming — exam-style questions, first slice (specs/linear-programming-exam-questions.md).
// A chain is one situation followed by lettered parts with marks, each with a model answer and a mark scheme. The numbers come from the same
// generators and the same exact engine as the three skill tools, so a model answer can never disagree with the working:
//   lpF   — Formulate a situation (4 marks)                                     built on lpProblem + lpSolve
//   lpG1  — Draw the region, then solve (4 + 3 = 7 marks)                      built on lpGraphSolveGen + lpGraphSolve
//   lpS2  — Minimise by simplex (1 + 2 + 2 + 1 + 2 = 8 marks)                   built on the exact engine in lpSimplex (the papers' slack letters)
// All randomness goes through Math.random and nothing is kept between calls (rule R45), so a seed rebuilds the question.
// ═══════════════════════════════════════════════════════════════════════════

import type { DecisionProblem, ExamMark, ExamPart, LpRow, SolveStep, SxBlock, SxTabView } from "./types";
import { type Fr, fr } from "./dim";
import { generateProblem } from "./lpProblem";
import { solveLp } from "./lpSolve";
import { generateSolve } from "./lpGraphSolveGen";
import { objTex } from "./lpGraphSolveGen";
import { texLine, texList } from "./lpGraphGen";
import type { GxData } from "./lpGraphGen";
import { solveOptimise, solveRegion } from "./lpGraphSolve";
import { fmtFr } from "./lpGraphView";
import { type Run, iterate, pathStats, pivotColumn, runSpec, thetas, valueCol, type Tab } from "./lpSimplex";
import type { SxSpec } from "./lpSimplex";
import { ri, pick } from "./lpGen";

export type LpChain = "lpF" | "lpG1" | "lpS2";
export const LP_CHAINS: LpChain[] = ["lpF", "lpG1", "lpS2"];
/** the chains of the A-level course only (the simplex is not in the AS specification) */
const LP_A_LEVEL_ONLY: LpChain[] = ["lpS2"];

const mk = (code: string, text: string): ExamMark => ({ code, text });
const NO_EDGES = {} as Record<string, never>;
const step = (caption: string, extra: Partial<SolveStep>): SolveStep => ({ caption, edgeStates: NO_EDGES, ...extra });
const tex = (t: string): string => `$${t}$`;
const frTex = (f: Fr): string => (f[1] === 1 ? String(f[0]) : `${f[0] < 0 ? "-" : ""}\\frac{${Math.abs(f[0])}}{${f[1]}}`);

/** put the parts together: the labels, the marks (= the scheme lines) and the suggested time */
function assemble(intro: string, parts: ExamPart[], base: Partial<DecisionProblem>): DecisionProblem {
  parts.forEach((p, i) => { p.label = `(${"abcdefgh"[i]})`; p.marks = p.scheme.length; if (p.model.length === 0) p.onDiagram = true; });
  const totalMarks = parts.reduce((t, p) => t + p.marks, 0);
  return {
    prompt: intro, answer: { text: "" }, matrixMode: "off",
    ...base,
    exam: { id: `${Math.floor(Math.random() * 1e9)}`, intro, parts, totalMarks, minutes: Math.max(3, Math.round(totalMarks * 1.1)) },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// F — Formulate a situation (XS 2, 3, 7; XA 6(a)). Level 1: two variables. Level 2: three variables (the A-level form).
// ─────────────────────────────────────────────────────────────────────────────
const FORMULATE_TAIL = /\s*Formulate this as a linear programming problem[^.]*\.\s*$/;
/** the generator's own question, ending in the "Formulate this…" sentence. Strict wording ("more than", "fewer than") and pack or tray variables are kept: the papers set them (corpus L13, L73, L74, L91). */
const paperLike = (prompt: string): boolean => FORMULATE_TAIL.test(prompt);

function genFormulate(level: number): DecisionProblem {
  const n = level === 1 ? 2 : 3;
  for (let tries = 0; tries < 600; tries++) {
    const q = generateProblem(2, { vars: [n], objective: ["max"], integers: true, table: true, limits: [2, 3] });
    if (!paperLike(q.prompt)) continue;
    // the papers set strict wording now and then (corpus L74), not in most questions: the generator's own rate is higher, so keep one in five of those
    if (/[<>]/.test(q.answerText.replace(/\\[lg]e/g, "")) && Math.random() > 0.2) continue;
    const p: DecisionProblem = { kind: "problem", level, lp: { ...q.data, view: { slips: false, checks: false } }, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" };
    const steps = solveLp(p);
    const last = steps[steps.length - 1]?.lpView?.rows ?? [];
    const wrap = (r: LpRow): string => (r.k === "tex" || r.k === "result" ? tex(r.t) : r.t);
    const lets = last.filter((r) => r.k === "words" && /^Let /.test(r.t));
    const objective = last.find((r) => r.k === "words" && /^Maximise/.test(r.t));
    const constraints = last.filter((r) => r.k === "tex" || r.k === "result");
    const integerLine = last.find((r) => r.k === "words" && /integers/.test(r.t));
    if (!lets.length || !objective || constraints.length < 2 || !integerLine) continue;
    const model = [...lets, objective, ...constraints, integerLine].map(wrap);
    const intro = q.prompt.replace(FORMULATE_TAIL, "");
    const syms = q.data.vars.map((v) => v.sym);
    const part: ExamPart = {
      label: "", marks: 0,
      prompt: `Formulate this situation as a linear programming problem to maximise the profit, $P$. Define your variables clearly.`,
      scheme: [
        mk("B1", `Defines the variables as the number of items made (or of packs, trays or boxes, where the question sells them that way): ${lets.map((r) => r.t.replace(/\.$/, "")).join("; ")} (not the amounts of the resources)`),
        mk("M1", `Forms the objective ${tex(String(objective.t).replace(/^Maximise\s*\$?|\$$/g, "").replace(/\$/g, ""))} or one correct constraint`),
        mk("A1", `All the constraints correct, with ${tex(`${syms.join(", ")} \\ge 0`)}`),
        mk("A1", `The whole problem correct: maximise the objective, every constraint, and a statement that ${syms.map((s) => tex(s)).join(", ")} are integers`),
      ],
      model, working: steps, partId: "formulateAll",
      practise: { subTool: "problem", options: { lpVars: String(n) } },
    };
    const out = assemble(intro, [part], { kind: "problem", level, lp: p.lp });
    out.exam!.figureKind = "table";   // the situation's table of data
    return out;
  }
  throw new Error("lp exam: no suitable formulation found");
}

// ─────────────────────────────────────────────────────────────────────────────
// G1 — Draw the region, then solve (XS 1). Three lines, so the four marks of the paper (a line each, then the region) fit.
// ─────────────────────────────────────────────────────────────────────────────
/** the figure alone: the same step with its written rows taken off (the rows are the (?) working) */
const bare = (s: SolveStep): SolveStep => (s.gxView ? { ...s, gxView: { ...s.gxView, rows: [], fresh: 0 } } : s);
const BLANK_GX = { drawn: 0, shaded: 0, region: false, vertices: 0, rows: [] as LpRow[], fresh: 0 };

function genGraph(level: number): DecisionProblem {
  // now and then one limit that does not touch the optimum is made strict (x < 4): its line is then drawn dotted (corpus L74)
  const strictFirst = Math.random() < 0.25;
  for (let tries = 0; tries < 800; tries++) {
    const q = generateSolve(level === 1 ? 1 : 3, { start: ["bare"], shading: ["out"], methods: ["line"], show: "full" });
    const d0 = q.data;
    if (d0.kind !== "solve" || d0.lines.length !== 3 || !d0.obj || !d0.best || !d0.value) continue;
    let lines = d0.lines;
    if (strictFirst) {
      const [bx0, by0] = d0.best;
      // a limit the optimum is not on (its line is then never reached, so the answer does not change)
      const free = lines.map((l, i) => ({ l, i })).filter(({ l }) => (l.op === "≤" || l.op === "≥") && Math.abs(l.a * (bx0[0] / bx0[1]) + l.b * (by0[0] / by0[1]) - l.c) > 1e-9);
      if (free.length) { const { l, i } = free[Math.floor(Math.random() * free.length)]; lines = lines.map((m, k) => (k === i ? { ...l, op: l.op === "≤" ? "<" : ">" } : m)); }
    }
    const d = { ...d0, lines, obj: d0.obj, best: d0.best, value: d0.value };
    const maxim = d.obj.sense === "max";
    // one constraint per line (the views split the intro on newlines; a line that is only maths is indented)
    const zero = texList(d.lines).slice(d.lines.length).map((t) => t.slice(1, -1));
    const zeroBounds = zero.length ? [tex(zero.join(",\\ "))] : [];
    const intro = [`${maxim ? "Maximise" : "Minimise"} ${tex(objTex(d.obj))}`, "subject to", ...d.lines.map((l) => tex(texLine(l))), ...zeroBounds].join("\n");
    const letter = maxim ? "P" : "C";
    const regionData: GxData = { ...d, kind: "region", obj: undefined, objSentence: undefined, best: undefined, value: undefined, ks: undefined, methods: undefined, show: "full" };
    const base = { prompt: "", answer: { text: "" } } as DecisionProblem;
    const regionSteps = solveRegion({ ...base, gx: regionData });
    const solveSteps = solveOptimise({ ...base, gx: d });
    const drawn = regionSteps.find((s) => s.gxView?.region) ?? regionSteps[regionSteps.length - 1];
    if (!drawn || !solveSteps.length) continue;
    const [bx, by] = d.best;
    const answerLine = `${tex(`x = ${fmtFr(bx)},\\ y = ${fmtFr(by)}`)}; the ${maxim ? "greatest" : "least"} value of ${tex(letter)} is ${tex(`${letter} = ${fmtFr(d.value)}`)}`;
    const partA: ExamPart = {
      label: "", marks: 0, prompt: `On Figure 1, draw the feasible region. Label the region ${tex("R")}.`,
      scheme: [
        ...(["first", "second", "third"] as const).map((w, i) => mk("B1", `The ${w} line drawn correctly${d.lines[i].op === "<" || d.lines[i].op === ">" ? ", dotted because the inequality is strict" : ""}: ${tex(texLine(d.lines[i]))}`)),
        mk("R1", `The feasible region identified and labelled ${tex("R")} (the unwanted side of every line, and of both axes, shaded out)`),
      ],
      model: [], working: regionSteps, partId: "drawRegion", role: "graph", stepView: bare(drawn), blankStep: step("", { gxView: BLANK_GX }),
      practise: { subTool: "region" },
    };
    const partB: ExamPart = {
      label: "", marks: 0, prompt: `Use your graph to find the ${maxim ? "maximum" : "minimum"} value of ${tex(letter)}, and the values of ${tex("x")} and ${tex("y")} at which it occurs.`,
      scheme: [
        mk("M1", `Uses an objective line or tests the vertices of ${tex("R")}`),
        mk("A1", `The optimal point ${tex(`(${fmtFr(bx)}, ${fmtFr(by)})`)}`),
        mk("A1", `The ${maxim ? "maximum" : "minimum"} value ${tex(`${letter} = ${fmtFr(d.value)}`)}`),
      ],
      model: [answerLine], working: solveSteps, partId: "solveGraph", stepView: bare(solveSteps[solveSteps.length - 1]),
      practise: { subTool: "solve" },
    };
    const out = assemble(intro, [partA, partB], { kind: "solve", level, gx: d, answer: { text: q.answerText } });
    out.exam!.screenFigureOnly = true;
    return out;
  }
  throw new Error("lp exam: no suitable graphical question found");
}

// ─────────────────────────────────────────────────────────────────────────────
// S2 — Minimise by simplex (XA 3). The objective is negative, so the modification is "maximise P = −Q"; one iteration gives the optimum.
// The slack variables take the papers' letters (r, s, t), not the skill tool's s₁, s₂.
// ─────────────────────────────────────────────────────────────────────────────
const SLACKS = ["r", "s", "t"];
const VARS = ["x", "y", "z"];
const sxTerms = (c: readonly number[], vars: readonly string[]): string => {
  let s = "";
  c.forEach((k, j) => { if (k === 0) return; const body = `${Math.abs(k) === 1 ? "" : Math.abs(k)}${vars[j]}`; s += s === "" ? `${k < 0 ? "-" : ""}${body}` : ` ${k < 0 ? "-" : "+"} ${body}`; });
  return s;
};

function tabView(t: Tab, vars: readonly string[], slacks: readonly string[], o: Partial<SxTabView> = {}): SxTabView {
  return { k: "tab", head: ["P", ...vars, ...slacks, "\\text{value}"], rows: t.rows.map((r) => r.map(frTex)), ...o };
}
/** an empty cell that still has the height and width of a number, so a blank tableau has room to write in */
const BLANK_CELL = "\\vphantom{\\frac{x}{x}}\\phantom{wwww}";
/** the blank tableau the paper gives: the headings and an empty row for each of the objective and the constraints */
function blankTab(vars: readonly string[], slacks: readonly string[], rows: number): SxTabView {
  return { k: "tab", head: ["P", ...vars, ...slacks, "\\text{value}"], rows: Array.from({ length: rows }, () => ["", ...vars, ...slacks, ""].map(() => BLANK_CELL)) };
}
const rowsBlock = (...rows: LpRow[]): SxBlock => ({ k: "rows", rows });
const sxStep = (caption: string, blocks: SxBlock[]): SolveStep => step(caption, { sxView: { blocks, fresh: blocks.length } });

/** row operations written beside the new tableau, paper style: "NPR = R2 ÷ 3" and "R1 + 4 × NPR" (the new pivot row is NPR) */
function opsOf(it: ReturnType<typeof iterate>): string[] {
  const out = Array.from({ length: it.to.rows.length }, () => "");
  out[it.row] = `\\mathrm{NPR} = \\mathrm{R}${it.row + 1}${it.pivot[0] === 1 && it.pivot[1] === 1 ? "" : ` \\div ${frTex(it.pivot)}`}`;
  for (const op of it.ops) {
    const f = op.factor;
    const mult = (f[0] === 1 || f[0] === -1) && f[1] === 1 ? "" : `${frTex(fr(Math.abs(f[0]), f[1]))} \\times `;
    out[op.row] = `\\mathrm{R}${op.row + 1} ${f[0] > 0 ? "-" : "+"} ${mult}\\mathrm{NPR}`;
  }
  return out;
}

function genMinimise(level: number): DecisionProblem {
  const n = level === 1 ? 2 : 3;
  const vars = VARS.slice(0, n);
  for (let tries = 0; tries < 6000; tries++) {
    const m = n === 2 ? ri(2, 3) : ri(2, 3);
    const c = Array.from({ length: n }, () => ri(2, 7));
    const A = Array.from({ length: m }, () => Array.from({ length: n }, () => ri(0, 6)));
    if (A.some((row) => row.filter((v) => v > 0).length < 2) || Array.from({ length: n }, (_, j) => A.some((row) => row[j] > 0)).includes(false)) continue;
    const b = A.map(() => 5 * ri(2, 16));
    const spec: SxSpec = { sense: "min", c: c.map((v) => -v), cons: A.map((a, i) => ({ a, op: "≤", b: b[i] })) };
    let run: Run;
    try { run = runSpec(spec); } catch { continue; }
    if (run.steps.length !== 1 || run.tie || run.iters.length !== 1) continue;
    const st = pathStats(run);
    if (!st.dens.every((d) => [1, 2, 3, 4, 5, 6].includes(d)) || st.maxEntry > 60 || st.nonWhole > 8) continue;
    const slacks = SLACKS.slice(0, m);
    const t0 = run.tabs[0], it = run.iters[0], t1 = it.to;
    const vc = valueCol(t1);
    const pvalue = t1.rows[0][vc];
    if (pvalue[0] <= 0) continue;
    const x = vars.map((_, j) => { const r = t1.basis.indexOf(j + 1); return r < 0 ? fr(0) : t1.rows[r + 1][vc]; });

    const intro = "Consider the following linear programming problem.";
    const P = `P = ${sxTerms(c, vars)}`;

    // (a) the modification
    const partA: ExamPart = {
      label: "", marks: 0, prompt: `State one further modification that is needed before this problem can be solved by the simplex algorithm.`,
      scheme: [mk("B1", `Maximise ${tex(P)} (the objective is replaced by its negative: ${tex("P = -Q")}, so that minimising ${tex("Q")} becomes maximising ${tex("P")})`)],
      model: [`Maximise ${tex(P)}, that is ${tex("P = -Q")}`], partId: "stateModification",
      explain: [`The simplex algorithm maximises. Minimising ${tex("Q")} is the same as maximising ${tex("-Q")}, so write ${tex("P = -Q")} and maximise ${tex(P)}.`],
      practise: { subTool: "forms", tool: "simplex" },
    };
    // (b) the initial tableau
    const initial = tabView(t0, vars, slacks);
    const eqs = A.map((a, i) => `${sxTerms(a, vars)} + ${slacks[i]} = ${b[i]}`);
    const partB: ExamPart = {
      label: "", marks: 0, prompt: `Using the slack variables ${slacks.map((s) => tex(s)).join(", ")}, write down the initial tableau for the modified problem.`,
      scheme: [mk("M1", `An initial tableau with a slack column for each constraint and at least one correct row`), mk("A1", `The initial tableau fully correct (objective row ${tex(`P - ${sxTerms(c, vars)} = 0`)})`)],
      model: [], partId: "initialTableau", role: "tableau", stepView: sxStep("", [initial]), blankStep: sxStep("", [blankTab(vars, slacks, m + 1)]),
      working: [
        sxStep("Write each constraint as an equation with a slack variable, and the objective as an equation equal to zero.", [rowsBlock(...eqs.map((e): LpRow => ({ k: "tex", t: e })), { k: "tex", t: `P - ${sxTerms(c, vars)} = 0` })]),
        sxStep("Each equation is one row of the tableau, with the objective row at the top and the right-hand sides in the value column.", [initial]),
      ],
      practise: { subTool: "setup", tool: "simplex" },
    };
    // (c) one iteration
    const col = pivotColumn(t0)!.col;
    const th = thetas(t0, col);
    const afterTab = tabView(t1, vars, slacks, { ops: opsOf(it) });
    const partC: ExamPart = {
      label: "", marks: 0, prompt: `Perform one iteration of the simplex algorithm, and write down the new tableau. Show the pivot you use.`,
      scheme: [mk("M1", `A correct pivot row (the new pivot row divided by the pivot) and at least one other row correct`), mk("A1", `The whole tableau correct, from the pivot in the ${vars[col - 1]} column`)],
      model: [], partId: "oneIteration", role: "tableau", stepView: sxStep("", [afterTab]), blankStep: sxStep("", [blankTab(vars, slacks, m + 1)]),
      working: [
        sxStep(`The pivot column is the column with the most negative entry in the objective row: the ${vars[col - 1]} column.`, [tabView(t0, vars, slacks, { hi: col })]),
        sxStep("The pivot row is the one with the smallest θ, the value divided by the (positive) entry in the pivot column.", [rowsBlock(...th.map((x): LpRow => ({ k: "tex", t: `\\mathrm{R}${x.row + 1}:\\ ${frTex(t0.rows[x.row][valueCol(t0)])} \\div ${frTex(t0.rows[x.row][col])} = ${frTex(x.value)}${x.row === it.row ? "\\quad\\leftarrow \\text{smallest}" : ""}` }))), tabView(t0, vars, slacks, { pivot: [it.row, it.col] })]),
        sxStep("Divide the pivot row by the pivot to make it 1, then use it to make every other entry in the pivot column 0.", [afterTab]),
      ],
      practise: { subTool: "solve", tool: "simplex" },
    };
    // (d) why it is optimal
    const partD: ExamPart = {
      label: "", marks: 0, prompt: `Explain why the tableau you have found is optimal.`,
      scheme: [mk("E1", `There are no negative values in the objective row (all are non-negative), so no further improvement is possible`)],
      model: [`There are no negative values in the objective row (every entry is non-negative), so the value of ${tex("P")} cannot be increased: the tableau is optimal.`], partId: "explainOptimal",
      explain: [`The objective row holds the rate at which ${tex("P")} would change. If all the entries are non-negative, increasing any variable cannot raise ${tex("P")}.`],
      stepView: sxStep("", [afterTab]), practise: { subTool: "interpret", tool: "simplex" },
    };
    // (e) the optimum of the original problem
    const qmin = fr(-pvalue[0], pvalue[1]);
    const partE: ExamPart = {
      label: "", marks: 0, prompt: `Write down the minimum value of ${tex("Q")} and the values of ${vars.map((v) => tex(v)).join(", ")} at which it occurs.`,
      scheme: [mk("M1", `Reads the values from the final tableau: ${vars.map((v, j) => tex(`${v} = ${frTex(x[j])}`)).join(", ")}, ${tex(`P = ${frTex(pvalue)}`)}`), mk("A1", `The minimum value of ${tex("Q")} is ${tex(`-${frTex(pvalue)}`)}, the negative of the maximum of ${tex("P")} (not ${tex(`${frTex(pvalue)}`)})`)],
      model: [`${vars.map((v, j) => tex(`${v} = ${frTex(x[j])}`)).join(", ")}`, `${tex(`P = ${frTex(pvalue)}`)}, so the minimum value of ${tex("Q")} is ${tex(`Q = -P = ${frTex(qmin)}`)}`], partId: "readOptimum",
      working: [sxStep("Read the values of the variables from the final tableau: a variable that is not basic is 0, and a basic variable is the value in its row.", [afterTab]), sxStep(`The tableau gives the maximum of ${tex("P")}. The original problem asked for the minimum of ${tex("Q")}, and ${tex("Q = -P")}.`, [rowsBlock({ k: "tex", t: `P = ${frTex(pvalue)} \\Rightarrow Q = -${frTex(pvalue)}` })])],
      stepView: sxStep("", [afterTab]), practise: { subTool: "interpret", tool: "simplex" },
    };
    const sx = { kind: "setup" as const, level, layout: "A" as const, spec: { sense: "max" as const, c, cons: spec.cons }, startForm: "standard" as const, at: 0 };
    const out = assemble(intro, [partA, partB, partC, partD, partE], { kind: "lpS2", level, sx });
    // the problem is the question's own text (Minimise … subject to …): the paper sets it with the stem, not as a figure
    out.exam!.statement = lpStatement(out);
    out.exam!.screenFigureOnly = true;
    return out;
  }
  throw new Error("lp exam: no suitable minimise question found");
}

/** the problem of a minimise question as the paper displays it: the objective, the constraints and the non-negativity (TeX lines) */
export function lpStatement(p: DecisionProblem): string[] {
  const sx = p.sx;
  if (!sx) return [];
  const vars = VARS.slice(0, sx.spec.c.length);
  // one left-aligned block, a condition to a line, as the paper sets it
  const rows = [`\\text{Minimise } & Q = ${sxTerms(sx.spec.c.map((v) => -v), vars)}`, `\\text{subject to } & ${sx.spec.cons.map((k) => `${sxTerms(k.a, vars)} \\le ${k.b}`).join(" \\\\ & ")}`, `& ${vars.join(",\\ ")} \\ge 0`];
  return [`\\begin{array}{ll} ${rows.join(" \\\\ ")} \\end{array}`];
}

// ── The generators the page uses ─────────────────────────────────────────────
const BUILD: Record<LpChain, (level: number) => DecisionProblem> = { lpF: genFormulate, lpG1: genGraph, lpS2: genMinimise };

/** one exam-style question. `chain` picks the style; "any" picks one at random from those the level offers (the simplex chains are A-level, Level 2). */
export function generateLpExam(level: 1 | 2, chain: LpChain | "any" = "any"): DecisionProblem {
  const offered = level === 1 ? LP_CHAINS.filter((c) => !LP_A_LEVEL_ONLY.includes(c)) : LP_CHAINS;
  const c: LpChain = chain === "any" ? pick(offered) : chain;
  return BUILD[c](level);
}

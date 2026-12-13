// Games as linear programmes: the working (specs/game-lp.md §3), one SolveStep per move a teacher would make at the board. The question's own data
// (the table as given, the mixer, the constant) is in `GameProblemData`; everything else is recomputed here from the library (gameLp.ts), so a question
// and its working cannot disagree.

import { frameTable, lpOf, solveLp, tableauSize, type GameLp } from "./gameLp";
import { ratTex } from "./gameMixed";
import { m, step, who } from "./gameSteps";
import type { GamePlayers, GameProblemData, GameTable, GameViewState } from "./gameTypes";
import type { SolveStep, SxTabView } from "./types";
import type { Tab } from "./lpSimplex";
import { valueCol } from "./lpSimplex";
import type { Fr } from "./dim";

const frTex = (f: Fr): string => (f[1] === 1 ? String(f[0]) : `${f[0] < 0 ? "-" : ""}\\frac{${Math.abs(f[0])}}{${f[1]}}`);

/** Σ coefficient × name, written the way a student writes it: no 1s, no zero terms, signs between the terms */
export function linTex(co: number[], names: string[]): string {
  let s = "";
  co.forEach((c, i) => {
    if (c === 0) return;
    const t = `${Math.abs(c) === 1 ? "" : Math.abs(c)}${names[i]}`;
    s += s === "" ? `${c < 0 ? "-" : ""}${t}` : ` ${c < 0 ? "-" : "+"} ${t}`;
  });
  return s || "0";
}

/** the names of the unknowns of the linear programme: V, the mixer's probabilities, the slacks r₁…rₙ and s */
function lpNames(g: GameLp): { L: string; V: string; probs: string[]; r: string[]; s: string; vars: string[] } {
  const L = g.mixer === "A" ? "p" : "q";
  const probs = Array.from({ length: g.m }, (_, i) => `${L}_{${i + 1}}`);
  return { L, V: "V", probs, r: Array.from({ length: g.n }, (_, j) => `r_{${j + 1}}`), s: "s", vars: ["V", ...probs] };
}

/** the constraints of the linear programme as inequalities, one per line (the column constraints, then the probabilities) */
export function constraintTex(g: GameLp): string[] {
  const nm = lpNames(g);
  return [
    ...g.S[0].map((_, j) => `${linTex([1, ...g.S.map((r) => -r[j])], nm.vars)} \\le 0`),
    `${linTex([0, ...g.S.map(() => 1)], nm.vars)} \\le 1`,
  ];
}
/** the whole linear programme in one sentence, for a question that gives it */
export const lpSentence = (g: GameLp): string => {
  const nm = lpNames(g);
  const cons = constraintTex(g).map((c) => `$${c}$`);
  return `Maximise $P=V$ subject to ${cons.slice(0, -1).join(", ")} and ${cons[cons.length - 1]}, with $${nm.vars.join(",\\ ")}\\ge 0$.`;
};
/** the constraints as equations, with a slack variable on each */
export function slackTex(g: GameLp): string[] {
  const nm = lpNames(g);
  const all = [...nm.vars, ...nm.r, nm.s];
  const width = all.length;
  const eq = (co: number[], rhs: number): string => `${linTex([...co, ...Array(width - co.length).fill(0)], all)} = ${rhs}`;
  return [
    ...g.S[0].map((_, j) => eq([1, ...g.S.map((r) => -r[j]), ...nm.r.map((_, k) => (k === j ? 1 : 0))], 0)),
    eq([0, ...g.S.map(() => 1), ...nm.r.map(() => 0), 1], 1),
  ];
}

/** the tableau as a block: the column heads P, V, the probabilities, r₁…rₙ, s and the value; `rows` limits how many rows are on show */
export function tabView(g: GameLp, t: Tab, o: { rows?: number; hi?: number } = {}): SxTabView {
  const nm = lpNames(g);
  return {
    k: "tab",
    head: ["P", ...nm.vars, ...nm.r, nm.s, "\\text{Value}"],
    rows: t.rows.slice(0, o.rows ?? t.rows.length).map((r) => r.map(frTex)),
    ...(o.hi !== undefined ? { hi: o.hi } : {}),
  };
}

/** the mixer's frame and the shifted table, labelled with the question's own strategy names */
export function frameTables(table: GameTable, mixer: "A" | "B", k: number): { work?: GameTable; shifted: GameTable } {
  const P = frameTable(table.M, mixer);
  const frame: GameTable = mixer === "A" ? table : { M: P, rowNames: table.colNames, colNames: table.rowNames, rowOwner: table.colOwner, colOwner: table.rowOwner };
  const shifted: GameTable = { ...frame, M: P.map((r) => r.map((v) => v + k)), heading: `${frame.rowOwner}'s pay-offs plus ${k}` };
  return { ...(mixer === "B" ? { work: frame } : {}), shifted };
}

/** the table and its frame, ready for a question: the question's `work` (B's pay-offs) and `reduced` (the shifted table) are filled in here */
export function withFrames(d: GameProblemData): GameProblemData {
  const lp = d.lp!;
  const { work, shifted } = frameTables(d.table, lp.mixer, lp.k);
  return { ...d, ...(work ? { work } : {}), reduced: shifted };
}

const mixerNames = (d: GameProblemData, g: GameLp) => {
  const p: GamePlayers = d.players;
  const mixA = g.mixer === "A";
  return {
    mixer: who(mixA ? p.a : p.b),
    other: who(mixA ? p.b : p.a),
    mixS: mixA ? d.table.rowNames : d.table.colNames,
    otherS: mixA ? d.table.colNames : d.table.rowNames,
  };
};
const minCell = (P: number[][]): [number, number] => {
  let best: [number, number] = [0, 0];
  P.forEach((r, i) => r.forEach((v, j) => { if (v < P[best[0]][best[1]]) best = [i, j]; }));
  return best;
};
const lineWords = (names: string[]): string => names.join(", ");

/** the first moves every tab shares: B's own table, then the constant, then the shifted table */
function prelude(d: GameProblemData, g: GameLp, upTo: "shift" | "table"): SolveStep[] {
  const out: SolveStep[] = [];
  const nm = mixerNames(d, g);
  const main: GameViewState["main"] = g.mixer === "B" ? "work" : "given";
  if (g.mixer === "B") out.push(step(`${nm.mixer}'s pay-offs: change every sign, swap rows and columns.`, { main, lines: [] }, "B's table"));
  const [mi, mj] = minCell(g.P);
  out.push(step(`Smallest pay-off is ${m(g.P[mi][mj])}, so add ${m(g.k)} to every pay-off.`, { main, hiCell: [mi, mj], lines: [`Constant $k=${g.k}$`] }, "Add a constant"));
  if (upTo === "table") out.push(step(`Every pay-off is now at least ${m(0)}.`, { main: "reduced", lines: [`New pay-offs: old $+${g.k}$`] }, "New table"));
  return out;
}

function shiftSteps(d: GameProblemData, g: GameLp): SolveStep[] {
  const out = prelude(d, g, "table");
  const lp = d.lp!;
  if (lp.ask === "value" && lp.vShift) {
    const V = { n: lp.vShift[0], d: lp.vShift[1] };
    const sol = solveLp(g);
    const nm = mixerNames(d, g);
    out.push(step(`${nm.mixer}'s value is the new value take away ${m(g.k)}.`, { main: "reduced", lines: [`$V=${ratTex(V)}$`, `Value $=${ratTex(V)}-${g.k}=${ratTex(sol.vMixer)}$`] }, "Value"));
    if (g.mixer === "B") out.push(step(`${who(d.players.a)}'s value is the negative of ${nm.mixer}'s.`, { main: "reduced", lines: [`Value of the game $=${ratTex(sol.valueA)}$`] }, "Value of the game"));
  }
  return out;
}

function formulateSteps(d: GameProblemData, g: GameLp, withValue: boolean): SolveStep[] {
  const out = prelude(d, g, "table");
  const nm = lpNames(g);
  const w = mixerNames(d, g);
  const main: GameViewState["main"] = "reduced";
  const E = (j: number): string => linTex(g.S.map((r) => r[j]), nm.probs);
  const cons = constraintTex(g);
  out.push(step(`${w.mixer} plays ${lineWords(w.mixS)} with probabilities ${nm.probs.map((p) => `$${p}$`).join(", ")}.`, { main, lines: [`$${nm.probs.join("+")}=1$`] }, "Probabilities"));
  g.S[0].forEach((_, j) => {
    out.push(step(`Expected pay-off for ${w.mixer} when ${who(d.players[g.mixer === "A" ? "b" : "a"])} plays ${w.otherS[j]}.`, { main, hiCol: j, lines: [`$E_{${j + 1}}=${E(j)}$`] }, "Expected pay-off"));
  });
  out.push(step(`$V$ is the least expected pay-off, so it is at most each one.`, { main, lines: g.S[0].map((_, j) => `$V\\le ${E(j)}$`) }, "The least"));
  out.push(step(`Rearrange so that every unknown is on the left.`, { main, lines: cons.slice(0, -1).map((c) => `$${c}$`) }, "Constraints"));
  out.push(step(`The probabilities add up to ${m(1)}; use at most ${m(1)}.`, { main, lines: [`$${cons[cons.length - 1]}$`] }, "Probabilities add up"));
  out.push(step(`Maximise $V$, with every unknown at least ${m(0)}.`, { main, lines: [`Maximise $P=V$`, ...cons.map((c) => `$${c}$`), `$${nm.vars.join(",\\ ")}\\ge 0$`] }, "Objective"));
  if (withValue) out.push(step(`The value of the original game is $V$ take away ${m(g.k)}.`, { main, lines: [`Value $=V-${g.k}$`] }, "Original value"));
  return out;
}

/** the whole linear programme in one move (the Formulate tab works it out step by step) */
function lpStep(g: GameLp): SolveStep {
  const nm = lpNames(g);
  return step(`Formulate the linear programme.`, { main: "reduced", lines: ["Maximise $P=V$", ...constraintTex(g).map((c) => `$${c}$`), `$${nm.vars.join(",\\ ")}\\ge 0$`] }, "The linear programme");
}

function slackSteps(g: GameLp, main: GameViewState["main"]): SolveStep[] {
  const eqs = slackTex(g);
  const cons = constraintTex(g);
  return [
    step(`A slack variable turns an inequality into an equation.`, { main, lines: [`$${cons[0]}$`, `$${eqs[0]}$`, `with $r_{1}\\ge 0$ taking up the gap`] }, "A slack variable"),
    step(`Do the same for every constraint, one new slack each.`, { main, lines: eqs.map((e) => `$${e}$`) }, "Slack variables"),
    step(`Write the objective as an equation, unknowns on the left.`, { main, lines: [`$P=V$`, `$P-V=0$`] }, "Objective equation"),
  ];
}

/** the coefficients of a tableau row, in the order of the column heads, and its right-hand side */
const coefTex = (row: readonly Fr[]): { co: string; rhs: string } => ({ co: row.slice(0, -1).map(frTex).join(",\\ "), rhs: frTex(row[row.length - 1]) });

function tableauSteps(g: GameLp, main: GameViewState["main"]): SolveStep[] {
  const t0 = solveLp(g).run.tabs[0];
  const nm = lpNames(g);
  const eqs = ["P-V=0", ...slackTex(g)];
  const heads = ["P", ...nm.vars, ...nm.r, nm.s];
  const out: SolveStep[] = [
    step(`One column for each unknown, then the value.`, { main, tab: tabView(g, t0, { rows: 0 }), lines: [`Columns: $${heads.join(",\\ ")}$`, `The value column holds the right-hand sides`] }, "The columns"),
  ];
  const caps = [`Objective row: the coefficients of $P-V=0$.`, ...g.S[0].map((_, j) => `Row ${j + 1}: the coefficients of the equation with $r_{${j + 1}}$.`), `Last row: the coefficients of the equation with $s$.`];
  caps.forEach((cap, i) => {
    const c = coefTex(t0.rows[i]);
    out.push(step(cap, {
      main,
      tab: tabView(g, t0, { rows: i + 1 }),
      lines: [`$${eqs[i]}$`, `Coefficients, in the order of the columns: $${c.co}$`, `Right-hand side, under value: $${c.rhs}$`, ...(i === 0 ? [`An unknown that is missing has coefficient $0$`] : [])],
    }, i === 0 ? "Objective row" : "Constraint row"));
  });
  out.push(step(`Each row of the tableau is one equation.`, { main, tab: tabView(g, t0), lines: [`$${g.n + 2}$ rows: the objective and $${g.n + 1}$ constraints`] }, "The initial tableau"));
  return out;
}

function countSteps(g: GameLp): SolveStep[] {
  const { rows, cols } = tableauSize(g.m, g.n);
  return [
    step(`Unknowns: $V$ and the ${m(g.m)} probabilities.`, { lines: [`$1+${g.m}=${g.m + 1}$ unknowns`] }, "Unknowns"),
    step(`One constraint for each column, plus the probabilities: ${m(g.n + 1)} constraints.`, { lines: [`$${g.n}+1=${g.n + 1}$ slack variables`] }, "Constraints"),
    step(`Columns: $P$, the unknowns, the slacks and the value.`, { lines: [`$1+${g.m + 1}+${g.n + 1}+1=${cols}$ columns`] }, "Columns"),
    step(`Rows: one for each constraint, and the objective row.`, { lines: [`$${g.n + 1}+1=${rows}$ rows`] }, "Rows"),
  ];
}

function readSteps(d: GameProblemData, g: GameLp): SolveStep[] {
  const sol = solveLp(g);
  const t = sol.final;
  const nm = lpNames(g);
  const w = mixerNames(d, g);
  const lp = d.lp!;
  const cols = ["P", ...nm.vars, ...nm.r, nm.s];
  const basicCols = t.basis.filter((c) => c > 0).map((c) => c);
  const vc = valueCol(t);
  const val = (c: number): string => {
    const r = t.basis.indexOf(c) + 1;
    return r === 0 ? "0" : frTex(t.rows[r][vc]);
  };
  const main: GameViewState["main"] = "given";
  const out: SolveStep[] = [];
  out.push(step(`Basic variables have a single ${m(1)} in their column, and ${m(0)} elsewhere.`, { main, lines: [`Basic: $${basicCols.map((c) => cols[c]).join(",\\ ")}$`] }, "Basic variables"));
  out.push(step(`Read each value from the right-hand column; the others are ${m(0)}.`, { main, lines: [`$V=${val(1)}$`, ...nm.probs.map((p, i) => `$${p}=${val(2 + i)}$`)] }, "Read the values"));
  out.push(step(`$V$ is the value of the new game: take away ${m(g.k)}.`, { main, lines: [`Value $=${ratTex(sol.vShift)}-${g.k}=${ratTex(sol.vMixer)}$`] }, "Value"));
  if (g.mixer === "B") out.push(step(`${who(d.players.a)}'s value is the negative of ${w.mixer}'s.`, { main, lines: [`Value of the game $=${ratTex(sol.valueA)}$`] }, "Value of the game"));
  out.push(step(`${w.mixer}'s mix: the probabilities, which add up to ${m(1)}.`, { main, lines: nm.probs.map((p, i) => `$${p}=${ratTex(sol.p[i])}$`) }, "The mix"));
  if (lp.ask === "other") {
    const oL = g.mixer === "A" ? "q" : "p";
    out.push(step(`The other player's mix is in the objective row, under the slack variables.`, { main, lines: g.P[0].map((_, j) => `$${oL}_{${j + 1}}=${ratTex(sol.q[j])}$`) }, "The other mix"));
    out.push(step(`These add up to ${m(1)}.`, { main, lines: [`$${g.P[0].map((_, j) => ratTex(sol.q[j])).join("+")}=1$`] }, "Check"));
  }
  return out;
}

export function solveLpGame(d: GameProblemData): SolveStep[] {
  const lp = d.lp!;
  const g = lpOf(d.table.M, lp.mixer);
  switch (d.kind) {
    case "lpshift": return shiftSteps(d, g);
    case "lpformulate": return formulateSteps(d, g, false);
    case "lptableau":
      if (lp.ask === "count") return countSteps(g);
      if (lp.ask === "slack") return slackSteps(g, "given");
      return [...prelude(d, g, "table"), lpStep(g), ...slackSteps(g, "reduced"), ...tableauSteps(g, "reduced")];
    case "lpread": return readSteps(d, g);
    default: throw new Error(`not a linear-programme question: ${d.kind}`);
  }
}

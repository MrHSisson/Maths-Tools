// Game Theory (specs/game-theory.md §3.3): the working of a game question as one SolveStep per move a teacher would make at the board.
// Captions are short and never repeat what the table already shows; the table and the working lines are drawn from `gameView`.

import { analysePure } from "./game";
import { num, resultWords } from "./gameGenerate";
import type { GameProblemData, GameTable, GameViewState } from "./gameTypes";
import type { DecisionProblem, SolveStep } from "./types";

const step = (caption: string, view: Omit<GameViewState, "lines"> & { lines?: string[] }, phase?: string): SolveStep =>
  ({ caption, ...(phase ? { phase } : {}), edgeStates: {}, gameView: { lines: [], ...view } });
const tex = (xs: number[]): string => xs.join(",\\ ");
const list = (names: string[], idx: number[]): string => idx.map((i) => names[i]).join(" or ");
const andList = (names: string[], idx: number[]): string => idx.map((i) => names[i]).join(" and ");

function solveRead(d: GameProblemData): SolveStep[] {
  const t = d.table, M = t.M, p = d.players;
  const A = p.a, B = p.b;
  if (d.ask === "pair") {
    const [i, j] = d.cell!;
    return [
      step(`${A} plays ${t.rowNames[i]}: that is this row.`, { hiRow: i }),
      step(`${B} plays ${t.colNames[j]}: that is this column.`, { hiRow: i, hiCol: j }),
      step(`Where they meet: ${num(M[i][j])}.`, { hiCell: [i, j], lines: [`${resultWords(M[i][j], p)}.`] }),
    ];
  }
  if (d.ask === "aBest") {
    const [i, j] = d.cell!;
    return [
      step(`${B} plays ${t.colNames[j]}: look down this column.`, { hiCol: j }),
      step(`${A} wants the largest pay-off: ${num(M[i][j])}, in ${t.rowNames[i]}.`, { hiCol: j, hiCell: [i, j], lines: [`${t.rowNames[i]}, a pay-off of $${M[i][j]}$.`] }),
    ];
  }
  if (d.ask === "bBest") {
    const [i, j] = d.cell!;
    return [
      step(`${A} plays ${t.rowNames[i]}: look along this row.`, { hiRow: i }),
      step(`${B} wants the least pay-off to ${A}: ${num(M[i][j])}, in ${t.colNames[j]}.`, { hiRow: i, hiCell: [i, j], lines: [`${t.colNames[j]}, a pay-off to ${A} of $${M[i][j]}$.`] }),
    ];
  }
  const a = analysePure(M);
  if (d.atLeast !== undefined) {
    const who = andList(t.rowNames, a.aPlaySafe);
    return [
      step(`Least in each row: what each strategy guarantees.`, { rowMins: true, lines: [`Row minima: $${tex(a.rowMins)}$`] }),
      step(`At least ${num(d.atLeast)}: ${who}.`, { rowMins: true, markMax: true, lines: [`Row minima: $${tex(a.rowMins)}$`, `${who} guarantee at least $${d.atLeast}$.`] }),
    ];
  }
  const i = d.index!;
  return [
    step(`${A} plays ${t.rowNames[i]}: look along this row.`, { hiRow: i }),
    step(`${B} will choose the least in the row: ${num(a.rowMins[i])}.`, { hiRow: i, rowMins: true, lines: [`${A} is sure to get at least $${a.rowMins[i]}$.`] }),
  ];
}

function solveBuild(d: GameProblemData): SolveStep[] {
  const ans = d.answerTable!, explain = d.explain ?? [];
  const out: SolveStep[] = [];
  if (d.total) out.push(step(`An equal share is ${d.total / 2}: score each share minus ${d.total / 2}.`, { lines: [`Pay-off $=$ share $-\\ ${d.total / 2}$`] }, "Convert to zero-sum"));
  ans.M.forEach((_, i) => {
    out.push(step(
      d.total ? `${ans.rowNames[i]}: take ${d.total / 2} from each share.` : `${ans.rowNames[i]}: apply the rule to each column.`,
      { ...(d.showGiven ? { hiRow: i } : {}), answer: { table: ans, rows: i + 1 }, lines: ans.colNames.map((c, j) => `${c}: ${explain[i]?.[j] ?? ""}`) },
    ));
  });
  return out;
}

function solveOther(d: GameProblemData): SolveStep[] {
  const t = d.table, ans = d.answerTable!;
  const neg: GameTable = { M: t.M.map((r) => r.map((v) => (v === 0 ? 0 : -v))), rowNames: t.rowNames, colNames: t.colNames, rowOwner: t.rowOwner, colOwner: t.colOwner };
  const them = d.layout === "b" ? d.players.a : d.players.b;
  return [
    step(`${them}'s pay-offs are the negatives of these.`, { answer: { table: neg, rows: neg.M.length } }, "Negate"),
    step(`${ans.rowOwner} chooses the rows now: turn the table over.`, { answer: { table: ans, rows: ans.M.length } }, "Transpose"),
  ];
}

function solvePure(d: GameProblemData): SolveStep[] {
  const W = d.work ?? d.table;
  const a = analysePure(W.M), p = d.players;
  const A = p.a, B = p.b;
  const main: GameViewState["main"] = d.work ? "work" : "given";
  const out: SolveStep[] = [];
  if (d.work) out.push(step(`${A}'s pay-offs: negate ${B}'s, then turn the table over.`, { main }, "Convert"));
  out.push(step(`Least in each row: what ${A} is sure to get.`, { main, rowMins: true, lines: [`Row minima: $${tex(a.rowMins)}$`] }, "Row minima"));
  out.push(step(`Largest of these: maximin ${num(a.maximin)}, so ${A} plays ${list(W.rowNames, a.aPlaySafe)}.`, { main, rowMins: true, markMax: true, lines: [`Row minima: $${tex(a.rowMins)}$`, `Maximin $=${a.maximin}$`] }, "Maximin"));
  out.push(step(`Greatest in each column: the most ${B} must allow.`, { main, rowMins: true, markMax: true, colMaxs: true, lines: [`Row minima: $${tex(a.rowMins)}$`, `Column maxima: $${tex(a.colMaxs)}$`] }, "Column maxima"));
  out.push(step(`Smallest of these: minimax ${num(a.minimax)}, so ${B} plays ${list(W.colNames, a.bPlaySafe)}.`, { main, rowMins: true, markMax: true, colMaxs: true, markMin: true, lines: [`Maximin $=${a.maximin}$`, `Minimax $=${a.minimax}$`] }, "Minimax"));
  if (d.kind !== "playsafe") {
    const all = { main, rowMins: true, markMax: true, colMaxs: true, markMin: true };
    if (a.stable) {
      const cells = a.saddleCells.map(([i, j]) => W.rowNames[i] + W.colNames[j]).join(" and ");
      out.push(step(`${num(a.maximin)} = ${num(a.minimax)}: stable. Saddle point ${cells}.`, { ...all, saddle: true, lines: [`Maximin $=$ minimax $=${a.maximin}$`, `Value of the game $=${a.maximin}$`] }, "Stable"));
    } else {
      out.push(step(`${num(a.maximin)} ≠ ${num(a.minimax)}: no stable solution.`, { ...all, lines: [`Maximin $=${a.maximin}$`, `Minimax $=${a.minimax}$`, `$${a.maximin}<${a.minimax}$, so there is no stable solution.`] }, "Not stable"));
    }
  }
  return out;
}

/** The working of a game question, one beat per board move. */
export function solveGame(p: DecisionProblem): SolveStep[] {
  const d = p.game;
  if (!d) return [];
  switch (d.kind) {
    case "read": return solveRead(d);
    case "build": return solveBuild(d);
    case "other": return solveOther(d);
    default: return solvePure(d);
  }
}

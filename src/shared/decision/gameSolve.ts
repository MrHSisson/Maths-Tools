// Game Theory (specs/game-theory.md §3.3): the working of a game question as one SolveStep per move a teacher would make at the board.
// Captions are short and never repeat what the table already shows; the table and the working lines are drawn from `gameView`.

import { analysePure } from "./game";
import { solveDominance } from "./gameDominanceSolve";
import { solveLpGame } from "./gameLpSolve";
import { solveMixed } from "./gameMixedSolve";
import { resultWords } from "./gameGenerate";
import { andList, m, pureSteps, step, tex, who } from "./gameSteps";
import type { GameProblemData, GameTable, GameViewState } from "./gameTypes";
import type { DecisionProblem, SolveStep } from "./types";

function solveRead(d: GameProblemData): SolveStep[] {
  const t = d.table, M = t.M, p = d.players;
  const A = who(p.a), B = who(p.b);
  if (d.ask === "pair") {
    const [i, j] = d.cell!;
    return [
      step(`${A} plays ${t.rowNames[i]}: that is this row.`, { hiRow: i }),
      step(`${B} plays ${t.colNames[j]}: that is this column.`, { hiRow: i, hiCol: j }),
      step(`Where they meet: ${m(M[i][j])}.`, { hiCell: [i, j], lines: [`${resultWords(M[i][j], p)}.`] }),
    ];
  }
  if (d.ask === "aBest") {
    const [i, j] = d.cell!;
    return [
      step(`${B} plays ${t.colNames[j]}: look down this column.`, { hiCol: j }),
      step(`${A} wants the largest pay-off: ${m(M[i][j])}, in ${t.rowNames[i]}.`, { hiCol: j, hiCell: [i, j], lines: [`${t.rowNames[i]}, a pay-off of $${M[i][j]}$.`] }),
    ];
  }
  if (d.ask === "bBest") {
    const [i, j] = d.cell!;
    return [
      step(`${A} plays ${t.rowNames[i]}: look along this row.`, { hiRow: i }),
      step(`${B} wants the least pay-off to ${A}: ${m(M[i][j])}, in ${t.colNames[j]}.`, { hiRow: i, hiCell: [i, j], lines: [`${t.colNames[j]}, a pay-off to ${A} of $${M[i][j]}$.`] }),
    ];
  }
  const a = analysePure(M);
  if (d.atLeast !== undefined) {
    const who = andList(t.rowNames, a.aPlaySafe);
    return [
      step(`Least in each row: what each strategy guarantees.`, { rowMins: true, lines: [`Row minima: $${tex(a.rowMins)}$`] }),
      step(`At least ${m(d.atLeast)}: ${who}.`, { rowMins: true, markMax: true, lines: [`Row minima: $${tex(a.rowMins)}$`, `${who} guarantee at least $${d.atLeast}$.`] }),
    ];
  }
  const i = d.index!;
  return [
    step(`${A} plays ${t.rowNames[i]}: look along this row.`, { hiRow: i }),
    step(`${B} will choose the least in the row: ${m(a.rowMins[i])}.`, { hiRow: i, rowMins: true, lines: [`${A} is sure to get at least $${a.rowMins[i]}$.`] }),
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
  const them = who(d.layout === "b" ? d.players.a : d.players.b);
  return [
    step(`${them}'s pay-offs are the negatives of these.`, { answer: { table: neg, rows: neg.M.length } }, "Negate"),
    step(`${who(ans.rowOwner)} chooses the rows now: turn the table over.`, { answer: { table: ans, rows: ans.M.length } }, "Transpose"),
  ];
}

function solvePure(d: GameProblemData): SolveStep[] {
  const W = d.work ?? d.table;
  const p = d.players;
  const main: GameViewState["main"] = d.work ? "work" : "given";
  const out: SolveStep[] = [];
  if (d.work) out.push(step(`${who(p.a)}'s pay-offs: negate ${who(p.b)}'s, then turn the table over.`, { main }, "Convert"));
  return [...out, ...pureSteps(W, p, d.kind !== "playsafe", main)];
}

/** The working of a game question, one beat per board move. */
export function solveGame(p: DecisionProblem): SolveStep[] {
  const d = p.game;
  if (!d) return [];
  switch (d.kind) {
    case "read": return solveRead(d);
    case "build": return solveBuild(d);
    case "other": return solveOther(d);
    case "find": case "reduce": case "range": return solveDominance(d);
    case "mix2": case "mixgraph": case "mixreduce": return solveMixed(d);
    case "lpshift": case "lpformulate": case "lptableau": case "lpread": return solveLpGame(d);
    default: return solvePure(d);
  }
}

// Game Theory working: the beats every game tool shares (the SolveStep builder and the play-safe and stability steps).

import { analysePure } from "./game";
import { num } from "./gameGenerate";
import type { GamePlayers, GameTable, GameViewState } from "./gameTypes";
import type { SolveStep } from "./types";

export const step = (caption: string, view: Omit<GameViewState, "lines"> & { lines?: string[] }, phase?: string): SolveStep =>
  ({ caption, ...(phase ? { phase } : {}), edgeStates: {}, gameView: { lines: [], ...view } });
export const tex = (xs: number[]): string => xs.join(",\\ ");
export const list = (names: string[], idx: number[]): string => idx.map((i) => names[i]).join(" or ");
export const andList = (names: string[], idx: number[]): string => idx.map((i) => names[i]).join(" and ");

/** Row minima, maximin, column maxima, minimax and (unless `verdict` is false) the verdict, for the table W. */
export function pureSteps(W: GameTable, p: GamePlayers, verdict: boolean, main: GameViewState["main"]): SolveStep[] {
  const a = analysePure(W.M);
  const A = p.a, B = p.b;
  const out: SolveStep[] = [];
  out.push(step(`Least in each row: what ${A} is sure to get.`, { main, rowMins: true, lines: [`Row minima: $${tex(a.rowMins)}$`] }, "Row minima"));
  out.push(step(`Largest of these: maximin ${num(a.maximin)}, so ${A} plays ${list(W.rowNames, a.aPlaySafe)}.`, { main, rowMins: true, markMax: true, lines: [`Row minima: $${tex(a.rowMins)}$`, `Maximin $=${a.maximin}$`] }, "Maximin"));
  out.push(step(`Greatest in each column: the most ${B} must allow.`, { main, rowMins: true, markMax: true, colMaxs: true, lines: [`Row minima: $${tex(a.rowMins)}$`, `Column maxima: $${tex(a.colMaxs)}$`] }, "Column maxima"));
  out.push(step(`Smallest of these: minimax ${num(a.minimax)}, so ${B} plays ${list(W.colNames, a.bPlaySafe)}.`, { main, rowMins: true, markMax: true, colMaxs: true, markMin: true, lines: [`Maximin $=${a.maximin}$`, `Minimax $=${a.minimax}$`] }, "Minimax"));
  if (verdict) {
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

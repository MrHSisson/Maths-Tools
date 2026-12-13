// Game Theory working: the beats every game tool shares (the SolveStep builder and the play-safe and stability steps).

import { analysePure } from "./game";
import { dominanceRange, rangeText } from "./gameDominance";
import type { GamePlayers, GameTable, GameViewState } from "./gameTypes";
import type { DecisionProblem, SolveStep } from "./types";

const SUBS = "₀₁₂₃₄₅₆₇₈₉";
/**
 * The prose of a working step written in LaTeX: a strategy name (A₂), the letter x, a minus sign and, with `numbers`, every number (and a
 * "3×4" size). Anything already between $…$ is left alone. A question's own prompt and context use the lighter form (no plain numbers),
 * so a long sentence is not all dollar signs.
 */
const mathify = (text: string, numbers = true): string => {
  const re = numbers
    ? /\b[A-Z][₀-₉]+|\bx\b|−\d+(?:[./]\d+)?|\d+(?:[./]\d+)?(?:\s?×\s?\d+)?/g
    : /\b[A-Z][₀-₉]+|\bx\b|−\d+(?:[./]\d+)?/g;
  const tex = (tok: string): string => {
    if (/^[A-Z][₀-₉]+$/.test(tok)) return `${tok[0]}_{${[...tok.slice(1)].map((c) => SUBS.indexOf(c)).join("")}}`;
    if (tok === "x") return "x";
    return tok.replace("−", "-").replace(/\s?×\s?/, " \\times ");
  };
  return text.split(/(\$[^$]+\$)/g).map((part, i) => (i % 2 === 1 ? part : part.replace(re, (tok) => `$${tex(tok)}$`))).join("");
};

/** The question as the shell shows it, with its prompt, context and answer written in LaTeX (the maths of the question itself is unchanged). */
export const mathProblem = (p: DecisionProblem): DecisionProblem => {
  const d = p.game;
  const range = d?.kind === "range" && d.dom?.lin ? rangeText(dominanceRange(d.dom.lin, d.dom.index!, { weak: d.dom.weak, axis: d.dom.rangeAxis! })) : null;
  return {
    ...p,
    prompt: mathify(p.prompt, false),
    answer: { ...p.answer, text: range ?? mathify(p.answer.text) },
    ...(d ? { game: { ...d, ...(d.context ? { context: mathify(d.context, false) } : {}) } } : {}),
  };
};
/** a number written as maths, for a caption */
export const m = (x: number): string => `$${x}$`;
/** a player's name: the letters A and B are maths, a given name is not */
export const who = (name: string): string => (/^[AB]$/.test(name) ? `$${name}$` : name);

export const step = (caption: string, view: Omit<GameViewState, "lines"> & { lines?: string[] }, phase?: string): SolveStep => {
  const lines = (view.lines ?? []).map((l) => mathify(l));
  return { caption: mathify(caption), ...(phase ? { phase } : {}), edgeStates: {}, gameView: { ...view, lines } };
};
export const tex = (xs: number[]): string => xs.join(",\\ ");
export const list = (names: string[], idx: number[]): string => idx.map((i) => names[i]).join(" or ");
export const andList = (names: string[], idx: number[]): string => idx.map((i) => names[i]).join(" and ");

/** Row minima, maximin, column maxima, minimax and (unless `verdict` is false) the verdict, for the table W. */
export function pureSteps(W: GameTable, p: GamePlayers, verdict: boolean, main: GameViewState["main"]): SolveStep[] {
  const a = analysePure(W.M);
  const A = who(p.a), B = who(p.b);
  const out: SolveStep[] = [];
  out.push(step(`Least in each row: what ${A} is sure to get.`, { main, rowMins: true, lines: [`Row minima: $${tex(a.rowMins)}$`] }, "Row minima"));
  out.push(step(`Largest of these: maximin ${m(a.maximin)}, so ${A} plays ${list(W.rowNames, a.aPlaySafe)}.`, { main, rowMins: true, markMax: true, lines: [`Row minima: $${tex(a.rowMins)}$`, `Maximin $=${a.maximin}$`] }, "Maximin"));
  out.push(step(`Greatest in each column: the most ${B} must allow.`, { main, rowMins: true, markMax: true, colMaxs: true, lines: [`Row minima: $${tex(a.rowMins)}$`, `Column maxima: $${tex(a.colMaxs)}$`] }, "Column maxima"));
  out.push(step(`Smallest of these: minimax ${m(a.minimax)}, so ${B} plays ${list(W.colNames, a.bPlaySafe)}.`, { main, rowMins: true, markMax: true, colMaxs: true, markMin: true, lines: [`Maximin $=${a.maximin}$`, `Minimax $=${a.minimax}$`] }, "Minimax"));
  if (verdict) {
    const all = { main, rowMins: true, markMax: true, colMaxs: true, markMin: true };
    if (a.stable) {
      const cells = a.saddleCells.map(([i, j]) => W.rowNames[i] + W.colNames[j]).join(" and ");
      out.push(step(`$${a.maximin} = ${a.minimax}$: stable. Saddle point ${cells}.`, { ...all, saddle: true, lines: [`Maximin $=$ minimax $=${a.maximin}$`, `Value of the game $=${a.maximin}$`] }, "Stable"));
    } else {
      out.push(step(`$${a.maximin} \\ne ${a.minimax}$: no stable solution.`, { ...all, lines: [`Maximin $=${a.maximin}$`, `Minimax $=${a.minimax}$`, `$${a.maximin}<${a.minimax}$, so there is no stable solution.`] }, "Not stable"));
    }
  }
  return out;
}

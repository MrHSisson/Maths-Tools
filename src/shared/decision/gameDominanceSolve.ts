// Dominance working (specs/game-dominance.md §5): one SolveStep per move at the board. A line being shown dominated is tinted red and marked ✗, the line
// that dominates it green and marked ✓, deleted lines are struck through, and a strip under the table writes the comparison position by position.

import { dominanceRange, dominatedLines, inequalityRange, linText, rangeText, reduceByDominance, type Axis, type Lin } from "./gameDominance";
import { whyNot } from "./gameDominanceGenerate";
import { pureSteps, step } from "./gameSteps";
import type { GameProblemData, GameTable, NumberBar } from "./gameTypes";
import type { SolveStep } from "./types";

const isRow = (a: Axis): boolean => a === "row";
const nameOf = (t: GameTable, axis: Axis, k: number): string => (isRow(axis) ? t.rowNames[k] : t.colNames[k]);
const positionName = (t: GameTable, axis: Axis, k: number): string => (isRow(axis) ? t.colNames[k] : t.rowNames[k]);
const entry = (M: number[][], axis: Axis, line: number, t: number): number => (isRow(axis) ? M[line][t] : M[t][line]);
const minus = (x: number): string => String(x);

/** "4 > 1, 2 = 2, 5 > 0": the dominating line's entry against the dominated line's, over the positions still in play (a column dominates with smaller entries) */
function strip(M: number[][], axis: Axis, by: number, on: number, positions: number[]): string {
  const parts = positions.map((t) => {
    const x = entry(M, axis, by, t), y = entry(M, axis, on, t);
    const rel = x === y ? "=" : isRow(axis) ? ">" : "<";
    return `${minus(x)} ${rel} ${minus(y)}`;
  });
  return `$${parts.join(",\\ ")}$`;
}

const verdictWord = (strict: boolean): string => (strict ? "better in every position" : "never worse and better somewhere");
const better = (axis: Axis): string => (isRow(axis) ? "bigger is better for the row player" : "smaller is better for the column player");

function solveFind(d: GameProblemData): SolveStep[] {
  const t = d.table, M = t.M, dom = d.dom!, weak = dom.weak;
  const out: SolveStep[] = [];
  const axesAsked: Axis[] = dom.axis === "either" || dom.axis === undefined ? ["row", "col"] : [dom.axis];
  const positionsOf = (axis: Axis): number[] => Array.from({ length: isRow(axis) ? M[0].length : M.length }, (_, k) => k);

  if (dom.explain) {
    const { axis, index } = dom.explain;
    const n = isRow(axis) ? M.length : M[0].length;
    const doms = dominatedLines(M, axis).filter((x) => x.index === index && (weak || x.strict));
    const word = isRow(axis) ? "row" : "column";
    if (doms.length) {
      const first = doms.find((x) => x.strict) ?? doms[0];
      out.push(step(`Compare ${nameOf(t, axis, first.by)} with ${nameOf(t, axis, index)}, position by position (${better(axis)}).`,
        { domOn: { axis, index }, domBy: { axis, index: first.by }, lines: [strip(M, axis, first.by, index, positionsOf(axis))] }, "Compare"));
      out.push(step(`${nameOf(t, axis, first.by)} is ${verdictWord(first.strict)}, so ${nameOf(t, axis, index)} is dominated.`,
        { domOn: { axis, index }, domBy: { axis, index: first.by }, struck: isRow(axis) ? { rows: [index], cols: [] } : { rows: [], cols: [index] }, lines: [] }, "Dominated"));
      return out;
    }
    const reasons = whyNot(M, axis, index);
    for (const r of reasons) {
      if (r.at === -1) {
        out.push(step(`${nameOf(t, axis, r.rival)} and ${nameOf(t, axis, index)} are identical, so neither is better.`, { domOn: { axis, index }, domBy: { axis, index: r.rival }, lines: [] }, "Identical"));
        continue;
      }
      const x = entry(M, axis, index, r.at), y = entry(M, axis, r.rival, r.at);
      out.push(step(`${nameOf(t, axis, index)} is better than ${nameOf(t, axis, r.rival)} in ${positionName(t, axis, r.at)}.`,
        { domOn: { axis, index }, domBy: { axis, index: r.rival }, ...(isRow(axis) ? { hiCol: r.at } : { hiRow: r.at }), lines: [`$${minus(x)} ${isRow(axis) ? ">" : "<"} ${minus(y)}$`] }, "Compare"));
    }
    out.push(step(`No other ${word} is better than ${nameOf(t, axis, index)} everywhere (${n - 1} compared), so it is not dominated.`, { domOn: { axis, index }, lines: [] }, "Not dominated"));
    return out;
  }

  const struckRows: number[] = [], struckCols: number[] = [];
  for (const axis of axesAsked) {
    const seen = new Set<number>();
    for (const x of dominatedLines(M, axis).filter((z) => weak || z.strict).sort((p, q) => Number(q.strict) - Number(p.strict))) {
      if (seen.has(x.index)) continue;
      seen.add(x.index);
      out.push(step(`${nameOf(t, axis, x.by)} against ${nameOf(t, axis, x.index)}: ${x.strict ? "better everywhere" : "never worse, better somewhere"}, so ${nameOf(t, axis, x.index)} is dominated.`,
        { domOn: { axis, index: x.index }, domBy: { axis, index: x.by }, lines: [strip(M, axis, x.by, x.index, positionsOf(axis))] }, "Compare"));
      (isRow(axis) ? struckRows : struckCols).push(x.index);
    }
  }
  out.push(step(`The dominated lines are struck out.`, { struck: { rows: struckRows, cols: struckCols }, lines: [] }, "Dominated"));
  return out;
}

function solveReduce(d: GameProblemData): SolveStep[] {
  const t = d.table, M = t.M, weak = d.dom!.weak;
  const red = reduceByDominance(M, { weak });
  const out: SolveStep[] = [];
  const rows: number[] = [], cols: number[] = [];
  let activeRows = M.map((_, i) => i), activeCols = M[0].map((_, j) => j);
  red.steps.forEach((s) => {
    const positions = isRow(s.axis) ? activeCols : activeRows;
    out.push(step(`${nameOf(t, s.axis, s.by)} against ${nameOf(t, s.axis, s.index)}: ${s.strict ? "better everywhere" : "never worse, better somewhere"}. Delete ${nameOf(t, s.axis, s.index)}.`,
      { struck: { rows: [...rows], cols: [...cols] }, domOn: { axis: s.axis, index: s.index }, domBy: { axis: s.axis, index: s.by }, lines: [strip(M, s.axis, s.by, s.index, positions)] }, "Delete"));
    if (isRow(s.axis)) { rows.push(s.index); activeRows = activeRows.filter((i) => i !== s.index); } else { cols.push(s.index); activeCols = activeCols.filter((j) => j !== s.index); }
  });
  out.push(step(`No row or column is dominated now: this is the reduced matrix.`, { main: "reduced", lines: [] }, "Reduced"));
  if (d.dom!.stability && d.reduced) out.push(...pureSteps(d.reduced, d.players, true, "reduced"));
  return out;
}

function solveRange(d: GameProblemData): SolveStep[] {
  const t = d.table, dom = d.dom!, L = dom.lin!, axis = dom.rangeAxis!, s = dom.index!, weak = dom.weak;
  const lines: Lin[][] = isRow(axis) ? L : L[0].map((_, j) => L.map((r) => r[j]));
  const sign = isRow(axis) ? 1 : -1;
  const out: SolveStep[] = [];
  const whole = dominanceRange(L, s, { weak, axis });
  const pieces: { k: number; text: string }[] = [];
  const pieceBars: NumberBar[] = [];
  lines.forEach((other, k) => {
    if (k === s) return;
    const pair = isRow(axis) ? [other, lines[s]] : lines[s].map((_, p) => [other[p], lines[s][p]]);
    const range = dominanceRange(pair, 1, { weak, axis });
    if (range.length === 0) return;
    const rel = weak ? (isRow(axis) ? "\\ge" : "\\le") : isRow(axis) ? ">" : "<";
    const posBars: NumberBar[] = other.map((l, p) => {
      const mine = lines[s][p];
      return { label: positionName(t, axis, p), range: inequalityRange(sign * (l.a - mine.a), sign * (l.b - mine.b), !weak) };
    });
    const ineqLines = other.map((l, p) => {
      const mine = lines[s][p];
      const c = sign * (l.a - mine.a), e = sign * (l.b - mine.b);
      return `${positionName(t, axis, p)}: $${linText(l)} ${rel} ${linText(mine)}$, so ${rangeText(inequalityRange(c, e, !weak))}`;
    });
    out.push(step(`${nameOf(t, axis, k)} must be at least as good as ${nameOf(t, axis, s)} in every position (${better(axis)}).`,
      { domOn: { axis, index: s }, domBy: { axis, index: k }, lines: ineqLines, bars: posBars }, "Inequalities"));
    pieces.push({ k, text: rangeText(range) });
    pieceBars.push({ label: `By ${nameOf(t, axis, k)}`, range });
    out.push(step(`All of these must hold together, so ${nameOf(t, axis, s)} is dominated by ${nameOf(t, axis, k)} only where the shaded parts overlap.`,
      { domOn: { axis, index: s }, domBy: { axis, index: k }, lines: [`${rangeText(range)}`], bars: [...posBars, { label: "All together", range, final: true }] }, "Combine"));
  });
  if (pieces.length > 1) {
    out.push(step(`Dominated by either line, so join the two ranges with "or": shade everything that either line shades.`, { domOn: { axis, index: s }, lines: [rangeText(whole)], bars: [...pieceBars, { label: "Either", range: whole, final: true }] }, "Join"));
  }
  if (pieces.length === 0) out.push(step(`No other line ever beats ${nameOf(t, axis, s)} in every position.`, { domOn: { axis, index: s }, lines: [rangeText(whole)], bars: [{ label: "Never", range: whole, final: true }] }, "None"));
  return out;
}

export function solveDominance(d: GameProblemData): SolveStep[] {
  if (d.kind === "find") return solveFind(d);
  if (d.kind === "reduce") return solveReduce(d);
  return solveRange(d);
}


// Mixed-strategy working (specs/game-mixed.md §5): one SolveStep per move a teacher would make at the board. A player's mix is a probability t of
// the first strategy; each strategy of the other player gives a line in t for A's expected pay-off; the best point is where two lines cross.
// For B the same working is done with A's pay-offs: B minimises the highest line, so the best point is the lowest of the upper boundary.

import { analysePure } from "./game";
import { dominanceRange, linText, rangeText, rat, type LinMatrix } from "./gameDominance";
import { solveDominance } from "./gameDominanceSolve";
import { frameOf, linesA, otherMix, ratNum, ratPlain, ratSub, ratTex, valueA, type Frame } from "./gameMixed";
import { m, step, who } from "./gameSteps";
import type { GamePlayers, GameProblemData, GameTable, GameViewState, MixData, MixedGraphView } from "./gameTypes";
import type { SolveStep } from "./types";

const SUBS = "₀₁₂₃₄₅₆₇₈₉";
/** a strategy name as maths: A₁ → A_{1} */
const tn = (name: string): string => (/^[A-Z][₀-₉]+$/.test(name) ? `${name[0]}_{${[...name.slice(1)].map((c) => SUBS.indexOf(c)).join("")}}` : name);
const paren = (x: number): string => (x < 0 ? `(${x})` : String(x));
const ONE = rat(1, 1);
const signed = (r: { n: number; d: number }): string => (r.n < 0 ? `- ${ratTex({ n: -r.n, d: r.d })}` : `+ ${ratTex(r)}`);

function mixSteps(table: GameTable, mix: MixData, players: GamePlayers, main: GameViewState["main"], check: boolean): SolveStep[] {
  const f: Frame = frameOf(table.M, mix.mixer);
  const A = who(players.a), B = who(players.b);
  const mixWho = f.mixerIsA ? A : B, oppWho = f.mixerIsA ? B : A;
  const mixS = f.mixerIsA ? [table.rowNames[0], table.rowNames[1]] : [table.colNames[0], table.colNames[1]];
  const oppS = f.mixerIsA ? table.colNames : table.rowNames;
  const L = f.mixerIsA ? "p" : "q";
  const other = f.mixerIsA ? "q" : "p";
  const hi = (j: number): Partial<GameViewState> => (f.mixerIsA ? { hiCol: j } : { hiRow: j });
  const cell = (mi: number, oj: number): number => (f.mixerIsA ? table.M[mi][oj] : table.M[oj][mi]);
  const lines = linesA(f);
  const sol = f.sol;
  const V = valueA(f);
  const out: SolveStep[] = [];

  // the graph: drawn lines so far, then the boundary, then the best point
  const ys = lines.flatMap((l) => [ratNum(l.b), ratNum(l.a) + ratNum(l.b)]);
  const y: [number, number] = [Math.floor(Math.min(0, ...ys)) - 1, Math.ceil(Math.max(0, ...ys)) + 1];
  const graphAt = (drawn: number, extra: Partial<MixedGraphView> = {}): { graph: MixedGraphView } => ({
    graph: {
      letter: L, axis: `probability ${mixWho} plays ${mixS[0]}`, upper: !f.mixerIsA, y, drawn,
      lines: lines.map((l, j) => ({ label: oppS[j], a: ratNum(l.a), b: ratNum(l.b) })), ...extra,
    },
  });
  const g = (drawn: number, extra?: Partial<MixedGraphView>): { graph?: MixedGraphView } => (mix.graph ? graphAt(drawn, extra) : {});
  const base = main ? { main } : {};

  // ── a mix is given: what does it earn against each choice? ──
  if (mix.ask === "given" && mix.given) {
    const [n, d] = mix.given;
    const pr = rat(n, d), qr = ratSub(ONE, pr);
    out.push(step(`Play a mixed strategy: ${A} plays ${mixS[0]} with probability ${ratPlain(pr)} and ${mixS[1]} with probability ${ratPlain(qr)}.`,
      { ...base, lines: [`$P(${tn(mixS[0])})=${ratTex(pr)},\\ P(${tn(mixS[1])})=${ratTex(qr)}$`] }, "Mix"));
    const e = oppS.map((_, j) => rat(n * cell(0, j) + (d - n) * cell(1, j), d));
    oppS.forEach((c, j) => {
      out.push(step(`Expected pay-off for ${A} when ${B} plays ${c}.`,
        { ...base, ...hi(j), lines: [`$E=${ratTex(pr)}\\times ${paren(cell(0, j))}+${ratTex(qr)}\\times ${paren(cell(1, j))}=${ratTex(e[j])}$`] }, "Expected pay-off"));
    });
    const best = e[0].n * e[1].d < e[1].n * e[0].d ? 0 : 1;
    out.push(step(`${B} wants ${A} to get as little as possible, so ${B} plays ${oppS[best]}.`,
      { ...base, ...hi(best), lines: [`$${ratTex(e[best])}<${ratTex(e[1 - best])}$`] }, "Choose"));
    return out;
  }

  if (check) {
    const a = analysePure(table.M);
    out.push(step(`Maximin ${m(a.maximin)} and minimax ${m(a.minimax)} are not equal, so there is no stable solution: a mixed strategy is needed.`,
      { ...base, rowMins: true, markMax: true, colMaxs: true, markMin: true, lines: [`Maximin $=${a.maximin}$`, `Minimax $=${a.minimax}$`] }, "Not stable"));
  }
  out.push(step(`Play a mixed strategy: ${mixWho} plays ${mixS[0]} with probability $${L}$ and ${mixS[1]} with probability $1-${L}$.`,
    { ...base, lines: [`$P(${tn(mixS[0])})=${L},\\ P(${tn(mixS[1])})=1-${L}$`], ...g(0) }, "Mix"));
  oppS.forEach((c, j) => {
    const x0 = cell(0, j), x1 = cell(1, j);
    const raw = f.mixerIsA ? [x0, x1] : [table.M[j][0], table.M[j][1]];
    const simple = linText({ a: raw[0] - raw[1], b: raw[1] }, L);
    out.push(step(`Expected pay-off for ${A} when ${oppWho} plays ${c}.`,
      { ...base, ...hi(j), lines: [`$E_{${j + 1}}=${paren(raw[0])}${L}+${paren(raw[1])}(1-${L})=${simple}$`], ...g(j + 1) }, "Expected pay-off"));
  });
  const [j, k] = sol.active.length === 2 ? [sol.active[0], sol.active[1]] : [sol.active[0], sol.active[0]];
  const lj = lines[j], lk = lines[k];

  if (sol.atEnd !== null) {
    // a stable game drawn on the graph: the best point is an end
    const keep = sol.atEnd === 1 ? mixS[0] : mixS[1];
    out.push(step(`${mixWho}'s guaranteed pay-off is best at the end of the graph, where ${mixWho} always plays ${keep}: the game is stable.`,
      { ...base, ...g(oppS.length, { boundary: true, opt: { t: ratNum(sol.t), v: ratNum(V), tLabel: `${L} = ${sol.atEnd}`, vLabel: ratPlain(V) }, active: sol.active }), lines: [`Value of the game $=${ratTex(V)}$`] }, "Best point"));
    return out;
  }

  const optView: MixedGraphView["opt"] = { t: ratNum(sol.t), v: ratNum(V), tLabel: `${L} = ${ratPlain(sol.t)}`, vLabel: ratPlain(V) };
  if (mix.graph) {
    out.push(step(`${B} chooses whichever strategy is worst for ${A}, so ${A}'s guaranteed pay-off is the ${f.mixerIsA ? "lowest" : "highest"} line at each ${L}.`,
      { ...base, ...g(oppS.length, { boundary: true }), lines: [] }, "Boundary"));
    out.push(step(`The best point for ${mixWho} is the ${f.mixerIsA ? "highest point of the lower" : "lowest point of the upper"} boundary: where ${oppS[j]} and ${oppS[k]} cross.`,
      { ...base, ...hi(j), ...g(oppS.length, { boundary: true, opt: optView, active: sol.active }), lines: [] }, "Best point"));
  } else {
    out.push(step(`${oppWho} will choose whichever is worse for ${A}, so ${mixWho} makes the two expected pay-offs equal.`,
      { ...base, lines: [] }, "Best point"));
  }
  const eqL = (l: { a: { n: number; d: number }; b: { n: number; d: number } }): string => linText({ a: l.a.n, b: l.b.n }, L);
  const a1 = ratSub(lj.a, lk.a), rhs = ratSub(lk.b, lj.b);
  out.push(step(`At the best point the two expected pay-offs are equal.`,
    { ...base, ...g(oppS.length, { boundary: true, opt: optView, active: sol.active }),
      lines: [`$${eqL(lj)}=${eqL(lk)}$`, `$${ratTex(a1)}${L}=${ratTex(rhs)}$`, `$${L}=${ratTex(sol.t)}$`] }, "Equal"));
  out.push(step(`Put ${L} back into either expected pay-off to find the value.`,
    { ...base, ...g(oppS.length, { boundary: true, opt: optView, active: sol.active }),
      lines: [`$E=${ratTex(lj.a)}\\times ${ratTex(sol.t)}${signed(lj.b)}=${ratTex(V)}$`] }, "Value"));
  out.push(step(`${mixWho} plays ${mixS[0]} with probability ${ratPlain(sol.t)} and ${mixS[1]} with probability ${ratPlain(ratSub(ONE, sol.t))}. The value of the game is $${ratTex(V)}$.`,
    { ...base, ...g(oppS.length, { boundary: true, opt: optView, active: sol.active }),
      lines: [`$P(${tn(mixS[0])})=${ratTex(sol.t)},\\ P(${tn(mixS[1])})=${ratTex(ratSub(ONE, sol.t))}$`, `Value of the game $=${ratTex(V)}$`] }, "Mix found"));

  if (mix.ask === "other") {
    const o = otherMix(f);
    if (o) {
      const [c1, c2] = o.cols;
      const x1 = cell(0, c1), x2 = cell(0, c2);
      out.push(step(`${oppWho} mixes ${oppS[c1]} and ${oppS[c2]} so that ${mixWho} gets $${ratTex(V)}$ whichever strategy ${mixWho} plays.`,
        { ...base, ...(f.mixerIsA ? { hiRow: 0 } : { hiCol: 0 }),
          lines: [`$P(${tn(oppS[c1])})=${other},\\ P(${tn(oppS[c2])})=1-${other}$`, `$${paren(x1)}${other}+${paren(x2)}(1-${other})=${ratTex(V)}$`] }, "Other player"));
      out.push(step(`Solve for ${other}.`,
        { ...base, lines: [`$${linText({ a: x1 - x2, b: x2 }, other)}=${ratTex(V)}$`, `$${other}=${ratTex(o.q)}$`] }, "Solve"));
      out.push(step(`${oppWho} plays ${oppS[c1]} with probability ${ratPlain(o.q)} and ${oppS[c2]} with probability ${ratPlain(ratSub(ONE, o.q))}.`,
        { ...base, lines: [`$P(${tn(oppS[c1])})=${ratTex(o.q)},\\ P(${tn(oppS[c2])})=${ratTex(ratSub(ONE, o.q))}$`] }, "Other player's mix"));
    }
  }
  return out;
}

/** the range of x for which the line with the letter is dominated, as a sentence for the working */
function letterStep(d: GameProblemData): SolveStep | null {
  const p = d.mix?.param;
  if (!p) return null;
  const L: LinMatrix = d.table.M.map((r, i) => r.map((v, j) => (i === p.row && j === p.col ? { a: 1, b: 0 } : { a: 0, b: v })));
  const range = rangeText(dominanceRange(L, p.row, { weak: false, axis: "row" }));
  return step(`${d.table.rowNames[p.row]} is dominated for ${range}. Here $x=${p.x}$, which is in this range, so the table can be reduced.`,
    { lines: [`${range}`, `$x=${p.x}$`] }, "Value of x");
}

export function solveMixed(d: GameProblemData): SolveStep[] {
  const mix = d.mix!;
  if (d.kind === "mixreduce") {
    const lead = letterStep(d);
    const reduce = solveDominance({ ...d, kind: "reduce", dom: { weak: false, stability: false } });
    return [...(lead ? [lead] : []), ...reduce, ...mixSteps(d.reduced!, mix, d.players, "reduced", true)];
  }
  return mixSteps(d.table, mix, d.players, undefined, d.kind === "mix2" && mix.ask !== "given");
}

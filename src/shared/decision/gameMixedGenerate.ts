// Mixed-strategy question generators (specs/game-mixed.md §3): solve a 2×2 game by algebra, solve a 2×n or n×2 game from the graph of expected
// pay-offs, and reduce a game by dominance and then solve what is left. Everything is drawn through Math.random and nothing is remembered between
// calls (R45); a generator that cannot find a question throws (R12). Every question is solved by the mixed-strategy library, which is checked
// against an independent reference, and has one best point with two lines meeting there, so the answer is a single mix.

import { analysePure, negateTranspose, type GameMatrix } from "./game";
import { dominanceRange, dominatedLines, inRange, rangeText, reduceByDominance, rat, type LinMatrix, type Rat } from "./gameDominance";
import { aName, bName, makePlayers, pick, randInt, rnd, tableOf, type GameQuestion } from "./gameGenerate";
import { frameOf, otherMix, ratPlain, ratSub, valueA, type Frame } from "./gameMixed";
import type { GamePlayers, GameTable, MixData } from "./gameTypes";

const ONE: Rat = rat(1, 1);
const randMatrix = (m: number, n: number, lo: number, hi: number): GameMatrix => Array.from({ length: m }, () => Array.from({ length: n }, () => randInt(lo, hi)));
const distinctColumns = (P: GameMatrix): boolean => new Set(P[0].map((_, j) => `${P[0][j]},${P[1][j]}`)).size === P[0].length;

/** one best point, strictly between 0 and 1, where exactly two lines meet, with small denominators everywhere an answer shows */
function neat(f: Frame, maxDen: number): boolean {
  const s = f.sol;
  if (!s.unique || s.atEnd !== null || s.active.length !== 2) return false;
  if (s.t.d > maxDen || s.value.d > maxDen) return false;
  const o = otherMix(f);
  return o !== null && o.q.d <= maxDen && o.q.n > 0 && o.q.n < o.q.d && !analysePure(f.M).stable;
}

/** the names of the strategies and players, from the mixer's side */
function sides(f: Frame, table: GameTable, players: GamePlayers) {
  return f.mixerIsA
    ? { mix: aName(players), mixS: [table.rowNames[0], table.rowNames[1]] as [string, string], opp: bName(players), oppS: table.colNames }
    : { mix: bName(players), mixS: [table.colNames[0], table.colNames[1]] as [string, string], opp: aName(players), oppS: table.rowNames };
}

const mixSentence = (who: string, s: [string, string], t: Rat): string =>
  `${who} plays ${s[0]} with probability ${ratPlain(t)} and ${s[1]} with probability ${ratPlain(ratSub(ONE, t))}`;

type Ask = "mix" | "value" | "both" | "other";
const asks = (v: string | undefined, fallback: Ask): Ask => (v === "mix" || v === "value" || v === "both" || v === "other" ? v : fallback);

/** the prompt's last sentence and the answer, for what is asked */
function askAndAnswer(ask: Ask, f: Frame, table: GameTable, players: GamePlayers): { prompt: string; answer: string } {
  const sd = sides(f, table, players);
  const mix = mixSentence(sd.mix, sd.mixS, f.sol.t);
  const val = `The value of the game is ${ratPlain(valueA(f))}`;
  const o = otherMix(f)!;
  const other = mixSentence(sd.opp, [sd.oppS[o.cols[0]], sd.oppS[o.cols[1]]], o.q);
  if (ask === "mix") return { prompt: `Find the optimal mixed strategy for ${sd.mix}.`, answer: `${mix}.` };
  if (ask === "value") return { prompt: "Find the value of the game.", answer: `${val}.` };
  if (ask === "other") return { prompt: `Find the optimal mixed strategy for ${sd.opp}.`, answer: `${other}.` };
  return { prompt: `Find the optimal mixed strategy for ${sd.mix} and the value of the game.`, answer: `${mix}. ${val}.` };
}

// ── Solve a 2×2 game ──────────────────────────────────────────────────────────────────────

interface Mix2Options { ask: string; named: boolean; graph: boolean }
const GIVEN: [number, number][] = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];

export function genMix2(level: number, o: Mix2Options): GameQuestion {
  const [lo, hi] = level === 1 ? [-5, 9] : [-9, 9];
  const maxDen = level === 3 ? 20 : 12;
  for (let tries = 0; tries < 30000; tries++) {
    const M = randMatrix(2, 2, lo, hi);
    const f = frameOf(M, "A");
    if (!neat(f, maxDen)) continue;
    const players = makePlayers(o.named);
    const table = tableOf(M, players);
    const A = aName(players), B = bName(players);
    if (level === 1) {
      // the first step: a mix is given, and the question is what it earns against each of B's choices
      const [n, d] = pick(GIVEN);
      const given: [number, number] = [n, d];
      const e = M[0].map((_, j) => rat(n * M[0][j] + (d - n) * M[1][j], d));
      if (e[0].n * e[1].d === e[1].n * e[0].d) continue;
      const lowerCol = e[0].n * e[1].d < e[1].n * e[0].d ? 0 : 1;
      const mix: MixData = { mixer: "A", ask: "given", given, graph: false };
      return {
        data: { kind: "mix2", players, table, mix },
        prompt: `${A} plays ${table.rowNames[0]} with probability ${n}/${d} and ${table.rowNames[1]} with probability ${d - n}/${d}. Find ${A}'s expected pay-off when ${B} plays ${table.colNames[0]}, and when ${B} plays ${table.colNames[1]}. Which should ${B} choose?`,
        answerText: `Against ${table.colNames[0]}: ${ratPlain(e[0])}. Against ${table.colNames[1]}: ${ratPlain(e[1])}. ${B} should choose ${table.colNames[lowerCol]}, which gives ${A} the least.`,
      };
    }
    const ask = asks(o.ask, level === 2 ? "both" : "other");
    const { prompt, answer } = askAndAnswer(ask, f, table, players);
    return { data: { kind: "mix2", players, table, mix: { mixer: "A", ask, graph: o.graph } }, prompt, answerText: answer };
  }
  throw new Error("no 2×2 mixed-strategy question found");
}

// ── Solve from the graph: 2×n (A mixes) and n×2 (B mixes) ──────────────────────────────────────

interface MixGraphOptions { player: string; ask: string; named: boolean; stable: boolean }

export function genMixGraph(level: number, o: MixGraphOptions): GameQuestion {
  const mixer: "A" | "B" = level === 1 ? "A" : o.player === "A" || o.player === "B" ? o.player : pick(["A", "B"] as const);
  const n = level === 1 ? 3 : pick([3, 4]);
  const wantStable = level === 2 && o.stable && rnd(3) === 0;
  for (let tries = 0; tries < 40000; tries++) {
    const P = randMatrix(2, n, -7, 9);
    if (!distinctColumns(P)) continue;
    const M = mixer === "A" ? P : negateTranspose(P);
    const f = frameOf(M, mixer);
    if (wantStable) {
      // the best point is an end of the graph: the mixer plays one strategy always, and the game is stable
      if (!f.sol.unique || f.sol.atEnd === null || !analysePure(M).stable || f.sol.value.d !== 1) continue;
    } else if (!neat(f, 15)) continue;
    const players = makePlayers(o.named);
    const table = tableOf(M, players);
    const sd = sides(f, table, players);
    if (wantStable) {
      const keep = f.sol.atEnd === 1 ? sd.mixS[0] : sd.mixS[1];
      return {
        data: { kind: "mixgraph", players, table, mix: { mixer, ask: "both", graph: true } },
        prompt: `Find the optimal mixed strategy for ${sd.mix} and the value of the game.`,
        answerText: `${sd.mix} always plays ${keep}, because the game is stable. The value of the game is ${ratPlain(valueA(f))}.`,
      };
    }
    const ask = asks(o.ask, level === 1 ? "both" : "both");
    const { prompt, answer } = askAndAnswer(ask, f, table, players);
    return { data: { kind: "mixgraph", players, table, mix: { mixer, ask, graph: true } }, prompt, answerText: answer };
  }
  throw new Error("no graphical mixed-strategy question found");
}

// ── Reduce by dominance, then solve ──────────────────────────────────────────────────────────

interface MixReduceOptions { ask: string; named: boolean; letter: boolean }
const insertAt = <T,>(xs: T[], i: number, x: T): T[] => [...xs.slice(0, i), x, ...xs.slice(i)];
const addRow = (M: GameMatrix, at: number, row: number[]): GameMatrix => insertAt(M, at, row);
const addCol = (M: GameMatrix, at: number, col: number[]): GameMatrix => M.map((r, i) => insertAt(r, at, col[i]));

/** a game that reduces by strict dominance to `core`: a column worse for B than one of its own, then (Level 2) a row that is only dominated once
 *  that column has gone, and (Level 2, larger) one more dominated row and column that are dominated from the start */
function plant(core: GameMatrix, level: number, big: boolean): GameMatrix {
  let M = core.map((r) => [...r]);
  const m0 = M.length, n0 = M[0].length;
  // a dominated column: better for A than one of B's columns, in every row (B would never choose it)
  const l = rnd(n0), cAt = rnd(n0 + 1);
  M = addCol(M, cAt, M.map((r) => r[l] + randInt(1, 3)));
  if (level >= 2) {
    // a row that beats this new column's partner only once the new column has gone: it is lower than row k on every old column and higher on the new one
    const k = rnd(m0), rAt = rnd(M.length + 1);
    const row = M[k].map((v, j) => (j === cAt ? v + randInt(1, 3) : v - randInt(1, 3)));
    M = addRow(M, rAt, row);
  } else {
    const k = rnd(m0), rAt = rnd(M.length + 1);
    M = addRow(M, rAt, M[k].map((v) => v - randInt(1, 3)));
  }
  if (level >= 2 && big) {
    const k = rnd(M.length), rAt = rnd(M.length + 1);
    M = addRow(M, rAt, M[k].map((v) => v - randInt(1, 3)));
    const l2 = rnd(M[0].length), cAt2 = rnd(M[0].length + 1);
    M = addCol(M, cAt2, M.map((r) => r[l2] + randInt(1, 3)));
  }
  return M;
}

export function genMixReduce(level: number, o: MixReduceOptions): GameQuestion {
  for (let tries = 0; tries < 40000; tries++) {
    // the core: 2×2 at Level 1; 2×2, 2×3 or 3×2 at Level 2
    const shape = level === 1 ? [2, 2] : pick([[2, 2], [2, 3], [3, 2]]);
    const core = randMatrix(shape[0], shape[1], -6, 9);
    const mixer: "A" | "B" = shape[0] === 2 ? "A" : "B";
    const fc = frameOf(core, mixer);
    if (!neat(fc, 12) || !distinctColumns(mixer === "A" ? core : negateTranspose(core))) continue;
    const M = plant(core, level, level === 2 && rnd(2) === 0);
    if (M.length > 4 || M[0].length > 4) continue;
    const red = reduceByDominance(M, { weak: false });
    if (red.M.length !== core.length || red.M[0].length !== core[0].length || red.M.some((r, i) => r.some((v, j) => v !== core[i][j]))) continue;
    // Level 2: at least one line is only dominated once another has been deleted
    const first = new Set([...dominatedLines(M, "row").filter((d) => d.strict).map((d) => `r${d.index}`), ...dominatedLines(M, "col").filter((d) => d.strict).map((d) => `c${d.index}`)]);
    if (level === 2 && first.size >= red.steps.length) continue;
    const players = makePlayers(o.named);
    const table = tableOf(M, players);
    const reduced: GameTable = {
      M: red.M, rowNames: red.rows.map((i) => table.rowNames[i]), colNames: red.cols.map((j) => table.colNames[j]), rowOwner: table.rowOwner, colOwner: table.colOwner,
    };
    // a letter: one entry of a line that is dominated from the start is shown as x, and x is given a value that keeps it dominated
    let param: MixData["param"];
    let cells: string[][] | undefined;
    let context: string | undefined;
    if (o.letter) {
      const cand = dominatedLines(M, "row").filter((d) => d.strict);
      if (cand.length === 0) continue;
      const d = pick(cand), c = rnd(M[0].length);
      const L: LinMatrix = M.map((r, i) => r.map((v, j) => (i === d.index && j === c ? { a: 1, b: 0 } : { a: 0, b: v })));
      const S = dominanceRange(L, d.index, { weak: false, axis: "row" });
      if (!inRange(S, rat(M[d.index][c], 1))) continue;
      param = { row: d.index, col: c, x: M[d.index][c] };
      cells = M.map((r, i) => r.map((v, j) => (i === d.index && j === c ? "x" : String(v < 0 ? "−" + -v : v))));
      context = `The letter x stands for ${param.x < 0 ? "−" + -param.x : param.x}, a value that keeps ${table.rowNames[d.index]} dominated (${rangeText(S)}).`;
    }
    const f = frameOf(red.M, mixer);
    const ask = asks(o.ask, "both");
    const { prompt, answer } = askAndAnswer(ask, f, reduced, players);
    const gone = [...red.steps].map((s) => (s.axis === "row" ? table.rowNames[s.index] : table.colNames[s.index])).join(", ");
    const mix: MixData = { mixer, ask, graph: false, ...(param ? { param } : {}) };
    return {
      data: { kind: "mixreduce", players, table: cells ? { ...table, cells } : table, reduced, mix, dom: { weak: false }, ...(context ? { context } : {}) },
      prompt: `Reduce ${aName(players)}'s pay-off matrix using dominance, then ${prompt.charAt(0).toLowerCase()}${prompt.slice(1)}`,
      answerText: `Delete ${gone}. ${answer}`,
    };
  }
  throw new Error("no reduce-then-solve question found");
}


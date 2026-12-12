// Game Theory (specs/game-theory.md §4, §5): the question generators of the two pure-strategy tools.
// Everything is drawn through Math.random and nothing is remembered between calls, so a seed rebuilds a question (R45).
// A generator that cannot find a question throws (R12): it never quietly hands back a different kind.

import { analysePure, fromSharedTotal, hasBothSigns, labelsOf, negateTranspose, otherShare, type GameMatrix } from "./game";
import type { GamePlayers, GameProblemData, GameTable, ReadAsk } from "./gameTypes";

const rnd = (n: number): number => Math.floor(Math.random() * n);
const randInt = (a: number, b: number): number => a + rnd(b - a + 1);
const pick = <T,>(xs: readonly T[]): T => xs[rnd(xs.length)];
/** one of the ticked choices of a multi option, at random */
export const pickOf = (v: string | undefined, fallback: string): string => { const xs = (v || fallback).split(",").filter(Boolean); return xs[rnd(xs.length)] ?? fallback; };

/** a number as it is written: a true minus sign */
export const num = (x: number): string => (x < 0 ? "−" + Math.abs(x) : String(x));

export interface GameQuestion { data: GameProblemData; prompt: string; answerText: string }

// ── Players ────────────────────────────────────────────────────────────────────────────
// Row player first. Each pair has different initials, which label the strategies (S₁, J₁…).
const NAMED: [string, string][] = [["Sarina", "Jeremy"], ["Hayley", "Sanjit"], ["Greg", "Aidan"], ["Alex", "Becky"], ["Maya", "Tom"], ["Priya", "Callum"]];
function makePlayers(named: boolean): GamePlayers {
  if (!named) return { a: "A", b: "B", aInit: "A", bInit: "B", named: false };
  const [a, b] = pick(NAMED);
  return { a, b, aInit: a[0], bInit: b[0], named: true };
}
const tableOf = (M: GameMatrix, p: GamePlayers, heading?: string): GameTable => ({
  M, rowNames: labelsOf(p.aInit, M.length), colNames: labelsOf(p.bInit, M[0].length), rowOwner: p.a, colOwner: p.b, ...(heading ? { heading } : {}),
});

// ── Sizes ──────────────────────────────────────────────────────────────────────────────
const parseSize = (s: string): [number, number] => { const [m, n] = s.split("x").map(Number); return [m, n]; };
/** the rows and columns a level draws from when the option does not say */
const defaultSizes = (level: number): string => (level === 1 ? "2x2,2x3" : level === 2 ? "3x3,3x4" : "3x4,4x4");
const range = (level: number): [number, number] => (level === 1 ? [-5, 9] : [-9, 12]);
const randMatrix = (m: number, n: number, lo: number, hi: number): GameMatrix => Array.from({ length: m }, () => Array.from({ length: n }, () => randInt(lo, hi)));
const rowsDiffer = (M: GameMatrix): boolean => new Set(M.map((r) => r.join(","))).size === M.length && new Set(M[0].map((_, j) => M.map((r) => r[j]).join(","))).size === M[0].length;

// ── A random matrix of a wanted kind ──────────────────────────────────────────────────
interface MatrixWish { m: number; n: number; level: number; type: "stable" | "unstable" | "either"; ties: boolean }
function wishMatrix(w: MatrixWish): GameMatrix {
  const [lo, hi] = range(w.level);
  const stable = w.type === "either" ? Math.random() < 0.5 : w.type === "stable";
  // a trap at Level 1: the row that holds the biggest entry is not A's play-safe row (choosing it is the common slip)
  const trap = w.level === 1 && Math.random() < 0.6;
  for (let tries = 0; tries < 40000; tries++) {
    const M = randMatrix(w.m, w.n, lo, hi);
    if (!hasBothSigns(M)) continue;
    if (w.level === 1 && !rowsDiffer(M)) continue;
    const a = analysePure(M);
    if (a.stable !== stable) continue;
    if (!stable && w.level === 3 && a.minimax - a.maximin !== 1) continue;   // a near miss: the verdict cannot be guessed
    if (!w.ties && (a.aPlaySafe.length !== 1 || a.bPlaySafe.length !== 1)) continue;
    if (trap) {
      const top = Math.max(...M.flat());
      if (M.some((r, i) => r.includes(top) && a.aPlaySafe.includes(i))) continue;
    }
    return M;
  }
  throw new Error(`game generator: no ${w.m}×${w.n} ${w.type} matrix found`);
}

const aName = (p: GamePlayers) => p.a;
const bName = (p: GamePlayers) => p.b;

// ═══════════════════════════════════════════════════════════════════════════════════════
// Play-safe, stable, pure (game-playsafe)
// ═══════════════════════════════════════════════════════════════════════════════════════
interface PureOptions { sizes: string; type: "stable" | "unstable" | "either"; ties: boolean; shows: "a" | "b"; named: boolean }

export function genPure(kind: "playsafe" | "stable" | "pure", level: number, o: PureOptions): GameQuestion {
  const [m, n] = parseSize(pickOf(o.sizes, defaultSizes(level)));
  const players = makePlayers(o.named);
  const M = wishMatrix({ m, n, level, type: o.type, ties: level === 1 ? false : o.ties });
  const a = analysePure(M);
  const aT = tableOf(M, players);
  const fromB = level === 3 && o.shows === "b";
  // B's pay-offs as the question shows them: B is the row player of that table
  const given: GameTable = fromB
    ? { M: negateTranspose(M), rowNames: labelsOf(players.bInit, n), colNames: labelsOf(players.aInit, m), rowOwner: players.b, colOwner: players.a }
    : aT;
  const aS = a.aPlaySafe.map((i) => aT.rowNames[i]).join(" or ");
  const bS = a.bPlaySafe.map((j) => aT.colNames[j]).join(" or ");
  const verdict = a.stable
    ? `Stable: maximin = minimax = ${num(a.maximin)}. Saddle point ${a.saddleCells.map(([i, j]) => aT.rowNames[i] + aT.colNames[j]).join(" and ")}; the value of the game is ${num(a.maximin)}.`
    : `Not stable: maximin ${num(a.maximin)} ≠ minimax ${num(a.minimax)}.`;
  const safe = `${aName(players)} plays ${aS} (maximin ${num(a.maximin)}); ${bName(players)} plays ${bS} (minimax ${num(a.minimax)}).`;
  const note = fromB ? ` The table shows ${bName(players)}'s pay-offs.` : "";
  const data: GameProblemData = { kind, players, table: given, ...(fromB ? { work: aT } : {}), layout: fromB ? "b" : "a" };
  if (kind === "playsafe") return { data, prompt: `Find the play-safe strategy for ${aName(players)} and for ${bName(players)}.${note}`, answerText: safe };
  if (kind === "stable") return { data, prompt: `Is there a stable solution? Show how you know.${note}`, answerText: verdict };
  return { data, prompt: `Find the play-safe strategies, decide whether the game is stable and, if it is, find the value of the game.${note}`, answerText: `${safe} ${verdict}` };
}

// ═══════════════════════════════════════════════════════════════════════════════════════
// Read a table (game-payoffs)
// ═══════════════════════════════════════════════════════════════════════════════════════
interface ReadOptions { sizes: string; asks: string; named: boolean }

/** the result of a choice pair, in words */
export const resultWords = (v: number, p: GamePlayers): string =>
  v > 0 ? `${aName(p)} gains ${v} (${bName(p)} loses ${v})` : v < 0 ? `${aName(p)} loses ${-v} (${bName(p)} gains ${-v})` : `Nobody gains or loses (0)`;

export function genRead(level: number, o: ReadOptions): GameQuestion {
  const [m, n] = parseSize(pickOf(o.sizes, level === 1 ? "2x2,2x3" : level === 2 ? "3x3" : "3x4"));
  const players = makePlayers(o.named);
  const [lo, hi] = range(level);
  let ask = pickOf(o.asks, level === 1 ? "pair" : "pair,aBest,bBest,guarantee") as ReadAsk;
  if (level === 1) ask = "pair";
  for (let tries = 0; tries < 20000; tries++) {
    const M = randMatrix(m, n, lo, hi);
    if (!hasBothSigns(M)) continue;
    const table = tableOf(M, players);
    const A = analysePure(M);
    if (ask === "pair") {
      const i = rnd(m), j = rnd(n);
      return {
        data: { kind: "read", players, table, ask, cell: [i, j] },
        prompt: `${aName(players)} plays ${table.rowNames[i]} and ${bName(players)} plays ${table.colNames[j]}. What is the result?`,
        answerText: resultWords(M[i][j], players),
      };
    }
    if (ask === "aBest") {
      const j = rnd(n);
      const col = M.map((r) => r[j]), top = Math.max(...col);
      if (col.filter((v) => v === top).length !== 1) continue;
      const i = col.indexOf(top);
      return {
        data: { kind: "read", players, table, ask, index: j, cell: [i, j] },
        prompt: `${bName(players)} plays ${table.colNames[j]}. Which strategy is best for ${aName(players)}, and what does ${aName(players)} gain?`,
        answerText: `${table.rowNames[i]}, a pay-off of ${num(top)}`,
      };
    }
    if (ask === "bBest") {
      const i = rnd(m);
      const row = M[i], low = Math.min(...row);
      if (row.filter((v) => v === low).length !== 1) continue;
      const j = row.indexOf(low);
      return {
        data: { kind: "read", players, table, ask, index: i, cell: [i, j] },
        prompt: `${aName(players)} plays ${table.rowNames[i]}. Which strategy is best for ${bName(players)}, and what is the pay-off to ${aName(players)}?`,
        answerText: `${table.colNames[j]}, a pay-off to ${aName(players)} of ${num(low)}`,
      };
    }
    // guarantee: Level 2 asks for the least a row can give; Level 3 asks which strategies are sure to give at least a number
    if (level === 3) {
      const k = A.maximin;
      const who = A.aPlaySafe.map((i) => table.rowNames[i]).join(" and ");
      return {
        data: { kind: "read", players, table, ask, atLeast: k },
        prompt: `Which of ${aName(players)}'s strategies guarantee a pay-off of at least ${num(k)}?`,
        answerText: who,
      };
    }
    const i = rnd(m);
    return {
      data: { kind: "read", players, table, ask, index: i },
      prompt: `${aName(players)} plays ${table.rowNames[i]}. What is the least ${aName(players)} can gain, whatever ${bName(players)} does?`,
      answerText: `${num(A.rowMins[i])}`,
    };
  }
  throw new Error("game generator: no table found for a read question");
}

// ═══════════════════════════════════════════════════════════════════════════════════════
// The other player's table (game-payoffs)
// ═══════════════════════════════════════════════════════════════════════════════════════
interface OtherOptions { sizes: string; layout: "a" | "b"; named: boolean }
const matrixText = (t: GameTable): string => t.M.map((r, i) => `${t.rowNames[i]}: ${r.map(num).join(", ")}`).join("; ");

export function genOther(level: number, o: OtherOptions): GameQuestion {
  const [m, n] = parseSize(pickOf(o.sizes, level === 1 ? "2x2" : level === 2 ? "3x3,3x4" : "3x4,4x4"));
  const players = makePlayers(o.named || level === 3);
  const [lo, hi] = range(level);
  const layout = level === 3 ? o.layout : "a";
  for (let tries = 0; tries < 20000; tries++) {
    const M = randMatrix(m, n, lo, hi);
    if (!hasBothSigns(M)) continue;
    // negating without turning the table over must give a different table, so the slip shows
    if (m === n && M.every((r, i) => r.every((v, j) => v === M[j][i]))) continue;
    const aT = tableOf(M, players);
    const bM = negateTranspose(M);
    const bT: GameTable = { M: bM, rowNames: labelsOf(players.bInit, n), colNames: labelsOf(players.aInit, m), rowOwner: players.b, colOwner: players.a };
    if (layout === "b") {
      return {
        data: { kind: "other", players, table: bT, answerTable: aT, layout },
        prompt: `The table shows ${bName(players)}'s pay-offs. Write down the pay-off matrix for ${aName(players)}.`,
        answerText: matrixText(aT),
      };
    }
    return {
      data: { kind: "other", players, table: aT, answerTable: bT, layout },
      prompt: `Write down the pay-off matrix for ${bName(players)}.`,
      answerText: matrixText(bT),
    };
  }
  throw new Error("game generator: no table found for an other-player question");
}

// ═══════════════════════════════════════════════════════════════════════════════════════
// Build a table (game-payoffs)
// ═══════════════════════════════════════════════════════════════════════════════════════
interface BuildOptions { situations: string; both: boolean; named: boolean }

const SHOP_CONTEXTS: { total: number; who: string; unit: string; thing: string }[] = [
  { total: 20, who: "shops", unit: "customers", thing: "prices" },
  { total: 40, who: "bus companies", unit: "passengers", thing: "timetables" },
  { total: 10, who: "cafés", unit: "lunch orders", thing: "menus" },
];

function genNumber(level: number, players: GamePlayers): GameQuestion {
  const m = level === 1 ? 2 : level === 2 ? 3 : pick([3, 4]);
  const n = level === 1 ? 2 : level === 2 ? pick([3, 3, 4]) : 4;
  const top = level === 3 ? 5 : 4;
  const rules: { text: string; f: (a: number, b: number) => number; how: (a: number, b: number) => string }[] = [
    { text: `${aName(players)} gains (${aName(players)}'s number − ${bName(players)}'s number) points; a negative result is a loss.`,
      f: (a, b) => a - b, how: (a, b) => `$${a}-${b}=${a - b}$` },
    { text: `If the two numbers add to an even number, ${aName(players)} gains the total; if they add to an odd number, ${aName(players)} loses the total.`,
      f: (a, b) => ((a + b) % 2 === 0 ? a + b : -(a + b)), how: (a, b) => ((a + b) % 2 === 0 ? `$${a}+${b}=${a + b}$, even: $${a + b}$` : `$${a}+${b}=${a + b}$, odd: $-${a + b}$`) },
    { text: `${aName(players)} gains (twice ${aName(players)}'s number − ${bName(players)}'s number) points; a negative result is a loss.`,
      f: (a, b) => 2 * a - b, how: (a, b) => `$2\\times${a}-${b}=${2 * a - b}$` },
  ];
  for (let tries = 0; tries < 5000; tries++) {
    const rule = pick(rules);
    const pickSet = (k: number): number[] => { const s = new Set<number>(); while (s.size < k) s.add(randInt(1, top)); return [...s].sort((x, y) => x - y); };
    const as = pickSet(m), bs = pickSet(n);
    const M = as.map((a) => bs.map((b) => rule.f(a, b)));
    if (!hasBothSigns(M) || Math.max(...M.flat()) > 12 || Math.min(...M.flat()) < -12) continue;
    const ans = tableOf(M, players);
    const explain = as.map((a) => bs.map((b) => rule.how(a, b)));
    const strategies = (who: string, init: string, xs: number[]) => `${who} chooses one of the numbers ${xs.join(", ")} (strategies ${labelsOf(init, xs.length).join(", ")}).`;
    const context = `Each player chooses a number, at the same time. ${strategies(aName(players), players.aInit, as)} ${strategies(bName(players), players.bInit, bs)} ${rule.text}`;
    return {
      data: { kind: "build", players, table: ans, answerTable: ans, context, explain },
      prompt: `Write down the pay-off matrix for ${aName(players)}.`,
      answerText: matrixText(ans),
    };
  }
  throw new Error("game generator: no number game found");
}

/** A league-style game: a win scores 2, a draw 1 and a loss 0, so the two scores always total 2 and an equal share (1) is the zero point. */
function genPoints(level: number, players: GamePlayers): GameQuestion {
  const m = level === 1 ? 2 : 3, n = level === 1 ? 2 : level === 2 ? 3 : pick([3, 4]);
  const ctx = pick([{ who: "teams", thing: "tactics" }, { who: "chess clubs", thing: "opening styles" }, { who: "debating teams", thing: "approaches" }]);
  const A = aName(players), B = bName(players);
  for (let tries = 0; tries < 5000; tries++) {
    const shares: GameMatrix = Array.from({ length: m }, () => Array.from({ length: n }, () => randInt(0, 2)));
    const gain = fromSharedTotal(shares, 2);
    if (!hasBothSigns(gain)) continue;
    const given = tableOf(shares, players, `${A}'s points`);
    const ans = tableOf(gain, players);
    const explain = shares.map((r) => r.map((s) => `$${s}-1=${s - 1}$`));
    const context = `${A} and ${B} are ${ctx.who} in a match. Each picks one of their ${ctx.thing} in secret. A win scores 2 points, a draw 1 and a loss 0. The table shows the points ${A} scores for each pair of ${ctx.thing}.`;
    return {
      data: { kind: "build", players, table: given, answerTable: ans, context, explain, total: 2, showGiven: true },
      prompt: `Write down the pay-off matrix for ${A} as a zero-sum game, where a draw scores 0.`,
      answerText: matrixText(ans),
    };
  }
  throw new Error("game generator: no points table found");
}

function genShare(level: number, players: GamePlayers, both: boolean): GameQuestion {
  const m = level === 1 ? 2 : 3, n = level === 1 ? 2 : pick([2, 3]);
  const ctx = pick(SHOP_CONTEXTS);
  const T = ctx.total;
  for (let tries = 0; tries < 5000; tries++) {
    const shares: GameMatrix = Array.from({ length: m }, () => Array.from({ length: n }, () => randInt(Math.ceil(T * 0.2), Math.floor(T * 0.8))));
    const gain = fromSharedTotal(shares, T);
    if (!hasBothSigns(gain) || gain.flat().some((v) => !Number.isInteger(v))) continue;
    const given = tableOf(shares, players, `${aName(players)}'s ${ctx.unit}`);
    const ans = tableOf(gain, players);
    const second = both ? tableOf(otherShare(shares, T), players, `${bName(players)}'s ${ctx.unit}`) : undefined;
    const A = aName(players), B = bName(players);
    const context = `Two ${ctx.who}, ${A} and ${B}, share ${T} ${ctx.unit} between them. ${both ? "The tables show" : "The table shows"} how many ${ctx.unit} go to ${both ? "each" : A} for each pair of ${ctx.thing} they can choose.`;
    const explain = shares.map((r) => r.map((s) => `$${s}-${T / 2}=${s - T / 2}$`));
    return {
      data: { kind: "build", players, table: given, answerTable: ans, ...(second ? { second } : {}), context, explain, total: T, showGiven: true },
      prompt: `Write down the pay-off matrix for ${A} as a zero-sum game, where an equal share scores 0.`,
      answerText: matrixText(ans),
    };
  }
  throw new Error("game generator: no share table found");
}

const CYCLES: string[][] = [["Rock", "Paper", "Scissors"], ["Fire", "Water", "Grass"], ["Stone", "Cloth", "Knife"]];
function genCyclic(level: number, players: GamePlayers): GameQuestion {
  // move i beats move (i + 2) mod 3, in the order listed (Rock beats Scissors, Paper beats Rock, Scissors beats Paper)
  const moves = pick(CYCLES);
  const pts = level === 2 ? [1, 1, 1] : pick([[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]);
  const M: GameMatrix = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? 0 : j === (i + 2) % 3 ? pts[i] : -pts[j])));
  const labels = moves.map((x) => x[0]);
  const rowNames = labels.map((l) => l), colNames = labels.map((l) => l);
  // the first letters of the three moves are different in every cycle above, so they can label the strategies
  const ans: GameTable = { M, rowNames, colNames, rowOwner: aName(players), colOwner: bName(players) };
  const beat = [0, 1, 2].map((i) => `${moves[i]} beats ${moves[(i + 2) % 3]}`).join("; ");
  const scoring = level === 2
    ? "The winner scores 1 point and the loser loses 1. A draw scores 0."
    : `The winner scores the points shown for the move that wins (${[0, 1, 2].map((i) => `${moves[i]} ${pts[i]}`).join(", ")}) and the loser loses the same. A draw scores 0 for both.`;
  const context = `${aName(players)} and ${bName(players)} each choose ${moves[0]}, ${moves[1]} or ${moves[2]}, at the same time. ${beat}. ${scoring}`;
  const explain = M.map((r, i) => r.map((v, j) => (i === j ? "draw: $0$" : v > 0 ? `${moves[i]} beats ${moves[j]}: $${v}$` : `${moves[j]} beats ${moves[i]}: $-${-v}$`)));
  return {
    data: { kind: "build", players, table: ans, answerTable: ans, context, explain },
    prompt: `Write down the pay-off matrix for ${aName(players)}, listing the moves in the order ${moves.join(", ")}.`,
    answerText: matrixText(ans),
  };
}

export function genBuild(level: number, o: BuildOptions): GameQuestion {
  const players = makePlayers(o.named || level === 3);
  const kind = pickOf(o.situations, level === 1 ? "number,share,points" : "number,share,cyclic,points");
  const k = level === 1 && kind === "cyclic" ? "number" : kind;
  if (k === "share") return genShare(level, players, o.both && level >= 2);
  if (k === "points") return genPoints(level, players);
  if (k === "cyclic") return genCyclic(level, players);
  return genNumber(level, players);
}

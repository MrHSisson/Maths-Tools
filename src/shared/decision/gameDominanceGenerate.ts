// Dominance question generators (specs/game-dominance.md §3): find the dominated lines, reduce a game, and the range of x for which a line is dominated.
// Everything is drawn through Math.random and nothing is remembered between calls, so a seed rebuilds a question (R45). A generator that cannot find
// a question throws (R12). Every question is checked by the dominance library before it is returned, so what a worksheet asks is what the library finds.

import { analysePure, type GameMatrix } from "./game";
import { atX, dominanceRange, dominatedLines, linText, rangeText, reduceByDominance, reductionsAgree, type Axis, type Domination, type Lin, type LinMatrix } from "./gameDominance";
import { aName, bName, makePlayers, num, pick, pickOf, randInt, rnd, tableOf, type GameQuestion } from "./gameGenerate";
import type { GamePlayers, GameTable } from "./gameTypes";

const parseSize = (s: string): [number, number] => { const [m, n] = s.split("x").map(Number); return [m, n]; };
const randMatrix = (m: number, n: number, lo: number, hi: number): GameMatrix => Array.from({ length: m }, () => Array.from({ length: n }, () => randInt(lo, hi)));
const shuffled = <T,>(xs: T[]): T[] => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** "strict", "weak" or a mix, as the Dominance option says; a level with no say gives its own default */
function kindOf(v: string | undefined, level: number): boolean {
  const raw = !v || v === "either" ? (level === 1 && !v ? "strict" : "strict,weak") : v;
  return pickOf(raw, "strict") === "weak";
}

const isRowAxis = (a: Axis): boolean => a === "row";
const lineName = (t: GameTable, axis: Axis, k: number): string => (isRowAxis(axis) ? t.rowNames[k] : t.colNames[k]);
const lineWord = (axis: Axis): string => (isRowAxis(axis) ? "row" : "column");

/** the definition shown above the table */
function definition(p: GamePlayers, weak: boolean): string {
  const how = weak ? "at least as good in every position and better in at least one" : "better in every position";
  return `A line is dominated if another line of the same player is ${how}. Bigger is better for ${aName(p)}'s rows; smaller is better for ${bName(p)}'s columns.`;
}

// ── Making lines dominated ─────────────────────────────────────────────────────────────

/** the amounts by which a dominated line falls short, one per position: all at least 1 (strict), or some 0 and some at least 1 (weak) */
function gaps(len: number, weak: boolean): number[] {
  if (!weak) return Array.from({ length: len }, () => randInt(1, 3));
  const g = Array.from({ length: len }, () => randInt(0, 2));
  const order = shuffled(Array.from({ length: len }, (_, t) => t));
  g[order[0]] = 0; g[order[1]] = randInt(1, 2);
  return g;
}
/** row s becomes dominated by row r */
function plantRow(M: GameMatrix, s: number, r: number, weak: boolean): void {
  const g = gaps(M[0].length, weak);
  M[s] = M[r].map((v, t) => v - g[t]);
}
/** column d becomes dominated by column c (B prefers smaller, so d is c plus the gaps) */
function plantCol(M: GameMatrix, d: number, c: number, weak: boolean, skipRow = -1): void {
  const g = gaps(M.length, weak);
  M.forEach((row, i) => { if (i !== skipRow) row[d] = row[c] + g[i]; });
}
const plant = (M: GameMatrix, axis: Axis, s: number, r: number, weak: boolean): void => (isRowAxis(axis) ? plantRow(M, s, r, weak) : plantCol(M, s, r, weak));

const distinct = (n: number, count: number): number[] => shuffled(Array.from({ length: n }, (_, i) => i)).slice(0, count);

const dominatedSet = (M: GameMatrix, axis: Axis, weak: boolean): Map<number, Domination[]> => {
  const out = new Map<number, Domination[]>();
  for (const d of dominatedLines(M, axis)) { if (!weak && !d.strict) continue; out.set(d.index, [...(out.get(d.index) ?? []), d]); }
  return out;
};
/** a line some rival beats everywhere but in one position: it looks dominated and is not */
function hasDecoy(M: GameMatrix): { axis: Axis; index: number } | null {
  for (const axis of ["row", "col"] as const) {
    const n = axis === "row" ? M.length : M[0].length, len = axis === "row" ? M[0].length : M.length;
    const dom = dominatedSet(M, axis, true);
    for (let s = 0; s < n; s++) {
      if (dom.has(s)) continue;
      for (let k = 0; k < n; k++) {
        if (k === s) continue;
        let worse = 0;
        for (let t = 0; t < len; t++) {
          const x = axis === "row" ? M[k][t] - M[s][t] : M[t][s] - M[t][k];   // positive: the rival beats this line here
          if (x > 0) worse++;
        }
        if (worse === len - 1) return { axis, index: s };
      }
    }
  }
  return null;
}
const identicalLines = (M: GameMatrix): boolean => new Set(M.map((r) => r.join(","))).size < M.length || new Set(M[0].map((_, j) => M.map((r) => r[j]).join(","))).size < M[0].length;

// ═══════════════════════════════════════════════════════════════════════════════════════
// Find the dominated lines (gtFind)
// ═══════════════════════════════════════════════════════════════════════════════════════
interface FindOptions { sizes: string; dominance: string; axis: string; ask: string; equal: boolean; decoys: boolean; named: boolean }

function findMatrix(level: number, o: FindOptions, weak: boolean, axisAsk: Axis | "either"): GameMatrix {
  const [m, n] = parseSize(pickOf(o.sizes, level === 1 ? "2x3,3x3" : "3x4,4x4"));
  const lo = -4, hi = 8;
  for (let tries = 0; tries < 40000; tries++) {
    const M = randMatrix(m, n, lo, hi);
    // plant the dominated lines: one at Level 1, one or two at Level 2
    const count = level === 1 ? 1 : randInt(1, 2);
    const axes: Axis[] = Array.from({ length: count }, () => (axisAsk === "either" ? pick(["row", "col"] as const) : axisAsk));
    const used = { row: new Set<number>(), col: new Set<number>() };
    let ok = true;
    axes.forEach((axis, i) => {
      const total = isRowAxis(axis) ? m : n;
      if (total - used[axis].size < 2) { ok = false; return; }
      const [s, r] = distinct(total, 2);
      if (used[axis].has(s) || used[axis].has(r)) { ok = false; return; }
      used[axis].add(s); used[axis].add(r);
      plant(M, axis, s, r, weak && i === 0);
    });
    if (!ok) continue;
    if (o.decoys && level >= 2) {
      const axis: Axis = axisAsk === "either" ? pick(["row", "col"] as const) : axisAsk;
      const total = isRowAxis(axis) ? m : n;
      const free = Array.from({ length: total }, (_, i) => i).filter((i) => !used[axis].has(i));
      if (free.length >= 2) {
        const [q, r] = shuffled(free);
        const len = isRowAxis(axis) ? n : m, t0 = rnd(len);
        for (let t = 0; t < len; t++) {
          const base = isRowAxis(axis) ? M[r][t] : M[t][r];
          const v = t === t0 ? (isRowAxis(axis) ? base + randInt(1, 2) : base - randInt(1, 2)) : (isRowAxis(axis) ? base - randInt(1, 3) : base + randInt(1, 3));
          if (isRowAxis(axis)) M[q][t] = v; else M[t][q] = v;
        }
      }
    }
    // identical lines only when the option asks for them
    if (o.equal && level >= 2) {
      const axis: Axis = axisAsk === "either" ? pick(["row", "col"] as const) : axisAsk;
      const total = isRowAxis(axis) ? m : n;
      const [a, b] = distinct(total, 2);
      const len = isRowAxis(axis) ? n : m;
      for (let t = 0; t < len; t++) { if (isRowAxis(axis)) M[b][t] = M[a][t]; else M[t][b] = M[t][a]; }
    } else if (identicalLines(M)) continue;
    // what the question counts is exactly what the table holds
    const everything = [...dominatedSet(M, "row", true).values(), ...dominatedSet(M, "col", true).values()].flat();
    const wantedAxis = (a: Axis) => axisAsk === "either" || axisAsk === a;
    const found = (["row", "col"] as const).filter(wantedAxis).flatMap((a) => [...dominatedSet(M, a, weak).keys()].map((i) => `${a}${i}`));
    if (found.length === 0) continue;
    if (!weak && everything.some((d) => !d.strict)) continue;                                   // strict questions hold no weakly dominated lines
    if (weak && !(["row", "col"] as const).filter(wantedAxis).some((a) => [...dominatedSet(M, a, true).values()].some((ds) => ds.every((d) => !d.strict)))) continue;   // a weak question shows one
    if (axisAsk !== "either") {
      const other: Axis = axisAsk === "row" ? "col" : "row";
      if (dominatedSet(M, other, true).size > 0) continue;                                       // asked about rows: no column is dominated to confuse it
    }
    if (level === 1 && found.length !== 1) continue;
    if (level === 2 && o.decoys && !hasDecoy(M)) continue;
    return M;
  }
  throw new Error("dominance generator: no table to find dominated lines in");
}

function listAnswer(t: GameTable, M: GameMatrix, axisAsk: Axis | "either", weak: boolean): string {
  const parts: string[] = [];
  for (const axis of ["row", "col"] as const) {
    if (axisAsk !== "either" && axisAsk !== axis) continue;
    for (const [idx, doms] of dominatedSet(M, axis, weak)) {
      parts.push(`${lineName(t, axis, idx)} is dominated by ${doms.map((d) => lineName(t, axis, d.by)).join(" or ")}`);
    }
  }
  return parts.join("; ");
}

/** why a line is not dominated: for each rival, a position where this line is better */
export function whyNot(M: GameMatrix, axis: Axis, s: number): { rival: number; at: number }[] {
  const n = isRowAxis(axis) ? M.length : M[0].length, len = isRowAxis(axis) ? M[0].length : M.length;
  const out: { rival: number; at: number }[] = [];
  for (let k = 0; k < n; k++) {
    if (k === s) continue;
    let at = -1;
    for (let t = 0; t < len; t++) {
      const diff = isRowAxis(axis) ? M[s][t] - M[k][t] : M[t][k] - M[t][s];   // positive: this line is better here
      if (diff > 0) { at = t; break; }
    }
    out.push({ rival: k, at });
  }
  return out;
}

export function genFind(level: number, o: FindOptions): GameQuestion {
  const players = makePlayers(o.named && level >= 2);
  const weak = kindOf(o.dominance, level);
  const axisAsk = (o.axis === "row" || o.axis === "col" ? o.axis : "either") as Axis | "either";
  const mode = o.ask === "explain" ? "explain" : o.ask === "list" ? "list" : pick(["list", "explain"] as const);
  const M = findMatrix(level, o, weak, axisAsk);
  const table = tableOf(M, players);
  const context = definition(players, weak);
  const A = aName(players);
  if (mode === "list") {
    const where = axisAsk === "either" ? "rows and columns" : axisAsk === "row" ? "rows" : "columns";
    return {
      data: { kind: "find", players, table, context, dom: { weak, axis: axisAsk } },
      prompt: `Which ${where} of ${A}'s pay-off matrix are dominated? Say which line dominates each.`,
      answerText: listAnswer(table, M, axisAsk, weak),
    };
  }
  // one named line: yes (with its dominator) or no (with a reason)
  const asked: Axis[] = axisAsk === "either" ? ["row", "col"] : [axisAsk];
  const candidates: { axis: Axis; index: number; yes: boolean }[] = [];
  for (const axis of asked) {
    const dom = dominatedSet(M, axis, weak);
    const n = isRowAxis(axis) ? M.length : M[0].length;
    for (let i = 0; i < n; i++) candidates.push({ axis, index: i, yes: dom.has(i) });
  }
  const decoy = hasDecoy(M);
  const wantYes = Math.random() < 0.5;
  const pool = candidates.filter((c) => c.yes === wantYes);
  const preferred = !wantYes && decoy ? pool.filter((c) => c.axis === decoy.axis && c.index === decoy.index) : [];
  const chosen = pick(preferred.length ? preferred : pool.length ? pool : candidates);
  const name = lineName(table, chosen.axis, chosen.index);
  let answerText: string;
  if (chosen.yes) {
    const by = dominatedSet(M, chosen.axis, weak).get(chosen.index)!.map((d) => lineName(table, chosen.axis, d.by)).join(" or ");
    answerText = `Yes: ${name} is dominated by ${by}.`;
  } else {
    const reasons = whyNot(M, chosen.axis, chosen.index);
    const identical = reasons.some((r) => r.at === -1);
    answerText = identical
      ? `No: ${name} is identical to another ${lineWord(chosen.axis)}, so neither is better. ${reasons.filter((r) => r.at >= 0).map((r) => `Against ${lineName(table, chosen.axis, r.rival)} it is better in ${isRowAxis(chosen.axis) ? table.colNames[r.at] : table.rowNames[r.at]}.`).join(" ")}`.trim()
      : `No: ${reasons.map((r) => `against ${lineName(table, chosen.axis, r.rival)} it is better in ${isRowAxis(chosen.axis) ? table.colNames[r.at] : table.rowNames[r.at]}`).join("; ")}.`;
  }
  return {
    data: { kind: "find", players, table, context, dom: { weak, axis: chosen.axis, explain: { axis: chosen.axis, index: chosen.index } } },
    prompt: `Is ${name} dominated by another ${lineWord(chosen.axis)}? Give a reason.`,
    answerText,
  };
}

// ═══════════════════════════════════════════════════════════════════════════════════════
// Reduce a game (gtReduce)
// ═══════════════════════════════════════════════════════════════════════════════════════
interface ReduceOptions { sizes: string; dominance: string; named: boolean; stability: boolean }

/** one planted chain: a row that is dominated, and a column that only becomes dominated once that row has gone */
function chainPlant(M: GameMatrix, weak: boolean): void {
  const m = M.length, n = M[0].length;
  const [r, s] = distinct(m, 2), [c, d] = distinct(n, 2);
  const rowGaps = gaps(m, false);
  M[s][c] = randInt(-2, 5);
  M[s][d] = M[s][c] - randInt(1, 3);                 // row s is better for B in column d than in column c, so c does not dominate d yet
  M[r][c] = M[s][c] + randInt(weak ? 0 : 1, 3);
  M.forEach((row, i) => { if (i !== s) row[d] = row[c] + (weak && i === r ? randInt(0, 1) : rowGaps[i]); });   // without row s, c dominates d
  for (let t = 0; t < n; t++) if (t !== c && t !== d) M[s][t] = M[r][t] - (weak && t === (c + 1) % n ? 0 : randInt(1, 3));
}

export function genReduce(level: number, o: ReduceOptions): GameQuestion {
  const players = makePlayers(o.named && level >= 2);
  const weak = kindOf(o.dominance, level);
  // a small table with weak dominance tends to collapse to one line, so a weak question tries the bigger tables first
  const sizes = (o.sizes || (level === 1 ? "3x3" : "3x4,4x4")).split(",").filter(Boolean).map(parseSize).sort((p, q) => (weak ? q[0] * q[1] - p[0] * p[1] : rnd(3) - 1));
  const wantStable = Math.random() < 0.5;
  const [lo, hi] = level === 1 ? [1, 2] : [2, 4];
  for (const [m, n] of sizes) for (let tries = 0; tries < (weak ? 6000 : 20000); tries++) {
    const M = randMatrix(m, n, -6, 12);
    if (level === 1) {
      const axis: Axis = pick(["row", "col"] as const);
      const [s, r] = distinct(isRowAxis(axis) ? m : n, 2);
      plant(M, axis, s, r, weak);
    } else {
      chainPlant(M, weak);
    }
    const red = reduceByDominance(M, { weak });
    if (red.steps.length < lo || red.steps.length > hi) continue;
    if (red.rows.length < 2 || red.cols.length < 2) continue;
    if (weak ? !red.steps.some((s) => !s.strict) : red.steps.some((s) => !s.strict)) continue;
    if (!weak && [...dominatedLines(M, "row"), ...dominatedLines(M, "col")].some((d) => !d.strict)) continue;
    if (!reductionsAgree(M, { weak })) continue;
    if (level >= 2) {
      // chained: a later deletion is a line that was not dominated to begin with
      const initial = new Set([...dominatedSet(M, "row", weak).keys()].map((i) => `row${i}`).concat([...dominatedSet(M, "col", weak).keys()].map((i) => `col${i}`)));
      if (!red.steps.slice(1).some((s) => !initial.has(`${s.axis}${s.index}`))) continue;
    }
    // half the questions end stable and half not; where a size rarely allows the wanted ending, the other ending is taken rather than none
    if (o.stability && analysePure(red.M).stable !== (tries < 1500 ? wantStable : !wantStable)) continue;
    const table = tableOf(M, players);
    const reduced: GameTable = {
      M: red.M, rowNames: red.rows.map((i) => table.rowNames[i]), colNames: red.cols.map((j) => table.colNames[j]),
      rowOwner: players.a, colOwner: players.b, heading: "Reduced matrix",
    };
    const a = analysePure(red.M);
    const left = `${reduced.rowNames.join(", ")} for ${aName(players)} and ${reduced.colNames.join(", ")} for ${bName(players)}`;
    const stable = a.stable ? ` The reduced game is stable (maximin = minimax = ${num(a.maximin)}), so the value of the game is ${num(a.maximin)}.` : ` The reduced game is not stable (maximin ${num(a.maximin)}, minimax ${num(a.minimax)}).`;
    const deleted = red.steps.map((s) => lineName(table, s.axis, s.index)).join(", ");
    return {
      data: { kind: "reduce", players, table, context: definition(players, weak), reduced, dom: { weak, stability: o.stability } },
      prompt: o.stability
        ? `Reduce ${aName(players)}'s pay-off matrix by deleting dominated rows and columns. Is the reduced game stable? If so, what is its value?`
        : `Reduce ${aName(players)}'s pay-off matrix by deleting dominated rows and columns until none is left.`,
      answerText: `Delete ${deleted}. What is left is ${left}.${o.stability ? stable : ""}`,
    };
  }
  throw new Error("dominance generator: no game to reduce");
}

// ═══════════════════════════════════════════════════════════════════════════════════════
// The range of x for which a line is dominated (gtRange)
// ═══════════════════════════════════════════════════════════════════════════════════════
interface RangeOptions { dominance: string; axis: string; named: boolean }

const lin = (a: number, b: number): Lin => ({ a, b });
const num0 = (v: number): Lin => lin(0, v);
/** `a·x + b` for a boundary k: the other side of the comparison that makes x = k the boundary */
const meet = (a: number, b: number, k: number): number => a * k + b;

/** shape of an answer: how many intervals, and how many of the ends are finite */
function shape(S: ReturnType<typeof dominanceRange>): string {
  return `${S.length}:${S.reduce((c, iv) => c + (iv.lo ? 1 : 0) + (iv.hi ? 1 : 0), 0)}`;
}

/** a table (rows are A's lines) whose row `s` is dominated for some range of x, shaped by the level */
function rangeRows(level: number, weak: boolean): { R: LinMatrix; s: number; want: string } {
  const n = 3;
  for (let tries = 0; tries < 20000; tries++) {
    const big = level === 3 && Math.random() < 0.5;                  // L3: a union (two dominators) rather than an interval
    const m = big ? 3 : pick([2, 3]);
    const R: LinMatrix = Array.from({ length: m }, () => Array.from({ length: n }, () => num0(randInt(-3, 7))));
    const s = rnd(m);
    const r = (s + 1) % m, q = (s + 2) % m;
    const sNum = R[s].map((l) => l.b);
    const strictly = (t: number, k: number): number => sNum[t] + k;     // a number a dominator holds that beats row s's entry for good
    const k0 = randInt(-3, 5);
    if (level === 1) {
      const t0 = rnd(n), dominatorHasX = Math.random() < 0.5;
      for (let t = 0; t < n; t++) R[r][t] = num0(strictly(t, randInt(1, 3)));
      if (dominatorHasX) R[r][t0] = lin(1, 0), R[s][t0] = num0(k0);
      else R[s][t0] = lin(1, 0), R[r][t0] = num0(k0);
    } else if (level === 2) {
      const t0 = rnd(n), a = pick([1, 2, 3, -1, -2]), b = randInt(-3, 3), dominatorHasX = Math.random() < 0.5;
      for (let t = 0; t < n; t++) R[r][t] = num0(strictly(t, randInt(1, 3)));
      if (dominatorHasX) { R[r][t0] = lin(a, b); R[s][t0] = num0(meet(a, b, k0)); }
      else { R[s][t0] = lin(a, b); R[r][t0] = num0(meet(a, b, k0)); }
    } else if (!big) {
      // an interval: one entry bounds x above and another below
      const [t0, t1] = distinct(n, 2), a0 = pick([1, 2]), a1 = -pick([1, 2]);
      const kHi = k0 + randInt(1, 4), b0 = randInt(-2, 2), b1 = randInt(-2, 2);
      for (let t = 0; t < n; t++) R[r][t] = num0(strictly(t, randInt(1, 3)));
      R[s][t0] = lin(a0, b0); R[r][t0] = num0(meet(a0, b0, kHi));      // r ≥ a0·x + b0 gives x ≤ kHi
      R[s][t1] = lin(a1, b1); R[r][t1] = num0(meet(a1, b1, k0));       // r ≥ a1·x + b1 gives x ≥ k0
    } else {
      // a union: two dominators, one wanting x large and the other x small
      const kLo = k0, kHi = k0 + randInt(1, 4), t0 = rnd(n), t1 = rnd(n);
      for (let t = 0; t < n; t++) { R[r][t] = num0(strictly(t, randInt(1, 3))); R[q][t] = num0(strictly(t, randInt(1, 3))); }
      R[r][t0] = lin(1, sNum[t0] - kHi);                              // x − kHi + s ≥ s when x ≥ kHi
      R[q][t1] = lin(-1, sNum[t1] + kLo);                             // −x + kLo + s ≥ s when x ≤ kLo
    }
    const S = dominanceRange(R, s, { weak, axis: "row" });
    const want = level <= 2 ? "1:1" : big ? "2:2" : "1:2";
    if (shape(S) !== want) continue;
    // a weak answer has closed ends and a strict one open ends (an identical-lines coincidence would open a weak end, so such a table is left out)
    if (!S.every((iv) => [iv.lo, iv.hi].every((b) => !b || b.closed === weak))) continue;
    // (a weak boundary stays closed: every dominator has a constant lead in at least one column, so the two lines are never identical)
    return { R, s, want };
  }
  throw new Error("dominance generator: no table for a range question");
}

/** B's table from rows R: B's columns are R's rows, negated (B wants the pay-off to A small) */
const colsFrom = (R: LinMatrix): LinMatrix => R[0].map((_, t) => R.map((row) => lin(-row[t].a === 0 ? 0 : -row[t].a, -row[t].b === 0 ? 0 : -row[t].b)));

export function genRange(level: number, o: RangeOptions): GameQuestion {
  const players = makePlayers(o.named && level >= 2);
  const weak = kindOf(o.dominance, level);
  const axis: Axis = o.axis === "col" ? "col" : o.axis === "row" ? "row" : pick(["row", "col"] as const);
  const { R, s } = rangeRows(level, weak);
  // for columns, turn the table round: A's column s is B's row s, with the pay-offs negated
  const L: LinMatrix = axis === "row" ? R : colsFrom(R);
  const table: GameTable = { ...tableOf(atX(L, 0), players), cells: L.map((row) => row.map((l) => linText(l))) };
  const S = dominanceRange(L, s, { weak, axis });
  const name = lineName(table, axis, s);
  const context = `${definition(players, weak)} The table has a letter x in it, and x can be any number.`;
  return {
    data: { kind: "range", players, table, context, dom: { weak, lin: L, index: s, rangeAxis: axis } },
    prompt: `Find the range of values of x for which ${name} is dominated by another ${lineWord(axis)}.`,
    answerText: plainRange(rangeText(S)),
  };
}

/** the answer as plain text, for the answer box */
function plainRange(t: string): string {
  return t.replace(/\$/g, "").replace(/\\le(?![a-z])/g, "≤").replace(/\\ge(?![a-z])/g, "≥").replace(/\\frac\{(\d+)\}\{(\d+)\}/g, "$1/$2").replace(/-(?=\d)/g, "−");
}


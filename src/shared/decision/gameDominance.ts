// Dominance in a zero-sum game (specs/game-dominance.md): which rows and columns are never needed, reducing a game by deleting them, and the
// range of a letter for which a line is dominated. Everything is on A's table: A (rows) wants big numbers and B (columns) wants small ones.
// Pure data and functions: no React, no randomness. Parametric entries are exact (integer coefficients, rational ends), never floating point.

import type { GameMatrix } from "./game";

export type Axis = "row" | "col";

/** One dominated line and one line that dominates it; `strict` is true when every comparison is strict. */
export interface Domination { index: number; by: number; strict: boolean }

const line = (M: GameMatrix, axis: Axis, k: number): number[] => (axis === "row" ? M[k] : M.map((r) => r[k]));
const count = (M: GameMatrix, axis: Axis): number => (axis === "row" ? M.length : M[0].length);
/** x is better than y for the player who owns this axis: bigger for A's rows, smaller for B's columns */
const better = (axis: Axis, x: number, y: number): boolean => (axis === "row" ? x > y : x < y);

/** How `u` compares with `v` for the player who owns the axis: every entry better ("strict"), or none worse and not all equal ("weak"). */
function compare(axis: Axis, u: number[], v: number[]): "strict" | "weak" | null {
  let allBetter = true, noneWorse = true, someBetter = false;
  for (let t = 0; t < u.length; t++) {
    if (better(axis, u[t], v[t])) someBetter = true; else allBetter = false;
    if (better(axis, v[t], u[t])) noneWorse = false;
  }
  if (allBetter) return "strict";
  return noneWorse && someBetter ? "weak" : null;
}

/** Every (dominated line, dominating line) pair among the rows or the columns. A weakly dominated line is listed too, with `strict: false`. */
export function dominatedLines(M: GameMatrix, axis: Axis): Domination[] {
  const out: Domination[] = [];
  const n = count(M, axis);
  for (let s = 0; s < n; s++) for (let r = 0; r < n; r++) {
    if (r === s) continue;
    const c = compare(axis, line(M, axis, r), line(M, axis, s));
    if (c) out.push({ index: s, by: r, strict: c === "strict" });
  }
  return out;
}
export const dominatedRows = (M: GameMatrix): Domination[] => dominatedLines(M, "row");
export const dominatedCols = (M: GameMatrix): Domination[] => dominatedLines(M, "col");

/** One deletion, in the original numbering of rows and columns. */
export interface Deletion extends Domination { axis: Axis }

export interface Reduction {
  steps: Deletion[];
  /** the rows and columns left, as original indices */
  rows: number[];
  cols: number[];
  M: GameMatrix;
}

const sub = (M: GameMatrix, rows: number[], cols: number[]): GameMatrix => rows.map((i) => cols.map((j) => M[i][j]));

/** The deletions that can be made from the lines still in play (original indices), rows first. */
function options(M: GameMatrix, rows: number[], cols: number[], weak: boolean): Deletion[] {
  const S = sub(M, rows, cols);
  const out: Deletion[] = [];
  for (const axis of ["row", "col"] as const) {
    for (const d of dominatedLines(S, axis)) {
      if (!weak && !d.strict) continue;
      const map = axis === "row" ? rows : cols;
      out.push({ axis, index: map[d.index], by: map[d.by], strict: d.strict });
    }
  }
  return out;
}

const without = (xs: number[], x: number): number[] => xs.filter((y) => y !== x);

/** Delete dominated lines, first row then first column found, until none is left. With `weak: false` only strict dominance is used. */
export function reduceByDominance(M: GameMatrix, o: { weak: boolean }): Reduction {
  let rows = M.map((_, i) => i), cols = M[0].map((_, j) => j);
  const steps: Deletion[] = [];
  for (;;) {
    const next = options(M, rows, cols, o.weak)[0];
    if (!next) break;
    steps.push(next);
    if (next.axis === "row") rows = without(rows, next.index); else cols = without(cols, next.index);
  }
  return { steps, rows, cols, M: sub(M, rows, cols) };
}

/** Does every order of deletions reach the same lines? (Always true for strict dominance; weak dominance can depend on the order.) */
export function reductionsAgree(M: GameMatrix, o: { weak: boolean }): boolean {
  const finals = new Set<string>();
  const seen = new Set<string>();
  const walk = (rows: number[], cols: number[]): void => {
    const key = `${rows}|${cols}`;
    if (seen.has(key)) return;
    seen.add(key);
    const opts = options(M, rows, cols, o.weak);
    if (opts.length === 0) { finals.add(key); return; }
    for (const d of opts) walk(d.axis === "row" ? without(rows, d.index) : rows, d.axis === "col" ? without(cols, d.index) : cols);
  };
  walk(M.map((_, i) => i), M[0].map((_, j) => j));
  return finals.size === 1;
}

// ═══════════════════════════════════════════════════════════════════════════════════════
// A letter in the table: entries a·x + b
// ═══════════════════════════════════════════════════════════════════════════════════════

export interface Lin { a: number; b: number }
export type LinMatrix = Lin[][];

export interface Rat { n: number; d: number }
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const rat = (n: number, d: number): Rat => { const g = gcd(n, d) || 1; const s = d < 0 ? -1 : 1; return { n: (s * n) / g, d: (s * d) / g }; };
const cmp = (p: Rat, q: Rat): number => p.n * q.d - q.n * p.d;

export interface Bound { v: Rat; closed: boolean }
/** an interval of x; a null end is unbounded */
export interface Interval { lo: Bound | null; hi: Bound | null }
/** sorted, disjoint intervals */
export type RangeSet = Interval[];

const ALL: RangeSet = [{ lo: null, hi: null }];

/** the x with c·x + e > 0 (or ≥ 0) */
function constraint(c: number, e: number, strict: boolean): RangeSet {
  if (c === 0) return e > 0 || (e === 0 && !strict) ? ALL : [];
  const v = rat(-e, c);
  return c > 0 ? [{ lo: { v, closed: !strict }, hi: null }] : [{ lo: null, hi: { v, closed: !strict } }];
}

function intersectOne(p: Interval, q: Interval): Interval | null {
  let lo = p.lo, hi = p.hi;
  if (q.lo && (!lo || cmp(q.lo.v, lo.v) > 0 || (cmp(q.lo.v, lo.v) === 0 && !q.lo.closed))) lo = q.lo;
  if (q.hi && (!hi || cmp(q.hi.v, hi.v) < 0 || (cmp(q.hi.v, hi.v) === 0 && !q.hi.closed))) hi = q.hi;
  if (lo && hi) {
    const c = cmp(lo.v, hi.v);
    if (c > 0 || (c === 0 && !(lo.closed && hi.closed))) return null;
  }
  return { lo, hi };
}
const intersect = (A: RangeSet, B: RangeSet): RangeSet => A.flatMap((p) => B.flatMap((q) => { const r = intersectOne(p, q); return r ? [r] : []; }));

/** merge overlapping and touching intervals */
function normalise(S: RangeSet): RangeSet {
  const sorted = [...S].sort((p, q) => (!p.lo ? (!q.lo ? 0 : -1) : !q.lo ? 1 : cmp(p.lo.v, q.lo.v) || (p.lo.closed === q.lo.closed ? 0 : p.lo.closed ? -1 : 1)));
  const out: RangeSet = [];
  for (const cur of sorted) {
    const last = out[out.length - 1];
    if (last && (!last.hi || !cur.lo || cmp(cur.lo.v, last.hi.v) < 0 || (cmp(cur.lo.v, last.hi.v) === 0 && (cur.lo.closed || last.hi.closed)))) {
      if (!last.hi) continue;
      if (!cur.hi || cmp(cur.hi.v, last.hi.v) > 0 || (cmp(cur.hi.v, last.hi.v) === 0 && cur.hi.closed)) last.hi = cur.hi;
    } else out.push({ lo: cur.lo, hi: cur.hi });
  }
  return out;
}

function removePoint(S: RangeSet, x: Rat): RangeSet {
  const out: RangeSet = [];
  for (const iv of S) {
    const inside = intersectOne(iv, { lo: { v: x, closed: true }, hi: { v: x, closed: true } });
    if (!inside) { out.push(iv); continue; }
    const left = intersectOne(iv, { lo: null, hi: { v: x, closed: false } });
    const right = intersectOne(iv, { lo: { v: x, closed: false }, hi: null });
    if (left) out.push(left);
    if (right) out.push(right);
  }
  return out;
}

/** the point where every difference is zero, if there is exactly one; "always" if they are zero for every x; null if never */
function allZero(diffs: Lin[]): Rat | "always" | null {
  let at: Rat | null = null;
  for (const { a, b } of diffs) {
    if (a === 0) { if (b !== 0) return null; continue; }
    const x = rat(-b, a);
    if (at && cmp(at, x) !== 0) return null;
    at = x;
  }
  return at ?? "always";
}

/** The set of x for which line `index` is dominated by some other line. Strict: every comparison strict. Weak: none worse and not identical. */
export function dominanceRange(M: LinMatrix, index: number, o: { weak: boolean; axis: Axis }): RangeSet {
  const lines: Lin[][] = o.axis === "row" ? M : M[0].map((_, j) => M.map((r) => r[j]));
  const sign = o.axis === "row" ? 1 : -1;
  const parts: RangeSet[] = [];
  lines.forEach((other, k) => {
    if (k === index) return;
    const diffs = other.map((l, t) => ({ a: sign * (l.a - lines[index][t].a), b: sign * (l.b - lines[index][t].b) }));
    let S = ALL;
    for (const { a, b } of diffs) S = intersect(S, constraint(a, b, !o.weak));
    if (o.weak) {
      const z = allZero(diffs);
      if (z === "always") S = [];
      else if (z) S = removePoint(S, z);
    }
    parts.push(S);
  });
  return normalise(parts.flat());
}

/** does x = p/q (q > 0) lie in the set? */
export const inRange = (S: RangeSet, x: Rat): boolean =>
  S.some((iv) => (!iv.lo || cmp(iv.lo.v, x) < 0 || (cmp(iv.lo.v, x) === 0 && iv.lo.closed)) && (!iv.hi || cmp(x, iv.hi.v) < 0 || (cmp(x, iv.hi.v) === 0 && iv.hi.closed)));

const texRat = (r: Rat): string => (r.d === 1 ? (r.n < 0 ? `-${-r.n}` : String(r.n)) : r.n < 0 ? `-\\frac{${-r.n}}{${r.d}}` : `\\frac{${r.n}}{${r.d}}`);

/** A range in words with the maths between $…$: "$x \\ge 2$", "$-1 < x \\le 3$", "$x < 1$ or $x \\ge 4$", "all values of $x$", "no values of $x$". */
export function rangeText(S: RangeSet, letter = "x"): string {
  if (S.length === 0) return `no values of $${letter}$`;
  return S.map((iv) => {
    if (!iv.lo && !iv.hi) return `all values of $${letter}$`;
    if (iv.lo && iv.hi && cmp(iv.lo.v, iv.hi.v) === 0) return `$${letter} = ${texRat(iv.lo.v)}$`;
    if (!iv.lo) return `$${letter} ${iv.hi!.closed ? "\\le" : "<"} ${texRat(iv.hi!.v)}$`;
    if (!iv.hi) return `$${letter} ${iv.lo.closed ? "\\ge" : ">"} ${texRat(iv.lo.v)}$`;
    return `$${texRat(iv.lo.v)} ${iv.lo.closed ? "\\le" : "<"} ${letter} ${iv.hi.closed ? "\\le" : "<"} ${texRat(iv.hi.v)}$`;
  }).join(" or ");
}

/** a·x + b written as an expression ("2x - 1", "x + 3", "-x", "5") */
export function linText(l: Lin, letter = "x"): string {
  const sgn = (n: number): string => (n < 0 ? "−" : "+");
  const abs = Math.abs;
  const term = l.a === 0 ? "" : abs(l.a) === 1 ? letter : `${abs(l.a)}${letter}`;
  if (!term) return l.b < 0 ? `−${abs(l.b)}` : String(l.b);
  const lead = l.a < 0 ? `−${term}` : term;
  return l.b === 0 ? lead : `${lead} ${sgn(l.b)} ${abs(l.b)}`;
}

/** the numeric table when x is replaced by a number */
export const atX = (M: LinMatrix, x: number): GameMatrix => M.map((r) => r.map((l) => l.a * x + l.b));

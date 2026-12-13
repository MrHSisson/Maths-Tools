// Game Theory increment 3 (specs/game-mixed.md): mixed strategies for a game where one player has two strategies. All arithmetic is exact (fractions).
//
// The player with two strategies plays the first with probability t and the second with 1 − t. Against each strategy of the other player the
// expected pay-off is a straight line in t. The player who mixes maximises the lowest of those lines (A) or, for B, minimises the highest.
// Everything is worked in "the mixer's frame" P: a 2×n table of the mixer's own pay-offs, maximised. For B that table is A's, negated and turned
// over, and the value is turned back into A's terms at the end.

import { negateTranspose, type GameMatrix } from "./game";
import { rat, type Rat } from "./gameDominance";

export const ratAdd = (p: Rat, q: Rat): Rat => rat(p.n * q.d + q.n * p.d, p.d * q.d);
export const ratSub = (p: Rat, q: Rat): Rat => rat(p.n * q.d - q.n * p.d, p.d * q.d);
export const ratMul = (p: Rat, q: Rat): Rat => rat(p.n * q.n, p.d * q.d);
export const ratDiv = (p: Rat, q: Rat): Rat => rat(p.n * q.d, p.d * q.n);
const ratCmp = (p: Rat, q: Rat): number => p.n * q.d - q.n * p.d;
const ratEq = (p: Rat, q: Rat): boolean => ratCmp(p, q) === 0;
const int = (n: number): Rat => rat(n, 1);
export const ratNum = (r: Rat): number => r.n / r.d;
/** "3/5", "−2", "7" */
export const ratPlain = (r: Rat): string => `${r.n < 0 ? "−" : ""}${Math.abs(r.n)}${r.d === 1 ? "" : `/${r.d}`}`;
/** maths for $…$ */
export const ratTex = (r: Rat): string => `${r.n < 0 ? "-" : ""}${r.d === 1 ? Math.abs(r.n) : `\\frac{${Math.abs(r.n)}}{${r.d}}`}`;

/** the expected pay-off against one strategy of the other player, as a function of t: a·t + b */
export interface Line { a: Rat; b: Rat }
const at = (l: Line, t: Rat): Rat => ratAdd(ratMul(l.a, t), l.b);

/** The lines of a 2×n table in the mixer's frame: against column j the mixer gets t·P[0][j] + (1 − t)·P[1][j]. */
export function linesOf(P: GameMatrix): Line[] {
  return P[0].map((_, j) => ({ a: int(P[0][j] - P[1][j]), b: int(P[1][j]) }));
}

export interface Segment { from: Rat; to: Rat; line: number }

interface TwoSolution {
  /** the probability of the mixer's first strategy at the best point */
  t: Rat;
  /** the mixer's guaranteed pay-off at t (in the mixer's frame) */
  value: Rat;
  lines: Line[];
  /** the lines that meet at the best point */
  active: number[];
  /** 0 or 1 when the best point is an end of the graph (the mixer plays a pure strategy), else null */
  atEnd: 0 | 1 | null;
  /** whether the best point is the only one (a flat top would give a choice of answers) */
  unique: boolean;
  /** the lowest line at each stretch of t, from 0 to 1 */
  boundary: Segment[];
}

/** t where lines j and k cross, if that is strictly between 0 and 1 */
function crossing(l: Line, m: Line): Rat | null {
  if (ratEq(l.a, m.a)) return null;
  const t = ratDiv(ratSub(m.b, l.b), ratSub(l.a, m.a));
  return ratCmp(t, int(0)) > 0 && ratCmp(t, int(1)) < 0 ? t : null;
}

/** the t that give the best pay-off: the two ends and every crossing, sorted and without repeats */
function breakpoints(lines: Line[]): Rat[] {
  const pts: Rat[] = [int(0), int(1)];
  for (let j = 0; j < lines.length; j++) for (let k = j + 1; k < lines.length; k++) {
    const t = crossing(lines[j], lines[k]);
    if (t) pts.push(t);
  }
  pts.sort(ratCmp);
  return pts.filter((t, i) => i === 0 || !ratEq(t, pts[i - 1]));
}

const lowest = (lines: Line[], t: Rat): { value: Rat; which: number } => {
  let best = at(lines[0], t), which = 0;
  lines.forEach((l, j) => { const v = at(l, t); if (ratCmp(v, best) < 0) { best = v; which = j; } });
  return { value: best, which };
};

/** Solve a 2×n table in the mixer's frame (the mixer maximises the least of the lines). */
export function solveTwo(P: GameMatrix): TwoSolution {
  const lines = linesOf(P);
  const pts = breakpoints(lines);
  const f = pts.map((t) => lowest(lines, t).value);
  let top = f[0];
  for (const v of f) if (ratCmp(v, top) > 0) top = v;
  const best = pts.filter((_, i) => ratEq(f[i], top));
  const t = best[0];
  const active = lines.map((l, j) => (ratEq(at(l, t), top) ? j : -1)).filter((j) => j >= 0);
  const boundary: Segment[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const mid = ratDiv(ratAdd(pts[i], pts[i + 1]), int(2));
    const { which } = lowest(lines, mid);
    const last = boundary[boundary.length - 1];
    if (last && last.line === which) last.to = pts[i + 1];
    else boundary.push({ from: pts[i], to: pts[i + 1], line: which });
  }
  return { t, value: top, lines, active, atEnd: ratEq(t, int(0)) ? 0 : ratEq(t, int(1)) ? 1 : null, unique: best.length === 1, boundary };
}

/** One of the two players with two strategies, and the table in their own frame. */
export interface Frame {
  /** A's table as drawn */
  M: GameMatrix;
  /** who mixes: A (two rows) or B (two columns) */
  mixerIsA: boolean;
  /** the mixer's frame: 2×n, maximised */
  P: GameMatrix;
  sol: TwoSolution;
}

export function frameOf(M: GameMatrix, mixer: "A" | "B"): Frame {
  const P = mixer === "A" ? M : negateTranspose(M);
  if (P.length !== 2) throw new Error(`a mixed strategy over two strategies needs a table with two ${mixer === "A" ? "rows" : "columns"}`);
  return { M, mixerIsA: mixer === "A", P, sol: solveTwo(P) };
}

/** the value of the game in A's terms */
export const valueA = (f: Frame): Rat => (f.mixerIsA ? f.sol.value : ratSub(int(0), f.sol.value));

/** A's expected pay-off against each strategy of the other player, as a line in t (A's terms, for drawing and writing): a·t + b */
export function linesA(f: Frame): Line[] {
  return f.mixerIsA ? f.sol.lines : f.sol.lines.map((l) => ({ a: ratSub(int(0), l.a), b: ratSub(int(0), l.b) }));
}

/** The other player's optimal mix: they play strategy `cols[0]` with probability q and `cols[1]` with 1 − q so that the mixer's two strategies
 *  give the same pay-off, the value of the game. Needs an optimum with exactly two lines meeting (one rising, one falling). */
export function otherMix(f: Frame): { cols: [number, number]; q: Rat } | null {
  const { active, value } = f.sol;
  if (active.length !== 2 || f.sol.atEnd !== null) return null;
  const [j, k] = active;
  const P = f.P;
  for (const r of [0, 1]) {
    const d = P[r][j] - P[r][k];
    if (d !== 0) return { cols: [j, k], q: ratDiv(ratSub(value, int(P[r][k])), int(d)) };
  }
  return null;
}

/** the mixer's expected pay-off against each strategy of the other player, when they play their first strategy with probability t (frame terms) */
export const expectedAt = (P: GameMatrix, t: Rat): Rat[] => linesOf(P).map((l) => at(l, t));

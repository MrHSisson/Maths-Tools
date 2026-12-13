// Independent reference for the Game Theory tools (specs/game-theory.md §3.1): checks every cell of a pay-off matrix by brute
// force for being the least in its row and the greatest in its column. It shares no code with `analysePure` in game.ts, so CI can
// compare the two (the analogue of `referenceCpa` for Critical Path).

export interface GameReference { saddleCells: [number, number][]; stable: boolean; value?: number; }

export function referenceGame(M: number[][]): GameReference {
  const saddleCells: [number, number][] = [];
  for (let i = 0; i < M.length; i++) {
    for (let j = 0; j < M[i].length; j++) {
      const v = M[i][j];
      let leastInRow = true, greatestInCol = true;
      for (let k = 0; k < M[i].length; k++) if (M[i][k] < v) leastInRow = false;
      for (let k = 0; k < M.length; k++) if (M[k][j] > v) greatestInCol = false;
      if (leastInRow && greatestInCol) saddleCells.push([i, j]);
    }
  }
  // All saddle cells of a matrix hold the same number, so the first is the value.
  return saddleCells.length ? { saddleCells, stable: true, value: M[saddleCells[0][0]][saddleCells[0][1]] } : { saddleCells, stable: false };
}

// ── Dominance (specs/game-dominance.md §2): counted position by position, sharing no code with gameDominance.ts ─────────────────────────

/** For every ordered pair of lines, how many positions the first is better in, equal in and worse in (A's rows want bigger, B's columns want smaller). */
function tally(M: number[][], axis: "row" | "col", k: number, s: number): { better: number; equal: number; worse: number } {
  const len = axis === "row" ? M[0].length : M.length;
  let better = 0, equal = 0, worse = 0;
  for (let t = 0; t < len; t++) {
    const x = axis === "row" ? M[k][t] : M[t][k], y = axis === "row" ? M[s][t] : M[t][s];
    const diff = axis === "row" ? x - y : y - x;
    if (diff > 0) better++; else if (diff === 0) equal++; else worse++;
  }
  return { better, equal, worse };
}

/** Every (dominated line, dominating line, strict) triple as "s<k:strict|weak". */
export function referenceDominations(M: number[][], axis: "row" | "col"): string[] {
  const out: string[] = [];
  const n = axis === "row" ? M.length : M[0].length;
  for (let s = 0; s < n; s++) for (let k = 0; k < n; k++) {
    if (k === s) continue;
    const t = tally(M, axis, k, s);
    if (t.worse === 0 && t.better > 0) out.push(`${s}<${k}:${t.equal === 0 ? "strict" : "weak"}`);
  }
  return out.sort();
}

/** Is line `s` dominated at x = p/q (q > 0) when the entries are a·x + b? Everything is scaled by q so that it stays in whole numbers. */
export function referenceDominatedAt(M: { a: number; b: number }[][], axis: "row" | "col", s: number, weak: boolean, p: number, q: number): boolean {
  const scaled = M.map((r) => r.map((l) => l.a * p + l.b * q));
  const n = axis === "row" ? scaled.length : scaled[0].length;
  for (let k = 0; k < n; k++) {
    if (k === s) continue;
    const t = tally(scaled, axis, k, s);
    if (weak ? t.worse === 0 && t.better > 0 : t.better > 0 && t.equal === 0 && t.worse === 0) return true;
  }
  return false;
}

/**
 * A 2×n table in the mixer's frame solved the long way, sharing no code with gameMixed.ts: try every probability i/d with a denominator up to 40
 * (the best point of a table with entries up to 9 in size has one at most 36), work out the least pay-off the mixer is sure of with whole numbers,
 * and keep the best. Returns the best probability and pay-off as { n, d } pairs, and every probability on the grid that gives it.
 */
export function referenceMixed(P: number[][]): { t: { n: number; d: number }; v: { n: number; d: number }; ties: number } {
  let best: { n: number; d: number } | null = null;
  let bestT = { n: 0, d: 1 };
  let ties = 0;
  const seen = new Set<string>();
  for (let d = 1; d <= 40; d++) {
    for (let i = 0; i <= d; i++) {
      const key = (i / d).toFixed(9);
      if (seen.has(key)) continue;
      seen.add(key);
      // the least over the columns of (i·P0 + (d − i)·P1) / d, as one fraction
      let lo = Infinity;
      for (let j = 0; j < P[0].length; j++) lo = Math.min(lo, i * P[0][j] + (d - i) * P[1][j]);
      const cand = { n: lo, d };
      if (best === null || cand.n * best.d > best.n * cand.d) { best = cand; bestT = { n: i, d }; ties = 1; }
      else if (cand.n * best.d === best.n * cand.d) ties++;
    }
  }
  const g = (a: number, b: number): number => (b === 0 ? Math.abs(a) : g(b, a % b));
  const norm = (x: { n: number; d: number }) => { const k = g(x.n, x.d) || 1; return { n: x.n / k, d: x.d / k }; };
  return { t: norm(bestT), v: norm(best!), ties };
}

/**
 * A certificate that v is the value of the game whose table is P (the player on rows maximises), given a mix p for the rows and a mix q for the columns:
 * p and q are probabilities that add to 1, p earns at least v against every column and q lets the rows earn at most v. When all three hold, neither player
 * can do better and v is the value (the minimax theorem), whatever method found p, q and v. Exact fractions of whole numbers, sharing no code with the solvers.
 */
export function certifyGame(P: number[][], p: { n: number; d: number }[], q: { n: number; d: number }[], v: { n: number; d: number }): boolean {
  const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
  type F = [number, number];
  const norm = (x: F): F => { const g = gcd(x[0], x[1]) || 1; return x[1] < 0 ? [-x[0] / g, -x[1] / g] : [x[0] / g, x[1] / g]; };
  const add = (a: F, b: F): F => norm([a[0] * b[1] + b[0] * a[1], a[1] * b[1]]);
  const mul = (a: F, b: F): F => norm([a[0] * b[0], a[1] * b[1]]);
  const cmp = (a: F, b: F): number => a[0] * b[1] - b[0] * a[1];
  const F0: F = [0, 1];
  const fp = p.map((x): F => norm([x.n, x.d])), fq = q.map((x): F => norm([x.n, x.d])), fv: F = norm([v.n, v.d]);
  if (fp.some((x) => cmp(x, F0) < 0) || fq.some((x) => cmp(x, F0) < 0)) return false;
  if (cmp(fp.reduce(add, F0), [1, 1]) !== 0 || cmp(fq.reduce(add, F0), [1, 1]) !== 0) return false;
  for (let j = 0; j < P[0].length; j++) if (cmp(fp.reduce((s, x, i) => add(s, mul(x, [P[i][j], 1])), F0), fv) < 0) return false;
  for (let i = 0; i < P.length; i++) if (cmp(fq.reduce((s, x, j) => add(s, mul(x, [P[i][j], 1])), F0), fv) > 0) return false;
  return true;
}

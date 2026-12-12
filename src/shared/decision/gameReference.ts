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

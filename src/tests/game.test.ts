// ─────────────────────────────────────────────────────────────────────────────
// Game Theory (specs/game-theory.md §3.1, §4.5, §5.5): the pure-strategy analysis agrees with an independent brute-force check of every
// cell on thousands of random matrices, reproduces the acceptance sets of the brief, and the matrix helpers behave.
// ─────────────────────────────────────────────────────────────────────────────

import { describe, expect, it } from "vitest";
import { analysePure, negateTranspose, fromSharedTotal, otherShare, hasBothSigns, aLabels, bLabels, referenceGame } from "../shared/decision";

// A small deterministic generator so a failure is reproducible.
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

describe("analysePure — agrees with the brute-force reference", () => {
  it("on 20 000 random matrices of every size from 2×2 to 4×5", () => {
    const r = rng(2026);
    let stable = 0;
    for (let n = 0; n < 20000; n++) {
      const m = 2 + Math.floor(r() * 3), k = 2 + Math.floor(r() * 4);
      const M = Array.from({ length: m }, () => Array.from({ length: k }, () => Math.floor(r() * 22) - 9));
      const a = analysePure(M), ref = referenceGame(M);
      expect(a.stable, JSON.stringify(M)).toBe(ref.stable);
      expect(a.saddleCells, JSON.stringify(M)).toEqual(ref.saddleCells);
      expect(a.value, JSON.stringify(M)).toBe(ref.value);
      // Theory: a saddle cell exists exactly when maximin = minimax, and maximin never exceeds minimax.
      expect(a.maximin <= a.minimax).toBe(true);
      if (a.stable) stable++;
    }
    expect(stable).toBeGreaterThan(500);       // both kinds of game occur in the sweep
    expect(stable).toBeLessThan(19500);
  });
});

describe("analysePure — the acceptance sets", () => {
  const cases: { M: number[][]; aSafe: number[]; bSafe: number[]; maximin: number; minimax: number; stable: boolean; saddle?: [number, number][] }[] = [
    { M: [[-3, 5], [3, -1]], aSafe: [1], bSafe: [0], maximin: -1, minimax: 3, stable: false },
    { M: [[4, 2], [-3, 1]], aSafe: [0], bSafe: [1], maximin: 2, minimax: 2, stable: true, saddle: [[0, 1]] },
    { M: [[2, 5, 3], [-1, 4, 0]], aSafe: [0], bSafe: [0], maximin: 2, minimax: 2, stable: true, saddle: [[0, 0]] },
    { M: [[1, -1, 0], [0, 2, 1], [1, 1, -1]], aSafe: [1], bSafe: [0, 2], maximin: 0, minimax: 1, stable: false },
    { M: [[-2, 5, 3], [2, 3, 2], [-1, 0, 1]], aSafe: [1], bSafe: [0], maximin: 2, minimax: 2, stable: true, saddle: [[1, 0]] },
    { M: [[-4, -1, 1], [0, -3, -1], [-1, 2, 0]], aSafe: [2], bSafe: [0], maximin: -1, minimax: 0, stable: false },
    { M: [[3, 2, -1, 3], [-1, 0, 3, 1], [4, 3, 2, 5], [2, -1, -2, 1]], aSafe: [2], bSafe: [1, 2], maximin: 2, minimax: 3, stable: false },
    { M: [[-4, 9, -1], [3, 4, 4], [3, 5, 5]], aSafe: [1, 2], bSafe: [0], maximin: 3, minimax: 3, stable: true, saddle: [[1, 0], [2, 0]] },
    { M: [[-3, -3, 4], [2, 2, 5], [-1, 0, 1]], aSafe: [1], bSafe: [0, 1], maximin: 2, minimax: 2, stable: true, saddle: [[1, 0], [1, 1]] },
  ];
  for (const c of cases) {
    it(JSON.stringify(c.M), () => {
      const a = analysePure(c.M);
      expect(a.aPlaySafe).toEqual(c.aSafe);
      expect(a.bPlaySafe).toEqual(c.bSafe);
      expect(a.maximin).toBe(c.maximin);
      expect(a.minimax).toBe(c.minimax);
      expect(a.stable).toBe(c.stable);
      if (c.saddle) expect(a.saddleCells).toEqual(c.saddle);
      if (c.stable) expect(a.value).toBe(c.maximin); else expect(a.value).toBeUndefined();
    });
  }

  it("unstable and stable 2×2 games are told apart by maximin against minimax", () => {
    // Unstable (maximin 0 < minimax 1), yet no row minimum or column maximum matches across the two players' numbers.
    const M = [[3, 0], [-2, 1]];
    const a = analysePure(M);
    expect(a.rowMins).toEqual([0, -2]);
    expect(a.colMaxs).toEqual([3, 1]);
    expect(a.stable).toBe(false);
    const N = [[2, 7], [1, 2]];
    const b = analysePure(N);
    expect(b.rowMins).toEqual([2, 1]);
    expect(b.colMaxs).toEqual([2, 7]);
    expect(b.stable).toBe(true);
  });
});

describe("matrix helpers", () => {
  it("negateTranspose gives B's matrix and is an involution", () => {
    expect(negateTranspose([[2, -1], [-3, 4]])).toEqual([[-2, 3], [1, -4]]);
    expect(negateTranspose([[1, -1, 0], [0, 2, 1], [1, 1, -1]])).toEqual([[-1, 0, -1], [1, -2, -1], [0, -1, 1]]);
    expect(negateTranspose([[-4, 9, -1], [3, 4, 4], [3, 5, 5]])).toEqual([[4, -3, -3], [-9, -4, -5], [1, -4, -5]]);
    const M = [[3, -2, 0, 5], [1, 1, -4, 2]];
    expect(negateTranspose(negateTranspose(M))).toEqual(M);
    expect(negateTranspose(M).length).toBe(4);
  });

  it("a game and its other player's game have the same value, with the roles swapped", () => {
    const r = rng(7);
    for (let n = 0; n < 2000; n++) {
      const M = Array.from({ length: 3 }, () => Array.from({ length: 4 }, () => Math.floor(r() * 15) - 5));
      const A = analysePure(M), B = analysePure(negateTranspose(M));
      const neg = (x: number) => (x === 0 ? 0 : -x);
      expect(B.maximin).toBe(neg(A.minimax));
      expect(B.minimax).toBe(neg(A.maximin));
      expect(B.stable).toBe(A.stable);
      if (A.stable) expect(B.value).toBe(neg(A.value as number));
    }
  });

  it("fromSharedTotal converts a share table to a zero-sum gain", () => {
    expect(fromSharedTotal([[60, 30], [40, 50]], 100)).toEqual([[10, -20], [-10, 0]]);
    expect(fromSharedTotal([[7, 3], [4, 6]], 10)).toEqual([[2, -2], [-1, 1]]);
    expect(otherShare([[60, 30], [40, 50]], 100)).toEqual([[40, 70], [60, 50]]);
  });

  it("labels and the sign check", () => {
    expect(aLabels(3)).toEqual(["A₁", "A₂", "A₃"]);
    expect(bLabels(2)).toEqual(["B₁", "B₂"]);
    expect(aLabels(10)[9]).toBe("A₁₀");
    expect(hasBothSigns([[1, 2], [3, 4]])).toBe(false);
    expect(hasBothSigns([[1, 0], [-1, 4]])).toBe(true);
  });
});

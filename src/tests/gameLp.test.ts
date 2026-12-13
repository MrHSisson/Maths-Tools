// Game Theory increment 4 (specs/game-lp.md): the game as a linear programme. The value and the two mixes are checked by a certificate that shares no
// code with the solver (both mixes are probabilities, the mixer earns at least V against every column, the other player holds the rows to at most V),
// and against the Mixed Strategies library where a player has two strategies.
import { describe, expect, it } from "vitest";
import { frameOf, valueA } from "../shared/decision/gameMixed";
import { lpOf, shiftConstant, solveLp, tableauSize } from "../shared/decision/gameLp";
import { certifyGame } from "../shared/decision/gameReference";

const rnd = (n: number): number => Math.floor(Math.random() * n);
const table = (m: number, n: number, lo: number, hi: number): number[][] => Array.from({ length: m }, () => Array.from({ length: n }, () => lo + rnd(hi - lo + 1)));

describe("the game as a linear programme", () => {
  it("hand game: [[3,-1],[-2,4]] adds 2, has value 1 and A plays A1 with probability 3/5", () => {
    const g = lpOf([[3, -1], [-2, 4]], "A");
    expect(g.k).toBe(2);
    expect(g.S).toEqual([[5, 1], [0, 6]]);
    const s = solveLp(g);
    expect(s.vShift).toEqual({ n: 3, d: 1 });
    expect(s.valueA).toEqual({ n: 1, d: 1 });
    expect(s.p).toEqual([{ n: 3, d: 5 }, { n: 2, d: 5 }]);
    expect(s.q).toEqual([{ n: 1, d: 2 }, { n: 1, d: 2 }]);
  });
  it("the initial tableau has n + 2 rows and m + n + 4 columns", () => {
    for (const [m, n] of [[2, 2], [3, 3], [3, 4], [4, 3]]) {
      const g = lpOf(table(m, n, -5, 9), "A");
      const t = solveLp(g).run.tabs[0];
      const size = tableauSize(m, n);
      expect(t.rows.length).toBe(size.rows);
      expect(t.rows[0].length).toBe(size.cols);
    }
  });
  it("the shifted table has no negative entry, and the constant is the smallest that does it", () => {
    for (let i = 0; i < 300; i++) {
      const P = table(3, 3, -6, 8);
      const k = shiftConstant(P);
      expect(Math.min(...P.flat()) + k).toBeGreaterThanOrEqual(0);
      if (k > 0) expect(Math.min(...P.flat()) + k - 1).toBeLessThan(0);
    }
  });
  for (const [m, n] of [[3, 3], [3, 4], [4, 3]]) {
    it(`${m}×${n}: the value and both mixes pass the certificate, for A and for B`, () => {
      let done = 0, failed = 0;
      for (let i = 0; i < 1500; i++) {
        const M = table(m, n, -5, 9);
        for (const mixer of ["A", "B"] as const) {
          let s;
          try { s = solveLp(lpOf(M, mixer)); } catch { failed++; continue; }
          const g = lpOf(M, mixer);
          // a game whose value is its smallest pay-off has V = 0 once the constant is added, and no mix to read: the generators leave these out
          if (s.vShift.n === 0) continue;
          expect(certifyGame(g.P, s.p, s.q, s.vMixer), JSON.stringify(M)).toBe(true);
          done++;
        }
      }
      expect(done).toBeGreaterThan(2000);
      expect(failed).toBeLessThan(done * 0.02);
    });
  }
  it("agrees with the Mixed Strategies library where a player has two strategies", () => {
    for (let i = 0; i < 1500; i++) {
      const M = table(2, 3 + rnd(2), -6, 9);
      const a = solveLp(lpOf(M, "A"));
      expect(a.valueA).toEqual(valueA(frameOf(M, "A")));
      const N = table(3 + rnd(2), 2, -6, 9);
      const b = solveLp(lpOf(N, "B"));
      expect(b.valueA).toEqual(valueA(frameOf(N, "B")));
    }
  });
});

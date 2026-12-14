// Game Theory increment 3 (specs/game-mixed.md): the mixed-strategy library against an independent reference, and hand-checked games.
import { describe, expect, it } from "vitest";
import { negateTranspose } from "../shared/decision/game";
import { expectedAt, frameOf, otherMix, ratNum, ratPlain, ratTex, solveTwo, valueA } from "../shared/decision/gameMixed";
import { referenceMixed } from "../shared/decision/gameReference";

const rand = (lo: number, hi: number): number => lo + Math.floor(Math.random() * (hi - lo + 1));
const table = (m: number, n: number): number[][] => Array.from({ length: m }, () => Array.from({ length: n }, () => rand(-9, 9)));
const same = (p: { n: number; d: number }, q: { n: number; d: number }): boolean => p.n === q.n && p.d === q.d;

describe("solveTwo against the grid reference", () => {
  it("20,000 random 2×n tables: the same best pay-off, and the same best probability whenever it is the only one", () => {
    for (let k = 0; k < 20000; k++) {
      const P = table(2, rand(2, 5));
      const sol = solveTwo(P), ref = referenceMixed(P);
      expect(same(sol.value, ref.v), JSON.stringify(P)).toBe(true);
      expect(sol.unique, JSON.stringify(P)).toBe(ref.ties === 1);
      if (ref.ties === 1) expect(same(sol.t, ref.t), JSON.stringify(P)).toBe(true);
    }
  });

  it("the boundary is the lowest line everywhere and joins up from 0 to 1", () => {
    for (let k = 0; k < 3000; k++) {
      const P = table(2, rand(2, 5));
      const sol = solveTwo(P);
      expect(sol.boundary[0].from).toEqual({ n: 0, d: 1 });
      expect(sol.boundary[sol.boundary.length - 1].to).toEqual({ n: 1, d: 1 });
      for (let i = 1; i < sol.boundary.length; i++) expect(sol.boundary[i].from).toEqual(sol.boundary[i - 1].to);
      for (const seg of sol.boundary) {
        const mid = (ratNum(seg.from) + ratNum(seg.to)) / 2;
        const here = sol.lines.map((l) => ratNum(l.a) * mid + ratNum(l.b));
        expect(here[seg.line]).toBeCloseTo(Math.min(...here), 9);
      }
    }
  });
});

describe("the other player's mix", () => {
  it("makes every one of the mixer's strategies give exactly the value, whenever two lines meet in the middle", () => {
    let checked = 0;
    for (let k = 0; k < 8000; k++) {
      const P = table(2, rand(2, 4));
      const f = frameOf(P, "A");
      const o = otherMix(f);
      if (!o || !f.sol.unique) continue;
      checked++;
      const [j, kk] = o.cols;
      for (const r of [0, 1]) {
        // q·P[r][j] + (1 − q)·P[r][kk] = value, with whole numbers: (n·P[r][j] + (d − n)·P[r][kk]) · value.d = value.n · d
        const lhsN = o.q.n * P[r][j] + (o.q.d - o.q.n) * P[r][kk];
        expect(lhsN * f.sol.value.d, JSON.stringify(P)).toBe(f.sol.value.n * o.q.d);
      }
      expect(o.q.n > 0 && o.q.n < o.q.d, JSON.stringify(P)).toBe(true);
    }
    expect(checked).toBeGreaterThan(1000);
  });
});

describe("the two players agree on the value", () => {
  it("a 2×2 game has the same value from A's side and from B's", () => {
    for (let k = 0; k < 6000; k++) {
      const M = table(2, 2);
      const a = frameOf(M, "A"), b = frameOf(M, "B");
      expect(valueA(a), JSON.stringify(M)).toEqual(valueA(b));
    }
  });
  it("B's side of an n×2 game is A's side of the negated, turned-over table", () => {
    for (let k = 0; k < 3000; k++) {
      const M = table(rand(2, 4), 2);
      const ref = referenceMixed(negateTranspose(M));
      const v = valueA(frameOf(M, "B"));
      expect(v.n * ref.v.d + ref.v.n * v.d, JSON.stringify(M)).toBe(0);
    }
  });
});

describe("games worked by hand", () => {
  it("[[3,−1],[−2,4]]: p = 3/5, value 1, B plays B₁ with probability 1/2", () => {
    const f = frameOf([[3, -1], [-2, 4]], "A");
    expect(ratPlain(f.sol.t)).toBe("3/5");
    expect(ratPlain(valueA(f))).toBe("1");
    expect(f.sol.active).toEqual([0, 1]);
    expect(ratPlain(otherMix(f)!.q)).toBe("1/2");
  });
  it("a third line above the crossing is not on the boundary", () => {
    const sol = solveTwo([[4, 0, 3], [0, 4, 2]]);
    expect(ratPlain(sol.t)).toBe("1/2");
    expect(ratPlain(sol.value)).toBe("2");
    expect(sol.active).toEqual([0, 1]);
    expect(sol.boundary.map((s) => s.line)).toEqual([0, 1]);
  });
  it("a stable game has its best point at an end", () => {
    const f = frameOf([[3, 5], [1, 2]], "A");
    expect(f.sol.atEnd).toBe(1);
    expect(ratPlain(valueA(f))).toBe("3");
    expect(otherMix(f)).toBeNull();
  });
  it("a 3×2 game solved from B's side: A's table [[1,4],[3,2],[5,1]]", () => {
    const f = frameOf([[1, 4], [3, 2], [5, 1]], "B");
    // B plays B₁ with probability q; A gets 4 − 3q, 2 + q or 1 + 4q: B wants the lowest of the highest, where 4 − 3q = 1 + 4q
    expect(ratPlain(valueA(f))).toBe("19/7");
    expect(ratPlain(f.sol.t)).toBe("3/7");
    expect(f.sol.active).toEqual([0, 2]);
  });
  it("expected pay-offs against each column for a given mix", () => {
    const e = expectedAt([[3, -1], [-2, 4]], { n: 1, d: 2 });
    expect(e.map(ratPlain)).toEqual(["1/2", "3/2"]);
  });
  it("fractions read as plain text and as maths", () => {
    expect(ratPlain({ n: -3, d: 5 })).toBe("−3/5");
    expect(ratTex({ n: -3, d: 5 })).toBe("-\\frac{3}{5}");
    expect(ratTex({ n: 4, d: 1 })).toBe("4");
  });
});

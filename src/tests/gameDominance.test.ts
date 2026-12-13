// The dominance library (specs/game-dominance.md §2) against the position-by-position reference, on random matrices, plus the acceptance sets.
import { describe, expect, it } from "vitest";
import { dominatedCols, dominatedRows, dominanceRange, inRange, linText, rangeText, rat, reduceByDominance, reductionsAgree, type Axis, type LinMatrix, type Rat } from "../shared/decision/gameDominance";
import { referenceDominatedAt, referenceDominations } from "../shared/decision/gameReference";

const int = (lo: number, hi: number): number => lo + Math.floor(Math.random() * (hi - lo + 1));
const randM = (m: number, n: number, lo: number, hi: number): number[][] => Array.from({ length: m }, () => Array.from({ length: n }, () => int(lo, hi)));
const keys = (d: { index: number; by: number; strict: boolean }[]): string[] => d.map((x) => `${x.index}<${x.by}:${x.strict ? "strict" : "weak"}`).sort();

describe("dominance of rows and columns", () => {
  it("agrees with the reference on 20,000 random matrices (small entries, so ties are common)", () => {
    for (let n = 0; n < 20000; n++) {
      const M = randM(int(2, 4), int(2, 4), -2, 2);
      expect(keys(dominatedRows(M))).toEqual(referenceDominations(M, "row"));
      expect(keys(dominatedCols(M))).toEqual(referenceDominations(M, "col"));
    }
  });
  it("acceptance: [[3,1],[2,0]] — A2 is strictly dominated by A1, then B2 dominates B1", () => {
    const M = [[3, 1], [2, 0]];
    expect(dominatedRows(M)).toEqual([{ index: 1, by: 0, strict: true }]);
    expect(dominatedCols(M)).toEqual([{ index: 0, by: 1, strict: true }]);
    const r = reduceByDominance(M, { weak: false });
    expect(r.steps.map((s) => `${s.axis}${s.index}`)).toEqual(["row1", "col0"]);
    expect(r.M).toEqual([[1]]);
  });
  it("acceptance: a matrix with no dominance, identical rows, and the common error", () => {
    expect(dominatedRows([[3, 1], [1, 3]])).toEqual([]);
    expect(dominatedCols([[3, 1], [1, 3]])).toEqual([]);
    expect(dominatedRows([[2, 4], [2, 4]])).toEqual([]);
    // row 1 is beaten by row 0 in one column and by row 2 in another, but no single row beats it everywhere
    expect(dominatedRows([[5, 0], [1, 1], [0, 5]]).filter((d) => d.index === 1)).toEqual([]);
  });
  it("weak dominance is only used when asked for, and a weak case can depend on the order", () => {
    const M = [[2, 2], [2, 1]];
    expect(reduceByDominance(M, { weak: false }).steps).toEqual([]);
    expect(reduceByDominance(M, { weak: true }).steps.length).toBeGreaterThan(0);
    const T = [[1, 1, 0], [1, 1, 0], [0, 2, 3]];
    expect(reductionsAgree(T, { weak: false })).toBe(true);
  });
  it("a reduction is finished (nothing left to delete) and every step was a real dominance when made", () => {
    for (let n = 0; n < 3000; n++) {
      const M = randM(int(2, 4), int(2, 4), -3, 3);
      for (const weak of [false, true]) {
        const red = reduceByDominance(M, { weak });
        let rows = M.map((_, i) => i), cols = M[0].map((_, j) => j);
        for (const s of red.steps) {
          const S = rows.map((i) => cols.map((j) => M[i][j]));
          const axis: Axis = s.axis;
          const list = referenceDominations(S, axis);
          const map = axis === "row" ? rows : cols;
          expect(list.some((k) => { const [a, rest] = k.split("<"); const [b, kind] = rest.split(":"); return map[+a] === s.index && map[+b] === s.by && (weak || kind === "strict"); })).toBe(true);
          if (axis === "row") rows = rows.filter((i) => i !== s.index); else cols = cols.filter((j) => j !== s.index);
        }
        const left = red.M;
        for (const axis of ["row", "col"] as const) for (const k of referenceDominations(left, axis)) if (weak || k.endsWith("strict")) throw new Error(`not finished: ${JSON.stringify(M)}`);
        expect(left.length).toBeGreaterThan(0); expect(left[0].length).toBeGreaterThan(0);
      }
    }
  });
  it("strict reductions always agree whatever the order", () => {
    for (let n = 0; n < 1000; n++) expect(reductionsAgree(randM(int(2, 4), int(2, 4), -3, 3), { weak: false })).toBe(true);
  });
});

describe("the range of x for which a line is dominated", () => {
  const randLin = () => ({ a: int(-2, 2), b: int(-4, 4) });
  const sample = (M: LinMatrix, axis: Axis): Rat[] => {
    const lines = axis === "row" ? M : M[0].map((_, j) => M.map((r) => r[j]));
    const cands: Rat[] = [];
    for (const u of lines) for (const v of lines) u.forEach((l, t) => { const a = l.a - v[t].a, b = l.b - v[t].b; if (a !== 0) cands.push(rat(-b, a)); });
    cands.sort((p, q) => p.n * q.d - q.n * p.d);
    const pts: Rat[] = [rat(-100, 1), rat(100, 1)];
    for (let i = 0; i < cands.length; i++) {
      pts.push(cands[i]);
      pts.push(rat(cands[i].n - cands[i].d, cands[i].d), rat(cands[i].n + cands[i].d, cands[i].d));
      if (i + 1 < cands.length) pts.push(rat(cands[i].n * cands[i + 1].d + cands[i + 1].n * cands[i].d, 2 * cands[i].d * cands[i + 1].d));
    }
    return pts;
  };
  it("agrees with a point-by-point check at every boundary and between boundaries, on 6,000 random tables", () => {
    for (let n = 0; n < 6000; n++) {
      const m = int(2, 3), c = int(2, 3);
      const M: LinMatrix = Array.from({ length: m }, () => Array.from({ length: c }, () => (Math.random() < 0.6 ? { a: 0, b: int(-4, 4) } : randLin())));
      for (const axis of ["row", "col"] as const) for (const weak of [false, true]) {
        const idx = int(0, (axis === "row" ? m : c) - 1);
        const S = dominanceRange(M, idx, { weak, axis });
        for (const x of sample(M, axis)) {
          expect(inRange(S, x), `${JSON.stringify(M)} ${axis}${idx} weak=${weak} x=${x.n}/${x.d}`).toBe(referenceDominatedAt(M, axis, idx, weak, x.n, x.d));
        }
      }
    }
  });
  it("acceptance: a closed end (weak), an open end (strict), all x and no x", () => {
    const L = (a: number, b: number) => ({ a, b });
    // row 1 = [x, 3] against row 0 = [2, 3]: dominated when x <= 2 (weak, and not identical at x = 2? at x = 2 both rows are equal, so only x < 2)
    const M: LinMatrix = [[L(0, 2), L(0, 3)], [L(1, 0), L(0, 3)]];
    expect(rangeText(dominanceRange(M, 1, { weak: false, axis: "row" }))).toBe("no values of $x$");
    expect(rangeText(dominanceRange(M, 1, { weak: true, axis: "row" }))).toBe("$x < 2$");
    const N: LinMatrix = [[L(0, 4), L(0, 4)], [L(1, 0), L(0, 1)]];
    expect(rangeText(dominanceRange(N, 1, { weak: true, axis: "row" }))).toBe("$x \\le 4$");
    expect(rangeText(dominanceRange(N, 1, { weak: false, axis: "row" }))).toBe("$x < 4$");
    const K: LinMatrix = [[L(0, 5), L(0, 5)], [L(0, 1), L(0, 2)]];
    expect(rangeText(dominanceRange(K, 1, { weak: false, axis: "row" }))).toBe("all values of $x$");
    expect(rangeText(dominanceRange(K, 0, { weak: false, axis: "row" }))).toBe("no values of $x$");
  });
  it("writes an interval, a union and a fraction", () => {
    const L = (a: number, b: number) => ({ a, b });
    // row 2 = [2, 3] is beaten by [x, 5] when x > 2 and by [−x, 4] when x < −2
    const M: LinMatrix = [[L(1, 0), L(0, 5)], [L(-1, 0), L(0, 4)], [L(0, 2), L(0, 3)]];
    expect(rangeText(dominanceRange(M, 2, { weak: false, axis: "row" }))).toBe("$x < -2$ or $x > 2$");
    // both conditions on one pair give an interval
    const I: LinMatrix = [[L(0, 5), L(0, 5)], [L(1, 0), L(-1, 6)]];
    expect(rangeText(dominanceRange(I, 1, { weak: false, axis: "row" }))).toBe("$1 < x < 5$");
    const F: LinMatrix = [[L(0, 3), L(0, 3)], [L(2, 0), L(0, 0)]];
    expect(rangeText(dominanceRange(F, 1, { weak: true, axis: "row" }))).toBe("$x \\le \\frac{3}{2}$");
  });
  it("writes an entry as an expression", () => {
    expect(linText({ a: 1, b: 0 })).toBe("x");
    expect(linText({ a: -1, b: 3 })).toBe("−x + 3");
    expect(linText({ a: 2, b: -1 })).toBe("2x − 1");
    expect(linText({ a: 0, b: -4 })).toBe("−4");
  });
});

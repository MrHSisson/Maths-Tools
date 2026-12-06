import { describe, it, expect } from "vitest";
import { BOARD_SIZE, callOrder, shuffle, mulberry32, checkClaim } from "../tools/Interactive/ALevelBingoData";

// The question bank itself (distinct answers, KaTeX, every numeric answer) is tested in aLevelVegas.test.ts.
const SETS = [1, 2, 3] as const;

describe("A-Level Bingo play", () => {
  it("asks every question of the set exactly once, in a repeatable order", () => {
    SETS.forEach(s => {
      const a = callOrder(s, mulberry32(5)).map(q => q.id);
      const b = callOrder(s, mulberry32(5)).map(q => q.id);
      expect(a).toEqual(b);
      expect(new Set(a).size).toBe(BOARD_SIZE);
      expect(a.every(id => id.startsWith(`s${s}-`))).toBe(true);
    });
  });
  it("shuffle keeps every item", () => {
    const xs = [1, 2, 3, 4, 5, 6];
    expect(shuffle(xs, mulberry32(3)).slice().sort()).toEqual(xs);
  });
  it("checks a claim against the questions asked", () => {
    const called = new Set(["a", "b", "c"]);
    expect(checkClaim(["a", "b", "c"], called).ok).toBe(true);
    expect(checkClaim(["a", "d"], called)).toEqual({ ok: false, missing: ["d"] });
    expect(checkClaim([], called).ok).toBe(false);
  });
});

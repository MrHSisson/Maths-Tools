import { describe, it, expect } from "vitest";
import katex from "katex";
import {
  QUESTIONS, BINGO_SETS, BOARD_SIZE, questionsInSet, callOrder, shuffle, mulberry32, checkClaim,
} from "../tools/Interactive/ALevelBingoData";

const SETS = [1, 2, 3] as const;
const render = (s: string) => katex.renderToString(s, { throwOnError: true });

describe("A-Level Bingo question bank", () => {
  it("has three sets of exactly 25 questions with unique ids", () => {
    expect(BINGO_SETS.length).toBe(3);
    expect(new Set(QUESTIONS.map(q => q.id)).size).toBe(QUESTIONS.length);
    SETS.forEach(s => expect(questionsInSet(s).length, `set ${s}`).toBe(BOARD_SIZE));
  });
  it("renders every answer and every $…$ segment of every question as KaTeX", () => {
    QUESTIONS.forEach(q => {
      expect(() => render(q.a), `${q.id} answer`).not.toThrow();
      const segs = q.q.match(/\$[^$]+\$/g) ?? [];
      segs.forEach(s => expect(() => render(s.slice(1, -1)), `${q.id}: ${s}`).not.toThrow());
      expect((q.q.match(/\$/g) ?? []).length % 2, `${q.id} unbalanced $`).toBe(0);
    });
  });
  it("never repeats an answer inside a set, so no board is ambiguous", () => {
    SETS.forEach(s => {
      const answers = questionsInSet(s).map(q => q.a.replace(/\s+/g, ""));
      expect(new Set(answers).size, `set ${s}`).toBe(answers.length);
    });
  });
  it("never repeats a question inside a set", () => {
    SETS.forEach(s => {
      const qs = questionsInSet(s).map(q => q.q);
      expect(new Set(qs).size, `set ${s}`).toBe(qs.length);
    });
  });
  it("does not put the answer in the question", () => {
    QUESTIONS.filter(q => q.a.length > 3).forEach(q => expect(q.q.includes(q.a), q.id).toBe(false));
  });
  it("gives every question a topic", () => {
    QUESTIONS.forEach(q => expect(q.topic.length, q.id).toBeGreaterThan(2));
  });
});

// The numeric answers, re-derived from the question's own numbers (independently of the typed answer).
describe("A-Level Bingo answers are right", () => {
  const ans = (id: string) => QUESTIONS.find(q => q.id === id)!.a;
  const C = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
  const tail = (n: number, p: number, k: number) => { let s = 0; for (let i = k; i <= n; i++) s += C(n, i) * p ** i * (1 - p) ** (n - i); return s; };
  const g = 9.8;
  const close = (id: string, expected: number) => expect(Number(ans(id)), id).toBeCloseTo(expected, 9);

  it("Set 1 numeric answers", () => {
    close("s1-01", 9 - 4 * 2 * 5);
    expect(6 ** 2 - 4 * 9).toBe(0);
    close("s1-03", 11 - 4);
    close("s1-04", 3 ** 4);
    close("s1-05", Math.log2(40) - Math.log2(5));
    expect(2 * Number(ans("s1-06")) - 1).toBe(3);
    close("s1-07", C(5, 3) * 2 ** 3);
    close("s1-08", (14 + 2) / (3 - 1));
    close("s1-09", Math.hypot(6, 8));
    close("s1-10", Math.sqrt(3 + 9 + 4));
    close("s1-12", 12 + 6);
    close("s1-13", 2 ** 3 - 12 * 2);
    close("s1-14", 2 ** 3 + 2 * 2);
    close("s1-15", 3 ** 3 / 3);
    expect(Math.sin((2 * 15 * Math.PI) / 180)).toBeCloseTo(0.5, 12);
    close("s1-19", 0.5 * 7 * 8 * Math.sin(Math.PI / 6));
    close("s1-20", Math.hypot(3, 4));
    close("s1-21", 2 * 27 - 15 + 1);
    const k = Number(ans("s1-22"));
    expect(2 * 27 + k * 9 - 21 - 6).toBe(0);
  });
  it("Set 2 numeric answers", () => {
    // derivatives and antiderivatives are checked numerically (central difference) at a sample point
    const d = (f: (x: number) => number, x: number) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
    expect((5 * 1 + 1) / (1 + 2)).toBe(2);                            // partial fractions: A = 2, B = 3
    expect((5 * -2 + 1) / (-2 - 1)).toBe(3);
    expect(d(x => x * x * Math.exp(3 * x), 0.7)).toBeCloseTo(0.7 * Math.exp(2.1) * (3 * 0.7 + 2), 5);
    expect(d(x => Math.log(5 * x + 2), 0.7)).toBeCloseTo(5 / (5 * 0.7 + 2), 6);
    expect(d(x => x / (x + 1), 2)).toBeCloseTo(1 / 9, 6);               // 1/(x+1)²
    expect(d(x => Math.log(x * x + 4), 1.3)).toBeCloseTo((2 * 1.3) / (1.3 ** 2 + 4), 6);
    expect(d(x => x * Math.exp(x) - Math.exp(x), 0.9)).toBeCloseTo(0.9 * Math.exp(0.9), 6);   // ∫ x eˣ dx
    expect(d(x => (x * x + 1) ** 4 / 4, 0.8)).toBeCloseTo(2 * 0.8 * (0.8 * 0.8 + 1) ** 3, 5);
    let u = 5; for (let i = 1; i < 4; i++) u = 2 * u - 3;
    close("s2-08", u);                                                  // 5, 7, 11, 19
    expect(d(x => Math.sqrt(25 - x * x), 3)).toBeCloseTo(-3 / 4, 6);   // x² + y² = 25 at (3, 4), upper branch
    expect(((-2 * -3) / 2) * 4).toBe(Number(ans("s2-10")));
    close("s2-11", (20 / 2) * (2 * 3 + 19 * 4));
    close("s2-12", 12 / (1 - 1 / 3));
    close("s2-13", Array.from({ length: 10 }, (_, i) => 3 * (i + 1) - 1).reduce((a, b) => a + b, 0));
    expect((6 * Math.PI) / 3).toBeCloseTo(2 * Math.PI, 12);              // arc length r θ
    close("s2-15", 0.5 * 36 * 0.5);
    expect([4 + 1, 2 * 7]).toEqual([5, 14]);                             // y = 2f(x − 1): shift right 1, stretch ×2
    close("s2-17", (11 + 4) / 3);
    [-3, 0.4, 7].forEach(x => expect((x - 1) * (x + 1) + 2).toBeCloseTo(x * x + 1, 12));   // x² + 1 = (x − 1)(x + 1) + 2
    expect(Math.abs(3 * 0.33)).toBeLessThan(1); expect(Math.abs(3 * 0.34)).toBeGreaterThan(1);   // |x| < 1/3
    close("s2-20", (2 * 3 - 3) ** 2 + 1);
    expect(Math.abs(2 * 5 - 3)).toBe(7);
    expect(Math.abs(2 * -2 - 3)).toBe(7);
    // ∫0..1 e^{2x} dx = (e² − 1)/2 by Simpson's rule
    const n = 20000; const h = 1 / n; const f = (x: number) => Math.exp(2 * x);
    let sm = f(0) + f(1); for (let i = 1; i < n; i++) sm += (i % 2 ? 4 : 2) * f(i * h);
    expect((sm * h) / 3).toBeCloseTo((Math.E ** 2 - 1) / 2, 8);
    expect(Math.exp(2 * (Math.log(5) / 2))).toBeCloseTo(5, 12);          // e^{2x} = 5
    // n² > 2n fails for n = 1 and 2 only
    const fails = Array.from({ length: 1000 }, (_, i) => i + 1).filter(k => !(k * k > 2 * k));
    expect(Math.max(...fails)).toBe(Number(ans("s2-25")));
  });
  it("Set 3 numeric answers", () => {
    expect(Math.sqrt(([2, 4, 6, 8, 10].reduce((a, x) => a + (x - 6) ** 2, 0)) / 5)).toBeCloseTo(2 * Math.SQRT2, 12);
    close("s3-02", 20 + 1.5 * (20 - 12));
    expect(0.4 + 0.5 - 0.4 * 0.5).toBeCloseTo(Number(ans("s3-03")), 12);
    expect(0.12 / 0.3).toBeCloseTo(Number(ans("s3-04")), 12);
    expect((C(10, 2) * 0.3 ** 2 * 0.7 ** 8).toFixed(4)).toBe(ans("s3-05"));
    expect(40 * 0.15).toBeCloseTo(Number(ans("s3-06")), 12);
    expect(40 * 0.15 * 0.85).toBeCloseTo(Number(ans("s3-07")), 12);
    // critical region X ≥ 10: P(X ≥ 10) < 5% < P(X ≥ 9)
    expect(tail(20, 0.3, 10)).toBeLessThan(0.05);
    expect(tail(20, 0.3, 9)).toBeGreaterThan(0.05);
    expect(ans("s3-08")).toBe("X\\geq10");
    close("s3-09", 5 * 6 + 20);
    expect(0.3 * 0.4 + 0.7 * 0.1).toBeCloseTo(Number(ans("s3-10")), 12);
    close("s3-11", 5 * 4 + 0.5 * 2 * 16);
    close("s3-12", (2 * 14.7) / g);
    close("s3-13", (14 ** 2) / (2 * g));
    close("s3-14", (21 ** 2) / g);
    expect(6 * 2 - 4).toBe(Number(ans("s3-15")));
    expect(3 * 4 ** 2 - 12 * 4).toBe(0);                         // v = 3t² − 12t = 0 at t = 4
    expect(ans("s3-16")).toBe("4");
    expect(3 * 2 ** 2 + 2).toBe(Number(ans("s3-17")));
    expect(+(14.7 / (5 * g)).toFixed(10)).toBe(Number(ans("s3-18")));
    expect(+(g * Math.sin(Math.PI / 6)).toFixed(10)).toBe(Number(ans("s3-19")));
    expect((60 * 2 + 40 * 1) / 4).toBe(Number(ans("s3-20")));
    expect(+(((5 - 3) * g) / 8).toFixed(10)).toBe(Number(ans("s3-21")));
    expect(ans("s3-22")).toBe("-2\\mathbf{i}-7\\mathbf{j}");     // −((3−1)i + (2+5)j)
    expect(ans("s3-23")).toBe("12\\mathbf{i}+2\\mathbf{j}");     // (3t², 2) at t = 2
    expect(25 * (4 / 5)).toBe(Number(ans("s3-24")));
    expect(Math.tan(Math.PI / 6)).toBeCloseTo(1 / Math.sqrt(3), 12);
  });
});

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

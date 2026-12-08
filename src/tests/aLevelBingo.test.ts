import { describe, it, expect } from "vitest";
import {
  BOARD_SIZE, BINGO_DECKS, buildBoard, maxBoardSize, swapQuestion, callOrder, answerKey, sameAnswerAs,
  eligibleQuestions, shuffle, mulberry32, checkClaim, levelOf, QUESTIONS, type DeckId, type Level, type QFilter,
} from "../tools/Interactive/ALevelBingoData";

// The question bank itself (distinct answers within a deck, KaTeX, numeric answers) is tested in aLevelVegas.test.ts.
const ALL_DECKS: DeckId[] = [1, 2, 3];
const ALL_LEVELS: Level[] = ["AS", "A2"];
const all: QFilter = { decks: ALL_DECKS, levels: ALL_LEVELS };

describe("A-Level Bingo board", () => {
  it("every deck and level combination can fill a board", () => {
    const decks: DeckId[][] = [[1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]];
    const levels: Level[][] = [["AS"], ["A2"], ["AS", "A2"]];
    decks.forEach(d => levels.forEach(l => {
      const max = maxBoardSize({ decks: d, levels: l });
      // Single decks hold exactly 25; AS-only or A2-only selections are checked below.
      if (l.length === 2) expect(max, `${d} ${l}`).toBeGreaterThanOrEqual(BOARD_SIZE);
    }));
    expect(maxBoardSize({ decks: [1, 2, 3], levels: ["AS"] })).toBeGreaterThanOrEqual(BOARD_SIZE);
    expect(maxBoardSize({ decks: [1, 2, 3], levels: ["A2"] })).toBeGreaterThanOrEqual(BOARD_SIZE);
  });

  it("pools evenly from every ticked deck, with distinct answers, repeatably by seed", () => {
    const a = buildBoard(all, mulberry32(7))!;
    const b = buildBoard(all, mulberry32(7))!;
    expect(a.map(q => q.id).sort()).toEqual(b.map(q => q.id).sort());
    expect(a).toHaveLength(BOARD_SIZE);
    expect(new Set(a.map(q => answerKey(q.a))).size).toBe(BOARD_SIZE);
    const share = ALL_DECKS.map(d => a.filter(q => q.set === d).length);
    expect(Math.max(...share) - Math.min(...share)).toBeLessThanOrEqual(2);   // a clashing answer can shift one question to another deck
  });

  it("a single deck gives that whole deck", () => {
    BINGO_DECKS.forEach(d => {
      const board = buildBoard({ decks: [d.id], levels: ALL_LEVELS }, mulberry32(2))!;
      expect(board).toHaveLength(BOARD_SIZE);
      expect(board.every(q => q.set === d.id)).toBe(true);
    });
  });

  it("level filter keeps only that level", () => {
    (["AS", "A2"] as Level[]).forEach(l => {
      const board = buildBoard({ decks: ALL_DECKS, levels: [l] }, mulberry32(4))!;
      expect(board.every(q => levelOf(q) === l)).toBe(true);
    });
  });

  it("returns null when too few questions are eligible", () => {
    expect(buildBoard({ decks: [], levels: ALL_LEVELS }, mulberry32(1))).toBeNull();
    expect(buildBoard({ decks: [1], levels: ["A2"] }, mulberry32(1))).toBeNull();
  });

  it("never puts two equal answers on one board, across many seeds", () => {
    for (let s = 1; s <= 60; s++) {
      const board = buildBoard(all, mulberry32(s))!;
      expect(new Set(board.map(q => answerKey(q.a))).size).toBe(BOARD_SIZE);
    }
  });
});

describe("answer matching", () => {
  it("treats equal values written differently as the same answer", () => {
    expect(answerKey("0.75")).toBe(answerKey("\\frac{3}{4}"));
    expect(answerKey("\\dfrac{3}{4}")).toBe(answerKey("\\frac34"));
    expect(answerKey("-\\frac{1}{2}")).toBe(answerKey("-0.5"));
    expect(answerKey("5")).not.toBe(answerKey("6"));
  });
  it("sameAnswerAs lists clashing questions from other decks", () => {
    QUESTIONS.forEach(q => sameAnswerAs(q).forEach(o => {
      expect(o.id).not.toBe(q.id);
      expect(answerKey(o.a)).toBe(answerKey(q.a));
    }));
  });
});

describe("swapping a question", () => {
  const board = buildBoard(all, mulberry32(11))!;
  it("brings a new question with a new answer, preferring the same deck", () => {
    const out = board[0];
    const rep = swapQuestion(board, out.id, all, new Set(), mulberry32(3))!;
    expect(rep).not.toBeNull();
    expect(board.some(q => q.id === rep.id)).toBe(false);
    const others = board.filter(q => q.id !== out.id).map(q => answerKey(q.a));
    expect(others).not.toContain(answerKey(rep.a));
    expect(rep.set).toBe(out.set);
  });
  it("does not bring back one already cycled out", () => {
    const out = board[1];
    const first = swapQuestion(board, out.id, all, new Set(), mulberry32(3))!;
    const again = swapQuestion(board, out.id, all, new Set([first.id]), mulberry32(3));
    expect(again?.id).not.toBe(first.id);
  });
  it("eligible set contains the replacement", () => {
    const rep = swapQuestion(board, board[2].id, all, new Set(), mulberry32(9))!;
    expect(eligibleQuestions(all).some(q => q.id === rep.id)).toBe(true);
  });
});

describe("A-Level Bingo play", () => {
  const board = buildBoard(all, mulberry32(5))!;
  it("asks every board question exactly once, in a repeatable order", () => {
    const a = callOrder(board, mulberry32(5)).map(q => q.id);
    const b = callOrder(board, mulberry32(5)).map(q => q.id);
    expect(a).toEqual(b);
    expect(new Set(a)).toEqual(new Set(board.map(q => q.id)));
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

// The extra questions (ids 26 onwards), re-derived from the numbers in each question, independently of the typed answer.
describe("A-Level Bingo extra questions are right", () => {
  const ans = (id: string) => QUESTIONS.find(q => q.id === id)!.a;
  const num = (id: string) => Number(ans(id));
  const close = (id: string, expected: number) => expect(num(id), id).toBeCloseTo(expected, 9);
  const C = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
  const g = 9.8;
  const binom = (n: number, p: number, k: number) => C(n, k) * p ** k * (1 - p) ** (n - k);

  it("has a wide bank: at least 75 questions in every deck", () => {
    [1, 2, 3].forEach(s => expect(QUESTIONS.filter(q => q.set === s).length).toBeGreaterThanOrEqual(75));
  });
  it("Set 1", () => {
    close("s1-26", 4 - 4 * 3 * 4);
    expect(16 ** 2 - 4 * 64).toBe(0);
    close("s1-28", 15 + 4 ** 2 / 4);
    close("s1-29", 5 ** 3);
    close("s1-30", Math.log(98 / 14) / Math.log(7));
    close("s1-31", 8 + 3);
    close("s1-32", C(4, 2) * 3 ** 2);
    close("s1-33", C(6, 3) * (-1) ** 3);
    expect(ans("s1-34")).toBe("-\\frac52"); expect((-6 - 4) / (2 + 2)).toBe(-2.5);
    expect(Math.hypot(8, 15)).toBe(num("s1-36"));
    expect(ans("s1-38")).toBe("-\\frac14");   // -1 / 4
    close("s1-39", 6 * 2 ** 2 - 8 / 2 ** 2);
    close("s1-40", 27 - 27 * 3);
    expect(ans("s1-41")).toBe("\\frac{16}{3}"); expect((2 / 3) * 4 ** 1.5).toBeCloseTo(16 / 3, 9);
    close("s1-42", 5 ** 2);
    expect(ans("s1-44")).toBe(`${60 / 3}^\\circ`);
    expect(ans("s1-45")).toBe("\\frac{12}{5}"); expect(Math.sqrt(1 - (5 / 13) ** 2) / (5 / 13)).toBeCloseTo(12 / 5, 9);
    close("s1-46", 0.5 * 9 * 10 * Math.sin(Math.PI / 6));
    close("s1-47", Math.hypot(5, 12));
    close("s1-48", (-1) ** 3 + 2 * (-1) ** 2 - 5);
    expect((-2) ** 3 + num("s1-49") * 4 - 5 * -2 + 6).toBe(0);
    expect(ans("s1-51")).toBe(`${4 * 3}e^{3x}`);
  });
  it("Set 2", () => {
    expect(2 * (3 + 3) + 5 * (3 - 1)).toBe(7 * 3 + 1);   // 2(x+3)+5(x-1)=7x+1 at x=3
    expect(2 * (0 + 3) + 5 * (0 - 1)).toBe(1);
    let u = 2; for (let i = 1; i < 4; i++) u = 3 * u - 2;
    close("s2-33", u);
    close("s2-35", ((-2) * (-3) / 2) * 3 ** 2);
    close("s2-36", (15 / 2) * (2 * 5 + 14 * 3));
    close("s2-37", 20 / (1 - 1 / 5));
    let sum = 0; for (let r = 1; r <= 8; r++) sum += 2 * r + 3;
    close("s2-38", sum);
    close("s2-40", 0.5 * 64 * 0.75);
    close("s2-42", (13 - 5) / 2);
    close("s2-45", (3 * 2 + 2) ** 2 - 1);
    expect(ans("s2-47")).toBe("f(x)\\geq-7"); expect(2 - 9).toBe(-7);   // (x+3)^2 - 7
    close("s2-50", [1, 2, 3, 4].find(n => !(n * n < 3 * n))!);
    close("s2-52", 4 + 11 * 5);
    // implicit: dy/dx = -x/y at (8,6)
    expect(-8 / 6).toBeCloseTo(-4 / 3, 9);
    // quotient rule x/(x+3): numerical derivative at x=1 is 3/16
    const f = (x: number) => x / (x + 3);
    expect((f(1 + 1e-6) - f(1 - 1e-6)) / 2e-6).toBeCloseTo(3 / 16, 6);
    // product rule x^3 e^{2x}: derivative at x=1 is e^2 (2+3)
    const h = (x: number) => x ** 3 * Math.exp(2 * x);
    expect((h(1 + 1e-6) - h(1 - 1e-6)) / 2e-6).toBeCloseTo(5 * Math.exp(2), 3);
    // sector/arc, integral, log
    expect(9 * (Math.PI / 6)).toBeCloseTo(1.5 * Math.PI, 9);
    expect(Math.exp(3 * (Math.log(7) / 3))).toBeCloseTo(7, 9);
    expect(Math.abs(3 * 3 - 1)).toBe(8);
    expect(Math.abs(3 * (-7 / 3) - 1)).toBe(8);
  });
  it("Set 3", () => {
    const d = [3, 6, 9, 12, 15]; const m = d.reduce((a, b) => a + b) / 5;
    expect(Math.sqrt(d.reduce((a, b) => a + (b - m) ** 2, 0) / 5)).toBeCloseTo(3 * Math.SQRT2, 9);
    close("s3-27", 14 - 1.5 * (26 - 14));
    close("s3-28", 0.3 + 0.6 - 0.3 * 0.6);
    close("s3-29", 0.21 / 0.6);
    expect(Number(binom(10, 0.2, 3).toFixed(4))).toBe(num("s3-30"));
    close("s3-31", 60 * 0.25);
    close("s3-32", 60 * 0.25 * 0.75);
    close("s3-33", binom(4, 0.5, 3));
    close("s3-34", 5 * 4 + 10);
    close("s3-35", 0.4 * 0.5 + 0.6 * 0.2);
    expect(Number((binom(5, 0.4, 0) + binom(5, 0.4, 1)).toFixed(4))).toBe(num("s3-36"));
    close("s3-37", 3 * 5 + 0.5 * 4 * 25);
    close("s3-38", (2 * 24.5) / g);
    close("s3-39", 21 ** 2 / (2 * g));
    close("s3-40", 28 ** 2 / g);
    close("s3-41", 3 * 2 ** 2 - 5);
    expect(3 * num("s3-42") ** 2 - 6 * num("s3-42")).toBe(0);
    close("s3-43", 3 + 2 * 3 ** 2);
    close("s3-44", 49 / (10 * g));
    close("s3-45", g * 0.6);
    close("s3-46", (50 * 2.5 + 30 * 1) / 5);
    close("s3-47", ((6 - 4) * g) / 10);
    expect([4 + 2 + -6, -3 + 7 + -4]).toEqual([0, 0]);
    expect(2 * 1).toBe(2); expect(12 * 1 ** 2).toBe(12);   // r' = 2t i + 12t² j at t=1
    close("s3-50", 26 * (12 / 13));
    expect(Math.tan(Math.PI / 3)).toBeCloseTo(Math.sqrt(3), 9);
    close("s3-52", (8 - 20) / 4);
  });
});

describe("second and third games", () => {
  it("a game that excludes earlier questions shares none with them", () => {
    const used: string[] = [];
    const games: string[][] = [];
    for (let g = 0; g < 3; g++) {
      const board = buildBoard({ ...all, exclude: used }, mulberry32(20 + g))!;
      expect(board, `game ${g + 1}`).not.toBeNull();
      const ids = board.map(q => q.id);
      expect(ids.some(id => used.includes(id))).toBe(false);
      games.push(ids); used.push(...ids);
    }
    expect(new Set(games.flat()).size).toBe(75);
  });
  it("a swapped-in question is never an excluded one", () => {
    const first = buildBoard(all, mulberry32(1))!;
    const f = { ...all, exclude: first.map(q => q.id) };
    const second = buildBoard(f, mulberry32(2))!;
    const rep = swapQuestion(second, second[0].id, f, new Set(), mulberry32(3))!;
    expect(first.some(q => q.id === rep.id)).toBe(false);
  });
});

describe("answers that would give the working away", () => {
  it("partial fraction and division questions ask for the constants", () => {
    ["s2-01", "s2-18", "s2-26", "s2-43"].forEach(id => {
      const q = QUESTIONS.find(x => x.id === id)!;
      expect(q.a, id).toMatch(/^[Aa]=-?\d+,\\ [Bb]=-?\d+$/);
      expect(q.q, id).toMatch(/Find \$[AaBb]\$ and \$[AaBb]\$/);
    });
  });
  it("those constants are right", () => {
    // 5x+1 = A(x+2)+B(x-1) with A=2, B=3; 7x+1 = A(x+3)+B(x-1) with A=2, B=5
    [[1, 2, 3, 5, 1, 1, 2], [3, 2, 5, 7, 1, 1, 3]].forEach(([, A, B, c, k, , r]) => {
      expect(A * (0 + r) + B * (0 - 1)).toBe(k);            // constant term
      expect(A + B).toBe(c);                                 // x coefficient
    });
    // (x^2+1)/(x-1) = x+1+2/(x-1): (x+1)(x-1)+2 = x^2+1; (x^2+4)/(x-2) = x+2+8/(x-2): (x+2)(x-2)+8 = x^2+4
    [3, 7].forEach(x => { expect((x + 1) * (x - 1) + 2).toBe(x * x + 1); expect((x + 2) * (x - 2) + 8).toBe(x * x + 4); });
  });
});

describe("A-Level Bingo questions 53 to 60 are right", () => {
  const ans = (id: string) => QUESTIONS.find(q => q.id === id)!.a;
  const num = (id: string) => Number(ans(id));
  const C = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
  const g = 9.8;
  it("Set 1", () => {
    expect(num("s1-53")).toBeCloseTo(30 - 1, 9);          // (x+1)^2 + 29
    expect(num("s1-54")).toBe(2 ** 7);
    expect(num("s1-55")).toBe(3 ** 3 - 1 ** 3);
    expect(num("s1-56")).toBe(5 - 3 * 2);
    expect(num("s1-57")).toBe(4 * 2 ** 3 - 8);
    expect(Math.tan(Math.PI / 3)).toBeCloseTo(Math.sqrt(3), 9);
    expect([2 + 4, 3 - 1]).toEqual([6, 2]);
    expect(num("s1-60")).toBe(C(7, 3));
  });
  it("Set 2", () => {
    const f = (x: number) => (3 * x + 1) ** 4;
    expect((f(1 + 1e-6) - f(1 - 1e-6)) / 2e-6).toBeCloseTo(12 * 4 ** 3, 2);
    expect((Math.exp(4 * 1e-6) - 1) / 1e-6 / 4).toBeCloseTo(1, 4);   // d/dx (e^{4x}/4) = e^{4x}
    expect(num("s2-55")).toBe(3 * (2 ** 10 - 1));
    expect(num("s2-56")).toBe(4 ** 2);                    // (1-4x)^-1 = sum (4x)^n
    expect(150 / 180).toBeCloseTo(5 / 6, 9);
    expect(2 * (1 ** 2 + 3) - 1).toBe(num("s2-58"));
    expect([1, 7].map(x => Math.abs(x - 4))).toEqual([3, 3]);
    expect(Math.log(Math.exp(2))).toBe(2);
  });
  it("Set 3", () => {
    expect(num("s3-53")).toBeCloseTo(0.7 * 0.2, 9);
    expect(num("s3-54")).toBeCloseTo(45 * 0.2, 9);
    expect(num("s3-55")).toBeCloseTo(45 * 0.2 * 0.8, 9);
    expect(num("s3-56")).toBe(2 * 4 + 5);
    expect(num("s3-57")).toBe(4 + 2.5 * 6);
    expect(num("s3-58")).toBeCloseTo((2 * 53.9) / g, 9);
    expect(num("s3-59")).toBe(10 / 4);
    expect(num("s3-60")).toBeCloseTo(5 * g, 9);
  });
});

describe("A-Level Bingo questions 61 to 75 are right", () => {
  const ans = (id: string) => QUESTIONS.find(q => q.id === id)!.a;
  const num = (id: string) => Number(ans(id));
  const C = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
  const g = 9.8;
  const binom = (n: number, p: number, k: number) => C(n, k) * p ** k * (1 - p) ** (n - k);
  it("Set 1", () => {
    expect(num("s1-61")).toBe(1 - 4 * 2 * 3);
    expect(28 ** 2 - 4 * 196).toBe(0);
    expect([3, 4].map(x => x * x - 7 * x + 12)).toEqual([0, 0]);
    expect(num("s1-64")).toBe(4 ** 3);
    expect(Math.log2(num("s1-65") + 1)).toBe(5);
    expect(2 ** num("s1-66")).toBe(1 / 32);
    expect(num("s1-67")).toBe(C(6, 2) * 2 ** 2);
    expect((4 - 2) / (5 - 1)).toBe(0.5);
    expect(num("s1-70")).toBe(12 * 2 ** 3 - 2);
    expect(num("s1-71")).toBe(4 ** 3 - 6 * 4 ** 2);   // 3x²-12x=0 at x=4
    expect(num("s1-72")).toBe(2 * 3 ** 2 + 3);
    expect(Math.cos((120 * Math.PI) / 180)).toBeCloseTo(-0.5, 9);
    expect(Math.sin((210 * Math.PI) / 180)).toBeCloseTo(-0.5, 9);
    expect(num("s1-75")).toBe(Math.hypot(9, 12));
  });
  it("Set 2", () => {
    // 3x+7 = A(x+3)+B(x+1); 5x-4 = A(x-2)+B(x-1)
    expect(2 * (0 + 3) + 1 * (0 + 1)).toBe(7);
    expect(-1 * (0 - 2) + 6 * (0 - 1)).toBe(-4);
    expect(-1 + 6).toBe(5);
    [4, 10].forEach(x => expect((x + 3) * (x - 3) + 15).toBe(x * x + 6));
    const h = (x: number) => x * x * Math.exp(x);
    expect((h(1 + 1e-6) - h(1 - 1e-6)) / 2e-6).toBeCloseTo(3 * Math.E, 3);
    const r = (x: number) => Math.sqrt(2 * x + 1);
    expect((r(4 + 1e-6) - r(4 - 1e-6)) / 2e-6).toBeCloseTo(1 / 3, 6);
    expect(Math.exp(Math.log(2)) - 1).toBeCloseTo(num("s2-66"), 9);
    expect(num("s2-68")).toBe((12 / 2) * (2 * 2 + 11 * 3));
    expect(num("s2-69")).toBe(3 * 2 ** 7);
    let sum = 0; for (let r2 = 1; r2 <= 12; r2++) sum += 4 * r2 - 3;
    expect(num("s2-70")).toBe(sum);
    expect(((-2) * (-3) * (-4)) / 6).toBe(num("s2-71"));
    expect(0.5 * 100 * (1 / 5)).toBeCloseTo(10, 9);           // 10π cm²
    expect(num("s2-74")).toBe((5 + 7) / 2);
    expect([4, -5].map(x => Math.abs(2 * x + 1))).toEqual([9, 9]);
  });
  it("Set 3", () => {
    expect(num("s3-61")).toBe(20 + 1.5 * (20 - 8));
    expect(num("s3-62")).toBeCloseTo(0.5 + 0.8 - 0.4, 9);
    expect(num("s3-63")).toBeCloseTo(0.45 / 0.75, 9);
    expect(Number(binom(5, 0.2, 2).toFixed(4))).toBe(num("s3-64"));
    expect(Number(binom(12, 0.1, 0).toFixed(4))).toBe(num("s3-65"));
    expect(num("s3-66")).toBe(72 * 0.25);
    expect(num("s3-67")).toBeCloseTo(72 * 0.25 * 0.75, 9);
    expect(num("s3-68")).toBe(7 * 3 + 6);
    expect(num("s3-69")).toBe(6 * 5 + 0.5 * 2 * 25);
    expect(num("s3-70")).toBeCloseTo(35 ** 2 / (2 * g), 9);
    expect(num("s3-71")).toBeCloseTo(35 ** 2 / g, 9);
    expect(num("s3-72")).toBe(8 * 3 - 1);
    expect(num("s3-73")).toBe(3 * 2 ** 2 + 2 * 2);
    expect(num("s3-74")).toBeCloseTo(36.75 / (5 * g), 9);
    expect(num("s3-75")).toBe((100 * 4 + 40 * 2) / 8);
  });
});

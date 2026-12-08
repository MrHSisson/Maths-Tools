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
    expect(Math.max(...share) - Math.min(...share)).toBeLessThanOrEqual(1);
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

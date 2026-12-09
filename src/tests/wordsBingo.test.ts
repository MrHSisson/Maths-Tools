import { describe, it, expect } from "vitest";
import katex from "katex";
import {
  ALL_WORDS, CONFLICTS, TERM_PACK_IDS, mulberry32, pickClueIndex, pickWords, maxDistinct,
  type ClueKind, type PackId, type Level, type WordFilter,
} from "../shared/mathsWords/words";
import { BOARD_SIZE, buildBoard, maxBoardSize, swapWord, checkClaim } from "../tools/Interactive/WordsBingoData";

const KINDS: ClueKind[] = ["def", "sym", "pic"];
const PACK_IDS = TERM_PACK_IDS;
const ALL_LV: Level[] = ["support", "core", "stretch"];
const F = (packs: PackId[], kinds: ClueKind[] = KINDS, levels: Level[] = ALL_LV): WordFilter => ({ packs, kinds, levels });

describe("Maths Words Bingo data", () => {
  it("has unique ids and at least one clue per word", () => {
    expect(new Set(ALL_WORDS.map(w => w.id)).size).toBe(ALL_WORDS.length);
    ALL_WORDS.forEach(w => expect(w.clues.length, w.id).toBeGreaterThan(0));
  });
  it("renders every symbol clue as KaTeX", () => {
    ALL_WORDS.forEach(w => w.clues.forEach(c => {
      if (c.k === "sym") expect(() => katex.renderToString(c.s, { throwOnError: true }), w.id).not.toThrow();
    }));
  });
  it("never gives the word away in its own definition", () => {
    ALL_WORDS.forEach(w => w.clues.forEach(c => {
      if (c.k === "def" && !/\d/.test(w.word)) expect(new RegExp(`\\b${w.word.toLowerCase()}\\b`).test(c.s.toLowerCase()), w.id).toBe(false);
    }));
  });
  it("never reuses a clue between two words, unless they can never share a board", () => {
    const seen = new Map<string, string>();
    ALL_WORDS.forEach(w => w.clues.forEach(c => {
      const key = JSON.stringify(c);
      const other = seen.get(key);
      if (other) expect(CONFLICTS.some(g => g.includes(w.id) && g.includes(other)), `${w.id} repeats a clue of ${other}`).toBe(true);
      seen.set(key, w.id);
    }));
  });
  it("conflict groups name real words, each word in at most one group", () => {
    const ids = new Set(ALL_WORDS.map(w => w.id));
    const count = new Map<string, number>();
    CONFLICTS.flat().forEach(id => { expect(ids.has(id), id).toBe(true); count.set(id, (count.get(id) ?? 0) + 1); });
    count.forEach((n, id) => expect(n, id).toBe(1));
  });
  it("every pack alone can fill a board with all clue types and levels", () => {
    PACK_IDS.forEach(p => expect(maxBoardSize(F([p])), p).toBeGreaterThanOrEqual(BOARD_SIZE));
  });
  it("every level can fill a board from all key term packs", () => {
    ALL_LV.forEach(l => expect(maxBoardSize(F(PACK_IDS, KINDS, [l])), l).toBeGreaterThanOrEqual(BOARD_SIZE));
  });
  it("tags words with a level (the old key stages map onto Support / Core / Stretch)", () => {
    ALL_WORDS.forEach(w => expect(ALL_LV, w.id).toContain(w.lv));
    const lv = (id: string) => ALL_WORDS.find(w => w.id === id)!.lv;
    expect(lv("algebra-simultaneous-equations")).toBe("stretch");
    expect(lv("shapes-right-angle")).toBe("support");
    expect(lv("data-median")).toBe("core");
  });
});

describe("Maths Words Bingo boards", () => {
  it("builds 25 distinct, conflict-free words from any single pack", () => {
    PACK_IDS.forEach(p => {
      for (let s = 1; s <= 30; s++) {
        const b = buildBoard(F([p]), mulberry32(s))!;
        expect(b.length).toBe(BOARD_SIZE);
        expect(new Set(b.map(w => w.id)).size).toBe(BOARD_SIZE);
        CONFLICTS.forEach(g => expect(g.filter(id => b.some(w => w.id === id)).length).toBeLessThanOrEqual(1));
      }
    });
  });
  it("is repeatable from a seed and mixes packs evenly", () => {
    const a = buildBoard(F(PACK_IDS), mulberry32(7))!.map(w => w.id);
    const b = buildBoard(F(PACK_IDS), mulberry32(7))!.map(w => w.id);
    expect(a).toEqual(b);
    const perPack = PACK_IDS.map(p => a.filter(id => id.startsWith(p + "-")).length);
    expect(Math.max(...perPack) - Math.min(...perPack)).toBeLessThanOrEqual(2);
  });
  it("only uses enabled clue kinds", () => {
    const b = buildBoard(F(PACK_IDS, ["pic"]), mulberry32(3))!;
    b.forEach(w => expect(w.clues.some(c => c.k === "pic")).toBe(true));
    expect(buildBoard(F(["number"], ["pic"]), mulberry32(3))).toBeNull();
  });
  it("prefers unseen clues, so a recycled round shows something new", () => {
    const w = ALL_WORDS.find(x => x.id === "fractions-1-3")!;
    const used: Record<string, number[]> = {};
    const seen = new Set<number>();
    for (let i = 0; i < w.clues.length; i++) {
      const idx = pickClueIndex(w, KINDS, used, mulberry32(i + 1));
      expect(seen.has(idx)).toBe(false);
      seen.add(idx); used[w.id] = [...(used[w.id] ?? []), idx];
    }
  });
  it("swaps a word for a fresh, non-conflicting one and never returns a cycled-out word", () => {
    const board = buildBoard(F(PACK_IDS), mulberry32(11))!;
    const cycled = new Set<string>();
    let b = board;
    for (let i = 0; i < 20; i++) {
      const out = b[0].id;
      const w = swapWord(b, out, F(PACK_IDS), cycled, mulberry32(i + 5))!;
      expect(w).not.toBeNull();
      expect(cycled.has(w.id)).toBe(false);
      cycled.add(out);
      b = [w, ...b.slice(1)];
      expect(new Set(b.map(x => x.id)).size).toBe(BOARD_SIZE);
      CONFLICTS.forEach(g => expect(g.filter(id => b.some(x => x.id === id)).length).toBeLessThanOrEqual(1));
    }
  });
  it("only draws words, and hints, from the chosen levels", () => {
    const b = buildBoard(F(PACK_IDS, KINDS, ["support"]), mulberry32(4))!;
    b.forEach(w => expect(w.clues.some(c => (c.lv ?? w.lv) === "support"), w.id).toBe(true));
    const hard = pickWords(F(PACK_IDS, KINDS, ["stretch"]), mulberry32(4), 10)!;
    hard.forEach(w => expect(w.clues.some(c => (c.lv ?? w.lv) === "stretch"), w.id).toBe(true));
    hard.forEach(w => expect(["stretch"]).toContain(w.clues[pickClueIndex(w, KINDS, {}, mulberry32(1), ["stretch"])].lv ?? w.lv));
    expect(maxDistinct(F(PACK_IDS, KINDS, []))).toBe(0);
  });
  it("checks a claim against the words called", () => {
    const called = new Set(["a", "b", "c"]);
    expect(checkClaim(["a", "b", "c"], called).ok).toBe(true);
    expect(checkClaim(["a", "d"], called)).toEqual({ ok: false, missing: ["d"] });
  });
});

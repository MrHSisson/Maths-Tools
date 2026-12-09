// Maths Words Bingo topic sets: every answer is re-derived here from its hint, by code that does not share the bank's helpers.
import { describe, it, expect } from "vitest";
import katex from "katex";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import {
  ALL_WORDS, CONFLICTS, PACKS, TERM_PACK_IDS, mulberry32, maxDistinct, packsOf, eligibleWords, groupMates, pickClueIndex,
  type ClueKind, type Level, type MathsWord, type PackId, type WordFilter,
} from "../shared/mathsWords/words";
import { PicView } from "../shared/mathsWords/Pics";
import { BOARD_SIZE, buildBoard, swapWord } from "../tools/Interactive/WordsBingoData";

const KINDS: ClueKind[] = ["def", "sym", "pic"];
const ALL_LV: Level[] = ["support", "core", "stretch"];
const only = (...packs: PackId[]): WordFilter => ({ packs, kinds: KINDS, levels: ALL_LV });
const TOPIC_IDS = PACKS.filter(p => p.group === "units").map(p => p.id);
const key = (w: MathsWord) => w.word.toLowerCase().replace(/\s+/g, "");
const strip = (s: string) => s.replace(/\s+/g, "");
const inTopic = (t: PackId) => ALL_WORDS.filter(w => packsOf(w).includes(t));
const evalExpr = (s: string, vars: Record<string, number> = {}): number =>
  new Function(...Object.keys(vars), `return (${s.replace(/−/g, "-").replace(/²/g, "**2").replace(/\^(\d)/g, "**$1").replace(/(\d|[a-z])(?=[a-z])/g, "$1*")});`)(...Object.values(vars));

// A second, independent decimal rounder (BigInt, half up).
function roundTo(input: string, mode: { dp?: number; sf?: number; p?: number }): string {
  const [ip, fp = ""] = input.replace(/[\s ]/g, "").split(".");
  const s = fp.length;
  const N = BigInt(ip + fp);
  const digits = N.toString().length;
  const e = digits - s;                                   // 10^(e-1) <= value < 10^e
  const p = mode.p !== undefined ? mode.p : mode.dp !== undefined ? -mode.dp : e - (mode.sf as number);
  const shift = p + s;
  let q = N;
  if (shift > 0) { const f = 10n ** BigInt(shift); q = N / f; if ((N % f) * 2n >= f) q += 1n; }
  else q = N * 10n ** BigInt(-shift);
  if (p >= 0) return (q * 10n ** BigInt(p)).toString();
  const t = q.toString().padStart(-p + 1, "0");
  return `${t.slice(0, p)}.${t.slice(p)}`;
}

describe("Topic sets: the bank", () => {
  it("every topic set has words, and each can fill a board on its own", () => {
    TOPIC_IDS.forEach(t => {
      expect(inTopic(t).length, t).toBeGreaterThan(0);
      expect(maxDistinct(only(t)), t).toBeGreaterThanOrEqual(BOARD_SIZE);
    });
  });
  it("unit words are never offered by the key term packs (so never in Hangman or Pairs)", () => {
    eligibleWords(only(...TERM_PACK_IDS)).forEach(w => expect(TOPIC_IDS, w.id).not.toContain(w.pack));
  });
  it("levels work the same in a unit pack: the 11 and 12 tables are Stretch only, and a level hides the other hints", () => {
    const f = (levels: Level[]): WordFilter => ({ ...only("tables"), levels });
    const has = (levels: Level[], word: string) => eligibleWords(f(levels)).some(w => w.word === word);
    expect(has(["support"], "144")).toBe(false);
    expect(has(["stretch"], "144")).toBe(true);
    expect(has(["support"], "12")).toBe(true);
    const w12 = ALL_WORDS.find(w => w.id === "tables-12")!;
    for (let i = 0; i < 30; i++) expect(w12.clues[pickClueIndex(w12, KINDS, {}, mulberry32(i), ["support"])].lv).toBe("support");
  });
  it("every unit pack has hints at more than one level, and none are untagged", () => {
    TOPIC_IDS.forEach(t => {
      const lv = new Set(inTopic(t).flatMap(w => w.clues.map(c => c.lv ?? w.lv)));
      expect(lv.size, t).toBeGreaterThanOrEqual(2);
    });
  });
  it("times tables have no worded hints (3 multiplied by 4, never three times four)", () => {
    inTopic("tables").forEach(w => w.clues.forEach(c => { if (c.k === "def") expect(/^\d+ multiplied by \d+$/.test(c.s), c.s).toBe(true); }));
  });
  it("sum and difference come with their parts", () => {
    ["addend", "sum", "minuend", "subtrahend", "difference"].forEach(id => expect(ALL_WORDS.some(w => w.id === `numwords-${id}`), id).toBe(true));
  });
  it("every borrowed main-bank word exists", () => {
    const ids = new Set(ALL_WORDS.map(w => w.id));
    TOPIC_IDS.forEach(t => inTopic(t).forEach(w => expect(ids.has(w.id), `${t}: ${w.id}`).toBe(true)));
  });
  it("renders every KaTeX word and every new picture", () => {
    ALL_WORDS.forEach(w => { if (w.tex) expect(() => katex.renderToString(w.tex!, { throwOnError: true }), w.id).not.toThrow(); });
    ALL_WORDS.forEach(w => w.clues.forEach(c => {
      if (c.k === "pic" && (c.p.t === "ftree" || c.p.t === "pfvenn")) {
        const html = renderToStaticMarkup(createElement(PicView, { p: c.p }));
        expect(html, w.id).toContain("<svg");
      }
    }));
  });
  it("every answer is ONE word within a topic set (an answer is never asked by two words)", () => {
    TOPIC_IDS.forEach(t => {
      const seen = new Set<string>();
      ALL_WORDS.filter(w => w.pack === t).forEach(w => { expect(seen.has(key(w)), `${t}: ${w.word}`).toBe(false); seen.add(key(w)); });
    });
  });
});

describe("Topic sets: boards", () => {
  it("never hold two questions with the same answer, across every topic set mixed together", () => {
    for (let s = 1; s <= 60; s++) {
      const b = buildBoard(only(...TOPIC_IDS), mulberry32(s))!;
      expect(b.length).toBe(BOARD_SIZE);
      expect(new Set(b.map(key)).size, `seed ${s}`).toBe(BOARD_SIZE);
      CONFLICTS.forEach(g => expect(g.filter(id => b.some(w => w.id === id)).length).toBeLessThanOrEqual(1));
    }
  });
  it("a times-tables board never repeats an answer (5 × 6 blocks 3 × 10)", () => {
    for (let s = 1; s <= 40; s++) {
      const b = buildBoard(only("tables"), mulberry32(s))!;
      expect(new Set(b.map(w => w.word)).size).toBe(BOARD_SIZE);
    }
  });
  it("mixed topic sets share the board fairly, and a swap stays in its set where it can", () => {
    const f = only("tables", "collect");
    const b = buildBoard(f, mulberry32(9))!;
    const n = b.filter(w => packsOf(w).includes("tables")).length;
    expect(Math.abs(n - (BOARD_SIZE - n))).toBeLessThanOrEqual(2);
    const cycled = new Set<string>();
    let cur = b;
    for (let i = 0; i < 15; i++) {
      const out = cur[0];
      const w = swapWord(cur, out.id, f, cycled, mulberry32(i + 3))!;
      expect(w).not.toBeNull();
      expect(cur.some(x => key(x) === key(w))).toBe(false);
      cycled.add(out.id);
      cur = [w, ...cur.slice(1)];
      expect(new Set(cur.map(key)).size).toBe(BOARD_SIZE);
    }
  });
  it("only offers clue kinds that are switched on", () => {
    const b = buildBoard({ ...only("tables"), kinds: ["sym"] }, mulberry32(2))!;
    b.forEach(w => expect(w.clues.some(c => c.k === "sym"), w.id).toBe(true));
  });
  it("a main-bank word and its topic twin never share a board", () => {
    expect(groupMates("numwords-hcf")).toContain("number-highest-common-factor");
    expect(groupMates("collect-coefficient")).toContain("algebra-coefficient");
  });
});

describe("Topic sets: every answer matches its hint", () => {
  it("times tables: every product to 12 × 12 is a word, and each clue gives that answer", () => {
    const words = inTopic("tables");
    const byAnswer = new Map(words.map(w => [w.word, w]));
    for (let a = 2; a <= 12; a++) for (let b = 2; b <= 12; b++) expect(byAnswer.has(String(a * b)), `${a}×${b}`).toBe(true);
    words.forEach(w => w.clues.forEach(c => {
      if (c.k === "sym") {
        const m = /^(\d+) \\(times|div) (\d+)$/.exec(c.s)!;
        expect(m, c.s).not.toBeNull();
        const v = m[2] === "times" ? +m[1] * +m[3] : +m[1] / +m[3];
        expect(v, `${w.word}: ${c.s}`).toBe(+w.word);
      }
    }));
  });

  const skills = inTopic("numskills");
  const NB = / /g;
  it("multiples, factors and primes", () => {
    skills.forEach(w => w.clues.forEach(c => {
      if (c.k !== "def") return;
      const t = c.s.replace(NB, "");
      let m: RegExpExecArray | null;
      if ((m = /^The (\d+)(?:st|nd|rd|th) multiple of (\d+)$/.exec(t))) expect(+m[1] * +m[2], t).toBe(+strip(w.word));
      else if ((m = /^The multiple of (\d+) between (\d+) and (\d+)$/.exec(t))) {
        const mm = m;
        const hits = Array.from({ length: +mm[3] - +mm[2] - 1 }, (_, i) => +mm[2] + 1 + i).filter(x => x % +mm[1] === 0);
        expect(hits, t).toEqual([+w.word]);
      } else if ((m = /^How many factors does (\d+) have\?$/.exec(t))) {
        expect(Array.from({ length: +m[1] }, (_, i) => i + 1).filter(f => +m![1] % f === 0).length, t).toBe(+w.word);
      } else if ((m = /^The prime number between (\d+) and (\d+)$/.exec(t))) {
        const isP = (n: number) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every(d => n % d !== 0);
        const hits = Array.from({ length: +m[2] - +m[1] - 1 }, (_, i) => +m![1] + 1 + i).filter(isP);
        expect(hits, t).toEqual([+w.word]);
      } else if ((m = /^A factor pair of (\d+)(?: with a sum of (\d+))?$/.exec(t))) {
        const [f, g] = w.word.split(" and ").map(Number);
        expect(f * g, t).toBe(+m[1]);
        if (m[2]) expect(f + g, t).toBe(+m[2]);
      }
    }));
  });
  it("the few one-off prime hints are right", () => {
    const ans = (hint: string) => skills.find(w => w.clues.some(c => c.k === "def" && c.s === hint))!.word;
    expect(ans("The only even prime number")).toBe("2");
    expect(ans("The smallest odd prime number")).toBe("3");
    expect(ans("The largest prime number less than 20")).toBe("19");
    expect(ans("The largest prime number less than 50")).toBe("47");
    expect(ans("The first prime number after 100")).toBe("101");
    expect(ans("The next prime number after 13")).toBe("17");
    expect(ans("The smallest prime number greater than 20")).toBe("23");
  });
  it("prime factor products multiply back to the number on the tree, and missing factors complete the product", () => {
    skills.forEach(w => w.clues.forEach(c => {
      if (c.k === "pic" && c.p.t === "ftree") {
        const v = w.word.split(" × ").reduce((acc, part) => {
          const [base, exp] = part.split(/(?=[²³⁴⁵])/);
          return acc * Math.pow(+base, exp ? "²³⁴⁵".indexOf(exp) + 2 : 1);
        }, 1);
        expect(v, w.word).toBe(c.p.n);
      }
      if (c.k === "def" && /written as a product of its prime factors$/.test(c.s)) {
        const n = +c.s.split(" ")[0];
        expect(w.clues.some(x => x.k === "pic" && x.p.t === "ftree" && x.p.n === n), w.word).toBe(true);
      }
      if (c.k === "sym" && /\\ \?$/.test(c.s)) {
        const m = /^(\d+) = (.*) \\times \\ \?$/.exec(c.s)!;
        expect(+m[1], c.s).toBe(m[2].split(" \\times ").reduce((a, b) => a * +b, 1) * +w.word);
        expect(Array.from({ length: +w.word - 2 }, (_, i) => i + 2).every(d => +w.word % d !== 0), c.s).toBe(true);
      }
    }));
  });
  it("HCF and LCM hints and Venn diagrams", () => {
    const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
    skills.forEach(w => w.clues.forEach(c => {
      let m: RegExpExecArray | null;
      if (c.k === "def" && (m = /^The (HCF|LCM) of (\d+) and (\d+)$/.exec(c.s))) {
        const [a, b] = [+m[2], +m[3]];
        expect(m[1] === "HCF" ? g(a, b) : (a * b) / g(a, b), c.s).toBe(+w.word);
      }
      if (c.k === "pic" && c.p.t === "pfvenn") {
        const { a, b, ask } = c.p;
        expect(ask === "hcf" ? g(a, b) : (a * b) / g(a, b), `${ask} ${a} ${b}`).toBe(+w.word);
      }
    }));
  });
  it("rounding hints match an independent BigInt rounder", () => {
    let n = 0;
    skills.forEach(w => w.clues.forEach(c => {
      if (c.k !== "def") return;
      const m = /^Round ([\d. ]+) to (?:the nearest (10|100|1000|whole number)|(\d) (d\.p\.|s\.f\.))$/.exec(c.s);
      if (!m) return;
      n++;
      const mode = m[2] ? { p: m[2] === "whole number" ? 0 : Math.log10(+m[2]) } : m[4] === "d.p." ? { dp: +m[3] } : { sf: +m[3] };
      expect(strip(w.word), c.s).toBe(strip(roundTo(m[1], mode)));
    }));
    expect(n).toBeGreaterThan(30);
  });
  it("ordering, negative and decimal arithmetic", () => {
    skills.forEach(w => w.clues.forEach(c => {
      let m: RegExpExecArray | null;
      if (c.k === "def" && (m = /^The (smallest|largest|middle number when) (?:of )?(.*?)(?: are in ascending order)?$/.exec(c.s)) && /\d/.test(c.s) && !/prime|multiple|factor/.test(c.s)) {
        const nums = m[2].split(", ").map(x => x.replace("−", "-"));
        const sorted = [...nums].sort((a, b) => +a - +b);
        const want = m[1] === "smallest" ? sorted[0] : m[1] === "largest" ? sorted[sorted.length - 1] : sorted[(sorted.length - 1) / 2];
        expect(w.word.replace("−", "-"), c.s).toBe(want);
      }
      if (c.k === "sym" && /^-?\d+[+-]\d+$/.test(c.s)) expect(evalExpr(c.s), c.s).toBe(+w.word.replace("−", "-"));
      if (c.k === "sym" && /^\d+(\.\d+)? \+ /.test(c.s)) {
        const parts = c.s.split(" + ");
        const total = parts.reduce((acc, p) => acc + BigInt(Math.round(parseFloat(p) * 1000)), 0n);
        expect(BigInt(Math.round(parseFloat(w.word) * 1000)), c.s).toBe(total);
      }
    }));
  });
  it("collecting like terms: each answer equals its expression at several values", () => {
    const sets = [{ x: 2, y: 3, a: 5, b: 7, c: 11, m: 13, n: 17, p: 19, q: 23, t: 29 }, { x: -3, y: 4, a: 0.5, b: -2, c: 6, m: 9, n: -1, p: 8, q: 2, t: 10 }];
    let n = 0;
    inTopic("collect").forEach(w => w.clues.forEach(c => {
      if (c.k === "sym" && w.tex) {
        n++;
        sets.forEach(v => expect(evalExpr(w.word, v), `${c.s} = ${w.word}`).toBeCloseTo(evalExpr(c.s, v), 9));
        expect(w.tex, w.word).toBeTruthy();
      }
    }));
    expect(n).toBeGreaterThan(20);
  });
});

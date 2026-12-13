// Maths Words Bingo topic sets: every answer is re-derived here from its hint, by code that does not share the bank's helpers.
import { describe, it, expect } from "vitest";
import katex from "katex";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import {
  ALL_WORDS, CONFLICTS, PACKS, TERM_PACK_IDS, mulberry32, maxDistinct, packsOf, eligibleWords, groupMates, pickClueIndex,
  type ClueKind, type Level, type MathsWord, type PackId, type WordFilter,
} from "../shared/mathsWords/words";
import { TOPIC_IDS as LESSON_TOPICS, TOPIC_TREE, UNIT_TREE, BLENDS, leavesOf, unitTopics } from "../shared/mathsWords/topics";
import type { TopicPick } from "../shared/mathsWords/topics";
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
    expect(groupMates("algwords-coefficient")).toContain("algebra-coefficient");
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
      if (c.k === "def" && (m = /^The (smallest|largest|middle number when) (?:of )?(.*?)(?: are in ascending order)?$/.exec(c.s)) && /\d/.test(c.s) && !/prime|multiple|factor|whole number/.test(c.s)) {
        const nums = m[2].split(", ").map(x => x.replace("−", "-"));
        const sorted = [...nums].sort((a, b) => +a - +b);
        const want = m[1] === "smallest" ? sorted[0] : m[1] === "largest" ? sorted[sorted.length - 1] : sorted[(sorted.length - 1) / 2];
        expect(w.word.replace("−", "-"), c.s).toBe(want);
      }
      if (c.k === "sym" && /^-?\d+[+-]\d+$/.test(c.s)) expect(evalExpr(c.s), c.s).toBe(+w.word.replace("−", "-"));
      if (c.k === "sym" && /^[\d.]+( \+ [\d.]+)+$/.test(c.s)) {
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

// ── The four operations, place value, BIDMAS, estimating, contexts: re-derived here ──────────────────────

const ARITH = (s: string) => evalExpr(s.replace(/\\times/g, "*").replace(/\\div/g, "/"));
const WHOLE_FILTER = only(...PACKS.map(p => p.id));
const both = (id: string): TopicPick => ({ id: id as TopicPick["id"], sides: ["terms", "questions"] });
const digits = (n: number) => String(Math.abs(n)).length;

describe("Four operations", () => {
  const sym = (pack: PackId) => inTopic(pack).flatMap(w => w.clues.filter(c => c.k === "sym").map(c => ({ w, c: c as { s: string; lv?: Level; tp?: string } })));
  it("addition: every answer is the sum, support never carries and stretch always has a 3-digit number", () => {
    sym("add").forEach(({ w, c }) => {
      const parts = c.s.split(" + ").map(Number);
      const [x, y] = parts;
      expect(+w.word, c.s).toBeCloseTo(parts.reduce((a, b) => a + b, 0), 9);
      if (parts.length > 2) return;
      const lv = c.lv ?? w.lv;
      if (Number.isInteger(x) && Number.isInteger(y) && !c.tp) {
        if (lv === "support") { expect(Math.max(digits(x), digits(y)), c.s).toBe(2); expect((x % 10) + (y % 10), c.s).toBeLessThanOrEqual(9); }
        if (lv === "stretch") expect(Math.min(digits(x), digits(y)), c.s).toBe(3);
      }
    });
    expect(inTopic("add").length).toBeGreaterThan(30);
  });
  it("subtraction: every answer is the difference, never negative, and support never exchanges", () => {
    sym("sub").forEach(({ w, c }) => {
      const [x, y] = c.s.split(" - ").map(Number);
      expect(+w.word, c.s).toBeCloseTo(x - y, 9);
      expect(x - y, c.s).toBeGreaterThan(0);
      if ((c.lv ?? w.lv) === "support" && Number.isInteger(x) && !c.tp) expect(x % 10, c.s).toBeGreaterThanOrEqual(y % 10);
    });
    expect(inTopic("sub").length).toBeGreaterThan(30);
  });
  it("addition and subtraction ask the same sum in words and in symbols, and never worded numbers", () => {
    ["add", "sub"].forEach(pk => inTopic(pk as PackId).forEach(w => w.clues.forEach(c => {
      if (c.k === "def") expect(/^The (sum of \d[\d.]* and \d[\d.]*|difference between \d[\d.]* and \d[\d.]*)$/.test(c.s), c.s).toBe(true);
    })));
  });
  it("decimal addition and subtraction belong to their own lesson topic", () => {
    ["add", "sub"].forEach(pk => inTopic(pk as PackId).forEach(w => w.clues.forEach(c => {
      if ((c.k === "sym" || c.k === "def") && /\./.test(c.s)) expect(c.tp, c.s).toBe("decimals-add-sub");
    })));
  });
  it("division: facts, 2 and 3 digit by 1 digit, and remainders all give the right answer", () => {
    let exact3 = 0, exact2 = 0, rem = 0;
    inTopic("div").forEach(w => w.clues.forEach(c => {
      let m: RegExpExecArray | null;
      if (c.k === "sym" && (m = /^(\d+) \\div (\d+)$/.exec(c.s))) {
        expect(+m[1] / +m[2], c.s).toBe(+w.word);
        if (+m[2] <= 9 && +w.word >= 20 && +m[1] >= 100) exact3++;
        else if (+m[2] <= 9 && +w.word >= 11 && +m[1] < 100) exact2++;
      } else if (c.k === "def" && (m = /^(\d+) divided by (\d+)$/.exec(c.s))) expect(+m[1] / +m[2], c.s).toBe(+w.word);
      else if (c.k === "def" && (m = /^The remainder when (\d+) is divided by (\d+)$/.exec(c.s))) { rem++; expect(+m[1] % +m[2], c.s).toBe(+w.word); expect(+m[1] % +m[2]).toBeGreaterThan(0); }
      else throw new Error(`unexpected division hint: ${c.k} ${"s" in c ? c.s : ""}`);
    }));
    expect(exact3).toBeGreaterThan(10); expect(exact2).toBeGreaterThan(10); expect(rem).toBeGreaterThan(10);
  });
  it("multiplication holds products only; the turned-round facts live in Division", () => {
    inTopic("tables").forEach(w => w.clues.forEach(c => expect(/\\div/.test("s" in c ? c.s : ""), w.word).toBe(false)));
  });
});

describe("Key terms and Questions", () => {
  it("every pack is on exactly one side, and the four operations are Questions", () => {
    PACKS.forEach(p => expect(["terms", "questions"], p.id).toContain(p.side));
    ["add", "sub", "tables", "div", "numskills", "collect"].forEach(id => expect(PACKS.find(p => p.id === id)!.side, id).toBe("questions"));
    ["numwords", "algwords", "shapes"].forEach(id => expect(PACKS.find(p => p.id === id)!.side, id).toBe("terms"));
  });
  it("collecting like terms holds only questions; its language is the Algebra key terms pack", () => {
    inTopic("collect").forEach(w => expect(w.tex, w.word).toBeTruthy());
    expect(ALL_WORDS.filter(w => w.pack === "algwords").length).toBeGreaterThanOrEqual(11);
  });
});

describe("Lesson topics", () => {
  const topicsOf = (w: MathsWord, c: { tp?: string }) => (c.tp ? [c.tp] : w.tp ?? []);
  it("every topic named on a word or a hint exists, every topic has content, and every word has a topic", () => {
    ALL_WORDS.forEach(w => w.clues.forEach(c => topicsOf(w, c).forEach(t => expect(LESSON_TOPICS, `${w.id}: ${t}`).toContain(t as never))));
    LESSON_TOPICS.forEach(t => expect(ALL_WORDS.some(w => w.clues.some(c => topicsOf(w, c).includes(t))), t).toBe(true));
    ALL_WORDS.forEach(w => w.clues.forEach(c => expect(topicsOf(w, c).length, `${w.id}: ${"s" in c ? c.s : c.k}`).toBeGreaterThan(0)));
  });
  it("choosing no topics at all gives nothing, and leaving topics unset gives everything", () => {
    expect(eligibleWords({ ...WHOLE_FILTER, topics: [] }).length).toBe(0);
    expect(eligibleWords({ ...WHOLE_FILTER, topics: undefined }).length).toBe(eligibleWords(WHOLE_FILTER).length);
  });
  it("the whole of Year 9 Foundation Unit 1 can fill a board, and each topic keeps only its own hints", () => {
    const unit = unitTopics(UNIT_TREE[0].children![0].children!.find(u => u.id === "y9f1")!);
    expect(maxDistinct({ ...WHOLE_FILTER, topics: unit.map(both) })).toBeGreaterThanOrEqual(BOARD_SIZE);
    unit.forEach(t => {
      const f: WordFilter = { ...WHOLE_FILTER, topics: [both(t)] };
      const words = eligibleWords(f);
      expect(words.length, t).toBeGreaterThan(0);
      words.forEach(w => {
        const idx = pickClueIndex(w, KINDS, {}, () => 0.5, ALL_LV, [both(t)]);
        expect(topicsOf(w, w.clues[idx]), `${w.id} -> ${t}`).toContain(t);
      });
    });
  });
  it("picking every topic on both sides is the same as picking nothing in particular", () => {
    expect(eligibleWords({ ...WHOLE_FILTER, topics: LESSON_TOPICS.map(both) }).length).toBe(eligibleWords(WHOLE_FILTER).length);
  });
  it("a topic can be taken as Key terms only or Questions only", () => {
    const side = (w: MathsWord) => PACKS.find(p => p.id === w.pack)!.side;
    (["terms", "questions"] as const).forEach(sd => {
      LESSON_TOPICS.forEach(t => {
        const words = eligibleWords({ ...WHOLE_FILTER, topics: [{ id: t, sides: [sd] }] });
        words.forEach(w => expect(side(w), `${t}: ${w.id}`).toBe(sd));
      });
    });
    // primes has both language and skill; the two sides together are everything, with nothing in both
    const n = (sides: ("terms" | "questions")[]) => eligibleWords({ ...WHOLE_FILTER, topics: [{ id: "primes", sides }] }).length;
    expect(n(["terms"])).toBeGreaterThan(0); expect(n(["questions"])).toBeGreaterThan(0);
    expect(n(["terms", "questions"])).toBe(n(["terms"]) + n(["questions"]));
  });
  it("a unit board holds no two questions with the same answer", () => {
    const unit = unitTopics(UNIT_TREE[0].children![0].children!.find(u => u.id === "y9f1")!);
    for (let s = 1; s <= 40; s++) {
      const b = buildBoard({ ...WHOLE_FILTER, topics: unit.map(both) }, mulberry32(s))!;
      expect(new Set(b.map(key)).size).toBe(b.length);
    }
  });
});

describe("Place value, inequalities, BIDMAS, estimating and contexts", () => {
  const defs = (pack: PackId) => inTopic(pack).flatMap(w => w.clues.filter(c => c.k === "def").map(c => ({ w, s: (c as { s: string }).s })));
  const clean = (s: string) => s.replace(/[\s\u202f]/g, "");
  it("place value hints give the value or the digit in the named column", () => {
    const cols: Record<string, number> = { "ten thousands": 4, thousands: 3, hundreds: 2, tens: 1, units: 0, tenths: -1, hundredths: -2 };
    let n = 0;
    defs("numskills").forEach(({ w, s }) => {
      let m: RegExpExecArray | null;
      if ((m = /^The value of the (\d) in ([\d.\u202f]+)$/.exec(s))) {
        n++;
        const num = clean(m[2]); const [ip, fp = ""] = num.split("."); const i = ip.indexOf(m[1]) >= 0 ? ip.indexOf(m[1]) : ip.length + fp.indexOf(m[1]) + 1;
        const exp = i < ip.length ? ip.length - 1 - i : -(i - ip.length);
        expect(+clean(w.word), s).toBeCloseTo(+m[1] * 10 ** exp, 9);
      } else if ((m = /^The digit in the ([a-z ]+) column of ([\d.]+)$/.exec(s))) {
        n++;
        const [ip, fp = ""] = m[2].split("."); const e = cols[m[1]];
        const d = e >= 0 ? ip[ip.length - 1 - e] : fp[-e - 1];
        expect(w.word, s).toBe(d);
      }
    });
    expect(n).toBeGreaterThanOrEqual(10);
  });
  it("inequality symbols and the largest or smallest whole number are right", () => {
    let n = 0;
    inTopic("numskills").forEach(w => w.clues.forEach(c => {
      let m: RegExpExecArray | null;
      if (c.k === "sym" && (m = /^(-?[\d.]+) \\ \\square \\ (-?[\d.]+)$/.exec(c.s.replace(/−/g, "-")))) { n++; const x = +m[1], y = +m[2]; expect(w.word, c.s).toBe(x < y ? "<" : x > y ? ">" : "="); }
      if (c.k === "def" && (m = /^The (largest|smallest) whole number x with x (<|>|≤|≥) (−?\d+)$/.exec(c.s))) {
        n++; const b = +m[3].replace("−", "-");
        const want = m[1] === "largest" ? (m[2] === "<" ? b - 1 : b) : (m[2] === ">" ? b + 1 : b);
        expect(+w.word.replace("−", "-"), c.s).toBe(want);
      }
      if (c.k === "def" && (m = /^The smallest whole number greater than (−?[\d.]+)$/.exec(c.s))) { n++; expect(+w.word.replace("−", "-"), c.s).toBe(Math.floor(+m[1].replace("−", "-")) + 1); }
    }));
    expect(n).toBeGreaterThanOrEqual(12);
  });
  it("BIDMAS answers follow the order of operations", () => {
    let n = 0;
    inTopic("numskills").forEach(w => w.clues.forEach(c => {
      if (c.k === "sym" && /\\times|\\div/.test(c.s) && /\(|\^|[+-]/.test(c.s) && c.tp === "ineq-bidmas") { n++; expect(ARITH(c.s), c.s).toBe(+w.word); }
    }));
    expect(n).toBeGreaterThanOrEqual(12);
  });
  it("estimates round each number to 1 s.f. first", () => {
    let n = 0;
    defs("numskills").forEach(({ w, s }) => {
      const m = /^Estimate (.+) by rounding each number to 1 s\.f\.$/.exec(s);
      if (!m) return;
      n++;
      const e = m[1].replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/[\d.]+/g, x => roundTo(x, { sf: 1 }));
      expect(evalExpr(e), s).toBe(+w.word);
    });
    expect(n).toBeGreaterThanOrEqual(8);
  });
  it("HCF or LCM problems: the first three are LCM, the rest HCF", () => {
    const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
    const rows: [string, "lcm" | "hcf"][] = [["12 minutes and the other every 18", "lcm"], ["packs of 6 and rulers in packs of 8", "lcm"], ["every 10 seconds and every 15", "lcm"],
      ["24 red and 36 blue", "hcf"], ["40 cm and 56 cm", "hcf"], ["30 boys and 45 girls", "hcf"]];
    rows.forEach(([frag, kind]) => {
      const r = defs("numskills").find(x => x.s.includes(frag))!;
      expect(r, frag).toBeTruthy();
      const [p, q] = frag.match(/\d+/g)!.map(Number);
      expect(+r.w.word, frag).toBe(kind === "lcm" ? (p * q) / gcd(p, q) : gcd(p, q));
      expect(r.w.clues.find(c => "s" in c && c.s === r.s)!.tp, frag).toBe("hcf-or-lcm");
    });
  });
});

describe("The topic menu", () => {
  const leaves = TOPIC_TREE.flatMap(leavesOf);
  it("every topic sits in the tree exactly once, under a strand and a subtopic", () => {
    expect([...leaves].sort()).toEqual([...LESSON_TOPICS].sort());
    expect(new Set(leaves).size).toBe(leaves.length);
    TOPIC_TREE.forEach(strand => (strand.children ?? []).forEach(sub => expect((sub.children ?? []).length, `${strand.id}/${sub.id}`).toBeGreaterThan(0)));
  });
  it("the national curriculum strands are all there", () => {
    expect(TOPIC_TREE.map(n => n.name)).toEqual(["Number", "Algebra", "Ratio and proportion", "Geometry and measures", "Probability", "Statistics"]);
  });
  it("units only list real topics, and a unit is nothing but a selection of them", () => {
    const units: string[] = [];
    const walk = (n: typeof UNIT_TREE[number]) => { units.push(n.id); (n.topics ?? []).forEach(t => expect(LESSON_TOPICS, n.id).toContain(t)); (n.children ?? []).forEach(walk); };
    UNIT_TREE.forEach(walk);
    expect(new Set(units).size).toBe(units.length);
  });
  it("every blend names real topics and sides that exist, and can fill a board", () => {
    BLENDS.forEach(b => {
      b.picks.forEach(p => expect(LESSON_TOPICS, b.id).toContain(p.id));
      expect(maxDistinct({ ...WHOLE_FILTER, topics: b.picks }), b.id).toBeGreaterThanOrEqual(BOARD_SIZE);
    });
  });
  it("every strand with topics can be taken whole, and its sides add up", () => {
    TOPIC_TREE.forEach(strand => {
      const ids = leavesOf(strand);
      const n = (sides: ("terms" | "questions")[]) => eligibleWords({ ...WHOLE_FILTER, topics: ids.map(id => ({ id, sides })) }).length;
      expect(n(["terms", "questions"]), strand.id).toBe(n(["terms"]) + n(["questions"]));
      expect(n(["terms", "questions"]), strand.id).toBeGreaterThan(0);
    });
  });
});

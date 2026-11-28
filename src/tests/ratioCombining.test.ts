import { describe, expect, it } from "vitest";
import { gcd, gcdAll } from "../shared";
import type { RatioTableData } from "../shared";
import { combineQuestion, drawSpec, genCombining, needsEveryGiven, solve, specFromInput, tableFor, COMBINE_POOLS, type CombineInput, type CombineSpec } from "../tools/Proportion/ratioCombining";
import { withSeededRandom } from "./seededRandom";

// An independent route to the answer: search for whole-number multipliers that make every shared part agree, then simplify.
const bruteJoined = (spec: CombineSpec): number[] => {
  const { givens, names } = spec;
  const search = (i: number, vals: Map<number, number>): Map<number, number> | null => {
    if (i === givens.length) return vals;
    const g = givens[i];
    for (let k = 1; k <= 120; k++) {
      const next = new Map(vals);
      const ok = [[g.a, g.x], [g.b, g.y]].every(([item, v]) => { const s = v * k; if (next.has(item) && next.get(item) !== s) return false; next.set(item, s); return true; });
      if (!ok) continue;
      const r = search(i + 1, next);
      if (r) return r;
    }
    return null;
  };
  const found = search(0, new Map());
  if (!found) throw new Error("no scaling found");
  return names.map((_, i) => found.get(i) as number);
};
const brute = (spec: CombineSpec): number[] => { const j = bruteJoined(spec), g = gcdAll(j); return j.map((v) => v / g); };
/** The parts asked for, in the order asked, each simplified on its own parts. */
const bruteAsked = (spec: CombineSpec): number[] => { const j = bruteJoined(spec), p = spec.order.map((i) => j[i]), g = gcdAll(p); return p.map((v) => v / g); };

const ask = (input: CombineInput, level: "level1" | "level2" | "level3") => combineQuestion(specFromInput(input), level);

describe("Combining Ratios: the acceptance set", () => {
  const L = ["A", "B", "C"], LD = ["A", "B", "C", "D"];
  const cases: [string, CombineInput, "level1" | "level2" | "level3", string][] = [
    ["L1 matches", { names: L, givens: [["A", "B", 3, 4], ["B", "C", 4, 7]] }, "level1", "3 : 4 : 7"],
    ["L1 matches", { names: L, givens: [["A", "B", 5, 2], ["B", "C", 2, 9]] }, "level1", "5 : 2 : 9"],
    ["L1 chain", { names: LD, givens: [["A", "B", 2, 3], ["B", "C", 3, 5], ["C", "D", 5, 7]] }, "level1", "2 : 3 : 5 : 7"],
    ["L1 unsimplified, needs simplifying", { names: L, givens: [["A", "B", 4, 6], ["B", "C", 6, 10]] }, "level1", "2 : 3 : 5"],
    ["L1 unsimplified, already simplest", { names: L, givens: [["A", "B", 4, 6], ["B", "C", 6, 5]] }, "level1", "4 : 6 : 5"],
    ["L1 sharing a letter", { names: LD, givens: [["B", "A", 3, 2], ["C", "B", 5, 3], ["B", "D", 3, 7]] }, "level1", "2 : 3 : 5 : 7"],
    ["L2 scale the first", { names: L, givens: [["A", "B", 5, 2], ["B", "C", 4, 5]] }, "level2", "10 : 4 : 5"],
    ["L2 scale the second", { names: L, givens: [["A", "B", 3, 4], ["B", "C", 2, 7]] }, "level2", "3 : 4 : 14"],
    ["L2 factor 3", { names: L, givens: [["A", "B", 2, 3], ["B", "C", 9, 4]] }, "level2", "6 : 9 : 4"],
    ["L2 chain, both ends scaled", { names: LD, givens: [["A", "B", 2, 3], ["B", "C", 6, 5], ["C", "D", 1, 4]] }, "level2", "4 : 6 : 5 : 20"],
    ["L2 chain, Harry's unsimplified middle", { names: LD, givens: [["A", "B", 2, 3], ["B", "C", 6, 10], ["C", "D", 5, 3]] }, "level2", "2 : 3 : 5 : 3"],
    ["L2 unsimplified middle", { names: L, givens: [["A", "B", 3, 4], ["B", "C", 8, 6]] }, "level2", "3 : 4 : 3"],
    ["L2 sharing a letter, one scaled", { names: LD, givens: [["B", "A", 3, 2], ["B", "C", 6, 5], ["D", "B", 7, 6]] }, "level2", "4 : 6 : 5 : 7"],
    ["L2 sharing a letter, two scaled (2 and 4 to 12)", { names: LD, givens: [["B", "A", 2, 3], ["C", "B", 5, 4], ["B", "D", 12, 7]] }, "level2", "18 : 12 : 15 : 7"],
    ["L3 coprime", { names: L, givens: [["A", "B", 2, 5], ["B", "C", 3, 4]] }, "level3", "6 : 15 : 20"],
    ["L3 coprime", { names: L, givens: [["A", "B", 3, 4], ["B", "C", 5, 7]] }, "level3", "15 : 20 : 28"],
    ["L3 coprime", { names: L, givens: [["A", "B", 5, 3], ["B", "C", 2, 9]] }, "level3", "10 : 6 : 27"],
    ["L3 chain cascade", { names: LD, givens: [["A", "B", 2, 3], ["B", "C", 4, 5], ["C", "D", 3, 7]] }, "level3", "8 : 12 : 15 : 35"],
    ["L3 sharing a letter, 2, 3, 5", { names: LD, givens: [["B", "A", 2, 3], ["C", "B", 1, 3], ["B", "D", 5, 4]] }, "level3", "45 : 30 : 10 : 24"],
    ["answer asked as B : C : A", { names: L, givens: [["A", "B", 2, 5], ["B", "C", 3, 4]], ask: ["B", "C", "A"] }, "level3", "15 : 20 : 6"],
    ["answer asked as C : B : A", { names: L, givens: [["A", "B", 5, 2], ["B", "C", 4, 5]], ask: ["C", "B", "A"] }, "level2", "5 : 4 : 10"],
    ["a given written the other way", { names: L, givens: [["B", "A", 2, 5], ["B", "C", 3, 4]] }, "level3", "15 : 6 : 8"],
    ["A : C from A : B and B : C, divided on its own", { names: L, givens: [["A", "B", 3, 4], ["B", "C", 8, 3]], ask: ["A", "C"] }, "level2", "2 : 1"],
    ["A : C from 2 : 5 and 3 : 4 (6 : 15 : 20 leaves 6 : 20, which divides by 2)", { names: L, givens: [["A", "B", 2, 5], ["B", "C", 3, 4]], ask: ["A", "C"] }, "level3", "3 : 10"],
    ["A : D from a chain", { names: LD, givens: [["A", "B", 2, 3], ["B", "C", 4, 5], ["C", "D", 3, 7]], ask: ["A", "D"] }, "level3", "8 : 35"],
    ["a context with its line, the first and last asked", { names: ["apples", "pears", "plums"], intro: "Fruit in a bowl.", givens: [["apples", "pears", 5, 6], ["pears", "plums", 3, 7]], ask: ["apples", "plums"] }, "level2", "5 : 14"],
    ["shared letter last in both", { names: L, givens: [["A", "C", 2, 3], ["B", "C", 5, 3]] }, "level1", "2 : 5 : 3"],
    ["shared letter last in both, scaled", { names: L, givens: [["A", "C", 3, 4], ["B", "C", 2, 5]] }, "level3", "15 : 8 : 20"],
  ];
  it.each(cases)("%s", (_label, input, level, answer) => {
    const q = ask(input, level);
    expect(q.answerLatex).toBe(answer);
    expect(brute(specFromInput(input))).toEqual(solve(specFromInput(input)).answer);
    expect(bruteAsked(specFromInput(input))).toEqual(solve(specFromInput(input)).asked);
    if (input.intro) expect(q.lines[0]).toBe(input.intro);
  });
});

describe("Combining Ratios: the table", () => {
  it("is headed with the answer's letters in the order asked and ends on the answer row", () => {
    const spec = specFromInput({ names: ["A", "B", "C"], givens: [["A", "B", 2, 5], ["B", "C", 3, 4]], ask: ["B", "C", "A"] });
    const sol = solve(spec), t = tableFor(spec, sol);
    expect(t.headers).toEqual(["B", "C", "A"]);
    expect(t.rows).toEqual([[ "5", " ", "2"], ["3", "4", " "], ["15", " ", "6"], ["15", "20", " "], ["15", "20", "6"]]);
    expect(t.ops).toEqual(["\\times 3", "\\times 5"]);
    expect(t.opts.spans).toEqual([[0, 2], [1, 3]]);
    expect(t.opts.emphasis).toEqual([4]);
  });
  it("with some parts asked for, the columns are those letters then the ones left out, and the last row is the asked parts on their own", () => {
    const spec = specFromInput({ names: ["A", "B", "C"], givens: [["A", "B", 2, 5], ["B", "C", 3, 4]], ask: ["A", "C"] });
    const t = tableFor(spec, solve(spec));
    expect(t.headers).toEqual(["A", "C", "B"]);
    expect(t.rows).toEqual([["2", " ", "5"], [" ", "4", "3"], ["6", " ", "15"], [" ", "20", "15"], ["6", "20", "15"], ["3", "10", " "]]);
    expect(t.ops).toEqual(["\\times 3", "\\times 5", "\\div 2"]);
    expect(t.opts.spans).toEqual([[0, 2], [1, 3], [4, 5]]);
    expect(t.opts.emphasis).toEqual([5]);
    // already in simplest form: no extra row, the asked cells are marked in the joined row
    const plain = specFromInput({ names: ["A", "B", "C"], givens: [["A", "B", 3, 4], ["B", "C", 4, 7]], ask: ["A", "C"] });
    const u = tableFor(plain, solve(plain));
    expect(u.rows).toEqual([["3", " ", "4"], [" ", "7", "4"], ["3", "7", "4"]]);
    expect(u.opts.emphasis).toEqual([]);
    expect(u.opts.marks).toContainEqual([2, 0]);
    expect(u.opts.marks).toContainEqual([2, 1]);
  });

  it("adds a simplified row with a divide arrow only when the joined ratio has a common factor", () => {
    const needs = tableFor(...(() => { const s = specFromInput({ names: ["A", "B", "C"], givens: [["A", "B", 4, 6], ["B", "C", 6, 10]] }); return [s, solve(s)] as const; })());
    expect(needs.rows).toEqual([["4", "6", " "], [" ", "6", "10"], ["4", "6", "10"], ["2", "3", "5"]]);
    expect(needs.ops).toEqual(["\\div 2"]);
    const no = tableFor(...(() => { const s = specFromInput({ names: ["A", "B", "C"], givens: [["A", "B", 4, 6], ["B", "C", 6, 5]] }); return [s, solve(s)] as const; })());
    expect(no.rows.length).toBe(3);
    expect(no.ops).toEqual([]);
  });
  it("gives one working step per row, and the last step shows the answer", () => {
    const q = ask({ names: ["A", "B", "C", "D"], givens: [["A", "B", 2, 3], ["B", "C", 4, 5], ["C", "D", 3, 7]] }, "level3");
    const last = q.working[q.working.length - 1].extra as RatioTableData;
    expect(q.working.length).toBe(last.rows.length);
    expect(last.rows[last.rows.length - 1]).toEqual(["8", "12", "15", "35"]);
    expect(last.emphasis).toEqual([last.rows.length - 1]);
  });
});

const CONFIGS = (["level1", "level2", "level3"] as const).flatMap((level) =>
  (["two", "chain", "star"] as const).flatMap((ratios) => (["letters", "context"] as const).flatMap((wording) => (["anyOrder", "lastFirst"] as const).flatMap((order) => (["allParts", "someParts"] as const).map((asked) => ({ level, ratios, wording, order, asked }))))));
const msvOf = (c: (typeof CONFIGS)[number]) => ({ two: c.ratios === "two", chain: c.ratios === "chain", star: c.ratios === "star", letters: c.wording === "letters", context: c.wording === "context", anyOrder: c.order === "anyOrder", lastFirst: c.order === "lastFirst", allParts: c.asked === "allParts", someParts: c.asked === "someParts" });

describe("Combining Ratios: every level and option setting", () => {
  it.each(CONFIGS)("%j draws questions that follow the brief", (c) => {
    withSeededRandom(2026 + CONFIGS.indexOf(c), () => {
      for (let i = 0; i < 80; i++) {
        const spec = drawSpec(c.level, msvOf(c));
        expect(spec, "a question can always be drawn").not.toBeNull();
        const s = spec as CombineSpec, sol = solve(s), n = s.names.length;
        const pairKeys = s.givens.map((g) => `${Math.min(g.x, g.y)}-${Math.max(g.x, g.y)}`);
        expect(new Set(pairKeys).size, `two given ratios are the same pair of numbers: ${pairKeys.join(" ")}`).toBe(s.givens.length);
        // the answer: by a second route, in simplest form, no calculator
        expect(sol.answer).toEqual(brute(s));
        expect(gcdAll(sol.answer)).toBe(1);
        expect(Math.max(...sol.joined)).toBeLessThanOrEqual(100);
        expect(sol.answer.every((v) => Number.isInteger(v) && v > 0)).toBe(true);
        expect(sol.asked, "the parts asked for, by a second route").toEqual(bruteAsked(s));
        expect(gcdAll(sol.asked)).toBe(1);
        expect(new Set(s.order).size).toBe(s.order.length);
        if (c.asked === "allParts") expect([...s.order].sort()).toEqual(Array.from({ length: n }, (_, k) => k));
        else {
          expect(s.order.length, "some of the letters").toBeGreaterThanOrEqual(2);
          expect(s.order.length).toBeLessThan(n);
          expect(needsEveryGiven(s), "every given ratio is needed").toBe(true);
          expect(new Set(sol.asked).size, "not 1 : 1").toBeGreaterThan(1);
          if (c.ratios === "two") expect(s.order.includes(sol.links[0]), "two ratios: the shared letter is the one left out").toBe(false);
        }
        expect(n).toBe(c.ratios === "two" ? 3 : 4);
        expect(s.givens.length).toBe(c.ratios === "two" ? 2 : 3);
        // the level: how much scaling
        const scaled = sol.factors.filter((f) => f > 1).length;
        if (c.level === "level1") expect(scaled).toBe(0);
        if (c.level === "level2") {
          expect(scaled).toBeGreaterThanOrEqual(1);
          if (c.ratios === "two") expect(scaled).toBe(1);
          if (c.ratios === "star") { expect(scaled).toBeLessThanOrEqual(2); expect(sol.factors.some((f) => f === 1)).toBe(true); }
          if (c.ratios === "chain") {
            const mid = s.givens.findIndex((g) => sol.links.includes(g.a) && sol.links.includes(g.b));
            expect(sol.factors[mid]).toBe(1);
          }
        }
        if (c.level === "level3") {
          if (c.ratios === "chain") expect(sol.factors.filter((f) => f > 1).length).toBeGreaterThanOrEqual(2);
          else expect(scaled).toBe(s.givens.length);
        }
        // simplest-form givens at Level 3; at most one written otherwise at Levels 1 and 2
        const unsimplified = s.givens.filter((g) => gcd(g.x, g.y) > 1).length;
        if (c.level === "level3") expect(unsimplified).toBe(0);
        s.givens.forEach((g) => { expect(g.x).toBeGreaterThan(0); expect(g.y).toBeGreaterThan(0); expect(Math.max(g.x, g.y)).toBeLessThanOrEqual(c.level === "level2" ? 24 : 12); });
        // order
        if (c.order === "lastFirst") {
          expect(s.order).toEqual([...s.order].sort((p, q) => p - q));
          if (c.asked === "allParts") expect(s.order).toEqual(Array.from({ length: n }, (_, k) => k));
          expect(s.givens[0]).toMatchObject({ a: 0, b: 1 });
          expect(s.givens[1]).toMatchObject({ a: 1, b: 2 });
        }
        // wording
        if (c.wording === "letters") expect(s.names).toEqual(["A", "B", "C", "D"].slice(0, n));
        else { expect(new Set(s.names).size).toBe(n); expect(s.intro, "a context has its line").toBeTruthy(); }
        // the table
        const t = tableFor(s, sol);
        if (c.asked === "allParts") expect(t.rows[t.rows.length - 1]).toEqual(s.order.map((k) => String(sol.answer[k])));
        else if (sol.askedG > 1) expect(t.rows[t.rows.length - 1].slice(0, s.order.length)).toEqual(sol.asked.map(String));
        else expect(t.rows[t.rows.length - 1].slice(0, s.order.length)).toEqual(s.order.map((k) => String(sol.joined[k])));
        expect(t.headers.length).toBe(n);
        expect(t.opts.spans?.length).toBe(t.ops.length);
        (t.opts.spans as [number, number][]).forEach(([from, to], k) => { expect(from).toBeLessThan(to); expect(to).toBeLessThan(t.rows.length); if (k) expect(to).toBeGreaterThanOrEqual((t.opts.spans as [number, number][])[k - 1][1]); });
        const q = combineQuestion(s, c.level);
        expect(q.working.length).toBe(t.rows.length);
        expect(q.lines.length).toBe(s.givens.length + 1 + (s.intro ? 1 : 0));
        expect(q.lines[q.lines.length - 1]).toMatch(/in its simplest form\.$/);
        expect(q.answerLatex).toBe(sol.asked.join(" : "));
      }
    });
  });

  it("the generator never has to fall back to its fixed question", () => {
    withSeededRandom(7, () => {
      for (const c of CONFIGS) for (let i = 0; i < 40; i++) expect((genCombining(c.level, msvOf(c)) as { _fallback?: boolean })._fallback).toBeUndefined();
    });
  });

  it("at the default options each level can fill a 30-question worksheet with different questions", () => {
    withSeededRandom(11, () => {
      for (const level of ["level1", "level2", "level3"] as const) {
        const seen = new Set<string>();
        for (let i = 0; i < 400; i++) { const q = genCombining(level); seen.add(q.lines.join("|") + q.answer); }
        expect(seen.size, level).toBeGreaterThan(60);
      }
    });
  });

  it("Any Order mixes the order, and writes some givens unsimplified at Levels 1 and 2 (with some answers that need no simplifying)", () => {
    withSeededRandom(13, () => {
      for (const level of ["level1", "level2"] as const) {
        let natural = 0, unsimplified = 0, unsimplifiedButSimplest = 0, simplified = 0;
        const N = 600;
        for (let i = 0; i < N; i++) {
          const s = drawSpec(level) as CombineSpec, sol = solve(s);
          if (s.order.every((k, j) => k === j)) natural++;
          const u = s.givens.some((g) => gcd(g.x, g.y) > 1);
          if (u) { unsimplified++; if (sol.g === 1) unsimplifiedButSimplest++; }
          if (sol.g > 1) simplified++;
        }
        expect(natural / N, level).toBeLessThan(0.3);
        expect(unsimplified / N, level).toBeGreaterThan(0.1);
        expect(unsimplified / N, level).toBeLessThan(0.5);
        expect(simplified, level).toBeGreaterThan(0);
        expect(unsimplifiedButSimplest, level).toBeGreaterThan(0);
      }
    });
  });

  it("the ratio shapes can be ticked together, and a mixed set has all three", () => {
    withSeededRandom(17, () => {
      const all = { two: true, chain: true, star: true, letters: true, context: false, anyOrder: true, lastFirst: false };
      let two = 0, chain = 0, star = 0;
      const N = 600;
      for (let i = 0; i < N; i++) {
        const s = drawSpec("level2", all) as CombineSpec, links = solve(s).links;
        if (s.names.length === 3) two++; else if (links.length === 2) chain++; else star++;
      }
      for (const [name, n] of [["two", two], ["chain", chain], ["star", star]] as const) expect(n / N, name).toBeGreaterThan(0.2);
    });
  });

  it("with the default options only two ratios are drawn, and the Ratios group is not single-choice", () => {
    expect(COMBINE_POOLS[0].key).toBe("ratios");
    expect(COMBINE_POOLS[0].exclusive).toBeUndefined();
    withSeededRandom(19, () => { for (let i = 0; i < 100; i++) expect((drawSpec("level1") as CombineSpec).names.length).toBe(3); });
  });

  it("Parts Asked For can be ticked together, and a mixed set has both kinds; the default is all the parts", () => {
    withSeededRandom(23, () => {
      const both = { two: true, chain: false, star: false, letters: true, context: false, anyOrder: true, lastFirst: false, allParts: true, someParts: true };
      let some = 0;
      const N = 400;
      for (let i = 0; i < N; i++) if ((drawSpec("level2", both) as CombineSpec).order.length < 3) some++;
      expect(some / N).toBeGreaterThan(0.3);
      expect(some / N).toBeLessThan(0.7);
      for (let i = 0; i < 100; i++) expect((drawSpec("level2") as CombineSpec).order.length).toBe(3);
    });
  });

  it("offers the four option groups, one default each", () => {
    expect(COMBINE_POOLS.map((p) => p.key)).toEqual(["ratios", "wording", "order", "askedParts"]);
    COMBINE_POOLS.forEach((p) => expect(p.options.filter((o) => o.defaultActive).length).toBe(1));
  });
});

describe("Combining Ratios: the deck builder", () => {
  it("makes a fixed question with the tool's own working, a picture line per table row", async () => {
    const { Q } = await import("../decks/builder");
    const q = Q.ratioCombine("cr-test", "level3", { names: ["A", "B", "C"], givens: [["A", "B", 2, 5], ["B", "C", 3, 4]] });
    expect(q.question).toEqual(["A : B = $2 : 5$", "B : C = $3 : 4$", "Write A : B : C in its simplest form."]);
    expect(q.answer).toEqual(["$6 : 15 : 20$"]);
    expect(q.explanation.length).toBe(5);
    expect(q.explanation.every((l) => l.includes("@ratiotable "))).toBe(true);
    expect(q.explanation[2]).toContain("3 and 5 both go into 15");
  });
  it("refuses a question whose answer would not be in simplest form, or that has no shared letter", async () => {
    const { Q } = await import("../decks/builder");
    expect(() => Q.ratioCombine("cr-bad", "level1", { names: ["A", "B", "C"], givens: [["A", "B", 2, 3], ["A", "C", 5, 7]] })).not.toThrow();      // shares A: fine
    expect(() => Q.ratioCombine("cr-bad2", "level1", { names: ["A", "B", "C", "D"], givens: [["A", "B", 2, 3], ["C", "D", 5, 7]] })).toThrow();      // no shared letter
    expect(() => Q.ratioCombine("cr-bad3", "level1", { names: ["A", "B", "C"], givens: [["A", "B", 2, 3], ["B", "D", 5, 7]] })).toThrow();           // an unknown item
  });
});

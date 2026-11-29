import { describe, expect, it } from "vitest";
import { gcd, gcdAll } from "../shared";
import { Q } from "../decks/builder";
import { solve, specFromInput, type CombineSpec } from "../tools/Proportion/ratioCombining";
import { ALL_SETS, type SetQ } from "../../specs/decks/combining-ratios-sets";

// The answer by a second route: search for whole-number multipliers that make every shared part agree, then simplify.
const bruteAsked = (spec: CombineSpec): number[] => {
  const search = (i: number, vals: Map<number, number>): Map<number, number> | null => {
    if (i === spec.givens.length) return vals;
    const g = spec.givens[i];
    for (let k = 1; k <= 120; k++) {
      const next = new Map(vals);
      const ok = ([[g.a, g.x], [g.b, g.y]] as [number, number][]).every(([item, v]) => { const s = v * k; if (next.has(item) && next.get(item) !== s) return false; next.set(item, s); return true; });
      const r = ok ? search(i + 1, next) : null;
      if (r) return r;
    }
    return null;
  };
  const found = search(0, new Map());
  if (!found) throw new Error("no scaling found");
  const joined = spec.names.map((_, i) => found.get(i) as number);
  const parts = spec.order.map((i) => joined[i]), g = gcdAll(parts);
  return parts.map((v) => v / g);          // the parts asked for, in the order asked, in their own simplest form
};

const all: [string, SetQ][] = Object.entries(ALL_SETS).flatMap(([name, qs]) => qs.map((q) => [name, q] as [string, SetQ]));
const asked = (sol: ReturnType<typeof solve>) => sol.asked.join(" : ");

describe("the Combining ratios deck: every fixed question", () => {
  it.each(all)("%s %s is right by two routes and by the tool's own builder", (_set, q) => {
    const spec = specFromInput(q.input);
    const sol = solve(spec);
    expect(bruteAsked(spec).join(" : "), "by brute force").toBe(q.answer);
    expect(asked(sol), "by the tool").toBe(q.answer);
    expect(gcdAll(sol.answer)).toBe(1);
    expect(Math.max(...sol.joined), "no calculator").toBeLessThanOrEqual(100);
    const built = Q.ratioCombine(q.id, q.level, q.input);        // also checks the answer against every given ratio and for simplest form
    expect(built.answer).toEqual([`$${q.answer}$`]);
    expect(built.question[built.question.length - 1]).toMatch(/in its simplest form\.$/);
    const short = Q.ratioCombine(q.id, q.level, q.input, { short: true });         // book work: "simplest form" is said once, above the grid
    expect(short.question[short.question.length - 1]).toBe(`Write ${spec.order.map((i) => spec.names[i]).join(" : ")}.`);
    expect(q.id).toMatch(/^[a-z0-9-]+$/);
  });

  it("each set has at least five questions, and every answer within a set is different", () => {
    for (const [name, qs] of Object.entries(ALL_SETS)) {
      if (name.startsWith("SET")) expect(qs.length, name).toBeGreaterThanOrEqual(5);
      expect(new Set(qs.map((q) => q.answer)).size, `${name}: an answer repeats`).toBe(qs.length);
    }
  });

  it("no pair of ratios is asked twice anywhere in the deck", () => {
    const seen = new Map<string, string>();
    for (const [, q] of all) {
      const key = q.input.givens.map(([, , x, y]) => `${Math.min(x, y)}-${Math.max(x, y)}`).sort().join("|") + "|" + q.input.names.length;
      expect(seen.has(key), `${q.id} repeats the ratios of ${seen.get(key)}`).toBe(false);
      seen.set(key, q.id);
    }
  });

  it("each set is on its level: nothing to scale, one ratio scaled, then every ratio scaled; the stretch is the last question", () => {
    for (const q of ALL_SETS.SET1) expect(solve(specFromInput(q.input)).factors.every((f) => f === 1), q.id).toBe(true);
    for (const q of ALL_SETS.SET2.filter((x) => x.input.names.length === 3)) expect(solve(specFromInput(q.input)).factors.filter((f) => f > 1).length, q.id).toBe(1);
    for (const q of ALL_SETS.SET3.filter((x) => x.input.names.length === 3)) {
      const sol = solve(specFromInput(q.input));
      expect(sol.factors.every((f) => f > 1), q.id).toBe(true);
      q.input.givens.forEach(([, , x, y]) => expect(gcd(x, y), `${q.id}: Level 3 givens are in simplest form`).toBe(1));
    }
    for (const qs of Object.values(ALL_SETS)) {
      const last = qs[qs.length - 1], rest = qs.slice(0, -1);
      expect(last.input.names.length, `${last.id}: the last question is three ratios`).toBe(4);
      rest.forEach((q) => expect(q.input.names.length, q.id).toBe(3));
    }
  });

  it("the traps give a different answer from the right one", () => {
    for (const [, q] of all) {
      const spec = specFromInput(q.input), sol = solve(spec), right = asked(sol);
      const natural = sol.answer.join(" : ");        // the whole joined ratio in the natural order
      if (q.trap === "combine-stack") {
        // the ratios one after the other, with the shared part written twice
        const stacked = spec.givens.map((g) => `${g.x} : ${g.y}`).join(" : ");
        expect(stacked, q.id).not.toBe(right);
      }
      if (q.trap === "combine-order") {
        expect(natural, `${q.id}: asked in a different order, so the natural order is wrong`).not.toBe(right);
        expect([...spec.order]).not.toEqual(spec.names.map((_, i) => i));
      }
      if (q.trap === "combine-not-simplest") {
        const g = spec.order.length < spec.names.length ? sol.askedG : sol.g;
        expect(g, `${q.id}: what is asked for must divide`).toBeGreaterThan(1);
        const parts = spec.order.map((i) => sol.joined[i]).join(" : ");
        expect(parts, `${q.id}: left undivided, it is a different answer`).not.toBe(right);
      }
      if (q.trap === "combine-skip-middle") {
        // the letters asked for taken straight from the first given ratio each appears in, before the shared part matches
        expect(spec.order.length, `${q.id}: some of the parts asked for`).toBeLessThan(spec.names.length);
        const straight = spec.order.map((item) => { const g = spec.givens.find((x) => x.a === item || x.b === item)!; return g.a === item ? g.x : g.y; });
        const d = gcdAll(straight);
        expect(straight.map((v) => v / d).join(" : "), `${q.id}: skipping the matching lands on the right answer by chance`).not.toBe(right);
      }
      if (q.trap === "combine-add-gap" || q.trap === "ratio-one-part") {
        // one ratio scaled: adding the gap, or changing only the shared part, does not give the answer
        const i = sol.factors.findIndex((f) => f > 1);
        expect(i, `${q.id}: one ratio is scaled`).toBeGreaterThanOrEqual(0);
        const g = spec.givens[i], shared = sol.links[0], f = sol.factors[i];
        const sv = g.a === shared ? g.x : g.y, ov = g.a === shared ? g.y : g.x;
        const target = sv * f;
        const addGap = ov + (target - sv), oneOnly = ov;
        expect(addGap, `${q.id}: adding the gap lands on the right number by chance`).not.toBe(ov * f);
        expect(oneOnly, `${q.id}: changing only the shared part lands on the right number by chance`).not.toBe(ov * f);
      }
      if (q.trap === "combine-own-factor" || q.trap === "combine-same-factor") {
        const [g1, g2] = spec.givens, link = sol.links[0];
        const s1 = g1.a === link ? g1.x : g1.y, s2 = g2.a === link ? g2.x : g2.y;
        expect(s1, `${q.id}: the shared parts must differ`).not.toBe(s2);
        expect(s1 * s1, `${q.id}: scaling each by its own shared part would leave them matching`).not.toBe(s2 * s2);
        expect(gcd(s1, s2), `${q.id}: the shared parts have no common factor`).toBe(1);
      }
    }
  });
});

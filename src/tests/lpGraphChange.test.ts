// Reasoning Level 2 of Graphical LP, "change" (lpGraphChangeGen.ts, buildChange in lpGraphSolve.ts): the changed problem is sound, its optimum is re-derived by a scan of a fine grid (an
// independent route), the optimum really moves, each kind of change is what it says, and the working and the ghost line behave. Seeded draws, so no chance failures.
import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import katex from "katex";
import { generateChange } from "../shared/decision/lpGraphChangeGen";
import { generateReason } from "../shared/decision/lpGraphReasonGen";
import { solveReason } from "../shared/decision/lpGraphSolve";
import { usable } from "../shared/decision/lpGraphGen";
import { countsOk, inRegion, toNum } from "../shared/decision/lpGraph";
import type { GLine, Objective } from "../shared/decision/lpGraph";
import LpGraphPicture from "../shared/decision/LpGraphPicture";
import { fr } from "../shared/decision/dim";
import type { DecisionProblem } from "../shared/decision/types";
import { withSeededRandom } from "./seededRandom";

type Chg = Extract<NonNullable<ReturnType<typeof generateChange>["data"]["reason"]>, { type: "change" }>;
const gen = (types = "objective,limit,added", start = "diagram,bare", shading = "out", show?: string) => generateChange({ start: start.split(","), shading: shading.split(","), types: types.split(","), show });
const SEEDS = Array.from({ length: 80 }, (_, i) => 1100 + i * 6197);
const draws = (types?: string, start?: string) => SEEDS.map((s) => withSeededRandom(s, () => gen(types, start)));
const chg = (q: ReturnType<typeof gen>): Chg => q.data.reason as Chg;
const problem = (q: ReturnType<typeof gen>): DecisionProblem => ({ kind: "reason", level: 2, gx: q.data, prompt: q.prompt, answer: { text: q.answerText } });

/** the best value over a fine grid of the region (plain loops) and where; for a maximise with positive or negative coefficients */
function scan(lines: readonly GLine[], o: Objective, xMax: number, yMax: number): number {
  let top = -Infinity;
  for (let i = 0; i <= xMax * 8; i++) for (let j = 0; j <= yMax * 8; j++) {
    if (!inRegion(lines, [fr(i, 8), fr(j, 8)])) continue;
    top = Math.max(top, o.p * (i / 8) + o.q * (j / 8));
  }
  return top;
}

describe("the changed problem", () => {
  for (const how of ["objective", "limit", "added"] as const) {
    it(`${how}: both problems are sound, each has a single best corner, and the optimum moves`, () => {
      for (const q of draws(how)) {
        const c = chg(q), d = q.data;
        expect(c.how).toBe(how);
        expect(countsOk(d.lines)).toBe(true);
        expect(usable(d.lines, how === "added" && d.lines.some((l) => l.a === 0 || l.b === 0) ? 2 : 1)).toBe(true);
        expect(usable(c.before.lines, 1)).toBe(true);
        expect(`${d.best}`).not.toBe(`${c.before.best}`);
        expect(toNum(d.value!)).toBeGreaterThan(0);
        expect(d.obj!.sense).toBe("max"); expect(c.before.obj.sense).toBe("max");
      }
    });
  }
  it("the optimum of the changed problem, and of the original, equal a scan of a fine grid (an independent route)", () => {
    for (const q of draws().slice(0, 40)) {
      const c = chg(q), d = q.data, o = d.obj!;
      const gap = (Math.abs(o.p) + Math.abs(o.q)) / 8 + 1e-9;
      const top = scan(d.lines, o, d.win.xMax, d.win.yMax);
      expect(top).toBeLessThanOrEqual(toNum(d.value!) + 1e-9); expect(toNum(d.value!) - top).toBeLessThanOrEqual(gap);
      const o0 = c.before.obj, top0 = scan(c.before.lines, o0, d.win.xMax, d.win.yMax), gap0 = (o0.p + o0.q) / 8 + 1e-9;
      expect(top0).toBeLessThanOrEqual(toNum(c.before.value) + 1e-9); expect(toNum(c.before.value) - top0).toBeLessThanOrEqual(gap0);
    }
  });
  it("Objective Changes: the same lines and a different objective", () => {
    for (const q of draws("objective")) { const c = chg(q); expect(q.data.lines).toEqual(c.before.lines); expect(q.data.obj).not.toEqual(c.before.obj); }
  });
  it("A Limit Changes: one line moves to a parallel line with whole intercepts, by one or two steps, and the old line is kept to be ghosted", () => {
    for (const q of draws("limit")) {
      const c = chg(q), d = q.data;
      const diff = d.lines.map((l, k) => (l.c !== c.before.lines[k].c ? k : -1)).filter((k) => k >= 0);
      expect(diff).toEqual([c.index]);
      const now = d.lines[c.index!], was = c.was!;
      expect(c.before.lines[c.index!]).toEqual(was);
      expect([now.a, now.b, now.op]).toEqual([was.a, was.b, was.op]);
      const step = was.a * was.b;
      expect(Math.abs((now.c - was.c) % step)).toBe(0);
      expect(Math.abs(now.c - was.c)).toBeLessThanOrEqual(2 * step);
      expect(now.c % now.a).toBe(0); expect(now.c % now.b).toBe(0);
      expect(now.c).toBeGreaterThanOrEqual(Math.max(now.a, now.b));
    }
  });
  it("A Limit Is Added: the new ≤ line cuts off the old optimum (plain arithmetic)", () => {
    for (const q of draws("added")) {
      const c = chg(q), d = q.data;
      expect(d.lines).toHaveLength(c.before.lines.length + 1);
      expect(d.lines.slice(0, -1)).toEqual(c.before.lines);
      const extra = d.lines[d.lines.length - 1];
      expect(extra.op).toBe("≤");
      expect(extra.a * toNum(c.before.best[0]) + extra.b * toNum(c.before.best[1])).toBeGreaterThan(extra.c);
    }
  });
});

describe("the question", () => {
  it("gives the original optimum and the change, and asks for the new optimum and whether it moves", () => {
    for (const q of draws()) {
      const c = chg(q);
      expect(q.prompt).toContain("The optimum is at $(");
      expect(q.prompt).toMatch(/Find the new optimum\. Does the optimal point move\?$/);
      if (c.how === "objective") expect(q.prompt).toMatch(/The objective changes to \$P=/);
      if (c.how === "limit") expect(q.prompt).toMatch(/The constraint \$[^$]+\$ changes to \$/);
      if (c.how === "added") expect(q.prompt).toMatch(/A new constraint, \$[^$]+\$, is added\./);
      if (q.data.start === "inequalities") expect(q.prompt).toMatch(/^Maximise \$P=[^$]+\$ subject to /);
      else expect(q.prompt).toMatch(/^The graph shows the feasible region/);
    }
    expect(new Set(draws().map((q) => q.data.start))).toEqual(new Set(["diagram", "inequalities"]));
  });
  it("Level 2 is always a change and Level 1 never is (no higher level draws a lower question)", () => {
    for (const s of SEEDS.slice(0, 40)) {
      expect(withSeededRandom(s, () => generateReason(2, { start: ["diagram", "bare", "story"], shading: ["out"], types: ["redundant", "binding"] })).data.reason!.type).toBe("change");
      expect(withSeededRandom(s, () => generateReason(1, { start: ["diagram", "bare"], shading: ["out"], types: ["redundant", "binding"], changes: ["objective", "limit", "added"] })).data.reason!.type).not.toBe("change");
    }
  });
  it("Shading and Working Shown are display only; replays from a seed; a fixed fall-back is almost never needed", () => {
    for (const s of SEEDS.slice(0, 30)) {
      const a = withSeededRandom(s, () => gen(undefined, undefined, "out", "full")), b = withSeededRandom(s, () => gen(undefined, undefined, "in", "answer"));
      expect(a.prompt).toBe(b.prompt); expect(a.data.lines).toEqual(b.data.lines);
      expect(JSON.stringify(withSeededRandom(s, () => gen()))).toBe(JSON.stringify(withSeededRandom(s, () => gen())));
    }
    const used = draws().filter((q) => chg(q).before.lines.length === 2 && chg(q).before.lines[0].a === 5 && chg(q).before.lines[0].c === 50).length;
    expect(used).toBeLessThanOrEqual(1);
  });
  it("a 30-question worksheet is nearly all different", () => {
    expect(new Set(withSeededRandom(5, () => Array.from({ length: 30 }, () => gen(undefined, "bare").prompt))).size).toBeGreaterThanOrEqual(27);
  });
});

describe("the working", () => {
  it("starts on the original optimum, shows the change, tests the old optimum, solves the changed problem, and ends on the comparison", () => {
    for (const q of draws().slice(0, 40)) {
      const steps = solveReason(problem(q)), c = chg(q);
      expect(steps[0].caption).toMatch(/original problem/);
      expect(steps[0].gxView!.version).toBe("before");
      expect(steps[1].gxView!.version).toBe("after");
      expect(steps[steps.length - 1].caption).toMatch(/Compare/);
      expect(steps[steps.length - 1].gxView!.mark).toBe(true);
      const all = steps[steps.length - 1].gxView!.rows;
      expect(all.some((r) => r.t.includes("\\begin{array}"))).toBe(true);
      expect(all.some((r) => /moves from/.test(r.t))).toBe(true);
      expect(all.some((r) => r.k === "result")).toBe(true);
      // the old line is ghosted only for a changed limit
      expect(steps.slice(1).every((s) => !!s.gxView!.ghost === (c.how === "limit"))).toBe(true);
      for (let i = 1; i < steps.length; i++) expect(steps[i].gxView!.rows.length).toBe(steps[i - 1].gxView!.rows.length + steps[i].gxView!.fresh);
    }
  });
  it("the old-optimum test agrees with plain arithmetic", () => {
    for (const q of draws("limit,added").slice(0, 40)) {
      const c = chg(q), line = q.data.lines[c.index!];
      const ok = line.a * toNum(c.before.best[0]) + line.b * toNum(c.before.best[1]) <= line.c;
      const text = solveReason(problem(q)).flatMap((s) => s.gxView!.rows).map((r) => r.t).join(" ");
      expect(text).toContain(ok ? "still satisfies the constraint" : "breaks the constraint");
      if (c.how === "added") expect(ok).toBe(false);
    }
  });
  it("every TeX row and every $…$ in a caption or the prompt renders in KaTeX", () => {
    for (const q of draws().slice(0, 40)) {
      for (const st of solveReason(problem(q))) {
        const texts = [...st.caption.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
        for (const r of st.gxView!.rows) { if (r.k === "tex" || r.k === "result") texts.push(r.t); else texts.push(...[...r.t.matchAll(/\$([^$]+)\$/g)].map((m) => m[1])); }
        for (const t of texts) expect(() => katex.renderToString(t, { throwOnError: true })).not.toThrow();
      }
      for (const m of [...q.prompt.matchAll(/\$([^$]+)\$/g)]) expect(() => katex.renderToString(m[1], { throwOnError: true })).not.toThrow();
    }
  });
  it("Working Shown keeps the answer (the comparison), and the corner step with Answer And Vertices", () => {
    for (const s of SEEDS.slice(0, 20)) {
      const a = withSeededRandom(s, () => gen(undefined, undefined, "out", "answer")), v = withSeededRandom(s, () => gen(undefined, undefined, "out", "vertices"));
      expect(solveReason(problem(a))).toHaveLength(1);
      expect(solveReason(problem(a))[0].caption).toMatch(/Compare/);
      const vs = solveReason(problem(v));
      expect(vs).toHaveLength(2);
      expect(vs[0].gxView!.tag).toBe("corners");
    }
  });
});

describe("the ghost line in the picture", () => {
  const A: GLine = { a: 5, b: 6, op: "≤", c: 60 }, W: GLine = { a: 5, b: 6, op: "≤", c: 30 }, B: GLine = { a: 2, b: 4, op: "≤", c: 25 };
  const html = (v: Parameters<typeof LpGraphPicture>[0]["view"]) => renderToStaticMarkup(createElement(LpGraphPicture, { view: v }));
  it("draws the old line faint and dashed with a 'was' entry in the key, and nothing when there is no ghost", () => {
    const g = html({ lines: [A, B], ghost: [W], keySlots: 3 });
    expect(g).toContain("data-ghost=\"0\""); expect(g).toContain("data-ghost-key"); expect(g).toContain("was");
    expect(g).toContain("5x + 6y ≤ 30");
    const n = html({ lines: [A, B], keySlots: 3 });
    expect(n).not.toContain("data-ghost");
  });
  it("keeps one size when the number of lines or the ghost changes, if the key slots are given", () => {
    const box = (v: Parameters<typeof LpGraphPicture>[0]["view"]) => html(v).match(/viewBox="[^"]+"/)![0];
    expect(new Set([box({ lines: [A, B], keySlots: 4 }), box({ lines: [A, B, { a: 1, b: 0, op: "≤", c: 4 }], keySlots: 4 }), box({ lines: [A, B], ghost: [W], keySlots: 4 })]).size).toBe(1);
  });
});

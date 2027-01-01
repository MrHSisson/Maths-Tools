// Reasoning, Level 1 of Graphical LP (lpGraphReasonGen.ts, buildReason and the binding step in lpGraphSolve.ts): a redundant line really never touches the region (checked with plain
// numbers, and by removing it), its proof is true arithmetic, and the binding answer matches plain arithmetic. Seeded draws, so no chance failures.
import { describe, it, expect } from "vitest";
import katex from "katex";
import { generateReason } from "../shared/decision/lpGraphReasonGen";
import { solveReason } from "../shared/decision/lpGraphSolve";
import { countsOk, regionVertices, toNum } from "../shared/decision/lpGraph";
import type { GLine } from "../shared/decision/lpGraph";
import type { DecisionProblem } from "../shared/decision/types";
import { withSeededRandom } from "./seededRandom";

const gen = (types = "redundant,binding", start = "diagram,bare,story", shading = "out", show?: string) => generateReason(1, { start: start.split(","), shading: shading.split(","), types: types.split(","), show });
const SEEDS = Array.from({ length: 100 }, (_, i) => 700 + i * 5279);
const draws = (types?: string, start?: string) => SEEDS.map((s) => withSeededRandom(s, () => gen(types, start)));
const problem = (q: ReturnType<typeof gen>): DecisionProblem => ({ kind: "reason", level: 1, gx: q.data, prompt: q.prompt, answer: { text: q.answerText } });
const key = (ls: readonly GLine[]) => regionVertices(ls).map((v) => `${v[0]}|${v[1]}`).sort().join(";");

const fmtSlack = (v: number): string => {
  if (Math.abs(v * 10000 - Math.round(v * 10000)) < 1e-6) return String(+v.toFixed(4));
  for (let d = 2; d < 1000; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return `${Math.round(v * d)}/${d}`;
  return String(v);
};
describe("a redundant constraint", () => {
  it("is one extra line: removing it leaves the region exactly as it was, and removing any other line changes it", () => {
    for (const q of draws("redundant")) {
      const d = q.data, r = d.reason as { type: "redundant"; index: number };
      expect(r.type).toBe("redundant");
      const without = d.lines.filter((_, k) => k !== r.index);
      expect(key(without)).toBe(key(d.lines));
      expect(d.vertices.map((v) => `${v[0]}|${v[1]}`).sort().join(";")).toBe(key(without));
      d.lines.forEach((_, k) => { if (k !== r.index) expect(key(d.lines.filter((__, j) => j !== k))).not.toBe(key(d.lines)); });
    }
  });
  it("never touches the region: every corner is strictly inside it (plain numbers), and it is a ≤ line with whole intercepts", () => {
    for (const q of draws("redundant")) {
      const d = q.data, l = d.lines[(d.reason as { index: number }).index];
      expect(l.op).toBe("≤");
      for (const v of d.vertices) expect(l.a * toNum(v[0]) + l.b * toNum(v[1])).toBeLessThan(l.c);
      if (l.a !== 0) expect(l.c % l.a).toBe(0);
      if (l.b !== 0) expect(l.c % l.b).toBe(0);
    }
  });
  it("has three constraints at most, within the counting rule; the other lines are the usual Level 1 sloped ≤ lines; a limit is not smaller than its coefficients", () => {
    for (const q of draws("redundant")) {
      const d = q.data, idx = (d.reason as { index: number }).index;
      expect(d.lines).toHaveLength(3);
      expect(countsOk(d.lines)).toBe(true);
      d.lines.forEach((l, k) => { if (k !== idx) { expect(l.op).toBe("≤"); expect(l.a).toBeGreaterThan(0); expect(l.b).toBeGreaterThan(0); } });
      for (const l of d.lines) if (l.a !== 0 && l.b !== 0) expect(l.c).toBeGreaterThanOrEqual(Math.max(l.a, l.b));
    }
  });
  it("the proof is true arithmetic: an implied bound, a looser sum of two lines, or a looser parallel line", () => {
    const seen = new Set<string>();
    for (const q of draws("redundant")) {
      const d = q.data, r = d.reason as { index: number; proof: { how: string } & Record<string, unknown> };
      const red = d.lines[r.index];
      seen.add(r.proof.how);
      if (r.proof.how === "bound") {
        const p = r.proof as unknown as { axis: "x" | "y"; via: number };
        const v = d.lines[p.via];
        expect(p.via).not.toBe(r.index);
        // the redundant line is x ≤ A (or y ≤ B), and the other line gives x ≤ c/a (with y ≥ 0)
        if (p.axis === "x") { expect(red.b).toBe(0); expect(v.c / v.a).toBeLessThan(red.c); } else { expect(red.a).toBe(0); expect(v.c / v.b).toBeLessThan(red.c); }
      } else if (r.proof.how === "sum") {
        const p = r.proof as unknown as { parts: [[number, number], [number, number]]; sum: { a: number; b: number; c: number } };
        const [[m1, i], [m2, j]] = p.parts, A = d.lines[i], B = d.lines[j];
        expect(i).not.toBe(r.index); expect(j).not.toBe(r.index); expect(i).not.toBe(j);
        expect(p.sum).toEqual({ a: m1 * A.a + m2 * B.a, b: m1 * A.b + m2 * B.b, c: m1 * A.c + m2 * B.c });
        expect(red.a).toBe(p.sum.a); expect(red.b).toBe(p.sum.b); expect(red.c).toBeGreaterThan(p.sum.c);
      } else {
        const p = r.proof as unknown as { of: number };
        const v = d.lines[p.of];
        expect(p.of).not.toBe(r.index);
        expect(red.a * v.b).toBe(red.b * v.a); // parallel
        expect(red.c / red.a).toBeGreaterThan(v.c / v.a);
      }
    }
    expect([...seen].sort()).toEqual(["bound", "parallel", "sum"]);
  });
  it("the question says one constraint is redundant and asks which and why; a situation has one sentence per line", () => {
    for (const q of draws("redundant")) {
      expect(q.prompt).toMatch(/redundant/);
      expect(q.prompt).toMatch(/why/);
      if (q.data.start === "situation") { expect(q.data.sentences).toHaveLength(3); for (const s of q.data.sentences!) expect(q.prompt).toContain(s); }
      if (q.data.start === "inequalities") expect(q.prompt.split("\\le").length - 1).toBeGreaterThanOrEqual(3);
    }
    const starts = new Set(draws("redundant").map((q) => q.data.start));
    expect([...starts].sort()).toEqual(["diagram", "inequalities", "situation"]);
  });
  it("the working ends on the redundant constraint, and every TeX row and caption renders", () => {
    for (const q of draws("redundant").slice(0, 40)) {
      const steps = solveReason(problem(q));
      expect(steps[steps.length - 1].caption).toMatch(/is redundant/);
      const last = steps[steps.length - 1].gxView!;
      expect(last.rows.some((r) => r.k === "result")).toBe(true);
      for (const st of steps) {
        const texts = [...st.caption.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
        for (const r of st.gxView!.rows) { if (r.k === "tex" || r.k === "result") texts.push(r.t); else texts.push(...[...r.t.matchAll(/\$([^$]+)\$/g)].map((m) => m[1])); }
        for (const t of texts) expect(() => katex.renderToString(t, { throwOnError: true })).not.toThrow();
      }
    }
  });
  it("a fixed fall-back question is almost never needed", () => {
    const used = draws("redundant").filter((q) => q.data.lines.length === 3 && q.data.lines[0].a === 2 && q.data.lines[0].c === 24 && q.data.lines[1].a === 4 && q.data.lines[2].c === 14).length;
    expect(used).toBeLessThanOrEqual(1);
  });
});

describe("binding constraints", () => {
  it("a Level 1 maximise, with at least one limit used up and at least one with slack, and the answer agrees with plain arithmetic", () => {
    for (const q of draws("binding")) {
      const d = q.data;
      expect(d.reason).toEqual({ type: "binding" });
      expect(d.obj!.sense).toBe("max"); expect(d.obj!.p).toBeGreaterThan(0); expect(d.obj!.q).toBeGreaterThan(0);
      const x = toNum(d.best![0]), y = toNum(d.best![1]);
      const tight = d.lines.map((l) => Math.abs(l.a * x + l.b * y - l.c) < 1e-9);
      expect(tight.some(Boolean)).toBe(true);
      expect(tight.some((t) => !t)).toBe(true);
      expect(q.prompt).toMatch(/binding|used up/);
      d.lines.forEach((l, k) => { const name = "ABCDEF"[k]; expect(q.answerText).toContain(tight[k] ? `${name} is binding` : `${name} has slack ${fmtSlack(l.c - (l.a * x + l.b * y))}`); });
    }
  });
  it("the working ends with the binding step: an equality for each binding limit and the slack for the others", () => {
    for (const q of draws("binding").slice(0, 40)) {
      const steps = solveReason(problem(q));
      const last = steps[steps.length - 1];
      expect(last.caption).toMatch(/binding/);
      const rows = last.gxView!.rows.slice(-last.gxView!.fresh);
      const x = toNum(q.data.best![0]), y = toNum(q.data.best![1]);
      expect(rows.filter((r) => r.t.includes("\\mathrm{binding}"))).toHaveLength(q.data.lines.filter((l) => Math.abs(l.a * x + l.b * y - l.c) < 1e-9).length);
      expect(rows.filter((r) => r.t.includes("\\mathrm{slack}")).length).toBeGreaterThanOrEqual(1);
      for (const r of rows) if (r.k === "tex") expect(() => katex.renderToString(r.t, { throwOnError: true })).not.toThrow();
    }
  });
});

describe("the sub-tool", () => {
  it("mixes the two question types by default, and either alone when only one is ticked", () => {
    const kinds = (t: string) => new Set(draws(t).map((q) => q.data.reason!.type));
    expect([...kinds("redundant,binding")].sort()).toEqual(["binding", "redundant"]);
    expect([...kinds("redundant")]).toEqual(["redundant"]);
    expect([...kinds("binding")]).toEqual(["binding"]);
  });
  it("Shading and Working Shown are display only: the same seed gives the same question", () => {
    for (const s of SEEDS.slice(0, 30)) {
      const a = withSeededRandom(s, () => gen(undefined, undefined, "out", "full")), b = withSeededRandom(s, () => gen(undefined, undefined, "in", "answer"));
      expect(a.prompt).toBe(b.prompt); expect(a.data.lines).toEqual(b.data.lines);
      expect(steps(b).length).toBe(1);
      expect(steps(a).length).toBeGreaterThan(1);
    }
    function steps(q: ReturnType<typeof gen>) { return solveReason(problem(q)); }
  });
  it("replays exactly from a seed, and a 30-question worksheet is nearly all different", () => {
    for (const s of SEEDS.slice(0, 30)) expect(JSON.stringify(withSeededRandom(s, () => gen()))).toBe(JSON.stringify(withSeededRandom(s, () => gen())));
    expect(new Set(withSeededRandom(21, () => Array.from({ length: 30 }, () => gen("redundant", "bare").prompt))).size).toBeGreaterThanOrEqual(27);
  });
});

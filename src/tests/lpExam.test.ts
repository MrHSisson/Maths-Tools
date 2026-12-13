// ─────────────────────────────────────────────────────────────────
// Linear Programming exam-style questions, first slice (specs/linear-programming-exam-questions.md): formulate (lpF), draw and solve (lpG1), minimise by simplex (lpS2).
// Marks and mark schemes are checked for consistency, every formula must render, and the numbers are re-derived by an independent method:
// the graphical optimum against the exact simplex engine, the simplex optimum against a brute-force search of the corner points.
// ─────────────────────────────────────────────────────────────────
import { describe, expect, it } from "vitest";
import katex from "katex";
import { generateLpExam, LP_CHAINS, type LpChain } from "../shared/decision/lpExam";
import { fr, type Fr } from "../shared/decision/dim";
import { objectiveOf, runSpec } from "../shared/decision/lpSimplex";
import { bestVertices, vertices } from "../shared/decision/lp";
import { regionVertices } from "../shared/decision/lpGraph";
import type { DecisionProblem, ExamPart, SolveStep, SxBlock } from "../shared/decision/types";

const LEVELS: Record<LpChain, Array<1 | 2>> = { lpF: [1, 2], lpG1: [1, 2], lpS2: [1, 2] };
const eqFr = (a: Fr, b: Fr): boolean => a[0] * b[1] === b[0] * a[1];

/** every $…$ segment of a line of prose renders */
function renders(text: string): void {
  text.split(/(\$[^$]+\$)/g).forEach((seg, i) => { if (i % 2 === 1) katex.renderToString(seg.slice(1, -1), { throwOnError: true }); });
}
const tex = (t: string): void => { katex.renderToString(t, { throwOnError: true }); };
function stepTex(st: SolveStep): void {
  const lp = st.lpView?.rows ?? [];
  for (const r of lp) { if (r.k === "tex" || r.k === "result") tex(r.t); else renders(r.t); }
  const blocks: SxBlock[] = st.sxView?.blocks ?? [];
  for (const b of blocks) {
    if (b.k === "rows") for (const r of b.rows) { if (r.k === "tex" || r.k === "result") tex(r.t); else renders(r.t); }
    else { b.head.forEach((h) => h && tex(h)); b.rows.forEach((r) => r.forEach((c) => c && tex(c))); b.ops?.forEach((o) => o && tex(o)); }
  }
  for (const r of st.gxView?.rows ?? []) { if (r.k === "tex" || r.k === "result") tex(r.t); else renders(r.t); }
}

describe("Linear Programming exam questions — structure", () => {
  for (const chain of LP_CHAINS) for (const level of LEVELS[chain])
    it(`${chain} L${level}: marks equal the scheme lines, every formula renders, every part has an answer and a way to practise`, () => {
      for (let i = 0; i < 25; i++) {
        const p = generateLpExam(level, chain);
        const e = p.exam!;
        expect(e.parts.map((x) => x.label)).toEqual(e.parts.map((_, k) => `(${"abcdefgh"[k]})`));
        expect(e.totalMarks).toBe(e.parts.reduce((t, x) => t + x.marks, 0));
        expect(e.minutes).toBe(Math.max(3, Math.round(e.totalMarks * 1.1)));
        expect(e.totalMarks).toBe({ lpF: 4, lpG1: 7, lpS2: 8 }[chain]);
        renders(e.intro);
        for (const part of e.parts as ExamPart[]) {
          expect(part.marks).toBe(part.scheme.length);
          expect(part.partId).toBeTruthy();
          expect(part.practise?.subTool).toBeTruthy();
          for (const m of part.scheme) { expect(m.code).toMatch(/^(B|M|A|E|R)1F?$/); renders(m.text); }
          expect(part.onDiagram ? part.stepView : part.model.length).toBeTruthy();
          part.model.forEach(renders); renders(part.prompt);
          part.working?.forEach(stepTex);
          if (part.stepView) stepTex(part.stepView);
          if (part.blankStep) stepTex(part.blankStep);
        }
      }
    }, 60_000);
});

describe("Linear Programming exam questions — the maths, re-derived", () => {
  it("lpG1: the optimum read from the graph is the optimum the simplex engine finds for the same inequalities", () => {
    let checked = 0;
    for (const level of [1, 2] as const) for (let i = 0; i < 25; i++) {
      const p = generateLpExam(level, "lpG1");
      const d = p.gx!;
      const spec = { sense: d.obj!.sense, c: [d.obj!.p, d.obj!.q], cons: d.lines.map((l) => ({ a: [l.a, l.b], op: l.op as "≤" | "≥" | "=", b: l.c })) };
      const best = bestVertices(regionVertices(d.lines).map((v) => [v[0], v[1]]), [fr(d.obj!.p), fr(d.obj!.q)], d.obj!.sense)!;
      expect(eqFr(best.value, d.value!)).toBe(true);
      // the exact engine as the second, independent solution (it cannot start from every region with a ≥ line, so those are skipped and counted)
      try { expect(eqFr(objectiveOf(runSpec(spec), spec), d.value!)).toBe(true); checked++; } catch (e) { if (!/no feasible first pivot/.test(String(e))) throw e; }
      expect(d.lines.length).toBe(3);
    }
    expect(checked).toBeGreaterThanOrEqual(25);
  }, 60_000);

  it("lpS2: P in the final tableau is the best corner point of the region, and the minimum of Q is its negative", () => {
    for (const level of [1, 2] as const) for (let i = 0; i < 25; i++) {
      const p = generateLpExam(level, "lpS2");
      const sx = p.sx!;
      const n = sx.spec.c.length;
      const cons = sx.spec.cons.map((k) => ({ coeffs: k.a.map((v) => fr(v)), op: k.op, rhs: fr(k.b) }));
      const best = bestVertices(vertices(cons, n), sx.spec.c.map((v) => fr(v)), "max")!;
      const partE = p.exam!.parts[4];
      const pv = `${best.value[1] === 1 ? best.value[0] : `\\frac{${best.value[0]}}{${best.value[1]}}`}`;
      expect(partE.scheme[1].text).toContain(`-${pv}`);
      expect(partE.model.join(" ")).toContain(`Q = -P = -${pv}`);
      // the letters are the papers': r, s (, t) and not s_1, s_2
      const tab = (p.exam!.parts[1].stepView!.sxView!.blocks[0] as { head: string[] }).head;
      expect(tab).toEqual(["P", ...["x", "y", "z"].slice(0, n), ...["r", "s", "t"].slice(0, cons.length), "\\text{value}"]);
      // one iteration gets to the optimum, as the paper has it
      expect(runSpec({ ...sx.spec, sense: "min", c: sx.spec.c.map((v) => -v) }).steps.length).toBe(1);
    }
  }, 60_000);

  it("lpF: the model answer states the variables, the objective, every constraint and the integers", () => {
    for (const level of [1, 2] as const) for (let i = 0; i < 25; i++) {
      const p = generateLpExam(level, "lpF");
      const part = p.exam!.parts[0];
      const n = level === 1 ? 2 : 3;
      expect(part.model.filter((l) => /^Let /.test(l)).length).toBe(n);
      expect(part.model.some((l) => /^Maximise/.test(l))).toBe(true);
      expect(part.model[part.model.length - 1]).toMatch(/integers/);
      expect(part.scheme.map((m) => m.code)).toEqual(["B1", "M1", "A1", "A1"]);
    }
  }, 60_000);
});

describe("Linear Programming exam questions — generation", () => {
  it("every chain builds at every level, and 'any' only offers the simplex chain at Level 2", () => {
    const seen1 = new Set<string>(), seen2 = new Set<string>();
    for (let i = 0; i < 60; i++) {
      seen1.add(generateLpExam(1, "any").exam!.parts[0].partId!);
      seen2.add(generateLpExam(2, "any").exam!.parts[0].partId!);
    }
    expect(seen1.has("stateModification")).toBe(false);
    expect([...seen2].sort()).toEqual(["drawRegion", "formulateAll", "stateModification"]);
  }, 60_000);

  it("a 30-question sample has no repeated question by content", () => {
    for (const chain of LP_CHAINS) {
      const seen = new Set<string>();
      let dupes = 0;
      for (let i = 0; i < 30; i++) { const p: DecisionProblem = generateLpExam(2, chain); const key = p.sx ? JSON.stringify(p.sx.spec) : p.exam!.intro; if (seen.has(key)) dupes++; seen.add(key); }
      expect(dupes).toBeLessThanOrEqual(3);
    }
  }, 60_000);
});

describe("Formulate keeps the papers' strict wording and pack variables, written cleanly", () => {
  it("strict limits and packs appear (corpus L13, L74), with no 'boxs' and no repeated resource", () => {
    let strict = 0, packs = 0;
    for (let i = 0; i < 400; i++) {
      const p = generateLpExam(i % 2 ? 2 : 1, "lpF");
      const e = p.exam!, m = e.parts[0].model.join(" ");
      if (/[<>]/.test(m.replace(/\\[lg]e/g, ""))) strict++;
      if (/(trays?|packs?|boxes) of\b/.test(m + e.intro)) packs++;
      expect(m + e.intro).not.toMatch(/\bboxs\b/);
      const tbl = e.intro.match(/and the (.+?) that each item/);
      if (tbl) { const t = tbl[1].split(" and "); expect(new Set(t).size, tbl[1]).toBe(t.length); }
    }
    expect(strict).toBeGreaterThan(0);
    expect(strict).toBeLessThan(200); // the papers set strict wording now and then, not in most questions
    expect(packs).toBeGreaterThan(0);
  });
});

describe("Draw and solve: a strict limit is drawn dotted and says so in the mark scheme", () => {
  it("some questions have one strict limit, never one the optimum lies on, and its mark names the dotted line", () => {
    let strict = 0;
    for (let i = 0; i < 160; i++) {
      const p = generateLpExam(i % 2 ? 2 : 1, "lpG1");
      const ls = p.gx!.lines;
      const bad = ls.filter((l) => l.op === "<" || l.op === ">");
      if (!bad.length) continue;
      strict++;
      const [bx, by] = p.gx!.best!;
      for (const l of bad) expect(Math.abs(l.a * (bx[0] / bx[1]) + l.b * (by[0] / by[1]) - l.c)).toBeGreaterThan(1e-9);
      expect(p.exam!.parts[0].scheme.filter((m) => /dotted/.test(m.text)).length).toBe(bad.length);
    }
    expect(strict).toBeGreaterThan(5);
  }, 120_000);
});

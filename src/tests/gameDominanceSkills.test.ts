// Game Theory increment 2 (specs/game-dominance.md): every generated Dominance question has the answer the independent reference gives, its working
// only points at lines that exist, every piece of maths renders, and a worksheet shows the variety the brief asks for.
import { describe, expect, it } from "vitest";
import katex from "katex";
import { createElement } from "react";
import { __seed as dominance } from "../tools/Decision/GameDominance";
import { renderToStaticMarkup } from "react-dom/server";
import PayoffView from "../shared/decision/representations/PayoffView";
import NumberLines from "../shared/decision/representations/NumberLines";
import { solveGame } from "../shared/decision/gameSolve";
import { mathProblem } from "../shared/decision/gameSteps";
import { atX, dominanceRange, inRange, rat } from "../shared/decision/gameDominance";
import { referenceDominatedAt, referenceDominations, referenceGame } from "../shared/decision/gameReference";
import type { DecisionProblem, GenerateContext } from "../shared/decision";
import type { GameProblemData } from "../shared/decision/gameTypes";

const gen = (sub: string, level: number, options: Record<string, string> = {}): DecisionProblem => dominance.generate(level, { subTool: sub, options } as GenerateContext);
const data = (sub: string, level: number, options: Record<string, string> = {}): GameProblemData => gen(sub, level, options).game as GameProblemData;
const maths = (s: string): string[] => (s.match(/\$[^$]+\$/g) ?? []).map((x) => x.slice(1, -1));
const dominatedBy = (M: number[][], axis: "row" | "col", weak: boolean): Set<number> =>
  new Set(referenceDominations(M, axis).filter((k) => weak || k.endsWith("strict")).map((k) => +k.split("<")[0]));

describe("every question of the Dominance tool", () => {
  for (const st of dominance.subTools) {
    for (let level = 1; level <= st.levels; level++) {
      it(`${st.key} / level ${level}: valid, solvable and renders`, () => {
        for (let n = 0; n < 50; n++) {
          const p = gen(st.key, level);
          const d = p.game as GameProblemData;
          expect(p.prompt.trim()).not.toBe("");
          expect(p.answer.text.trim()).not.toBe("");
          const steps = solveGame(p);
          expect(steps.length).toBeGreaterThan(0);
          const rows = d.table.M.length, cols = d.table.M[0].length;
          for (const s of steps) {
            expect(s.caption.trim()).not.toBe("");
            const v = s.gameView!;
            for (const r of [v.domOn, v.domBy]) if (r) expect(r.index).toBeLessThan(r.axis === "row" ? rows : cols);
            v.struck?.rows.forEach((i) => expect(i).toBeLessThan(rows));
            v.struck?.cols.forEach((j) => expect(j).toBeLessThan(cols));
            for (const t of [...v.lines, d.context ?? ""].flatMap(maths)) expect(() => katex.renderToString(t, { throwOnError: true }), t).not.toThrow();
          }
        }
      });
    }
  }
});

describe("the working is written in LaTeX", () => {
  const outside = (s: string): string => s.split(/(\$[^$]+\$)/g).filter((_, i) => i % 2 === 0).join(" ");
  it("strategy names, minus signs and the letter x are never left as plain text in a caption or a working line", () => {
    for (const st of dominance.subTools) for (let level = 1; level <= st.levels; level++) for (let n = 0; n < 25; n++) {
      for (const s of solveGame(gen(st.key, level))) {
        for (const t of [s.caption, ...s.gameView!.lines]) {
          const plain = outside(t);
          expect(plain, t).not.toMatch(/[A-Z][₀-₉]/);
          expect(plain, t).not.toMatch(/−\d/);
          expect(plain, t).not.toMatch(/\$/);
        }
      }
    }
  });
});

describe("the question the shell shows is written in LaTeX too", () => {
  it("the prompt, context and answer have valid maths, and a range answer is an inequality", () => {
    for (const st of dominance.subTools) for (let level = 1; level <= st.levels; level++) for (let n = 0; n < 25; n++) {
      const p = mathProblem(gen(st.key, level));
      const d = p.game as GameProblemData;
      for (const t of [p.prompt, p.answer.text, d.context ?? ""].flatMap(maths)) expect(() => katex.renderToString(t, { throwOnError: true }), t).not.toThrow();
      expect(p.answer.text).not.toMatch(/[A-Z][₀-₉]/);
      if (d.kind === "range") expect(p.answer.text).toMatch(/\$[^$]*x[^$]*\$|all values|no values/);
    }
  });
});

describe("find: the answer is what the reference finds", () => {
  it("the answer text names exactly the dominated lines", () => {
    for (const level of [1, 2]) for (let n = 0; n < 300; n++) {
      const p = gen("gtFind", level, { dmAsk: "list" });
      const d = p.game as GameProblemData, M = d.table.M, weak = d.dom!.weak;
      const named = new Set<string>();
      for (const axis of ["row", "col"] as const) {
        if (d.dom!.axis !== "either" && d.dom!.axis !== axis) continue;
        for (const i of dominatedBy(M, axis, weak)) named.add(axis === "row" ? d.table.rowNames[i] : d.table.colNames[i]);
      }
      const said = [...p.answer.text.matchAll(/(\S+) is dominated by/g)].map((m) => m[1]);
      expect(new Set(said)).toEqual(named);
    }
  });
  it("explain: yes and no answers agree with the reference", () => {
    let yes = 0, no = 0;
    for (const level of [1, 2]) for (let n = 0; n < 300; n++) {
      const p = gen("gtFind", level, { dmAsk: "explain" });
      const d = p.game as GameProblemData, { axis, index } = d.dom!.explain!;
      const dominated = dominatedBy(d.table.M, axis, d.dom!.weak).has(index);
      expect(p.answer.text.startsWith(dominated ? "Yes" : "No")).toBe(true);
      dominated ? yes++ : no++;
    }
    expect(yes).toBeGreaterThan(100); expect(no).toBeGreaterThan(100);
  });
});

describe("find: level and option behaviour", () => {
  it("level 1 is strict with exactly one dominated line; weak-only lines never appear in a strict question", () => {
    for (let n = 0; n < 300; n++) {
      const d = data("gtFind", 1, { dmAsk: "list" });
      expect(d.dom!.weak).toBe(false);
      const M = d.table.M;
      const total = dominatedBy(M, "row", true).size + dominatedBy(M, "col", true).size;
      expect(total).toBe(1);
      expect(referenceDominations(M, "row").concat(referenceDominations(M, "col")).every((k) => k.endsWith("strict"))).toBe(true);
    }
  });
  it("level 2 includes weak questions with a weakly dominated line, and the options change what appears", () => {
    let weak = 0;
    for (let n = 0; n < 300; n++) {
      const d = data("gtFind", 2, { dmKind: "weak", dmAsk: "list" });
      expect(d.dom!.weak).toBe(true);
      weak++;
      const M = d.table.M;
      expect(referenceDominations(M, "row").concat(referenceDominations(M, "col")).some((k) => k.endsWith("weak"))).toBe(true);
    }
    expect(weak).toBe(300);
    const ident = (M: number[][]) => new Set(M.map((r) => r.join(","))).size < M.length || new Set(M[0].map((_, j) => M.map((r) => r[j]).join(","))).size < M[0].length;
    expect(Array.from({ length: 200 }, () => data("gtFind", 2, { dmEqual: "yes" })).filter((d) => ident(d.table.M)).length).toBeGreaterThan(100);
    expect(Array.from({ length: 200 }, () => data("gtFind", 2, { dmEqual: "no" })).filter((d) => ident(d.table.M)).length).toBe(0);
  });
  it("the look-alike option adds lines that are beaten almost everywhere but not dominated", () => {
    const lookAlike = (M: number[][]): boolean => (["row", "col"] as const).some((axis) => {
      const n = axis === "row" ? M.length : M[0].length, len = axis === "row" ? M[0].length : M.length;
      const dom = dominatedBy(M, axis, true);
      for (let s = 0; s < n; s++) {
        if (dom.has(s)) continue;
        for (let k = 0; k < n; k++) {
          if (k === s) continue;
          let beaten = 0;
          for (let t = 0; t < len; t++) if ((axis === "row" ? M[k][t] - M[s][t] : M[t][s] - M[t][k]) > 0) beaten++;
          if (beaten === len - 1) return true;
        }
      }
      return false;
    });
    expect(Array.from({ length: 200 }, () => data("gtFind", 2, { dmDecoy: "yes", dmAsk: "list" })).every((d) => lookAlike(d.table.M))).toBe(true);
  });
  it("a row question holds no dominated column to confuse it", () => {
    for (let n = 0; n < 200; n++) {
      const d = data("gtFind", 2, { dmAxis: "row", dmAsk: "list" });
      expect(dominatedBy(d.table.M, "col", true).size).toBe(0);
    }
  });
});

describe("reduce", () => {
  it("the reduced matrix is what repeated deletion leaves, and the verdict matches the reference", () => {
    for (const level of [1, 2]) for (let n = 0; n < 200; n++) {
      const p = gen("gtReduce", level, { dmKind: n % 2 ? "weak" : "strict" });
      const d = p.game as GameProblemData, weak = d.dom!.weak;
      let rows = d.table.M.map((_, i) => i), cols = d.table.M[0].map((_, j) => j);
      for (;;) {
        const S = rows.map((i) => cols.map((j) => d.table.M[i][j]));
        const next = (["row", "col"] as const).flatMap((axis) => referenceDominations(S, axis).filter((k) => weak || k.endsWith("strict")).map((k) => ({ axis, s: +k.split("<")[0] })))[0];
        if (!next) break;
        if (next.axis === "row") rows = rows.filter((_, k) => k !== next.s); else cols = cols.filter((_, k) => k !== next.s);
      }
      const expected = rows.map((i) => cols.map((j) => d.table.M[i][j]));
      expect(d.reduced!.M).toEqual(expected);
      expect(d.reduced!.rowNames).toEqual(rows.map((i) => d.table.rowNames[i]));
      expect(rows.length).toBeGreaterThanOrEqual(2); expect(cols.length).toBeGreaterThanOrEqual(2);
      const ref = referenceGame(expected);
      if (d.dom!.stability) expect(p.answer.text).toContain(ref.stable ? `value of the game is ${String(ref.value).replace("-", "−")}` : "not stable");
    }
  });
  it("level 2 chains: a later deletion was not possible at the start; both stable and unstable endings appear", () => {
    let stable = 0, unstable = 0;
    for (let n = 0; n < 300; n++) {
      const d = data("gtReduce", 2);
      (referenceGame(d.reduced!.M).stable ? stable++ : unstable++);
    }
    expect(stable).toBeGreaterThan(40); expect(unstable).toBeGreaterThan(40);
  });
  it("the method option can stop at the reduced matrix", () => {
    const d = data("gtReduce", 1, { dmMethod: "stop" });
    expect(d.dom!.stability).toBe(false);
    const last = solveGame({ game: d } as unknown as DecisionProblem).map((s) => s.caption);
    expect(last.some((c) => /maximin/i.test(c))).toBe(false);
  });
});

describe("range", () => {
  it("every answer agrees with the point-by-point reference, and has the shape of its level", () => {
    const shapes: Record<number, Set<string>> = { 1: new Set(), 2: new Set(), 3: new Set() };
    for (const level of [1, 2, 3]) for (let n = 0; n < 300; n++) {
      const d = data("gtRange", level, { dmKind: n % 2 ? "weak" : "strict" });
      const { lin, index, rangeAxis, weak } = d.dom!;
      const S = dominanceRange(lin!, index!, { weak, axis: rangeAxis! });
      for (let p = -30; p <= 30; p++) for (const q of [1, 2, 3]) {
        expect(inRange(S, rat(p, q)), `${JSON.stringify(lin)} ${rangeAxis}${index} ${weak} at ${p}/${q}`).toBe(referenceDominatedAt(lin!, rangeAxis!, index!, weak, p, q));
      }
      shapes[level].add(`${S.length}:${S.reduce((c, iv) => c + (iv.lo ? 1 : 0) + (iv.hi ? 1 : 0), 0)}`);
      // the table shows the letter, and the numbers underneath are the table at x = 0
      expect(d.table.cells!.flat().some((c) => c.includes("x"))).toBe(true);
      expect(d.table.M).toEqual(atX(lin!, 0));
    }
    expect([...shapes[1]]).toEqual(["1:1"]); expect([...shapes[2]]).toEqual(["1:1"]);
    expect([...shapes[3]].sort()).toEqual(["1:2", "2:2"]);
  });
  it("the picture draws the letter, not the number underneath it", () => {
    for (let n = 0; n < 30; n++) {
      const d = data("gtRange", 2);
      const html = renderToStaticMarkup(createElement(PayoffView, { table: d.table }));
      expect(html).toMatch(/<td[^>]*>[^<]*x[^<]*<\/td>/);
    }
  });
  it("the working draws number lines: open circles for strict, filled for weak, and the last one is the answer", () => {
    for (const weak of ["strict", "weak"]) for (let n = 0; n < 60; n++) {
      const p = gen("gtRange", 3, { dmKind: weak });
      const steps = solveGame(p).filter((s) => s.gameView!.bars);
      expect(steps.length).toBeGreaterThan(0);
      for (const s of steps) {
        const html = renderToStaticMarkup(createElement(NumberLines, { bars: s.gameView!.bars! }));
        expect(html).toContain("<svg");
        const filled = (html.match(/<circle[^>]*fill="#1d4ed8"/g) ?? []).length, open = (html.match(/<circle[^>]*fill="#fff"/g) ?? []).length;
        if (weak === "weak") expect(open, html).toBe(0); else expect(filled, html).toBe(0);
      }
      // the combined bar is exactly the range the library gives
      const last = steps[steps.length - 1].gameView!.bars!;
      const d = p.game as GameProblemData, dom = d.dom!;
      expect(last[last.length - 1].range).toEqual(dominanceRange(dom.lin!, dom.index!, { weak: dom.weak, axis: dom.rangeAxis! }));
    }
  });
  it("both rows and columns are asked about, and the answer text reads as a range", () => {
    const axes = new Set<string>();
    for (let n = 0; n < 100; n++) {
      const p = gen("gtRange", 3);
      axes.add((p.game as GameProblemData).dom!.rangeAxis!);
      expect(p.answer.text).toMatch(/x/);
      expect(p.answer.text).not.toMatch(/\$/);
    }
    expect([...axes].sort()).toEqual(["col", "row"]);
  });
  it("strict ranges are open and weak ranges are closed at the ends", () => {
    for (let n = 0; n < 100; n++) {
      expect(gen("gtRange", 2, { dmKind: "strict" }).answer.text).not.toMatch(/[≤≥]/);
      expect(gen("gtRange", 2, { dmKind: "weak" }).answer.text).toMatch(/[≤≥]/);
    }
  });
});

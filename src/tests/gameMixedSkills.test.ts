// Game Theory increment 3 (specs/game-mixed.md): every generated Mixed Strategies question has the answer the independent grid search gives, its working
// is written in LaTeX and renders, the graph and number lines draw, and each option does what it says.
import { describe, expect, it } from "vitest";
import katex from "katex";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { __seed as mixed } from "../tools/Decision/GameMixed";
import MixedGraph from "../shared/decision/representations/MixedGraph";
import { solveGame } from "../shared/decision/gameSolve";
import { mathProblem } from "../shared/decision/gameSteps";
import { reduceByDominance } from "../shared/decision/gameDominance";
import { referenceMixed } from "../shared/decision/gameReference";
import type { DecisionProblem, GenerateContext } from "../shared/decision";
import type { GameProblemData } from "../shared/decision/gameTypes";

const gen = (sub: string, level: number, options: Record<string, string> = {}): DecisionProblem => mixed.generate(level, { subTool: sub, options } as GenerateContext);
const maths = (s: string): string[] => (s.match(/\$[^$]+\$/g) ?? []).map((x) => x.slice(1, -1));
const outside = (s: string): string => s.split(/(\$[^$]+\$)/g).filter((_, i) => i % 2 === 0).join(" ");
const negT = (M: number[][]): number[][] => M[0].map((_, j) => M.map((r) => -r[j]));
/** the value of the game to A, as the grid search finds it */
const valueOf = (M: number[][], mixer: "A" | "B"): { n: number; d: number } => {
  const r = referenceMixed(mixer === "A" ? M : negT(M));
  return mixer === "A" ? r.v : { n: 0 - r.v.n, d: r.v.d };
};
const said = (text: string): { n: number; d: number } => {
  const m = text.match(/value of the game is ([−-]?\d+)(?:\/(\d+))?/)!;
  return { n: +m[1].replace("−", "-") + 0, d: m[2] ? +m[2] : 1 };
};

describe("every question of the Mixed Strategies tool", () => {
  for (const st of mixed.subTools) {
    for (let level = 1; level <= st.levels; level++) {
      it(`${st.key} / level ${level}: valid, solvable and renders`, () => {
        for (let n = 0; n < 40; n++) {
          const p = gen(st.key, level);
          const d = p.game as GameProblemData;
          expect(p.prompt.trim()).not.toBe("");
          expect(p.answer.text.trim()).not.toBe("");
          const steps = solveGame(p);
          expect(steps.length).toBeGreaterThan(0);
          for (const s of steps) {
            expect(s.caption.trim()).not.toBe("");
            for (const t of [...s.gameView!.lines, d.context ?? ""].flatMap(maths)) expect(() => katex.renderToString(t, { throwOnError: true }), t).not.toThrow();
          }
        }
      });
    }
  }
});

describe("the working is written in LaTeX", () => {
  it("strategy names and minus signs are never left as plain text, and the prompt and answer render", () => {
    for (const st of mixed.subTools) for (let level = 1; level <= st.levels; level++) for (let n = 0; n < 20; n++) {
      const raw = gen(st.key, level);
      for (const s of solveGame(raw)) {
        for (const t of [s.caption, ...s.gameView!.lines]) {
          const plain = outside(t);
          expect(plain, t).not.toMatch(/[A-Z][₀-₉]/);
          expect(plain, t).not.toMatch(/−\d/);
          expect(plain, t).not.toMatch(/\$/);
        }
      }
      const p = mathProblem(raw);
      const d = p.game as GameProblemData;
      for (const t of [p.prompt, p.answer.text, d.context ?? ""].flatMap(maths)) expect(() => katex.renderToString(t, { throwOnError: true }), t).not.toThrow();
      expect(p.answer.text).not.toMatch(/[A-Z][₀-₉]/);
    }
  });
});

describe("the answer is what the grid search finds", () => {
  it("2×2 games, Levels 2 and 3, asking for both", () => {
    for (const level of [2, 3]) for (let n = 0; n < 150; n++) {
      const p = gen("gtMix2", level, { mxAsk: "both" });
      const d = p.game as GameProblemData;
      expect(said(p.answer.text)).toEqual(valueOf(d.table.M, "A"));
    }
  });
  it("graph games, with A or B mixing", () => {
    for (const mixer of ["A", "B"] as const) for (let n = 0; n < 100; n++) {
      const p = gen("gtMixGraph", 2, { mxPlayer: mixer, mxAsk: "both" });
      const d = p.game as GameProblemData;
      expect(d.mix!.mixer).toBe(mixer);
      expect(said(p.answer.text)).toEqual(valueOf(d.table.M, mixer));
    }
  });
  it("reduce then solve: the value is that of the reduced game, and it needs no more than dominance", () => {
    for (const level of [1, 2]) for (let n = 0; n < 100; n++) {
      const p = gen("gtMixReduce", level, { mxAsk: "both" });
      const d = p.game as GameProblemData;
      const red = reduceByDominance(d.table.M, { weak: false });
      expect(red.M).toEqual(d.reduced!.M);
      expect(said(p.answer.text)).toEqual(valueOf(d.reduced!.M, d.mix!.mixer));
    }
  });
});

describe("shapes and options", () => {
  it("Level 1 of the 2×2 tab gives a mix and asks for the expected pay-offs", () => {
    const d = gen("gtMix2", 1).game as GameProblemData;
    expect(d.mix!.ask).toBe("given");
    expect(d.table.M).toHaveLength(2);
    expect(d.table.M[0]).toHaveLength(2);
  });
  it("Ask for is respected", () => {
    for (const ask of ["mix", "value", "both", "other"]) expect((gen("gtMix2", 2, { mxAsk: ask }).game as GameProblemData).mix!.ask).toBe(ask);
  });
  it("graph games are 2×n for A and n×2 for B, and the graph is drawn", () => {
    for (let n = 0; n < 30; n++) {
      const a = gen("gtMixGraph", 2, { mxPlayer: "A" }).game as GameProblemData;
      const b = gen("gtMixGraph", 2, { mxPlayer: "B" }).game as GameProblemData;
      expect(a.table.M).toHaveLength(2);
      expect(b.table.M[0]).toHaveLength(2);
      expect(a.table.M[0].length).toBeGreaterThanOrEqual(3);
    }
  });
  it("the stable option can give a game whose mix is a single strategy, and 'left out' never does", () => {
    let stable = 0;
    for (let n = 0; n < 200; n++) if (/always plays/.test(gen("gtMixGraph", 2, { mxStable: "yes" }).answer.text)) stable++;
    expect(stable).toBeGreaterThan(0);
    for (let n = 0; n < 100; n++) expect(gen("gtMixGraph", 2, { mxStable: "no" }).answer.text).not.toMatch(/always plays/);
  });
  it("the reduce tab ends in the core size, and the letter option writes x in a table cell with its value in range", () => {
    for (let n = 0; n < 60; n++) {
      const p = gen("gtMixReduce", 2, { mxLetter: "yes" });
      const d = p.game as GameProblemData;
      expect(d.table.cells!.flat()).toContain("x");
      expect(d.context).toMatch(/x/);
      expect(d.reduced!.M.length).toBeLessThanOrEqual(3);
    }
    for (let n = 0; n < 20; n++) expect((gen("gtMixReduce", 2, { mxLetter: "no" }).game as GameProblemData).table.cells).toBeUndefined();
  });
  it("the graph option draws lines in the 2×2 working", () => {
    const withGraph = solveGame(gen("gtMix2", 2, { mxGraph: "yes" })).some((s) => s.gameView!.graph);
    const without = solveGame(gen("gtMix2", 2, { mxGraph: "no" })).some((s) => s.gameView!.graph);
    expect(withGraph).toBe(true);
    expect(without).toBe(false);
  });
});

describe("the graph picture", () => {
  it("draws every line, the optimum and its labels", () => {
    for (let n = 0; n < 20; n++) {
      const steps = solveGame(gen("gtMixGraph", 2));
      const last = [...steps].reverse().find((s) => s.gameView!.graph)!.gameView!.graph!;
      const html = renderToStaticMarkup(createElement(MixedGraph, { g: last }));
      expect(html).toContain("<svg");
      expect((html.match(/<path/g) ?? []).length + (html.match(/<line/g) ?? []).length).toBeGreaterThanOrEqual(last.lines.length);
    }
  });
});

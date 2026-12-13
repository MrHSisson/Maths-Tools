// Game Theory increment 4 (specs/game-lp.md): every generated Games-as-Linear-Programmes question has the answer the library gives, the library's value and
// mixes pass an independent certificate, the working is written in LaTeX and renders, and each option does what it says.
import { describe, expect, it } from "vitest";
import katex from "katex";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { __seed as lpTool } from "../tools/Decision/GameLp";
import { SxTabFit } from "../shared/decision/SxWorking";
import { lpOf, solveLp, tableauSize } from "../shared/decision/gameLp";
import { ratPlain } from "../shared/decision/gameMixed";
import { certifyGame } from "../shared/decision/gameReference";
import { solveGame } from "../shared/decision/gameSolve";
import { mathProblem } from "../shared/decision/gameSteps";
import type { DecisionProblem, GenerateContext } from "../shared/decision";
import type { GameProblemData } from "../shared/decision/gameTypes";

const gen = (sub: string, level: number, options: Record<string, string> = {}): DecisionProblem => lpTool.generate(level, { subTool: sub, options } as GenerateContext);
const maths = (s: string): string[] => (s.match(/\$[^$]+\$/g) ?? []).map((x) => x.slice(1, -1));
const outside = (s: string): string => s.split(/(\$[^$]+\$)/g).filter((_, i) => i % 2 === 0).join(" ");

describe("every question of the Games as Linear Programmes tool", () => {
  for (const st of lpTool.subTools) {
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
            for (const t of [...(s.gameView!.tab?.head ?? []), ...(s.gameView!.tab?.rows.flat() ?? [])]) expect(() => katex.renderToString(t, { throwOnError: true }), t).not.toThrow();
          }
        }
      });
    }
  }
});

describe("the working is written in LaTeX", () => {
  it("strategy names and minus signs are never left as plain text, and the prompt, context and answer render", () => {
    for (const st of lpTool.subTools) for (let level = 1; level <= st.levels; level++) for (let n = 0; n < 15; n++) {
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
    }
  });
});

describe("the answer is what the library finds", () => {
  it("read: the answer text agrees with the solution, which passes the certificate", () => {
    for (const mixer of ["A", "B"]) for (let n = 0; n < 60; n++) {
      const p = gen("gtLpRead", 2, { lpWho: mixer, lpRead: "both" });
      const d = p.game as GameProblemData;
      const g = lpOf(d.table.M, d.lp!.mixer);
      const s = solveLp(g);
      expect(certifyGame(g.P, s.p, s.q, s.vMixer)).toBe(true);
      expect(d.lp!.mixer).toBe(mixer);
      expect(p.answer.text).toContain(`value of the game is ${ratPlain(s.valueA)}`);
      s.p.forEach((x) => expect(p.answer.text).toContain(ratPlain(x)));
    }
  });
  it("read, other player's mix: the probabilities are the objective-row entries under the slacks", () => {
    for (let n = 0; n < 60; n++) {
      const p = gen("gtLpRead", 2, { lpRead: "other" });
      const d = p.game as GameProblemData;
      const s = solveLp(lpOf(d.table.M, d.lp!.mixer));
      s.q.forEach((x) => expect(p.answer.text).toContain(ratPlain(x)));
      expect(s.q.reduce((t, x) => t + x.n / x.d, 0)).toBeCloseTo(1, 9);
    }
  });
  it("shift, value: the original value is V − k, for A and for B", () => {
    for (const mixer of ["A", "B"]) for (let n = 0; n < 60; n++) {
      const p = gen("gtLpShift", 2, { lpWho: mixer });
      const d = p.game as GameProblemData;
      const s = solveLp(lpOf(d.table.M, mixer as "A" | "B"));
      expect(d.lp!.vShift).toEqual([s.vShift.n, s.vShift.d]);
      expect(p.answer.text).toContain(`value of the game is ${ratPlain(s.valueA)}`.replace("value of the game is ", mixer === "A" ? "= " : "value of the game is "));
    }
  });
});

describe("shapes and options", () => {
  it("the constant is the smallest that works, and the shifted table has no negative pay-off", () => {
    for (let n = 0; n < 60; n++) {
      const d = gen("gtLpShift", 1).game as GameProblemData;
      const k = d.lp!.k;
      expect(k).toBeGreaterThan(0);
      expect(Math.min(...d.reduced!.M.flat())).toBe(0);
      expect(d.reduced!.M.every((r, i) => r.every((v, j) => v === d.table.M[i][j] + k))).toBe(true);
    }
  });
  it("Who Mixes is respected, and B's table is A's negated and turned over", () => {
    for (let n = 0; n < 30; n++) {
      const d = gen("gtLpFormulate", 2, { lpWho: "B" }).game as GameProblemData;
      expect(d.lp!.mixer).toBe("B");
      expect(d.work!.M).toEqual(d.table.M[0].map((_, j) => d.table.M.map((r) => 0 - r[j])));
    }
  });
  it("Table Size gives 3×3, 3×4 or 4×3", () => {
    const seen = new Set<string>();
    for (let n = 0; n < 120; n++) { const M = (gen("gtLpFormulate", 2).game as GameProblemData).table.M; seen.add(`${M.length}x${M[0].length}`); }
    expect([...seen].sort()).toEqual(["3x3", "3x4", "4x3"]);
    for (let n = 0; n < 20; n++) { const M = (gen("gtLpFormulate", 2, { lpSize: "3x4" }).game as GameProblemData).table.M; expect([M.length, M[0].length]).toEqual([3, 4]); }
  });
  it("the tableau has n + 2 rows and m + n + 4 columns, and the count option says so", () => {
    for (let n = 0; n < 40; n++) {
      const p = gen("gtLpTableau", 2, { lpWho: "either", lpTab: "tableau" });
      const steps = solveGame(p);
      const d = p.game as GameProblemData;
      const g = lpOf(d.table.M, d.lp!.mixer);
      const size = tableauSize(g.m, g.n);
      const last = steps[steps.length - 1].gameView!.tab!;
      expect(last.rows.length).toBe(size.rows);
      expect(last.head.length).toBe(size.cols);
      const c = gen("gtLpTableau", 2, { lpTab: "count" });
      const cd = c.game as GameProblemData;
      const cs = tableauSize(...(([m, k]) => [m, k] as [number, number])((() => { const q = lpOf(cd.table.M, cd.lp!.mixer); return [q.m, q.n] as [number, number]; })()));
      expect(c.answer.text).toContain(`${cs.rows} rows and ${cs.cols} columns`);
    }
  });
  it("the slack question gives the programme and every constraint gets a slack variable", () => {
    for (let n = 0; n < 30; n++) {
      const p = gen("gtLpTableau", 1);
      const d = p.game as GameProblemData;
      expect(d.context).toMatch(/Maximise/);
      expect((p.answer.text.match(/=/g) ?? []).length).toBe(5);
    }
  });
  it("the final tableau of a Read question is drawn with the question and renders", () => {
    for (let n = 0; n < 20; n++) {
      const d = gen("gtLpRead", 1).game as GameProblemData;
      expect(d.tab).toBeDefined();
      const html = renderToStaticMarkup(createElement(SxTabFit, { b: d.tab!, fresh: false }));
      expect(html).toContain("<table");
    }
  });
});

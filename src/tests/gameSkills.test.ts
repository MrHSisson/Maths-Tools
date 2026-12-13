// ─────────────────────────────────────────────────────────────────────────────
// Game Theory increment 1 (specs/game-theory.md): every generated question of Pay-off Matrices and Play-Safe and Stability has the answer an
// independent check gives, its working only points at cells that exist, every piece of maths renders, and a worksheet shows the variety the
// brief asks for (stable and unstable games, tied strategies, the "largest entry" trap).
// ─────────────────────────────────────────────────────────────────────────────

import { describe, expect, it } from "vitest";
import katex from "katex";
import { __seed as payoffs } from "../tools/Decision/GamePayoffs";
import { __seed as playsafe } from "../tools/Decision/GamePlaySafe";
import { solveGame } from "../shared/decision/gameSolve";
import { negateTranspose, referenceGame } from "../shared/decision";
import type { DecisionProblem, GenerateContext } from "../shared/decision";
import type { GameProblemData } from "../shared/decision/gameTypes";

const ALL: { tool: string; seed: typeof payoffs }[] = [{ tool: "game-payoffs", seed: payoffs }, { tool: "game-playsafe", seed: playsafe }];
const gen = (seed: typeof payoffs, sub: string, level: number, options: Record<string, string> = {}): DecisionProblem => seed.generate(level, { subTool: sub, options } as GenerateContext);
const maths = (s: string): string[] => (s.match(/\$[^$]+\$/g) ?? []).map((x) => x.slice(1, -1));

describe("every question of both tools", () => {
  for (const { tool, seed } of ALL) {
    for (const st of seed.subTools) {
      for (let level = 1; level <= (st.levels ?? 3); level++) {
        it(`${tool} / ${st.key} / level ${level}: valid, solvable and renders`, () => {
          for (let n = 0; n < 60; n++) {
            const p = gen(seed, st.key, level);
            const d = p.game as GameProblemData;
            expect(d, "a game payload").toBeTruthy();
            expect(p.prompt.trim()).not.toBe("");
            expect(p.answer.text.trim()).not.toBe("");
            const steps = solveGame(p);
            expect(steps.length).toBeGreaterThan(0);
            const rows = d.table.M.length, cols = d.table.M[0].length;
            for (const s of steps) {
              expect(s.caption.trim()).not.toBe("");
              const v = s.gameView!;
              expect(v).toBeTruthy();
              if (v.hiRow !== undefined) expect(v.hiRow).toBeLessThan(rows);
              if (v.hiCol !== undefined) expect(v.hiCol).toBeLessThan(cols);
              if (v.hiCell) { expect(v.hiCell[0]).toBeLessThan(rows); expect(v.hiCell[1]).toBeLessThan(cols); }
              if (v.answer) expect(v.answer.rows).toBeLessThanOrEqual(v.answer.table.M.length);
              for (const t of [...v.lines, d.context ?? "", ...(d.explain?.flat() ?? [])].flatMap(maths)) {
                expect(() => katex.renderToString(t, { throwOnError: true }), t).not.toThrow();
              }
            }
            // a build or an "other" question ends with the whole table written
            const last = steps[steps.length - 1].gameView!;
            if (d.kind === "build" || d.kind === "other") expect(last.answer!.rows).toBe(d.answerTable!.M.length);
          }
        });
      }
    }
  }
});

describe("play-safe and stability answers agree with the brute-force reference", () => {
  for (const [sub, levels] of [["gtPlaySafe", [1, 2]], ["gtStable", [1, 2, 3]]] as const) {
    for (const level of levels) {
      it(`${sub} level ${level}`, () => {
        for (let n = 0; n < 150; n++) {
          const p = gen(playsafe, sub, level, level === 3 ? { psShows: n % 2 ? "b" : "a" } : {});
          const d = p.game as GameProblemData;
          const A = d.work ?? d.table;                       // A's table, whichever the question shows
          if (d.work) expect(d.table.M).toEqual(negateTranspose(d.work.M));
          const ref = referenceGame(A.M);
          // independent maximin / minimax, by loops
          let maximin = -Infinity, minimax = Infinity;
          for (const r of A.M) { let lo = Infinity; for (const v of r) lo = Math.min(lo, v); maximin = Math.max(maximin, lo); }
          for (let j = 0; j < A.M[0].length; j++) { let hi = -Infinity; for (const r of A.M) hi = Math.max(hi, r[j]); minimax = Math.min(minimax, hi); }
          expect(ref.stable).toBe(maximin === minimax);
          const t = p.answer.text.replace(/−/g, "-");
          if (sub !== "gtStable") expect(t).toContain(`maximin ${maximin}`);
          if (sub !== "gtPlaySafe") {
            expect(t.includes("Stable:")).toBe(ref.stable);
            expect(t.includes("Not stable")).toBe(!ref.stable);
            if (ref.stable) expect(t).toContain(`value of the game is ${ref.value}`);
          }
        }
      });
    }
  }
});

describe("pay-off matrices answers", () => {
  it("other: the answer is the negated, turned-over table, and negating alone would be wrong", () => {
    for (const level of [1, 2]) for (let n = 0; n < 150; n++) {
      const d = gen(payoffs, "gtBuild", level, { bdSituation: "other", otLayout: n % 2 ? "b" : "a" }).game!;
      expect(d.kind).toBe("other");
      expect(d.answerTable!.M).toEqual(negateTranspose(d.table.M));
      const negOnly = d.table.M.map((r) => r.map((v) => (v === 0 ? 0 : -v)));
      expect(JSON.stringify(negOnly)).not.toBe(JSON.stringify(d.answerTable!.M));
    }
  });
  it("build: shared totals convert as share minus half the total; cycles are antisymmetric; every table has both signs", () => {
    let shares = 0, cycles = 0, numbers = 0, others = 0;
    for (const level of [1, 2]) for (let n = 0; n < 300; n++) {
      const d = gen(payoffs, "gtBuild", level, { bdBoth: n % 2 ? "both" : "mine" }).game!;
      const A = d.answerTable!.M;
      expect(A.flat().some((v) => v > 0) && A.flat().some((v) => v < 0)).toBe(true);
      if (d.kind === "other") { others++; continue; }
      if (d.total) {
        shares++;
        d.table.M.forEach((r, i) => r.forEach((s, j) => expect(A[i][j]).toBe(s - d.total! / 2)));
        if (d.second) d.second.M.forEach((r, i) => r.forEach((s, j) => expect(s + d.table.M[i][j]).toBe(d.total)));
      } else if (A.length === 3 && A[0].length === 3 && d.context!.includes("beats")) {
        cycles++;
        A.forEach((r, i) => r.forEach((v, j) => expect(v).toBe(i === j ? 0 : -A[j][i])));
      } else numbers++;
    }
    expect(shares).toBeGreaterThan(50); expect(cycles).toBeGreaterThan(50); expect(numbers).toBeGreaterThan(50); expect(others).toBeGreaterThan(50);
  });
  it("read: the answer is the table's own entry, reply or row minimum", () => {
    for (const level of [1, 2, 3]) for (let n = 0; n < 200; n++) {
      const p = gen(payoffs, "gtRead", level);
      const d = p.game!, M = d.table.M;
      if (d.ask === "pair") { const [i, j] = d.cell!; expect(p.answer.text).toContain(String(Math.abs(M[i][j]))); }
      if (d.ask === "aBest") { const [i, j] = d.cell!; expect(Math.max(...M.map((r) => r[j]))).toBe(M[i][j]); expect(M.filter((r) => r[j] === M[i][j]).length).toBe(1); }
      if (d.ask === "bBest") { const [i, j] = d.cell!; expect(Math.min(...M[i])).toBe(M[i][j]); expect(M[i].filter((v) => v === M[i][j]).length).toBe(1); }
      if (d.ask === "guarantee" && d.atLeast === undefined) expect(p.answer.text.replace(/−/g, "-")).toBe(String(Math.min(...M[d.index!])));
    }
  });
});

describe("variety", () => {
  const draw = (level: number, options: Record<string, string> = {}, n = 400) => Array.from({ length: n }, () => gen(playsafe, "gtStable", level, options).game as GameProblemData);
  it("stable and unstable games both appear by default, at every level", () => {
    for (const level of [1, 2, 3]) {
      const ds = draw(level);
      const stable = ds.filter((d) => referenceGame((d.work ?? d.table).M).stable).length;
      expect(stable).toBeGreaterThan(100); expect(stable).toBeLessThan(300);
    }
  });
  it("level 1 has no ties; level 2 has tied play-safe strategies; the option can leave them out", () => {
    const tie = (d: GameProblemData) => { const M = (d.work ?? d.table).M; const mins = M.map((r) => Math.min(...r)); const mx = Math.max(...mins); const cm = M[0].map((_, j) => Math.max(...M.map((r) => r[j]))); return mins.filter((v) => v === mx).length > 1 || cm.filter((v) => v === Math.min(...cm)).length > 1; };
    expect(draw(1).filter(tie).length).toBe(0);
    expect(draw(2).filter(tie).length).toBeGreaterThan(20);
    expect(draw(2, { psTies: "no" }).filter(tie).length).toBe(0);
  });
  it("level 1: the row with the biggest entry is often not A's play-safe row", () => {
    const ds = draw(1);
    const traps = ds.filter((d) => { const M = d.table.M, top = Math.max(...M.flat()); const mins = M.map((r) => Math.min(...r)), mx = Math.max(...mins); return M.every((r, i) => !(r.includes(top) && mins[i] === mx)); }).length;
    expect(traps).toBeGreaterThan(160);
  });
  it("level 3 not-stable games are near misses", () => {
    for (const d of draw(3, { psType: "unstable" }, 150)) {
      const M = (d.work ?? d.table).M;
      const maximin = Math.max(...M.map((r) => Math.min(...r)));
      const minimax = Math.min(...M[0].map((_, j) => Math.max(...M.map((r) => r[j]))));
      expect(minimax - maximin).toBe(1);
    }
  });
  it("entries keep to the level's range and both signs appear in every table", () => {
    for (const level of [1, 2, 3]) for (const d of draw(level, {}, 100)) {
      const f = d.table.M.flat();
      expect(Math.max(...f)).toBeLessThanOrEqual(12); expect(Math.min(...f)).toBeGreaterThanOrEqual(level === 1 ? -5 : -9);
      expect(f.some((v) => v > 0) && f.some((v) => v < 0)).toBe(true);
    }
  });
});

describe("the working of both tools is written in LaTeX", () => {
  const outside = (s: string): string => s.split(/(\$[^$]+\$)/g).filter((_, i) => i % 2 === 0).join(" ");
  it("strategy names, minus signs and numbers are never left as plain text in a caption or a working line", () => {
    for (const { seed } of ALL) for (const st of seed.subTools) for (let level = 1; level <= (st.levels ?? 3); level++) for (let n = 0; n < 20; n++) {
      for (const s of solveGame(gen(seed, st.key, level))) {
        for (const t of [s.caption, ...s.gameView!.lines]) {
          const plain = outside(t);
          expect(plain, t).not.toMatch(/[A-Z][₀-₉]/);
          expect(plain, t).not.toMatch(/−\d/);
          expect(plain, t).not.toMatch(/\d/);
        }
      }
    }
  });
});

import { describe, expect, it } from "vitest";
import { generateLpExam } from "../shared/decision/lpExam";
import { condenseLpWorking } from "../shared/decision/lpCondense";

// The folded working must end on the same page as the full working, add up the same new lines, and be shorter wherever a run could be folded.
describe("lpCondense", () => {
  for (const chain of ["lpF", "lpG1", "lpS2"] as const) {
    it(`${chain}: same final page, same new lines, fewer steps`, () => {
      for (let n = 0; n < 15; n++) {
        const p = generateLpExam(2, chain);
        for (const part of p.exam!.parts) {
          const raw = part.working ?? [], short = condenseLpWorking(raw);
          expect(short.length).toBeLessThanOrEqual(raw.length);
          if (!raw.length) continue;
          const v = (s: (typeof raw)[number]) => s.lpView ?? s.gxView;
          const rl = v(raw[raw.length - 1]), sl = v(short[short.length - 1]);
          expect(sl?.rows.length).toBe(rl?.rows.length);
          expect(short.flatMap((s) => s.more ?? [s]).length).toBe(raw.length);
        }
      }
    });
  }
  it("folds a formulation to a step per constraint", () => {
    const p = generateLpExam(2, "lpF");
    const raw = p.exam!.parts[0].working!, short = condenseLpWorking(raw);
    expect(short.length).toBeLessThan(raw.length * 0.65);
  });
});

import { generateProblem } from "../shared/decision/lpProblem";
import { solveLp } from "../shared/decision/lpSolve";
describe("lpCondense — the Formulating skill tool", () => {
  it("folds a formulated problem to a step per constraint, ending on the same page", () => {
    for (let n = 0; n < 20; n++) for (const lv of [1, 2, 3]) {
      const q = generateProblem(lv, { vars: [2], objective: ["max"], integers: true, table: false, limits: [1, 2], single: false, situations: ["half", "eitherOr", "remainder", "relation", "blend"] } as never);
      const raw = solveLp({ lp: q.data, prompt: q.prompt, kind: q.data.kind, level: lv } as never), short = condenseLpWorking(raw);
      expect(short.length).toBeLessThan(raw.length);
      expect(short[short.length - 1].lpView?.rows.length).toBe(raw[raw.length - 1].lpView?.rows.length);
      expect(short.flatMap((s) => s.more ?? [s]).length).toBe(raw.length);
    }
  });
});

import { graphicalProps } from "../tools/Decision/GraphicalLP";
import { formulatingProps } from "../tools/Decision/FormulatingLP";
import { resolvedOptions } from "../shared/decision/options";
describe("lpCondense — the Graphical skill tool (Studio)", () => {
  const groups = graphicalProps.config.options ?? [];
  const cases = [["region", 1], ["region", 3], ["solve", 1], ["solve", 3], ["integer", 2], ["reason", 1], ["reason", 2]] as const;
  it("every sub-tool folds to the same final page with the same new lines, and never gets longer", () => {
    for (const [sub, lv] of cases) for (let n = 0; n < 12; n++) {
      const p = graphicalProps.generate(lv, { subTool: sub, options: resolvedOptions(groups, {}, lv, sub) });
      const raw = graphicalProps.solve(p), short = condenseLpWorking(raw);
      expect(short.length).toBeLessThanOrEqual(raw.length);
      expect(short.flatMap((s) => s.more ?? [s]).length).toBe(raw.length);
      expect(short[short.length - 1].gxView?.rows.length).toBe(raw[raw.length - 1].gxView?.rows.length);
    }
  });
  it("folds the lines and the corners of a region, and leaves a lone step alone", () => {
    const p = graphicalProps.generate(1, { subTool: "region", options: resolvedOptions(groups, {}, 1, "region") });
    const raw = graphicalProps.solve(p), short = condenseLpWorking(raw);
    expect(short.length).toBeLessThan(raw.length);
    expect(short.some((s) => s.phase === "Corners" && (s.more?.length ?? 0) > 1)).toBe(true);
    expect(short.filter((s) => !s.more).length).toBeGreaterThan(0);
  });
});

describe("Formulating LP — Common Slips and Number Check", () => {
  const groups = formulatingProps.config.options ?? [];
  const phases = (sub: string, ch: Record<string, string>) => {
    const set = new Set<string>();
    for (let i = 0; i < 20; i++) for (const lv of [1, 2, 3]) {
      const p = formulatingProps.generate(lv, { subTool: sub, options: resolvedOptions(groups, ch, lv, sub) });
      formulatingProps.solve(p).forEach((s) => s.phase && set.add(s.phase));
    }
    return [...set];
  };
  for (const sub of ["constraint", "problem"]) {
    it(`${sub}: off by default, on when switched on`, () => {
      expect(phases(sub, {}).some((x) => /slip|^Check$/i.test(x))).toBe(false);
      const on = phases(sub, { lpSlips: "show", lpChecks: "show" });
      expect(on.some((x) => /slip/i.test(x))).toBe(true);
      expect(on.includes("Check")).toBe(true);
    });
  }
  it("a question made with no option set leaves them out too", () => {
    const p = formulatingProps.generate(2, { subTool: "constraint", options: {} });
    expect(formulatingProps.solve(p).some((s) => /slip|^Check$/i.test(s.phase ?? ""))).toBe(false);
  });
});

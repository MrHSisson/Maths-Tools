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

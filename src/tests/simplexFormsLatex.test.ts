import { describe, expect, it } from "vitest";
import { __seed } from "../tools/Decision/SimplexAlgorithm";
import { solveSimplex } from "../shared/decision/lpSimplexSolve";
import { withSeededRandom } from "./seededRandom";

// Non-standard problems: every KaTeX cell of the working must keep its backslashes (a single "\t" or "\q" in a template string silently turns into a tab or "q")
describe("Simplex Non-standard working", () => {
  it("has no control characters or stripped LaTeX commands in its maths", () => {
    for (let seed = 1; seed <= 40; seed++) for (const level of [1, 2, 3]) withSeededRandom(seed, () => {
      const p = __seed.generate(level, { subTool: "forms", options: { sxStage1: "feasible", sxStage2: "feasible", sxStage3: "feasible" } } as never);
      for (const st of solveSimplex(p)) for (const b of st.sxView?.blocks ?? []) {
        const cells = b.k === "tab" ? [...b.head, ...b.rows.flat(), ...(b.ops ?? [])] : b.rows.filter((r) => !["words", "note", "head", "gap"].includes(r.k)).map((r) => r.t);
        for (const c of cells) { expect(c).not.toMatch(/[\t\f\v\b]/); expect(c).not.toMatch(/(^|[^\\a-z])(quad|checkmark|ext\{)/); }
      }
    });
  });
});

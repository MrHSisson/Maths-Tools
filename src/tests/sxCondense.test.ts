import { describe, expect, it } from "vitest";
import { simplexProps } from "../tools/Decision/SimplexAlgorithm";
import { condenseSimplexWorking } from "../shared/decision/sxCondense";
import { resolvedOptions } from "../shared/decision/options";

describe("condenseSimplexWorking — the Simplex skill tool (Studio)", () => {
  const groups = simplexProps.config.options ?? [];
  const cases = [["setup", 1], ["setup", 3], ["interpret", 1], ["practical", 1], ["solve", 1], ["solve", 3], ["forms", 1], ["forms", 2], ["forms", 3]] as const;
  it("keeps the final page, never gets longer, and folds each pivot column with its ratio test", () => {
    let folded = 0;
    for (const [sub, lv] of cases) for (let n = 0; n < 10; n++) {
      const p = simplexProps.generate(lv, { subTool: sub, options: resolvedOptions(groups, {}, lv, sub) });
      const raw = simplexProps.solve(p), short = condenseSimplexWorking(raw);
      expect(short.length).toBeLessThanOrEqual(raw.length);
      expect(short[short.length - 1]).toBe(raw[raw.length - 1]);
      for (const s of short) if (s.more) { expect(s.more.length).toBe(2); folded++; expect(s.caption.startsWith(s.more[0].caption)).toBe(true); }
      const words = (l: typeof raw) => l.map((s) => s.caption).join(" ");
      expect(words(short.flatMap((s) => s.more ?? [s]))).toBe(words(raw));   // nothing lost: the run behind a step is the original working
    }
    expect(folded).toBeGreaterThan(0);
  });
});

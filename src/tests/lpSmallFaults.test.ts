import { describe, it, expect } from "vitest";
import { words } from "../shared/decision/lpGraphGen";
import { CONTEXTS } from "../shared/decision/lpGen";
import { __seed } from "../tools/Decision/FormulatingLP";

describe("linear programming: small faults stay fixed", () => {
  it("offers each Formulating option once", () => {
    const seen = __seed.options.map((o) => JSON.stringify(o, (_k, v) => (typeof v === "function" ? String(v) : v)));
    expect(new Set(seen).size).toBe(seen.length);
  });
  it("uses the singular noun for a bound of one", () => {
    const [s] = words([{ a: 1, b: 0, op: "≥", c: 1 }], CONTEXTS[0], [{ plural: "wraps", singular: "wrap" }, { plural: "salads", singular: "salad" }]);
    expect(s).toMatch(/^At least 1 wrap must be /);
  });
});

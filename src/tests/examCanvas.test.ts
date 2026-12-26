import { describe, it, expect } from "vitest";
// @ts-expect-error a plain script with no types
import { render } from "../../scripts/examFamilies.mjs";
import { EXAM_FAMILIES } from "../shared/examCanvas/families";
import generated from "../shared/examCanvas/families.ts?raw";

describe("exam canvas", () => {
  it("families.ts matches the condensed files (run node scripts/examFamilies.mjs)", () => {
    expect(generated).toBe(render());
  });
  it("every chain has its own key, apart from the family keys", () => {
    for (const families of Object.values(EXAM_FAMILIES)) {
      const keys = ["any", ...families.map((f) => f.key), ...families.flatMap((f) => f.chains.map((c) => c.key))];
      expect(new Set(keys).size).toBe(keys.length);
    }
  });
});

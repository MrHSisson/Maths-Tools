import { describe, expect, it } from "vitest";
import { isConcealed } from "../decks/clicks";

describe("isConcealed (click order)", () => {
  it("shows an element from its click, as before", () => {
    expect(isConcealed({}, 0)).toBe(false);
    expect(isConcealed({ step: 2 }, 1)).toBe(true);
    expect(isConcealed({ step: 2 }, 2)).toBe(false);
    expect(isConcealed({ step: 2 }, undefined)).toBe(false);
  });
  it("hides an element again on its hideAt click", () => {
    const bubble = { step: 1, hideAt: 3 };
    expect([0, 1, 2, 3, 4].map((c) => isConcealed(bubble, c))).toEqual([true, false, false, true, true]);
  });
  it("draws a temporary highlight in the editor but not in print", () => {
    expect(isConcealed({ step: 1, hideAt: 2 }, undefined, true)).toBe(false);
    expect(isConcealed({ step: 1, hideAt: 2 }, undefined, false)).toBe(true);
  });
});

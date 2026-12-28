import { describe, expect, it } from "vitest";
import { emptyPlan, isProjectPlan, makeNode } from "../../api/_projectPlan";
import { velocity, customSize, addFlag, FLAG_CARD, framedPath, scaleOf, sizeOf } from "../preview/preview";

describe("phone preview", () => {
  it("frames only pages of this site, never itself", () => {
    expect(framedPath("/rounding?level=2")).toBe("/rounding?level=2");
    for (const bad of [null, "", "https://example.com", "//example.com", "/\\example.com", "/preview", "/preview?path=/x"]) expect(framedPath(bad)).toBe("/");
    expect(framedPath("/preview-tool")).toBe("/preview-tool");
  });

  it("scales the whole screen to fit, or fills the width", () => {
    const stage = { width: 683, height: 192 };
    expect(scaleOf(sizeOf("laptop"), stage, "screen", 1)).toBe(0.25);
    expect(scaleOf(sizeOf("laptop"), stage, "width", 2)).toBe(1);
    expect(sizeOf("nonsense").id).toBe("laptop");
  });

  it("restores laptop dimensions from links and rejects excessive or malformed sizes", () => {
    expect(sizeOf("1536x864")).toMatchObject({ width: 1536, height: 864 });
    for (const id of ["0x0", "9999x9999", "800x100", "1440x900.5", "1440x900px"]) {
      expect(customSize(id)).toBeUndefined();
      expect(sizeOf(id).id).toBe("laptop");
    }
  });

  it("has a dead zone, accelerates and caps diagonal speed", () => {
    expect(velocity(0.04, 0.04)).toEqual({ x: 0, y: 0 });
    expect(velocity(1, 0).x).toBeGreaterThan(2 * velocity(0.5, 0).x);
    const { x, y } = velocity(-2, 2);
    expect(x).toBe(-y);
    expect(Math.hypot(x, y)).toBeCloseTo(velocity(1, 0).x);
  });

  const plan = { ...emptyPlan, nodes: [makeNode("rounding", null, "Rounding", "branch")] };
  it("adds a flag as a Fix on the tool's card", () => {
    const out = addFlag(plan, { id: "flag-1", note: " Answer overlaps ", detail: "d", cards: ["subtool:rounding:none", "rounding"] });
    expect(out.card).toBe("Rounding");
    expect(out.plan.nodes[out.plan.nodes.length - 1]).toMatchObject({ parent: "rounding", kind: "task", list: "fix", title: "Answer overlaps" });
    expect(isProjectPlan(out.plan)).toBe(true);
  });

  it("keeps one card for pages with none", () => {
    const once = addFlag(plan, { id: "flag-1", note: "a", detail: "", cards: [] }).plan;
    const twice = addFlag(once, { id: "flag-2", note: "b", detail: "", cards: [] }).plan;
    expect(twice.nodes.filter(n => n.id === FLAG_CARD)).toHaveLength(1);
    expect(isProjectPlan(twice)).toBe(true);
  });
});

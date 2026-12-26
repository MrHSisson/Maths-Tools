import { describe, expect, it } from "vitest";
import { emptyPlan, isProjectPlan, makeNode } from "../../api/_projectPlan";
import { addFlag, FLAG_CARD, framedPath, scaleOf, sizeOf } from "../preview/preview";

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

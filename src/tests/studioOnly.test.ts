import { expect, it } from "vitest";
import { isStudioOnly, STUDIO_ONLY } from "../shared/studioLive";
import { ALL_TOOLS, STUDIO_PAGE } from "../registry";

it("every Studio-only tool is published and has the Studio page its address is matched by", () => {
  for (const id of STUDIO_ONLY) {
    const tool = ALL_TOOLS.find((t) => t.id === id)!;
    expect(tool.enabled, id).not.toBe(false);
    expect(STUDIO_PAGE[id]).toBe(`/studio-${id}`);
    expect([tool.path, `${STUDIO_PAGE[id]}?tool=x`].every(isStudioOnly), id).toBe(true);
  }
  expect(isStudioOnly("/cpa-times")).toBe(false);
});

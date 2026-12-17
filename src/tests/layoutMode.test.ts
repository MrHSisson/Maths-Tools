import { describe, expect, it } from "vitest";
import { TABLET_VIEWPORT, layoutModeOf, tabletViewportOf } from "../shared/layoutMode";

describe("layout mode", () => {
  it("phone up to 640 wide, laptop beyond", () => {
    expect(layoutModeOf(390)).toBe("phone");
    expect(layoutModeOf(640)).toBe("phone");
    expect(layoutModeOf(641)).toBe("laptop");
    expect(layoutModeOf(1024)).toBe("laptop");
    expect(layoutModeOf(1366)).toBe("laptop");
  });
  it("a screen held upright up to 1180 wide is the mobile view; sideways it is the desktop view", () => {
    expect(layoutModeOf(768, true)).toBe("phone");     // an iPad mini upright
    expect(layoutModeOf(820, true)).toBe("phone");     // an iPad upright
    expect(layoutModeOf(1180, true)).toBe("phone");
    expect(layoutModeOf(1181, true)).toBe("laptop");
    expect(layoutModeOf(1180, false)).toBe("laptop");  // an iPad sideways
    expect(layoutModeOf(1366, false)).toBe("laptop");
  });
});

describe("the tablet viewport", () => {
  const base = { coarse: true, shortSide: 744, portrait: true, override: null } as const;
  it("a touch tablet is laid out at a phone's width upright and a laptop's sideways, then scaled", () => {
    expect(tabletViewportOf(base)).toBe(TABLET_VIEWPORT.upright);
    expect(tabletViewportOf({ ...base, portrait: false })).toBe(TABLET_VIEWPORT.sideways);
  });
  it("a phone, a mouse-driven laptop, or a View as choice is left alone", () => {
    expect(tabletViewportOf({ ...base, shortSide: 390 })).toBeNull();
    expect(tabletViewportOf({ ...base, coarse: false, shortSide: 768 })).toBeNull();
    expect(tabletViewportOf({ ...base, override: "laptop" })).toBeNull();
  });
});

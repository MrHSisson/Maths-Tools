import { describe, expect, it } from "vitest";
import { chooseCamera, frameLayout, initialView } from "../shared/useVisualiser";

describe("visualiser", () => {
  const internal = { deviceId: "1", label: "Integrated webcam" };
  const external = { deviceId: "2", label: "USB visualiser" };
  it("uses a remembered choice first and otherwise prefers a document camera", () => {
    expect(chooseCamera([internal, external], "1")).toBe(internal);
    expect(chooseCamera([internal, external], "unplugged")).toBe(external);
    expect(chooseCamera([], "1")).toBeUndefined();
  });
  it("fits a rotated landscape page inside portrait bounds", () => {
    expect(frameLayout(300, 400, 800, 600, { ...initialView, angle: 90 })).toMatchObject({ w: 300, h: 400 });
    expect(frameLayout(300, 400, 800, 600, { ...initialView, angle: 270 })).toMatchObject({ w: 300, h: 400 });
  });
  it("clamps dragging to the edge of a magnified frame", () => {
    expect(frameLayout(400, 300, 800, 600, { ...initialView, zoom: 2, x: 1, y: -1 })).toMatchObject({ dx: 200, dy: -150 });
    expect(frameLayout(400, 300, 800, 600, { ...initialView, x: 1, y: 1 })).toMatchObject({ dx: 0, dy: 0 });
    expect(frameLayout(400, 400, 800, 600, { ...initialView, fill: true }).h).toBe(400);
  });
});

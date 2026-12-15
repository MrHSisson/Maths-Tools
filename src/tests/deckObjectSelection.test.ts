import { describe, expect, it } from "vitest";
import { copyObjects, paintFormat, selectionIds, toggleObject } from "../decks/objectSelection";
import type { DeckElement } from "../decks/types";

const a: DeckElement = { kind: "shape", id: "a", groupId: "pair", shape: "rect", fill: "#f00", x: 10, y: 20, w: 100, h: 50 };
const b = { ...a, id: "b" };
const c = { ...a, id: "c", groupId: undefined };
const slide = [a, b, c];

describe("deck object tools", () => {
  it("selects and toggles all members together", () => {
    expect(selectionIds(slide, ["b"])).toEqual(["a", "b"]);
    expect(toggleObject(slide, ["a", "c"], "b")).toEqual(["c"]);
    expect(toggleObject(slide, ["c"], "a")).toEqual(["c", "a", "b"]);
  });
  it("keeps copies together without linking them back to the source", () => {
    let i = 0;
    const copies = copyObjects(slide, () => String(++i));
    expect(copies[0].groupId).toEqual(copies[1].groupId);
    expect(copies[0].groupId).not.toBe("pair");
    expect(selectionIds([...slide, ...copies], [copies[0].id])).toEqual(copies.slice(0, 2).map(el => el.id));
    expect(copies[2].groupId).toBeUndefined();
  });
  it("applies only the appearance, keeping content, position, timing and grouping", () => {
    const target = { ...c, shape: "ellipse" as const, x: 200, step: 2, fill: "#00f" };
    expect(paintFormat(a, target)).toMatchObject({ ...target, fill: a.fill });
    const text = { ...c, kind: "text" as const, size: 42, text: "Target" };
    expect(paintFormat(a, text)).toBe(text);
    expect(paintFormat({ ...text, text: "Source", size: 50, font: "Georgia" }, text))
      .toMatchObject({ text: "Target", font: "Georgia", size: 50 });
  });
});

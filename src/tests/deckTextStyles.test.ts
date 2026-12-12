import { describe, expect, it } from "vitest";
import { changeText, formatText, styledLines, styleAt, type TextBox } from "../decks/textStyles";

const box: TextBox = { kind: "text", id: "t", x: 0, y: 0, w: 500, h: 80, size: 40, text: "First middle last" };
const middle = { start: 6, end: 12 };
const bold = { ...box, ...formatText(box, middle, { bold: true }) };

describe("Slide text formatting", () => {
  it("stores only the selected words and survives JSON storage", () => {
    expect(JSON.parse(JSON.stringify(bold)).runs).toEqual([{ ...middle, bold: true }]);
    expect(formatText(bold, middle, { bold: false }).runs).toBeUndefined();
  });
  it("keeps independent styles across intersecting selections", () => {
    const mixed = { ...bold, ...formatText(bold, { start: 9, end: 17 }, { italic: true }) };
    expect(styleAt(mixed, 10)).toMatchObject({ bold: true, italic: true });
    expect(styleAt(mixed, 15).bold).toBeFalsy();
    const all = { ...mixed, ...formatText(mixed, { start: 0, end: 0 }, { bold: false }) };
    expect(all.runs).toEqual([{ start: 9, end: 17, italic: true }]);
  });
  it("shifts runs after insertions and deletes empty runs", () => {
    expect(changeText(bold, "🟢 " + box.text, 3).runs).toEqual([{ start: 9, end: 15, bold: true }]);
    expect(changeText(bold, "First  last", 6).runs).toBeUndefined();
  });
  it("retains emphasis when replacing a selected word", () => {
    expect(changeText(bold, "First new last", 9).runs).toEqual([{ start: 6, end: 9, bold: true }]);
  });
  it("can turn off emphasis on one word in a bold title", () => {
    const title = { ...box, bold: true };
    const mixed = { ...title, ...formatText(title, middle, { bold: false, colour: "#4338ca" }) };
    expect(styleAt(mixed, 7)).toMatchObject({ bold: false, colour: "#4338ca" });
    expect(styleAt(mixed, 13).bold).toBe(true);
  });
  it("keeps equations and blank lines intact", () => {
    const formula = { ...box, text: "Use $x^2$\n\nNext" };
    const lines = styledLines({ ...formula, ...formatText(formula, { start: 0, end: 6 }, { underline: true }) });
    expect(lines.map(line => line.map(r => r.text))).toEqual([["Use ", "$x^2$"], [], ["Next"]]);
  });
});

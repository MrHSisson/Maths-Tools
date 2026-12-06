import { describe, it, expect } from "vitest";
import { numberLineStripsSheet, whiteboardNumberLineSheet, numberLineSheet, placeValueSheet, binarySheet, ratioTableSheet, gridSheet, hundredSquareSheet, trigGraphSheet, printableHtml } from "../shared/printables";
import { TOOLS } from "../admin/facts";
import { PRINTABLE_LIBRARY } from "../shared/printableLibrary";

// Printables are ready-made sheets of one SVG cell on an A4 grid. A tool offers them only when its working is built on a picture
// the student draws or fills in on a blank.
const SHEETS = [numberLineStripsSheet(), whiteboardNumberLineSheet(), numberLineSheet(), placeValueSheet(), binarySheet(), ratioTableSheet(), gridSheet(), hundredSquareSheet(), trigGraphSheet()];
const BLANKS = ["Number line", "Place value table", "Ratio table", "Graph"];

describe("printables", () => {
  it("every sheet is a well-formed SVG cell on a sensible grid, with its own menu label", () => {
    for (const s of SHEETS) {
      expect(s.cell.startsWith("<svg viewBox=")).toBe(true);
      expect(s.cell.endsWith("</svg>")).toBe(true);
      expect(s.columns).toBeGreaterThanOrEqual(1);
      expect(s.rows).toBeGreaterThanOrEqual(1);
      expect(s.label.trim()).not.toBe("");
    }
    const labels = SHEETS.map(s => s.label);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it("the trig graph sheet is three different graphs, one to a row, each titled", () => {
    const s = trigGraphSheet();
    expect(s.cells).toHaveLength(s.columns * s.rows);
    expect(new Set(s.cells).size).toBe(3);
    ["sin", "cos", "tan"].forEach((f, i) => expect(s.cells![i]).toContain(`y = ${f} x`));
    expect((printableHtml(s).match(/class="c"/g) ?? []).length).toBe(3);
    expect(printableHtml(numberLineSheet()).match(/class="c"/g)!.length).toBe(10);   // a sheet with one cell still repeats it
  });

  it("only tools built on a blank the student fills in offer one", () => {
    const wrong = TOOLS.filter(t => t.shell === "ToolShell" && t.printables && !t.representations.some(r => BLANKS.includes(r))).map(t => t.id);
    expect(wrong).toEqual([]);
  });

  it("the pupil strips are eight sideways cut-out rows, −10 to 10, on one landscape page", () => {
    const s = numberLineStripsSheet(), html = printableHtml(s);
    expect(s.rows).toBe(8);
    expect(s.cut).toBe(true);
    for (let n = -10; n <= 10; n++) expect(s.cell).toContain(`>${n < 0 ? "−" + -n : n}</text>`);
    expect(html).toContain("size:A4 landscape");
    expect(html.match(/class="page"/g)!.length).toBe(1);
  });

  it("the whiteboard line is −15 to 15 across four strips on two landscape pages, 8 marks to a strip but the last", () => {
    const s = whiteboardNumberLineSheet(), html = printableHtml(s);
    expect(s.cells).toHaveLength(4);
    expect(html).toContain("size:A4 landscape");
    expect(html.match(/class="page"/g)!.length).toBe(2);
    const marks = s.cells!.map(c => (c.match(/<line x1="[\d.]+" y1="28"/g) ?? []).length);
    expect(marks).toEqual([8, 8, 8, 7]);
    for (let n = -15; n <= 15; n++) expect(s.cells!.join("")).toContain(`>${n < 0 ? "−" + -n : n}</text>`);
  });

  it("every library sheet is unique, has a plain sentence, and a sheet no tool offers still has a home", () => {
    const ids = PRINTABLE_LIBRARY.map(l => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of PRINTABLE_LIBRARY) { expect(l.about.trim().length).toBeGreaterThan(10); expect(l.pages).toBeGreaterThanOrEqual(1); }
    expect(PRINTABLE_LIBRARY.find(l => l.id === "number-line-whiteboard")!.pages).toBe(2);
    expect(PRINTABLE_LIBRARY.filter(l => l.alsoIn.length === 0).length).toBeGreaterThan(0);
  });
});

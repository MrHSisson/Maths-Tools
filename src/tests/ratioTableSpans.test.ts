import { describe, expect, it } from "vitest";
import { rStepBuild } from "../shared";
import type { RatioTableData } from "../shared";
import { ratioTableSlide } from "../decks/layouts";
import { stagedClicks } from "../decks/SlideCanvas";
import { checkDeckContent } from "../decks/deckChecks";
import type { DeckDef, DeckElement } from "../decks/types";

const data = (s: ReturnType<typeof rStepBuild>[number]) => s.extra as RatioTableData;
const deckOf = (slides: DeckDef["slides"]): DeckDef => ({ id: "t", title: "t", summary: "t", slides });

describe("rStepBuild without options is the table it always was", () => {
  const steps = rStepBuild("Scale to 1 hour:", ["Miles", "Hours"], [[30, 2], [15, 1], [75, 5]], ["\\div 2", "\\times 5"]);

  it("grows a row and its arrow per step, with no new fields", () => {
    expect(steps.map((s) => data(s).rows.length)).toEqual([1, 2, 3]);
    expect(steps.map((s) => data(s).operations.length)).toEqual([0, 1, 2]);
    steps.forEach((s) => {
      const d = data(s);
      expect(d.spans).toBeUndefined();
      expect(d.lanes).toBeUndefined();
      expect(d.emphasis).toBeUndefined();
      expect(d.marks).toBeUndefined();
      expect(d.opSides).toBeUndefined();
    });
    expect(steps[1].plain).toBe("Divide both by 2");
  });
});

describe("rStepBuild with arrows that skip rows", () => {
  // Two given rows, then A : B scaled by 3 (from row 0), then B : C scaled by 5 (from row 1), then the answer.
  const headers = ["A", "B", "C"];
  const rows = [["2", "5", " "], [" ", "3", "4"], ["6", "15", " "], [" ", "15", "20"], ["6", "15", "20"]];
  const steps = rStepBuild("Write both ratios", headers, rows, ["\\times 3", "\\times 5"], {
    spans: [[0, 2], [1, 3]], sides: ["left", "right"], emphasis: [4], marks: [[2, 1], [3, 1]],
    captions: ["Write both ratios", "Write both ratios", "Multiply every part by 3", "Multiply every part by 5", "Join them"],
  });

  it("shows an arrow only once the row it ends at is drawn", () => {
    expect(steps.map((s) => data(s).operations.length)).toEqual([0, 0, 1, 2, 2]);
    expect(data(steps[2]).spans).toEqual([[0, 2]]);
    expect(data(steps[3]).spans).toEqual([[0, 2], [1, 3]]);
    expect(data(steps[3]).opSides).toEqual(["left", "right"]);
  });

  it("marks matching cells and the answer row only once their row is drawn", () => {
    expect(data(steps[2]).marks).toEqual([[2, 1]]);
    expect(data(steps[3]).marks).toEqual([[2, 1], [3, 1]]);
    expect(data(steps[3]).emphasis).toEqual([]);
    expect(data(steps[4]).emphasis).toEqual([4]);
  });

  it("uses the captions it is given", () => {
    expect(steps.map((s) => s.plain)).toEqual(["Write both ratios", "Write both ratios", "Multiply every part by 3", "Multiply every part by 5", "Join them"]);
  });
});

describe("a deck ratio table with arrows that skip rows", () => {
  const table = {
    headers: ["A", "B", "C"],
    rows: [["2", "5", " "], [" ", "3", "4"], ["6", "15", " "], [" ", "15", "20"], ["6", "15", "20"]],
    operations: ["\\times 3", "\\times 5"],
    spans: [[0, 2], [1, 3]] as [number, number][],
    sides: ["left", "right"] as ("left" | "right")[],
    emphasis: [4],
    marks: [[2, 1], [3, 1]] as [number, number][],
    given: 2,
  };

  it("passes the deck checks and counts one click per further row", async () => {
    const slide = ratioTableSlide("a", "t", "", table, "filled", true);
    expect((await checkDeckContent(deckOf([slide]))).problems).toEqual([]);
    expect(stagedClicks(slide.els.find((e) => e.kind === "ratioTable") as DeckElement)).toBe(4);
  });

  it("is caught when an arrow does not run from a row to a later row, or is out of order", async () => {
    const wrongEnd = ratioTableSlide("a", "t", "", { ...table, spans: [[0, 2], [3, 3]] });
    const outOfOrder = ratioTableSlide("b", "t", "", { ...table, spans: [[1, 3], [0, 2]] });
    const missing = ratioTableSlide("c", "t", "", { ...table, operations: ["\\times 3"] });
    const report = await checkDeckContent(deckOf([wrongEnd, outOfOrder, missing]));
    const text = report.problems.join("\n");
    expect(text).toMatch(/one factor per arrow/);
    expect(text).toMatch(/in order of the row they end at/);
    expect(report.problems.length).toBeGreaterThanOrEqual(3);
  });
});

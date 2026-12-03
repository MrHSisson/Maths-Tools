import { describe, expect, it } from "vitest";
import { acrossTotal, areaCells, areaProblems, areaProduct, areaText, cellProduct, downTotal, shares, sumText } from "../shared/areaModel";
import { jumpClick, lineClicks, lineEnd, numberLineProblems, repeatedJumps, tickLabels } from "../shared/numberLine";
import { S } from "../decks/builder";
import { checkDeckContent } from "../decks/deckChecks";
import { stagedClicks } from "../decks/SlideCanvas";
import type { DeckDef, DeckElement } from "../decks/types";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NumberLineEl } from "../decks/NumberLine";

describe("the area model", () => {
  it("21 lots of 12: every box is its row part times its column part and they add to the product", () => {
    const across = [10, 2], down = [20, 1];
    expect(areaCells(across, down).map((c) => c.value)).toEqual([200, 40, 10, 2]);
    expect(areaProduct(across, down)).toBe(252);
    expect(acrossTotal(across)).toBe(12);
    expect(downTotal(down)).toBe(21);
    expect(sumText(across, down)).toBe("200 + 40 + 10 + 2 = 252");
    expect(areaText(across, down)).toBe("Area of a 21 by 12 rectangle = 252");
  });

  it("23 × 14 and a 2 × 3 grid (13 × 325) give the recomputed products", () => {
    expect(areaProduct([10, 4], [20, 3])).toBe(322);
    expect(areaCells([10, 4], [20, 3]).map((c) => c.value)).toEqual([200, 80, 30, 12]);
    expect(areaProduct([300, 20, 5], [10, 3])).toBe(4225);
    expect(areaCells([300, 20, 5], [10, 3]).reduce((a, c) => a + c.value, 0)).toBe(4225);
  });

  it("a box is written as its multiplication, side part first", () => {
    expect(cellProduct(20, 10)).toBe("20 × 10");
    expect(cellProduct(1, 2)).toBe("1 × 2");
  });

  it("the shares add to one, equal by default and to scale with a floor", () => {
    expect(shares([10, 2], false)).toEqual([0.5, 0.5]);
    const s = shares([20, 1], true);
    expect(s.reduce((a, b) => a + b, 0)).toBeCloseTo(1);
    expect(s[0]).toBeGreaterThan(s[1]);
    expect(s[1]).toBeGreaterThan(0.1);
  });

  it("names what is wrong: nothing split, a zero or fractional part, too many parts, a repeated or unknown click", () => {
    expect(areaProblems([12], [21])[0]).toMatch(/nothing is split/);
    expect(areaProblems([10, 0], [20, 1])[0]).toMatch(/whole number/);
    expect(areaProblems([1, 2, 3, 4, 5], [2, 1])[0]).toMatch(/1 to 4/);
    expect(areaProblems([10, 2], [20, 1], ["values", "values"])[0]).toMatch(/twice/);
    expect(areaProblems([10, 2], [20, 1])).toEqual([]);
  });
});

describe("the number line with jumps", () => {
  it("12 jumps of 3 and 3 jumps of 12 both end at 36", () => {
    expect(repeatedJumps(3, 12)[11]).toEqual({ from: 33, to: 36 });
    expect(lineEnd(repeatedJumps(3, 12))).toBe(36);
    expect(lineEnd(repeatedJumps(12, 3))).toBe(36);
  });

  it("labels 0 and the landings, thinned when they would crowd, and always the last", () => {
    expect(tickLabels(repeatedJumps(12, 3), 36)).toEqual([0, 12, 24, 36]);
    const thin = tickLabels(repeatedJumps(12, 21), 252);
    expect(thin[0]).toBe(0);
    expect(thin[thin.length - 1]).toBe(252);
    expect(thin.length).toBeLessThan(22);
    expect(tickLabels(repeatedJumps(3, 12), 36, 4)).toEqual([0, 12, 24, 36]);
  });

  it("jumps can share a click: ten on the first click, then two on the second", () => {
    const jumps = [...repeatedJumps(21, 10).map((j) => ({ ...j, click: 1 })), ...repeatedJumps(21, 2).map((j) => ({ from: j.from + 210, to: j.to + 210, click: 2 }))];
    expect(lineEnd(jumps)).toBe(252);
    expect(jumps.map(jumpClick)).toEqual([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2]);
    expect(lineClicks(jumps)).toBe(2);
    expect(lineClicks(repeatedJumps(3, 12))).toBe(12);
    expect(numberLineProblems([{ from: 0, to: 3, click: 0 }])[0]).toMatch(/click/);
  });

  it("names what is wrong: a backwards jump, a jump past the end, too many jumps", () => {
    expect(numberLineProblems([{ from: 5, to: 3 }])[0]).toMatch(/bigger one/);
    expect(numberLineProblems([{ from: 0, to: 9 }], 6)[0]).toMatch(/past the end/);
    expect(numberLineProblems(repeatedJumps(1, 41))[0]).toMatch(/at most/);
    expect(numberLineProblems(repeatedJumps(3, 12))).toEqual([]);
  });
});

describe("the two slide pieces in a deck", () => {
  it("a staged area model takes one click per stage; a staged number line one per jump", () => {
    const area = S.areaModel("a", "x").els.find((e) => e.kind === "areaModel")!;
    expect(stagedClicks(area)).toBe(5);
    const line = S.numberLine("n", "x", repeatedJumps(3, 12)).els.find((e) => e.kind === "numberLine")!;
    expect(stagedClicks(line)).toBe(12);
  });

  it("the deck check passes a good one and fails a box-free split or a backwards jump", async () => {
    const good = [S.areaModel("a", "x", [10, 2], [20, 1]), S.numberLine("n", "x", repeatedJumps(12, 3), "3 lots of 12")];
    expect((await checkDeckContent({ id: "g", title: "t", summary: "s", slides: good } as DeckDef)).problems).toEqual([]);
    const bad = [S.areaModel("a", "x", [12], [21]), S.numberLine("n", "x", [{ from: 4, to: 2 }])];
    const out = (await checkDeckContent({ id: "b", title: "t", summary: "s", slides: bad } as DeckDef)).problems.join("\n");
    expect(out).toMatch(/nothing is split/);
    expect(out).toMatch(/bigger one/);
  });
});

describe("the number line as drawn", () => {
  const jumps = [...repeatedJumps(21, 10).map((j) => ({ ...j, click: 1 })), ...repeatedJumps(21, 2).map((j) => ({ from: j.from + 210, to: j.to + 210, click: 2, tone: "b" as const }))];
  const el = { id: "n", kind: "numberLine", x: 0, y: 0, w: 1500, h: 470, jumps, fill: "filled", staged: true } as Extract<DeckElement, { kind: "numberLine" }>;
  const shown = (stage: number) => (renderToStaticMarkup(createElement(NumberLineEl, { el, fill: "filled", stage })).match(/data-jump="\d+" style="opacity:1"|style="opacity:1"[^>]*data-jump="\d+"/g) ?? []).length;

  it("none show before the first click, ten on the first, all twelve on the second", () => {
    expect(shown(0)).toBe(0);
    expect(shown(1)).toBe(10);
    expect(shown(2)).toBe(12);
  });
});

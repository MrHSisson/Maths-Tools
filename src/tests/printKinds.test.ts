// What a printed element is decides how it sits (src/shared/decision/printKinds.ts): the Minimise / subject to problem is the question's text, not a figure; a network or a tableau is a figure.
import { describe, expect, it } from "vitest";
import { PRINT_KINDS, PRINT_KIND_ORDER, kindClass, kindCss } from "../shared/decision/printKinds";
import { generateLpExam } from "../shared/decision/lpExam";
import { examSetHtml } from "../shared/decision/printExam";

describe("print kinds", () => {
  it("every kind has a label, a line about it and an alignment, and its own CSS class", () => {
    for (const k of PRINT_KIND_ORDER) {
      expect(PRINT_KINDS[k].label.length).toBeGreaterThan(0);
      expect(PRINT_KINDS[k].about.length).toBeGreaterThan(0);
      expect(kindCss()).toContain(`.${kindClass(k)} {`);
    }
  });
  it("text and the problem statement are left, figures are centred", () => {
    expect(PRINT_KINDS.text.align).toBe("left");
    expect(PRINT_KINDS.statement.align).toBe("left");
    for (const k of ["table", "diagram", "tableau", "graph"] as const) expect(PRINT_KINDS[k].align).toBe("centre");
  });
  it("a changed alignment reaches the stylesheet and the variables the renderers read", () => {
    const css = kindCss({ ...PRINT_KINDS, tableau: { ...PRINT_KINDS.tableau, align: "left" } });
    expect(css).toMatch(/\.k-tableau \{ --fig-justify: flex-start; --fig-margin: 0; text-align: left; \}/);
    expect(css).toMatch(/\.k-diagram \{ --fig-justify: center; --fig-margin: 0 auto; text-align: center; \}/);
  });
});

describe("the minimise question's problem is text, not a figure", () => {
  it("lpS2 states its problem as a statement set with the stem, and prints no figure at the question", () => {
    const p = generateLpExam(2, "lpS2");
    expect(p.exam!.statement?.length).toBeGreaterThan(0);
    expect(p.exam!.screenFigureOnly).toBe(true);
    const html = examSetHtml([{ title: "T", exam: p.exam!, questionFigure: "", answerFigures: p.exam!.parts.map(() => null) }]);
    const stem = html.slice(html.indexOf('<div class="stem">'), html.indexOf("</section>"));
    expect(stem).toContain('class="stmt k-statement"');
    expect(html.slice(html.indexOf('class="paper xp"'), html.indexOf('class="markscheme xp"'))).not.toContain('class="fig k-diagram"><');
  });
  it("a formulation's table of data is a table", () => {
    const p = generateLpExam(1, "lpF");
    expect(p.exam!.figureKind).toBe("table");
    expect(examSetHtml([{ title: "T", exam: p.exam!, questionFigure: "<table></table>", answerFigures: p.exam!.parts.map(() => null) }])).toContain('class="fig k-table"');
  });
});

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

describe("print kinds: this device's choices and the coverage table", () => {
  it("a stored choice changes the stylesheet and a stale one is ignored", async () => {
    const store: Record<string, string> = {};
    (globalThis as unknown as { window: unknown }).window = { localStorage: { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; } } };
    try {
      const { kindOverrides, setKindOverride, kindStyles } = await import("../shared/decision/printKinds");
      expect(kindOverrides()).toEqual({});
      setKindOverride("tableau", "left");
      expect(kindStyles().tableau.align).toBe("left");
      expect(kindCss()).toContain(".k-tableau { --fig-justify: flex-start");
      // a paper built AFTER the choice carries it (the stylesheet is made when the document is, not when the module loads)
      const paper = () => examSetHtml([{ title: "T", exam: generateLpExam(2, "lpS2").exam!, questionFigure: "", answerFigures: [] }]);
      expect(paper()).toContain(".k-tableau { --fig-justify: flex-start");
      setKindOverride("tableau", null);
      expect(paper()).toContain(".k-tableau { --fig-justify: center");
      expect(kindStyles().tableau.align).toBe("centre");
      store["maths-tools:print-kind-alignment"] = JSON.stringify({ tableau: "sideways", nonsense: "left" });
      expect(kindOverrides()).toEqual({});
    } finally { delete (globalThis as unknown as { window?: unknown }).window; }
  });
  it("the coverage lists the statement for a minimise question and a table for a formulation", async () => {
    const { kindsOf } = await import("../tools/TeacherTools/PrintElements");
    const { generateLpExam } = await import("../shared/decision/lpExam");
    expect(kindsOf(generateLpExam(2, "lpS2"))).toContain("statement");
    expect(kindsOf(generateLpExam(1, "lpF"))).toContain("table");
  });
});

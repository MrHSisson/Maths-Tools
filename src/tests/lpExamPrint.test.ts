// Printing a Linear Programming exam-style question: the paper then the mark scheme (printExam.ts), the way the shell hands them the pictures.
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { examSetHtml } from "../shared/decision/printExam";
import LpExamCanvas from "../shared/decision/LpExamCanvas";
import { generateLpExam, LP_CHAINS, type LpChain } from "../shared/decision/lpExam";
import type { DecisionProblem, SolveStep } from "../shared/decision/types";

const draw = (p: DecisionProblem, st?: SolveStep): string => renderToStaticMarkup(createElement(LpExamCanvas, { p, step: st }));
export function printInput(p: DecisionProblem) {
  return {
    title: "Linear Programming Exam Questions", subtitle: "test", exam: p.exam!, questionFigure: p.exam!.screenFigureOnly ? "" : draw(p),
    answerFigures: p.exam!.parts.map((x) => (x.stepView ? draw(p, x.stepView) : null)),
    blankFigures: p.exam!.parts.map((x) => (x.blankStep ? draw(p, x.blankStep) : null)),
    partFigures: p.exam!.parts.map(() => null),
  };
}

describe("Linear Programming exam questions — print", () => {
  for (const chain of LP_CHAINS) it(`${chain}: a paper with every part and its marks, a blank figure where the answer is drawn, then a mark scheme from the same question`, () => {
    for (let i = 0; i < 6; i++) {
      const p = generateLpExam(2, chain as LpChain);
      const html = examSetHtml([printInput(p)], { autoPrint: false });
      const e = p.exam!;
      for (const part of e.parts) expect(html).toContain(`[${part.marks} mark${part.marks > 1 ? "s" : ""}]`);
      expect(html).toContain(`${e.totalMarks} marks`);
      const paperEnd = html.indexOf(`class="markscheme"`);
      expect(paperEnd).toBeGreaterThan(0);
      // each drawn part has a blank figure on the paper (the paper is everything before the mark scheme)
      const drawn = e.parts.filter((x) => x.onDiagram).length;
      const figs = (html.slice(0, paperEnd).match(/class="fig/g) ?? []).length;
      expect(figs).toBeGreaterThanOrEqual(drawn);
      // the blank tableau gives the headings and no numbers: its cells are empty
      if (chain === "lpS2") {
        const b = draw(p, e.parts[1].blankStep);
        expect(b).toContain("value");
        expect(b.replace(/<[^>]*>/g, "").replace(/\s/g, "")).not.toMatch(/\d/);
      }
      // the mark scheme repeats every mark code
      for (const part of e.parts) for (const m of part.scheme) expect(html.slice(paperEnd)).toContain(`>${m.code}<`);
    }
  }, 60_000);
});

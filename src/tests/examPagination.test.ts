// The pagination rules of the printed exam question (printExam.ts, "pagination rules"): a part never splits, the question number and stem stay with the first part, the total
// stays with the last part, and the mark scheme keeps each part's rows together. The real page breaks are checked by scripts/checkExamPagination.mjs over every generator.
import { describe, expect, it } from "vitest";
import { generateLpExam } from "../shared/decision/lpExam";
import { examSetHtml } from "../shared/decision/printExam";

describe("printed exam pagination rules", () => {
  const p = generateLpExam(2, "lpS2");
  const html = examSetHtml([{ title: "T", exam: p.exam!, questionFigure: "<svg></svg>", answerFigures: p.exam!.parts.map(() => null) }]);
  it("the stylesheet keeps parts whole, the stem with the first part and the total with the last", () => {
    for (const rule of [".xp .part:last-of-type { break-after: avoid; }", ".xp .xq, .xp .stem p, .xp .cap { break-after: avoid; }", ".xp .tot { break-before: avoid; }", ".xp .ms thead { display: table-header-group; }", ".xp .ms tbody.pt { break-inside: avoid; }", ".xp .ms tbody.tt { break-before: avoid; }", ".xp .part { break-inside: avoid;"]) expect(html, rule).toContain(rule);
  });
  it("the mark scheme has one body a part and the total in its own body", () => {
    expect((html.match(/<tbody class="pt">/g) ?? []).length).toBe(p.exam!.parts.length);
    expect((html.match(/<tbody class="tt">/g) ?? []).length).toBe(1);
  });
  it("every part ends with its marks inside the part, so the two cannot be parted", () => {
    const paper = html.slice(html.indexOf('class="paper xp"'), html.indexOf('class="markscheme xp"'));
    for (const part of paper.split('<section class="part">').slice(1)) expect(part.slice(0, part.indexOf("</section>"))).toMatch(/<div class="pm">\(\d+\)<\/div>$/);
  });
});

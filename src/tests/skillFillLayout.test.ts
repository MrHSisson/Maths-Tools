import { describe, expect, it } from "vitest";
import { skillSheetHtml } from "../shared/decision/printExam";

describe("skill print fill layout", () => {
  const qs = [1, 2].map((i) => ({ prompt: `Question ${i}`, answer: "x", figure: "<b>fig</b>" }));
  it("puts each question in a card over a full-page working area", () => {
    const html = skillSheetHtml("T", qs, { schemes: false, layout: { perPage: true, fill: true, space: "dots" } });
    expect(html.match(/class="skillq fill dots"/g)).toHaveLength(2);
    expect(html).toContain('class="qcard"');
    expect(html).not.toContain('class="box');
  });
  it("is off unless asked for", () => {
    const html = skillSheetHtml("T", qs, { schemes: false, layout: { perPage: true, space: "dots" } });
    expect(html).not.toContain('class="qcard"');
  });
});

describe("skill print answers", () => {
  it("gives each answer its own page when the questions are one to a page", () => {
    const qs = [1, 2].map((i) => ({ prompt: `Q${i}`, answer: "x" }));
    expect(skillSheetHtml("T", qs, { papers: false, layout: { perPage: true, fill: true, space: "dots" } })).toContain('class="answers perpage"');
    expect(skillSheetHtml("T", qs, { papers: false })).not.toContain("perpage\"");
  });
});

describe("skill print question words", () => {
  it("lays an optimise-subject-to problem out like the question card", () => {
    const prompt = "Maximise $P = 8x + 7y$ subject to $2x + y \\le 29$, $y \\le 3$, $x, y \\ge 0$. Use the simplex algorithm to solve the problem.";
    const html = skillSheetHtml("T", [{ prompt, answer: "" }], { schemes: false, layout: { perPage: true, fill: true, space: "dots" } });
    expect(html).toContain('class="lp"');
    expect(html.match(/class="l"/g)?.length).toBe(2);
    expect(html).toContain('class="task"');
  });
});

describe("answers page speed", () => {
  it("never puts the answers in a multi-column box (a long working split across its pages made printing take many seconds)", () => {
    const html = skillSheetHtml("T", [{ prompt: "Q", answer: "x", working: "<b>w</b>" }], { papers: false, layout: { perPage: true, fill: true, space: "dots" } });
    expect(html).not.toMatch(/\.answers[.a-z]*\s*\{\s*columns:\s*1\b/);
  });
});

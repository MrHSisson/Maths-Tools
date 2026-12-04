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

describe("simplex printed problem", () => {
  it("lays the constraints out one to a line", async () => {
    const { problemPrintTex } = await import("../shared/decision/lpSimplexGen");
    const { __seed } = await import("../tools/Decision/SimplexAlgorithm");
    const p = __seed.generate(1, { subTool: "solve", options: {} } as never);
    const t = problemPrintTex(p.sx!.spec);
    expect(t).toContain("\nsubject to\n");
    expect(t.split("\n\t").length).toBe(p.sx!.spec.cons.length + 1);
    expect(skillSheetHtml("T", [{ prompt: t, answer: "" }])).toContain("<br>");
  });
});

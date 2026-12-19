import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StudioQuestion } from "../shared/studio/ExamStudio";
import { generateFlowExam } from "../shared/decision/flowExam";
import type { SolveStep } from "../shared/decision/types";

// The Studio exam page puts every figure of a question into one carousel (Figure 1 is on show first); a part that is about another figure has a button that turns to it.
const render = (chain: "examForced" | "examCut") => {
  const problem = generateFlowExam(1, chain, { course: "a" });
  const shown = (st: SolveStep | undefined) => createElement("i", { "data-has-step": st ? "yes" : "no" });
  return { problem, html: renderToStaticMarkup(createElement(StudioQuestion, { problem, shown, eyebrow: "t", onNew: () => {}, onMenu: () => {} })) };
};

describe("Studio exam page figures", () => {
  it("a two-figure question gets a carousel with one page and one part button per figure", () => {
    const { problem, html } = render("examForced");
    const labels = new Set(problem.exam!.parts.map((p) => p.figure?.label ?? "Figure 1"));
    expect(labels.size).toBe(2);
    expect(html).toContain('aria-label="Show Figure 1"');
    expect(html).toContain('aria-label="Show Figure 2"');
    expect(html.match(/<section aria-label="Figure \d"/g)).toHaveLength(2);
    problem.exam!.parts.forEach((p) => expect(html).toContain(`>${p.figure?.label ?? "Figure 1"}</button>`));
  });
  it("a one-figure question is unchanged: no carousel, no figure buttons", () => {
    const { html } = render("examCut");
    expect(html).not.toContain('aria-label="Show Figure');
    expect(html).not.toContain(">Figure 1</button>");
  });
});

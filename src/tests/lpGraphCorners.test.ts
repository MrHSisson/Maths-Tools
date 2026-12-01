// Graphical LP: "Ask For: Region Only" leaves the corners out of the question's working and answer, and the skill print has no extra working box (the graph is the page).
import { describe, it, expect } from "vitest";
import { generateRegion } from "../shared/decision/lpGraphGen";
import { solveRegion } from "../shared/decision/lpGraphSolve";
import { skillSheetHtml } from "../shared/decision/printExam";
import type { DecisionProblem } from "../shared/decision/types";
import { withSeededRandom } from "./seededRandom";

const problem = (corners?: boolean): DecisionProblem => {
  const q = generateRegion(2, { start: ["bare"], shading: ["out"], corners });
  return { kind: "region", level: 2, gx: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" } as unknown as DecisionProblem;
};

describe("Graphical LP region: Ask For", () => {
  it("by default finds the corners", () => {
    withSeededRandom(11, () => {
      const p = problem();
      expect(p.answer?.text).toContain("vertices");
      expect(solveRegion(p).some((s) => s.gxView?.tag === "corners")).toBe(true);
    });
  });
  it("Region Only keeps the same region but drops the corners", () => {
    const [a, b] = [withSeededRandom(11, () => problem()), withSeededRandom(11, () => problem(false))];
    expect(b.gx?.lines).toEqual(a.gx?.lines);
    expect(b.prompt).toBe(a.prompt);
    expect(b.answer?.text).not.toContain("vertices");
    const steps = solveRegion(b);
    expect(steps.some((s) => s.gxView?.tag === "corners")).toBe(false);
    expect(steps.every((s) => (s.gxView?.vertices ?? 0) === 0)).toBe(true);
    expect(steps.some((s) => s.caption.includes("Find corner"))).toBe(false);
  });
});

describe("skill print with no working box", () => {
  it("leaves out the box that pushed a one-question page onto three", () => {
    const qs = [{ prompt: "Q", answer: "A", space: "l" as const, figure: "<svg></svg>" }];
    expect(skillSheetHtml("T", qs, { layout: { perPage: true, space: "none" } })).not.toContain('class="box');
    expect(skillSheetHtml("T", qs, { layout: { perPage: true, space: "auto" } })).toContain('class="box l"');
  });
});

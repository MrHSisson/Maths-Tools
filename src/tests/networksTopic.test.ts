import { describe, it, expect } from "vitest";
import katex from "katex";
import topic from "../shared/revision/topic/DB";
import { ARCS, CASES, WEIGHTS, arcOf } from "../shared/revision/topic/routeInspection";

const total = ARCS.reduce((a, e) => a + WEIGHTS[e], 0);
const length = (arcs: string[]) => arcs.reduce((a, e) => a + WEIGHTS[e], 0);

describe("Networks topic overview", () => {
  it("has nine areas whose maths renders", () => {
    expect(topic.areas).toHaveLength(9);
    for (const area of topic.areas) {
      for (const col of area.cols) for (const line of col.split("\n")) {
        expect(".#=>+!").toContain(line[0]);
        line.split("$").forEach((part, i) => { if (i % 2) expect(() => katex.renderToString(part, { throwOnError: true })).not.toThrow(); });
      }
    }
  });

  it.each(CASES.map(c => [c.tab, c] as const))("%s: the route covers every road and its length matches the result", (_, c) => {
    const route = c.steps.find(s => s.route)!.route!;
    const used = [...route].slice(1).map((node, i) => arcOf(route[i], node));
    for (const arc of used) expect(ARCS).toContain(arc);
    expect(new Set(used).size).toBe(ARCS.length);
    const result = c.steps.map(s => s.big).find(b => b?.includes("="))!;
    expect(result).toBe(`${total} + ${length(used) - total} = ${length(used)}`);
  });

  it("totals each choice from the roads it repeats", () => {
    for (const c of CASES) for (const s of c.steps) for (const choice of s.choices ?? []) {
      expect(Number(choice.value.split("=").pop())).toBe(length(choice.repeats));
    }
  });
});

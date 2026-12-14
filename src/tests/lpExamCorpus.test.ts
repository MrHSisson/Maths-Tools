// Every Linear Programming exam chain and part the generator builds is named in a corpus row (specs/corpus/linear-programming-styles.md), and the
// coverage table (part, the skill tool that practises it) is complete: a part with no skill behind it would show here.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { generateLpExam, LP_CHAINS } from "../shared/decision/lpExam";

const corpus = readFileSync("specs/corpus/linear-programming-styles.md", "utf8");

describe("Linear Programming exam chains — corpus and coverage", () => {
  const coverage = new Map<string, { tool: string; count: number }>();
  for (const chain of LP_CHAINS) for (const level of [1, 2] as const) for (let i = 0; i < 8; i++) {
    for (const part of generateLpExam(level, chain).exam!.parts) {
      const k = `${chain} / ${part.partId}`;
      coverage.set(k, { tool: part.practise?.subTool ?? "", count: (coverage.get(k)?.count ?? 0) + 1 });
    }
  }
  it("every chain and part id is named in the corpus", () => {
    for (const chain of LP_CHAINS) expect(corpus, chain).toContain(`\`${chain}\``);
    for (const key of coverage.keys()) expect(corpus, key).toContain(`\`${key.split(" / ")[1]}\``);
  });
  it("every part names the skill tool tab that practises it", () => {
    expect([...coverage.entries()].filter(([, v]) => !v.tool).map(([k]) => k)).toEqual([]);
    expect(coverage.size).toBe(8);
  });
});

// The Dimensional Analysis exam bank (shared/decision/dimExamBank.ts): every type generates, renders in KaTeX, has the right answer
// (re-derived from the dimensions) and has enough different questions to be worth pressing again.
import { describe, it, expect } from "vitest";
import katex from "katex";
import { EXAM_TYPES, generateBankQuestion, inventScenario } from "../shared/decision/dimExamBank";
import { qDim, solveLinear, equationsFor, fr, feq } from "../shared/decision/dim";
import * as W from "../shared/decision/dimExamWords";
import { withSeededRandom } from "./seededRandom";

const texts = (p: ReturnType<typeof generateBankQuestion>) => [p.exam!.intro, ...p.exam!.parts.flatMap((x) => [x.prompt, ...x.model, ...x.scheme.map((s) => s.text), ...(x.explain ?? [])])];

describe("dimensional analysis exam bank", () => {
  it("has at least ten wordings in every bank", () => {
    for (const [name, bank] of Object.entries(W)) if (Array.isArray(bank) && name !== "GADGETS") expect(bank.length, name).toBeGreaterThanOrEqual(10);
  });
  it("invents scenarios whose powers really solve the dimensions", () => withSeededRandom(1, () => {
    for (let i = 0; i < 500; i++) {
      const { sit } = inventScenario({ zero: i % 4 === 0 });
      const eqs = equationsFor(qDim(sit.target), sit.factors.map(([id]) => qDim(id)));
      const r = solveLinear(eqs.map((e) => e.coef), eqs.map((e) => e.rhs));
      expect(r.status).toBe("unique");
      if (r.status === "unique") r.x.forEach((x, k) => expect(feq(x, fr(sit.factors[k][1], sit.factors[k][2]))).toBe(true));
    }
  }));
  // read the wording: SHOW_EXAM_SAMPLES=1 npx vitest run src/tests/dimExamBank.test.ts
  it.runIf(process.env.SHOW_EXAM_SAMPLES)("prints two of each type", () => withSeededRandom(5, () => {
    for (const type of EXAM_TYPES) for (let i = 0; i < 2; i++) {
      const e = generateBankQuestion(1, type).exam!;
      process.stdout.write(`\n## ${type}\n${e.intro}\n${e.parts.map((x) => `${x.label} ${x.prompt}`).join("\n")}\n`);
    }
  }));
  for (const type of EXAM_TYPES) {
    it(`${type}: renders and varies`, () => withSeededRandom(7, () => {
      const seen = new Set<string>();
      for (let i = 0; i < 400; i++) {
        const p = generateBankQuestion(1, type);
        seen.add(texts(p).slice(0, 1 + p.exam!.parts.length).join("|") + p.exam!.parts.map((x) => x.prompt).join("|"));
        if (i < 150) for (const t of texts(p)) {
          expect((t.match(/\$/g) ?? []).length % 2, t).toBe(0);
          for (const m of t.matchAll(/\$([^$]+)\$/g)) expect(() => katex.renderToString(m[1], { throwOnError: true, strict: false }), t).not.toThrow();
        }
        if (type === "circleDim") expect(p.exam!.parts[0].prompt.split("$").length).toBeGreaterThan(8);
      }
      expect(seen.size, type).toBeGreaterThanOrEqual(100);
    }));
  }
});

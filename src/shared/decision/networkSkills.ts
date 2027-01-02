import { matrixQuestion } from "./networkMatrix";
import { leastQuestion } from "./networkLeast";
import { terminology } from "./networkTerms";
import type { DecisionProblem, GenerateContext, Network, SolveStep } from "./types";

export const choose = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];
export const levelOf = (level: number) => level === 1 ? 1 : level === 2 ? 2 : 3;
export const marks = (ids: string[], state: "tree" | "considering" | "added" | "rejected" = "tree") =>
  Object.fromEntries(ids.map(id => [id, state]));
export const links = (path: string[]) => path.slice(1).map((v,i) => [path[i],v].sort().join(""));
export const lesson = (network: Network, prompt: string, text: string, teachingSteps: SolveStep[], extra: Partial<DecisionProblem> = {}): DecisionProblem =>
  ({ network, prompt, answer: { text }, teachingSteps, matrixMode: "off", ...extra });
export const solveLesson = (problem: DecisionProblem) => problem.teachingSteps!;

export function fundamentals(level: number, ctx?: GenerateContext): DecisionProblem {
  const lv = levelOf(level);
  if (ctx?.subTool === "least") return leastQuestion(lv);
  const o = ctx?.options ?? {};
  return ctx?.subTool === "matrix" ? matrixQuestion(lv, o) : terminology(lv);
}

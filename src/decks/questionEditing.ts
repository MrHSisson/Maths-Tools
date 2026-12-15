import type { CuratedQuestion } from "./types";

/** Ignore empty working lines only at the preview and save boundaries.
 * While typing, a trailing empty line is where the next step will go. */
export function revealSteps(item: CuratedQuestion): CuratedQuestion {
  const explanation = item.explanation.filter(step => step.trim());
  return explanation.length === item.explanation.length ? item : { ...item, explanation };
}

export function insertFormula(value: string, start: number, end: number, latex: string) {
  const formula = `$${latex}$`;
  return { text: value.slice(0, start) + formula + value.slice(end), caret: start + formula.length };
}

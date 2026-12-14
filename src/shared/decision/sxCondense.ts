import type { SolveStep } from "./types";

// Simplex working, folded where it makes sense. Each iteration is three steps: the pivot column, the ratio test (θ), then the row operations. The first two are one decision (which entry is the pivot),
// so they become one step that shows the page after the ratio test, with both captions kept in its words. The row operations stay their own step: that is where the marks are. The unfolded run stays on
// the step in `more`, so it can still be played one step at a time.

const PIVOT_COLUMN = /^The most negative entry in the objective row/;
const RATIO_TEST = /^Divide each right-hand side by the positive entry in the pivot column/;

export function condenseSimplexWorking(steps: SolveStep[]): SolveStep[] {
  const out: SolveStep[] = [];
  for (let i = 0; i < steps.length; i++) {
    const a = steps[i], b = steps[i + 1];
    if (b && PIVOT_COLUMN.test(a.caption) && RATIO_TEST.test(b.caption)) {
      out.push({ ...b, caption: `${a.caption} ${b.caption}`, more: [a, b] });
      i++;
    } else out.push(a);
  }
  return out;
}

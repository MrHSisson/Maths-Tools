import {validIntegerJump} from "./integerJump";
// The number line with jumps: the pure logic behind the deck's Number line slide piece. A line from 0 to `max` with arcs above it, one per
// jump (each from one number to a bigger one). Used for repeated addition: 12 jumps of 3 against 3 jumps of 12. No React in here.

/** One jump. `label` is what is written over the arc (the default is "+" and the length). `click` is the click it appears on (1, 2, ...; the default is its own click in order, so giving ten jumps `click: 1` brings them in together). `tone` colours it, so "20 jumps of 12, then
 *  one more" can show the last one apart. */
export interface NumberLineJump { from: number; to: number; label?: string; tone?: "a" | "b"; click?: number }

export const MAX_JUMPS = 40;

/** `count` jumps of `size` from 0: [0 to 3], [3 to 6] ... The label is left to the default unless one is given. */
export const repeatedJumps = (size: number, count: number, label?: string): NumberLineJump[] =>
  Array.from({ length: count }, (_, i) => ({ from: i * size, to: (i + 1) * size, ...(label ? { label } : {}) }));

/** The click a jump appears on, and how many clicks the staged line takes. */
export const jumpClick = (j: NumberLineJump, i: number): number => j.click ?? i + 1;
export const lineClicks = (jumps: NumberLineJump[]): number => Math.max(0, ...jumps.map(jumpClick));

/** Where the line ends (the largest number any jump reaches). */
export const lineEnd = (jumps: NumberLineJump[], max?: number): number => max ?? Math.max(1, ...jumps.map((j) => j.to));

/** The numbers written under the line: 0 and where each jump lands, thinned so that two labels are never closer than `minGap`
 *  (as a share of the line), unless `every` fixes it (every nth landing). */
export function tickLabels(jumps: NumberLineJump[], max: number, every?: number, minGap = 0.06): number[] {
  const landings = [...new Set(jumps.map((j) => j.to))].sort((a, b) => a - b);
  const keep: number[] = [0];
  let last = 0;
  landings.forEach((n, i) => {
    if (every ? (i + 1) % every === 0 || i === landings.length - 1 : (n - last) / max >= minGap || i === landings.length - 1) { keep.push(n); last = n; }
  });
  return keep;
}

/** What is wrong with a number line, in plain words (empty when it is a good one). */
export function numberLineProblems(jumps: NumberLineJump[], max?: number, signed=false): string[] {
  if (signed) {
    const j=jumps[0];
    return jumps.length===1 && validIntegerJump(j.from,j.to-j.from) && max===undefined && j.click===undefined
      ? [] : ["An integer line needs one jump, a start from −20 to 20 and a change from −12 to 12."];
  }
  const problems: string[] = [];
  const end = lineEnd(jumps, max);
  if (jumps.length > MAX_JUMPS) problems.push(`a number line takes at most ${MAX_JUMPS} jumps`);
  jumps.forEach((j, i) => {
    if (j.click !== undefined && (!Number.isInteger(j.click) || j.click < 1)) problems.push(`jump ${i + 1}: the click must be a whole number from 1`);
    if (!(j.from >= 0) || !(j.to > j.from)) problems.push(`jump ${i + 1} must go from a number to a bigger one`);
    if (j.to > end) problems.push(`jump ${i + 1} ends at ${j.to}, past the end of the line (${end})`);
  });
  if (!(end > 0)) problems.push("the line must end above 0");
  return problems;
}

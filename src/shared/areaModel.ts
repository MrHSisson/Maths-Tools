// The area model (grid method): the pure logic behind the deck's Area model slide piece. One number is split across the top, the other
// down the side, and every box is its row part times its column part, so a wrong box cannot be authored. No React in here.
//
// Convention (the lesson's): a × b means a lots of b, so the side is the number of lots and the top is the size of each lot. The box in
// the row for 20 and the column for 10 is "20 lots of 10".

/** The clicks of a staged area model, in the order they are listed (each is one click):
 *  `across` the number across the top and its parts · `down` the number down the side and its parts · `words` what each box means
 *  ("20 lots of 10") · `values` the value of each box · `total` the boxes added up · `area` the same as the area of a rectangle. */
export type AreaStage = "across" | "down" | "words" | "values" | "total" | "area";
export const AREA_STAGES: readonly AreaStage[] = ["across", "down", "words", "values", "total", "area"];
export const DEFAULT_AREA_STAGES: readonly AreaStage[] = ["across", "down", "words", "values", "total"];

export const MAX_AREA_PARTS = 4;

interface AreaCell { row: number; col: number; down: number; across: number; value: number }

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const acrossTotal = (across: number[]) => sum(across);
export const downTotal = (down: number[]) => sum(down);
/** The answer: the whole side number lots of the whole top number. */
export const areaProduct = (across: number[], down: number[]) => sum(across) * sum(down);

/** Every box, row by row from the top, each the row part times the column part. */
export function areaCells(across: number[], down: number[]): AreaCell[] {
  return down.flatMap((d, row) => across.map((a, col) => ({ row, col, down: d, across: a, value: d * a })));
}

/** What a box means in words: "20 lots of 10", and "1 lot of 10" for a single lot. */
export const cellWords = (down: number, across: number): string => `${down} ${down === 1 ? "lot" : "lots"} of ${across}`;

/** The boxes added up in reading order: "200 + 40 + 10 + 2 = 252". */
export function sumText(across: number[], down: number[]): string {
  return `${areaCells(across, down).map((c) => c.value).join(" + ")} = ${areaProduct(across, down)}`;
}
/** The same as an area: "Area of a 21 by 12 rectangle = 252" (the side by the top, as the lots are read). */
export const areaText = (across: number[], down: number[]): string => `Area of a ${downTotal(down)} by ${acrossTotal(across)} rectangle = ${areaProduct(across, down)}`;

/** The share of the grid's width (or height) each part takes. Equal shares by default; `proportional` makes each box's side match its
 *  number, with a floor so a part of 1 next to a part of 20 is still big enough to write in. The shares add to 1. */
export function shares(parts: number[], proportional: boolean): number[] {
  if (!proportional) return parts.map(() => 1 / parts.length);
  const total = sum(parts), floor = 0.15;
  const raw = parts.map((p) => Math.max(p / total, floor));
  const s = sum(raw);
  return raw.map((r) => r / s);
}

/** What is wrong with an area model, in plain words (empty when it is a good one). */
export function areaProblems(across: number[], down: number[], stages: readonly AreaStage[] = DEFAULT_AREA_STAGES): string[] {
  const problems: string[] = [];
  for (const [name, parts] of [["across the top", across], ["down the side", down]] as const) {
    if (parts.length < 1 || parts.length > MAX_AREA_PARTS) problems.push(`the area model needs 1 to ${MAX_AREA_PARTS} parts ${name}`);
    if (parts.some((p) => !Number.isInteger(p) || p < 1)) problems.push(`every part ${name} must be a whole number of at least 1`);
  }
  if (across.length + down.length <= 2) problems.push("nothing is split: give at least one number two parts");
  const seen = new Set<AreaStage>();
  for (const s of stages) {
    if (!AREA_STAGES.includes(s)) problems.push(`"${s}" is not a click an area model can take`);
    if (seen.has(s)) problems.push(`"${s}" is listed twice`);
    seen.add(s);
  }
  return problems;
}

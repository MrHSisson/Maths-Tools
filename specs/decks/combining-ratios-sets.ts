// The fixed question sets of the "Combining ratios" deck (plan: specs/decks/combining-ratios.md; tool: specs/ratio-manipulation-combining.md).
// Each question is the numbers a pupil sees, the answer by hand, the rung it sits on and the trap it is built for. The build script turns each into a
// question with the tool's own working (`Q.ratioCombine`), which also checks the answer against every given ratio and for simplest form;
// src/tests/combiningRatiosSets.test.ts recomputes every answer by brute force and checks the traps give a different answer.
// Conventions: names in natural order (A, B, C, D, or a context's words); every answer is in simplest form; no calculator (every scaling is a
// times-table fact); order is mixed from the first set (a ratio written the other way, the shared letter first or last in both, the answer asked in
// another order) and no slide states a rule about position: the shared part is the letter that is in both ratios.
import type { CombineInput } from "../../src/tools/Proportion/ratioCombining";

export interface SetQ {
  id: string;
  level: "level1" | "level2" | "level3";
  input: CombineInput;
  /** The answer by hand, in the order asked. */
  answer: string;
  /** The rung of the ladder this question is on, in plain words. */
  rung: string;
  /** The trap it is built for, in the shared vocabulary's words (src/shared/misconceptions.ts). */
  trap: string;
}

const ABC = ["A", "B", "C"], ABCD = ["A", "B", "C", "D"];
const COL = ["red", "blue", "green"], PET = ["cats", "dogs", "rabbits"];

// ── Set 1: joining (the shared part already matches). Level 1. ────────────────
export const SET1: SetQ[] = [
  { id: "cr-s1-1", level: "level1", input: { names: ABC, givens: [["A", "B", 3, 4], ["B", "C", 4, 7]] }, answer: "3 : 4 : 7", rung: "the shared part matches; the plain order", trap: "combine-stack" },
  { id: "cr-s1-2", level: "level1", input: { names: COL, givens: [["red", "blue", 5, 2], ["blue", "green", 2, 9]] }, answer: "5 : 2 : 9", rung: "the same, in a context", trap: "combine-stack" },
  { id: "cr-s1-3", level: "level1", input: { names: ABC, givens: [["A", "B", 2, 5], ["C", "B", 7, 5]] }, answer: "2 : 5 : 7", rung: "the second ratio written the other way", trap: "combine-stack" },
  { id: "cr-s1-4", level: "level1", input: { names: ABC, givens: [["B", "A", 4, 3], ["B", "C", 4, 9]] }, answer: "3 : 4 : 9", rung: "the shared letter first in both ratios", trap: "combine-stack" },
  { id: "cr-s1-5", level: "level1", input: { names: ABC, givens: [["A", "B", 8, 6], ["B", "C", 6, 4]] }, answer: "4 : 3 : 2", rung: "ratios not in simplest form: the joined ratio divides by 2", trap: "combine-not-simplest" },
  { id: "cr-s1-6", level: "level1", input: { names: ABC, givens: [["B", "A", 3, 2], ["B", "C", 3, 7]], ask: ["C", "A", "B"] }, answer: "7 : 2 : 3", rung: "the answer asked in another order", trap: "combine-order" },
  { id: "cr-s1-7", level: "level1", input: { names: ABCD, givens: [["A", "B", 4, 5], ["B", "C", 5, 2], ["C", "D", 2, 9]] }, answer: "4 : 5 : 2 : 9", rung: "stretch: three ratios in a chain, every shared part matching", trap: "combine-stack" },
];

// ── Set 2: scaling one ratio (the larger shared part is already there). Level 2. ──
export const SET2: SetQ[] = [
  { id: "cr-s2-1", level: "level2", input: { names: ABC, givens: [["A", "B", 4, 3], ["B", "C", 6, 5]] }, answer: "8 : 6 : 5", rung: "scale the first ratio by 2", trap: "combine-add-gap" },
  { id: "cr-s2-2", level: "level2", input: { names: PET, givens: [["cats", "dogs", 5, 6], ["dogs", "rabbits", 3, 7]] }, answer: "5 : 6 : 14", rung: "scale the second ratio by 2, in a context", trap: "ratio-one-part" },
  { id: "cr-s2-3", level: "level2", input: { names: ABC, givens: [["A", "B", 7, 9], ["C", "B", 4, 3]] }, answer: "7 : 9 : 12", rung: "scale by 3, a ratio written the other way", trap: "combine-add-gap" },
  { id: "cr-s2-4", level: "level2", input: { names: ABC, givens: [["A", "B", 3, 4], ["B", "C", 8, 6]] }, answer: "3 : 4 : 3", rung: "an unsimplified ratio: the joined ratio divides by 2", trap: "combine-not-simplest" },
  { id: "cr-s2-5", level: "level2", input: { names: ABC, givens: [["A", "C", 5, 2], ["B", "C", 3, 8]], ask: ["B", "A", "C"] }, answer: "3 : 20 : 8", rung: "the shared letter last in both, scale by 4, the answer in another order", trap: "combine-order" },
  { id: "cr-s2-6", level: "level2", input: { names: ABC, givens: [["A", "B", 4, 1], ["B", "C", 5, 3]] }, answer: "20 : 5 : 3", rung: "a shared part of 1 scaled up to 5", trap: "ratio-one-part" },
  { id: "cr-s2-7", level: "level2", input: { names: ABCD, givens: [["A", "B", 2, 3], ["B", "C", 6, 10], ["C", "D", 5, 3]] }, answer: "2 : 3 : 5 : 3", rung: "stretch: a chain, both end ratios scaled to the middle, then simplified", trap: "combine-stops-early" },
];

// ── Set 3: scaling both ratios (no whole-number step between the shared parts). Level 3. ──
export const SET3: SetQ[] = [
  { id: "cr-s3-1", level: "level3", input: { names: ABC, givens: [["A", "B", 4, 5], ["B", "C", 3, 8]] }, answer: "12 : 15 : 40", rung: "shared parts 5 and 3, so 15", trap: "combine-own-factor" },
  { id: "cr-s3-2", level: "level3", input: { names: ABC, givens: [["B", "A", 3, 2], ["B", "C", 4, 5]] }, answer: "8 : 12 : 15", rung: "shared parts 3 and 4, the shared letter first in both", trap: "combine-own-factor" },
  { id: "cr-s3-3", level: "level3", input: { names: ABC, givens: [["A", "B", 3, 4], ["B", "C", 5, 7]] }, answer: "15 : 20 : 28", rung: "shared parts 4 and 5, so 20", trap: "combine-same-factor" },
  { id: "cr-s3-4", level: "level3", input: { names: ABC, givens: [["A", "B", 5, 2], ["C", "B", 4, 9]] }, answer: "45 : 18 : 8", rung: "shared parts 2 and 9, a ratio written the other way", trap: "combine-own-factor" },
  { id: "cr-s3-5", level: "level3", input: { names: ABC, givens: [["A", "B", 2, 7], ["B", "C", 3, 5]], ask: ["C", "B", "A"] }, answer: "35 : 21 : 6", rung: "shared parts 7 and 3, the answer asked as C : B : A", trap: "combine-order" },
  { id: "cr-s3-6", level: "level3", input: { names: PET, givens: [["cats", "dogs", 2, 5], ["dogs", "rabbits", 7, 3]] }, answer: "14 : 35 : 15", rung: "shared parts 5 and 7, in a context", trap: "combine-own-factor" },
  { id: "cr-s3-7", level: "level3", input: { names: ABCD, givens: [["A", "B", 2, 3], ["B", "C", 4, 5], ["C", "D", 3, 7]] }, answer: "8 : 12 : 15 : 35", rung: "stretch: a chain where B is made 12, then C : D is scaled to the new C", trap: "combine-stops-early" },
];

// ── Book work 1 (after Set 2): scale one ratio, mixed with joining; the last question is three ratios. ──
export const BOOK1: SetQ[] = [
  { id: "cr-b1-1", level: "level2", input: { names: ABC, givens: [["A", "B", 3, 2], ["B", "C", 4, 9]] }, answer: "6 : 4 : 9", rung: "scale the first by 2", trap: "combine-add-gap" },
  { id: "cr-b1-2", level: "level2", input: { names: ABC, givens: [["A", "B", 7, 4], ["B", "C", 2, 5]] }, answer: "7 : 4 : 10", rung: "scale the second by 2", trap: "ratio-one-part" },
  { id: "cr-b1-3", level: "level2", input: { names: ABC, givens: [["B", "A", 3, 5], ["B", "C", 9, 4]] }, answer: "15 : 9 : 4", rung: "the shared letter first in both, scale by 3", trap: "combine-add-gap" },
  { id: "cr-b1-4", level: "level2", input: { names: COL, givens: [["red", "blue", 7, 2], ["blue", "green", 8, 5]] }, answer: "28 : 8 : 5", rung: "a context, scale by 4", trap: "ratio-one-part" },
  { id: "cr-b1-5", level: "level2", input: { names: ABC, givens: [["A", "B", 4, 6], ["B", "C", 18, 5]] }, answer: "12 : 18 : 5", rung: "an unsimplified ratio scaled by 3 whose answer is already simplest", trap: "no common factor, so no dividing" },
  { id: "cr-b1-6", level: "level2", input: { names: ABC, givens: [["A", "B", 5, 3], ["B", "C", 6, 4]] }, answer: "5 : 3 : 2", rung: "an unsimplified ratio: the joined ratio divides by 2", trap: "combine-not-simplest" },
  { id: "cr-b1-7", level: "level2", input: { names: ABC, givens: [["A", "C", 3, 2], ["B", "C", 5, 6]] }, answer: "9 : 5 : 6", rung: "the shared letter last in both, scale by 3", trap: "combine-add-gap" },
  { id: "cr-b1-8", level: "level2", input: { names: ABC, givens: [["C", "B", 7, 5], ["A", "B", 2, 10]] }, answer: "1 : 5 : 7", rung: "an unsimplified given, scale the other by 2, then divide by 2", trap: "combine-not-simplest" },
  { id: "cr-b1-9", level: "level2", input: { names: ABC, givens: [["A", "B", 6, 5], ["B", "C", 10, 7]], ask: ["C", "A", "B"] }, answer: "7 : 12 : 10", rung: "scale by 2, the answer asked as C : A : B", trap: "combine-order" },
  { id: "cr-b1-10", level: "level2", input: { names: ABC, givens: [["B", "A", 2, 3], ["B", "C", 8, 5]] }, answer: "12 : 8 : 5", rung: "the shared letter first in both, scale by 4", trap: "combine-add-gap" },
  { id: "cr-b1-11", level: "level2", input: { names: ABC, givens: [["A", "B", 2, 9], ["B", "C", 3, 4]] }, answer: "2 : 9 : 12", rung: "scale the second by 3", trap: "ratio-one-part" },
  { id: "cr-b1-12", level: "level2", input: { names: ABCD, givens: [["B", "A", 3, 4], ["B", "C", 6, 5], ["D", "B", 7, 3]] }, answer: "8 : 6 : 5 : 14", rung: "stretch: three ratios sharing B, two scaled to 6", trap: "combine-stops-early" },
];

// ── Book work 2 (after Set 3): both ratios scaled, with the earlier kinds mixed in; the last question is three ratios. ──
export const BOOK2: SetQ[] = [
  { id: "cr-b2-1", level: "level3", input: { names: ABC, givens: [["A", "B", 5, 7], ["B", "C", 2, 3]] }, answer: "10 : 14 : 21", rung: "shared parts 7 and 2", trap: "combine-own-factor" },
  { id: "cr-b2-2", level: "level3", input: { names: ABC, givens: [["A", "B", 2, 3], ["B", "C", 4, 7]] }, answer: "8 : 12 : 21", rung: "shared parts 3 and 4", trap: "combine-own-factor" },
  { id: "cr-b2-3", level: "level3", input: { names: ABC, givens: [["B", "A", 5, 3], ["B", "C", 4, 7]] }, answer: "12 : 20 : 35", rung: "the shared letter first in both, shared parts 5 and 4", trap: "combine-same-factor" },
  { id: "cr-b2-4", level: "level3", input: { names: PET, givens: [["cats", "dogs", 3, 2], ["dogs", "rabbits", 5, 3]] }, answer: "15 : 10 : 6", rung: "a context, shared parts 2 and 5", trap: "combine-own-factor" },
  { id: "cr-b2-5", level: "level2", input: { names: ABC, givens: [["A", "B", 4, 5], ["B", "C", 10, 3]] }, answer: "8 : 10 : 3", rung: "one ratio scaled, to keep the earlier kind in", trap: "combine-add-gap" },
  { id: "cr-b2-6", level: "level2", input: { names: ABC, givens: [["A", "C", 2, 9], ["B", "C", 5, 3]] }, answer: "2 : 15 : 9", rung: "the shared letter last in both, one ratio scaled by 3", trap: "ratio-one-part" },
  { id: "cr-b2-7", level: "level3", input: { names: ABC, givens: [["C", "B", 6, 7], ["A", "B", 5, 2]], ask: ["B", "C", "A"] }, answer: "14 : 12 : 35", rung: "shared parts 7 and 2, the answer asked as B : C : A", trap: "combine-order" },
  { id: "cr-b2-8", level: "level3", input: { names: ABC, givens: [["A", "B", 3, 8], ["B", "C", 5, 6]] }, answer: "15 : 40 : 48", rung: "shared parts 8 and 5", trap: "combine-own-factor" },
  { id: "cr-b2-9", level: "level3", input: { names: ABC, givens: [["A", "B", 6, 9], ["B", "C", 3, 2]] }, answer: "2 : 3 : 2", rung: "an unsimplified ratio, one ratio scaled by 3, then divided by 3", trap: "combine-not-simplest" },
  { id: "cr-b2-10", level: "level2", input: { names: ABC, givens: [["B", "A", 2, 7], ["C", "B", 9, 4]] }, answer: "14 : 4 : 9", rung: "both written the other way, scale by 2", trap: "ratio-one-part" },
  { id: "cr-b2-11", level: "level3", input: { names: ABC, givens: [["A", "B", 7, 3], ["B", "C", 5, 4]] }, answer: "35 : 15 : 12", rung: "shared parts 3 and 5", trap: "combine-own-factor" },
  { id: "cr-b2-12", level: "level3", input: { names: ABCD, givens: [["A", "B", 3, 2], ["B", "C", 3, 5], ["C", "D", 2, 7]] }, answer: "9 : 6 : 10 : 35", rung: "stretch: a chain, B made 6, then C : D scaled to 10", trap: "combine-stops-early" },
];

export const ALL_SETS = { SET1, SET2, SET3, BOOK1, BOOK2 };

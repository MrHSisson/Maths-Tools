// The fixed question sets of the "Combining ratios" deck (plan: specs/decks/combining-ratios.md; tool: specs/ratio-manipulation-combining.md).
// Each question is the numbers a pupil sees, the answer by hand, the rung it sits on and the trap it is built for. The build script turns each into a
// question with the tool's own working (`Q.ratioCombine`), which also checks the answer against every given ratio and for simplest form;
// src/tests/combiningRatiosSets.test.ts recomputes every answer by brute force and checks the traps give a different answer.
// Conventions: every question is about things (counters, fruit, pets, songs, books), not bare letters; every answer is in simplest form; no calculator
// (every scaling is a times-table fact); order is mixed from the first set (a ratio written the other way, the shared part first or last in both, the
// answer asked in another order, or only some of the parts asked for, such as A : C, which is simplified on its own) and no slide states a rule about
// position: the shared part is the part that is in both ratios. Below, a question is written with the letters A, B, C, D standing for the things in the
// context's order; `ctxInput` puts the context's words in their place.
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

type Ctx = "counters" | "fruit" | "pets" | "songs" | "books";
const CONTEXTS: Record<Ctx, { intro: string; names: string[] }> = {
  counters: { intro: "Counters in a bag.", names: ["red", "blue", "green", "yellow"] },
  fruit: { intro: "Fruit in a bowl.", names: ["apples", "pears", "plums", "grapes"] },
  pets: { intro: "Pets at a vet.", names: ["cats", "dogs", "rabbits", "hamsters"] },
  songs: { intro: "Songs on a playlist.", names: ["pop", "rock", "jazz", "folk"] },
  books: { intro: "Books on a shelf.", names: ["science", "maths", "English", "history"] },
};
type L = "A" | "B" | "C" | "D";
const IDX: Record<L, number> = { A: 0, B: 1, C: 2, D: 3 };

/** A question in a context: `givens` and `ask` are written with the letters, which stand for the context's things in order. Three things, or four for three ratios. */
const ctxInput = (ctx: Ctx, size: 3 | 4, givens: [L, L, number, number][], ask?: L[]): CombineInput => {
  const c = CONTEXTS[ctx], names = c.names.slice(0, size), word = (l: L) => names[IDX[l]];
  return { names, intro: c.intro, givens: givens.map(([a, b, x, y]) => [word(a), word(b), x, y]), ...(ask ? { ask: ask.map(word) } : {}) };
};

// ── Set 1: joining (the shared part already matches). Level 1. ────────────────
export const SET1: SetQ[] = [
  { id: "cr-s1-1", level: "level1", input: ctxInput("counters", 3, [["A", "B", 3, 4], ["B", "C", 4, 7]]), answer: "3 : 4 : 7", rung: "the shared part matches; the plain order", trap: "combine-stack" },
  { id: "cr-s1-2", level: "level1", input: ctxInput("fruit", 3, [["A", "B", 5, 2], ["B", "C", 2, 9]], ["A", "C"]), answer: "5 : 9", rung: "asked for the first and last only: the shared part is left out", trap: "the letter left out is not in the answer" },
  { id: "cr-s1-3", level: "level1", input: ctxInput("pets", 3, [["A", "B", 2, 5], ["C", "B", 7, 5]]), answer: "2 : 5 : 7", rung: "the second ratio written the other way", trap: "combine-stack" },
  { id: "cr-s1-4", level: "level1", input: ctxInput("songs", 3, [["B", "A", 4, 3], ["B", "C", 4, 9]], ["A", "C"]), answer: "1 : 3", rung: "the shared part first in both ratios; the first and last asked, and 3 : 9 divides by 3", trap: "combine-not-simplest" },
  { id: "cr-s1-5", level: "level1", input: ctxInput("books", 3, [["A", "B", 8, 6], ["B", "C", 6, 4]]), answer: "4 : 3 : 2", rung: "ratios not in simplest form: the joined ratio divides by 2", trap: "combine-not-simplest" },
  { id: "cr-s1-6", level: "level1", input: ctxInput("counters", 3, [["B", "A", 3, 2], ["B", "C", 3, 7]], ["C", "A", "B"]), answer: "7 : 2 : 3", rung: "the answer asked in another order", trap: "combine-order" },
  { id: "cr-s1-7", level: "level1", input: ctxInput("pets", 4, [["A", "B", 4, 5], ["B", "C", 5, 2], ["C", "D", 2, 9]]), answer: "4 : 5 : 2 : 9", rung: "stretch: three ratios in a chain, every shared part matching", trap: "combine-stack" },
];

// ── Set 2: scaling one ratio (the larger shared part is already there). Level 2. ──
export const SET2: SetQ[] = [
  { id: "cr-s2-1", level: "level2", input: ctxInput("fruit", 3, [["A", "B", 4, 3], ["B", "C", 6, 5]]), answer: "8 : 6 : 5", rung: "scale the first ratio by 2", trap: "combine-add-gap" },
  { id: "cr-s2-2", level: "level2", input: ctxInput("pets", 3, [["A", "B", 5, 6], ["B", "C", 3, 7]], ["A", "C"]), answer: "5 : 14", rung: "scale the second ratio by 2; the first and last asked", trap: "combine-skip-middle" },
  { id: "cr-s2-3", level: "level2", input: ctxInput("songs", 3, [["A", "B", 7, 9], ["C", "B", 4, 3]]), answer: "7 : 9 : 12", rung: "scale by 3, a ratio written the other way", trap: "combine-add-gap" },
  { id: "cr-s2-4", level: "level2", input: ctxInput("books", 3, [["A", "B", 3, 4], ["B", "C", 8, 6]]), answer: "3 : 4 : 3", rung: "an unsimplified ratio: the joined ratio divides by 2", trap: "combine-not-simplest" },
  { id: "cr-s2-5", level: "level2", input: ctxInput("counters", 3, [["A", "C", 5, 2], ["B", "C", 3, 8]], ["B", "A", "C"]), answer: "3 : 20 : 8", rung: "the shared part last in both, scale by 4, the answer in another order", trap: "combine-order" },
  { id: "cr-s2-6", level: "level2", input: ctxInput("fruit", 3, [["A", "B", 4, 1], ["B", "C", 5, 3]], ["A", "C"]), answer: "20 : 3", rung: "a shared part of 1 scaled up to 5; the first and last asked", trap: "combine-skip-middle" },
  { id: "cr-s2-7", level: "level2", input: ctxInput("songs", 4, [["A", "B", 2, 3], ["B", "C", 6, 10], ["C", "D", 5, 3]]), answer: "2 : 3 : 5 : 3", rung: "stretch: a chain, both end ratios scaled to the middle, then simplified", trap: "combine-stops-early" },
];

// ── Set 3: scaling both ratios (no whole-number step between the shared parts). Level 3. ──
export const SET3: SetQ[] = [
  { id: "cr-s3-1", level: "level3", input: ctxInput("books", 3, [["A", "B", 4, 5], ["B", "C", 3, 8]], ["A", "C"]), answer: "3 : 10", rung: "shared parts 5 and 3, so 15; the first and last asked, and 12 : 40 divides by 4", trap: "combine-not-simplest" },
  { id: "cr-s3-2", level: "level3", input: ctxInput("counters", 3, [["B", "A", 3, 2], ["B", "C", 4, 5]]), answer: "8 : 12 : 15", rung: "shared parts 3 and 4, the shared part first in both", trap: "combine-own-factor" },
  { id: "cr-s3-3", level: "level3", input: ctxInput("songs", 3, [["A", "B", 3, 4], ["B", "C", 5, 7]]), answer: "15 : 20 : 28", rung: "shared parts 4 and 5, so 20", trap: "combine-same-factor" },
  { id: "cr-s3-4", level: "level3", input: ctxInput("pets", 3, [["A", "B", 5, 2], ["C", "B", 4, 9]], ["A", "C"]), answer: "45 : 8", rung: "shared parts 2 and 9, a ratio written the other way; the first and last asked", trap: "combine-skip-middle" },
  { id: "cr-s3-5", level: "level3", input: ctxInput("fruit", 3, [["A", "B", 2, 7], ["B", "C", 3, 5]], ["C", "B", "A"]), answer: "35 : 21 : 6", rung: "shared parts 7 and 3, the answer asked as the last, middle, first", trap: "combine-order" },
  { id: "cr-s3-6", level: "level3", input: ctxInput("counters", 3, [["A", "B", 2, 5], ["B", "C", 7, 3]]), answer: "14 : 35 : 15", rung: "shared parts 5 and 7", trap: "combine-own-factor" },
  { id: "cr-s3-7", level: "level3", input: ctxInput("books", 4, [["A", "B", 2, 3], ["B", "C", 4, 5], ["C", "D", 3, 7]]), answer: "8 : 12 : 15 : 35", rung: "stretch: a chain where B is made 12, then C : D is scaled to the new C", trap: "combine-stops-early" },
];

// ── Worksheet 1 (after Set 2): scale one ratio, mixed with joining; the last question is three ratios. Printed on A4, 3 x 4; the slides show the answers. ──
export const WS1: SetQ[] = [
  { id: "cr-w1-1", level: "level2", input: ctxInput("pets", 3, [["A", "B", 3, 2], ["B", "C", 4, 9]], ["A", "C"]), answer: "2 : 3", rung: "scale the first by 2; the first and last asked, and 6 : 9 divides by 3", trap: "combine-not-simplest" },
  { id: "cr-w1-2", level: "level2", input: ctxInput("fruit", 3, [["A", "B", 7, 4], ["B", "C", 2, 5]]), answer: "7 : 4 : 10", rung: "scale the second by 2", trap: "ratio-one-part" },
  { id: "cr-w1-3", level: "level2", input: ctxInput("songs", 3, [["B", "A", 3, 5], ["B", "C", 9, 4]]), answer: "15 : 9 : 4", rung: "the shared part first in both, scale by 3", trap: "combine-add-gap" },
  { id: "cr-w1-4", level: "level2", input: ctxInput("counters", 3, [["A", "B", 7, 2], ["B", "C", 8, 5]], ["A", "C"]), answer: "28 : 5", rung: "scale by 4; the first and last asked", trap: "combine-skip-middle" },
  { id: "cr-w1-5", level: "level2", input: ctxInput("books", 3, [["A", "B", 4, 6], ["B", "C", 18, 5]]), answer: "12 : 18 : 5", rung: "an unsimplified ratio scaled by 3 whose answer is already simplest", trap: "no common factor, so no dividing" },
  { id: "cr-w1-6", level: "level2", input: ctxInput("fruit", 3, [["A", "B", 5, 3], ["B", "C", 6, 4]], ["A", "C"]), answer: "5 : 2", rung: "an unsimplified ratio; the first and last asked, and 10 : 4 divides by 2", trap: "combine-not-simplest" },
  { id: "cr-w1-7", level: "level2", input: ctxInput("pets", 3, [["A", "C", 3, 2], ["B", "C", 5, 6]]), answer: "9 : 5 : 6", rung: "the shared part last in both, scale by 3", trap: "combine-add-gap" },
  { id: "cr-w1-8", level: "level2", input: ctxInput("songs", 3, [["C", "B", 7, 5], ["A", "B", 2, 10]], ["A", "C"]), answer: "1 : 7", rung: "an unsimplified given, scale the other by 2; the first and last asked, and 2 : 14 divides by 2", trap: "combine-not-simplest" },
  { id: "cr-w1-9", level: "level2", input: ctxInput("books", 3, [["A", "B", 6, 5], ["B", "C", 10, 7]], ["C", "A", "B"]), answer: "7 : 12 : 10", rung: "scale by 2, the answer asked as the last, first, middle", trap: "combine-order" },
  { id: "cr-w1-10", level: "level2", input: ctxInput("counters", 3, [["B", "A", 2, 3], ["B", "C", 8, 5]]), answer: "12 : 8 : 5", rung: "the shared part first in both, scale by 4", trap: "combine-add-gap" },
  { id: "cr-w1-11", level: "level2", input: ctxInput("fruit", 3, [["A", "B", 2, 9], ["B", "C", 3, 4]]), answer: "2 : 9 : 12", rung: "scale the second by 3", trap: "ratio-one-part" },
  { id: "cr-w1-12", level: "level2", input: ctxInput("pets", 4, [["B", "A", 3, 4], ["B", "C", 6, 5], ["D", "B", 7, 3]]), answer: "8 : 6 : 5 : 14", rung: "stretch: three ratios sharing the dogs, two scaled to 6", trap: "combine-stops-early" },
];

// ── Worksheet 2 (after Set 3): both ratios scaled, with the earlier kinds mixed in; the last question is three ratios. ──
export const WS2: SetQ[] = [
  { id: "cr-w2-1", level: "level3", input: ctxInput("songs", 3, [["A", "B", 5, 7], ["B", "C", 2, 3]], ["A", "C"]), answer: "10 : 21", rung: "shared parts 7 and 2; the first and last asked", trap: "combine-skip-middle" },
  { id: "cr-w2-2", level: "level3", input: ctxInput("counters", 3, [["A", "B", 2, 3], ["B", "C", 4, 7]]), answer: "8 : 12 : 21", rung: "shared parts 3 and 4", trap: "combine-own-factor" },
  { id: "cr-w2-3", level: "level3", input: ctxInput("books", 3, [["B", "A", 5, 3], ["B", "C", 4, 7]]), answer: "12 : 20 : 35", rung: "the shared part first in both, shared parts 5 and 4", trap: "combine-same-factor" },
  { id: "cr-w2-4", level: "level3", input: ctxInput("pets", 3, [["A", "B", 3, 2], ["B", "C", 5, 3]], ["A", "C"]), answer: "5 : 2", rung: "shared parts 2 and 5; the first and last asked, and 15 : 6 divides by 3", trap: "combine-not-simplest" },
  { id: "cr-w2-5", level: "level2", input: ctxInput("fruit", 3, [["A", "B", 4, 5], ["B", "C", 10, 3]]), answer: "8 : 10 : 3", rung: "one ratio scaled, to keep the earlier kind in", trap: "combine-add-gap" },
  { id: "cr-w2-6", level: "level2", input: ctxInput("counters", 3, [["A", "C", 2, 9], ["B", "C", 5, 3]]), answer: "2 : 15 : 9", rung: "the shared part last in both, one ratio scaled by 3", trap: "ratio-one-part" },
  { id: "cr-w2-7", level: "level3", input: ctxInput("songs", 3, [["C", "B", 6, 7], ["A", "B", 5, 2]], ["B", "C", "A"]), answer: "14 : 12 : 35", rung: "shared parts 7 and 2, the answer asked as the middle, last, first", trap: "combine-order" },
  { id: "cr-w2-8", level: "level3", input: ctxInput("books", 3, [["A", "B", 3, 8], ["B", "C", 5, 6]], ["A", "C"]), answer: "5 : 16", rung: "shared parts 8 and 5; the first and last asked, and 15 : 48 divides by 3", trap: "combine-not-simplest" },
  { id: "cr-w2-9", level: "level3", input: ctxInput("fruit", 3, [["A", "B", 6, 9], ["B", "C", 3, 2]]), answer: "2 : 3 : 2", rung: "an unsimplified ratio, one ratio scaled by 3, then divided by 3", trap: "combine-not-simplest" },
  { id: "cr-w2-10", level: "level2", input: ctxInput("pets", 3, [["B", "A", 2, 7], ["C", "B", 9, 4]]), answer: "14 : 4 : 9", rung: "both written the other way, scale by 2", trap: "ratio-one-part" },
  { id: "cr-w2-11", level: "level3", input: ctxInput("counters", 3, [["A", "B", 7, 3], ["B", "C", 5, 4]]), answer: "35 : 15 : 12", rung: "shared parts 3 and 5", trap: "combine-own-factor" },
  { id: "cr-w2-12", level: "level3", input: ctxInput("songs", 4, [["A", "B", 3, 2], ["B", "C", 3, 5], ["C", "D", 2, 7]]), answer: "9 : 6 : 10 : 35", rung: "stretch: a chain, B made 6, then C : D scaled to 10", trap: "combine-stops-early" },
];

export const ALL_SETS = { SET1, SET2, SET3, WS1, WS2 };

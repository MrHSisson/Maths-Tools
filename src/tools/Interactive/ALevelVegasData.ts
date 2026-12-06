// A-Level Vegas: the betting rules. The questions are in ALevelQuestions.ts (shared with A-Level Bingo).
// Groups start with a pot, stake some of it on each question, win the stake if right and lose it if wrong.
import { QUESTIONS, ALEVEL_SETS, questionsInSet, shuffle, mulberry32, type AlevelQuestion, type Rng } from "./ALevelQuestions";

export { QUESTIONS, questionsInSet, shuffle, mulberry32 };
export type { Rng };
export type VegasQuestion = AlevelQuestion;
export const VEGAS_SETS = ALEVEL_SETS;

/** The questions for one game: `set` 0 mixes all three sets; the last one drawn is the final round. */
export function buildGame(set: 0 | 1 | 2 | 3, count: number, rng: Rng): VegasQuestion[] {
  const pool = set === 0 ? QUESTIONS : questionsInSet(set);
  return shuffle(pool, rng).slice(0, Math.min(count, pool.length));
}

// ── The betting rules ────────────────────────────────────────────────────────

export interface Rules { start: number; min: number; max: number; allInFinal: boolean }

export const DEFAULT_RULES: Rules = { start: 50, min: 1, max: 20, allInFinal: true };

/** The most a group may stake: its stake limit, never more than its pot; in an all-in final round, the whole pot. */
export const stakeCap = (pot: number, rules: Rules, isFinal: boolean): number =>
  pot <= 0 ? 0 : isFinal && rules.allInFinal ? pot : Math.min(rules.max, pot);

/** Keep a stake between the minimum (or the whole pot if that is smaller) and the cap. A group with no money stakes nothing. */
export function clampStake(value: number, pot: number, rules: Rules, isFinal: boolean): number {
  if (pot <= 0) return 0;
  const lo = Math.min(rules.min, pot);
  return Math.max(lo, Math.min(Math.round(value), stakeCap(pot, rules, isFinal)));
}

/** Right adds the stake to the pot, wrong loses it; a group not marked keeps its pot. */
export const settle = (pots: number[], stakes: number[], marks: (boolean | null)[]): number[] =>
  pots.map((p, i) => (marks[i] === true ? p + stakes[i] : marks[i] === false ? p - stakes[i] : p));

export interface Standing { index: number; name: string; pot: number; winnings: number }

/** Highest pot first; groups level on money keep their original order. */
export const standings = (names: string[], pots: number[], start: number): Standing[] =>
  names.map((name, index) => ({ index, name, pot: pots[index], winnings: pots[index] - start }))
    .sort((a, b) => b.pot - a.pot || a.index - b.index);

// A-Level Bingo: board, call order and win checking. The questions are in ALevelQuestions.ts (shared with A-Level Vegas).
import { QUESTIONS, ALEVEL_SETS, questionsInSet, shuffle, mulberry32, type AlevelQuestion, type Rng } from "./ALevelQuestions";

export { QUESTIONS, questionsInSet, shuffle, mulberry32 };
export type BingoQuestion = AlevelQuestion;
export const BINGO_SETS = ALEVEL_SETS;

export const BOARD_SIZE = 25;


/** The order the questions are asked in: the whole set, shuffled. */
export const callOrder = (set: 1 | 2 | 3, rng: Rng): BingoQuestion[] => shuffle(questionsInSet(set), rng);

// ── Winning ──────────────────────────────────────────────────────────────────

export type WinMode = "line" | "corners" | "house";

export const WIN_MODES: { id: WinMode; name: string; count: number; blurb: string }[] = [
  { id: "line", name: "A line", count: 3, blurb: "3 in a row on the 3×3 grid" },
  { id: "corners", name: "Four corners", count: 4, blurb: "All 4 corners of the grid" },
  { id: "house", name: "Full house", count: 9, blurb: "All 9 answers" },
];

/** A claim is valid when every claimed answer's question has been asked. */
export function checkClaim(claimed: string[], called: Set<string>): { ok: boolean; missing: string[] } {
  const missing = claimed.filter(id => !called.has(id));
  return { ok: claimed.length > 0 && missing.length === 0, missing };
}

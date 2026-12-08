// A-Level Bingo: building a board from the question bank, the call order and win checking.
// The questions are in ALevelQuestions.ts (shared with A-Level Vegas). The board pools from whichever decks and
// levels are ticked, takes an even share from each deck, and never puts two questions with the same answer on one board.
import { QUESTIONS, levelOf, shuffle, mulberry32, type AlevelQuestion, type Level, type Rng } from "./ALevelQuestions";

export { QUESTIONS, shuffle, mulberry32, levelOf };
export type { Level, Rng };
export type BingoQuestion = AlevelQuestion;

export const BOARD_SIZE = 25;

export type DeckId = 1 | 2 | 3;

/** The three decks a board can be drawn from (the "topics" of this game). */
export const BINGO_DECKS: { id: DeckId; name: string; blurb: string }[] = [
  { id: 1, name: "AS Pure", blurb: "Quadratics, logs, coordinates, circles, trigonometry, differentiation, integration, vectors" },
  { id: 2, name: "A2 Pure", blurb: "Proof, functions, transformations, series, partial fractions, binomial expansion, e^x and ln x, further differentiation and integration" },
  { id: 3, name: "Statistics & Mechanics", blurb: "AS statistics, then projectiles, variable acceleration, moments, friction and forces" },
];

export const BINGO_LEVELS: { id: Level; name: string; blurb: string }[] = [
  { id: "AS", name: "AS", blurb: "Year 12: AS Pure and AS statistics" },
  { id: "A2", name: "A2", blurb: "Year 13: A2 Pure and A2 mechanics" },
];

/** What a game draws from: decks and levels. */
/** `exclude` lists question ids already used in earlier games, so a second or third game starts fresh. */
export interface QFilter { decks: DeckId[]; levels: Level[]; exclude?: readonly string[] }

export const eligibleQuestions = (f: QFilter): BingoQuestion[] =>
  QUESTIONS.filter(q => f.decks.includes(q.set) && f.levels.includes(levelOf(q)) && !f.exclude?.includes(q.id));

/**
 * What a student would write for an answer, so two answers that are the same number are the same answer
 * (0.75 and \frac34, 5 and 5). Anything else is compared as written, ignoring spaces and sizing.
 */
export function answerKey(a: string): string {
  const s = a.replace(/\\left|\\right|\\,|\\ |\s/g, "").replace(/\\[td]frac/g, "\\frac");
  const num = s.match(/^-?\d+(\.\d+)?$/);
  if (num) return `n:${Number(s)}`;
  const frac = s.match(/^(-?)\\frac\{?(\d+)\}?\{?(\d+)\}?$/);
  if (frac) return `n:${+((frac[1] ? -1 : 1) * (Number(frac[2]) / Number(frac[3]))).toFixed(9)}`;
  return s;
}

const keyOf = (q: BingoQuestion): string => answerKey(q.a);

/** Every question that shares an answer with this one (it can never be on the same board). */
export const sameAnswerAs = (q: BingoQuestion): BingoQuestion[] =>
  QUESTIONS.filter(o => o.id !== q.id && keyOf(o) === keyOf(q));

/** Questions in a fair order across the chosen decks, with questions that repeat an answer skipped. */
function candidateOrder(f: QFilter, rng: Rng): BingoQuestion[] {
  const pool = eligibleQuestions(f);
  const lists = f.decks.map(d => shuffle(pool.filter(q => q.set === d), rng));
  const interleaved: BingoQuestion[] = [];
  for (let i = 0; interleaved.length < pool.length; i++) {
    for (const l of lists) if (i < l.length) interleaved.push(l[i]);
  }
  const taken = new Set<string>();
  const out: BingoQuestion[] = [];
  for (const q of interleaved) {
    if (taken.has(keyOf(q))) continue;
    out.push(q);
    taken.add(keyOf(q));
  }
  return out;
}

/** How many questions (with no two sharing an answer) these settings can supply. */
export const maxBoardSize = (f: QFilter): number => candidateOrder(f, () => 0.5).length;

/** n questions with different answers, an even share from each chosen deck; null if there are not enough. */
export function buildBoard(f: QFilter, rng: Rng, size = BOARD_SIZE): BingoQuestion[] | null {
  const chosen = candidateOrder(f, rng);
  return chosen.length < size ? null : shuffle(chosen.slice(0, size), rng);
}

/** A fresh question to replace one the class hasn't covered: same deck where possible, never repeating an answer on the board, never one already cycled out. */
export function swapQuestion(board: BingoQuestion[], outId: string, f: QFilter, exclude: Set<string>, rng: Rng): BingoQuestion | null {
  const out = board.find(q => q.id === outId);
  if (!out) return null;
  const rest = board.filter(q => q.id !== outId);
  const used = new Set(rest.map(keyOf));
  const onBoard = new Set(board.map(q => q.id));
  const cands = shuffle(eligibleQuestions(f).filter(q => !exclude.has(q.id) && !onBoard.has(q.id) && !used.has(keyOf(q))), rng);
  return cands.find(q => q.set === out.set) ?? cands[0] ?? null;
}

/** The order the board's questions are asked in. */
export const callOrder = (board: BingoQuestion[], rng: Rng): BingoQuestion[] => shuffle(board, rng);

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

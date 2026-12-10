// Zero-sum games (specs/game-theory.md): the shared maths for every Game Theory tool.
// A is the row player (maximises), B the column player (minimises); the matrix always holds A's pay-offs
// unless a question says otherwise. Pure data and functions: no React, no randomness.

export type GameMatrix = number[][];

const SUB = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
const sub = (n: number): string => String(n).split("").map((d) => SUB[+d]).join("");

/** `X₁ … Xₙ`: strategy labels for a player whose letter is X (A, B, or the initial of a named player). */
export const labelsOf = (letter: string, n: number): string[] => Array.from({ length: n }, (_, i) => letter + sub(i + 1));
/** `A₁ … Aₙ` (the row player's strategy labels). */
export const aLabels = (n: number): string[] => labelsOf("A", n);
/** `B₁ … Bₙ` (the column player's strategy labels). */
export const bLabels = (n: number): string[] => labelsOf("B", n);

export const rows = (M: GameMatrix): number => M.length;
export const cols = (M: GameMatrix): number => M[0].length;

interface PureAnalysis {
  rowMins: number[];
  colMaxs: number[];
  /** The greatest row minimum (A's guaranteed gain). */
  maximin: number;
  /** The least column maximum (B's guaranteed limit on A's gain). */
  minimax: number;
  /** Indices of A's play-safe rows (every row that reaches the maximin: ties are listed). */
  aPlaySafe: number[];
  /** Indices of B's play-safe columns (every column that reaches the minimax). */
  bPlaySafe: number[];
  /** Every cell that is the least in its row and the greatest in its column. */
  saddleCells: [number, number][];
  /** Stable solution: maximin = minimax. */
  stable: boolean;
  /** The value of the game, when stable. */
  value?: number;
}

/** Play-safe strategies, stability and the value of a game, by the maximin / minimax test. */
export function analysePure(M: GameMatrix): PureAnalysis {
  const rowMins = M.map((r) => Math.min(...r));
  const colMaxs = M[0].map((_, j) => Math.max(...M.map((r) => r[j])));
  const maximin = Math.max(...rowMins);
  const minimax = Math.min(...colMaxs);
  const aPlaySafe = rowMins.flatMap((v, i) => (v === maximin ? [i] : []));
  const bPlaySafe = colMaxs.flatMap((v, j) => (v === minimax ? [j] : []));
  const saddleCells: [number, number][] = [];
  M.forEach((r, i) => r.forEach((v, j) => { if (v === rowMins[i] && v === colMaxs[j]) saddleCells.push([i, j]); }));
  const stable = maximin === minimax;
  return { rowMins, colMaxs, maximin, minimax, aPlaySafe, bPlaySafe, saddleCells, stable, ...(stable ? { value: maximin } : {}) };
}

/** B's pay-off matrix from A's: B becomes the row player, so negate and transpose. */
export const negateTranspose = (M: GameMatrix): GameMatrix =>
  M[0].map((_, j) => M.map((r) => (r[j] === 0 ? 0 : -r[j])));

/** A zero-sum gain from A's share of a fixed total (e.g. a market share out of 100): share minus half the total. */
export const fromSharedTotal = (shares: GameMatrix, total: number): GameMatrix =>
  shares.map((r) => r.map((v) => v - total / 2));

/** B's share from A's share of a fixed total. */
export const otherShare = (shares: GameMatrix, total: number): GameMatrix =>
  shares.map((r) => r.map((v) => total - v));

/** A matrix has a pay-off of each sign: a game that is all of one sign is degenerate in context. */
export const hasBothSigns = (M: GameMatrix): boolean => {
  const f = M.flat();
  return f.some((v) => v > 0) && f.some((v) => v < 0);
};

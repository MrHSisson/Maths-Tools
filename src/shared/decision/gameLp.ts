// Game Theory increment 4 (specs/game-lp.md): a game as a linear programme (AQA DF6). Exact fractions throughout; the simplex is the engine of the
// Simplex Algorithm tool (lpSimplex.ts), so a final tableau here is exactly what that tool would reach.
//
// Everything is worked in the mixer's frame P: the mixer's own pay-offs, maximised, with the mixer on rows. For A that is the table as given; for B it
// is A's table negated and turned over. A constant k is added to every entry so none is negative; V is then the least expected pay-off of the new game
// and the value of the original game (to the mixer) is V − k.
//   maximise P = V   subject to   V − Σᵢ aᵢⱼ pᵢ ≤ 0 for each column j,   p₁ + … + pₘ ≤ 1,   V, pᵢ ≥ 0.
// The variables are V, p₁…pₘ and the slacks r₁…rₙ (one for each column) and s (for the probabilities), so the tableau has n + 2 rows (the objective row
// first) and m + n + 4 columns (P, V, the p's, the r's, s and the value). The other player's mix is read from the objective row under r₁…rₙ.

import { negateTranspose, type GameMatrix } from "./game";
import { rat, type Rat } from "./gameDominance";
import { runSpec, valueCol, type Run, type SxSpec, type Tab } from "./lpSimplex";
import { ZERO, type Fr } from "./dim";

/** the mixer's frame: A's table as given, or B's pay-offs (A's negated and turned over) */
export const frameTable = (M: GameMatrix, mixer: "A" | "B"): GameMatrix => (mixer === "A" ? M : negateTranspose(M));

/** the smallest constant that makes every pay-off non-negative (0 when none is negative) */
export const shiftConstant = (P: GameMatrix): number => Math.max(0, -Math.min(...P.flat()));
export const shifted = (P: GameMatrix, k: number): GameMatrix => P.map((r) => r.map((v) => v + k));

export interface GameLp {
  mixer: "A" | "B";
  /** the mixer's pay-offs, the constant added and the shifted table */
  P: GameMatrix;
  k: number;
  S: GameMatrix;
  /** the mixer's strategies and the other player's */
  m: number;
  n: number;
  spec: SxSpec;
}

export function lpOf(M: GameMatrix, mixer: "A" | "B"): GameLp {
  const P = frameTable(M, mixer);
  const k = shiftConstant(P);
  const S = shifted(P, k);
  const m = S.length, n = S[0].length;
  // variables: V, p₁…pₘ
  const cons = [
    ...S[0].map((_, j) => ({ a: [1, ...S.map((r) => -r[j])], op: "≤" as const, b: 0 })),
    { a: [0, ...S.map(() => 1)], op: "≤" as const, b: 1 },
  ];
  return { mixer, P, k, S, m, n, spec: { sense: "max", c: [1, ...S.map(() => 0)], cons } };
}

/** the tableau's size: rows (the objective row included) and columns (P, V, the p's, the r's, s and the value) */
export const tableauSize = (m: number, n: number): { rows: number; cols: number } => ({ rows: n + 2, cols: m + n + 4 });

const toRat = (f: Fr): Rat => rat(f[0], f[1]);

export interface LpSolution {
  run: Run;
  final: Tab;
  /** V of the shifted game, the value of the mixer's own game (V − k), and the value of the original game to A */
  vShift: Rat;
  vMixer: Rat;
  valueA: Rat;
  /** the mixer's probabilities and the other player's, read from the objective row */
  p: Rat[];
  q: Rat[];
  /** the optimum is the only one: every basic variable is positive and every non-basic entry of the objective row is positive */
  unique: boolean;
}

export function solveLp(g: GameLp): LpSolution {
  const run = runSpec(g.spec);
  const t = run.final;
  const vc = valueCol(t);
  const val = (col: number): Fr => {
    const r = t.basis.indexOf(col) + 1;
    return r === 0 ? ZERO : t.rows[r][vc];
  };
  const vShift = toRat(val(1));
  const p = g.P.map((_, i) => toRat(val(2 + i)));
  const firstSlack = g.m + 2;
  const q = g.P[0].map((_, j) => toRat(t.rows[0][firstSlack + j]));
  const vMixer = rat(vShift.n - g.k * vShift.d, vShift.d);
  const basicOk = t.basis.every((c, i) => t.rows[i + 1][vc][0] > 0 || c === 0);
  const nonBasicOk = Array.from({ length: t.n + t.ns }, (_, j) => j + 1).every((c) => t.basis.includes(c) || t.rows[0][c][0] > 0);
  return { run, final: t, vShift, vMixer, valueA: g.mixer === "A" ? vMixer : rat(0 - vMixer.n, vMixer.d), p, q, unique: basicOk && nonBasicOk };
}

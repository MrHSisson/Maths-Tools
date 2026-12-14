// Game Theory (specs/game-theory.md): the shapes a game question and its working are made of. Types only.

import type { Axis, Interval, LinMatrix } from "./gameDominance";
import type { SxTabView } from "./types";

type GameKind = "read" | "build" | "other" | "playsafe" | "stable" | "find" | "reduce" | "range" | "mix2" | "mixgraph" | "mixreduce" | "lpshift" | "lpformulate" | "lptableau" | "lpread";
/** What a "read a table" question asks. */
export type ReadAsk = "pair" | "aBest" | "bBest" | "guarantee";

/** A pay-off table as it is drawn: `rowOwner` is the player who chooses the rows ("A" or a name), `colOwner` the columns. */
export interface GameTable {
  M: number[][];
  rowNames: string[];
  colNames: string[];
  rowOwner: string;
  colOwner: string;
  /** a small heading above the table ("A's customers"), if it needs one */
  heading?: string;
  /** what each cell shows when it is not just the number (a table with a letter in it: "x + 2") */
  cells?: string[][];
}

/** The dominance questions (specs/game-dominance.md). */
interface DominanceData {
  /** whether weakly dominated lines count in this question */
  weak: boolean;
  /** find: the whole table, or one named line to explain */
  explain?: { axis: Axis; index: number };
  /** find: which kind of line is asked about */
  axis?: Axis | "either";
  /** reduce: go on to say whether the reduced game is stable */
  stability?: boolean;
  /** range: the table with a letter in it, and the line asked about */
  lin?: LinMatrix;
  index?: number;
  rangeAxis?: Axis;
}

/** The mixed-strategy questions (specs/game-mixed.md). */
export interface MixData {
  /** who plays a mixed strategy over two strategies: A (two rows) or B (two columns) */
  mixer: "A" | "B";
  /** what is asked: the expected pay-offs for a mix that is given, the optimal mix, the value, both, or the other player's mix */
  ask: "given" | "mix" | "value" | "both" | "other";
  /** given: the probability (n, d) of the mixer's first strategy */
  given?: [number, number];
  /** draw the graph of expected pay-offs in the working */
  graph: boolean;
  /** reduce, with a letter: the table shows x in this cell, the value x has, and where the dominance range was worked out */
  param?: { row: number; col: number; x: number };
}

/** The game-as-a-linear-programme questions (specs/game-lp.md). */
export interface LpData {
  /** the player whose mixed strategy the linear programme finds (A is the row player of the table as given) */
  mixer: "A" | "B";
  /** shift: also give the value of the shifted game and ask for the original; formulate and tableau: what is asked; read: what is asked of the final tableau */
  ask: "table" | "value" | "lp" | "slack" | "tableau" | "count" | "mix" | "both" | "other";
  /** the constant added, and V of the shifted game when the question gives it */
  k: number;
  vShift?: [number, number];
}

export interface GamePlayers { a: string; b: string; aInit: string; bInit: string; named: boolean }

export interface GameProblemData {
  kind: GameKind;
  players: GamePlayers;
  /** the table the question shows */
  table: GameTable;
  /** play-safe tabs when the table shows B's pay-offs: A's table, which the working builds first */
  work?: GameTable;
  /** build and other: the table the student writes */
  answerTable?: GameTable;
  /** build with both tables given: B's table of shares */
  second?: GameTable;
  /** a short setting or rule, shown above the table */
  context?: string;
  /** read */
  ask?: ReadAsk;
  cell?: [number, number];
  /** read, guarantee at Level 3: the least pay-off A wants to be sure of */
  atLeast?: number;
  /** read: the row or column the question names */
  index?: number;
  /** build: how each answer cell is worked out, as maths between $…$ (rows of cells); a share table also gives its total and whether the table is drawn */
  explain?: string[][];
  total?: number;
  /** build: draw the table the question gives (a share table); a rule or a cycle gives no table */
  showGiven?: boolean;
  /** other: the layout the question gives */
  layout?: "a" | "b";
  /** find, reduce, range */
  dom?: DominanceData;
  /** reduce: the matrix left when nothing more is dominated (original labels kept) */
  reduced?: GameTable;
  /** mix2, mixgraph, mixreduce */
  mix?: MixData;
  /** lpshift, lpformulate, lptableau, lpread */
  lp?: LpData;
  /** lpread: the final tableau the question gives, drawn beside the table at every step */
  tab?: SxTabView;
}

/** The graph of a mixed-strategy question at one step: each line is the expected pay-off to A, a·t + b, against one strategy of the other player. */
export interface MixedGraphView {
  /** the letter for the probability: p when A mixes, q when B does */
  letter: "p" | "q";
  /** the horizontal axis says which strategy the probability belongs to ("probability A plays A₁") */
  axis: string;
  lines: { label: string; a: number; b: number }[];
  /** how many of the lines are drawn so far, in order */
  drawn: number;
  /** draw the boundary (the lowest line for A, the highest for B) heavier */
  boundary?: boolean;
  upper: boolean;
  /** the best point and the labels for its coordinates */
  opt?: { t: number; v: number; tLabel: string; vLabel: string };
  /** the lines that meet at the best point */
  active?: number[];
  /** the vertical range */
  y: [number, number];
}

/** One number line: where x is allowed to be (shaded), with an open or closed circle at each end. */
export interface NumberBar { label: string; range: Interval[]; /** the bar that is the answer, drawn on a green card */ final?: boolean }

/** How much of a game picture is drawn at one step. */
export interface GameViewState {
  /** which table the main picture is: the one the question shows, or A's table built from B's */
  main?: "given" | "work" | "reduced";
  hiRow?: number;
  hiCol?: number;
  hiCell?: [number, number];
  rowMins?: boolean;
  colMaxs?: boolean;
  /** ring the maximin / the minimax */
  markMax?: boolean;
  markMin?: boolean;
  /** ring the saddle cell(s) */
  saddle?: boolean;
  /** lines deleted so far (drawn struck through), in the original numbering */
  struck?: { rows: number[]; cols: number[] };
  /** the line being shown to be dominated, and the line that dominates it */
  domOn?: { axis: Axis; index: number };
  domBy?: { axis: Axis; index: number };
  /** the table being written (build, other): how many of its rows are on show */
  answer?: { table: GameTable; rows: number };
  /** the graph of expected pay-offs, drawn beside the table */
  graph?: MixedGraphView;
  /** number lines drawn under the working, one per bar, all on one shared scale */
  bars?: NumberBar[];
  /** a simplex tableau drawn under the tables at this step (replaces the one the question gives) */
  tab?: SxTabView;
  /** working under the pictures: plain text with maths between $…$ */
  lines: string[];
}

// Game Theory (specs/game-theory.md): the shapes a game question and its working are made of. Types only.

import type { Axis, Interval, LinMatrix } from "./gameDominance";

type GameKind = "read" | "build" | "other" | "playsafe" | "stable" | "find" | "reduce" | "range";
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
  /** number lines drawn under the working, one per bar, all on one shared scale */
  bars?: NumberBar[];
  /** working under the pictures: plain text with maths between $…$ */
  lines: string[];
}

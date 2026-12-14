import type { QuestionDisplaySettings } from "../../api/_questionDisplay";
import type { QuestionBrief } from "../../api/_questionBrief";
import type { CuratedQuestion } from "../../api/_questions";
export type { CuratedQuestion } from "../../api/_questions";
import type { BarModelData } from "../shared/barModel";
import type { TreeNode, TreeReveal } from "../shared/factorTree";
import type { AreaStage } from "../shared/areaModel";
import type { NumberLineJump } from "../shared/numberLine";
import type { AnyQuestion } from "../shared";
import type { TextbookSheet } from "./textbookSheet";
import type { BookSheet } from "./bookSheet";
import type { VennSheet } from "./vennSheet";
import type { PictureSheet } from "./pictureSheet";

// ─────────────────────────────────────────────────────────────────────────────
// Decks — a combined, directed lesson, and a small slide editor built around it.
//
// A deck is an ordered list of slides; a slide is a 16:9 canvas (CANVAS_W × CANVAS_H units) holding positioned
// elements. Basic elements (text with $...$ maths, shapes, lines, images) sit beside integrated ones that only this
// site can offer (a practice question with its bank and generator, a board with fill modes). Data only: nothing in
// here draws anything, so the shell can list decks without loading the player. Guide: docs/reference/decks.md.
// ─────────────────────────────────────────────────────────────────────────────

export const CANVAS_W = 1600;
export const CANVAS_H = 900;
/** Smallest text a slide may carry, in canvas units (about 22px on a laptop, readable from the back of a room). */
export const MIN_TEXT = 26;

export type DeckFamily = "structure" | "language" | "teach" | "practice" | "depth" | "discussion" | "retrieval";

/** How much of a board is filled in: everything · the given columns only · nothing (blank boxes to write in). */
export type FillMode = import("../shared/representations/profiles").FillMode;

import type {VennCard} from "../shared/representations/vennLayout";
export type {VennRegion,VennCard} from "../shared/representations/vennLayout";
export type VennLine = "hcf" | "lcm";

/** How a pinned worksheet prints: the page, and the same layout choices as the tool pages' Worksheet. */
export interface PinnedSheet {
  title: string;
  /** A5 by default: printed on A4 two to a sheet, or under the visualiser. */
  paper?: "A4" | "A5";
  layout?: "grid" | "list";
  borders?: boolean;
  /** Question text size when printed, in px (14 by default). */
  fontPx?: number;
}
/** A generated set kept with the deck, with working left out. */
export interface FrozenSheet { sig: string; questions: AnyQuestion[] }

/** A ratio table: quantities as columns, each scale step a row going down, the factor between two rows an arrow outside the table
 *  (`operations[i]` is LaTeX such as `\\times 3`, between row `i` and row `i + 1`). The first `given` rows stay visible in "structure only". */
export interface RatioTableSpec {
  headers: string[];
  rows: string[][];
  operations: string[];
  given?: number;
  /** Optional: operation `i` runs from row `spans[i][0]` to row `spans[i][1]` (rows from 0), skipping rows between, instead of from row `i` to row `i + 1`. Then `operations` has one entry per arrow, in order of end row. A cell holding a single space is left empty (not "?"). */
  spans?: ([number, number] | null)[];
  /** Optional: the side each arrow is drawn on (default both). */
  sides?: ("left" | "right" | "both")[];
  /** Optional: the lane of each arrow (0 nearest the table), so overlapping arrows on one side sit side by side. */
  lanes?: number[];
  /** Optional: rows drawn as the answer (bold, light green). */
  emphasis?: number[];
  /** Optional: cells [row, col] drawn highlighted. */
  marks?: [number, number][];
}

/** One pen stroke: its colour, its width in slide units, and its points as a flat list x0, y0, x1, y1 … (whole numbers). */
export interface InkStroke { c: string; w: number; p: number[] }

export interface BoardGrid {
  /** Column headings (`$...$` is inline maths). */
  head: string[];
  /** Rows of cells; `$...$` is inline maths. */
  rows: string[][];
  /** The first `given` columns stay visible in "structure" mode (the rest become blank boxes). Default 1. */
  given?: number;
}

/** A slide’s generator setup. `multiSelect` is the tool’s Question Options (every option listed, true/false). */
export interface GeneratorPreset {
  /** The tool's sub-tool key (its tab); the first sub-tool when absent. */
  sub?: string;
  level: "level1" | "level2" | "level3";
  multiSelect?: Record<string, boolean>;
  variables?: Record<string, boolean>;
  dropdown?: string;
}

/** Every element is a box: `x, y` its top-left and `w, h` its size, in canvas units. A line runs from (x, y) to
 *  (x + w, y + h), so its `w` / `h` may be negative. `step` is the click it appears on when presenting (0 or absent:
 *  with the slide; 1: the first press of Next; …), for a slide with a fixed click order such as the split discussion. */
interface Box { id: string; groupId?: string; positionLocked?: boolean; x: number; y: number; w: number; h: number; step?: number;
  /** The click it goes away on (a highlight that follows the working): shown for `step` up to, not including, `hideAt`. Not drawn in print. */ hideAt?: number }

type TextAlign = "left" | "center" | "right";
export type DeckElement = Box & (
  | { kind: "text"; text: string; size: number; font?: string; spacing?: number; fixed?: boolean; bold?: boolean; italic?: boolean; underline?: boolean; runs?: import("./textStyles").TextRun[]; colour?: string; align?: TextAlign; middle?: boolean }
  | { kind: "maths"; latex: string; size: number; fixed?: boolean; colour?: string; align?: TextAlign }
  | { kind: "shape"; shape: "rect" | "ellipse"; fill?: string; stroke?: string; strokeWidth?: number; radius?: number; movable?: boolean }
  | { kind: "line"; colour?: string; width?: number; arrow?: boolean }
  | { kind: "image"; src: string; movable?: boolean }
  | { kind: "board"; grid: BoardGrid; fill?: FillMode; size?: number; fixed?: boolean }
  /** The site's ratio table as a slide piece. `fill` as a board (Filled in / Structure only / Blank); `staged` brings it in one row
   *  per click after the element's own click. `size` is the cell text size. */
  | { kind:"quadratic"; model:import("../shared/grapher/quadratic").Quadratic; staged?:boolean }
  | { kind:"axes"; line:import("../../api/_worksheet").Line; staged?:boolean }
  | { kind:"region"; model:import("../shared/grapher/region").Region; staged?:boolean }
  | { kind:"triangle"; model:import("../shared/geometry/angles").TriangleSpec; staged?:boolean }
  | { kind: "placeValue"; value:string; power:number; fill?:FillMode; staged?:boolean }
  | { kind: "ratioTable"; table: RatioTableSpec; fill?: FillMode; size?: number; fixed?: boolean; staged?: boolean }
  /** The site's bar model as a slide piece. `fill`: all of it · the coloured boxes only · empty boxes. `staged`: one part per click, then one brace per click. */
  | { kind: "bar"; bar: BarModelData; fill?: FillMode; size?: number; staged?: boolean }
  /** The 1 to 100 number grid (the sieve of Eratosthenes). `fill`: Filled in is the finished sieve, Structure only the plain numbers to tap
   *  and scribble on (the default), Blank an empty grid. `staged` brings the sieve in a click at a time: 1 crossed out, then each prime in
   *  `stages` (default 2, 3, 5, 7) with its times table scribbled. Taps in the player are live marks, not saved. */
  | { kind: "numberGrid"; fill?: FillMode; staged?: boolean; stages?: number[] }
  /** A Venn diagram: a box (optional `box` label), two circles with their rule labels, and cards (words, numbers or prime tiles). A card with a
   *  `region` sits in that part of the diagram; a card without one starts scattered round the outside. In the player every card drags and stays
   *  where it is dropped (live only, never saved, never checked). `staged` brings the cards in one per click; `lines` adds the HCF and/or LCM
   *  answer line (from the placed prime tiles) on a click each, after the cards. `size` scales the cards (1 by default). */
  | { kind: "venn"; givenCards?:number; left: string; right: string; box?: string; cards: VennCard[]; staged?: boolean; lines?: VennLine[]; size?: number;
      /** Build mode: the numbers listed as rows of prime tiles (`12 = 2 2 3`) in the left two fifths, the Venn in the right three fifths. The element is then the whole slide width. */
      listing?: number[];
      /** Prime tile buttons along the bottom: each press adds one more of that tile to the diagram, to drag where it goes (dropped back on the buttons it goes away). Live only, never saved. */
      palette?: number[];
      /** Scales the box label and the circle labels only (1 by default), so a diagram drawn larger can keep its labels at the same size: the slide's `wide` Venn sets it to 960/1240. */
      labelScale?: number }
  /** A full-width box that pulls the document camera (the visualiser) through: it starts the camera when the slide opens in the player. Nothing else is drawn. */
  | { kind: "visualiser" }
  /** The graph of sin x (restricted to -π/2 ≤ x ≤ π/2), cos x (0 ≤ x ≤ π) or tan x (-π/2 < x < π/2), reflected in y = x and separated into its inverse, as an animation: four clicks (restrict, mirror line, fold, separate). */
  | { kind: "inverseTrig"; fn: "sin" | "cos" | "tan" }
  /** The area model (grid method): `across` is the number along the top split into parts, `down` the number down the side (a × b is a lots of b: the side is the lots, the top the size of each). Every box is
   *  its row part times its column part. `fill`: Filled in (per `stages`), Structure only (the numbers split and the empty boxes to fill) or Blank (the empty grid). `staged` brings in one stage per click
   *  (`stages`, in order; default across, down, words, values, total). `proportional` draws each box's sides to scale (with a floor). `size` scales the whole model (1 by default); it draws at its own natural size, centred in the element. */
  | { kind: "areaModel"; across: number[]; down: number[]; fill?: FillMode; staged?: boolean; stages?: AreaStage[]; proportional?: boolean; size?: number }
  /** A number line from 0 with a jump arc for each of `jumps` (repeated addition: 12 jumps of 3). `staged` brings in one jump per click, its landing number with it, and the caption on the last. `fill`:
   *  Filled in, Structure only (the line with its numbers, no jumps, to draw on) or Blank (the line alone). */
  | { kind: "numberLine"; signed?:boolean; jumps: NumberLineJump[]; max?: number; fill?: FillMode; staged?: boolean; caption?: string; labelEvery?: number; size?: number }
  | { kind: "factorTree"; tree: TreeNode; fill?: FillMode; staged?: boolean; reveal?: TreeReveal[]; strip?: boolean; rules?: boolean }
  /** Hand-writing on a slide, drawn with the editor's Pen: one full-slide layer per slide (x 0, y 0, the whole canvas), strokes in slide units. */
  | { kind: "ink"; strokes: InkStroke[] }
  | ({ kind: "questions"; items: CuratedQuestion[]; size?: number; fixed?: boolean } & QuestionDisplaySettings)
  | { kind: "practice"; tool: string; intention?: string; bank: string[]; generator?: GeneratorPreset; prompt?: string; size?: number; fixed?: boolean }
  /** The tool's generator running live, like the Whiteboard: a stable first question (from `seed`), New question,
   *  the answer, and the working one step at a time. */
  | ({ kind: "generator"; tool: string; preset: GeneratorPreset; seed?: number; prompt?: string; size?: number; fixed?: boolean } & QuestionDisplaySettings)
  /** A book activity: `count` generated questions numbered in a grid, answers on demand and a new set. */
  | { kind: "worksheet"; tool: string; preset: GeneratorPreset; count: number; cols: number; seed?: number; prompt?: string; size?: number; fixed?: boolean;
      /** Where the question (and its answer) sits in its cell: left (the default) or centred. */
      align?: "left" | "center";
      /** The answers' own text size: `answerFixed` holds `answerSize` exactly, otherwise the answers fit their cells by themselves. */
      answerSize?: number; answerFixed?: boolean;
      /** Pinned to the lesson as a printable worksheet (at most three per deck): printed from File → Worksheets, with an answer sheet. */
      pin?: PinnedSheet;
      /** The set as it was when pinned, so a printed sheet and its answers cannot change if a generator does. Valid only while `sig` matches the setup. */
      frozen?: FrozenSheet;
      /** Fixed authored geometry questions, with per-question print scaffolding. Never regenerated. */
      authored?: CuratedQuestion[];
      /** A hand-written textbook-style sheet (numbered questions with lettered parts in columns, nothing to write in): shown on the slide and printed as written. Never regenerated. */
      textbook?: TextbookSheet;
      /** A hand-written sheet of printed Venn diagrams (three to an A4 page, at most nine): each Venn is just two numbers, so its tiles are always right. Shown on the slide and printed as written. Never regenerated. */
      vennSheet?: VennSheet;
      /** A hand-written sheet of authored picture questions (four to an A4 page, at most eight), kept as images: shown on the slide and printed with a worked answer copy. Never regenerated. */
      pictureSheet?: PictureSheet;
      /** A hand-written worded sheet in lettered parts (numbered questions running on, a method line each; two A4 pages, made to be printed scaled to A5): the slide shows the parts it names, answers on a click. Never regenerated. */
      bookSheet?: BookSheet;
      /** `key`: the slide shows the answers (hidden until asked) instead of the questions: the cue to hand out the sheet. */
      view?: "key" }
  /** One of a tool's Depth items (its `__test.depthItems`), drawn by the shared Depth slide (`DepthSlide`, the same design the tool page uses): question, then answer. */
  | { kind: "depth"; tool: string; item: string }
  /** Several hand-picked questions at once (a quickfire block, a retrieval starter, an exit ticket); answers on demand. */
  | { kind: "grid"; items?: CuratedQuestion[]; bank: string[]; cols: number; align?: "left" | "center"; size?: number; fixed?: boolean; answerSize?: number; answerFixed?: boolean }
);

export interface Slide {
  /** Stable within the deck (`<deck>-<slug>` for built decks). */
  id: string;
  family: DeckFamily;
  /** Shown in the jump list and the slide strip. */
  title: string;
  /** Optional slide brief: a sentence or two on what this slide's questions test, or the key skill. Saved and exported
   *  with the deck, never projected. Most slides have none. */
  brief?: string;
  /** A timer this slide brings with it, 1 to 10 minutes: the line along the bottom appears when the slide does, and counts down at once unless `auto` is false. */
  timer?: { minutes: number; auto?: boolean };
  /** @deprecated Older four-part teaching notes. Read once and folded into `brief` when a deck opens (`withBriefs`). */
  intent?: { purpose: string; questionFocus: string; evidence: string; next: string };
  /** @deprecated Older question brief form. Folded into `brief` when a deck opens (`withBriefs`). */
  questionBrief?: QuestionBrief;
  els: DeckElement[];
  /** A hash of the slide as a build wrote it (`merge.ts`): if it no longer matches, the slide was edited and a rebuild keeps it. */
  built?: string;
}

export const PITCHES = ["upper", "middle", "lower"] as const;
export type Pitch = (typeof PITCHES)[number];
export const PITCH_LABEL: Record<Pitch, string> = { upper: "Upper band", middle: "Middle band", lower: "Lower band" };

export interface DeckDef {
  /** URL-safe; the page is /decks/<id>. */
  id: string;
  title: string;
  summary: string;
  /** Which strand of the course the deck belongs to (a name from the category tree); kept as a fallback for where a deck shows until Harry files it. Optional. */
  strand?: string;
  /** Who the lesson is pitched at: the upper, middle or lower band. Shown only in the deck's (i) on the Decks page. Optional. */
  pitch?: Pitch;
  /** Registry id and path of the tool this deck belongs to (its burger menu lists the deck). Optional for a teacher's own deck. */
  tool?: string;
  toolPath?: string;
  slides: Slide[];
  /** When this copy was last saved (ISO time), stamped by the device that saved it; built decks have none. */
  updatedAt?: string;
  questionVersion?: 2;
}

/** A hand-picked practice question, written against ONE misconception (src/shared/misconceptions.ts). */
export interface BankQuestion {
  title?: string;
  teaching?: { rationale: string; expectedErrors: { response: string; reasoning: string }[]; followUp: string };
  id: string;
  tool: string;
  level: "level1" | "level2" | "level3";
  /** Misconception id this question is built to catch. */
  tag: string;
  /** The question as LaTeX (no `$`); empty for a worded question. */
  latex: string;
  /** A worded question's lines (`$...$` is inline maths), drawn instead of `latex`. */
  lines?: string[];
  /** The answer as LaTeX. */
  answer: string;
  /** The worked solution: a label and a line of LaTeX per step. */
  working: { label: string; latex: string }[];
}

/** Family accents: inside the site palette, and none of green / yellow / red (those are the level colours). */
export const FAMILY_STYLE: Record<DeckFamily, { label: string; colour: string }> = {
  structure: { label: "Lesson", colour: "#475569" },
  language: { label: "Language", colour: "#7c3aed" },
  teach: { label: "Teach", colour: "#0369a1" },
  practice: { label: "Practice", colour: "#1e3a8a" },
  depth: { label: "Depth", colour: "#0f766e" },
  discussion: { label: "Discussion", colour: "#be185d" },
  retrieval: { label: "Retrieval", colour: "#78350f" },
};

export type LibraryQuestion = BankQuestion | CuratedQuestion;

export type QuestionSlideDraft = { title: string; brief?: string };

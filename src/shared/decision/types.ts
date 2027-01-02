// ═══════════════════════════════════════════════════════════════════════════
// Decision Mathematics shell — the authoring contracts.
//
// A Decision Maths problem is a DATA STRUCTURE (a weighted network), not a KaTeX
// string, and its working is a STATEFUL WALKTHROUGH over that structure (highlight
// this edge into the tree, discount that one as a cycle) — which is why this family
// gets its own shell rather than living on ToolShell. See docs/architecture/DECISION_SHELL_PLAN.md.
// ═══════════════════════════════════════════════════════════════════════════

import type { ReactNode } from "react";
import type { InfoSection } from "../types";
import type { FlowProblemData, FlowViewState } from "./flow";
import type { CpaProblemData, CpaViewState, GanttViewState, HistViewState } from "./cpa";
import type { CpaSheetInput } from "./printCpa";
import type { DimProblemData } from "./dimGen";
import type { GameProblemData, GameViewState } from "./gameTypes";
import type { LpProblemData } from "./lpGen";
import type { SxData } from "./lpSimplexGen";
import type { GxData } from "./lpGraphGen";
import type { MechProblemData, MechViewState } from "../mechanics/problem";

// ── A network, concrete ─────────────────────────────────────────────────────
export interface GNode {
  id: string;
  x: number; // logical board coordinates (authored, crossing-free)
  y: number;
  label?: string;
}

export interface GEdge {
  id: string;
  from: string;
  to: string;
  weight: number;
  directed?: boolean;
  labelAt?: number; // where the weight label sits, as a fraction from→to (default 0.5, the midpoint)
}

export interface Network {
  nodes: GNode[];
  edges: GEdge[];
  /** every arc is one-way: drawn with arrows, and its table is read From (row) To (column) */
  directed?: boolean;
}

// ── A hand-authored SHAPE with declared degrees of freedom ──────────────────
// sampleTemplate() draws a concrete Network within these bounds — because node
// positions are authored the diagram is always clean; because bounds are authored
// the question is always solvable.
export interface TemplateEdge {
  id: string;
  from: string;
  to: string;
  weight: [min: number, max: number]; // sampled per generation
  optional?: boolean; // may or may not appear this time (coin-flip)
}

export interface NetworkTemplate {
  id: string;
  nodes: GNode[]; // fixed positions (the clean layout)
  edges: TemplateEdge[];
}

// ── A generated problem the shell renders ───────────────────────────────────
/** The network of a problem, or an empty one when the problem has none: for the network tools' own code, which always has one. */
export const netOf = (p: { network?: Network }): Network => p.network ?? { nodes: [], edges: [] };

/** Dimensional Analysis: the page a student would write. `known` is what may be taken as known (the given quantities, then each one built so far) and stays
 *  short; `lines` is the working in progress as TeX rows (a row with "&" is aligned on it: "[F] &= [ma]", "&= [m][a]"; "" is a gap; any other row stands alone).
 *  A row starting with "#" is a small plain-text heading (it may hold $…$). The last `fresh` rows, and the last `knownFresh` known items, are what this step added. */
interface DimViewState {
  /** what the question asks, shown at the top of the page ("Find the dimensions of force"); prose with maths between $…$ */
  title?: string;
  known: string[];
  knownFresh?: number;
  lines: string[];
  fresh?: number;
}

/** Linear Programming: the page a student would write, row by row. head = a small heading; words = a sentence (maths between $…$); tex = a line of working;
 *  result = the line to be boxed (the constraint); note = a small grey aside; gap = a space. (The common slip is not a row: it is the caption of the last step.) The last `fresh` rows are what this step added. */
export interface LpRow { k: "head" | "words" | "tex" | "result" | "note" | "gap"; t: string }
export interface LpViewState {
  rows: LpRow[];
  fresh?: number;
}

/** The Simplex Algorithm: a table of the working (the tableau) and rows of words and lines. Entries are TeX. `pivot` is [row, column] in the table (0 is the objective row; column 0 is P);
 *  `hi` highlights a column; `plain` is a table of working with no objective row (no rule under its first row); `rules` are the columns that start after a vertical rule (the last column always does); `ops` is the row operation written beside each row (and the Row column of the Oxford layout); `label` is the Basic variable column of that layout. */
export interface SxTabView { k: "tab"; head: string[]; labelHead?: string; label?: string[]; rows: string[][]; opsHead?: string; ops?: string[]; pivot?: [number, number]; hi?: number; plain?: boolean; rules?: number[] }
export type SxBlock = { k: "rows"; rows: LpRow[] } | SxTabView;
export interface SxViewState { blocks: SxBlock[]; fresh?: number }

/** Graphical LP: how much of the picture is drawn at this step (lines drawn, lines shaded, R written, corner points shown) and the written working so far (the last `fresh` rows are new) */
interface GxViewState {
  drawn: number; shaded: number; region: boolean; vertices: number; rows: LpRow[]; fresh: number;
  /** Solve: the objective lines drawn so far (their values, exact), the arrow of improving value, and whether the best corner is ringed */
  objective?: { ks: ReadonlyArray<readonly [number, number]>; arrow: boolean };
  mark?: boolean;
  /** Integer solutions: the whole-number points of the region, the four around the optimum, and the best whole point, each shown or not */
  lattice?: { pts: boolean; around: boolean; best: boolean };
  /** the step that lists the corners of the region, kept by Working Shown: Answer And Vertices */
  tag?: "corners";
  /** Reasoning, change: which version of the problem the graph shows (the original, or the changed one), and whether the old line of a changed limit is ghosted */
  version?: "before" | "after";
  ghost?: boolean;
}

export interface DecisionProblem {
  teachingSteps?: SolveStep[];
  givenMatrix?: DistanceTable;
  /** edges marked on the question’s own picture (a tree that is already found) */
  questionStates?: Record<string, EdgeState>;
  maximum?: boolean; // a spanning-tree question asking for the greatest total
  drawnNetwork?: Network; // the network the picture is laid out from, when the table holds more edges than are ever drawn (Prim on a table)
  compareDeletion?: string;
  improvement?: { tour: string[]; total: number };
  /** The network the question is about. Absent for a tool whose picture is not a network (Critical Path, and Mechanics chapters): those carry their own data field and draw it through `renderCanvas`. */
  network?: Network;
  prompt: string; // "Find the minimum spanning tree and its total weight."
  answer: {
    text: string;
    edges?: string[];
    value?: number;
    tour?: string[]; // TSP: vertex order of the closed tour, start repeated at the end
  }; // definite, checkable
  level?: number; // the level it was generated at (a tool may set it so the working can adapt, e.g. Prim on a table merges its beats at Levels 2–3)
  templateId?: string; // provenance (undefined for the free bypass)
  flow?: FlowProblemData; // Network Flows: the flow-specific data (the shell's default canvas ignores it)
  /** An exam-style question: one picture and a chain of lettered parts with marks, each with a model answer and a mark scheme to self-mark against. */
  exam?: ExamData;
  /** Dimensional Analysis (Further Mechanics MA): the dimension question's rows and answer, drawn as the written working through `renderCanvas` */
  dim?: DimProblemData;
  /** Game Theory: the pay-off table and what the question asks, drawn as a table with the written working through `renderCanvas` */
  game?: GameProblemData;
  /** Further Mechanics (Work Done…): the scene, givens, working and answer, drawn through `renderCanvas` */
  mech?: MechProblemData;
  /** Linear Programming (Formulating): the situation, the constraint and what its working needs, drawn as the written working through `renderCanvas` */
  lp?: LpProblemData;
  /** The Simplex Algorithm: the problem, its tableau and what the question asks, drawn as the written working through `renderCanvas` */
  sx?: SxData;
  /** Graphical Linear Programming: the region, its lines and corner points, drawn as a graph with the written working beside it through `renderCanvas` */
  gx?: GxData;
  cpa?: CpaProblemData; // Critical Path Analysis: the activities, their times and the laid-out network
  /** Route Inspection: which question this is — the working and the independent reference are both rebuilt from the network and these ends */
  route?: { start: string; end?: string; measure?: string; unit?: string };
  start?: string; // the start vertex, for algorithms that begin somewhere (NN, Prim from X, Dijkstra)
  /** which question this is, for the CI validator to pick its independent reference ("kruskal", "primNetwork", "primMatrix", "tspNN", "tspLower", "tspBounds", "tspTable") */
  kind?: string;
  deleted?: string; // TSP lower bound: the vertex deleted
  starts?: string[]; // TSP nearest neighbour: every start vertex asked for (the first is `start`)
  /** TSP bounds: the numbers the question's answer is built from */
  bounds?: { lower?: number; upper?: number };
  /** Overrides config: show the distance matrix beside the network in the question, only in the working, or never. */
  /** A line shown under the picture in the question (Route Inspection: the total weight of the edges, before any are repeated). */
  caption?: string;
  matrixMode?: "question" | "working" | "off";
  /** Overrides config.legend for this question. */
  legend?: LegendItem[];
  /** TSP: the complete network of least distances (every pair joined, each weight the table entry), drawn once the table is complete */
  complete?: Network;
  /** The prompt is set out on separate lines (one per part) */
  promptLines?: boolean;
  /** The question hands the network over as a table only: Question mode draws the vertices without their edges. */
  vertexOnlyQuestion?: boolean;
  /** The question's table stands with the words, not in the picture, and the picture keeps one layout through the working */
  matrixByQuestion?: boolean;
  /** the student also writes something (a route), so the printed sheet keeps a little room under the figure */
  writeRoom?: boolean;
  /** The part of the network Question mode draws, when the student is to add the rest */
  questionNetwork?: Network;
}

// ── An exam-style question ───────────────────────────────────────────────────
/** One mark on a mark scheme: B1 independent · M1 method · A1 accuracy · E1 explanation · R1 reasoned argument (a trailing F = follow-through). */
export interface ExamMark { code: string; text: string }
export interface ExamPart {
  label: string; // "(a)", "(b)"
  prompt: string;
  marks: number; // = scheme.length
  scheme: ExamMark[];
  model: string[]; // the answer that earns the marks, a line each (shown when the answer is revealed)
  /** the answer is drawn on the picture (the blank figure the question gives, filled in): `model` is then empty and `view` is the filled-in figure. A print sheet draws the blank figure (`ExamData.blank`) under the question. */
  onDiagram?: boolean;
  /** what kind of part this is, for printing: the potentials / flow augmentation parts share a blank network the student works on; adding a supersource / supersink comes first */
  role?: "potentials" | "augment" | "superAdd" | "graph" | "tableau";
  /** the step-by-step working, from the same solver as the skill question of this kind (so it cannot drift from the skills tabs); the (?) plays it like Worked Example. Parts with no matching skill keep `explain`. */
  working?: SolveStep[];
  explain?: string[]; // how to get there, a line each (shown only when the student presses the (?) beside the answer)
  /** where a student goes to practise this part's skill: a tab, and the Question Options to set there ("Practise this" under the answer) */
  /** which library part built it (so a corpus / report can find it) */
  partId?: string;
  practise?: { subTool: string; options?: Record<string, string>; /** which tool, when the same sub-tool key is used by two ("simplex") */ tool?: string };
  /** a question that gives TWO figures: the one this part is about, when it is not the question's main figure. Shown (labelled) while the part is active and as the figure above it on a printed paper. */
  figure?: { label: string; view: unknown };
  /** how the picture looks while this part's answer is showing (a tool's own view state) */
  view?: unknown;
  /** …or, for a tool whose pictures are whole steps (Critical Path Analysis): the step the picture shows while this part's answer is showing */
  stepView?: SolveStep;
  /** …and the picture a printed paper gives the student to draw the answer on (blank axes, a blank network) */
  blankStep?: SolveStep;
}
export interface ExamData {
  id: string; // a fresh one per question, so the layout resets
  intro: string; // the context sentence(s)
  parts: ExamPart[];
  totalMarks: number;
  minutes: number; // suggested time
  /** the figure shown at the question on screen is not printed on the paper: the paper gives the blank figure with the part that is drawn on it (a graph's axes) */
  screenFigureOnly?: boolean;
  /** TeX lines of a problem the question states as displayed maths (a linear programme: Minimise … subject to …). The paper sets it with the question's text, in the text's column, not as a figure;
   *  on screen the tool's picture still draws it */
  statement?: string[];
  /** what the picture at the question is (default "diagram"; a table of data is "table"), so the paper sets it the way that kind is set */
  figureKind?: "table" | "diagram" | "tableau" | "graph";
}

// ── One beat of an algorithm walkthrough — the crux primitive ───────────────
export type EdgeState = "idle" | "considering" | "tree" | "rejected" | "added";

// highlight = chosen/accepted (green) · strike = rejected (red) · considering =
// being scanned this beat (amber) · dim = out of play, e.g. a visited column (grey).
export type MatrixCellState = "highlight" | "strike" | "considering" | "dim";

export interface MatrixCell {
  r: string; // row node id
  c: string; // column node id
  state: MatrixCellState;
}

// An explicit table for MatrixView to show instead of the one read off the
// network's edges — e.g. a table of least distances being filled in, where some
// entries are routes through other vertices rather than direct edges.
export interface DistanceTable {
  values: Record<string, Record<string, number | null>>; // row → col → value (null = blank)
  indirect?: string[]; // "r|c" keys whose value is a route via other vertices, not a direct edge
  blank?: string[]; // "r|c" keys still to be filled in: left empty, where a missing arc shows a dash
  tint?: string[]; // "r|c" keys the question draws the eye to: what is still to be done, in the table
}

// How a vertex is drawn this beat: the one the algorithm is at, or one already done.
export type NodeRole = "current" | "visited" | "deleted";

export interface SolveStep {
  copies?: string[]; // duplicated arcs in an inspection walk
  caption: string; // the teaching voice for this beat
  phase?: string; // short stage label shown above the caption, e.g. "Complete the table"
  route?: string[]; // vertices visited so far, shown as a trail (TSP tours, Prim order)
  edgeStates: Record<string, EdgeState>; // edgeId → state
  nodeStates?: Record<string, string>; // nodeId → label/annotation (Dijkstra values, CPA times)
  nodeRoles?: Record<string, NodeRole>; // nodeId → highlight
  matrixCells?: MatrixCell[];
  lookUp?: boolean; // phone only: looks something up on one picture before the next beat records it on the other
  wide?: { matrixCells?: MatrixCell[]; caption: string; focus: "network" | "matrix" }; // what a laptop, which shows both pictures at once, says and keeps large at this beat
  focus?: "network" | "matrix"; // which of a network and its table is the large picture at this beat (the Studio); unset: the table when the beat marks cells of it, else the network
  matrix?: DistanceTable; // override the table MatrixView shows this beat
  matrixTitle?: string; // e.g. "Table of least distances"
  runningTotal?: number; // e.g. MST weight so far
  totalLabel?: string; // label for the running-total badge (default "Total")
  flowView?: FlowViewState; // Network Flows: how the flow diagram is drawn this beat
  /** exam chains: which chart sits under the network on this step */
  examChart?: "cascade" | "alloc" | "histogram" | "level" | "choose";
  histView?: HistViewState; // Critical Path Analysis: which blocks of the resource histogram are drawn this beat
  ganttView?: GanttViewState; // Critical Path Analysis: which bars and floats of the cascade chart are drawn this beat
  dimView?: DimViewState; // Dimensional Analysis: the written working so far
  gameView?: GameViewState; // Game Theory: the pay-off table so far and the working
  mechView?: MechViewState; // Further Mechanics: the diagram and written working so far
  lpView?: LpViewState; // Linear Programming: the written working so far
  sxView?: SxViewState; // The Simplex Algorithm: the working so far, with its tableau
  gxView?: GxViewState; // Graphical Linear Programming: the graph so far and the working
  /** a step that is one line of a longer chain: the step shows the finished chain, and these are its parts, opened one at a time on request ("Show the steps") */
  more?: SolveStep[];
  cpaView?: CpaViewState; // Critical Path Analysis: which boxes and arrows are drawn this beat, and which times are filled in
  /** Draw THIS network instead of the question's (TSP: the complete network of least distances, then the original again for the real route); `edgeStates` then refer to its edges */
  network?: Network;
  edgeOrder?: Record<string, string>; // edgeId → the number it was chosen at, drawn as a badge on its weight
  matrixOrder?: Record<string, string>; // vertex → the number written over its column heading (Prim on a matrix)
  matrixCrossed?: string[]; // vertices whose ROW is crossed out (Prim on a matrix)
  matrixCircled?: string[]; // "row|column" entries chosen so far, ringed as a student rings them
  list?: StepList; // a titled row of chips (Kruskal's sorted edges, Prim's candidates, the tour…)
}

export interface StepListItem {
  text: string;
  tone?: "pending" | "current" | "good" | "bad" | "note";
}
export interface StepList {
  /** on a phone, show the list inside the current working step instead of under the picture, which keeps the picture large */
  phoneInStep?: boolean;
  title: string;
  items: StepListItem[];
  /** a long list scrolls inside a box this tall (px) instead of pushing the buttons down as it grows */
  maxHeight?: number;
  /** shown as a written answer: numbered lines in plain text (not chips), the item toned "good" set apart at the end as the write-up paragraph */
  prose?: boolean;
}

// ── A colour-key entry — the swatch reuses the renderers' own styles ──────────
export interface LegendItem {
  swatch: EdgeState | NodeRole | "indirect";
  label: string;
}

// ── The tool → shell contract ───────────────────────────────────────────────
// A tool with several question types ("sub-tools") and Question Options gets a tab row
// and a segmented control under the header; the chosen values reach generate() as ctx.
/** Show this tab / option only while another option has one of these values (e.g. A-level tabs only when the course is A-level). */
export interface ShellWhen { key: string; values: string[] }
export interface ShellSubTool {
  key: string;
  label: string;
  when?: ShellWhen | ShellWhen[]; // an array: every condition must hold
  /** the tab stays on show but greyed and unpickable while another option has one of these values (A2 questions left out). Unlike `when`, nothing is hidden. */
  disabledWhen?: ShellWhen | ShellWhen[];
  /** one line under the label on the topic chooser's tile */
  blurb?: string;
  /** how many levels this tab has (default: the tool's `levels`); one level hides the level picker on this tab */
  levels?: number;
}
/** A tool with many question types swaps its option row + tab row for one collapsible chooser: the top-tier options it names become filters inside it, and the tabs become grouped tiles. */
export interface ShellChooser {
  /** `top` option keys shown as filters inside the chooser (the shell stops drawing them as big tabs) */
  filters: string[];
  /** sub-tool keys in titled groups (a group with no tab on offer for the current options is hidden) */
  groups: Array<{ title: string; keys: string[] }>;
  /** a small picture for a topic's tile (drawn on a light panel at the top of the tile) */
  art?: (key: string) => ReactNode;
}
export interface ShellOption {
  /** Standard Question Options category, used for tabs when more than eight choices are offered. */
  tab?: import("../types").QOTab;
  key: string;
  label: string;
  /** What this option is for, in a plain sentence: shown in "About this tool" (required for every option; a test checks). */
  info?: string;
  /** `sub`: a small descriptive line under the label; `forLevels`: legal levels for this choice (default all). */
  choices: Array<{ value: string; label: string; sub?: string; forLevels?: number[]; /** greyed and never drawn from while another option has one of these values (see `ShellSubTool.disabledWhen`) */ disabledWhen?: ShellWhen | ShellWhen[] }>;
  /** shown as the top tier of big tabs above the sub-tool tabs, not inside the Question Options popover */
  top?: boolean;
  /** Kept when the teacher changes sub-tool or level (as the `top` options are) but drawn in the Question Options popover: a setting about the whole tool, such as leaving out A2 questions. */
  shared?: boolean;
  /** only show this option while another option has one of these values (an array: every condition must hold) */
  when?: ShellWhen | ShellWhen[];
  /** only show this option on these sub-tool tabs (default: all) */
  forSubTools?: string[];
  /** only offer this option at these levels (default: every level). At another level it is hidden and the generator never sees it; "About this tool" still lists it under its tab. */
  forLevels?: number[];
  /** Extra level restrictions for named sub-tools sharing this option; omitted sub-tools retain all levels. */
  forSubToolLevels?: Record<string, number[]>;
  /** Changing this only changes how the SAME problem is shown, so the shell redraws the current problem from its saved seed
   *  instead of leaving it as it is. Any other option change leaves the problem alone: the next one follows the new options. */
  displayOnly?: boolean;
  /** Initial value for a sub-tool and level; later visits restore that profile’s own selections. */
  defaultFor?: (level: number, subTool?: string) => string;
  /**
   * Several of the choices can be ticked at once (never none). The value is the ticked choices joined with commas ("one,more"), and a question draws
   * from them at random, so "both" is simply both ticked. `defaultFor` gives the ticks for a level and sub-tool (a comma list); until the teacher
   * changes the ticks the value is "" and follows the level, so choosing a level selects what that level needs.
   */
  multi?: boolean;
}
export interface GenerateContext {
  subTool: string;
  options: Record<string, string>;
}

/** What the sandbox hands a tool's canvas renderer so the SAME drawing can be shown with moved vertices (a static question gets none of these). */
export interface CanvasExtras {
  /** the vertices at their current (dragged) positions */
  nodes?: GNode[];
  /** a fixed frame, so the picture does not rescale as vertices move */
  box?: { x: number; y: number; w: number; h: number };
  /** pressing a vertex (the sandbox drags it) */
  onNodeDown?: (id: string, e: React.PointerEvent<SVGGElement>) => void;
}

export interface DecisionShellProps {
  generate: (level: number, ctx?: GenerateContext) => DecisionProblem; // parameterised-template sampling inside
  solve: (p: DecisionProblem) => SolveStep[]; // the algorithm, as ordered beats
  /** Replace the default NetworkView canvas (e.g. FlowView). `step` is undefined in Question mode. */
  renderCanvas?: (problem: DecisionProblem, step: SolveStep | undefined, extras?: CanvasExtras) => ReactNode;
  /** a phone shows the whole solution as one open, scrolling page instead of the stepped picture and cascade: the tool draws it from the finished list of steps */
  renderSolution?: (problem: DecisionProblem, steps: SolveStep[]) => ReactNode;
  config: {
    pageTitle: string;
    /** the generator can take a second or more: the shell shows "Making a new question…" with a spinner while it works (a new question only; the first one is made before the page draws) */
    slowGenerate?: boolean;
    /** a slow tool can make its questions off the page (a Web Worker): the shell asks for one while the page stays free, and falls back to `generate` if this rejects with an error named `WorkerUnavailable` */
    generateAsync?: (level: number, ctx?: GenerateContext) => Promise<DecisionProblem>;
    /** One or two plain sentences: what the whole tool is for. The opening of "About this tool". */
    purpose?: string;
    instruction?: string;
    levels?: number; // >1 shows a level picker in the header
    /** adds a "Print templates…" burger item: a page to preview and print blank grids and boxes (histograms, Gantt charts) */
    printTemplates?: boolean;
    /** adds "Print this question (A4)" and "Print the answer sheet (A4)" burger items on the listed sub-tools: `build` returns the sheet(s) to print for the question on screen, or null when it has none */
    questionSheet?: { tabs: string[]; build: (problem: DecisionProblem, answers: boolean) => Promise<CpaSheetInput[] | null> };
    /** show what each level means in an (i) pop-up beside the level buttons (this sub-tool's levels, the current one marked) instead of a "Levels" section in the burger menu's Info */
    levelInfo?: boolean;
    levelLabels?: string[] | Record<string, string[]>; // tooltip per level, e.g. ["Complete network", …] — or per sub-tool key (a `default` entry covers the rest)
    questionMatrix?: boolean; // show the distance matrix beside the network in Question mode
    hideMatrix?: boolean; // never show the matrix (tools whose working isn't a table)
    /** Print hand-selected skill questions from the saved list with working boxes and a separate answers page. */
    skillSheet?: boolean;
    /** full-screen pictures never ask for the phone to be turned (Studio pages) */
    noRotate?: boolean;
    /** a trial (laptop only): before the steps start, the question is shown large and centred over the tool, then shrinks to the question card as the first step begins; `hasFigure` says whether the picture (a tableau, a table of data) is drawn under it */
    questionStage?: { /** Use the same paragraph breaks in the on-page question card. */ paragraphsInCard?: boolean; /** the Studio pages' own question layout: `figure` is the picture alone (it fills its cell when `fill`), `extra` is written under the question text (the givens); a tool that has this never has its canvas drawn as the question picture */ studio?: { figure?: (p: DecisionProblem, fill?: boolean) => ReactNode; extra?: (p: DecisionProblem) => ReactNode; }; hasFigure?: (p: DecisionProblem) => boolean; /** the Studio pages show the figure only when this says so (default: whenever `hasFigure` does); a figure that only repeats what the question already says is left out */ figureInStudio?: (p: DecisionProblem) => boolean; /** the Studio pages show the tool's own canvas as it stands before any working (the blank axes of a graph to be drawn) when there is no `figure` for this question and this says so */ blankCanvas?: (p: DecisionProblem) => boolean; /** the picture drawn under the question in the stage, as ordinary flowing content that fits its width (never a scrolling box); without it the tool's own picture is shown in a box */ figure?: (p: DecisionProblem) => ReactNode };
    /** what a printed skill question adds to its words: `figure` is drawn under the prompt (the tableau or table the question gives), `working` is the model working on the answers page (given the steps `solve` returns), `perPage` puts one question on each page with a large working area, `dots` fills that area with a dot grid to draw tables on, `noBox` leaves the box out (the figure is the working space) */
    skillPrint?: { figure?: (p: DecisionProblem) => ReactNode; working?: (p: DecisionProblem, steps: SolveStep[]) => ReactNode; perPage?: boolean; dots?: boolean; /** no blank working box under the figure: the figure already fills the page and is where the student works */ noBox?: boolean; /** one question to a page with the whole page as working space (dots) and the question and its figure in a card over the top */ fill?: boolean };
    /** this tool's exam-style questions print as papers with mark schemes (so a saved exam-style question can be printed from the basket) */
    examSheet?: boolean;
    noSandbox?: boolean; // hide the Sandbox button (tools whose picture is not a network of movable vertices)
    matrixMissing?: string; // what a table cell with no edge shows (default blank; Prim on a matrix uses "–")
    subTools?: ShellSubTool[]; // tab row of question types
    options?: ShellOption[]; // segmented controls (Question Options)
    chooser?: ShellChooser; // collapsible topic chooser in place of the top-tier tabs and the tab row
    infoSections?: InfoSection[]; // teacher-facing guide shown by the menu's Info item
    legend?: LegendItem[]; // colour key shown under the matrix in Solution mode
    legendInWorking?: boolean; // the Studio: keep the key off the unanswered question, where nothing is coloured
    /** a key shown under the canvas in every mode (for tools whose colours aren't edge states) */
    canvasFooter?: ReactNode | ((p: DecisionProblem) => ReactNode);
  };
  // later: sandbox?, print?
}

// ── The CI-validation surface a tool exports as `__problem` ─────────────────
export interface DecisionProblemExport {
  templates: NetworkTemplate[];
  levels?: number[]; // levels to validate (default [1])
  /** Sub-tools to validate: a key (generated with default options) or a full { subTool, options } context to cover an option. */
  subTools?: Array<string | GenerateContext>;
  // Which independent brute-force reference validate.ts checks the answer against when the problem has no `kind` (default "mst").
  reference?: "mst" | "nearestNeighbour";
  generate: (level: number, ctx?: GenerateContext) => DecisionProblem;
  solve: (p: DecisionProblem) => SolveStep[];
}

// Shared types for the tool shell. Import these instead of redefining locally.

export type DifficultyLevel = "level1" | "level2" | "level3";
export type PrintMode = "both" | "questions" | "answers";

export interface WorkingStep {
  type: string;
  latex: string;
  plain: string;
  label?: string;
  unit?: string;
  /** Reveal-in-parts fragments (live modelling). Set automatically when the
   *  step()/mStep() helpers are given a string[] — latex is the joined string,
   *  so print/show-all/tests see one normal KaTeX string. Only the dev-gated
   *  step-by-step Worked Example mode walks the fragments one press at a time. */
  frags?: string[];
  /** Let KaTeX wrap at authored break points in the Worked Example. */
  wrapMaths?: boolean;
  extra?: unknown;
}

export interface SimpleQuestion {
  kind: "simple";
  display: string;
  displayLatex?: string;
  answer: string;
  answerLatex?: string;
  answerSuffix?: string;
  working: WorkingStep[];
  key: string;
  difficulty: string;
  _qo?: unknown;
}

export interface WordedQuestion {
  kind: "worded";
  lines: string[];
  answer: string;
  answerLatex?: string;
  answerSuffix?: string;
  working: WorkingStep[];
  key: string;
  difficulty: string;
  _qo?: unknown;
}

export type AnyQuestion = SimpleQuestion | WordedQuestion;

// Ratio table — a core representation for proportional scaling (compound
// measures, currency conversion, recipe scaling…). Column `headers` are plain
// prose; each `rows` entry is a KaTeX string per column (same length as
// headers); `operations` holds the scale factor shown between each
// consecutive row pair (length = rows.length - 1). Built via rStep(), never
// constructed directly — see src/shared/ratioTable.ts.
// Place value table — see src/shared/placeValue.ts.
export type PVTone = "zero" | "highlight" | "answer" | "current" | "lost";
export interface PVCell {
  v: string;
  /** Show the digit crossed out (used when a digit has been exchanged away). */
  strike?: boolean;
  /** Small digit written above the cell — a carry, or the new value after an exchange. */
  above?: string;
  tone?: PVTone;
  /** Ring the digit — "on" marks the deciding digit, "dim" an implicit (unwritten) zero that decides. */
  circle?: "on" | "dim";
  /** Draw the value as a filled badge (e.g. a rank in an Order column); blank until it has a value. */
  badge?: boolean;
}
export type PVRow =
  | { kind: "cells"; cells: (PVCell | string)[]; /** Operator in the left gutter. */ label?: string; /** Thicker rule above (an answer line). */ rule?: boolean }
  | { kind: "banner"; text: string };
export interface PlaceValueTableData {
  columns: string[];
  /** Index of the Ones column — the decimal point is drawn on its right edge. */
  onesIndex: number;
  showPoint: boolean;
  rows: PVRow[];
  /** Row height in px (default 72). */
  cellHeight?: number;
  /** Fixed column width in px. When set the table is that many columns wide (centred) instead of
   *  stretching to the container — so a table with fewer columns is narrower, not just wider cells. */
  colWidth?: number;
  /** Column index to tint as the "current" column. */
  highlightCol?: number;
  /** Full-word name for each column ("Tens", "Tenths"…), parallel to `columns` (letters). */
  columnNames?: string[];
  /** Which header to draw: the letters in `columns` (default) or the words in `columnNames`. */
  headerStyle?: "letters" | "words";
  /** Draw the last column set apart from the rest (a gap before it, tinted header) — for a column that
   *  is not a place (an Order/rank column), so it doesn't read as part of the place value table. */
  detachLast?: boolean;
  /** Draw a heavier rule before every n-th column counting from the right (binary: 4 → one rule per nibble). */
  groupEvery?: number;
}

export interface RatioTableData {
  headers: string[];
  rows: string[][];
  operations: string[];
  /** Set by `rStepBuild`: this snapshot is one stage of a table that grows row by row. */
  grow?: boolean;
  /** Set by `rStepSolve`: which side(s) of each operation's arrow are drawn so far (hidden until its step). Omitted = both. */
  opSides?: ("none" | "left" | "right" | "both")[];
  /** Rows from this index on keep their space but are not drawn (nor their arrows), so a table that builds up row by row is laid out at its full size from the start. */
  hideFrom?: number;
  /** Set by `rStepSolve`: the cell [row, col] filled at this step, drawn highlighted. An empty-string cell is an unknown, drawn as "?". */
  fresh?: [number, number];
  /** Operation `i` runs from row `spans[i][0]` to row `spans[i][1]` (data rows, from 0), skipping any rows between. Omitted, or a null entry: from row `i` to row `i + 1`. List operations in order of their end row. */
  spans?: ([number, number] | null)[];
  /** The lane of each operation's arrow: 0 (default) is nearest the table; a higher lane sits further out, so two arrows on one side that overlap in height can sit side by side. */
  lanes?: number[];
  /** Rows drawn as the answer (bold, light green). */
  emphasis?: number[];
  /** Cells [row, col] drawn highlighted, as `fresh` is (for example two shared values that now match). */
  marks?: [number, number][];
}

/** The tabs of the options popover, in this order. A popover shows them only when its groups fall on two or more.
 *  questions — what is asked (question types, ask for, how many, direction);
 *  numbers   — the numbers used (sizes, signs, units, traps, times tables);
 *  method    — how it is worked (method, working shown, pictures, scaffolds);
 *  display   — how it is written (notation, answer format, wording, headings). */
export type QOTab = "questions" | "numbers" | "method" | "display";

export interface ToolDropdown {
  key: string;
  label: string;
  /** Which tab of the options popover this group sits on (see `QOTab`). Untagged groups sit on "questions". */
  tab?: QOTab;
  /** What this choice is for, in a plain sentence (shown in "About this tool"). */
  info?: string;
  /** True when changing this only changes how the SAME question is shown (decimal ↔ fraction, headings, a hint).
   *  The shell then reformats the current question instantly, from its saved seed, instead of leaving it as it is. */
  displayOnly?: boolean;
  useTwoLineButtons?: boolean;
  options: { value: string; label: string; sub?: string }[];
  defaultValue: string;
  /** True when this dropdown only changes how the working steps are shown
   *  (e.g. a "Method" choice that swaps step-by-step working but leaves the
   *  question and answer unchanged) — it has no effect on a printed
   *  worksheet, so ToolShell hides it from the Worksheet mode QO popover
   *  (standard and differentiated) while still showing it in Whiteboard and
   *  Worked Example mode. Only set this when the question/answer are
   *  genuinely identical across every option — if the dropdown changes the
   *  numbers or structure of the question, leave it unset. */
  workedExampleOnly?: boolean;
}

export interface ToolMultiSelect {
  key: string;
  label: string;
  /** Which tab of the options popover this group sits on (see `QOTab`). Untagged groups sit on "questions". */
  tab?: QOTab;
  /** See `ToolDropdown.displayOnly`. */
  displayOnly?: boolean;
  /** One plain sentence on what the group is for (written in `<Tool>.about.ts`): shown in "About this tool" and in the level pop-up, not in the options popover. */
  info?: string;
  /** A worksheet spreads this pool's active options roughly evenly (4/5/6 of 15 across three options, never 9/4/2) instead of
   *  leaving it to chance. For variety pools (a Speed / Distance / Time mix), never for difficulty: easy-to-hard order comes from
   *  calibration (`ToolConfig.calibrated`, src/shared/calibration.ts). Applies to the standard worksheet and follows the
   *  Smart Progressor switch. */
  balanced?: boolean;
  options: {
    value: string; label: string; sub?: string; divider?: boolean; defaultActive: boolean;
    /** Greyed out (and ignored by `maskUnmetOptions`) unless EVERY clause holds; a clause is an option `value` from any pool
     *  of the same sub-tool + level, or an array of values of which at least ONE is on (same shape as `DepthItem.needs`).
     *  The teacher's own tick is kept, so it comes back when the requirement is met again. */
    requires?: (string | string[])[];
  }[];
  /** Allow every option in this group to be deselected at once (e.g. a group
   *  of optional add-on flags where "all off" is a valid, simplest-form
   *  state). Default false — the last active option cannot be turned off,
   *  for "pick at least one type" pools. */
  allowEmpty?: boolean;
  /** Single-choice pool: exactly one option is active at a time — picking one turns the
   *  others off (radio behaviour), so the generator's `pickActive` always sees one
   *  option. Use for mutually exclusive settings that need a level's dropdown slot
   *  (a level has only one `dropdown`) or that sit alongside other pools. Give exactly
   *  one option `defaultActive: true`. */
  exclusive?: true;
  /** Draw the pool as a range bar instead of buttons: its options, in order, are the dots on a line, and the ticked options are
   *  one unbroken run of dots, set by dragging the two ends (at least two dots stay on). The generator reads the first and
   *  last ticked option. `presets` are quick buttons that jump the ends to two option values. */
  rangeBar?: { presets?: { label: string; from: string; to: string }[] };
}

// A tool may need several independent option pools at once (e.g. "Constants"
// and "Larger x on" both active simultaneously). Pass an array to render each
// as its own group in the QO popover; option `value`s must be unique across
// all groups since their active-states share one flat record.
export type ToolMultiSelectConfig = ToolMultiSelect | ToolMultiSelect[];

export interface ToolVariable {
  key: string;
  label: string;
  /** Which tab of the options popover this group sits on (see `QOTab`). Untagged groups sit on "questions". */
  tab?: QOTab;
  /** See `ToolDropdown.displayOnly`. */
  displayOnly?: boolean;
  /** A `displayOnly` switch whose answer line is worded differently when flipped (e.g. "per 1 g" against "per 100 g"), though the question
   *  and its result are the same. `seededReformat.test.ts` then checks only that the replay succeeds, not that the answer text matches. */
  rewordsAnswer?: boolean;
  defaultValue: boolean;
  /** Only offered in Worksheet mode (hidden from the Whiteboard / Worked Example options). */
  worksheetOnly?: boolean;
  /** The switch's explainer: shown in "About this tool" and the level pop-up, not beside the switch. */
  info?: string;
  /** While this switch is on, the Worksheet is limited to this many columns — on screen, in the
   *  Columns input and in print — so the worksheet you see is the worksheet you print. */
  capsColumns?: number;
}

export interface DifficultyLevelSettings {
  dropdown?: ToolDropdown | null;
  variables?: ToolVariable[];
  multiSelect?: ToolMultiSelectConfig;
}

export interface ToolEntry {
  name: string;
  /** One plain sentence: what this sub-tool is for. Listed in "About this tool" (required when the tool has more than one sub-tool). */
  purpose?: string;
  /** What each level means (Level 1, 2, 3), shown in the (i) pop-up beside the level buttons (not in the burger-menu Information). Every sub-tool with more than one level should give it; without it the (i) falls back to each level's default-ticked options. */
  levelLabels?: string[];
  instruction?: string;
  variables: ToolVariable[];
  dropdown: ToolDropdown | null;
  multiSelect?: ToolMultiSelectConfig;
  difficultySettings: Record<string, DifficultyLevelSettings> | null;
  /** The levels this sub-tool actually has, e.g. `["level1", "level2"]` for a
   *  topic whose natural difficulty ladder is only two rungs deep. Unlisted
   *  levels are HIDDEN everywhere (level toggles, worksheet level row,
   *  differentiated picker, advanced builder) — not greyed out like
   *  a level that is merely greyed out. With a single level the
   *  difficulty toggle disappears entirely (as tool tabs do with one sub-tool).
   *  Omit for the standard three levels. */
  levels?: DifficultyLevel[];
}

export interface ToolConfig {
  pageTitle: string;
  /** One or two plain sentences: what the whole tool is for and who it helps. The opening of "About this tool" (required). */
  purpose?: string;
  /** True once every question carries `_rawDifficulty` / `_difficultyScore` from a committed band table (src/shared/calibration.ts):
   *  the Worksheet then orders easy to hard and shows the Smart Progressor switch. A test checks the flag matches the questions. */
  calibrated?: boolean;
  tools: Record<string, ToolEntry>;
}

export interface InfoItem {
  label: string;
  detail: string;
}

export interface InfoSection {
  title: string;
  icon: string;
  content: InfoItem[];
}

export interface QOSnapshot {
  level: DifficultyLevel;
  variables: Record<string, boolean>;
  dropdownValue: string;
  multiSelectValues: Record<string, boolean>;
  /** True when the question is being rendered in the fullscreen whiteboard.
   *  Lets a questionRenderer that swaps in the answer on "Show Answer" (rather
   *  than drawing it on the diagram) do so in fullscreen too, where compact is
   *  otherwise indistinguishable from the worked-example view. */
  fullscreen?: boolean;
  /** True while the tool's `workingScaffold` is actually on screen (whiteboard, not hidden,
   *  and — for working-box placement — panel open). Lets a renderer drop content the
   *  scaffold already shows (e.g. an inline "= answer" when a table has the answer row). */
  scaffoldVisible?: boolean;
  /** True once the staged-reveal preview has been shown (question sets `_stagedReveal`),
   *  before the answer itself. Whiteboard / worked-example only. */
  preview?: boolean;
  /** How many staged-reveal steps have been shown (0 = none). With a single-label `_stagedReveal` this is 0 or 1. */
  previewStage?: number;
}

export interface ToolShellDefaults {
  displayFontSize?: number;    // 0–5, default 2 (text-3xl)
  worksheetFontSize?: number;  // 0–5, default 1 (text-xl)
  numQuestions?: number;       // default 15
  numColumns?: number;         // default 3
  fixedColumns?: boolean;      // locks and hides the columns input
  maxColumnsByTool?: Record<string, number>; // per-sub-tool override of maxColumns (beats maxColumnsByLevel), e.g. a text-only tab on a diagram tool
  maxColumnsByLevel?: Partial<Record<DifficultyLevel, number>>; // per-level override of maxColumns (e.g. a text level on a diagram tool)
  maxColumns?: number;         // caps the column input maximum (e.g. 3 prevents 4-col)
  hideFontControls?: boolean;  // hides the text size up/down chevrons (e.g. diagram-only tools)
  /** With `hideFontControls` on, still show the chevrons on a Worksheet whose questions are plain text —
   *  they are hidden only while a question in the sheet sets `_fixedSizeCell: true` (a diagram/grid cell
   *  drawn at a fixed size). For tools whose whiteboard is diagram-first but whose worksheet can be text. */
  worksheetFontControls?: boolean;
  collapseWorkingByDefault?: boolean; // whiteboard opens with the working/visualiser panel collapsed (still re-openable)
  /** Worked Example Step-by-Step layout. "stacked" (default, the cascade) builds a
   *  growing vertical list — earlier steps stay visible (dimmed) as you press
   *  through, cascading down the page. "single" replaces the card each press,
   *  with a dot-strip to jump between steps; opt a tool into it via this flag. */
  workedExampleLayout?: "single" | "stacked";
  /** Splits the sub-tool tab buttons across multiple rows instead of one —
   *  e.g. [3, 2] for a 5-sub-tool tool. Each number is how many buttons that
   *  row holds, in order; omit for the default single row (unaffected). */
  toolTabRows?: number[];
  /** Worked Example mode: skip the separate green answer box after the last
   *  working step. Only opt a tool in once its last working step already
   *  states the exact final answer in every case (verify with a stress test
   *  across every sub-tool/level — a mismatched last step would otherwise go
   *  unnoticed with no box left to catch it). Passed straight through as
   *  WorkedExampleSteps' own `hideAnswerStep` prop; defaults to false so
   *  every tool that hasn't been audited is unaffected. */
  hideAnswerStep?: boolean;
}

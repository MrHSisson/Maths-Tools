// The Printables library: every ready-made sheet in one list, for the Printables page (/printables).
//
// A sheet that belongs to one tool is also offered in that tool's burger menu (`<ToolShell printables={…} />`); a sheet that belongs
// to no tool lives only here, so there is always a place to put one. To add a sheet: write it as a function in `printables.ts`
// that returns a `Printable`, then add one line below with the group it belongs in and a plain sentence on what it is for.

import {
  numberLineSheet, numberLineStripsSheet, whiteboardNumberLineSheet, placeValueSheet, binarySheet, ratioTableSheet, gridSheet,
  hundredSquareSheet, trigGraphSheet, type Printable,
} from "./printables";

export const PRINTABLE_GROUPS = ["Number lines", "Tables", "Grids and graphs"] as const;
type PrintableGroup = (typeof PRINTABLE_GROUPS)[number];

interface LibrarySheet {
  id: string;
  group: PrintableGroup;
  /** What a teacher would call it. */
  title: string;
  /** One plain sentence: what it is for and how it is used. */
  about: string;
  /** How many A4 pages it prints (shown on the card). */
  pages: number;
  /** The tools that also offer it in their menu; empty for a sheet that belongs to no tool. */
  alsoIn: string[];
  /** Built when the page loads. */
  sheet: () => Printable;
}

const pagesOf = (p: Printable) => Math.max(1, Math.ceil((p.cells?.length ?? p.columns * p.rows) / (p.columns * p.rows)));

const ENTRIES: Omit<LibrarySheet, "pages">[] = [
  { id: "number-line-strips", group: "Number lines", title: "Cut-out number lines, −10 to 10",
    about: "Four sideways strips (one landscape page) for pupils to cut out and keep in their books, with room above to draw jumps. 12 mm to a unit, so a pencil or ruler can measure a jump.", alsoIn: [], sheet: numberLineStripsSheet },
  { id: "number-line-whiteboard", group: "Number lines", title: "Whiteboard number line, −15 to 15",
    about: "A big line for the board: four strips on two landscape pages. Cut along the dashed lines, join left to right with tape and stick it up with magnets.", alsoIn: [], sheet: whiteboardNumberLineSheet },
  { id: "number-lines-blank", group: "Number lines", title: "Blank number lines, −10 to 10",
    about: "Ten long lines to a page with every mark numbered and room above for jumps.", alsoIn: ["Integers +/−"], sheet: numberLineSheet },
  { id: "place-value", group: "Tables", title: "Place value tables",
    about: "Hundreds to thousandths with the decimal point, three empty rows to a table.", alsoIn: ["Decimals +/−", "Powers of 10", "Ordering Numbers"], sheet: placeValueSheet },
  { id: "binary", group: "Tables", title: "Binary place value tables",
    about: "128 down to 1 with three empty rows to a table.", alsoIn: ["Binary Arithmetic", "Number Bases"], sheet: binarySheet },
  { id: "ratio-table", group: "Tables", title: "Ratio tables",
    about: "Two columns with empty headings and a box for each scale factor.", alsoIn: ["Ratio Manipulation", "Speed, Distance & Time"], sheet: ratioTableSheet },
  { id: "grid-100", group: "Grids and graphs", title: "1 to 100 grids",
    about: "Two grids to a page: one to sieve, one to keep.", alsoIn: [], sheet: hundredSquareSheet },
  { id: "coordinate-grids", group: "Grids and graphs", title: "Coordinate grids, −10 to 10",
    about: "Six grids to a page with both axes numbered every 2.", alsoIn: ["Equations of Lines", "Simultaneous: Substitution"], sheet: gridSheet },
  { id: "trig-graphs", group: "Grids and graphs", title: "Blank sin, cos and tan graphs",
    about: "Three graphs, −π to 3π across and −2 to 2 up, to draw on once the class has built the curves.", alsoIn: ["Unit Circle"], sheet: trigGraphSheet },
];

export const PRINTABLE_LIBRARY: LibrarySheet[] = ENTRIES.map(e => ({ ...e, pages: pagesOf(e.sheet()) }));

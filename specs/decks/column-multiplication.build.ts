// Build script for "Column multiplication" (lesson 2 of the multiplication sequence; plan: specs/decks/column-multiplication.md).
//   npm run deck -- looks specs/decks/column-multiplication.build.ts      the look card (the repo is untouched)
//   npm run deck -- build specs/decks/column-multiplication.build.ts --replace
// No new slide piece: a column sum is a set of single-digit text elements on a place-value grid (see `column` below), so every digit
// sits exactly in its column and each can arrive on its own click. No grid method and no starter in this lesson (Harry, 2026-12-08).
import { Q, S, assertCentred, assertFreshNumbers, makeSlide, textEl, titleEls } from "/src/decks/builder";
import type { CuratedQuestion, Slide } from "/src/decks/types";

const ID = "column-multiplication";
const P = "cm";
const T = ID;
const t = textEl;
const BLUE = "#1d4ed8", PURPLE = "#7c3aed";
const B = (x: string) => `\\textcolor{${BLUE}}{${x}}`, V = (x: string) => `\\textcolor{${PURPLE}}{${x}}`;

// ---------- the maths: every answer is computed, then asserted against the plan ----------
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
/** 214 -> [200, 10, 4]: the place-value parts, biggest first, zeros left out. */
const parts = (n: number) => String(n).split("").map((d, i, a) => Number(d) * 10 ** (a.length - 1 - i)).filter((x) => x > 0);

must(64 * 7 === 448 && 60 * 7 + 4 * 7 === 448 && 420 + 28 === 448, "64 x 7");
must(4 * 7 === 28 && 60 * 7 === 420 && 28 + 420 === 448, "64 x 7 pieces");
must(26 * 34 === 884 && 20 * 30 + 20 * 4 + 6 * 30 + 6 * 4 === 884 && 6 * 4 + 20 * 4 === 26 * 4 && 6 * 30 + 20 * 30 === 26 * 30 && 104 + 780 === 884, "26 x 34 pieces and collapse");
must(26 * 4 === 104 && 26 * 30 === 780 && 26 * 3 === 78 && 3 * 6 === 18 && 18 + 0 === 18 && 3 * 2 + 1 === 7, "26 x 34 compact lines");

// ---------- the questions ----------
/** Column working for a × b (a on top, b below): one line for a single digit, a line per part of b otherwise, then the lines added. */
function columnWorking(a: number, b: number): { lines: string[]; answer: number } {
  const ps = parts(b).reverse();   // units part first, as the column is worked
  const answer = a * b;
  must(ps.reduce((s, p) => s + a * p, 0) === answer, `${a} x ${b}`);
  if (ps.length === 1) return { answer, lines: [`Set out $${a}$ over $\\times ${b}$ and work from the ones.`, `$${a} \\times ${b} = ${answer}$`] };
  const lines = ps.map((p, i) => i === 0 ? `Line 1: $${a} \\times ${p} = ${a * p}$` : `Line ${i + 1}: $${a} \\times ${p} = ${a * p}$ (the ${"0".repeat(String(p).length - 1)} holds the place)`);
  return { answer, lines: [...lines, `Add the lines: $${ps.map((p) => a * p).join(" + ")} = ${answer}$`] };
}
const rationale = "Set the sum out in columns: multiply by each digit from the ones, put a 0 in the ones column for the tens, carry, then add the lines.";
function wbQ(id: string, a: number, b: number): CuratedQuestion {
  const w = columnWorking(a, b);
  const lines = [`Use the column method to work out $${a} \\times ${b}$.`];
  assertCentred(lines, `column ${a} x ${b}`);
  return { ...Q.open(id, T, "level1", lines[0], `$${w.answer}$`, w.lines), title: `Column $${a} \\times ${b}$`, question: lines, rationale };
}
function bookQ(id: string, a: number, b: number): CuratedQuestion {
  const w = columnWorking(a, b);
  return { ...Q.open(id, T, "level1", `$${a} \\times ${b}$`, `$${w.answer}$`, w.lines), title: `$${a} \\times ${b}$`, question: [`$${a} \\times ${b}$`], rationale };
}
const whiteboards = [wbQ(`${P}-w1`, 47, 6), wbQ(`${P}-w2`, 365, 8), wbQ(`${P}-w3`, 41, 62), wbQ(`${P}-w4`, 52, 46)];
must(whiteboards.map((q) => q.answer[0]).join() === "$282$,$2920$,$2542$,$2392$", "whiteboard answers");
const book = [bookQ(`${P}-b1`, 83, 6), bookQ(`${P}-b2`, 275, 4), bookQ(`${P}-b3`, 68, 15), bookQ(`${P}-b4`, 74, 38), bookQ(`${P}-b5`, 96, 57), bookQ(`${P}-b6`, 436, 29)];
must(book.map((q) => q.answer[0]).join() === "$498$,$1100$,$1020$,$2812$,$5472$,$12644$", "book answers");
assertFreshNumbers({ worked: [64, 7, 26, 34], sections: { whiteboards, "book work": book } });

// ---------- the column sum: digits on a place-value grid ----------
type Item = { r: number; col: number; s: string; step?: number; colour?: string; small?: boolean };
interface Opts { rh?: number; size?: number; y0?: number; cw?: number }
/** A column sum drawn as single digits on a grid, so each digit lands exactly in its column and can arrive on its own click.
 *  `cols` are the place-value names, left to right; `x` is the centre of the last (ones) column; `col` -1 is the sign column. `tone` fades the headings (1 full, 0 none). */
function column(cols: string[], x: number, tone: number, items: Item[], rules: { r: number; step?: number }[], o: Opts = {}): Slide["elements"] {
  const cw = o.cw ?? 120, rh = o.rh ?? 96, y0 = o.y0 ?? 170, size = o.size ?? 76, n = cols.length;
  const colX = (i: number) => x - (n - 1 - i) * cw, y = (r: number) => y0 + r * rh;
  const shade = tone >= 1 ? "#475569" : tone >= 0.6 ? "#94a3b8" : "#cbd5e1";
  const els: Slide["elements"] = [];
  if (tone > 0) cols.forEach((c, i) => els.push(t(colX(i) - cw / 2, y(0), cw, rh, c, 48, { align: "center", middle: true, colour: shade, bold: true })));
  for (const it of items) els.push(t((it.col < 0 ? colX(0) - cw : colX(it.col)) - cw / 2, y(it.r) + (it.small ? 8 : 0), cw, rh, `$${it.s}$`, it.small ? Math.round(size * 0.63) : size, { align: "center", middle: true, ...(it.colour ? { colour: it.colour } : {}), ...(it.step ? { step: it.step } : {}) }));
  for (const ru of rules) els.push({ kind: "line", x: colX(0) - cw * 1.5, y: y(ru.r) + 2, w: (n + 1) * cw, h: 0, colour: "#0f172a", width: 5, ...(ru.step ? { step: ru.step } : {}) } as never);
  return els;
}
/** Digits of `s`, right-aligned so the last sits in column `end` (default the ones column). */
const digits = (r: number, s: string, nCols: number, o: { end?: number; step?: number; colour?: string } = {}): Item[] =>
  s.split("").map((ch, i, a) => ({ r, col: (o.end ?? nCols - 1) - (a.length - 1 - i), s: ch, ...(o.step ? { step: o.step } : {}), ...(o.colour ? { colour: o.colour } : {}) }));
const sign = (r: number): Item => ({ r, col: -1, s: "\\times" });

/** A line of working at the left, level with a row of the column (`r`), on the same click. */
const side = (text: string, r: number, o: { step?: number; colour?: string; y0?: number; rh?: number; size?: number } = {}) =>
  t(40, (o.y0 ?? 170) + r * (o.rh ?? 96), 840, o.rh ?? 96, text, o.size ?? 50, { align: "left", middle: true, fixed: true, ...(o.colour ? { colour: o.colour } : {}), ...(o.step ? { step: o.step } : {}) });
/** A small caption under a column, one per click (`i` places it). */
const note = (text: string, step: number, colour: string, x: number, y: number, w = 700) => t(x, y, w, 70, text, 36, { align: "center", middle: true, colour, step, fixed: true });

/** A worked chain of maths lines (as in lesson 1): each row is one click, the first is there when the slide opens. */
const chain = (id: string, title: string, rows: string[], brief: string, ys: number[]): Slide =>
  makeSlide(id, "teach", title, [
    ...titleEls(title),
    ...rows.flatMap((row, i) => row.split("\n").map((r, j) => t(100, ys[i] + j * 105, 1400, 110, r, 64, { align: "center", middle: true, ...(i > 0 ? { step: i } : {}) }))),
  ], brief);

// ---------- the slides ----------
const part64 = chain(`${P}-partition-64x7`, "Partitioning: 64 × 7", [
  `$64 \\times 7 = ${B("(60 \\times 7)")} + ${V("(4 \\times 7)")}$`,
  `$= ${B("420")} + ${V("28")}$`,
  "$= 448$",
], "Lesson 1's partitioning: split the 64 by place value, multiply each part by 7, add. Maths only; talk through each step.", [260, 410, 560]);

/** 64 × 7, every step: the two pieces as rows of a column, level with the same pieces written at the left. */
const every64 = (() => {
  const n = 3;
  return makeSlide(`${P}-every-64x7`, "teach", "Column method, every step: 64 × 7", [
    ...titleEls("Column method, every step: 64 × 7"),
    side(`$${V("4 \\times 7 = 28")}$`, 3, { step: 1 }), side(`$${B("60 \\times 7 = 420")}$`, 4, { step: 2 }), side("$28 + 420 = 448$", 5, { step: 3 }),
    ...column(["H", "T", "O"], 1420, 1, [
      ...digits(1, "64", n), sign(2), ...digits(2, "7", n),
      ...digits(3, "28", n, { step: 1, colour: PURPLE }), ...digits(4, "420", n, { step: 2, colour: BLUE }), ...digits(5, "448", n, { step: 3 }),
    ], [{ r: 3 }, { r: 5, step: 3 }]),
  ], "The partition written as a sum: each piece of the partition is one row of the column. 4 × 7 = 28 (purple), 60 × 7 = 420 (blue, ends in 0 because it is tens times ones), then the rows are added.");
})();

/** 64 × 7, collapsed: the two rows folded into one line with a carry. */
const collapse64 = (() => {
  const n = 3;
  return makeSlide(`${P}-collapse-64x7`, "teach", "Column method, collapsed: 64 × 7", [
    ...titleEls("Column method, collapsed: 64 × 7"),
    ...column(["H", "T", "O"], 640, 0.6, [
      ...digits(2, "64", n), sign(3), ...digits(3, "7", n),
      ...digits(4, "28", n, { colour: PURPLE }), ...digits(5, "420", n, { colour: BLUE }), ...digits(6, "448", n),
    ], [{ r: 4 }, { r: 6 }]),
    ...column(["H", "T", "O"], 1420, 0.6, [
      { r: 1, col: 1, s: "2", small: true, colour: PURPLE, step: 1 },
      ...digits(2, "64", n), sign(3), ...digits(3, "7", n),
      ...digits(4, "8", n, { step: 1 }), ...digits(4, "44", n, { end: 1, step: 2 }),
    ], [{ r: 4 }]),
    note("$28$: write the $8$, carry the $2$ tens", 1, PURPLE, 860, 720, 640),
    note("$420 + 20 = 440$, so $44$ tens", 2, BLUE, 860, 790, 640),
  ], "The two rows folded into one. The 8 stays in the ones; the 20 from the 28 is carried and joins the 420 (440 is 44 tens). Nothing new is being done: the carry is the 28 and the 420 being added.");
})();

const placeValue = makeSlide(`${P}-place-value`, "teach", "Place value of a product", [
  ...titleEls("Place value of a product"),
  ...[
    ["digit × ones", "$2 \\times 5 = 10 \\qquad 7 \\times 4 = 28$", "ones or more", 190],
    ["digit × tens", "$2 \\times 40 = 80 \\qquad 3 \\times 40 = 120$", "tens or more: the ones digit is always $0$", 390],
    ["digit × hundreds", "$2 \\times 300 = 600 \\qquad 4 \\times 300 = 1200$", "hundreds or more: the tens and ones digits are always $0$", 590],
  ].flatMap(([label, calc, rule, y], i) => [
    t(40, y as number, 330, 130, label as string, 40, { colour: "#64748b", bold: true, middle: true, fixed: true, ...(i ? { step: i } : {}) }),
    t(380, y as number, 760, 130, calc as string, 46, { middle: true, fixed: true, ...(i ? { step: i } : {}) }),
    t(1150, y as number, 430, 130, rule as string, 34, { bold: true, middle: true, colour: BLUE, fixed: true, ...(i ? { step: i } : {}) }),
  ]),
], "The rule the next slides rest on: a digit times a tens number is always a tens number or more, and a digit times a hundreds number is always hundreds or more. Say it aloud for each row and ask for a few more examples.");

const part26 = chain(`${P}-partition-26x34`, "Partitioning: 26 × 34", [
  `$26 \\times 34 = (20 + 6) \\times (30 + 4)$`,
  `$= ${B("(20 \\times 30)")} + ${V("(20 \\times 4)")}$\n$\\quad + ${B("(6 \\times 30)")} + ${V("(6 \\times 4)")}$`,
  `$= ${B("600")} + ${V("80")} + ${B("180")} + ${V("24")}$`,
  "$= 884$",
], "Partition both numbers by place value: every part of the 26 meets every part of the 34, four multiplications. Blue is the 30 part of the 34, purple the 4 part. Maths only; talk through each step.", [210, 340, 580, 720]);

/** 26 × 34, every step: the four pieces as four rows of a column (smaller rows so all fit), level with the same pieces at the left. */
const every26 = (() => {
  const n = 4, o = { rh: 80, size: 64, y0: 165 };
  const pieces: [string, string, string][] = [["6 \\times 4 = 24", "24", PURPLE], ["20 \\times 4 = 80", "80", PURPLE], ["6 \\times 30 = 180", "180", BLUE], ["20 \\times 30 = 600", "600", BLUE]];
  return makeSlide(`${P}-every-26x34`, "teach", "Column method, every step: 26 × 34", [
    ...titleEls("Column method, every step: 26 × 34"),
    ...pieces.map(([text, , c], i) => side(`$${c === PURPLE ? V(text) : B(text)}$`, 3 + i, { step: i + 1, ...o, size: 46 })),
    side("$24 + 80 + 180 + 600 = 884$", 7, { step: 5, ...o, size: 46 }),
    ...column(["Th", "H", "T", "O"], 1420, 1, [
      ...digits(1, "26", n), sign(2), ...digits(2, "34", n),
      ...pieces.flatMap(([, d, c], i) => digits(3 + i, d, n, { step: i + 1, colour: c })),
      ...digits(7, "884", n, { step: 5 }),
    ], [{ r: 3 }, { r: 7, step: 5 }], o),
  ], "Every piece of the partition is one row of the column, in the same colours: the two purple rows come from the 4, the two blue rows from the 30. Look at where each lands: 20 × 4 = 80 and 6 × 30 = 180 are tens or more, so their ones digit is 0.");
})();

/** 26 × 34, collapsed: the two purple rows add to one line (26 × 4), the two blue rows to another (26 × 30). */
const collapse26 = (() => {
  const n = 4, o = { rh: 80, size: 64, y0: 165 };
  return makeSlide(`${P}-collapse-26x34`, "teach", "Column method, collapsed: 26 × 34", [
    ...titleEls("Column method, collapsed: 26 × 34"),
    ...column(["Th", "H", "T", "O"], 640, 0.6, [
      ...digits(1, "26", n), sign(2), ...digits(2, "34", n),
      ...digits(3, "24", n, { colour: PURPLE }), ...digits(4, "80", n, { colour: PURPLE }), ...digits(5, "180", n, { colour: BLUE }), ...digits(6, "600", n, { colour: BLUE }), ...digits(7, "884", n),
    ], [{ r: 3 }, { r: 7 }], o),
    ...column(["Th", "H", "T", "O"], 1480, 0.6, [
      ...digits(1, "26", n), sign(2), ...digits(2, "34", n),
      ...digits(3, "104", n, { step: 1, colour: PURPLE }), ...digits(4, "780", n, { step: 2, colour: BLUE }), ...digits(5, "884", n, { step: 3 }),
    ], [{ r: 3 }, { r: 5, step: 3 }], o),
    note("$24 + 80 = 104 = 26 \\times 4$", 1, PURPLE, 900, 660, 640),
    note("$180 + 600 = 780 = 26 \\times 30$", 2, BLUE, 900, 730, 640),
  ], "The four rows fold into two. 24 + 80 is every piece that came from the 4, which is just 26 × 4 = 104. 180 + 600 is every piece from the 30, which is 26 × 30 = 780. Then 104 + 780 = 884, the same total.");
})();

/** 26 × 34, the compact column: carries and the place-holder 0, one step per click. */
const compact26 = (() => {
  const n = 4;
  const steps = [
    ["$4 \\times 6 = 24$: write $4$, carry $2$ tens", PURPLE], ["$4 \\times 20 = 80$, plus $20$ is $100$", PURPLE],
    ["$\\times 30$ is $\\times 3$ then $\\times 10$: the $0$ holds the ones", BLUE], ["$30 \\times 6 = 180$: write $8$ tens, carry $1$ hundred", BLUE],
    ["$30 \\times 20 = 600$, plus $100$ is $700$", BLUE], ["$104 + 780 = 884$", "#0f172a"],
  ] as const;
  return makeSlide(`${P}-compact-26x34`, "teach", "Column method: 26 × 34", [
    ...titleEls("Column method: 26 × 34"),
    ...steps.map(([text, colour], i) => t(40, 230 + i * 100, 840, 90, text, 40, { align: "left", middle: true, fixed: true, colour, step: i + 1 })),
    ...column(["Th", "H", "T", "O"], 1420, 0.3, [
      { r: 1, col: 2, s: "2", small: true, colour: PURPLE, step: 1 }, { r: 1, col: 1, s: "1", small: true, colour: BLUE, step: 4 },
      ...digits(2, "26", n), sign(3), ...digits(3, "34", n),
      ...digits(4, "4", n, { step: 1, colour: PURPLE }), ...digits(4, "10", n, { end: 2, step: 2, colour: PURPLE }),
      ...digits(5, "0", n, { step: 3, colour: BLUE }), ...digits(5, "8", n, { end: 2, step: 4, colour: BLUE }), ...digits(5, "7", n, { end: 1, step: 5, colour: BLUE }),
      ...digits(6, "884", n, { step: 6 }),
    ], [{ r: 4 }, { r: 6, step: 6 }]),
  ], "The two collapsed lines, written the quick way. The first line is 26 × 4: write the 4, carry the 2 tens. The second is 26 × 30: the 0 holds the ones column, then 26 × 3 = 78 shifted one place. The carries sit in the column where they are added.");
})();

const slides: Slide[] = [
  S.title(`${P}-title`, "Multiplication", "Column method"),
  S.objective(`${P}-objective`, "Set out a multiplication in columns, as the same partitioning written compactly.", [
    "Partition a multiplication, then lay every piece out in a column",
    "Collapse the column, adding the pieces that share a digit",
    "Explain the place-holder $0$ and carrying",
  ]),
  part64, every64, collapse64,
  placeValue,
  part26, every26, collapse26, compact26,
  S.whiteboard(`${P}-whiteboards`, "Column method", whiteboards, "Whiteboards before the book work: set each out in columns. No scaffolding. 365 × 8 has two carries; 41 × 62 and 52 × 46 need the place-holder 0.", {}),
  S.plainBook(`${P}-book`, book, 3, "Use the column method to work out each one.", "Column method"),
  S.summary(`${P}-summary`, "Summary", [
    "Partition, then write every piece as a row of the column.",
    "Rows that come from the same digit add together: that is the collapsed column.",
    "A digit times tens is tens or more; a digit times hundreds is hundreds or more.",
    "Multiplying by tens: the place-holder $0$ holds the ones column.",
    "Carrying is adding the pieces: $28$ is $20 + 8$, so write the $8$ and carry the $2$ tens.",
  ]),
];

export default () => ({
  id: ID, title: "Column multiplication", summary: "Every partial product written as a row of the column, then collapsed into the column method: short then long multiplication, place value, the place-holder zero and carrying. Lesson 2 for a Year 7 top set, no calculators.",
  pitch: "upper" as const, slides,
});

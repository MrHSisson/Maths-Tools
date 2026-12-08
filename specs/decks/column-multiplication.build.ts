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
must(241 * 3 === 723 && 200 * 3 + 40 * 3 + 1 * 3 === 723, "241 x 3");
must(45 * 32 === 1440 && 45 * 30 + 45 * 2 === 1440 && 40 * 30 + 5 * 30 + 40 * 2 + 5 * 2 === 1440, "45 x 32");
must(45 * 2 === 90 && 40 * 2 + 5 * 2 === 90 && 45 * 30 === 1350 && 40 * 30 + 5 * 30 === 1350 && 45 * 3 === 135, "45 x 2 and 45 x 30");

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
assertFreshNumbers({ worked: [64, 7, 241, 3, 45, 32], sections: { whiteboards, "book work": book } });

// ---------- the column sum: digits on a place-value grid ----------
/** A column sum drawn as single digits on a grid, so each digit lands exactly in its column and can arrive on its own click.
 *  `cols` are the place-value names, left to right; `x` is the centre of the last (ones) column. `tone` fades the headings (1 full, 0 none). */
function column(cols: string[], x: number, tone: number, items: { r: number; col: number; s: string; step?: number; colour?: string; small?: boolean }[], rules: { r: number; step?: number }[]): Slide["elements"] {
  const cw = 120, rh = 96, y0 = 170, n = cols.length, colX = (i: number) => x - (n - 1 - i) * cw, y = (r: number) => y0 + r * rh;
  const shade = tone >= 1 ? "#475569" : tone >= 0.6 ? "#94a3b8" : "#cbd5e1";
  const els: Slide["elements"] = [];
  if (tone > 0) cols.forEach((c, i) => els.push(t(colX(i) - cw / 2, y(0), cw, rh, c, 48, { align: "center", middle: true, colour: shade, bold: true })));
  for (const it of items) els.push(t((it.col < 0 ? colX(0) - cw : colX(it.col)) - cw / 2, y(it.r) + (it.small ? 8 : 0), cw, rh, `$${it.s}$`, it.small ? 48 : 76, { align: "center", middle: true, ...(it.colour ? { colour: it.colour } : {}), ...(it.step ? { step: it.step } : {}) }));
  for (const ru of rules) els.push({ kind: "line", x: colX(0) - cw * 1.5, y: y(ru.r) + 2, w: (n + 1) * cw, h: 0, colour: "#0f172a", width: 5, ...(ru.step ? { step: ru.step } : {}) } as never);
  return els;
}
/** Digits of `s`, right-aligned so the last sits in column `end` (default the ones column). */
const digits = (r: number, s: string, nCols: number, o: { end?: number; step?: number; colour?: string } = {}) =>
  s.split("").map((ch, i, a) => ({ r, col: (o.end ?? nCols - 1) - (a.length - 1 - i), s: ch, ...(o.step ? { step: o.step } : {}), ...(o.colour ? { colour: o.colour } : {}) }));
/** A small working line under the column, one per click. */
const note = (text: string, step: number, colour: string) => t(860, 585 + step * 70, 700, 70, text, 36, { align: "center", middle: true, colour, step, fixed: true });

/** Left side of a column slide: the partition it comes from, in the same colours. */
const partition = (lines: string[]) => lines.map((l, i) => t(40, 230 + i * 120, 840, 110, l, 44, { align: "left", middle: true, fixed: true }));

/** A worked chain of maths lines (as in lesson 1): each row is one click, the first is there when the slide opens. */
const chain = (id: string, title: string, rows: string[], brief: string, ys: number[]): Slide =>
  makeSlide(id, "teach", title, [
    ...titleEls(title),
    ...rows.flatMap((row, i) => row.split("\n").map((r, j) => t(100, ys[i] + j * 105, 1400, 110, r, 64, { align: "center", middle: true, ...(i > 0 ? { step: i } : {}) }))),
  ], brief);

// ---------- the slides ----------
const col64 = (() => {
  const n = 3, c = (i: number) => i;
  return makeSlide(`${P}-column-64x7`, "teach", "Column method: 64 × 7", [
    ...titleEls("Column method: 64 × 7"),
    ...partition([`$64 \\times 7 = ${B("(60 \\times 7)")} + ${V("(4 \\times 7)")}$`, `$= ${B("420")} + ${V("28")}$`, "$= 448$"]),
    ...column(["H", "T", "O"], 1420, 1, [
      ...digits(2, "64", n), { r: 3, col: -1, s: "\\times" }, ...digits(3, "7", n),
      { r: 1, col: c(1), s: "2", small: true, colour: PURPLE, step: 1 }, ...digits(4, "8", n, { step: 1 }),
      ...digits(4, "44", n, { end: 1, step: 2 }),
    ], [{ r: 4 }]),
    note("$4 \\times 7 = 28$: write $8$, carry $2$ tens", 1, PURPLE),
    note("$60 \\times 7 = 420$: tens or more", 2, BLUE),
  ], "The partition from the previous slide laid out in a column. Blue is the 60 part, purple the 4 part. 7 × 4 = 28: write the 8 and carry the 2 tens. 7 × 60 = 420: the ones digit is 0, so it starts in the tens column; with the carried 2 tens the tens digit is 4 and the 4 hundreds sit to its left.");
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
], "The rule the whole lesson rests on: a digit times a tens number is always a tens number or more, and a digit times a hundreds number is always hundreds or more. Say it aloud for each row and ask for a few more examples.");

const col241 = (() => {
  const n = 3;
  return makeSlide(`${P}-column-241x3`, "teach", "Column method: 241 × 3", [
    ...titleEls("Column method: 241 × 3"),
    ...partition(["$241 \\times 3$", "$= (200 \\times 3) + (40 \\times 3) + (1 \\times 3)$", "$= 600 + 120 + 3$", "$= 723$"]),
    ...column(["H", "T", "O"], 1420, 1, [
      ...digits(2, "241", n), { r: 3, col: -1, s: "\\times" }, ...digits(3, "3", n),
      ...digits(4, "3", n, { step: 1 }),
      { r: 1, col: 0, s: "1", small: true, step: 2 }, ...digits(4, "2", n, { end: 1, step: 2 }),
      ...digits(4, "7", n, { end: 0, step: 3 }),
    ], [{ r: 4 }]),
    note("$1 \\times 3 = 3$", 1, "#0f172a"),
    note("$40 \\times 3 = 120$: tens or more", 2, "#0f172a"),
    note("$200 \\times 3 = 600$: hundreds or more", 3, "#0f172a"),
  ], "A single digit multiplier with a hundreds column. Each digit times 3 lands where its place value says; the carried hundred is added to the 600.");
})();

const part45 = chain(`${P}-partition-45x32`, "Partitioning: 45 × 32", [
  `$45 \\times 32 = ${B("(45 \\times 30)")} + ${V("(45 \\times 2)")}$`,
  `$${B("45 \\times 30 = (40 \\times 30) + (5 \\times 30)")}$`,
  `$${V("45 \\times 2 = (40 \\times 2) + (5 \\times 2)")}$`,
  `$45 \\times 32 = ${B("(40 \\times 30) + (5 \\times 30)")}$\n$\\quad + ${V("(40 \\times 2) + (5 \\times 2)")}$`,
  `$= ${B("1200 + 150")} + ${V("80 + 10")} = 1440$`,
], "Partition the 32 into 30 and 2 (blue and purple), then split the 45 inside each product, then all four pieces together. Maths only; talk through each step.", [180, 290, 390, 490, 730]);

const col45x2 = (() => {
  const n = 2;
  return makeSlide(`${P}-column-45x2`, "teach", "Column method: 45 × 2", [
    ...titleEls("Column method: 45 × 2"),
    ...partition([`$45 \\times 2 = ${V("(5 \\times 2)")} + ${V("(40 \\times 2)")}$`, `$= ${V("10")} + ${V("80")}$`, `$= 90$`]),
    ...column(["T", "O"], 1420, 0.6, [
      ...digits(2, "45", n), { r: 3, col: -1, s: "\\times" }, ...digits(3, "2", n),
      { r: 1, col: 0, s: "1", small: true, colour: PURPLE, step: 1 }, ...digits(4, "0", n, { step: 1, colour: PURPLE }),
      ...digits(4, "9", n, { end: 0, step: 2, colour: PURPLE }),
    ], [{ r: 4 }]),
    note("$5 \\times 2 = 10$: write $0$, carry $1$", 1, PURPLE),
    note("$40 \\times 2 = 80$: tens or more, $8 + 1 = 9$", 2, PURPLE),
  ], "The purple part of the partition, laid out. 5 × 2 = 10 gives the 0 and a carry; 40 × 2 = 80 is tens or more, so its 8 sits in the tens column, and the carried 1 is added.");
})();

const col45x30 = (() => {
  const n = 4;
  return makeSlide(`${P}-column-45x30`, "teach", "Column method: 45 × 30", [
    ...titleEls("Column method: 45 × 30"),
    ...partition([`$45 \\times 30 = ${B("(5 \\times 30)")} + ${B("(40 \\times 30)")}$`, `$= ${B("150")} + ${B("1200")}$`, `$= 1350$`]),
    ...column(["Th", "H", "T", "O"], 1420, 0.3, [
      ...digits(2, "45", n), { r: 3, col: -2, s: "\\times" }, ...digits(3, "30", n),
      ...digits(4, "0", n, { step: 1, colour: BLUE }),
      { r: 1, col: 2, s: "1", small: true, colour: BLUE, step: 2 }, ...digits(4, "5", n, { end: 2, step: 2, colour: BLUE }),
      ...digits(4, "13", n, { end: 1, step: 3, colour: BLUE }),
    ], [{ r: 4 }]),
    note("$\\times 30$ is $\\times 3$ then $\\times 10$: $0$ holds ones", 1, BLUE),
    note("$5 \\times 30 = 150$: write $5$, carry $1$", 2, BLUE),
    note("$40 \\times 30 = 1200$, $+ 100 = 1300$", 3, BLUE),
  ], "The blue part, laid out. Multiplying by 30 is multiplying by 3 and by 10, so the place-holder 0 fills the ones column. 5 × 30 = 150 and 40 × 30 = 1200 are tens or more and hundreds or more, so the digits go where their place value says.");
})();

const col45x32 = (() => {
  const n = 4;
  return makeSlide(`${P}-column-45x32`, "teach", "Column method: 45 × 32", [
    ...titleEls("Column method: 45 × 32"),
    t(60, 230, 800, 100, `$${B("40 \\times 30 = 1200")}$`, 52, { align: "left", middle: true, fixed: true }),
    t(60, 340, 800, 100, `$${B("5 \\times 30 = 150")}$`, 52, { align: "left", middle: true, fixed: true }),
    t(60, 450, 800, 100, `$${V("40 \\times 2 = 80")}$`, 52, { align: "left", middle: true, fixed: true }),
    t(60, 560, 800, 100, `$${V("5 \\times 2 = 10")}$`, 52, { align: "left", middle: true, fixed: true }),
    ...column(["Th", "H", "T", "O"], 1420, 0, [
      ...digits(2, "45", n), { r: 3, col: -2, s: "\\times" }, ...digits(3, "32", n),
      ...digits(4, "90", n, { colour: PURPLE }),
      ...digits(5, "1350", n, { step: 1, colour: BLUE }),
      ...digits(6, "1440", n, { step: 2 }),
    ], [{ r: 4 }, { r: 6, step: 2 }]),
  ], "The finished column sum with no headings. The purple line is 45 × 2, the blue line is 45 × 30 (with its place-holder 0); every number in the column is one of the four pieces on the left, or two of them added.");
})();

const slides: Slide[] = [
  S.title(`${P}-title`, "Multiplication", "Column method"),
  S.objective(`${P}-objective`, "Set out a multiplication in columns, as the same partitioning written compactly.", [
    "Partition a multiplication, then lay it out in columns",
    "Say where each digit of a product goes",
    "Explain the place-holder $0$ and carrying",
  ]),
  chain(`${P}-partition-64x7`, "Partitioning: 64 × 7", [
    `$64 \\times 7 = ${B("(60 \\times 7)")} + ${V("(4 \\times 7)")}$`,
    `$= ${B("420")} + ${V("28")}$`,
    "$= 448$",
  ], "Lesson 1's partitioning: split the 64 by place value, multiply each part by 7, add. Maths only; talk through each step.", [260, 410, 560]),
  col64,
  placeValue,
  col241,
  part45,
  col45x2,
  col45x30,
  col45x32,
  S.whiteboard(`${P}-whiteboards`, "Column method", whiteboards, "Whiteboards before the book work: set each out in columns. No scaffolding. 365 × 8 has two carries; 41 × 62 and 52 × 46 need the place-holder 0.", {}),
  S.plainBook(`${P}-book`, book, 3, "Use the column method to work out each one.", "Column method"),
  S.summary(`${P}-summary`, "Summary", [
    "Column multiplication is partitioning, written in columns.",
    "A digit times tens is tens or more; a digit times hundreds is hundreds or more.",
    "Multiplying by tens: the place-holder $0$ holds the ones column.",
    "Carrying is partitioning: $28$ is $20 + 8$, so write the $8$ and carry the $2$ tens.",
    "Add the lines for the answer.",
  ]),
];

export default () => ({
  id: ID, title: "Column multiplication", summary: "The same partitioning laid out in columns: short then long multiplication, place value, the place-holder zero and carrying. Lesson 2 for a Year 7 top set, no calculators.",
  pitch: "upper" as const, slides,
});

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
must(4 * 7 === 28 && 60 * 7 === 420 && 28 + 420 === 448 && 420 + 20 === 440 && 440 + 8 === 448, "64 x 7 pieces and carry");
must(23 * 34 === 782 && 20 * 34 + 3 * 34 === 782 && 20 * 30 + 20 * 4 + 3 * 30 + 3 * 4 === 782, "23 x 34 partition");
must(3 * 4 === 12 && 20 * 4 === 80 && 3 * 30 === 90 && 20 * 30 === 600 && 2 * 4 === 8 && 3 * 3 === 9 && 2 * 3 === 6, "23 x 34 pieces");
must(12 + 80 === 23 * 4 && 90 + 600 === 23 * 30 && 92 + 690 === 782 && 23 * 3 === 69, "23 x 34 collapse");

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
assertFreshNumbers({ worked: [64, 7, 23, 34], sections: { whiteboards, "book work": book } });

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


/** Translucent circles over the digits being worked on: one round circle per cell. `cells` are `[row, column]` (a third `true` for a small carry digit) in the column grid (`n` columns,
 *  ones column centred on `x`, same options as `column`). It shows on click `step` and goes on click `hideAt` (default the next click; 0 keeps it). */
const bub = (n: number, x: number, o: Opts, cells: [number, number, boolean?][], hex: string, step: number, hideAt = step + 1) =>
  cells.map(([r, c, small]) => {
    const cw = o.cw ?? 120, rh = o.rh ?? 96, y0 = o.y0 ?? 170, d = (small ? 0.58 : 0.86) * Math.min(cw, rh);
    return { kind: "shape", shape: "ellipse", x: x - (n - 1 - c) * cw - d / 2, y: y0 + r * rh + rh / 2 + (small ? 8 : 0) - d / 2, w: d, h: d, fill: `${hex}33`, stroke: `${hex}99`, strokeWidth: 3, step, ...(hideAt ? { hideAt } : {}) } as never;
  });
/** Lines of working in one place on the slide: each takes over from the one before (the last stays). The first appears on click `from` (0: with the slide). */
const slot = (x: number, y: number, w: number, h: number, size: number, items: { text: string; colour?: string }[], from = 0) =>
  items.map((it, i) => t(x, y, w, h, it.text, size, { align: "left", middle: true, fixed: true, ...(it.colour ? { colour: it.colour } : {}), ...(from + i > 0 ? { step: from + i } : {}), ...(i < items.length - 1 ? { hideAt: from + i + 1 } : {}) }));

/** A line of working at the left, level with a row of the column (`r`), on the same click. */
const side = (text: string, r: number, o: { step?: number; colour?: string; y0?: number; rh?: number; size?: number } = {}) =>
  t(40, (o.y0 ?? 170) + r * (o.rh ?? 96), 840, o.rh ?? 96, text, o.size ?? 50, { align: "left", middle: true, fixed: true, ...(o.colour ? { colour: o.colour } : {}), ...(o.step ? { step: o.step } : {}) });
/** A small caption under a column, one per click (`i` places it). */
const note = (text: string, step: number, colour: string, x: number, y: number, w = 700, hideAt?: number) => t(x, y, w, 56, text, 36, { align: "center", middle: true, colour, step, fixed: true, ...(hideAt ? { hideAt } : {}) });

/** A worked chain of maths lines (as in lesson 1): each row is one click, the first is there when the slide opens. */
const chain = (id: string, title: string, rows: string[], brief: string, ys: number[]): Slide =>
  makeSlide(id, "teach", title, [
    ...titleEls(title),
    ...rows.flatMap((row, i) => row.split("\n").map((r, j) => t(100, ys[i] + j * 105, 1400, 110, r, 64, { align: "center", middle: true, ...(i > 0 ? { step: i } : {}) }))),
  ], brief);

// ---------- the slides ----------
/** Left-aligned lines of working, one per click (the first is there when the slide opens), level with `y0 + i * pitch`. */
const lines = (rows: string[], o: { y0?: number; pitch?: number; size?: number; w?: number; colours?: (string | undefined)[] } = {}) =>
  rows.map((r, i) => t(40, (o.y0 ?? 230) + i * (o.pitch ?? 110), o.w ?? 840, o.pitch ?? 110, r, o.size ?? 56, { align: "left", middle: true, fixed: true, ...(o.colours?.[i] ? { colour: o.colours[i] } : {}), ...(i > 0 ? { step: i } : {}) }));
const part23 = chain(`${P}-partition-23x34`, "Partitioning: 23 × 34", [
  `$23 \\times 34 = (20 \\times 34) + (3 \\times 34)$`,
  `$20 \\times 34 = ${B("(20 \\times 30)")} + ${V("(20 \\times 4)")}$`,
  `$3 \\times 34 = ${B("(3 \\times 30)")} + ${V("(3 \\times 4)")}$`,
  `$23 \\times 34 = ${B("(20 \\times 30)")} + ${V("(20 \\times 4)")}$\n$\\quad + ${B("(3 \\times 30)")} + ${V("(3 \\times 4)")}$`,
  `$= ${B("600")} + ${V("80")} + ${B("90")} + ${V("12")} = 782$`,
], "Lesson 1's partitioning: split the 23 (20 and 3), multiply each part by the whole 34, then split the 34 inside each product. Four pieces. Blue pieces come from the 30, purple pieces from the 4. Maths only; talk through each step.", [190, 300, 400, 500, 730]);

/** Why 2 × 3 will do: a product of two tens-numbers is a product of two digits, then the zeros. A strip of place-value columns shows where the digit product lands. */
function zerosSlide(id: string, title: string, a: number, b: number, rowsText: string[], digitsProduct: string, result: string, brief: string): Slide {
  const n = 3, o = { cw: 130, rh: 110, size: 84, y0: 250 };
  const colX = (i: number) => 1420 - (n - 1 - i) * 130;
  const landing = result.length - 1;   // the result's first digit sits this many columns left of the ones
  return makeSlide(id, "teach", title, [
    ...titleEls(title),
    ...lines(rowsText, { y0: 220, pitch: 120, size: 50 }),
    ...bub(n, 1420, o, [[1, 2]], BLUE, 4), ...bub(n, 1420, o, result.split("").map((_, i) => [2, n - result.length + i] as [number, number]), BLUE, 5, 0),
    ...column(["H", "T", "O"], 1420, 1, [
      ...digits(1, digitsProduct, n, { step: 4, colour: "#64748b" }),
      ...digits(2, result, n, { step: 5, colour: BLUE }),
    ], [], o),
    { kind: "line", x: colX(2) - 15, y: 250 + 1.9 * 110, w: -130 * landing + 40, h: 0.15 * 110 + 20, colour: BLUE, width: 6, arrow: true, step: 5 } as never,
  ], brief);
}
const zeros20x4 = zerosSlide(`${P}-zeros-20x4`, "Digits first: 20 × 4", 20, 4, [
  "$20 \\times 4$", `$= 2 \\times ${B("10")} \\times 4$`, `$= 2 \\times 4 \\times ${B("10")}$`, `$= 8 \\times ${B("10")}$`, "$= 80$",
], "8", "80", "Why 2 × 4 will do: 20 is 2 × 10, so 20 × 4 is 2 × 4 then × 10. The 8 is worked out as an ordinary digit product, and the × 10 moves it one column to the left, leaving a 0 in the ones.");
const zeros20x30 = zerosSlide(`${P}-zeros-20x30`, "Digits first: 20 × 30", 20, 30, [
  "$20 \\times 30$", `$= 2 \\times ${B("10")} \\times 3 \\times ${V("10")}$`, `$= 2 \\times 3 \\times ${B("10")} \\times ${V("10")}$`, `$= 6 \\times 100$`, "$= 600$",
], "6", "600", "Why 2 × 3 will do: both numbers have a ten in them, so there are two tens to multiply in: 10 × 10 = 100. The 6 is a digit product, and × 100 moves it two columns to the left, leaving 0 in the tens and ones.");

const rule = makeSlide(`${P}-digits-zeros`, "teach", "Digits first, zeros second", [
  ...titleEls("Digits first, zeros second"),
  ...["piece", "multiply the digits", "zeros", "answer lands in"].map((h, i) => t([40, 360, 900, 1170][i], 190, [320, 520, 260, 400][i], 70, h, 34, { colour: "#64748b", bold: true, middle: true, fixed: true })),
  ...([
    ["$3 \\times 4$", "$3 \\times 4 = 12$", "none", "the ones (the 1 spills into the tens)", PURPLE],
    ["$20 \\times 4$", "$2 \\times 4 = 8$", "one", "the tens: $80$", PURPLE],
    ["$3 \\times 30$", "$3 \\times 3 = 9$", "one", "the tens: $90$", BLUE],
    ["$20 \\times 30$", "$2 \\times 3 = 6$", "two", "the hundreds: $600$", BLUE],
  ] as const).flatMap(([piece, dg, zs, lands, colour], i) => [piece, dg, zs, lands].map((txt, c) =>
    t([40, 360, 900, 1170][c], 280 + i * 120, [320, 520, 260, 400][c], 110, txt, [48, 48, 40, 38][c], { middle: true, fixed: true, ...(c === 0 ? { colour } : {}), step: i + 1 }))),
  t(40, 770, 1520, 120, "Multiply the digits. Each zero moves the answer one column to the left.", 40, { bold: true, colour: BLUE, middle: true, align: "center", fixed: true, step: 5 }),
], "The four pieces of 23 × 34. Each is two digits multiplied, then the zeros of the two numbers decide the column: this is why the column method can multiply the digits and write the answer in the right column.");

/** 23 × 34, every step: each piece arrives in two clicks, the digit product in its column, then its zeros. */
const every23 = (() => {
  const n = 4, o = { rh: 80, size: 64, y0: 165 };
  const pieces: { dg: string; full: string; ans: string; c: string; d: string }[] = [
    { dg: "3 \\times 4 = 12", full: "", ans: "12", c: PURPLE, d: "12" },
    { dg: "2 \\times 4 = 8", full: "20 \\times 4 = 80", ans: "80", c: PURPLE, d: "8" },
    { dg: "3 \\times 3 = 9", full: "3 \\times 30 = 90", ans: "90", c: BLUE, d: "9" },
    { dg: "2 \\times 3 = 6", full: "20 \\times 30 = 600", ans: "600", c: BLUE, d: "6" },
  ];
  let step = 0;
  const els: Slide["elements"] = [], items: Item[] = [];
  // the digits each piece multiplies: [row, column] in the 4-column grid (top number row 1, multiplier row 2), and where its answer digits sit
  const used: [number, number][][][] = [[[[1, 3], [2, 3]]], [[[1, 2]], [[2, 3]]], [[[1, 3]], [[2, 2]]], [[[1, 2], [2, 2]]]];
  const bubbleAt = (cells: [number, number][], c: string, st: number) => els.push(...bub(n, 1420, o, cells, c, st));
  pieces.forEach((pc, i) => {
    const r = 3 + i;
    if (!pc.full) {   // 3 × 4: no zeros, one click
      step += 1;
      els.push(t(40, 165 + r * 80, 400, 80, `$${pc.dg}$`, 50, { align: "left", middle: true, fixed: true, colour: pc.c, step }));
      items.push(...digits(r, pc.ans, n, { step, colour: pc.c }));
      used[i].forEach((cells) => bubbleAt(cells, pc.c, step)); bubbleAt([[r, 2], [r, 3]], pc.c, step);
    } else {
      step += 1;
      els.push(t(40, 165 + r * 80, 400, 80, `$${pc.dg}$`, 50, { align: "left", middle: true, fixed: true, colour: pc.c, step }));
      const first = n - pc.ans.length;   // the column of the answer's first digit
      items.push(...digits(r, pc.d, n, { end: first, step, colour: pc.c }));
      used[i].forEach((cells) => bubbleAt(cells, pc.c, step)); bubbleAt([[r, first]], pc.c, step);
      step += 1;
      bubbleAt(Array.from({ length: pc.ans.length - 1 }, (_, k) => [r, first + 1 + k] as [number, number]), pc.c, step);
      els.push(t(440, 165 + r * 80, 440, 80, `$${pc.full}$`, 42, { align: "left", middle: true, fixed: true, colour: pc.c, step }));
      items.push(...digits(r, "0".repeat(pc.ans.length - 1), n, { step, colour: pc.c }));
    }
  });
  step += 1;
  els.push(side("$12 + 80 + 90 + 600 = 782$", 7, { step, ...o, size: 50 }));
  items.push(...digits(7, "782", n, { step }));
  return makeSlide(`${P}-every-23x34`, "teach", "Column method, every step: 23 × 34", [
    ...titleEls("Column method, every step: 23 × 34"),
    ...els,
    ...column(["Th", "H", "T", "O"], 1420, 1, [...digits(1, "23", n), sign(2), ...digits(2, "34", n), ...items], [{ r: 3 }, { r: 7, step }], o),
  ], "Each piece is two digits multiplied, then its zeros. 2 × 4 = 8 goes in the tens column, and then the 0 fills the ones; 2 × 3 = 6 goes in the hundreds, and then the two 0s fill the tens and ones. Purple pieces come from the 4, blue from the 30.");
})();

/** 23 × 34, collapsed: the two purple rows add to one line (23 × 4), the two blue rows to another (23 × 30). */
const collapse23 = (() => {
  const n = 4, o = { rh: 80, size: 64, y0: 165 };
  return makeSlide(`${P}-collapse-23x34`, "teach", "Column method, collapsed: 23 × 34", [
    ...titleEls("Column method, collapsed: 23 × 34"),
    ...bub(4, 640, o, [[3, 2], [3, 3], [4, 2], [4, 3]], PURPLE, 1, 0), ...bub(4, 640, o, [[5, 2], [5, 3], [6, 1], [6, 2], [6, 3]], BLUE, 3, 0),
    ...column(["Th", "H", "T", "O"], 640, 0.6, [
      ...digits(1, "23", n), sign(2), ...digits(2, "34", n),
      ...digits(3, "12", n, { colour: PURPLE }), ...digits(4, "80", n, { colour: PURPLE }), ...digits(5, "90", n, { colour: BLUE }), ...digits(6, "600", n, { colour: BLUE }), ...digits(7, "782", n),
    ], [{ r: 3 }, { r: 7 }], o),
    ...column(["Th", "H", "T", "O"], 1480, 0.6, [
      ...digits(1, "23", n), sign(2), ...digits(2, "34", n),
      ...digits(3, "92", n, { step: 2, colour: PURPLE }), ...digits(4, "690", n, { step: 4, colour: BLUE }), ...digits(5, "782", n, { step: 5 }),
    ], [{ r: 3 }, { r: 5, step: 5 }], o),
    ...bub(4, 1480, o, [[3, 2], [3, 3]], PURPLE, 2, 0), ...bub(4, 1480, o, [[4, 1], [4, 2], [4, 3]], BLUE, 4, 0),
    note("the pieces from the $4$: $12 + 80$", 1, PURPLE, 880, 690, 680, 2),
    note("$12 + 80 = 92 = 23 \\times 4$", 2, PURPLE, 880, 690, 680),
    note("the pieces from the $30$: $90 + 600$", 3, BLUE, 880, 770, 680, 4),
    note("$90 + 600 = 690 = 23 \\times 30$", 4, BLUE, 880, 770, 680),
  ], "The four rows fold into two by regrouping: the two pieces that came from the 4 together, and the two that came from the 30 together. 12 + 80 is every piece from the 4, which is just 23 × 4 = 92; 90 + 600 is every piece from the 30, which is 23 × 30 = 690. Then 92 + 690 = 782.");
})();

/** 23 × 34, the compact column: the carry and the place-holder 0, one step per click. */
const compact23 = (() => {
  const n = 4;
  const steps = [
    ["$4 \\times 3 = 12$: write the $2$, carry the $1$ ten", PURPLE], ["$4 \\times 2$ tens $= 8$ tens, plus $1$ ten is $9$ tens", PURPLE],
    ["$\\times 30$ is $\\times 3$ then $\\times 10$: the $0$ holds the ones", BLUE], ["$3 \\times 3 = 9$: in the tens, because of the $0$", BLUE],
    ["$3 \\times 2 = 6$: in the hundreds", BLUE], ["$92 + 690 = 782$", "#0f172a"],
  ] as const;
  const o: Opts = {};
  const at = (cells: [number, number, boolean?][], c: string, st: number, hide?: number) => bub(n, 1420, o, cells, c, st, hide);
  return makeSlide(`${P}-compact-23x34`, "teach", "Column method: 23 × 34", [
    ...titleEls("Column method: 23 × 34"),
    // what each click works on: the two digits multiplied (and a carry), and the digit it gives
    ...at([[2, 3], [3, 3]], PURPLE, 1), ...at([[4, 3]], PURPLE, 1), ...at([[1, 2, true]], PURPLE, 1),
    ...at([[2, 2]], PURPLE, 2), ...at([[3, 3]], PURPLE, 2), ...at([[1, 2, true]], PURPLE, 2), ...at([[4, 2]], PURPLE, 2),
    ...at([[5, 3]], BLUE, 3),
    ...at([[2, 3]], BLUE, 4), ...at([[3, 2]], BLUE, 4), ...at([[5, 2]], BLUE, 4),
    ...at([[2, 2], [3, 2]], BLUE, 5), ...at([[5, 1]], BLUE, 5),
    ...at([[4, 2], [4, 3]], PURPLE, 6, 0), ...at([[5, 1], [5, 2], [5, 3]], BLUE, 6, 0), ...at([[6, 1], [6, 2], [6, 3]], "#475569", 6, 0),
    ...slot(40, 330, 840, 220, 46, steps.map(([text, colour]) => ({ text, colour })), 1),
    ...column(["Th", "H", "T", "O"], 1420, 0.3, [
      { r: 1, col: 2, s: "1", small: true, colour: PURPLE, step: 1 },
      ...digits(2, "23", n), sign(3), ...digits(3, "34", n),
      ...digits(4, "2", n, { step: 1, colour: PURPLE }), ...digits(4, "9", n, { end: 2, step: 2, colour: PURPLE }),
      ...digits(5, "0", n, { step: 3, colour: BLUE }), ...digits(5, "9", n, { end: 2, step: 4, colour: BLUE }), ...digits(5, "6", n, { end: 1, step: 5, colour: BLUE }),
      ...digits(6, "782", n, { step: 6 }),
    ], [{ r: 4 }, { r: 6, step: 6 }]),
  ], "The two collapsed lines, written the quick way. First line: 4 × 3 = 12, write the 2 and carry the 1 ten; 4 × 2 tens is 8 tens, plus the carried ten is 9 tens. Second line: the 0 holds the ones column, then 3 × 3 = 9 sits in the tens and 3 × 2 = 6 in the hundreds, the same digit products as before.");
})();

/** Carrying, the ones: 64 × 7, 4 × 7 = 28, write the 8, carry the 20. */
const carryOnes = (() => {
  const n = 3;
  return makeSlide(`${P}-carry-ones-64x7`, "teach", "Carrying, the ones: 64 × 7", [
    ...titleEls("Carrying, the ones: 64 × 7"),
    ...bub(3, 1420, {}, [[2, 2], [3, 2]], PURPLE, 1, 3), ...bub(3, 1420, {}, [[4, 2]], PURPLE, 3), ...bub(3, 1420, {}, [[1, 1, true]], PURPLE, 4, 0),
    t(40, 220, 840, 110, "$64 \\times 7 = (60 \\times 7) + (4 \\times 7)$", 48, { align: "left", middle: true, fixed: true }),
    ...slot(40, 400, 840, 130, 54, [{ text: "$4 \\times 7 = 28$", colour: PURPLE }, { text: "$28 = 20 + 8$", colour: PURPLE }, { text: "write the $8$ in the ones" }, { text: "the $20$ is $2$ tens: carry it to the tens", colour: PURPLE }], 1),
    ...column(["H", "T", "O"], 1420, 1, [
      ...digits(2, "64", n), sign(3), ...digits(3, "7", n),
      ...digits(4, "8", n, { step: 3 }), { r: 1, col: 1, s: "2", small: true, colour: PURPLE, step: 4 },
    ], [{ r: 4 }]),
  ], "Slowly: 4 × 7 = 28 is 2 tens and 8 ones. The 8 stays in the ones column. The 20 cannot fit in the ones column, so it moves to the tens column, written small above the 6 so it is added when the tens are done.");
})();

/** Carrying, the tens: 60 × 7 = 420, plus the carried 20 is 440, so 44 tens. */
const carryTens = (() => {
  const n = 3;
  return makeSlide(`${P}-carry-tens-64x7`, "teach", "Carrying, the tens: 64 × 7", [
    ...titleEls("Carrying, the tens: 64 × 7"),
    ...bub(3, 1420, {}, [[2, 1], [3, 2]], BLUE, 1), ...bub(3, 1420, {}, [[1, 1, true]], PURPLE, 2, 0),
    ...bub(3, 720, { y0: 480, rh: 90, cw: 110 }, [[0, 0], [0, 1], [0, 2]], BLUE, 2), ...bub(3, 720, { y0: 480, rh: 90, cw: 110 }, [[1, 1], [1, 2]], PURPLE, 2),
    ...bub(3, 720, { y0: 480, rh: 90, cw: 110 }, [[2, 0], [2, 1], [2, 2]], "#475569", 3),
    ...bub(3, 1420, {}, [[4, 0], [4, 1]], "#475569", 4, 0),
    ...slot(40, 210, 840, 220, 48, [
      { text: "$60 \\times 7$: $6 \\times 7 = 42$, then a zero" }, { text: "$60 \\times 7 = 420$", colour: BLUE },
      { text: "add the carried $20$ to the $420$" }, { text: "$420 + 20 = 440$" }, { text: "$440$ is $44$ tens: write $4$ in the tens and $4$ in the hundreds" },
    ]),
    // the small addition: 420 and the carried 20, one under the other
    ...column(["H", "T", "O"], 720, 0, [
      ...digits(0, "420", n, { step: 2, colour: BLUE }), { r: 1, col: -1, s: "+", step: 2 }, ...digits(1, "20", n, { step: 2, colour: PURPLE }),
      ...digits(2, "440", n, { step: 3 }),
    ], [{ r: 2, step: 3 }], { y0: 480, rh: 90, size: 68, cw: 110 }),
    ...column(["H", "T", "O"], 1420, 1, [
      { r: 1, col: 1, s: "2", small: true, colour: PURPLE },
      ...digits(2, "64", n), sign(3), ...digits(3, "7", n),
      ...digits(4, "8", n), ...digits(4, "44", n, { end: 1, step: 4 }),
    ], [{ r: 4 }]),
  ], "Slowly: 60 × 7 = 420 is 6 × 7 = 42 and a zero. The carried 20 is added to it: 420 + 20 = 440, which is 44 tens. The 4 tens go in the tens column and the 4 hundreds in the hundreds column, making 448 with the 8.");
})();

const slides: Slide[] = [
  S.title(`${P}-title`, "Multiplication", "Column method"),
  S.objective(`${P}-objective`, "Set out a multiplication in columns, as the same partitioning written compactly.", [
    "Say why two digits multiplied can go straight into the right column",
    "Lay every piece of a partition out in a column, then collapse it",
    "Explain the place-holder $0$ and carrying",
  ]),
  part23, zeros20x4, zeros20x30, rule, every23, collapse23, compact23, carryOnes, carryTens,
  S.whiteboard(`${P}-whiteboards`, "Column method", whiteboards, "Whiteboards before the book work: set each out in columns. No scaffolding. 365 × 8 has two carries; 41 × 62 and 52 × 46 need the place-holder 0.", {}),
  S.plainBook(`${P}-book`, book, 3, "Use the column method to work out each one.", "Column method"),
  S.summary(`${P}-summary`, "Summary", [
    "Multiply the digits, then each zero moves the answer one column to the left.",
    "Partition, then write every piece as a row of the column.",
    "Rows that come from the same digit add together: that is the collapsed column.",
    "Multiplying by tens: the place-holder $0$ holds the ones column.",
    "Carrying is adding the pieces: $28$ is $20 + 8$, and the $20$ joins the $420$.",
  ]),
];

export default () => ({
  id: ID, title: "Column multiplication", summary: "Why two digits multiplied go in the right column, every partial product written as a row, then collapsed into the column method with carrying and the place-holder zero. Lesson 2 for a Year 7 top set, no calculators.",
  pitch: "upper" as const, slides,
});

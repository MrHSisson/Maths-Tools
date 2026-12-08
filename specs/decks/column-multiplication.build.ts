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
const BLUE = "#1d4ed8";
const GREEN = "#15803d";
/** Colour = the part of the multiplicand being used: the tens part (20, 60) blue, the ones part (3, 4) green. */
/** A part underlined in a colour, the text itself left dark. */
const U = (c: string, x: string) => `\\textcolor{${c}}{\\underline{\\textcolor{#0f172a}{${x}}}}`;

// ---------- the maths: every answer is computed, then asserted against the plan ----------
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
/** 214 -> [200, 10, 4]: the place-value parts, biggest first, zeros left out. */
const parts = (n: number) => String(n).split("").map((d, i, a) => Number(d) * 10 ** (a.length - 1 - i)).filter((x) => x > 0);

must(64 * 7 === 448 && 60 * 7 + 4 * 7 === 448 && 420 + 28 === 448, "64 x 7");
must(4 * 7 === 28 && 60 * 7 === 420 && 28 + 420 === 448 && 420 + 20 === 440 && 440 + 8 === 448, "64 x 7 pieces and carry");
must(23 * 34 === 782 && 20 * 34 + 3 * 34 === 782 && 20 * 30 + 20 * 4 + 3 * 30 + 3 * 4 === 782, "23 x 34 partition");
must(3 * 4 === 12 && 20 * 4 === 80 && 3 * 30 === 90 && 20 * 30 === 600 && 2 * 4 === 8 && 3 * 3 === 9 && 2 * 3 === 6, "23 x 34 pieces");
must(12 + 80 === 23 * 4 && 90 + 600 === 23 * 30 && 92 + 690 === 782 && 23 * 3 === 69, "23 x 34 collapse");
must(79 * 3 === 237 && 158 * 9 === 1422 && 236 * 24 === 5664 && 236 * 4 === 944 && 236 * 20 === 4720, "worked examples");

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
/** A partition to do on mini whiteboards: split the multiplicand and multiply each part by the whole multiplier, then split the multiplier inside each. Nothing is worked out. */
function partQ(id: string, a: number, b: number): CuratedQuestion {
  const [u, tn] = [b % 10, b - (b % 10)], [au, at] = [a % 10, a - (a % 10)];
  must(at * tn + at * u + au * tn + au * u === a * b, `partition ${a} x ${b}`);
  const lines = [`Partition $${a} \\times ${b}$ into four multiplications.`];
  assertCentred(lines, `partition ${a} x ${b}`);
  const four = `${at} \\times ${tn} + ${at} \\times ${u} + ${au} \\times ${tn} + ${au} \\times ${u}`;
  return { ...Q.open(id, T, "level1", lines[0], `$${four}$`, [`$${a} \\times ${b} = ${at} \\times ${b} + ${au} \\times ${b}$`, `$${four}$`]),
    title: `Partition $${a} \\times ${b}$`, question: lines, rationale: "Split the multiplicand and multiply each part by the whole multiplier, then split the multiplier inside each: four multiplications. Nothing is worked out." };
}
const partitions = [partQ(`${P}-p1`, 37, 25), partQ(`${P}-p2`, 35, 43), partQ(`${P}-p3`, 18, 32), partQ(`${P}-p4`, 45, 36)];
const whiteboards = [wbQ(`${P}-w1`, 47, 6), wbQ(`${P}-w2`, 365, 8), wbQ(`${P}-w3`, 41, 62), wbQ(`${P}-w4`, 52, 46)];
must(whiteboards.map((q) => q.answer[0]).join() === "$282$,$2920$,$2542$,$2392$", "whiteboard answers");
const book = [bookQ(`${P}-b1`, 83, 6), bookQ(`${P}-b2`, 134, 5), bookQ(`${P}-b3`, 275, 4), bookQ(`${P}-b4`, 68, 15), bookQ(`${P}-b5`, 87, 31), bookQ(`${P}-b6`, 74, 38), bookQ(`${P}-b7`, 96, 57), bookQ(`${P}-b8`, 519, 13), bookQ(`${P}-b9`, 436, 29)];
must(book.map((q) => q.answer[0]).join() === "$498$,$670$,$1100$,$1020$,$2697$,$2812$,$5472$,$6747$,$12644$", "book answers");
assertFreshNumbers({ worked: [64, 7, 23, 34, 79, 3, 158, 9, 236, 24], sections: { partitions, whiteboards, "book work": book } });

// ---------- the column sum: digits on a place-value grid ----------
type Item = { r: number; col: number; s: string; step?: number; hideAt?: number; colour?: string; small?: boolean };
interface Opts { rh?: number; size?: number; y0?: number; cw?: number }
/** A column sum drawn as single digits on a grid, so each digit lands exactly in its column and can arrive on its own click.
 *  `cols` are the place-value names, left to right; `x` is the centre of the last (ones) column; `col` -1 is the sign column. `tone` fades the headings (1 full, 0 none). */
function column(cols: string[], x: number, tone: number, items: Item[], rules: { r: number; step?: number }[], o: Opts = {}): Slide["elements"] {
  const cw = o.cw ?? 120, rh = o.rh ?? 96, y0 = o.y0 ?? 170, size = o.size ?? 76, n = cols.length;
  const colX = (i: number) => x - (n - 1 - i) * cw, y = (r: number) => y0 + r * rh;
  const shade = tone >= 1 ? "#475569" : tone >= 0.6 ? "#94a3b8" : "#cbd5e1";
  const els: Slide["elements"] = [];
  if (tone > 0) cols.forEach((c, i) => els.push(t(colX(i) - cw / 2, y(0), cw, rh, c, 48, { align: "center", middle: true, colour: shade, bold: true })));
  for (const it of items) els.push(t((it.col < 0 ? colX(0) - cw : colX(it.col)) - cw / 2, y(it.r) + (it.small ? 8 : 0), cw, rh, `$${it.s}$`, it.small ? Math.round(size * 0.63) : size, { align: "center", middle: true, ...(it.colour ? { colour: it.colour } : {}), ...(it.step ? { step: it.step } : {}), ...(it.hideAt ? { hideAt: it.hideAt } : {}) }));
  for (const ru of rules) els.push({ kind: "line", x: colX(0) - cw * 1.5, y: y(ru.r) + 2, w: (n + 1) * cw, h: 0, colour: "#0f172a", width: 5, ...(ru.step ? { step: ru.step } : {}) } as never);
  return els;
}
/** Digits of `s`, right-aligned so the last sits in column `end` (default the ones column). */
const digits = (r: number, s: string, nCols: number, o: { end?: number; step?: number; colour?: string } = {}): Item[] =>
  s.split("").map((ch, i, a) => ({ r, col: (o.end ?? nCols - 1) - (a.length - 1 - i), s: ch, ...(o.step ? { step: o.step } : {}), ...(o.colour ? { colour: o.colour } : {}) }));
const sign = (r: number): Item => ({ r, col: -1, s: "\\times" });


/** Translucent circles over the digits being worked on: one round circle per cell, only over the digits being multiplied (never over an answer). `cells` are `[row, column]` (a third `true` for a small carry digit) in the column grid (`n` columns,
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
/** Rows of a partition: each row is a left side then parts that arrive one per click. Every click is the whole row with the parts still to come as `\\phantom`, so nothing shifts. */
const revealRows = (id: string, title: string, rows: string[][], ys: number[], brief: string): Slide => {
  const els: Slide["elements"] = [...titleEls(title)];
  let step = 0;
  rows.forEach((segs, ri) => {
    const start = ri === 0 ? 0 : step + 1;
    const shown = ri === 0 ? [1, 2, 3] : [2, 3, 4, 5].filter((k) => k <= segs.length);   // how many segments each click shows
    const counts = ri === 0 ? Array.from({ length: segs.length }, (_, i) => i + 1) : Array.from({ length: segs.length - 1 }, (_, i) => i + 2);
    void shown;
    counts.forEach((k, i) => {
      const st = start + i;
      const latex = `${segs.slice(0, k).join("")}\\phantom{${segs.slice(k).join("")}}`;
      els.push(t(100, ys[ri], 1400, 110, `$${latex}$`, 64, { align: "center", middle: true, ...(st > 0 ? { step: st } : {}), ...(i < counts.length - 1 ? { hideAt: st + 1 } : {}) }));
      step = Math.max(step, st);
    });
  });
  return makeSlide(id, "teach", title, els, brief);
};
const bk = (x: string) => `(${x})`;
const part23 = revealRows(`${P}-partition-23x34`, "Partitioning: 23 × 34", [
  ["23 \\times 34 = ", U(BLUE, bk("20 \\times 34")), " + ", U(GREEN, bk("3 \\times 34"))],
  [U(BLUE, bk("20 \\times 34")) + " = ", bk("20 \\times 30"), " + ", bk("20 \\times 4")],
  [U(GREEN, bk("3 \\times 34")) + " = ", bk("3 \\times 30"), " + ", bk("3 \\times 4")],
  ["23 \\times 34 = ", U(BLUE, bk("20 \\times 30") + " + " + bk("20 \\times 4")), " + ", U(GREEN, bk("3 \\times 30") + " + " + bk("3 \\times 4"))],
], [250, 360, 470, 600], "Lesson 1's partitioning, left as a partition (nothing is worked out): split the 23 into 20 and 3 and multiply each by the whole 34 (blue and green), then split the 34 inside each. Four multiplications to carry into the column method. The right-hand side arrives a part at a time. Maths only; talk through each step.");

/** 23 × 34, every step: each piece arrives in two clicks, the digit product in its column, then its zeros. */
const every23 = (() => {
  const n = 4, o = { rh: 80, size: 64, y0: 165 };
  const pieces: { dg: string; full: string; ans: string; c: string; d: string }[] = [
    { dg: "3 \\times 4 = 12", full: "", ans: "12", c: GREEN, d: "12" },
    { dg: "2 \\times 4 = 8", full: "20 \\times 4 = 80", ans: "80", c: BLUE, d: "8" },
    { dg: "3 \\times 3 = 9", full: "3 \\times 30 = 90", ans: "90", c: GREEN, d: "9" },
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
      used[i].forEach((cells) => bubbleAt(cells, pc.c, step));
    } else {
      step += 1;
      els.push(t(40, 165 + r * 80, 400, 80, `$${pc.dg}$`, 50, { align: "left", middle: true, fixed: true, colour: pc.c, step }));
      const first = n - pc.ans.length;   // the column of the answer's first digit
      items.push(...digits(r, pc.d, n, { end: first, step, colour: pc.c }));
      used[i].forEach((cells) => bubbleAt(cells, pc.c, step));
      step += 1;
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
  ], "Each piece is two digits multiplied, then its zeros. 2 × 4 = 8 goes in the tens column, and then the 0 fills the ones; 2 × 3 = 6 goes in the hundreds, and then the two 0s fill the tens and ones. Blue pieces come from the 20 of the 23, green from the 3.");
})();

/** 23 × 34, shorter: the two rows from the 4 add to one line (23 × 4), the two rows from the 30 to another (23 × 30), each in a soft section. */
const collapse23 = (() => {
  const n = 4, o = { rh: 80, size: 64, y0: 165 };
  const PA = "#7c3aed", PB = "#ca8a04";
  const band = (x: number, r0: number, rows: number, hex: string, step: number) => ({ kind: "shape", shape: "rect", x, y: 165 + r0 * 80 + 4, w: 4 * 120 + 20, h: rows * 80 - 8, fill: `${hex}22`, stroke: `${hex}00`, strokeWidth: 0, radius: 18, step } as never);
  return makeSlide(`${P}-collapse-23x34`, "teach", "Column method, shorter: 23 × 34", [
    ...titleEls("Column method, shorter: 23 × 34"),
    band(640 - 3 * 120 - 70, 3, 2, PA, 1), band(640 - 3 * 120 - 70, 5, 2, PB, 3),
    band(1480 - 3 * 120 - 70, 3, 1, PA, 2), band(1480 - 3 * 120 - 70, 4, 1, PB, 4),
    ...column(["Th", "H", "T", "O"], 640, 0.6, [
      ...digits(1, "23", n), sign(2), ...digits(2, "34", n),
      ...digits(3, "12", n, { colour: GREEN }), ...digits(4, "80", n, { colour: BLUE }), ...digits(5, "90", n, { colour: GREEN }), ...digits(6, "600", n, { colour: BLUE }), ...digits(7, "782", n),
    ], [{ r: 3 }, { r: 7 }], o),
    ...column(["Th", "H", "T", "O"], 1480, 0.6, [
      ...digits(1, "23", n), sign(2), ...digits(2, "34", n),
      ...digits(3, "92", n, { step: 2 }), ...digits(4, "690", n, { step: 4 }), ...digits(5, "782", n, { step: 5 }),
    ], [{ r: 3 }, { r: 5, step: 5 }], o),
    note("the pieces from the $4$: $12 + 80$", 1, "#0f172a", 880, 690, 680, 2),
    note("$12 + 80 = 92 = 23 \\times 4$", 2, "#0f172a", 880, 690, 680),
    note("the pieces from the $30$: $90 + 600$", 3, "#0f172a", 880, 770, 680, 4),
    note("$90 + 600 = 690 = 23 \\times 30$", 4, "#0f172a", 880, 770, 680),
  ], "In a column we usually do the shorter version: only the two lines 23 × 4 and 23 × 30. The four rows fold into two by regrouping: 12 + 80 is every piece from the 4, which is just 23 × 4 = 92; 90 + 600 is every piece from the 30, which is 23 × 30 = 690. Then 92 + 690 = 782.");
})();

/** The worked column for any a × b (b up to two digits), built one pair of digits per click and with no place-holder zero: each time we ask what the two digits mean
 *  (the 3 is in the tens, so 30 × 3 = 90) and write the answer in the column it lands in. Circles only over the digits being multiplied (and a carry when it is added). */
const PIECE = [GREEN, BLUE, "#7c3aed"];   // the part of the multiplicand in use: ones, tens, hundreds
const placeName = (v: number) => ({ 1: "ones", 10: "tens", 100: "hundreds", 1000: "thousands" } as Record<number, string>)[v];
const unitName = (v: number, k: number) => ({ 1: "one", 10: "ten", 100: "hundred", 1000: "thousand" } as Record<number, string>)[v] + (k > 1 ? "s" : "");
function workedColumn(id: string, a: number, b: number, o: { title: string; tone: number; brief: string; intro?: string }): Slide {
  const aD = String(a).split("").map(Number).reverse(), bD = String(b).split("").map(Number).reverse();   // ones first
  const n = String(a * b).length, X = 1420, g: Opts = {};
  const items: Item[] = [...digits(2, String(a), n), sign(3), ...digits(3, String(b), n)];
  const caps: { text: string; colour: string }[] = [], els: Slide["elements"] = [];
  let step = 0, sum = 0;
  const lineStart: number[] = [];
  bD.forEach((db, m) => {
    lineStart.push(step + 1);
    let carry = 0;
    aD.forEach((da, j) => {
      step += 1;
      const place = 10 ** (j + m), last = j === aD.length - 1, total = da * db + carry, c = PIECE[j];
      const digs = String(total).split("").map(Number).reverse();   // lowest first
      const written = last ? digs : [digs[0]], next = last ? 0 : Math.floor(total / 10);
      const A = da * 10 ** j, Bv = db * 10 ** m;
      const who = j > 0 && m > 0 ? `the $${da}$ and the $${db}$ are in the ${placeName(10 ** j)}: ` : j > 0 ? `the $${da}$ is in the ${placeName(10 ** j)}: ` : m > 0 ? `the $${db}$ of $${b}$ is in the ${placeName(10 ** m)}: ` : "";
      let text = `${who}$${A} \\times ${Bv} = ${A * Bv}$`;
      if (carry > 0) text += `, plus the carried $${carry * place}$ is $${total * place}$`;
      text += `, so write ${written.map((d, i) => `$${d}$ in the ${placeName(place * 10 ** i)}`).join(" and ")}`;
      if (next > 0) text += `, carry $${next}$ ${unitName(place * 10, next)}`;
      caps.push({ text, colour: c });
      written.forEach((d, i) => items.push({ r: 4 + m, col: n - 1 - (j + m + i), s: String(d), colour: c, step }));
      els.push(...bub(n, X, g, [[2, n - 1 - j], [3, n - 1 - m]], c, step));
      if (carry > 0) els.push(...bub(n, X, g, [[1, n - 1 - (j + m), true]], PIECE[j - 1], step));
      if (next > 0) items.push({ r: 1, col: n - 1 - (j + m + 1), s: String(next), small: true, colour: c, step });
      carry = next;
    });
    sum += a * db * 10 ** m;
  });
  // a carry goes away when the next line starts
  if (bD.length > 1) items.forEach((it) => { if (it.r === 1 && it.step && it.step < lineStart[1]) it.hideAt = lineStart[1]; });
  const rules: { r: number; step?: number }[] = [{ r: 4 }];
  if (bD.length > 1) {
    step += 1;
    caps.push({ text: `$${a * bD[0]} + ${a * bD[1] * 10} = ${a * b}$`, colour: "#0f172a" });
    items.push(...digits(4 + bD.length, String(a * b), n, { step }));
    rules.push({ r: 4 + bD.length, step });
  }
  must(sum === a * b, `${a} x ${b} column`);
  return makeSlide(id, "teach", o.title, [
    ...titleEls(o.title),
    ...(o.intro ? [t(40, 200, 840, 100, o.intro, 46, { align: "left", middle: true, fixed: true })] : []),
    ...els,
    ...slot(40, 330, 830, 300, 44, caps, 1),
    ...column(["Th", "H", "T", "O"].slice(4 - n), X, o.tone, items, rules),
  ], o.brief);
}
const compact23 = workedColumn(`${P}-compact-23x34`, 23, 34, { title: "Column method: 23 × 34", tone: 0.6,
  brief: "The shorter column, built a pair of digits at a time, with no place-holder zero: each time ask what the digits are worth. 3 × 4 = 12; 20 × 4 = 80 and the carried 10 makes 90; the 3 of 34 is in the tens so 3 × 30 = 90; 2 and 3 are both in the tens so 20 × 30 = 600. Colour is the part of the 23 in use." });
const carry64 = workedColumn(`${P}-carry-64x7`, 64, 7, { title: "Column method with carrying: 64 × 7", tone: 0.6, intro: "$64 \\times 7 = (60 \\times 7) + (4 \\times 7)$",
  brief: "4 × 7 = 28: write the 8 and carry the 2 tens. The 6 is in the tens, so 60 × 7 = 420, plus the carried 20 makes 440: write 4 in the tens and 4 in the hundreds." });
const ex79 = workedColumn(`${P}-column-79x3`, 79, 3, { title: "Column method: 79 × 3", tone: 0.3,
  brief: "Same approach. 9 × 3 = 27, carry 2 tens. 70 × 3 = 210, plus the carried 20 makes 230: write 3 in the tens and 2 in the hundreds." });
const ex158 = workedColumn(`${P}-column-158x9`, 158, 9, { title: "Column method, three digits: 158 × 9", tone: 0.3,
  brief: "A carry on every step. 8 × 9 = 72; 50 × 9 = 450 plus the carried 70 makes 520; 100 × 9 = 900 plus the carried 500 makes 1400." });
const ex236 = workedColumn(`${P}-column-236x24`, 236, 24, { title: "Column method, three digits by two: 236 × 24", tone: 0,
  brief: "Two lines, each with carries and no place-holder zero. Line 1 is 236 × 4 = 944. Line 2 is 236 × 20: the 6 and the 2 are in the ones and the tens, so 6 × 20 = 120, 30 × 20 = 600 plus the carried 100 makes 700, and 200 × 20 = 4000. Then 944 + 4720 = 5664." });

const slides: Slide[] = [
  S.title(`${P}-title`, "Multiplication", "Column method"),
  S.objective(`${P}-objective`, "Set out a multiplication in columns, as the same partitioning written compactly.", [
    "Partition a multiplication into four multiplications",
    "Write all four in a column, then the shorter column we usually use",
    "Say what each pair of digits is worth, and carry",
  ]),
  part23,
  S.whiteboard(`${P}-partitions`, "Partitioning", partitions, "Partitions to do on mini whiteboards straight after the worked partition: four multiplications each, nothing worked out.", {}),
  every23, collapse23, compact23, carry64, ex79, ex158, ex236,
  S.whiteboard(`${P}-whiteboards`, "Column method", whiteboards, "Whiteboards before the book work: set each out in columns. No scaffolding. 365 × 8 has two carries; 41 × 62 and 52 × 46 need the place-holder 0.", {}),
  S.plainBook(`${P}-book`, book, 3, "Use the column method to work out each one.", "Column method"),
  S.summary(`${P}-summary`, "Summary", [
    "Partition, then write every piece as a row of the column.",
    "The shorter column is two lines: the multiplicand times each part of the multiplier ($34 \\times 26 = 34 \\times 6 + 34 \\times 20$).",
    "Ask what each pair of digits is worth: $3 \\times 30 = 90$ goes in the tens, $20 \\times 30 = 600$ in the hundreds.",
    "Carrying is adding the pieces: $28$ is $20 + 8$, and the $20$ joins the $420$.",
  ]),
];

export default () => ({
  id: ID, title: "Column multiplication", summary: "Column multiplication as the multiplicand times each part of the multiplier: the partition, the same partition as a column, carrying and the place-holder zero. Lesson 2 for a Year 7 top set, no calculators.",
  pitch: "upper" as const, slides,
});

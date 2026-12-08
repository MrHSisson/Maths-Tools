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
/** The roles in a column sum: the multiplicand (teal), the multiplier digit being used (orange), a carry (pink). The two lines of the sum stay purple (from the 4) and blue (from the 30). */
const TEAL = "#0d9488", ORANGE = "#ea580c", PINK = "#db2777", GREY = "#475569";
const Tc = (x: string) => `\\textcolor{${TEAL}}{${x}}`, Oc = (x: string) => `\\textcolor{${ORANGE}}{${x}}`;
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
/** A partition to do on mini whiteboards: the multiplicand times each part of the multiplier, then each of those worked out. */
function partQ(id: string, a: number, b: number): CuratedQuestion {
  const [u, tn] = [b % 10, b - (b % 10)];
  const answer = a * b;
  must(a * u + a * tn === answer, `partition ${a} x ${b}`);
  const lines = [`Partition $${a} \\times ${b}$ into the multiplicand times each part of the multiplier, then work it out.`];
  assertCentred(lines, `partition ${a} x ${b}`);
  return { ...Q.open(id, T, "level1", lines[0], `$${answer}$`, [
    `$${a} \\times ${b} = ${a} \\times ${u} + ${a} \\times ${tn}$`, `$${a} \\times ${u} = ${a * u}$`, `$${a} \\times ${tn} = ${a * tn}$`, `$${a * u} + ${a * tn} = ${answer}$`]),
    title: `Partition $${a} \\times ${b}$`, question: lines, rationale: "The multiplicand multiplied by each part of the multiplier, then added: the two lines of a column sum." };
}
const partitions = [partQ(`${P}-p1`, 37, 25), partQ(`${P}-p2`, 35, 43)];
must(partitions.map((q) => q.answer[0]).join() === "$925$,$1505$", "partition answers");
const whiteboards = [wbQ(`${P}-w1`, 47, 6), wbQ(`${P}-w2`, 365, 8), wbQ(`${P}-w3`, 41, 62), wbQ(`${P}-w4`, 52, 46)];
must(whiteboards.map((q) => q.answer[0]).join() === "$282$,$2920$,$2542$,$2392$", "whiteboard answers");
const book = [bookQ(`${P}-b1`, 83, 6), bookQ(`${P}-b2`, 275, 4), bookQ(`${P}-b3`, 68, 15), bookQ(`${P}-b4`, 74, 38), bookQ(`${P}-b5`, 96, 57), bookQ(`${P}-b6`, 436, 29)];
must(book.map((q) => q.answer[0]).join() === "$498$,$1100$,$1020$,$2812$,$5472$,$12644$", "book answers");
assertFreshNumbers({ worked: [64, 7, 23, 34], sections: { partitions, whiteboards, "book work": book } });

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


/** Translucent circles over the digits being worked on: one round circle per cell (`ring`: an outline only, used for an answer). `cells` are `[row, column]` (a third `true` for a small carry digit) in the column grid (`n` columns,
 *  ones column centred on `x`, same options as `column`). It shows on click `step` and goes on click `hideAt` (default the next click; 0 keeps it). */
const bub = (n: number, x: number, o: Opts, cells: [number, number, boolean?][], hex: string, step: number, hideAt = step + 1, ring = false) =>
  cells.map(([r, c, small]) => {
    const cw = o.cw ?? 120, rh = o.rh ?? 96, y0 = o.y0 ?? 170, d = (small ? 0.58 : 0.86) * Math.min(cw, rh);
    return { kind: "shape", shape: "ellipse", x: x - (n - 1 - c) * cw - d / 2, y: y0 + r * rh + rh / 2 + (small ? 8 : 0) - d / 2, w: d, h: d, fill: ring ? `${hex}00` : `${hex}33`, stroke: ring ? hex : `${hex}99`, strokeWidth: ring ? 5 : 3, step, ...(hideAt ? { hideAt } : {}) } as never;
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
  `$${Tc("23")} \\times ${Oc("34")}$`,
  `$${Tc("23")} \\times ${Oc("34")} = ${Tc("23")} \\times ${Oc("4")} + ${Tc("23")} \\times ${Oc("30")}$`,
  `$${Tc("23")} \\times ${Oc("4")} = ${V("(20 \\times 4)")} + ${V("(3 \\times 4)")} = ${V("80")} + ${V("12")} = ${V("92")}$`,
  `$${Tc("23")} \\times ${Oc("30")} = ${B("(20 \\times 30)")} + ${B("(3 \\times 30)")} = ${B("600")} + ${B("90")} = ${B("690")}$`,
  `$${Tc("23")} \\times ${Oc("34")} = ${V("92")} + ${B("690")} = 782$`,
], "The multiplicand (23, teal) is multiplied by each part of the multiplier (34 is 4 and 30, orange). That is two multiplications, the line from the 4 (purple) and the line from the 30 (blue). Each of those is the partitioning from lesson 1: split the 23 into 20 and 3. Maths only; talk through each step.", [220, 340, 470, 600, 760]);

/** The same partition written as a column: each line of the column is one multiplication of the multiplicand by a part of the multiplier. */
const partCol = (() => {
  const n = 4, o: Opts = {};
  const at = (cells: [number, number, boolean?][], c: string, st: number, hide?: number, ring = false) => bub(n, 1420, o, cells, c, st, hide, ring);
  return makeSlide(`${P}-partition-column-23x34`, "teach", "The partition as a column: 23 × 34", [
    ...titleEls("The partition as a column: 23 × 34"),
    ...at([[2, 2], [2, 3]], TEAL, 1, 3), ...at([[3, 3]], ORANGE, 1), ...at([[4, 2], [4, 3]], PURPLE, 1, 0, true),
    ...at([[3, 2]], ORANGE, 2), ...at([[5, 1], [5, 2], [5, 3]], BLUE, 2, 0, true),
    ...at([[6, 1], [6, 2], [6, 3]], GREY, 3, 0, true),
    side(`$${Tc("23")} \\times ${Oc("4")} = 92$`, 4, { step: 1, colour: PURPLE, size: 54 }),
    side(`$${Tc("23")} \\times ${Oc("30")} = 690$`, 5, { step: 2, colour: BLUE, size: 54 }),
    side("$92 + 690 = 782$", 6, { step: 3, size: 54 }),
    ...column(["Th", "H", "T", "O"], 1420, 0.3, [
      ...digits(2, "23", n, { colour: TEAL }), sign(3), ...digits(3, "34", n, { colour: ORANGE }),
      ...digits(4, "92", n, { step: 1, colour: PURPLE }), ...digits(5, "690", n, { step: 2, colour: BLUE }),
      ...digits(6, "782", n, { step: 3 }),
    ], [{ r: 4 }, { r: 6, step: 3 }]),
  ], "Column multiplication is the partition from the last slide written underneath. The multiplicand 23 is multiplied by the 4 (line 1, purple) and then by the 30 (line 2, blue), and the two lines are added. Nothing new has been done to the numbers.");
})();

/** 23 × 34, the compact column: the carry and the place-holder 0, one step per click. */
const compact23 = (() => {
  const n = 4;
  const steps = [
    ["$3 \\times 4 = 12$: write the $2$ and carry the $1$ ten", PURPLE], ["the $2$ is in the tens: $20 \\times 4 = 80$, plus the carried $10$ is $90$, so write $9$", PURPLE],
    ["the $3$ of $34$ is in the tens: put a $0$ in the ones", BLUE], ["$3 \\times 3 = 9$: it is in the tens, so write $9$", BLUE],
    ["$2 \\times 3 = 6$: it is in the hundreds, so write $6$", BLUE], ["$92 + 690 = 782$", "#0f172a"],
  ] as const;
  const o: Opts = {};
  const at = (cells: [number, number, boolean?][], c: string, st: number, hide?: number, ring = false) => bub(n, 1420, o, cells, c, st, hide, ring);
  return makeSlide(`${P}-compact-23x34`, "teach", "Column method: 23 × 34", [
    ...titleEls("Column method: 23 × 34"),
    // what each click works on: the two digits multiplied (and a carry), and the digit it gives
    ...at([[2, 3]], TEAL, 1), ...at([[3, 3]], ORANGE, 1), ...at([[4, 3]], PURPLE, 1, 0, true), ...at([[1, 2, true]], PINK, 1, 3),
    ...at([[2, 2]], TEAL, 2), ...at([[3, 3]], ORANGE, 2), ...at([[4, 2]], PURPLE, 2, 0, true),
    ...at([[5, 3]], BLUE, 3, 0, true),
    ...at([[2, 3]], TEAL, 4), ...at([[3, 2]], ORANGE, 4), ...at([[5, 2]], BLUE, 4, 0, true),
    ...at([[2, 2]], TEAL, 5), ...at([[3, 2]], ORANGE, 5), ...at([[5, 1]], BLUE, 5, 0, true),
    ...at([[6, 1], [6, 2], [6, 3]], GREY, 6, 0, true),
    ...slot(40, 330, 860, 220, 42, steps.map(([text, colour]) => ({ text, colour })), 1),
    ...column(["Th", "H", "T", "O"], 1420, 0.3, [
      { r: 1, col: 2, s: "1", small: true, colour: PINK, step: 1 },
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
    ...bub(3, 1420, {}, [[2, 2]], TEAL, 1), ...bub(3, 1420, {}, [[3, 2]], ORANGE, 1), ...bub(3, 1420, {}, [[4, 2]], PURPLE, 2, 0, true), ...bub(3, 1420, {}, [[1, 1, true]], PINK, 2, 0),
    t(40, 220, 840, 110, "$64 \\times 7 = (60 \\times 7) + (4 \\times 7)$", 48, { align: "left", middle: true, fixed: true }),
    ...slot(40, 400, 840, 220, 54, [{ text: "the $4$ is in the ones: $4 \\times 7 = 28$", colour: PURPLE }, { text: "write the $8$ and carry the $2$ (it is $2$ tens)", colour: PURPLE }], 1),
    ...column(["H", "T", "O"], 1420, 1, [
      ...digits(2, "64", n), sign(3), ...digits(3, "7", n),
      ...digits(4, "8", n, { step: 2 }), { r: 1, col: 1, s: "2", small: true, colour: PINK, step: 2 },
    ], [{ r: 4 }]),
  ], "The 4 is in the ones, so 4 × 7 = 28. The 8 stays in the ones column; the 20 is 2 tens, so the 2 is carried above the 6 and added when the tens are done.");
})();

/** Carrying, the tens: 60 × 7 = 420, plus the carried 20 is 440, so 44 tens. */
const carryTens = (() => {
  const n = 3;
  return makeSlide(`${P}-carry-tens-64x7`, "teach", "Carrying, the tens: 64 × 7", [
    ...titleEls("Carrying, the tens: 64 × 7"),
    ...bub(3, 1420, {}, [[2, 1]], TEAL, 1), ...bub(3, 1420, {}, [[3, 2]], ORANGE, 1), ...bub(3, 1420, {}, [[1, 1, true]], PINK, 2, 3),
    ...bub(3, 720, { y0: 480, rh: 90, cw: 110 }, [[0, 0], [0, 1], [0, 2]], BLUE, 2), ...bub(3, 720, { y0: 480, rh: 90, cw: 110 }, [[1, 1], [1, 2]], PINK, 2),
    ...bub(3, 720, { y0: 480, rh: 90, cw: 110 }, [[2, 0], [2, 1], [2, 2]], GREY, 3, 0, true),
    ...bub(3, 1420, {}, [[4, 0], [4, 1]], GREY, 3, 0, true),
    ...slot(40, 210, 840, 220, 52, [
      { text: "the $6$ is in the tens: $60 \\times 7 = 420$", colour: BLUE },
      { text: "add the carried $2$ tens: $420 + 20 = 440$", colour: PURPLE },
      { text: "$440$: write $4$ in the tens and $4$ in the hundreds" },
    ]),
    // the small addition: 420 and the carried 20, one under the other
    ...column(["H", "T", "O"], 720, 0, [
      ...digits(0, "420", n, { step: 2, colour: BLUE }), { r: 1, col: -1, s: "+", step: 2 }, ...digits(1, "20", n, { step: 2, colour: PINK }),
      ...digits(2, "440", n, { step: 3 }),
    ], [{ r: 2, step: 3 }], { y0: 480, rh: 90, size: 68, cw: 110 }),
    ...column(["H", "T", "O"], 1420, 1, [
      { r: 1, col: 1, s: "2", small: true, colour: PINK },
      ...digits(2, "64", n), sign(3), ...digits(3, "7", n),
      ...digits(4, "8", n), ...digits(4, "44", n, { end: 1, step: 3 }),
    ], [{ r: 4 }]),
  ], "The 6 is in the tens, so 60 × 7 = 420. The carried 2 tens (20) is added: 420 + 20 = 440. Write 4 in the tens and 4 in the hundreds, making 448 with the 8.");
})();

const slides: Slide[] = [
  S.title(`${P}-title`, "Multiplication", "Column method"),
  S.objective(`${P}-objective`, "Set out a multiplication in columns, as the multiplicand times each part of the multiplier.", [
    "Partition a multiplication: the multiplicand times each part of the multiplier",
    "Write that partition as a column and say where each line comes from",
    "Explain the place-holder $0$ and carrying",
  ]),
  part23, partCol, compact23, carryOnes, carryTens,
  S.whiteboard(`${P}-partitions`, "Partitioning", partitions, "Two partitions to do on mini whiteboards before the column practice: the multiplicand times each part of the multiplier, then add. Nothing to set out in columns yet.", {}),
  S.whiteboard(`${P}-whiteboards`, "Column method", whiteboards, "Whiteboards before the book work: set each out in columns. No scaffolding. 365 × 8 has two carries; 41 × 62 and 52 × 46 need the place-holder 0.", {}),
  S.plainBook(`${P}-book`, book, 3, "Use the column method to work out each one.", "Column method"),
  S.summary(`${P}-summary`, "Summary", [
    "Column multiplication is the multiplicand times each part of the multiplier, written as lines.",
    "$34 \\times 26 = 34 \\times 6 + 34 \\times 20$: the line for the $6$, then the line for the $20$.",
    "The place-holder $0$ holds the ones column when we multiply by tens.",
    "Carrying is adding the pieces: $28$ is $20 + 8$, and the $20$ joins the $420$.",
  ]),
];

export default () => ({
  id: ID, title: "Column multiplication", summary: "Column multiplication as the multiplicand times each part of the multiplier: the partition, the same partition as a column, carrying and the place-holder zero. Lesson 2 for a Year 7 top set, no calculators.",
  pitch: "upper" as const, slides,
});

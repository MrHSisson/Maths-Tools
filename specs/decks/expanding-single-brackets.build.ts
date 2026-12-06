// Expanding single brackets (9M6). Plan: specs/decks/expanding-single-brackets.md.
//   npm run deck -- looks specs/decks/expanding-single-brackets.build.ts     the look card
//   npm run deck -- build specs/decks/expanding-single-brackets.build.ts --allow-repeats --no-push   (small numbers are the point of this topic, so the fresh-number rule is overridden; see the plan)
//   npm run deck -- review expanding-single-brackets                          contact sheets of every slide: LOOK at them
import { LOOK, Q, S, lineEl, makeSlide, textEl, titleEls } from "/src/decks/builder";
import type { Els } from "/src/decks/builder";
import type { CuratedQuestion } from "/src/decks/types";
import { bagImage, bagSvg, bagWith, sweetImage, sweetSvg } from "./sweets-art";
import type { PictureSheetItem } from "/src/decks/pictureSheet";

const ID = "expanding-single-brackets", P = "esb", TOOL = "expanding-brackets";
const centre = { align: "center", middle: true };
const maths = (x: number, y: number, w: number, h: number, latex: string, size: number, step = 0, colour: string = LOOK.ink) =>
  textEl(x, y, w, h, "$" + latex + "$", size, { ...centre, fixed: true, step, colour });
type El = Els[number];
const img = (src: string, x: number, y: number, w: number, h: number, step = 0): El => ({ kind: "image", src, x, y, w, h, step }) as El;
const rect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, step = 0, extra: Record<string, unknown> = {}): El =>
  ({ kind: "shape", shape: "rect", x, y, w, h, fill, stroke, strokeWidth: 4, step, ...extra }) as El;

// ---------- the pieces: they match the real algebra tiles (green stick for x, yellow square for 1, red for negative) ----------
const GREEN = ["#34a853", "#1e7d3a"], YELLOW = ["#fbbf24", "#b45309"], RED = ["#dc454c", "#922b35"];
const stick = (cx: number, y: number, h: number, step = 0): El => rect(cx - 15, y, 30, h, GREEN[0], GREEN[1], step);
const unit = (x: number, y: number, size: number, step = 0, negative = false): El =>
  rect(x, y, size, size, negative ? RED[0] : YELLOW[0], negative ? RED[1] : YELLOW[1], step);

// ---------- the grid: a row per day, a column of bags (or sticks) and a column of loose sweets (or squares) ----------
const COL = { day: 100, bags: 360, sweets: 860, end: 1500 };
const HEAD_Y = 175, ROW_Y = 235;

interface Story { bags: number; sweets: number; away?: boolean }
interface GridOpts { head?: [string, string]; rows: number; asked?: string; totals: [string, string]; pieces?: boolean; rowH?: number; final?: string; oy?: number }

function dayRow(i: number, st: Story, step: number, o: GridOpts): Els {
  const rowH = o.rowH ?? 126, y = ROW_Y + (o.oy ?? 0) + i * rowH, bh = Math.min(112, rowH - 14), bw = Math.round(bh * 93 / 112), sw = 100, sh = 62;
  const mid = COL.bags + (COL.sweets - COL.bags - 40) / 2;
  const els: Els = [textEl(COL.day, y + (rowH - 80) / 2, 250, 80, `Day ${i + 1}`, 48, { bold: true, middle: true, step })];
  if (o.pieces) {
    const sq = Math.min(62, rowH - (rowH < 100 ? 30 : 52)), gap = 22, sh = rowH - (rowH < 100 ? 14 : 20);
    for (let n = 0; n < st.bags; n++) els.push(stick(mid + (n - (st.bags - 1) / 2) * 60, y + (rowH - sh) / 2, sh, step));
    for (let n = 0; n < st.sweets; n++) els.push(unit(COL.sweets + 40 + n * (sq + gap), y + (rowH - sq) / 2, sq, step));
  } else {
    for (let n = 0; n < st.bags; n++) els.push(img(bagImage, mid - (st.bags * (bw + 18) - 18) / 2 + n * (bw + 18), y + 7, bw, bh, step));
    for (let n = 0; n < st.sweets; n++) {
      const x = COL.sweets + 40 + n * (sw + 28);
      els.push(img(sweetImage, x, y + (rowH - sh) / 2, sw, sh, step));
      if (st.away) els.push(lineEl(x - 4, y + (rowH - sh) / 2 - 8, sw + 8, sh + 20, { colour: "#dc2626", width: 8, step }));
    }
  }
  els.push(lineEl(COL.day, y + rowH, COL.end - COL.day, 0, { step }));
  return els;
}

function gridSlide(id: string, title: string, st: Story, o0: GridOpts, brief?: string) {
  const o: GridOpts = { ...o0, rowH: o0.rowH ?? (o0.rows >= 5 ? 84 : o0.rows === 4 ? 104 : undefined) };
  const rowH = o.rowH ?? 126, head = o.head ?? (st.away ? ["Bags bought", "Sweets given away"] : o.pieces ? ["Sticks", "Squares"] : ["Bags", "Sweets"]);
  const els: Els = [
    ...titleEls(title),
    textEl(COL.bags, HEAD_Y, COL.sweets - COL.bags - 40, 60, head[0], 44, { ...centre, bold: true, colour: LOOK.blue }),
    textEl(COL.sweets, HEAD_Y, COL.end - COL.sweets, 60, head[1], 44, { ...centre, bold: true, colour: LOOK.blue }),
    lineEl(COL.day, ROW_Y, COL.end - COL.day, 0),
    lineEl(COL.sweets - 20, HEAD_Y, 0, ROW_Y + o.rows * rowH - HEAD_Y, { colour: "#cbd5e1" }),
    ...Array.from({ length: o.rows }, (_, i) => dayRow(i, st, i + 1, o)).flat(),
  ];
  const ty = ROW_Y + o.rows * rowH + 12, ts = o.rows + 1;
  els.push(
    textEl(COL.day, ty, 250, 80, o.asked ? "Total" : "Total", 48, { bold: true, middle: true, step: ts }),
    textEl(COL.bags, ty, COL.sweets - COL.bags - 40, 80, o.totals[0], 52, { ...centre, bold: true, colour: LOOK.blue, step: ts }),
    textEl(COL.sweets, ty, COL.end - COL.sweets, 80, o.totals[1], 52, { ...centre, bold: true, colour: LOOK.blue, step: ts }),
  );
  if (o.asked) els.push(textEl(100, ty + 95, 1400, 70, o.asked, 46, { ...centre, colour: LOOK.grey }));
  if (o.final) els.push(maths(100, ty + 90, 1400, 100, o.final, 80, ts + 1, LOOK.blue));
  return makeSlide(id, "teach", title, els, brief);
}

// ---------- 1. the story, one day ----------
const oneDay = makeSlide(`${P}-one-day`, "teach", "Every day I buy a bag and 3 sweets", [
  ...titleEls("Every day I buy a bag and 3 sweets"),
  img(bagImage, 330, 250, 230, 276),
  textEl(580, 330, 110, 120, "+", 120, { ...centre, bold: true, colour: LOOK.grey }),
  ...[0, 1, 2].map((n) => img(sweetImage, 720 + n * 240, 340, 210, 130)),
  textEl(100, 620, 1400, 150, "Every bag has the same number of sweets in it. We do not know how many.", 54, { ...centre, colour: LOOK.blue, step: 1 }),
], "Let pupils say what they see before the caption. The bag is the unknown number: the same in every bag.");

// ---------- 2. how many altogether (the bag opens) ----------
const altogether = makeSlide(`${P}-altogether`, "teach", "How many sweets altogether?", [
  ...titleEls("How many sweets altogether after 4 days?"),
  img(bagImage, 130, 230, 150, 180),
  textEl(300, 250, 1200, 140, "4 bags and 12 sweets", 80, { bold: true, middle: true, colour: LOOK.blue }),
  img(bagWith("6"), 130, 450, 120, 144, 1),
  maths(290, 465, 1200, 110, "4 \\times 6 + 12 = 36", 80, 1),
  img(bagWith("10"), 130, 635, 120, 144, 2),
  maths(290, 650, 1200, 110, "4 \\times 10 + 12 = 52", 80, 2),
  textEl(100, 800, 1400, 80, "The total changes when the bag changes, so we keep the bags as bags.", 44, { ...centre, colour: LOOK.grey, step: 3 }),
], "Open the bag two ways. The answer depends on the bag, so '4 bags and 12 sweets' is the answer we can give.");

// ---------- 3. two ways to give away ----------
function miniRows(x0: number, w: number, st: { perDay: boolean }): Els {
  const els: Els = [];
  const rowH = 118, y0 = 320;
  for (let i = 0; i < 3; i++) {
    const y = y0 + i * rowH;
    els.push(textEl(x0, y + 22, 150, 60, `Day ${i + 1}`, 40, { bold: true, middle: true }), img(bagImage, x0 + 175, y + 8, 80, 96));
    if (st.perDay) for (let n = 0; n < 2; n++) {
      const x = x0 + 330 + n * 120;
      els.push(img(sweetImage, x, y + 28, 90, 56), lineEl(x - 4, y + 20, 98, 72, { colour: "#dc2626", width: 7 }));
    }
    els.push(lineEl(x0, y + rowH, w, 0));
  }
  if (!st.perDay) {
    const y = y0 + 3 * rowH;
    els.push(textEl(x0, y + 22, 170, 60, "At the end", 36, { bold: true, middle: true }));
    for (let n = 0; n < 2; n++) {
      const x = x0 + 330 + n * 120;
      els.push(img(sweetImage, x, y + 28, 90, 56), lineEl(x - 4, y + 20, 98, 72, { colour: "#dc2626", width: 7 }));
    }
  }
  return els;
}
const twoStories = makeSlide(`${P}-two-stories`, "teach", "Two stories, two totals", [
  ...titleEls("Two stories: how many sweets given away?"),
  textEl(60, 175, 700, 60, "Story A: a bag a day, and 2 sweets given away each day", 34, { ...centre, bold: true, colour: LOOK.blue }),
  textEl(840, 175, 700, 60, "Story B: a bag a day, and 2 sweets given away once, at the end", 34, { ...centre, bold: true, colour: LOOK.blue }),
  lineEl(800, 175, 0, 650, { colour: "#cbd5e1" }),
  ...miniRows(60, 700, { perDay: true }),
  ...miniRows(840, 700, { perDay: false }),
  textEl(60, 790, 700, 70, "3 bags, 6 sweets given away", 44, { ...centre, bold: true, colour: LOOK.green, step: 1 }),
  textEl(840, 790, 700, 70, "3 bags, 2 sweets given away", 44, { ...centre, bold: true, colour: LOOK.green, step: 1 }),
], "Same bags, different sweets given away. Ask pupils to say how many bags and how many sweets for each story before the click.");

// ---------- 4. from sweets to algebra ----------
const piecesSlide = (red: boolean) => makeSlide(`${P}-pieces${red ? "-red" : ""}`, "teach", "From sweets to pieces", [
  ...titleEls("From sweets to pieces"),
  img(bagImage, 230, 220, 140, 168),
  lineEl(440, 304, 200, 0, { colour: LOOK.grey, width: 8, arrow: true, step: 1 }),
  stick(780, 205, 200, 1),
  maths(900, 235, 600, 140, "x", 120, 1, LOOK.blue),
  textEl(900, 375, 600, 60, "the unknown: the number in a bag", 40, { colour: LOOK.grey, step: 1 }),
  img(sweetImage, 215, 540, 170, 106),
  lineEl(440, 593, 200, 0, { colour: LOOK.grey, width: 8, arrow: true, step: 2 }),
  unit(750, 563, 60, 2),
  maths(900, 520, 600, 150, "1", 120, 2, LOOK.blue),
  textEl(900, 660, 600, 60, "one sweet", 40, { colour: LOOK.grey, step: 2 }),
  ...(red ? [textEl(100, 780, 1400, 80, "A red square is one sweet given away.", 46, { ...centre, colour: LOOK.grey, step: 3 }), unit(1200, 790, 54, 3, true)] : []),
], "The green stick and yellow square match the real algebra tiles. The length of the stick is the unknown, and we call it x.");

const piecesGrid = gridSlide(`${P}-pieces-grid`, "The same story with pieces", { bags: 1, sweets: 3 },
  { rows: 4, pieces: true, rowH: 104, totals: ["4x", "12"], final: "4x + 12" },
  "Same four days as before, drawn with the stick and squares. Four sticks and twelve squares is 4x + 12.");


// ---------- fading: the story in words, the picture is a scaffold on a click, then the answer ----------
function fadeSlide(id: string, title: string, story: string, o: { st?: Story; rows?: number; days?: number; answer: string; latex?: boolean; pieces?: boolean }, brief: string) {
  const els: Els = [...titleEls(title), textEl(100, 165, 1400, 120, story, 44, { ...centre, bold: true })];
  if (o.st && o.rows) {
    const rh = Math.min(96, Math.floor(384 / o.rows)), g: GridOpts = { rows: o.rows, rowH: rh, oy: 100, totals: ["", ""], pieces: o.pieces };
    const head = o.st.away ? ["Bags bought", "Sweets given away"] : o.pieces ? ["Sticks", "Squares"] : ["Bags", "Sweets"];
    els.push(
      textEl(COL.bags, HEAD_Y + 100, COL.sweets - COL.bags - 40, 60, head[0], 40, { ...centre, bold: true, colour: LOOK.blue, step: 1 }),
      textEl(COL.sweets, HEAD_Y + 100, COL.end - COL.sweets, 60, head[1], 40, { ...centre, bold: true, colour: LOOK.blue, step: 1 }),
      lineEl(COL.day, ROW_Y + 100, COL.end - COL.day, 0, { step: 1 }),
      lineEl(COL.sweets - 20, HEAD_Y + 100, 0, ROW_Y + 100 + o.rows * rh - HEAD_Y - 100, { colour: "#cbd5e1", step: 1 }),
      ...Array.from({ length: o.rows }, (_, i) => dayRow(i, o.st!, 1, g)).flat(),
    );
    const ay = ROW_Y + 100 + o.rows * rh + 14;
    els.push(o.latex ? maths(100, ay, 1400, 100, o.answer, 76, 2, LOOK.green) : textEl(100, ay, 1400, 90, o.answer, 56, { ...centre, bold: true, colour: LOOK.green, step: 2 }));
  } else {
    els.push(o.latex ? maths(100, 420, 1400, 140, o.answer, 100, 1, LOOK.green) : textEl(100, 420, 1400, 140, o.answer, 70, { ...centre, bold: true, colour: LOOK.green, step: 1 }));
  }
  return makeSlide(id, "teach", title, els, brief);
}
const fadeSweets = [
  fadeSlide(`${P}-fade-1`, "Answer on your whiteboard", "Every day I buy 2 bags and 3 sweets. How many bags and how many sweets after 4 days?", { st: { bags: 2, sweets: 3 }, rows: 4, answer: "8 bags and 12 sweets" },
    "Whiteboards first. First click: the picture, only if pupils need it. Second click: the answer."),
  fadeSlide(`${P}-fade-2`, "Answer on your whiteboard", "Every day I buy a bag and 4 sweets. How many bags and how many sweets after 5 days?", { st: { bags: 1, sweets: 4 }, rows: 5, answer: "5 bags and 20 sweets" },
    "Whiteboards first. The picture shows every day as a scaffold."),
  fadeSlide(`${P}-fade-3`, "Answer on your whiteboard", "Every day I buy 3 bags and 2 sweets. How many bags and how many sweets after 6 days?", { answer: "18 bags and 12 sweets" },
    "Words only, no picture. Click for the answer."),
  fadeSlide(`${P}-fade-4`, "Answer on your whiteboard", "Every day I buy a bag, and give away 3 sweets. How many bags bought and sweets given away after 4 days?", { st: { bags: 1, sweets: 3, away: true }, rows: 4, answer: "4 bags bought, 12 sweets given away" },
    "Whiteboards first. The picture shows every day as a scaffold."),
  fadeSlide(`${P}-fade-5`, "Answer on your whiteboard", "Every day I buy 3 bags and give away 2 sweets. How many bags bought and sweets given away after 6 days?", { answer: "18 bags bought, 12 sweets given away" },
    "Words only, no picture. Click for the answer."),
];

// ---------- the unknown, and a letter for it ----------
const unknownBag = makeSlide(`${P}-unknown`, "teach", "What is in the bag?", [
  ...titleEls("What is in the bag?"),
  img(bagImage, 120, 190, 190, 228),
  textEl(350, 230, 1150, 150, "We do not know how many sweets are in it.", 56, { middle: true, colour: LOOK.blue }),
  img(bagWith("6"), 330, 470, 140, 168, 1), img(bagWith("10"), 700, 470, 140, 168, 2), img(bagWith("3"), 1070, 470, 140, 168, 3),
  textEl(100, 690, 1400, 70, "It could be 6. It could be 10. It could be 3.", 48, { ...centre, colour: LOOK.grey, step: 3 }),
  textEl(100, 770, 1400, 90, "A number we do not know is called an unknown.", 56, { ...centre, bold: true, colour: LOOK.blue, step: 4 }),
], "Open the bag three ways. Pupils say what could be inside. The word to land is unknown: a number we do not know.");

const nameIt = makeSlide(`${P}-name-it`, "teach", "A name for the unknown", [
  ...titleEls("A name for the unknown"),
  img(bagImage, 130, 200, 170, 204),
  lineEl(340, 302, 200, 0, { colour: LOOK.grey, width: 8, arrow: true, step: 1 }),
  maths(580, 215, 300, 190, "x", 140, 1, LOOK.blue),
  textEl(100, 440, 1400, 80, "We give the unknown a letter. We will call it x.", 52, { ...centre, bold: true, colour: LOOK.blue, step: 1 }),
  textEl(100, 535, 1400, 70, "x is the number of sweets in one bag. It is the same in every bag.", 42, { ...centre, colour: LOOK.grey, step: 2 }),
  textEl(100, 625, 1400, 70, "We do not need to know what it is to write it down.", 42, { ...centre, colour: LOOK.grey, step: 3 }),
  maths(100, 710, 1400, 110, "4\\text{ bags}=4\\times x=4x", 80, 4, LOOK.blue),
  textEl(100, 820, 1400, 60, "4x means 4 lots of x.", 40, { ...centre, colour: LOOK.grey, step: 4 }),
], "x is the number of sweets in one bag. It could be 6 or 10 or 3 but it is the same in every bag. Say that 4x means 4 lots of x, not 4 and then x.");

const colourLight = makeSlide(`${P}-colour`, "teach", "The colour is not the letter now", [
  ...titleEls("The colour is not the letter now"),
  rect(235, 190, 30, 140, "#2f6fd6", "#1d4fa0"),
  textEl(330, 190, 1170, 140, "Before, the colour told us the letter. A blue piece meant one letter.", 46, { middle: true }),
  lineEl(100, 365, 1400, 0, { colour: "#cbd5e1", step: 1 }),
  stick(250, 400, 200, 1),
  textEl(330, 400, 1170, 200, "Now the stick is green because that is the colour of the real algebra tiles. The length of the stick is the unknown. We call it x.", 46, { middle: true, step: 1 }),
  textEl(100, 650, 1400, 150, "The colour does not name it. The letter x does.", 60, { ...centre, bold: true, colour: LOOK.blue, step: 2 }),
], "Make this explicit: in earlier lessons the colour was the letter. With real algebra tiles the green stick is x, the yellow square is 1 and red is negative; x squared is a different (blue) tile, a big square. The length of the stick is the unknown, and the letter names it.");

// ---------- read the pieces, and draw them ----------
function piecesRow(sticks: number, squares: number, negative: boolean, step: number): Els {
  const ws = sticks * 70 - 40, wq = squares * 94 - 24, gap = sticks && squares ? 90 : 0, x0 = 800 - (ws + gap + wq) / 2, top = 200, h = 210, sq = 70;
  return [
    ...Array.from({ length: sticks }, (_, i) => stick(x0 + 15 + i * 70, top, h, step)),
    ...Array.from({ length: squares }, (_, j) => unit(x0 + ws + gap + j * 94, top + h - sq, sq, step, negative)),
  ];
}
function readDraw(id: string, n: number, mode: "read" | "draw", sticks: number, squares: number, negative: boolean, latex: string, brief: string) {
  return makeSlide(id, "teach", mode === "read" ? `Read the pieces ${n}` : `Draw the pieces ${n}`, [
    ...titleEls(mode === "read" ? `Read the pieces, picture ${n}` : `Draw the pieces, expression ${n}`),
    ...piecesRow(sticks, squares, negative, mode === "read" ? 0 : 1),
    maths(100, 500, 1400, 150, latex, 120, mode === "read" ? 1 : 0, LOOK.blue),
    textEl(100, 700, 1400, 70, mode === "read" ? "Write it on your whiteboard, then click." : "Draw it on your whiteboard, then click.", 36, { ...centre, colour: LOOK.grey }),
  ], brief);
}
const reads = [
  readDraw(`${P}-read-1`, 1, "read", 2, 5, false, "2x+5", "Whiteboards: pupils write the expression from the pieces. Say it in words too: 2 sticks and 5 squares."),
  readDraw(`${P}-read-2`, 2, "read", 4, 2, false, "4x+2", "Whiteboards: 4 sticks and 2 squares."),
  readDraw(`${P}-read-3`, 3, "read", 3, 2, true, "3x-2", "Whiteboards: red squares are taken away, so the 2 is subtracted."),
];
const draws = [
  readDraw(`${P}-draw-1`, 1, "draw", 3, 4, false, "3x+4", "Whiteboards: pupils draw the pieces from the expression. The picture appears on a click."),
  readDraw(`${P}-draw-2`, 2, "draw", 4, 1, true, "4x-1", "Whiteboards: draw 4 sticks and 1 red square."),
];

const openBag = makeSlide(`${P}-open-bag`, "teach", "Open the bag", [
  ...titleEls("Open the bag to check"),
  maths(100, 175, 1400, 130, "4x+12", 110, 0, LOOK.blue),
  img(bagWith("6"), 160, 340, 130, 156, 1),
  maths(330, 355, 1150, 120, "x=6:\\quad 4\\times 6+12=36", 72, 1),
  img(bagWith("10"), 160, 540, 130, 156, 2),
  maths(330, 555, 1150, 120, "x=10:\\quad 4\\times 10+12=52", 72, 2),
  textEl(100, 760, 1400, 90, "One expression. It gives the total for every bag.", 52, { ...centre, bold: true, colour: LOOK.blue, step: 3 }),
], "The same four days as the sweets: 4 bags and 12 sweets is 4x + 12. When the bag is opened, x is a number and the total is a number.");

const fadeAlgebra = [
  fadeSlide(`${P}-fade-x1`, "Say it with x", "Every day I buy 3 bags and 2 sweets. After 4 days, write it with x.", { st: { bags: 3, sweets: 2 }, rows: 4, pieces: true, answer: "12x+8", latex: true },
    "Whiteboards first. The pieces are a scaffold on the first click; the answer is on the second."),
  fadeSlide(`${P}-fade-x2`, "Say it with x", "Every day I buy a bag and 4 sweets. After 6 days, write it with x.", { answer: "6x+24", latex: true },
    "Words only. Click for the answer."),
  fadeSlide(`${P}-fade-x3`, "Say it with x", "Every day I buy 2 bags and give away 3 sweets. After 5 days, write it with x.", { answer: "10x-15", latex: true },
    "Words only. The sweets given away are taken away, so it is 10x − 15."),
];

// ---------- the worksheet: a picture per question, sweets then pieces (printed four to a page) ----------
const nest = (svg: string, x: number, y: number, w: number, h: number) => svg.replace(/^<svg xmlns="[^"]*"/, `<svg x="${x}" y="${y}" width="${w}" height="${h}"`);
const stext = (t: string, x: number, y: number, size = 22, anchor = "start", fill = "#1e293b", weight = 600) =>
  `<text x="${x}" y="${y}" font-family="Segoe UI,Arial,sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${t}</text>`;
const sheetUri = (inner: string) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420"><rect width="560" height="420" fill="#fff"/>${inner}</svg>`);
const storyLines = (lines: string[]) => lines.map((l, i) => stext(l, 46, 30 + i * 28, 22)).join("");
function sweetScene(lines: string[], st: Story, rows: number, ask: string): string {
  const rowH = Math.min(92, Math.floor((420 - 70 - 40 - (lines.length - 1) * 28) / rows)), top = 40 + lines.length * 28, bh = rowH - 10, bw = Math.round(bh * 0.83);
  let g = storyLines(lines) + `<line x1="270" y1="${top}" x2="270" y2="${top + rows * rowH}" stroke="#cbd5e1" stroke-width="2"/>`;
  for (let i = 0; i < rows; i++) {
    const y = top + i * rowH;
    g += stext(`Day ${i + 1}`, 10, y + rowH / 2 + 8, 20) + `<line x1="10" y1="${y + rowH}" x2="550" y2="${y + rowH}" stroke="#cbd5e1" stroke-width="2"/>`;
    for (let n = 0; n < st.bags; n++) g += nest(bagSvg("?"), 90 + n * (bw + 10), y + 5, bw, bh);
    for (let n = 0; n < st.sweets; n++) {
      const x = 290 + n * 66, sh = 38, sw = 60;
      g += nest(sweetSvg, x, y + (rowH - sh) / 2, sw, sh);
      if (st.away) g += `<line x1="${x - 2}" y1="${y + (rowH - sh) / 2 - 4}" x2="${x + sw + 2}" y2="${y + (rowH + sh) / 2 + 4}" stroke="#dc2626" stroke-width="5"/>`;
    }
  }
  return g + stext(ask, 10, 408, 22, "start", "#1d4fa0", 700);
}
function piecesScene(lines: string[], sticks: number, squares: number, negative: boolean, ask: string): string {
  const ws = sticks * 52, wq = squares * 64, gap = sticks && squares ? 50 : 0, x0 = 280 - (ws + gap + wq) / 2;
  let g = storyLines(lines);
  for (let i = 0; i < sticks; i++) g += `<rect x="${x0 + i * 52 + 8}" y="110" width="26" height="170" fill="${GREEN[0]}" stroke="${GREEN[1]}" stroke-width="3"/>`;
  for (let j = 0; j < squares; j++) g += `<rect x="${x0 + ws + gap + j * 64}" y="${280 - 52}" width="52" height="52" fill="${negative ? RED[0] : YELLOW[0]}" stroke="${negative ? RED[1] : YELLOW[1]}" stroke-width="3"/>`;
  return g + stext(ask, 10, 408, 22, "start", "#1d4fa0", 700);
}
const textScene = (lines: string[], ask: string) => storyLines(lines) + stext(ask, 10, 408, 22, "start", "#1d4fa0", 700);
function blankGrid(lines: string[], head: [string, string], rows: number, ask: string): string {
  const top = 40 + lines.length * 28 + 30, rowH = Math.min(70, Math.floor((420 - top - 40) / rows));
  let g = storyLines(lines) + stext(head[0], 160, top - 8, 20, "middle", "#1d4fa0", 700) + stext(head[1], 410, top - 8, 20, "middle", "#1d4fa0", 700)
    + `<line x1="10" y1="${top}" x2="550" y2="${top}" stroke="#94a3b8" stroke-width="2"/><line x1="270" y1="${top - 30}" x2="270" y2="${top + rows * rowH}" stroke="#cbd5e1" stroke-width="2"/>`;
  for (let i = 0; i < rows; i++) g += stext(`Day ${i + 1}`, 10, top + i * rowH + rowH / 2 + 8, 20) + `<line x1="10" y1="${top + (i + 1) * rowH}" x2="550" y2="${top + (i + 1) * rowH}" stroke="#cbd5e1" stroke-width="2"/>`;
  return g + stext(ask, 10, 408, 22, "start", "#1d4fa0", 700);
}
const grid3 = (lines: string[], rows: number, ask: string, away = false) => sheetUri(blankGrid(lines, away ? ["Bags bought", "Sweets given away"] : ["Bags", "Sweets"], rows, ask));
const sheetItems: PictureSheetItem[] = [
  { src: grid3(["Every day I buy a bag and 4 sweets."], 3, "How many after 3 days?"), working: ["3 days of 1 bag: 3 bags", "3 days of 4 sweets: 4 \u00d7 3 = 12 sweets"], answer: "3 bags, 12 sweets", prompt: "___ bags, ___ sweets" },
  { src: grid3(["Every day I buy 2 bags and 3 sweets."], 4, "How many after 4 days?"), working: ["4 days of 2 bags: 2 \u00d7 4 = 8 bags", "4 days of 3 sweets: 3 \u00d7 4 = 12 sweets"], answer: "8 bags, 12 sweets", prompt: "___ bags, ___ sweets" },
  { src: grid3(["Every day I buy a bag and give away", "2 sweets."], 3, "How many after 3 days?", true), working: ["3 days of 1 bag: 3 bags bought", "3 days of 2 sweets: 2 \u00d7 3 = 6 sweets given away"], answer: "3 bags, 6 given away", prompt: "___ bags, ___ given away" },
  { src: sheetUri(textScene(["Every day I buy 3 bags and 1 sweet."], "How many after 5 days?")), working: ["5 days of 3 bags: 3 \u00d7 5 = 15 bags", "5 days of 1 sweet: 5 sweets"], answer: "15 bags, 5 sweets", prompt: "___ bags, ___ sweets" },
  { src: sheetUri(textScene(["Every day I buy 2 bags and give away", "3 sweets."], "How many after 6 days?")), working: ["6 days of 2 bags: 12 bags bought", "6 days of 3 sweets: 3 \u00d7 6 = 18 given away"], answer: "12 bags, 18 given away", prompt: "___ bags, ___ given away" },
  { src: sheetUri(textScene(["Every day I buy 3 bags and give away", "2 sweets."], "How many after 5 days?")), working: ["5 days of 3 bags: 15 bags bought", "5 days of 2 sweets: 2 \u00d7 5 = 10 given away"], answer: "15 bags, 10 given away", prompt: "___ bags, ___ given away" },
  { src: sheetUri(textScene(["John buys a bag every day and gives away", "a sweet. Will buys 2 bags and 2 sweets", "every day."], "How many in total after 4 days?")), working: ["John: 4 bags, 4 sweets given away", "Will: 8 bags, 8 sweets", "Together: 12 bags, 8 \u2212 4 = 4 sweets"], answer: "12 bags, 4 sweets", prompt: "___ bags, ___ sweets" },
  { src: sheetUri(textScene(["John buys 3 bags and 2 sweets every day.", "Will buys 2 bags and a sweet every day."], "How many in total after 5 days?")), working: ["John: 15 bags, 10 sweets", "Will: 10 bags, 5 sweets", "Together: 25 bags, 15 sweets"], answer: "25 bags, 15 sweets", prompt: "___ bags, ___ sweets" },
];
const worksheet = () => {
  const s = S.pictureSheet(`${P}-worksheet`, { title: "Bags and sweets", note: "Questions 1 to 3: fill in the picture grid. Questions 4 to 8: draw if it helps. Give your answer as bags and sweets.", items: sheetItems }, TOOL);
  return { ...s, brief: "Eight authored questions, printed four to an A4 page with a worked answer copy: a blank day-by-day grid to fill in (1 to 3), then questions with room to draw (4 to 6, with 5 and 6 giving away), then two people together (7 with giving away, 8 positive). No tiles.  Answers appear on a click." };
};

// ---------- 5. the bracket ----------
function groupBox(x: number, y: number, negative: boolean, step: number): Els {
  return [
    rect(x, y, 300, 190, "#f8fafc", "#94a3b8", step, { radius: 18 }),
    stick(x + 52, y + 24, 142, step),
    ...[0, 1, 2].map((n) => unit(x + 110 + n * 62, y + 66, 50, step, negative)),
  ];
}
function bracketSlide(id: string, negative: boolean) {
  const m = negative ? "-" : "+";
  return makeSlide(id, "teach", `4(x ${m} 3)`, [
    ...titleEls(negative ? "Four days, with sweets given away" : "Four days in one bracket"),
    ...[0, 1, 2, 3].flatMap((i) => groupBox(110 + i * 345, 175, negative, 1)),
    ...[0, 1, 2, 3].map((i) => maths(110 + i * 345, 372, 300, 70, `x ${m} 3`, 52, 1)),
    maths(100, 470, 1400, 120, `4(x ${m} 3)`, 96, 2),
    maths(100, 595, 1400, 110, `=4\\times x ${m} 4\\times 3`, 76, 3),
    maths(100, 710, 1400, 120, `=4x ${m} 12`, 96, 4, LOOK.blue),
  ], negative ? "Each day: one bag, and 3 sweets given away (red). Four days is four lots of (x − 3)." : "One day is (x + 3). Four days is four lots of it: 4 multiplies everything in the bracket.");
}
const bracketPlus = bracketSlide(`${P}-bracket`, false);

const whichPicture = makeSlide(`${P}-which`, "teach", "Which picture is 4(x + 3)?", [
  ...titleEls("Which picture shows $4(x + 3)$?"),
  textEl(100, 175, 650, 60, "A", 56, { ...centre, bold: true, colour: LOOK.blue }),
  textEl(850, 175, 650, 60, "B", 56, { ...centre, bold: true, colour: LOOK.blue }),
  lineEl(800, 175, 0, 560, { colour: "#cbd5e1" }),
  // A: 4 sticks and 3 squares
  ...[0, 1, 2, 3].map((n) => stick(210 + n * 80, 260, 190)),
  ...[0, 1, 2].map((n) => unit(240 + n * 90, 470, 70)),
  // B: 4 sticks and 12 squares
  ...[0, 1, 2, 3].map((n) => stick(910 + n * 80, 260, 190)),
  ...[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((n) => unit(1230 + n * 76, 260 + r * 76, 62))),
  maths(60, 570, 700, 90, "4x + 3", 64, 1),
  maths(840, 570, 700, 90, "4x + 12", 64, 1),
  textEl(840, 685, 700, 80, "Tick: four lots of $x$ and four lots of 3", 40, { ...centre, colour: LOOK.green, bold: true, step: 2 }),
  textEl(60, 685, 700, 80, "The 3 was only used once", 40, { ...centre, colour: "#9a3412", bold: true, step: 2 }),
  textEl(100, 785, 1400, 80, "Think about the sweets: a bag a day, and 3 sweets every day.", 44, { ...centre, colour: LOOK.grey }),
], "A is the common error 4(x + 3) = 4x + 3. Ask pupils to use the sweets story to decide before the reveal.");

const bracketMinus = bracketSlide(`${P}-bracket-minus`, true);

// ---------- 6. the area model (algebraic: drawn here, because the site's Area model piece takes numbers) ----------
const AX = 470, AY = 330, ROWH = 84, LW = 450, UW = 84;
const areaModel = makeSlide(`${P}-area`, "teach", "Area model", [
  ...titleEls("The four days as an area model"),
  maths(AX, 235, LW, 70, "x", 64, 1, LOOK.blue),
  maths(AX + LW, 235, 3 * UW, 70, "3", 64, 1, LOOK.blue),
  maths(AX - 150, AY, 110, 4 * ROWH, "4", 64, 2, LOOK.blue),
  rect(AX, AY, LW, 4 * ROWH, "#eff6ff", "#2257a3", 3),
  ...[0, 1, 2, 3].map((r) => rect(AX + 14, AY + r * ROWH + 14, LW - 28, ROWH - 28, "#347bd9", "#2257a3", 3, { strokeWidth: 3 })),
  rect(AX + LW, AY, 3 * UW, 4 * ROWH, "#fffbeb", "#b45309", 3),
  ...[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((n) => unit(AX + LW + n * UW + 10, AY + r * ROWH + 10, UW - 20, 3))),
  maths(AX, AY + 4 * ROWH + 15, LW, 90, "4\\times x = 4x", 54, 4),
  maths(AX + LW, AY + 4 * ROWH + 15, 3 * UW + 120, 90, "4\\times 3 = 12", 54, 4),
  maths(100, 800, 1400, 90, "4(x+3) = 4x + 12", 72, 5, LOOK.blue),
], "The same four rows of (x + 3), turned into a rectangle. The x side is drawn long but not to scale.");

// ---------- 7. practice: authored set, recomputed ----------
interface Ex { a: number; b: number; c: number; neg?: boolean; first?: "num" }
/** a(bx + c) written the way the pupil sees it, and its expansion, both computed here from the numbers. */
function expansion({ a, b, c, neg, first }: Ex) {
  const cc = neg ? -c : c;
  const xTerm = a * b, num = a * cc;
  const bx = b === 1 ? "x" : `${b}x`, ax = xTerm === 1 ? "x" : `${xTerm}x`;
  const inside = first ? `${c}+${bx}` : `${bx}${neg ? "-" : "+"}${c}`;
  const answer = first ? `${num}+${ax}` : `${ax}${num < 0 ? "-" : "+"}${Math.abs(num)}`;
  const lines = first
    ? [`${a} \\times ${c} = ${num}`, `${a} \\times ${bx} = ${ax}`, answer]
    : [`${a} \\times ${bx} = ${ax}`, neg ? `${a} \\times (-${c}) = ${num}` : `${a} \\times ${c} = ${num}`, answer];
  const wrong = first ? `${num / a}+${ax}` : `${ax}${neg ? "-" : "+"}${c}`;
  return { question: `${a}(${inside})`, answer, lines, wrong, xTerm, num };
}
const ex = (id: string, e: Ex, reason: string): CuratedQuestion => {
  const r = expansion(e);
  // recompute by a different route: substitute x = 7 into the bracket and the answer
  const x = 7, lhs = e.a * (e.b * x + (e.neg ? -e.c : e.c)), rhs = r.xTerm * x + r.num;
  if (lhs !== rhs) throw new Error(`${id}: ${r.question} does not expand to ${r.answer}`);
  if (r.wrong === r.answer) throw new Error(`${id}: the wrong method gives the right answer`);
  return Q.open(id, TOOL, "level1", `Expand $${r.question}$`, `$${r.answer}$`, r.lines.map((l) => `$${l}$`), [{ response: `$${r.wrong}$`, reasoning: reason }]);
};
const practice: CuratedQuestion[] = [
  ex("esb-q1", { a: 2, b: 1, c: 5 }, "Only the x was multiplied: the 5 is in the bracket too."),
  ex("esb-q2", { a: 6, b: 1, c: 8 }, "Only the x was multiplied: the 8 is in the bracket too."),
  ex("esb-q3", { a: 7, b: 2, c: 1 }, "The 2x was multiplied but the 1 was left alone."),
  ex("esb-q4", { a: 8, b: 1, c: 9, first: "num" }, "Only the x was multiplied: the 9 is in the bracket too."),
  ex("esb-q5", { a: 5, b: 1, c: 6, neg: true }, "The minus 6 was left alone, so it is still 6 and not 30."),
  ex("esb-q6", { a: 9, b: 2, c: 5, neg: true }, "The 2x was multiplied but the 5 was left alone."),
];
const exit: CuratedQuestion[] = [
  ex("esb-e1", { a: 10, b: 1, c: 6 }, "Only the x was multiplied."),
  ex("esb-e2", { a: 11, b: 1, c: 2, neg: true }, "The minus 2 was left alone."),
  Q.open("esb-e3", TOOL, "level1", "Sam says $7(x+5) = 7x+5$. What has Sam forgotten to do?", "Multiply the 5 by 7: $7x+35$",
    ["$7 \\times x = 7x$", "$7 \\times 5 = 35$", "$7x + 35$"], [{ response: "$7x+5$", reasoning: "Sam multiplied the x but not the 5: the 7 multiplies everything in the bracket." }]),
];

const grid = gridSlide;

/** Lesson 1: bags and sweets (positive stories only), then the first step into the pieces. */
export const part1 = () => ({
  id: ID, title: "Expanding single brackets 1: bags and sweets", strand: "Algebra", questionVersion: 2,
  summary: "Lesson 1 of 2. Bags and loose sweets in a day-by-day grid, giving sweets away, whiteboards with the picture faded out, then the bag becomes an unknown called x, a green stick and a yellow square, with reading and drawing the pieces and a worksheet.",
  tool: TOOL,
  slides: [
    S.title(`${P}-title`, "Bags and sweets", "Expanding brackets, lesson 1"),
    S.objective(`${P}-objective`, "Say how many bags and how many sweets are bought or given away after several days, and start to draw them with pieces.", ["Say bags and sweets as two separate amounts, including sweets given away", "Know why we cannot give one number for the total", "Say that the number in a bag is an unknown and call it x", "Read and draw pieces: a stick is x, a square is 1"]),
    S.divider(`${P}-div-sweets`, "Bags and sweets", "No letters yet"),
    oneDay,
    grid(`${P}-grid-build`, "Every day: a bag and 3 sweets", { bags: 1, sweets: 3 }, { rows: 4, totals: ["4 bags", "12 sweets"] },
      "Each day appears on a click. Pupils say the bags and the sweets for each day before the next click."),
    grid(`${P}-grid-wb1`, "Every day: 2 bags and 1 sweet", { bags: 2, sweets: 1 }, { rows: 3, totals: ["6 bags", "3 sweets"], asked: "How many bags and how many sweets after 3 days?" },
      "Whiteboards: two numbers, bags and sweets."),
    grid(`${P}-grid-wb2`, "Every day: a bag and 5 sweets", { bags: 1, sweets: 5 }, { rows: 5, totals: ["5 bags", "25 sweets"], asked: "How many bags and how many sweets after 5 days?" },
      "Whiteboards: every day is shown."),
    grid(`${P}-grid-wb3`, "Every day: 3 bags and 2 sweets", { bags: 3, sweets: 2 }, { rows: 4, totals: ["12 bags", "8 sweets"], asked: "How many bags and how many sweets after 4 days?" },
      "Whiteboards: every day is shown."),
    altogether,
    S.divider(`${P}-div-away`, "Giving sweets away", "After the bags and sweets we buy"),
    grid(`${P}-grid-away`, "Every day: a bag, and 2 sweets given away", { bags: 1, sweets: 2, away: true }, { rows: 3, totals: ["3 bags", "6 sweets given away"] },
      "Giving away comes after the positive stories. Say bags bought and sweets given away."),
    grid(`${P}-grid-away-wb`, "Every day: 2 bags, and 1 sweet given away", { bags: 2, sweets: 1, away: true },
      { rows: 5, totals: ["10 bags", "5 sweets given away"], asked: "How many bags bought and sweets given away after 5 days?" }, "Whiteboards: every day is shown."),
    twoStories,
    S.divider(`${P}-div-fade`, "Without the picture", "Try it first. The picture is there if you need it"),
    ...fadeSweets,
    S.divider(`${P}-div-algebra`, "From sweets to pieces", "The bag is a number we do not know"),
    unknownBag,
    nameIt,
    colourLight,
    piecesSlide(true),
    piecesGrid,
    S.divider(`${P}-div-read`, "Reading and drawing pieces", "Pieces to expression, expression to pieces"),
    ...reads,
    ...draws,
    openBag,
    ...fadeAlgebra,
    S.divider(`${P}-div-sheet`, "Worksheet"),
    worksheet(),
    S.summary(`${P}-summary`, "Bags and sweets", ["Every bag has the same number of sweets. We do not know how many.", "A number we do not know is an unknown. We give it a letter: x.", "A green stick is x, a yellow square is 1, a red square is taken away. The colour matches the tiles; the letter names the unknown.", "4 bags and 12 sweets is 4x + 12."]),
  ],
});

/** Lesson 2: giving away, the bracket, the area model and practice. Dividers are the pick-up points. */
export const part2 = () => ({
  id: `${ID}-2`, title: "Expanding single brackets 2: the bracket", strand: "Algebra", questionVersion: 2,
  summary: "Lesson 2 of 2. Giving sweets away, 4(x + 3) with sticks and squares, which picture shows it, 4(x − 3), the area model and practice. The dividers are the pick-up points.",
  tool: TOOL,
  slides: [
    S.title(`${P}2-title`, "Expanding single brackets", "Lesson 2"),
    S.objective(`${P}2-objective`, "Expand a single bracket.", ["Show 4(x + 3) with pieces and an area model", "Expand brackets with positive and negative terms"]),
    S.divider(`${P}2-div-recap`, "Back to the sweets", "Bags, sweets and a few given away"),
    grid(`${P}2-recap`, "Every day: a bag and 2 sweets", { bags: 1, sweets: 2 }, { rows: 5, totals: ["5 bags", "10 sweets"], asked: "How many bags and how many sweets after 5 days?" },
      "Quick retrieval from lesson 1."),
    grid(`${P}2-recap-away`, "Every day: 3 bags, and 1 sweet given away", { bags: 3, sweets: 1, away: true }, { rows: 4, totals: ["12 bags", "4 sweets given away"], asked: "How many bags bought and sweets given away after 4 days?" },
      "Quick retrieval from lesson 1: giving away."),
    S.divider(`${P}2-div-bracket`, "The bracket", "One day is a bracket"),
    piecesGrid,
    bracketPlus,
    whichPicture,
    bracketMinus,
    areaModel,
    S.divider(`${P}2-div-practice`, "Practice"),
    S.deliberate(`${P}2-set`, "Expand the bracket", practice, "Six questions climbing one step at a time: positive, bigger multiplier, a coefficient on x, the number first, then negatives. Each wrong answer is the result of multiplying only the first term."),
    S.general(`${P}2-general`, "Whiteboards", TOOL, { sub: "expand", level: "level1", dropdown: "grid" }, 7),
    S.book(`${P}2-book`, "Book work", TOOL, { sub: "expand", level: "level1" }, 12, 3, 11),
    S.exitRows(`${P}2-exit`, exit, "Work on your own."),
    S.summary(`${P}2-summary`, "Expanding a single bracket", ["The number outside multiplies everything inside.", "Bags are the x-terms, single sweets are the numbers.", "A negative number inside gives a negative answer."]),
  ],
});

export default part1;

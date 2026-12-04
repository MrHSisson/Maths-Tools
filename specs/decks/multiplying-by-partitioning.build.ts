// Build script for "Multiplying by partitioning" (lesson 1 of the multiplication sequence; plan: specs/decks/multiplying-by-partitioning.md).
//   npm run deck -- looks specs/decks/multiplying-by-partitioning.build.ts      the look card (the repo is untouched)
//   npm run deck -- build specs/decks/multiplying-by-partitioning.build.ts --replace
// Needs the area model and number line slide pieces (src/decks/AreaModel.tsx, NumberLine.tsx) on main before the deck looks right on the live site.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LOOK, Q, S, assertCentred, assertFreshNumbers, makeSlide, textEl, titleEls, repeatedJumps } from "/src/decks/builder";
import type { CuratedQuestion, Slide } from "/src/decks/types";

const ID = "multiplying-by-partitioning";
const P = "mbp";
const T = ID;
const { grey, blue } = LOOK;
const t = textEl;
const PURPLE = "#7c3aed", BLUE_ARC = "#1d4ed8", PINK = "#be185d";

// ---------- the maths: every answer is computed, then asserted against the plan ----------
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
/** 214 -> [200, 10, 4]: the place-value parts, biggest first, zeros left out. */
const parts = (n: number) => String(n).split("").map((d, i, a) => Number(d) * 10 ** (a.length - 1 - i)).filter((x) => x > 0);
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** The grid working for a × b (the first number down the side, the second across the top): every box, then the boxes added. */
function gridWorking(a: number, b: number): { lines: string[]; answer: number } {
  const down = parts(a), across = parts(b);
  const boxes = down.flatMap((d) => across.map((c) => ({ d, c, v: d * c })));
  const answer = sum(boxes.map((x) => x.v));
  must(answer === a * b, `${a} x ${b}`);
  return {
    answer,
    lines: [
      `Split ${a} into $${down.join(" + ")}$ and ${b} into $${across.join(" + ")}$.`,
      ...boxes.map((x) => `$${x.d} \\times ${x.c} = ${x.v}$`),
      `Add the boxes: $${boxes.map((x) => x.v).join(" + ")} = ${answer}$`,
    ],
  };
}

// ---------- the questions ----------
/** Whiteboard: write a (one digit) × b (two or three digits) as multiplications added together: the partition, not the answer. */
function partitionQ(id: string, a: number, b: number, help: boolean): CuratedQuestion {
  const ps = parts(b);
  const answer = ps.map((p) => `${a} \\times ${p}`).join(" + ");
  must(sum(ps) === b, `partition of ${b}`);
  const lines = [`Partition $${a} \\times ${b}$.`];
  if (help) lines.push(`$${a} \\times ${b} = ${a} \\times ${ps[0]} + ${a} \\times \\Box$`);
  assertCentred(lines, `partition ${a} x ${b}`);
  return {
    ...Q.open(id, T, "level1", lines[0], `$${answer}$`, [
      `Split $${b}$ into $${ps.join(" + ")}$.`,
      `$${a} \\times ${b} = ${a} \\times (${ps.join(" + ")})$`,
      `$= ${answer}$`,
    ]),
    title: `Partition $${a} \\times ${b}$`, question: lines, rationale: "Split the larger number into its place-value parts, then multiply the single digit by each part.",
  };
}

/** Whiteboard: a two-digit × two-digit product with a grid. `help` writes the two partitions. */
function gridWbQ(id: string, a: number, b: number, help: boolean): CuratedQuestion {
  const w = gridWorking(a, b);
  const lines = [`Use a grid to work out $${a} \\times ${b}$.`];
  if (help) lines.push(`$${a} = ${parts(a).join(" + ")}$ and $${b} = ${parts(b).join(" + ")}$`);
  assertCentred(lines, `grid ${a} x ${b}`);
  return {
    ...Q.open(id, T, "level1", lines[0], `$${w.answer}$`, w.lines),
    title: `Grid $${a} \\times ${b}$`, question: lines, rationale: "Split both numbers into place value, multiply each pair of parts in a grid, then add the boxes.",
  };
}

/** Book work: plain numbers, worked in a grid. */
function bookQ(id: string, a: number, b: number): CuratedQuestion {
  const w = gridWorking(a, b);
  return {
    ...Q.open(id, T, "level1", `$${a} \\times ${b}$`, `$${w.answer}$`, w.lines),
    title: `$${a} \\times ${b}$`, question: [`$${a} \\times ${b}$`], rationale: "Split both numbers into place value, multiply each pair of parts in a grid, then add the boxes.",
  };
}

const partitions = [partitionQ(`${P}-p1`, 7, 52, false), partitionQ(`${P}-p2`, 5, 43, false), partitionQ(`${P}-p3`, 8, 247, false), partitionQ(`${P}-p4`, 6, 305, false)];
must(partitions.map((q) => q.answer[0]).join("|") === "$7 \\times 50 + 7 \\times 2$|$5 \\times 40 + 5 \\times 3$|$8 \\times 200 + 8 \\times 40 + 8 \\times 7$|$6 \\times 300 + 6 \\times 5$", "partitions");
const gridWbs = [gridWbQ(`${P}-g1`, 11, 35, false), gridWbQ(`${P}-g2`, 25, 34, false), gridWbQ(`${P}-g3`, 47, 38, false)];
must(gridWbs.map((q) => q.answer[0]).join() === "$385$,$850$,$1786$", "grid whiteboards");
const book = [bookQ(`${P}-b1`, 7, 26), bookQ(`${P}-b2`, 24, 15), bookQ(`${P}-b3`, 32, 27), bookQ(`${P}-b4`, 45, 36), bookQ(`${P}-b5`, 19, 53), bookQ(`${P}-b6`, 214, 16)];
must(book.map((q) => q.answer[0]).join() === "$182$,$360$,$864$,$1620$,$1007$,$3424$", "book answers");
const guided = { across: [10, 8], down: [20, 3] };   // 23 × 18, filled in by the class
must(sum(guided.across) * sum(guided.down) === 414, "23 x 18");
must(sum(parts(325)) * sum(parts(13)) === 4225 && sum(parts(253)) * sum(parts(14)) === 3542 && [74, 358, 406].every((n) => sum(parts(n)) === n), "13 x 325 and the place-value rows");
must(9 * 42 === 378 && 9 * 40 + 9 * 2 === 378 && 9 * 40 + 2 === 362, "the try-it error");
must(12 * 21 === 252 && 10 * 21 + 2 * 21 === 252 && 10 * 20 + 10 * 1 + 2 * 20 + 2 * 1 === 252, "12 x 21");

assertFreshNumbers({
  worked: [3, 31, 12, 21, 10, 20, 2, 1, 9, 40, 13, 325, 74, 358, 406, 14, 253, 200, 50, 4],
  sections: { partitions, "grid whiteboards": [...gridWbs, bookQ("x-guided", 23, 18)], "book work": book },
});

// ---------- the slides ----------
const B = (x: string) => `\\textcolor{#1d4ed8}{${x}}`, V = (x: string) => `\\textcolor{#7c3aed}{${x}}`;   // the two middle parts, blue and purple
/** A worked chain of maths lines: each row is one click (the first is there when the slide opens). `ys` places the rows (a gap groups them). */
const chain = (id: string, title: string, rows: string[], brief: string, ys?: number[]): Slide =>
  makeSlide(id, "teach", title, [
    ...titleEls(title),
    ...rows.flatMap((row, i) => row.split("\n").map((r, j) => t(100, (ys?.[i] ?? 250 + i * 130) + j * 105, 1400, 110, r, 64, { align: "center", middle: true, ...(i > 0 ? { step: i } : {}), ...(i === rows.length - 1 && i > 0 && !r.includes("textcolor") ? { bold: true, colour: blue } : {}) }))),
  ], brief);

const checkpointPng = `data:image/png;base64,${readFileSync(join(process.cwd(), "specs/decks/_assets/stories-checkpoint.png")).toString("base64")}`;
const stories = makeSlide(`${P}-stories`, "teach", "Stories", [
  { kind: "image", x: 10, y: 5, w: 1580, h: 890, src: checkpointPng },
], "The checkpoint as a picture, as supplied. Pupils write a story for each calculation, share in pairs, and two or three contrasting ones are shown. Discussion only: the question of whether 12 × 3 and 3 × 12 are the same story is left open and picked up again in the summary.");

const meaning = makeSlide(`${P}-meaning`, "teach", "What does a × b mean?", [
  ...titleEls("What does $a \\times b$ mean?"),
  t(100, 250, 1400, 140, "$a \\times b$ means $a$ lots of $b$", 84, { bold: true, align: "center", middle: true }),
  t(100, 470, 1400, 100, "$12 \\times 3$ is $12$ lots of $3$", 64, { align: "center", middle: true, step: 1 }),
  t(100, 610, 1400, 100, "$3 \\times 12$ is $3$ lots of $12$", 64, { align: "center", middle: true, step: 2 }),
], "The one place the convention is stated. The number lines that follow show it.");

/** The discussion slide: the prompt and key point on the left, a fresh error to correct on the right (not the question already answered on the left). */
const nameIt = makeSlide(`${P}-name-it`, "discussion", "Discuss", [
  t(100, 100, 660, 50, "DISCUSS", 30, { bold: true, colour: PINK }),
  t(100, 170, 660, 300, "$3 \\times (30 + 1) = 3 \\times 30 + 3 \\times 1$. A pupil writes $3 \\times (30 + 1) = 90 + 1$. What went wrong?", 48),
  { kind: "line", x: 800, y: 100, w: 0, h: 720, colour: "#e2e8f0", width: 4 },
  t(100, 520, 660, 50, "KEY POINT", 30, { bold: true, colour: grey, step: 1 }),
  t(100, 580, 660, 260, "$3 \\times 31$ is $3 \\times 30$ and $3 \\times 1$. Every part is multiplied, not just the first.", 44, { bold: true, step: 1 }),
  t(860, 100, 640, 50, "TRY IT", 30, { bold: true, colour: grey, step: 2 }),
  t(860, 170, 640, 300, "A pupil writes $9 \\times (40 + 2) = 360 + 2$. Write it correctly.", 48, { step: 2 }),
  t(860, 520, 640, 50, "ANSWER", 30, { bold: true, colour: grey, step: 3 }),
  t(860, 580, 640, 260, "$9 \\times 40 + 9 \\times 2 = 360 + 18 = 378$", 48, { bold: true, colour: blue, step: 3 }),
], "Left: the error and why. Right: a fresh error to correct, so the class applies the key point rather than hearing the answer again.");

/** 12 × 21 on the number line: ten jumps on the first click, two on the second, with the two products and the total under it. */
const nlJumps = [
  ...repeatedJumps(21, 10).map((j) => ({ ...j, click: 1 })),
  ...repeatedJumps(21, 2).map((j) => ({ from: j.from + 210, to: j.to + 210, tone: "b" as const, click: 2 })),
];
must(nlJumps[nlJumps.length - 1].to === 252, "number line end");
const splitLine = makeSlide(`${P}-nl-12x21`, "teach", "Number line: 12 × 21", [
  ...titleEls("Number line: 12 × 21"),
  { kind: "numberLine", x: 50, y: 180, w: 1500, h: 470, jumps: nlJumps, fill: "filled", staged: true },
  t(100, 670, 700, 100, "$10 \\times 21 = 210$", 60, { bold: true, colour: BLUE_ARC, align: "center", middle: true, step: 1 }),
  t(800, 670, 700, 100, "$2 \\times 21 = 42$", 60, { bold: true, colour: PURPLE, align: "center", middle: true, step: 2 }),
  t(100, 780, 1400, 100, "$12 \\times 21 = 210 + 42 = 252$", 64, { bold: true, align: "center", middle: true, step: 3 }),
], "Ten jumps of 21 on the first click, then two more on the second. Ask why 12 jumps can be split as 10 and 2.");

const slides: Slide[] = [
  S.title(`${P}-title`, "Multiplication", "Partitioning, and the grid method"),
  S.objective(`${P}-objective`, "Use partitioning and a grid to multiply a number by a number with more than one digit.", [
    "Say what $a \\times b$ means",
    "Split a number without changing the total",
    "Use a grid to multiply, then add the boxes",
  ]),
  stories,
  meaning,
  S.numberLine(`${P}-nl-12x3`, "Number line: 12 × 3", repeatedJumps(3, 12), "12 × 3 = 36"),
  S.numberLine(`${P}-nl-3x12`, "Number line: 3 × 12", repeatedJumps(12, 3), "3 × 12 = 36"),

  S.board(`${P}-place-value`, "Partitioning: place value", "Split each number by place value.", {
    head: ["Number", "Hundreds", "Tens", "Ones", "Partition"], given: 1,
    rows: [["$74$", "$0$", "$7$", "$4$", "$70 + 4$"], ["$358$", "$3$", "$5$", "$8$", "$300 + 50 + 8$"], ["$406$", "$4$", "$0$", "$6$", "$400 + 6$"]],
  }),
  chain(`${P}-chain-3x31`, "Partitioning: 3 × 31", [
    "$3 \\times 31 = 31 + 31 + 31$",
    "$= (30 + 1) + (30 + 1) + (30 + 1)$",
    "$= 30 + 30 + 30 + 1 + 1 + 1$",
    "$= 3 \\times 30 + 3 \\times 1$",
    "$= 90 + 3 = 93$",
  ], "Maths only; talk through each step. Does splitting change the total? Why can the 30s be moved together?"),
  nameIt,
  S.whiteboard(`${P}-partitions`, "Partitioning", partitions, "Write the multiplication as a partition; the answer is not asked for. No scaffolding. The 3-digit question needs three terms; 6 × 305 has a zero in the tens, so there are only two.", {}),

  splitLine,
  chain(`${P}-chain-12x21`, "Partitioning: 12 × 21", [
    `$12 \\times 21 = ${B("(10 \\times 21)")} + ${V("(2 \\times 21)")}$`,
    `$${B("10 \\times 21 = (10 \\times 20) + (10 \\times 1)")}$`,
    `$${V("2 \\times 21 = (2 \\times 20) + (2 \\times 1)")}$`,
    `$12 \\times 21 = ${B("(10 \\times 20) + (10 \\times 1)")} + ${V("(2 \\times 20) + (2 \\times 1)")}$`,
  ], "Partition the 12 first (blue is the 10 lots, purple the 2 lots), then each product on its own line, then all four pieces together.", [250, 400, 520, 700]),

  makeSlide(`${P}-arrange`, "teach", "Partitioning: four pieces", [
    ...titleEls("Partitioning: four pieces"),
    ...["$10 \\times 20$", "$10 \\times 1$", "$2 \\times 20$", "$2 \\times 1$"].map((s, i) => t(300 + (i % 2) * 560, 250 + Math.floor(i / 2) * 150, 500, 110, s, 72, { bold: true, align: "center", middle: true })),
    t(100, 600, 1400, 190, "How could we arrange these four pieces so that we can see all of them at once?", 56, { align: "center", middle: true, step: 1 }),
  ], "Let pupils suggest arrangements before the grid appears on the next slide."),
  S.areaModel(`${P}-grid-12x21`, "Grid method: 12 × 21", [20, 1], [10, 2], "filled", true),
  S.areaModel(`${P}-grid-23x18`, "Grid method: 23 × 18", guided.across, guided.down, "filled", true),
  chain(`${P}-chain-14x253`, "Partitioning: 14 × 253", [
    "$14 \\times 253 = (14 \\times 200) + (14 \\times 50) + (14 \\times 3)$",
    `$14 \\times 200 = ${B("(10 \\times 200)")} + ${V("(4 \\times 200)")}$`,
    `$14 \\times 50 = ${B("(10 \\times 50)")} + ${V("(4 \\times 50)")}$`,
    `$14 \\times 3 = ${B("(10 \\times 3)")} + ${V("(4 \\times 3)")}$`,
    `$14 \\times 253 = ${B("(10 \\times 200)")} + ${V("(4 \\times 200)")} + ${B("(10 \\times 50)")}$\n$\\quad + ${V("(4 \\times 50)")} + ${B("(10 \\times 3)")} + ${V("(4 \\times 3)")}$`,
  ], "Partition the 253 into three, then split the 14 inside each product (blue is the 10, purple the 4), then all six pieces together.", [190, 300, 400, 500, 610]),
  S.areaModel(`${P}-grid-14x253`, "Grid method: 14 × 253", [200, 50, 3], [10, 4], "filled", true),
  S.areaModel(`${P}-grid-13x325`, "Grid method: 13 × 325", [300, 20, 5], [10, 3], "filled", true),
  S.whiteboard(`${P}-grid-whiteboards`, "Grid method", gridWbs, "Whiteboards before the book work: 11 × 35 with the partitions written, then 25 × 34 and 47 × 38 with none (47 × 38 has carries when the boxes are added).", {}),

  S.plainBook(`${P}-book`, book, 3, "Use a grid to work out each one.", "Grid method"),

  S.summary(`${P}-summary`, "Summary", [
    "Split a number without changing the total: $3 \\times 31 = 3 \\times 30 + 3 \\times 1$.",
    "Split both numbers and every part meets every part.",
    "A grid shows all the parts of the multiplication at once.",
    "Add the boxes for the answer. It is also the area of the rectangle.",
    "Back to the start: are $12 \\times 3$ and $3 \\times 12$ the same story?",
  ]),
];

export default () => ({
  id: ID, title: "Multiplying by partitioning", summary: "Multiplication split into parts, building to the grid method. Lesson 1 for a Year 7 top set, no calculators.",
  pitch: "upper" as const, slides,
});

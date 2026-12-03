// Build script for "Multiplying by partitioning" (lesson 1 of the multiplication sequence; plan: specs/decks/multiplying-by-partitioning.md).
//   npm run deck -- looks specs/decks/multiplying-by-partitioning.build.ts      the look card (the repo is untouched)
//   npm run deck -- build specs/decks/multiplying-by-partitioning.build.ts      only after Harry says yes to the look card
// Needs the area model and number line slide pieces (src/decks/AreaModel.tsx, NumberLine.tsx) on main before the deck is pushed.
import { LOOK, Q, S, assertCentred, assertFreshNumbers, makeSlide, textEl, titleEls, repeatedJumps } from "/src/decks/builder";
import type { CuratedQuestion, Slide } from "/src/decks/types";

const ID = "multiplying-by-partitioning";
const P = "mbp";
const T = ID;
const { grey, blue } = LOOK;
const t = textEl;

// ---------- the maths: every answer is computed, then asserted against the plan ----------
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
/** 214 -> [200, 10, 4]: the place-value parts, biggest first, zeros left out. */
const parts = (n: number) => String(n).split("").map((d, i, a) => Number(d) * 10 ** (a.length - 1 - i)).filter((x) => x > 0);
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** The grid working for a × b (a lots of b: the side is a, the top is b): every box, then the boxes added. */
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
/** Whiteboard: a lots of b by splitting each lot (the lot size) into tens and ones. `help`: a partly written line, or nothing. */
function lotsQ(id: string, a: number, b: number, help: boolean): CuratedQuestion {
  const [tens, ones] = [Math.floor(b / 10) * 10, b % 10];
  const answer = a * tens + a * ones;
  must(answer === a * b, `${a} lots of ${b}`);
  const lines = [`Work out $${a}$ lots of $${b}$.`];
  if (help) lines.push(`$${a} \\times ${b} = ${a} \\times ${tens} + ${a} \\times \\Box$`);
  assertCentred(lines, `${a} lots of ${b}`);
  return {
    ...Q.open(id, T, "level1", lines[0], `$${answer}$`, [
      `$${a} \\times ${b} = ${a} \\times ${tens} + ${a} \\times ${ones}$`,
      `$${a * tens} + ${a * ones}$`,
      `$${answer}$`,
    ]),
    title: `$${a}$ lots of $${b}$`, question: lines, rationale: "Split each lot, multiply each part by the number of lots, then add.",
  };
}

/** Book work: plain numbers, `a × b` read as a lots of b, worked in a grid. */
function bookQ(id: string, a: number, b: number): CuratedQuestion {
  const w = gridWorking(a, b);
  return {
    ...Q.open(id, T, "level1", `$${a} \\times ${b}$`, `$${w.answer}$`, w.lines),
    title: `$${a} \\times ${b}$`, question: [`$${a} \\times ${b}$`], rationale: "Split both numbers into place value, multiply each pair of parts in a grid, then add the boxes.",
  };
}

const whiteboards = [lotsQ(`${P}-w1`, 4, 52, true), lotsQ(`${P}-w2`, 5, 43, false), lotsQ(`${P}-w3`, 6, 38, false)];
must(whiteboards.map((q) => q.answer[0]).join() === "$208$,$215$,$228$", "whiteboard answers");
const book = [bookQ(`${P}-b1`, 7, 26), bookQ(`${P}-b2`, 24, 15), bookQ(`${P}-b3`, 32, 27), bookQ(`${P}-b4`, 45, 36), bookQ(`${P}-b5`, 18, 53), bookQ(`${P}-b6`, 214, 16)];
must(book.map((q) => q.answer[0]).join() === "$182$,$360$,$864$,$1620$,$954$,$3424$", "book answers");
const gridQ = { across: [10, 4], down: [20, 3] };   // 23 lots of 14
must(sum(gridQ.across) * sum(gridQ.down) === 322, "23 x 14");

assertFreshNumbers({
  worked: [3, 31, 12, 21, 10, 20, 2, 1],
  sections: { "split the lot": [...whiteboards, bookQ("x-grid-1", 23, 14)], "book work": book },
});

// ---------- the slides ----------
/** A worked chain: each row is one click (the first is there when the slide opens). Prose is outside the dollar signs. */
const chain = (id: string, title: string, subtitle: string, rows: string[], brief: string): Slide =>
  makeSlide(id, "teach", title, [
    ...titleEls(title, subtitle),
    ...rows.map((r, i) => t(100, 260 + i * 120, 1400, 100, r, 60, { align: "center", middle: true, ...(i > 0 ? { step: i } : {}), ...(i === rows.length - 1 && i > 0 ? { bold: true, colour: blue } : {}) })),
  ], brief);

const stories = makeSlide(`${P}-stories`, "teach", "Stories", [
  ...titleEls("Stories"),
  t(100, 190, 1400, 80, "A story that fits the calculation $12 + 3$ is:", 46),
  t(160, 280, 1340, 150, "Carol has 12 biscuits and Richard has 3 biscuits.\nAltogether Carol and Richard have $12 + 3$ biscuits.", 44, { colour: grey }),
  t(100, 470, 1400, 70, "Write a story that fits each calculation:", 50, { bold: true, step: 1 }),
  ...["a)  $12 \\times 3$", "b)  $3 \\times 12$"].map((s, i) => t(200, 570 + i * 110, 1200, 100, s, 72, { bold: true, step: 1 })),
], "Pupils write a story for each, share in pairs, and two or three contrasting ones are shown. Discussion only: do not settle whether the two are the same story. That question is picked up again in the summary.");

const meaning = makeSlide(`${P}-meaning`, "teach", "What does $a \\times b$ mean?", [
  ...titleEls("What does $a \\times b$ mean?"),
  t(100, 250, 1400, 140, "$a \\times b$ means $a$ lots of $b$", 84, { bold: true, align: "center", middle: true }),
  t(100, 470, 1400, 100, "$12 \\times 3$ is $12$ lots of $3$", 64, { align: "center", middle: true, step: 1 }),
  t(100, 610, 1400, 100, "$3 \\times 12$ is $3$ lots of $12$", 64, { align: "center", middle: true, step: 2 }),
], "Fix the convention before the number lines. The same total can come from different stories.");

const checkMul = (a: number, b: number) => must(a * b === 36, `${a} x ${b}`);
checkMul(12, 3); checkMul(3, 12);

const slides: Slide[] = [
  S.title(`${P}-title`, "Multiplication: lots of", "Splitting numbers to multiply"),
  S.objective(`${P}-objective`, "Use partitioning and a grid to multiply a number by a number with more than one digit.", [
    "Explain $a \\times b$ as $a$ lots of $b$",
    "Split a lot, or the number of lots, without changing the total",
    "Use a grid to multiply and add the boxes",
  ]),
  stories,
  meaning,
  S.numberLine(`${P}-nl-12x3`, "12 lots of 3", repeatedJumps(3, 12), "12 × 3 = 36"),
  S.numberLine(`${P}-nl-3x12`, "3 lots of 12", repeatedJumps(12, 3), "3 × 12 = 36"),

  chain(`${P}-chain-3x31`, "3 lots of 31", "Split each lot, then regroup.", [
    "$3 \\times 31 = 31 + 31 + 31$",
    "Split each 31: $(30 + 1) + (30 + 1) + (30 + 1)$",
    "Move the 30s together: $30 + 30 + 30 + 1 + 1 + 1$",
    "$3 \\times 30 + 3 \\times 1$",
    "$90 + 3 = 93$",
  ], "Ask: does splitting change the total? Why am I allowed to move the 30s together?"),
  S.discuss(`${P}-name-it`, "$3 \\times (30 + 1) = 3 \\times 30 + 3 \\times 1$. A pupil writes $3 \\times (30 + 1) = 90 + 1$. What went wrong?",
    "$3$ lots of $31$ means $3$ lots of $30$ and $3$ lots of $1$. Every lot is split, not just the first.",
    "How many lots of $1$ should there be? What is the correct total?", "93"),
  S.whiteboard(`${P}-whiteboards`, "Split each lot", whiteboards, "Three whiteboards, help fading: a partly written line, then nothing. The traps are 4 × 50 + 2 (forgetting 4 lots of 2) and 6 × 30 + 8 (188 not 228).", { }),

  S.numberLine(`${P}-nl-12x21`, "12 lots is 10 lots and 2 more", [...repeatedJumps(21, 10), ...repeatedJumps(21, 2).map((j) => ({ from: j.from + 210, to: j.to + 210, tone: "b" as const }))], "10 lots of 21, then 2 more lots"),
  chain(`${P}-chain-12x21`, "12 lots of 21", "Split the lot, then split the number of lots.", [
    "$12 \\times 21$ is 12 lots of 21",
    "Split each lot: $12 \\times 20 + 12 \\times 1$",
    "Split the lots: $10 \\times 20 + 10 \\times 1 + 2 \\times 20 + 2 \\times 1$",
    "10 lots of 20, 10 lots of 1, 2 lots of 20, 2 lots of 1",
  ], "Four statements, each in words. Ask why 12 lots is the same as 10 lots and 2 more lots (the number line on the slide before shows 10 jumps then 2 more)."),

  makeSlide(`${P}-arrange`, "teach", "Four pieces", [
    ...titleEls("Four pieces"),
    ...["$10$ lots of $20$", "$10$ lots of $1$", "$2$ lots of $20$", "$2$ lots of $1$"].map((s, i) => t(300 + (i % 2) * 560, 260 + Math.floor(i / 2) * 150, 500, 110, s, 52, { bold: true, align: "center", middle: true })),
    t(100, 600, 1400, 190, "How could we arrange these four pieces so that we can see all of them at once?", 56, { align: "center", middle: true, step: 1 }),
  ], "Let pupils suggest arrangements before the grid appears on the next slide."),
  S.areaModel(`${P}-grid-12x21`, "12 lots of 21", [20, 1], [10, 2], "filled", true, ["across", "down", "words", "values", "total", "area"]),
  S.areaModel(`${P}-grid-23x14`, "23 lots of 14", gridQ.across, gridQ.down, "structure", false),

  S.plainBook(`${P}-book`, book, 3, "Use a grid to work out each one.", "Grid method"),

  S.summary(`${P}-summary`, "Summary", [
    "$a \\times b$ means $a$ lots of $b$.",
    "Splitting the lot, or the number of lots, does not change the total.",
    "A grid shows every piece at once: each box is a lots-of statement.",
    "Add the boxes for the answer, which is also the area of the rectangle.",
    "Back to the start: are $12 \\times 3$ and $3 \\times 12$ the same story? Same answer, so what is the same and what is different?",
  ]),
];

export default () => ({
  id: ID, title: "Multiplying by partitioning", summary: "Multiplication as lots of, split to multiply, building to the grid method. Lesson 1 for a Year 7 top set, no calculators.",
  pitch: "upper" as const, slides,
});

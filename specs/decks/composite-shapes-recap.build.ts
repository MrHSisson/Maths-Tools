// Build script for the "Composite shapes: recap and trapezia" deck (plan: specs/decks/composite-shapes-recap.md).
// A 60-minute follow-up to the Composite shapes lesson: 20 minutes of recap, 20 minutes on the area of a trapezium, 20 minutes on the worksheet.
// It reuses the first lesson's builders and pictures (composite-shapes.build.ts), so the look, the working and the worksheet are the same.
//   npm run deck -- build specs/decks/composite-shapes-recap.build.ts
//   npm run deck -- check composite-shapes-recap --layout
//   npm run deck -- review composite-shapes-recap
import { Q, S, makeSlide, textEl, LOOK } from "/src/decks/builder";
import { COL, drawArt, shoelace, toSrc, type Art, type P } from "/specs/decks/composite-shapes-art";
import { bowtie, parallelogram, questionSlide, squareHole, trapPts, triHole, worksheetSlide } from "/specs/decks/composite-shapes.build";
import type { DeckDef, DeckElement, Slide } from "/src/decks/types";

type Question = Parameters<typeof questionSlide>[0];
const ID = "composite-shapes-recap";
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
const B: P = [0, -1], R: P = [1, 0], L: P = [-1, 0], U: P = [0, 1];
const img = (art: Art, x: number, y: number, w: number, h: number, pad: number, step?: number) =>
  ({ kind: "image", x, y, w, h, src: toSrc(drawArt(art, w, h, pad)), ...(step ? { step } : {}) }) as DeckElement;
/** A column of text lines, one per click, each as tall as its wrapped length needs. */
function stack(lines: string[], x: number, y0: number, w: number, size = 40, gap = 14, last?: { bold: true; colour: string }): DeckElement[] {
  let y = y0;
  return lines.map((t, i) => {
    const chars = t.replace(/\\[a-z]+|[${}]/g, "").length, n = Math.max(1, Math.ceil((chars * size * 0.5) / w)), h = Math.max(100, Math.round(n * size * 1.5 + 40));
    const el = textEl(x, y, w, h, t, size, { step: i + 1, ...(i === lines.length - 1 && last ? last : {}) });
    y += h + gap; return el as DeckElement;
  });
}

// ---------- a single trapezium, in three positions ----------
type Kind = "symmetric" | "right" | "side";
/** A trapezium as a worked question. `symmetric`: bottom edge longer, equal sloping sides (the sloping side may be marked as a distractor).
 *  `right`: one upright side (that side is the height). `side`: the parallel sides are upright, so the height runs across (bottom = the long
 *  upright side, top = the short one, h = the width). Whole-number lengths only, so no two decimals are ever multiplied. */
function trapezium(id: string, set: string, kind: Kind, bottom: number, top: number, h: number, o: { slant?: string; brief: string }): Question {
  const sum = bottom + top, answer = (sum * h) / 2;
  must(Number.isInteger(answer), `${id}: the area ${answer} is not a whole number`);
  let outline: P[], dims: Art["dims"], dashed: [P, P][], right: [P, P, P][];
  if (kind === "symmetric") {
    const off = (bottom - top) / 2;
    outline = trapPts(bottom, top, 0, h);
    dims = [{ a: [0, 0], b: [bottom, 0], label: `${bottom} cm`, side: B }, { a: [off, h], b: [off + top, h], label: `${top} cm`, side: U }, { a: [off, 0], b: [off, h], label: `${h} cm`, side: R, off: 24 }];
    if (o.slant) dims.push({ a: [bottom, 0], b: [off + top, h], label: o.slant, side: [0.8, 0.6] });
    dashed = [[[off, 0], [off, h]]]; right = [[[off, 0], [off + 1, 0], [off, 1]]];
  } else if (kind === "right") {
    outline = [[0, 0], [bottom, 0], [top, h], [0, h]];
    dims = [{ a: [0, 0], b: [bottom, 0], label: `${bottom} cm`, side: B }, { a: [0, h], b: [top, h], label: `${top} cm`, side: U }, { a: [0, 0], b: [0, h], label: `${h} cm`, side: L }];
    if (o.slant) dims.push({ a: [bottom, 0], b: [top, h], label: o.slant, side: [0.8, 0.6] });
    dashed = []; right = [[[0, 0], [bottom, 0], [0, h]], [[0, h], [top, h], [0, 0]]];
  } else {   // the long parallel side is upright on the left (length `bottom`), the short one upright on the right (length `top`); the height is the width `h`
    const y1 = (bottom - top) / 2;
    outline = [[0, 0], [h, y1], [h, y1 + top], [0, bottom]];
    dims = [{ a: [0, 0], b: [0, bottom], label: `${bottom} cm`, side: L }, { a: [h, y1], b: [h, y1 + top], label: `${top} cm`, side: R }, { a: [0, y1], b: [h, y1], label: `${h} cm`, side: B }];
    dashed = [[[0, y1], [h, y1]]]; right = [[[0, y1], [h, y1], [0, bottom]], [[h, y1], [0, y1], [h, y1 + top]]];
  }
  const given: Art = { outline, dims, dashed, right };
  const steps = [
    `Parallel sides: $${bottom}$ and $${top}$`,
    `Add them: $${bottom} + ${top} = ${sum}$`,
    `Times the height: $${sum} \\times ${h} = ${sum * h}$`,
    `Halve it: $${sum * h} \\div 2 = ${answer}$ cm²`,
  ];
  return { id, set, prompt: "Work out the area of this trapezium.", given, worked: {}, steps, answer, brief: o.brief, pieces: [{ pts: outline, fill: COL.trap }] } as Question;
}

// ---------- the picture slides that are not questions ----------
/** Parts of a trapezium: the two parallel sides a and b, the perpendicular height h, and the sloping sides that are not used. */
function partsSlide(): Slide {
  const art: Art = {
    outline: trapPts(12, 6, 0, 5), base: COL.trap,
    dims: [{ a: [0, 0], b: [12, 0], label: "b", side: B }, { a: [3, 5], b: [9, 5], label: "a", side: U }, { a: [3, 0], b: [3, 5], label: "h", side: R },
      { a: [0, 0], b: [3, 5], label: "sloping", side: [-0.8, 0.6] }, { a: [12, 0], b: [9, 5], label: "sloping", side: [0.8, 0.6] }],
    dashed: [[[3, 0], [3, 5]]], right: [[[3, 0], [4, 0], [3, 1]]],
  };
  return makeSlide("rc-parts", "teach", "Parts of a trapezium", [
    textEl(960, 60, 600, 40, "PARTS OF A TRAPEZIUM", 28, { bold: true, colour: LOOK.grey }),
    textEl(960, 110, 600, 200, "A trapezium has one pair of parallel sides.", 44, { bold: true }),
    ...stack(["$a$ and $b$ are the parallel sides.", "$h$ is the height, at right angles to $a$ and $b$.", "The sloping sides are not used."], 960, 340, 600, 40, 14, { bold: true, colour: LOOK.green }),
    img(art, 40, 110, 880, 700, 120),
  ] as never, "Names the three things the formula needs and the one thing it does not (the sloping sides), before any numbers.");
}

/** Why the formula works: two copies of a trapezium make a parallelogram with base a + b and the same height. All three pictures share one frame. */
function whySlide(): Slide {
  const a = 5, b = 9, h = 4, off = (b - a) / 2;   // the trapezium: bottom 9, top 5, height 4 (area 28)
  const trap = trapPts(b, a, 0, h);
  const mid: P = [(b + (off + a)) / 2, h / 2];   // the copy is the trapezium turned half a turn about the middle of its right-hand side
  const turn = (p: P): P => [2 * mid[0] - p[0], 2 * mid[1] - p[1]];
  const copy = trap.map(turn);
  const para: P[] = [[0, 0], [b + a, 0], [b + a + off, h], [off, h]];
  must(Math.abs(shoelace(para) - 2 * shoelace(trap)) < 1e-9, "the two trapezia do not make the parallelogram");
  const bounds: P[] = [[0, 0], [b + a + off, h]];
  const first: Art = { outline: trap, base: COL.trap, bounds, dims: [{ a: [0, 0], b: [b, 0], label: `${b} cm`, side: B }, { a: [off, h], b: [off + a, h], label: `${a} cm`, side: U }, { a: [off, 0], b: [off, h], label: `${h} cm`, side: R, off: 24 }], dashed: [[[off, 0], [off, h]]], right: [[[off, 0], [off + 1, 0], [off, 1]]] };
  const second: Art = { outline: para, bounds, pieces: [{ pts: trap, fill: COL.trap }, { pts: copy, fill: COL.tri }], dims: [], dashed: [], right: [] };
  const third: Art = { ...second, dims: [{ a: [0, 0], b: [b + a, 0], label: `${b} + ${a} = ${a + b} cm`, side: B }, { a: [off, 0], b: [off, h], label: `${h} cm`, side: R, off: 24 }], dashed: [[[off, 0], [off, h]]], right: [[[off, 0], [off + 1, 0], [off, 1]]] };
  const whole = (a + b) * h;
  return makeSlide("rc-why", "teach", "Why the formula works", [
    textEl(960, 60, 600, 40, "WHY IT WORKS", 28, { bold: true, colour: LOOK.grey }),
    textEl(960, 110, 600, 100, "Why the formula works", 44, { bold: true }),
    img(first, 40, 110, 880, 700, 90), img(second, 40, 110, 880, 700, 90, 1), img(third, 40, 110, 880, 700, 90, 2),
    ...stack([
      "Copy the trapezium and turn the copy upside down.",
      `A parallelogram: base $${a} + ${b} = ${a + b}$, height $${h}$`,
      `Parallelogram: $${a + b} \\times ${h} = ${whole}$ cm²`,
      `Half of it: $${whole} \\div 2 = ${whole / 2}$ cm²`,
      "Area $= \\tfrac12 \\times (a + b) \\times h$",
    ], 960, 225, 600, 40, 6, { bold: true, colour: LOOK.green }),
  ] as never, "The proof as a picture: a second copy turned over makes a parallelogram of base a + b and height h, so one trapezium is half of (a + b) × h.");
}

/** Two pupils' mistakes on one trapezium: the sloping side used as the height, and no halving. */
function mistakesSlide(): Slide {
  const bottom = 15, top = 9, h = 4, slant = 5, sum = bottom + top;
  const art = trapezium("mk", "x", "symmetric", bottom, top, h, { slant: `${slant} cm`, brief: "" }).given;
  const right = (sum * h) / 2, ali = (sum * slant) / 2, beth = sum * h;
  must(right === 48 && ali === 60 && beth === 96, "the mistakes slide numbers changed");
  return makeSlide("rc-mistakes", "discussion", "Discuss", [
    textEl(100, 60, 700, 50, "FIND THE MISTAKES", 30, { bold: true, colour: "#be185d" }),
    textEl(100, 130, 700, 200, "Two pupils find the area of this trapezium. Both are wrong. What did each do?", 44),
    textEl(100, 330, 700, 110, `Ali: $\\tfrac12 \\times (${bottom} + ${top}) \\times ${slant} = ${ali}$`, 40, { step: 1 }),
    textEl(100, 450, 700, 110, `Beth: $(${bottom} + ${top}) \\times ${h} = ${beth}$`, 40, { step: 1 }),
    textEl(100, 580, 700, 160, "Ali used the sloping side as the height. Beth forgot to halve.", 40, { bold: true, step: 2 }),
    textEl(100, 750, 700, 110, `$\\tfrac12 \\times (${bottom} + ${top}) \\times ${h} = ${right}$ cm²`, 44, { bold: true, colour: LOOK.green, step: 3 }),
    img(art, 800, 110, 740, 700, 120),
  ] as never, "The two commonest errors on one trapezium: the sloping side as the height, and no half.");
}

/** The sloping-side trap on a triangle (new numbers: base 18, height 12, sloping side 15). */
function slopeSlide(): Slide {
  const art: Art = { outline: [[0, 0], [18, 0], [9, 12]], dims: [{ a: [0, 0], b: [18, 0], label: "18 cm", side: B }, { a: [18, 0], b: [9, 12], label: "15 cm", side: [0.9, 0.4] }, { a: [9, 0], b: [9, 12], label: "12 cm", side: R, off: 36 }], dashed: [[[9, 0], [9, 12]]], right: [[[9, 0], [0, 0], [9, 12]]] };
  must((18 * 12) / 2 === 108 && (18 * 15) / 2 === 135, "the sloping-side slide numbers changed");
  return makeSlide("rc-slope", "discussion", "Discuss", [
    textEl(100, 60, 700, 50, "FIND THE MISTAKE", 30, { bold: true, colour: "#be185d" }),
    textEl(100, 130, 700, 330, "Sam says the area is $\\tfrac12 \\times 18 \\times 15 = 135$ cm². What went wrong?", 48),
    textEl(100, 490, 700, 210, "The height must be at right angles to the base. The sloping side is not the height.", 40, { bold: true, step: 1 }),
    textEl(100, 720, 700, 110, "Area $= \\tfrac12 \\times 18 \\times 12 = 108$ cm²", 44, { bold: true, colour: LOOK.green, step: 2 }),
    img(art, 800, 110, 740, 700, 120),
  ] as never, "The sloping-side trap, with new numbers from last time's slide.");
}
/** A question slide without the small tag above the question ("T · 2", "MODEL"). */
const plainQ = (q: Question): Slide => { const sl = questionSlide(q); return { ...sl, els: sl.els.filter((e) => !(e.kind === "text" && e.y === 60 && e.size === 28)) } as Slide; };

// ---------- the lesson (60 minutes) ----------
// Part 1, recap, 20 min: recall grid, the three steps, add (model + one), the sloping-side trap, subtract (model + one).
const RM1 = bowtie("rm1", "Model", 10, 4, 3, { brief: "Recap model for adding: a box with an identical triangle on each side. Each triangle's height is found first, (16 − 10) ÷ 2, then each area, then add." });
const RA1 = parallelogram("ra1", "Set A", 10, 3, 4, 3, { slant: "5 cm", brief: "A parallelogram on a rectangle. The whole height and the rectangle's height are given, so the parallelogram's height is found first (7 − 3); the sloping side (5) is the distractor." });
const RM2 = squareHole("rm2", "Model", 16, 10, 4, "Recap model for subtracting: whole minus the cut-out, here a square.");
const RB1 = triHole("rb1", "Set B", 18, 10, 8, 4, "A triangular cut-out in a rectangle, with no help: whole minus hole.");
// Part 2, trapezium, 20 min: parts, why it works, a model, three positions, the mistakes, then one inside a composite shape.
const TM = trapezium("tm", "Model", "symmetric", 14, 8, 4, { slant: "5 cm", brief: "Models the four lines of working. The sloping side (5) is marked as the distractor." });
const T2 = trapezium("t2", "Set T", "right", 11, 8, 4, { slant: "5 cm", brief: "A right-angled trapezium: the upright side is the height, and the sloping side (5) is the distractor." });
const T3 = trapezium("t3", "Set T", "side", 10, 4, 6, { brief: "The trapezium on its side: the parallel sides are the upright ones, so the height is the width across. This is the layout pupils miss." });
must([RM1, RA1, RM2, RB1, TM, T2, T3].map((q) => q.answer).join() === [52, 70, 144, 164, 44, 38, 42].join(), `the answers are ${[RM1, RA1, RM2, RB1, TM, T2, T3].map((q) => q.answer).join()}`);

const recall = [
  Q.open("rc-s1", "perimeter-and-area", "level1", "A rectangle is $17$ cm by $6$ cm. What is its area?", "$102$ cm²"),
  Q.open("rc-s2", "perimeter-and-area", "level1", "A triangle has base $8$ cm and perpendicular height $7$ cm. What is its area?", "$28$ cm²"),
  Q.open("rc-s3", "perimeter-and-area", "level1", "A parallelogram has base $9$ cm, height $4$ cm and sloping side $5$ cm. What is its area?", "$36$ cm²"),
  Q.open("rc-s4", "perimeter-and-area", "level1", "A right-angled triangle has sides $20$ cm, $21$ cm and $29$ cm. What is its area?", "$210$ cm²"),
];

export default (): Omit<DeckDef, "toolPath"> => ({
  id: ID, title: "Composite shapes: recap and trapezia", tool: "perimeter-and-area", pitch: "middle",
  summary: "A 60-minute follow-up to Composite shapes: a 20-minute recap, 20 minutes on the area of a trapezium, then the worksheet.",
  slides: [
    S.title("rc-title", "Composite shapes", "Recap, trapezia, then the worksheet"),
    S.objective("rc-objective", "Work out the area of a shape made from simpler shapes, including trapezia.", ["Recall the area of a rectangle, a triangle and a parallelogram", "Use the formula for the area of a trapezium", "Split, find missing lengths, then add or subtract"]),
    S.divider("rc-d1", "Part 1: Recap", "20 minutes"),
    { ...S.quick("rc-recall", "Quick recall", recall, 2, "Areas of single shapes"), timer: { minutes: 5, auto: false } },
    S.summary("rc-steps", "Three steps", ["Split the shape into rectangles, triangles and parallelograms.", "Find any missing length: subtract.", "Find each area, then add the pieces or take the hole away.", "Every height is at right angles to its base."]),
    plainQ(RM1), plainQ(RA1), slopeSlide(), plainQ(RM2), plainQ(RB1),
    S.divider("rc-d2", "Part 2: Area of a trapezium", "20 minutes"),
    partsSlide(), whySlide(), plainQ(TM), plainQ(T2), plainQ(T3), mistakesSlide(),
    S.divider("rc-d3", "Part 3: Worksheet", "20 minutes"),
    S.summary("rc-before", "Before you start", ["Split the shape. Find any missing length first.", "Triangle: $\\tfrac12 \\times b \\times h$", "Trapezium: $\\tfrac12 \\times (a + b) \\times h$", "Hole: whole shape minus the cut-out."]),
    worksheetSlide(),
  ],
});

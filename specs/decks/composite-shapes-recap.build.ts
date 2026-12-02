// Build script for the "Composite shapes: recap and trapezia" deck (plan: specs/decks/composite-shapes-recap.md).
// A 60-minute follow-up to the Composite shapes lesson: 20 minutes of recap, 20 minutes on the area of a trapezium, 20 minutes on the worksheet.
// It reuses the first lesson's builders and pictures (composite-shapes.build.ts), so the look, the working and the worksheet are the same.
// Superseded 2026-12-02: its trapezium block now sits inside the Composite shapes deck itself (composite-shapes.build.ts). Kept so this deck can still be rebuilt.
//   npm run deck -- build specs/decks/composite-shapes-recap.build.ts
//   npm run deck -- check composite-shapes-recap --layout
//   npm run deck -- review composite-shapes-recap
import { Q, S, makeSlide, textEl, LOOK } from "/src/decks/builder";
import type { Art, P } from "/specs/decks/composite-shapes-art";
import { TM, T2, T3, bowtie, img, mistakesSlide, parallelogram, partsSlide, plainQ, squareHole, triHole, whySlide, worksheetSlide } from "/specs/decks/composite-shapes.build";
import type { DeckDef, Slide } from "/src/decks/types";

const ID = "composite-shapes-recap";
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
const B: P = [0, -1], R: P = [1, 0], L: P = [-1, 0], U: P = [0, 1];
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

// ---------- the lesson (60 minutes) ----------
// Part 1, recap, 20 min: recall grid, the three steps, add (model + one), the sloping-side trap, subtract (model + one).
const RM1 = bowtie("rm1", "Model", 10, 4, 3, { brief: "Recap model for adding: a box with an identical triangle on each side. Each triangle's height is found first, (16 − 10) ÷ 2, then each area, then add." });
const RA1 = parallelogram("ra1", "Set A", 10, 3, 4, 3, { slant: "5 cm", brief: "A parallelogram on a rectangle. The whole height and the rectangle's height are given, so the parallelogram's height is found first (7 − 3); the sloping side (5) is the distractor." });
const RM2 = squareHole("rm2", "Model", 16, 10, 4, "Recap model for subtracting: whole minus the cut-out, here a square.");
const RB1 = triHole("rb1", "Set B", 18, 10, 8, 4, "A triangular cut-out in a rectangle, with no help: whole minus hole.");
// Part 2, trapezium, 20 min: parts, why it works, a model, three positions, the mistakes, then one inside a composite shape.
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

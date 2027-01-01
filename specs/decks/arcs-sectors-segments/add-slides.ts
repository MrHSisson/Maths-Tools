// Adds the derivation, chord/segment and extra practice slides to the existing arcs-sectors-segments deck (pull first).
// Figures: Cambridge Year 2, chapter 7, sections 4 and 5; practice-chord.png is drawn for an invented question.
// Run: npx vite-node specs/decks/arcs-sectors-segments/add-slides.ts
import { readFileSync, writeFileSync } from "node:fs";
import { setPictureDir, diagramB, head, img, centred, type Pic, type Part } from "../textbookLesson";
import { makeSlide } from "../../../src/decks/builder";
import { stampBuilt } from "../../../src/decks/merge";
import type { DeckDef, Slide } from "../../../src/decks/types";

setPictureDir("specs/decks/arcs-sectors-segments");
const ID = "arcs-sectors-segments";
const file = `src/decks/data/${ID}.json`;

const ARC: Pic = { name: "arc-theta", w: 773, h: 722 };
const SECTOR: Pic = { name: "sector-minor-major", w: 773, h: 766 };
const CHORD: Pic = { name: "chord-segment", w: 764, h: 764 };
const PRACTICE: Pic = { name: "practice-chord", w: 764, h: 790 };

const deriveArc = diagramB(ARC, `${ID}-derive-arc`, "Derive it: Arc length",
  "A circle has centre $O$ and radius $r$.\nThe arc $AB$ has length $l$ and angle $\\theta$ is in radians.\nFind a formula for $l$ in terms of $r$ and $\\theta$.",
  ["$\\dfrac{\\text{arc length}}{\\text{circumference}} = \\dfrac{\\text{angle}}{\\text{full turn}}$", "$\\dfrac{l}{2\\pi r} = \\dfrac{\\theta}{2\\pi}$", "$l = \\dfrac{\\theta}{2\\pi} \\times 2\\pi r$", "$l = r\\theta$"],
  "Deriving the arc length formula from the fraction of a full turn, before the key point.", { size: 40, pw: 520 });

const deriveSector = diagramB(SECTOR, `${ID}-derive-sector`, "Derive it: Sector area",
  "A circle has centre $O$ and radius $r$.\nThe minor sector has area $A$ and angle $\\theta$ is in radians.\nFind a formula for $A$ in terms of $r$ and $\\theta$.",
  ["$\\dfrac{\\text{sector area}}{\\text{circle area}} = \\dfrac{\\text{angle}}{\\text{full turn}}$", "$\\dfrac{A}{\\pi r^2} = \\dfrac{\\theta}{2\\pi}$", "$A = \\dfrac{\\theta}{2\\pi} \\times \\pi r^2$", "$A = \\dfrac{1}{2}r^2\\theta$"],
  "Deriving the sector area formula from the fraction of a full turn, before the key point.", { size: 40, pw: 520 });

const chords: Slide = makeSlide(`${ID}-chords`, "teach", "Chords and segments", [
  ...head("Chords and segments"),
  img(CHORD.name, 120, 160, 640, 640),
  centred(840, 270, 640, 130, "A chord joins two points on the circle.", 44, { step: 1 }),
  centred(840, 430, 640, 200, "A segment is the region between a chord and an arc.", 44, { step: 2 }),
], "Naming the chord and segment before combining arcs and sectors with triangle results.");

// Invented practice (modelled on 7.14 and Exercise 7E): the angle is not given, so it has to be found from the chord first.
const stem = "A circle has centre $O$ and radius 9 cm.\nThe chord $AB$ has length 12 cm.";
const parts: Part[] = [
  { ask: "Find the perimeter of the shaded segment.", steps: [
    "$\\cos\\theta = \\dfrac{9^2+9^2-12^2}{2(9)(9)} = \\dfrac{1}{9}$", "$\\theta = 1.4595$ radians", "Arc $= 9 \\times 1.4595 = 13.14$ cm", "Perimeter $= 25.1$ cm (3 s.f.)"] },
  { ask: "Find the area of the shaded segment.", steps: [
    "$A = \\tfrac{1}{2}r^2(\\theta - \\sin\\theta)$", "$A = \\tfrac{1}{2}(9^2)(1.4595 - \\sin 1.4595)$", "$A = 18.9$ cm² (3 s.f.)"] },
];
const practice = parts.map((p, i) => diagramB(PRACTICE, `${ID}-practice-chord-${"ab"[i]}`, `Board Work - Practice - Part (${"ab"[i]})`,
  `${stem}\n(${"ab"[i]}) ${p.ask}`, p.steps, "Finding the angle from the chord with the cosine rule, then the segment's perimeter and area.", { size: 36, pw: 520, tag: "Support" }));

const deck = JSON.parse(readFileSync(file, "utf8")) as DeckDef;
const added = [deriveArc, deriveSector, chords, ...practice];
deck.slides = deck.slides.filter((s) => !added.some((a) => a.id === s.id));
const built = (s: Slide) => stampBuilt({ ...deck, slides: [s] }).slides[0];
const before = (id: string, ...s: Slide[]) => {
  const i = deck.slides.findIndex((x) => x.id === `${ID}-${id}`);
  if (i < 0) throw new Error(`no slide ${id}`);
  deck.slides.splice(i, 0, ...s.map(built));
};
before("s2", deriveArc);
before("s4", deriveSector);
before("s7-diagram", chords);
before("s10-diagram", ...practice);
writeFileSync(file, JSON.stringify(deck, null, 1) + "\n");
console.log(deck.slides.map((s, i) => `${i + 1} ${s.title}`).join("\n"));

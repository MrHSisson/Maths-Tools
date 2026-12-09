// The tree on Bingo's Setup screen (no React): an area opens into subtopics, and every subtopic offers its Key terms (the language)
// and its Questions (the skill) together. A subtopic is a set of packs, so the tree only decides what is ticked: the filter still holds pack ids.
import type { PackId } from "./words";

export interface Subtopic { id: string; name: string; blurb: string; terms: PackId[]; questions: PackId[] }
export interface Area { id: string; name: string; subs: Subtopic[] }

export const AREAS: Area[] = [
  {
    id: "number", name: "Number",
    subs: [
      { id: "number-vocab", name: "Number & operations", blurb: "Operations, symbols, number families", terms: ["number"], questions: [] },
      { id: "add-sub", name: "Addition & subtraction", blurb: "2 and 3 digit, carrying, exchanging, decimals", terms: [], questions: ["add", "sub"] },
      { id: "mult-div", name: "Multiplication & division", blurb: "Times tables to 12 × 12, division facts, 2 and 3 digit by 1 digit", terms: [], questions: ["tables", "div"] },
      { id: "number-skills", name: "Factors, multiples, primes & rounding", blurb: "HCF, LCM, factor trees, rounding, ordering, place value, BIDMAS, estimating", terms: ["numwords"], questions: ["numskills"] },
      { id: "fractions", name: "Fractions & percentages", blurb: "A half, two thirds… as bars, circles and symbols", terms: ["fractions"], questions: [] },
    ],
  },
  {
    id: "algebra", name: "Algebra",
    subs: [
      { id: "algebra-vocab", name: "Algebra & patterns", blurb: "Letters, equations, sequences, graphs", terms: ["algebra"], questions: [] },
      { id: "expressions", name: "Expressions & collecting like terms", blurb: "Variable, power, coefficient, term, and 3x + 5x", terms: ["algwords"], questions: ["collect"] },
    ],
  },
  { id: "shape", name: "Shapes & angles", subs: [{ id: "shapes", name: "Shapes & angles", blurb: "Angles, polygons, circles, 3D shapes", terms: ["shapes"], questions: [] }] },
  { id: "data", name: "Data & probability", subs: [{ id: "data", name: "Data & probability", blurb: "Averages, charts, graphs, chance", terms: ["data"], questions: [] }] },
  { id: "measures", name: "Measures, time & money", subs: [{ id: "measures", name: "Measures, time & money", blurb: "Units, clocks, time, money, temperature", terms: ["measures"], questions: [] }] },
];

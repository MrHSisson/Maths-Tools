import {representationSlide} from "./representationSlide";
import { authoredRectilinear } from "./rectilinear";
// Building a deck from a short script: the slide kinds, and question builders that write the working the way the tool
// does and check it against an independent calculation. A build script default-exports a function returning a deck
// (`npm run deck -- build <script>`); `buildDeck` makes it a deck the player opens and `deckChecks.ts` checks it.
import { roundEstimationOperand as sf1 } from "../shared/estimationWorking";
import { texNumber } from "../shared/math";
import { ALL_TOOLS } from "../registry";
import { axesSlide, quadraticSlide, regionSlide, triangleSlide, placeValueSlide, integerLineSlide, areaModelSlide, numberLineSlide, barSlide, twoColumnSlide, boardSlide, definitionSlide, depthSlide, discussionSlide, dividerSlide, gridSlide, objectiveSlide, plenarySlide, skillSlide, titleSlide, vocabSlide, numberGridSlide, vennSlide, vennBuildSlide, visualiserSlide, vennRowSlide, factorTreeSlide, inverseTrigSlide, bookWorkSlide, starterSlide, ratioTableSlide, whiteboardSlide, worksheetSlide } from "./layouts";
import { fromWorked, materializeDeck, newQuestion } from "./questions";
import { shareQuestion, knownQuestion, diffQuestion } from "./sharingQuestions";
import { wholeQuestion, type AskFor, type SimplifyMethod } from "../tools/Proportion/ratioSimplifying";
import { THREE, TWO, fractionQuestion, type Kind } from "../tools/Proportion/ratioFractionOf";
import { checkCombineAnswer, combineQuestion, specFromInput, type CombineInput } from "../tools/Proportion/ratioCombining";
import { fractionOfPartToRatio, fractionOfTotalToRatio, formTwoPartRatio } from "../tools/Proportion/ratioFromFraction";
import { gcd } from "../shared";
import type { CuratedQuestion, DeckDef, GeneratorPreset, Slide } from "./types";
import { exitRowsSlide, pairModelSlide, plainBookSlide, whiteboardQuestionsSlide } from "./pieces";
import { textbookSheetSlide } from "./textbookSheet";
import { vennSheetSlide } from "./vennSheet";
import { pictureSheetSlide } from "./pictureSheet";
// Shared look and rules for build scripts (see pieces.ts and deckRules.ts): sizes and colours that work, hint lines, factor-pair tables, fresh-number assertions.
export { LOOK, assertCentred, fitsCentred, green, hintLine, lineEl, makeSlide, mathsGrid, mathsStack, quiet, textEl, titleEls, type Els, type Footer, type PairColumn } from "./pieces";
export { repeatedJumps } from "../shared/numberLine";
export { assertFreshNumbers, freshNumberProblems, headlineNumbers } from "./deckRules";

type Level = CuratedQuestion["level"];
type Op = "+" | "-" | "\\times" | "\\div";
type Mistake = { response: string; reasoning: string };
const calc = (a: number, op: Op, b: number) => (op === "+" ? a + b : op === "-" ? a - b : op === "\\times" ? a * b : a / b);
const num = (x: number) => String(Number(x.toPrecision(12)));

/** A side of a fraction: a number, or `[a, op, b]`. */
type Side = string | [string, Op, string];
const sideNumbers = (s: Side) => (typeof s === "string" ? [s] : [s[0], s[2]]);
const sideRaw = (s: Side) => (typeof s === "string" ? s : `${s[0]} ${s[1]} ${s[2]}`);
const sideValue = (s: Side, round: boolean) => { const r = (x: string) => (round ? sf1(Number(x)) : Number(x)); return typeof s === "string" ? r(s) : calc(r(s[0]), s[1], r(s[2])); };

/** What a Ratio to Fraction question asks, fully chosen: the parts by index (`num` over `den`, `den` implied for the total and the rest). */
interface RatioFractionSpec {
  names: string[]; of?: string; v: number[]; kind: Kind; num: number[]; den?: number[];
  named?: "name" | "exclusion"; asked?: number; variant?: number; simplest?: boolean; numerical?: boolean;
}

export const Q = {
  /** Ratio Sharing, fixed numbers, with the tool's own wording and working (its bar model kept as a picture): `share` a total, a `known` share, a given difference (`diff`). */
  share: shareQuestion, known: knownQuestion, diff: diffQuestion,
  /** Fixed rectilinear dimensions, checked independently and worked by the live tool. */
  rectilinear: authoredRectilinear,
  /** Any question: one line of question, one of answer, one reveal per line of working. */
  open: (id: string, tool: string, level: Level, question: string, answer: string, explanation: string[] = [], mistakes: Mistake[] = []): CuratedQuestion =>
    ({ ...newQuestion(tool), id, title: question.replace(/\.$/, ""), level, format: "open", status: "ready", question: [question], answer: [answer], explanation, expectedErrors: mistakes }),

  /** Simplify a whole-number ratio (or write it as 1 : n or n : 1), with the Ratio Manipulation tool's own working: its ratio table, one row per step. */
  ratioSimplify: (id: string, level: Level, parts: number[], ask: AskFor = "simplest", method: SimplifyMethod = "primes"): CuratedQuestion =>
    fromWorked(wholeQuestion(parts, ask, method, level), { id, tool: "ratio-manipulation", level }),

  /** A Ratio to Fraction question, made by the tool's own code (its wording, its bar model and numbers working), with its answer checked from the parts. */
  ratioFraction: (id: string, level: Level, s: RatioFractionSpec): CuratedQuestion => {
    const ctx = [...TWO, ...THREE].find((c) => c.names.join("|") === s.names.join("|") && (!s.of || c.of === s.of));
    if (!ctx) throw new Error(`no ratio context named ${s.names.join(" : ")}${s.of ? ` (${s.of})` : ""}`);
    const idx = s.v.map((_, i) => i);
    const den = s.den ?? (s.kind === "total" ? idx : idx.filter((i) => !s.num.includes(i)));
    const q = fractionQuestion({ ctx, k: s.v.length as 2 | 3, v: s.v, kind: s.kind, num: s.num, den, named: s.named ?? "name", asked: s.asked ?? s.num[0] }, { level, simplest: s.simplest, numerical: s.numerical, variant: s.variant });
    const n = s.num.reduce((a, i) => a + s.v[i], 0), d = den.reduce((a, i) => a + s.v[i], 0), g = s.simplest === false ? 1 : gcd(n, d);
    if (q.answerLatex !== `\\frac{${n / g}}{${d / g}}`) throw new Error(`${id}: the answer ${q.answerLatex} is not ${n / g}/${d / g}`);
    return fromWorked(q, { id, tool: "ratio-manipulation", level });
  },

  /** A Combining Ratios question, made by the tool's own code (its wording and its ratio table: the given ratios first, then the scaled rows, the joined row and, when needed, the simplified row). `names` are the items in natural order (letters, or a context's words), each given is [name, name, x, y], and `ask` is the order the answer is asked in (default: natural). `short` leaves "in its simplest form" off the last line, for book work whose instruction says it once. The answer is checked against every given ratio and for simplest form. */
  ratioCombine: (id: string, level: Level, input: CombineInput, opts: { short?: boolean } = {}): CuratedQuestion => {
    const spec = specFromInput(input);
    checkCombineAnswer(spec, id);
    return fromWorked(combineQuestion(spec, level, opts), { id, tool: "ratio-manipulation", level });
  },

  /** A Fraction to Ratio question (Level 1), made by the tool's own code: "2/5 are red and the rest blue" (`of: "total"`) or "red is 2/3 of blue" (`of: "part"`). */
  ratioFromFraction: (id: string, of: "total" | "part", item: string, colors: [string, string], numer: number, denom: number, opts: { rev?: boolean; prose?: boolean } = {}): CuratedQuestion =>
    fromWorked(of === "total" ? fractionOfTotalToRatio({ item, colors }, numer, denom, { ...opts, key: id }) : fractionOfPartToRatio({ item, colors }, numer, denom, { rev: opts.rev, key: id }), { id, tool: "ratio-manipulation", level: "level1" }),

  /** A Forming Ratios question (Level 1, two parts), made by the tool's own code. */
  ratioForm: (id: string, items: [string, string], container: string, a: number, b: number, opts: { rev?: boolean; simplest?: boolean; wording?: "write" | "find" } = {}): CuratedQuestion =>
    fromWorked(formTwoPartRatio({ items, container }, a, b, { ...opts, key: id }), { id, tool: "ratio-manipulation", level: "level1" }),

  /** "Round n to 1 significant figure", worked as the Rounding tool's digit rule: rounding digit and decider, the decider's verdict, the answer. */
  rounding: (id: string, n: string, level: Level, mistakes: Mistake[] = []): CuratedQuestion => {
    const digits = n.replace(".", ""), at = digits.search(/[1-9]/);
    const rd = digits[at], decider = Number(digits[at + 1] ?? "0"), up = decider >= 5;
    const answer = texNumber(Number(sf1(Number(n)).toPrecision(12))), shown = texNumber(Number(n));
    return Q.open(id, "rounding", level, `Round $${shown}$ to 1 significant figure.`, `$${answer}$`, [
      `The first significant figure is the first non-zero digit, so the rounding digit is $${rd}$ and the decider, the digit after it, is $${decider}$.`,
      `The decider is $${decider}$, which is ${up ? "$5$ or more, so round up" : "less than $5$, so round down"}: $${decider} ${up ? "\\ge" : "\\lt"} 5$`,
      `${up ? "Add 1 to the rounding digit and drop (or zero) everything after it:" : "Keep the rounding digit and drop (or zero) everything after it:"} $${answer}$`,
    ], mistakes);
  },

  /** "Estimate a op b", worked as the Estimation tool does. Each number is a string so 0.50 stays as typed. */
  estimate: (id: string, level: Level, a: string, op: Op, b: string, mistakes: Mistake[] = []): CuratedQuestion => {
    const ra = sf1(Number(a)), rb = sf1(Number(b)), value = num(calc(ra, op, rb)), answer = texNumber(Number(value));
    const original = `${a} ${op} ${b}`;
    return Q.open(id, "estimation", level, `Estimate: $${original}$`, `$\\approx ${answer}$`, [
      `Original: $${original}$`, `Round to 1 s.f.: $${a} \\to ${texNumber(ra)}, \\quad ${b} \\to ${texNumber(rb)}$`, `Calculate: $${texNumber(ra)} ${op} ${texNumber(rb)} = ${answer}$`,
    ], mistakes);
  },

  /** Fraction + Term: a fraction with a whole number added to it or multiplying it, worked as the Estimation tool does (Original, Round to
   *  1 s.f., Fraction, Calculate). The tool only offers a rounded fraction that is a one-decimal value, never 1; this checks the same. */
  fractionTerm: (id: string, level: Level, top: string, bottom: string, op: "+" | "-" | "\\times", term: string, mistakes: Mistake[] = []): CuratedQuestion => {
    const rt = sf1(Number(top)), rb = sf1(Number(bottom)), rn = sf1(Number(term));
    const frac = rt / rb;
    if (Math.abs(frac * 10 - Math.round(frac * 10)) > 1e-9 || frac === 1) throw new Error(`Fraction + Term ${top}/${bottom}: the rounded fraction ${rt}/${rb} is not a one-decimal value`);
    const value = op === "-" ? rn - frac : calc(frac, op, rn), answer = texNumber(Number(num(value))), fracStr = texNumber(Number(num(frac)));
    const fr = `\\dfrac{${top}}{${bottom}}`, display = op === "-" ? `${term} - ${fr}` : `${fr} ${op} ${term}`;   // a subtraction is term − fraction, as the tool sets it
    return Q.open(id, "estimation", level, `Estimate: $${display}$`, `$\\approx ${answer}$`, [
      `Original: $${display}$`, `Round to 1 s.f.: $${top} \\to ${texNumber(rt)}, \\quad ${bottom} \\to ${texNumber(rb)}, \\quad ${term} \\to ${texNumber(rn)}$`,
      `Fraction: $${texNumber(rt)} \\div ${texNumber(rb)} = ${fracStr}$`, `Calculate: $${op === "-" ? `${texNumber(rn)} - ${fracStr}` : `${fracStr} ${op} ${texNumber(rn)}`} = ${answer}$`,
    ], mistakes);
  },

  /** A fraction bar: numerator over denominator, each a number or `[a, op, b]`, with the tool's Numerator and Denominator steps. */
  fraction: (id: string, level: Level, top: Side, bottom: Side, mistakes: Mistake[] = []): CuratedQuestion => {
    const numeratorValue = sideValue(top, true), denominatorValue = sideValue(bottom, true), value = num(numeratorValue / denominatorValue);
    const wrap = (s: Side) => (typeof s === "string" ? s : `(${sideRaw(s)})`);
    const roundedSide = (s: Side) => (typeof s === "string" ? texNumber(sf1(Number(s))) : `(${texNumber(sf1(Number(s[0])))} ${s[1]} ${texNumber(sf1(Number(s[2])))})`);
    const rounding = [...sideNumbers(top), ...sideNumbers(bottom)].map((x) => `${x} \\to ${texNumber(sf1(Number(x)))}`).join(", \\;");
    const display = `\\dfrac{${sideRaw(top)}}{${sideRaw(bottom)}}`;
    return Q.open(id, "estimation", level, `Estimate: $${display}$`, `$\\approx ${texNumber(Number(value))}$`, [
      `Original: $\\dfrac{${wrap(top)}}{${wrap(bottom)}}$`, `Round to 1 s.f.: $${rounding}$`,
      ...(typeof top === "string" ? [] : [`Numerator: $${roundedSide(top)} = ${num(numeratorValue)}$`]),
      ...(typeof bottom === "string" ? [] : [`Denominator: $${roundedSide(bottom)} = ${num(denominatorValue)}$`]),
      `Calculate: $${num(numeratorValue)} \\div ${num(denominatorValue)} = ${texNumber(Number(value))}$`,
    ], mistakes);
  },
};

/** Slide kinds, each already laid out; Harry can move anything afterwards. */
export const S = {
  title: titleSlide, objective: objectiveSlide, vocab: vocabSlide, definition: definitionSlide, divider: dividerSlide, board: boardSlide, twoColumn: twoColumnSlide, ratioTable: ratioTableSlide, numberGrid: numberGridSlide, venn: vennSlide, vennBuild: vennBuildSlide, visualiser: visualiserSlide, vennRow: vennRowSlide, factorTree: factorTreeSlide, areaModel: areaModelSlide, numberLine: numberLineSlide, integerLine: integerLineSlide, representation: representationSlide, axes: axesSlide, quadratic: quadraticSlide, region: regionSlide, triangle: triangleSlide, placeValue: placeValueSlide, inverseTrig: inverseTrigSlide, bookWork: bookWorkSlide, starter: starterSlide, bar: barSlide, discuss: discussionSlide, summary: plenarySlide,
  /** Deliberate practice: one authored set. */
  deliberate: (id: string, title: string, items: CuratedQuestion[], brief?: string): Slide => ({ ...skillSlide(id, title, items), ...(brief ? { brief } : {}) }),
  /** General practice: the tool's generator, Workspace right. */
  general: (id: string, title: string, tool: string, preset: GeneratorPreset, seed: number, brief?: string): Slide => ({ ...whiteboardSlide(id, tool, preset, title, seed), ...(brief ? { brief } : {}) }),
  /** A numbered set of generated questions to copy into books. */
  book: (id: string, title: string, tool: string, preset: GeneratorPreset, count: number, cols: number, seed: number, brief?: string): Slide => ({ ...worksheetSlide(id, tool, preset, count, cols, title, seed), ...(brief ? { brief } : {}) }),
  /** Several short questions at once: a starter, a recap or an exit ticket. */
  quick: (id: string, title: string, items: CuratedQuestion[], cols: number, subtitle = ""): Slide => {
    const slide = gridSlide(id, title, [], cols, "retrieval", subtitle);
    return { ...slide, els: slide.els.map((e) => (e.kind === "grid" ? { ...e, items } : e)) as Slide["els"] };
  },
  depth: depthSlide,
  /** Whiteboard questions: full-width, inset, at the standard size, centred (`{ table: true }` for a table under the question). */
  whiteboard: whiteboardQuestionsSlide,
  /** Book work as plain numbers, big and centred, with an optional small grey hint under each (`hintLine`). */
  plainBook: plainBookSlide,
  /** An exit ticket, one question to a row. */
  exitRows: exitRowsSlide,
  /** A two-number model: each number as a heading with its pairs underneath, common values ringed, footer lines revealed by click. */
  pairModel: pairModelSlide,
  /** A textbook-style printed sheet (Question 1: instruction, parts (a) to (x) in columns), pinned to the lesson: printed on A4 with an answer page, answers on a click on the slide. */
  textbookSheet: textbookSheetSlide,
  /** A printed sheet of Venn diagrams (HCF and LCM), three to an A4 page and at most nine, pinned to the lesson: each Venn is just two numbers, so its tiles are right by construction. Answers on a click. */
  vennSheet: vennSheetSlide,
  /** A printed sheet of authored picture questions (four to an A4 page, at most eight) with a worked answer copy, pinned to the lesson; answers on a click. */
  pictureSheet: pictureSheetSlide,
};

/** The deck the player opens: embedded questions (nothing left to look up) and the tool's page filled in. */
export async function buildDeck(def: Omit<DeckDef, "toolPath"> & { toolPath?: string }): Promise<DeckDef> {
  const toolPath = def.toolPath ?? (def.tool ? ALL_TOOLS.find((t) => t.id === def.tool)?.path : undefined);
  return materializeDeck({ ...def, ...(toolPath ? { toolPath } : {}) }, () => undefined);
}


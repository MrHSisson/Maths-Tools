// Ratio Manipulation → Combining Ratios. Join ratios that share a letter into one ratio, by making the shared part the same number in
// every ratio. The LEVEL is how much scaling is needed (1 none, 2 one or two ratios scaled to a value one of them already has, 3 every ratio
// scaled to the lowest common multiple); Question Options choose how many ratios (two, a chain of three, three sharing a letter), the wording
// (letters or a context), the order (Any Order, the default, or Last and First) and the parts asked for (all of them, or some: A : C from A : B and
// B : C, which leaves the shared letter out and is simplified on its own). Brief: specs/ratio-manipulation-combining.md.
//
// The working is one ratio table: the given ratios first, then the scaled rows (an arrow from each given row to its scaled row, skipping the rows
// between), then the joined row, then a simplified row when the joined ratio has a common factor. Its columns are the answer's letters in the
// order asked (then any letters left out), so a given written `B : A` is entered under the right letters and the answer row reads straight off.
import {
  rStepBuild, randInt, pick, pickActive, gcd, gcdAll, lcm, resolveMultiSelectValues, withExtras,
  type DifficultyLevel, type WordedQuestion, type ToolMultiSelect, type RStepBuildOptions,
} from "../../shared";

// ── Question Options ──────────────────────────────────────────────────────────

const COMBINE_RATIOS: ToolMultiSelect = {
  key: "ratios", tab: "questions", label: "Ratios", balanced: true,
  options: [
    { value: "two", label: "Two", defaultActive: true },
    { value: "chain", label: "Three in a Chain", defaultActive: false },
    { value: "star", label: "Three Sharing a Letter", defaultActive: false },
  ],
};
const COMBINE_WORDING: ToolMultiSelect = {
  key: "wording", tab: "questions", label: "Wording", balanced: true,
  options: [
    { value: "letters", label: "Letters", defaultActive: true },
    { value: "context", label: "Context", defaultActive: false },
  ],
};
const COMBINE_ORDER: ToolMultiSelect = {
  key: "order", tab: "questions", label: "Order", exclusive: true,
  options: [
    { value: "anyOrder", label: "Any Order", defaultActive: true },
    { value: "lastFirst", label: "Last and First", defaultActive: false },
  ],
};
const COMBINE_ASKED: ToolMultiSelect = {
  key: "askedParts", tab: "questions", label: "Parts Asked For", balanced: true,
  options: [
    { value: "allParts", label: "All The Parts", defaultActive: true },
    { value: "someParts", label: "Some Of The Parts", defaultActive: false },
  ],
};
export const COMBINE_POOLS = [COMBINE_RATIOS, COMBINE_WORDING, COMBINE_ORDER, COMBINE_ASKED];

// ── The question: items, given ratios, the order asked ────────────────────────

/** One given ratio: item `a` : item `b` = `x` : `y`, written in this order. Items are indexes into `names` (the natural order A, B, C, D). */
export interface Given { a: number; b: number; x: number; y: number }
export interface CombineSpec {
  /** The name of each item in natural order: letters, or a context's words. */
  names: string[];
  /** A short line first, for a context: "Fruit in a bowl." Absent for letters. */
  intro?: string;
  /** The given ratios, in the order they are listed in the question. */
  givens: Given[];
  /** The items the answer asks for, in the order asked: all of them, or some (at least two). Leaving a letter out, A : C from A : B and B : C, is simplified on its own. */
  order: number[];
}

export interface Solution {
  /** The joined ratio before simplifying, per item. */
  joined: number[];
  /** The common factor of the joined ratio (1 when it is already in simplest form). */
  g: number;
  /** The answer in simplest form, per item. */
  answer: number[];
  /** The whole-number factor each given ratio is scaled by (1 = not scaled), in the order of `givens`. */
  factors: number[];
  /** The items that appear in more than one given ratio. */
  links: number[];
  /** The parts asked for, in the order asked, in their own simplest form (the same as `answer` when every part is asked for). */
  asked: number[];
  /** The common factor of the asked parts (1 when they are already in simplest form). */
  askedG: number;
}

const valueOf = (g: Given, item: number) => (g.a === item ? g.x : g.b === item ? g.y : 0);
const otherItem = (g: Given, item: number) => (g.a === item ? g.b : g.a);

/** The joined ratio: scale every ratio so each shared part matches (at the lowest common multiple), then join. Two ratios, or three sharing one letter, make the
 *  shared part their lowest common multiple in one step; a chain of three joins the first two, then the third to the result. */
export const solve = (spec: CombineSpec): Solution => {
  const { names, givens } = spec;
  const count = names.map(() => 0);
  givens.forEach((g) => { count[g.a]++; count[g.b]++; });
  const links = count.map((c, i) => (c > 1 ? i : -1)).filter((i) => i >= 0);
  const joined = names.map(() => 0);
  const factors = givens.map(() => 1);

  if (links.length === 1) {
    const S = links[0];
    const M = givens.reduce((m, g) => lcm(m, valueOf(g, S)), 1);
    givens.forEach((g, i) => {
      const f = M / valueOf(g, S);
      factors[i] = f;
      joined[S] = M;
      joined[otherItem(g, S)] = valueOf(g, otherItem(g, S)) * f;
    });
  } else if (links.length === 2 && givens.length === 3) {
    const [B, C] = links;
    const mid = givens.findIndex((g) => (g.a === B && g.b === C) || (g.a === C && g.b === B));
    const i1 = givens.findIndex((g, i) => i !== mid && (g.a === B || g.b === B));
    const i3 = givens.findIndex((g, i) => i !== mid && (g.a === C || g.b === C));
    const [r1, r2, r3] = [givens[i1], givens[mid], givens[i3]];
    const end1 = otherItem(r1, B), end3 = otherItem(r3, C);
    const M1 = lcm(valueOf(r1, B), valueOf(r2, B));
    const f1 = M1 / valueOf(r1, B), f2 = M1 / valueOf(r2, B);
    const jC = valueOf(r2, C) * f2;
    const M2 = lcm(jC, valueOf(r3, C));
    const h1 = M2 / jC, h2 = M2 / valueOf(r3, C);
    joined[end1] = valueOf(r1, end1) * f1 * h1; joined[B] = M1 * h1; joined[C] = M2; joined[end3] = valueOf(r3, end3) * h2;
    factors[i1] = f1 * h1; factors[mid] = f2 * h1; factors[i3] = h2;
  } else throw new Error("combining ratios: the given ratios must share one letter, or form a chain of three");

  const g = gcdAll(joined);
  const askedParts = spec.order.map((i) => joined[i]), askedG = gcdAll(askedParts);
  return { joined, g, answer: joined.map((v) => v / g), factors, links, asked: askedParts.map((v) => v / askedG), askedG };
};

// ── Wording ───────────────────────────────────────────────────────────────────

const LETTERS = ["A", "B", "C", "D"];
/** Four things in each context, so a three-ratio question has a name for every item. */
const COMBINE_CONTEXTS: { intro: string; names: string[] }[] = [
  { intro: "Counters in a bag.", names: ["red", "blue", "green", "yellow"] },
  { intro: "Fruit in a bowl.", names: ["apples", "pears", "plums", "grapes"] },
  { intro: "Pets at a vet.", names: ["cats", "dogs", "rabbits", "hamsters"] },
  { intro: "Songs on a playlist.", names: ["pop", "rock", "jazz", "folk"] },
  { intro: "Books on a shelf.", names: ["science", "maths", "English", "history"] },
];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const shuffle = <T,>(xs: T[]): T[] => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = randInt(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ratioText = (...x: number[]) => x.join(" : ");

// ── The working: one ratio table ──────────────────────────────────────────────

/** Where each arrow sits so none crosses another: the left side, then the right, then a lane further out. Arrows that overlap in height are kept apart. */
const placeArrows = (spans: [number, number][]) => {
  const sides: ("left" | "right")[] = [], lanes: number[] = [];
  spans.forEach(([from, to], i) => {
    let done = false;
    for (let lane = 0; !done; lane++) {
      for (const side of ["left", "right"] as const) {
        if (done) break;
        const clash = spans.slice(0, i).some((s, j) => sides[j] === side && lanes[j] === lane && !(s[1] < from || to < s[0]));
        if (!clash) { sides.push(side); lanes.push(lane); done = true; }
      }
    }
  });
  return { sides, lanes };
};

export const tableFor = (spec: CombineSpec, sol: Solution) => {
  const { names, givens, order } = spec;
  const name = (i: number) => names[i];
  // the columns are the letters asked for, in the order asked, then any left out
  const omitted = names.map((_, i) => i).filter((i) => !order.includes(i));
  const columns = [...order, ...omitted];
  const row = (vals: Map<number, number>) => columns.map((item) => (vals.has(item) ? String(vals.get(item)) : " "));
  const givenVals = (g: Given, f = 1) => new Map<number, number>([[g.a, g.x * f], [g.b, g.y * f]]);
  const rows: string[][] = [], ops: string[] = [], spans: [number, number][] = [], captions: string[] = [];
  const marks: [number, number][] = [];
  const col = (item: number) => columns.indexOf(item);

  givens.forEach((g) => { rows.push(row(givenVals(g))); captions.push(`Write ${name(g.a)} : ${name(g.b)} = ${ratioText(g.x, g.y)}`); });
  // Where each ratio's shared parts finish up: its scaled row, or its own given row when it is not scaled.
  const rowOf = givens.map((_, i) => i);
  const shared = sol.links;
  const sharedValues = shared.length === 1 ? givens.map((g) => valueOf(g, shared[0])) : [];
  const commonIsNew = shared.length === 1 && !sharedValues.includes(sol.joined[shared[0]]);
  let firstScaled = true;
  givens.forEach((g, i) => {
    const f = sol.factors[i];
    if (f === 1) return;
    rows.push(row(givenVals(g, f)));
    rowOf[i] = rows.length - 1;
    spans.push([i, rows.length - 1]); ops.push(`\\times ${f}`);
    const becomes = shared.filter((s) => g.a === s || g.b === s).map((s) => `${name(s)} becomes ${valueOf(g, s) * f}`);
    const distinct = sharedValues.filter((v, k) => sharedValues.indexOf(v) === k).sort((p, q) => p - q);
    const why = firstScaled && commonIsNew ? `${distinct.join(" and ")} ${distinct.length === 2 ? "both" : "all"} go into ${sol.joined[shared[0]]}. ` : "";
    firstScaled = false;
    captions.push(`${why}Multiply every part by ${f}${becomes.length ? `, so ${becomes.join(" and ")}` : ""}`);
  });
  const anyScaled = sol.factors.some((f) => f !== 1);
  givens.forEach((g, i) => shared.filter((s) => g.a === s || g.b === s).forEach((s) => marks.push([rowOf[i], col(s)])));
  rows.push(row(new Map(sol.joined.map((v, i) => [i, v] as [number, number]))));
  captions.push(anyScaled ? "The shared parts now match, so write them as one ratio" : "The shared parts already match, so write them as one ratio");
  const joinedRow = rows.length - 1;
  let emphasis: number[];
  if (omitted.length === 0) {
    if (sol.g > 1) {
      spans.push([joinedRow, rows.length]); ops.push(`\\div ${sol.g}`);
      rows.push(row(new Map(sol.answer.map((v, i) => [i, v] as [number, number]))));
      captions.push(`Every part divides by ${sol.g}: simplest form`);
    }
    emphasis = [rows.length - 1];
  } else {
    // only some parts are asked for: they are simplified on their own, whatever the joined ratio does
    const askedNames = order.map(name).join(" : ");
    if (sol.askedG > 1) {
      spans.push([joinedRow, rows.length]); ops.push(`\\div ${sol.askedG}`);
      rows.push(row(new Map(order.map((item, k) => [item, sol.asked[k]] as [number, number]))));
      captions.push(`Leave out ${omitted.map(name).join(" and ")}, then divide by ${sol.askedG}: ${askedNames} = ${ratioText(...sol.asked)}`);
      emphasis = [rows.length - 1];
    } else {
      order.forEach((item) => marks.push([joinedRow, col(item)]));
      captions[joinedRow] += `. Leave out ${omitted.map(name).join(" and ")}: ${askedNames} = ${ratioText(...sol.asked)}`;
      emphasis = [];
    }
  }
  const { sides, lanes } = placeArrows(spans);
  const opts: RStepBuildOptions = { spans, sides, lanes, emphasis, marks, captions };
  return { headers: columns.map((i) => cap(name(i))), rows, ops, opts };
};

// ── Building the question ─────────────────────────────────────────────────────

const keyOf = (spec: CombineSpec, level: DifficultyLevel) =>
  `cmb-${level}-${spec.names.join("_")}-${spec.givens.map((g) => `${g.a}${g.b}_${g.x}_${g.y}`).join("-")}-${spec.order.join("")}`;

/** The question and working for one fully chosen spec. The generator and the deck builder both make questions here. `short` leaves "in its simplest form" off the last line (book work says it once, above the grid). */
export const combineQuestion = (spec: CombineSpec, level: DifficultyLevel, style: { short?: boolean } = {}): WordedQuestion => {
  const sol = solve(spec);
  const { headers, rows, ops, opts } = tableFor(spec, sol);
  const name = (i: number) => spec.names[i];
  const ans = ratioText(...sol.asked);
  return {
    kind: "worded",
    lines: [
      ...(spec.intro ? [spec.intro] : []),
      ...spec.givens.map((g) => `${name(g.a)} : ${name(g.b)} = $${ratioText(g.x, g.y)}$`),
      `Write ${spec.order.map(name).join(" : ")}${style.short ? "" : " in its simplest form"}.`,   // book work says "simplest form" once, above the grid
    ],
    answer: ans.replace(/\s/g, ""), answerLatex: ans,
    working: rStepBuild("Write the ratios", headers, rows, ops, opts),
    key: keyOf(spec, level), difficulty: level,
  };
};

/** The input a deck author gives: the names in natural order, each given as [name, name, x, y], and the order asked (default: natural). */
export interface CombineInput { names: string[]; givens: [string, string, number, number][]; ask?: string[]; /** A short line first, for a context: "Fruit in a bowl." */ intro?: string }
export const specFromInput = (input: CombineInput): CombineSpec => {
  const idx = (n: string) => { const i = input.names.indexOf(n); if (i < 0) throw new Error(`combining ratios: no item named ${n}`); return i; };
  const order = (input.ask ?? input.names).map(idx);
  if (order.length < 2 || order.length > input.names.length || new Set(order).size !== order.length) throw new Error("combining ratios: the answer must name at least two of the items, each once");
  return { names: input.names, ...(input.intro ? { intro: input.intro } : {}), givens: input.givens.map(([a, b, x, y]) => ({ a: idx(a), b: idx(b), x, y })), order };
};

/** A check for a fixed question: the answer satisfies every given ratio (parts cross-multiply equal), has whole positive parts and is in simplest form. It does not
 *  reuse the scaling that made the answer, so a slip in `solve` cannot hide in it. Throws with a message naming the question. */
export const checkCombineAnswer = (spec: CombineSpec, label = "question"): void => {
  const sol = solve(spec);
  for (const g of spec.givens) {
    if (g.x * sol.answer[g.b] !== g.y * sol.answer[g.a]) throw new Error(`${label}: the answer ${sol.answer.join(" : ")} does not give ${spec.names[g.a]} : ${spec.names[g.b]} = ${g.x} : ${g.y}`);
  }
  if (sol.answer.some((v) => !Number.isInteger(v) || v <= 0)) throw new Error(`${label}: the answer has a part that is not a positive whole number`);
  if (gcdAll(sol.answer) !== 1) throw new Error(`${label}: the answer ${sol.answer.join(" : ")} is not in simplest form`);
  // the parts asked for: each pair is in the joined ratio's proportion, whole, and in simplest form
  const { order } = spec;
  for (let a = 0; a < order.length; a++) for (let b = a + 1; b < order.length; b++) {
    if (sol.asked[a] * sol.joined[order[b]] !== sol.asked[b] * sol.joined[order[a]]) throw new Error(`${label}: ${sol.asked.join(" : ")} is not ${order.map((i) => spec.names[i]).join(" : ")} in the joined ratio ${sol.joined.join(" : ")}`);
  }
  if (sol.asked.some((v) => !Number.isInteger(v) || v <= 0) || gcdAll(sol.asked) !== 1) throw new Error(`${label}: the asked parts ${sol.asked.join(" : ")} are not whole numbers in simplest form`);
  if (!needsEveryGiven(spec)) throw new Error(`${label}: one of the given ratios is not needed to find ${order.map((i) => spec.names[i]).join(" : ")}`);
};

/** Does finding the parts asked for use every given ratio? (A : C from A : B and B : C does; A : B from the same two does not: it is given.) Asked for with a ratio left out,
 *  the letters asked for would still be linked: so that ratio was not needed. */
export const needsEveryGiven = (spec: CombineSpec): boolean => {
  const linked = (skip: number) => {
    const group = new Map<number, number>(spec.names.map((_, i) => [i, i] as [number, number]));
    const root = (i: number): number => (group.get(i) === i ? i : root(group.get(i) as number));
    spec.givens.forEach((g, k) => { if (k !== skip) group.set(root(g.a), root(g.b)); });
    return spec.order.every((i) => root(i) === root(spec.order[0]));
  };
  return linked(-1) && spec.givens.every((_, k) => !linked(k));
};

// ── Drawing the numbers ───────────────────────────────────────────────────────

const divisors = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const coprime = (a: number, b: number) => gcd(a, b) === 1;

/** How the givens are written at Levels 1 and 2 (Level 3 is always in simplest form): all in simplest form (about two questions in three), one ratio not (both parts
 *  multiplied by 2 to 4), or every ratio not, by the same factor, so the joined ratio then has that common factor and the answer needs simplifying. */
type Unsimplified = "none" | "one" | "all";
const pickKind = (allowed: boolean): Unsimplified => {
  if (!allowed) return "none";
  const r = Math.random();
  return r < 0.65 ? "none" : r < 0.82 ? "one" : "all";
};

/** The other part of each ratio, given its shared part as written. `maxE` caps the part, so every scaling is a times-table fact. */
const endsFor = (shared: number[], kind: Unsimplified, maxE: number, common?: number): number[] | null => {
  const gsFor = (S: number) => [2, 3, 4].filter((x) => S % x === 0);
  let u = -1, g = 1;
  if (kind === "one") {
    const i = randInt(0, shared.length - 1), gs = gsFor(shared[i]);
    if (!gs.length) return null;
    u = i; g = pick(gs);
  } else if (kind === "all") {
    const gs = (common ? [common] : [2, 3, 4]).filter((x) => shared.every((S) => S % x === 0));
    if (!gs.length) return null;
    g = pick(gs);
  }
  const out: number[] = [];
  for (let i = 0; i < shared.length; i++) {
    const S = shared[i], cand: number[] = [];
    if (kind === "all" || i === u) { for (let e = 1; e * g <= maxE; e++) if (coprime(e, S / g) && e * g !== S) cand.push(e * g); }
    else for (let e = 1; e <= maxE; e++) if (coprime(e, S) && e !== S) cand.push(e);
    if (!cand.length) return null;
    out.push(pick(cand));
  }
  return out;
};

/** Numbers for ratios that share one letter: `m` ratios, each as its shared part and its other part. */
type Star = { kind: "star"; ratios: { e: number; s: number }[] };
/** Numbers for a chain of three: A : B, B : C, C : D as end, shared, then both parts, then shared and end. */
type Chain = { kind: "chain"; r1: { e: number; s: number }; mid: { b: number; c: number }; r3: { c: number; e: number } };
type Draw = Star | Chain;

const drawStar = (level: DifficultyLevel, m: 2 | 3): Star | null => {
  const maxE = level === "level3" ? (m === 3 ? 6 : 10) : 12;
  let shared: number[];
  if (level === "level1") shared = Array(m).fill(randInt(m === 3 ? 2 : 1, 12));
  else if (level === "level2") {
    if (m === 2) { const s = randInt(1, 6), k = randInt(2, 5); if (s * k > 24) return null; shared = shuffle([s, s * k]); }
    else {
      const M = pick([4, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24]), proper = divisors(M).filter((d) => d < M);
      shared = shuffle(Math.random() < 0.5 ? [pick(proper), M, M] : [pick(proper), pick(proper), M]);
      const small = shared.filter((v) => v < M);
      if (small.length === 2 && small[0] === small[1]) return null;      // two different small values, so the set is not two copies of one
    }
  } else if (m === 2) {
    const p = randInt(2, 7), q = randInt(2, 7);
    if (!coprime(p, q) || p * q > 42) return null;
    shared = [p, q];
  } else shared = shuffle(pick([[2, 3, 5], [2, 3, 7]]));
  const ends = endsFor(shared, pickKind(level !== "level3"), maxE);
  return ends ? { kind: "star", ratios: shared.map((s, i) => ({ s, e: ends[i] })) } : null;
};

const drawChain = (level: DifficultyLevel): Chain | null => {
  const allowUnsimplified = level !== "level3";
  const maxE = level === "level3" ? 6 : 12;
  let a1: number, b1: number, b2: number, c2: number;
  if (level === "level1") { b1 = a1 = randInt(2, 12); b2 = c2 = randInt(2, 12); if (a1 === c2) return null; }
  else if (level === "level2") {
    b1 = randInt(2, 12); b2 = randInt(2, 12);
    a1 = pick(divisors(b1)); c2 = pick(divisors(b2));
    if ((a1 === b1 && c2 === b2) || b1 / a1 > 6 || b2 / c2 > 6) return null;
  } else {
    a1 = randInt(2, 7); b1 = randInt(2, 7); b2 = randInt(1, 6); c2 = randInt(1, 6);
    if (!coprime(a1, b1) || a1 * b1 > 42 || !coprime(b1, b2) || b2 === b1) return null;
    const jC = b2 * a1, M2 = lcm(jC, c2);
    if (jC === c2 || M2 > 60) return null;
  }
  // How the givens are written. The middle ratio of a chain has both its parts shared, so its own common factor is `gm`: 1 when it is in simplest form.
  const gm = gcd(b1, b2), kind = pickKind(allowUnsimplified);
  let ends: number[] | null;
  if (kind === "none") { if (gm !== 1) return null; ends = endsFor([a1, c2], "none", maxE); }
  else if (kind === "one") {
    if (Math.random() < 0.5) { if (gm < 2 || gm > 4) return null; ends = endsFor([a1, c2], "none", maxE); }      // the middle ratio
    else { if (gm !== 1) return null; ends = endsFor([a1, c2], "one", maxE); }                                    // one end ratio
  } else { if (gm < 2 || gm > 4) return null; ends = endsFor([a1, c2], "all", maxE, gm); }                         // all three by the same factor
  return ends ? { kind: "chain", r1: { e: ends[0], s: a1 }, mid: { b: b1, c: b2 }, r3: { c: c2, e: ends[1] } } : null;
};

/** Put the numbers on items. Last and First: the plain order (A : B, B : C, C : D, or A : B, B : C, B : D) and the answer in natural order. Any Order: the
 *  letters are shared out at random, each ratio is written either way round, the ratios are listed in any order and the answer is asked in any order. */
const place = (draw: Draw, anyOrder: boolean, names: string[]): CombineSpec => {
  const n = names.length;
  const items = Array.from({ length: n }, (_, i) => i);
  const flip = (g: Given): Given => (anyOrder && Math.random() < 0.5 ? { a: g.b, b: g.a, x: g.y, y: g.x } : g);
  let givens: Given[];
  if (draw.kind === "star") {
    const perm = anyOrder ? shuffle(items) : items;
    const S = anyOrder ? perm[0] : 1, ends = anyOrder ? perm.slice(1) : items.filter((i) => i !== 1);
    givens = draw.ratios.map((r, i) => flip(!anyOrder && i === 0 ? { a: ends[0], b: S, x: r.e, y: r.s } : { a: S, b: ends[i], x: r.s, y: r.e }));
  } else {
    const p = anyOrder ? shuffle(items) : items;
    givens = [flip({ a: p[0], b: p[1], x: draw.r1.e, y: draw.r1.s }), flip({ a: p[1], b: p[2], x: draw.mid.b, y: draw.mid.c }), flip({ a: p[2], b: p[3], x: draw.r3.c, y: draw.r3.e })];
  }
  return { names, givens: anyOrder ? shuffle(givens) : givens, order: anyOrder ? shuffle(items) : items };
};

// ── The generator ─────────────────────────────────────────────────────────────

const FALLBACK: Record<DifficultyLevel, CombineInput> = {
  level1: { names: ["A", "B", "C"], givens: [["A", "B", 3, 4], ["B", "C", 4, 7]] },
  level2: { names: ["A", "B", "C"], givens: [["A", "B", 5, 2], ["B", "C", 4, 5]] },
  level3: { names: ["A", "B", "C"], givens: [["A", "B", 2, 5], ["B", "C", 3, 4]] },
};

/** Draw the numbers, the names and the order for one question, or null when the options cannot be met. */
export const drawSpec = (level: DifficultyLevel, msv: Record<string, boolean> = {}): CombineSpec | null => {
  const values = resolveMultiSelectValues(COMBINE_POOLS, msv);
  const shape = pickActive(values, COMBINE_RATIOS.options) as "two" | "chain" | "star";
  const wording = pickActive(values, COMBINE_WORDING.options);
  const anyOrder = pickActive(values, COMBINE_ORDER.options) === "anyOrder";
  const askSome = pickActive(values, COMBINE_ASKED.options) === "someParts";
  const n = shape === "two" ? 3 : 4;
  for (let attempt = 0; attempt < 600; attempt++) {
    const draw = shape === "chain" ? drawChain(level) : drawStar(level, shape === "two" ? 2 : 3);
    if (!draw) continue;
    const context = wording === "context" ? pick(COMBINE_CONTEXTS) : null;
    const names = context ? shuffle(context.names).slice(0, n) : LETTERS.slice(0, n);
    let spec = { ...place(draw, anyOrder, names), ...(context ? { intro: context.intro } : {}) };
    if (askSome) {
      // some of the letters: at least two, and the ones that need every given ratio (a letter pair that is given directly is no question)
      const items = names.map((_, i) => i);
      let order: number[] | null = null;
      for (let t = 0; t < 40 && !order; t++) {
        const pickedItems = shuffle(items).slice(0, n === 3 ? 2 : randInt(2, 3));
        const candidate = anyOrder ? pickedItems : [...pickedItems].sort((p, q) => p - q);
        if (needsEveryGiven({ ...spec, order: candidate })) order = candidate;
      }
      if (!order) continue;
      spec = { ...spec, order };
    }
    // two given ratios that are the same pair of numbers (1 : 7 and 1 : 7, or 3 : 4 and 4 : 3) look like one ratio said twice: draw again
    const pairs = spec.givens.map((g) => `${Math.min(g.x, g.y)}-${Math.max(g.x, g.y)}`);
    if (new Set(pairs).size < pairs.length) continue;
    const sol = solve(spec);
    // no calculators: every part of the joined ratio stays within 100, and no part is zero
    if (Math.max(...sol.joined) > 100 || sol.joined.some((v) => !(v > 0))) continue;
    if (askSome && new Set(sol.asked).size === 1) continue;      // not 1 : 1: a ratio that says nothing
    return spec;
  }
  return null;
};

export const genCombining = (level: DifficultyLevel, msv: Record<string, boolean> = {}): WordedQuestion => {
  const spec = drawSpec(level, msv);
  return spec ? combineQuestion(spec, level) : withExtras(combineQuestion(specFromInput(FALLBACK[level]), level), { _fallback: true });
};

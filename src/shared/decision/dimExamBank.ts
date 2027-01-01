// Dimensional Analysis exam bank: the thirteen question types of specs/knowledge/reruns/MA/chains.md, in four categories.
// Scenarios mix the real situations (dimGen's SITUATIONS) with invented ones, which are always labelled "Simulated context".
// Every invented scenario is built answer-first from real dimensions, so the maths is always right. The wording is in dimExamWords.ts.
import type { DecisionProblem, ExamPart } from "./types";
import { QBY, qDim, BASE, dimOf, dimAdd, dimSub, dimScale, dimEq, dimZero, fr, fint, fzero, solveLinear, rankOf, equationsFor, SIM_CONSTANTS, FORMULAS, type Dim3, type Formula, type Factor } from "./dim";
import { symTex, dimTex, andTex, numTex, productTex, formulaTex, unitsTex, M } from "./dimTex";
import { CR, CONST_RELATIONS, SITUATIONS, genDimsNameFor, genDimsConstFor, genConsistent, consistentShow, powersFromSituation, modelTex, joinAnd, pickOne, circleLine, type ConstRel, type DimQuestion, type Situation } from "./dimGen";
import { part, build, chainModel, powersScheme, powersModel } from "./dimExam";
import * as W from "./dimExamWords";

export const EXAM_CATEGORIES = [
  { key: "catCircle", label: "Circle your answer", types: [["circleDim", "A dimension"], ["circleFormula", "The consistent formula"]] },
  { key: "catConsistent", label: "Consistency", types: [["consistent", "Show it is consistent"]] },
  { key: "catDims", label: "Dimensions from a formula", types: [["constant", "A constant"], ["constantWhat", "A constant and what it is"], ["quantity", "A quantity"]] },
  { key: "catPredict", label: "Predict a formula", types: [["powers", "Powers only"], ["showFirst", "Show a dimension first"], ["dimensionless", "Dimensionless constant"], ["explainK", "Explain [k] = 1"], ["stateForce", "State force first"], ["recall", "Recall a constant first"], ["reject", "Reject a model"]] },
] as const;
type ExamType = (typeof EXAM_CATEGORIES)[number]["types"][number][0];
export const EXAM_TYPES: ExamType[] = EXAM_CATEGORIES.flatMap((c) => c.types.map((t) => t[0] as ExamType));

const chance = (p: number): boolean => Math.random() < p;
const mark = (code: string, text: string) => ({ code, text });
const sample = <T,>(xs: readonly T[], n: number): T[] => { const a = [...xs]; const out: T[] = []; while (out.length < n && a.length) out.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return out; };
const the = (name: string): string => (/^the /.test(name) ? name : `the ${name}`);
const Cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const SIM = "Simulated context.";

// ── scenarios ────────────────────────────────────────────────────────────────
interface Scenario { sit: Situation; simulated: boolean; intro: string; /** the sentence saying what depends on what, without the setting */ depends: string }
const FACTOR_IDS = ["mass", "len", "rad", "hgt", "time", "speed", "acc", "area", "vol", "dens", "force", "energy", "power", "press", "omega"];
const TARGET_IDS = Object.keys(W.TARGET_PHRASES);
const phrase = (p: string, thing: string): string => p.replace(/#/g, thing);
const symOf = (id: string): string => (W.FACTOR_PHRASES[id]?.[0] ?? QBY[id].sym);

interface ScenarioOpts { /** a quantity that has to be one of the factors */ must?: string; /** one factor turns out not to matter */ zero?: boolean; gadget?: W.Gadget; /** letters an earlier part has given to a quantity: none may mean something else here */ taken?: Record<string, string> }

/** an invented scenario whose powers are whole numbers, halves or thirds, found by choosing quantities and solving */
export function inventScenario(o: ScenarioOpts = {}): Scenario {
  for (let guard = 0; guard < 4000; guard++) {
    const target = pickOne(TARGET_IDS);
    const n = chance(0.3) && !o.zero ? 2 : 3;
    const constant = !o.must && chance(0.2) ? pickOne(SIM_CONSTANTS).id : undefined;
    const fixed = o.must ?? constant;
    const ids = [...(fixed ? [fixed] : []), ...sample(FACTOR_IDS.filter((id) => id !== fixed && id !== target), n - (fixed ? 1 : 0))];
    if (ids.length !== n || ids.includes(target)) continue;
    const [tsym, tphrase] = W.TARGET_PHRASES[target];
    const syms = [tsym, ...ids.map(symOf)];
    if (new Set(syms).size !== syms.length) continue;
    if (o.taken && [target, ...ids].some((id, i) => o.taken![syms[i]] !== undefined && o.taken![syms[i]] !== id)) continue;
    const cols = ids.map(qDim);
    if (rankOf(cols) !== n) continue;
    const eqs = equationsFor(qDim(target), cols);
    const res = solveLinear(eqs.map((e) => e.coef), eqs.map((e) => e.rhs));
    if (res.status !== "unique") continue;
    const x = res.x;
    if (x.some((p) => Math.abs(p[0] / p[1]) > 3 || p[1] > 3) || (x.some((p) => p[1] === 3) && !chance(0.2))) continue;
    const zeros = x.filter(fzero).length;
    if (zeros !== (o.zero ? 1 : 0)) continue;
    if (fixed && fzero(x[0])) continue; // the quantity the question is built around has to matter
    const g = o.gadget ?? pickOne(W.GADGETS);
    const list = ids.map((id) => (QBY[id].units && id.startsWith("c_") ? `a constant $c$, measured in $${unitsTex(QBY[id].units!)}$` : phrase(W.FACTOR_PHRASES[id][1], W.shortName(g.thing))));
    const factors = ids.map((id, i): [string, number, number, string] => [id, x[i][0], x[i][1], symOf(id)]);
    const depends = pickOne(W.DEPENDS)(phrase(tphrase, W.shortName(g.thing)), joinAnd(list));
    const intro = `${SIM} ${g.where}, ${W.userOf(g.where)} ${W.aThing(g.thing)}. ${depends}`;
    return { simulated: true, intro, depends, sit: { id: "sim", ctx: intro, target, factors, sym: tsym } };
  }
  throw new Error("no scenario");
}
const realScenario = (ok: (s: Situation) => boolean): Scenario | null => {
  const pool = SITUATIONS.filter(ok);
  if (!pool.length) return null;
  const sit = pickOne(pool);
  return { sit, simulated: false, intro: sit.ctx, depends: sit.ctx };
};
/** a mix of real and invented scenarios */
function scenario(o: ScenarioOpts = {}, realShare = 0.3): Scenario {
  if (!o.gadget && chance(realShare)) {
    const r = realScenario((s) => (!o.must || s.factors.some(([id, n]) => id === o.must && n !== 0)) && s.factors.some(([, n]) => n === 0) === !!o.zero);
    if (r) return r;
  }
  return inventScenario(o);
}

/** "find the powers" for a scenario: the worded question, its model answer and scheme */
function powersPart(label: string, s: Scenario, lead: string, given: "dims" | "units" = "dims"): { p: ExamPart; q: DimQuestion } {
  const units = given === "units" || s.sit.factors.some(([id]) => id.startsWith("c_"));
  const q = powersFromSituation(s.sit, { given: units ? "units" : "dims" });
  const letters = andTex(q.data.unknowns);
  const told = units && !s.sit.factors.some(([id]) => id.startsWith("c_"))
    ? ` ${[[s.sit.sym ?? QBY[s.sit.target].sym, s.sit.target], ...s.sit.factors.map((f) => [f[3] ?? QBY[f[0]].sym, f[0]])].filter(([, id]) => QBY[id].units).map(([sym, id]) => `${M(symTex(sym))} is measured in ${M(unitsTex(QBY[id].units!))}`).join(", ")}.`
    : "";
  const prompt = `${lead ? `${lead} ` : ""}${pickOne(W.MODEL)(q.data.formula!, letters)}${told} ${pickOne(W.FIND)(letters)}`;
  return { p: part(label, prompt, powersScheme(q), powersModel(q), q.data, { subTool: "powers", options: { powCtx: "worded" } }, "findPowers"), q };
}

// ── invented formulae with a constant ────────────────────────────────────────
const NAMEABLE: Array<[Dim3, string]> = [
  [dimOf(0, 1, -1), "a speed (or velocity)"], [dimOf(0, 1, -2), "an acceleration"], [dimOf(0, 0, 1), "a time"], [dimOf(1, 0, 0), "a mass"], [dimOf(0, 1, 0), "a length"],
  [dimOf(1, -3, 0), "a density"], [dimOf(1, 0, -2), "a stiffness (or surface tension): a force per unit length"], [dimOf(1, -1, -1), "a viscosity"], [dimOf(0, 0, -1), "a frequency (or angular speed)"],
  [dimOf(0, 2, 0), "an area"], [dimOf(1, 1, -1), "a momentum (or impulse)"], [dimOf(1, 1, -2), "a force"], [dimOf(1, -1, 0), "a mass per unit length"], [dimOf(1, -1, -2), "a pressure"],
];
/** dimensions small enough to be an exam answer */
const tidy = (d: Dim3): boolean => d.every((x) => fint(x) && Math.abs(x[0]) <= 4);
interface Made { rel: ConstRel; dim: Dim3; gadget: W.Gadget; names: string[]; /** letter to quantity, for a later part */ taken: Record<string, string> }
/** (setting, object, the quantity): the sentence that leads into an invented formula; the quantity's phrase already names the object */
const REL_LEADS: Array<(where: string, thing: string, lhs: string) => string> = [
  (w, t, l) => `${w}, there is ${t}, and ${l} is modelled by`,
  (w, t, l) => `${w}, there is ${t}. The designers calculate ${l} using`,
  (w, t, l) => `${w}, a rule for ${t} gives ${l} as`,
  (w, t, l) => `${w}, there is ${t}, with ${l} given by the formula`,
  (w, t, l) => `${w}, the code for ${t} sets ${l} to be`,
  (w, t, l) => `${w}, players testing ${t} find that ${l} always satisfies`,
  (w, t, l) => `${w}, the guidebook entry for ${t} states that ${l} is`,
  (w, t, l) => `${w}, the engineers of ${t} work out ${l} from`,
  (w, t, l) => `${w}, there is ${t} for which ${l} is defined by`,
  (w, t, l) => `${w}, tests on ${t} suggest that ${l} follows the law`,
];
/** an invented formula  lhs = k × (product of powers), with the constant's dimensions worked out; `want` says which are acceptable */
function inventRelation(want: (d: Dim3) => boolean, kSym = "c", kName = "the constant"): Made {
  for (let guard = 0; guard < 6000; guard++) {
    const lhs = pickOne(TARGET_IDS);
    const ids = sample(FACTOR_IDS.filter((id) => id !== lhs), chance(0.4) && !want(dimOf(0, 0, 0)) ? 1 : 2);
    const [lsym, lphrase] = W.TARGET_PHRASES[lhs];
    const syms = [lsym, kSym, ...ids.map(symOf)];
    if (new Set(syms).size !== syms.length) continue;
    const exps = ids.map(() => fr(pickOne([1, 1, 2, -1, -2])));
    const sum = ids.reduce<Dim3>((acc, id, i) => dimAdd(acc, dimScale(qDim(id), exps[i])), dimOf(0, 0, 0));
    const dim = dimSub(qDim(lhs), sum);
    if (!tidy(dim) || !want(dim)) continue;
    const g = pickOne(W.GADGETS);
    const others = ids.map((id, i): [string, string, number] => [symOf(id), id, exps[i][0]]);
    const formula = `${symTex(lsym)} = ${productTex([{ sym: kSym, p: fr(1) }, ...others.map(([sym, , p]) => ({ sym, p: fr(p) }))])}`;
    const short = W.shortName(g.thing);
    const names = ids.map((id) => phrase(W.FACTOR_PHRASES[id][1], short));
    const text = `${SIM} ${pickOne(REL_LEADS)(g.where, W.aThing(g.thing), phrase(lphrase, short))} $${formula}$. The formula uses ${joinAnd(names)}, and $${symTex(kSym)}$ is a constant.`;
    return { rel: CR(text, lhs, lsym, others, kSym, kName), dim, gadget: g, names, taken: Object.fromEntries([[lsym, lhs], ...others.map(([sym, id]) => [sym, id])]) };
  }
  throw new Error("no relation");
}

/** the "show that" or "find" part for a constant */
function dimsPart(label: string, rel: ConstRel, ask: "find" | "show", lead = ""): { p: ExamPart; q: DimQuestion } {
  const q = genDimsConstFor(rel, false);
  const ks = symTex(rel.kSym);
  const kd = dimZero(q.data.answerDim!) ? "1" : dimTex(q.data.answerDim!);
  const prompt = `${lead ? `${lead} ` : ""}${ask === "show" ? pickOne(W.SHOW)(ks, kd) : pickOne(W.FIND_DIMS)(ks)}`;
  const num = rel.num ? [mark("B1", `States that the number is dimensionless: $[${numTex(rel.num)}] = 1$`)] : [];
  const scheme = ask === "show"
    ? [...num, mark("M1", `Uses dimensional analysis on the formula to find the dimensions of $${ks}$`), mark("R1", `Completes a rigorous argument to show that $[${ks}] = ${kd}$`)]
    : [...num, mark("M1", "Writes an equation in dimensions from the formula"), mark("M1", `Rearranges it for $[${ks}]$`), mark("A1", `Obtains $[${ks}] = ${kd}$`)];
  return { p: part(label, prompt, scheme, chainModel(q.data), q.data, { subTool: "dims", options: { dimsAsk: "constant" } }, ask === "show" ? "showConstant" : "constantDims"), q };
}

// ── the thirteen types ───────────────────────────────────────────────────────
const CIRCLE_IDS = ["dens", "force", "weight", "mom", "imp", "energy", "power", "press", "omega", "freq", "stiff", "inertia", "moment", "surf", "visc", "area", "vol", "linmass", "G"];

function circleDim(level: number): DecisionProblem {
  let q = genDimsNameFor(pickOne(CIRCLE_IDS), false, true);
  while (q.data.options!.length < 4) q = genDimsNameFor(pickOne(CIRCLE_IDS), false, true);
  const id = q.data.askId ?? CIRCLE_IDS.find((i) => QBY[i].name === q.data.represents)!;
  const opts = q.data.options!;
  const p = part("(a)", `${pickOne(W.CIRCLE_DIM)(QBY[id].name)} ${circleLine(opts).replace("Circle your answer: ", "")}`, [mark("B1", `Circles $${dimTex(qDim(id))}$`)], chainModel(q.data), q.data, { subTool: "dims", options: { dimsForm: "circle" } }, "circleDims",
    opts.filter((o) => !o.correct).map((o) => `$${o.text}$: ${o.why}`));
  return build("circleDim", "", [p], q.data, level);
}
function circleFormula(level: number): DecisionProblem {
  const q = genConsistent(2, "pick", true);
  const opts = q.data.options!;
  const intro = q.prompt.split(" One of these")[0];
  const p = part("(a)", `${pickOne(W.CIRCLE_FORMULA)} ${circleLine(opts).replace("Circle your answer: ", "")}`, [mark("R1", `Circles ${q.answerText}`)], [q.answerText], q.data, { subTool: "consistent", options: { consAsk: "pick" } }, "circleFormula",
    opts.filter((o) => !o.correct).map((o) => `$${o.text}$: ${o.why}`));
  return build("circleFormula", intro, [p], q.data, level);
}

/** an invented formula with two terms that really do match */
function inventFormula(): { formula: Formula; intro: string } {
  for (let guard = 0; guard < 6000; guard++) {
    const lhs = pickOne(TARGET_IDS);
    const [lsym, lphrase] = W.TARGET_PHRASES[lhs];
    const used = new Map<string, string>();
    const term = (): Factor[] | null => {
      const ids = sample(FACTOR_IDS.filter((id) => id !== lhs), chance(0.3) ? 3 : 2);
      const cols = ids.map(qDim);
      if (rankOf(cols) !== ids.length) return null;
      const eqs = equationsFor(qDim(lhs), cols);
      const res = solveLinear(eqs.map((e) => e.coef), eqs.map((e) => e.rhs));
      if (res.status !== "unique" || res.x.some((p) => !fint(p) || fzero(p) || Math.abs(p[0]) > 3)) return null;
      return ids.map((id, i) => ({ sym: symOf(id), q: id, p: res.x[i] }));
    };
    const a = term(), b = term();
    if (!a || !b || a.map((f) => f.q).sort().join() === b.map((f) => f.q).sort().join()) continue;
    [...a, ...b].forEach((f) => used.set(f.sym, f.q));
    if (used.size > 4 || used.has(lsym)) continue;
    const nums = ["½", "2", undefined, undefined];
    const g = pickOne(W.GADGETS);
    const formula: Formula = { id: "sim", level: 2, lhs: [{ sign: "+", f: [{ sym: lsym, q: lhs, p: fr(1) }] }], rhs: [{ sign: "+", num: pickOne(nums), f: a }, { sign: chance(0.3) ? "−" : "+", num: pickOne(nums), f: b }] };
    const short = W.shortName(g.thing);
    const names = [...used].map(([, id]) => phrase(W.FACTOR_PHRASES[id][1], short));
    return { formula, intro: `${SIM} ${g.where}, ${W.userOf(g.where)} ${W.aThing(g.thing)}. ${Cap(phrase(lphrase, short))} is to be calculated from ${joinAnd(names)}.` };
  }
  throw new Error("no formula");
}
function consistent(level: number): DecisionProblem {
  let q: DimQuestion, intro: string;
  if (chance(0.2)) { q = consistentShow(pickOne(FORMULAS)); intro = q.prompt.split(" Show that")[0]; }
  else { const made = inventFormula(); q = consistentShow(made.formula); intro = made.intro; }
  const d = q.data, dim = dimTex(d.answerDim!), tex = d.formula ?? formulaTex({ lhs: [], rhs: [] });
  const hasNumber = !!d.terms?.some((t) => t.num);
  const chain = `${d.rows.map((r) => `[${r.sym}]`).join(" = ")} = ${dim}`;
  const p = part("(a)", pickOne(W.CONSISTENT)(tex), [
    mark("B1", "States the dimensions of each quantity in the formula"),
    ...(hasNumber ? [mark("E1", "Explains that a number in the formula is dimensionless")] : []),
    mark("M1", "Substitutes the dimensions into each term"),
    mark("R1", `Completes a reasoned argument that every term has dimensions $${dim}$, so the formula is consistent`),
  ], [...chainModel(d), `$${chain}$, so the formula is dimensionally consistent.`], d, { subTool: "consistent", options: { consAsk: "show" } }, "showConsistent");
  return build("consistent", intro, [p], d, level);
}

const realRelation = (ok: (r: ConstRel) => boolean): ConstRel => pickOne(CONST_RELATIONS.filter(ok));
function constant(level: number): DecisionProblem {
  const rel = chance(0.15) ? realRelation(() => true) : inventRelation((d) => !dimZero(d)).rel;
  const { p, q } = dimsPart("(a)", rel, "find");
  return build("constant", rel.text, [p], q.data, level);
}
function constantWhat(level: number): DecisionProblem {
  const made = inventRelation((d) => NAMEABLE.some(([n]) => dimEq(n, d)));
  const name = NAMEABLE.find(([n]) => dimEq(n, made.dim))![1];
  const a = dimsPart("(a)", made.rel, "find");
  const b = part("(b)", pickOne(W.WHAT_IS)(symTex(made.rel.kSym)), [mark("E1", `States that it could be ${name}`)], [`It has the dimensions of ${name}.`], undefined, { subTool: "dims", options: { dimsAsk: "constant" } }, "whatIs");
  return build("constantWhat", made.rel.text, [a.p, b], a.q.data, level);
}
const INVENTED_NAMES = ["grip rating", "drag index", "boost factor", "stretch score", "flow number", "stability value", "charge rating", "glide index", "impact factor", "spin number", "lift score", "damping value"];
function quantity(level: number): DecisionProblem {
  const name = pickOne(INVENTED_NAMES);
  const made = inventRelation((d) => !dimZero(d), "s", `the ${name}`);
  const rel: ConstRel = { ...made.rel, text: made.rel.text.replace("$s$ is a constant", `$s$ is called the ${name}`) };
  const { p, q } = dimsPart("(a)", rel, "show");
  return build("quantity", rel.text, [p], q.data, level);
}

function powers(level: number): DecisionProblem {
  const s = scenario({ zero: chance(0.2) });
  const { p, q } = powersPart("(a)", s, "", chance(0.2) ? "units" : "dims");
  return build("powers", s.intro, [p], q.data, level);
}

const REAL_PAIRS: Array<[string, string, string]> = [["G", "F", "G"], ["I", "E", "inertia"], ["κ", "E", "stiff"], ["η", "F", "visc"], ["σ", "F", "surf"]];
function showFirst(level: number): DecisionProblem {
  if (chance(0.25)) {
    const [k, lhs, qid] = pickOne(REAL_PAIRS);
    const rel = pickOne(CONST_RELATIONS.filter((r) => r.kSym === k && r.lhsSym === lhs));
    const s = realScenario((x) => x.factors.some(([id, n]) => id === qid && n !== 0))!;
    const a = dimsPart("(a)", rel, "show");
    const b = powersPart("(b)", s, s.intro);
    return build("showFirst", rel.text, [a.p, b.p], b.q.data, level);
  }
  const c = pickOne(SIM_CONSTANTS);
  const made = inventRelation((d) => dimEq(d, qDim(c.id)));
  const s = inventScenario({ must: c.id, gadget: made.gadget, taken: made.taken });
  const a = dimsPart("(a)", made.rel, "show");
  // part (a) has just established the constant's dimensions, so (b) refers back to it
  const lead = s.depends.replace(/, measured in \$[^$]*\$/, " from part (a)").replace("a constant $c$ from part (a)", "the constant $c$ from part (a)");
  const b = powersPart("(b)", s, lead);
  return build("showFirst", made.rel.text, [a.p, b.p], b.q.data, level);
}

/** a relation between a gadget's quantities that needs only a number, then a second model for the same gadget */
function dimensionless(level: number): DecisionProblem {
  const made = inventRelation(dimZero, "k", "a constant");
  const s = inventScenario({ gadget: made.gadget, taken: made.taken });
  const q = genDimsConstFor(made.rel, false);
  const a = part("(a)", pickOne([
    "Given that this formula is dimensionally consistent, show that $k$ is dimensionless.",
    "The formula is dimensionally consistent. Show that $k$ has no dimensions.",
    "Use dimensional analysis to show that $[k] = 1$.",
    "Show, using dimensions, that $k$ must be a dimensionless constant.",
    "Assuming the formula is consistent, prove that $[k] = 1$.",
    "By considering each side of the formula, show that $k$ has no dimensions.",
    "Explain, with a dimensional argument, why $k$ is just a number.",
    "Verify that the constant $k$ is dimensionless.",
    "Show that $k$ has no dimensions, given that the formula is consistent.",
    "Demonstrate that $[k] = 1$, justifying each step.",
  ]), [mark("M1", "Puts the dimensions of each quantity into the formula"), mark("R1", "Completes a rigorous argument that $[k] = 1$")], chainModel(q.data), q.data, { subTool: "dims", options: { dimsAsk: "constant" } }, "showDimensionless");
  const b = powersPart("(b)", s, s.depends);
  return build("dimensionless", made.rel.text, [a, b.p], b.q.data, level);
}

function explainK(level: number): DecisionProblem {
  const s = scenario({ zero: chance(0.3) });
  const q = powersFromSituation(s.sit);
  const a = part("(a)", pickOne(W.EXPLAIN_K), [mark("E1", "States that $k$ is dimensionless (not just “a constant” or “has no units”)")], ["$k$ is dimensionless: it has no dimensions in $M$, $L$ or $T$."], undefined, undefined, "explainK");
  const letters = andTex(q.data.unknowns);
  const b = part("(b)", pickOne(W.FIND)(letters), powersScheme(q), powersModel(q), q.data, { subTool: "powers" }, "findPowers");
  // the model is stated without saying k is dimensionless: that is what (a) asks
  return build("explainK", `${s.intro} It is suggested that $${q.data.formula!}$, where ${letters} are constants and $[k] = 1$.`, [a, b], q.data, level);
}

function stateForce(level: number): DecisionProblem {
  const c = pickOne(SIM_CONSTANTS);
  const s = inventScenario({ must: c.id });
  const q = genDimsNameFor("force", false, false);
  const a = part("(a)", pickOne(W.STATE)("force", "F"), [mark("B1", "States $MLT^{-2}$")], chainModel(q.data), q.data, { subTool: "dims", options: {} }, "stateDims");
  const b = powersPart("(b)", s, "", "units");
  return build("stateForce", s.intro, [a, b.p], b.q.data, level);
}

/** the model answer's working uses the library's letter for a quantity: write it with the question's letter instead */
const relettered = (lines: string[], from: string, to: string): string[] =>
  from === to ? lines : lines.map((l) => l.split(/(\\[a-zA-Z]+|[a-zA-Z])/).map((t) => (t === from ? to : t)).join(""));

const RECALL = ["stiff", "visc", "surf", "dens", "press", "power", "energy"];
function recall(level: number): DecisionProblem {
  const id = pickOne(RECALL);
  const s = scenario({ must: id }, 0.3);
  const factor = s.sit.factors.find((f) => f[0] === id)!;
  const q = genDimsNameFor(id, false, false);
  const a = part("(a)", pickOne(W.STATE)(the(QBY[id].name), symTex(factor[3] ?? QBY[id].sym)), [mark("B1", `States $${dimTex(qDim(id))}$`)], relettered(chainModel(q.data), symTex(QBY[id].sym), symTex(factor[3] ?? QBY[id].sym)), q.data, { subTool: "dims", options: {} }, "stateDims");
  const b = powersPart("(b)", s, "");
  return build("recall", s.intro, [a, b.p], b.q.data, level);
}

/** the quantity whose power has to be 0 because nothing else has one of its base dimensions */
const alone = (s: Situation): { idx: number; col: number } | null => {
  const idx = s.factors.findIndex(([, n]) => n === 0);
  if (idx < 0) return null;
  for (let c = 0; c < 3; c++) if (!fzero(qDim(s.factors[idx][0])[c]) && fzero(qDim(s.target)[c]) && s.factors.every(([id], i) => i === idx || fzero(qDim(id)[c]))) return { idx, col: c };
  return null;
};
const STUDENTS = ["Anna", "Ben", "Cara", "Dev", "Elin", "Femi", "Gus", "Hana", "Isaac", "Jaya", "Kofi", "Lena"];
function reject(level: number): DecisionProblem {
  let s = scenario({ zero: true });
  while (!alone(s.sit)) s = scenario({ zero: true });
  // the quantity that drops out is written last, so both models keep the same letter for the same quantity
  const out = alone(s.sit)!;
  s = { ...s, sit: { ...s.sit, factors: [...s.sit.factors.filter((_, i) => i !== out.idx), s.sit.factors[out.idx]] } };
  const { col } = out;
  const idx = s.sit.factors.length - 1;
  const all = powersFromSituation(s.sit);
  const kept = powersFromSituation(s.sit, { drop: idx });
  const syms = s.sit.factors.map((f) => ({ sym: f[3] ?? QBY[f[0]].sym }));
  const tsym = s.sit.sym ?? QBY[s.sit.target].sym;
  const zsym = symTex(syms[idx].sym);
  const [s1, s2] = sample(STUDENTS, 2);
  const withIt = modelTex(tsym, syms, all.data.unknowns, true);
  const without = modelTex(tsym, syms.filter((_, i) => i !== idx), kept.data.unknowns, true);
  const claim = pickOne([
    `${s1} suggests that $${withIt}$, while ${s2} suggests that $${without}$.`,
    `${s1} writes $${withIt}$. ${s2} thinks $${zsym}$ makes no difference and writes $${without}$.`,
    `Two models are proposed: ${s1}'s, $${withIt}$, and ${s2}'s, $${without}$.`,
    `${s2} proposes $${without}$, but ${s1} believes the model should be $${withIt}$.`,
    `${s1} and ${s2} disagree. ${s1}'s model is $${withIt}$ and ${s2}'s model is $${without}$.`,
  ]);
  const a = part("(a)", pickOne(W.REJECT), [mark("M1", `Shows that the power of $${zsym}$ must be 0, as nothing else has dimension $${BASE[col]}$`), mark("A1", `Rejects ${s1}'s model`)],
    [`${s1}'s model should be rejected: $${zsym}$ is the only quantity with dimension $${BASE[col]}$ and $${symTex(tsym)}$ has none, so its power must be 0.`], all.data, { subTool: "powers", options: { powAsk: "zero" } }, "explainReject");
  const b = part("(b)", pickOne([
    "For the model you did not reject, find the powers.",
    "Find the values of the constants in the other model.",
    "Complete the other model by finding its powers.",
    "Use dimensional analysis to find the powers in the model that remains.",
    "Now find the unknown powers in the model you kept.",
    "Hence find the powers in the correct model.",
    "For the surviving model, determine the values of the constants.",
    "Work out the powers in the model that could be right.",
    "Find the constants for the model that was not rejected.",
    "Determine the powers that make the remaining model consistent.",
  ]), [mark("M1", "Forms equations by comparing the powers of the base dimensions"), mark("A1", `Obtains ${kept.answerText}`)], powersModel(kept), kept.data, { subTool: "powers", options: { powCtx: "worded" } }, "findPowers");
  return build("reject", `${s.intro} In each model the powers are constants. ${claim}`, [a, b], kept.data, level);
}

const BUILDERS: Record<ExamType, (level: number) => DecisionProblem> = { circleDim, circleFormula, consistent, constant, constantWhat, quantity, powers, showFirst, dimensionless, explainK, stateForce, recall, reject };

/** a question of one type, of one category (a random type in it), or of any type ("any": the Randomise button) */
export function generateBankQuestion(level: number, key: string): DecisionProblem {
  const cat = EXAM_CATEGORIES.find((c) => c.key === key);
  const type = cat ? (pickOne(cat.types as readonly (readonly [string, string])[])[0] as ExamType) : key === "any" ? pickOne(EXAM_TYPES) : (key as ExamType);
  const problem = (BUILDERS[type] ?? BUILDERS.powers)(level);
  problem.exam!.parts.forEach((x) => { delete x.practise; }); // "Practise this" opens a tab of the same tool, and the skill tabs are on the practice tool
  return problem;
}

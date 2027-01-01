// Graphical LP (DD2), the generator of the Reasoning sub-tool, Level 1: notice. Two questions read from the graph:
// - "redundant": a region is built as usual (two sloped lines) and ONE more line is added afterwards, placed so that the whole region lies strictly inside it, so it never touches R.
//   It is made as an implied constraint so the working has a real argument: a looser bound implied by one line and x, y ≥ 0, a looser sum of two lines, or a looser parallel line.
// - "binding": a Level 1 Solve question that also asks which limits are used up at the optimum (a limit with something left over has slack).
// Every draw goes through Math.random; the shading is drawn last (R45).
import { type GLine, type Pt, countsOk, regionVertices, toNum } from "./lpGraph";
import { graphWindow } from "./lpGraphView";
import { CONTEXTS, type Context, letDef, pick, ri, shuffled } from "./lpGen";
import type { Var } from "./lp";
import { type GxData, type GxProof, type GxQuestion, type GxStart, plainPt, showOf, sloped, styleOf, texLine, usable, usesResources, words } from "./lpGraphGen";
import { generateSolve } from "./lpGraphSolveGen";
import { generateChange } from "./lpGraphChangeGen";
import { constraintText, fmtFr } from "./lpGraphView";
import { fr } from "./dim";

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a: number, b: number): number => (a * b) / gcd(a, b);
const NAME = "ABCDEF";
const value = (l: { a: number; b: number }, v: Pt): number => l.a * toNum(v[0]) + l.b * toNum(v[1]);

interface Redundant { line: GLine; proof: (names: number[]) => GxProof }
/** one extra line that the region of `base` lies strictly inside, with the reason; null if this region does not suit */
function redundantFor(base: readonly GLine[]): Redundant | null {
  const vs = regionVertices(base);
  const how = pick(["bound", "bound", "sum", "parallel"] as const);
  if (how === "bound") {
    const via = ri(0, base.length - 1), l = base[via], axis: "x" | "y" = pick(["x", "y"]);
    const k = axis === "x" ? l.a : l.b;
    const reach = l.c / k; // the line and y ≥ 0 (or x ≥ 0) give x ≤ c/a (y ≤ c/b)
    const bound = Math.ceil(reach) + ri(1, 3);
    return { line: axis === "x" ? { a: 1, b: 0, op: "≤", c: bound } : { a: 0, b: 1, op: "≤", c: bound }, proof: (n) => ({ how: "bound", axis, via: n[via] }) };
  }
  if (how === "parallel") {
    const of = ri(0, base.length - 1), l = base[of];
    const step = l.a * l.b; // a and b are coprime, so the next whole-intercept line is c + a·b
    const c = l.c + step * ri(1, 2);
    return { line: { a: l.a, b: l.b, op: "≤", c }, proof: (n) => ({ how: "parallel", of: n[of] }) };
  }
  // a looser sum: λ1·(line i) + λ2·(line j), with the right-hand side raised to the next whole-intercept value
  const [i, j] = [0, 1];
  const [m1, m2] = pick([[1, 1], [1, 2], [2, 1]] as const);
  const p = m1 * base[i].a + m2 * base[j].a, q = m1 * base[i].b + m2 * base[j].b, r0 = m1 * base[i].c + m2 * base[j].c;
  if (p > 16 || q > 16) return null;
  const L = lcm(p, q);
  let c = L * (Math.floor(r0 / L) + 1);
  if (vs.some((v) => p * toNum(v[0]) + q * toNum(v[1]) >= c)) return null;
  c = Math.max(c, r0 + 1);
  if (c / p > 2.2 * Math.max(...vs.map((v) => toNum(v[0]))) || c / q > 2.2 * Math.max(...vs.map((v) => toNum(v[1])))) return null;
  return { line: { a: p, b: q, op: "≤", c }, proof: (n) => ({ how: "sum", parts: [[m1, n[i]], [m2, n[j]]], sum: { a: p, b: q, c: r0 } }) };
}

interface ReasonOptions { start: string[]; shading: string[]; show?: string; types: string[]; changes?: string[] }
export function generateReason(level: number, o: ReasonOptions): GxQuestion {
  // Level 2 is the change questions (its own generator); Level 1 is noticing
  if (level === 2) return generateChange({ start: o.start, shading: o.shading, show: o.show, types: o.changes ?? [] });
  const type = pick(o.types.length ? o.types : ["redundant"]) === "binding" ? "binding" : "redundant";
  if (type === "binding") return binding(o);
  const startPick = pick(o.start.length ? o.start : ["diagram"]);
  const wantSituation = startPick === "story";
  let result: { lines: GLine[]; index: number; proof: GxProof; ctx?: Context } | null = null;
  for (let t = 0; t < 400 && !result; t++) {
    const base = [sloped("≤", 4, 12), sloped("≤", 4, 12)];
    if (!usable(base, 1)) continue;
    const red = redundantFor(base);
    if (!red) continue;
    const vs = regionVertices(base);
    // the extra line is strictly outside: every corner is strictly on the wanted side
    if (vs.some((v) => value(red.line, v) >= red.line.c)) continue;
    // a limit is never smaller than one of its own coefficients
    if (red.line.a !== 0 && red.line.b !== 0 && red.line.c < Math.max(red.line.a, red.line.b)) continue;
    const index = ri(0, 2);
    const lines = [...base]; lines.splice(index, 0, red.line);
    if (!countsOk(lines)) continue;
    const map = lines.map((_, k) => k).filter((k) => k !== index); // the position of base line 0, 1 in the final order
    const proof = red.proof(map);
    const nSloped = lines.filter((l) => styleOf(l) === "slope").length;
    const pool = wantSituation ? CONTEXTS.filter((c) => usesResources(c, nSloped)) : CONTEXTS;
    if (!pool.length) continue;
    // the region is the base region: the extra line must not be active (checked from outside by the tests too)
    result = { lines, index, proof, ctx: pick(pool) };
  }
  const fb = (): { lines: GLine[]; index: number; proof: GxProof } => ({ lines: [{ a: 2, b: 3, op: "≤", c: 24 }, { a: 4, b: 3, op: "≤", c: 36 }, { a: 1, b: 0, op: "≤", c: 14 }], index: 2, proof: { how: "bound", axis: "x", via: 0 } });
  const chosen = result ?? { ...fb(), ctx: undefined };
  const { lines, index, proof } = chosen;
  const ctx = wantSituation ? chosen.ctx ?? CONTEXTS.find((c) => usesResources(c, 2)) ?? CONTEXTS[0] : undefined;
  const vertices = regionVertices(lines.filter((_, k) => k !== index));
  const items = ctx ? shuffled(ctx.items).slice(0, 2) : [];
  const nouns = ctx ? ([items[0], items[1]] as GxData["nouns"]) : undefined;
  const sentences = ctx && nouns ? words(lines, ctx, nouns) : undefined;
  const start: GxStart = startPick === "diagram" ? "diagram" : wantSituation ? "situation" : "inequalities";
  const list = [...lines.map((l) => `$${texLine(l)}$`), "$x \\ge 0$", "$y \\ge 0$"];
  let prompt: string;
  if (start === "situation" && ctx && nouns && sentences) {
    const vars: Var[] = [{ sym: "x", noun: nouns[0].plural, integer: true }, { sym: "y", noun: nouns[1].plural, integer: true }];
    prompt = `${ctx.intro([nouns[0].plural, nouns[1].plural])} ${letDef(vars, ctx.did)} ${sentences.join(" ")} One of these limits makes no difference to what can be ${ctx.did}. Write down the constraints and draw the feasible region. Which limit is redundant, and why?`;
  } else if (start === "diagram") {
    prompt = "The graph shows the constraints of a linear programming problem, with the feasible region $R$. One of the constraints is redundant. Which one is it, and why?";
  } else {
    prompt = `A feasible region is defined by ${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}. One of the constraints is redundant. Draw the feasible region. Which constraint is redundant, and why?`;
  }
  const shading = pick(o.shading.length ? o.shading : ["out"]) === "in" ? "in" : "out";
  const data: GxData = {
    kind: "reason", level: 1, lines, styles: lines.map(styleOf), start, shading, nouns, sentences, vertices, enclosed: true, win: graphWindow(lines, vertices), show: showOf(o.show),
    reason: { type: "redundant", index, proof },
  };
  const why = proof.how === "bound" ? `it follows from ${NAME[proof.via]} and ${proof.axis === "x" ? "y" : "x"} ≥ 0` : proof.how === "sum" ? `it follows from adding ${proof.parts.map(([m, k]) => (m === 1 ? "" : `${m} × `) + NAME[k]).join(" and ")}` : `it follows from ${NAME[proof.of]}`;
  return { prompt, answerText: `Constraint ${NAME[index]} (${constraintText(lines[index])}) is redundant: ${why}. The region has vertices ${vertices.map(plainPt).join(", ")}.`, data };
}

/** the "which limits are used up" question: a Level 1 Solve question, with the extra ask */
function binding(o: ReasonOptions): GxQuestion {
  let q: GxQuestion | undefined;
  for (let t = 0; t < 60; t++) {
    const c = generateSolve(1, { start: o.start.length ? o.start : ["diagram"], shading: o.shading, methods: ["line"], show: o.show });
    const d = c.data, b = d.best!;
    const used = d.lines.map((l) => Math.abs(l.a * toNum(b[0]) + l.b * toNum(b[1]) - l.c) < 1e-9);
    // at least one limit is used up and at least one has something left over (so the question has an answer worth giving)
    if (used.some(Boolean) && used.some((u) => !u)) { q = c; break; }
    q = c;
  }
  const c = q!;
  const ask = c.data.start === "situation" ? " Say which limits are used up completely at the optimum, and how much of each of the others is left over." : " Say which constraints are binding at the optimum, and how much slack each of the others has.";
  // the answer names the binding limits and the slack of the others, exactly
  const bx = c.data.best![0], by = c.data.best![1];
  const parts = c.data.lines.map((l, k) => {
    const used = fr2(l.a * bx[0] * by[1] + l.b * by[0] * bx[1], bx[1] * by[1]);
    const slack = l.c - used;
    return slack === 0 ? `${NAME[k]} is binding` : `${NAME[k]} has slack ${fmtFr(fr(Math.round(slack * bx[1] * by[1]), bx[1] * by[1]))}`;
  });
  return { prompt: `${c.prompt}${ask}`, answerText: `${c.answerText}; ${parts.join(", ")}`, data: { ...c.data, kind: "reason", reason: { type: "binding" } } };
}
const fr2 = (n: number, d: number): number => n / d;

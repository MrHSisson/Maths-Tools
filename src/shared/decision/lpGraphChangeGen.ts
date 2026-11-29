// Graphical LP (DD2), Reasoning Level 2: change. A Level 1 problem is solved, then it is CHANGED and the student solves it again: the objective changes, one limit moves, or a new limit is added.
// A change is kept only if the new problem is sound (the usual region rules) and the optimum really moves, so the answer to "does the optimal point move?" is always yes and the new point is worth finding.
// The original optimum is given. A situation is not offered yet (the change sentence would need the resource each line stands for), so the question starts from the inequalities or from the diagram.
import type { Fr } from "./dim";
import { frTex } from "./dimTex";
import { type GLine, type Objective, type Pt, bestCorners, countsOk, inRegion, notParallelToAnEdge, ptEq, regionVertices, toNum } from "./lpGraph";
import { graphWindow } from "./lpGraphView";
import { type GxData, type GxQuestion, type GxStart, plainPt, showOf, sloped, styleOf, texLine, usable } from "./lpGraphGen";
import { generateSolve, objTex } from "./lpGraphSolveGen";
import { pick, ri } from "./lpGen";

type Before = { lines: GLine[]; obj: Objective; best: Pt; value: Fr; vertices: Pt[] };
interface Change { how: "objective" | "limit" | "added"; lines: GLine[]; obj: Objective; index?: number; was?: GLine }
const ptTex = (v: Pt): string => `(${frTex(v[0])},\\,${frTex(v[1])})`;
const plainFr = (f: Fr): string => (f[1] === 1 ? String(f[0]) : String(+(f[0] / f[1]).toFixed(4)));

/** the optimum of a problem if it is single, not the origin and a value other than 0 */
function optimum(lines: readonly GLine[], o: Objective): { best: Pt; value: Fr; vertices: Pt[] } | null {
  const vs = regionVertices(lines);
  const b = bestCorners(vs, o);
  if (!b || b.at.length !== 1 || !notParallelToAnEdge(lines, o) || b.value[0] === 0) return null;
  return { best: b.at[0], value: b.value, vertices: vs };
}

function derive(how: Change["how"], before: Before): { change: Change; after: { best: Pt; value: Fr; vertices: Pt[] } } | null {
  for (let t = 0; t < 40; t++) {
    let change: Change | undefined;
    if (how === "objective") {
      const o: Objective = { p: ri(1, 9), q: ri(1, 9), sense: "max" };
      if (o.p === before.obj.p && o.q === before.obj.q) continue;
      change = { how, lines: before.lines, obj: o };
    } else if (how === "limit") {
      const index = ri(0, before.lines.length - 1), l = before.lines[index];
      const c = l.c + l.a * l.b * pick([-2, -1, 1, 2]); // the same slope, still whole intercepts
      if (c < Math.max(l.a, l.b)) continue;
      const lines = before.lines.map((x, k) => (k === index ? { ...x, c } : x));
      if (!usable(lines, 1)) continue;
      change = { how, lines, obj: before.obj, index, was: l };
    } else {
      const bx = toNum(before.best[0]), by = toNum(before.best[1]);
      const axis = pick(["x", "y", "slope"] as const);
      let extra: GLine;
      if (axis === "slope") extra = sloped("≤", 4, 12);
      else {
        const reach = axis === "x" ? bx : by;
        if (reach <= 1.5) continue;
        const c = ri(1, Math.ceil(reach) - 1);
        extra = axis === "x" ? { a: 1, b: 0, op: "≤", c } : { a: 0, b: 1, op: "≤", c };
      }
      const lines = [...before.lines, extra];
      // the new limit cuts off the old optimum, and the whole problem is still sound
      if (!countsOk(lines) || !usable(lines, axis === "slope" ? 1 : 2) || inRegion(lines, before.best)) continue;
      change = { how, lines, obj: before.obj, index: lines.length - 1 };
    }
    const after = optimum(change.lines, change.obj);
    if (!after || ptEq(after.best, before.best)) continue;
    // a limit written on the picture is never smaller than one of its own coefficients
    if (change.lines.some((l) => l.a !== 0 && l.b !== 0 && l.c < Math.max(l.a, l.b))) continue;
    return { change, after };
  }
  return null;
}

/** the fixed question used only if 200 draws all fail (they should not) */
const FERRY: GLine[] = [{ a: 5, b: 6, op: "≤", c: 50 }, { a: 2, b: 4, op: "≤", c: 25 }];

interface ChangeOptions { start: string[]; shading: string[]; show?: string; types: string[] }
export function generateChange(o: ChangeOptions): GxQuestion {
  const how = pick(o.types.length ? o.types : ["objective", "limit", "added"]) as Change["how"];
  const startPick = pick(o.start.filter((s) => s === "diagram" || s === "bare").length ? o.start.filter((s) => s === "diagram" || s === "bare") : ["diagram"]);
  let found: { before: Before; change: Change; after: { best: Pt; value: Fr; vertices: Pt[] } } | undefined;
  for (let t = 0; t < 200 && !found; t++) {
    const base = generateSolve(1, { start: ["bare"], shading: ["out"], methods: ["table"] }).data;
    const before: Before = { lines: base.lines, obj: base.obj!, best: base.best!, value: base.value!, vertices: base.vertices };
    const d = derive(how, before);
    if (d) found = { before, ...d };
  }
  if (!found) {
    const obj: Objective = { p: 3, q: 5, sense: "max" }, o2: Objective = { p: 5, q: 2, sense: "max" };
    const b0 = optimum(FERRY, obj)!, b1 = optimum(FERRY, o2)!;
    found = { before: { lines: FERRY, obj, best: b0.best, value: b0.value, vertices: b0.vertices }, change: { how: "objective", lines: FERRY, obj: o2 }, after: b1 };
  }
  const { before, change, after } = found;
  const start: GxStart = startPick === "diagram" ? "diagram" : "inequalities";
  const list = [...before.lines.map((l) => `$${texLine(l)}$`), "$x \\ge 0$", "$y \\ge 0$"];
  const said = `The optimum is at $${ptTex(before.best)}$, where $P=${frTex(before.value)}$.`;
  const intro = start === "diagram"
    ? `The graph shows the feasible region for a problem that maximises $${objTex(before.obj)}$. ${said}`
    : `Maximise $${objTex(before.obj)}$ subject to ${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}. ${said}`;
  const what = change.how === "objective"
    ? `The objective changes to $${objTex(change.obj)}$.`
    : change.how === "limit"
      ? `The constraint $${texLine(change.was!)}$ changes to $${texLine(change.lines[change.index!])}$.`
      : `A new constraint, $${texLine(change.lines[change.index!])}$, is added.`;
  const prompt = `${intro} ${what} Find the new optimum. Does the optimal point move?`;
  // drawn last, so a display-only change of Shading replays the same question
  const shading = pick(o.shading.length ? o.shading : ["out"]) === "in" ? "in" : "out";
  const data: GxData = {
    kind: "reason", level: 2, lines: change.lines, styles: change.lines.map(styleOf), start, shading, vertices: after.vertices, enclosed: true,
    win: graphWindow([...before.lines, ...change.lines], [...before.vertices, ...after.vertices]), show: showOf(o.show),
    obj: change.obj, best: after.best, value: after.value, methods: ["table"],
    reason: { type: "change", how: change.how, index: change.index, was: change.was, before },
  };
  return { prompt, answerText: `New optimum P = ${plainFr(after.value)} at ${plainPt(after.best)}; the optimal point moves from ${plainPt(before.best)} to ${plainPt(after.best)}`, data };
}

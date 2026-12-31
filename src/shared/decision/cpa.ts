// ═══════════════════════════════════════════════════════════════════════════
// Critical Path Analysis — the maths, the layout and the generator. Activity ON NODE (no dummy activities): each activity is a box
// holding  earliest start | duration | latest finish,  arrows run from an activity to each activity that directly follows it, and a Start
// and an End box close the network. Total float only. Spec: specs/critical-path.md.
//
//   cpaTimes       — the forward and backward pass (the algorithm the working follows); the Backward pass skill gives the earliest starts and asks for the latest finishes
//   referenceCpa   — an INDEPENDENT answer by listing every path Start → End (the CI check; shares no code with cpaTimes)
//   layoutCpa      — boxes in columns by longest chain, rows ordered to cut crossings, arrows that skip a column routed round the boxes
//   generateCpa    — a precedence table that always gives a clean, unambiguous network
// ═══════════════════════════════════════════════════════════════════════════

import { randInt } from "../helpers";
import { shuffle } from "../math";

export const START = "Start";
export const END = "End";

export interface CpaActivity {
  id: string;
  duration: number;
  /** the activities that must be finished immediately before this one (immediate predecessors only, never a redundant one) */
  preds: string[];
  /** reserved for the resource histogram (later); unused for now */
  workers?: number;
}

interface CpaTimes {
  es: Record<string, number>; // earliest start
  ef: Record<string, number>; // earliest finish
  ls: Record<string, number>; // latest start
  lf: Record<string, number>; // latest finish
  float: Record<string, number>; // total float = lf − es − duration
  projectTime: number;
}

/** "1 days" → "1 day" (and the same for weeks, hours, minutes and workers) in any sentence built from a number and a unit. */
export const singularUnits = (text: string): string => text.replace(/(?<![\d.])1 (day|week|hour|minute|worker)s\b/g, "1 $1");

// ── The graph with Start and End added ───────────────────────────────────────

/** Every activity plus Start (before the ones with nothing before them) and End (after the ones nothing follows), in an order where
 *  each activity comes after all its predecessors (by depth, then letter). */
export function fullGraph(acts: CpaActivity[]): CpaActivity[] {
  const hasSucc = new Set(acts.flatMap((a) => a.preds));
  const withStart = acts.map((a) => (a.preds.length === 0 ? { ...a, preds: [START] } : a));
  const sinks = acts.filter((a) => !hasSucc.has(a.id)).map((a) => a.id);
  const all = [{ id: START, duration: 0, preds: [] as string[] }, ...withStart, { id: END, duration: 0, preds: sinks }];
  const depth = depthOf(all);
  return [...all].sort((a, b) => depth[a.id] - depth[b.id] || (a.id === END ? 1 : b.id === END ? -1 : 0) || a.id.localeCompare(b.id));
}

/** Longest chain (in activities) from Start to each activity: Start 0, the first activities 1, … */
export function depthOf(all: CpaActivity[]): Record<string, number> {
  const byId = new Map(all.map((a) => [a.id, a]));
  const memo: Record<string, number> = {};
  const go = (id: string): number => {
    if (memo[id] !== undefined) return memo[id];
    const a = byId.get(id)!;
    return (memo[id] = a.preds.length === 0 ? 0 : 1 + Math.max(...a.preds.map(go)));
  };
  all.forEach((a) => go(a.id));
  return memo;
}

export const successorsOf = (all: CpaActivity[]): Record<string, string[]> => {
  const out: Record<string, string[]> = {};
  all.forEach((a) => (out[a.id] = []));
  all.forEach((a) => a.preds.forEach((p) => out[p].push(a.id)));
  return out;
};

/** The arrows of the full network, "P→Q", in a stable order. */
export const cpaEdges = (all: CpaActivity[]): { id: string; from: string; to: string }[] =>
  all.flatMap((a) => a.preds.map((p) => ({ id: `${p}→${a.id}`, from: p, to: a.id })));

// ── The forward and backward pass ────────────────────────────────────────────

export function cpaTimes(acts: CpaActivity[]): CpaTimes {
  const all = fullGraph(acts);
  const succ = successorsOf(all);
  const dur = Object.fromEntries(all.map((a) => [a.id, a.duration]));
  const es: Record<string, number> = {}, ef: Record<string, number> = {}, ls: Record<string, number> = {}, lf: Record<string, number> = {}, float: Record<string, number> = {};
  for (const a of all) {
    es[a.id] = a.preds.length ? Math.max(...a.preds.map((p) => ef[p])) : 0;
    ef[a.id] = es[a.id] + dur[a.id];
  }
  const projectTime = ef[END];
  for (const a of [...all].reverse()) {
    lf[a.id] = succ[a.id].length ? Math.min(...succ[a.id].map((s) => ls[s])) : projectTime;
    ls[a.id] = lf[a.id] - dur[a.id];
    float[a.id] = lf[a.id] - es[a.id] - dur[a.id];
  }
  return { es, ef, ls, lf, float, projectTime };
}

/** The activities with no float, in order (Start and End excluded). */
export const criticalActivities = (acts: CpaActivity[]): string[] => {
  const t = cpaTimes(acts);
  return fullGraph(acts).map((a) => a.id).filter((id) => id !== START && id !== END && t.float[id] === 0);
};

/** Every path Start → End as a list of ids (Start and End included). */
function allPaths(acts: CpaActivity[]): string[][] {
  const all = fullGraph(acts);
  const succ = successorsOf(all);
  const out: string[][] = [];
  const go = (id: string, trail: string[]) => {
    const t = [...trail, id];
    if (id === END) { out.push(t); return; }
    succ[id].forEach((s) => go(s, t));
  };
  go(START, []);
  return out;
}

/** INDEPENDENT reference: every path from Start to End, its length, and what that says about each activity. Shares no code with cpaTimes. */
export function referenceCpa(acts: CpaActivity[]) {
  const dur: Record<string, number> = { [START]: 0, [END]: 0 };
  acts.forEach((a) => (dur[a.id] = a.duration));
  const paths = allPaths(acts);
  const len = (p: string[]) => p.reduce((s, id) => s + dur[id], 0);
  const projectTime = Math.max(...paths.map(len));
  const es: Record<string, number> = {}, lf: Record<string, number> = {};
  const onCritical = new Set<string>();
  for (const p of paths) {
    const critical = len(p) === projectTime;
    let before = 0;
    p.forEach((id, i) => {
      const after = p.slice(i + 1).reduce((s, x) => s + dur[x], 0);
      es[id] = Math.max(es[id] ?? 0, before);
      lf[id] = Math.min(lf[id] ?? Infinity, projectTime - after);
      if (critical) onCritical.add(id);
      before += dur[id];
    });
  }
  const criticalPaths = paths.filter((p) => len(p) === projectTime);
  return { projectTime, es, lf, criticalSet: onCritical, criticalPaths };
}

// ── Layout ───────────────────────────────────────────────────────────────────

export const BOX_W = 104;
export const BOX_H = 62;
const GAP_X = 60;
const GAP_Y = 44;
const PAD = 26;

interface CpaBox { id: string; x: number; y: number; w: number; h: number; col: number }
interface CpaEdgeGeo { id: string; from: string; to: string; pts: [number, number][]; routed: boolean }
export interface CpaLayout { boxes: Record<string, CpaBox>; edges: CpaEdgeGeo[]; width: number; height: number; crossings: number; columns: string[][] }

type Pt = [number, number];

// does the segment a→b cross the rectangle (grown by `m`)?
function segHitsRect(a: Pt, b: Pt, r: { x: number; y: number; w: number; h: number }, m = 4): boolean {
  const x0 = r.x - m, y0 = r.y - m, x1 = r.x + r.w + m, y1 = r.y + r.h + m;
  let t0 = 0, t1 = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  for (const [p, q] of [[-dx, a[0] - x0], [dx, x1 - a[0]], [-dy, a[1] - y0], [dy, y1 - a[1]]] as [number, number][]) {
    if (p === 0) { if (q < 0) return false; } else {
      const t = q / p;
      if (p < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
  }
  return true;
}

// do two segments cross properly (not just touch at an end)?
function segsCross(a: Pt, b: Pt, c: Pt, d: Pt): boolean {
  const o = (p: Pt, q: Pt, r: Pt) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b);
  return o1 * o2 < -1e-9 && o3 * o4 < -1e-9;
}

type CpaEdgeRef = { id: string; from: string; to: string };

/** Boxes, arrows and the arrow crossings for an order of the columns (no framing yet; that is a plain shift and cannot change a crossing). */
/** `bound`: give up (null) once the crossings reach it, for a search that only wants a strictly better order. */
function arrange(edgeRefs: CpaEdgeRef[], cols: string[][], bound = Infinity) {
  const boxes: Record<string, CpaBox> = {};
  const list: CpaBox[] = [];
  let minY = Infinity, maxY = -Infinity;
  cols.forEach((c, ci) => {
    c.forEach((id, r) => {
      const y = (r - (c.length - 1) / 2) * (BOX_H + GAP_Y);
      const box = { id, x: PAD + ci * (BOX_W + GAP_X), y, w: BOX_W, h: BOX_H, col: ci };
      boxes[id] = box; list.push(box);
      if (y < minY) minY = y;
      if (y + BOX_H > maxY) maxY = y + BOX_H;
    });
  });
  for (const b of list) b.y -= minY;
  const bodyTop = 0, bodyBottom = maxY - minY;
  const lane = { above: 0, below: 0 };
  const edges: CpaEdgeGeo[] = [];
  for (const e of edgeRefs) {
    const u = boxes[e.from], v = boxes[e.to];
    const a: Pt = [u.x + u.w, u.y + u.h / 2], b: Pt = [v.x, v.y + v.h / 2];
    let blocked = false;
    for (const x of list) if (x.col > u.col && x.col < v.col && segHitsRect(a, b, x)) { blocked = true; break; }
    if (!blocked) { edges.push({ ...e, pts: [a, b], routed: false }); continue; }
    // goes round: out of the box, along a channel above or below every box, then in
    const above = (a[1] + b[1]) / 2 < (bodyTop + bodyBottom) / 2;
    const k = above ? lane.above++ : lane.below++;
    const chY = above ? bodyTop - 14 - k * 9 : bodyBottom + 36 + k * 9;
    edges.push({ ...e, pts: [a, [a[0] + GAP_X * 0.42, chY], [b[0] - GAP_X * 0.42, chY], b], routed: true });
  }
  let crossings = 0;
  for (let i = 0; i < edges.length; i++) for (let j = i + 1; j < edges.length; j++) {
    const p = edges[i], q = edges[j];
    if (p.from === q.from || p.to === q.to || p.from === q.to || p.to === q.from) continue;
    let hit = false;
    for (let s = 0; s + 1 < p.pts.length && !hit; s++) for (let t = 0; t + 1 < q.pts.length && !hit; t++) if (segsCross(p.pts[s], p.pts[s + 1], q.pts[t], q.pts[t + 1])) hit = true;
    if (hit && ++crossings >= bound) return null;
  }
  return { boxes, list, edges, crossings };
}

/** Frames what `arrange` made (the boxes and the channels the routed arrows run along), with a margin. */
function frame(a: NonNullable<ReturnType<typeof arrange>>, cols: string[][]): CpaLayout {
  const { boxes, list, edges, crossings } = a;
  const ys = [...list.flatMap((b) => [b.y, b.y + b.h]), ...edges.flatMap((e) => e.pts.map((p) => p[1]))];
  const shift = PAD - Math.min(...ys);
  list.forEach((b) => (b.y += shift));
  edges.forEach((e) => e.pts.forEach((p) => (p[1] += shift)));
  const lastCol = cols.length - 1;
  const width = PAD * 2 + lastCol * (BOX_W + GAP_X) + BOX_W;
  const height = Math.max(...ys) - Math.min(...ys) + PAD * 2 + 22; // + room for a float badge under the bottom row
  return { boxes, edges, width, height, crossings, columns: cols };
}

const perms = <T,>(a: T[]): T[][] => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r])));

/** Boxes in columns by longest chain (Start first, End last); rows within a column ordered to cut the arrow crossings. */
export function layoutCpa(acts: CpaActivity[]): CpaLayout {
  const all = fullGraph(acts);
  const depth = depthOf(all);
  const last = Math.max(...Object.values(depth));
  const cols: string[][] = Array.from({ length: last + 1 }, () => []);
  all.forEach((a) => cols[depth[a.id]].push(a.id));
  // start from a barycentre order, then try every order of each column in turn
  const rowOf: Record<string, number> = {};
  cols.forEach((c) => c.forEach((id, r) => (rowOf[id] = r)));
  const byId = new Map(all.map((a) => [a.id, a]));
  for (let ci = 1; ci < cols.length; ci++) {
    cols[ci].sort((x, y) => {
      const bx = byId.get(x)!.preds.reduce((s, p) => s + rowOf[p], 0) / byId.get(x)!.preds.length;
      const by = byId.get(y)!.preds.reduce((s, p) => s + rowOf[p], 0) / byId.get(y)!.preds.length;
      return bx - by || x.localeCompare(y);
    });
    cols[ci].forEach((id, r) => (rowOf[id] = r));
  }
  const edgeRefs = cpaEdges(all);
  let best = arrange(edgeRefs, cols)!;
  for (let sweep = 0; sweep < 2 && best.crossings > 0; sweep++) {
    for (let ci = 1; ci < cols.length - 1; ci++) {
      if (cols[ci].length < 2) continue;
      for (const order of perms(cols[ci])) {
        const trial = cols.map((c, i) => (i === ci ? order : c));
        const g = arrange(edgeRefs, trial, best.crossings);
        if (g && g.crossings < best.crossings) { best = g; cols[ci] = order; }
      }
    }
  }
  return frame(best, cols);
}

/** Layout problems a CI check can assert are zero: boxes overlapping, or an arrow passing through a box that is not one of its ends. */
export function layoutIssues(l: CpaLayout): string[] {
  const out: string[] = [];
  const bs = Object.values(l.boxes);
  for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
    const a = bs[i], b = bs[j];
    if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) out.push(`${a.id} and ${b.id} overlap`);
  }
  for (const e of l.edges) for (const b of bs) {
    if (b.id === e.from || b.id === e.to) continue;
    for (let s = 0; s + 1 < e.pts.length; s++) if (segHitsRect(e.pts[s], e.pts[s + 1], b, 0)) { out.push(`arrow ${e.id} passes through ${b.id}`); break; }
  }
  return out;
}

// ── The generated problem ────────────────────────────────────────────────────

export type CpaKind = "cpaNetwork" | "cpaTable" | "cpaForward" | "cpaBackward" | "cpaFull" | "cpaFloat" | "cpaPaths" | "cpaUnknown" | "cpaChange" | "cpaContext" | "cpaCascade" | "cpaHistogram" | "cpaLevel" | "cpaAlloc" | "cpaShorten" | "cpaReason" | "cpaExam";

// ── The cascade (Gantt) chart ────────────────────────────────────────────────
type CascadeStart = "early" | "late";
/** "sequence": the critical activities end to end on ONE row, the rest one row each; "rows": every activity on its own row */
type CascadeLayout = "sequence" | "rows";
/** "blocks": full-height blocks, the float a dashed block beside it; "bars": thin bars, the float a dashed line */
type CascadeStyle = "blocks" | "bars";
interface CascadeBar { id: string; start: number; end: number; float: number; critical: boolean; row: number; /** the workers the activity needs, when the question gives them */ workers?: number }
export interface CascadeData {
  start: CascadeStart; layout: CascadeLayout; style: CascadeStyle;
  /** the chart is given partly drawn (the question asks to complete it): the activities already on it, floats and all */
  given?: string[];
  /** the network is given WITHOUT its times: the forward and backward passes come first, then the chart */
  passes?: boolean;
  bars: CascadeBar[];
  rowLabels: string[]; // the label at the left of each row ("Critical" for the shared critical row)
  T: number;
}
/** What is drawn on one beat of the cascade chart (anything not listed is not yet drawn). */
export interface GanttViewState {
  bars: string[]; floats: string[]; current?: string;
  /** must-run windows (an activity is running in every schedule from its latest start to its earliest finish) shaded on their bars, and the time picked out */
  mustRun?: { id: string; from: number; to: number }[]; mustRunAt?: number;
  /** a stretch of time picked out across every row (the window whose guaranteed work props up the fewest workers) */
  band?: { from: number; to: number };
}

/** The cascade chart for a network: where every activity sits, from the same times the passes found. */
function cascadeData(acts: CpaActivity[], t: CpaTimes, start: CascadeStart, layout: CascadeLayout, style: CascadeStyle, firstPath: string[] = [], partial = false): CascadeData {
  const crit = (id: string) => t.float[id] === 0;
  const startOf = (a: CpaActivity) => (start === "early" ? t.es[a.id] : t.lf[a.id] - a.duration);
  // with more than one critical path only the first fits end to end on the shared row; the other critical activities get their own rows
  const onFirst = (id: string) => firstPath.length === 0 || firstPath.includes(id);
  const sharedRow = acts.filter((a) => crit(a.id) && onFirst(a.id));
  const otherCrit = acts.filter((a) => crit(a.id) && !onFirst(a.id));
  const others = acts.filter((a) => !crit(a.id));
  const rowOf: Record<string, number> = {};
  let rowLabels: string[];
  if (layout === "sequence") {
    sharedRow.forEach((a) => (rowOf[a.id] = 0));
    [...otherCrit, ...others].forEach((a, i) => (rowOf[a.id] = i + 1));
    rowLabels = ["Critical", ...[...otherCrit, ...others].map((a) => a.id)];
  } else {
    acts.forEach((a, i) => (rowOf[a.id] = i));
    rowLabels = acts.map((a) => a.id);
  }
  const bars = acts.map((a) => ({ id: a.id, start: startOf(a), end: startOf(a) + a.duration, float: t.float[a.id], critical: crit(a.id), row: rowOf[a.id], workers: a.workers }));
  // a partly drawn chart: the critical activities and the first half (by letter) of the others are already on it
  const nonCrit = bars.filter((b) => !b.critical).map((b) => b.id);
  const given = partial ? [...bars.filter((b) => b.critical).map((b) => b.id), ...nonCrit.slice(0, Math.floor(nonCrit.length / 2))] : undefined;
  return { start, layout, style, bars, rowLabels, T: t.projectTime, given };
}

/** the usual cascade chart: the critical activities end to end on the top row, every other activity on its own row below with its float (short, so it fits a page) */
export const cascadeSequence = (acts: CpaActivity[], t: CpaTimes, start: CascadeStart, firstPath: string[]): CascadeData => cascadeData(acts, t, start, "sequence", "blocks", firstPath);

// ── The resource histogram ───────────────────────────────────────────────────
/** One activity as a block: as wide as its duration, as high as the workers it needs, sitting on `y` (0 = the bottom). */
interface HistBlock { id: string; start: number; end: number; workers: number; y: number; critical: boolean; /** levelling: held up for workers */ moved?: boolean;
  /** a STEPPED block: its bottom edge follows the top of the blocks under it, one value per time unit (start … end − 1); it is `workers` high everywhere. Absent for a plain rectangle sitting on `y`. */
  base?: number[] }
export interface HistogramData {
  /** every activity as early (default) or as late as possible */
  start?: "early" | "late";
  blocks: HistBlock[];
  T: number;
  peak: number; // the most workers needed at once
  /** workers needed in each time unit [t, t + 1), t = 0 … T − 1 — the profile the blocks stack to */
  profile: number[];
}
/** What is drawn on one beat of the histogram. */
export interface HistViewState {
  blocks: string[]; current?: string;
  /** levelling, multiple choice: the option being checked (0, 1, 2) */
  option?: number;
  /** resource levelling: which histogram is on the picture (the one with no limit, or the levelled one), the limit line, and the times that need more workers than the limit */
  which?: "before" | "after" | "try"; showLimit?: boolean; showOver?: boolean;
  /** which = "try": the histogram of this try (LevelData.tryHist) */
  tryIndex?: number;
  /** blocks drawn faint, so the ones that matter stand out */
  dim?: string[];
  /** knock-ons: blocks that start later only because something they wait for now finishes later */
  knock?: string[];
  /** one clash picked out and labelled "needs 10 / limit 9" (the others are not shaded) */
  clash?: { from: number; to: number; need: number }[];
  /** a dashed line at this time (the busiest moment in the must-run step) */
  markAt?: number;
  /** a stretch of time picked out, labelled (the window whose guaranteed work props up the fewest workers) */
  band?: { from: number; to: number; label: string };
  /** label every shaded clash "needs 10 / limit 9" */
  labelOver?: boolean;
  /** the peak picked out: the top worker of the tallest stretch, labelled */
  peak?: { from: number; to: number; need: number };
  /** the held block drawn dashed at its old place, with an arrow to where it is now */
  ghost?: { id: string; start: number; end: number; workers: number; y: number };
  /** the quick-sum table shown in place of the reference picture */
  quick?: { head: string[]; rows: { cells: string[]; tone: "top" | "tie" | "normal" }[] };
  /** the list of options so far, smallest first, each coloured by what happened to it (shown in its own tab beside the reference pictures) */
  options?: { items: { text: string; tone: "current" | "good" | "bad" | "pending" }[] };
}

/** Workers needed in each time unit, from the blocks (every block counts in every unit it covers). */
const histProfile = (blocks: { start: number; end: number; workers: number }[], T: number): number[] =>
  Array.from({ length: T }, (_, t) => blocks.reduce((sum, b) => sum + (b.start <= t && t < b.end ? b.workers : 0), 0));

/** where block b sits (its bottom edge) in time unit t */
export const histBaseAt = (b: HistBlock, t: number): number => (b.base ? b.base[t - b.start] : b.y);

/** a stepped block: its bottom edge is not level */
const isStepped = (b: HistBlock): boolean => !!b.base && b.base.some((v) => v !== b.base![0]);

/**
 * The drawing rule (specs/resource-levelling.md): the critical activities along the bottom, then the rest longest first, so shorter blocks end up on top
 * and steps are rare; a block follows the stack beneath it, so there are never holes or overhangs.
 * (`byTime`: no activity is kept along the bottom for being critical — the older levelling working is built in order of start time, each block dropping onto
 * whatever is below it and splitting where that changes height, which is the order the levelling working draws them in.)
 * Stack blocks the way a histogram is drawn on paper: the `fixed` ones along the bottom, then every other block on top of whatever is
 * already under it, so a block that spans a place where the stack below changes height has a STEPPED bottom edge (it "jumps up" or down).
 * It is hole-free by construction. Several orders are tried (by start, by finish, longest first) and the one with the fewest steps is kept.
 */
function stepStack(blocks: HistBlock[], T: number, fixed: HistBlock[], byTime = false): void {
  // the order a person draws it in: critical path 1 along the bottom (`fixed`), then the other critical activities, then everything else
  // by earliest start; each block drops onto whatever is already under it, so there is never a gap
  const rest = blocks.filter((b) => !fixed.includes(b))
    // the drawing rule: critical activities first (along the bottom), then the others longest first, so shorter blocks sit on top and steps are rare
    .sort((a, b) => (byTime ? a.start - b.start : Number(b.critical) - Number(a.critical) || (b.end - b.start) - (a.end - a.start) || a.start - b.start) || a.id.localeCompare(b.id));
  const height = new Array<number>(T).fill(0);
  const put = (b: HistBlock) => {
    const base: number[] = [];
    for (let t = b.start; t < b.end; t++) { base.push(height[t]); height[t] += b.workers; }
    b.y = base[0];
    b.base = base.some((v) => v !== base[0]) ? base : undefined;
  };
  [...fixed].sort((a, b) => a.start - b.start).forEach(put);
  rest.forEach(put);
}

/**
 * The histogram of a network, every activity as early as possible: the critical activities along the bottom, the rest stacked above
 * with no holes. Blocks are rectangles, so a hole-free stack does not always exist: returns null when it does not (the generator then
 * tries another network).
 */
type HistShape = "whole" | "step" | "jump";
export function histogramData(acts: CpaActivity[], t: CpaTimes, start: "early" | "late" = "early", shape: HistShape = "whole"): HistogramData | null {
  const T = t.projectTime;
  const at = (a: CpaActivity) => (start === "early" ? t.es[a.id] : t.lf[a.id] - a.duration);
  const blocks: HistBlock[] = acts.map((a) => ({ id: a.id, start: at(a), end: at(a) + a.duration, workers: a.workers ?? 1, y: 0, critical: t.float[a.id] === 0 }));
  // with more than one critical path only the first goes along the bottom; the other critical activities are stacked like the rest
  const firstPath = new Set(referenceCpa(acts).criticalPaths[0]);
  const fixed = blocks.filter((b) => b.critical && firstPath.has(b.id));
  if (shape === "whole") {
    for (let i = 0; i < fixed.length; i++) for (let j = i + 1; j < fixed.length; j++) if (fixed[i].start < fixed[j].end && fixed[j].start < fixed[i].end) return null;
    stepStack(blocks, T, fixed);
    if (blocks.some(isStepped)) return null; // the question asked for plain rectangles only
  } else {
    for (let i = 0; i < fixed.length; i++) for (let j = i + 1; j < fixed.length; j++) if (fixed[i].start < fixed[j].end && fixed[j].start < fixed[i].end) return null;
    stepStack(blocks, T, fixed);
    if (shape === "jump" && !blocks.some(isStepped)) return null; // the question asked for a block that has to step
  }
  const profile = histProfile(blocks, T);
  return { start, blocks, T, peak: Math.max(...profile), profile };
}

// ── Resource levelling ───────────────────────────────────────────────────────
/** The times where the histogram needs more workers than the limit, as ranges with the workers needed. */
function overLimit(profile: number[], limit: number): { from: number; to: number; need: number }[] {
  const out: { from: number; to: number; need: number }[] = [];
  for (let t = 0; t < profile.length; t++) {
    if (profile[t] <= limit) continue;
    const last = out[out.length - 1];
    if (last && last.to === t && last.need === profile[t]) last.to = t + 1;
    else out.push({ from: t, to: t + 1, need: profile[t] });
  }
  return out;
}

/**
 * The shortest schedule that never uses more than `limit` workers at once and keeps every precedence: every activity starts as soon as its
 * predecessors are done and enough workers are free (an exhaustive depth-first search over the order activities are placed, cut off by the
 * critical-path bound, so the finish time is the true minimum). Returns null if an activity needs more than the limit or the search is too big.
 */
export function levelSchedule(acts: CpaActivity[], t: CpaTimes, limit: number): { starts: Record<string, number>; makespan: number } | null {
  if (acts.some((a) => (a.workers ?? 1) > limit)) return null;
  const topo = fullGraph(acts).filter((a) => a.id !== START && a.id !== END);
  const ids = topo.map((a) => a.id);
  const dur: Record<string, number> = {}, w: Record<string, number> = {}, preds: Record<string, string[]> = {};
  topo.forEach((a) => { dur[a.id] = a.duration; w[a.id] = a.workers ?? 1; preds[a.id] = a.preds.filter((q) => q !== START); });
  const tail = (id: string) => t.projectTime - t.lf[id]; // the longest chain still to do after id
  const horizon = acts.reduce((s, a) => s + a.duration, 0) + 2;
  const usage = new Array<number>(horizon).fill(0);
  const start: Record<string, number> = {}, end: Record<string, number> = {};
  let count = 0, best = Infinity, bestStarts: Record<string, number> | null = null, nodes = 0, aborted = false;
  const fitFrom = (id: string): number => {
    let s = preds[id].reduce((m, q) => Math.max(m, end[q]), 0);
    for (;;) {
      let ok = true;
      for (let u = s; u < s + dur[id]; u++) if (usage[u] + w[id] > limit) { s = u + 1; ok = false; break; }
      if (ok) return s;
    }
  };
  const bound = (): number => {
    const est: Record<string, number> = {};
    let m = 0;
    for (const id of ids) {
      if (start[id] !== undefined) { est[id] = end[id]; m = Math.max(m, end[id]); continue; }
      est[id] = preds[id].reduce((x, q) => Math.max(x, est[q]), 0) + dur[id];
      m = Math.max(m, est[id] + tail(id));
    }
    return m;
  };
  const go = (): void => {
    if (aborted) return;
    if (++nodes > 300000) { aborted = true; return; }
    if (count === ids.length) {
      const mk = Math.max(...ids.map((id) => end[id]));
      if (mk < best) { best = mk; bestStarts = { ...start }; }
      return;
    }
    if (bound() >= best) return;
    const cands = ids.filter((id) => start[id] === undefined && preds[id].every((q) => start[q] !== undefined)).map((id) => ({ id, s: fitFrom(id) })).sort((a, b) => a.s - b.s || a.id.localeCompare(b.id));
    for (const c of cands) {
      start[c.id] = c.s; end[c.id] = c.s + dur[c.id]; count++;
      for (let u = c.s; u < end[c.id]; u++) usage[u] += w[c.id];
      go();
      for (let u = c.s; u < end[c.id]; u++) usage[u] -= w[c.id];
      count--; delete start[c.id]; delete end[c.id];
    }
  };
  go();
  return aborted || !bestStarts ? null : { starts: bestStarts, makespan: best };
}

// ── The levelling method students use (specs/resource-levelling.md: "The method") ───────────────────────────────────────
/** A clash: a run of times where the activities running need more workers than the limit (`ids`: the ones running at its first moment). */
interface LevelClash { from: number; to: number; need: number; ids: string[] }
/** One option on the ranked list: hold `held` back until `wait` finishes (at `until`), and its quick sum. */
interface LevelOption {
  held: string; wait: string; until: number;
  /** where it finishes once held back (knock-ons from its own predecessors included) and its latest finish time without a limit */
  newFinish: number; lft: number; float: number;
  /** the quick sum: a floor on the finish time of any schedule that holds this activity back this way */
  quick: number;
  /** the quick sum from this activity alone (the route it grew from may already have more) and the try whose clash it came from (-1: the first clash) */
  own: number; parent: number;
  /** the holds this option stands for: activity → earliest it may start */
  holds: Record<string, number>;
}
/** One option tried: the hold-back and its knock-ons followed through. */
interface LevelTry {
  option: LevelOption;
  starts: Record<string, number>;
  /** activities (other than the one held) that now start later than they did, because something they wait for finishes later */
  knockOns: string[];
  finish: number;
  /** the first clash left, or null when there is none (this try is clash-free) */
  clash: LevelClash | null;
  /** the options from that clash that joined the list */
  added: LevelOption[];
}
interface LevelMethod {
  limit: number;
  unlimited: number;
  /** the number of separate clashes (runs over the limit) in the earliest-start histogram, and the first one */
  clashes: number;
  firstClash: LevelClash | null;
  /** the quick sums at the first clash, smallest first */
  options: LevelOption[];
  tries: LevelTry[];
  minimum: number;
  /** the schedule of the winning (clash-free, smallest) try */
  starts: Record<string, number>;
  /** the winning try finished exactly on its quick sum (the spec says it always does) */
  exact: boolean;
}

/** Earliest starts when each activity in `holds` may not begin before its hold (no worker limit). */
function holdSchedule(acts: CpaActivity[], holds: Record<string, number>): Record<string, number> {
  const dur = Object.fromEntries(acts.map((a) => [a.id, a.duration]));
  const start: Record<string, number> = {};
  for (const a of fullGraph(acts)) {
    if (a.id === START || a.id === END) continue;
    start[a.id] = Math.max(holds[a.id] ?? 0, 0, ...a.preds.filter((q) => q !== START).map((q) => start[q] + dur[q]));
  }
  return start;
}
const usageOf = (acts: CpaActivity[], st: Record<string, number>): number[] => {
  const end = Math.max(...acts.map((a) => st[a.id] + a.duration));
  const u = new Array<number>(end).fill(0);
  for (const a of acts) for (let t = st[a.id]; t < st[a.id] + a.duration; t++) u[t] += a.workers ?? 1;
  return u;
};
/** How many separate runs of times are over the limit. */
export function countClashes(profile: number[], limit: number): number {
  let n = 0;
  profile.forEach((v, t) => { if (v > limit && !(t > 0 && profile[t - 1] > limit)) n++; });
  return n;
}
function firstClashOf(acts: CpaActivity[], st: Record<string, number>, limit: number): LevelClash | null {
  const u = usageOf(acts, st);
  const t0 = u.findIndex((v) => v > limit);
  if (t0 < 0) return null;
  let to = t0;
  while (to < u.length && u[to] > limit) to++;
  return { from: t0, to, need: u[t0], ids: acts.filter((a) => st[a.id] <= t0 && t0 < st[a.id] + a.duration).map((a) => a.id) };
}

/**
 * The method, as a student does it: quick sum for each activity in the first clash, one ranked list, try the smallest (tie: one with float, then
 * the larger float, then letter), and if a clash is left add the quick sums from the new clash to the same list. The first clash-free try
 * reached is the minimum. Returns null if an activity needs more than the limit or the list grows past `cap` tries.
 */
export function levelMethod(acts: CpaActivity[], t: CpaTimes, limit: number, cap = 400): LevelMethod | null {
  if (acts.some((a) => (a.workers ?? 1) > limit)) return null;
  const T = t.projectTime;
  const dur = Object.fromEntries(acts.map((a) => [a.id, a.duration]));
  const root = holdSchedule(acts, {});
  const clashes = countClashes(usageOf(acts, root), limit);
  const firstClash = firstClashOf(acts, root, limit);
  const base: LevelMethod = { limit, unlimited: T, clashes, firstClash, options: [], tries: [], minimum: T, starts: root, exact: true };
  if (!firstClash) return base;
  let order = 0;
  const rank = new Map<LevelOption, number>();
  /** the options at a clash of schedule `st`: each activity running at its first moment, held until the next other one finishes */
  const optionsAt = (clash: LevelClash, st: Record<string, number>, holds: Record<string, number>, floor: number, parent: number): LevelOption[] => {
    const out: LevelOption[] = [];
    for (const x of clash.ids) {
      const others = clash.ids.filter((y) => y !== x);
      if (!others.length) continue;
      const until = Math.min(...others.map((y) => st[y] + dur[y]));
      const wait = others.filter((y) => st[y] + dur[y] === until).sort()[0];
      const nh = { ...holds, [x]: Math.max(holds[x] ?? 0, until) };
      const ns = holdSchedule(acts, nh);
      const newFinish = ns[x] + dur[x];
      const o: LevelOption = { held: x, wait, until, newFinish, lft: t.lf[x], float: t.float[x], own: T + Math.max(0, newFinish - t.lf[x]), quick: Math.max(floor, T + Math.max(0, newFinish - t.lf[x])), parent, holds: nh };
      rank.set(o, order++);
      out.push(o);
    }
    return out;
  };
  const cmp = (a: LevelOption, b: LevelOption) =>
    a.quick - b.quick || Number(b.float > 0) - Number(a.float > 0) || b.float - a.float || a.held.localeCompare(b.held) || rank.get(a)! - rank.get(b)!;
  const key = (h: Record<string, number>) => Object.keys(h).sort().map((k) => `${k}:${h[k]}`).join(",");
  const list = optionsAt(firstClash, root, {}, T, -1);
  base.options = [...list].sort(cmp);
  const seen = new Set(list.map((o) => key(o.holds)));
  let best = Infinity, bestStarts = root, bestQuick = T;
  while (list.length && base.tries.length < cap) {
    list.sort(cmp);
    const o = list[0];
    if (o.quick >= best) break;
    list.shift();
    const st = holdSchedule(acts, o.holds);
    const clash = firstClashOf(acts, st, limit);
    const finish = Math.max(...acts.map((a) => st[a.id] + dur[a.id]));
    const from = o.parent < 0 ? root : base.tries[o.parent].starts;
    const knockOns = acts.filter((a) => a.id !== o.held && st[a.id] > from[a.id] && a.preds.some((q) => st[q] + dur[q] > from[q] + dur[q])).map((a) => a.id);
    const added: LevelOption[] = [];
    if (clash) {
      for (const c of optionsAt(clash, st, o.holds, o.quick, base.tries.length)) { const k = key(c.holds); if (!seen.has(k)) { seen.add(k); list.push(c); added.push(c); } }
    } else if (finish < best) { best = finish; bestStarts = st; bestQuick = o.quick; }
    base.tries.push({ option: o, starts: st, knockOns, finish, clash, added });
  }
  if (!isFinite(best)) return null;
  return { ...base, minimum: best, starts: bestStarts, exact: best === bestQuick };
}

interface LevelData {
  limit: number;
  before: HistogramData; // every activity as early as possible (the histogram the question gives)
  after: HistogramData; // the levelled histogram (the answer)
  starts: Record<string, number>;
  /** held up for workers: starts later than the moment everything before it is finished (from = that moment, to = when it starts) */
  delayed: { id: string; from: number; to: number }[];
  over: { from: number; to: number; need: number }[];
  newTime: number;
  /** the method's working (quick sums, ranked list, tries) — present for the three-level questions */
  method?: LevelMethod;
  /** the histogram of each try, in order (the three-level questions) */
  tryHist?: HistogramData[];
  /** what the question asks (the three-level questions) */
  wording?: "time" | "extra" | "startLast" | "explain";
  /** what the histogram is read against: the cascade chart (floats dashed), a table of floats, or the network */
  ref?: "cascade" | "floats" | "network";
  /** "Which could be a correctly levelled histogram?": three options, one valid and two that break a rule (the limit, or an activity starting before the ones it follows are done) */
  choices?: LevelChoice[];
}
interface LevelChoice {
  label: "A" | "B" | "C";
  data: HistogramData;
  fault: "none" | "limit" | "precedence";
  /** what is wrong with it (the first place), or "" for the right one */
  note: string;
}

// ── Cut the peak within the float (Resource histogram, Level 3) ───────────────────────────────────────────────────────
/** Fewest workers for the minimum time: slide activities within their float (and the ones they push), then check the totals again. */
interface CutData {
  ask: "fewest" | "show" | "canFewer";
  /** the histogram is printed on the question (true) or the student draws it first (false) */
  given: boolean;
  /** fewest: the answer; show: the number to show it can be done with; canFewer: the smaller number asked about */
  target: number;
  /** the true least number of workers for the minimum time */
  best: number;
  start: "early" | "late";
  /** the histogram the question gives (index 0) and after each move: the last is the answer */
  states: HistogramData[];
  moves: { id: string; from: number; to: number; float: number; knock: boolean }[];
  /** what proves no fewer will do, whatever is slid within the float: the activities that must be running at one moment (mustRun), the work that must fall inside a stretch of time (window), or all the work ÷ the time (workerDays: the stretch is the whole project) */
  floor: CutFloor | null;
  peak: { from: number; to: number; need: number };
}

export interface CutFloor {
  kind: "workerDays" | "mustRun" | "window"; value: number;
  /** workerDays and window: the worker-time that has to fit (every activity's, or only what must fall inside the window) */
  total?: number;
  /** mustRun: the moment, and the activities that must be running at it */
  at?: number; ids?: string[]; /** the workers each of those needs */ needs?: number[];
  /** window: the stretch [from, to), and how much of each activity must fall inside it (in time units, before multiplying by its workers) */
  from?: number; to?: number; shares?: { id: string; share: number; workers: number }[];
}

/** How much of activity `a` must fall inside [from, to) however it is slid within its float: the least overlap over every start it is allowed. */
const mustFall = (a: CpaActivity, t: CpaTimes, from: number, to: number): number => {
  let least = Infinity;
  for (let p = t.es[a.id]; p <= t.lf[a.id] - a.duration; p++) least = Math.min(least, Math.max(0, Math.min(p + a.duration, to) - Math.max(p, from)));
  return least === Infinity ? 0 : least;
};

/**
 * What props up the fewest workers (`best`), looked for where jobs overlap and cannot slide clear within their float, in order of how plainly it reads:
 * 1) one moment where the activities that must be running add up to `best`; 2) the shortest stretch of time whose guaranteed work ÷ its length needs `best`
 * (the longest stretch is the whole project: all the work ÷ the minimum time); otherwise null (the question then only asks to show it can be done).
 */
function proveFewest(acts: CpaActivity[], t: CpaTimes, best: number): CutFloor | null {
  const T = t.projectTime;
  const w = (a: CpaActivity) => a.workers ?? 1;
  const at = (x: number) => acts.filter((a) => t.lf[a.id] - a.duration <= x && x < t.es[a.id] + a.duration);
  const run = Array.from({ length: T }, (_, x) => at(x).reduce((n, a) => n + w(a), 0));
  const mr = Math.max(...run);
  if (mr === best) { const x = run.indexOf(mr); return { kind: "mustRun", value: mr, at: x, ids: at(x).map((a) => a.id), needs: at(x).map(w) }; }
  let found: CutFloor | null = null;
  for (let len = 2; len <= T && !found; len++) {
    for (let from = 0; from + len <= T && !found; from++) {
      const shares = acts.map((a) => ({ id: a.id, share: mustFall(a, t, from, from + len), workers: w(a) })).filter((q) => q.share > 0);
      const total = shares.reduce((n, q) => n + q.share * q.workers, 0);
      if (Math.ceil(total / len) === best) found = len === T ? { kind: "workerDays", value: best, total } : { kind: "window", value: best, total, from, to: from + len, shares };
    }
  }
  return found;
}

/** The sentence that says what props the fewest up, for the answer and the walkthrough. `name` writes an activity (D, or D(3) when workers differ). */
export function floorSentence(f: CutFloor, unit: string, T: number, fewer: number, name: (id: string) => string = (id) => id): string {
  const wkr = (k: number) => `${k} worker${k === 1 ? "" : "s"}`;
  if (f.kind === "workerDays") return `The work is ${f.total} worker-${unit}. ${f.total} ÷ ${fewer} = ${(f.total! / fewer).toFixed(2)}, which is more than ${T}, so ${wkr(fewer)} cannot finish in ${T} ${unit}.`;
  if (f.kind === "window") {
    const parts = f.shares!.map((q) => `${name(q.id)}: at least ${q.share}${q.workers > 1 ? ` × ${q.workers} workers` : ""}`);
    return `Between ${f.from} and ${f.to} (${f.to! - f.from!} ${unit}), however the activities are slid within their float, at least this much work must fall inside it: ${parts.join("; ")}. That is ${f.total} worker-${unit}, and ${f.total} ÷ ${fewer} = ${(f.total! / fewer).toFixed(2)}, which is more than ${f.to! - f.from!}, so ${wkr(fewer)} cannot do it.`;
  }
  const ids = f.ids ?? [];
  return `At time ${f.at}, ${ids.map(name).join(", ")} must ${ids.length === 2 ? "both" : "all"} be running, however they are slid within their float: ${(f.needs ?? []).join(" + ")} = ${wkr(f.value)}. That is more than ${fewer}, so ${wkr(fewer)} cannot do it.`;
}

/** The fewest moves (at most `maxMoves` activities away from where `base` has them, pushed ones included) that bring the peak to `n` or less without the project finishing later. */
/** the most activities a "cut the peak" question moves (the ones asked for and the ones they push) */
const CUT_MOVES = 3;

function cutSearch(acts: CpaActivity[], t: CpaTimes, base: Record<string, number>, n: number, maxMoves: number): { starts: Record<string, number>; chosen: string[] } | null {
  const dur = Object.fromEntries(acts.map((a) => [a.id, a.duration]));
  const topo = fullGraph(acts).filter((a) => a.id !== START && a.id !== END);
  const lsOf = (id: string) => t.lf[id] - dur[id];
  const free = acts.filter((a) => t.float[a.id] > 0).map((a) => a.id);
  const build = (pick: Record<string, number>): Record<string, number> | null => {
    const st: Record<string, number> = {};
    for (const a of topo) {
      const ready = Math.max(0, ...a.preds.filter((q) => q !== START).map((q) => st[q] + dur[q]));
      const want = pick[a.id] ?? Math.max(base[a.id], ready);
      if (want < ready || want < t.es[a.id] || want > lsOf(a.id)) return null;
      st[a.id] = want;
    }
    return st;
  };
  const peakOf = (st: Record<string, number>) => {
    const T = t.projectTime;
    let pk = 0;
    for (let x = 0; x < T; x++) pk = Math.max(pk, acts.reduce((sum, a) => sum + (st[a.id] <= x && x < st[a.id] + dur[a.id] ? (a.workers ?? 1) : 0), 0));
    return pk;
  };
  let best: { starts: Record<string, number>; chosen: string[]; moved: number } | null = null;
  const consider = (pick: Record<string, number>) => {
    const st = build(pick);
    if (!st || peakOf(st) > n) return;
    const moved = acts.filter((a) => st[a.id] !== base[a.id]).length;
    if (moved === 0 || moved > maxMoves) return;
    if (!best || moved < best.moved) best = { starts: st, chosen: Object.keys(pick), moved };
  };
  const range = (id: string) => Array.from({ length: lsOf(id) - t.es[id] + 1 }, (_, k) => t.es[id] + k).filter((v) => v !== base[id]);
  for (const a of free) for (const v of range(a)) consider({ [a]: v });
  if (maxMoves >= 2) for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) for (const v of range(free[i])) for (const w of range(free[j])) consider({ [free[i]]: v, [free[j]]: w });
  // three activities picked (only worth the search when nothing smaller has done it)
  if (maxMoves >= 3 && (!best || (best as { moved: number }).moved >= 3)) for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) for (let k = j + 1; k < free.length; k++) for (const v of range(free[i])) for (const w of range(free[j])) for (const x of range(free[k])) consider({ [free[i]]: v, [free[j]]: w, [free[k]]: x });
  return best ? { starts: (best as { starts: Record<string, number> }).starts, chosen: (best as { chosen: string[] }).chosen } : null;
}

// ── Explain and justify (written reasoning, marked against mark points) ─────
interface ReasonMark { code: "M1" | "B1" | "E1" | "R1"; text: string }
interface ReasonData {
  /** range / remove: explain the effect of a change (the change is in `extra.change`); claim: comment on a stated finish time; glyn: "adding the critical durations gives the minimum time"; limit: a limitation of the model */
  type: "range" | "remove" | "claim" | "glyn" | "limit";
  marks: ReasonMark[];
  /** the model answer, a sentence or two per line */
  model: string[];
  /** claim: the time claimed and who claims it; glyn: the sum of the critical durations */
  claim?: { who: string; time: number };
  sumCritical?: number;
  /** limit: which limitation family this scenario draws on, and every answer that earns the marks */
  limits?: { name: string; limitation: string; effect: string }[];
}

// ── Which activity to shorten ────────────────────────────────────────────────
interface ShortenResult { id: string; critical: boolean; newTime: number; saving: number; /** the other paths that become critical and stop the saving growing (when the saving is less than the full reduction) */ limitedBy: string[][] }
interface ShortenData {
  /** the shortened activity takes this long (the question: "can be reduced to 1 hour") */
  to: number;
  /** every activity longer than `to`, in letter order */
  results: ShortenResult[];
  best: string;
  bestTime: number;
  /** the least minimum time any other choice gives */
  nextBest: number;
}

// ── Worker allocation ────────────────────────────────────────────────────────
/**
 * Hand each activity (one worker each) to a worker so that nobody does two things at once: in start order, to the lowest-numbered worker who is
 * free. `pin` activities (the first critical path, when the project is to finish in the minimum time) all go to worker 0. Returns worker
 * indexes (0 = Worker 1), or null if more than `k` workers would be needed.
 */
function allocateWorkers(acts: CpaActivity[], starts: Record<string, number>, k: number, pin: Set<string> = new Set()): Record<string, number> | null {
  const order = [...acts].sort((a, b) => starts[a.id] - starts[b.id] || a.id.localeCompare(b.id));
  const freeAt = new Array<number>(k).fill(0);
  const out: Record<string, number> = {};
  for (const a of order) {
    const s = starts[a.id];
    const w = pin.has(a.id) ? 0 : freeAt.findIndex((end, i) => end <= s && !(pin.size > 0 && i === 0));
    if (w < 0 || freeAt[w] > s) return null;
    out[a.id] = w;
    freeAt[w] = s + a.duration;
  }
  return out;
}

interface AllocData {
  /** "min": the project must finish in the minimum time — how few workers? "fixed": only this many workers — how long, and who does what? */
  kind: "min" | "fixed";
  workers: number; // the team (the smallest team for "min")
  alloc: Record<string, number>; // activity → worker index (0 = Worker 1)
  starts: Record<string, number>;
  newTime: number;
  /** "min" only: the best finish time with one worker fewer (longer than the minimum time, which is why the team cannot be smaller) */
  withFewer?: number;
  /** the finished chart: a row per worker, each activity a bar on its worker's row */
  chart: CascadeData;
}

/** Question-specific data for the tabs that go beyond the plain passes. */
interface CpaExtra {
  /** an exam chain: how the pinned picture looks at the question (before any answer is shown) */
  examQ?: { view: CpaViewState; table?: "full" | "across"; chart?: "cascade" | "alloc" | "histogram" | "level" | "choose"; workers?: boolean };
  /** Explain and justify: what is asked and how it is marked */
  reason?: ReasonData;
  /** Critical paths, "which starts first": the activities that can start at once, their floats, and the one that must start first */
  first?: { sources: string[]; floats: Record<string, number>; answer: string };
  /** Which activity to shorten: the effect of reducing each one */
  shorten?: ShortenData;
  /** Worker allocation: the team, who does what, and the finished chart */
  alloc?: AllocData;
  /** Resource histogram: the finished histogram (the answer) */
  histogram?: HistogramData;
  /** Resource levelling: the limit, the histogram before and after, and what was delayed */
  level?: LevelData;
  cut?: CutData;
  /** Cascade chart: the finished chart (the answer) */
  cascade?: CascadeData;
  /** Missing times: the activity whose duration is x, the critical path through it and the other durations on that path added up */
  unknown?: {
    /** Level 2: one value in a box of the filled-in network is missing (x): the activity, which cell, and the value it must have */
    box?: { id: string; cell: "es" | "lf"; wrong: string[] };
    /** multiple choice: the options (the right one included) */
    choices?: number[];
    id: string; x: number; path: string[]; sumOthers: number; where: "on" | "off"; /** off the critical path: the greatest x that leaves the minimum completion time unchanged (= latest finish − earliest start of the activity) */ bound?: number };
  /** Delays and changes: the activity, what happens to it and the network after the change. "less" / "equal" / "more" = a delay compared with the float; "shorten" = a critical activity made quicker. */
  change?: { id: string; mode: "less" | "equal" | "more" | "shorten" | "range" | "remove"; amount: number; float: number; newActs: CpaActivity[]; newTimes: CpaTimes; newCriticalPaths: string[][]; /** the question asks about the earliest start and latest finish of these activities rather than the project time */ named?: string[] };
  /** Context and units: the clock time the project starts (minutes after midnight) and the activity whose latest start is asked for */
  clock?: {
    startMins: number; latestId: string;
    /** a second small project (jobs one after another, some timed in seconds) that must finish with the main one */
    second?: { parts: { label: string; text: string; secs: number; mins: number }[]; total: number };
  };
}

/** minutes after midnight as 24-hour clock time, "09:05" */
/** "1 minute", "5 minutes" */
export const withUnit = (n: number, unit: string): string => `${n} ${n === 1 ? unit.replace(/s$/, "") : unit}`;

export const clockTime = (m: number): string => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export interface CpaProblemData {
  kind: CpaKind;
  acts: CpaActivity[];
  times: CpaTimes;
  layout: CpaLayout;
  criticalPaths: string[][]; // every critical path, Start … End (one, or several when the question allows it)
  unit: string; // "minutes", "days"…
  extra?: CpaExtra;
}

/** How the picture is drawn on one beat. Anything not listed is drawn as the question gave it. */
export interface CpaViewState {
  /** boxes drawn so far (default: all) — the network being built from the table */
  shown?: string[];
  /** arrows drawn so far (default: every arrow between shown boxes) */
  arrows?: string[];
  /** earliest starts filled in so far (the first cell of a box) */
  es?: Record<string, number>;
  /** latest finishes filled in so far (the last cell of a box) */
  lf?: Record<string, number>;
  /** the box being worked on */
  current?: string;
  /** the boxes whose times are being compared */
  compare?: string[];
  /** the arrows just drawn / being read */
  focusArrows?: string[];
  /** critical boxes (green) and the critical arrows between them */
  critical?: string[];
  criticalArrows?: string[];
  /** float shown under a box */
  float?: Record<string, number>;
  /** a value shown as something else in a box ("x" for a missing earliest start or latest finish) */
  esLabels?: Record<string, string>;
  lfLabels?: Record<string, string>;
  /** Which to shorten: the activities whose "reduce to 1" result is on the table so far */
  shortenDone?: string[];
  /** a duration shown as something other than its number ("x" for a missing time, the new value after a change) */
  durLabels?: Record<string, string>;
  /** Table from a network: the activities whose row of the precedence table has been filled in */
  tableDone?: string[];
}

// ── Generation ───────────────────────────────────────────────────────────────

export type CpaLevel = 1 | 2 | 3;
type CpaPathsChoice = "one" | "more" | "either";
export interface CpaGenOptions { /** an exam chain: use this network for every part (the parts differ only in what they ask) */ fixed?: { acts: CpaActivity[]; layout: CpaLayout }; size?: "small" | "medium"; setting?: "plain" | "context"; paths?: CpaPathsChoice; /** require an arrow that skips a column */ skip?: boolean; /** Missing time: x on the critical path, off it (find what x must be at most), or either */ unknownWhere?: "on" | "off" | "either"; /** Missing time, Level 2: a missing earliest start or latest finish in a box of the filled-in network */ unknownBox?: boolean; /** Missing time: give the answer as one of four values */ unknownChoice?: boolean; /** Resource histogram / levelling: one worker each, or several */ workers?: "one" | "several"; /** Worker allocation: smallest team for the minimum time, or a fixed (smaller) team */ allocKind?: "min" | "fixed"; /** Worker allocation, fixed team: exactly this many workers (an exam chain that has just levelled to this limit) */ allocWorkers?: number; /** Explain and justify: which kind of question */ reasonCase?: "range" | "remove" | "claim" | "glyn" | "limit"; /** Critical paths: ask for every critical path, or which of several activities that can start at once must start first (and why) */ pathsAsk?: "paths" | "first"; /** Clock times: add a second small project (timed partly in seconds) that must finish with the main one */ clockSecond?: boolean; /** Delays and changes: a set delay against the float, a critical activity made quicker, a delay of "up to d", or an activity removed */ changeCase?: "delay" | "shorten" | "range" | "remove"; /** Delays and changes: ask for the project time, or the earliest start and latest finish of named later activities */ changeAsk?: "time" | "boxes"; /** Resource levelling: find the minimum time, or choose the correctly levelled histogram from three */ levelAsk?: "time" | "choose"; /** Cascade chart: the times are not given, so the passes come first */ cascadePasses?: boolean; /** Resource levelling: what the histogram is shown with */ levelRef?: "cascade" | "floats" | "network"; /** Which to shorten: the longest critical activity is best (simple), only an activity on every critical path helps (two), or a near-critical path makes a shorter critical activity better (trap) */ shortenCase?: "simple" | "two" | "trap"; /** Resource histogram: every activity as early or as late as possible */ histStart?: "early" | "late"; /** Resource histogram / levelling blocks: whole rectangles only, stepped blocks allowed, or at least one stepped block */ histShape?: HistShape; /** Cascade chart: given partly drawn, to complete */ partial?: boolean; /** Resource levelling: fits inside the float, needs extra time, or needs two or more delays including a critical activity held up */ levelType?: "within" | "extra"; /** Resource levelling, the three levels of specs/resource-levelling.md (when set, levelType is ignored): 1 one worker each and the top option clears the clash; 2 several workers, the same; 3 the top option leaves a clash (knock-on) */ levelLevel?: 1 | 2 | 3; /** Resource levelling, Level 3: workers per activity */ levelWorkers?: "one" | "several" | "mixed"; /** Resource levelling, Level 3: the most tries a question may need */ /** Level 3 levelling: how big a question may be (default Exam) */ levelSize?: LevelSize; /** Resource levelling: what is asked */ levelWording?: "time" | "extra" | "startLast" | "explain"; /** Resource histogram level 3: cut the peak within the float (when 3, the options below apply; 1 and 2 are the drawing questions) */ histLevel?: 1 | 2 | 3; histWorkers?: "one" | "several" | "mixed"; histCut?: "fewest" | "show" | "canFewer"; /** Resource histogram level 3: the histogram is given (default), or the student draws it first */ histGiven?: boolean; /** the network ends in one activity (nothing else is last) */ singleEnd?: boolean; /** Cascade chart: as early or as late as possible, how the critical activities are laid out, and bars or blocks */ cascade?: { start: CascadeStart; layout: CascadeLayout; style: CascadeStyle } }

const SHAPES: Record<CpaLevel, number[][]> = {
  1: [[3, 1, 2], [3, 1, 2, 1], [1, 3, 1, 1], [2, 2, 2, 1], [2, 2, 1, 1], [2, 1, 2, 1], [1, 2, 2, 1], [2, 2, 2]],
  2: [[2, 3, 2, 1], [2, 2, 3, 1], [3, 2, 2, 1], [2, 3, 3, 1], [2, 2, 3, 2]],
  3: [[2, 3, 3, 2], [3, 3, 3, 2], [2, 3, 3, 3], [2, 2, 3, 3, 1], [2, 2, 3, 2, 2], [3, 3, 3, 3]],
};
const COUNT_RANGE: Record<CpaLevel, [number, number]> = { 1: [6, 7], 2: [8, 9], 3: [10, 12] };
// the tidiest networks only: few crossings, at most one arrow round the boxes (a late attempt relaxes both by `slack`, so an option mix can never fail)
const CROSS_CAP: Record<CpaLevel, number> = { 1: 0, 2: 1, 3: 2 };
const ROUTED_CAP: Record<CpaLevel, number> = { 1: 0, 2: 1, 3: 1 };
const LETTERS = "ABCDEFGHIJKLMNOP";

/** Drop every predecessor that is already implied through another predecessor (an immediate-predecessor table never lists one). */
function reduce(acts: CpaActivity[]): CpaActivity[] {
  const preds = new Map(acts.map((a) => [a.id, a.preds]));
  const reach = (from: string, target: string, seen = new Set<string>()): boolean => {
    if (seen.has(from)) return false;
    seen.add(from);
    return (preds.get(from) ?? []).some((p) => p === target || reach(p, target, seen));
  };
  return acts.map((a) => ({ ...a, preds: a.preds.filter((p) => !a.preds.some((q) => q !== p && reach(q, p))) }));
}

/** Does some arrow skip a column (its two ends are two or more levels apart)? The same test `acceptable` applies. */
const hasSkipArrow = (acts: CpaActivity[]): boolean => {
  const depth = depthOf(fullGraph(acts));
  return acts.some((a) => a.preds.some((p) => depth[a.id] - depth[p] >= 2));
};

/**
 * A random network of the level's shape. It is built to be likely to pass `acceptable`, which still has the last word on every rule:
 *  - sinks: an activity left with nothing after it before the last column is given a successor when there would be more than three arrows
 *    into End or a first activity would stand alone (a sink in the middle is otherwise left as it falls);
 *  - `forceSkip`: one activity is given a predecessor two or more columns back that no other predecessor already implies, so an arrow that
 *    skips a column survives `reduce` (left to chance, only about one network in ten had one, and Level 3 needs one).
 */
function candidate(level: CpaLevel, range: [number, number], forceSkip = false): CpaActivity[] {
  const shape = SHAPES[level][randInt(0, SHAPES[level].length - 1)];
  const colOf: number[] = [];
  shape.forEach((n, c) => { for (let i = 0; i < n; i++) colOf.push(c); });
  const ids = colOf.map((_, i) => LETTERS[i]);
  // Level 3: the arrows between two neighbouring columns follow a random staircase (every box in both columns is joined, none crosses), so most
  // networks are tidy before the optional extra and skipping arrows go in; Levels 1 and 2 are built as they always were.
  const stair: Record<string, string[]> = {};
  if (level === 3) {
    for (let c = 1; c < shape.length; c++) {
      const prev = ids.filter((_, j) => colOf[j] === c - 1), cur = ids.filter((_, j) => colOf[j] === c);
      let i = 0, j = 0;
      (stair[cur[0]] ??= []).push(prev[0]);
      while (i < prev.length - 1 || j < cur.length - 1) {
        const r = randInt(0, 2);
        if (i === prev.length - 1) j++; else if (j === cur.length - 1) i++; else if (r === 0) i++; else if (r === 1) j++; else { i++; j++; }
        (stair[cur[j]] ??= []).push(prev[i]);
      }
    }
  }
  const acts: CpaActivity[] = ids.map((id, i) => {
    const c = colOf[i];
    const preds: string[] = [];
    if (c > 0 && level === 3) {
      preds.push(...new Set(stair[id]));
      if (Math.random() < 0.5) {
        const near = Math.random() < 0.8;
        const pool = ids.filter((_, j) => (near ? colOf[j] === c - 1 : colOf[j] < c) && !preds.includes(ids[j]));
        if (pool.length) preds.push(pool[randInt(0, pool.length - 1)]);
      }
      preds.sort();
    } else if (c > 0) {
      const prev = ids.filter((_, j) => colOf[j] === c - 1);
      // mostly from the box level with this one in the column before (arrows that do not cross), sometimes from any
      const mine = ids.filter((_, j) => colOf[j] === c), at = mine.indexOf(id);
      const level_ = Math.round((at * (prev.length - 1)) / Math.max(mine.length - 1, 1));
      const pickNear = () => prev[Math.min(prev.length - 1, Math.max(0, level_ + randInt(-1, 1)))];
      preds.push(Math.random() < 0.85 ? pickNear() : prev[randInt(0, prev.length - 1)]);
      const extra = level === 1 ? 0.3 : 0.5;
      if (Math.random() < extra) {
        // mostly from the column just before (short, tidy arrows); only now and then from further back
        const near = Math.random() < 0.8;
        const pool = ids.filter((_, j) => (near ? colOf[j] === c - 1 : colOf[j] < c) && !preds.includes(ids[j]));
        if (pool.length) preds.push(pool[randInt(0, pool.length - 1)]);
      }
      if (prev.length === 3 && Math.random() < 0.6) preds.splice(0, preds.length, ...prev);
      if (Math.random() < 0.3 && preds.length < 3) {
        const third = ids.filter((_, j) => colOf[j] === c - 1 && !preds.includes(ids[j]));
        if (third.length) preds.push(third[randInt(0, third.length - 1)]);
      }
      preds.sort();
    }
    return { id, duration: randInt(range[0], range[1]), preds };
  });
  const last = shape.length - 1;
  const byId = new Map(acts.map((a) => [a.id, a]));
  // sinks that are not in the last column: only a problem when there are more than three ends or one is also a start
  for (let guard = 0; guard < 8; guard++) {
    const hasSucc = new Set(acts.flatMap((a) => a.preds));
    const sinks = acts.filter((a) => !hasSucc.has(a.id));
    const early = sinks.filter((a) => colOf[ids.indexOf(a.id)] < last && (sinks.length > 3 || colOf[ids.indexOf(a.id)] === 0));
    if (!early.length) break;
    const s = early[randInt(0, early.length - 1)];
    const next = acts.filter((a) => colOf[ids.indexOf(a.id)] === colOf[ids.indexOf(s.id)] + 1);
    const t = next[randInt(0, next.length - 1)];
    t.preds = [...t.preds, s.id].sort();
  }
  if (forceSkip) {
    const ancestors = (id: string, seen = new Set<string>()): Set<string> => { for (const p of byId.get(id)!.preds) if (!seen.has(p)) { seen.add(p); ancestors(p, seen); } return seen; };
    const reduced = reduce(acts);
    if (!hasSkipArrow(reduced)) {
      for (let k = 0; k < 4; k++) {
        const a = acts.filter((x) => colOf[ids.indexOf(x.id)] >= 2);
        const target = a[randInt(0, a.length - 1)];
        const back = acts.filter((x) => colOf[ids.indexOf(x.id)] <= colOf[ids.indexOf(target.id)] - 2 && !target.preds.includes(x.id));
        if (!back.length) continue;
        const p = back[randInt(0, back.length - 1)];
        const before = target.preds;
        // keep the new arrow from being implied: drop the predecessors that already follow p
        const keep = before.filter((q) => !ancestors(q).has(p.id) && q !== p.id);
        target.preds = [...(keep.length ? keep : []), p.id].sort();
        if (hasSkipArrow(reduce(acts))) break;
        target.preds = before;
      }
    }
  }
  return reduce(acts);
}

function acceptable(acts: CpaActivity[], level: CpaLevel, paths: CpaPathsChoice, slack = 0, skip = false, pre?: (acts: CpaActivity[]) => boolean): CpaLayout | null {
  const [lo, hi] = COUNT_RANGE[level];
  if (acts.length < lo || acts.length > hi) return null;
  const hasSucc = new Set(acts.flatMap((a) => a.preds));
  if (acts.filter((a) => !hasSucc.has(a.id)).length > 3) return null; // at most three arrows into End
  if (acts.filter((a) => a.preds.length === 0).length > 3) return null;
  if (acts.some((a) => a.preds.length === 0 && !hasSucc.has(a.id))) return null; // an activity that is both first and last would stand alone
  const ref = referenceCpa(acts);
  const n = ref.criticalPaths.length;
  if (paths === "one" ? n !== 1 : paths === "more" ? n < 2 || n > 3 : n > 3) return null; // the number of critical paths the question asks for (never a sprawl of them)
  const times = cpaTimes(acts);
  const floats = acts.map((a) => times.float[a.id]);
  if (!floats.some((f) => f > 0)) return null;
  if (level >= 2 && !acts.some((a) => a.preds.length >= 2)) return null;
  if (level === 3 || skip) {
    const depth = depthOf(fullGraph(acts));
    if (!acts.some((a) => a.preds.some((p) => depth[a.id] - depth[p] >= 2))) return null; // an arrow that skips a column
  }
  if (level === 3 && !floats.some((f) => f > 0 && f <= 2)) return null; // a near-critical activity
  if (new Set(acts.map((a) => a.duration)).size < Math.min(4, acts.length)) return null;
  if (pre && !pre(acts)) return null; // the question's own test, before the costly layout
  const layout = layoutCpa(acts);
  if (layout.crossings > CROSS_CAP[level] + slack || layoutIssues(layout).length) return null;
  if (layout.edges.filter((e) => e.routed).length > ROUTED_CAP[level] + slack) return null; // an arrow that has to go round the boxes: none at Level 1
  return layout;
}

/** A network with several critical paths, made to have one: an activity on some of them but not all is lengthened by 1, so the others stop being critical. Gives back the network as it is if that cannot be done. */
function singleCritical(acts: CpaActivity[], max: number): CpaActivity[] {
  let cur = acts;
  for (let k = 0; k < 3; k++) {
    const { criticalPaths } = referenceCpa(cur);
    if (criticalPaths.length <= 1) return cur;
    const options = cur.filter((a) => a.duration < max && criticalPaths.some((p) => p.includes(a.id)) && !criticalPaths.every((p) => p.includes(a.id)));
    if (!options.length) return cur;
    const x = options[randInt(0, options.length - 1)];
    cur = cur.map((a) => (a.id === x.id ? { ...a, duration: a.duration + 1 } : a));
  }
  return cur;
}

/** Level 3 needs a near-critical activity (a float of 1 or 2): if there is none, one with more float is lengthened until it has 1 or 2 left. The project time and the critical paths do not change. */
function addNearCritical(acts: CpaActivity[], max: number): CpaActivity[] {
  const t = cpaTimes(acts);
  if (acts.some((a) => t.float[a.id] > 0 && t.float[a.id] <= 2)) return acts;
  const left = Math.random() < 0.5 ? 1 : 2;
  const options = acts.filter((a) => t.float[a.id] > 2 && a.duration + t.float[a.id] - left <= max);
  if (!options.length) return acts;
  const x = options[randInt(0, options.length - 1)];
  return acts.map((a) => (a.id === x.id ? { ...a, duration: a.duration + t.float[x.id] - left } : a));
}

/** Make a non-critical activity critical by adding its float to its duration: the project time is unchanged and there is now another critical path. */
function addCriticalPath(acts: CpaActivity[], max: number): CpaActivity[] | null {
  const t = cpaTimes(acts);
  const options = acts.filter((a) => t.float[a.id] > 0 && a.duration + t.float[a.id] <= max);
  if (!options.length) return null;
  const x = options[randInt(0, options.length - 1)];
  return acts.map((a) => (a.id === x.id ? { ...a, duration: a.duration + t.float[x.id] } : a));
}

/** How untidy a layout is: crossings and arrows round the boxes count most, then long steep diagonals. Lower is tidier. */
function layoutCost(l: CpaLayout): number {
  const rowH = BOX_H + GAP_Y;
  const steep = l.edges.reduce((sum, e) => sum + (e.routed ? 0 : Math.abs(e.pts[0][1] - e.pts[1][1]) / rowH), 0);
  return l.crossings * 10 + l.edges.filter((e) => e.routed).length * 8 + steep;
}

const CPA_CONTEXTS = [
  { what: "building a garden shed", unit: "days" },
  { what: "preparing a school play", unit: "days" },
  { what: "launching a website", unit: "days" },
  { what: "refitting a kitchen", unit: "hours" },
  { what: "building a house extension", unit: "weeks" },
  { what: "organising a music festival", unit: "weeks" },
  { what: "moving an office", unit: "days" },
  { what: "planning a wedding", unit: "weeks" },
  { what: "servicing an aircraft", unit: "hours" },
  { what: "developing a new product", unit: "weeks" },
  { what: "preparing an art exhibition", unit: "days" },
  { what: "resurfacing a road", unit: "days" },
];
// worded projects whose durations are in minutes, for the clock-time questions
const CLOCK_CONTEXTS = [
  "setting up the school hall for an exam",
  "preparing a buffet for a party",
  "setting up a stall at a market",
  "getting a theatre ready for a performance",
];

const pickOne = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
const list = (ids: string[]) => (ids.length > 1 ? `${ids.slice(0, -1).join(", ")} and ${ids[ids.length - 1]}` : ids[0] ?? "");

/**
 * Three levelled histograms for "which could be correct?": the true one, one that goes above the worker limit (an activity not held back),
 * and one that is shorter only because an activity starts before the ones it follows are done. Returns null if the second fault cannot be built.
 */
function levelOptions(acts: CpaActivity[], limit: number, starts: Record<string, number>): { label: "A" | "B" | "C"; starts: Record<string, number>; fault: "none" | "limit" | "precedence"; note: string }[] | null {
  const dur = Object.fromEntries(acts.map((a) => [a.id, a.duration]));
  const w = Object.fromEntries(acts.map((a) => [a.id, a.workers ?? 1]));
  const endOf = (st: Record<string, number>) => Math.max(...acts.map((a) => st[a.id] + dur[a.id]));
  const usage = (st: Record<string, number>, skip?: string) => {
    const u: number[] = new Array(endOf(st) + 1).fill(0);
    for (const a of acts) if (a.id !== skip) for (let t = st[a.id]; t < st[a.id] + dur[a.id]; t++) u[t] += w[a.id];
    return u;
  };
  const ready = (st: Record<string, number>, a: CpaActivity) => Math.max(0, ...a.preds.map((q) => st[q] + dur[q]));
  const correctEnd = endOf(starts);
  // fault 1: a held-back activity starts as soon as its predecessors are done, so the limit is broken
  let limitOpt: Record<string, number> | null = null, limitNote = "";
  for (const a of acts.filter((x) => starts[x.id] > ready(starts, x))) {
    const st = { ...starts, [a.id]: ready(starts, a) };
    const u = usage(st);
    const over = u.findIndex((v) => v > limit);
    if (over >= 0) { limitOpt = st; limitNote = `at time ${over} it needs ${u[over]} workers, more than the ${limit} available`; break; }
  }
  // fault 2: an activity starts before something it follows has finished, which fits under the limit and finishes sooner
  let precOpt: Record<string, number> | null = null, precNote = "";
  for (const a of acts.filter((x) => x.preds.length > 0)) {
    const r = ready(starts, a);
    for (let t = r - 1; t >= 0 && !precOpt; t--) {
      const st = { ...starts, [a.id]: t };
      if (usage(st).some((v) => v > limit) || endOf(st) >= correctEnd) continue;
      const broke = a.preds.find((q) => st[a.id] < starts[q] + dur[q])!;
      precOpt = st; precNote = `${a.id} starts at ${t}, before ${broke} has finished (${starts[broke] + dur[broke]})`;
    }
    if (precOpt) break;
  }
  if (!limitOpt || !precOpt) return null;
  const order: { starts: Record<string, number>; fault: "none" | "limit" | "precedence"; note: string }[] = [
    { starts, fault: "none", note: "" },
    { starts: limitOpt, fault: "limit", note: limitNote },
    { starts: precOpt, fault: "precedence", note: precNote },
  ];
  const shuffled = shuffle(order);
  return shuffled.map((o, i) => ({ label: (["A", "B", "C"] as const)[i], ...o }));
}

/** Resource levelling, the three levels: look for workers per activity and a limit that give a question of this level (see specs/resource-levelling.md). */
/** Level 3 question size. Every Level 3 question has a first try that leaves a clash (the one knock-on every size allows); the size says what comes next.
 *  Short: the smallest option at that knock-on clash clears it (2 tries, 1 knock-on, no going back).
 *  Exam (default): still one knock-on and 2 tries, but the next try may be an option from the first list (the knock-on's own options all exceed it) as long as it clears at once.
 *  Stretch: up to 2 knock-ons (3 tries): the go-back option may leave a clash too, and its best option then clears it. Not encouraged.
 *  Questions needing more (Legacy Q15, OUP 29.2B Q1) are spot-it questions the method does not cover. */
export type LevelSize = "short" | "exam" | "stretch";
export const LEVEL_SIZES: Record<LevelSize, { tries: number; sums: number; clashes: number; ownClashOnly: boolean }> = {
  short: { tries: 2, sums: 6, clashes: 1, ownClashOnly: true },
  exam: { tries: 2, sums: 6, clashes: 1, ownClashOnly: false },
  stretch: { tries: 3, sums: 9, clashes: 2, ownClashOnly: false },
};
type LevelShape = { options: unknown[]; tries: { option: { parent: number }; added: unknown[]; clash: unknown | null }[] };
/** What a method costs the student: options tried, quick sums on the whole ranked list (the first clash's options plus every option a try adds), and knock-on clashes (tries that leave a clash). */
export function levelCounts(m: LevelShape): { tries: number; sums: number; clashes: number } {
  return { tries: m.tries.length, sums: m.options.length + m.tries.reduce((n, t) => n + t.added.length, 0), clashes: m.tries.filter((t) => t.clash !== null).length };
}
/** Does this method fit the size: at least 2 tries (the first leaves a clash), within the three caps, and for Short the second try comes from the knock-on clash's own options. */
export const levelFits = (m: LevelShape, size: LevelSize): boolean => {
  const c = levelCounts(m), cap = LEVEL_SIZES[size];
  if (c.tries < 2 || c.tries > cap.tries || c.sums > cap.sums || c.clashes > cap.clashes) return false;
  return !cap.ownClashOnly || m.tries[1].option.parent === 0;
};
function searchLevel(acts: CpaActivity[], times: CpaTimes, lvl: 1 | 2 | 3, wk: "one" | "several" | "mixed", size: LevelSize, histShape: HistShape, keepWorkers: boolean): { before: HistogramData; limit: number; m: LevelMethod; workers: Record<string, number> } | null {
  const T = times.projectTime;
  // several sets of workers per activity on the same network, before asking for a new network
  for (let attempt = 0; attempt < (wk === "one" || keepWorkers ? 1 : 40); attempt++) {
    if (!keepWorkers) acts.forEach((a) => { a.workers = wk === "one" ? 1 : wk === "several" ? randInt(2, 4) : randInt(1, 4); });
    const maxW = Math.max(...acts.map((a) => a.workers ?? 1));
    if (lvl === 2 && maxW < 3) continue;
    const before = histogramData(acts, times, "early", histShape);
    if (!before || before.peak < 3 || before.peak > 10) continue;
    // the limit is at least the biggest task, and the peak is at most 2 over it
    const lo = Math.max(2, maxW, before.peak - 2), hi = before.peak - 1;
    const limits = Array.from({ length: Math.max(0, hi - lo + 1) }, (_, k) => hi - k).sort(() => Math.random() - 0.5);
    for (const limit of limits) {
      if (countClashes(before.profile, limit) > 2) continue;
      const m = levelMethod(acts, times, limit);
      if (!m || !m.exact || m.minimum <= T) continue;
      if (lvl < 3 ? m.tries.length !== 1 : !levelFits(m, size)) continue;
      const truth = levelSchedule(acts, times, limit);
      if (!truth || truth.makespan !== m.minimum) continue;
      return { before, limit, m, workers: Object.fromEntries(acts.map((a) => [a.id, a.workers ?? 1])) };
    }
  }
  return null;
}
/** the network whose histogram stacked in the pre-check (its workers are already set) */
const histStash: { cur: CpaActivity[] | null } = { cur: null };
const takeHistStash = (): CpaActivity[] | null => histStash.cur;
const takeLevelStash = (): typeof levelStash.cur => levelStash.cur;
const levelStash: { cur: { acts: CpaActivity[]; found: NonNullable<ReturnType<typeof searchLevel>> } | null } = { cur: null };

/** Some questions need a network with a particular property (a histogram that stacks, a unique best activity…): try again until one has it. */
export function generateCpa(level: CpaLevel, kind: CpaKind, opts: CpaGenOptions = {}): { data: CpaProblemData; prompt: string; answerText: string } {
  for (let i = 0; i < 400; i++) {
    try { return generateCpaOnce(level, kind, opts); } catch (e) { if ((kind !== "cpaHistogram" && kind !== "cpaLevel" && kind !== "cpaAlloc" && kind !== "cpaShorten" && kind !== "cpaChange" && kind !== "cpaContext" && kind !== "cpaPaths" && kind !== "cpaUnknown" && kind !== "cpaReason") || !(e instanceof Error) || (e.message !== "histogram: no hole-free stack" && !(((kind === "cpaLevel" && opts.levelLevel) || (kind === "cpaHistogram" && !opts.histLevel && !opts.fixed)) && e.message === "critical path: no suitable network found"))) throw e; }
  }
  throw new Error("critical path: no suitable histogram found");
}

function generateCpaOnce(level: CpaLevel, kind: CpaKind, opts: CpaGenOptions = {}): { data: CpaProblemData; prompt: string; answerText: string } {
  const range: [number, number] = (opts.size ?? (level === 1 ? "small" : "medium")) === "small" ? [1, 9] : [5, 25];
  const paths = opts.paths ?? "one";
  let acts: CpaActivity[] | null = null, layout: CpaLayout | null = null, bestCost = Infinity, found = 0;
  // the three-level levelling questions test each network for a question of the level before laying it out
  levelStash.cur = null; histStash.cur = null;
  const DROPS = [{ from: 4, to: 3 }, { from: 3, to: 2 }, { from: 4, to: 2 }];
  // 4 down to 2 is the hardest drop to find (it turns up in about 1 network in 100), so it is looked for first and longest (200 tries, on half the draws); when it
  // has not turned up the other two are looked for in a random order (80 tries each), so what is produced comes out about evenly across the three
  const dropOrder = Math.random() < 0.5 ? [DROPS[2], ...[DROPS[0], DROPS[1]].sort(() => Math.random() - 0.5)] : [...DROPS].sort(() => Math.random() - 0.5);
  const tierEnd = [200, 280, 360];
  let attemptNo = 0;
  const pre = kind === "cpaLevel" && opts.levelLevel && !opts.fixed
    ? (c: CpaActivity[]) => { const r = searchLevel(c, cpaTimes(c), opts.levelLevel!, opts.levelLevel === 1 ? "one" : opts.levelLevel === 2 ? "mixed" : opts.levelWorkers ?? "one", opts.levelSize ?? "exam", opts.histShape ?? "step", false); if (r) levelStash.cur = { acts: c, found: r }; return !!r; }
    : kind === "cpaHistogram" && opts.histLevel === 3 && !opts.fixed && (opts.histWorkers ?? "one") === "one"
    // cut the peak, one worker each: the peak is just how many activities run at once, so left alone it is nearly always 4 down to 3 (3 down to 2 now
    // and then, 4 down to 2 almost never). The kind of drop is chosen first, an even third each, and the first network that gives it is kept; if it has not
    // turned up after 200 tries (80 for the second kind) the next kind is looked for, and after 360 any network will do (so a draw never takes more than about a second or fails).
    ? (c: CpaActivity[]) => {
        if (attemptNo >= 360) return true;
        c.forEach((a) => { a.workers = 1; });
        const tm = cpaTimes(c);
        const h = histogramData(c, tm, opts.histStart === "late" ? "late" : "early", "step");
        if (!h) return false;
        const wants = [dropOrder[tierEnd.findIndex((e) => attemptNo < e)]];
        // the fewest is exactly `to`: the overlap argument shows no fewer will do (cheap), and one levelling run shows `to` is enough (the costly search, once)
        return wants.some((w) => {
          if (h.peak !== w.from || !proveFewest(c, tm, w.to)) return false;
          const r = levelSchedule(c, tm, w.to);
          return !!r && r.makespan === tm.projectTime;
        });
      }
    : kind === "cpaHistogram" && !opts.histLevel && !opts.fixed
    // the drawing questions: a network whose histogram does not stack as asked is thrown away before it is laid out
    ? (c: CpaActivity[]) => {
        const several = opts.workers === "several";
        c.forEach((a) => { a.workers = several ? randInt(1, 3) : 1; });
        const h = histogramData(c, cpaTimes(c), opts.histStart === "late" ? "late" : "early", opts.histShape ?? "whole");
        if (!h || h.peak < 3 || h.peak > 10) return false;
        histStash.cur = c;
        return true;
      }
    : undefined;
  if (opts.fixed) { acts = opts.fixed.acts; layout = opts.fixed.layout; found = 99; }
  // Choose the three-way family before scoring: otherwise the narrowest layout always wins.
  const wantThree = level === 1 && !opts.fixed && Math.random() < 0.4;
  // keep the tidiest of several acceptable networks, rather than the first
  for (let attempt = 0; attempt < 4000 && found < (kind === "cpaLevel" && opts.levelLevel ? 3 : kind === "cpaHistogram" && opts.histLevel === 3 && !opts.fixed && (opts.histWorkers ?? "one") === "one" ? 1 : 8); attempt++) {
    attemptNo = attempt;
    let c: CpaActivity[] | null = candidate(level, range, level === 3 || !!opts.skip);
    // "more than one critical path": start from a network with a single one and add another (the float of a non-critical activity, absorbed)
    if (paths !== "one" && (paths === "more" || Math.random() < 0.5)) c = addCriticalPath(c, range[1] * 2);
    else if (paths === "one") c = singleCritical(c, range[1]);   // built to have one critical path rather than thrown away for having several
    if (!c) continue;
    if (level === 3) c = addNearCritical(c, range[1]);   // built to have a near-critical activity rather than thrown away for lacking one
    if (wantThree && !c.some(a => a.preds.length === 3)) continue;
    if (opts.singleEnd && c.filter((a) => !c.some((b) => b.preds.includes(a.id))).length !== 1) continue;
    const l = acceptable(c, level, paths, attempt < 1500 ? 0 : attempt < 3000 ? 1 : 2, !!opts.skip, pre);
    if (!l) continue;
    found++;
    const cost = layoutCost(l);
    if (cost < bestCost) { bestCost = cost; acts = c; layout = l; }
  }
  if (!acts || !layout) throw new Error("critical path: no suitable network found");
  const times = cpaTimes(acts);
  const ref = referenceCpa(acts);
  const criticalPaths = ref.criticalPaths;
  const several = criticalPaths.length > 1;
  const ctx = opts.setting === "context" ? pickOne(CPA_CONTEXTS) : null;
  const unit = ctx ? ctx.unit : "minutes";
  const data: CpaProblemData = { kind, acts, times, layout, criticalPaths, unit };
  const critical = criticalActivities(acts);
  const T = times.projectTime;
  const subject = ctx ? `the project of ${ctx.what}` : "a project";
  const pathsText = criticalPaths.map((c) => c.join(" – ")).join(" and ");
  let prompt: string, answerText: string;
  if (kind === "cpaNetwork") {
    prompt = `The table shows the activities needed for ${subject}, how long each takes (in ${unit}) and the activities that must be finished immediately before it. Draw the activity network, including Start and End.`;
    answerText = ""; // the finished network is the answer: no separate line (a list of arrows only repeats the picture)
  } else if (kind === "cpaTable") {
    prompt = `The activity network represents ${subject}. The times are in ${unit}. Write down the precedence table: for each activity, the activities that must be finished immediately before it.`;
    answerText = acts.map((a) => `${a.id}: ${a.preds.length ? a.preds.join(", ") : "none"}`).join("; ") + ".";
  } else if (kind === "cpaForward") {
    prompt = `The activity network represents ${subject}. The times are in ${unit}. Find the earliest start time of every activity and the minimum completion time of the project.`;
    answerText = `Earliest starts: ${acts.map((a) => `${a.id} ${times.es[a.id]}`).join(", ")}. Minimum completion time ${T} ${unit}.`;
  } else if (kind === "cpaBackward") {
    // the earliest start of every activity is given (with the minimum completion time at End): the student works back from End
    prompt = `The activity network represents ${subject}. The times are in ${unit}. The earliest start time of every activity is shown, and the minimum completion time of the project is ${T} ${unit}. Find the latest finish time of every activity.`;
    answerText = `Latest finishes: ${acts.map((a) => `${a.id} ${times.lf[a.id]}`).join(", ")}.`;
  } else if (kind === "cpaFull") {
    prompt = `The activity network represents ${subject}. The times are in ${unit}. Work out the earliest start time and latest finish time of every activity. State the critical activities, ${paths === "one" ? "the critical path" : "every critical path"} and the minimum completion time.`;
    answerText = `Critical activities ${list(critical)}; ${several ? "critical paths" : "critical path"} ${pathsText}; minimum completion time ${T} ${unit}.`;
  } else if (kind === "cpaPaths" && opts.pathsAsk === "first") {
    const sources = acts.filter((a) => a.preds.length === 0).map((a) => a.id);
    const critSources = sources.filter((id) => times.float[id] === 0);
    if (sources.length < 2 || critSources.length !== 1) throw new Error("histogram: no hole-free stack");
    const floats = Object.fromEntries(sources.map((id) => [id, times.float[id]]));
    const others = sources.filter((id) => id !== critSources[0]);
    data.extra = { first: { sources, floats, answer: critSources[0] } };
    prompt = `The activity network shows the earliest start time and latest finish time of every activity of ${subject}. The times are in ${unit}. Activities ${list(sources)} can all be started straight away. State which one must be started first so that the project can be finished in the minimum time, and give a reason.`;
    answerText = `${critSources[0]}: it is on the critical path (float 0), so it cannot be delayed. ${others.map((id) => `${id} has float ${floats[id]}`).join(", ")}.`;
  } else if (kind === "cpaPaths") {
    prompt = `The activity network shows the earliest start time and latest finish time of every activity of ${subject}. The times are in ${unit}. State the critical activities, ${paths === "one" ? "the critical path" : "every critical path"} and the minimum completion time.`;
    answerText = `Critical activities ${list(critical)}; ${several ? "critical paths" : "critical path"} ${pathsText}; minimum completion time ${T} ${unit}.`;
  } else if (kind === "cpaCascade") {
    const cs = opts.cascade ?? { start: "early", layout: "sequence", style: "blocks" };
    data.extra = { cascade: { ...cascadeData(acts, times, cs.start, cs.layout, cs.style, criticalPaths[0].filter((id) => id !== START && id !== END), !!opts.partial), passes: !!opts.cascadePasses } };
    const hasFloat = acts.filter((a) => times.float[a.id] > 0);
    prompt = opts.cascadePasses
      ? `The activity network represents ${subject}. The times are in ${unit}. Find the earliest start time and latest finish time of every activity (the forward and backward passes). Then draw a cascade (Gantt) chart for the project, with every activity starting as ${cs.start === "early" ? "early" : "late"} as possible. Show the float of each activity that has some.`
      : opts.partial
      ? `The activity network represents ${subject}. The times are in ${unit}. Part of the cascade (Gantt) chart is already drawn, with every activity starting as ${cs.start === "early" ? "early" : "late"} as possible. Complete the chart, and show the float of each activity that has some.`
      : `The activity network represents ${subject}. The times are in ${unit}. Draw a cascade (Gantt) chart for the project, with every activity starting as ${cs.start === "early" ? "early" : "late"} as possible. Show the float of each activity that has some.`;
    answerText = `${opts.cascadePasses ? `Minimum time ${T} ${unit}. ` : ""}Critical ${several ? "activities (more than one critical path)" : "activities"} ${list(critical)}${several ? "" : `, end to end from 0 to ${T}`}. Floats: ${hasFloat.map((a) => `${a.id} ${times.float[a.id]}`).join(", ")}.`;
  } else if (kind === "cpaHistogram" && opts.histLevel === 3) {
    const wk = opts.histWorkers ?? "one";
    if (!opts.fixed) acts.forEach((a) => { a.workers = wk === "one" ? 1 : wk === "several" ? randInt(2, 3) : randInt(1, 3); });
    const start = opts.histStart === "late" ? "late" : "early";
    const before = histogramData(acts, times, start, "step");
    if (!before || before.peak < 3 || before.peak > 10) throw new Error("histogram: no hole-free stack");
    const base = Object.fromEntries(before.blocks.map((b) => [b.id, b.start]));
    // the true least number of workers for the minimum time (the exhaustive solver), going down from the peak
    let best = before.peak;
    for (let n = before.peak - 1; n >= Math.max(...acts.map((a) => a.workers ?? 1)); n--) {
      const r = levelSchedule(acts, times, n);
      if (r && r.makespan === T) best = n; else break;
    }
    if (best >= before.peak) throw new Error("histogram: no hole-free stack");
    const cs = cutSearch(acts, times, base, best, CUT_MOVES); // at most three activities have to move (pushed ones count)
    if (!cs) throw new Error("histogram: no hole-free stack");
    // what proves no fewer will do: where activities overlap and cannot slide clear within their float
    const floor = proveFewest(acts, times, best);
    const ask = opts.histCut === "canFewer" && (!floor || best < 2) ? "show" : opts.histCut && opts.histCut !== "show" && !floor ? "show" : opts.histCut ?? "fewest";
    // the states: the histogram given, then after each move (the ones asked for first, then the ones they push)
    const order = [...acts.filter((a) => cs.starts[a.id] !== base[a.id])].sort((a, b) => Number(!cs.chosen.includes(a.id)) - Number(!cs.chosen.includes(b.id)) || cs.starts[a.id] - cs.starts[b.id] || a.id.localeCompare(b.id));
    const cur = { ...base };
    const draw = (st: Record<string, number>, moved: Set<string>): HistogramData => {
      const bl: HistBlock[] = acts.map((a) => ({ id: a.id, start: st[a.id], end: st[a.id] + a.duration, workers: a.workers ?? 1, y: 0, critical: times.float[a.id] === 0, moved: moved.has(a.id) }));
      stepStack(bl, T, [], false);
      const pr = histProfile(bl, T);
      return { start, blocks: bl, T, peak: Math.max(...pr), profile: pr };
    };
    const states: HistogramData[] = [before];
    const movedSoFar = new Set<string>();
    const moves: CutData["moves"] = [];
    for (const a of order) {
      moves.push({ id: a.id, from: cur[a.id], to: cs.starts[a.id], float: times.float[a.id], knock: !cs.chosen.includes(a.id) });
      cur[a.id] = cs.starts[a.id]; movedSoFar.add(a.id);
      states.push(draw(cur, movedSoFar));
    }
    const pkAt = before.profile.indexOf(before.peak);
    let pkTo = pkAt; while (pkTo < T && before.profile[pkTo] === before.peak) pkTo++;
    const target = ask === "canFewer" ? best - 1 : best;
    data.extra = { histogram: before, cascade: cascadeData(acts, times, start, "rows", "blocks"), cut: { ask, given: opts.histGiven !== false, target, best, start, states, moves, floor, peak: { from: pkAt, to: pkTo, need: before.peak } } };
    const several = wk !== "one";
    const wkr = (k: number) => `${k} worker${k === 1 ? "" : "s"}`;
    const isGiven = opts.histGiven !== false;
    const given = `${several ? "The number of workers each activity needs is shown in the table." : "Each activity needs one worker."} ${isGiven
      ? `The resource histogram for the project, with every activity as ${start} as possible, is shown. Its peak needs ${before.peak} workers.`
      : `Draw the resource histogram for the project, with every activity as ${start} as possible.`}`;
    prompt = ask === "fewest" ? `The activity network represents ${subject}. The times are in ${unit}. ${given} Delaying activities within their float does not delay the project. Find the smallest number of workers with which the project can still be completed in the minimum time of ${T} ${unit}, and show how.`
      : ask === "show" ? `The activity network represents ${subject}. The times are in ${unit}. ${given} Show that the project can be completed in the minimum time of ${T} ${unit} with only ${wkr(best)}.`
      : `The activity network represents ${subject}. The times are in ${unit}. ${given} Show that the project cannot be completed in the minimum time of ${T} ${unit} with only ${wkr(best - 1)}.`;
    const slide = moves.filter((m) => !m.knock).map((m) => `${m.id} from ${m.from} to ${m.to}`).join(" and ");
    const sev = acts.some((a) => (a.workers ?? 1) > 1);
    const nameW = (id: string) => (sev ? `${id}(${acts.find((a) => a.id === id)!.workers ?? 1})` : id);
    const why = floor ? ` No fewer will do. ${floorSentence(floor, unit, T, best - 1, nameW)}` : "";
    answerText = ask === "canFewer" ? floorSentence(floor!, unit, T, best - 1, nameW)
      : ask === "show" ? `Slide ${slide}: the most workers needed at once is then ${best}, and the project still finishes at ${T}.`
      : `${wkr(best)}. Slide ${slide}${moves.some((m) => m.knock) ? `, which pushes ${moves.filter((m) => m.knock).map((m) => m.id).join(", ")}` : ""}; the project still finishes at ${T}.${why}`;
  } else if (kind === "cpaHistogram") {
    const several = opts.workers === "several";
    if (!opts.fixed && takeHistStash() !== acts) acts.forEach((a) => { a.workers = several ? randInt(1, 3) : 1; });
    const hStart = opts.histStart === "late" ? "late" : "early";
    const h = histogramData(acts, times, hStart, opts.histShape ?? "whole");
    if (!h || h.peak < 3 || h.peak > 10) throw new Error("histogram: no hole-free stack");
    data.extra = { histogram: h };
    // the profile as ranges: "0–5: 3 workers, 5–8: 2 workers …"
    const runs: string[] = [];
    for (let t = 0, from = 0; t <= h.T; t++) if (t === h.T || h.profile[t] !== h.profile[from]) { runs.push(`${from}–${t}: ${h.profile[from]}`); from = t; }
    prompt = `The activity network represents ${subject}. The times are in ${unit}. ${several ? "The number of workers each activity needs is shown in the table." : "Each activity needs one worker."} Draw a resource histogram for the project, with every activity starting as ${hStart} as possible. Label every block.`;
    answerText = `Critical activities ${list(critical)} along the bottom. Workers needed (time: workers): ${runs.join(", ")}. The most needed at once is ${h.peak}.`;
  } else if (kind === "cpaShorten") {
    const to = 1;
    const results: ShortenResult[] = acts.filter((a) => a.duration > to).map((a) => {
      const changed = acts.map((x) => (x.id === a.id ? { ...x, duration: to } : x));
      const nT = cpaTimes(changed).projectTime;
      const saving = times.projectTime - nT;
      const full = a.duration - to;
      return { id: a.id, critical: times.float[a.id] === 0, newTime: nT, saving, limitedBy: saving < full && saving >= 0 && times.float[a.id] === 0 ? referenceCpa(changed).criticalPaths : [] };
    });
    const crit = results.filter((r) => r.critical);
    if (crit.length < 2) throw new Error("histogram: no hole-free stack");
    const bestTime = Math.min(...crit.map((r) => r.newTime));
    const bests = crit.filter((r) => r.newTime === bestTime);
    if (bests.length !== 1 || bestTime >= times.projectTime) throw new Error("histogram: no hole-free stack");
    const best = bests[0];
    const longest = [...crit].sort((a, b) => acts.find((x) => x.id === b.id)!.duration - acts.find((x) => x.id === a.id)!.duration);
    const shape = opts.shortenCase ?? "simple";
    const dur = (id: string) => acts.find((x) => x.id === id)!.duration;
    if (shape === "simple" && !(dur(longest[0].id) > dur(longest[1].id) && best.id === longest[0].id && best.saving === dur(best.id) - to)) throw new Error("histogram: no hole-free stack");
    if (shape === "two" && !(criticalPaths.length >= 2 && crit.some((r) => r.saving === 0))) throw new Error("histogram: no hole-free stack");
    if (shape === "trap" && !(criticalPaths.length === 1 && best.id !== longest[0].id && dur(longest[0].id) > dur(best.id))) throw new Error("histogram: no hole-free stack");
    const nextBest = Math.min(...results.filter((r) => r.id !== best.id).map((r) => r.newTime), times.projectTime);
    data.extra = { shorten: { to, results, best: best.id, bestTime, nextBest } };
    const u1 = unit.replace(/s$/, "");
    prompt = `The activity network represents ${subject}. The times are in ${unit}. One activity can be reduced so that it takes only ${to} ${u1}. State, with a reason, which activity should be reduced to make the minimum completion time as small as possible, and find the new minimum completion time.`;
    answerText = `Reduce ${best.id}: the minimum completion time becomes ${bestTime} ${unit}, a saving of ${best.saving}. Reducing any other activity gives ${nextBest} ${unit} or more.`;
  } else if (kind === "cpaAlloc") {
    if (!opts.fixed) acts.forEach((a) => { a.workers = 1; });
    const T0 = times.projectTime;
    let kmin = 0;
    let schMin: { starts: Record<string, number>; makespan: number } | null = null;
    for (let k = 1; k <= acts.length; k++) {
      const r = levelSchedule(acts, times, k);
      if (!r) throw new Error("histogram: no hole-free stack");
      if (r.makespan === T0) { kmin = k; schMin = r; break; }
    }
    const wantFixed = opts.allocKind === "fixed";
    if (!schMin || kmin < (wantFixed ? 3 : 2)) throw new Error("histogram: no hole-free stack");
    const k = wantFixed ? (opts.allocWorkers ?? randInt(2, kmin - 1)) : kmin;
    if (wantFixed && (k < 2 || k >= kmin)) throw new Error("histogram: no hole-free stack");
    const sch = wantFixed ? levelSchedule(acts, times, k) : schMin;
    if (!sch) throw new Error("histogram: no hole-free stack");
    const first = new Set(criticalPaths[0].filter((id) => id !== START && id !== END));
    const pinned = !wantFixed && criticalActivities(acts).every((id) => sch.starts[id] === times.es[id]) ? first : new Set<string>();
    const alloc = allocateWorkers(acts, sch.starts, k, pinned);
    if (!alloc) throw new Error("histogram: no hole-free stack");
    const withFewer = wantFixed ? undefined : levelSchedule(acts, times, k - 1)?.makespan;
    if (!wantFixed && !(withFewer && withFewer > T0)) throw new Error("histogram: no hole-free stack");
    const bars: CascadeBar[] = acts.map((a) => ({ id: a.id, start: sch.starts[a.id], end: sch.starts[a.id] + a.duration, float: 0, critical: times.float[a.id] === 0, row: alloc[a.id] }));
    const chart: CascadeData = { start: "early", layout: "rows", style: "blocks", bars, rowLabels: Array.from({ length: k }, (_, i) => `Worker ${i + 1}`), T: sch.makespan };
    data.extra = { alloc: { kind: wantFixed ? "fixed" : "min", workers: k, alloc, starts: sch.starts, newTime: sch.makespan, withFewer, chart } };
    const team = Array.from({ length: k }, (_, w) => `Worker ${w + 1}: ${acts.filter((a) => alloc[a.id] === w).sort((a, b) => sch.starts[a.id] - sch.starts[b.id]).map((a) => a.id).join(" ")}`).join("; ");
    if (wantFixed) {
      prompt = `The activity network represents ${subject}. The times are in ${unit}. Each activity needs one worker, and a worker can only do one activity at a time. Only ${k} workers are available. Find the minimum completion time, and allocate the activities to the workers so that it can be achieved.`;
      answerText = `Minimum completion time ${sch.makespan} ${unit} (${sch.makespan - T0} more than with as many workers as needed). ${team}.`;
    } else {
      prompt = `The activity network represents ${subject}. The times are in ${unit}. Each activity needs one worker, and a worker can only do one activity at a time. The project is to be finished in the minimum time of ${T0} ${unit}. Find the smallest number of workers needed, and allocate the activities to the workers so that it can be done.`;
      answerText = `${k} workers. ${team}.`;
    }
  } else if (kind === "cpaLevel" && opts.levelLevel) {
    const lvl = opts.levelLevel;
    const size = opts.levelSize ?? "exam";
    const wk = lvl === 1 ? "one" : lvl === 2 ? "mixed" : opts.levelWorkers ?? "one";
    const sinks = acts.filter((a) => !acts.some((b) => b.preds.includes(a.id)));
    // the new start of the last activity is only unique when one activity ends the project; the 10–12 activity networks never do, so they ask for the time instead
    const wording = opts.levelWording === "startLast" && sinks.length !== 1 ? "time" : opts.levelWording ?? "time";
    const stash = takeLevelStash();
    const found = stash && stash.acts === acts ? stash.found : opts.fixed ? searchLevel(acts, times, lvl, wk, size, opts.histShape ?? "step", true) : searchLevel(acts, times, lvl, wk, size, opts.histShape ?? "step", false);
    if (!found) throw new Error("histogram: no hole-free stack");
    const { before, limit, m } = found;
    acts.forEach((a) => { a.workers = found.workers[a.id]; });
    const starts = m.starts, T2 = m.minimum;
    const readyAt = (a: CpaActivity) => Math.max(0, ...a.preds.map((q) => starts[q] + acts.find((x) => x.id === q)!.duration));
    const delayed = acts.filter((a) => starts[a.id] > readyAt(a)).map((a) => ({ id: a.id, from: readyAt(a), to: starts[a.id] }));
    const afterBlocks: HistBlock[] = acts.map((a) => ({ id: a.id, start: starts[a.id], end: starts[a.id] + a.duration, workers: a.workers ?? 1, y: 0, critical: times.float[a.id] === 0, moved: starts[a.id] > readyAt(a) }));
    stepStack(afterBlocks, T2, [], false); // the drawing rule: critical along the bottom, then longest first
    const afterProfile = histProfile(afterBlocks, T2);
    const after: HistogramData = { blocks: afterBlocks, T: T2, peak: Math.max(...afterProfile), profile: afterProfile };
    data.extra = { histogram: before, level: { limit, before, after, starts, delayed, over: overLimit(before.profile, limit), newTime: T2, ref: opts.levelRef ?? "cascade", method: m, wording, tryHist: m.tries.map((tr) => {
      const held = new Set(Object.keys(tr.option.holds));
      const bl: HistBlock[] = acts.map((a) => ({ id: a.id, start: tr.starts[a.id], end: tr.starts[a.id] + a.duration, workers: a.workers ?? 1, y: 0, critical: times.float[a.id] === 0, moved: held.has(a.id) }));
      stepStack(bl, tr.finish, [], false);
      const pr = histProfile(bl, tr.finish);
      return { blocks: bl, T: tr.finish, peak: Math.max(...pr), profile: pr };
    }) } };
    if ((opts.levelRef ?? "cascade") === "cascade") data.extra.cascade = cascadeData(acts, times, "early", "rows", "blocks");
    const several = wk !== "one";
    const clash = m.firstClash!;
    const last = sinks[0];
    const u1 = unit.replace(/s$/, "");
    const ask = wording === "time" ? "Use resource levelling to find the minimum completion time."
      : wording === "extra" ? "Use resource levelling to find the minimum extra time the project needs."
      : wording === "startLast" ? `Use resource levelling to find the new earliest start time of activity ${last?.id}.`
      : `Explain the effect on the minimum completion time of there being only ${limit} workers.`;
    prompt = `The activity network represents ${subject}. The times are in ${unit}. ${several ? "The number of workers each activity needs is shown in the table." : "Each activity needs one worker."} The resource histogram for the project, with every activity as early as possible, is shown. Only ${limit} workers are available. ${ask}`;
    const clashLine = `${list(clash.ids)} cannot all run at the same time: that needs ${clash.need} workers and only ${limit} are available.`;
    const waysLine = `One valid way: ${Object.entries(m.tries[m.tries.length - 1].option.holds).map(([id, u]) => `hold back ${id} until time ${u}`).join(", ")}.`;
    const extra = T2 - T;
    answerText = wording === "startLast"
      ? `Activity ${last.id} starts at ${starts[last.id]}. The minimum completion time is ${T2} ${unit} (${extra} ${extra === 1 ? u1 : unit} more than the ${T} without a limit). ${waysLine}`
      : wording === "explain"
      ? `${clashLine} Some activity has to wait, so the project takes longer: the minimum completion time is ${T2} ${unit}, ${extra} ${extra === 1 ? u1 : unit} more than the ${T} without a limit. ${waysLine}`
      : wording === "extra"
      ? `Minimum extra time ${extra} ${extra === 1 ? u1 : unit} (minimum completion time ${T2} ${unit}). ${waysLine}`
      : `Minimum completion time ${T2} ${unit}, ${extra} ${extra === 1 ? u1 : unit} more than without the limit. ${waysLine}`;
  } else if (kind === "cpaLevel") {
    const several = opts.workers === "several";
    if (!opts.fixed) acts.forEach((a) => { a.workers = several ? randInt(1, 3) : 1; });
    const before = histogramData(acts, times, "early", opts.histShape ?? "step");
    if (!before || before.peak < 3 || before.peak > 10) throw new Error("histogram: no hole-free stack");
    const maxW = Math.max(...acts.map((a) => a.workers ?? 1));
    const lo = Math.max(2, maxW), hi = before.peak - 1;
    if (hi < lo) throw new Error("histogram: no hole-free stack");
    // try the limits in a random order (just under the peak first, more often) until one gives the kind of question asked for
    const limits = Array.from({ length: hi - lo + 1 }, (_, k) => hi - k);
    if (Math.random() < 0.4) limits.sort(() => Math.random() - 0.5);
    const type = opts.levelType ?? "extra";
    let found: { limit: number; sch: { starts: Record<string, number>; makespan: number }; delayed: { id: string; from: number; to: number }[]; after: HistogramData } | null = null;
    for (const limit of limits) {
      const sch = levelSchedule(acts, times, limit);
      if (!sch) continue;
      // an activity is DELAYED when it has to wait for workers: it starts later than the moment everything before it is finished. (Ones that merely follow a delayed activity start later too, but were not held up for workers.)
      const readyAt = (a: CpaActivity) => Math.max(0, ...a.preds.map((q) => sch.starts[q] + acts.find((x) => x.id === q)!.duration));
      const delayed = acts.filter((a) => sch.starts[a.id] > readyAt(a)).map((a) => ({ id: a.id, from: readyAt(a), to: sch.starts[a.id] }));
      const T2 = sch.makespan;
      if (type === "within" ? !(T2 === T && delayed.length >= 1) : !(T2 > T && delayed.length >= 1)) continue;
      const afterBlocks: HistBlock[] = acts.map((a) => ({ id: a.id, start: sch.starts[a.id], end: sch.starts[a.id] + a.duration, workers: a.workers ?? 1, y: 0, critical: times.float[a.id] === 0, moved: sch.starts[a.id] > readyAt(a) }));
      stepStack(afterBlocks, T2, [], true); // the levelled histogram may need a block to drop; "whole blocks" only constrains the histogram the question gives
      const afterProfile = histProfile(afterBlocks, T2);
      found = { limit, sch, delayed, after: { blocks: afterBlocks, T: T2, peak: Math.max(...afterProfile), profile: afterProfile } };
      break;
    }
    if (!found) throw new Error("histogram: no hole-free stack");
    const { limit, sch, delayed, after } = found;
    const T2 = sch.makespan;
    const over = overLimit(before.profile, limit);
    data.extra = { histogram: before, level: { limit, before, after, starts: sch.starts, delayed, over, newTime: T2, ref: opts.levelRef ?? "cascade" } };
    if ((opts.levelRef ?? "cascade") === "cascade") data.extra.cascade = cascadeData(acts, times, "early", "rows", "blocks");
    if (opts.levelAsk === "choose") {
      const opt = levelOptions(acts, limit, sch.starts);
      if (!opt) throw new Error("histogram: no hole-free stack");
      const choices: LevelChoice[] = opt.map((o) => {
        const blocks: HistBlock[] = acts.map((a) => ({ id: a.id, start: o.starts[a.id], end: o.starts[a.id] + a.duration, workers: a.workers ?? 1, y: 0, critical: times.float[a.id] === 0 }));
        const end = Math.max(...blocks.map((b) => b.end));
        stepStack(blocks, end, [], true);
        const profile = histProfile(blocks, end);
        return { label: o.label, data: { blocks, T: end, peak: Math.max(...profile), profile }, fault: o.fault, note: o.note };
      });
      data.extra.level!.choices = choices;
      const right = choices.find((c) => c.fault === "none")!;
      prompt = `The activity network represents ${subject}. The times are in ${unit}. ${several ? "The number of workers each activity needs is shown in the table." : "Each activity needs one worker."} Only ${limit} workers are available, and each activity begins as early as it can. Which of the three histograms A, B and C could be a correctly levelled histogram? Tick one box.`;
      answerText = `Option ${right.label}. ${choices.filter((c) => c.fault !== "none").map((c) => `${c.label} is wrong: ${c.note}.`).join(" ")}`;
    } else {
      prompt = `The activity network represents ${subject}. The times are in ${unit}. ${several ? "The number of workers each activity needs is shown in the table." : "Each activity needs one worker."} The resource histogram for the project, with every activity as early as possible, is shown. Only ${limit} workers are available. Use resource levelling to find the minimum completion time, and say which activities have to be delayed.`;
      answerText = T2 === T
      ? `Minimum completion time still ${T} ${unit}. Delay ${delayed.map((d) => `${d.id} to ${d.to}`).join(", ")} (within the float).`
      : `Minimum completion time ${T2} ${unit}, ${T2 - T} more than without the limit. Delay ${delayed.map((d) => `${d.id} to ${d.to}`).join(", ")}; the activities after them start later as a result.`;
    }
  } else if (kind === "cpaUnknown" && opts.unknownBox) {
    // one value in a box of the filled-in network is missing: a latest finish needs the SMALLEST of the later activities' latest starts, an earliest start the LARGEST of the earlier finishes
    const full = fullGraph(acts);
    const succs = successorsOf(full);
    const dur = (id: string) => (id === START || id === END ? 0 : acts.find((a) => a.id === id)!.duration);
    const useEs = Math.random() < 0.5;
    const pool = acts.filter((a) => (useEs ? a.preds.length >= 2 && times.es[a.id] > 0 : succs[a.id].filter((q) => q !== END).length >= 2 && times.lf[a.id] < T));
    if (!pool.length) throw new Error("histogram: no hole-free stack");
    const a = pool[randInt(0, pool.length - 1)];
    const preds = full.find((x) => x.id === a.id)!.preds;
    const succ = succs[a.id];
    const cands = useEs ? preds.map((q) => times.ef[q]) : succ.map((q) => times.ls[q]);
    const x = useEs ? times.es[a.id] : times.lf[a.id];
    // the usual wrong answers: the other end of the comparison, one of the values rather than the extreme, and adding the activity's own duration
    const wrongSet = [...new Set([useEs ? Math.min(...cands) : Math.max(...cands), useEs ? cands.reduce((p2, c2) => p2 + c2, 0) : cands.reduce((p2, c2) => p2 + c2, 0), x + dur(a.id), Math.max(0, x - dur(a.id)), x + 1, Math.max(0, x - 1)])].filter((v) => v !== x && v >= 0);
    if (wrongSet.length < 3) throw new Error("histogram: no hole-free stack");
    const wrong = wrongSet.slice(0, 3);
    const choices = opts.unknownChoice ? [...wrong, x].sort((p2, q2) => p2 - q2) : undefined;
    data.extra = { unknown: { id: a.id, x, path: criticalPaths[0], sumOthers: 0, where: "on", box: { id: a.id, cell: useEs ? "es" : "lf", wrong: wrong.map(String) }, choices } };
    prompt = `The activity network represents ${subject}. The times are in ${unit}. The earliest start time and latest finish time of every activity are shown, except one: the ${useEs ? "earliest start time" : "latest finish time"} of activity ${a.id} is x. Find the value of x.${choices ? ` Circle your answer: ${choices.join("   ")}` : ""}`;
    answerText = `x = ${x}`;
  } else if (kind === "cpaUnknown") {
    const path = criticalPaths[0];
    const off = opts.unknownWhere === "off" || (opts.unknownWhere === "either" && Math.random() < 0.5);
    if (off) {
      const floaty = acts.filter((a) => times.float[a.id] > 0);
      const k = floaty[randInt(0, floaty.length - 1)].id;
      const a = acts.find((x) => x.id === k)!;
      const bound = times.lf[k] - times.es[k];
      data.extra = { unknown: { id: k, x: a.duration, path, sumOthers: 0, where: "off", bound } };
      prompt = `The activity network represents ${subject}. The times are in ${unit}. Activity ${k} takes x ${unit}. The critical path is ${path.join(" – ")} and the minimum completion time is ${T} ${unit}. Activity ${k} is not on the critical path. Find the largest value of x for which the minimum completion time is still ${T} ${unit}.`;
      answerText = `x ≤ ${bound}`;
    } else {
      const onPath = path.slice(1, -1);
      const k = onPath[randInt(0, onPath.length - 1)];
      const x = acts.find((a) => a.id === k)!.duration;
      let choices: number[] | undefined;
      if (opts.unknownChoice) {
        const w = [...new Set([x + randInt(1, 3), Math.max(1, x - randInt(1, 3)), x + randInt(4, 7), T - x])].filter((v) => v !== x && v > 0);
        if (w.length < 3) throw new Error("histogram: no hole-free stack");
        choices = [...w.slice(0, 3), x].sort((p2, q2) => p2 - q2);
      }
      data.extra = { unknown: { id: k, x, path, sumOthers: T - x, where: "on", choices } };
      prompt = `The activity network represents ${subject}. The times are in ${unit}. Activity ${k} takes x ${unit}. The critical path is ${path.join(" – ")} and the minimum completion time is ${T} ${unit}. Find the value of x.${choices ? ` Circle your answer: ${choices.join("   ")}` : ""}`;
      answerText = `x = ${x}`;
    }
  } else if (kind === "cpaReason") {
    const rc = opts.reasonCase ?? "range";
    const who = pickOne(["Robert", "Priya", "Amara", "the site manager"]);
    if (rc === "range" || rc === "remove") {
      // the network and the change come from the delays-and-changes generator; here it is asked as an explanation and marked against mark points
      const g = generateCpaOnce(level, "cpaChange", { ...opts, changeCase: rc, changeAsk: "time" });
      g.data.kind = "cpaReason";
      const c = g.data.extra!.change!;
      const T0 = g.data.times.projectTime, nT = c.newTimes.projectTime;
      const u = g.data.unit;
      const baseCrit = new Set(criticalActivities(g.data.acts));
      const newly = criticalActivities(c.newActs).filter((id) => !baseCrit.has(id));
      const crit0 = c.id;
      let marks: ReasonMark[], model: string[], ask: string;
      if (rc === "range") {
        ask = `Explain whether the minimum completion time of the project increases${""}, and by how much at most.`;
        marks = [
          { code: "M1", text: `States the float of activity ${c.id} is ${c.float} (or refers to "${c.float + 1} or more", or to "${c.float} or fewer")` },
          { code: "R1", text: `Infers that if the increase is more than ${c.float} the minimum completion time increases (by the excess), and if it is ${c.float} or less it does not` },
        ];
        model = [`The float of ${c.id} is ${c.float} ${u}.`, `An increase of ${c.float} or less is absorbed by the float, so the minimum completion time stays ${T0} ${u}.`, c.amount <= c.float ? `Even the maximum increase of ${c.amount} is within the float, so the project is not delayed and still takes ${T0} ${u}.` : `An increase of more than ${c.float} delays the project by the excess: at worst ${c.amount} − ${c.float} = ${c.amount - c.float}, so up to ${nT} ${u}.`];
        const base = `The activity network shows the earliest start time, latest finish time and float of every activity of ${g.data.unit === "minutes" ? "a project" : "a project"}. The times are in ${u}.`;
        void base;
        g.prompt = `The activity network shows the earliest start time, latest finish time and float of every activity. The times are in ${u}. The duration of activity ${c.id} may increase by up to ${withUnit(c.amount, u)}. ${ask}`;
      } else {
        ask = "Explain the effect of removing it on the minimum completion time.";
        marks = [
          { code: "B1", text: newly.length ? `Explains that ${list(newly)} now ${newly.length > 1 ? "become" : "becomes"} critical (or that the earliest starts of the later activities decrease)` : `Explains that the earliest starts of the later activities decrease` },
          { code: "B1", text: `Deduces that the minimum completion time reduces by ${T0 - nT} ${u}, to ${nT} ${u}` },
        ];
        model = [
          `${crit0} is on the critical path, so removing it (the same as it taking 0 ${u}) shortens that path by ${c.amount}.`,
          T0 - nT === c.amount ? `No other path is as long, so the whole ${c.amount} is saved.` : `${newly.length ? `${cpaList2(newly)} ${newly.length > 1 ? "become" : "becomes"} critical` : "Another path becomes critical"}, so the time cannot fall by the full ${c.amount}.`,
          `The minimum completion time reduces by ${T0 - nT} ${u}, to ${nT} ${u}.`,
        ];
        g.prompt = `The activity network shows the earliest start time, latest finish time and float of every activity. The times are in ${u}. Activity ${c.id} is found to be unnecessary and is removed from the project. ${ask}`;
      }
      g.data.extra!.reason = { type: rc, marks, model };
      return { data: g.data, prompt: g.prompt, answerText: model.join(" ") };
    }
    if (rc === "claim") {
      const cl = Math.random() < 0.5 ? T : Math.max(1, T - randInt(1, Math.min(6, T - 1)));
      const u = unit;
      let marks: ReasonMark[], model: string[];
      if (cl === T) {
        marks = [
          { code: "E1", text: `Finds the minimum completion time (${T} ${u}) and compares it with the ${cl} ${u} claimed, to comment` },
          { code: "E1", text: "Gives a reason it might not be valid, or a condition that must hold: enough workers to do activities at the same time, or no delay to a critical activity" },
        ];
        model = [`The minimum completion time is ${T} ${u}, so ${who}'s claim of ${cl} ${u} appears to be valid.`, "However, it may take longer if there are not enough workers to carry out activities at the same time, or if any critical activity is delayed."];
      } else {
        marks = [
          { code: "E1", text: `Finds the minimum completion time (${T} ${u}) and compares it with the ${cl} ${u} claimed` },
          { code: "E1", text: `Concludes that the claim cannot be valid: even with every activity started as early as possible the project needs ${T} ${u}` },
        ];
        model = [`The minimum completion time is ${T} ${u}, which is more than the ${cl} ${u} ${who} claims.`, `So the claim is not valid: the critical path alone takes ${T} ${u}, and that cannot be shortened by starting earlier.`];
      }
      data.extra = { reason: { type: "claim", marks, model, claim: { who, time: cl } } };
      prompt = `The activity network represents ${subject}. The times are in ${unit}. ${who} claims that the project can be completed in ${cl} ${unit}. Comment on the validity of the claim.`;
      answerText = model.join(" ");
    } else if (rc === "glyn") {
      const critIds = criticalActivities(acts);
      const sum = critIds.reduce((x, id) => x + acts.find((a) => a.id === id)!.duration, 0);

      const marks: ReasonMark[] = [
        { code: "E1", text: `(i) Compares the sum of the critical durations (${sum}) with the minimum completion time ${T}, and concludes the claim is ${sum === T ? "true" : "false"} for this network` },
        { code: "E1", text: "(ii) Explains that the claim is true for a network with all the critical activities on a single critical path" },
      ];
      const model = [`(i) The critical activities are ${list(critIds)}. Their durations add up to ${sum}, ${sum === T ? "and" : "but"} the minimum completion time is ${T}. ${sum === T ? `${sum} = ${T}, so the claim is true for this network` : `${sum} ≠ ${T}, so the claim is false`}.`, "(ii) It is true when all the critical activities are on a single critical path (there is only one critical path), because then the activities on it follow one another end to end."];
      data.extra = { reason: { type: "glyn", marks, model, sumCritical: sum } };
      prompt = `The activity network represents ${subject}. The times are in ${unit}. Glyn claims that the minimum completion time of a project can be found by adding together the durations of all the critical activities. (i) Decide whether Glyn's claim is correct for this network, giving a reason. (ii) Describe a situation in which Glyn's claim would be true.`;
      answerText = model.join(" ");
    } else {
      const limits = [
        { name: "travel time", limitation: "The model does not allow for the time workers need to move from one activity to the next (for example to a different site).", effect: "That travelling time delays the later activities, so the project takes longer than the minimum completion time, and may cost more." },
        { name: "fixed durations", limitation: "Every duration is taken as exact, but in practice an activity can take longer (bad weather, illness, late materials).", effect: "A delay to a critical activity delays the whole project, and a delay to an activity with float may use it up, so the real completion time can be longer." },
        { name: "unlimited workers", limitation: "The model assumes there are enough workers to carry out every activity that can run at the same time.", effect: "With fewer workers some activities must wait, so the project takes longer than the minimum completion time." },
        { name: "cost ignored", limitation: "The model only looks at time and ignores cost (more workers, faster methods and overtime all cost money).", effect: "A plan that gives the shortest time may cost far more than a slightly longer one." },
      ];
      const pickL = pickOne(limits);
      const marks: ReasonMark[] = [
        { code: "B1", text: "Correctly identifies a limitation of the model in the context of the project" },
        { code: "E1", text: "Explains how that limitation affects the project, in time or money terms" },
      ];
      const model = [`${pickL.limitation}`, `${pickL.effect}`];
      data.extra = { reason: { type: "limit", marks, model, limits } };
      prompt = `The activity network represents ${subject}. The times are in ${unit}. State one limitation of using this activity network to plan the project. Explain how this limitation affects the project.`;
      answerText = model.join(" ");
    }
  } else if (kind === "cpaChange") {
    const floaty = acts.filter((a) => times.float[a.id] > 0);
    const critAll = acts.filter((a) => times.float[a.id] === 0);
    const shortenable = critAll.filter((a) => a.duration >= 2);
    const want = opts.changeCase ?? (level >= 2 && shortenable.length > 0 ? "shorten" : "delay");
    let id: string, mode: "less" | "equal" | "more" | "shorten" | "range" | "remove", amount: number, fl: number;
    if (want === "remove") {
      const a = critAll[randInt(0, critAll.length - 1)];
      id = a.id; mode = "remove"; fl = 0; amount = a.duration;
    } else if (want === "shorten" && shortenable.length > 0) {
      const a = shortenable[randInt(0, shortenable.length - 1)];
      id = a.id; mode = "shorten"; fl = 0; amount = randInt(1, Math.min(a.duration - 1, Math.max(1, Math.round(a.duration * 0.6))));
    } else if (want === "range") {
      const a = floaty[randInt(0, floaty.length - 1)];
      id = a.id; mode = "range"; fl = times.float[a.id]; amount = Math.random() < 0.5 ? randInt(1, fl) : fl + randInt(1, Math.max(1, Math.min(4, range[1])));
    } else {
      const a = floaty[randInt(0, floaty.length - 1)];
      fl = times.float[a.id]; id = a.id;
      const modes: ("less" | "equal" | "more")[] = fl >= 2 ? ["less", "equal", "more"] : ["equal", "more"];
      mode = modes[randInt(0, modes.length - 1)];
      amount = mode === "less" ? randInt(1, fl - 1) : mode === "equal" ? fl : fl + randInt(1, Math.max(1, Math.min(4, range[1])));
    }
    const newActs = acts.map((a) => (a.id === id ? { ...a, duration: a.duration + (mode === "shorten" || mode === "remove" ? -amount : amount) } : a));
    const newTimes = cpaTimes(newActs);
    // the activities after the changed one, for a question about their times (some move, one at most stays put, as in the exam)
    let named: string[] | undefined;
    if (opts.changeAsk === "boxes" && mode !== "range") {
      const succs = successorsOf(fullGraph(acts));
      const after: string[] = [];
      const walk = (x: string) => succs[x].forEach((q) => { if (q !== END && !after.includes(q)) { after.push(q); walk(q); } });
      walk(id);
      const moved = after.filter((q) => newTimes.es[q] !== times.es[q] || newTimes.lf[q] !== times.lf[q]);
      const still = after.filter((q) => !moved.includes(q));
      const pickN = moved.length ? [...moved.slice(0, still.length ? 2 : 3), ...still.slice(0, 1)] : still.slice(0, 3);
      if (pickN.length >= 2) named = pickN.sort();
      else throw new Error("histogram: no hole-free stack");
    }
    data.extra = { change: { id, mode, amount, float: fl, newActs, newTimes, newCriticalPaths: referenceCpa(newActs).criticalPaths, named } };
    const nT = newTimes.projectTime;
    const base = `The activity network shows the earliest start time, latest finish time and float of every activity of ${subject}. The times are in ${unit}.`;
    const namedAsk = named ? ` Deduce the effect, if any, on the earliest start time and latest finish time of activities ${list(named)}.` : "";
    const namedAns = named ? ` ${named.map((q) => `${q}: earliest start ${newTimes.es[q] === times.es[q] ? `unchanged (${times.es[q]})` : `${times.es[q]} → ${newTimes.es[q]}`}, latest finish ${newTimes.lf[q] === times.lf[q] ? `unchanged (${times.lf[q]})` : `${times.lf[q]} → ${newTimes.lf[q]}`}`).join("; ")}.` : "";
    if (mode === "remove") {
      prompt = `${base} Activity ${id} is not needed, so it is removed from the project.${named ? namedAsk : " Explain the effect of removing it on the minimum completion time."}`;
      answerText = `${id} is critical, so removing it (the same as taking 0 ${unit}) ${T - nT === amount ? `saves all ${amount}` : `saves ${T - nT}, not ${amount}, because another path becomes critical`}: the minimum completion time becomes ${nT} ${unit}.${namedAns}`;
    } else if (mode === "shorten") {
      prompt = `${base} Activity ${id} is made quicker and takes ${withUnit(amount, unit)} less.${named ? namedAsk : " Find the new minimum completion time and say how much time is saved."}`;
      answerText = `New minimum completion time ${nT} ${unit}; ${withUnit(T - nT, unit)} saved${T - nT < amount ? ` (not all ${amount}, because another path becomes critical)` : ""}.${namedAns}`;
    } else if (mode === "range") {
      prompt = `${base} Activity ${id} may take longer than planned: its duration could increase by up to ${withUnit(amount, unit)}. Explain whether the minimum completion time of the project increases, and by how much at most.`;
      answerText = `The float of ${id} is ${fl}. An increase of ${fl} or less does not change the minimum time (${T} ${unit}); an increase of more than ${fl} does, by the excess over ${fl}. For the stated increase the maximum delay is ${Math.max(0, amount - fl)}, so the time becomes ${nT} ${unit} at worst.`;
    } else {
      prompt = `${base} Activity ${id} is delayed and takes ${withUnit(amount, unit)} longer than planned.${named ? namedAsk : " State the effect on the minimum completion time."}`;
      answerText = (mode === "more" ? `It increases by ${withUnit(amount - fl, unit)}, to ${nT} ${unit}.` : mode === "equal" ? `No effect: the delay equals the float, so the time stays ${T} ${unit}, but ${id} is now critical.` : `No effect: the delay is less than the float, so the time stays ${T} ${unit}.`) + namedAns;
    }
  } else if (kind === "cpaContext") {
    const what = pickOne(CLOCK_CONTEXTS);
    const startMins = 7 * 60 + 15 * randInt(0, 12);
    const floaty = acts.filter((a) => times.float[a.id] > 0);
    const target = floaty[randInt(0, floaty.length - 1)];
    data.unit = "minutes";
    if (opts.clockSecond) {
      // a second project: three jobs one after another, each partly in seconds, that must finish at the same moment as the main project
      const trio = pickOne([[15, 15, 30], [15, 30, 15], [30, 15, 15], [45, 45, 30], [45, 30, 45], [30, 45, 45]]);
      const m1 = randInt(3, 12), m2 = randInt(3, 12);
      const parts = [
        { label: "Switch on and heat the oven", text: `${trio[0]} seconds to switch on, then ${m1} minutes to heat up`, secs: trio[0], mins: m1 + trio[0] / 60 },
        { label: "Put the pies in and cook them", text: `${trio[1]} seconds to put them in, then ${m2} minutes to cook`, secs: trio[1], mins: m2 + trio[1] / 60 },
        { label: "Transfer to a serving dish", text: `${trio[2]} seconds`, secs: trio[2], mins: trio[2] / 60 },
      ];
      const total = parts.reduce((sum, x) => sum + x.mins, 0);
      if (total >= T - 1) throw new Error("histogram: no hole-free stack");
      data.extra = { clock: { startMins, latestId: target.id, second: { parts, total } } };
      const lateStart = startMins + T - total;
      prompt = `The activity network represents the project of ${what}. The times are in minutes and work starts at ${clockTime(startMins)}. Work out the earliest time the project can be finished. A second small project of three jobs, one after another, must finish at that same time: (1) ${parts[0].label.toLowerCase()}: ${parts[0].text}; (2) ${parts[1].label.toLowerCase()}: ${parts[1].text}; (3) ${parts[2].label.toLowerCase()}: ${parts[2].text}. Give each job's duration in minutes, and find the latest time the first job can be started.`;
      answerText = `Finish at ${clockTime(startMins + T)}. Durations ${parts.map((x) => x.mins).join(", ")} minutes (${total} in all). Latest start ${clockTime(lateStart)}.`;
    } else {
      data.extra = { clock: { startMins, latestId: target.id } };
      prompt = `The activity network represents the project of ${what}. The times are in minutes and work starts at ${clockTime(startMins)}. Work out the earliest time the project can be finished. Find the latest time activity ${target.id} can start without delaying that finish.`;
      answerText = `Finish at ${clockTime(startMins + T)}. Activity ${target.id} can start as late as ${clockTime(startMins + times.lf[target.id] - target.duration)}.`;
    }
  } else {
    prompt = `The activity network shows the earliest start time and latest finish time of every activity of ${subject}. The times are in ${unit}. Find the float of every activity and state the critical activities.`;
    answerText = `Floats: ${acts.map((a) => `${a.id} ${times.float[a.id]}`).join(", ")}. Critical activities ${list(critical)}.`;
  }
  return { data, prompt, answerText };
}

const cpaList2 = list;
export { list as cpaList };

// ═══════════════════════════════════════════════════════════════════════════
// The graph bank — hand-authored, display-optimised UNDIRECTED graphs for every Decision tool that draws a network
// (Minimum Spanning Tree, Travelling Salesperson, the sandbox, and whatever comes next: Dijkstra, route inspection…).
//
//   • Vertex positions are authored (clean, no crossings except where declared); weight-label positions are OPTIMISED once and
//     baked (graphBankLabels.generated.ts — run `npx vitest run src/tests/graphBank.test.ts -t bake` after editing a graph),
//     giving each question a safe fallback if varying the positions would obscure a label.
//   • `?` marks an OPTIONAL edge: each question includes it by a coin flip, so one layout gives many networks. The mandatory
//     edges alone always connect every vertex.
//   • The nine Network Flows shapes are in the bank too (diamond, fan, ladder, hexagon, tower, big network…), read as
//     undirected graphs — the same pictures students already know. New shapes below are chosen for what the tools need:
//     wheels and fans (a hub with real Prim / Kruskal choices), prisms and cubes (cycles to reject), grids, strips, and the
//     complete graphs K4–K6 for the travelling salesperson problem.
//   • A sampled graph is also mirrored left↔right and / or top↔bottom at random and its vertices re-lettered in reading order
//     (A, B, C… left to right), which multiplies the variety without touching the layout quality.
//   • WHICH GRAPH FOR WHICH TOOL is explicit (GRAPH_POLICY below): every graph carries the tools it suits. A very large network (10–12
//     vertices) suits a spanning-tree working, which is a list of edges, but not a table of least distances or nearest neighbour; the
//     complete graphs K4–K6 suit the travelling salesperson problem only; Network Flows keeps its own acyclic source→sink templates.
// Tests: graphBank.test.ts measures every drawing independently (clearances, crossings, connectivity, spacing).
// ═══════════════════════════════════════════════════════════════════════════

import { FLOW_TEMPLATES } from "./flowTemplates";
import { BANK_LABELS } from "./graphBankLabels.generated";
import { crossingPairs, measureLabels } from "./graphBankLayout";
import type { GEdge, GNode, Network } from "./types";

interface BankEdge {
  id: string; // the two vertex letters, alphabetical ("AB")
  a: string;
  b: string;
  /** where the weight label sits, as a fraction along the edge from a to b — baked by optimiseLabels */
  at: number;
  optional: boolean;
}

type BankKind = "planar" | "crossing" | "complete";

/** The tools that draw from the bank. (Network Flows does not: its networks are directed, acyclic, source → sink, ≤ 8 vertices — flowTemplates.ts.) */
export type BankUse = "mst" | "tspComplete" | "tspPractical" | "routeInspection" | "sandbox";

interface BankGraph {
  /** the tools this drawing suits (see GRAPH_POLICY) */
  uses: BankUse[];
  id: string;
  name: string;
  kind: BankKind;
  size: number;
  nodes: GNode[]; // lettered A, B, … in reading order (left to right)
  edges: BankEdge[];
  /** edges that deliberately cross (everything else must not) */
  crossings: Array<[string, string]>;
}

const LETTERS = "ABCDEFGHIJKL";

// ── authoring helpers ─────────────────────────────────────────────────────────
type Raw = { nodes: Record<string, [number, number]>; edges: string };

const ring = (cx: number, cy: number, r: number, n: number, startDeg = -90): Array<[number, number]> =>
  Array.from({ length: n }, (_, i) => {
    const a = ((startDeg + (360 * i) / n) * Math.PI) / 180;
    return [Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))];
  });

const rimNodes = (cx: number, cy: number, r: number, n: number, withHub: boolean, startDeg = -90): Raw["nodes"] => {
  const pts = ring(cx, cy, r, n, startDeg);
  const out: Raw["nodes"] = {};
  pts.forEach((p, i) => (out[`r${i + 1}`] = p));
  if (withHub) out.h = [cx, cy];
  return out;
};
/** "r1-r2 r2-r3 …" closing the rim */
const rimEdges = (n: number, optional = false) => Array.from({ length: n }, (_, i) => `r${i + 1}-r${((i + 1) % n) + 1}${optional ? "?" : ""}`).join(" ");
/** spokes from the hub: r1 and r3 are always drawn (the hub is never isolated), the rest are optional */
const spokes = (n: number) => Array.from({ length: n }, (_, i) => `h-r${i + 1}${i === 0 || i === 2 ? "" : "?"}`).join(" ");

/** Rename vertices to A, B, C… in reading order (x, then y) and return the lettered graph. */
function lettered(id: string, name: string, kind: BankKind, raw: Raw, crossingRaw: Array<[string, string]> = []): Omit<BankGraph, "uses"> {
  const ids = Object.keys(raw.nodes).sort((p, q) => raw.nodes[p][0] - raw.nodes[q][0] || raw.nodes[p][1] - raw.nodes[q][1]);
  const letter = Object.fromEntries(ids.map((v, i) => [v, LETTERS[i]]));
  const nodes: GNode[] = ids.map((v) => ({ id: letter[v], x: raw.nodes[v][0], y: raw.nodes[v][1] }));
  const edges: BankEdge[] = raw.edges.trim().split(/\s+/).map((tok) => {
    const optional = tok.endsWith("?");
    const [p, q] = tok.replace("?", "").split("-");
    const [a, b] = [letter[p], letter[q]];
    const flip = a > b; // ids are alphabetical; a flipped edge runs the other way along the same line
    const ea = flip ? b : a, eb = flip ? a : b;
    return { id: ea + eb, a: ea, b: eb, at: 0.5, optional };
  });
  const crossings = crossingRaw.map(([p, q]) => {
    const name2 = (e: string) => { const [x, y] = e.split("-"); const l = [letter[x], letter[y]].sort(); return l.join(""); };
    return [name2(p), name2(q)] as [string, string];
  });
  const baked = BANK_LABELS[id]?.["00"] ?? {};
  for (const e of edges) if (baked[e.id] !== undefined) e.at = baked[e.id];
  return { id, name, kind, size: nodes.length, nodes, edges, crossings };
}

/** Network Flows shapes, read as undirected graphs (S and T become ordinary letters). */
function fromFlow(t: (typeof FLOW_TEMPLATES)[number]): Omit<BankGraph, "uses"> {
  const raw: Raw = { nodes: Object.fromEntries(t.nodes.map((n) => [n.id, [n.x, n.y] as [number, number]])), edges: t.arcs.map((a) => `${a.from}-${a.to}${a.optional ? "?" : ""}`).join(" ") };
  return lettered(`flow-${t.id}`, t.name, t.crossings?.length ? "crossing" : "planar", raw, (t.crossings ?? []).map(([p, q]) => [`${p[0]}-${p[1]}`, `${q[0]}-${q[1]}`] as [string, string]));
}

// ── the new graphs ────────────────────────────────────────────────────────────
// Every coordinate pair is in the same board units as the flow shapes (a vertex is 22 across; edges are at least ~130 long).
// Road networks have uneven blocks, outlying stops and several local junctions.
// Each mandatory backbone stays connected even when every shortcut is omitted.
function road(id: string, points: [number, number][], links: string) {
  const nodes = Object.fromEntries(points.map((pt, i) => [LETTERS[i], pt]));
  const edges = links.split(" ").map(link => link[0] + "-" + link.slice(1)).join(" ");
  return lettered("road-" + id, id, "planar", { nodes, edges });
}

const NEW: Array<Omit<BankGraph, "uses">> = [
  // Original exam families. Junctions have 5–6 approaches, enclosures put
  // islands inside the perimeter and bypasses span several local streets.
  road("Causeway", [[30,193],[167,42],[218,310],[363,144],[497,397],[687,120]], "AB AC BC BD CD DE EF DF BF?"),
  road("Interchange", [[40,190],[188,30],[219,414],[331,209],[471,63],[599,348]], "AD BD CD DE DF AB AC BE EF? CF?"),
  road("Terminus", [[20,315],[163,208],[248,34],[318,391],[455,186],[620,30],[769,215]], "AB BC BD CD CE DE EF EG FG DG?"),
  road("Sixways", [[25,194],[167,28],[184,387],[334,223],[452,46],[479,430],[666,173]], "AD BD CD DE DF DG AB AC BE EG? GF? CF?"),
  road("Island", [[20,38],[72,496],[208,181],[292,336],[495,201],[689,500],[742,38]], "AB BF FG AG AC CD DE CE BD? DF? EG?"),
  road("Arcade", [[20,69],[58,453],[199,237],[279,116],[409,340],[503,188],[640,472],[749,32]], "AB BG GH AH AC BC CD CE DF EF FH EG? FG?"),
  road("Twin bridges", [[26,166],[122,379],[186,25],[298,253],[474,173],[599,428],[665,49],[787,268]], "AB AC BD CD AD DE EF EG FH GH EH BF? CG?"),
  road("Courtyard", [[25,40],[82,525],[198,182],[256,369],[394,260],[557,149],[591,396],[777,539],[830,38]], "AB BH HI AI AC BD CD CF DG FG CE DE EF EG GH? FI?"),
  road("Outer ring", [[22,140],[121,420],[206,32],[291,241],[407,419],[491,75],[604,291],[743,483],[813,158]], "AB AC BD CD DE DF EG FG GH HI FI AD? EH? GI? BE? CF?"),
  road("Quay", [[30,230],[202,42],[340,310],[606,160]], "AB AC CD BC? BD?"),
  road("Hill", [[40,75],[153,356],[283,142],[521,278]], "AB BC CD AC? BD?"),
  road("Fork", [[35,205],[197,43],[249,319],[421,138],[670,227]], "AB AC BC BD CD DE CE?"),
  road("Marsh", [[30,340],[124,104],[318,218],[477,32],[590,375]], "AB BC AC CD DE CE BD?"),
  road("Spur", [[30,64],[163,226],[232,425],[414,80],[603,300]], "AB BC BD CE DE BE?"),
  road("Ridge", [[30,320],[190,65],[244,260],[377,428],[455,131],[685,292]], "AB AC BC CD CE EF DF BE? DE?"),
  road("Port", [[29,203],[169,391],[245,48],[389,237],[531,372],[680,104]], "AB AC BD CD CF DF DE BE? EF?"),
  road("Bridge", [[30,96],[97,353],[255,195],[421,225],[597,48],[658,358]], "AB AC BC CD DE DF EF BD? CE?"),
  road("Heath", [[30,264],[138,45],[220,410],[311,189],[480,305],[547,60],[710,232]], "AB AC BD CD DE DF EF EG FG AD? CE? BF?"),
  road("Delta", [[30,147],[155,350],[250,48],[330,279],[418,460],[535,120],[685,316]], "AB AC BD CD BE DE DF FG EG AD? CF? DG?"),
  road("Bay", [[20,315],[154,98],[232,287],[368,455],[426,39],[530,244],[721,130]], "AB BC AC CD DF EF FG EG BE? CF? CE?"),
  road("Vale", [[20,248],[140,61],[195,408],[295,198],[442,329],[495,38],[654,439],[730,161]], "AB AC BD CD DE DF EF EG FH GH AD? CE? BF? EH?"),
  road("Crossroads", [[25,100],[91,391],[200,228],[362,35],[398,430],[490,200],[664,62],[740,344]], "AC BC CD CE DF EF FG FH GH AB? BE? CF? EH?"),
  road("Orchard", [[25,306],[100,62],[214,206],[298,435],[411,75],[486,268],[664,405],[738,150]], "AB AC BC CD CE DF EF FG GH FH AD? CF? EH?"),
  road("Docks", [[25,250],[140,49],[195,412],[298,194],[420,345],[480,38],[600,215],[720,420],[823,99]], "AB AC BD CD DE DF EG FG GH GI HI AD? CE? EH? FI? DG?"),
  road("Estuary", [[30,112],[78,372],[214,235],[340,37],[360,433],[482,205],[590,383],[689,45],[769,254],[913,130]], "AB AC BC CD CE DF EF EG FH GI HI IJ HJ AD? CF? FG? FI?"),
  road("Valley", [[30,224],[151,40],[183,386],[309,163],[396,346],[505,45],[590,220],[643,462],[787,85],[848,320],[1002,175]], "AB AC BD CD DE DF EG FG EH GI HJ IJ IK JK AD? BF? CE? DG? GH? GJ?"),
  road("District", [[30,190],[145,380],[197,49],[291,231],[413,411],[457,96],[588,278],[655,487],[747,53],[821,260],[970,420],[1040,147]], "AB AC BD CD BE DF EG FG GH FI GJ IJ JK JL KL AD? DE? CF? EH? DG? HJ? IL?"),

  // 5 vertices
  lettered("pentagon-chords", "Pentagon with chords", "planar", { nodes: rimNodes(350, 250, 210, 5, false), edges: `${rimEdges(5)} r1-r3? r1-r4?` }),
  lettered("wheel4", "Wheel (4 rim)", "planar", { nodes: rimNodes(350, 250, 200, 4, true), edges: `${rimEdges(4)} ${spokes(4)}` }),
  lettered("house", "House", "planar", {
    nodes: { apex: [350, 30], tl: [150, 230], tr: [550, 230], bl: [150, 430], br: [550, 430] },
    edges: "apex-tl apex-tr tl-bl tr-br bl-br tl-tr? tl-br?",
  }),
  // 6 vertices
  lettered("wheel5", "Wheel (5 rim)", "planar", { nodes: rimNodes(350, 250, 205, 5, true), edges: `${rimEdges(5)} ${spokes(5)}` }),
  lettered("prism", "Prism", "planar", {
    nodes: { o1: [350, 40], o2: [60, 430], o3: [640, 430], i1: [350, 190], i2: [210, 360], i3: [490, 360] },
    edges: "o1-o2 o2-o3 o3-o1 o1-i1 o2-i2 o3-i3 i1-i2? i2-i3? i3-i1?",
  }),
  lettered("hexagon-fan", "Hexagon with chords", "planar", { nodes: rimNodes(350, 250, 200, 6, false, -120), edges: `${rimEdges(6)} r1-r3? r1-r4? r1-r5?` }),
  lettered("grid-2x3", "Grid (2 × 3)", "planar", {
    nodes: { a: [70, 110], b: [350, 110], c: [630, 110], d: [70, 350], e: [350, 350], f: [630, 350] },
    edges: "a-b b-c c-f f-e e-d d-a b-e? a-e? b-f?",
  }),
  // 7 vertices
  lettered("wheel6", "Wheel (6 rim)", "planar", { nodes: rimNodes(350, 250, 210, 6, true, -120), edges: `${rimEdges(6)} ${spokes(6)}` }),
  lettered("heptagon-fan", "Heptagon with chords", "planar", { nodes: rimNodes(350, 250, 215, 7, false), edges: `${rimEdges(7)} r1-r3? r1-r4? r1-r5? r1-r6?` }),
  lettered("strip7", "Triangle strip", "planar", {
    nodes: { s1: [40, 380], s2: [190, 100], s3: [340, 380], s4: [490, 100], s5: [640, 380], s6: [790, 100], s7: [940, 380] },
    edges: "s1-s2 s2-s3 s3-s4 s4-s5 s5-s6 s6-s7 s1-s3? s2-s4? s3-s5? s4-s6? s5-s7?",
  }),
  // 8 vertices
  lettered("cube", "Cube", "planar", {
    nodes: { o1: [60, 40], o2: [640, 40], o3: [640, 440], o4: [60, 440], i1: [230, 170], i2: [470, 170], i3: [470, 310], i4: [230, 310] },
    edges: "o1-o2 o2-o3 o3-o4 o4-o1 i1-i2? i2-i3? i3-i4? i4-i1? o1-i1 o2-i2 o3-i3 o4-i4",
  }),
  lettered("wheel7", "Wheel (7 rim)", "planar", { nodes: rimNodes(350, 250, 215, 7, true), edges: `${rimEdges(7)} ${spokes(7)}` }),
  lettered("grid-2x4", "Grid (2 × 4)", "planar", {
    nodes: { a: [60, 110], b: [270, 110], c: [480, 110], d: [690, 110], e: [60, 350], f: [270, 350], g: [480, 350], h: [690, 350] },
    edges: "a-b b-c c-d d-h h-g g-f f-e e-a b-f? c-g? a-f? c-h?",
  }),
  // 9–12 vertices: large networks for a spanning-tree working (a list of edges, however big the picture). Not for tables or tours.
  lettered("wheel8", "Wheel (8 rim)", "planar", { nodes: rimNodes(350, 270, 225, 8, true), edges: `${rimEdges(8)} ${spokes(8)}` }),
  lettered("grid-3x3", "Grid (3 × 3)", "planar", {
    nodes: { a: [60, 60], b: [300, 60], c: [540, 60], d: [60, 270], e: [300, 270], f: [540, 270], g: [60, 480], h: [300, 480], i: [540, 480] },
    edges: "a-b b-c c-f f-i i-h h-g g-d d-a b-e? d-e e-f? e-h? a-e? e-i? c-e?",
  }),
  lettered("ladder5", "Ladder (5 rungs)", "planar", {
    nodes: { t1: [40, 100], t2: [210, 100], t3: [380, 100], t4: [550, 100], t5: [720, 100], b1: [40, 380], b2: [210, 380], b3: [380, 380], b4: [550, 380], b5: [720, 380] },
    edges: "t1-t2 t2-t3 t3-t4 t4-t5 b1-b2 b2-b3 b3-b4 b4-b5 t1-b1 t5-b5 t2-b2? t3-b3? t4-b4? t1-b2? t3-b4? t5-b4?",
  }),
  lettered("wheel9", "Wheel (9 rim)", "planar", { nodes: rimNodes(350, 270, 245, 9, true), edges: `${rimEdges(9)} ${spokes(9)}` }),
  lettered("decagon-fan", "Decagon with chords", "planar", { nodes: rimNodes(350, 270, 245, 10, false), edges: `${rimEdges(10)} r1-r3? r1-r4? r1-r5? r1-r6? r1-r7? r1-r8? r1-r9?` }),
  lettered("wheel10", "Wheel (10 rim)", "planar", { nodes: rimNodes(350, 280, 262, 10, true), edges: `${rimEdges(10)} ${spokes(10)}` }),
  lettered("grid-3x4", "Grid (3 × 4)", "planar", {
    nodes: {
      a: [40, 50], b: [250, 50], c: [460, 50], d: [670, 50], e: [40, 250], f: [250, 250], g: [460, 250], h: [670, 250], i: [40, 450], j: [250, 450], k: [460, 450], l: [670, 450],
    },
    edges: "a-b b-c c-d e-f f-g g-h i-j j-k k-l a-e e-i d-h h-l b-f? c-g? f-j? g-k? a-f? c-h? j-g? e-j?",
  }),
  lettered("hex-prism", "Hexagonal prism", "planar", {
    nodes: { ...Object.fromEntries(ring(350, 280, 280, 6, -120).map((p, i) => [`o${i + 1}`, p])), ...Object.fromEntries(ring(350, 280, 140, 6, -120).map((p, i) => [`i${i + 1}`, p])) },
    edges: `${rimEdges(6).replace(/r/g, "o")} o1-i1 o2-i2 o3-i3 o4-i4 o5-i5 o6-i6 i1-i2? i2-i3? i3-i4? i4-i5? i5-i6? i6-i1?`,
  }),
  // the complete graphs (the travelling salesperson problem): all edges are mandatory, so the drawing is fixed
  lettered("k4", "K4", "complete", {
    nodes: { t: [350, 30], l: [90, 430], r: [610, 430], c: [350, 290] },
    edges: "t-l t-r l-r t-c l-c r-c",
  }),
  lettered("k5", "K5", "crossing", { nodes: rimNodes(350, 250, 215, 5, false), edges: "r1-r2 r2-r3 r3-r4 r4-r5 r5-r1 r1-r3 r1-r4 r2-r4 r2-r5 r3-r5" }),
  lettered("k6", "K6", "crossing", {
    nodes: rimNodes(350, 250, 225, 6, false, -120),
    edges: "r1-r2 r2-r3 r3-r4 r4-r5 r5-r6 r6-r1 r1-r3 r1-r4 r1-r5 r2-r4 r2-r5 r2-r6 r3-r5 r3-r6 r4-r6",
  }),
];

/**
 * Which graph suits which tool — one rule per tool, enforced by graphBank.test.ts.
 *   mst           spanning trees: planar (no crossing edges in the working), 5–12 vertices — a large network is fine because the working is a list
 *                 of edges and, for Prim on a table, a table of at most 9 (the tool caps the table at that);
 *   tspComplete   the complete graphs K4–K6 only (the triangle inequality is built in; K7 would be a 21-entry table);
 *   tspPractical  sparse planar graphs of 4–6 vertices (the table of least distances must be completable by hand: at most 6 missing entries);
 *   routeInspection  planar graphs of 5–8 vertices (every edge must be drawn and traced, so no crossings; optional edges give 0, 2 or 4 odd vertices);
 *   sandbox       everything.
 */
export const GRAPH_POLICY: Record<BankUse, { size: [number, number]; why: string; allows: (g: Omit<BankGraph, "uses">) => boolean }> = {
  mst: { size: [5, 12], why: "planar, 5–12 vertices", allows: (g) => g.kind === "planar" && g.size >= 5 && g.size <= 12 },
  tspComplete: { size: [4, 6], why: "K4–K6 only", allows: (g) => /^k\d$/.test(g.id) },
  tspPractical: { size: [4, 6], why: "planar, 4–6 vertices", allows: (g) => g.kind === "planar" && g.size >= 4 && g.size <= 6 },
  routeInspection: { size: [5, 8], why: "planar, 5–8 vertices", allows: (g) => g.kind === "planar" && g.size >= 5 && g.size <= 8 },
  sandbox: { size: [1, 12], why: "everything", allows: () => true },
};

export const GRAPH_BANK: BankGraph[] = [...FLOW_TEMPLATES.map(fromFlow), ...NEW].map((g) => {
  // declare the crossings that really exist (read off the geometry), so a flow shape's declared crossings and the K5 / K6 star are exact
  const real = crossingPairs(g.nodes, g.edges);
  const base = { ...g, crossings: g.kind === "planar" ? [] : real };
  return { ...base, uses: (Object.keys(GRAPH_POLICY) as BankUse[]).filter((u) => GRAPH_POLICY[u].allows(base)) };
});


// ── sampling ──────────────────────────────────────────────────────────────────
interface SampleOptions {
  /** vertex count, or an inclusive range */
  size?: number | [number, number];
  /** only graphs that suit this tool (GRAPH_POLICY) — the normal way to ask */
  use?: BankUse;
  /** only these graphs (default: the whole bank) */
  ids?: string[];
  exclude?: string[];
  kinds?: BankKind[];
  /** keep the sampled network's edge count within this range (default: no limit) */
  edges?: [number, number];
  /** chance each optional edge is drawn (default 0.5) */
  optionalChance?: number;
}

const rnd = (n: number) => Math.floor(Math.random() * n);
const pickOne = <T,>(a: T[]): T => a[rnd(a.length)];

export function bankCandidates(o: SampleOptions): BankGraph[] {
  const [lo, hi] = o.size === undefined ? [0, 99] : typeof o.size === "number" ? [o.size, o.size] : o.size;
  return GRAPH_BANK.filter(
    (g) => g.size >= lo && g.size <= hi && (!o.use || g.uses.includes(o.use)) && (!o.ids || o.ids.includes(g.id)) && !o.exclude?.includes(g.id) && (!o.kinds || o.kinds.includes(g.kind)),
  );
}

/**
 * Mirror a bank graph (and re-letter it in reading order). The weight-label positions are NOT flipped: the badges NetworkView pins to a
 * vertex or an edge label always sit top-right, so a mirrored drawing is a different layout problem — each of the four variants has its own
 * baked, measured label positions (`bakeVariant`).
 */
export function mirrored(g: BankGraph, flipX: boolean, flipY: boolean, useBaked = true): BankGraph {
  if (!flipX && !flipY) return g;
  const xs = g.nodes.map((n) => n.x), ys = g.nodes.map((n) => n.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const moved = g.nodes.map((n) => ({ id: n.id, x: flipX ? x0 + x1 - n.x : n.x, y: flipY ? y0 + y1 - n.y : n.y }));
  const order = [...moved].sort((p, q) => p.x - q.x || p.y - q.y);
  const letter = Object.fromEntries(order.map((n, i) => [n.id, LETTERS[i]]));
  const nodes: GNode[] = order.map((n) => ({ id: letter[n.id], x: n.x, y: n.y }));
  const baked = useBaked ? BANK_LABELS[g.id]?.[`${flipX ? 1 : 0}${flipY ? 1 : 0}`] : undefined;
  const edges: BankEdge[] = g.edges.map((e) => {
    const [a, b] = [letter[e.a], letter[e.b]];
    const swap = a > b;
    const id = swap ? b + a : a + b;
    return { id, a: swap ? b : a, b: swap ? a : b, at: baked?.[id] ?? (swap ? 1 - e.at : e.at), optional: e.optional };
  });
  const cross = g.crossings.map(([p, q]) => {
    const nm = (id: string) => [letter[id[0]], letter[id[1]]].sort().join("");
    return [nm(p), nm(q)] as [string, string];
  });
  return { ...g, nodes, edges, crossings: cross };
}

function connected(nodes: GNode[], edges: Array<{ a: string; b: string }>): boolean {
  const seen = new Set([nodes[0].id]);
  for (let grew = true; grew; ) {
    grew = false;
    for (const e of edges) if (seen.has(e.a) !== seen.has(e.b)) { seen.add(e.a); seen.add(e.b); grew = true; }
  }
  return seen.size === nodes.length;
}

// Reject narrow wedges at a junction and extreme aspect ratios before
// measuring label clearance. These tests concern the question, not its weights.
export function legibleShape(nodes: GNode[], edges: { a: string; b: string }[]) {
  const xs = nodes.map(n => n.x), ys = nodes.map(n => n.y);
  const aspect = (Math.max(...xs) - Math.min(...xs)) / (Math.max(...ys) - Math.min(...ys));
  if (aspect < .55 || aspect > 2.65) return false;
  const lookup = new Map(nodes.map(n => [n.id, n]));
  return nodes.every(n => {
    const angles: number[] = [];
    for (const e of edges) {
      if (e.a !== n.id && e.b !== n.id) continue;
      const v = lookup.get(e.a === n.id ? e.b : e.a)!;
      const angle = Math.atan2(v.y - n.y, v.x - n.x);
      if (angles.some(other => Math.cos(angle - other) > Math.cos(Math.PI / 12))) return false;
      angles.push(angle);
    }
    return true;
  });
}

// Vary the drawing once per question, before rendering or stepping through a solution.
// Keep the measured original if no variation leaves all labels and junctions clear.
function roadLayout(g: BankGraph, edges: BankEdge[]): GNode[] {
  const at = Object.fromEntries(edges.map(e => [e.id, e.at]));
  const crossings = crossingPairs(g.nodes, edges);
  const spreads = crossings.length ? [48, 36, 26, 18, 14, 10, 7, 4, 2] : [62, 48, 36, 24, 14];
  for (const spread of spreads) {
    const shift = () => rnd(2 * spread + 1) - spread;
    // Dense complete diagrams need room between the crossing chords.
    const wide = crossings.length > 0 ? 1.18 + Math.random() * 0.22 : 1;
    const nodes = g.nodes.map(n => ({
      ...n, x: Math.round(n.x * wide) + shift(), y: Math.round(n.y * (wide > 1 ? 1.18 : 1)) + shift(),
    }));
    if (nodes.some((p, i) => nodes.slice(i + 1).some(q => Math.hypot(p.x - q.x, p.y - q.y) < 120))) continue;
    if (edges.some(e => {
      const p = nodes[LETTERS.indexOf(e.a)], q = nodes[LETTERS.indexOf(e.b)];
      const dx = q.x - p.x, dy = q.y - p.y;
      return nodes.some(n => {
        if (n === p || n === q) return false;
        const t = Math.max(0, Math.min(1, ((n.x - p.x) * dx + (n.y - p.y) * dy) / (dx * dx + dy * dy)));
        return Math.hypot(n.x - p.x - t * dx, n.y - p.y - t * dy) <= 44;
      });
    })) continue;
    if (!legibleShape(nodes, edges)) continue;
    const pairs = crossingPairs(nodes, edges);
    if (pairs.length !== crossings.length || pairs.some(([a, b], i) => crossings[i][0] !== a || crossings[i][1] !== b)) continue;
    if (measureLabels(nodes, edges, at).every(r => r.pill >= 3 && r.badge >= 0)) return nodes;
  }
  return g.nodes;
}

/**
 * A concrete network from the bank: a random graph that fits `opts`, randomly mirrored, optional edges flipped in or out
 * (the result is always connected and within `opts.edges`). Weights are 0 — the tool fills them in. `labelAt` is the baked,
 * optimised label position of every edge, and `bankId` records where the drawing came from.
 */
export function sampleBankGraph(opts: SampleOptions = {}): Network & { bankId: string } {
  const pool = bankCandidates(opts);
  if (!pool.length) throw new Error("graph bank: nothing matches " + JSON.stringify(opts));
  const practice = opts.use && opts.use !== "sandbox";
  const roads = practice ? pool.filter(g => g.id.startsWith("road-")) : [];
  const chance = opts.optionalChance ?? 0.5;
  for (let attempt = 0; attempt < 500; attempt++) {
    const g = mirrored(pickOne(roads.length && Math.random() < 0.75 ? roads : pool), Math.random() < 0.5, Math.random() < 0.5);
    const edges = g.edges.filter((e) => !e.optional || Math.random() < chance);
    if (opts.edges && (edges.length < opts.edges[0] || edges.length > opts.edges[1])) continue;
    if (!connected(g.nodes, edges)) continue;
    const gEdges: GEdge[] = edges.map((e) => ({ id: e.id, from: e.a, to: e.b, weight: 0, labelAt: e.at }));
    const nodes = practice ? roadLayout(g, edges) : g.nodes;
    if (practice && nodes === g.nodes && !legibleShape(nodes, edges) && pool.length > 1) continue;
    return { nodes: nodes.map((n) => ({ ...n })), edges: gEdges, bankId: g.id };
  }
  throw new Error("graph bank: could not sample a graph for " + JSON.stringify(opts));
}

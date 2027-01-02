// ═══════════════════════════════════════════════════════════════════════════
// Changing the tree — the follow-up marks of a spanning-tree question.
//   Level 1: a link must be included, or is free (add it, drop the heaviest other link of the cycle).
//   Level 2: a link cannot be used, a place drops out (rejoin the pieces), or a new link is offered (is it worth building?).
//   Level 3: a link already exists: build the tree from it, on a network or on a table.
// Levels 1 and 2 give the network with its minimum tree marked, so nothing already learnt is done again.
// Weights are all different, so every answer is unique.
// ═══════════════════════════════════════════════════════════════════════════

import { edgeName, fillTable, generateMstNetwork, kruskalTrace, treePath } from "./mst";
import { solvePrimMatrix, solvePrimNetwork } from "./mstSolve";
import { crossingEdges } from "./validate";
import type { DecisionProblem, EdgeState, GEdge, LegendItem, Network, SolveStep } from "./types";

export type ChangeType = "include" | "free" | "banned" | "place" | "offered" | "network" | "table";
export const CHANGES_AT: Record<1 | 2 | 3, ChangeType[]> = { 1: ["include", "free"], 2: ["banned", "place", "offered"], 3: ["network", "table"] };

const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
const states = (edges: GEdge[], s: EdgeState): Record<string, EdgeState> => Object.fromEntries(edges.map((e) => [e.id, s]));
const cost = (edges: GEdge[]) => edges.reduce((t, e) => t + e.weight, 0);
const names = (edges: GEdge[]) => edges.map(edgeName).join(", ");
const andList = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

// `amount` writes a total; `length` writes what a newly offered link would take
interface Story { what: string; place: string; amount: (n: number) => string; offer: (n: number) => string; exists: (ab: string[]) => string }
const STORIES: Story[] = [
  { what: "lengths of cable, in m, needed between {n} offices", place: "office", amount: (n) => `${n} m`, offer: (n) => `needing ${n} m of cable`, exists: ([a, b]) => `A cable already joins ${a} and ${b}, so no new cable is needed between them.` },
  { what: "lengths of pipe, in m, needed between {n} houses", place: "house", amount: (n) => `${n} m`, offer: (n) => `needing ${n} m of pipe`, exists: ([a, b]) => `A pipe already joins ${a} and ${b}, so no new pipe is needed between them.` },
  { what: "costs, in £100s, of building roads between {n} farms", place: "farm", amount: (n) => `£${n}00`, offer: (n) => `costing £${n}00`, exists: ([a, b]) => `A road already joins ${a} and ${b}, so it costs nothing to use.` },
];

const LEGEND: LegendItem[] = [
  { swatch: "tree", label: "In the tree" },
  { swatch: "considering", label: "Being compared" },
  { swatch: "rejected", label: "Not used" },
];

/** the edges of the cycle made by adding `e` to the tree: the tree path between its ends */
const cycleOf = (tree: GEdge[], e: GEdge) => {
  const path = treePath(tree, e.from, e.to)!;
  return { path, edges: path.slice(1).map((v, i) => tree.find((t) => t.id === [path[i], v].sort().join(""))!) };
};
const heaviestOf = (edges: GEdge[]) => edges.reduce((a, b) => (b.weight > a.weight ? b : a));
const connected = (net: Network) => kruskalTrace(net).tree.length === net.nodes.length - 1;

/** a straight new link that can be drawn: no crossing, and not through another vertex */
function clearLink(net: Network, a: string, b: string): boolean {
  const at = (id: string) => net.nodes.find((v) => v.id === id)!;
  const p = at(a), q = at(b);
  const xs = net.nodes.map((v) => v.x), ys = net.nodes.map((v) => v.y);
  const near = 0.09 * Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const clearOfVertices = net.nodes.every((v) => {
    if (v.id === a || v.id === b) return true;
    const t = Math.max(0, Math.min(1, ((v.x - p.x) * (q.x - p.x) + (v.y - p.y) * (q.y - p.y)) / ((q.x - p.x) ** 2 + (q.y - p.y) ** 2)));
    return Math.hypot(v.x - p.x - t * (q.x - p.x), v.y - p.y - t * (q.y - p.y)) > near;
  });
  return clearOfVertices && !crossingEdges({ nodes: net.nodes, edges: [...net.edges, { id: a + b, from: a, to: b, weight: 1 }] });
}

const total = (caption: string, edgeStates: Record<string, EdgeState>, value: number, extra: Partial<SolveStep> = {}): SolveStep =>
  ({ caption, phase: "New total", edgeStates, runningTotal: value, totalLabel: "Total", ...extra });

/** One attempt at a question of this type; null when the network drawn cannot carry it. */
function attempt(level: 1 | 2 | 3, type: ChangeType): DecisionProblem | null {
  const story = pick(STORIES);
  if (level === 3) return build(type, story);
  const { network: net } = generateMstNetwork(level, "kruskal");
  const tree = kruskalTrace(net).tree;
  const old = cost(tree);
  const others = net.edges.filter((e) => !tree.includes(e));
  const given = `The weights on the network are the ${story.what.replace("{n}", String(net.nodes.length))}. The minimum spanning tree is marked; its total is ${story.amount(old)}.`;
  const marked = states(tree, "tree");
  const make = (change: string, ask: string, answer: string, edges: GEdge[], value: number, steps: SolveStep[], more: Partial<DecisionProblem> = {}): DecisionProblem => ({
    network: net, level, kind: "mstChange", prompt: `${given}\n${change}\n${ask}`, promptLines: true, questionStates: marked,
    answer: { text: answer, edges: edges.map((e) => e.id), value }, matrixMode: "off", legend: LEGEND, teachingSteps: steps, ...more,
  });

  if (type === "include" || type === "free") {
    const e = pick(others);
    const free = type === "free";
    const cyc = cycleOf(tree, e);
    const out = heaviestOf(cyc.edges);
    const next = [...tree.filter((t) => t !== out), e];
    const value = free ? old - out.weight : old + e.weight - out.weight;
    const loop = [...cyc.path, cyc.path[0]].join("–");
    const done = { ...states(next, "tree"), [out.id]: "rejected" as const };
    const name = edgeName(e);
    return make(
      free ? story.exists([e.from, e.to].sort()) : `The link ${name} must now be included.`,
      "Find the new minimum total, and state which links change.",
      `Add ${name} and remove ${edgeName(out)}. New total ${story.amount(value)}.`,
      next, value,
      [
        { phase: "Add the link", caption: `Put ${name} into the tree${free ? " at no cost" : ` (${e.weight})`}.`, edgeStates: { ...marked, [e.id]: "tree" } },
        { phase: "Find the cycle", caption: `The tree now has a cycle: ${loop}. One of its other links can go.`, edgeStates: { ...marked, ...states(cyc.edges, "considering"), [e.id]: "tree" } },
        { phase: "Remove the largest", caption: `The largest of ${andList(cyc.edges.map((t) => `${edgeName(t)} (${t.weight})`))} is ${edgeName(out)}. Remove it.`, edgeStates: done },
        total(free ? `New total = ${old} − ${out.weight} = ${value}.` : `New total = ${old} + ${e.weight} − ${out.weight} = ${value}.`, done, value),
      ],
    );
  }

  if (type === "banned") {
    const usable = tree.filter((t) => connected({ nodes: net.nodes, edges: net.edges.filter((x) => x !== t) }));
    if (!usable.length) return null;
    const e = pick(usable);
    const rest = tree.filter((t) => t !== e);
    const sideA = net.nodes.map((v) => v.id).filter((v) => v === e.from || treePath(rest, e.from, v));
    const sideB = net.nodes.map((v) => v.id).filter((v) => !sideA.includes(v));
    const rejoin = others.filter((x) => sideA.includes(x.from) !== sideA.includes(x.to)).sort((a, b) => a.weight - b.weight);
    const add = rejoin[0];
    const next = [...rest, add];
    const value = cost(next);
    const out = { [e.id]: "rejected" as const };
    const done = { ...states(next, "tree"), ...out };
    return make(
      `The link ${edgeName(e)} cannot be used after all.`,
      "Find the new minimum total, and state which links change.",
      `Remove ${edgeName(e)} and add ${edgeName(add)}. New total ${story.amount(value)}.`,
      next, value,
      [
        { phase: "Remove the link", caption: `Take out ${edgeName(e)}. The tree splits into {${sideA.join(", ")}} and {${sideB.join(", ")}}.`, edgeStates: { ...states(rest, "tree"), ...out } },
        { phase: "Links that rejoin", caption: rejoin.length > 1 ? `The other links between the two pieces are ${andList(rejoin.map((x) => `${edgeName(x)} (${x.weight})`))}.` : `Only ${edgeName(add)} (${add.weight}) joins the two pieces.`, edgeStates: { ...states(rest, "tree"), ...states(rejoin, "considering"), ...out } },
        { phase: "Take the smallest", caption: `Add ${edgeName(add)} (${add.weight}).`, edgeStates: done },
        total(`New total = ${old} − ${e.weight} + ${add.weight} = ${value}.`, done, value),
      ],
    );
  }

  if (type === "place") {
    const without = (v: string): Network => ({ nodes: net.nodes.filter((n) => n.id !== v), edges: net.edges.filter((x) => x.from !== v && x.to !== v) });
    const usable = net.nodes.map((v) => v.id).filter((v) => tree.filter((t) => t.from === v || t.to === v).length >= 2 && connected(without(v)));
    if (!usable.length) return null;
    const v = pick(usable);
    const smaller = without(v);
    const kept = tree.filter((t) => smaller.edges.includes(t));
    const next = kruskalTrace(smaller).tree;
    const added = next.filter((t) => !kept.includes(t)).sort((a, b) => a.weight - b.weight);
    const lost = tree.filter((t) => !kept.includes(t));
    const gone = states(net.edges.filter((x) => x.from === v || x.to === v), "rejected");
    const value = cost(next);
    const steps: SolveStep[] = [
      { phase: "Remove the place", caption: `Take out ${v} and its links. The tree loses ${andList(lost.map((t) => `${edgeName(t)} (${t.weight})`))} and is left in ${lost.length} pieces.`, edgeStates: { ...states(kept, "tree"), ...gone } },
      ...added.map((a, i): SolveStep => ({ phase: "Rejoin the pieces", caption: `${edgeName(a)} (${a.weight}) is the smallest link left that joins two pieces. Add it.`, edgeStates: { ...states([...kept, ...added.slice(0, i + 1)], "tree"), ...gone } })),
    ];
    steps.push(total(`New total = ${next.map((t) => t.weight).join(" + ")} = ${value}.`, { ...states(next, "tree"), ...gone }, value));
    return make(
      `The ${story.place} at ${v} is no longer needed.`,
      "Find the new minimum total, and state which links change.",
      `Remove ${andList(lost.map(edgeName))}, and add ${andList(added.map(edgeName))}. New total ${story.amount(value)}.`,
      next, value, steps,
    );
  }

  // a newly offered link, worth building half of the time
  const ids = net.nodes.map((v) => v.id);
  const pairs = ids.flatMap((a, i) => ids.slice(i + 1).map((b) => [a, b].sort() as [string, string])).filter(([a, b]) => !net.edges.some((x) => x.id === a + b) && clearLink(net, a, b));
  if (!pairs.length) return null;
  const [a, b] = pick(pairs);
  const probe: GEdge = { id: a + b, from: a, to: b, weight: 0 };
  const cyc = cycleOf(tree, probe);
  const out = heaviestOf(cyc.edges);
  const worth = Math.random() < 0.5;
  const used = new Set(net.edges.map((x) => x.weight));
  const range = Array.from({ length: 40 }, (_, i) => i + 2).filter((w) => !used.has(w) && (worth ? w < out.weight : w > out.weight && w <= out.weight + 12));
  if (!range.length) return null;
  const e: GEdge = { ...probe, weight: pick(range) };
  const full: Network = { nodes: net.nodes, edges: [...net.edges, e] };
  const next = worth ? [...tree.filter((t) => t !== out), e] : tree;
  const value = cost(next);
  const decided = worth ? { ...states(next, "tree"), [out.id]: "rejected" as const } : { ...marked, [e.id]: "rejected" as const };
  const verdict = worth
    ? `${e.weight} is less than ${out.weight}, so build ${a}${b} and remove ${edgeName(out)}.`
    : `${e.weight} is more than ${out.weight}, so ${a}${b} is not worth building.`;
  return make(
    `A new link between ${a} and ${b} is now possible, ${story.offer(e.weight)}.`,
    "Should it be built? Explain your answer and state the minimum total.",
    worth ? `Yes: build ${a}${b} and remove ${edgeName(out)}. New total ${story.amount(value)}.` : `No: ${a}${b} is larger than every link in the cycle it would make. The total stays ${story.amount(value)}.`,
    next, value,
    [
      { phase: "The cycle it would make", caption: `Adding ${a}${b} (${e.weight}) would make the cycle ${[...cyc.path, cyc.path[0]].join("–")}.`, network: full, edgeStates: { ...marked, ...states(cyc.edges, "considering"), [e.id]: "considering" } },
      { phase: "Compare", caption: `The largest of the other links in the cycle is ${edgeName(out)} (${out.weight}). ${verdict}`, network: full, edgeStates: decided },
      total(worth ? `New total = ${old} + ${e.weight} − ${out.weight} = ${value}.` : `The total stays ${value}.`, decided, value, { network: full }),
    ],
    { drawnNetwork: full },
  );
}

/** Level 3: build the tree from a link that already exists. */
function build(type: ChangeType, story: Story): DecisionProblem | null {
  const table = type === "table";
  const drawn = generateMstNetwork(2, table ? "primMatrix" : "primNetwork");
  const net = table ? fillTable(drawn.network, Math.round(drawn.network.nodes.length * 2.2), 60) : drawn.network;
  const plain = kruskalTrace(net).tree;
  // an existing link the ordinary tree would not use, so it changes the answer
  const e = pick(drawn.network.edges.filter((x) => !plain.some((t) => t.id === x.id)));
  const out = heaviestOf(cycleOf(plain, e).edges);
  const next = [e, ...plain.filter((t) => t !== out)];
  const added = next.slice(1);
  const value = cost(added);
  const [a, b] = [e.from, e.to].sort();
  const steps = table ? solvePrimMatrix(net, a, false, e) : solvePrimNetwork(net, a, false, e);
  const what = story.what.replace("{n}", String(net.nodes.length));
  const given = table ? `The table shows the ${what} (a dash means no direct link).` : `The weights on the network are the ${what}.`;
  const ask = table
    ? "Find the links that now need to be built to join them all, and their total. Draw the tree on the vertices."
    : "Choose Prim's or Kruskal's algorithm, say why it suits, and find the links that now need to be built and their total.";
  const why = table ? "" : ` Either algorithm works: Prim starting with ${a} and ${b} already joined, or Kruskal taking ${a}${b} first.`;
  return {
    network: net, level: 3, kind: "mstChange", prompt: `${given}\n${story.exists([a, b])}\n${ask}`, promptLines: true,
    questionStates: table ? undefined : { [e.id]: "tree" },
    drawnNetwork: table ? { nodes: net.nodes, edges: next } : undefined,
    answer: { text: `Build ${names(added)}: total ${story.amount(value)}.${why}`, edges: next.map((t) => t.id), value },
    matrixMode: table ? "question" : "off", vertexOnlyQuestion: table, matrixByQuestion: table,
    legend: LEGEND, teachingSteps: steps,
  };
}

export function changedTree(level: 1 | 2 | 3, chosen: string): DecisionProblem {
  const pool = CHANGES_AT[level].filter((t) => chosen.split(",").includes(t));
  const type = pick(pool.length ? pool : CHANGES_AT[level]);
  for (let i = 0; i < 300; i++) {
    const p = attempt(level, type);
    if (p) return p;
  }
  throw new Error(`changing the tree: no ${type} question found`);
}

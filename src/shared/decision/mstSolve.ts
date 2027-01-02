// ═══════════════════════════════════════════════════════════════════════════
// Minimum spanning trees — the worked solution as SolveStep[] (one beat = the next thing a teacher would write).
// Every number and edge name is read off the traces in mst.ts. Three methods share one look: tree edges green with
// the number they were chosen at, the edges being weighed amber, a rejected edge red and dashed.
// ═══════════════════════════════════════════════════════════════════════════

import { edgeName, ends, kruskalTrace, primTrace, treePath } from "./mst";
import type { EdgeState, GEdge, MatrixCell, Network, NodeRole, SolveStep, StepListItem } from "./types";

const label = (e: GEdge) => `${edgeName(e)} (${e.weight})`;
const chip = (e: GEdge) => `${edgeName(e)} ${e.weight}`;
const sumText = (edges: GEdge[]) => `${edges.map((e) => e.weight).join(" + ")} = ${edges.reduce((t, e) => t + e.weight, 0)}`;
const idle = (net: Network): Record<string, EdgeState> => Object.fromEntries(net.edges.map((e) => [e.id, "idle" as EdgeState]));
const orderBadges = (edges: GEdge[]): Record<string, string> => Object.fromEntries(edges.map((e, i) => [e.id, String(i + 1)]));

function finalBeat(net: Network, tree: GEdge[], total: number, start?: string, maximum = false): SolveStep {
  const n = net.nodes.length;
  const states = idle(net);
  for (const e of tree) states[e.id] = "tree";
  const roles: Record<string, NodeRole> | undefined = start ? Object.fromEntries(net.nodes.map((v) => [v.id, "visited" as NodeRole])) : undefined;
  return {
    caption:
      `${n - 1} edges join all ${n} vertices: a ${maximum ? "maximum" : "minimum"} spanning tree.\n` +
      `Order: ${tree.map(edgeName).join(", ")}\n` +
      `Total weight = ${sumText(tree)}`,
    phase: maximum ? "Maximum spanning tree" : "Minimum spanning tree",
    edgeStates: states,
    edgeOrder: orderBadges(tree),
    nodeRoles: roles,
    runningTotal: total,
    totalLabel: "Weight",
  };
}

/** the end of a build from a link that already exists: only the new links are added up */
function builtBeat(net: Network, tree: GEdge[], total: number): SolveStep {
  const added = tree.slice(1);
  return {
    ...finalBeat(net, tree, total),
    caption: `${edgeName(tree[0])} already exists; build ${added.map(edgeName).join(", ")}.\nTotal to build = ${sumText(added)}`,
    phase: "Links to build",
    edgeOrder: orderBadges(added),
  };
}

// ── Kruskal ──────────────────────────────────────────────────────────────────
export function solveKruskal(net: Network, maximum = false): SolveStep[] {
  const run = kruskalTrace(net, maximum);
  const n = net.nodes.length;
  const steps: SolveStep[] = [];
  const done = new Map<string, "good" | "bad">();
  const listAt = (currentId?: string): SolveStep["list"] => ({
    title: "Edges in order of weight",
    phoneInStep: true,
    items: run.sorted.map<StepListItem>((e) => ({ text: chip(e), tone: e.id === currentId ? "current" : (done.get(e.id) ?? "pending") })),
  });
  const accepted: GEdge[] = [];
  const rejected = new Set<string>();

  steps.push({
    caption: `${maximum ? "Largest" : "Smallest"} edge first; add it unless it makes a cycle. Stop at ${n - 1} edges.`,
    phase: "Kruskal's algorithm",
    edgeStates: idle(net),
    list: listAt(),
    runningTotal: 0,
    totalLabel: "Weight",
  });

  run.entries.forEach((en) => {
    const e = en.edge;
    const states = idle(net);
    for (const t of accepted) states[t.id] = "tree";
    for (const id of rejected) states[id] = "rejected";
    if (en.accepted) {
      accepted.push(e);
      done.set(e.id, "good");
      states[e.id] = "tree";
      const total = accepted.reduce((t, x) => t + x.weight, 0);
      steps.push({
        caption: `${label(e)}: add.`,
        phase: `Edge ${accepted.length} of ${n - 1}`,
        edgeStates: states,
        edgeOrder: orderBadges(accepted),
        list: listAt(),
        runningTotal: total,
        totalLabel: "Weight",
      });
    } else {
      rejected.add(e.id);
      done.set(e.id, "bad");
      const cyc = en.cycle![0] === ends(e)[0] ? en.cycle! : [...en.cycle!].reverse();
      const tree = accepted;
      for (let k = 1; k < cyc.length; k++) {
        const hop = tree.find((t) => (t.from === cyc[k - 1] && t.to === cyc[k]) || (t.to === cyc[k - 1] && t.from === cyc[k]));
        if (hop) states[hop.id] = "considering";
      }
      states[e.id] = "rejected";
      steps.push({
        caption: `${label(e)}: ${cyc.join("–")} already joined → cycle. Reject.`,
        phase: "Makes a cycle",
        edgeStates: states,
        edgeOrder: orderBadges(accepted),
        list: listAt(),
        runningTotal: accepted.reduce((t, x) => t + x.weight, 0),
        totalLabel: "Weight",
      });
    }
  });

  const fin = finalBeat(net, run.tree, run.total, undefined, maximum);
  fin.list = listAt();
  steps.push(fin);
  return steps;
}

// ── Prim on the network ──────────────────────────────────────────────────────
export function solvePrimNetwork(net: Network, start: string, maximum = false, joined?: GEdge): SolveStep[] {
  const run = primTrace(net, start, maximum, joined);
  const best = maximum ? "largest" : "smallest", Best = maximum ? "Largest" : "Smallest";
  const n = net.nodes.length;
  const steps: SolveStep[] = [];
  const tree: GEdge[] = joined ? [joined] : [];
  const had = tree.length;   // edges in the tree before any is chosen
  const roles = (inTree: string[], current?: string): Record<string, NodeRole> =>
    Object.fromEntries(inTree.map((v) => [v, (v === current ? "current" : "visited") as NodeRole]));

  steps.push({
    caption: joined ? `${edgeName(joined)} already exists, so start with ${joined.from} and ${joined.to} in the tree. Add the ${best} edge to a new vertex, until all ${n} are in.` : `Start at ${start}. Add the ${best} edge from the tree to a new vertex, until all ${n} are in.`,
    phase: "Prim's algorithm",
    edgeStates: joined ? { ...idle(net), [joined.id]: "tree" } : idle(net),
    nodeRoles: joined ? roles([joined.from, joined.to]) : roles([start], start),
    runningTotal: 0,
    totalLabel: "Weight",
  });

  run.entries.forEach((en, i) => {
    const e = en.edge;
    const states = idle(net);
    for (const t of tree) states[t.id] = "tree";
    for (const c of en.candidates) states[c.id] = "considering";
    tree.push(e);
    states[e.id] = "tree";
    const others = en.candidates.slice(1);
    steps.push({
      caption: others.length ? `${Best} on offer: ${label(e)} → ${en.added}.` : `Only ${label(e)} on offer → ${en.added}.`,
      phase: `Edge ${i + 1} of ${run.entries.length}`,
      edgeStates: states,
      edgeOrder: orderBadges(tree.slice(had)),
      nodeRoles: roles([...en.inTree, en.added], en.added),
      list: {
        title: "Edges on offer",
        phoneInStep: true,
        items: en.candidates.map<StepListItem>((c, k) => ({ text: chip(c), tone: k === 0 ? "good" : "pending" })),
      },
      runningTotal: en.total,
      totalLabel: "Weight",
    });
  });

  steps.push(joined ? builtBeat(net, run.tree, run.total) : finalBeat(net, run.tree, run.total, start, maximum));
  return steps;
}

// ── Prim on a table ──────────────────────────────────────────────────────────
// The table is the question; the working numbers columns and crosses out rows as vertices join the tree. Two beats per
// edge: look down the numbered columns (candidates amber, the chosen entry ringed), then cross out the new row and number its column.
// A phone takes the two in turn, table then network; a laptop shows both pictures, so it takes the second beat only, worded for both.
export function solvePrimMatrix(net: Network, start: string, maximum = false, joined?: GEdge): SolveStep[] {
  const run = primTrace(net, start, maximum, joined);
  const best = maximum ? "largest" : "smallest", Best = maximum ? "Largest" : "Smallest";
  const steps: SolveStep[] = [];
  const first = joined ? [joined.from, joined.to].sort() : [start];
  const tree: GEdge[] = joined ? [joined] : [];
  const had = tree.length;
  const order: Record<string, string> = Object.fromEntries(first.map((v, i) => [v, String(i + 1)]));
  const crossed: string[] = [...first];
  const circled: string[] = joined ? [`${first[1]}|${first[0]}`] : [];
  // the student works from the dots alone: only the edges chosen so far are ever drawn (the positions come from the full network)
  const dots = (edges: GEdge[]): Network => ({ ...net, edges: [...edges] });

  steps.push({
    caption: joined
      ? `${edgeName(joined)} already exists: circle it, write 1 and 2 above columns ${first[0]} and ${first[1]}, and cross out both rows.\nRepeat: take the ${best} entry in the numbered columns, ignoring crossed-out rows.`
      : `Start at ${start}: write 1 above column ${start}, cross out row ${start}.\nRepeat: take the ${best} entry in the numbered columns, ignoring crossed-out rows.`,
    phase: "Prim's algorithm on a table",
    network: dots(tree),
    edgeStates: joined ? { ...idle(net), [joined.id]: "tree" } : idle(net),
    matrixCircled: [...circled],
    matrixOrder: { ...order },
    matrixCrossed: [...crossed],
    nodeRoles: Object.fromEntries(first.map((v) => [v, "current" as NodeRole])),
    runningTotal: 0,
    totalLabel: "Weight",
  });

  run.entries.forEach((en, i) => {
    const e = en.edge;
    // the cell for an edge: its row is the vertex OUTSIDE the tree (not crossed out), its column the numbered one
    const cell = (c: GEdge, state: MatrixCell["state"]): MatrixCell => {
      const inside = en.inTree.includes(c.from) ? c.from : c.to;
      const outside = inside === c.from ? c.to : c.from;
      return { r: outside, c: inside, state };
    };
    const lookStates = idle(net);
    for (const t of tree) lookStates[t.id] = "tree";
    for (const c of en.candidates) lookStates[c.id] = "considering";
    const chosen = cell(e, "highlight");
    steps.push({
      caption: `${Best} entry ${e.weight} (row ${en.added}, column ${en.from}).`,
      phase: `Edge ${i + 1} of ${run.entries.length}`,
      lookUp: true,   // a phone turns from the table to the network between the two beats; a laptop shows one
      focus: "matrix",
      network: dots(tree),
      matrixCircled: [...circled, `${chosen.r}|${chosen.c}`],
      edgeStates: lookStates,
      matrixOrder: { ...order },
      matrixCrossed: [...crossed],
      matrixCells: en.candidates.slice(1).map((c) => cell(c, "considering")),
      edgeOrder: orderBadges(tree.slice(had)),
      nodeRoles: Object.fromEntries(en.inTree.map((v) => [v, "visited" as NodeRole])),
      runningTotal: i === 0 ? 0 : run.entries[i - 1].total,
      totalLabel: "Weight",
    });
    circled.push(`${chosen.r}|${chosen.c}`);
    tree.push(e);
    order[en.added] = String(i + 2 + had);
    crossed.push(en.added);
    const doneStates = idle(net);
    for (const t of tree) doneStates[t.id] = "tree";
    steps.push({
      caption: `Add ${edgeName(e)}: write ${i + 2 + had} above column ${en.added}, cross out row ${en.added}.`,
      phase: `Edge ${i + 1} of ${run.entries.length}`,
      focus: "network",   // the smallest entry was found on the table; adding the edge is the tree growing, so the network is the large picture here
      wide: { focus: "matrix", matrixCells: en.candidates.slice(1).map((c) => cell(c, "considering")), caption: `${Best} entry ${e.weight} (row ${en.added}, column ${en.from}): add ${edgeName(e)}.\nWrite ${i + 2 + had} above column ${en.added}, cross out row ${en.added}.` },
      edgeStates: doneStates,
      network: dots(tree),
      matrixCircled: [...circled],
      matrixOrder: { ...order },
      matrixCrossed: [...crossed],
      edgeOrder: orderBadges(tree.slice(had)),
      nodeRoles: Object.fromEntries([...en.inTree, en.added].map((v) => [v, (v === en.added ? "current" : "visited") as NodeRole])),
      runningTotal: en.total,
      totalLabel: "Weight",
    });
  });

  // the marked-up table stays with the finished tree
  steps.push({ ...(joined ? builtBeat(net, run.tree, run.total) : finalBeat(net, run.tree, run.total, start, maximum)), network: dots(run.tree), matrixOrder: { ...order }, matrixCrossed: [...crossed], matrixCircled: [...circled] });
  // a beat only speaks of the edges it draws
  return steps.map((s) => {
    const drawn = new Set(s.network!.edges.map((e) => e.id));
    return { ...s, edgeStates: Object.fromEntries(Object.entries(s.edgeStates).filter(([id]) => drawn.has(id))) };
  });
}

export { treePath };

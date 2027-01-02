// DB1 terminology (Network Fundamentals): node, arc and weight in context; degrees; path, cycle, spanning tree and traversability.
// Every level uses a seven-node network: the size is not what is being tested, so it is not an option.
import { sampleBankGraph } from "./graphBank";
import { choose, marks, lesson, links } from "./networkSkills";
import type { DecisionProblem, Network, SolveStep } from "./types";

const NODES = 7;
const int = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));
const shuffled = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = int(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const list = (a: string[]) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

const CONTEXTS = [
  { intro: "the roads between villages, with lengths in km", lo: 3, hi: 20, step: 1, weight: (v: number) => `${v} km`, means: (a: string, b: string, v: string) => `the road from village ${a} to village ${b} is ${v} long`, total: "total length of road" },
  { intro: "rail links between stations, with journey times in minutes", lo: 5, hi: 45, step: 1, weight: (v: number) => `${v} minutes`, means: (a: string, b: string, v: string) => `the train between stations ${a} and ${b} takes ${v}`, total: "total time to travel every link once" },
  { intro: "possible cables between offices, with installation costs in £", lo: 4, hi: 30, step: 10, weight: (v: number) => `£${v}`, means: (a: string, b: string, v: string) => `a cable between offices ${a} and ${b} costs ${v} to install`, total: "cost of installing every cable" },
];

function network(lo = 3, hi = 20, step = 1): Network {
  const net = sampleBankGraph({ use: "routeInspection", size: NODES });
  net.edges.forEach(e => e.weight = int(lo, hi) * step);
  return net;
}
const incident = (net: Network, v: string) => net.edges.filter(e => e.from === v || e.to === v);
const degrees = (net: Network) => Object.fromEntries(net.nodes.map(v => [v.id, incident(net, v.id).length]));
const oddNodes = (net: Network) => net.nodes.map(v => v.id).filter(v => incident(net, v).length % 2);
const other = (e: Network["edges"][number], v: string) => e.from === v ? e.to : e.from;

/** Level 1: node / vertex, arc / edge and weight, in a context. */
function basics(): DecisionProblem {
  const c = choose(CONTEXTS);
  const net = network(c.lo, c.hi, c.step);
  const [node, arc] = choose([["node", "arc"], ["vertex", "edge"]]);
  const nodes = node === "vertex" ? "vertices" : "nodes";
  const e = choose(net.edges);
  const total = net.edges.reduce((t, x) => t + x.weight, 0);
  const all = net.edges.map(x => x.id);
  const steps: SolveStep[] = [
    { phase: "Count", caption: `A ${node} is a point of the network and an ${arc} joins two of them. There are ${net.nodes.length} ${nodes} and ${net.edges.length} ${arc}s.`, edgeStates: marks(all), nodeRoles: Object.fromEntries(net.nodes.map(v => [v.id, "current" as const])) },
    { phase: "Weight", caption: `The weight on ${arc} ${e.id} is ${e.weight}, so ${c.means(e.from, e.to, c.weight(e.weight))}.`, edgeStates: marks([e.id]), nodeRoles: { [e.from]: "current", [e.to]: "current" } },
    { phase: "Total weight", caption: `Add every weight once: ${net.edges.map(x => x.weight).join(" + ")} = ${total}. The ${c.total} is ${c.weight(total)}.`, edgeStates: marks(all) },
  ];
  return lesson(net, `The network shows ${c.intro}. State the number of ${nodes} and ${arc}s. Explain what the weight on ${arc} ${e.id} represents. Find the total weight of the network.`,
    `${net.nodes.length} ${nodes} and ${net.edges.length} ${arc}s.\n${e.id}: ${c.means(e.from, e.to, c.weight(e.weight))}.\nTotal weight ${c.weight(total)}: the ${c.total}.`, steps);
}

/** Level 2: every degree, the odd nodes, and the sum of degrees. */
function degreeCount(): DecisionProblem {
  const net = network();
  const deg = degrees(net);
  const ids = net.nodes.map(v => v.id);
  const odd = oddNodes(net);
  const sum = 2 * net.edges.length;
  const found: Record<string, string> = {};
  const steps: SolveStep[] = ids.map(v => {
    found[v] = String(deg[v]);
    const here = incident(net, v).map(e => e.id);
    return { phase: "Degree of " + v, caption: `${list(here)} meet ${v}, so ${v} has degree ${deg[v]}.`, edgeStates: marks(here), nodeStates: { ...found } };
  });
  steps.push({ phase: "Odd nodes", caption: `The odd nodes are ${list(odd) || "none"}. There is always an even number of them.`, edgeStates: {}, nodeStates: { ...found }, nodeRoles: Object.fromEntries(odd.map(v => [v, "current" as const])) });
  steps.push({ phase: "Sum of degrees", caption: `${ids.map(v => deg[v]).join(" + ")} = ${sum}, and there are ${net.edges.length} arcs. Each arc has two ends, so the sum of the degrees is twice the number of arcs.`, edgeStates: marks(net.edges.map(e => e.id)), nodeStates: { ...found } });
  return lesson(net, "Write down the degree of every node and list the odd nodes. Show that the sum of the degrees is twice the number of arcs.",
    `Degrees: ${ids.map(v => v + " " + deg[v]).join(", ")}. Odd: ${list(odd) || "none"}. Sum ${sum} = 2 × ${net.edges.length}.`, steps);
}

type RouteKind = "path" | "cycle" | "neither";
/** a walk of the asked kind that never reuses an arc, or null if this network has none from the random start */
function walk(net: Network, kind: RouteKind): string[] | null {
  const ids = net.nodes.map(v => v.id);
  for (let attempt = 0; attempt < 200; attempt++) {
    const route = [choose(ids)], used = new Set<string>(), size = int(3, 5);
    while (route.length <= size) {
      const here = route[route.length - 1];
      const next = incident(net, here).filter(e => !used.has(e.id));
      if (!next.length) break;
      const e = choose(next);
      used.add(e.id); route.push(other(e, here));
      const repeats = new Set(route).size < route.length;
      const closed = route[0] === route[route.length - 1] && new Set(route).size === route.length - 1;
      if (kind === "cycle" && closed && route.length > 3) return route;
      if (kind === "path" && !repeats && route.length === size + 1) return route;
      if (kind === "neither" && repeats && !closed) return route;
      if (repeats) break;
    }
  }
  return null;
}

type TreeKind = "tree" | "cycle" | "short";
/** a spanning tree; or the same number of arcs with a cycle in them; or one arc too few */
function arcSet(net: Network, kind: TreeKind): string[] | null {
  const parent: Record<string, string> = Object.fromEntries(net.nodes.map(v => [v.id, v.id]));
  const root = (v: string): string => parent[v] === v ? v : root(parent[v]);
  const tree: string[] = [], spare: string[] = [];
  for (const e of shuffled(net.edges)) {
    if (root(e.from) === root(e.to)) spare.push(e.id);
    else { parent[root(e.from)] = root(e.to); tree.push(e.id); }
  }
  if (kind === "tree") return tree.sort();
  if (kind === "short") return shuffled(tree).slice(1).sort();
  // swap a tree arc for a spare one that leaves a cycle (the tree arc removed must not be on the spare arc's own cycle)
  for (const add of shuffled(spare)) for (const drop of shuffled(tree)) {
    const set = [...tree.filter(id => id !== drop), add];
    if (!isForest(net, set)) return set.sort();
  }
  return null;
}
function isForest(net: Network, ids: string[]) {
  const parent: Record<string, string> = Object.fromEntries(net.nodes.map(v => [v.id, v.id]));
  const root = (v: string): string => parent[v] === v ? v : root(parent[v]);
  return ids.every(id => {
    const e = net.edges.find(x => x.id === id)!;
    if (root(e.from) === root(e.to)) return false;
    parent[root(e.from)] = root(e.to);
    return true;
  });
}

/** Level 3: path, cycle or neither; is it a spanning tree; Eulerian, semi-Eulerian or neither. The three answers are each chosen first, so none is nearly always the same. */
function judge(): DecisionProblem {
  const routeKind = choose<RouteKind>(["path", "cycle", "neither"]);
  const treeKind = choose<TreeKind>(["tree", "tree", "cycle", "short"]);
  const oddWanted = choose([0, 2, 4]);
  let net = network(), route: string[] | null = null, arcs: string[] | null = null;
  for (let attempt = 0; attempt < 400; attempt++) {
    net = network();
    // the last attempts take any traversability rather than fail
    if (attempt < 300 && Math.min(oddNodes(net).length, 4) !== oddWanted) continue;
    route = walk(net, routeKind); arcs = arcSet(net, treeKind);
    if (route && arcs) break;
  }
  if (!route || !arcs) throw new Error("network terminology: no network fits");
  const odd = oddNodes(net);
  const type = odd.length === 0 ? "Eulerian" : odd.length === 2 ? "semi-Eulerian" : "neither";
  const name = route.join("–");
  const repeat = route.find((v, i) => route.indexOf(v) !== i)!;
  const routeWhy = routeKind === "path" ? "no node is repeated and it does not return to its start"
    : routeKind === "cycle" ? "it returns to its start and repeats no other node" : `it visits ${repeat} twice without being a single closed loop`;
  const routeSays = routeKind === "neither" ? "neither a path nor a cycle" : "a " + routeKind;
  const missed = net.nodes.map(v => v.id).filter(v => !arcs!.some(id => id.includes(v)));
  const treeWhy = treeKind === "tree" ? `they join all ${net.nodes.length} nodes with ${net.nodes.length - 1} arcs and no cycle`
    : treeKind === "cycle" ? `they contain a cycle, so they cannot join all ${net.nodes.length} nodes`
    : `${arcs.length} arcs cannot join ${net.nodes.length} nodes: ${net.nodes.length - 1} are needed` + (missed.length ? ` (${list(missed)} is missed)` : "");
  const deg = Object.fromEntries(Object.entries(degrees(net)).map(([v, d]) => [v, String(d)]));
  const steps: SolveStep[] = [
    { phase: "(i) Route", caption: `A path repeats no node. A cycle is a path that returns to its start. ${name} is ${routeSays}: ${routeWhy}.`, edgeStates: marks(links(route)), route },
    { phase: "(ii) Spanning tree", caption: `A spanning tree joins every node with no cycle. ${treeKind === "tree" ? "Yes" : "No"}: ${treeWhy}.`, edgeStates: marks(arcs) },
    { phase: "(iii) Traversability", caption: `Eulerian: no odd nodes. Semi-Eulerian: exactly two. Here the odd nodes are ${list(odd) || "none"}, so the network is ${type === "neither" ? "neither" : type}.`, edgeStates: {}, nodeStates: deg, nodeRoles: Object.fromEntries(odd.map(v => [v, "current" as const])) },
  ];
  return lesson(net, `Give a reason for each answer.\n(i) Is ${name} a path, a cycle or neither?\n(ii) Do the arcs ${arcs.join(", ")} form a spanning tree?\n(iii) Is the network Eulerian, semi-Eulerian or neither?`,
    `(i) ${routeKind === "neither" ? "Neither" : "A " + routeKind}.\n(ii) ${treeKind === "tree" ? "Yes" : "No"}.\n(iii) ${type === "neither" ? "Neither" : type} (${odd.length} odd nodes).`, steps, { promptLines: true });
}

export const terminology = (level: number): DecisionProblem => level === 1 ? basics() : level === 2 ? degreeCount() : judge();

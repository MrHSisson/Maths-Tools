// DB1 least distances (Network Fundamentals): a direct arc is not necessarily the shortest way between two nodes.
// L1: one journey where the obvious route loses. L2: a few blank cells of a least-distance table, each with its route.
// Routes are found by costing every path without a repeated node, so the shortest is certain and is unique.
import { sampleBankGraph } from "./graphBank";
import { choose, links, marks, lesson } from "./networkSkills";
import type { DecisionProblem, DistanceTable, Network, SolveStep } from "./types";

const int = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));
const shuffled = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = int(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };

type Route = { path: string[]; cost: number };
interface Journey { a: string; b: string; direct: boolean; best: Route; /** what a student would try first: the direct arc, or the cheapest of the routes with fewest arcs */ obvious: Route; all: Route[] }

const weightOf = (net: Network, a: string, b: string) => net.edges.find(e => (e.from === a && e.to === b) || (e.from === b && e.to === a))?.weight;

function routes(net: Network, a: string, b: string): Route[] {
  const out: Route[] = [];
  const walk = (path: string[], cost: number) => {
    const at = path[path.length - 1];
    if (at === b) { out.push({ path, cost }); return; }
    for (const v of net.nodes) {
      const w = path.includes(v.id) ? undefined : weightOf(net, at, v.id);
      if (w !== undefined) walk([...path, v.id], cost + w);
    }
  };
  walk([a], 0);
  return out.sort((x, y) => x.cost - y.cost);
}

/** every pair whose shortest route takes more arcs than the route that looks quickest */
function journeys(net: Network): Journey[] {
  const ids = net.nodes.map(v => v.id).sort();
  return ids.flatMap((a, i) => ids.slice(i + 1).flatMap(b => {
    const all = routes(net, a, b);
    if (all.length < 2 || all[0].cost === all[1].cost) return [];
    const fewest = Math.min(...all.map(r => r.path.length));
    if (all[0].path.length === fewest) return [];
    return [{ a, b, direct: fewest === 2, best: all[0], obvious: all.find(r => r.path.length === fewest)!, all }];
  }));
}

function network(): Network {
  const net = sampleBankGraph({ use: "routeInspection", size: int(6, 7), optionalChance: 0.7 });
  return { nodes: net.nodes, edges: net.edges.map(e => ({ ...e, weight: int(4, 20) })) };
}

const name = (r: Route) => r.path.join("–");
const costed = (net: Network, r: Route) => r.path.length === 2 ? `${name(r)} direct = ${r.cost}` : `${name(r)} = ${r.path.slice(1).map((v, i) => weightOf(net, r.path[i], v)).join(" + ")} = ${r.cost}`;
/** the routes worth costing before the shortest: the obvious one, then the nearest rivals, the dearest first */
const rivals = (j: Journey) => [j.obvious, ...j.all.slice(1).filter(r => r !== j.obvious).slice(0, 2).sort((x, y) => y.cost - x.cost)];

function journey(): DecisionProblem {
  // half the time the two nodes are joined directly and a way round is shorter
  const direct = Math.random() < 0.5;
  for (;;) {
    const net = network();
    const pool = journeys(net).filter(j => j.direct === direct);
    if (!pool.length) continue;
    const j = choose(pool);
    const steps: SolveStep[] = rivals(j).map((r, i) => ({ phase: i ? "Try another" : "Try the obvious route", caption: `${costed(net, r)}`, edgeStates: marks(links(r.path), "considering") }));
    steps.push({ phase: "Shortest route", caption: `${costed(net, j.best)}. Every other route is longer, so the least distance is ${j.best.cost} km.`, edgeStates: marks(links(j.best.path)) });
    return lesson(net, `The weights are distances in km. Find the shortest route from ${j.a} to ${j.b}, and its length.`, `${name(j.best)}, ${j.best.cost} km`, steps);
  }
}

function table(): DecisionProblem {
  for (;;) {
    const net = network();
    const pool = journeys(net);
    const beaten = pool.filter(j => j.direct);
    if (!beaten.length) continue;
    // no node ends more than two of the journeys, so the blanks are not all in one row
    const picked = [choose(beaten)];
    for (const j of shuffled(pool)) if (picked.length < 4 && !picked.includes(j) && [j.a, j.b].every(v => picked.filter(p => p.a === v || p.b === v).length < 2)) picked.push(j);
    if (picked.length < 3) continue;
    const tasks = picked.sort((x, y) => (x.a + x.b).localeCompare(y.a + y.b));
    const ids = net.nodes.map(v => v.id).sort();
    const full: DistanceTable["values"] = Object.fromEntries(ids.map(r => [r, Object.fromEntries(ids.map(c => [c, r === c ? null : routes(net, r, c)[0].cost]))]));
    const keys = (j: Journey) => [`${j.a}|${j.b}`, `${j.b}|${j.a}`];
    /** the table with the entries still to be found left empty and tinted */
    const state = (left: Journey[]): DistanceTable => {
      const values = structuredClone(full), blank = left.flatMap(keys);
      for (const j of left) values[j.a][j.b] = values[j.b][j.a] = null;
      return { values, blank, tint: blank };
    };
    const steps: SolveStep[] = tasks.flatMap((j, i) => {
      const compared = [...rivals(j), j.best].map(r => costed(net, r)).join("\n");
      const shortest = `Shortest: ${name(j.best)}, ${j.best.cost} km.`;
      const done = { edgeStates: marks(links(j.best.path)) };
      const cells = keys(j).map(k => { const [r, c] = k.split("|"); return { r, c, state: "highlight" as const }; });
      return [
        { phase: `${j.a}${j.b} · network`, focus: "network" as const, lookUp: true, caption: `${compared}\n${shortest}`, ...done, matrix: state(tasks.slice(i)) },
        { phase: `${j.a}${j.b} · table`, focus: "matrix" as const, caption: `Enter ${j.best.cost} for ${j.a}${j.b} and ${j.b}${j.a}.`,
          wide: { focus: "network" as const, caption: `${compared}\n${shortest}` }, ...done, matrix: state(tasks.slice(i + 1)), matrixCells: cells },
      ];
    });
    return lesson(net, "The weights are distances in km, and the table shows least distances. Fill in the blank cells, and give the route for each.",
      tasks.map(j => `${j.a}${j.b} = ${j.best.cost} km: ${name(j.best)}`).join("\n"), steps,
      { givenMatrix: state(tasks), matrixMode: "question", matrixByQuestion: true, writeRoom: true });
  }
}

export const leastQuestion = (level: number): DecisionProblem => (level === 1 ? journey() : table());

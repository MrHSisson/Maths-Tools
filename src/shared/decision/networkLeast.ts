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
const costed = (net: Network, r: Route) => r.path.length === 2 ? `${name(r)} = ${r.cost}` : `${name(r)} = ${r.path.slice(1).map((v, i) => weightOf(net, r.path[i], v)).join(" + ")} = ${r.cost}`;
/** The method a student uses by inspection. Take the obvious route as the one to beat, then leave the start by its shortest arc first and keep taking the shortest
 *  arc onwards, dropping a path the moment its total is no longer under the best so far. One step for each arc out of the start. */
export function search(net: Network, j: Journey): { steps: SolveStep[]; lines: number; best: Route } {
  let best = j.obvious, lines = 0;
  const steps: SolveStep[] = [{ phase: "A route to beat", caption: `${j.direct ? `${name(j.obvious)} direct = ${j.obvious.cost}` : costed(net, j.obvious)}. Any path that gets to ${j.obvious.cost} km without being shorter can stop.`, edgeStates: marks(links(j.obvious.path)) }];
  const onwards = (path: string[]) => net.nodes.map(v => ({ v: v.id, w: weightOf(net, path[path.length - 1], v.id) }))
    .filter((x): x is { v: string; w: number } => x.w !== undefined && !path.includes(x.v)).sort((x, y) => x.w - y.w);
  let tried: string[] = [], said: string[] = [];
  /** follow one arc onwards; false once it is too long, when every later (longer) arc from the same node is too */
  const take = (path: string[], cost: number, { v, w }: { v: string; w: number }): boolean => {
    const next = [...path, v], total = cost + w, route: Route = { path: next, cost: total };
    tried.push(...links(next));
    if (total >= best.cost) {
      said.push(next.join() === best.path.join() ? `${name(route)} is the route we have.` : `${costed(net, route)}: not under ${best.cost}, stop.`);
      return false;
    }
    if (v === j.b) { best = route; said.push(`${costed(net, route)}: shortest so far.`); return true; }
    const more = onwards(next);
    if (!more.length) said.push(`${costed(net, route)}: dead end.`);
    for (const m of more) if (!take(next, total, m)) break;
    return true;
  };
  for (const first of onwards([j.a])) {
    tried = []; said = [];
    const on = take([j.a], 0, first);
    lines += said.length;
    steps.push({ phase: `Out along ${j.a}${first.v}`, caption: said.join("\n"), edgeStates: { ...marks(tried, "considering"), ...marks(links(best.path)) } });
    if (!on) break;
  }
  steps.push({ phase: "Shortest route", caption: `Every other way out is too long, so the least distance is ${best.cost} km: ${name(best)}.`, edgeStates: marks(links(best.path)) });
  return { steps, lines, best };
}

function journey(): DecisionProblem {
  // half the time the two nodes are joined directly and a way round is shorter
  const direct = Math.random() < 0.5;
  for (;;) {
    const net = network();
    const pool = journeys(net).filter(j => j.direct === direct);
    if (!pool.length) continue;
    const j = choose(pool);
    const found = search(net, j);
    // a search short enough to follow on the board
    if (found.lines > 8) continue;
    return lesson(net, `The weights are distances in km. Find the shortest route from ${j.a} to ${j.b}, and its length.`, `${name(found.best)}, ${found.best.cost} km`, found.steps);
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
      // practice: the method was shown at Level 1, so each pair is just its shortest route
      const shortest = `${costed(net, j.best)} km.`;
      const done = { edgeStates: marks(links(j.best.path)) };
      const cells = keys(j).map(k => { const [r, c] = k.split("|"); return { r, c, state: "highlight" as const }; });
      return [
        { phase: `${j.a}${j.b} · network`, focus: "network" as const, lookUp: true, caption: shortest, ...done, matrix: state(tasks.slice(i)) },
        { phase: `${j.a}${j.b} · table`, focus: "matrix" as const, caption: `Enter ${j.best.cost} for ${j.a}${j.b} and ${j.b}${j.a}.`,
          wide: { focus: "network" as const, caption: shortest }, ...done, matrix: state(tasks.slice(i + 1)), matrixCells: cells },
      ];
    });
    return lesson(net, "The weights are distances in km, and the table shows least distances. Fill in the blank cells, and give the route for each.",
      tasks.map(j => `${j.a}${j.b} = ${j.best.cost} km: ${name(j.best)}`).join("\n"), steps,
      { givenMatrix: state(tasks), matrixMode: "question", matrixByQuestion: true, writeRoom: true });
  }
}

export const leastQuestion = (level: number): DecisionProblem => (level === 1 ? journey() : table());

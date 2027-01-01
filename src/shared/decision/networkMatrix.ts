// DB1 representations (Network Fundamentals): a network as a diagram and as a table of direct distances.
// L1 converts one way or the other; L2 completes a part-drawn network and a part-filled table from each other; L3 is L1 with directed arcs (From / To).
import { sampleBankGraph } from "./graphBank";
import { marks, lesson } from "./networkSkills";
import type { DecisionProblem, DistanceTable, GEdge, Network, SolveStep } from "./types";

const int = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));
const shuffled = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = int(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const list = (a: string[]) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
/** a small (3–5 node) or large (6–8 node) network */
function network(large: boolean, directed: boolean): Network {
  const size = large ? int(6, 8) : int(3, 5);
  let net: Network;
  if (size === 3) {
    const nodes = [{ id: "A", x: 120, y: 340 }, { id: "B", x: 400, y: 90 + int(0, 60) }, { id: "C", x: 660, y: 300 + int(0, 80) }];
    const pairs = shuffled([["A", "B"], ["A", "C"], ["B", "C"]]).slice(0, int(2, 3));
    net = { nodes, edges: pairs.map(([from, to]) => ({ id: from + to, from, to, weight: 0 })).sort((a, b) => a.id.localeCompare(b.id)) };
  } else {
    // most of the optional arcs are kept, so the table is not mostly dashes
    net = sampleBankGraph({ use: size < 6 ? "tspPractical" : "routeInspection", size, optionalChance: 0.85 });
  }
  const edges: GEdge[] = net.edges.map(e => {
    const weight = int(2, 20);
    if (!directed || Math.random() < 0.5) return { ...e, weight };
    return { ...e, weight, from: e.to, to: e.from, labelAt: e.labelAt === undefined ? undefined : 1 - e.labelAt };
  });
  if (!directed) return { nodes: net.nodes, edges };
  // some pairs are joined both ways, each way with its own distance, so A to B and B to A are different cells
  const twins = shuffled(edges).slice(0, size < 6 ? 1 : int(2, 3)).map(e => {
    let weight = int(2, 20);
    while (weight === e.weight) weight = int(2, 20);
    return { id: `${e.id}r`, from: e.to, to: e.from, weight };
  });
  return { nodes: net.nodes, edges: [...edges, ...twins], directed: true };
}

/** the table of a set of arcs; a pair with no arc is null (a dash), and `blank` cells are left empty */
function table(net: Network, edges: GEdge[], blank: string[] = []): DistanceTable {
  const ids = net.nodes.map(v => v.id).sort();
  const values: DistanceTable["values"] = Object.fromEntries(ids.map(r => [r, Object.fromEntries(ids.map(c => [c, null]))]));
  for (const e of edges) { values[e.from][e.to] = e.weight; if (!net.directed) values[e.to][e.from] = e.weight; }
  return { values, blank };
}
const cells = (net: Network, e: GEdge) => net.directed ? [`${e.from}|${e.to}`] : [`${e.from}|${e.to}`, `${e.to}|${e.from}`];
const highlight = (keys: string[]) => keys.map(k => { const [r, c] = k.split("|"); return { r, c, state: "highlight" as const }; });
const name = (net: Network, e: GEdge) => net.directed ? `${e.from}→${e.to}` : e.id;

/** L1 and L3: the whole conversion, one row of the table at a time */
function convert(net: Network, draw: boolean): DecisionProblem {
  const ids = net.nodes.map(v => v.id).sort();
  const full = table(net, net.edges);
  const filled = new Set<string>();
  const drawn: GEdge[] = [];
  const empty = () => ids.flatMap(r => ids.filter(c => c !== r && !filled.has(`${r}|${c}`)).map(c => `${r}|${c}`));
  const empty0 = empty();
  const steps: SolveStep[] = [];
  for (const r of ids) {
    // the cells this row settles: its own row, and for a two-way network the matching column
    const pairs = ids.filter(c => c !== r && !filled.has(`${r}|${c}`));
    if (!pairs.length) continue;
    const arcs = pairs.map(c => net.edges.find(e => net.directed ? e.from === r && e.to === c : e.id === [r, c].sort().join(""))).filter((e): e is GEdge => !!e);
    const none = pairs.filter(c => !arcs.some(e => e.to === c || (!net.directed && e.from === c)));
    const keys = pairs.flatMap(c => net.directed ? [`${r}|${c}`] : [`${r}|${c}`, `${c}|${r}`]);
    const before = empty(), drawnBefore = [...drawn];
    keys.forEach(k => filled.add(k));
    drawn.push(...arcs);
    const found = arcs.map(e => `${e.from === r ? e.to : e.from} (${e.weight})`);
    const joins = arcs.length ? (net.directed ? `Arcs from ${r} go to ${list(found)}.` : `${r} joins ${list(found)}.`) : (net.directed ? `No arcs leave ${r}.` : `${r} has no new arcs.`);
    const dashes = none.length ? `Dash for ${list(none)}.` : "";
    const row = (net.directed ? "From " : "Row ") + r;
    const ids2 = arcs.map(e => e.id);
    if (draw) {
      steps.push({ phase: `${row} · table`, focus: "matrix", lookUp: arcs.length > 0, caption: arcs.length ? `Read the table: ${joins}` : `${joins} Nothing to draw.`,
        network: { ...net, edges: drawnBefore }, edgeStates: {}, matrix: full, matrixCells: highlight(keys) });
      if (arcs.length) steps.push({ phase: `${row} · network`, focus: "network", caption: net.directed ? `Draw each with its arrow from ${r}.` : "Draw each arc once.",
        wide: { focus: "network", caption: `${joins} ${net.directed ? "Draw each with its arrow." : "Draw each once."}` },
        network: { ...net, edges: [...drawn] }, edgeStates: marks(ids2), matrix: full, matrixCells: highlight(keys) });
    } else {
      if (arcs.length) steps.push({ phase: `${row} · network`, focus: "network", lookUp: true, caption: `Read the network: ${joins}`,
        edgeStates: marks(ids2), matrix: table(net, drawnBefore, before), matrixCells: [] });
      const enter = !arcs.length ? joins : net.directed ? `Enter them along row ${r}.` : `Enter them in row ${r} and column ${r}.`;
      steps.push({ phase: `${row} · table`, focus: "matrix", caption: [enter, dashes].filter(Boolean).join(" "),
        wide: { focus: "matrix", caption: [joins, dashes].filter(Boolean).join(" ") },
        edgeStates: marks(ids2), matrix: table(net, drawn, empty()), matrixCells: highlight(keys) });
    }
  }
  const m = net.edges.length;
  steps.push({
    phase: "Check",
    caption: net.directed ? `${m} arcs give ${m} numbers. Each arrow is read from its row to its column, so A to B and B to A are different cells.` : `${m} arcs give ${2 * m} numbers, because each arc is read in both directions. The table is symmetrical.`,
    matrix: full, edgeStates: {},
  });
  // the laptop shows both pictures: the one being built stays large all the way through
  for (const s of steps) s.wide ??= { focus: draw ? "network" : "matrix", caption: s.caption };
  const what = net.directed ? "directed network" : "network";
  const prompt = draw
    ? (net.directed ? "Draw the directed network shown by this table of direct distances in km. Rows are From and columns are To. A dash means no direct arc." : "Draw the network shown by this table of direct distances in km. A dash means no direct arc.")
    : (net.directed ? "Complete the table of direct distances in km for this directed network. Use a dash where there is no direct arc." : "Complete the table of direct distances in km for this network. Use a dash where there is no direct arc.");
  return lesson(net, prompt, draw ? `The ${what} with these ${m} arcs.` : `The completed table: ${m} arcs, ${net.directed ? m : 2 * m} numbers.`, steps,
    // either way the table stands with the question: filled to draw from, or empty to complete
    { vertexOnlyQuestion: draw, matrixMode: "question", matrixByQuestion: true, givenMatrix: draw ? undefined : table(net, [], empty0) });
}

/** L2: each arc is in the diagram, the table or both; the student completes one from the other */
function complete(net: Network): DecisionProblem {
  const order = shuffled(net.edges);
  const each = Math.max(1, Math.floor(order.length * 0.35));
  const onlyTable = order.slice(0, each), onlyDiagram = order.slice(each, 2 * each), both = order.slice(2 * each);
  const sorted = (a: GEdge[]) => [...a].sort((x, y) => x.id.localeCompare(y.id));
  const blank = onlyDiagram.flatMap(e => cells(net, e));
  // tinted in the table: the cells to fill, and the values whose arcs are still to be drawn
  const given = { ...table(net, [...both, ...onlyTable], blank), tint: [...blank, ...onlyTable.flatMap(e => cells(net, e))] };
  const full = table(net, net.edges);
  const withWeights = (a: GEdge[]) => sorted(a).map(e => `${name(net, e)} ${e.weight}`).join(", ");
  const tableKeys = onlyTable.flatMap(e => cells(net, e)), tableIds = onlyTable.map(e => e.id), diagramIds = onlyDiagram.map(e => e.id);
  const partDrawn: Network = { nodes: net.nodes, edges: net.edges.filter(e => !onlyTable.includes(e)) };
  const steps: SolveStep[] = [
    { phase: "Missing arcs · table", focus: "matrix", lookUp: true, caption: `The table has ${withWeights(onlyTable)}, which the diagram does not.`, network: partDrawn, edgeStates: {}, matrix: given, matrixCells: highlight(tableKeys) },
    { phase: "Missing arcs · network", focus: "network", caption: "Draw them on the diagram.", wide: { focus: "network", caption: `The table has ${withWeights(onlyTable)}, which the diagram does not. Draw them.` }, network: net, edgeStates: marks(tableIds), matrix: given, matrixCells: highlight(tableKeys) },
    { phase: "Missing values · network", focus: "network", lookUp: true, caption: `The diagram has ${withWeights(onlyDiagram)}, where the table is blank.`, network: net, edgeStates: marks(diagramIds), matrix: given },
    { phase: "Missing values · table", focus: "matrix", caption: "Enter each in both directions.", wide: { focus: "network", caption: `The diagram has ${withWeights(onlyDiagram)}, where the table is blank. Enter each in both directions.` }, network: net, edgeStates: marks(diagramIds), matrix: full, matrixCells: highlight(blank) },
    { phase: "Check", caption: `Both now show the same ${net.edges.length} arcs. Green marks what was added.`, wide: { focus: "network", caption: `Both now show the same ${net.edges.length} arcs. Green marks what was added.` }, network: net, edgeStates: marks(tableIds), matrix: full, matrixCells: highlight(blank) },
  ];
  return lesson(net, "The diagram and the table of direct distances in km show the same network, but each is incomplete. Add the missing arcs to the diagram and fill in the blank cells. A dash means no direct arc.",
    `Draw ${withWeights(onlyTable)}.\nEnter ${withWeights(onlyDiagram)}.`, steps,
    { givenMatrix: given, matrixMode: "question", matrixByQuestion: true, questionNetwork: { nodes: net.nodes, edges: net.edges.filter(e => !onlyTable.includes(e)) } });
}

export function matrixQuestion(level: number, options: Record<string, string>): DecisionProblem {
  const net = network(options.size !== "small", level === 3);
  if (level === 2) return complete(net);
  return convert(net, options.direction === "draw" || (options.direction !== "read" && Math.random() < 0.5));
}

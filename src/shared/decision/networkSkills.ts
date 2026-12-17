import { sampleBankGraph } from "./graphBank";
import { leastDistances } from "./tsp";
import { generateTsp, pairsToComplete } from "./tspGenerate";
import { solveTsp } from "./tspSolve";
import type { DecisionProblem, GenerateContext, Network, SolveStep, DistanceTable } from "./types";

export const choose = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];
export const levelOf = (level: number) => level === 1 ? 1 : level === 2 ? 2 : 3;
export const marks = (ids: string[], state: "tree" | "considering" | "added" | "rejected" = "tree") =>
  Object.fromEntries(ids.map(id => [id, state]));
export const links = (path: string[]) => path.slice(1).map((v,i) => [path[i],v].sort().join(""));
export const lesson = (network: Network, prompt: string, text: string, teachingSteps: SolveStep[], extra: Partial<DecisionProblem> = {}): DecisionProblem =>
  ({ network, prompt, answer: { text }, teachingSteps, matrixMode: "off", ...extra });
export const solveLesson = (problem: DecisionProblem) => problem.teachingSteps!;

function conversion(network: Network, reverse: boolean, unit: string) {
  const { ids, direct } = leastDistances(network);
  const steps: SolveStep[] = [];
  const values: DistanceTable["values"] = Object.fromEntries(ids.map(r => [r, Object.fromEntries(ids.map(c => [c,null]))]));
  const seen: Network["edges"] = [];
  for (const r of ids) {
    const row = network.edges.filter(e => e.from === r);
    if (!row.length) continue;
    for (const e of row) {
      values[r][e.to] = values[e.to][r] = e.weight;
      seen.push(e);
    }
    const items = row.map(e => e.id + " = " + e.weight).join(", ");
    steps.push({
      phase: "Row " + r,
      caption: (reverse ? "Draw each new direct link once. " : "Enter each direct weight in both directions. ") + items + ".",
      network: reverse ? { nodes: network.nodes, edges: [...seen] } : undefined,
      edgeStates: marks(row.map(e => e.id)),
      matrix: { values: reverse ? direct : structuredClone(values) },
      matrixCells: row.flatMap(e => [{ r, c:e.to, state:"highlight" as const }, {r:e.to,c:r,state:"highlight" as const}]),
    });
  }
  steps.push({ phase:"Check", caption:`The matrix is symmetric. Its ${seen.length * 2} numerical entries represent ${seen.length} two-way arcs. A dash off the diagonal means no direct arc.`, matrix:{values:direct}, edgeStates:{} });
  return lesson(network, reverse ? `Draw the network from this matrix of direct distances in ${unit}. A dash means no direct link.` :
    `Construct the matrix of direct distances in ${unit}, using alphabetical order. Use a dash for missing arcs and the diagonal.`,
    `${seen.length} two-way links. Each weight occurs in the two corresponding cells.`, steps,
    { vertexOnlyQuestion:reverse, matrixMode:reverse ? "question" : "working" });
}

export function fundamentals(level: number, ctx?: GenerateContext): DecisionProblem {
  const lv = levelOf(level);
  const o = ctx?.options ?? {};
  if (ctx?.subTool === "least") {
    const p = generateTsp(lv,"tspTable",{starts:1,setting:"plain",weights:lv===3?"breaks":"holds"});
    const net = p.network!;
    const ld = leastDistances(net);
    const pairs = pairsToComplete(ld);
    if (lv===3) {
      const steps = solveTsp(p);
      return lesson(net, "Construct the complete table of least distances. Check whether any direct road can be improved by travelling via another node. Show the routes for changed entries.",
        p.answer.text, steps.slice(0,steps.findIndex(s=>s.phase==="Table complete")+1), {matrixMode:"working"});
    }
    const tasks = lv===1 ? [choose(pairs)] : pairs.slice(0,2);
    const values = structuredClone(ld.dist) as DistanceTable["values"];
    for (const [a,b] of tasks) values[a][b]=values[b][a]=null;
    const givenMatrix = lv===2 ? {values:structuredClone(values)} : undefined;
    const steps: SolveStep[] = [];
    const answers = tasks.map(([a,b]) => {
      const path = ld.path[a][b];
      const weights = path.slice(1).map((v,i) => ld.direct[path[i]][v]);
      const answer = `${path.join("–")} = ${ld.dist[a][b]}`;
      const neighbours = net.edges.filter(e=>e.from===a || e.to===a);
      steps.push({phase:"Compare first links",caption:`From ${a}, the possible first arcs are ${neighbours.map(e=>e.id+" ("+e.weight+")").join(", ")}. Compare the full cost to reach ${b}.`,
        edgeStates:marks(neighbours.map(e=>e.id),"considering"), matrix:lv===2 ? {values:structuredClone(values)} : undefined});
      values[a][b]=values[b][a]=ld.dist[a][b];
      steps.push({phase:"Least distance",caption:`${path.join("–")} costs ${weights.join(" + ")} = ${ld.dist[a][b]}. The reverse journey costs the same.`,
        edgeStates:marks(links(path)),matrix:lv===2 ? {values:structuredClone(values)} : undefined,
        matrixCells:[{r:a,c:b,state:"highlight"},{r:b,c:a,state:"highlight"}]});
      return answer;
    });
    return lesson(net,lv===1 ? `Find the shortest route from ${tasks[0][0]} to ${tasks[0][1]} and give its length.` :
      "Complete the missing off-diagonal entries in the least-distance table. Give a route for each pair.",answers.join(". "),steps,
      { givenMatrix, matrixMode:lv===2?"question":"off" });
  }
  const n = o.size==="small" ? 4 : o.size==="large" ? 7 : lv+3;
  const network = n===4 ? sampleBankGraph({ use:"tspPractical", size:4 }) : sampleBankGraph({use:"mst",size:n});
  const unit = o.format==="metres" ? "metres" : "km";
  network.edges.forEach((e,i) => e.weight = (i+3+Math.floor(Math.random()*12)) * (unit==="metres" ? 15 : o.format==="decimal" || ((!o.format || o.format==="auto") && lv===3) ? .5 : 1));
  if (ctx?.subTool==="matrix") {
    const reverse = o.direction==="draw" || (o.direction!=="read" && Math.random()<.5);
    return conversion(network,reverse,unit);
  }
  const e = choose(network.edges);
  const a = choose([e.from,e.to]);
  const incident = network.edges.filter(x=>x.from===a || x.to===a);
  const total = incident.reduce((t,x)=>t+x.weight,0);
  const steps: SolveStep[] = [{ phase:"Nodes and arcs", caption:`A node represents a village. Arc ${e.id} directly joins ${e.from} and ${e.to}. Its weight, ${e.weight} ${unit}, is the road length.`,edgeStates:marks([e.id]),nodeRoles:{[e.from]:"current",[e.to]:"current"} }];
  if (lv===1) return lesson(network,`Dots represent villages and weights are distances in ${unit}. Name the endpoints of arc ${e.id} and interpret its weight.`,`${e.from} and ${e.to}, ${e.weight} ${unit} apart by this road.`,steps);
  steps.push({phase:"Incident arcs",caption:`The arcs meeting ${a} are ${incident.map(x=>x.id).join(", ")}. Count each once to find degree ${incident.length}.`,edgeStates:marks(incident.map(x=>x.id)),nodeStates:{[a]:String(incident.length)}});
  if(lv===3) steps.push({phase:"Interpret weights",caption:`Degree counts links. To find the road length, sum the weights instead. ${incident.map(x=>x.weight).join(" + ")} = ${total} ${unit}.`,edgeStates:marks(incident.map(x=>x.id))});
  return lesson(network,`The nodes represent villages. List the roads meeting ${a} and give its degree.`+(lv===3 ? ` A council resurfaces these roads once each. Find the total length in ${unit}.`:""),
    incident.map(x=>x.id).join(", ")+`. Degree ${incident.length}.`+(lv===3?` Total ${total} ${unit}.`:""),steps);
}

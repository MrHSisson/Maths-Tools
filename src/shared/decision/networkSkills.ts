import { matrixQuestion } from "./networkMatrix";
import { terminology } from "./networkTerms";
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
    const givenMatrix = lv===2 ? {values:structuredClone(values), blank:tasks.flatMap(([a,b])=>[`${a}|${b}`,`${b}|${a}`])} : undefined;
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
  return ctx?.subTool === "matrix" ? matrixQuestion(lv, o) : terminology(lv);
}

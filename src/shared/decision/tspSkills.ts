import { choose, lesson, levelOf, links, marks } from "./networkSkills";
import { leastDistances } from "./tsp";
import { expandRoute, generateTsp, pairsToComplete } from "./tspGenerate";
import { solveTsp } from "./tspSolve";
import type { DecisionProblem, SolveStep } from "./types";

const settings = { starts:1, setting:"plain" } as const;

export function cycles(level:number):DecisionProblem {
  const net = generateTsp(levelOf(level), "tspTable", settings).network!;
  const ld = leastDistances(net);
  const start = choose(ld.ids);
  function find(path:string[]):string[] | undefined {
    const last = path[path.length-1];
    if(path.length === ld.ids.length) return ld.direct[last][start] != null ? [...path,start] : undefined;
    for(const v of ld.ids) {
      if(path.includes(v) || ld.direct[last][v] == null) continue;
      const result = find([...path,v]);
      if(result) return result;
    }
  }
  const cycle = find([start]);
  const [a,b] = pairsToComplete(ld)[0];
  const order = [a,b,...ld.ids.filter(v=>v!==a && v!==b),a];
  const walk = expandRoute(ld,order);
  const construct = level===2 && cycle;
  const route = cycle && (construct || (level===1 && Math.random()<0.5)) ? cycle : walk;
  const repeated = route.slice(0,-1).filter((v,i)=>route.indexOf(v)!==i);
  const prompt = construct ? "Construct a Hamiltonian cycle starting at "+start+". Explain how you checked it."
    : "Is "+route.join("–")+" a Hamiltonian cycle? Justify your answer."+
      (level===3 ? " Could it serve as a practical delivery tour? Give its length." : "");
  const length = route.slice(1).reduce((s,v,i)=>s+ld.direct[route[i]][v]!,0);
  const verdict = repeated.length ? "No. Before closing the walk we revisit "+[...new Set(repeated)].join(", ")+"."
    : "Yes. Each vertex occurs exactly once before returning to "+route[0]+".";
  const text = (construct ? "One cycle is "+route.join("–")+". " : "")+verdict+
    (level===3 ? " It is a feasible practical tour of length "+length+". Every destination is reached and passing through a vertex again is allowed." : "");
  return lesson(net,prompt,text,[
    {phase:"Trace",caption:"Follow adjacent vertices and reserve the starting vertex for the final return. "+route.join("–"),edgeStates:marks(links(route))},
    {phase:"Check",caption:"Omit the final return when counting visits. "+verdict,edgeStates:marks(links(route))},
    ...(level===3 ? [{phase:"Road distance",caption:route.slice(1).map((v,i)=>ld.direct[route[i]][v]).join(" + ")+" = "+length+". Count repeated roads on every traversal.",edgeStates:marks(links(route))}] : []),
  ]);
}

export function practicalTour(level:number):DecisionProblem {
  const lv = levelOf(level);
  const p = generateTsp(lv, lv===1 ? "tspTable" : lv===2 ? "tspNN" : "tspBounds", settings);
  const net = p.network!, ld = leastDistances(net);
  const [a,b] = pairsToComplete(ld)[0];
  const order = p.answer.tour ?? [a,b,...ld.ids.filter(v=>v!==a && v!==b),a];
  const route = expandRoute(ld,order);
  const steps:SolveStep[] = lv===1 ? [] : solveTsp(p);
  let total = 0;
  for(const [i,v] of order.slice(1).entries()){
    const u = order[i], path = ld.path[u][v];
    total += ld.dist[u][v];
    if(lv===1) steps.push({phase:"Leg "+(i+1),caption:path.join("–")+" takes "+ld.dist[u][v]+" minutes. Running total "+total+".",edgeStates:marks(links(path))});
  }
  const roads = "Drive "+route.join("–")+" in "+total+" minutes.";
  steps.push({phase:"Actual roads",network:net,caption:roads+" A table entry represents a shortest journey, which may use several roads.",edgeStates:marks(links(route))});
  if(lv===1) return lesson(net,"Road times are in minutes. Follow the stop order "+order.join("–")+" using the quickest route for each leg. Give the actual drive and its time. Passing a stop early is allowed.",roads,steps);
  const service = choose([4,5,8,10]), extra = service*(ld.ids.length-1);
  const interval = lv===3 ? " With service, "+(p.bounds!.lower!+extra)+" ≤ minimum total time ≤ "+(total+extra)+" minutes." : "";
  if(lv===3) steps.push({edgeStates:{},phase:"Service",network:net,caption:"Add "+(ld.ids.length-1)+" × "+service+" = "+extra+" minutes to both bounds. Each delivery is made once, even on repeated visits."+interval});
  return {...p, teachingSteps:steps, prompt:"Road weights are minutes. "+p.prompt+" Trace the resulting tour on the roads."+
    (lv===3 ? " Each stop except depot "+p.start+" needs "+service+" minutes of service once. Bound the minimum total time including service." : ""),
    answer:{...p.answer,text:p.answer.text+" "+roads+interval}};
}

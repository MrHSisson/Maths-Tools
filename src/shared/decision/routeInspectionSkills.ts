import { choose, lesson, links, marks } from "./networkSkills";
import { eulerRoute, generateRouteNetwork, inspectRoute, oddVertices } from "./routeInspection";
import { sampleBankGraph } from "./graphBank";
import type { Network, SolveStep } from "./types";

// A simple circuit with extra junctions is a first chance to trace a walk
// before using repeated roads. The bank's optional spokes can also form a figure eight.
function evenNetwork() {
  for(let i=0;i<150;i++){
    const net=sampleBankGraph({use:"routeInspection",size:[5,6]});
    if(oddVertices(net).length)continue;
    net.edges.forEach(e=>e.weight=2+Math.floor(Math.random()*10));
    return net;
  }
  const net=sampleBankGraph({ids:["pentagon-chords"],optionalChance:0});
  net.edges.forEach((e,i)=>e.weight=i+2);
  return net;
}

export function traversal(level:1|2|3) {
  const net=level===1?evenNetwork():generateRouteNetwork(level,"routeClosed",level===2?"two":"four").network;
  const run=inspectRoute(net);
  const start=choose(net.nodes).id;
  const walk=eulerRoute(net,run.repeated,start);
  const copies=run.repeated.flatMap(links);
  const steps:SolveStep[]=[{
    phase:"Check degrees",caption:run.odd.length?`Odd nodes: ${run.odd.join(", ")}. Pair them so every arrival can be matched by a departure.`:"Every degree is even. A closed trail using every arc once exists.",
    nodeStates:Object.fromEntries(net.nodes.map(v=>[v.id,String(run.degrees[v.id])])),edgeStates:{},
  }];
  for(const pairing of run.pairings) steps.push({
    phase:"Compare repeats",caption:pairing.pairs.map(([a,b],i)=>run.shortest.path(a,b).join("–")+" ("+pairing.lengths[i]+")").join(" + ")+" = "+pairing.total,
    edgeStates:marks(pairing.pairs.flatMap(([a,b])=>links(run.shortest.path(a,b))),"considering"),
  });
  if(copies.length) steps.push({phase:"Duplicate roads",caption:`Repeat ${copies.join(", ")} for the least extra cost of ${run.extra}. Use each copy once.`,edgeStates:marks(copies,"added"),copies});
  const used:string[]=[];
  let total=0;
  for(const [i,id] of links(walk).entries()){
    const e=net.edges.find(edge=>edge.id===id)!;
    total+=e.weight;
    const repeat=used.includes(id);
    used.push(id);
    steps.push({phase:`Move ${i+1} of ${walk.length-1}`,caption:`${walk[i]} → ${walk[i+1]}. ${repeat?"Use the extra copy of":"Traverse"} ${id} for ${e.weight}.`,
      edgeStates:{...marks(used),[id]:repeat?"added":"considering"},nodeRoles:{[walk[i+1]]:"current"},copies,
      route:walk.slice(0,i+2),runningTotal:total,totalLabel:"Distance"});
  }
  steps.push({phase:"Check the circuit",caption:`All ${net.edges.length} arcs are covered. Return to ${start} with total ${run.totalWeight} + ${run.extra} = ${total}.`,edgeStates:{...marks(used),...marks(copies,"added")},route:walk,copies,runningTotal:total});
  return lesson(net,`Write down a shortest closed walk from ${start} covering every arc. Show any repeated arcs and give its length.`,`One walk is ${walk.join("–")}. Length ${total}.`,steps);
}

function openExample(net:Network, start:string, finishes:string[]) {
  const options=finishes.map(end=>inspectRoute(net,{start,end})).sort((a,b)=>a.extra-b.extra);
  const run=options[0], end=run.ends!.end;
  const steps:SolveStep[]=[{phase:"Set the target",caption:`Initially odd: ${run.odd.join(", ")}. Only the two endpoints should be odd at the end. Toggle each endpoint in the odd list.`,edgeStates:{},nodeStates:Object.fromEntries(net.nodes.map(v=>[v.id,String(run.degrees[v.id])]))}];
  for (const r of options) {
    steps.push({phase:"Finish at "+r.ends!.end,caption:`Pair ${r.toPair.join(", ")}. Repeat ${r.repeated.map(path=>path.join("–")).join(" and ")} for ${r.extra} extra.`,
      edgeStates:marks(r.repeated.flatMap(links),"added"),nodeRoles:{[start]:"current",[r.ends!.end]:"current"}});
  }
  const path=eulerRoute(net,run.repeated,start);
  steps.push({phase:"Minimum length",caption:`Finish at ${end}. Total = ${run.totalWeight} + ${run.extra} = ${run.routeLength}. Every other node now has even degree.`,
    route:path,edgeStates:marks(run.repeated.flatMap(links),"added"),copies:run.repeated.flatMap(links),runningTotal:run.routeLength});
  const task=finishes.length===1?`finish at ${end}`:`choose the best finish from ${finishes.join(", ")}`;
  return lesson(net,`Start at ${start} and ${task}. Find the shortest walk covering every arc and state which arcs are repeated.`,
    `Finish at ${end}. Repeat ${run.repeated.map(x=>x.join("–")).join(" and ")}. Length ${run.routeLength}.`,steps,{route:{start,end}});
}

export function endpoints(level:1|2|3, compare:boolean) {
  const { network,run }=generateRouteNetwork(level,"routeClosed",compare?"four":"two");
  const start=choose(run.odd);
  const finishes=compare ? run.odd.filter(v=>v!==start) : [choose(network.nodes.filter(v=>!run.odd.includes(v.id))).id];
  return openExample(network,start,finishes);
}

import { kruskalTrace, treePath } from "./mst";
import { choose, lesson, links, marks } from "./networkSkills";
import type { GEdge, Network, SolveStep } from "./types";

const ids = (edges:GEdge[]) => edges.map(e=>e.id);
const list = (edges:GEdge[]) => ids(edges).join(", ");
const cost = (edges:GEdge[]) => edges.reduce((t,e)=>t+e.weight,0);
const sum = (edges:GEdge[]) => edges.map(e=>e.weight).join(" + ")+" = "+cost(edges);

// Every generated DB2 network contains a rejected edge. Adding it to the
// tree gives a cycle, so removing any original link on that cycle is safe.
export function treeSkill(network: Network, level:number, constrained:boolean) {
  const run = kruskalTrace(network);
  const extra = choose(run.entries.filter(x=>!x.accepted));
  const path = extra.cycle!;
  const cycle = links(path);
  const remove = choose(cycle);
  const add = extra.edge;
  const n = network.nodes.length;
  const count = n-1;
  const steps:SolveStep[] = [];
  if(constrained) {
    // Select a forbidden tree edge that can be bypassed. When both rules
    // apply, ban an edge on a *different* cycle where one exists.
    const required = level>1 ? add.id : undefined;
    const possible = run.tree.filter(e=>!cycle.includes(e.id) && treePath(network.edges.filter(x=>x!==e),e.from,e.to));
    const banned = level===2 ? undefined : level===3 && possible.length ? choose(possible).id : remove;
    const restrictions = [required && `Include ${required}`,banned && `do not use ${banned}`].filter(Boolean).join(" and ");
    const chosen:GEdge[] = required ? [add] : [];
    const states = () => ({...marks(banned?[banned]:[],"rejected"),...marks(ids(chosen))});
    steps.push({phase:"Apply restrictions",caption:(required?`Select ${required} first and include its cost of ${add.weight}. `:"")+(banned?`Exclude ${banned} throughout. `:"")+"Process the remaining links in increasing order.",edgeStates:states()});
    for(const e of run.sorted) {
      if(e.id===required || e.id===banned)continue;
      const joined = treePath(chosen,e.from,e.to);
      if(!joined)chosen.push(e);
      steps.push({phase:"Constrained Kruskal",caption:joined?`Reject ${e.id}. The path ${joined.join("–")} already joins its ends.`:`Add ${e.id} (${e.weight}). It joins separate components.`,edgeStates:{...states(),[e.id]:joined?"rejected":"tree"},runningTotal:cost(chosen)});
      if(chosen.length===count)break;
    }
    if(chosen.length!==count)throw new Error("Infeasible tree constraints");
    steps.push({phase:"Check the tree",caption:`${count} links connect all ${n} nodes and obey the restrictions. Total weight = ${sum(chosen)}.`,edgeStates:states(),runningTotal:cost(chosen)});
    return lesson(network,`Find the minimum spanning tree subject to these restrictions. ${restrictions[0].toUpperCase()+restrictions.slice(1)}. Give its weight.`,`${list(chosen)}. Total ${cost(chosen)}.`,steps,{answer:{edges:ids(chosen),value:cost(chosen),text:`${list(chosen)}. Total ${cost(chosen)}.`}});
  }
  const alternative = [...run.tree.filter(e=>e.id!==remove),add];
  if(level===1) {
    const valid = Math.random()<.5;
    const candidate = valid ? run.tree : [...run.tree,add];
    const result = valid ? "Yes. Every node is connected and there is no cycle." : `No. The cycle ${[...path,path[0]].join("–")} makes ${add.id} redundant.`;
    return lesson(network,`Do the links ${list(candidate)} form a spanning tree? Justify your decision.`,result,[
      {phase:"Count",caption:`A spanning tree on ${n} vertices has ${count} links. This selection has ${candidate.length}.`,edgeStates:marks(ids(candidate))},
      {phase:"Check connectivity and cycles",caption:result,edgeStates:{...marks(ids(candidate)),...marks(valid?[]:[...cycle,add.id],"rejected")}},
    ]);
  }
  if(level===2) {
    const selected:GEdge[]=[];
    for(const e of [add,...alternative.filter(x=>x!==add)]) {
      selected.push(e);
      steps.push({phase:"Join components",caption:`Include ${e.id}. Its ends are in different components. ${n-selected.length} component(s) remain.`,edgeStates:marks(ids(selected))});
    }
    steps.push({phase:"Check",caption:`All ${n} nodes are connected by ${count} arcs. This is one valid tree. No minimum was required.`,edgeStates:marks(ids(selected))});
    return lesson(network,`Construct any spanning tree containing ${add.id}. Explain why it is a tree.`,list(selected)+".",steps);
  }
  const first = Math.random()<.5 ? run.tree : alternative;
  const second = first===run.tree ? alternative : run.tree;
  [first,second].forEach((tree,i)=>steps.push({phase:"Tree "+(i+1),caption:`All ${n} nodes are connected with ${count} links. Weight = ${sum(tree)}.`,edgeStates:marks(ids(tree))}));
  const difference = cost(alternative)-run.total;
  steps.push({phase:"Compare",caption:`Exchanging ${add.id} for ${remove} saves ${difference}. Removing a link on the cycle keeps every node connected.`,edgeStates:{...marks(ids(run.tree)),[add.id]:"rejected"}});
  return lesson(network,`Compare proposed trees 1 (${list(first)}) and 2 (${list(second)}). Check that they span the network. Which is cheaper and by how much?`,`Tree ${first===run.tree?1:2} saves ${difference}.`,steps);
}

import { generateMstNetwork, kruskalTrace, treePath } from "./mst";
import { choose, lesson, levelOf, links, marks } from "./networkSkills";
import { inspectRoute } from "./routeInspection";
import { generateTsp } from "./tspGenerate";
import type { GenerateContext, Network } from "./types";

function deadline() {
  const p = generateTsp(2,"tspBounds",{starts:1,setting:"plain"});
  const lower = p.bounds!.lower!, upper = p.bounds!.upper!;
  const limit = choose([lower-1,Math.floor((lower+upper)/2),upper]);
  const text = limit<lower ? "Impossible. Even the lower bound exceeds the deadline."
    : limit>=upper ? "Feasible. The known tour fits, even if a faster tour exists."
    : "Undecided. The known tour is too slow but the lower bound allows a faster tour. Find a shorter tour or raise the lower bound.";
  return lesson(p.network!, "A courier must visit every site and return within "+limit+" minutes. Road times are fixed. A lower bound is "+lower+" minutes and a feasible tour takes "+upper+" minutes. Do these facts settle whether the deadline can be met?",text,[
    {edgeStates:{},phase:"Interpret",caption:"The minimum lies between "+lower+" and "+upper+" minutes. Only the upper bound comes with a guaranteed route."},
    {edgeStates:{},phase:"Compare",caption:"Compare "+limit+" with both ends of the interval. "+text},
  ]);
}

function modify(net:Network,level:number) {
  const old = kruskalTrace(net);
  const unused = net.edges.filter(e=>!old.tree.includes(e));
  const closed = choose(level===1 ? unused : old.tree.filter(e=>treePath(net.edges.filter(x=>x!==e),e.from,e.to)));
  const rise = choose(old.tree.filter(e=>e!==closed)), fee = choose([5,10,15]);
  const revised = {...net,edges:net.edges.filter(e=>e!==closed).map(e=>level===3 && e===rise ? {...e,weight:e.weight+fee} : e)};
  const next = kruskalTrace(revised);
  const change = next.total-old.total;
  const text = "Minimum £"+next.total+" ("+next.tree.map(e=>e.id).join(", ")+"). "+
    (change ? "The cost rises by £"+change+"." : "The cost is unchanged. A minimum tree still exists at the old price. Removing options or increasing weights cannot lower the minimum.");
  return lesson(net,"Connect every building by cable. Weights are installation costs in pounds. Before work starts "+closed.id+" becomes unavailable."+
    (level===3 ? " The quote for "+rise.id+" also rises by £"+fee+"." : "")+" Find the change in minimum cost and explain it.",text,[
    {phase:"Original plan",caption:"Accept the cheapest links that avoid cycles. "+old.tree.map(e=>e.id).join(", ")+" cost £"+old.total+".",edgeStates:marks(old.tree.map(e=>e.id))},
    {edgeStates:{},phase:"Revise",caption:"Remove "+closed.id+"."+(level===3 ? " Reprice "+rise.id+" at £"+(rise.weight+fee)+" and re-sort all available links." : level===1 ? " The chosen tree still connects every site." : " The tree splits. Find the cheapest available link between the two parts."),network:revised},
    {phase:"Compare",caption:text,network:revised,edgeStates:marks(next.tree.map(e=>e.id))},
  ]);
}

export function modelling(level:number,ctx?:GenerateContext) {
  const lv = levelOf(level);
  if(ctx?.subTool==="evaluate" && lv===3) return deadline();
  const {network:net} = generateMstNetwork(lv,"kruskal");
  if(ctx?.subTool==="modify") return modify(net,lv);
  const depot = choose(net.nodes).id;
  if(ctx?.subTool==="evaluate"){
    const delay = choose([2,3,5]), stops = net.nodes.length-1;
    const run = inspectRoute(net), actual = run.routeLength+delay*stops;
    const text = lv===1 ? "A single weight assumes equal travel times in both directions. Uphill travel may take longer. Measure each direction separately and use directed arcs."
      : "Underestimate of "+(actual-run.routeLength)+" minutes. Allow "+delay+" minutes per stop if the delay is shared equally. Check individual stop times on another run.";
    return lesson(net,lv===1 ? "Roads are steep. Each weight is a downhill cycling time in minutes. Explain a risk of using these weights for a round trip from "+depot+" and suggest a refinement."
      : "A patrol from "+depot+" covers every road and returns. The model predicts "+run.routeLength+" minutes. The same drive took "+actual+" minutes including one check at every site except the depot. Assuming driving times were correct, quantify the error and refine the model.",text,[
      {edgeStates:{},phase:"Assumption",caption:lv===1 ? "One undirected edge gives the same time whichever way it is used." : "The original weights cover driving only. There are "+stops+" checks. Divide the extra time by this count."},
      {edgeStates:{},phase:"Refinement",caption:text},
    ]);
  }
  if(lv===1){
    const [task,method,reason] = choose([
      ["lay the least cable connecting all sites","Minimum spanning tree","A connected network suffices. Removing a cycle saves cable without losing connectivity."],
      ["inspect every road and return to base by the shortest route","Closed route inspection","Every edge must be covered. Repeating a road may be necessary to return."],
      ["deliver to every site and return to base by the shortest route","Practical travelling salesperson","Every vertex must be visited. Shortest journeys between sites can pass through other vertices."],
    ]);
    return lesson(net,"Weights are kilometres. Choose a network method to "+task+". Explain your choice.",method+". "+reason,[
      {edgeStates:{},phase:"Objective",caption:reason},{edgeStates:{},phase:"Method",caption:method+"."},
    ]);
  }
  const cable = Math.random()<0.5;
  const tree = kruskalTrace(net), run = inspectRoute(net);
  const minimum = cable ? tree.total : run.routeLength;
  const rate = choose([2,3,4]), limit = minimum*rate+choose([-5,0,5]);
  const unit = cable ? "pounds" : "minutes";
  const task = cable ? "Connect all sites using the least cable." : "Inspect every road and return to "+depot+" by the shortest route.";
  const reason = cable ? "Minimise connected length using a spanning tree. Add links in increasing order, skipping cycles."
    : "Use closed route inspection. Pair odd vertices by shortest paths and duplicate "+(run.repeated.map(r=>r.join("–")).join(", ")||"no roads")+".";
  const text = (cable ? tree.tree.map(e=>e.id).join(", ") : run.totalWeight+" + "+run.extra)+" gives "+minimum+" km."+
    (lv===3 ? " "+minimum+" × "+rate+" = "+minimum*rate+" "+unit+", "+(minimum*rate<=limit ? "within" : "over")+" the limit." : "");
  return lesson(net,"Weights are kilometres. "+task+" Choose a method and find the minimum length."+
    (lv===3 ? " At "+rate+" "+unit+" per km, is a limit of "+limit+" "+unit+" enough?" : ""),text,[
    {phase:"Model",caption:reason,edgeStates:marks(cable ? tree.tree.map(e=>e.id) : run.repeated.flatMap(links))},
    {edgeStates:{},phase:"Interpret",caption:text},
  ]);
}

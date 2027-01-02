import { it, expect } from "vitest";
import { fundamentals, solveLesson } from "../shared/decision/networkSkills";
import { generateFromSeed } from "../shared/seededGenerate";

for(const level of [1,2,3]) it("DB1 conversions and distances L"+level,()=>{
  for(const subTool of level===3?["terms"]:["terms","least"]) for(let seed=1;seed<=12;seed++){
    const p=generateFromSeed(seed,()=>fundamentals(level,{subTool,options:{direction:seed%2?"draw":"read"}}));
    const net=p.network!, steps=solveLesson(p);
    expect(steps.length).toBeGreaterThan(0);
    expect(JSON.stringify(p)).not.toMatch(/undefined|NaN/);
    const end=steps[steps.length-1];
    if(subTool==="terms")continue;
    const ids=net.nodes.map(v=>v.id);
    const d=ids.map(a=>ids.map(b=>a===b?0:net.edges.find(e=>e.id===[a,b].sort().join(""))?.weight??Infinity));
    if(subTool==="least")for(const k of d.keys())for(const i of d.keys())for(const j of d.keys())d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    if(subTool==="least"&&level===1){
      const [a,b]=p.prompt.match(/from ([A-Z]) to ([A-Z])/)!.slice(1);
      expect(p.answer.text).toContain(`, ${d[ids.indexOf(a)][ids.indexOf(b)]} km`);
    } else for(const i of d.keys())for(const j of d.keys())if(i!==j)expect(end.matrix!.values[ids[i]][ids[j]]).toBe(isFinite(d[i][j])?d[i][j]:null);
  }
});

it("DB2 Changing the tree agrees with an independent Prim on the changed network",async()=>{
  const {__problem}=await import("../tools/Decision/MinimumSpanningTree");
  const {primMST}=await import("../shared/decision/validate");
  const seen=new Set<string>();
  for(const level of [1,2,3] as const)for(let seed=1;seed<=80;seed++){
    const p=generateFromSeed(seed,()=>__problem.generate(level,{subTool:"changes",options:{}}));
    const net=p.network!, prompt=p.prompt;
    const link=(a:string,b:string)=>[a,b].sort().join("");
    const forced=prompt.match(/link ([A-Z]{2}) must/)?.[1];
    const exists=prompt.match(/already joins ([A-Z]) and ([A-Z])/);
    const free=exists?link(exists[1],exists[2]):undefined;
    const banned=prompt.match(/link ([A-Z]{2}) cannot/)?.[1];
    const gone=prompt.match(/at ([A-Z]) is no longer/)?.[1];
    const offer=prompt.match(/between ([A-Z]) and ([A-Z]) is now possible/);
    const zero=free??forced;
    const nodes=net.nodes.filter(n=>n.id!==gone);
    let edges=(offer?p.drawnNetwork!.edges:net.edges).filter(e=>e.id!==banned&&e.from!==gone&&e.to!==gone);
    const paid=forced?net.edges.find(e=>e.id===forced)!.weight:0;
    edges=edges.map(e=>e.id===zero?{...e,weight:0}:e);
    const ref=primMST({nodes,edges}).total+paid;
    expect(p.answer.value,prompt).toBe(ref);
    expect(p.answer.edges,prompt).toHaveLength(nodes.length-1);
    if(zero)expect(p.answer.edges).toContain(zero);
    if(banned)expect(p.answer.edges).not.toContain(banned);
    const last=p.teachingSteps![p.teachingSteps!.length-1];
    expect(last.runningTotal,prompt).toBe(ref);
    seen.add(`${level}${forced?"include":free?"free":banned?"banned":gone?"place":offer?"offered":"?"}${level===3?String(!!p.vertexOnlyQuestion):""}`);
  }
  expect([...seen].sort()).toEqual(["1free","1include","2banned","2offered","2place","3freefalse","3freetrue"]);
});

it("DB3 traces every road and minimises over allowed finishes",async()=>{
  const {traversal,endpoints}=await import("../shared/decision/routeInspectionSkills");
  const {referenceRoute}=await import("../shared/decision/validate");
  const {oddVertices}=await import("../shared/decision/routeInspection");
  for(const level of [1,2,3] as const)for(let seed=1;seed<=12;seed++){
    for(const p of generateFromSeed(seed,()=>({items:[traversal(level),endpoints(level,false),endpoints(level,true)]})).items){
      const net=p.network!;
      const last=solveLesson(p).slice(-1)[0];
      const walk=last.route!;
      const edges=walk.slice(1).map((v,i)=>net.edges.find(e=>e.id===[walk[i],v].sort().join(""))!);
      expect(new Set(edges).size).toBe(net.edges.length);
      expect(edges.reduce((t,e)=>t+e.weight,0)).toBe(last.runningTotal);
      expect(walk[walk.length-1]).toBe(p.route?.end??walk[0]);
      expect(referenceRoute(net,p.route as {start:string;end:string}|undefined).length).toBe(last.runningTotal);
      if(p.prompt.includes("choose the best"))for(const end of oddVertices(net).filter(v=>v!==walk[0]))
        expect(referenceRoute(net,{start:walk[0],end}).length).toBeGreaterThanOrEqual(last.runningTotal!);
    }
  }
});

it("DB1 tables agree with the drawn network, and blanks are only the cells to fill",()=>{
  for(const level of [1,2,3]) for(const size of ["small","large"]) for(let seed=1;seed<=40;seed++){
    const direction=seed%2?"draw":"read";
    const p=generateFromSeed(seed,()=>fundamentals(level,{subTool:"matrix",options:{size,direction}}));
    const net=p.network!, ids=net.nodes.map(v=>v.id), steps=solveLesson(p);
    expect(size==="small"?[3,4,5]:[6,7,8]).toContain(ids.length);
    expect(!!net.directed).toBe(level===3);
    const arc=(a:string,b:string)=>net.edges.find(e=>(e.from===a&&e.to===b)||(!net.directed&&e.from===b&&e.to===a))?.weight??null;
    const last=steps[steps.length-1].matrix!;
    expect(last.blank??[]).toHaveLength(0);
    if(level===3)expect(net.edges.some(e=>net.edges.some(o=>o.from===e.to&&o.to===e.from&&o.weight!==e.weight))).toBe(true);
    for(const a of ids)for(const b of ids)if(a!==b){
      expect(last.values[a][b]).toBe(arc(a,b));
    }
    if(level!==2){expect(p.vertexOnlyQuestion).toBe(direction==="draw");continue;}
    const shown=p.questionNetwork!.edges, given=p.givenMatrix!;
    const blank=new Set(given.blank);
    expect(blank.size).toBeGreaterThan(0);
    for(const e of net.edges)expect(given.tint!.includes(`${e.from}|${e.to}`)).toBe(blank.has(`${e.from}|${e.to}`)||!shown.some(x=>x.id===e.id));
    expect(net.edges.length).toBeGreaterThan(shown.length);
    for(const e of net.edges){
      const inDiagram=shown.some(x=>x.id===e.id), inTable=given.values[e.from][e.to]===e.weight;
      expect(inDiagram||inTable).toBe(true);
      expect(blank.has(`${e.from}|${e.to}`)).toBe(!inTable);
    }
  }
});

it("DB1 least distances: the obvious route loses, and every blank is the true least distance",()=>{
  for(let seed=1;seed<=60;seed++){
    const p=generateFromSeed(seed,()=>fundamentals(2,{subTool:"least",options:{}}));
    const net=p.network!, ids=net.nodes.map(v=>v.id);
    const arc=(a:string,b:string)=>net.edges.find(e=>e.id===[a,b].sort().join(""))?.weight;
    const d=ids.map(a=>ids.map(b=>a===b?0:arc(a,b)??Infinity));
    for(const k of d.keys())for(const i of d.keys())for(const j of d.keys())d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    const blank=p.givenMatrix!.blank!;
    expect(blank.length).toBeGreaterThanOrEqual(6);
    let beaten=0;
    for(const line of p.answer.text.split("\n")){
      const [,a,b,km,route]=line.match(/^([A-Z])([A-Z]) = (\d+) km: (.+)$/)!;
      const path=route.split("–");
      expect(path[0]).toBe(a); expect(path[path.length-1]).toBe(b);
      expect(path.slice(1).reduce((t,v,i)=>t+arc(path[i],v)!,0)).toBe(Number(km));
      expect(d[ids.indexOf(a)][ids.indexOf(b)]).toBe(Number(km));
      expect(blank).toContain(`${a}|${b}`);
      if(arc(a,b)!==undefined){beaten++;expect(arc(a,b)!).toBeGreaterThan(Number(km));}
    }
    expect(beaten).toBeGreaterThan(0);
    for(const v of ids)expect(blank.filter(k=>k.startsWith(v+"|")).length).toBeLessThanOrEqual(2);
  }
});

it("DB1 least distances by inspection: the search ends on the true shortest route and stays short",()=>{
  for(let seed=1;seed<=80;seed++){
    const p=generateFromSeed(seed,()=>fundamentals(1,{subTool:"least",options:{}}));
    const steps=solveLesson(p), lines=steps.slice(1,-1).flatMap(s=>s.caption.split("\n"));
    expect(lines.length).toBeLessThanOrEqual(8);
    const net=p.network!, ids=net.nodes.map(v=>v.id);
    const d=ids.map(a=>ids.map(b=>a===b?0:net.edges.find(e=>e.id===[a,b].sort().join(""))?.weight??Infinity));
    for(const k of d.keys())for(const i of d.keys())for(const j of d.keys())d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    const [a,b]=p.prompt.match(/from ([A-Z]) to ([A-Z])/)!.slice(1);
    expect(p.answer.text).toContain(`, ${d[ids.indexOf(a)][ids.indexOf(b)]} km`);
    expect(lines.filter(l=>l.endsWith("shortest so far.")).length).toBeGreaterThan(0);
  }
});

it("DB2 Level 2 asks for both minimum and maximum trees, and the total is the best there is",async()=>{
  const {__problem}=await import("../tools/Decision/MinimumSpanningTree");
  const seen=new Set<boolean>();
  for(let seed=1;seed<=60;seed++){
    const p=generateFromSeed(seed,()=>__problem.generate(2,{subTool:"kruskal",options:{}}));
    seen.add(!!p.maximum);
    const net=p.network!, sorted=[...net.edges].sort((a,b)=>p.maximum?b.weight-a.weight:a.weight-b.weight);
    const group=new Map(net.nodes.map(v=>[v.id,v.id])); const find=(v:string):string=>group.get(v)===v?v:find(group.get(v)!);
    let total=0;
    for(const e of sorted){const a=find(e.from),b=find(e.to); if(a!==b){group.set(a,b); total+=e.weight;}}
    expect(p.answer.value).toBe(total);
    // the working chooses the same edges, in the same order, as the answer
    for(const subTool of ["kruskal","primNetwork","primMatrix"]){
      const q=generateFromSeed(seed,()=>__problem.generate(2,{subTool,options:{}}));
      const steps=__problem.solve(q), last=steps[steps.length-1];
      expect(steps.length).toBeGreaterThan(5);
      expect(Object.keys(last.edgeOrder!).sort((a,b)=>+last.edgeOrder![a]- +last.edgeOrder![b])).toEqual(q.answer.edges);
      expect(last.runningTotal).toBe(q.answer.value);
      expect(last.phase).toBe(q.maximum?"Maximum spanning tree":"Minimum spanning tree");
    }
    expect(p.prompt).toContain(p.maximum?"maximum spanning tree":"minimum spanning tree");
  }
  expect(seen.size).toBe(2);
  for(const tree of ["minimum","maximum"])for(const level of [1,2])for(let seed=1;seed<=20;seed++){
    const p=generateFromSeed(seed,()=>__problem.generate(level,{subTool:"kruskal",options:{tree}}));
    expect(!!p.maximum).toBe(tree==="maximum");
  }
});

it("DB2 Prim on a table: a fuller table, and only the tree is laid out",async()=>{
  const {__problem}=await import("../tools/Decision/MinimumSpanningTree");
  let edges=0,nodes=0;
  for(let seed=1;seed<=60;seed++){
    const p=generateFromSeed(seed,()=>__problem.generate(2,{subTool:"primMatrix",options:{}}));
    edges+=p.network!.edges.length; nodes+=p.network!.nodes.length;
    expect(p.drawnNetwork!.edges.map(e=>e.id).sort()).toEqual([...p.answer.edges!].sort());
    expect(new Set(p.network!.edges.map(e=>e.weight)).size).toBe(p.network!.edges.length);
  }
  expect(2*edges/nodes).toBeGreaterThan(4.3);
});

it("DB1 terminology answers agree with the drawn network",()=>{
  for(const level of [1,2,3]) for(let seed=1;seed<=60;seed++){
    const p=generateFromSeed(seed,()=>fundamentals(level,{subTool:"terms",options:{}}));
    const net=p.network!, ids=net.nodes.map(v=>v.id);
    expect(ids).toHaveLength(7);
    expect(p.answer.text.length).toBeLessThanOrEqual(160);   // longer answers get no answer step in the shell
    const deg=(v:string)=>net.edges.filter(e=>e.from===v||e.to===v).length;
    const odd=ids.filter(v=>deg(v)%2);
    if(level===1)expect(p.answer.text).toContain(String(net.edges.reduce((t,e)=>t+e.weight,0)));
    if(level===2)for(const v of ids)expect(p.answer.text).toContain(`${v} ${deg(v)}`);
    if(level!==3)continue;
    const route=p.prompt.match(/Is ([A-G–]+) a path/)![1].split("–");
    for(let i=1;i<route.length;i++)expect(net.edges.map(e=>e.id)).toContain([route[i-1],route[i]].sort().join(""));
    const distinct=new Set(route).size, closed=route[0]===route[route.length-1];
    expect(p.answer.text).toContain(distinct===route.length?"(i) A path":closed&&distinct===route.length-1?"(i) A cycle":"(i) Neither");
    const arcs=p.prompt.match(/arcs ([A-G, ]+) form/)![1].split(", ");
    const seen=new Set([ids[0]]);
    for(let i=0;i<ids.length;i++)for(const [a,b] of arcs)if(seen.has(a)||seen.has(b)){seen.add(a);seen.add(b);}
    expect(p.answer.text).toContain(arcs.length===6&&seen.size===7?"(ii) Yes":"(ii) No");
    expect(p.answer.text).toContain(odd.length===0?"(iii) Eulerian":odd.length===2?"(iii) semi-Eulerian":"(iii) Neither");
  }
});

import { cycles, practicalTour } from "../shared/decision/tspSkills";
for(const level of [1,2,3]) it("DB4 actual road times L"+level,()=>{
  for(let seed=1;seed<=20;seed++){
    const p=generateFromSeed(seed,()=>practicalTour(level));
    for(const step of solveLesson(p)) expect(step.edgeStates).toBeDefined();
    const [route,time]=p.answer.text.match(/Drive ([A-Z–]+) in (\d+)/)!.slice(1);
    const path=route.split("–");
    expect(path[0]).toBe(path[path.length-1]);
    expect(new Set(path).size).toBe(p.network!.nodes.length);
    expect(path.slice(1).reduce((s,v,i)=>s+p.network!.edges.find(e=>e.id===[path[i],v].sort().join(""))!.weight,0)).toBe(+time);
    if(level===3) expect(+time).toBe(p.bounds!.upper);
    expect(generateFromSeed(seed,()=>cycles(level)).answer.text).not.toMatch(/NaN|undefined/);
  }
});

import { modelling } from "../shared/decision/networkModelling";
import { primTrace } from "../shared/decision/mst";
for(const level of [1,2,3]) it("DB5 changes and predictions L"+level,()=>{
  for(let seed=1;seed<=25;seed++) for(const subTool of ["select","modify","evaluate"]){
    const p=generateFromSeed(seed,()=>modelling(level,{subTool,options:{}}));
    expect(JSON.stringify(p)).not.toMatch(/undefined|NaN|Infinity/);
    for(const step of solveLesson(p)) expect(step.edgeStates).toBeDefined();
    if(subTool!=="modify") continue;
    const revised=solveLesson(p)[1].network!;
    expect(revised.edges.length).toBe(p.network!.edges.length-1);
    const start=revised.nodes[0].id;
    const minimum=primTrace(revised,start).total;
    expect(p.answer.text).toContain("Minimum £"+minimum+" ");
    if(level===1) expect(minimum).toEqual(primTrace(p.network!,start).total);
  }
});

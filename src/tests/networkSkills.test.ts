import { it, expect } from "vitest";
import { fundamentals, solveLesson } from "../shared/decision/networkSkills";
import { generateFromSeed } from "../shared/seededGenerate";

for(const level of [1,2,3]) it("DB1 conversions and distances L"+level,()=>{
  for(const subTool of ["terms","matrix","least"]) for(let seed=1;seed<=12;seed++){
    const p=generateFromSeed(seed,()=>fundamentals(level,{subTool,options:{direction:seed%2?"draw":"read"}}));
    const net=p.network!, steps=solveLesson(p);
    expect(steps.length).toBeGreaterThan(0);
    expect(JSON.stringify(p)).not.toMatch(/undefined|NaN/);
    const end=steps[steps.length-1];
    if(subTool==="terms")continue;
    if(subTool==="matrix")expect(p.vertexOnlyQuestion).toBe(Boolean(seed%2));
    const ids=net.nodes.map(v=>v.id);
    const d=ids.map(a=>ids.map(b=>a===b?0:net.edges.find(e=>e.id===[a,b].sort().join(""))?.weight??Infinity));
    if(subTool==="least")for(const k of d.keys())for(const i of d.keys())for(const j of d.keys())d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    if(subTool==="least"&&level===1){
      const [a,b]=p.prompt.match(/from ([A-Z]) to ([A-Z])/)!.slice(1);
      expect(p.answer.text).toContain("= "+d[ids.indexOf(a)][ids.indexOf(b)]);
    } else for(const i of d.keys())for(const j of d.keys())if(i!==j)expect(end.matrix!.values[ids[i]][ids[j]]).toBe(isFinite(d[i][j])?d[i][j]:null);
  }
});

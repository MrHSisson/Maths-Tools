import {createElement as h} from "react";
import {renderToStaticMarkup as render} from "react-dom/server";
import {it,expect} from "vitest";
import {regionData,regionDefault,type Region} from "../shared/grapher/region";
import {RegionGraph} from "../shared/grapher/RegionGraph";
import {S} from "../decks/builder";
import {slideSteps} from "../decks/SlideCanvas";
import {parseSheet,withDiagram} from "../worksheets/model";
import {representationSheet} from "../representations/sheet";

it("reveals one boundary per click before shading the common region",()=>{
  const model=regionDefault;
  const svg=(stage:number)=>render(h(RegionGraph,{model,stage}));
  expect(slideSteps(S.region("a","Shade",model))).toBe(4);
  for(let i=0;i<=4;i++){
    expect(svg(i).match(/<line /g)?.length??0).toBe(Math.min(i,3));
    expect(svg(i).includes("<polygon")).toBe(i===4);
  }
  const {vertices,excluded}=regionData(model);
  expect(vertices).toHaveLength(3);
  expect(vertices.filter(excluded)).toHaveLength(2);
});

it("handles coincident boundaries, strict exclusions, points and segments",()=>{
  const model:Region={bounds:[{m:0,k:0,op:">="},{m:0,k:0,op:"<="}]};
  expect(regionData(model).vertices).toHaveLength(2);
  model.bounds.push({m:"vertical",k:1,op:">="},{m:"vertical",k:1,op:"<="});
  expect(regionData(model).answer).toBe("Only (1, 0)");
  model.bounds[0].op=">";
  expect(regionData(model).vertices).toHaveLength(0);
  model.bounds.pop();
  model.bounds.pop();
  expect(regionData(model).vertices).toHaveLength(0);
});

it("keeps distant crossings visible and rejects malformed boundaries",()=>{
  const model:Region={bounds:[{m:3,k:5,op:">="},{m:2,k:-5,op:"<="}]};
  const data=regionData(model);
  expect(data.vertices.some(p=>Math.abs(p.x+10)<1e-6&&Math.abs(p.y+25)<1e-6)).toBe(true);
  const item=withDiagram({question:"",answer:""},{kind:"region",model});
  const sheet=representationSheet(item,"Regions");
  for(const bounds of [[],[model.bounds[0]],[...model.bounds,{m:4,op:">",k:0}],[...model.bounds,{m:0,k:0,op:"="}]]){
    expect(()=>parseSheet(JSON.stringify({...sheet,items:[{...item,diagram:{kind:"region",model:{bounds}}}]}))).toThrow();
    expect(()=>S.region("id","Shade",{bounds} as Region)).toThrow();
  }
});

it("distinguishes bounded and unbounded sets and preserves rational point solutions",()=>{
  expect(regionData(regionDefault).answer).toBe("Bounded region");
  expect(regionData({bounds:regionDefault.bounds.slice(1)}).answer).toBe("Unbounded region");
  const {answer}=regionData({bounds:[
    {m:3,k:0,op:">="},{m:3,k:0,op:"<="},{m:0,k:1,op:">="},{m:0,k:1,op:"<="}
  ]});
  expect(answer).toBe("Only (1/3, 1)");
});

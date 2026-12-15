import {createElement as h} from "react";
import {renderToStaticMarkup as render} from "react-dom/server";
import {expect,it} from "vitest";
import {S} from "../decks/builder";
import {stagedClicks} from "../decks/SlideCanvas";
import {NumberLineEl} from "../shared/representations/NumberLine";
import {IntegerLine} from "../shared/representations/IntegerLine";
import {numberLineProblems} from "../shared/numberLine";
import {WorksheetDiagram} from "../worksheets/Diagrams";
import {diagramSample,parseSheet,withDiagram} from "../worksheets/model";

it.each([[3,-7],[-4,6],[-6,-4],[6,-6],[-20,12],[20,-12],[0,0]])("shares the jump from %i by %i in every surface",(start,change)=>{
  const el=S.integerLine("jump","Integer jump",start,change).els.find(e=>e.kind==="numberLine")!;
  if(el.kind!=="numberLine") throw Error("missing diagram");
  expect(stagedClicks(el)).toBe(1);
  expect(numberLineProblems(el.jumps,el.max,el.signed)).toEqual([]);
  const diagram={kind:"integerLine" as const,start,change};
  const item=withDiagram({question:"",answer:""},diagram);
  expect(item.answer).toContain("= "+(start+change)+"$");
  for(const stage of [0,1]){
    const expected=render(h(IntegerLine,{start,change,stage}));
    expect(render(h(NumberLineEl,{el,stage,fill:"filled"}))).toBe(expected);
    expect(render(h(WorksheetDiagram,{diagram,answers:!!stage}))).toBe(expected);
    expect(expected.includes("marker-end")).toBe(!!stage && !!change);
    expect(expected.match(/<circle/g)).toHaveLength(stage+1);
  }
});
it("keeps repeated addition strict and blocks unbounded jumps",()=>{
  expect(numberLineProblems([{from:3,to:-4}])).not.toEqual([]);
  for(const [start,change] of [[21,1],[0,-13],[1.5,2],[2,0.1]]){
    expect(()=>S.integerLine("jump","Start",start,change)).toThrow();
    const items=[{question:"Q",answer:"A",diagram:{kind:"integerLine",start,change}}];
    expect(()=>parseSheet(JSON.stringify({...diagramSample(),items}))).toThrow();
  }
});
it("keeps generated prompts in sync and preserves deliberate custom text",()=>{
  const diagram={kind:"integerLine" as const,start:4,change:-7};
  const item=withDiagram({question:"",answer:""},diagram);
  const next=withDiagram({...item,question:"Trace the jump."},{...diagram,change:8});
  expect(next).toMatchObject({question:"Trace the jump.",answer:"$4 + 8 = 12$"});
});

it("keeps the start and landing on the right ticks over the full tool range",()=>{
  for(let start=-10;start<=10;start++) for(let change=-12;change<=12;change++) {
    for(const stage of [0,1]){
      const svg=render(h(IntegerLine,{start,change,stage}));
      const ticks=new Map(Array.from(svg.matchAll(/<text x="([^"]+)"[^>]*>(-?\d+)<\/text>/g),m=>[Number(m[2]),m[1]]));
      const points=Array.from(svg.matchAll(/<circle cx="([^"]+)"/g),m=>m[1]);
      expect(ticks.size).toBe(Math.abs(change)+7);
      expect(points).toEqual(stage?[ticks.get(start),ticks.get(start+change)]:[ticks.get(start)]);
      if(change) expect(svg.includes(">"+(change>0?"+":"−")+Math.abs(change)+"</text>")).toBe(stage===1);
    }
  }
});

import {createElement as h} from "react";
import {renderToStaticMarkup as render} from "react-dom/server";
import {it,expect} from "vitest";
import {quadraticData,quadraticDefault} from "../shared/grapher/quadratic";
import {QuadraticGraph} from "../shared/grapher/QuadraticGraph";
import {S} from "../decks/builder";
import {slideSteps} from "../decks/SlideCanvas";
import {parseSheet,withDiagram} from "../worksheets/model";
import {representationSheet} from "../representations/sheet";

it("keeps all key points inside the grid for all 396 settings",()=>{
  for(const a of [-2,-1,1,2]) for(let b=-4;b<=4;b++) for(let c=-5;c<=5;c++){
    const {f,points,vertex}=quadraticData({a,b,c});
    expect(vertex.x).toBeCloseTo(-b/(2*a));
    for(const p of points){
      expect(Math.abs(p.x)).toBeLessThan(6);
      expect(Math.abs(p.y)).toBeLessThan(10);
      expect(f(p.x)).toBeCloseTo(p.y);
    }
  }
});

it("reveals points then curve and updates the worksheet when edited",()=>{
  const model=quadraticDefault;
  expect(slideSteps(S.quadratic("id","Sketch",model))).toBe(2);
  const svg=(stage:number)=>render(h(QuadraticGraph,{model,stage}));
  expect(svg(0)).not.toContain("<circle");
  expect(svg(1)).toContain("<circle");
  expect(svg(1)).not.toContain(" Q180 ");
  expect(svg(2)).toContain(" Q180 ");
  const item=withDiagram({question:"",answer:""},{kind:"quadratic",model});
  const edited=withDiagram(item,{kind:"quadratic",model:{a:-1,b:0,c:0}});
  expect(edited.question).toBe("Sketch y = −x².");
  expect(edited.answer).toContain("(0, 0)");
  const sheet=representationSheet(item,"Graphs");
  for(const bad of [{...model,a:0},{...model,c:6},{...model,b:1.5}]){
    expect(()=>S.quadratic("id","Sketch",bad)).toThrow();
    expect(()=>parseSheet(JSON.stringify({...sheet,items:[{...item,diagram:{kind:"quadratic",model:bad}}]}))).toThrow();
  }
});

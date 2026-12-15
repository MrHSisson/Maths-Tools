import {createElement as h} from "react";
import {renderToStaticMarkup as render} from "react-dom/server";
import {it,expect} from "vitest";
import {triangleDrawing,interiorAngleDeg,extend,type TriangleSpec} from "../shared/geometry/angles";
import {TriangleModel} from "../shared/geometry/TriangleModel";
import {S} from "../decks/builder";
import {slideSteps} from "../decks/SlideCanvas";
import {triangleSample,parseSheet,withDiagram} from "../worksheets/model";

it("draws each labelled angle to its computed value, including the extended edge",()=>{
  for(const mode of ["interior","isosceles","exterior"] as const)
    for(let a=20;a<=140;a+=5) for(let b=20;b<=160-a;b+=5){
      if(mode==="isosceles"&&a!==b)continue;
      for(let rotation=0;rotation<360;rotation+=45){
        const q=triangleDrawing({mode,a,b,rotation});
        for(const m of q.angles) {
          const actual=interiorAngleDeg(m.arcFrom,m.arcVertex,m.arcTo);
          if(Math.abs(actual-m.value)>1e-7)throw Error(JSON.stringify({mode,a,b,rotation,actual}));
        }
        if(q.answer!=="x = "+(mode==="exterior"?a+b:180-a-b)+"°")throw Error(q.answer);
      }
    }
});
it("does not leak the unknown angle and keeps the drawing stable across reveals",()=>{
  for(const item of triangleSample().items){
    if(item.diagram?.kind!=="triangle")throw Error("missing triangle");
    const model=item.diagram.model;
    const draw=(stage:number)=>render(h(TriangleModel,{model,stage}));
    expect(slideSteps(S.triangle("id","Find x",model))).toBe(2);
    const start=draw(0),hint=draw(1),answer=draw(2);
    for(const html of [start,hint]){
      expect(html).toContain(">x</text>");
      expect(html).not.toContain(item.answer);
      expect(html.match(/viewBox="[^"]+"/)?.[0]).toBe(answer.match(/viewBox="[^"]+"/)?.[0]);
      expect(html.match(/transform="[^"]+"/)?.[0]).toBe(answer.match(/transform="[^"]+"/)?.[0]);
    }
    expect(answer).toContain(item.answer);
    if(model.mode==="isosceles"){
      expect(start.split(">"+model.a+"°<")).toHaveLength(2);
      expect(hint.split(">"+model.a+"°<")).toHaveLength(3);
    }
  }
});
it("validates imported and authored diagrams and updates generated answers",()=>{
  const sheet=triangleSample();
  expect(parseSheet(JSON.stringify(sheet))).toEqual(sheet);
  const base:TriangleSpec={mode:"interior",a:90,b:30,rotation:0};
  const next=withDiagram(sheet.items[0],{kind:"triangle",model:base});
  expect(next.answer).toBe("x = 60°");
  expect(triangleDrawing(base).angles[0].showRightAngleSquare).toBe(true);
  for(const model of [{...base,b:90},{...base,a:19},{...base,rotation:360},{...base,mode:"isosceles" as const}]){
    expect(()=>S.triangle("id","x",model)).toThrow();
    const items=sheet.items.map(item=>({...item,diagram:{kind:"triangle",model}}));
    expect(()=>parseSheet(JSON.stringify({...sheet,items}))).toThrow();
  }
  expect(()=>extend({x:0,y:1},{x:0,y:1},20)).toThrow();
});

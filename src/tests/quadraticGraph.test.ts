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

it("frames every line and quadratic intersection even at the smallest requested scale",()=>{
  let count=0;
  for(const a of [-2,-1,1,2]) for(let b=-4;b<=4;b++) for(let c=-5;c<=5;c++)
    for(let m=-3;m<=3;m++) for(let k=-5;k<=5;k++){
      const {f,points,crossings,xStep,yStep}=quadraticData({a,b,c,line:{m,k},xStep:0.5,yStep:0.5});
      const disc=(b-m)**2-4*a*(c-k);
      if(crossings.length!==(disc<0?0:disc===0?1:2)) throw Error("Wrong solution count");
      for(const p of [...points,...crossings]){
        if(!(Math.abs(p.x)<6*xStep && Math.abs(p.y)<10*yStep && Math.abs(f(p.x)-p.y)<1e-8))
          throw Error("Point missing from curve or frame");
      }
      count++;
    }
  expect(count).toBe(30492);
});

it("reveals both curves before solutions and exports edited answers",()=>{
  const model={a:1,b:0,c:0,line:{m:1,k:2}};
  const svg=(stage:number)=>render(h(QuadraticGraph,{model,stage,caption:true}));
  expect(svg(0)).not.toContain("<line ");
  expect(svg(1)).toContain("<line ");
  expect(svg(1)).not.toContain("<circle");
  expect(svg(2)).toContain("(-1, 1) and (2, 4)");
  const item=withDiagram({question:"",answer:""},{kind:"quadratic",model});
  const sheet=representationSheet(item,"Graphs");
  for(const invalid of [{xStep:0},{yStep:null},{line:{m:4,k:2}},{line:null}]){
    const data={...sheet,items:[{...item,diagram:{kind:"quadratic",model:{...model,...invalid}}}]};
    expect(()=>parseSheet(JSON.stringify(data))).toThrow();
  }
  expect(quadraticData({...model,line:{m:0,k:0}}).solution).toBe("(0, 0)");
  expect(quadraticData({...model,line:{m:0,k:-1}}).solution).toBe("No real intersection");
  expect(quadraticData({...model,line:{m:0,k:2}}).solution).toContain("Approx.");
  expect(withDiagram(item,{kind:"quadratic",model:quadraticDefault}).answer).toContain("Turning point");
});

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

it("uses the original curve for pupils, then reveals the translated point and curve",()=>{
  const model={...quadraticDefault,transform:{h:-2,k:1,scale:-2}};
  const {comparison}=quadraticData(model);
  expect(comparison?.target).toBe("y = -2f(x+2)+1");
  expect(comparison).toMatchObject({x:-1,y:9});
  const svg=(stage:number)=>render(h(QuadraticGraph,{model,stage,caption:true}));
  expect(svg(0)).toContain("stroke-dasharray");
  expect(svg(0)).not.toContain("<circle");
  expect(svg(1)).toContain("<circle");
  expect(svg(1)).not.toContain("#1759bc");
  expect(svg(2)).toContain("#1759bc");
  const item=withDiagram({question:"",answer:""},{kind:"quadratic",model});
  const sheet=representationSheet(item,"Graphs");
  expect(sheet.items[0].answer).toContain("(-1, 9)");
  for(const invalid of [{transform:null},{line:{m:1,k:2}},{transform:{h:0,k:0,scale:0}}]){
    const data={...sheet,items:[{...item,diagram:{kind:"quadratic",model:{...model,...invalid}}}]};
    expect(()=>parseSheet(JSON.stringify(data))).toThrow();
    expect(()=>quadraticData({...model,...invalid} as typeof model)).toThrow();
  }
});

it("keeps transformed vertices and roots visible for every supported setting",()=>{
  let count=0;
  for(const a of [-2,-1,1,2]) for(let b=-4;b<=4;b++) for(let c=-5;c<=5;c++)
    for(const scale of [-2,-1,0.5,1,2]) for(let h=-4;h<=4;h++) for(let k=-5;k<=5;k++){
      const {comparison:t,xStep,yStep}=quadraticData({a,b,c,transform:{h,k,scale},xStep:0.5,yStep:0.5});
      if(!t || t.x!==h-b/(2*a) || t.fn(t.x)!==t.y || t.fn(h)!==scale*c+k ||
          !(Math.abs(t.x)<6*xStep && Math.abs(t.y)<10*yStep)) throw Error("Invalid transformed vertex");
      const radius=Math.sqrt(-t.y/(scale*a));
      if(Number.isFinite(radius) && Math.abs(t.x)+radius>=6*xStep) throw Error("Root outside grid");
      count++;
    }
  expect(count).toBe(196020);
});

it("matches the sign of each quadratic across all four inequality types",()=>{
  for(const a of [-2,-1,1,2]) for(let b=-4;b<=4;b++) for(let c=-5;c<=5;c++)
    for(const inequality of ["<","<=",">",">="] as const){
      const {region,f}=quadraticData({a,b,c,inequality});
      if(region?.kind!=="quadratic") throw Error("Expected sign intervals");
      for(let x=-6;x<=6;x+=0.25){
        const y=f(x);
        const expected=inequality===">"?y>0:inequality===">="?y>=0:inequality==="<"?y<0:y<=0;
        const actual=region.roots.includes(x)?!region.strict:region.bands.some(r=>x>r.from&&x<r.to);
        if(actual!==expected) throw Error(region.title+" at "+x);
      }
    }
});

it("distinguishes a single root, an excluded point and no solution",()=>{
  const base={a:1,b:0,c:0};
  expect(quadraticData({...base,inequality:">"}).region?.answer).toBe("x ≠ 0");
  expect(quadraticData({...base,inequality:"<="}).region?.answer).toBe("x = 0");
  expect(quadraticData({...base,inequality:"<"}).region?.answer).toBe("No real solution");
  expect(quadraticData({...base,inequality:">="}).region?.answer).toBe("All real x");
  expect(quadraticData({...base,a:-1,c:4,inequality:">="}).region?.answer).toBe("-2 ≤ x ≤ 2");
  expect(quadraticData({...base,c:-2,inequality:"<"}).region?.answer).toBe("−√2 < x < √2");
});

it("shows the linear boundary before the shaded half-plane and rejects invalid imports",()=>{
  for(const inequality of ["<","<=",">",">="] as const){
    const model={...quadraticDefault,line:{m:-1,k:3},inequality};
    const svg=(stage:number)=>render(h(QuadraticGraph,{model,stage}));
    expect(svg(0)).not.toContain("<line ");
    expect(svg(1)).toContain("<line ");
    expect(svg(1).includes("stroke-dasharray")).toBe(inequality.length===1);
    expect(svg(1)).not.toContain("fill-opacity");
    expect(svg(2)).toContain("fill-opacity");
    const item=withDiagram({question:"",answer:""},{kind:"quadratic",model});
    expect(item.answer).toContain(inequality.startsWith(">")?"above":"below");
    const sheet=representationSheet(item,"Graphs");
    for(const bad of [{inequality:"="},{transform:{h:0,k:1,scale:1}}]){
      const data={...sheet,items:[{...item,diagram:{kind:"quadratic",model:{...model,...bad}}}]};
      expect(()=>parseSheet(JSON.stringify(data))).toThrow();
    }
  }
});

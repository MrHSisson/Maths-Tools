import {linearRegion,quadraticRegion} from "./inequality.ts";
import {transformation,type InequalityOp} from "./recipes.ts";
import {buildCurveSpec,getQuadraticFOIs,quadraticRoots} from "./mathEngine.ts";

export type Quadratic={grid?:import("./GridStyle").GridStyle;a:number;b:number;c:number;inequality?:InequalityOp;xStep?:number;yStep?:number;transform?:{h:number;k:number;scale:number};line?:{m:number;k:number}};
export const quadraticDefault:Quadratic={a:1,b:-2,c:-3};
export function validQuadratic(q:Quadratic){
  return !!q && (q.grid===undefined || ["grid","axes","sketch"].includes(q.grid)) && [1,2,-1,-2].includes(q.a) && Number.isInteger(q.b) && Math.abs(q.b)<=4 &&
    Number.isInteger(q.c) && Math.abs(q.c)<=5 &&
    (q.xStep===undefined || [0.5,1,2].includes(q.xStep)) &&
    (q.yStep===undefined || [0.5,1,2,5].includes(q.yStep)) &&
    (q.inequality===undefined || (["<","<=",">",">="].includes(q.inequality) && q.transform===undefined)) &&
    (q.transform===undefined || (!!q.transform && q.line===undefined &&
      [-2,-1,0.5,1,2].includes(q.transform.scale) &&
      Number.isInteger(q.transform.h) && Math.abs(q.transform.h)<=4 &&
      Number.isInteger(q.transform.k) && Math.abs(q.transform.k)<=5)) &&
    (q.line===undefined || (!!q.line && Number.isInteger(q.line.m) && Math.abs(q.line.m)<=3 &&
      Number.isInteger(q.line.k) && Math.abs(q.line.k)<=5));
}
export function quadraticData(model:Quadratic){
  if(!validQuadratic(model)) throw Error("Invalid quadratic coefficients");
  const {a,b,c}=model;
  const curve=buildCurveSpec("quadratic",[a,b,c]);
  if(curve.kind!=="function") throw Error("Expected a function");
  const points=getQuadraticFOIs(a,b,c);
  const vertex=points.find(p=>p.kind==="vertex")!;
  const term=(n:number,x:string)=>n===0?"":(n<0?"−":"+")+(x && Math.abs(n)===1?"":Math.abs(n))+x;
  const equation="y = "+(term(a,"x²")+term(b,"x")+term(c,"")).replace(/^\+/,"");
  const line=model.line;
  const linear=line?"y = "+((term(line.m,"x")+term(line.k,"")).replace(/^\+/,"")||"0"):"";
  const region=model.inequality?(line?linearRegion(line.m,line.k,model.inequality,linear):
    quadraticRegion(a,b,c,model.inequality,equation)):undefined;
  const crossings=line && !region?quadraticRoots(a,b-line.m,c-line.k).map(x=>({x,y:line.m*x+line.k})):[];
  const rounded=(n:number)=>Number(n.toFixed(2));
  const approximate=crossings.some(({x,y})=>Math.abs(x-rounded(x))+Math.abs(y-rounded(y))>1e-8);
  const solution=crossings.length?(approximate?"Approx. ":"")+crossings.map(({x,y})=>
    "("+rounded(x)+", "+rounded(y)+")").join(" and "):"No real intersection";
  // Keep all key points strictly inside the frame, even after an edit.
  const t=model.transform;
  const comparison=t?{
    fn:transformation({equationType:"quadratic",params:[a,b,c]},
      {a:t.scale,c:-t.h,d:t.k}).series[1].fn!,
    target:"y = "+(t.scale===1?"":t.scale===-1?"−":String(t.scale))+"f(x"+term(-t.h,"")+")"+term(t.k,""),
    x:vertex.x+t.h,y:vertex.y*t.scale+t.k,
  }:undefined;
  const all=region && line?[{x:0,y:line.k}]:[...points,...crossings];
  if(comparison) {
    all.push(comparison);
    for(const x of quadraticRoots(a,b,c+t!.k/t!.scale)) all.push({x:x+t!.h,y:0});
  }
  const xStep=[0.5,1,2].find(n=>n>=(model.xStep??1) && all.every(p=>Math.abs(p.x)<6*n))!;
  const yStep=[0.5,1,2,5].find(n=>n>=(model.yStep??1) && all.every(p=>Math.abs(p.y)<10*n))!;
  return {region,comparison,equation,points,vertex,f:curve.f,linear,crossings,solution,xStep,yStep};
}

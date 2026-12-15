import {computeFeasibleRegion,type LinearConstraint,type Point2} from "./mathEngine.ts";
import {symbols} from "./inequality.ts";
import type {InequalityOp} from "./recipes.ts";

export type Boundary={m:number|"vertical";op:InequalityOp;k:number};
export type Region={grid?:import("./GridStyle").GridStyle;bounds:Boundary[]};
export const regionDefault:Region={bounds:[
  {m:0,op:">=",k:0},{m:1,op:"<",k:3},{m:-1,op:"<=",k:3},
]};
export function validRegion(q:Region){
  return !!q && (q.grid===undefined || ["grid","axes","sketch"].includes(q.grid)) && Array.isArray(q.bounds) && q.bounds.length>=2 && q.bounds.length<=4 &&
    q.bounds.every(b=>b && (b.m==="vertical" || (Number.isInteger(b.m)&&Math.abs(b.m)<=3)) &&
      Number.isInteger(b.k)&&Math.abs(b.k)<=5 && typeof b.op==="string" && Object.prototype.hasOwnProperty.call(symbols,b.op));
}
export function boundaryText({m,k,op}:Boundary){
  const sign="\u00a0"+symbols[op]+"\u00a0";
  if(m==="vertical")return "x"+sign+k;
  const slope=m===1?"x":m===-1?"−x":m+"x";
  return "y"+sign+(m===0?k:slope+(k===0?"":k>0?"+"+k:"−"+Math.abs(k)));
}
function constraint({m,k,op}:Boundary):LinearConstraint {
  return {a:m==="vertical"?1:-m,b:m==="vertical"?0:1,c:k,op:op.startsWith(">")?">=":"<="};
}
export function regionData(model:Region){
  if(!validRegion(model))throw Error("Choose two to four valid linear inequalities.");
  const {bounds}=model;
  const constraints=bounds.map(constraint);
  // Include every pairwise crossing so an off-screen corner cannot look infeasible.
  let maxX=5,maxY=5;
  constraints.forEach((p,i)=>{
    for(const q of constraints.slice(i+1)){
      const det=p.a*q.b-q.a*p.b;
      if(!det)continue;
      maxX=Math.max(maxX,Math.abs((p.c*q.b-q.c*p.b)/det));
      maxY=Math.max(maxY,Math.abs((p.a*q.c-q.a*p.c)/det));
    }
  });
  const xStep=maxX<6?1:2, yStep=maxY<10?1:maxY<20?2:5;
  const width=6*xStep,height=10*yStep;
  const polygon=computeFeasibleRegion([...constraints,
    {a:1,b:0,c:width,op:"<="},{a:1,b:0,c:-width,op:">="},
    {a:0,b:1,c:height,op:"<="},{a:0,b:1,c:-height,op:">="}]);
  const excluded=(p:Point2)=>constraints.some(({a,b,c},i)=>bounds[i].op.length===1 &&
    Math.abs(a*p.x+b*p.y-c)<1e-8);
  // The vertex average lies in the relative interior of the clipped region.
  // If a strict boundary excludes it, it excludes the entire point or segment.
  const centre=polygon.reduce((s,p)=>({x:s.x+p.x/polygon.length,y:s.y+p.y/polygon.length}),{x:0,y:0});
  const vertices=excluded(centre)?[]:polygon;
  const bounded=vertices.every(p=>Math.abs(p.x)<width-1e-8 && Math.abs(p.y)<height-1e-8);
  // Integer gradients differ by at most six, so every crossing is rational
  // with a reduced denominator no greater than six.
  function exact(n:number){
    for(let d=1;d<=6;d++){
      const numerator=Math.round(n*d);
      if(Math.abs(n*d-numerator)<1e-8)return d===1?String(numerator):numerator+"/"+d;
    }
    throw Error("Unexpected boundary intersection");
  }
  const answer=vertices.length===0?"No common solution":vertices.length===1?"Only ("+exact(vertices[0].x)+", "+exact(vertices[0].y)+")":
    vertices.length===2?"Only the highlighted part of the line":bounded?"Bounded region":"Unbounded region";
  return {xStep,yStep,vertices,excluded,answer,title:bounds.map(boundaryText).join(",   ")};
}

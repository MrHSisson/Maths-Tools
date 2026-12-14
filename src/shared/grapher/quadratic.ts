import {buildCurveSpec,getQuadraticFOIs} from "./mathEngine.ts";

export type Quadratic={a:number;b:number;c:number};
export const quadraticDefault:Quadratic={a:1,b:-2,c:-3};
export function validQuadratic(q:Quadratic){
  return !!q && [1,2,-1,-2].includes(q.a) && Number.isInteger(q.b) && Math.abs(q.b)<=4 &&
    Number.isInteger(q.c) && Math.abs(q.c)<=5;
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
  return {equation,points,vertex,f:curve.f};
}

import {simplifySurd} from "../surds.ts";
import {gcd} from "../math.ts";
import {linearInequality,quadraticInequality,type InequalityOp} from "./recipes.ts";
import {quadraticRoots} from "./mathEngine.ts";

export const symbols={">":">",">=":"≥","<":"<","<=":"≤"};

export function linearRegion(m:number,k:number,op:InequalityOp,equation:string){
  const recipe=linearInequality(m,k,op);
  const region=recipe.regions![0];
  if(region.kind!=="halfPlane") throw Error("Expected a half-plane");
  const strict=!!recipe.series[0].dashed;
  return {kind:"linear" as const,strict,above:region.side==="above",
    title:equation.replace("=",symbols[op]),
    answer:"Shade "+region.side+" the "+(strict?"dashed":"solid")+" line"};
}

export function quadraticRegion(a:number,b:number,c:number,op:InequalityOp,equation:string){
  const recipe=quadraticInequality(a,b,c,op);
  const roots=quadraticRoots(a,b,c);
  const bands=recipe.regions!.flatMap(r=>r.kind==="xBand"?[{from:r.from,to:r.to}]:[]);
  const strict=op.length===1;
  const less=strict?"<":"≤", greater=strict?">":"≥";
  const discriminant=b*b-4*a*c;
  const labels=roots.map((r,i)=>{
    if(Number.isInteger(Math.sqrt(discriminant))) return String(r);
    // Normalise to a positive denominator so the minus sign gives the lower root.
    const {coeff,radicand}=simplifySurd(discriminant);
    const common=gcd(gcd(b,coeff),2*a);
    const centre=-b*Math.sign(a)/common,denominator=2*Math.abs(a)/common;
    const radical=(coeff===common?"":String(coeff/common))+"√"+radicand;
    const numerator=centre?centre+(i?"+":"−")+radical:(i?"":"−")+radical;
    if(denominator===1) return numerator;
    return (centre?"("+numerator+")":numerator)+"/"+denominator;
  });
  const [left,right]=labels;
  let answer=bands.length?"All real x":"No real solution";
  if(roots.length===2) answer=bands.length===2?
    "x "+less+" "+left+" or x "+greater+" "+right:left+" "+less+" x "+less+" "+right;
  if(roots.length===1){
    if(strict && bands.length) answer="x ≠ "+left;
    if(!strict && !bands.length) answer="x = "+left;
  }
  return {kind:"quadratic" as const,strict,roots,bands,answer,
    title:equation.slice(4)+" "+symbols[op]+" 0"};
}

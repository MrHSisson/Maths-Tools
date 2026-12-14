import type {Line} from "../../../api/_worksheet";
export function lineLabels({slope:m,intercept:c}:Line) {
    const term = m===0 ? "" : m===1 ? "x" : m===-1 ? "-x" : m+"x";
    const constant = !m ? String(c) : c>0 ? "+"+c : c<0 ? String(c) : "";
    const x = Math.abs(m+c)<=5 ? 1 : -1;
    return {question:"$y="+term+constant+"$",answer:"Through $(0,"+c+")$ and $("+x+","+(m*x+c)+")$."};
  }

// Audit the standard coordinate answer without requiring one particular pair of points.
// Teacher-written explanations and alternative equation formats are outside this check.
export function lineIssues(line:Line,question:string,answer:string):string[]{
  const issues:string[]=[];
  const equation=question.replace(/\s/g,"");
  const parsed=equation.match(/^\$y=(?:(-?\d*)x([+-]\d+)?|(-?\d+))\$$/);
  const m=parsed?.[1];
  const slope=m===""?1:m==="-"?-1:Number(m??0);
  if(parsed && (slope!==line.slope || Number(parsed[2]??parsed[3]??0)!==line.intercept))
    issues.push("Compare the equation with the plotted line.");
  const points=answer.match(/^Through\s+\$\((-?\d+),\s*(-?\d+)\)\$\s+and\s+\$\((-?\d+),\s*(-?\d+)\)\$\.?$/);
  if(points){
    const [x,y,u,v]=points.slice(1).map(Number);
    if(x===u || line.slope*x+line.intercept!==y || line.slope*u+line.intercept!==v)
      issues.push("Choose two distinct points on the plotted line.");
  }
  return issues;
}

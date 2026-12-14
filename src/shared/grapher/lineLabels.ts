import type {Line} from "../../../api/_worksheet";
export function lineLabels({slope:m,intercept:c}:Line) {
    const term = m===0 ? "" : m===1 ? "x" : m===-1 ? "-x" : m+"x";
    const constant = !m ? String(c) : c>0 ? "+"+c : c<0 ? String(c) : "";
    const x = Math.abs(m+c)<=5 ? 1 : -1;
    return {question:"$y="+term+constant+"$",answer:"Through $(0,"+c+")$ and $("+x+","+(m*x+c)+")$."};
  }

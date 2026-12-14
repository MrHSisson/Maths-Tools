import type {Model} from "../representations/presets";
import {autoTree} from "../shared/factorTree";
import {repeatedJumps} from "../shared/numberLine";
import {splitPrimes} from "../shared/venn";
import type {Slide,VennCard} from "./types";
import {areaModelSlide,axesSlide,factorTreeSlide,integerLineSlide,numberLineSlide,placeValueSlide,
  quadraticSlide,ratioTableSlide,regionSlide,triangleSlide,vennSlide} from "./layouts";

// Materialise an independent native slide. Later edits never change the source preset.
export function representationSlide(id:string,source:Model):Slide {
  const d=structuredClone(source);
  switch(d.kind){
    case "axes": return axesSlide(id,"Plot the line",d.line);
    case "quadratic": return quadraticSlide(id,d.model.inequality?
      (d.model.line?"Shade the region":"Solve the inequality"):d.model.transform?"Sketch the transformation":
      d.model.line?"Find the intersections":"Sketch the graph",d.model);
    case "region": return regionSlide(id,"Find the common region",d.model);
    case "triangle": return triangleSlide(id,"Find the missing angle",d.model);
    case "placeValue": return placeValueSlide(id,"Powers of ten",d.value,d.power);
    case "integerLine": return integerLineSlide(id,"Where will you land?",d.start,d.change);
    case "numberLine": return numberLineSlide(id,d.count+" jumps of "+d.step,repeatedJumps(d.step,d.count));
    case "areaModel": return areaModelSlide(id,"Find the product",d.across,d.down);
    case "factorTree": return factorTreeSlide(id,"Prime factors",autoTree(d.n));
    case "ratioTable": return ratioTableSlide(id,"Complete the ratio table","",{
      headers:d.headers,rows:[d.pair.map(String),d.pair.map(n=>String(n*d.factor))],
      operations:["\\times "+d.factor],given:1
    },"filled",true);
    case "primeVenn": {
      const parts=splitPrimes(d.a,d.b);
      const cards:VennCard[]=[];
      for(const region of ["middle","left","right"] as const)
        for(const n of parts[region])cards.push({text:String(n),region,tile:true});
      const slide=vennSlide(id,"HCF and LCM",String(d.a),String(d.b),cards,{staged:true,lines:["hcf","lcm"]});
      const venn=slide.els.find(el=>el.kind==="venn");
      if(d.sharedGiven && venn?.kind==="venn")venn.givenCards=parts.middle.length;
      return slide;
    }
  }
}

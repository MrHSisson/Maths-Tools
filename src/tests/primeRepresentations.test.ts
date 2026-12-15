import {createElement as h} from "react";
import {renderToStaticMarkup as render} from "react-dom/server";
import {it,expect} from "vitest";
import {primeSample,withDiagram,parseSheet} from "../worksheets/model";
import {WorksheetDiagram} from "../worksheets/Diagrams";
import {sceneMaxStep} from "../shared/TeachingDeck";
import {splitPrimes,hcfOf,lcmOf,primeFactors} from "../shared/venn";
import {autoTree,treeLeaves} from "../shared/factorTree";
import type {Diagram} from "../worksheets/model";

const draw=(diagram:Diagram,answers=false)=>{
  const html=render(h(WorksheetDiagram,{diagram,answers}));
  const image=html.match(/<img[^>]*src="data:image\/svg\+xml,([^"]+)"/);
  return image ? decodeURIComponent(image[1]) : html;
};
const blank={question:"",answer:""};
it("keeps the same prime multiplicities across print, trees and teaching reveals",()=>{
  const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
  for(let a=2;a<=120;a++){
    expect(treeLeaves(autoTree(a))).toEqual(primeFactors(a));
    expect(sceneMaxStep({type:"factorTree",n:a})).toBe(primeFactors(a).length);
    for(let b=2;b<=120;b++){
      const r=splitPrimes(a,b),g=gcd(a,b);
      if(hcfOf(r)!==g || lcmOf(r)!==a*b/g || sceneMaxStep({type:"primeVenn",a,b})!==primeFactors(a*b/g).length+1)
        throw Error("Inconsistent prime model for "+a+" and "+b);
    }
  }
});
it("prints empty, shared-only and complete prime regions",()=>{
  const d={kind:"primeVenn" as const,a:8,b:12};
  const tiles=(s:string)=>(s.match(/font-size="40"/g)??[]).length;
  expect(tiles(draw(d))).toBe(0);
  expect(tiles(draw({...d,sharedGiven:true}))).toBe(2);
  expect(tiles(draw(d,true))).toBe(4);
  expect(withDiagram(blank,d).answer).toBe("HCF = 4, LCM = 24");
});
it("keeps the entire tree scaffold but conceals factors on the pupil copy",()=>{
  const d={kind:"factorTree" as const,n:24};
  expect(draw(d).match(/data-placeholder/g)).toHaveLength(6);
  expect(draw(d)).not.toContain("data-prime");
  expect(draw(d,true).match(/data-prime/g)).toHaveLength(4);
  expect(withDiagram(blank,d).answer).toBe("24 = 2 × 2 × 2 × 3");
  expect(withDiagram(blank,{...d,n:13}).answer).toBe("13 is prime.");
});
it("round trips the template and refuses invalid models before factorisation",()=>{
  const sheet=primeSample();
  expect(parseSheet(JSON.stringify(sheet))).toEqual(sheet);
  for(const diagram of [{kind:"primeVenn",a:2,b:0},{kind:"factorTree",n:121},{kind:"primeVenn",a:2,b:3,sharedGiven:"yes"}])
    expect(()=>parseSheet(JSON.stringify({...sheet,items:sheet.items.map(i=>({...i,diagram}))}))).toThrow();
});

export const papers = ["Blank", "Lined", "Squared"] as const;
export type Line = { grid?:import("../src/shared/grapher/GridStyle").GridStyle; slope: number; intercept: number };
export type SharingRow = {name:string; units:number; unitLabel:string; total:string};
export function sharingRows(value:unknown): value is SharingRow[] {
  return Array.isArray(value) && [2,3].includes(value.length) && value.every(r =>
    Number.isInteger(r?.units) && r.units>=1 && r.units<=16 &&
    [r.name,r.unitLabel,r.total].every(t=>typeof t==="string" && t.trim() && t.length<=24));
}
export type Diagram =
  | {kind:"quadratic";model:import("../src/shared/grapher/quadratic").Quadratic}
  | {kind:"region";model:import("../src/shared/grapher/region").Region}
  | {kind:"triangle";model:import("../src/shared/geometry/angles").TriangleSpec}
  | {kind:"placeValue";value:string;power:number}
  | {kind:"factorTree"; n:number}
  | {kind:"primeVenn"; a:number; b:number; sharedGiven?:boolean}
  | {kind:"areaModel"; across:number[]; down:number[]}
  | {kind:"integerLine"; start:number; change:number}
  | {kind:"numberLine"; step:number; count:number}
  | {kind:"ratioTable"; headers:[string,string]; pair:[number,number]; factor:number};

function validDiagram(d:Diagram) {
  const positive=(v:number,max=99)=>Number.isInteger(v) && v>0 && v<=max;
  const parts=(a:number[])=>Array.isArray(a) && a.length>=1 && a.length<=4 && a.every(n=>positive(n));
  const factor=(n:number)=>positive(n,120) && n>=2;
  if((d?.kind==="region" || d?.kind==="quadratic") && d.model?.grid!==undefined && !["grid","axes","sketch"].includes(d.model.grid)) return false;
  switch(d?.kind) {
    case "quadratic": return !!d.model && [-2,-1,1,2].includes(d.model.a) && Number.isInteger(d.model.b) && Math.abs(d.model.b)<=4 && Number.isInteger(d.model.c) && Math.abs(d.model.c)<=5 &&
      (d.model.xStep===undefined || [0.5,1,2].includes(d.model.xStep)) &&
      (d.model.yStep===undefined || [0.5,1,2,5].includes(d.model.yStep)) &&
      (d.model.inequality===undefined || (["<","<=",">",">="].includes(d.model.inequality) && d.model.transform===undefined)) &&
      (d.model.transform===undefined || (!!d.model.transform && d.model.line===undefined &&
      [-2,-1,0.5,1,2].includes(d.model.transform.scale) &&
      Number.isInteger(d.model.transform.h) && Math.abs(d.model.transform.h)<=4 &&
      Number.isInteger(d.model.transform.k) && Math.abs(d.model.transform.k)<=5)) &&
      (d.model.line===undefined || (!!d.model.line && Number.isInteger(d.model.line.m) && Math.abs(d.model.line.m)<=3 &&
        Number.isInteger(d.model.line.k) && Math.abs(d.model.line.k)<=5));
    case "region": return Array.isArray(d.model?.bounds) && d.model.bounds.length>=2 && d.model.bounds.length<=4 && d.model.bounds.every(b=>b && (b.m==="vertical" || (Number.isInteger(b.m) && Math.abs(b.m)<=3)) && Number.isInteger(b.k) && Math.abs(b.k)<=5 && ["<",">","<=",">="].includes(b.op));
    case "triangle": {
      const t=d.model;
      return !!t && ["interior","isosceles","exterior"].includes(t.mode) &&
        Number.isInteger(t.rotation) && t.rotation>=0 && t.rotation<360 &&
        Number.isInteger(t.a) && Number.isInteger(t.b) && t.a>=20 && t.b>=20 && t.a+t.b<=160 &&
        (t.mode!=="isosceles" || t.a===t.b);
    }
    case "placeValue": return typeof d.value==="string" && /^(0|[1-9]\d{0,3})(\.\d{1,3})?$/.test(d.value) &&
      Number.isInteger(d.power) && d.power!==0 && Math.abs(d.power)<=3;
    case "factorTree": return factor(d.n);
    case "primeVenn": return factor(d.a) && factor(d.b) &&
      (d.sharedGiven===undefined || typeof d.sharedGiven==="boolean");
    case "areaModel": return parts(d.across) && parts(d.down) && d.across.length+d.down.length>2;
    case "integerLine": return Number.isInteger(d.start) && Math.abs(d.start)<=20 && Number.isInteger(d.change) && Math.abs(d.change)<=12;
    case "numberLine": return positive(d.step,20) && positive(d.count,10);
    case "ratioTable": return Array.isArray(d.headers) && d.headers.length===2 &&
      d.headers.every(t=>typeof t==="string" && t.trim() && t.length<=15) &&
      Array.isArray(d.pair) && d.pair.length===2 && d.pair.every(n=>positive(n)) && positive(d.factor,20);
    default: return false;
  }
}
export type Item = { question: string; answer: string; line?: Line; bars?: SharingRow[]; diagram?:Diagram };
export type Working = { paper: typeof papers[number]; height: number };
export type Section = { start: number; instruction: string; columns: number; working?: Working };
export type Sheet = {
  version: 1; title: string; instruction: string; columns: number; rows: number;
  paper: typeof papers[number]; items: Item[]; sections?: Section[]; firstQuestion?: number;
};

export function parseSheet(data: string): Sheet {
  const s = JSON.parse(data);
  if (s?.version !== 1 || typeof s.title !== "string" || typeof s.instruction !== "string" ||
      !papers.includes(s.paper) || ![1,2,3].includes(s.columns) || !Number.isInteger(s.rows) ||
      s.rows < 1 || s.rows > 10 || !Array.isArray(s.items) || !s.items.length || s.items.length > 200 ||
      !s.items.every((q: Item) => typeof q?.question === "string" && typeof q.answer === "string"))
    throw new Error("Invalid worksheet. Check the format, page settings and question pairs.");
  if (s.firstQuestion !== undefined && (!Number.isSafeInteger(s.firstQuestion) || s.firstQuestion < 1))
    throw new Error("Invalid starting question number.");
  if (s.sections !== undefined && (!Array.isArray(s.sections) || !s.sections.length ||
    !s.sections.every((g: Section,i: number) => Number.isInteger(g?.start) &&
      (i === 0 ? g.start === 0 : g.start > s.sections[i-1].start) && g.start < s.items.length &&
      [1,2,3,4].includes(g.columns) && typeof g.instruction === "string")))
    throw new Error("Check section starts, instructions and columns.");
  for (const g of s.sections ?? []) {
    if (g.working !== undefined && (!papers.includes(g.working?.paper) ||
        !Number.isInteger(g.working.height) || g.working.height < 5 || g.working.height > 150))
      throw new Error("Choose a paper type and 5–150 mm of working space.");
  }
  for (const q of s.items) {
    if (q.diagram !== undefined && (!s.sections || q.line!==undefined || q.bars!==undefined || !validDiagram(q.diagram)))
      throw new Error("Use one valid diagram per textbook item. Check the values and diagram type.");
    if (q.bars !== undefined && (!s.sections || q.line !== undefined || !sharingRows(q.bars)))
      throw new Error("Sharing bars require a textbook section and two or three complete rows.");
    if (q.line !== undefined && (!s.sections ||
        (q.line?.grid!==undefined && !["grid","axes","sketch"].includes(q.line.grid)) || !Number.isInteger(q.line?.slope) ||
        Math.abs(q.line.slope)>5 || !Number.isInteger(q.line.intercept) || Math.abs(q.line.intercept)>4))
      throw new Error("Line graphs require textbook sections and integer coefficients within range.");
  }
  return s;
}

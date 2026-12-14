import {regionData,regionDefault} from "../shared/grapher/region.ts";
import {quadraticData,quadraticDefault} from "../shared/grapher/quadratic.ts";
import {triangleDrawing,type TriangleSpec} from "../shared/geometry/angles.ts";
import {shiftResult} from "../shared/placeShift.ts";
import {autoTree,productText} from "../shared/factorTree.ts";
import {splitPrimes,hcfOf,lcmOf} from "../shared/venn.ts";
import { parsePictureLine } from "../decks/pictureLine.ts";
import type { DeckDef } from "../decks/types";

import { acrossTotal, downTotal, areaProduct } from "../shared/areaModel.ts";
import type { Sheet, Item, Section, Line, Diagram } from "../../api/_worksheet.ts";
import {sharingRows} from "../../api/_worksheet.ts";
export * from "../../api/_worksheet.ts";

export function pages(s: Sheet) {
  const n = s.columns * s.rows;
  return Array.from({length: Math.ceil(s.items.length / n)}, (_, i) => s.items.slice(i*n, (i+1)*n));
}

export function fromDeck(deck: Pick<DeckDef, "title" | "slides">): Sheet {
  const items = deck.slides.flatMap(slide => slide.els.flatMap(el => el.kind === "questions"
    ? el.items.filter(q => q.format === "open" && !q.visual && !q.rectilinear && !q.depth && !q.missing)
      .map(q => ({question: q.question.join("\n"), answer: q.answer.join("\n")})) : []));
  return {version: 1, title: deck.title, instruction: "Show your working.", columns: 1, rows: 4, paper: "Blank", items};
}

export function sample(title: string, columns: number, rows: number, paper: Sheet["paper"], count: number): Sheet {
  return { version: 1, title, columns, rows, paper, instruction: "Solve each equation. Show your working.",
    items: Array.from({length: count}, (_, i) => {
      const a = 2 + i % 5, x = 3 + (i * 7) % 11, b = i + 3;
      return { question: "$" + a + "x " + (i%2 ? "− " : "+ ") + b + " = " + (a*x + (i%2 ? -b : b)) + "$", answer: "$x = " + x + "$" };
    }) };
}

type Pinned = Extract<DeckDef["slides"][number]["els"][number], {kind:"worksheet"}>;

export function fromBook(el: Pick<Pinned,"textbook"|"bookSheet">): Sheet {
  const source = el.textbook ?? el.bookSheet;
  if (!source) throw new Error("No book content");
  const sections: Section[] = [], items: Item[] = [];
  for (const block of el.textbook?.blocks ?? []) {
    sections.push({start:items.length, instruction:block.instruction, columns:block.cols ?? el.textbook?.cols ?? 4});
    block.parts.forEach((q,i) => items.push({question:"$"+q+"$", answer:"$"+block.answers[i]+"$"}));
  }
  for (const part of el.bookSheet?.parts ?? []) {
    sections.push({start:items.length, instruction:[part.title,part.tip].filter(Boolean).join(" — "), columns:2});
    items.push(...part.items.map(q => ({question:q.text,answer:q.answer})));
  }
  return {version:1, title:source.title, instruction:source.note ?? "", rows:5,columns:2,paper:"Blank",
    firstQuestion:el.textbook?.firstQuestion ?? 1,items,sections};
}

export function textbookSample(): Sheet {
  const s = sample("Solving equations",2,5,"Blank",20);
  s.instruction = "Work in your book. Show each step.";
  s.items = [...Array.from({length:8},(_,i) => ({question:"$x + "+(i+2)+" = "+(3*i+5)+"$",answer:"$x = "+(2*i+3)+"$"})),
    ...s.items, {question:"A taxi charges £4 plus £3 per mile. The journey costs £25. How far did the taxi travel?",answer:"7 miles"},
    {question:"Sam doubles a number and subtracts 9. The result is 31. What was the original number?",answer:"20"}];
  s.sections = [
    {start:0,columns:4,instruction:"Solve each one-step equation."},
    {start:8,columns:3,instruction:"Find the value of $x$."},
    {start:20,columns:2,instruction:"Solve each equation and check by substitution."},
    {start:28,columns:2,instruction:"Form an equation and solve it."},
  ];
  return s;
}

// A measured row includes its heading when it starts a question.
export function packRows(heights: number[], capacity: number, starts: number[] = []) {
  // Compare page breaks from the end backwards. Keep groups intact if they
  // fit, then minimise pages and squared slack to avoid a tiny last page.
  const count = heights.length;
  const fixed = new Set<number>();
  starts.forEach((start,i)=>{
    const end = starts[i+1] ?? count;
    if (heights.slice(start,end).reduce((sum,h)=>sum+h,0)<=capacity)
      for (let j=start+1;j<end;j++) fixed.add(j);
  });
  const cost = Array<number>(count+1).fill(Infinity);
  const next = Array<number>(count);
  cost[count]=0;
  for (let i=count-1;i>=0;i--) {
    let used=0;
    for (let end=i+1;end<=count;end++) {
      used+=heights[end-1];
      if (end>i+1 && used>capacity) break;
      if (fixed.has(end)) continue;
      const slack=Math.max(0,1-used/Math.max(1,capacity));
      const split=starts.length && end<count && !starts.includes(end);
      const penalty=split ? (end===i+1 || starts.includes(end+1) || end===count-1 ? 0.65 : 0.03) : 0;
      // Discourage an early break leaving less than half a page in use.
      const early=end<count && heights[end]<=capacity && slack>0.5 ? (slack-0.5)*0.8 : 0;
      const score=count+1+slack*slack+early+penalty+cost[end];
      if (score<=cost[i]) {cost[i]=score;next[i]=end;}
    }
  }
  const result:number[][]=[];
  for (let i=0;i<count;i=next[i]) result.push(Array.from({length:next[i]-i},(_,j)=>i+j));
  return result;
}

// Bind units and operators in prose without changing the saved LaTeX.
export function typeset(text:string) {
  return text.split("$").map((part,i)=>i%2 ? part : part
    .replace(/(\d|^) +(mm|cm|km|m|kg|mg|g|ml|litres?|hours?|minutes?|seconds?|s|°C)(?=[²³]|\b)/g,"$1\u00a0$2")
    .replace(/ +([=<>≤≥×÷±:]) +/g,"\u00a0$1\u00a0")).join("$");
}

// Preserve bespoke wording when a teacher edits the graph controls.
export function withLine(item:Item, line:Line):Item {
  function labels({slope:m,intercept:c}:Line) {
    const term = m===0 ? "" : m===1 ? "x" : m===-1 ? "-x" : m+"x";
    const constant = !m ? String(c) : c>0 ? "+"+c : c<0 ? String(c) : "";
    const x = Math.abs(m+c)<=5 ? 1 : -1;
    return {question:"$y="+term+constant+"$",answer:"Through $(0,"+c+")$ and $("+x+","+(m*x+c)+")$."};
  }
  const prev = item.line && labels(item.line);
  const next = labels(line);
  return {line, question:!item.question || item.question===prev?.question ? next.question : item.question,
    answer:!item.answer || item.answer===prev?.answer ? next.answer : item.answer};
}

export function mixedSample(): Sheet {
  const expressions = ["2x+1", "3x-2", "5-x", "4x", "-2x+3", "x-4", "1-3x", "2-x"];
  const solutions = ["2, 1", "3, -2", "-1, 5", "4, 0", "-2, 3", "1, -4", "-3, 1", "-1, 2"];
  return {
    version:1, title:"Straight-line graphs", instruction:"Complete Question 1 in your book. Use the spaces below for Questions 2–4.",
    paper:"Blank", rows:4, columns:2,
    sections:[
      {start:0,columns:4,instruction:"Give the gradient and the y-intercept of each line."},
      {start:8,columns:2,instruction:"Find the missing coordinate. Show your working.",working:{paper:"Lined",height:24}},
      {start:10,columns:2,instruction:"Plot each line on the axes. Mark at least two points."},
      {start:12,columns:1,instruction:"Explain your reasoning.",working:{paper:"Lined",height:24}},
    ],
    items:[
      ...expressions.map((expr,i)=>({question:"$y="+expr+"$",answer:"$"+solutions[i]+"$"})),
      {question:"$(3, y)$ lies on $y=2x-5$.",answer:"$y=2(3)-5=1$"},
      {question:"$(x, 7)$ lies on $y=3x+1$.",answer:"$3x=6$, so $x=2$"},
      withLine({question:"",answer:""},{slope:1,intercept:1}),
      withLine({question:"",answer:""},{slope:-2,intercept:2}),
      {question:"Alex says that a line with a negative gradient always crosses the y-axis below zero. Is Alex correct? Use a graph from Question 3 to justify your answer.",answer:"No. In 3(b) the gradient is $-2$ but the line crosses the y-axis at $2$."},
    ]
  };
}

// Preserve the final worked model. Earlier steps can contain partial or given values.
export function sharingSheet(deck:Pick<DeckDef,"title"|"slides">, slideId?:string): Sheet {
  const items:Item[]=[];
  const sections:Section[]=[];
  for(const slide of deck.slides) {
    if(slideId && slide.id!==slideId) continue;
    const start=items.length;
    for(const el of slide.els) {
      if(el.kind!=="questions") continue;
      for(const q of el.items) {
        if(q.tool!=="ratio-sharing" || q.format!=="open" || q.visual || q.rectilinear || q.depth || q.missing) continue;
        const last=q.explanation.slice().reverse().map(parsePictureLine).find(p=>p?.type==="bar");
        const rows=(last?.data as {rows?:unknown}|undefined)?.rows;
        if(!sharingRows(rows)) continue;
        items.push({question:q.question.join("\n"),answer:q.answer.join("\n"),
          bars:rows.map(({name,units,unitLabel,total})=>({name,units,unitLabel,total}))});
      }
    }
    if(items.length>start) sections.push({start,columns:1,instruction:"Use the bar models to solve each problem."});
  }
  return {version:1,title:deck.title,instruction:"Show your working.",columns:1,rows:4,paper:"Blank",items,sections};
}

export const diagramDefaults:Record<Diagram["kind"], Diagram> = {
  quadratic:{kind:"quadratic",model:quadraticDefault},
  region:{kind:"region",model:regionDefault},
  triangle:{kind:"triangle",model:{mode:"interior",a:55,b:70,rotation:0}},
  placeValue:{kind:"placeValue",value:"4.07",power:2},
  factorTree:{kind:"factorTree",n:36},
  primeVenn:{kind:"primeVenn",a:12,b:18},
  areaModel:{kind:"areaModel",across:[20,3],down:[10,4]},
  integerLine:{kind:"integerLine",start:3,change:-7},
  numberLine:{kind:"numberLine",step:6,count:5},
  ratioTable:{kind:"ratioTable",headers:["Books","Cost (£)"],pair:[3,5],factor:4},
};

function diagramText(d:Diagram) {
  switch(d.kind) {
    case "quadratic": {
      const {region,comparison,equation,vertex,linear,solution}=quadraticData(d.model);
      if(region) return {question:(region.kind==="linear"?"Shade the region ":"Solve ")+region.title+".",answer:region.answer+"."};
      if(comparison) return {question:equation.replace("y =","f(x) =")+". Sketch "+comparison.target+".",
        answer:"New turning point ("+comparison.x+", "+comparison.y+")."};
      if(linear) return {question:"Find the intersections of "+equation+" and "+linear+".",answer:solution+"."};
      return {question:"Sketch "+equation+".",answer:"Turning point ("+vertex.x+", "+vertex.y+")."};
    }
    case "region": {
      const {title,answer}=regionData(d.model);
      return {question:"Solve together. "+title+".",answer:answer+"."};
    }
    case "triangle": return {question:"Find $x$.",answer:triangleDrawing(d.model).answer};
    case "placeValue": {
      const {answer,expression}=shiftResult(d);
      return {question:"$"+expression+"$",answer:"$"+expression+" = "+answer+"$"};
    }
    case "factorTree": {
      const tree=autoTree(d.n);
      return tree.kids ? {question:"Complete the factor tree for "+d.n+".",answer:d.n+" = "+productText(tree)}
        : {question:"Explain why the tree for "+d.n+" stops here.",answer:d.n+" is prime."};
    }
    case "primeVenn": {
      const r=splitPrimes(d.a,d.b);
      return {question:"Place the prime factors of "+d.a+" and "+d.b+".",
        answer:"HCF = "+hcfOf(r)+", LCM = "+lcmOf(r)};
    }
    case "areaModel": {
      const product=downTotal(d.down)+" × "+acrossTotal(d.across);
      return {question:"Use the grid to calculate $"+product+"$.",answer:"$"+product+" = "+areaProduct(d.across,d.down)+"$"};
    }
    case "integerLine": {
      const expression=d.start+(d.change<0?" - ":" + ")+Math.abs(d.change);
      return {question:"Show $"+expression+"$ on the number line.",answer:"$"+expression+" = "+(d.start+d.change)+"$"};
    }
    case "numberLine": return {question:"Draw "+d.count+(d.count===1?" jump":" jumps")+" of "+d.step+" from zero.",
      answer:"$"+d.count+" × "+d.step+" = "+d.count*d.step+"$"};
    case "ratioTable": return {question:"Find the missing value in the ratio table.",answer:String(d.pair[1]*d.factor)};
  }
}

// Custom wording survives parameter edits. Keep generated text in sync.
export function withDiagram(item:Item, diagram:Diagram):Item {
  const prev=item.diagram && diagramText(item.diagram);
  const next=diagramText(diagram);
  return {diagram, question:!item.question || item.question===prev?.question ? next.question : item.question,
    answer:!item.answer || item.answer===prev?.answer ? next.answer : item.answer};
}

export function diagramSample():Sheet {
  return {version:1,title:"Multiplication and proportion",instruction:"Show your working.",columns:1,rows:3,paper:"Blank",
    sections:[{start:0,columns:1,instruction:"Complete each model."}],
    items:[diagramDefaults.areaModel,diagramDefaults.numberLine,diagramDefaults.ratioTable].map(d=>withDiagram({question:"",answer:""},d))};
}

export function primeSample():Sheet {
  const diagrams:Diagram[]=[
    {kind:"factorTree",n:24},{kind:"factorTree",n:36},
    {kind:"primeVenn",a:24,b:36,sharedGiven:true},{kind:"primeVenn",a:18,b:30},
    {kind:"primeVenn",a:16,b:24},{kind:"primeVenn",a:14,b:15},
  ];
  return {...diagramSample(),title:"Prime factors, HCF and LCM",instruction:"Show your working.",
    sections:[{start:0,columns:2,instruction:"Write each number as a product of primes."},
      {start:2,columns:2,instruction:"Use each diagram to find the HCF and LCM."}],
    items:diagrams.map(d=>withDiagram({question:"",answer:""},d))};
}

export function placeSample():Sheet {
  const tasks:[string,number][]=[["4.07",1],["4.07",2],["0.408",2],["0.408",3],
    ["305",-1],["305",-2],["7.2",-2],["7.2",-3]];
  return {...diagramSample(),title:"Powers of 10",instruction:"Complete each table and write the result.",
    sections:[{start:0,columns:2,instruction:"Multiply by powers of 10."},
      {start:4,columns:2,instruction:"Divide by powers of 10."}],
    items:tasks.map(([value,power])=>withDiagram({question:"",answer:""},{kind:"placeValue",value,power}))};
}

export function triangleSample():Sheet {
  const tasks:TriangleSpec[]=[
    {mode:"interior",a:52,b:67,rotation:0},{mode:"interior",a:90,b:32,rotation:90},
    {mode:"isosceles",a:48,b:48,rotation:0},{mode:"isosceles",a:68,b:68,rotation:135},
    {mode:"exterior",a:55,b:64,rotation:0},{mode:"exterior",a:39,b:72,rotation:180},
  ];
  return {...diagramSample(),title:"Angles in triangles",instruction:"Show your working. Give a reason for each answer.",
    sections:[{start:0,columns:2,instruction:"Interior angles"},{start:2,columns:2,instruction:"Isosceles triangles"},
      {start:4,columns:2,instruction:"Exterior angles"}],
    items:tasks.map(model=>withDiagram({question:"",answer:""},{kind:"triangle",model}))};
}

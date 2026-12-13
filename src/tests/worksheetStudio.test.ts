import { expect, it } from "vitest";
import { pages, parseSheet, sample, fromDeck } from "../worksheets/model";
import type { DeckDef } from "../decks/types";

const sheet = sample("Test",2,5,"Lined",11);
it("keeps questions paired across a partial last page", () => {
  const output = pages(parseSheet(JSON.stringify(sheet)));
  expect(output.map(p => p.length)).toEqual([10,1]);
  expect(output.flat()).toEqual(sheet.items);
});
it.each([{version:2},{rows:0},{columns:4},{items:[]},{paper:"Other"},{items:[{question:"1"}]}])("rejects invalid data %o", bad => {
  expect(() => parseSheet(JSON.stringify({...sheet,...bad}))).toThrow();
});
it("copies plain open questions in order without dropping required visuals into text", () => {
  const q = {format:"open",question:["Solve","2x=8"],answer:["x=4"]};
  const slides = [{els:[{kind:"questions", items:[q,{...q,visual:{}},{...q,format:"choice"}]}]}] as unknown as DeckDef["slides"];
  expect(fromDeck({title:"Lesson",slides}).items).toEqual([{question:"Solve\n2x=8",answer:"x=4"}]);
});

import { mixedSample, withLine, fromBook, packRows, textbookSample } from "../worksheets/model";
import ratio from "../decks/data/ratio-sharing.json";
import terms from "../decks/data/collecting-like-terms-practice.json";

it("imports complete print groups independently of what the cue slide shows", () => {
  function books(data: unknown) {
    return (data as DeckDef).slides.flatMap(slide => slide.els.flatMap(el =>
      el.kind==="worksheet" && el.pin && (el.bookSheet || el.textbook) ? [parseSheet(JSON.stringify(fromBook(el)))] : []));
  }
  expect(books(ratio)[0].items).toHaveLength(37);
  expect(books(ratio)[0].sections?.map(g=>g.start)).toEqual([0,9,18,27]);
  expect(books(terms).map(s=>s.items.length)).toEqual([48,32]);
  expect(books(terms)[0].sections?.map(g=>g.columns)).toEqual([3,4,4,2,4,3]);
  expect(books(terms)[1].firstQuestion).toBe(7);
});
it("packs whole rows, preserving oversize rows for print warnings",()=>{
  expect(packRows([30,70,20,101,1],100)).toEqual([[0,1],[2],[3],[4]]);
});
it("rejects malformed groups and preserves valid sections",()=>{
  const s=textbookSample();
  expect(parseSheet(JSON.stringify(s))).toEqual(s);
  for (const start of [-1,0,20,30]) {
    const copy = textbookSample();
    copy.sections![1].start = start;
    expect(()=>parseSheet(JSON.stringify(copy))).toThrow();
  }
});
it("keeps short groups intact and splits only those taller than a page",()=>{
  expect(packRows([65,25,25],100,[0,1])).toEqual([[0],[1,2]]);
  expect(packRows([60,40,40,30],100,[0,1])).toEqual([[0,1],[2,3]]);
});

it("round trips mixed sections and rejects unprintable space and invalid graph scales",()=>{
  const s=mixedSample();
  expect(parseSheet(JSON.stringify(s))).toEqual(s);
  s.sections![1].working!.height=151;
  expect(()=>parseSheet(JSON.stringify(s))).toThrow();
  s.sections![1].working!.height=24;
  s.items[10].line!.slope=6;
  expect(()=>parseSheet(JSON.stringify(s))).toThrow();
});
it("keeps generated coordinates on the grid and preserves authored prompts",()=>{
  const item=withLine({question:"",answer:""},{slope:1,intercept:1});
  expect(item.question).toBe("$y=x+1$");
  const steep=withLine(item,{slope:-5,intercept:-4});
  expect(steep.answer).toBe("Through $(0,-4)$ and $(-1,1)$.");
  expect(withLine({...steep,question:"Plot the line"},{slope:0,intercept:2}).question).toBe("Plot the line");
});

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

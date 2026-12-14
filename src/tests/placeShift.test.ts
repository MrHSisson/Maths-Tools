import {it,expect} from "vitest";
import {createElement as h} from "react";
import {renderToStaticMarkup as render} from "react-dom/server";
import {PlaceGrid} from "../shared/representations/PlaceGrid";
import {shiftResult} from "../shared/placeShift";
import {powerGrid} from "../shared/placeValue";
import {S} from "../decks/builder";
import {slideSteps} from "../decks/SlideCanvas";
import {parseSheet,placeSample,withDiagram} from "../worksheets/model";

it.each([
  ["4.070",2,"407"],["7.2",-3,"0.0072"],["0.001",-3,"0.000001"],
  ["0.010",1,"0.1"],["9999.999",3,"9999999"],["0",2,"0"],["305",-2,"3.05"],
] as const)("aligns %s shifted by %i in the deck and answer key",(value,power,answer)=>{
  const model={kind:"placeValue" as const,value,power};
  expect(shiftResult(model).answer).toBe(answer);
  expect(withDiagram({question:"",answer:""},model).answer).toContain("= "+answer+"$");
  expect(slideSteps(S.placeValue("slide","Shift",value,power))).toBe(2);
  const svg=(stage:"vin"|"move"|"all")=>render(h(PlaceGrid,{model,stage}));
  const digits=(html:string)=>Array.from(html.matchAll(/>(\d)<\/text>/g),m=>m[1]).join("");
  expect(digits(svg("vin"))).toBe(value.replace(".",""));
  expect(digits(svg("move"))).toBe(digits(svg("vin")));
  expect(svg("move")).toContain(power>0?"Move LEFT":"Move RIGHT");
  expect(digits(svg("all"))).toBe(digits(svg("vin"))+answer.replace(".",""));
  expect(svg("all").match(/viewBox="[^"]+"/)?.[0]).toBe(svg("vin").match(/viewBox="[^"]+"/)?.[0]);
});
it("keeps the tool column set and centres the decimal on the ones boundary",()=>{
  const d=powerGrid(7,6,"4.070","407",2,"all");
  expect(d.onesIndex).toBe(6);
  expect(d.rows[0]).toEqual({kind:"cells",cells:["","","","","","","4","0","7","0","","",""]});
  expect(d.rows[2]).toEqual({kind:"cells",cells:["","","","","4","0","7","","","","","",""]});
  expect(powerGrid(7,0,"23","230",1,"blank").showPoint).toBe(false);
});
it("rejects invalid shifts in both entry points",()=>{
  const sheet=placeSample();
  expect(parseSheet(JSON.stringify(sheet))).toEqual(sheet);
  for(const [value,power] of [["1e3",1],["1",0],["0.0012",2],["10000",1],["-1",-1],["0.25",4]] as const){
    expect(()=>S.placeValue("x","x",value,power)).toThrow();
    const items=sheet.items.map(item=>({...item,diagram:{kind:"placeValue",value,power}}));
    expect(()=>parseSheet(JSON.stringify({...sheet,items}))).toThrow();
  }
});

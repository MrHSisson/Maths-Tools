import {expect,it} from "vitest";
import {collectionSheet,saveNewDraft,representationSheet} from "../representations/sheet";
import {diagramDefaults,withDiagram,withLine,parseSheet} from "../worksheets/model";

it("opens every gallery export as an editable textbook section in Studio",()=>{
  const blank={question:"",answer:""};
  const items=Object.values(diagramDefaults).map(d=>withDiagram(blank,d));
  items.push(withLine(blank,{slope:-3,intercept:4}));
  for(const item of items){
    const sheet=parseSheet(JSON.stringify(representationSheet(item,"Example")));
    expect(sheet.sections?.[0].start).toBe(0);
    expect(sheet.items).toEqual([item]);
  }
});

it("saves a separate draft for each selection and retains question order",()=>{
  const items=[diagramDefaults.triangle,diagramDefaults.factorTree].map(d=>withDiagram({question:"",answer:""},d));
  const sheet=collectionSheet(items,"Mixed practice");
  const drafts=new Map([["worksheet:existing","old draft"]]);
  const storage={getItem:(k:string)=>drafts.get(k)??null,setItem:(k:string,v:string)=>drafts.set(k,v)};
  for(let i=0;i<2;i++){
    const path=saveNewDraft(sheet,storage);
    const id=path.split("?id=")[1];
    const result=parseSheet(drafts.get("worksheet:"+id)!);
    expect(result.items).toEqual(items);
    expect(result.sections?.map(s=>s.start)).toEqual([0,1]);
  }
  expect(drafts.size).toBe(3);
  expect(drafts.get("worksheet:existing")).toBe("old draft");
});

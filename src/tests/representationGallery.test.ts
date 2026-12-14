import {expect,it} from "vitest";
import {representationSheet} from "../representations/sheet";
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

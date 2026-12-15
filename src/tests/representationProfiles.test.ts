import {createElement} from "react";
import {expect,it} from "vitest";
import {renderToStaticMarkup as render} from "react-dom/server";
import {buildSharing,buildKnown,buildDifference,sharingRowsOf} from "../tools/Proportion/ratioSharing";
import {RowBars} from "../shared/representations/RowBars";
import {WorksheetDiagram} from "../worksheets/Diagrams";
import {diagramSample,parseSheet,withDiagram} from "../worksheets/model";

const spec={names:["Amy","Bo"],parts:[3,5],partValue:8,bar:true};
it("retains all seven reveal states including the known and extra boxes",()=>{
  const steps=[buildSharing({...spec,ask:"both"}),buildKnown({...spec,known:0,ask:1}),
    buildDifference({...spec,a:0,b:1,style:1,ask:1})].flatMap(q=>q.working);
  const rows=(type:string)=>sharingRowsOf(steps.find(s=>s.type===type)!)!;
  expect(rows("bar_empty")[0].unitLabel).toBeUndefined();
  expect(rows("bar_part")[0].unitLabel).toBe("£8");
  expect(rows("ka_bar_known")[0]).toMatchObject({known:true,total:"£24"});
  expect(rows("ka_part_val")[1].unitLabel).toBe("£8");
  expect(rows("diff_bar")[1].extraFrom).toBe(3);
  expect(rows("diff_part_val")[1]).toMatchObject({extraFrom:3,unitLabel:"£8"});
  const model={parts:[],rows:rows("bar_filled")};
  for(const profile of ["tool","deck","worksheet"] as const){
    expect(render(createElement(RowBars,{profile,model}))).toContain("£40");
    expect(render(createElement(RowBars,{profile,model,state:"structure"}))).not.toContain("£");
  }
});
it("omits answer content from pupil diagrams",()=>{
  const sheet=diagramSample();
  for(const [i,item] of sheet.items.entries()){
    const draw=(answers:boolean)=>render(createElement(WorksheetDiagram,{diagram:item.diagram!,answers}));
    if(item.diagram?.kind==="ratioTable"){
      expect(draw(false)).toContain(">?</span>");
      expect(draw(true)).not.toContain(">?</span>");
      continue;
    }
    const marker=["data-value=","data-jump="][i];
    expect(draw(false)).not.toContain(marker);
    expect(draw(true)).toContain(marker);
  }
});
it("updates generated maths, keeps authored prompts and rejects invalid geometry",()=>{
  const sheet=diagramSample();
  const item=withDiagram({...sheet.items[1],question:"Draw the jumps."},{kind:"numberLine",step:8,count:4});
  expect(item.question).toBe("Draw the jumps.");
  expect(item.answer).toContain("32");
  for(const diagram of [{kind:"numberLine",step:-1,count:4},{kind:"areaModel",across:[],down:[2]}, {kind:"ratioTable",pair:[1,2],factor:0}]){
    expect(()=>parseSheet(JSON.stringify({...sheet,items:[{...item,diagram}]}))).toThrow(/diagram/);
  }
});

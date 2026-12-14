import {expect,it} from "vitest";
import {readPreset,loadPresets,storePreset,removePreset} from "../representations/presets";
import {collectionSheet} from "../representations/sheet";
import {diagramDefaults,withDiagram,withLine} from "../worksheets/model";

const blank={question:"",answer:""};
it("round trips every diagram and straight line through a named preset",()=>{
  const items=Object.values(diagramDefaults).map(d=>withDiagram(blank,d));
  items.push(withLine(blank,{slope:2,intercept:-3,grid:"sketch"}));
  for(const item of items){
    const preset=readPreset("id",JSON.stringify(collectionSheet([item],"Example")));
    expect(preset.name).toBe("Example");
    expect(preset.model).toEqual(item.diagram??{kind:"axes",line:item.line});
  }
});

it("rejects invalid formats and multiple questions before writing",()=>{
  const item=withDiagram(blank,diagramDefaults.quadratic);
  expect(()=>readPreset("1",JSON.stringify(collectionSheet([item,item],"Both")))).toThrow();
  for(const diagram of [diagramDefaults.quadratic,diagramDefaults.region]){
    const sheet=collectionSheet([withDiagram(blank,diagram)],"Grid");
    expect(()=>readPreset("1",JSON.stringify(sheet).replace('"model":{','"model":{"grid":"bad",'))).toThrow();
  }
});

it("updates and deletes only the chosen preset, ignoring unreadable storage",()=>{
  const store:Record<string,string>={"worksheet:test":"draft","representation-preset:v1:unknown":"bad"};
  const storage=Object.assign(store,{
    getItem:(k:string)=>store[k]??null,setItem:(k:string,v:string)=>{store[k]=v;},removeItem:(k:string)=>{delete store[k];}
  }) as unknown as Storage;
  const data=JSON.stringify(collectionSheet([withLine(blank,{slope:1,intercept:0})],"Line"));
  storePreset(storage,"one",data);
  storePreset(storage,"two",data.replace("Line","Other"));
  expect(()=>storePreset(storage,"one","invalid")).toThrow();
  expect(loadPresets(storage).map(p=>p.name)).toEqual(["Line","Other"]);
  removePreset(storage,"one");
  expect(loadPresets(storage).map(p=>p.name)).toEqual(["Other"]);
  expect(store["worksheet:test"]).toBe("draft");
  expect(store["representation-preset:v1:unknown"]).toBe("bad");
});

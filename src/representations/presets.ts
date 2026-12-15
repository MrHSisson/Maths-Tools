import {parseSheet,withDiagram,withLine,type Diagram,type Line} from "../worksheets/model.ts";

export type Model=Diagram|{kind:"axes";line:Line};
export type Preset={id:string;name:string;model:Model};
const prefix="representation-preset:v1:";

// Presets use the one-question Studio format. Never trust saved answer text.
export function readPreset(id:string,data:string):Preset {
  const sheet=parseSheet(data);
  const item=sheet.items[0];
  const name=sheet.title.trim();
  if(!name || name.length>80 || sheet.items.length!==1 || !(item.diagram||item.line))
    throw Error("Choose one diagram with a title.");
  return {id,name,model:item.diagram??{kind:"axes",line:item.line!}};
}

export function loadPresets(storage:Storage):Preset[]{
  const results:Preset[]=[];
  for(const key of Object.keys(storage)){
    if(!key.startsWith(prefix)) continue;
    try{results.push(readPreset(key.slice(prefix.length),storage.getItem(key)!));}
    catch{ /* Leave damaged or newer formats untouched. */ }
  }
  return results.sort((a,b)=>a.name.localeCompare(b.name));
}

export function storePreset(storage:Storage,id:string,data:string){
  const preset=readPreset(id,data);
  storage.setItem(prefix+id,data);
  return preset;
}
export function removePreset(storage:Storage,id:string){
  storage.removeItem(prefix+id);
}

// Use the same parameters for pupil prompts and worked answers.
export function representationItem(source:Model){
  const model=structuredClone(source);
  const blank={question:"",answer:""};
  return model.kind==="axes"?withLine(blank,model.line):withDiagram(blank,model);
}

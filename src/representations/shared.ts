import {useEffect,useState} from "react";
import {readPreset,type Preset} from "./presets";
import {representationSheet} from "./sheet";
import type {Item} from "../worksheets/model";

export type Shared=Preset & {version:number};
type RecordData={id:string;version:number;data:unknown};
function decode(row:RecordData):Shared{
  return {...readPreset(row.id,JSON.stringify(row.data)),version:row.version};
}
async function request(body?:unknown,signal?:AbortSignal){
  const response=await fetch("/api/presets",body?{
    method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)
  }:{cache:"no-store",signal});
  if(!response.headers.get("content-type")?.includes("json"))throw Error("Shared storage unavailable here.");
  const result=await response.json();
  if(!response.ok)throw Error(result.error||"Shared presets unavailable.");
  return result;
}
export async function share(name:string,item:Item,current?:Shared){
  return decode(await request({id:current?.id??crypto.randomUUID(),version:current?.version??0,data:representationSheet(item,name)}));
}
export function unshare({id,version}:Shared){
  return request({id,version,remove:true});
}
export function useShared(enabled:boolean){
  const [rows,set]=useState<Shared[]>([]);
  const [status,report]=useState("");
  const [attempt,retry]=useState(0);
  useEffect(()=>{
    if(!enabled){set([]);report("");return;}
    const controller=new AbortController();
    report("Loading shared presets…");
    request(undefined,controller.signal).then((data:RecordData[])=>{
      if(controller.signal.aborted)return;
      const list=data.map(decode);
      set(list);
      report(list.length?"":"Save a preset to Shared to use it on your other devices.");
    }).catch(()=>{
      if(!controller.signal.aborted)report("Could not load shared presets. Your browser copies are still available.");
    });
    return ()=>controller.abort();
  },[enabled,attempt]);
  return {rows,status,reload:()=>{set([]);retry(v=>v+1);},update:(value:Shared)=>set(prev=>prev.map(row=>row.id===value.id?value:row))};
}

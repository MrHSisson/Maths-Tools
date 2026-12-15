import {parseSheet,type Item,type Sheet} from "../../api/_worksheet";

export function representationSheet(item:Item,title:string):Sheet {
  return collectionSheet([item],title);
}

export function collectionSheet(items:Item[],title:string):Sheet {
  const sections=items.map((item,start)=>({start,columns:1,instruction:item.line?"Plot the line on the axes.":""}));
  return parseSheet(JSON.stringify({version:1,title,instruction:"",rows:1,columns:1,
    paper:"Blank",sections,items}));
}

export function saveNewDraft(sheet:Sheet,storage:Pick<Storage,"getItem"|"setItem">=localStorage):string {
  const id=crypto.randomUUID();
  const key="worksheet:"+id;
  if(storage.getItem(key)!==null) throw Error("Draft already exists");
  storage.setItem(key,JSON.stringify(sheet));
  return "/worksheets?id="+id;
}

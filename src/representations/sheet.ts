import {parseSheet,type Item,type Sheet} from "../../api/_worksheet";

export function representationSheet(item:Item,title:string):Sheet {
  const sheet:Sheet={version:1,title,instruction:"",rows:1,columns:1,paper:"Blank",
    sections:[{start:0,columns:1,instruction:""}],items:[item]};
  return parseSheet(JSON.stringify(sheet));
}

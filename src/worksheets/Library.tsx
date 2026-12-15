import {useCallback, useEffect, useRef, useState} from "react";
import { Link2, Check, Library as AllFiles, FolderInput, Cloud, FileText, RefreshCw, Search, X } from "lucide-react";
import {flatten,pathTo,type Folder} from "../decks/folders";
import {parseSheet,type Sheet} from "./model";

export type Reference = {id:string;version:number;folder:string|null};
type Summary = Reference & {title:string;updatedAt:string;parts:number};
type Index = {folders:Folder[];worksheets:Summary[];decks:{id:string;title:string}[];links:{sheet:string;deck:string}[]};

async function request<T>(suffix="",body?:unknown):Promise<T> {
  const response=await fetch("/api/worksheets"+suffix,body ? {
    method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)
  } : {cache:"no-store"});
  if (!response.headers.get("content-type")?.includes("json")) throw new Error("Shared storage is unavailable here. Your local drafts are still available.");
  const result=await response.json();
  if (!response.ok) throw new Error(result.error || "Unable to load worksheets.");
  return result;
}

export default function Library({editing,lesson,clearLesson,sheet,source,close,open,saved}:{
  editing:boolean;lesson:string|null;clearLesson:()=>void;sheet:Sheet;source?:Reference;close:()=>void;open:(sheet:Sheet,ref:Reference)=>void;saved:(ref:Reference)=>void;
}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [index,setIndex]=useState<Index>();
  const [pending,busy]=useState(false);
  const [error,warn]=useState("");
  const [filter,filterBy]=useState("*");
  const [text,search]=useState("");
  const [adding,setAdding]=useState(false);
  const [linking,setLinking]=useState<Summary>();
  const [deckQuery,findDeck]=useState("");
  const [moving,move]=useState<Summary>();
  const [saving,saveMode]=useState(false);
  const [folder,file]=useState(source?.folder ?? "");
  const [notice,notify]=useState("");

  const run=useCallback(async (action:()=>Promise<void>)=>{
    busy(true);warn("");notify("");
    try { await action(); }
    catch (e) {warn(e instanceof Error ? e.message : "Connection failed.");}
    finally {busy(false);}
  },[]);
  const refresh=useCallback(()=>{
    void run(async()=>setIndex(await request<Index>()));
  },[run]);
  useEffect(()=>{
    const el=dialog.current!;
    el.showModal();
    refresh();
    return ()=>el.close();
  },[refresh]);

  const deck=index?.decks.find(d=>d.id===lesson);
  const pairs=new Set(index?.links.map(l=>l.sheet+":"+l.deck));
  const linked=(sheet:string,id:string)=>pairs.has(sheet+":"+id);
  function toggle(sheet:string,id:string){
    const add=!linked(sheet,id);
    void run(async()=>{
      await request("",{id:sheet,deck:id,linked:add});
      setIndex(prev=>prev && {...prev,links:add?[...prev.links,{sheet,deck:id}]:
        prev.links.filter(l=>l.sheet!==sheet || l.deck!==id)});
      notify(add?"Worksheet linked":"Link removed");
    });
  }
  function linkButton(sheet:string,id:string,title:string){
    const on=linked(sheet,id);
    const name=(on?"Unlink ":"Link ")+title;
    return <button aria-label={name} title={name} aria-pressed={!!on} disabled={pending}
      onClick={()=>toggle(sheet,id)}>{on?<Check size={18}/>:<Link2 size={18}/>}</button>;
  }
  const deckMatches=linking && index ? index.decks.filter(d=>(d.title+" "+d.id).toLowerCase().includes(deckQuery.trim().toLowerCase()))
    .sort((a,b)=>Number(linked(linking.id,b.id))-Number(linked(linking.id,a.id))) : [];
  const folders=index?.folders ?? [];
  const label=(id:string|null)=>id ? pathTo(folders,id).map(f=>f.name).join(" / ") : "Unfiled";
  const latest=index?.worksheets.find(w=>w.id===source?.id);
  const stale=source && latest?.version!==source.version;
  const matches=index?.worksheets.filter(w=>{
    const path=pathTo(folders,w.folder ?? "");
    const included=filter==="*" || (filter==="" ? !w.folder : path.some(f=>f.id===filter));
    return (!deck || adding || linked(w.id,deck.id)) && included && (w.title+" "+label(w.folder)).toLowerCase().includes(text.trim().toLowerCase());
  });
  function refile(w:Summary) {
    void run(async()=>{
      const result=await request<Summary>("",{move:true,id:w.id,version:w.version,folder:folder || null});
      if (source?.id===w.id && source.version===w.version)
        saved({id:result.id,version:result.version,folder:result.folder});
      setIndex(prev=>prev && {...prev,worksheets:[result,...prev.worksheets.filter(row=>row.id!==w.id)]});
      move(undefined);notify("Moved to "+label(result.folder));
    });
  }
  function save(update:boolean) {
    void run(async()=>{
      const result=await request<Summary>("",{
        id:update && source ? source.id : crypto.randomUUID(),
        version:update && source ? source.version : 0,folder:folder || null,data:sheet
      });
      saved({id:result.id,version:result.version,folder:result.folder});
      setIndex(prev=>prev && {...prev,worksheets:[result,...prev.worksheets.filter(w=>w.id!==result.id)]});
      filterBy("*");search("");saveMode(false);notify("Saved to "+label(result.folder));
    });
  }
  const options=<>
    <option value="">Unfiled</option>
    {(["class","topic"] as const).map(tree=><optgroup key={tree} label={tree==="class"?"By class":"By topic"}>
      {flatten(folders.filter(f=>f.tree===tree)).map(({folder:f})=><option key={f.id} value={f.id}>{label(f.id)}</option>)}
    </optgroup>)}
  </>;
  return <dialog ref={dialog} className="ws-library" aria-label="Shared worksheets" onCancel={e=>{e.preventDefault();if(!pending)close();}}>
    <div className="flex items-center gap-3">
      <Cloud size={20}/><strong className="mr-auto text-lg">Shared worksheets</strong>
      <button disabled={pending} title="Refresh library" onClick={()=>{move(undefined);setLinking(undefined);saveMode(false);refresh();}}><RefreshCw size={16}/></button>
      <button disabled={pending} title="Close library" onClick={close}><X size={18}/></button>
    </div>
    {index && moving && <>
      <strong className="break-words">{moving.title}</strong>
      <small>Currently in {label(moving.folder)}</small>
      <select aria-label="Move to folder" value={folder} onChange={e=>file(e.target.value)}>{options}</select>
      <div className="flex justify-end gap-2">
        <button disabled={pending} onClick={()=>{move(undefined);warn("");}}>Cancel</button>
        <button className="primary" disabled={pending || folder===(moving.folder??"")} onClick={()=>refile(moving)}>Move here</button>
      </div>
    </>}
    {index && linking && <>
      <strong className="break-words">{linking.title}</strong>
      <label><Search size={16}/><input type="search" placeholder="Find a deck" aria-label="Find a deck"
        value={deckQuery} onChange={e=>findDeck(e.target.value)}/></label>
      <div className="ws-files">
        {deckMatches.map(d=><div key={d.id} className="ws-file">
            <a href={"/decks/"+encodeURIComponent(d.id)} className="min-w-0 flex-1 break-words py-2 text-blue-900">
              {d.title}<small className="block">{d.id}</small></a>
            {linkButton(linking.id,d.id,d.title)}
          </div>)}
        {!deckMatches.length && <p>No matching decks.</p>}
      </div>
      <div className="flex items-center justify-between"><small role="status">{notice}</small>
        <button className="primary" disabled={pending} onClick={()=>{setLinking(undefined);warn("");}}>Done</button></div>
    </>}
    {index && !saving && !moving && !linking && <>
      {deck && <div className="flex items-center gap-2">
        <a className="min-w-0 flex-1 truncate font-semibold text-blue-900" href={"/decks/"+encodeURIComponent(deck.id)}>{deck.title}</a>
        <button disabled={pending} onClick={()=>{setAdding(!adding);filterBy("*");search("");notify("");}}>
          {adding?"View linked":"Link worksheets"}</button>
        <button title="Show all worksheets" onClick={()=>{clearLesson();setAdding(false);filterBy("*");search("");}}><AllFiles size={16}/></button>
      </div>}
      {lesson && !deck && <small>Deck unavailable. Showing all shared worksheets.</small>}
      <div className="ws-filters">
        <label><Search size={16}/><input aria-label="Search worksheets" placeholder="Search worksheets" value={text} onChange={e=>search(e.target.value)}/></label>
        <select aria-label="Filter by folder" value={filter} onChange={e=>filterBy(e.target.value)}><option value="*">All folders</option>{options}</select>
      </div>
      <div className="ws-files">
        {matches?.map(w=><div className="ws-file" key={w.id}><button className="ws-open" disabled={pending} onClick={()=>void run(async()=>{
          const record=await request<Summary & {data:Sheet}>("?id="+encodeURIComponent(w.id));
          open(parseSheet(JSON.stringify(record.data)),{id:record.id,version:record.version,folder:record.folder});
        })}>
          <FileText size={19}/><span className="min-w-0 flex-1"><strong className="block truncate">{w.title}</strong>
            <small>{label(w.folder)} · {w.parts} parts · {new Date(w.updatedAt).toLocaleDateString("en-GB")}</small></span>
        </button>
        {deck?linkButton(w.id,deck.id,w.title):<button title={"Linked decks for "+w.title}
          aria-label={"Linked decks for "+w.title} disabled={pending} onClick={()=>{findDeck("");setLinking(w);notify("");warn("");}}>
          <Link2 size={18}/>{index.links.filter(l=>l.sheet===w.id).length||null}</button>}
        <button title={"Move "+w.title} disabled={pending} onClick={()=>{move(w);file(w.folder??"");warn("");}}><FolderInput size={18}/></button>
        </div>)}
        {!matches?.length && <p>{deck && !adding && !index.links.some(l=>l.deck===deck.id)?"No worksheets linked yet.":index.worksheets.length?"No matching worksheets.":"No shared worksheets yet."}</p>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <small role="status">{notice || "Opening a sheet creates a local draft."}</small>
        {editing && !deck && <button className="primary" disabled={pending} onClick={()=>{
          file(latest?.folder ?? (filter==="*"?"":filter));saveMode(true);warn("");
        }}>Save current draft</button>}
      </div>
    </>}
    {index && saving && <>
      <strong className="break-words">{sheet.title || "Untitled"}</strong>
      <select aria-label="Save in folder" value={folder} onChange={e=>file(e.target.value)}>{options}</select>
      {stale && <p>A newer version exists. Open it from the library or keep this draft as a separate copy.</p>}
      <div className="flex flex-wrap justify-end gap-2">
        <button disabled={pending} onClick={()=>{saveMode(false);warn("");}}>Back</button>
        <button className={source?"":"primary"} disabled={pending} onClick={()=>save(false)}>Save new copy</button>
        {source && !stale && <button className="primary" disabled={pending} onClick={()=>save(true)}>Update shared copy</button>}
      </div>
    </>}
    {pending && <small role="status">Connecting…</small>}
    {error && <p role="alert" className="text-red-800">{error}</p>}
  </dialog>;
}

import { TeachingHeader } from "../components/TeachingNav";
import {useDevMode} from "../devMode";
import {share,unshare,useShared,type Shared} from "./shared";
import {LineControls} from "../worksheets/LineControls";
import {representationItem,loadPresets,readPreset,storePreset,removePreset,type Model,type Preset} from "./presets";
import {collectionSheet,saveNewDraft} from "./sheet";
import { lazy, Suspense, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowUpRight, Search, RefreshCw, RotateCcw, LineChart, Download } from "lucide-react";
import { diagramDefaults, type Item } from "../worksheets/model";
import DiagramControls from "../worksheets/DiagramControls";
import { Axes, WorksheetDiagram } from "../worksheets/Diagrams";
import "./gallery.css";

const Lab=lazy(()=>import("../tools/Interactive/GrapherLab"));

type Example=Model["kind"]|"intersections"|"transformations"|"linearInequality"|"quadraticInequality";
const entries: [Example,string,string,string][]=[
  ["triangle","Triangle angles","Geometry","exterior interior isosceles missing angle"],
  ["quadratic","Quadratic graphs","Algebra","parabola sketch roots intercepts vertex turning point"],
  ["region","Overlapping inequalities","Algebra","feasible region shading simultaneous inequalities boundaries linear programming"],
  ["linearInequality","Linear inequalities","Algebra","inequality shading regions dashed solid boundary line"],
  ["quadraticInequality","Quadratic inequalities","Algebra","inequality shading roots intervals parabola"],
  ["transformations","Graph transformations","Algebra","translate reflection stretch quadratic shift turning point"],
  ["intersections","Graph intersections","Algebra","simultaneous equations parabola quadratic straight line tangent graphical solutions"],
  ["axes","Straight-line graphs","Algebra","axes coordinates gradient intercept plotting"],
  ["factorTree","Factor trees","Number","prime factors factorisation decomposition"],
  ["primeVenn","Prime Venn diagrams","Number","HCF LCM highest common factor lowest common multiple"],
  ["ratioTable","Ratio tables","Ratio","scaling proportion recipes conversion"],
  ["areaModel","Area models","Number","grid multiplication partition"],
  ["placeValue","Place value","Number","powers of ten decimals 10"],
  ["integerLine","Signed jumps","Number","negative number line subtraction crossing zero"],
  ["numberLine","Repeated addition","Number","number line multiples jumps"]
];
function initial(id:Example):Model {
  if(id==="linearInequality") return {kind:"quadratic",model:{a:1,b:0,c:0,line:{m:1,k:2},inequality:">"}};
  if(id==="quadraticInequality") return {kind:"quadratic",model:{a:1,b:0,c:-4,inequality:"<="}};
  if(id==="transformations") return {kind:"quadratic",model:{a:1,b:0,c:0,transform:{h:2,k:-3,scale:1}}};
  if(id==="intersections") return {kind:"quadratic",model:{a:1,b:0,c:0,line:{m:1,k:2}}};
  return id==="axes"?{kind:id,line:{slope:2,intercept:1}}:diagramDefaults[id];
}
function Drawing({model,answers}:{model:Model;answers:boolean}){
  return model.kind==="axes"?<Axes line={model.line} answers={answers}/>:
    <WorksheetDiagram diagram={model} answers={answers}/>;
}
function SheetActions({items,title,selected=false}:{items:Item[];title:string;selected?:boolean}){
  const [error,warn]=useState(false);
  function open(){
    try {
      const path=saveNewDraft(collectionSheet(items,title));
      window.location.assign(path);
    } catch {warn(true);}
  }
  return <>
    {location.protocol!=="file:" && <button className="rep-link" onClick={open}>{selected?"Use selection":"New worksheet"} <ArrowUpRight size={16}/></button>}
    <button className="rep-link" onClick={()=>download(items,title)}><Download size={16}/> {selected?"Export selection":"Worksheet JSON"}</button>
    {error && <p role="alert">Couldn’t save a new draft. Download the JSON and import it in Studio.</p>}
  </>;
}
function download(items:Item[],title:string){
  const sheet=collectionSheet(items,title);
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(sheet)],{type:"application/json"}));
  a.download=title+".json";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
type Picker={action:string;insert:(choice:Choice)=>void;scroll:()=>void};
export type Choice={item:Item;title:string;model:Model};
function example(model:Model):Example{
  if(model.kind!=="quadratic")return model.kind;
  const q=model.model;
  if(q.inequality)return q.line?"linearInequality":"quadraticInequality";
  return q.transform?"transformations":q.line?"intersections":"quadratic";
}
function readSaved(){
  try{return loadPresets(localStorage);}catch{return [];}
}
type Save=(name:string,item:Item,id?:string)=>void;
function Playground({entry:[id,label],picker,back,preset,save,remove,add,cloud,updated}:{
  cloud?:Shared;updated:(row:Shared)=>void;
  entry:typeof entries[number];picker?:Picker;back:()=>void;preset?:Preset;save:Save;remove:(id:string)=>void;add?:(choice:Choice)=>void
}){
  const signedIn=useDevMode();
  const [busy,wait]=useState(false);
  const title=preset?.name??label;
  const [model,set]=useState(()=>preset?.model??initial(id));
  const [name,rename]=useState(preset?.name??"");
  const [notice,notify]=useState("");
  const [editing,edit]=useState(false);
  const [answers,show]=useState(true);
  const item=representationItem(model);
  return <>
    <a className="rep-link" href="#library" onClick={e=>{e.preventDefault();back();}}><ArrowLeft size={17}/> All representations</a>
    <h1>{title}</h1>
    <div className="rep-work">
      <section>
        <div className="rep-row">{["Pupil","Answer"].map((label,i)=>
          <button key={label} aria-pressed={answers===!!i} onClick={()=>show(!!i)}>{label}</button>)}</div>
        <p>{item.question.split("$").join("")}</p>
        <div className="rep-paper"><Drawing model={model} answers={answers}/></div>
        <p aria-live="polite">{answers && item.answer.split("$").join("")}</p>
      </section>
      <aside>
        <div className="rep-row"><strong>Settings</strong><button aria-label="Reset settings" onClick={()=>set(preset?.model??initial(id))}><RotateCcw size={16}/></button></div>
        {model.kind==="axes"?<LineControls line={model.line} change={line=>set({kind:"axes",line})}/>
          :<DiagramControls diagram={model} change={set}/>}
        <div className="rep-actions">
          {picker?<button onClick={()=>picker.insert({item,title,model})}>{picker.action}</button>:<button disabled={!add} onClick={()=>add?.({item,title,model})}>{add?"Add to selection":"Selection full"}</button>}
          <button onClick={()=>{edit(!editing);notify("");}} aria-expanded={editing}>{preset?"Manage preset":"Save preset"}</button>
          {editing && <fieldset className="rep-save" disabled={busy}>
            <label>Preset name<input value={name} maxLength={80} onChange={e=>rename(e.target.value)} placeholder={label}/></label>
            <button disabled={!name.trim()} onClick={()=>{
              try{save(name.trim(),item,cloud?undefined:preset?.id);notify("Saved in this browser.");edit(false);}
              catch(e){notify((e as Error).message);}
            }}>{cloud?"Save locally":preset?"Update preset":"Save"}</button>
            {signedIn && <button disabled={!name.trim()} onClick={async()=>{
              wait(true);
              try{
                const row=await share(name.trim(),item,cloud);
                if(cloud)updated(row);
                notify("Saved to Shared on signed-in devices.");edit(false);
              }catch(e){notify((e as Error).message);}
              finally{wait(false);}
            }}>{cloud?"Update shared preset":"Save to Shared"}</button>}
            {cloud && <button onClick={async()=>{
              if(!window.confirm("Remove "+cloud.name+" from Shared on all devices?"))return;
              wait(true);
              try{await unshare(cloud);back();}
              catch(e){notify((e as Error).message);}
              finally{wait(false);}
            }}>Remove from Shared</button>}
            {preset && !cloud && <>
              <button disabled={!name.trim()||name.trim()===preset.name} onClick={()=>{
                try{save(name.trim(),item);notify("Copy saved in this browser.");edit(false);}
                catch(e){notify((e as Error).message);}
              }}>Save copy</button>
              <button onClick={()=>{
                if(!window.confirm("Delete "+preset.name+" from this browser?")) return;
                try{remove(preset.id);}catch{notify("Unable to delete this preset.");}
              }}>Delete</button>
            </>}
          </fieldset>}
          {notice && <small role="status">{notice}</small>}
          {!picker && <SheetActions items={[item]} title={title}/>}
        </div>
        {!picker && id==="axes" && <a className="rep-link" href="#grapher">Explore Grapher Lab <ArrowUpRight size={17}/></a>}
      </aside>
    </div>
  </>;
}
function subscribe(change:()=>void){
  const navigate=()=>{change();window.scrollTo(0,0);};
  window.addEventListener("hashchange",navigate);
  return ()=>window.removeEventListener("hashchange",navigate);
}
export default function Gallery({picker}:{picker?:Picker}={}){
  const [local,go]=useState("library");
  const route=useSyncExternalStore(subscribe,()=>window.location.hash.slice(1));
  const hash=picker?local:route;
  function navigate(id:string){
    if(picker){go(id);picker.scroll();}
    else location.hash=id;
  }
  const [choices,choose]=useState<Choice[]>([]);
  const [topic,select]=useState("All");
  const [query,search]=useState("");
  const [saved,refresh]=useState(readSaved);
  const [message,report]=useState("");
  const signedIn=useDevMode();
  const sharedRoute=hash.startsWith("shared-");
  const shared=useShared(signedIn && (sharedRoute||topic==="Shared"));
  const cloud=signedIn && sharedRoute?shared.rows.find(p=>"shared-"+p.id===hash):undefined;
  const preset=cloud||saved.find(p=>"saved-"+p.id===hash);
  const active=entries.find(([id])=>id===(preset?example(preset.model):hash));
  function save(name:string,item:Item,id?:string){
    if(readSaved().some(p=>p.id!==id && p.name.toLowerCase()===name.toLowerCase()))
      throw Error("That name is taken. Choose another name.");
    const data=JSON.stringify(collectionSheet([item],name));
    try{
      storePreset(localStorage,id??crypto.randomUUID(),data);
      refresh(readSaved());
    }catch{throw Error("Browser storage unavailable. Use Worksheet JSON to keep a copy.");}
  }
  function remove(id:string){
    removePreset(localStorage,id);
    refresh(readSaved());
    navigate("library");
  }
  if(hash==="grapher") return <Suspense fallback="Loading graphs…"><Lab onExit={()=>location.hash="library"}/></Suspense>;
  const matches=(title:string,group:string,tags:string)=>(topic==="All"||topic===group) &&
    query.trim().toLowerCase().split(/\s+/).every(word=>(title+" "+group+" "+tags).toLowerCase().includes(word));
  const filtered=entries.filter(([,title,group,tags])=>matches(title,group,tags));
  const inShared=topic==="Shared" && signedIn;
  const visible=(inShared?shared.rows:saved).filter(p=>{
    const entry=entries.find(([id])=>id===example(p.model));
    return entry && matches(p.name+" "+entry[1],inShared?"Shared":"Saved",entry[3]);
  });
  const lab=!picker && matches("Grapher Lab","Algebra","graphs quadratic curves intersections transformations inequalities");
  const standalone = !picker && location.protocol !== "file:";
  const groups = ["All",...new Set(entries.map(e=>e[2])),"Saved",...(signedIn?["Shared"]:[])];
  const filter = (value:string) => {select(value);if(sharedRoute)navigate("library");};
  const label = (value:string) => value==="Saved" ? "Saved ("+saved.length+")" : value;
  return <div className={standalone ? "rep-library" : undefined}>
    {standalone && <TeachingHeader title="Representations" />}
    <main className="rep" data-selection={choices.length>0}>
    {active?<Playground picker={picker} cloud={cloud} updated={shared.update} back={()=>{if(cloud){select("Shared");shared.reload();}navigate("library");}} preset={preset} save={save} remove={remove} entry={active} key={hash} add={choices.length<200?choice=>choose([...choices,choice]):undefined}/>:<>
      <header>
        {!standalone && <h1>Representations</h1>}
        <label><Search size={17}/><input type="search" aria-label="Search representations" placeholder="Search models or topics" value={query} onChange={e=>search(e.target.value)}/></label>
        {standalone && <select aria-label="Filter representations" value={topic} onChange={e=>filter(e.target.value)}>
          {groups.map(t=><option key={t} value={t}>{t==="All"?"All topics":label(t)}</option>)}
        </select>}
      </header>
      <div className="rep-row rep-filters">{groups.map(t=>
        <button key={t} aria-pressed={topic===t} onClick={()=>filter(t)}>{label(t)}</button>)}</div>
      {inShared && <div className="rep-import">
        <button className="rep-refresh" aria-label="Refresh shared presets" onClick={shared.reload}><RefreshCw size={16}/></button>
        <span role="status">{shared.status}</span>
      </div>}
      {sharedRoute && !active && !inShared && <div role="status">{signedIn?shared.status||"Shared preset unavailable.":"Sign in to view this preset."}</div>}
      {topic==="Saved" && <div className="rep-import">
        <span>Saved in this browser</span>
        <label>Import preset<input type="file" accept=".json" className="sr-only" onChange={async e=>{
          const file=e.target.files?.[0];e.target.value="";
          if(!file)return;
          try{
            if(file.size>200000)throw Error();
            const {name,model}=readPreset("",await file.text());
            const item=representationItem(model);
            save(name,item);search("");report("Imported "+name);
          }catch(err){
            const reason=(err as Error).message;
            report(reason.startsWith("That name")||reason.startsWith("Browser storage")?reason:"Choose a single diagram exported with Worksheet JSON.");
          }
        }}/></label>
        <span role="status">{message}</span>
      </div>}
      <div className="rep-grid">
        {visible.map(p=><a key={p.id} href={(inShared?"#shared-":"#saved-")+p.id} onClick={picker?e=>{e.preventDefault();navigate((inShared?"shared-":"saved-")+p.id);}:undefined} aria-label={p.name}>
          <div className="rep-thumb" aria-hidden><div><Drawing model={p.model} answers/></div></div>
          <small>{inShared?"Shared":"Saved"} · {entries.find(([id])=>id===example(p.model))?.[1]}</small>
          <strong>{p.name}<ArrowUpRight size={17}/></strong>
        </a>)}
        {filtered.map(([id,title,group])=><a key={id} href={"#"+id} onClick={picker?e=>{e.preventDefault();navigate(id);}:undefined} aria-label={title}>
          <div className="rep-thumb" aria-hidden><div><Drawing model={initial(id)} answers/></div></div>
          <small>{group}</small><strong>{title}<ArrowUpRight size={17}/></strong>
        </a>)}
        {lab && <a href="#grapher" className="rep-lab"><div className="rep-thumb"><LineChart size={92} strokeWidth={1.2}/></div><small>Algebra · Interactive tool</small><strong>Grapher Lab <ArrowUpRight size={17}/></strong></a>}
        {topic==="Saved"&&!saved.length?<p>Choose a model and select Save preset to keep it here.</p>:!visible.length&&!filtered.length&&!lab&&!(inShared&&shared.status)&&<button onClick={()=>{search("");select("All")}}>No matches · Clear filters</button>}
      </div>
    </>}
    {!!choices.length && <section className="rep-selection">
      <div className="rep-row">
        <strong aria-live="polite">Selected ({choices.length})</strong>
        <SheetActions selected items={choices.map(c=>c.item)} title={choices.every(c=>c.title===choices[0].title)?choices[0].title:"Mixed practice"}/>
      </div>
      <div className="rep-strip">
        {choices.map(({title,model},index)=><div key={index}>
          <div className="rep-thumb"><div><Drawing model={model} answers/></div></div>
          <span>{index+1}. {title}</span>
          <button aria-label={"Remove question "+(index+1)} onClick={()=>choose(choices.filter((_,i)=>i!==index))}>×</button>
        </div>)}
      </div>
    </section>}
  </main></div>;
}

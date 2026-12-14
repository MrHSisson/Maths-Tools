import {collectionSheet,saveNewDraft} from "./sheet";
import { lazy, Suspense, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowUpRight, Search, RotateCcw, LineChart, Download } from "lucide-react";
import { diagramDefaults, withLine, withDiagram, type Diagram, type Line, type Item } from "../worksheets/model";
import DiagramControls from "../worksheets/DiagramControls";
import { Axes, WorksheetDiagram } from "../worksheets/Diagrams";
import "./gallery.css";

const Lab=lazy(()=>import("../tools/Interactive/GrapherLab"));
type Model=Diagram | {kind:"axes";line:Line};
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
type Choice={item:Item;title:string;model:Model};
function Playground({entry:[id,title],add}:{entry:typeof entries[number];add?:(choice:Choice)=>void}){
  const [model,set]=useState(()=>initial(id));
  const [answers,show]=useState(true);
  const blank={question:"",answer:""};
  const item=model.kind==="axes"?withLine(blank,model.line):withDiagram(blank,model);
  return <>
    <a className="rep-link" href="#library"><ArrowLeft size={17}/> All representations</a>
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
        <div className="rep-row"><strong>Settings</strong><button aria-label="Reset settings" onClick={()=>set(initial(id))}><RotateCcw size={16}/></button></div>
        {model.kind==="axes"? (["slope","intercept"] as const).map((k,i)=>
          <label key={k}>{i?"Intercept":"Gradient"}<select value={model.line[k]} onChange={e=>set({...model,line:{...model.line,[k]:Number(e.target.value)}})}>
            {Array.from({length:11-2*i},(_,j)=><option key={j}>{j-5+i}</option>)}</select></label>)
          :<DiagramControls diagram={model} change={set}/>}
        <div className="rep-actions">
          <button disabled={!add} onClick={()=>add?.({item,title,model})}>{add?"Add to selection":"Selection full"}</button>
          <SheetActions items={[item]} title={title}/>
        </div>
        {id==="axes" && <a className="rep-link" href="#grapher">Explore Grapher Lab <ArrowUpRight size={17}/></a>}
      </aside>
    </div>
  </>;
}
function subscribe(change:()=>void){
  const navigate=()=>{change();window.scrollTo(0,0);};
  window.addEventListener("hashchange",navigate);
  return ()=>window.removeEventListener("hashchange",navigate);
}
export default function Gallery(){
  const hash=useSyncExternalStore(subscribe,()=>window.location.hash.slice(1));
  const [choices,choose]=useState<Choice[]>([]);
  const [topic,select]=useState("All");
  const [query,search]=useState("");
  const active=entries.find(([id])=>id===hash);
  if(hash==="grapher") return <Suspense fallback="Loading graphs…"><Lab onExit={()=>location.hash="library"}/></Suspense>;
  const matches=(title:string,group:string,tags:string)=>(topic==="All"||topic===group) &&
    query.trim().toLowerCase().split(/\s+/).every(word=>(title+" "+group+" "+tags).toLowerCase().includes(word));
  const filtered=entries.filter(([,title,group,tags])=>matches(title,group,tags));
  const lab=matches("Grapher Lab","Algebra","graphs quadratic curves intersections transformations inequalities");
  return <main className="rep" data-selection={choices.length>0}>
    {active?<Playground entry={active} key={hash} add={choices.length<200?choice=>choose([...choices,choice]):undefined}/>:<>
      {location.protocol!=="file:" && <a href="/" className="rep-link"><ArrowLeft size={16}/> Maths Tools</a>}
      <header><h1>Representations</h1><label><Search size={18}/><input type="search" aria-label="Search representations" placeholder="Search models or topics" value={query} onChange={e=>search(e.target.value)}/></label></header>
      <div className="rep-row">{["All",...new Set(entries.map(e=>e[2]))].map(t=>
        <button key={t} aria-pressed={topic===t} onClick={()=>select(t)}>{t}</button>)}</div>
      <div className="rep-grid">
        {filtered.map(([id,title,group])=><a key={id} href={"#"+id} aria-label={title}>
          <div className="rep-thumb" aria-hidden><div><Drawing model={initial(id)} answers/></div></div>
          <small>{group}</small><strong>{title}<ArrowUpRight size={17}/></strong>
        </a>)}
        {lab && <a href="#grapher" className="rep-lab"><div className="rep-thumb"><LineChart size={92} strokeWidth={1.2}/></div><small>Algebra · Interactive tool</small><strong>Grapher Lab <ArrowUpRight size={17}/></strong></a>}
        {!filtered.length&&!lab&&<button onClick={()=>{search("");select("All")}}>No matches · Clear filters</button>}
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
  </main>;
}

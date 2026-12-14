import {RepresentationPicker} from "../representations/Picker";
import {LineControls} from "./LineControls";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Library, {type Reference} from "./Library";
import {useDevMode} from "../devMode";
import { Undo2, Redo2, Cloud, ArrowLeft, ArrowDown, ArrowUp, Copy, Download, Plus, Printer, Trash2, Upload } from "lucide-react";
import Grid from "./Grid";
import {loadKaTeX} from "../shared/katex";
import Book from "./Book";
import DiagramControls from "./DiagramControls";
import { triangleSample, placeSample, primeSample, diagramSample, withDiagram, withLine, diagramDefaults, type Working, mixedSample, textbookSample, papers, parseSheet, sample, type Sheet } from "./model";
import "./studio.css";

const templates = [
  textbookSample(),
  mixedSample(),
  sample("Two-step equations", 2, 5, "Lined", 10),
  sample("Fluency", 3, 6, "Blank", 18),
  sample("Exit ticket", 1, 3, "Squared", 3),
  diagramSample(),
  primeSample(),
  placeSample(),
  triangleSample(),
];
const prefix = "worksheet:";
function drafts() {
  const list = new Map<string, Sheet>();
  for (const key of Object.keys(localStorage).filter(k => k.startsWith(prefix))) {
    try { list.set(key.slice(prefix.length), parseSheet(localStorage.getItem(key)!)); }
    catch { /* Leave unreadable drafts untouched. */ }
  }
  return list;
}

function reference(key:string):Reference|undefined {
  try { return JSON.parse(localStorage.getItem("worksheet-source:"+key) ?? "null") ?? undefined; }
  catch { return undefined; }
}

type Revision = { sheet: Sheet; index: number };
function recover(id: string, current: Sheet): Revision[] {
  try {
    const raw = localStorage.getItem("worksheet-undo:" + id);
    if (!raw) return [];
    const { previous, version } = JSON.parse(raw);
    if (version !== JSON.stringify(current)) return [];
    return [{ sheet: parseSheet(JSON.stringify(previous.sheet)), index: previous.index }];
  } catch { return []; }
}

export default function Studio() {
  const [picking,pick]=useState(false);
  const signedIn=useDevMode();
  const [lesson,setLesson]=useState(()=>new URLSearchParams(location.search).get("deck"));
  const [shared,showShared]=useState(new URLSearchParams(location.search).has("library"));
  const [library, setLibrary] = useState(drafts);
  const [id, setId] = useState(() => {
    const requested = new URLSearchParams(location.search).get("id");
    return requested && library.has(requested) ? requested : library.keys().next().value ?? crypto.randomUUID();
  });
  const [s, set] = useState(library.get(id) ?? templates[0]);
  const [source,link]=useState(()=>reference(id));
  function remember(key:string,ref:Reference) {
    link(ref);
    try { localStorage.setItem("worksheet-source:"+key,JSON.stringify(ref)); }
    catch { warn("Shared successfully. This browser could not remember the link."); }
  }
  const [past, setPast] = useState(() => recover(id, s));
  const [future, setFuture] = useState<Revision[]>([]);
  const [backupFailed, setBackupFailed] = useState(false);
  const [index, select] = useState(0);
  const [answers, show] = useState(false);
  const [error, warn] = useState("");
  const [saved, mark] = useState(false);
  const [zoom, scale] = useState(1);
  const canvas = useRef<HTMLDivElement>(null);
  const upload = useRef<HTMLInputElement>(null);
  const item = s.items[index];

  const group = (s.sections?.filter(g=>g.start<=index).length ?? 1)-1;
  const current = s.sections?.[group];
  const end = s.sections?.[group+1]?.start ?? s.items.length;
  function working(value: Working | undefined) {
    patch({sections:s.sections!.map((g,i)=>i===group?{...g,working:value}:g)});
  }
  function split(at:number,add=false) {
    if (!s.sections || !current) return;
    const sections = s.sections.map((g,i)=>i>group && add ? {...g,start:g.start+1}:g);
    sections.splice(group+1,0,{...current,start:at,instruction:""});
    const items = s.items.slice();
    if (add) items.splice(at,0,{question:"",answer:""});
    patch({sections,items}); select(at);
  }
  useEffect(() => {
    const watch = new ResizeObserver(([entry]) => scale(Math.min(1, entry.contentRect.width / 795)));
    watch.observe(canvas.current!);
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(prefix + id, JSON.stringify(s));
      setLibrary(prev => new Map(prev).set(id, s));
      mark(true);
    } catch { mark(false); }
  }, [s, id]);
  useEffect(()=>{
    const params=new URLSearchParams({id});
    if(shared)params.set("library","");
    if(shared && lesson)params.set("deck",lesson);
    history.replaceState(history.state, "", "?"+params);
  }, [id, shared, lesson]);

  useEffect(() => {
    const key = "worksheet-undo:" + id;
    try {
      const previous = past[past.length - 1];
      if (previous) localStorage.setItem(key, JSON.stringify({ previous, version: JSON.stringify(s) }));
      else localStorage.removeItem(key);
      setBackupFailed(false);
    } catch { setBackupFailed(true); }
  }, [id, s, past]);

  function open(sheet: Sheet, key: string = crypto.randomUUID()) {
    setPast(recover(key, sheet)); setFuture([]);
    link(reference(key));setId(key); set(sheet); select(0); show(false); warn("");
    window.scrollTo(0,0);
  }
  function patch(change: Partial<Sheet>) {
    setPast([...past.slice(-39), { sheet: s, index }]);
    setFuture([]);
    set({...s,...change}); warn("");
  }
  function restore(redo: boolean) {
    const from = redo ? future : past;
    const revision = from[from.length - 1];
    if (!revision) return;
    const current = { sheet: s, index };
    setPast(redo ? [...past, current] : from.slice(0,-1));
    setFuture(redo ? from.slice(0,-1) : [...future, current]);
    set(revision.sheet); select(revision.index); warn("");
  }
  function replace(at: number, remove: number, ...insert: typeof s.items) {
    const items = s.items.slice();
    items.splice(at, remove, ...insert);
    const delta = insert.length-remove;
    const sections = s.sections?.filter((g,i)=>!(delta<0 && i===group && end-g.start===1))
      .map(g=>g.start>index ? {...g,start:g.start+delta}:g);
    patch({items,sections}); select(Math.min(at, items.length - 1));
  }
  function move(delta: number) {
    const items = s.items.slice();
    items.splice(index, 1);
    items.splice(index + delta, 0, item);
    patch({items}); select(index + delta);
  }
  async function print() {
    await loadKaTeX();
    const settle=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
    await settle();
    await document.fonts.ready;
    await settle();
    if (!canvas.current) return;
    const incomplete=[s.instruction,...(s.sections??[]).map(g=>g.instruction),...s.items.map(q=>answers?q.answer:q.question)];
    if (incomplete.some(text=>text.split("$").length%2===0 || text.includes("$$"))) {
      warn("Check for an empty or unclosed maths expression before printing.");
      return;
    }
    const bad = s.items.findIndex(q => !q.question.trim() || (answers && !q.answer.trim()));
    if (bad >= 0) { select(bad); warn("Complete question " + (bad+1) + " before printing."); return; }
    const visible=canvas.current.querySelectorAll("article .book-part, article .ws-cell");
    if (visible.length!==s.items.length) {warn("Layout is still updating. Try printing again.");return;}
    for (const el of canvas.current!.querySelectorAll<HTMLElement>("article .ws-cell, article .ws-head, article .book-body, article .book-part")) {
      if (el.scrollWidth > el.clientWidth + 1 || (!el.classList.contains("book-part") && el.scrollHeight > el.clientHeight + 1) || el.querySelector(".katex-error")) {
        const badPart=el.querySelector<HTMLElement>(".book-part:has(.katex-error)") ??
          Array.from(el.querySelectorAll<HTMLElement>(".book-part")).find(part=>part.scrollWidth>part.clientWidth+1);
        warn("Check " + (badPart?.title || el.title || "the heading") + ". Check the maths or split the prompt into shorter steps.");
        el.scrollIntoView({block:"center"}); return;
      }
    }
    window.print();
  }
  return <div className="ws">
    {picking && <RepresentationPicker close={()=>pick(false)} action="Insert after this part"
      insert={({item:next})=>{replace(index+1,0,next);show(false);pick(false);}}/>}
    <style>{'@media print { @page { size:A4 portrait; margin:0 } body { margin:0 } }'}</style>
    {signedIn && shared && <Library lesson={lesson} clearLesson={()=>setLesson(null)} sheet={s} source={source} close={()=>{showShared(false);setLesson(null);}}
      saved={ref=>remember(id,ref)} open={(data,ref)=>{
        const key=crypto.randomUUID();
        open(data,key);remember(key,ref);setLesson(null);showShared(false);
      }}/>}
    <header className="ws-bar">
      <Link to="/deck-gallery" aria-label="Back to decks"><ArrowLeft size={18}/></Link>
      <strong>Worksheets</strong>
      {signedIn && <button title="Shared worksheets" onClick={()=>showShared(true)}><Cloud size={17}/>Library</button>}
      <select aria-label="Local worksheets" value={id} onChange={e => open(library.get(e.target.value)!, e.target.value)}>
        {[...library].map(([key,d]) => <option key={key} value={key}>{d.title || "Untitled"}</option>)}
      </select>
      <select aria-label="New worksheet" value="" onChange={e => open(templates[Number(e.target.value)] ?? {...templates[2],title:"Untitled", instruction:"",items:[{question:"",answer:""}]})}>
        <option disabled value="">+ New</option>
        <option value="-1">Blank worksheet</option>{templates.map((t,i) => <option key={i} value={i}>{t.title}</option>)}
      </select>
      <input hidden type="file" accept=".json" ref={upload} onChange={async e => {
        const file = e.target.files?.[0]; e.target.value = "";
        if (file) try { open(parseSheet(await file.text())); } catch { warn("Could not read worksheet JSON. Your draft is unchanged."); }
      }}/>
      <button title="Undo" aria-label="Undo" disabled={!past.length} onClick={() => restore(false)}><Undo2 size={16}/></button>
      <button title="Redo" aria-label="Redo" disabled={!future.length} onClick={() => restore(true)}><Redo2 size={16}/></button>
      {backupFailed && <span role="alert">Undo unavailable after reload. Export a backup.</span>}
      <button title="Import JSON" onClick={() => upload.current?.click()}><Upload size={16}/></button>
      <a title="Export JSON" download={(s.title || "worksheet") + ".json"} href={"data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(s,null,2))}><Download size={16}/></a>
      <div className="ml-auto flex gap-1">{["Pupil","Answers"].map((label,i) => <button key={label} aria-pressed={answers === !!i} onClick={() => {show(!!i); warn("");}}>{label}</button>)}</div>
      <button className="ws-primary" onClick={print}><Printer size={16}/>Print / PDF</button>
    </header>
    <main>
      <aside>
        <label>Title<input value={s.title} onChange={e => patch({title:e.target.value})}/></label>
        <label>Instructions<textarea value={s.instruction} onChange={e => patch({instruction:e.target.value})}/></label>
        {current && s.sections ? <>
          <div className="flex gap-2">
            <label>Section<select value={group} onChange={e=>select(s.sections![Number(e.target.value)].start)}>
              {s.sections.map((g,i)=><option key={g.start} value={i}>Q{(s.firstQuestion??1)+i}</option>)}
            </select></label>
            <label>Max cols<select value={current.columns} onChange={e=>patch({sections:s.sections!.map((g,i)=>i===group?{...g,columns:Number(e.target.value)}:g)})}>
              {[1,2,3,4].map(c=><option key={c}>{c}</option>)}
            </select></label>
            <label>First no.<input type="number" min="1" value={s.firstQuestion??1} onChange={e=>patch({firstQuestion:Math.max(1,Math.floor(Number(e.target.value)))})}/></label>
          </div>
          <label>Section instruction<textarea value={current.instruction} onChange={e=>patch({sections:s.sections!.map((g,i)=>i===group?{...g,instruction:e.target.value}:g)})}/></label>
          <div className="flex gap-2">
            <label>Working space<select value={current.working?.paper ?? ""} onChange={e=>working(e.target.value ? {paper:e.target.value as Sheet["paper"],height:current.working?.height ?? 24}:undefined)}>
              <option value="">Exercise book</option>
              {papers.map(p=><option key={p}>{p}</option>)}
            </select></label>
            {current.working && <label>Height<select value={current.working.height} onChange={e=>working({...current.working!,height:Number(e.target.value)})}>
              {[...new Set([8,16,24,32,40,48,64,80,100,120,150,current.working.height])].sort((a,b)=>a-b).map(h=><option value={h} key={h}>{h} mm</option>)}
            </select></label>}
          </div>
          <div className="flex gap-2">
            <button disabled={s.items.length>=200} onClick={()=>split(end,true)}>+ Section</button>
            {index>current.start ? <button onClick={()=>split(index)}>Split here</button> :
              group>0 && <button onClick={()=>patch({sections:s.sections!.filter((_,i)=>i!==group)})}>Merge above</button>}
          </div>
        </> : <><button onClick={()=>patch({sections:[{start:0,columns:s.columns,instruction:""}]})}>Use textbook layout</button>
        <div className="flex gap-2">
          {(["columns","rows"] as const).map(k => <label key={k} className="capitalize">Max {k==="columns"?"cols":"rows"}<select value={s[k]} onChange={e => patch({[k]:Number(e.target.value)})}>
            {Array.from({length:k==="rows"?10:3},(_,i) => <option key={i}>{i+1}</option>)}</select></label>)}
          <label>Space<select value={s.paper} onChange={e => patch({paper:e.target.value as Sheet["paper"]})}>{papers.map(p => <option key={p}>{p}</option>)}</select></label>
        </div></>}
        <hr/>
        <div className="flex items-center gap-1"><strong className="mr-auto">{current?"Part ":"Question "}{index+1-(current?.start??0)}</strong>
          <button title="Move earlier" disabled={index===(current?.start??0)} onClick={() => move(-1)}><ArrowUp size={15}/></button>
          <button title="Move later" disabled={index===end-1} onClick={() => move(1)}><ArrowDown size={15}/></button>
          <button title="Duplicate" disabled={s.items.length>=200} onClick={() => replace(index+1,0,item)}><Copy size={15}/></button>
          <button title="Delete" disabled={s.items.length===1} onClick={() => replace(index,1)}><Trash2 size={15}/></button>
        </div>
        {current && <button disabled={s.items.length>=200} onClick={()=>pick(true)}><Plus size={15}/>Representations</button>}
        {current && <div className="flex items-end gap-2">
          <label>Diagram<select value={item.diagram?.kind ?? (item.bars?"bars":item.line?"line":"")} onChange={e=>{
            const kind=e.target.value;
            if(kind==="bars") return;
            const next=kind==="line"?withLine(item,{slope:1,intercept:0}):
              kind?withDiagram(item,diagramDefaults[kind as keyof typeof diagramDefaults]):
              {question:item.question,answer:item.answer};
            replace(index,1,next);
          }}>
            <option value="">None</option><option value="line">Line graph</option>
            <option value="quadratic">Quadratic graph</option>
            <option value="region">Overlapping inequalities</option>
            <option value="triangle">Triangle angles</option>
            <option value="placeValue">Place value</option>
            <option value="factorTree">Factor tree</option><option value="primeVenn">Prime Venn</option>
            <option value="areaModel">Area model</option><option value="numberLine">Number line</option><option value="integerLine">Signed jump</option>
            <option value="ratioTable">Ratio table</option>{item.bars && <option value="bars">Sharing bars</option>}
          </select></label>
        </div>}
        {current && item.line && <LineControls line={item.line} change={line=>replace(index,1,withLine(item,line))}/>}
        {current && item.diagram && <DiagramControls diagram={item.diagram} change={d=>replace(index,1,withDiagram(item,d))}/>}
        {(["question","answer"] as const).map(k => <label key={k}>{k==="question"?"Prompt":"Answer"}<textarea rows={3} value={item[k]} onChange={e => replace(index,1,{...item,[k]:e.target.value})}/></label>)}
        <button disabled={s.items.length>=200} onClick={() => replace(index+1,0,{question:"",answer:""})}><Plus size={15}/>{current?"Add part":"Add question"}</button>
        <small>{saved?"Saved in this browser":"Unsaved — export JSON"} · A4 · {s.items.length} {current?"parts":"questions"}</small>
        {error && <p role="alert" className="text-red-700">{error}</p>}
      </aside>
      <div ref={canvas} className="ws-canvas">
        {s.sections ? <Book sheet={s} answers={answers} index={index} select={select} zoom={zoom}/> : <Grid sheet={s} answers={answers} index={index} select={select} zoom={zoom}/>}
      </div>
    </main>
  </div>;
}

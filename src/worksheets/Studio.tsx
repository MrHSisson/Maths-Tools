import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowDown, ArrowUp, Copy, Download, Plus, Printer, Trash2, Upload } from "lucide-react";
import { InlineMath } from "../shared/components/MathRenderer";
import { pages, papers, parseSheet, sample, type Sheet } from "./model";
import "./studio.css";

const templates = [
  sample("Two-step equations", 2, 5, "Lined", 10),
  sample("Fluency", 3, 6, "Blank", 18),
  sample("Exit ticket", 1, 3, "Squared", 3),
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

export default function Studio() {
  const [library, setLibrary] = useState(drafts);
  const [id, setId] = useState(() => {
    const requested = new URLSearchParams(location.search).get("id");
    return requested && library.has(requested) ? requested : library.keys().next().value ?? crypto.randomUUID();
  });
  const [s, set] = useState(library.get(id) ?? templates[0]);
  const [index, select] = useState(0);
  const [answers, show] = useState(false);
  const [error, warn] = useState("");
  const [saved, mark] = useState(false);
  const [zoom, scale] = useState(1);
  const canvas = useRef<HTMLDivElement>(null);
  const upload = useRef<HTMLInputElement>(null);
  const item = s.items[index];
  const sheets = pages(s);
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
    history.replaceState(history.state, "", "?id=" + id);
  }, [s, id]);

  function open(sheet: Sheet, key: string = crypto.randomUUID()) {
    setId(key); set(sheet); select(0); show(false); warn("");
    window.scrollTo(0,0);
  }
  function patch(change: Partial<Sheet>) { set({...s,...change}); warn(""); }
  function replace(at: number, remove: number, ...insert: typeof s.items) {
    const items = s.items.slice();
    items.splice(at, remove, ...insert);
    patch({items}); select(Math.min(at, items.length - 1));
  }
  function move(delta: number) {
    const items = s.items.slice();
    items.splice(index, 1);
    items.splice(index + delta, 0, item);
    patch({items}); select(index + delta);
  }
  async function print() {
    await document.fonts.ready;
    const bad = s.items.findIndex(q => !q.question.trim() || (answers && !q.answer.trim()));
    if (bad >= 0) { select(bad); warn("Complete question " + (bad+1) + " before printing."); return; }
    for (const el of canvas.current!.querySelectorAll<HTMLElement>(".ws-cell, .ws-head")) {
      if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1 || el.querySelector(".katex-error")) {
        warn("Check " + (el.title || "the heading") + ". Shorten it, check the maths or reduce rows and columns.");
        el.scrollIntoView({block:"center"}); return;
      }
    }
    window.print();
  }
  return <div className="ws">
    <style>{'@media print { @page { size:A4 portrait; margin:0 } body { margin:0 } }'}</style>
    <header className="ws-bar">
      <Link to="/deck-gallery" aria-label="Back to decks"><ArrowLeft size={18}/></Link>
      <strong>Worksheets</strong>
      <select aria-label="Local worksheets" value={id} onChange={e => open(library.get(e.target.value)!, e.target.value)}>
        {[...library].map(([key,d]) => <option key={key} value={key}>{d.title || "Untitled"}</option>)}
      </select>
      <select aria-label="New worksheet" value="" onChange={e => open(templates[Number(e.target.value)] ?? {...templates[0],title:"Untitled", instruction:"",items:[{question:"",answer:""}]})}>
        <option disabled value="">+ New</option>
        <option value="-1">Blank worksheet</option>{templates.map((t,i) => <option key={i} value={i}>{t.title}</option>)}
      </select>
      <input hidden type="file" accept=".json" ref={upload} onChange={async e => {
        const file = e.target.files?.[0]; e.target.value = "";
        if (file) try { open(parseSheet(await file.text())); } catch { warn("Could not read worksheet JSON. Your draft is unchanged."); }
      }}/>
      <button title="Import JSON" onClick={() => upload.current?.click()}><Upload size={16}/></button>
      <a title="Export JSON" download={(s.title || "worksheet") + ".json"} href={"data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(s,null,2))}><Download size={16}/></a>
      <div className="ml-auto flex gap-1">{["Pupil","Answers"].map((label,i) => <button key={label} aria-pressed={answers === !!i} onClick={() => {show(!!i); warn("");}}>{label}</button>)}</div>
      <button className="ws-primary" onClick={print}><Printer size={16}/>Print / PDF</button>
    </header>
    <main>
      <aside>
        <label>Title<input value={s.title} onChange={e => patch({title:e.target.value})}/></label>
        <label>Instructions<textarea value={s.instruction} onChange={e => patch({instruction:e.target.value})}/></label>
        <div className="flex gap-2">
          {(["columns","rows"] as const).map(k => <label key={k} className="capitalize">{k}<select value={s[k]} onChange={e => patch({[k]:Number(e.target.value)})}>
            {Array.from({length:k==="rows"?10:3},(_,i) => <option key={i}>{i+1}</option>)}</select></label>)}
          <label>Space<select value={s.paper} onChange={e => patch({paper:e.target.value as Sheet["paper"]})}>{papers.map(p => <option key={p}>{p}</option>)}</select></label>
        </div>
        <hr/>
        <div className="flex items-center gap-1"><strong className="mr-auto">Question {index+1}</strong>
          <button title="Move earlier" disabled={!index} onClick={() => move(-1)}><ArrowUp size={15}/></button>
          <button title="Move later" disabled={index===s.items.length-1} onClick={() => move(1)}><ArrowDown size={15}/></button>
          <button title="Duplicate" disabled={s.items.length>=200} onClick={() => replace(index+1,0,item)}><Copy size={15}/></button>
          <button title="Delete" disabled={s.items.length===1} onClick={() => replace(index,1)}><Trash2 size={15}/></button>
        </div>
        {(["question","answer"] as const).map(k => <label key={k}>{k==="question"?"Prompt":"Answer"}<textarea rows={3} value={item[k]} onChange={e => replace(index,1,{...item,[k]:e.target.value})}/></label>)}
        <button disabled={s.items.length>=200} onClick={() => replace(index+1,0,{question:"",answer:""})}><Plus size={15}/>Add question</button>
        <small>{saved?"Saved in this browser":"Unsaved — export JSON"} · A4 · {s.items.length} questions</small>
        {error && <p role="alert" className="text-red-700">{error}</p>}
      </aside>
      <div ref={canvas} className="ws-canvas">
        {sheets.map((group,p) => <article key={p} style={{zoom}}>
          <div className="ws-head">
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest"><span>{answers?"Answer sheet":"Practice"}</span>{!answers && <span>Name ___________________</span>}</div>
            <h1>{s.title}</h1><InlineMath text={s.instruction}/>
          </div>
          <div className="ws-grid" style={{gridTemplateColumns:"repeat("+s.columns+",minmax(0,1fr))",gridTemplateRows:"repeat("+s.rows+",minmax(0,1fr))"}}>
            {group.map((q,i) => {
              const n = p*s.rows*s.columns+i;
              return <button key={n} title={"Question "+(n+1)} className="ws-cell" aria-pressed={n===index} onClick={() => select(n)}>
                <b>{n+1}</b><div><InlineMath text={q.question}/></div>
                {answers ? <div className="ws-answer"><InlineMath text={q.answer}/></div> : <div className={s.paper}/>}
              </button>;
            })}
          </div>
          <footer>Maths Tools <span>{p+1} / {sheets.length}</span></footer>
        </article>)}
      </div>
    </main>
  </div>;
}

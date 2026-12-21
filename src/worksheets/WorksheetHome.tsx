import {useState} from "react";
import {ArrowUpRight, Cloud, FileText, Plus, Search, Upload} from "lucide-react";
import { TeachingHeader } from "../components/TeachingNav";
import { PAGE_BG } from "../shared/colors";
import { PrintableLibrary } from "../tools/TeacherTools/Printables";
import type {Sheet} from "./model";

export default function WorksheetHome({area, setArea, library, templates, open, upload, shared}: {
  area: string; setArea: (area:string)=>void;
  library: Map<string,Sheet>; templates: Sheet[]; open:(s:Sheet,key?:string)=>void;
  upload:()=>void; shared?:()=>void;
}) {
  const [query, search] = useState("");

  const matches = (s:Sheet) => (s.title || "Untitled").toLowerCase().includes(query.trim().toLowerCase());
  const recent = [...library].filter(([,s])=>matches(s));
  const examples = templates.filter(matches);
  return <div className="min-h-screen text-slate-900" style={{ backgroundColor: PAGE_BG }}>
    <TeachingHeader title="Worksheets">
        <button className="ml-auto flex h-11 items-center gap-2 text-sm font-semibold text-white" onClick={upload} title="Import JSON" aria-label="Import JSON">
          <Upload size={17}/><span className="hidden sm:inline">Import</span>
        </button>
    </TeachingHeader>
    <main className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:pt-10">
      <nav aria-label="Worksheet sections" className="mb-5 flex gap-4 border-b border-slate-300 text-sm font-semibold sm:gap-7 sm:text-base">
        {[["mine","My worksheets"],["templates","Templates"],["printables","Printables"]].map(([id,label]) =>
          <button key={id} aria-pressed={area===id} onClick={()=>{setArea(id);search("");}}
            className="min-h-11 border-b-2 border-transparent text-slate-500 aria-pressed:border-blue-900 aria-pressed:text-blue-900">{label}</button>)}
      </nav>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <label className="mr-auto flex h-11 w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-slate-500 focus-within:ring-2 sm:w-80">
          <Search size={17}/><input className="min-w-0 flex-1 text-sm outline-none" type="search" aria-label="Search worksheets" placeholder={area==="mine" ? "Search my worksheets" : "Search "+area} value={query} onChange={e=>search(e.target.value)}/>
        </label>
        {shared && <button className="flex h-11 items-center gap-2 rounded-xl border bg-white px-3 text-sm font-semibold" onClick={shared}><Cloud size={16}/>Shared library</button>}
        <button className="flex h-11 items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white" onClick={()=>open({...templates[2],title:"Untitled",instruction:"",items:[{question:"",answer:""}]})}><Plus size={17}/>New worksheet</button>
      </div>
      {area==="mine" && <section className="mb-9">
        <h2 className="mb-3 font-semibold">Recent on this device</h2>
        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
          {recent.map(([key,s])=><button key={key} className="flex w-full items-center gap-3 px-4 py-4 text-left text-sm hover:bg-slate-50" onClick={()=>open(s,key)}>
            <FileText size={18} className="shrink-0 text-slate-500"/><span className="truncate font-semibold">{s.title || "Untitled"}</span>
            <span className="ml-auto shrink-0 text-xs text-slate-500">{s.items.length} {s.sections?"parts":"questions"}</span><ArrowUpRight size={15}/>
          </button>)}
          {!recent.length && <p className="p-4 text-sm">{library.size ? "No matching drafts" : "Your saved worksheets will appear here. Create a worksheet or start from Templates."}</p>}
        </div>
      </section>}
      {area==="printables" && <PrintableLibrary query={query}/>}
      {area==="templates" && <section>
      <h2 className="mb-3 font-semibold">Start from a template</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {examples.map(s=><button key={s.title} onClick={()=>open(s)} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-slate-400">
          <span aria-hidden className="grid h-20 w-16 shrink-0 place-items-center rounded-lg bg-stone-100">
            <span className="h-16 w-12 rounded-sm border bg-white p-1.5 shadow-sm">
              <span className="mb-2 block h-1 w-6 bg-slate-600"/>
              <span className="grid gap-1" style={{gridTemplateColumns:"repeat("+(s.sections?.[0].columns??s.columns)+",1fr)"}}>
                {s.items.slice(0,6).map((_,i)=><span key={i} className="h-0.5 bg-slate-300"/>)}
              </span>
            </span>
          </span>
          <span className="text-sm font-semibold">{s.title}<span className="mt-1 block text-xs font-normal text-slate-500">{s.sections?"Textbook":"Grid"} · {s.items.length} {s.sections?"parts":"questions"}</span></span>
        </button>)}
        {!examples.length && <p className="text-sm text-slate-500">No matching templates</p>}
      </div>
      </section>}
    </main>
  </div>;
}

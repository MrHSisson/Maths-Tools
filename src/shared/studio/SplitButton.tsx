import { useState } from "react";
import { Columns } from "lucide-react";
import { SPLITS, type SplitId } from "./splits";

/** The question page's picture size: a button tucked onto the top left corner of the picture's panel that opens the four shares. Laptop only. */
export function SplitButton({ value, onPick }: { value: SplitId; onPick: (id: SplitId) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute -left-px -top-px z-10 hidden items-center lg:flex" onMouseLeave={() => setOpen(false)}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Picture size" title="Picture size" className="flex h-8 w-8 items-center justify-center rounded-br-lg rounded-tl-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900"><Columns size={16} /></button>
      {open && (
        <div role="group" aria-label="Picture : question" className="ml-1 flex overflow-hidden rounded-full bg-white shadow-card ring-1 ring-slate-300">
          {SPLITS.map((x) => <button key={x.id} onClick={() => { onPick(x.id); setOpen(false); }} aria-pressed={x.id === value} title={x.title} className={`h-8 px-3 text-xs font-semibold ${x.id === value ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-50"}`}>{x.label}</button>)}
        </div>
      )}
    </div>
  );
}

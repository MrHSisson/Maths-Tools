import { useEffect, useState } from "react";
import { Link2, Printer, RotateCcw, Trash2, X } from "lucide-react";
import type { SavedItem } from "../savedLists";

// The saved-questions print page: the questions saved on this device, printed as questions, answers or both. Opened from the pin control's panel
// or the burger menu. Questions are saved as recipes (the tab, level, options and seed), so printing rebuilds each one; the link carries the
// whole list to another device. Only sub-tools with a print sheet can be printed; the rest can still be reloaded.

interface Props {
  items: SavedItem[];
  /** what a saved question is called in the list: its sub-tool here, its tool's name when it belongs to another tool */
  label: (item: SavedItem) => string;
  /** the saved question can be printed from this page (this tool, and its sub-tool has a print sheet) */
  printable: (item: SavedItem) => boolean;
  /** the saved question belongs to the tool this page is */
  here: (item: SavedItem) => boolean;
  busy: string | null;
  note: string | null;
  onLoad: (item: SavedItem) => void;
  onRemove: (item: SavedItem) => void;
  onClear: () => void;
  onPrint: (mode: "questions" | "answers" | "both") => void;
  onCopyLink: () => void;
  onClose: () => void;
}

export default function PrintBasket({ items, label, printable, here, busy, note, onLoad, onRemove, onClear, onPrint, onCopyLink, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const [mode, setMode] = useState<"questions" | "answers" | "both">("both");
  const empty = items.length === 0;
  const canPrint = !empty && !busy && items.some(printable);
  const icon = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 disabled:opacity-40";
  return (
    <div className="fixed inset-0 z-[400] flex items-end justify-center bg-slate-900/40 sm:items-center sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Saved questions" onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl ring-1 ring-slate-200 sm:max-w-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <div className="flex items-baseline gap-2">
            <h2 className="text-lg font-semibold text-slate-900">Saved questions</h2>
            <span className="text-sm text-slate-400">{items.length}</span>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={onCopyLink} disabled={empty} aria-label="Copy a link to this list" title="Copy a link to this list" className={icon}><Link2 size={18} /></button>
            <button onClick={() => { if (window.confirm("Remove all saved questions from this list?")) onClear(); }} disabled={empty} aria-label="Remove all" title="Remove all" className={`${icon} hover:!text-red-600`}><Trash2 size={18} /></button>
            <button onClick={onClose} aria-label="Close" className={icon}><X size={20} /></button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {empty ? (
            <p className="px-5 py-10 text-center text-sm text-slate-400">Nothing saved yet.</p>
          ) : (
            <ol className="divide-y divide-slate-100">
              {items.map((it, i) => (
                <li key={`${it.tab}-${it.level}-${it.seed}-${i}`} className={`flex items-center gap-3 px-5 py-3 ${printable(it) ? "" : "opacity-60"}`}>
                  <span className="w-5 shrink-0 text-sm font-semibold text-slate-300">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-slate-900">{label(it)}<span className="font-normal text-slate-400"> · Level {it.level}</span>{!printable(it) && <span className="ml-2 text-xs font-normal text-slate-400">{here(it) ? "can't be printed" : "other tool"}</span>}</div>
                    <div className="truncate text-sm text-slate-500">{it.preview}</div>
                  </div>
                  <button onClick={() => onLoad(it)} aria-label={`Open question ${i + 1}`} title="Open this question" className={`${icon} hover:!text-indigo-600`}><RotateCcw size={17} /></button>
                  <button onClick={() => onRemove(it)} aria-label={`Remove question ${i + 1}`} title="Remove" className={`${icon} hover:!text-red-600`}><Trash2 size={17} /></button>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3.5">
          {(busy || note) && <p className="mb-2 text-sm text-slate-600">{busy ?? note}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex rounded-full bg-white p-1 ring-1 ring-slate-300" role="group" aria-label="What to print">
              {([["questions", "Questions"], ["answers", "Answers"], ["both", "Both"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setMode(k)} aria-pressed={mode === k}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${mode === k ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>{l}</button>
              ))}
            </div>
            <span className="flex-1" />
            <button onClick={() => onPrint(mode)} disabled={!canPrint} data-trusted-click
              className="inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-40"><Printer size={17} /> Print</button>
          </div>
        </div>
      </div>
    </div>
  );
}

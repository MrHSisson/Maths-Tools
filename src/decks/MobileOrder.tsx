import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, GripVertical, X } from "lucide-react";
import { moveIndex } from "./geometry";

type Item = { id: string; title: string };
export const tap = "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-xl text-sm font-semibold text-blue-900 active:bg-blue-50 disabled:opacity-30";
export const primary = tap + " bg-blue-900 px-4 !text-white active:!bg-blue-800";

export function MobileOrder({ items, title, save, close, action = "Save order" }: {
  items: Item[]; action?: string; title: string; save: (ids: string[]) => Promise<string | null>; close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [rows, setRows] = useState(items);
  const [target, setTarget] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { const node = dialog.current!; node.showModal(); return () => node.close(); }, []);
  const move = (i: number, to: number) => {
    if (to < 0 || to >= rows.length || busy) return;
    setRows(moveIndex(rows, i, to));
    requestAnimationFrame(() => dialog.current?.querySelectorAll("[data-place]")[to]?.scrollIntoView({ block: "nearest" }));
  };
  const submit = async () => {
    setBusy(true);
    const failure = await save(rows.map(row => row.id));
    if (failure) { setError(failure); setBusy(false); } else close();
  };
  return <dialog ref={dialog} aria-label={title} onCancel={e => { e.preventDefault(); if (!busy) close(); }}
    className="m-auto mb-0 w-full max-w-lg max-h-[94dvh] rounded-t-2xl bg-white p-0 text-slate-900 backdrop:bg-slate-900/40">
    <div className="flex max-h-[94dvh] flex-col">
      <header className="flex shrink-0 items-center gap-2 border-b px-4 py-2">
        <button disabled={busy} aria-label="Cancel order" className={tap} onClick={close}><X size={19}/></button>
        <h2 className="flex-1 font-semibold">{title}</h2>
        <button className={primary} disabled={busy} onClick={submit}>{busy ? "Saving…" : action}</button>
      </header>
      {error && <p className="p-3 text-red-700" role="alert">{error}</p>}
      <div className="overflow-y-auto overscroll-contain pb-[max(1rem,env(safe-area-inset-bottom))]">
        {rows.map((row, i) => <div key={row.id} data-place={i} className={`flex items-center border-b px-1 py-1 ${target === i ? "bg-blue-100" : ""}`}>
          <button disabled={busy} aria-label={`Drag ${row.title}`} className={tap + " touch-none select-none"}
            onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setTarget(i); }}
            onPointerMove={e => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-place]");
              setTarget(hit ? Number(hit.dataset.place) : null);
            }}
            onPointerCancel={() => setTarget(null)}
            onPointerUp={() => { if (target !== null) move(i, target); setTarget(null); }}>
            <GripVertical size={18}/></button>
          <button className="h-11 min-w-11 rounded-lg bg-slate-100 text-sm font-medium" aria-label={`Position of ${row.title}`} disabled={busy}
            onClick={() => {
              const n = Number(prompt(`Move to position (1–${rows.length})`, String(i+1)));
              if (Number.isInteger(n) && n >= 1 && n <= rows.length) move(i, n-1);
            }}>{i + 1}</button>
          <span className="line-clamp-2 min-w-0 flex-1 px-2 text-sm">{row.title}</span>
          <button className={tap} aria-label={`Move ${row.title} earlier`} disabled={!i || busy} onClick={() => move(i, i-1)}><ArrowUp size={18}/></button>
          <button className={tap} aria-label={`Move ${row.title} later`} disabled={i === rows.length-1 || busy} onClick={() => move(i, i+1)}><ArrowDown size={18}/></button>
        </div>)}
      </div>
    </div>
  </dialog>;
}

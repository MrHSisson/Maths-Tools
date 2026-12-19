import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

/** The question-type picker at the top of a ToolShell tool: a quiet button showing the current type, opening a small menu of every type
 *  (name, and the one-sentence purpose under it). Esc or a click outside closes it; the arrow keys move through it. */
export function SubToolMenu({ items, current, onPick, label = "Question type", align = "left", narrow = false }: { items: { key: string; name: string; purpose?: string }[]; current: string; onPick: (key: string) => void; /** what the button is for, read out by a screen reader */ label?: string; /** which edge of the button the menu lines up with (a button at the right of a row opens leftwards) */ align?: "left" | "right"; /** a short menu for short names (no purposes) */ narrow?: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const btns = Array.from(wrap.current?.querySelectorAll<HTMLButtonElement>("[role=menuitemradio]") ?? []);
        const i = btns.indexOf(document.activeElement as HTMLButtonElement);
        btns[(i + (e.key === "ArrowDown" ? 1 : -1) + btns.length) % btns.length]?.focus();
      }
    };
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", off); document.removeEventListener("keydown", key); };
  }, [open]);
  const cur = items.find((i) => i.key === current);
  return (
    <div ref={wrap} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} aria-label={label}
        className="inline-flex h-9 items-center gap-2 rounded-full bg-white pl-4 pr-3 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-300 transition hover:bg-slate-50">
        {cur?.name}
        <ChevronDown size={16} className={`text-slate-500 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div role="menu" className={`absolute ${align === "right" ? "right-0" : "left-0"} top-full z-40 mt-2 ${narrow ? "w-44" : "w-80"} max-w-[85vw] overflow-hidden rounded-2xl bg-white p-1.5 shadow-lift ring-1 ring-slate-300`}>
          {items.map((it) => (
            <button key={it.key} role="menuitemradio" aria-checked={it.key === current} onClick={() => { setOpen(false); onPick(it.key); }}
              className={`flex w-full items-start gap-3 whitespace-normal rounded-xl px-3 py-2.5 text-left transition ${it.key === current ? "bg-indigo-50" : "hover:bg-slate-50"}`}>
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-indigo-600">{it.key === current && <Check size={16} strokeWidth={3} />}</span>
              <span className="min-w-0">
                <span className={`block text-sm font-semibold ${it.key === current ? "text-indigo-700" : "text-slate-900"}`}>{it.name}</span>
                {it.purpose && <span className="mt-0.5 block text-xs leading-snug text-slate-500">{it.purpose}</span>}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

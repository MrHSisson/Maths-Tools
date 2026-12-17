import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Bookmark, Check, ChevronDown, Pencil, Pin, Plus, Printer, Trash2, X } from "lucide-react";
import type { QuestionKeeperMenu } from "../questionKeeper";
import { useLayoutMode } from "../layoutMode";
import { useRestyle } from "../useRestyle";

/** The saved-questions control (toolbar; phone: the bottom bar). The main half saves / unsaves the question on screen (filled while it is
 *  saved; disabled when the list is full or the question cannot be saved). The attached chevron opens one panel: save, printing the saved
 *  questions (where the shell can), and the saved and recent questions to go back to. */
/** a question's label: its first line, and (after a line break) what tells it from the others, quieter underneath */
const Label = ({ text }: { text: string }) => {
  const [a, b] = text.split("\n");
  return <><span className="block truncate text-sm text-gray-700">{a}</span>{b && <span className="block truncate text-xs text-gray-400">{b}</span>}</>;
};

export function PinButton({ keeper, size = "bar", studio = false }: { keeper?: QuestionKeeperMenu; size?: "bar" | "phone"; /** the Studio look: a round pill in the indigo of the Studio pages */ studio?: boolean }) {
  const restyle = useRestyle();
  const [open, setOpen] = useState(false);
  // on a phone or a touch screen the controls are touch targets (40px); the panel opens towards the side that has room, so it never runs off the screen
  const touch = useLayoutMode().phone || (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches);   // a finger on a tablet held sideways too
  const wrap = useRef<HTMLDivElement>(null);
  const [alignLeft, setAlignLeft] = useState(false);
  useLayoutEffect(() => {
    if (!open || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect(), panelW = Math.min(320, window.innerWidth * 0.86);
    setAlignLeft(r.right - panelW < 8 && r.left + panelW <= window.innerWidth - 8);
  }, [open]);
  // naming a list: a new one, or this one renamed
  const [naming, setNaming] = useState<null | "new" | "rename">(null);
  const [name, setName] = useState("");
  // the panel closes when you press anywhere else
  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { if (!(e.target as Element | null)?.closest?.("[data-saved-split]")) { setOpen(false); setNaming(null); } };
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setNaming(null); } };
    document.addEventListener("mousedown", h);
    document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", h); document.removeEventListener("keydown", k); };
  }, [open]);
  if (!keeper) return null;
  const { isPinned, canPin, basket } = keeper;
  const phone = size === "phone";
  const title = isPinned ? "Remove from the saved list" : canPin ? "Save this question to come back to it" : `${keeper.maxPins} questions saved: remove one first`;
  const tone = studio ? (isPinned ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-white text-slate-700 hover:bg-slate-50") : isPinned ? "bg-blue-900 text-white hover:bg-blue-800" : "bg-white text-blue-900 hover:bg-slate-50";
  const row = `flex w-full items-center gap-2.5 px-4 text-left text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 ${touch ? "py-3" : "py-2.5"}`;
  const head = "px-4 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400";
  const go = (id: string) => { keeper.onPick(id); setOpen(false); };
  const lists = keeper.lists;
  const startNaming = (m: "new" | "rename") => { setName(m === "rename" ? keeper.currentListName ?? "" : ""); setNaming(m); };
  const submitName = () => {
    if (name.trim()) { if (naming === "new") keeper.onCreateList?.(name); else keeper.onRenameList?.(name); }
    setNaming(null);
  };
  const removeList = () => {
    const n = keeper.currentListName ?? "this list";
    if (window.confirm(`Delete the list "${n}" and the ${keeper.pins.length} question${keeper.pins.length === 1 ? "" : "s"} in it?`)) keeper.onDeleteList?.();
  };
  const iconBtn = `flex shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 ${touch ? "h-10 w-10" : "h-8 w-8"}`;
  const field = touch ? "h-10" : "h-8";
  return (
    <div ref={wrap} className="relative shrink-0" data-saved-split>
      {studio ? (
        <button onClick={() => setOpen((o) => !o)} aria-label="Saved questions" aria-expanded={open} title="Saved and recent questions"
          className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold ring-1 ${keeper.pins.length > 0 ? "bg-indigo-50 text-indigo-700 ring-indigo-200 hover:bg-indigo-100" : "bg-white text-slate-700 ring-slate-300 hover:bg-slate-50"}`}>
          <Bookmark size={16} fill={isPinned ? "currentColor" : "none"} />{keeper.pins.length > 0 && <span>{keeper.pins.length}</span>}
        </button>
      ) : (
      <div className={`flex overflow-hidden ${studio ? "h-9 rounded-full ring-1 ring-slate-300" : `${restyle ? "rounded-full" : "rounded-xl"} border border-slate-200 ${phone ? "h-12" : "h-10"}`}`}>
        <button onClick={keeper.onPin} disabled={!canPin} aria-label={title} aria-pressed={isPinned} title={title}
          className={`flex items-center justify-center disabled:opacity-40 ${tone} ${phone ? "w-11" : studio ? "w-9" : "w-9 xl:w-10"}`}>
          <Pin size={phone ? 20 : 18} fill={isPinned ? "currentColor" : "none"} />
        </button>
        <button onClick={() => setOpen((o) => !o)} aria-label="Saved questions" aria-expanded={open} title="Saved and recent questions"
          className={`flex items-center justify-center border-l border-slate-200 bg-white hover:bg-slate-50 ${studio ? "text-slate-600" : "text-blue-900"} ${touch ? "w-10" : "w-6"}`}>
          <ChevronDown size={14} style={{ transition: "transform 0.15s", transform: open ? "rotate(180deg)" : "rotate(0)" }} />
        </button>
      </div>
      )}
      {!studio && keeper.saved && keeper.pins.length > 0 && <span className="pointer-events-none absolute -top-1.5 -right-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-emerald-600 px-1 text-[11px] font-bold text-white">{keeper.pins.length}</span>}
      {keeper.notice && <div role="status" className="fixed bottom-24 left-1/2 z-[500] w-[min(26rem,90vw)] -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lift">{keeper.notice}</div>}
      {open && (
        <div className={`z-50 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lift ${phone
          // phone-width screens: across the screen just above the bottom bar; wider screens: above the control
          ? `fixed inset-x-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] sm:absolute sm:inset-x-auto sm:bottom-full sm:mb-1.5 sm:w-80 ${alignLeft ? "sm:left-0" : "sm:right-0"}`
          : `absolute top-full mt-1.5 w-72 max-w-[86vw] ${alignLeft ? "left-0" : "right-0"}`}`}>
          {lists && (
            <div className="border-b border-gray-100 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <select value={keeper.currentListId} onChange={(e) => keeper.onSelectList?.(e.target.value)} aria-label="Saved list"
                  className={`${field} min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2 text-sm font-semibold text-gray-800`}>
                  {lists.map((l) => <option key={l.id} value={l.id}>{l.name} ({l.count})</option>)}
                </select>
                <button onClick={() => startNaming("new")} aria-label="New list" title="New list" className={iconBtn}><Plus size={15} /></button>
                <button onClick={() => startNaming("rename")} aria-label="Rename this list" title="Rename this list" className={iconBtn}><Pencil size={14} /></button>
                <button onClick={removeList} disabled={lists.length < 2} aria-label="Delete this list" title="Delete this list" className={iconBtn}><Trash2 size={14} /></button>
              </div>
              {naming && (
                <form onSubmit={(e) => { e.preventDefault(); submitName(); }} className="mt-2 flex items-center gap-1.5">
                  <input autoFocus value={name} onChange={(e) => setName(e.target.value)} maxLength={40} aria-label={naming === "new" ? "Name for the new list" : "New name for this list"}
                    placeholder={naming === "new" ? "Name the list, e.g. Year 10 Tuesday" : "List name"} className={`${field} min-w-0 flex-1 rounded-lg border border-slate-300 px-2 text-sm`} />
                  <button type="submit" aria-label="Save the name" className={iconBtn}><Check size={15} /></button>
                  <button type="button" onClick={() => setNaming(null)} aria-label="Cancel" className={iconBtn}><X size={15} /></button>
                </form>
              )}
            </div>
          )}
          {(
            <button className={`${row} ${studio ? "font-semibold text-indigo-700" : ""}`} onClick={() => { keeper.onPin(); if (!studio) setOpen(false); }} disabled={!canPin}>
              {studio ? <Bookmark size={16} className="shrink-0" fill={isPinned ? "currentColor" : "none"} /> : <Pin size={16} className="shrink-0" fill={isPinned ? "currentColor" : "none"} />}{isPinned ? (studio ? "Saved: tap to remove" : "Remove from this list") : canPin ? (studio ? "Save this question" : `Save to ${keeper.currentListName ?? "saved"}`) : `List full (${keeper.maxPins}): remove one first`}
            </button>
          )}
          {basket && (studio ? keeper.pins.length > 0 : true) && (
            <button className={row} onClick={() => { basket.onOpen(); setOpen(false); }}>
              <Printer size={16} className="shrink-0" />{studio ? `Print saved questions (${basket.count})` : `Print saved questions (${basket.count})…`}
            </button>
          )}
          <div className="border-t border-gray-100">
            {studio && keeper.pins.length === 0 && keeper.history.length === 0 && <div className="px-4 py-3 text-xs text-gray-400">Nothing here yet.</div>}
            {(!studio || keeper.pins.length > 0) && <div className={head}>{studio ? "Saved" : `${keeper.currentListName ?? "Saved"} (${keeper.pins.length}/${keeper.maxPins})`}</div>}
            {!studio && keeper.pins.length === 0 && <div className="px-4 pb-2 text-xs text-gray-400">Nothing in this list yet: save a question to come back to it.</div>}
            {keeper.pins.map((h) => (
              <div key={h.id} className={`flex items-center ${h.id === keeper.currentId ? (studio ? "bg-indigo-50" : "bg-blue-50") : ""}`}>
                <button onClick={() => go(h.id)} title={h.label} className={`min-w-0 flex-1 px-4 text-left hover:bg-gray-50 ${touch ? "py-3" : "py-2"}`}><Label text={h.label} /></button>
                <button onClick={() => keeper.onUnpin(h.id)} aria-label="Remove from saved" className={`flex shrink-0 items-center justify-center text-gray-400 hover:text-gray-700 ${touch ? "h-10 w-10" : "h-9 w-9"}`}><X size={15} /></button>
              </div>
            ))}
            {(!studio || keeper.history.length > 0) && <div className={head}>Recent</div>}
            {!studio && keeper.history.length === 0 && <div className="px-4 pb-2 text-xs text-gray-400">Questions you move on from appear here.</div>}
            {keeper.history.map((h) => (
              <button key={h.id} onClick={() => go(h.id)} title={h.label} className={`block w-full px-4 text-left hover:bg-gray-50 ${touch ? "py-3" : "py-2"}`}><Label text={h.label} /></button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

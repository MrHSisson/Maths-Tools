import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Copy, ListOrdered, Pencil, Play, Trash2, Undo2 } from "lucide-react";
import { CANVAS_W, type DeckDef, type DeckElement, type Slide } from "./types";
import { reIdSlide } from "./EditorPanels";
import { SlideCanvas } from "./SlideCanvas";
import { changeText } from "./textStyles";
import { MobileOrder, primary, tap } from "./MobileOrder";
import { loadDeck, saveMobileDeck, saveVersion } from "./store";
import { QuestionWorkspace } from "./QuestionWorkspace";
import { GeneratorDialog, type GeneratorElement } from "./GeneratorDialog";

const field = "mt-1 w-full rounded-xl border border-slate-300 bg-white p-3 text-base font-normal text-slate-900";
const label = "block text-sm font-medium text-slate-600";

function Thumbnail({ slide }: { slide: Slide }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    el.setAttribute("inert", "");
    const observer = new ResizeObserver(() => setWidth(el.clientWidth));
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) observer.observe(el);
      else { observer.unobserve(el); setWidth(0); }
    }, { rootMargin: "300px" });
    visible.observe(el);
    return () => { observer.disconnect(); visible.disconnect(); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none aspect-video w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
    {width > 0 && <SlideCanvas slide={slide} scale={width / CANVAS_W} />}
  </div>;
}

function QuickEdit({ start, deck, done, close }: { start: Slide; deck: DeckDef; done: (slide: Slide) => void; close: () => void }) {
  const [slide, setSlide] = useState(start);
  const [generator, setGenerator] = useState<GeneratorElement>();
  const [question, setQuestion] = useState<Extract<DeckElement, {kind: "questions" | "grid"}>>();
  const replace = (el: DeckElement) => setSlide(s => ({ ...s, els: s.els.map(old => old.id === el.id ? el : old) }));
  return <div className="mx-auto max-w-lg space-y-4 p-4 pb-16">
    <header className="sticky top-0 z-10 flex items-center justify-between bg-white py-2">
      <button className={tap} onClick={() => { if (start === slide || confirm("Discard slide changes?")) close(); }}>Cancel</button>
      <h1 className="font-semibold">Quick edit</h1>
      <button className={primary} disabled={!slide.title.trim()} onClick={() => done(slide)}>Done</button>
    </header>
    <Thumbnail slide={slide}/>
    <label className={label}>Slide name<input className={field} value={slide.title} onChange={e => setSlide({ ...slide, title: e.target.value })}/></label>
    {slide.els.map(el => {
      if (el.kind === "text") return <label key={el.id} className={label}>Slide text
        <textarea rows={Math.min(8, Math.max(2, el.text.split("\n").length))} className={field} value={el.text}
          onChange={e => replace({ ...el, ...changeText(el, e.target.value, e.target.selectionStart) })}/>
      </label>;
      if (el.kind === "questions" || (el.kind === "grid" && el.items?.length)) return <button className={tap + " w-full bg-blue-50"} key={el.id} onClick={() => setQuestion(el)}>Edit questions ({el.items?.length})</button>;
      if (el.kind === "generator" || (el.kind === "worksheet" && !el.authored && !el.pin)) return <button className={tap + " w-full bg-blue-50"} key={el.id} onClick={() => setGenerator(el)}>Edit generator</button>;
      return null;
    })}
    {generator && <GeneratorDialog start={generator} brief={slide.brief} onClose={() => setGenerator(undefined)} onApply={el => { replace(el); setGenerator(undefined); }}/>}
    {question && <QuestionWorkspace start={question.items ?? []} grid={question.kind === "grid"} tool={deck.tool ?? "estimation"}
      draftKey={`${deck.id}:${question.id}`} context={{ title: slide.title, brief: slide.brief }}
      mode={slide.family === "depth" ? "depth" : "skill"}
      display={question.kind === "questions" ? { presentation: question.presentation, visualiser: question.visualiser } : {}}
      onClose={() => setQuestion(undefined)} onApply={(items, context, display) => {
        const next = question.kind === "grid" ? { ...question, items, bank: [] } : { ...question, items, ...display };
        setSlide({ ...slide, ...context, els: slide.els.map(el => el.id === question.id ? next : el) });
      }}/>}
  </div>;
}

// Session drafts never enter the shared lesson until Save. Ignore a draft if
// another tab or device has replaced the working copy it was based on.
function recover(start: DeckDef): DeckDef {
  try {
    const draft = JSON.parse(sessionStorage.getItem("phone-draft:" + start.id) ?? "null");
    if (draft?.deck?.id === start.id && draft.base === start.updatedAt && Array.isArray(draft.deck.slides)) return draft.deck;
  } catch { /* A blocked session store leaves explicit saves available. */ }
  return start;
}

export function MobileDeck({ start }: { start: DeckDef }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [saved, setSaved] = useState(start);
  const [deck, setDeck] = useState(() => recover(start));
  const [history, setHistory] = useState<DeckDef[]>(() => deck === start ? [] : [start]);
  const [order, setOrder] = useState(false);
  const [editing, setEditing] = useState<Slide>();
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(deck === start ? "" : "Recovered unsaved changes. Undo to discard.");
  const [retry, setRetry] = useState(() => {
    try { return !!start.updatedAt && localStorage.getItem("phone-retry:" + start.id) === start.updatedAt; } catch { return false; }
  });
  const dirty = deck !== saved;
  const draftKey = "phone-draft:" + start.id;
  useEffect(() => {
    try {
      if (dirty) sessionStorage.setItem(draftKey, JSON.stringify({ base: saved.updatedAt, deck }));
      else sessionStorage.removeItem(draftKey);
    } catch { /* The in-memory draft still works. */ }
  }, [deck, saved, dirty, draftKey]);
  useEffect(() => {
    if (!dirty && !editing && !busy) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = true; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, editing, busy]);
  const apply = (next: DeckDef) => {
    setHistory(h => [...h.slice(-19), deck]); setDeck(next); setSelected([]); setStatus("");
  };
  const save = async () => {
    if (!deck.title.trim() || busy) return;
    const current = loadDeck(deck.id);
    if (JSON.stringify(current) !== JSON.stringify(saved)) {
      setStatus("This lesson changed in another tab. Reopen it before saving."); return;
    }
    setBusy(true); setStatus("Saving…");
    if (dirty) saveVersion(saved, "Before mobile edits");
    const result = await saveMobileDeck(deck);
    setBusy(false);
    if (result === "full") { setStatus("Storage full. Your changes are still open."); return; }
    const fresh = loadDeck(deck.id) ?? deck;
    try {
      if (result === "local" && fresh.updatedAt) localStorage.setItem("phone-retry:" + deck.id, fresh.updatedAt);
      else localStorage.removeItem("phone-retry:" + deck.id);
    } catch { /* Keep the retry button available in memory. */ }
    setDeck(fresh); setSaved(fresh); setHistory([]); setRetry(result === "local");
    setStatus(result === "local" ? "Saved on this phone only. Retry when connected." : "Saved across devices");
  };
  if (editing) return <QuickEdit start={editing} deck={deck} close={() => setEditing(undefined)} done={slide => {
    if (slide !== editing) apply({ ...deck, slides: deck.slides.map(s => s.id === slide.id ? slide : s) });
    setEditing(undefined);
  }}/>;
  const chosen = deck.slides.filter(s => selected.includes(s.id));
  const back = () => {
    if (dirty && !confirm("Discard unsaved changes to this deck?")) return;
    try { sessionStorage.removeItem(draftKey); } catch { /* no stored draft */ }
    const folder = location.state?.folder;
    navigate(folder ? `/deck-gallery?folder=${encodeURIComponent(folder)}` : "/deck-gallery", { replace: true });
  };
  return <main className="min-h-screen bg-slate-50 text-slate-900">
    <header className="sticky top-0 z-10 border-b bg-white">
      <div className="mx-auto flex max-w-xl items-center gap-1 px-2 py-2">
        <button aria-label="Back to decks" disabled={busy} onClick={back} className={tap}><ArrowLeft size={20}/></button>
        <h1 className="min-w-0 flex-1 truncate font-semibold">Organise</h1>
        <button aria-label="Undo" disabled={busy || !history.length} className={tap} onClick={() => {
          setDeck(history[history.length-1]); setHistory(history.slice(0,-1)); setSelected([]); setStatus("");
        }}><Undo2 size={19}/></button>
        <button className={primary} disabled={busy || (!dirty && !retry)} onClick={save}>{retry ? "Retry save" : dirty ? "Save changes" : "Save"}</button>
      </div>
      {(status || dirty || retry) && <p role="status" className="px-3 pb-2 text-center text-xs text-slate-600">{status || (dirty ? "Unsaved changes" : "Saved on this phone only")}</p>}
    </header>
    <fieldset disabled={busy} className="mx-auto min-w-0 max-w-xl space-y-3 p-3 pb-32">
      <button className="flex min-h-11 w-full items-center gap-3 text-left text-lg font-semibold" aria-label="Rename deck" onClick={() => {
        const title = prompt("Deck name", deck.title)?.trim();
        if (title && title !== deck.title) apply({ ...deck, title });
      }}><span className="min-w-0 flex-1 break-words">{deck.title}</span><Pencil size={17}/></button>
      <div className="flex items-center justify-between text-sm text-slate-500">
        {deck.slides.length} slides
        <button className={tap} disabled={deck.slides.length < 2} onClick={() => setOrder(true)}><ListOrdered size={18}/>Arrange slides</button>
      </div>
      {deck.slides.map((slide, i) => <article key={slide.id} className="rounded-2xl border border-slate-200 bg-white p-2">
        <div className="flex items-center">
          <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 px-2 text-sm font-semibold">
            <input type="checkbox" aria-label={`Select slide ${i+1}`} className="h-5 w-5 shrink-0 accent-blue-900" checked={selected.includes(slide.id)}
              onChange={e => setSelected(e.target.checked ? [...selected, slide.id] : selected.filter(id => id !== slide.id))}/>
            <span className="truncate">{i+1}. {slide.title}</span>
          </label>
          <button aria-label={`Edit slide ${i+1}`} className={tap} onClick={() => setEditing(slide)}><Pencil size={17}/></button>
          <button aria-label={`Preview slide ${i+1}`} className={tap} onClick={() => {
            if (dirty) { setStatus("Save changes before opening the player."); return; }
            navigate(`/decks/${deck.id}?s=${i+1}`);
          }}><Play size={17}/></button>
        </div>
        <Thumbnail slide={slide}/>
      </article>)}
      {order && <MobileOrder action="Done arranging" items={deck.slides} title="Slide order" close={() => setOrder(false)} save={async ids => {
        const byId = new Map(deck.slides.map(s => [s.id, s]));
        apply({ ...deck, slides: ids.map(id => byId.get(id)!) }); return null;
      }}/>}
      {chosen.length > 0 && <div className="fixed inset-x-0 bottom-0 mx-auto flex max-w-xl flex-wrap items-center justify-around border-t bg-white px-2 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <button className={tap} onClick={() => setSelected([])}>Clear ({chosen.length})</button>
        <button className={tap} disabled={chosen.some(s => s.els.some(el => el.kind === "worksheet" && el.pin))} onClick={() => {
          const slides = [...deck.slides];
          slides.splice(slides.indexOf(chosen[chosen.length-1])+1, 0, ...chosen.map(reIdSlide));
          apply({ ...deck, slides });
        }}><Copy size={16}/>Duplicate</button>
        <button className={tap + " !text-red-700"} disabled={chosen.length === deck.slides.length} onClick={() => {
          if (confirm(`Delete ${chosen.length} selected slide(s)?`)) apply({ ...deck, slides: deck.slides.filter(s => !selected.includes(s.id)) });
        }}><Trash2 size={16}/>Delete</button>
      </div>}
    </fieldset>
  </main>;
}

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftRight } from "lucide-react";

// Two pictures that belong together at a step (a network and its matrix). On a phone they are pages to swipe between (PanelStrip); on a laptop the network stays large in the Picture card and the
// second picture sits at the top of the Working card, where a static diagram sits, and a tap swaps them.
export interface PicturePart { key: string; title: string; node: ReactNode; /** drawn at its natural size and scaled to fit, rather than filling the box it is given */ natural?: boolean; /** the step on show is about this picture: the phone turns to it by itself */ current?: boolean }

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** a picture shown at a size of its own and scaled to fit the box it is in (the small copy, and a table that has no size of its own) */
export function Scaled({ node, natural, max = 1.6 }: { node: ReactNode; natural?: boolean; max?: number }) {
  const box = useRef<HTMLDivElement>(null), inner = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useIso(() => {
    const b = box.current, i = inner.current;
    if (!b || !i || typeof ResizeObserver === "undefined") return;
    const fit = () => { const w = i.offsetWidth, h = i.offsetHeight; if (w > 0 && h > 0) setK(Math.min(max, (b.clientWidth - 4) / w, (b.clientHeight - 4) / h)); };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(b); ro.observe(i);
    return () => ro.disconnect();
  }, [max]);
  return (
    <div ref={box} className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div ref={inner} style={{ transform: `scale(${k})`, transformOrigin: "center", ...(natural ? { width: "max-content" } : { width: 360, height: 250 }) }} className="relative shrink-0">{node}</div>
    </div>
  );
}

/** the large picture of a pair: its own size where it has one, scaled to fit where it has not (a table) */
export function BigPicture({ part }: { part: PicturePart }) {
  return <div className="relative h-full w-full overflow-hidden">{part.natural ? <Scaled node={part.node} natural max={2} /> : part.node}</div>;
}

/** the small picture of a pair, in a box of the caller's size: a tap swaps it with the large one (the laptop working puts it at the top of the Working card, where a static diagram sits) */
export function SmallPicture({ part, onSwap, className }: { part: PicturePart; onSwap: () => void; className: string }) {
  return (
    <button onClick={onSwap} aria-label={`Make the ${part.title} large`} title="Tap to swap with the large picture" className={`group relative overflow-hidden rounded-lg border border-slate-300 bg-white text-left shadow-sm ${className}`}>
      <div className="pointer-events-none h-full w-full"><Scaled node={part.node} natural={part.natural} max={1.2} /></div>
      <span className="absolute left-1 top-1 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-1.5 py-0.5 text-[10px] font-semibold text-white"><ArrowLeftRight size={9} />{part.title}</span>
    </button>
  );
}

/** a phone's two pictures of one thing, side by side: swipe between them, or tap a name */
export function SwipePair({ parts, fill = false }: { parts: PicturePart[]; /** fill the box it is given (the laptop question), rather than a phone's square */ fill?: boolean }) {
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const go = (i: number) => strip.current?.scrollTo({ left: i * strip.current.clientWidth, behavior: "smooth" });
  return (
    <div className={fill ? "flex h-full flex-col" : undefined}>
      <div className="mb-2 flex justify-center gap-1">
        {parts.map((p, i) => <button key={p.key} onClick={() => go(i)} aria-pressed={at === i} className={`rounded-full px-4 py-1 text-sm font-semibold ${at === i ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"}`}>{p.title}</button>)}
      </div>
      <div ref={strip} onScroll={(e) => { const el = e.currentTarget; setAt(Math.round(el.scrollLeft / Math.max(1, el.clientWidth))); }} className={`flex ${fill ? "min-h-0 flex-1" : "h-[min(88vw,420px)]"} snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]`}>
        {parts.map((p) => <div key={p.key} className="h-full w-full shrink-0 snap-center">{p.natural ? <Scaled node={p.node} natural max={fill ? 2.4 : 1.15} /> : p.node}</div>)}
      </div>
    </div>
  );
}

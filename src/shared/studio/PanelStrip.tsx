import { useEffect, useRef, useState, type ReactNode } from "react";
import EdgeFades from "./EdgeFades";

// Several pictures that belong together (the network, the cascade chart, the histogram being built, the table of floats…) laid side by side in one strip that swipes sideways and snaps to each card.
// A row of small tabs above it names every card and jumps to it. Nothing is switched with arrows or stacked.
interface StripPanel { key: string; title: string; /** the card's width (its picture keeps a readable size and the strip scrolls) */ width?: string; body: ReactNode }

export default function PanelStrip({ panels, active, activeToken }: { panels: StripPanel[]; /** the card a step is about: the strip brings it into view when `activeToken` changes */ active?: string; activeToken?: string }) {
  const strip = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(0);
  const cardAt = (i: number) => strip.current?.children[i] as HTMLElement | undefined;
  const go = (i: number) => { const el = cardAt(i), s = strip.current; if (el && s) s.scrollTo({ left: Math.max(0, el.offsetLeft - s.offsetLeft - 8), behavior: "smooth" }); };
  useEffect(() => {
    const i = panels.findIndex((p) => p.key === active);
    if (i >= 0) go(i);
  }, [active, activeToken]);   // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: only a new step (or a new active card) moves the strip, not every redraw of the pictures
  const onScroll = () => {
    const s = strip.current;
    if (!s) return;
    let best = 0, gap = Infinity;
    Array.from(s.children).forEach((c, i) => { const d = Math.abs((c as HTMLElement).offsetLeft - s.offsetLeft - s.scrollLeft - 8); if (d < gap) { gap = d; best = i; } });
    setSeen((v) => (v === best ? v : best));
  };
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", gap: 6, padding: "6px 0" }}>
      <div className="flex shrink-0 gap-1.5 overflow-x-auto pl-2 pr-12 pb-0.5 [scrollbar-width:none]">
        {panels.map((p, i) => (
          <button key={p.key} onClick={() => go(i)} aria-current={seen === i} className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ring-1 transition ${seen === i ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white text-slate-600 ring-slate-300"}`}>{p.title}</button>
        ))}
      </div>
      <div className="relative min-h-0 flex-1">
        <div ref={strip} onScroll={onScroll} className="flex h-full snap-x snap-proximity gap-2.5 overflow-x-auto overflow-y-hidden px-2 pb-2" style={{ scrollbarWidth: "thin" }}>
          {panels.map((p) => (
            <section key={p.key} aria-label={p.title} style={{ width: p.width ?? "min(560px, 125vw)" }} className="flex h-full shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="shrink-0 px-3 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">{p.title}</div>
              <div className="flex min-h-0 flex-1 overflow-auto">{p.body}</div>
            </section>
          ))}
        </div>
        <EdgeFades target={strip} />
      </div>
    </div>
  );
}

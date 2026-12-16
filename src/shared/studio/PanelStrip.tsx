import { useEffect, useRef, useState, type ReactNode } from "react";

// Several pictures that belong together (the network, the cascade chart, the histogram being built, the table of floats…), one to a page: a swipe turns to the next like flicking through photos, and it always lands on a whole
// picture (no half-way, no side scrolling). Dots under the title show where you are and jump to a picture. Each picture fits its page; the full screen button is for the detail.
interface StripPanel { key: string; title: string; body: ReactNode }

export default function PanelStrip({ panels, active, activeToken }: { panels: StripPanel[]; /** the picture a step is about: the strip turns to it when `activeToken` changes */ active?: string; activeToken?: string }) {
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const go = (i: number, smooth = true) => { const s = strip.current; if (s) s.scrollTo({ left: i * s.clientWidth, behavior: smooth ? "smooth" : "auto" }); };
  useEffect(() => {
    const i = panels.findIndex((p) => p.key === active);
    if (i >= 0) go(i);
  }, [active, activeToken]);   // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: only a new step (or a new active picture) turns the page, not every redraw of the pictures
  const onScroll = () => { const s = strip.current; if (s && s.clientWidth) { const i = Math.round(s.scrollLeft / s.clientWidth); setAt((v) => (v === i ? v : i)); } };
  const shown = panels[Math.min(at, panels.length - 1)];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", gap: 4, padding: "4px 0" }}>
      <div className="flex shrink-0 flex-col items-center gap-1 pr-10">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{shown.title} <span className="font-semibold text-slate-400">· {at + 1} of {panels.length}</span></div>
        <div className="flex items-center gap-1.5">
          {panels.map((p, i) => <button key={p.key} onClick={() => go(i)} aria-label={`Show ${p.title}`} aria-current={at === i} className={`h-2 rounded-full transition-all ${at === i ? "w-5 bg-indigo-600" : "w-2 bg-slate-300"}`} />)}
        </div>
      </div>
      <div ref={strip} onScroll={onScroll} className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {panels.map((p) => (
          <section key={p.key} aria-label={p.title} className="flex h-full w-full shrink-0 snap-center snap-always flex-col px-2">
            <div className="flex min-h-0 flex-1 items-center overflow-hidden rounded-xl border border-slate-200 bg-white">{p.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}

// A topic at a glance: nine areas round the topic's name, as on the printed sheet. An area with a worked
// page opens it; the one-page button shows the sheet to print or save.
import { Suspense, lazy, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLayoutMode } from "../../layoutMode";
import type { Topic } from "./types";
import OnePageSheet, { SHEET_H, SHEET_W, cloud } from "./OnePageSheet";

const card = "rounded-2xl border border-slate-300 bg-white shadow-card";
const pill = "min-h-[44px] rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-100";
// laptop: three across the top, two either side of the title, four along the bottom
const PLACE = [
  "col-span-4", "col-span-4", "col-span-4",
  "col-span-4 row-start-2", "col-span-4 col-start-9 row-start-2",
  "col-span-3", "col-span-3", "col-span-3", "col-span-3",
];

const RouteInspectionPage = lazy(() => import("./RouteInspectionPage"));

/** area id → its worked page */
const PAGES: Record<string, typeof RouteInspectionPage> = { "route-inspection": RouteInspectionPage };

// printing shows the sheet alone, filling one A4 landscape page
const PRINT_CSS = `
@media print{
  @page{size:A4 landscape;margin:0}
  body>*:not(.op-overlay){display:none!important}
  html,body{margin:0!important;padding:0!important;background:#fff!important}
  .op-overlay{position:static!important;overflow:visible!important;background:#fff!important;padding:0!important}
  .op-bar{display:none!important}
  .op-frame{width:auto!important;height:auto!important;margin:0!important;border:0!important;box-shadow:none!important}
  .op-scale{transform:none!important}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}`;

const fit = () => Math.min((window.innerWidth - 24) / SHEET_W, (window.innerHeight - 90) / SHEET_H, 1.4);

function SheetViewer({ topic, onClose }: { topic: Topic; onClose: () => void }) {
  const [scale, setScale] = useState(fit);
  useEffect(() => {
    const resize = () => setScale(fit());
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("resize", resize); window.removeEventListener("keydown", key); document.body.style.overflow = overflow; };
  }, [onClose]);
  return createPortal(
    <div className="op-overlay fixed inset-0 z-[60] overflow-auto bg-slate-800/95 p-3" role="dialog" aria-modal="true" aria-label={`${topic.title} on one page`}>
      <style>{PRINT_CSS}</style>
      <div className="op-bar mb-3 flex justify-between gap-2">
        <button onClick={onClose} className={pill}>Close</button>
        <button onClick={() => window.print()} className={pill}>Print or save as PDF</button>
      </div>
      <div className="op-frame mx-auto overflow-hidden rounded-md bg-white shadow-lift" style={{ width: SHEET_W * scale, height: SHEET_H * scale }}>
        <div className="op-scale origin-top-left" style={{ transform: `scale(${scale})` }}><OnePageSheet topic={topic} /></div>
      </div>
    </div>,
    document.body,
  );
}

export default function TopicOverview({ topic }: { topic: Topic }) {
  const { phone } = useLayoutMode();
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const Page = open ? PAGES[open] : undefined;

  if (Page) return (
    <Suspense fallback={<p className="mt-5 text-slate-500">Loading…</p>}>
      <Page phone={phone} onBack={() => setOpen(null)} />
    </Suspense>
  );

  return (
    <section className="mt-5 pb-6" aria-label={`${topic.title} at a glance`}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">Draft, not yet checked.</p>
        <button onClick={() => setSheet(true)} className={pill}>One-page PDF</button>
      </div>
      <div className={`mt-3 ${phone ? "flex flex-col gap-2" : "grid grid-cols-12 gap-3.5"}`}>
        {topic.areas.map((a, i) => {
          const built = !!PAGES[a.id];
          const body = (
            <>
              <span className={`block font-semibold leading-tight text-slate-900 ${phone ? "text-[17px]" : "text-xl"}`}>{a.title}</span>
              <span className="mt-1 block text-sm leading-snug text-slate-500">{a.subtitle}</span>
              {!phone && <ul className="mt-3 border-t border-slate-200 pt-2 text-[15px] leading-relaxed text-slate-800">{a.points.map(p => <li key={p}>{p}</li>)}</ul>}
              <span className={`block text-xs font-semibold ${phone ? "mt-1.5" : "mt-auto pt-2"} ${built ? "text-indigo-700" : "text-slate-400"}`}>{built ? "Worked example →" : "Worked page not written yet"}</span>
            </>
          );
          const shape = `${card} flex flex-col text-left ${phone ? "px-4 py-3" : `p-5 ${PLACE[i]}`}`;
          return built
            ? <button key={a.id} onClick={() => setOpen(a.id)} className={`${shape} border-slate-500 hover:shadow-lift`}>{body}</button>
            : <div key={a.id} className={shape}>{body}</div>;
        })}
        {!phone && <div className="col-span-4 col-start-5 row-start-2 grid place-items-center">
          <svg viewBox="0 0 320 170" className="w-full max-w-[340px]" role="img" aria-label={topic.title}>
            <path d={cloud(160, 85, 135, 62)} fill="#fff" stroke="#0f172a" strokeWidth={2.5} strokeLinejoin="round" />
            <text x={160} y={99} textAnchor="middle" fontSize={40} fontWeight={600} fill="#0f172a">{topic.title}</text>
          </svg>
        </div>}
      </div>
      {sheet && <SheetViewer topic={topic} onClose={() => setSheet(false)} />}
    </section>
  );
}

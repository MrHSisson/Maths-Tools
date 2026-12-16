import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";

// A picture on its own screen, in landscape. On a phone held upright the browser is asked to go full screen and lock to landscape (Android does); where it will not (an iPhone), the picture is turned a quarter
// round on the screen instead, so turning the phone sideways reads it the right way up. The picture itself is the same one that is on the page.

function Viewer({ onClose, title, children }: { onClose: () => void; title?: string; children: ReactNode }) {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const read = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", read);
    window.addEventListener("orientationchange", read);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // best effort: full screen and landscape where the browser allows it (it needs the tap that opened this, so it is asked for straight away)
    const orient = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
    void (async () => {
      try { await document.documentElement.requestFullscreen?.(); await orient?.lock?.("landscape"); } catch { /* not allowed here: the turned view below does the job */ }
    })();
    return () => {
      window.removeEventListener("resize", read); window.removeEventListener("orientationchange", read); window.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
      try { orient?.unlock?.(); if (document.fullscreenElement) void document.exitFullscreen(); } catch { /* nothing to undo */ }
    };
  }, [onClose]);
  const portrait = size.h > size.w;
  const frame = portrait
    ? { position: "fixed", top: 0, left: 0, width: size.h, height: size.w, transform: "rotate(90deg) translateY(-100%)", transformOrigin: "top left" } as const
    : { position: "fixed", inset: 0 } as const;
  return createPortal(
    <div className="fixed inset-0 z-[90] bg-white" role="dialog" aria-modal="true" aria-label={title ?? "Picture"} data-fullscreen-picture={portrait ? "turned" : "landscape"}>
      <div style={frame} className="flex flex-col bg-white">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-3 py-1.5">
          <span className="truncate text-xs font-semibold uppercase tracking-widest text-slate-500">{title ?? "Picture"}{portrait && <span className="ml-2 normal-case tracking-normal text-slate-400">· turn your phone sideways</span>}</span>
          <button onClick={onClose} aria-label="Close the full screen picture" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <div className="relative min-h-0 flex-1 p-1"><div className="relative h-full w-full">{children}</div></div>
      </div>
    </div>,
    document.body,
  );
}

/** the small "full screen" button for the top right corner of a picture (its parent must be `relative`); `render` draws the picture again for the viewer */
export function ExpandButton({ render, title }: { render: () => ReactNode; title?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={(e) => { e.stopPropagation(); setOpen(true); }} aria-label="Show the picture full screen" title="Full screen"
        className="absolute right-1.5 top-1.5 z-20 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-slate-600 shadow ring-1 ring-slate-300 hover:bg-white hover:text-slate-900"><Maximize2 size={15} /></button>
      {open && <Viewer title={title} onClose={() => setOpen(false)}>{render()}</Viewer>}
    </>
  );
}

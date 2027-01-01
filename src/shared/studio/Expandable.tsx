import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { holdLayoutMode, useLayoutMode } from "../layoutMode";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";

// A picture on its own screen, for the detail. It is never rotated by the page: where the browser allows it, full screen is asked for with a landscape lock (Android); otherwise the picture stays upright and simply
// lays itself out again when the phone is turned (the phone's own auto-rotate does the turning). Rotating the picture ourselves as well made it turn twice and end up sideways.

/** set by a tool whose pictures should not ask for the phone to be turned (no landscape lock, no hint) */
export const NoRotate = createContext(false);

function Viewer({ onClose, title, children, popup = false }: { onClose: () => void; title?: string; children: ReactNode; /** laptop: a pop-up card over the page (like the working), not the whole screen */ popup?: boolean }) {
  const [portrait, setPortrait] = useState(window.innerHeight > window.innerWidth);
  const noRotate = useContext(NoRotate);
  // turning the phone must not swap the page underneath to the laptop design, which would close this
  useEffect(() => (popup ? undefined : holdLayoutMode()), [popup]);
  useEffect(() => {
    const read = () => setPortrait(window.innerHeight > window.innerWidth);
    window.addEventListener("resize", read);
    window.addEventListener("orientationchange", read);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // best effort, in this order: full screen, then a landscape lock (it needs the tap that opened this, so it is asked for straight away)
    const orient = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
    if (!popup) void (async () => {
      try { await document.documentElement.requestFullscreen?.(); if (!noRotate) await orient?.lock?.("landscape"); } catch { /* not allowed here: turn the phone */ }
    })();
    return () => {
      window.removeEventListener("resize", read); window.removeEventListener("orientationchange", read); window.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
      if (!popup) try { orient?.unlock?.(); if (document.fullscreenElement) void document.exitFullscreen(); } catch { /* nothing to undo */ }
    };
  }, [onClose, popup, noRotate]);
  const [hint, setHint] = useState(true);
  useEffect(() => { const t = setTimeout(() => setHint(false), 3500); return () => clearTimeout(t); }, []);
  const close = <button onClick={onClose} aria-label="Close the full screen picture" className="absolute right-2 top-2 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow ring-1 ring-slate-300 hover:bg-slate-100"><X size={20} /></button>;
  if (popup) return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/40 p-3" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title ?? "Picture"} onClick={(e) => e.stopPropagation()} className="relative flex h-[96vh] w-full flex-col rounded-2xl bg-white shadow-2xl">
        {close}
        <div className="relative min-h-0 flex-1 overflow-auto p-3"><div className="relative h-full w-full">{children}</div></div>
      </div>
    </div>,
    document.body,
  );
  return createPortal(
    <div className="fixed inset-0 z-[90] flex flex-col bg-white" role="dialog" aria-modal="true" aria-label={title ?? "Picture"} data-fullscreen-picture={portrait ? "portrait" : "landscape"}>
      {close}
      {portrait && hint && !noRotate && <div className="pointer-events-none absolute left-1/2 top-11 z-30 whitespace-nowrap -translate-x-1/2 rounded-full bg-slate-800/85 px-3 py-1 text-xs text-white">Turn your phone sideways for more room</div>}
      <div className="relative min-h-0 flex-1 overflow-auto p-1"><div className="relative h-full w-full">{children}</div></div>
    </div>,
    document.body,
  );
}

/** the small "full screen" button for the top right corner of a picture (its parent must be `relative`); `render` draws the picture again for the viewer */
export function ExpandButton({ render, title, clearProject = false }: { render: () => ReactNode; title?: string; /** on the question card, where the "show the question large" button sits on the picture's top right corner: sit just below it */ clearProject?: boolean }) {
  const [open, setOpen] = useState(false);
  const { laptop } = useLayoutMode();
  const anchor = useRef<HTMLSpanElement>(null);
  // laptop: no button; a double click on the picture (its parent) opens it as a pop-up
  useEffect(() => {
    const host = anchor.current?.parentElement;
    if (!laptop || !host) return;
    const on = (e: MouseEvent) => { e.stopPropagation(); setOpen(true); };
    host.addEventListener("dblclick", on);
    const was = host.style.cursor;
    host.style.cursor = "zoom-in";
    return () => { host.removeEventListener("dblclick", on); host.style.cursor = was; };
  }, [laptop]);
  return (
    <>
      {laptop ? <span ref={anchor} hidden data-expand-on-double-click="" /> : (
        <button onClick={(e) => { e.stopPropagation(); setOpen(true); }} aria-label="Show the picture full screen" title="Full screen"
          className={`absolute right-1.5 ${clearProject ? "top-1.5 sm:top-11" : "top-1.5"} z-20 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-slate-600 shadow ring-1 ring-slate-300 hover:bg-white hover:text-slate-900`}><Maximize2 size={15} /></button>
      )}
      {open && <Viewer title={title} popup={laptop} onClose={() => setOpen(false)}>{render()}</Viewer>}
    </>
  );
}

/** a picture with its full screen button: the wrapper is `relative` (give it the picture's size with `className`), and the viewer draws the same picture */
export function WithExpand({ children, className = "", title }: { children: ReactNode; className?: string; title?: string }) {
  return <div className={`relative ${className}`}>{children}<ExpandButton clearProject title={title} render={() => children} /></div>;
}

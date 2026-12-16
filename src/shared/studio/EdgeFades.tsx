import { useEffect, useState, type RefObject } from "react";

// A cue that a picture scrolls sideways: a soft fade on the edge that has more beyond it, and a small "Swipe" pill until the first swipe.
export default function EdgeFades({ target }: { target: RefObject<HTMLElement | null> }) {
  const [edge, setEdge] = useState({ left: false, right: false });
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const read = () => {
      const left = el.scrollLeft > 4, right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
      setEdge((e) => (e.left === left && e.right === right ? e : { left, right }));
      if (el.scrollLeft > 24) setMoved(true);
    };
    read();
    el.addEventListener("scroll", read, { passive: true });
    const ro = new ResizeObserver(read);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => { el.removeEventListener("scroll", read); ro.disconnect(); };
  });
  return (
    <>
      {edge.left && <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-8 bg-gradient-to-r from-white to-transparent" />}
      {edge.right && <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-10 bg-gradient-to-l from-white to-transparent" />}
      {edge.right && !moved && <div aria-hidden className="pointer-events-none absolute bottom-2 right-3 z-[6] rounded-full bg-slate-800/80 px-2.5 py-1 text-[11px] font-semibold text-white shadow">Swipe ↔</div>}
    </>
  );
}

import { useEffect, useRef, useState } from "react";

// The (i) beside a Question Option: hover (or keyboard focus) pops a dark text box out with the information; on a touch screen a tap opens it and a tap anywhere else closes it.
// One component for every Studio page, so the (i) always behaves the same; the box is fixed-position so a scrolling sheet never clips it.

const WIDTH = 260;

export default function InfoTip({ text, label }: { text: string; label: string }) {
  const btn = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; below: boolean } | null>(null);
  const place = () => {
    const r = btn.current?.getBoundingClientRect();
    if (!r) return;
    const left = Math.max(8, Math.min(r.left + r.width / 2 - WIDTH / 2, window.innerWidth - WIDTH - 8));
    const below = r.top < 140;
    setPos({ left, top: below ? r.bottom + 8 : r.top - 8, below });
  };
  const close = () => setPos(null);
  useEffect(() => {
    if (!pos) return;
    const off = (e: Event) => { if (!btn.current?.contains(e.target as Node)) close(); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", key);
    window.addEventListener("scroll", close, true);
    return () => { document.removeEventListener("pointerdown", off); document.removeEventListener("keydown", key); window.removeEventListener("scroll", close, true); };
  }, [pos]);
  return (
    <>
      <button ref={btn} type="button" aria-label={label} aria-expanded={!!pos}
        onMouseEnter={place} onMouseLeave={close} onFocus={place} onBlur={close} onClick={() => (pos ? close() : place())}
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full !text-[11px] font-bold text-slate-400 ring-1 ring-slate-300 hover:text-slate-600">i</button>
      {pos && (
        <div role="tooltip" style={{ position: "fixed", left: pos.left, top: pos.top, width: WIDTH, transform: pos.below ? undefined : "translateY(-100%)", zIndex: 80 }}
          className="pointer-events-none rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium leading-snug text-white shadow-xl">{text}</div>
      )}
    </>
  );
}

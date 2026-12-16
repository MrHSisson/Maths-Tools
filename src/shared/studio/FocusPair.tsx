import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftRight } from "lucide-react";

// Two pictures that belong together (a network and its matrix): one large, one small, and a tap swaps them. Where the small one sits is `variant`:
// "above" is a short row at the top of the picture, over the large one; "corner" floats it over the large one's corner. (Both are shown on the layouts page so one can be chosen; ?focus=corner picks the second.)
type FocusVariant = "above" | "corner";
/** where the small picture sits on a phone: ?focus=corner picks the corner, for comparing on the layouts page; otherwise above the large one */
export const focusVariant = (): FocusVariant => (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("focus") === "corner" ? "corner" : "above");

export interface PicturePart { key: string; title: string; node: ReactNode; /** drawn at its natural size and scaled to fit, rather than filling the box it is given */ natural?: boolean }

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

export default function FocusPair({ parts, big: bigKey, onBig, variant }: { parts: PicturePart[]; big: string; onBig: (key: string) => void; variant: FocusVariant }) {
  const big = parts.find((p) => p.key === bigKey) ?? parts[0];
  const small = parts.find((p) => p !== big) ?? parts[1];
  const swap = () => onBig(small.key);
  const thumb = (cls: string) => (
    <button onClick={swap} aria-label={`Make the ${small.title} large`} className={`group overflow-hidden rounded-lg border border-slate-300 bg-white text-left shadow-sm ${cls}`}>
      <div className="pointer-events-none h-full w-full"><Scaled node={small.node} natural={small.natural} max={1} /></div>
      <span className="absolute left-1 top-1 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-1.5 py-0.5 text-[10px] font-semibold text-white"><ArrowLeftRight size={9} />{small.title}</span>
    </button>
  );
  const bigBox = <div className="relative h-full w-full overflow-hidden">{big.natural ? <Scaled node={big.node} natural max={2} /> : big.node}</div>;
  if (variant === "corner") {
    return (
      <div className="relative h-full w-full">
        {bigBox}
        {thumb("absolute bottom-1 right-1 h-[96px] w-[132px]")}
      </div>
    );
  }
  return (
    <div className="flex h-full w-full flex-col gap-1.5">
      {thumb("relative h-[104px] w-full shrink-0")}
      <div className="min-h-0 flex-1">{bigBox}</div>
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

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftRight } from "lucide-react";

// Two pictures that belong together (a network and its matrix): one large, one small, and a tap swaps them. Where the small one sits is `variant`:
// "above" is a short row at the top of the picture, over the large one; "corner" floats it over the large one's corner. (Both are shown on the layouts page so one can be chosen; ?focus=corner picks the second.)
export type FocusVariant = "above" | "corner" | "side";
/** where the small picture sits: ?focus= picks one for comparing on the layouts page; otherwise above on a phone, beside on a laptop */
export const focusVariant = (desktop: boolean): FocusVariant => {
  const v = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("focus");
  return v === "above" || v === "corner" || v === "side" ? v : desktop ? "side" : "above";
};

export interface PicturePart { key: string; title: string; node: ReactNode; /** drawn at its natural size and scaled to fit, rather than filling the box it is given */ natural?: boolean }

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** a picture shown at a size of its own and scaled to fit the box it is in (the small copy, and a table that has no size of its own) */
function Scaled({ node, natural, max = 1.6 }: { node: ReactNode; natural?: boolean; max?: number }) {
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
  if (variant === "side") {
    return (
      <div className="flex h-full w-full gap-2">
        <div className="min-w-0 flex-1">{bigBox}</div>
        {thumb("relative h-full w-[34%] shrink-0")}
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

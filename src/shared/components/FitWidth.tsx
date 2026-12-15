import { useEffect, useRef, useState, type ReactNode } from "react";
/** Shrinks a picture of a known size to the width of its box (never enlarges it), and keeps it centred. */
export function FitWidth({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setK(el.clientWidth ? Math.min(1, el.clientWidth / w) : 1);   // layout width: not affected by the slide's own scale
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return <div ref={box} style={{ width: "100%", height: h * k, display: "flex", justifyContent: "center" }}><div style={{ width: w, height: h, flexShrink: 0, transform: `scale(${k})`, transformOrigin: "center top" }}>{children}</div></div>;
}

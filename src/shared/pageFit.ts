import { useEffect, useState } from "react";
import { useLayoutMode } from "./layoutMode";

/** The laptop screen pages are designed on. */
const DESIGN_W = 1366, DESIGN_H = 768;

/** How much bigger than the design this window is, going by the tighter of the two directions. Never under 1: a smaller screen keeps the design's own size. */
export const pageScaleOf = (width: number, height: number): number => Math.max(1, Math.min(width / DESIGN_W, height / DESIGN_H));

/** For a page that should grow with the screen (a hub, a menu): set the result as the CSS `zoom` of the page's content, so a bigger screen shows the
 *  1366×768 design enlarged rather than the same size with more space round it. Always 1 on the phone layout.
 *  Inside a zoomed element vh / dvh / vw are enlarged too: divide them by the scale. */
export function usePageScale(): number {
  const { phone } = useLayoutMode();
  const read = () => (typeof window === "undefined" ? 1 : pageScaleOf(window.innerWidth, window.innerHeight));
  const [scale, setScale] = useState(read);
  useEffect(() => {
    const on = () => setScale(read());
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: read only reads the window
  return phone ? 1 : scale;
}

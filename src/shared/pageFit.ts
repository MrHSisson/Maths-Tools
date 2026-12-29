import { useEffect, useState } from "react";
import { useLayoutMode } from "./layoutMode";

/** The laptop screen pages are designed on. */
const DESIGN_W = 1366, DESIGN_H = 768;

/** The smallest a page is shrunk to: below this it scrolls instead, so the text stays readable. */
const SMALLEST = 0.7;

/** How this window compares with the design, going by the tighter of the two directions. */
const pageScaleOf = (width: number, height: number): number => Math.max(SMALLEST, Math.min(width / DESIGN_W, height / DESIGN_H));

/** For a page that should fill the screen (a hub, a menu): set the result as the CSS `zoom` of the page's content, so the 1366×768 design is
 *  enlarged on a bigger screen and shrunk in a shorter window (a laptop with the browser's bars showing) rather than scrolling. Pass `shrink: false`
 *  for a long page that scrolls anyway. Always 1 on the phone layout.
 *  Inside a zoomed element vh / dvh / vw are zoomed too: divide them by the scale. */
export function usePageScale({ shrink = true }: { shrink?: boolean } = {}): number {
  const { phone } = useLayoutMode();
  const read = () => (typeof window === "undefined" ? 1 : pageScaleOf(window.innerWidth, window.innerHeight));
  const [scale, setScale] = useState(read);
  useEffect(() => {
    const on = () => setScale(read());
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: read only reads the window
  return phone ? 1 : shrink ? scale : Math.max(1, scale);
}

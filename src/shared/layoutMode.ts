import { useEffect, useState, useSyncExternalStore } from "react";

// ═══════════════════════════════════════════════════════════════════════════
// The three screen sizes every shell is designed for (CLAUDE.md "Always consider three screen sizes"):
//   phone  — up to 640px wide
//   tablet — 641–1180px wide, plus any touch-first device (`pointer: coarse`) up to 1400px (an iPad Pro in landscape is 1366px)
//   laptop — everything else
// A tablet gets the PHONE's interaction model (click-through start screens, the fixed bottom action bar, big touch targets) laid out
// for landscape and the extra width; it is not a shrunken laptop. ToolShell and DecisionShell both read this one hook.
// ═══════════════════════════════════════════════════════════════════════════

export type LayoutMode = "phone" | "tablet" | "laptop";

const PHONE_MAX = 640;
const TABLET_MAX = 1180;
const TOUCH_TABLET_MAX = 1400;

/** the mode for a window of this width, and whether the primary pointer is a finger */
export function layoutModeOf(width: number, coarsePointer = false): LayoutMode {
  if (width <= PHONE_MAX) return "phone";
  if (width <= TABLET_MAX) return "tablet";
  if (coarsePointer && width <= TOUCH_TABLET_MAX) return "tablet";
  return "laptop";
}

// ── "View as": the landing-page menu lets a teacher treat this device as a phone, tablet or laptop (to preview, or when a device guesses wrong).
// Kept per device (localStorage), shared across tabs, and applied by every shell through useLayoutMode(). It changes the layout logic, not the
// browser's own width, so the CSS that depends on the real width (e.g. Tailwind's lg:) still follows the actual window.
const VIEW_KEY = "mt-view-mode";
const VIEW_EVT = "mt-view-mode-change";
export type ViewOverride = LayoutMode | null; // null = automatic

const getViewOverride = (): ViewOverride => {
  try { const v = localStorage.getItem(VIEW_KEY); return v === "phone" || v === "tablet" || v === "laptop" ? v : null; } catch { return null; }
};
export const setViewOverride = (v: ViewOverride): void => {
  try { if (v) localStorage.setItem(VIEW_KEY, v); else localStorage.removeItem(VIEW_KEY); } catch { /* private mode etc. */ }
  window.dispatchEvent(new Event(VIEW_EVT));
};
const subscribeView = (cb: () => void): (() => void) => {
  window.addEventListener(VIEW_EVT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(VIEW_EVT, cb); window.removeEventListener("storage", cb); };
};
export const useViewOverride = (): ViewOverride => useSyncExternalStore(subscribeView, getViewOverride, () => null);

// ── Is this a phone? `useLayoutMode()` calls a phone held sideways a tablet (it is more than 640px wide), but some things belong to the device,
// not the window: a phone keeps the lightweight deck organiser, whichever way it is held. So a phone is a touch-first screen whose shorter side is at most 600px
// (an iPad mini is 744). A narrow browser window on a laptop is not a phone: it keeps everything. "View as" overrides it, so Mobile counts as a
// phone and Tablet or Desktop do not.
const PHONE_SCREEN_MAX = 600;
export function phoneDeviceOf(o: { width: number; coarse: boolean; shortSide: number; override: ViewOverride }): boolean {
  if (o.override) return o.override === "phone";
  return o.coarse && o.shortSide <= PHONE_SCREEN_MAX;
}
const readPhone = (): { width: number; coarse: boolean; shortSide: number } => (typeof window === "undefined"
  ? { width: 1366, coarse: false, shortSide: 768 }
  : { width: window.innerWidth, coarse: window.matchMedia("(pointer: coarse)").matches, shortSide: Math.min(window.screen?.width ?? Infinity, window.screen?.height ?? Infinity) });
export function usePhoneDevice(): boolean {
  const [dev, setDev] = useState(readPhone);
  useEffect(() => {
    const on = () => setDev((p) => { const n = readPhone(); return p.width === n.width && p.coarse === n.coarse && p.shortSide === n.shortSide ? p : n; });
    window.addEventListener("resize", on);
    window.addEventListener("orientationchange", on);
    return () => { window.removeEventListener("resize", on); window.removeEventListener("orientationchange", on); };
  }, []);
  return phoneDeviceOf({ ...dev, override: useViewOverride() });
}

// ── "Swap sides": every two-sided (split) layout in ToolShell — the Whiteboard's question beside the working box, the Worked Example's
// steps beside the picture — can be mirrored, so the teacher puts the question on whichever side suits the room. Per device (localStorage),
// shared across tabs, read through useSwapSides(); set from the landing-page menu and each tool's own menu.
const SWAP_KEY = "mt-swap-sides";
const SWAP_EVT = "mt-swap-sides-change";
const getSwapSides = (): boolean => { try { return localStorage.getItem(SWAP_KEY) === "1"; } catch { return false; } };
export const setSwapSides = (on: boolean): void => {
  try { if (on) localStorage.setItem(SWAP_KEY, "1"); else localStorage.removeItem(SWAP_KEY); } catch { /* private mode etc. */ }
  window.dispatchEvent(new Event(SWAP_EVT));
};
const subscribeSwap = (cb: () => void): (() => void) => {
  window.addEventListener(SWAP_EVT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(SWAP_EVT, cb); window.removeEventListener("storage", cb); };
};
/** true when the split layouts are mirrored (question on the right, working or picture on the left). */
export const useSwapSides = (): boolean => useSyncExternalStore(subscribeSwap, getSwapSides, () => false);

/** Heights at or under this count as a short screen (a laptop, a projector at 720p). */
const SHORT_MAX = 820;
/** The Computer Science shell's own cut-off for its stacked, single-column layout. */
const NARROW_MAX = 767;

const read = (): { mode: LayoutMode; portrait: boolean; short: boolean; narrowWidth: boolean } => {
  if (typeof window === "undefined") return { mode: "laptop", portrait: false, short: false, narrowWidth: false };
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return {
    mode: layoutModeOf(window.innerWidth, coarse), portrait: window.innerHeight > window.innerWidth,
    short: window.innerHeight <= SHORT_MAX, narrowWidth: window.innerWidth <= NARROW_MAX,
  };
};

/** The live layout mode (follows resizing and rotating) and whether the window is portrait.
 *  `short` is the real window height (≤ 820px) and is never overridden. `narrow` is the stacked single-column layout
 *  (≤ 767px wide, or "View as" phone) used by the Computer Science shell. */
export function useLayoutMode(): { mode: LayoutMode; portrait: boolean; short: boolean; narrow: boolean; phone: boolean; tablet: boolean; laptop: boolean } {
  const [state, setState] = useState(read);
  useEffect(() => {
    const on = () => setState((prev) => { const next = read(); return prev.mode === next.mode && prev.portrait === next.portrait && prev.short === next.short && prev.narrowWidth === next.narrowWidth ? prev : next; });
    window.addEventListener("resize", on);
    window.addEventListener("orientationchange", on);
    const coarse = window.matchMedia("(pointer: coarse)");
    coarse.addEventListener("change", on);
    return () => { window.removeEventListener("resize", on); window.removeEventListener("orientationchange", on); coarse.removeEventListener("change", on); };
  }, []);
  const override = useViewOverride();
  const mode = override ?? state.mode;
  const narrow = override ? override === "phone" : state.narrowWidth;
  return { mode, portrait: state.portrait, short: state.short, narrow, phone: mode === "phone", tablet: mode === "tablet", laptop: mode === "laptop" };
}

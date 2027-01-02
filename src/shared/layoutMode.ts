import { useEffect, useState, useSyncExternalStore } from "react";

// ═══════════════════════════════════════════════════════════════════════════
// The two screen designs every shell is built for (CLAUDE.md "Always consider two screen designs"):
//   phone  — up to 640px wide, OR any screen held upright (portrait) up to 1180px wide: a tablet held upright is the mobile view, scaled up
//   laptop — everything else, including a tablet held sideways: the desktop view, shrunk to fit
// (No initial-scale in the tablet tags: with one, a browser widens a narrower layout back to the screen, so the phone design would not be scaled up.) There is no separate tablet design. On a touch tablet `useTabletViewport()` makes the browser lay the page out at a phone's width (portrait) or a laptop's (landscape) and
// scale it to the screen, so every media query and every layout rule sees the design it is meant for. ToolShell and DecisionShell both read this one hook.
// ═══════════════════════════════════════════════════════════════════════════

export type LayoutMode = "phone" | "laptop";

const PHONE_MAX = 640;
const UPRIGHT_MAX = 1180;

/** the mode for a window of this width, and whether it is held upright */
export function layoutModeOf(width: number, portrait = false): LayoutMode {
  if (width <= PHONE_MAX) return "phone";
  if (portrait && width <= UPRIGHT_MAX) return "phone";
  return "laptop";
}

/** The width a touch tablet lays the page out at (the browser then scales it to the screen): a phone's when held upright, a laptop's when held sideways.
 *  null: leave the page alone (a phone, a laptop, or "View as" chosen). */
export const TABLET_VIEWPORT = { upright: "width=480, viewport-fit=cover", sideways: "width=1366, viewport-fit=cover", normal: "width=device-width, initial-scale=1.0, viewport-fit=cover" } as const;
export function tabletViewportOf(o: { coarse: boolean; shortSide: number; portrait: boolean; override: ViewOverride }): string | null {
  if (o.override || !o.coarse || o.shortSide <= PHONE_SCREEN_MAX) return null;
  return o.portrait ? TABLET_VIEWPORT.upright : TABLET_VIEWPORT.sideways;
}

// ── The phone preview (/preview) frames the site at a bigger screen's size. Inside that frame the site must not read the phone's touch screen as
// "this is a phone or tablet", or it would not behave like the screen being previewed. The frame is told apart by its window name.
export const PREVIEW_FRAME = "mt-preview";
/** a finger-first device (never true inside the phone preview's frame) */
export const coarsePointer = (): boolean => typeof window !== "undefined" && window.name !== PREVIEW_FRAME && window.matchMedia("(pointer: coarse)").matches;

// ── "View as": the landing-page menu lets a teacher treat this device as a phone or a laptop (to preview, or when a device guesses wrong).
// Kept per device (localStorage), shared across tabs, and applied by every shell through useLayoutMode(). It changes the layout logic, not the
// browser's own width, so the CSS that depends on the real width (e.g. Tailwind's lg:) still follows the actual window.
type ViewOverride = LayoutMode | null; // null = automatic

// "View as" (a menu setting that made a device a phone or a laptop whatever its screen) is gone: the layout always follows the screen.
// The override stays in the signatures below, always automatic, so a device that had saved a choice is not stuck with it.
const useViewOverride = (): ViewOverride => null;

// ── Is this a phone? `useLayoutMode()` calls a phone held sideways a laptop (it is more than 640px wide), but some things belong to the device,
// not the window: a phone keeps the lightweight deck organiser, whichever way it is held. So a phone is a touch-first screen whose shorter side is at most 600px
// (an iPad mini is 744). A narrow browser window on a laptop is not a phone: it keeps everything. "View as" overrides it, so Mobile counts as a
// phone and Desktop does not.
const PHONE_SCREEN_MAX = 600;
export function phoneDeviceOf(o: { width: number; coarse: boolean; shortSide: number; override: ViewOverride }): boolean {
  if (o.override) return o.override === "phone";
  return o.coarse && o.shortSide <= PHONE_SCREEN_MAX;
}
const readPhone = (): { width: number; coarse: boolean; shortSide: number } => (typeof window === "undefined"
  ? { width: 1366, coarse: false, shortSide: 768 }
  : { width: window.innerWidth, coarse: coarsePointer(), shortSide: Math.min(window.screen?.width ?? Infinity, window.screen?.height ?? Infinity) });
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

/** Run once at the top of the app: on a touch tablet, tells the browser to lay the page out at a phone's width (held upright) or a laptop's (held sideways) and scale it to the screen. */
export function useTabletViewport(): void {
  const override = useViewOverride();
  useEffect(() => {
    const apply = () => {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
      if (!meta) return;
      const want = tabletViewportOf({ coarse: coarsePointer(), shortSide: Math.min(window.screen?.width ?? Infinity, window.screen?.height ?? Infinity), portrait: window.matchMedia("(orientation: portrait)").matches, override }) ?? TABLET_VIEWPORT.normal;
      if (meta.getAttribute("content") !== want) meta.setAttribute("content", want);
    };
    apply();
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", apply);
    return () => { window.removeEventListener("resize", apply); window.removeEventListener("orientationchange", apply); };
  }, [override]);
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
  const portrait = window.innerHeight > window.innerWidth;
  return {
    mode: layoutModeOf(window.innerWidth, portrait), portrait,
    short: window.innerHeight <= SHORT_MAX, narrowWidth: window.innerWidth <= NARROW_MAX,
  };
};

// A picture shown full screen holds the design it was opened in: turning a phone sideways makes it wider than the phone cut-off, and switching
// to the laptop design underneath would close the picture. The mode follows the screen again as soon as the last one closes.
let held: LayoutMode | null = null;
let holds = 0;
const HOLD_EVT = "mt-layout-hold";
export function holdLayoutMode(): () => void {
  if (holds++ === 0) held = read().mode;
  return () => { if (--holds === 0) { held = null; window.dispatchEvent(new Event(HOLD_EVT)); } };
}

/** The live layout mode (follows resizing and rotating) and whether the window is portrait.
 *  `short` is the real window height (≤ 820px) and is never overridden. `narrow` is the stacked single-column layout
 *  (≤ 767px wide, or "View as" phone) used by the Computer Science shell. */
export function useLayoutMode(): { mode: LayoutMode; portrait: boolean; short: boolean; narrow: boolean; phone: boolean; laptop: boolean } {
  const [state, setState] = useState(read);
  useEffect(() => {
    const on = () => setState((prev) => { const next = read(); return prev.mode === next.mode && prev.portrait === next.portrait && prev.short === next.short && prev.narrowWidth === next.narrowWidth ? prev : next; });
    window.addEventListener("resize", on);
    window.addEventListener("orientationchange", on);
    window.addEventListener(HOLD_EVT, on);
    return () => { window.removeEventListener("resize", on); window.removeEventListener("orientationchange", on); window.removeEventListener(HOLD_EVT, on); };
  }, []);
  const override = useViewOverride();
  const mode = override ?? held ?? state.mode;
  const narrow = override ? override === "phone" : state.narrowWidth;
  return { mode, portrait: state.portrait, short: state.short, narrow, phone: mode === "phone", laptop: mode === "laptop" };
}

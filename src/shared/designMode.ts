import { useSyncExternalStore } from "react";

/**
 * "Design": the new look (the ToolShell restyle, the quiet page chrome) or the Classic one it replaces.
 * Kept per device (localStorage), shared across tabs, and read by every shell through useDesign() / useRestyle().
 * The menu's New | Classic switch (`DesignSwitch`) sets it. Flipping DEFAULT_DESIGN changes it for everyone who has not chosen.
 */
export type Design = "new" | "classic";
const DEFAULT_DESIGN: Design = "new";

const KEY = "mt-design";
const EVT = "mt-design-change";

const getDesign = (): Design => {
  try { const v = localStorage.getItem(KEY); return v === "new" || v === "classic" ? v : DEFAULT_DESIGN; } catch { return DEFAULT_DESIGN; }
};
export const setDesign = (d: Design): void => {
  try { localStorage.setItem(KEY, d); } catch { /* private mode etc. */ }
  window.dispatchEvent(new Event(EVT));
};
const subscribe = (cb: () => void): (() => void) => {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVT, cb); window.removeEventListener("storage", cb); };
};
export const useDesign = (): Design => useSyncExternalStore(subscribe, getDesign, () => DEFAULT_DESIGN);

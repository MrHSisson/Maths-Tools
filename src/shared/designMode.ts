import { useSyncExternalStore } from "react";
import { useDevMode } from "../devMode";
import { isStudioOnly } from "./studioLive";

/**
 * "Design": the new look (the ToolShell restyle, the quiet page chrome) or the Classic one it replaces.
 * Kept per device (localStorage), shared across tabs, and read by every shell through useDesign() / useRestyle().
 * The menu's New | Classic switch (`DesignSwitch`, Developing-tools mode only) sets it.
 */
export type Design = "new" | "classic";
const DEFAULT_DESIGN: Design = "classic";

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
const useStoredDesign = (): Design => useSyncExternalStore(subscribe, getDesign, () => DEFAULT_DESIGN);
/** A live screen inside the audit page (/audit, Developing-tools mode): it always shows the New (Studio) design, which is what is audited. */
export const inAuditFrame = (): boolean => typeof window !== "undefined" && !!window.frameElement?.hasAttribute("data-audit");

/** The design in force. An audited tool (`studioLive.ts`) is always New. Everything else gets Classic until it is audited; Developing-tools mode can switch
 *  to New, on any screen, and the choice is kept on that device. */
export const useDesign = (): Design => {
  const stored = useStoredDesign();
  const dev = useDevMode();
  const audited = typeof window !== "undefined" && isStudioOnly(window.location.pathname);
  return inAuditFrame() || audited ? "new" : dev ? stored : "classic";
};

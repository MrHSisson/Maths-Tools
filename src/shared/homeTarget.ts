import { ALL_TOOLS } from "../registry";

const key = (hubPath: string) => `mt-hub-view:${hubPath}`;

/** A hub page (Decision Maths, Further Mechanics) records the chapter it is showing, so a tool opened from it can come back to that chapter. */
export function rememberHubView(hubPath: string, hash: string): void {
  try { if (hash) sessionStorage.setItem(key(hubPath), hash); else sessionStorage.removeItem(key(hubPath)); } catch { /* storage unavailable */ }
}

export interface HomeTarget { label: string; href: string; hub: boolean }

/**
 * Where a tool's top-left button goes. A tool opened from a hub (a Decision or Further Mechanics tool) goes back to that hub, on the chapter
 * it was opened from; any other page goes to the landing page.
 */
export function homeTarget(pathname: string = typeof window === "undefined" ? "/" : window.location.pathname): HomeTarget {
  const tool = ALL_TOOLS.find(candidate => candidate.path === pathname);
  const hub = tool?.hub ? ALL_TOOLS.find(candidate => candidate.id === tool.hub) : undefined;
  if (!hub) return { label: "Home", href: "/", hub: false };
  let chapter = "";
  try { chapter = sessionStorage.getItem(key(hub.path)) ?? ""; } catch { /* storage unavailable */ }
  return { label: hub.name, href: hub.path + chapter, hub: true };
}

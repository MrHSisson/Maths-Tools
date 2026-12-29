import { useSyncExternalStore } from "react";

const event = "mt-dev-mode-change";
const signalKey = "mt-dev-session-change";
let active = false;
let requestVersion = 0;
let listeners = 0;

// "Public" view hides admin features without signing out, so the site can be seen
// as students see it. The session is untouched: server permissions still use the cookie.
const viewKey = "mt-view-public";
let publicHere = false;   // used when storage is unavailable

/** Set on the frame of the Bigger screen preview, whose own Public/Admin choice wins inside it. */
function frameView() {
  return typeof window === "undefined" ? null : window.frameElement?.getAttribute("data-preview-view") ?? null;
}
const publicPreview = () => frameView() === "public";

function viewingPublic() {
  const framed = frameView();
  if (framed) return framed === "public";
  try { return localStorage.getItem(viewKey) === "1"; } catch { return publicHere; }
}

export const getDevMode = () => active && !viewingPublic();
/** Signed in, whichever view is showing. Only for the view switch and the preview page. */
export const getSignedIn = () => active && !publicPreview();

export function setPublicView(on: boolean) {
  publicHere = on;
  try {
    if (on) localStorage.setItem(viewKey, "1");
    else localStorage.removeItem(viewKey);
  } catch { /* Storage is unavailable. */ }
  window.dispatchEvent(new Event(event));
}

function update(next: boolean) {
  active = next;
  window.dispatchEvent(new Event(event));
}

async function refresh() {
  if (publicPreview()) return;
  const version = ++requestVersion;
  try {
    const response = await fetch("/api/dev-session", { cache: "no-store" });
    const result = await response.json();
    if (version === requestVersion) update(response.ok && result.active === true);
  } catch { /* A temporary network error does not end the session. */ }
}

function storageChanged(event: StorageEvent) {
  if (event.key === signalKey) void refresh();
  if (event.key === viewKey) window.dispatchEvent(new Event("mt-dev-mode-change"));
}

async function changeSession(body: { password: string } | { lock: true }): Promise<string | null> {
  if (publicPreview()) return "Use More in the preview controls to switch to Admin view.";
  try {
    const response = await fetch("/api/dev-session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) return result.error ?? "Could not update Developing tools access.";
    ++requestVersion;
    active = result.active === true;
    setPublicView(false);   // logging in or out always starts in Admin view
    try { localStorage.setItem(signalKey, crypto.randomUUID()); } catch { /* Storage is unavailable. */ }
    return null;
  } catch {
    return "Could not reach Developing tools access.";
  }
}

export const unlockDevMode = (password: string) => changeSession({ password });
export const lockDevMode = () => changeSession({ lock: true });
export const refreshDevMode = () => void refresh();

function subscribe(notify: () => void) {
  if (publicPreview()) return () => {};
  window.addEventListener(event, notify);
  if (listeners++ === 0) {
    try { localStorage.removeItem("mt-project-plan-access"); } catch { /* Storage is unavailable. */ }
    void refresh();
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", storageChanged);
  }
  return () => {
    window.removeEventListener(event, notify);
    if (--listeners === 0) {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", storageChanged);
    }
  };
}

export const useDevMode = () => useSyncExternalStore(subscribe, getDevMode, () => false);
export const useSignedIn = () => useSyncExternalStore(subscribe, getSignedIn, () => false);

import { useSyncExternalStore } from "react";

const event = "mt-dev-mode-change";
const signalKey = "mt-dev-session-change";
let active = false;
let requestVersion = 0;
let listeners = 0;

// A public preview hides admin UI in this frame only. The parent retains
// its real session for flagging. Server permissions still use the cookie.
function publicPreview() {
  return typeof window !== "undefined" && window.frameElement?.getAttribute("data-preview-view") === "public";
}

// "View site as: Public": a signed-in admin sees what everyone else sees, on this device. Server permissions are unchanged.
// A preview frame or an audit frame that asks for the admin view keeps it.
const viewKey = "mt-view-public";
function viewingAsPublic() {
  if (typeof window === "undefined") return false;
  const frame = window.frameElement;
  if (frame?.getAttribute("data-preview-view") === "admin" || frame?.hasAttribute?.("data-audit")) return false;
  try { return localStorage.getItem(viewKey) === "1"; } catch { return false; }
}

export function setViewAsPublic(on: boolean) {
  try {
    if (on) localStorage.setItem(viewKey, "1"); else localStorage.removeItem(viewKey);
  } catch { /* Storage is unavailable. */ }
  window.dispatchEvent(new Event(event));
}

export const getDevMode = () => active && !publicPreview() && !viewingAsPublic();
const getSignedIn = () => active && !publicPreview();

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
  if (event.key === viewKey) window.location.reload();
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
    setViewAsPublic(false);
    update(result.active === true);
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
/** Signed in as admin, whichever view is chosen: for the view switch itself. */
export const useSignedIn = () => useSyncExternalStore(subscribe, getSignedIn, () => false);

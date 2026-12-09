// Loads the shared edits to the question bank (api/bingo-questions) and merges them into the live bank, for every word game.
import { useEffect, useSyncExternalStore } from "react";
import { emptyBingoStore, isBingoStore, type BingoStore } from "../../../api/_bingoBank";
import { editsOf } from "./bankEdits";
import { getBankVersion, rebuildBank, subscribeBank } from "./words";
import { refreshDevMode } from "../../devMode";

let store: BingoStore = emptyBingoStore;
let status: "idle" | "loading" | "ready" | "offline" = "idle";
const listeners = new Set<() => void>();
const tell = () => listeners.forEach(fn => fn());

function apply(next: BingoStore) {
  store = next;
  rebuildBank(editsOf(next));
}

async function fetchStore(): Promise<BingoStore> {
  const response = await fetch("/api/bingo-questions", { cache: "no-store" });
  const result: unknown = await response.json().catch(() => null);
  if (!response.ok || !isBingoStore(result)) throw new Error("Could not load the shared question bank.");
  return result;
}

/** Load the shared edits once. If they cannot be reached the built-in bank still works. */
async function loadBank(force = false): Promise<void> {
  if (status === "loading" || (status !== "idle" && !force)) return;
  status = "loading"; tell();
  try { apply(await fetchStore()); status = "ready"; } catch { status = "offline"; }
  tell();
}

/** Save the whole set of edits. Returns an error message, or null when saved. */
export async function saveBank(next: BingoStore): Promise<string | null> {
  try {
    const response = await fetch("/api/bingo-questions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(next) });
    const result: unknown = await response.json().catch(() => null);
    if (response.status === 401) refreshDevMode();
    if (!response.ok || !isBingoStore(result)) {
      if (response.status === 409) await loadBank(true);
      return (result as { error?: string } | null)?.error ?? "Could not save the question bank.";
    }
    apply(result); tell();
    return null;
  } catch {
    return "Could not reach the question bank.";
  }
}

const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };

/** Use in a word game: loads the shared edits and re-renders when they arrive or change. Returns the stored edits and the load state. */
export function useBank() {
  const version = useSyncExternalStore(subscribeBank, getBankVersion);
  useEffect(() => { void loadBank(); }, []);
  const state = useSyncExternalStore(subscribe, () => status);
  const current = useSyncExternalStore(subscribe, () => store);
  return { store: current, status: state, version };
}

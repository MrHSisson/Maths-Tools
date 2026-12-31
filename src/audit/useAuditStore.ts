import { useEffect, useRef, useState } from "react";
import type { AuditEntry, AuditStore } from "../../api/_audit";

const KEY = "mt-audit-prototype", PENDING = "mt-audit-pending";
const read = <T,>(key: string, empty: T): T => { try { return JSON.parse(localStorage.getItem(key) ?? "") as T; } catch { return empty; } };
const write = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } };
type Sync = "loading" | "saved" | "saving" | "offline";

/** The audit record, shared by every device (`/api/audit`). A copy is kept on the device, and anything not yet sent is sent next time. */
export function useAuditStore(enabled = true) {
  const [store, setStore] = useState<AuditStore>(() => read(KEY, {}));
  const [sync, setSync] = useState<Sync>("loading");
  const latest = useRef(store);
  const pending = useRef(new Set<string>(read<string[]>(PENDING, [])));
  const timer = useRef<number>();
  const busy = useRef(false);

  const keep = (next: AuditStore) => { latest.current = next; setStore(next); write(KEY, next); };

  async function send() {
    if (busy.current) return;
    busy.current = true;
    try {
      // until nothing is waiting: a mark made while one is being sent goes too
      while (pending.current.size) for (const id of [...pending.current]) {
        const sent = latest.current[id];
        setSync("saving");
        const res = await fetch("/api/audit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, entry: sent }) });
        if (!res.ok) throw new Error("not saved");
        if (latest.current[id] === sent) pending.current.delete(id);
        write(PENDING, [...pending.current]);
      }
      setSync("saved");
    } catch { setSync("offline"); }
    busy.current = false;
  }

  useEffect(() => {
    if (!enabled) return;
    let live = true;
    async function pull() {
      try {
        const res = await fetch("/api/audit", { cache: "no-store" });
        if (!res.ok) throw new Error("not loaded");
        const shared = (await res.json()) as AuditStore;
        if (!live) return;
        const next = { ...shared };
        // Marks made before this device could save them are kept and sent.
        for (const [id, entry] of Object.entries(latest.current)) if (pending.current.has(id) || !shared[id]) { next[id] = entry; pending.current.add(id); }
        keep(next);
        await send();
      } catch { if (live) setSync("offline"); }
    }
    void pull();
    const back = () => { if (document.visibilityState === "visible") void pull(); };   // picking the phone up again shows the laptop's marks
    document.addEventListener("visibilitychange", back);
    return () => { live = false; document.removeEventListener("visibilitychange", back); };
  }, [enabled]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: once, on opening the page

  const save = (id: string, entry: AuditEntry) => {
    keep({ ...latest.current, [id]: entry });
    pending.current.add(id);
    write(PENDING, [...pending.current]);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => void send(), 600);
  };
  return { store, save, sync };
}

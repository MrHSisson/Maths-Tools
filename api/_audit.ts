// The audit record (/audit): one entry for each sub-tool, keyed "<tool id>/<sub-tool key>".
export interface AuditEntry { marks: Record<string, "pass" | "fix">; note: string; flags: string[] }
export type AuditStore = Record<string, AuditEntry>;

export function isAuditEntry(v: unknown): v is AuditEntry {
  const e = v as AuditEntry;
  return !!e && typeof e === "object" && typeof e.note === "string" && e.note.length <= 4000
    && Array.isArray(e.flags) && e.flags.length <= 100 && e.flags.every((f) => typeof f === "string" && f.length <= 500)
    && !!e.marks && typeof e.marks === "object" && Object.keys(e.marks).length <= 20 && Object.values(e.marks).every((m) => m === "pass" || m === "fix");
}

export const isAuditKey = (k: unknown): k is string => typeof k === "string" && /^[a-z0-9-]+\/[A-Za-z0-9_-]*$/.test(k) && k.length <= 120;

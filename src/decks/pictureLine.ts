export type WorkedKind = "ratioTable" | "bar";
const PICTURE = /^([\s\S]*?)\n?@(ratiotable|bar) (\{[\s\S]*\})$/;
export const pictureLine = (caption: string, type: WorkedKind, data: unknown) => `${caption}\n@${type === "ratioTable" ? "ratiotable" : "bar"} ${JSON.stringify(data)}`;

/** A working line that carries a picture, or null for an ordinary line. */
export function parsePictureLine(line: string): { caption: string; type: WorkedKind; data: unknown } | null {
  const m = line.match(PICTURE);
  if (!m) return null;
  try { return { caption: m[1].trim(), type: m[2] === "ratiotable" ? "ratioTable" : "bar", data: JSON.parse(m[3]) }; } catch { return null; }
}

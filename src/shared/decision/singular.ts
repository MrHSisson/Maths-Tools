/** "1 litres" → "1 litre", "1 minutes" → "1 minute", through every sentence of a built question (objects shared between parts stay shared) */
export function singular<T>(v: T, done = new Map<unknown, unknown>()): T {
  if (typeof v === "string") return v.replace(/(^|[^\d.{])1 (litres|cubic metres|minutes|hours|days|weeks)\b/g, (_, before: string, unit: string) => `${before}1 ${unit.replace(/s$/, "")}`) as T;
  if (!v || typeof v !== "object") return v;
  if (done.has(v)) return done.get(v) as T;
  const out: unknown = Array.isArray(v) ? v.map((x) => singular(x, done)) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, singular(x, done)]));
  done.set(v, out);
  return out as T;
}

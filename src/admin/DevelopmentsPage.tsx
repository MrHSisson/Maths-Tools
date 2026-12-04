import type { ReactNode } from "react";

type Block =
  | { t: "p"; s: string }
  | { t: "ul"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] };
export interface Section { title: string; level: number; blocks: Block[] }

/** **bold** and `code`, nothing else. */
export function inline(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map((part, i) =>
    part.startsWith("**") ? <b key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</b>
    : part.startsWith("`") ? <code key={i} className="rounded bg-slate-100 px-1 py-0.5 text-[0.85em] text-slate-800">{part.slice(1, -1)}</code>
    : <span key={i}>{part}</span>);
}

/** Break a run of prose into bullet-sized pieces: on " · " first, then "; ", then sentence ends. */
function chunk(s: string): string[] {
  const parts = (re: RegExp) => s.split(re).map(x => x.trim()).filter(Boolean);
  for (const re of [/\s·\s/, /;\s+/]) { const p = parts(re); if (p.length > 1) return p; }
  const sentences = parts(/(?<=[.!?:])\s+(?=[A-Z*`(])/);
  return s.length > 110 && sentences.length > 1 ? sentences : [s];
}

function Chunked({ s }: { s: string }) {
  const items = chunk(s);
  return items.length > 1
    ? <ul className="list-disc space-y-1 pl-4">{items.map((x, i) => <li key={i}>{inline(x)}</li>)}</ul>
    : <>{inline(s)}</>;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
      {blocks.map((b, i) => b.t === "p" ? <div key={i}><Chunked s={b.s} /></div>
        : b.t === "ul" ? <ul key={i} className="list-disc pl-5 space-y-1">{b.items.map((x, j) => <li key={j}><Chunked s={x} /></li>)}</ul>
        : (
          <div key={i}>
            <div className="space-y-2 sm:hidden">
              {b.rows.map((r, j) => (
                <div key={j} className="rounded-xl border border-slate-300 bg-white p-3">
                  <div className="font-semibold text-slate-900">{inline(r[0])}</div>
                  {r.slice(1).map((c, k) => c.trim() && (
                    <div key={k} className="mt-2">
                      <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">{b.head[k + 1]}</div>
                      <Chunked s={c} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto rounded-xl border border-slate-300 bg-white sm:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>{b.head.map((h, j) => <th key={j} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {b.rows.map((r, j) => (
                    <tr key={j} className="border-t border-slate-200 align-top">
                      {r.map((c, k) => <td key={k} className={`px-3 py-2 ${k === 0 ? "font-medium text-slate-900" : ""}`}>{k === 0 ? inline(c) : <Chunked s={c} />}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
    </div>
  );
}

import { useMemo } from "react";
import { Home, Printer } from "lucide-react";
import { PAGE_BG } from "../../shared/colors";
import { printPrintable } from "../../shared/printables";
import { PRINTABLE_GROUPS, PRINTABLE_LIBRARY } from "../../shared/printableLibrary";

// Printables: every ready-made A4 sheet in one place (number lines to cut out, blank tables and grids). A sheet that belongs to no tool lives
// only here; a sheet a tool also offers still appears here. Printing opens the browser's print dialog, where "Save as PDF" makes the file.
// The list is `PRINTABLE_LIBRARY` (src/shared/printableLibrary.ts); this page adds nothing of its own.

export default function Printables() {
  const sheets = useMemo(() => PRINTABLE_LIBRARY.map(l => ({ ...l, built: l.sheet() })), []);
  return (
    <div className="min-h-screen px-4 pb-24 pt-6 sm:px-8" style={{ background: PAGE_BG }}>
      <div className="mx-auto max-w-6xl">
        <button onClick={() => { window.location.href = "/"; }} className="mb-3 inline-flex items-center gap-2 rounded-full px-1 py-1 text-sm font-semibold text-slate-600 hover:text-slate-900">
          <Home size={18} /> Home
        </button>
        <h1 className="text-3xl font-semibold text-slate-900">Printables</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Ready-made A4 sheets with no questions on them, for pupils to cut out or fill in. Press Print, then choose Save as PDF in the print window to keep a file.
        </p>
        {PRINTABLE_GROUPS.map(group => (
          <section key={group} className="mt-8" aria-labelledby={`pg-${group}`}>
            <h2 id={`pg-${group}`} className="mb-3 text-lg font-semibold text-slate-800">{group}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sheets.filter(s => s.group === group).map(s => (
                <article key={s.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-card">
                  <div className="flex h-44 items-center justify-center border-b border-slate-200 bg-slate-50 p-3" aria-hidden="true">
                    <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: s.built.cell }} />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-1 flex-1 text-sm text-slate-600">{s.about}</p>
                    <p className="mt-2 text-xs text-slate-500">
                      {s.pages} A4 page{s.pages === 1 ? "" : "s"}{s.built.landscape ? ", landscape" : ""}
                      {s.alsoIn.length > 0 && <> · also in {s.alsoIn.join(", ")}</>}
                    </p>
                    <button onClick={() => printPrintable(s.built)}
                      className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700">
                      <Printer size={16} /> Print / save as PDF
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

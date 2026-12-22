import { CLASSIC_ROUTE } from "../../registry";
import { useLayoutMode } from "../layoutMode";
import { setDesign, useDesign, type Design } from "../designMode";

/** Choose a design. A Studio page is the New design of a tool whose own route opens the Classic one, so turning to Classic there goes to that route. */
function choose(v: Design) {
  setDesign(v);
  const classicRoute = CLASSIC_ROUTE[window.location.pathname];
  if (v === "classic" && classicRoute) window.location.href = `${classicRoute}${window.location.search}`;
}

/** The New | Classic switch, for a menu. `compact` drops the explanation (for a tool's own menu). */
export function DesignSwitch({ compact = false }: { compact?: boolean }) {
  const design = useDesign();
  if (useLayoutMode().phone) return null;   // the choice is for a laptop: a phone always gets the New (Studio) design
  const options: Array<[Design, string]> = [["new", "New"], ["classic", "Classic"]];
  return (
    <div>
      <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Design</div>
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1" role="group" aria-label="Design">
        {options.map(([v, label]) => (
          <button key={v} onClick={() => choose(v)} aria-pressed={design === v}
            className={`rounded-lg px-1 py-2 text-xs font-semibold transition-colors ${design === v ? "bg-white text-blue-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
            {label}
          </button>
        ))}
      </div>
      {!compact && <p className="mt-2 text-xs leading-snug text-slate-500">Switch between the new look and the original one. Kept on this device.</p>}
    </div>
  );
}

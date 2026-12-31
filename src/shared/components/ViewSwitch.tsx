import { useDevMode, useSignedIn, setViewAsPublic } from "../../devMode";

/** Admin | Public, for a menu. Offered only to a signed-in admin; the page reloads so every screen starts in the chosen view. */
export function ViewSwitch() {
  const signedIn = useSignedIn();
  const admin = useDevMode();
  if (!signedIn) return null;
  const choose = (asPublic: boolean) => { setViewAsPublic(asPublic); window.location.reload(); };
  return (
    <div>
      <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">View site as</div>
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1" role="group" aria-label="View site as">
        {([[false, "Admin"], [true, "Public"]] as Array<[boolean, string]>).map(([asPublic, label]) => (
          <button key={label} onClick={() => choose(asPublic)} aria-pressed={admin !== asPublic}
            className={`rounded-lg px-1 py-2 text-xs font-semibold transition-colors ${admin !== asPublic ? "bg-white text-blue-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

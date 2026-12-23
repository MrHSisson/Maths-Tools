import { useState } from "react";
import { Lock, X } from "lucide-react";
import { unlockDevMode } from "../devMode";

/** The side panel Ctrl+I shows when you are not logged in: the same password as Developing tools; on success the project dashboard opens. */
export default function PlanLogin({ onClose, onUnlocked }: { onClose: () => void; onUnlocked: () => void }) {
  const [password, setPassword] = useState("");
  const [wrong, setWrong] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="fixed inset-0 z-[600] flex justify-end bg-slate-900/30" onClick={onClose}>
      <form role="dialog" aria-modal="true" aria-label="Log in to the project dashboard" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const err = await unlockDevMode(password);
          setBusy(false);
          if (err) setWrong(err); else onUnlocked();
        }}
        className="flex h-full w-full max-w-sm flex-col bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-500"><Lock size={16} /><span className="text-sm font-semibold">Project dashboard</span></div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-slate-900">Log in</h2>
        <label htmlFor="plan-login-password" className="mt-4 block text-sm font-semibold text-slate-800">Password</label>
        <input id="plan-login-password" type="password" autoFocus autoComplete="current-password" value={password} onChange={(e) => { setPassword(e.target.value); setWrong(""); }}
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        {wrong && <p role="alert" className="mt-2 text-sm font-semibold text-red-600">{wrong}</p>}
        <button type="submit" disabled={busy || !password} className="mt-4 h-10 rounded-full bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50">{busy ? "Checking…" : "Open the plan"}</button>
      </form>
    </div>
  );
}

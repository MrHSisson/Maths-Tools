import { useEffect } from "react";

/** The old address of the Tools dashboard. The dashboard is retired: its tools matrix, pathways and decks overview live in the full-screen Project dashboard, so an old bookmark opens that. */
export default function OldDashboard() {
  useEffect(() => { window.location.replace("/?plan"); }, []);
  return <p role="status" className="p-6 text-sm text-slate-600">The dashboard has moved into the Project dashboard. Opening it…</p>;
}

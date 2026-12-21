import React from "react";
import { Home, Menu, X } from "lucide-react";
import { PAGE_BG } from "../colors";
import { useLayoutMode } from "../layoutMode";
import { useDesign } from "../designMode";

/**
 * Page chrome for the whiteboard sandboxes (Algebra Tiles, Negative Counters): the quiet header of the
 * ToolShell restyle (soft page background, round Home button, title, round menu button) and the notice shown
 * on a phone. Sandboxes are desktop only: dragging tiles and counters on a canvas has no phone layout.
 * Chrome only: the canvas, tray and tools stay as they were.
 */

export function SandboxHeader({ title, menuOpen, onMenu, menu }: {
  title: string;
  menuOpen: boolean;
  onMenu: () => void;
  /** The open menu panel, placed under the menu button. */
  menu?: React.ReactNode;
}) {
  const classic = useDesign() === "classic";
  if (classic) {
    // Classic design: the dark-blue bar with a white Home label and burger, as the sandboxes had it
    return (
      <div className="bg-blue-900 shadow-card flex-shrink-0">
        <div className="px-8 py-4 flex justify-between items-center">
          <button onClick={() => { window.location.href = "/"; }}
            className="flex items-center gap-2 text-white hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors"
            style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: 16, fontWeight: 600 }}>
            <Home size={24} color="#fff" /><span className="text-white font-semibold text-lg">Home</span>
          </button>
          <div className="relative">
            <button onClick={onMenu} aria-label="Menu" className="text-white hover:bg-blue-800 p-2 rounded-lg transition-colors"
              style={{ border: "none", background: "transparent", cursor: "pointer" }}>
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
            {menuOpen && menu}
          </div>
        </div>
      </div>
    );
  }
  const round = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900";
  return (
    <div className="flex flex-shrink-0 items-center gap-3 border-b border-slate-200 px-6 py-3" style={{ backgroundColor: PAGE_BG }}>
      <button onClick={() => { window.location.href = "/"; }} aria-label="Home" title="Home" className={round}><Home size={18} /></button>
      <h1 className="min-w-0 flex-1 text-xl font-semibold tracking-tight text-slate-900">{title}</h1>
      <div className="relative">
        <button onClick={onMenu} aria-label="Menu" aria-expanded={menuOpen} className={round}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
        {menuOpen && menu}
      </div>
    </div>
  );
}

/** Wraps a sandbox: on a phone (or a tablet held upright) it shows a short notice instead of the sandbox. */
export function DesktopOnly({ title, children }: { title: string; children: React.ReactNode }) {
  const { phone } = useLayoutMode();
  const classic = useDesign() === "classic";
  if (!phone || classic) return <>{children}</>;   // Classic: the sandbox as it was, on a phone too
  return (
    <div className="flex min-h-screen items-center justify-center px-6" style={{ backgroundColor: PAGE_BG }}>
      <div className="w-full max-w-sm rounded-2xl border border-slate-300 bg-white p-6 text-center shadow-card">
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">This sandbox needs a larger screen. Open it on a laptop, a desktop, or a tablet held sideways.</p>
        <button onClick={() => { window.location.href = "/"; }}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          <Home size={16} />Home
        </button>
      </div>
    </div>
  );
}

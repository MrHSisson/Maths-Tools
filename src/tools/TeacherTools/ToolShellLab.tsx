import { useMemo, useState } from "react";
import { CATEGORIES } from "../../registry";

// ToolShell Lab — the ToolShell's layouts judged on their own, as Studio Lab does for the exam template: pick any tool, then see its three modes (Whiteboard, Worked Example, Worksheet)
// at the phone's size and the laptop's, side by side, each a real running copy of the tool. Developing-tools mode only.
// The frames are real pages at a real width (390 or 1366 wide), so every media query and `useLayoutMode()` answers as it would on that device.

const MODES = [
  { key: "", label: "Whiteboard" },
  { key: "example", label: "Worked Example" },
  { key: "worksheet", label: "Worksheet" },
] as const;
const DEVICES = {
  phone: { label: "Phone", w: 390, h: 800, scale: 0.62 },
  laptop: { label: "Laptop", w: 1366, h: 768, scale: 0.36 },
} as const;
type Device = keyof typeof DEVICES;

export default function ToolShellLab() {
  const tools = useMemo(() => CATEGORIES.flatMap((c) => c.tools.map((t) => ({ ...t, category: c.name }))), []);
  const [path, setPath] = useState(() => new URLSearchParams(window.location.search).get("tool") ?? "/");
  const [device, setDevice] = useState<Device>("phone");
  const [level, setLevel] = useState(1);
  const [query, setQuery] = useState("");
  const shown = tools.filter((t) => !query || t.name.toLowerCase().includes(query.toLowerCase()));
  const d = DEVICES[device];
  const choose = (p: string) => { setPath(p); window.history.replaceState(null, "", `${window.location.pathname}?tool=${encodeURIComponent(p)}`); };
  const src = (mode: string) => `${path}?${new URLSearchParams({ ...(mode ? { mode } : {}), level: String(level) })}`;

  return (
    <div className="min-h-screen px-4 py-8" style={{ background: "#f8f9fb" }}>
      <div className="max-w-7xl mx-auto">
        <a href="/workbench" className="text-sm text-slate-500 hover:text-slate-700">← Workbench</a>
        <h1 className="text-3xl font-semibold text-slate-900 mt-2">ToolShell Lab</h1>
        <p className="text-slate-600 mt-2 max-w-3xl">Pick a tool and see its three modes at the phone's size or the laptop's, each a real running copy. Use it to judge how the shell's layouts behave on a given tool.</p>

        <div className="mt-5 flex flex-wrap gap-4 items-center">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tools" aria-label="Search tools" className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm w-56" />
          <select value={path} onChange={(e) => choose(e.target.value)} aria-label="Tool" className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm max-w-xs">
            {path === "/" && <option value="/">Choose a tool…</option>}
            {shown.map((t) => <option key={t.id} value={t.path}>{t.name} · {t.category}</option>)}
          </select>
          <div className="inline-flex rounded-lg border border-slate-300 overflow-hidden" role="group" aria-label="Device">
            {(Object.keys(DEVICES) as Device[]).map((k) => (
              <button key={k} onClick={() => setDevice(k)} aria-pressed={device === k} className={`px-4 py-1.5 text-sm font-semibold ${device === k ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}>{DEVICES[k].label} · {DEVICES[k].w}×{DEVICES[k].h}</button>
            ))}
          </div>
          <div className="inline-flex rounded-lg border border-slate-300 overflow-hidden" role="group" aria-label="Level">
            {[1, 2, 3].map((l) => <button key={l} onClick={() => setLevel(l)} aria-pressed={level === l} className={`px-3 py-1.5 text-sm font-semibold ${level === l ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}>Level {l}</button>)}
          </div>
        </div>

        {path === "/" ? <p className="mt-10 text-slate-500">Choose a tool to begin.</p> : (
          <div className="mt-6 flex flex-wrap gap-6 items-start">
            {MODES.map((m) => (
              <figure key={m.label} className="m-0" style={{ width: d.w * d.scale }}>
                <div style={{ width: d.w * d.scale, height: d.h * d.scale }} className="border border-slate-300 rounded-xl overflow-hidden bg-white shadow-card">
                  <iframe title={`${m.label} · ${d.label}`} src={src(m.key)} style={{ width: d.w, height: d.h, border: 0, transform: `scale(${d.scale})`, transformOrigin: "0 0" }} />
                </div>
                <figcaption className="text-sm font-semibold text-slate-700 mt-2">{m.label} <a href={src(m.key)} target="_blank" rel="noreferrer" className="font-normal text-slate-500 hover:text-slate-700">· open</a></figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

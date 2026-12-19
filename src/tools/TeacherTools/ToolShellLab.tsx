import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES } from "../../registry";

// ToolShell Lab — the ToolShell's layouts judged on their own, as Studio Lab does for the exam template. Pick a tool, a device and a mode and see the real page in a device frame.
// The frame is a real page at a real width (390 or 1366 wide), so every media query and `useLayoutMode()` answers as it would on that device; the frame is scaled down to fit the screen
// it is looked at on, never stretched. Developing-tools mode only. State lives in the address, so a view can be sent to someone.

const MODES = [
  { key: "", label: "Whiteboard" },
  { key: "example", label: "Worked Example" },
  { key: "worksheet", label: "Worksheet" },
] as const;
const DEVICES = {
  phone: { label: "Phone", w: 390, h: 800 },
  laptop: { label: "Laptop", w: 1366, h: 768 },
} as const;
type Device = keyof typeof DEVICES;

const pill = (on: boolean) =>
  `inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold ring-1 transition ${on ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white text-slate-700 ring-slate-300 hover:bg-slate-50"}`;

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

export default function ToolShellLab() {
  const groups = useMemo(() => CATEGORIES.map((c) => ({ name: c.name, tools: c.tools })).filter((g) => g.tools.length), []);
  const first = useMemo(() => groups.flatMap((g) => g.tools).find((t) => t.path === "/ratio-sharing")?.path ?? groups[0]?.tools[0]?.path ?? "/", [groups]);
  const q = new URLSearchParams(window.location.search);
  const [path, setPath] = useState(q.get("tool") ?? first);
  const [device, setDevice] = useState<Device>(q.get("device") === "laptop" ? "laptop" : "phone");
  const [mode, setMode] = useState(q.get("mode") ?? "");
  const [level, setLevel] = useState(Number(q.get("level")) || 1);
  const [all, setAll] = useState(q.get("all") === "1");
  const [boxRef, boxW] = useWidth();
  const [vh, setVh] = useState(window.innerHeight);
  useEffect(() => { const f = () => setVh(window.innerHeight); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);

  useEffect(() => {
    const p = new URLSearchParams({ tool: path, device, level: String(level) });
    if (mode) p.set("mode", mode);
    if (all) p.set("all", "1");
    window.history.replaceState(null, "", `${window.location.pathname}?${p}`);
  }, [path, device, mode, level, all]);

  const d = DEVICES[device];
  const src = (m: string) => `${path}?${new URLSearchParams({ ...(m ? { mode: m } : {}), level: String(level) })}`;
  // Scale to fit: one frame uses the whole width and the height left under the controls; three frames each take a column when the screen is wide, else they scroll sideways at a fixed scale.
  const availH = Math.max(320, vh - 250);
  const fit = (w: number) => Math.min(1, Math.max(0.15, w / d.w), Math.max(0.15, availH / d.h));
  const oneScale = fit(boxW || d.w);
  const rowScale = all ? Math.min(oneScale, 0.62) : oneScale;
  const modes = all ? MODES : MODES.filter((m) => m.key === mode);

  const frame = (m: { key: string; label: string }, s: number) => (
    <figure key={m.label} className="m-0 shrink-0" style={{ width: d.w * s }}>
      <div style={{ width: d.w * s, height: d.h * s }} className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-card">
        <iframe title={`${m.label} · ${d.label}`} src={src(m.key)} style={{ width: d.w, height: d.h, border: 0, transform: `scale(${s})`, transformOrigin: "0 0" }} />
      </div>
      <figcaption className="mt-2 text-sm font-semibold text-slate-700">{m.label} <a href={src(m.key)} target="_blank" rel="noreferrer" className="font-normal text-slate-500 hover:text-slate-700">· open full size</a></figcaption>
    </figure>
  );

  return (
    <div className="min-h-screen px-4 py-6 sm:px-8" style={{ background: "#f8f9fb" }}>
      <div className="mx-auto max-w-7xl">
        <a href="/workbench" className="text-sm text-slate-500 hover:text-slate-700">← Workbench</a>
        <h1 className="mt-1 text-3xl font-semibold text-slate-900">ToolShell Lab</h1>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <select value={path} onChange={(e) => setPath(e.target.value)} aria-label="Tool" className="h-10 w-full rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 sm:w-72">
            {groups.map((g) => (
              <optgroup key={g.name} label={g.name}>
                {g.tools.map((t) => <option key={t.id} value={t.path}>{t.name}</option>)}
              </optgroup>
            ))}
          </select>
          <div className="flex gap-2" role="group" aria-label="Device">
            {(Object.keys(DEVICES) as Device[]).map((k) => <button key={k} onClick={() => setDevice(k)} aria-pressed={device === k} className={pill(device === k)}>{DEVICES[k].label}</button>)}
          </div>
          <div className="flex gap-2" role="group" aria-label="Level">
            {[1, 2, 3].map((l) => <button key={l} onClick={() => setLevel(l)} aria-pressed={level === l} className={pill(level === l)}>L{l}</button>)}
          </div>
          <div className="flex items-center gap-2">
            <select value={mode} onChange={(e) => setMode(e.target.value)} disabled={all} aria-label="Mode" className="h-10 flex-1 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 disabled:opacity-40 sm:flex-none">
              {MODES.map((m) => <option key={m.label} value={m.key}>{m.label}</option>)}
            </select>
            <button onClick={() => setAll(!all)} aria-pressed={all} className={pill(all)}>All modes</button>
          </div>
        </div>
        <p className="mt-2 text-xs text-slate-500">{d.label} frame, {d.w}×{d.h}, shown at {Math.round(rowScale * 100)}%. The page inside is the real tool.</p>

        <div ref={boxRef} className="mt-4">
          <div className={`flex items-start gap-5 ${all ? "overflow-x-auto pb-3" : "justify-center"}`}>
            {modes.map((m) => frame(m, rowScale))}
          </div>
        </div>
      </div>
    </div>
  );
}

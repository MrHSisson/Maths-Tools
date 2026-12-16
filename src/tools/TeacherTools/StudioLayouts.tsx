import { useState, type ReactNode } from "react";

// Studio layouts — a mock-up of each working layout, desktop and mobile, so the set can be judged side by side before it is standardised
// (docs/playbooks/studio-migration.md). Placeholder content only: no generators. Developing-tools mode only.

type Part = "steps" | "canvas" | "devpic" | "static" | "pages";
type Layout = { id: string; name: string; use: string; desktop: Part[]; mobile: Part[] };

const LAYOUTS: Layout[] = [
  { id: "steps-devpic", name: "Steps + developing picture", use: "Networks, flows, CPA, trees", desktop: ["devpic", "steps"], mobile: ["devpic", "steps"] },
  { id: "steps-static", name: "Steps + static diagram", use: "Mechanics with a fixed scene", desktop: ["steps", "static"], mobile: ["static", "steps"] },
  { id: "canvas-devpic", name: "Working canvas + developing picture", use: "Graphs (linear programming), moving mechanics scenes", desktop: ["devpic", "canvas"], mobile: ["devpic", "canvas"] },
  { id: "pages-steps", name: "Picture pages + working steps", use: "Games: pay-off table and graph", desktop: ["pages", "steps"], mobile: ["pages", "steps"] },
  { id: "steps-only", name: "Steps only", use: "Formulating and skills with no picture", desktop: ["steps"], mobile: ["steps"] },
];

const TONE: Record<Part, string> = {
  steps: "border-blue-300 bg-blue-50", canvas: "border-amber-300 bg-amber-50", devpic: "border-emerald-300 bg-emerald-50",
  static: "border-slate-300 bg-slate-100", pages: "border-purple-300 bg-purple-50",
};
const NAME: Record<Part, string> = { steps: "Working steps", canvas: "Working canvas", devpic: "Developing picture", static: "Static diagram", pages: "Picture pages" };

const Picture = ({ grow }: { grow?: boolean }) => (
  <svg viewBox="0 0 200 120" className={grow ? "h-full w-full" : "h-24 w-full"} preserveAspectRatio="xMidYMid meet">
    {[[30, 30], [100, 20], [170, 40], [60, 90], [140, 95]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill="white" stroke="#059669" strokeWidth="2" />)}
    {[[30, 30, 100, 20], [100, 20, 170, 40], [30, 30, 60, 90], [100, 20, 140, 95], [60, 90, 140, 95], [170, 40, 140, 95]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#059669" strokeWidth="2" opacity={i < 4 ? 1 : 0.35} />)}
  </svg>
);

function PartBox({ part, mobile }: { part: Part; mobile: boolean }): ReactNode {
  const head = <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">{NAME[part]}</div>;
  const body = {
    steps: <ol className="space-y-1.5">{["Find the potentials", "Choose a path", "Augment by 4", "Update the capacities", "State the flow"].slice(0, mobile ? 4 : 5).map((t, i) => (
      <li key={t} className="flex items-start gap-2 text-xs"><span className={`flex h-5 w-5 flex-none items-center justify-center rounded-full text-[10px] font-semibold ${i < 3 ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-700"}`}>{i + 1}</span>{t}</li>))}</ol>,
    canvas: <div className="space-y-2 font-serif text-sm italic text-slate-700"><div>2x + y ≤ 12</div><div>x + 3y ≤ 15</div><div>P = 3x + 2y</div><div>At (3, 6): P = 21</div></div>,
    devpic: <div className="flex h-full items-center"><Picture grow /></div>,
    static: <div className="flex h-full items-center justify-center"><svg viewBox="0 0 200 120" className="h-full w-full"><polygon points="20,100 180,100 20,30" fill="white" stroke="#475569" strokeWidth="2" /><rect x="70" y="52" width="26" height="18" fill="#cbd5e1" stroke="#475569" transform="rotate(-24 83 61)" /></svg></div>,
    pages: <div className="flex h-full flex-col"><div className="flex-1"><Picture grow /></div><div className="mt-1 flex items-center justify-between text-[10px] text-slate-500"><span>◂ Pay-off table · <b>Graph</b> ▸</span><span className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-slate-300" /><i className="h-1.5 w-1.5 rounded-full bg-purple-500" /></span></div></div>,
  }[part];
  return <div className={`min-h-0 overflow-hidden rounded-xl border p-3 ${TONE[part]}`}>{head}{body}</div>;
}

export default function StudioLayouts() {
  const [id, setId] = useState(LAYOUTS[0].id);
  const [mobile, setMobile] = useState(false);
  const layout = LAYOUTS.find((l) => l.id === id)!;
  const parts = mobile ? layout.mobile : layout.desktop;
  const picture = parts.some((p) => p === "devpic" || p === "static" || p === "pages");
  const pill = (on: boolean) => `rounded-full border px-3 py-1 text-sm font-semibold ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`;

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-800">← Home</a>
        <h1 className="mt-2 text-3xl font-semibold">Studio layouts</h1>
        <p className="mt-1 text-sm text-slate-500">Mock-ups of each working layout. Pick one, then switch between desktop and mobile. Placeholder content only.</p>

        <div className="mt-5 flex flex-wrap gap-2">{LAYOUTS.map((l, i) => <button key={l.id} onClick={() => setId(l.id)} className={pill(l.id === id)}>{i + 1} · {l.name}</button>)}</div>
        <div className="mt-3 flex items-center gap-2">
          <button onClick={() => setMobile(false)} className={pill(!mobile)}>Desktop</button>
          <button onClick={() => setMobile(true)} className={pill(mobile)}>Mobile</button>
          <span className="ml-2 text-sm text-slate-500">{layout.use}</span>
        </div>

        <div className="mt-6 flex justify-center">
          {mobile ? (
            <div className="flex h-[760px] w-[380px] flex-col gap-2 rounded-[28px] border-2 border-slate-300 bg-white p-3 shadow-card">
              <div className="flex items-center justify-between"><span className="text-sm font-semibold">Working</span><span className="rounded-full border border-slate-300 px-2 py-0.5 text-[11px] text-slate-500">Q · tap to read</span></div>
              {parts.map((p) => <div key={p} className={`flex min-h-0 flex-col ${p === parts[0] && picture ? "flex-[2]" : "flex-[3]"}`}><PartBox part={p} mobile /></div>)}
              <div className="flex gap-2 pt-1"><span className="flex-1 rounded-full bg-slate-100 py-2 text-center text-xs font-semibold">‹ Back</span><span className="flex-1 rounded-full bg-slate-900 py-2 text-center text-xs font-semibold text-white">Next ›</span></div>
              {picture && <div className="text-center text-[10px] text-slate-400">picture: corner button → full screen</div>}
            </div>
          ) : (
            <div className="w-full rounded-2xl border border-slate-300 bg-slate-100/70 p-3 shadow-card">
              <div className="mb-2 flex items-center justify-between px-1"><span className="text-sm font-semibold">Working</span><span className="text-[11px] text-slate-500">{picture ? "double-click the picture to enlarge" : "Esc to close"}</span></div>
              <div className="flex h-[480px] gap-3">
                {parts.map((p) => <div key={p} className={`flex min-h-0 flex-col ${parts.length === 1 ? "w-full" : p === "steps" || p === "canvas" ? "w-[34%]" : "w-[66%]"}`}><PartBox part={p} mobile={false} /></div>)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

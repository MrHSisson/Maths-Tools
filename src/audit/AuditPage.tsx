import { useEffect, useRef, useState } from "react";
import { ALL_TOOLS, CATEGORIES, CLASSIC_ROUTE } from "../registry";
import { KNOWLEDGE } from "./knowledge";

/** /audit: every Decision and Mechanics sub-tool, its live Studio page on a laptop and a phone, what the knowledge base expects, and a verdict.
 *  A prototype: verdicts are kept on this device only. */

const CHECKS = ["Question variation", "Mathematical accuracy", "Coverage against the knowledge base", "Diagrams", "Printing", "Laptop view", "Mobile view"];
const KEY = "mt-audit-prototype";
const SCREENS = [{ id: "laptop", label: "Laptop", w: 1366, h: 768 }, { id: "phone", label: "Phone", w: 390, h: 800 }] as const;

interface Entry { marks: Record<string, "pass" | "fix">; note: string; flags: string[] }
type Store = Record<string, Entry>;
const EMPTY: Entry = { marks: {}, note: "", flags: [] };

/** The address of a tool's Studio page (Network Flows has one that forwards to the page holding the sub-tool). */
const studioPath = (route: string) => Object.entries(CLASSIC_ROUTE).find(([studio, classic]) => classic === route && !studio.startsWith("/studio-flow"))?.[0]
  ?? (route === "/network-flows" ? "/studio-network-flows" : undefined);

const TOOLS = CATEGORIES.filter((c) => /Decision|Further Mechanics/.test(c.name)).flatMap((c) => c.tools)
  .filter((t) => studioPath(t.path));
const isExam = (id: string) => /exam/.test(id);
/** A seed in the address, so both screens open the same question and a flag can bring it back. */
const newSeed = () => Math.floor(Math.random() * 4294967296);

type View = "both" | "laptop" | "phone";
/** How the page is set out: which panels are open and which screens are shown. */
interface Layout { list: boolean; verdict: boolean; view: View }
const LAYOUT_KEY = "mt-audit-layout";
const loadLayout = (): Layout => {
  const d: Layout = { list: true, verdict: true, view: "both" };
  try { return { ...d, ...(JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? "{}") as Partial<Layout>) }; } catch { return d; }
};

const load = (): Store => { try { return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Store; } catch { return {}; } };

function Screen({ spec, src, big, onBig, frame, hidden, alone }: { spec: (typeof SCREENS)[number]; src: string; big: boolean; hidden: boolean; alone: boolean; onBig: (on: boolean) => void; frame: (el: HTMLIFrameElement | null) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Enlarged, or the only screen shown: as large as fits the window. Side by side: as wide as its column.
    const fit = () => setScale(Math.min(el.clientWidth / spec.w, big ? el.clientHeight / spec.h : alone ? Math.max(420, window.innerHeight - 170) / spec.h : 1, big ? Infinity : 1));
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    fit();
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, [big, spec, alone]);
  // The frame stays in the same place in the page when enlarged, so the question on it is not lost.
  return (
    <div className={big ? "fixed inset-0 z-50 flex flex-col gap-2 bg-slate-900/90 p-4" : "flex min-w-0 flex-col gap-2"} style={big ? undefined : { display: hidden ? "none" : undefined, flex: alone || spec.id === "laptop" ? "1 1 0" : "0 0 250px" }}>
      <div className="flex items-center justify-between gap-2">
        <span className={`text-sm font-semibold ${big ? "text-white" : "text-slate-600"}`}>{spec.label}</span>
        <button type="button" onClick={() => onBig(!big)} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-semibold text-slate-700">{big ? "Close" : "Enlarge"}</button>
      </div>
      <div ref={box} className={big ? "min-h-0 flex-1" : ""}>
        <div className="mx-auto overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-card" style={{ width: spec.w * scale, height: spec.h * scale }}>
          <iframe title={`${spec.label} view`} data-audit="" key={src} src={src} ref={frame} style={{ width: spec.w, height: spec.h, border: 0, transform: `scale(${scale})`, transformOrigin: "top left" }} />
        </div>
      </div>
    </div>
  );
}

export default function AuditPage() {
  const [store, setStore] = useState<Store>(load);
  const [exam, setExam] = useState(false);
  const [subs, setSubs] = useState<Record<string, { key: string; label: string }[]>>({});
  const [pick, setPick] = useState({ id: "cpa-times", sub: "forward", seed: newSeed() });
  const [open, setOpen] = useState("cpa-times");
  const [big, setBig] = useState<string | null>(null);
  const [layout, setLayout] = useState<Layout>(loadLayout);
  const arrange = (patch: Partial<Layout>) => {
    const next = { ...layout, ...patch };
    setLayout(next);
    try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(next)); } catch { /* private mode */ }
  };
  const frames = useRef<Record<string, HTMLIFrameElement | null>>({});

  // Each tool lists its own sub-tools; a tool that does not is audited as one row.
  useEffect(() => {
    let live = true;
    void Promise.all(TOOLS.map(async (t) => {
      const m = (await t.load()) as unknown as { __seed?: { subTools: { key: string; label: string }[] } };
      return [t.id, m.__seed?.subTools ?? []] as const;
    })).then((all) => { if (live) setSubs(Object.fromEntries(all)); });
    return () => { live = false; };
  }, []);

  const tool = ALL_TOOLS.find((t) => t.id === pick.id)!;
  const id = `${pick.id}/${pick.sub}`;
  const entry = store[id] ?? EMPTY;
  const update = (patch: Partial<Entry>) => {
    const next = { ...store, [id]: { ...entry, ...patch } };
    setStore(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
  };
  const src = `${studioPath(tool.path)}${pick.sub ? `?tool=${pick.sub}&level=1&seed=${pick.seed}` : ""}`;
  const label = subs[pick.id]?.find((s) => s.key === pick.sub)?.label ?? tool.name;
  const kb = KNOWLEDGE[id];
  const here = (screen: string) => { const l = frames.current[screen]?.contentWindow?.location; return l ? `${l.pathname}${l.search}` : ""; };
  const flag = (screen: string) => { const at = here(screen); if (at && !entry.flags.includes(at)) update({ flags: [...entry.flags, at] }); };
  const goTo = (screen: string, path: string) => { const w = frames.current[screen]?.contentWindow; if (w && path) w.location.href = path; };

  const dot = (key: string) => {
    const m = Object.values(store[key]?.marks ?? {});
    return m.includes("fix") ? "bg-amber-500" : m.length === CHECKS.length ? "bg-blue-700" : m.length ? "bg-slate-400" : "border border-slate-400";
  };
  const done = (t: string) => (subs[t]?.length ? subs[t] : [{ key: "" }]).filter((s) => { const m = store[`${t}/${s.key}`]?.marks ?? {}; return CHECKS.every((c) => m[c] === "pass"); }).length;
  const pill = (on: boolean) => `whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-semibold ${on ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`;

  const strip = "shrink-0 border-slate-300 bg-white px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 lg:border-x lg:[writing-mode:vertical-rl]";
  const hide = "rounded-lg border border-slate-300 px-2 text-sm font-semibold text-slate-600";

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9fb] text-slate-900 lg:h-screen lg:flex-row lg:overflow-hidden">
      {!layout.list && <button type="button" className={strip} onClick={() => arrange({ list: true })} aria-label="Show the list of tools">» Tools</button>}
      <nav className={`shrink-0 overflow-auto border-r border-slate-300 bg-white p-3 lg:w-64 ${layout.list ? "" : "hidden"}`}>
        <div className="flex items-center justify-between">
          <a href="/" className="text-sm font-semibold text-blue-900">← Home</a>
          <button type="button" className={hide} onClick={() => arrange({ list: false })} aria-label="Hide the list of tools">«</button>
        </div>
        <h1 className="py-2 text-2xl font-semibold">Audit</h1>
        <div className="flex gap-2 pb-3">
          <button type="button" className={pill(!exam)} onClick={() => setExam(false)}>Sub-tools</button>
          <button type="button" className={pill(exam)} onClick={() => setExam(true)}>Exam questions</button>
        </div>
        {TOOLS.filter((t) => isExam(t.id) === exam).map((t) => {
          const rows = subs[t.id]?.length ? subs[t.id] : [{ key: "", label: "Whole tool" }];
          return (
            <div key={t.id}>
              <button type="button" aria-expanded={open === t.id} onClick={() => setOpen(open === t.id ? "" : t.id)} className="flex w-full justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-sm font-semibold hover:bg-slate-50">
                <span>{t.name}</span><span className="font-normal text-slate-500">{done(t.id)}/{rows.length}</span>
              </button>
              {open === t.id && rows.map((s) => (
                <button key={s.key} type="button" onClick={() => setPick({ id: t.id, sub: s.key, seed: newSeed() })} className={`flex w-full items-center gap-2 rounded-lg py-1.5 pl-4 pr-2 text-left text-sm ${pick.id === t.id && pick.sub === s.key ? "bg-blue-100 font-semibold" : "hover:bg-slate-50"}`}>
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot(`${t.id}/${s.key}`)}`} />{s.label}
                </button>
              ))}
            </div>
          );
        })}
      </nav>

      <main className="min-w-0 flex-1 overflow-auto p-4">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500">{tool.name} · Studio design</p>
            <h2 className="text-2xl font-semibold">{label}</h2>
          </div>
          <div className="flex gap-2" role="group" aria-label="Screens shown">
            {(["laptop", "phone", "both"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={layout.view === v} className={`${pill(layout.view === v)} capitalize`} onClick={() => arrange({ view: v })}>{v}</button>
            ))}
          </div>
        </div>
        <div className="flex items-start gap-3">
          {SCREENS.map((s) => (
            <Screen key={s.id} spec={s} src={src} hidden={layout.view !== "both" && layout.view !== s.id} alone={layout.view === s.id} big={big === s.id} onBig={(on) => setBig(on ? s.id : null)} frame={(el) => { frames.current[s.id] = el; }} />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {layout.view === "both" && <button type="button" className={pill(false)} onClick={() => goTo("phone", here("laptop"))}>Show the laptop's question on the phone</button>}
          {layout.view !== "phone" && <button type="button" className={pill(false)} onClick={() => flag("laptop")}>Flag the laptop's question</button>}
          {layout.view !== "laptop" && <button type="button" className={pill(false)} onClick={() => flag("phone")}>Flag the phone's question</button>}
        </div>
        {entry.flags.length > 0 && (
          <ul className="mt-3 flex flex-col gap-1 text-sm">
            {entry.flags.map((f, i) => (
              <li key={f} className="flex items-center gap-3">
                <button type="button" className="font-semibold text-blue-900" onClick={() => goTo(layout.view === "phone" ? "phone" : "laptop", f)}>Flagged question {i + 1}</button>
                <button type="button" className="text-slate-500" onClick={() => update({ flags: entry.flags.filter((x) => x !== f) })}>Remove</button>
              </li>
            ))}
          </ul>
        )}
        <section className="mt-4 rounded-2xl border border-slate-300 bg-white p-4 shadow-card">
          <h3 className="font-semibold">What the knowledge base expects</h3>
          {kb ? (
            <div className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-slate-700">
              <p>{kb.spec}</p>
              <ul className="list-disc pl-5">{kb.exam.map((x) => <li key={x}>{x}</li>)}</ul>
              <p>{kb.books}</p>
              <p className="font-semibold">Check on the screens</p>
              <ul className="list-disc pl-5">{kb.watch.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="text-xs text-slate-500">From {kb.record}</p>
            </div>
          ) : <p className="mt-2 text-sm text-slate-500">No summary written for this sub-tool yet.</p>}
        </section>
      </main>

      {!layout.verdict && <button type="button" className={strip} onClick={() => arrange({ verdict: true })} aria-label="Show your verdict">« Verdict</button>}
      <aside className={`shrink-0 overflow-auto border-l border-slate-300 bg-white p-4 lg:w-80 ${layout.verdict ? "" : "hidden"}`}>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-semibold">Your verdict</h3>
          <button type="button" className={hide} onClick={() => arrange({ verdict: false })} aria-label="Hide your verdict">»</button>
        </div>
        {CHECKS.map((c) => (
          <div key={c} className="flex items-center justify-between gap-2 py-1.5">
            <span className="text-sm">{c}</span>
            <span className="flex shrink-0 gap-1">
              {(["pass", "fix"] as const).map((v) => (
                <button key={v} type="button" aria-pressed={entry.marks[c] === v} aria-label={`${c}: ${v}`} onClick={() => update({ marks: { ...entry.marks, [c]: v } })}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold capitalize ${entry.marks[c] !== v ? "border-slate-300 text-slate-600" : v === "pass" ? "border-blue-700 bg-blue-700 text-white" : "border-amber-700 bg-amber-700 text-white"}`}>{v}</button>
              ))}
            </span>
          </div>
        ))}
        <label className="mt-3 block text-sm font-semibold" htmlFor="audit-note">What needs fixing</label>
        <textarea id="audit-note" rows={5} value={entry.note} onChange={(e) => update({ note: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm" />
        <p className="mt-3 text-xs text-slate-500">Prototype: your marks are saved on this device only.</p>
      </aside>
    </div>
  );
}
